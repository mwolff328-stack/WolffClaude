// Usage: node render.js data.json "out.png"
// data.json: { week, headline, subline, snapshot,
//   strategies: [[name, weightsLabel, [5 team ids]]],
//   games: [[teamId, nickname, "vs X" | "at X", winProb, spread, openedSpread, fieldExposure]] }
// Every team in `strategies` must also have a row in `games`.
const fs = require('fs');
const path = require('path');
const REPO = 'C:/Users/wolff/Projects/SurvivorPulse';
const { chromium } = require(REPO + '/node_modules/playwright');

const colorSource = fs.readFileSync(REPO + '/shared/teamColors.ts', 'utf8');
const colors = Object.fromEntries(
  [...colorSource.matchAll(/^\s*([A-Z]{2,3}):\s*\{\s*primary:\s*"(#[0-9a-fA-F]{6})"/gm)].map(m => [m[1], m[2]]));

const [, , dataFile, out] = process.argv;
if (!dataFile || !out) { console.error('usage: node render.js data.json out.png'); process.exit(1); }
const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const names = Object.fromEntries(d.games.map(g => [g[0], g[1]]));
for (const id of d.strategies.flatMap(s => s[2])) {
  if (!names[id]) throw new Error('no games row for ' + id);
}
for (const g of d.games) if (!colors[g[0]]) throw new Error('no team color for ' + g[0]);

const ESPN = { WAS: 'wsh' };
const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
  .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ink = bg => 1.05 / (lum(bg) + 0.05) >= (lum(bg) + 0.05) / (lum('#0a0a0a') + 0.05) ? '#ffffff' : '#0a0a0a';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logo = id => `<span class="logo"><img src="https://a.espncdn.com/i/teamlogos/nfl/500/${ESPN[id] || id.toLowerCase()}.png"></span>`;
const cell = id => `<div class="cell" style="background:${colors[id]};color:${ink(colors[id])}">${logo(id)}<b>${esc(names[id])}</b></div>`;

const html = `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;background:#0f1011;color:#f4f5f7;font-family:'Segoe UI',Arial,sans-serif;padding:44px 40px 30px}
.brand{font-size:20px;color:#9aa2f0;font-weight:600;letter-spacing:.02em}
h1{font-size:44px;line-height:1.12;margin:6px 0 6px}
.sub{font-size:22px;color:#b6bac3;margin-bottom:26px}
.grid{display:grid;grid-template-columns:44px repeat(${d.strategies.length},1fr);gap:8px;align-items:center}
.head{font-size:21px;font-weight:700;text-align:center;line-height:1.2;align-self:end;padding-bottom:4px}
.head small{display:block;font-size:15px;color:#9a9ea8;font-weight:400}
.rank{font-size:26px;font-weight:700;color:#8a8f99;text-align:center}
.cell{display:flex;align-items:center;gap:12px;height:76px;border-radius:10px;padding:0 12px;font-size:23px;border:1px solid rgba(255,255,255,.14)}
.logo{width:54px;height:54px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.logo img{width:44px;height:44px;object-fit:contain}
table{width:100%;border-collapse:collapse;margin-top:30px;font-size:22px}
th{font-size:15px;text-transform:uppercase;letter-spacing:.06em;color:#9a9ea8;text-align:right;padding:0 14px 10px;font-weight:600}
th:first-child{text-align:left}
td{border-top:1px solid #272a30;padding:9px 14px;text-align:right}
td:first-child{text-align:left}
.team{display:flex;align-items:center;gap:14px;border-left:6px solid;padding-left:12px}
.team .logo{width:42px;height:42px}.team .logo img{width:34px;height:34px}
.dim{color:#9a9ea8;font-size:19px}
.foot{display:flex;justify-content:space-between;margin-top:22px;font-size:16px;color:#9a9ea8}
</style>
<div class="brand">SurvivorPulse · Week ${esc(d.week)} top 5</div>
<h1>${esc(d.headline)}</h1><div class="sub">${esc(d.subline)}</div>
<div class="grid"><div></div>${d.strategies.map(s => `<div class="head">${esc(s[0])}<small>${esc(s[1])}</small></div>`).join('')}
${[0, 1, 2, 3, 4].map(r => `<div class="rank">${r + 1}</div>${d.strategies.map(s => cell(s[2][r])).join('')}`).join('')}</div>
<table><tr><th>Game</th><th>Win prob</th><th>Spread (opened)</th><th>Field exposure</th></tr>
${d.games.map(g => `<tr><td><div class="team" style="border-color:${colors[g[0]]}">${logo(g[0])}<b>${esc(g[1])}</b><span class="dim">${esc(g[2])}</span></div></td><td>${esc(g[3])}</td><td>${esc(g[4])} <span class="dim">(${esc(g[5])})</span></td><td>${esc(g[6])}</td></tr>`).join('')}</table>
<div class="foot"><span>Snapshot ${esc(d.snapshot)}. Lines move.</span><span>Not affiliated with or endorsed by the NFL or any team.</span></div>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  const missing = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).length);
  if (missing) throw new Error(missing + ' logos failed to load');
  await page.screenshot({ path: path.resolve(out), fullPage: true });
  await browser.close();
  console.log('ok', out);
})().catch(e => { console.error(e.message); process.exit(1); });
