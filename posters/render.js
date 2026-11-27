// Render every .slide in <dir>/source.html to <dir>/slide-NN.png at exact size.
// Usage: node posters/render.js posters/<folder>
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const dir = path.resolve(process.argv[2]);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1400 } });
  await page.goto('file://' + path.join(dir, 'source.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    const name = `slide-${String(i + 1).padStart(2, '0')}.png`;
    await slides[i].screenshot({ path: path.join(dir, name) });
  }
  await browser.close();
  console.log(`${slides.length} slides -> ${dir}`);
})();
