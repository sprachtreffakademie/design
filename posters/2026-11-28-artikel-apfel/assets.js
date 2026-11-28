// Export transparent PNG parts of source.html for the Canva template: apple, gold check, WhatsApp and phone icons.
// Usage: node posters/2026-11-28-artikel-apfel/assets.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = __dirname;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(dir, 'source.html'));
  await p.evaluate(() => {
    document.body.style.background = 'transparent';
    const box = document.createElement('div');
    box.id = 'parts';
    box.style.cssText = 'position:fixed;left:0;top:0;display:flex;gap:10px;z-index:99';
    const wa = document.querySelector('.phones span:first-child svg').outerHTML;
    const ph = document.querySelector('.phones span:last-child svg').outerHTML;
    const ck = document.querySelector('.opt.ok svg').outerHTML;
    box.innerHTML =
      `<svg id="p-apple" width="360" height="360"><use href="#apple"/></svg>` +
      `<div id="p-check" style="width:52px;height:52px">${ck}</div>` +
      `<div id="p-wa" style="width:42px;height:42px;color:#fff">${wa}</div>` +
      `<div id="p-phone" style="width:42px;height:42px;color:#fff">${ph}</div>`;
    box.querySelectorAll('div>svg').forEach(s => { s.style.width = '100%'; s.style.height = '100%'; s.style.margin = '0'; });
    document.querySelectorAll('.slide').forEach(s => s.style.display = 'none');
    document.body.appendChild(box);
  });
  for (const id of ['apple', 'check', 'wa', 'phone'])
    await (await p.$('#p-' + id)).screenshot({ path: path.join(dir, `part-${id}.png`), omitBackground: true });
  await b.close();
  console.log('parts written');
})();
