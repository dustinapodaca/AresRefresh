// Captures the page transition's forms (?curtain=, src/lib/pageCurtain.ts) for a screenshots page:
// opening over Home, fully open, and closing onto Services, by pausing the real animation.
//   node .claude/skills/client-options/scripts/curtain-shots.mjs [name ...]   (dev server on :5173)
// Writes .playwright-mcp/gallery/curtain/<name>-<open|full|close|phone>.jpg.
import puppeteer from 'puppeteer';
const ALL = ['foot', 'left', 'sides', 'sweep', 'doors', 'line', 'halo', 'slant', 'fade', 'grain',
  'grain-sides', 'grain-left', 'grain-band', 'grain-foot', 'grain-corners', 'grain-full',
  'dawn', 'dawn-rust', 'dawn-lift', 'dawn-sides', 'dawn-horizon', 'dawn-mark', 'dawn-line', 'dawn-wave', 'dawn-wave-up', 'dawn-wave-relay', 'dawn-wave-zoom',
  'dawn-wave-relay-quick', 'dawn-wave-relay-over', 'dawn-wave-relay-iris', 'dawn-wave-relay-through'];
const names = process.argv.slice(2).length ? process.argv.slice(2) : ALL;
const OUT = '.playwright-mcp/gallery/curtain/';
const b = await puppeteer.launch({ headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
const W = (ms) => new Promise((r) => setTimeout(r, ms));
// Hold every animation of the panel at `t` ms.
const hold = (p, t) => p.evaluate((t) => {
  for (const a of document.getAnimations()) if (a.effect.target.closest?.('.ds-curtain') && a.playState !== 'finished') { a.pause(); a.currentTime = t; }
}, t);
const go = (p) => p.evaluate(() => { for (const a of document.getAnimations()) if (a.effect.target.closest?.('.ds-curtain') && a.playState === 'paused') a.play(); });
async function shoot(name, phone) {
  const c = await b.createBrowserContext(); const p = await c.newPage();
  p.on('pageerror', (e) => console.log(name, e.message));
  await p.evaluateOnNewDocument(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await p.setViewport(phone ? { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1.5 } : { width: 1440, height: 900 });
  const snap = (s) => p.screenshot({ path: `${OUT}${name}-${s}.jpg`, type: 'jpeg', quality: 86 });
  await p.goto(`http://localhost:5173/?curtain=${name}`, { waitUntil: 'load' });
  await W(4500);
  await p.evaluate((to) => {
    // Held from its first moment; the lift is held as it starts, below.
    document.querySelector(`a[href="${to}"]`).click();
    for (const a of document.getAnimations()) if (a.effect.target.closest?.('.ds-curtain')) a.pause();
  }, name.startsWith('dawn-wave-relay-') ? '/about' : '/services'); // (Services opens out of black.)
  await hold(p, name === 'fade' ? 270 : 290);
  await W(150);
  if (!phone) await snap('open');
  // The light forms have a second moment, as the light goes.
  if (!phone && name.startsWith('dawn')) { await hold(p, name === 'dawn-line' ? 480 : name.startsWith('dawn-wave') ? 560 : 830); await W(200); await snap('mid'); }
  await p.evaluate(() => {
    const held = new Set(document.getAnimations());
    const real = Element.prototype.animate;
    Element.prototype.animate = function (...a) {
      const an = real.apply(this, a);
      if (this.closest?.('.ds-curtain') && !held.has(an)) { an.pause(); window.__lift = true; }
      return an;
    };
  });
  await go(p);
  await p.waitForFunction('window.__lift', { timeout: 15000 });
  await W(1200);
  await snap(phone ? 'phone' : 'full');
  if (!phone) { 
    // The mark undoes itself first in this one.
    const relay = name.startsWith('dawn-wave-relay');
    const quick = name.startsWith('dawn-wave-relay-');
    if (relay || name === 'dawn-wave-up') { await hold(p, quick ? 320 : relay ? 420 : 270); await W(200); await snap('out'); }
    await hold(p, name === 'dawn-wave-relay-quick' ? 740 : quick ? 500 : relay ? 1060 : name === 'dawn-wave-up' ? 870 : name === 'doors' ? 400 : 390); await W(200); await snap('close'); }
  await c.close();
}
const jobs = names.flatMap((n) => [[n, false], [n, true]]);
await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = jobs.shift()); ) await shoot(...j).catch((e) => console.log('FAIL', j, e.message)); }));
await b.close();
