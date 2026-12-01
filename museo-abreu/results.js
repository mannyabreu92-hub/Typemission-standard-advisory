// After the sale. #/subasta/resultados lists every lot with its highest bid: "winning bid" once the lot has closed,
// "current bid" while it is still open (the page says when the results become final). Names are those the leaderboard
// already shows (the bidder's chosen name or initials). Lots without bids are counted, not listed one by one.
// A bidder who won (their own highest bid from this phone equals the lot's closing bid) sees it on the lot's page
// and in their collection, with the museum's next step: the museum contacts the winner to arrange payment and
// delivery, and the winner can write to the museum on WhatsApp. Nothing here invents a step or a fee.

// The lots this phone won: closed, with bids, and its own highest bid is the winning one.
function wnWon(lot) {
  const s = auSt(lot); if (!s || !s.count || auOpen(lot) || !auCloses(lot)) return false;
  const mine = myBids().filter(b => b.lot === lot.id).reduce((m, b) => Math.max(m, b.amount), 0);
  return mine > 0 && mine >= s.high;
}
const wnMsg = lot => t('wnWa', { lot: t('auLot', { n: lotNumber(lot) }), title: lotTitle(lot), amount: auUSD(auSt(lot).high), name: (typeof profile !== 'undefined' && profile.name) || '' });
const wnBox = lot => `<div class="wn-box" role="status"><p class="wn-kicker">${t('wnKicker')}</p><p class="wn-title">${t('wnTitle')}</p>
  <p>${t('wnBody', { amount: auUSD(auSt(lot).high) })}</p><p class="muted">${t('auWinner')}</p>
  <button type="button" class="au-v-bid" data-action="wnContact" data-lot="${lot.id}">${t('wnContact')}</button></div>`;
EXTRA_ACTIONS.wnContact = el => { const lot = AUCTION.lots.find(l => l.id === el.dataset.lot); if (lot && !openWhatsApp(wnMsg(lot))) toast(t('ciInterestSent')); };

function pageResults() {
  if (!auState && !auFailed) fetchAuction().then(() => { if (routeOf().startsWith('subasta/resultados')) route(); });
  const lots = auLots(), withBids = lots.filter(l => (auSt(l) || {}).count).sort((a, b) => auSt(b).high - auSt(a).high);
  const allClosed = lots.every(l => !auOpen(l)), total = withBids.reduce((n, l) => n + auSt(l).high, 0);
  const row = (l, i) => { const s = auSt(l), lead = s.leaders && s.leaders[0], closed = !auOpen(l);
    return `<li><a class="rs-row" href="#/subasta/${l.id}"><span class="au-index-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <img src="${l.thumb || l.img}" alt="" loading="lazy" width="72" height="72">
      <span class="rs-text"><span class="lot-meta">${t('auLot', { n: lotNumber(l) })}</span><span class="lot-artist">${esc(lotArtist(l))}</span><i class="rs-title">${esc(lotTitle(l))}</i></span>
      <span class="rs-price"><small>${t(closed ? 'rsWinning' : 'auCurrent')}</small><strong>${auUSD(s.high)}</strong><span class="muted">${s.count === 1 ? t('auBid1') : t('auBidsN', { n: s.count })}${lead ? ' · ' + esc(lead.who) : ''}</span></span></a></li>`; };
  return `<div class="wrap rs-page">
    <p><a href="#/subasta" class="lot-back"><span class="arr" aria-hidden="true">←</span> ${t('auBack')}</a></p>
    <section class="section shop-head"><p class="eyebrow">${t('auEyebrow')}</p><h1 class="shop-h1">${t('auResTitle')}</h1>
      <p class="shop-lead">${allClosed ? t('rsLeadFinal') : t('rsLeadLive', { date: AUCTION.closesAt ? dateTime(AUCTION.closesAt) : '' })}</p></section>
    ${auFailed && !auState ? `<p class="status">${t('auLiveOff')}</p>` : `
    <dl class="rs-sum">
      <div><dt>${t('rsWithBids')}</dt><dd>${withBids.length} / ${lots.length}</dd></div>
      <div><dt>${t(allClosed ? 'rsTotalFinal' : 'rsTotalLive')}</dt><dd>${auUSD(total)}</dd></div>
      ${withBids[0] ? `<div><dt>${t('rsTop')}</dt><dd>${auUSD(auSt(withBids[0]).high)}</dd></div>` : ''}
    </dl>
    ${withBids.length ? `<ol class="rs-list">${withBids.map(row).join('')}</ol>` : `<p class="au-index-lead">${t('auBoardEmpty')}</p>`}
    ${lots.length - withBids.length ? `<p class="au-index-lead">${t('rsNoBids', { n: lots.length - withBids.length })}</p>` : ''}`}
    <p class="lot-note">${t('auWinner')}</p>
  </div>`;
}
{
  const auction = pageAuction;
  pageAuction = id => {
    if (id === 'resultados' && auLots().length) return pageResults();
    const html = auction(id), lot = id && AUCTION.lots.find(l => l.id === id);
    // The winner's own lot page opens with the news and the next step.
    return lot && wnWon(lot) && html.includes('<div class="lot-bidbox">') ? html.replace('<div class="lot-bidbox">', wnBox(lot) + '<div class="lot-bidbox">') : html;
  };
  EXTRA_ROUTES.subasta = pageAuction;
}
// In the collection: the works won, first, each with the way to write to the museum.
{
  const col = pageCollector;
  pageCollector = () => {
    const won = [...new Set(myBids().map(b => b.lot))].map(id => AUCTION.lots.find(l => l.id === id)).filter(l => l && wnWon(l));
    const html = col();
    if (!won.length) return html;
    const block = `<section class="section"><div class="au-index-top"><h2 class="au-index-h">${t('wnMine')}</h2></div>
      <ol class="cl-bids">${won.map(l => `<li class="wn-row"><a class="cl-bid" href="#/subasta/${l.id}"><img src="${l.thumb || l.img}" alt="" loading="lazy" width="72" height="72">
        <span class="cl-bid-text"><span class="lot-meta">${t('auLot', { n: lotNumber(l) })}</span><span class="lot-artist">${esc(lotArtist(l))}</span><i class="cl-bid-title">${esc(lotTitle(l))}</i>
        <span class="cl-bid-state"><span class="cl-lead">${t('wnTitle')}</span> · ${auUSD(auSt(l).high)}</span></span></a>
        <button type="button" class="lot-go" data-action="wnContact" data-lot="${l.id}">${t('wnContact')} <span class="arr" aria-hidden="true">→</span></button></li>`).join('')}</ol>
      <p class="lot-note">${t('auWinner')}</p></section>`;
    return html.replace('<section class="section">', block + '<section class="section">');
  };
  EXTRA_ROUTES['mi-coleccion'] = pageCollector;
}
