// Runs once a day (vercel.json › crons, 14:00 UTC = 10:00 in Punta Cana): sends tomorrow's event
// reminders and deletes each one once sent, so a second call the same day sends nothing again.
// If CRON_SECRET is set in Vercel, Vercel sends it and other callers are turned away.
const webpush = require('web-push');
const { list, del } = require('@vercel/blob');
const { readJSON, writeJSON } = require('./_lib');
const { vapid, useKeys, sendLotAlerts } = require('./push');
const { AUCTION, lotOpen, lotCloses } = require('../auction-config.js');

// Every phone that asked for the sale's closing reminder or follows a piece: one notification each, in its own words
// (the sale's message, else the closing message of the first piece it follows). Gone phones are deleted.
async function sendSaleClosing(when) {
  const all = async prefix => { const out = []; let cursor; do { const r = await list({ prefix, cursor, limit: 1000 }); out.push(...r.blobs); cursor = r.hasMore ? r.cursor : null; } while (cursor); return out; };
  const recs = new Map();
  for (const b of await all('push/sale/')) { const r = await readJSON(b.pathname); if (r && r.sub) recs.set(r.sub.endpoint, { r, path: b.pathname, m: r.msg.closing }); }
  for (const b of await all('push/lots/')) { const r = await readJSON(b.pathname); if (r && r.sub && !recs.has(r.sub.endpoint) && r.msg.closing && r.msg.closing.title) recs.set(r.sub.endpoint, { r, path: b.pathname, m: r.msg.closing }); }
  if (!recs.size) return 0;
  useKeys(await vapid());
  let sent = 0;
  for (const { r, path, m } of recs.values()) {
    if (!m || !m.title) continue;
    const fill = x => x.replace('{when}', new Date(when).toLocaleString(r.locale, { timeZone: 'America/Santo_Domingo', weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })).replace('{amount}', '');
    await webpush.sendNotification(r.sub, JSON.stringify({ title: fill(m.title), body: fill(m.body), url: r.url }), { TTL: 12 * 3600 })
      .then(() => { sent++; }, e => { if (e.statusCode === 404 || e.statusCode === 410) return del(path).catch(() => {}); console.log('sale alert failed', e.statusCode || e.message); });
  }
  return sent;
}

// The morning after the auction closes: one email to the museum with every winner (lot, work, winning bid, name,
// email, phone), sent once. Only when a mail service is set up in Vercel › Settings › Environment Variables:
// RESEND_API_KEY (resend.com) and AUCTION_REPORT_TO (the museum's address); AUCTION_REPORT_FROM is optional.
// Without them nothing is sent: the same list is in the dashboard (Winners) with a spreadsheet download.
async function auctionReport(now) {
  const key = process.env.RESEND_API_KEY, to = process.env.AUCTION_REPORT_TO;
  if (!key || !to || !AUCTION.closesAt) return 'not-configured';
  const lots = AUCTION.lots.filter(l => !l.example), states = await Promise.all(lots.map(l => readJSON(`auction/${l.id}.json`)));
  if (lots.some((l, i) => lotOpen(l, now.getTime(), states[i] || {}))) return 'still-open';
  const flag = `auction/report-${AUCTION.closesAt.replace(/\D/g, '')}.json`;
  if (await readJSON(flag)) return 'already-sent';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const usd = n => 'USD ' + Number(n).toLocaleString('en-US');
  const wins = lots.map((l, i) => { const b = ((states[i] && states[i].bids) || []).slice(-1)[0]; return b && { n: i + 1, l, b, count: states[i].bids.length }; }).filter(Boolean);
  const total = wins.reduce((s, w) => s + w.b.amount, 0);
  const rows = wins.map(w => `<tr><td>${w.n}</td><td>${esc(w.l.artist || 'Oscar Abreu')}<br><i>${esc(w.l.title ? w.l.title.es || w.l.title.en : '')}</i></td><td><b>${usd(w.b.amount)}</b><br>${w.count} ${w.count === 1 ? "puja" : "pujas"}</td><td>${esc(w.b.name)}</td><td><a href="mailto:${esc(w.b.email)}">${esc(w.b.email)}</a><br>${esc(w.b.phone)}</td></tr>`).join('');
  const html = `<h2>Subasta Museo Abreu · Ganadores</h2><p>${wins.length} obras con pujas · total ${usd(total)}. La lista completa y la hoja de cálculo están en el panel: https://museo-abreu.vercel.app/admin</p>
    <table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-family:sans-serif;font-size:14px"><tr><th>Lote</th><th>Obra</th><th>Puja ganadora</th><th>Nombre</th><th>Contacto</th></tr>${rows}</table>`;
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.AUCTION_REPORT_FROM || 'Museo Abreu <onboarding@resend.dev>', to: to.split(',').map(s => s.trim()), subject: `Subasta Museo Abreu: ${wins.length} ganadores · ${usd(total)}`, html }) });
  if (!r.ok) { console.log('auction report failed', r.status); return 'failed'; }
  await writeJSON(flag, { at: now.toISOString(), winners: wins.length, total });
  return 'sent';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'unauthorized' });
  // Never at night in Punta Cana, whoever calls.
  const hour = Number(new Date().toLocaleString('en-US', { timeZone: 'America/Santo_Domingo', hour: 'numeric', hourCycle: 'h23' }));
  if (hour < 9 || hour > 20) return res.status(200).json({ skipped: 'night' });
  const now = new Date(), tomorrow = new Date(now.getTime() + 864e5).toLocaleDateString('en-CA', { timeZone: 'America/Santo_Domingo' });

  // Auction alerts: "bidding is open" once per piece, and "last day" when a piece closes within 24 hours.
  const lots = { open: 0, closing: 0, sale: 0 };
  // Closing day of the whole sale: one reminder per phone (push/sale/ and every phone following a piece), once.
  const saleClose = AUCTION.closesAt && Date.parse(AUCTION.closesAt), saleKey = AUCTION.closesAt ? `push/sent/sale-closing-${AUCTION.closesAt.replace(/\D/g, '')}.json` : '';
  const saleDay = saleClose && saleClose > now.getTime() && saleClose - now.getTime() <= 864e5;
  if (saleDay && !(await readJSON(saleKey))) {
    await writeJSON(saleKey, { at: now.toISOString() });
    lots.sale = await sendSaleClosing(AUCTION.closesAt);
  }
  for (const lot of AUCTION.lots) {
    if (!lotOpen(lot)) continue;
    const closes = lotCloses(lot), key = closes.replace(/\D/g, '');
    let justOpened = false;
    if (!(await readJSON(`push/sent/open-${lot.id}-${key}.json`))) {
      lots.open += await sendLotAlerts(lot.id, 'open', { when: closes });
      await writeJSON(`push/sent/open-${lot.id}-${key}.json`, { at: now.toISOString() });
      justOpened = true; // its message already gives the closing time: no second alert the same day
    }
    if (Date.parse(closes) - now.getTime() <= 864e5 && !(await readJSON(`push/sent/closing-${lot.id}-${key}.json`))) {
      // A piece closing with the whole sale was covered by the single closing-day reminder above.
      if (!justOpened && !(saleDay && Date.parse(closes) === saleClose)) lots.closing += await sendLotAlerts(lot.id, 'closing', { when: closes });
      await writeJSON(`push/sent/closing-${lot.id}-${key}.json`, { at: now.toISOString() });
    }
  }

  lots.report = await auctionReport(now).catch(e => { console.log('auction report', e.message); return 'failed'; });
  const blobs = []; let cursor;
  do { const r = await list({ prefix: `push/subs/${tomorrow}/`, cursor, limit: 1000 }); blobs.push(...r.blobs); cursor = r.hasMore ? r.cursor : null; } while (cursor);
  if (!blobs.length) return res.status(200).json({ date: tomorrow, sent: 0, failed: 0, lots });
  useKeys(await vapid());
  let sent = 0, failed = 0;
  for (const b of blobs) {
    const rec = await readJSON(b.pathname);
    if (rec) {
      await webpush.sendNotification(rec.sub, JSON.stringify(rec.msg), { TTL: 12 * 3600 })
        .then(() => { sent++; }, e => { failed++; console.log('push failed', e.statusCode || e.message); });
    }
    await del(b.pathname).catch(() => {});
  }
  res.status(200).json({ date: tomorrow, sent, failed, lots });
};
