// Scrolls the animated pages (Home, Services) to the very bottom with a real wheel and motion ON, in Chrome and
// WebKit, then checks that the page ends at the footer and nothing threw. Run by preship.mjs, or alone:
//
//   node .claude/skills/preship-check/scripts/scroll-check.mjs https://aressecurity.co [/,/services]
//
// Why (owner, 2026-12-31): Home scrolled thousands of pixels past its footer for two weeks. The site gives an
// automated browser its still version, so the main pass never saw it; `?motion` turns the scenes on.
// Exit 1: a problem ("  x " lines). Exit 2: Playwright not found.
import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'http://localhost:5173').replace(/\/$/, '');
const PAGES = (process.argv[3] || '/,/services').split(',');
const VIEWS = [
  ['chromium', 1440, 900], ['chromium', 2560, 1440], ['chromium', 390, 844], ['chromium', 820, 1180],
  ['webkit', 1440, 1200], ['webkit', 390, 844],
];

// Playwright isn't a dependency of the site: use the copy its MCP server keeps in the npx cache, whichever one
// has this browser installed.
const require = createRequire(import.meta.url);
const npx = join(homedir(), '.npm/_npx');
const copies = (existsSync(npx) ? readdirSync(npx) : []).map((d) => join(npx, d, 'node_modules/playwright-core')).filter(existsSync).map((d) => require(d));
const launcher = (engine) => {
  const has = copies.find((pw) => existsSync(pw[engine].executablePath()));
  return has && (() => has[engine].launch());
};
if (!launcher('chromium') || !launcher('webkit')) { console.log('  Playwright (Chromium and WebKit) not found'); process.exit(2); }

const gap = () => Math.round(document.documentElement.scrollHeight - (document.querySelector('footer').getBoundingClientRect().bottom + window.scrollY));
const jobs = PAGES.flatMap((path) => VIEWS.map((v) => [path, ...v]));
let bad = 0;
const check = async ([path, engine, width, height]) => {
  const where = `${path} ${engine} ${width}x${height}`;
  const problems = [];
  const browser = await launcher(engine)();
  try {
    const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: width < 1000 })).newPage();
    page.on('pageerror', (e) => problems.push(`script error: ${e.message.slice(0, 160)}`));
    await page.route(/google|gtag|web3forms/, (r) => r.abort()); // never counted as a visit
    await page.goto(`${BASE}${path}?motion`, { waitUntil: 'load' });
    await page.waitForFunction(() => document.documentElement.dataset.nxMotion === 'on', null, { timeout: 30000 });
    await page.waitForTimeout(1500); // the scenes build
    await page.mouse.move(width / 2, height / 2);
    const started = Date.now();
    let last = -1, same = 0, most = 0;
    while (same < 5 && Date.now() - started < 50000) {
      await page.mouse.wheel(0, 700);
      await page.waitForTimeout(40);
      const [y, g] = await page.evaluate(`[Math.round(scrollY), (${gap})()]`);
      most = Math.max(most, g);
      same = y === last ? same + 1 : 0;
      last = y;
    }
    if (same < 5) problems.push('never reached the bottom');
    await page.waitForTimeout(700);
    const end = await page.evaluate(gap);
    if (Math.max(end, most) > 1) problems.push(`scrolls ${Math.max(end, most)}px past the footer`);
  } catch (e) { problems.push(e.message.split('\n')[0]); }
  await browser.close();
  console.log(problems.length ? [...new Set(problems)].map((p) => `  x ${where}: ${p}`).join('\n') : `  ${where}: ends at the footer`);
  bad += problems.length;
};
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await check(jobs.shift()); }));
process.exit(bad ? 1 : 0);
