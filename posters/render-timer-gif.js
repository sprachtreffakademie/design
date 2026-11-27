// Render posters/timer-gif.html to a transparent 10 s countdown GIF.
// Usage: node posters/render-timer-gif.js <out.gif>
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');

(async () => {
  const out = path.resolve(process.argv[2] || 'posters/timer-10s.gif');
  const fps = 15, dur = 10;                     // last frame (t=10) shows 0
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'timer-'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 300, height: 300 } });
  await p.goto('file://' + path.resolve(__dirname, 'timer-gif.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  const el = await p.$('#t');
  const frames = dur * fps;
  for (let i = 0; i <= frames; i++) {
    await p.evaluate(t => window.renderAt(t), i / fps);
    await el.screenshot({ path: path.join(tmp, `f${String(i).padStart(4, '0')}.png`), omitBackground: true });
  }
  await b.close();
  // hold the final "0" frame for 1 s so the loop restart is not abrupt
  for (let k = 1; k <= fps; k++) fs.copyFileSync(path.join(tmp, `f${String(frames).padStart(4, '0')}.png`), path.join(tmp, `f${String(frames + k).padStart(4, '0')}.png`));
  execFileSync('python3', ['-I', path.join(__dirname, 'frames-to-gif.py'), tmp, out, String(fps)], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out);
})();
