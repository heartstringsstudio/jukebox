/* Draw the card a link to the jukebox renders in Facebook, Messenger and iMessage.

     node tools/build-share-card.cjs        (needs Playwright and Chromium)

   Writes share-card.jpg, 1200x630, in the page's own typeface, colours and
   selection keys. After a change, bump the ?v= on its address in the head of
   index.html, then run the page through Facebook's Sharing Debugger. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;
const keys = [['A1', '#10201d', '#dfe9e4'], ['B2', '#4b1c3f', '#ffc9a3'], ['C3', '#f7dcc6', '#64161b'], ['D4', '#f4b73f', '#64161b'], ['E5', '#17453a', '#bfe0c4'], ['F6', '#1d3a5c', '#ffd98a']];

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Besley;src:url(${data('fonts/besley.woff2', 'font/woff2')}) format("woff2");font-weight:400 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#64161b;color:#ffe9d2;font-family:Besley;-webkit-font-smoothing:antialiased}
h1{padding:46px 60px 0;font-weight:800;font-size:108px;line-height:.98;letter-spacing:-.035em}
.who{position:absolute;left:60px;bottom:128px;display:flex;gap:20px;align-items:center;font-size:32px;line-height:1.25}
.who img{width:88px;height:88px;border-radius:50%}
.who b{font-weight:800;display:block}
.keys{position:absolute;inset:auto 0 0;display:grid;grid-template-columns:repeat(6,1fr);height:100px}
.keys span{display:grid;place-items:center;font-weight:900;font-size:50px;letter-spacing:-.03em}
</style><h1>Every song here<br>started out as<br>somebody’s story.</h1>
<div class="who"><img src="${data('tim-face.webp', 'image/webp')}"><span><b>The Studio Jukebox</b>Tim Harbert, Heartstrings Studio, WV</span></div>
<div class="keys">${keys.map(([k, b, f]) => `<span style="background:${b};color:${f}">${k}</span>`).join('')}</div>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, 'share-card.jpg'), type: 'jpeg', quality: 92 });
  await browser.close();
  console.log('wrote share-card.jpg');
})();
