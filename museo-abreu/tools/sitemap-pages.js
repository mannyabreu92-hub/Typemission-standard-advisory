// Adds to sitemap.xml the pages that come from the data rather than from seo/paths.json: the auction, its
// catalogue and results, every artist's room, every work (lot), and the book's Foundations section with each
// master. Each in Spanish, English and French (the languages api/page.js writes their previews in).
// Run after seo-build.js, or alone whenever works or artists change:  node tools/sitemap-pages.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), FILE = path.join(ROOT, 'sitemap.xml');
const SITE = 'https://museo-abreu.vercel.app', LANGS = ['es', 'en', 'fr'];
const ctx = vm.createContext({ require: f => require(path.join(ROOT, f)), module: {}, console });
vm.runInContext(fs.readFileSync(path.join(ROOT, 'auction-config.js'), 'utf8') + ';this.A = AUCTION;', ctx);
const MASTERS = require(path.join(ROOT, 'masters.js'));
const slug = n => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const lots = ctx.A.lots.filter(x => !x.example), artists = [...new Set(lots.map(x => x.artist || 'Oscar Abreu'))];
const paths = ['subasta', 'subasta/catalogo', 'subasta/resultados', ...artists.map(a => 'subasta/artista-' + slug(a)),
  ...lots.map(l => 'subasta/' + l.id), 'maestros', ...MASTERS.map(m => 'maestros/' + m.id)];
const u = (p, l) => `${SITE}/${p}${l !== 'en' ? '?lang=' + l : ''}`;
const block = paths.flatMap(p => LANGS.map(l => `  <url><loc>${u(p, l)}</loc>\n${LANGS.map(x => `    <xhtml:link rel="alternate" hreflang="${x}" href="${u(p, x)}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${u(p, 'en')}"/>\n  </url>`)).join('\n');
let xml = fs.readFileSync(FILE, 'utf8').replace(/\n?<!-- data pages -->[\s\S]*<!-- \/data pages -->/, '');
xml = xml.replace('</urlset>', `<!-- data pages -->\n${block}\n<!-- /data pages -->\n</urlset>`);
fs.writeFileSync(FILE, xml);
console.log('sitemap: added', paths.length, 'pages ×', LANGS.length, 'languages');
