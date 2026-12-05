#!/usr/bin/env node
/**
 * Per-page share images (owner, 2026-12-05; the SEO / AI visibility handoff, item 5).
 *
 *   npm run dev            # in another terminal; this reads the dev server
 *   node scripts/og-images.mjs [--base http://localhost:5173] [slug ...]
 *
 * Writes 1200 by 630 JPGs to public/images/og/:
 *   insights/<slug>.jpg  a title card: the article's title and the Ares lockup on the left, its line-art
 *                        plate (InsightArt) on the right on its own dot grid. Re-run for a new article,
 *                        a new title, or a redrawn plate.
 *   services/<slug>.jpg  each service page's photo. The service pages have no photo hero (the terrain
 *                        runs behind them), so this is the photo each service carries in the menu
 *                        (SERVICE_PHOTOS in src/components/NavPanel.tsx), at the same framing.
 * routes.json names each file (`ogImage`, `ogImageAlt`); <Seo> falls back to the shared image.
 * Each title card's title goes in src/seo/og-titles.json; check:seo fails when an article's headline
 * no longer matches its card, or an article has no card, so a renamed or new article can't ship a
 * stale or missing share image.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/images/og');
const args = process.argv.slice(2);
const bi = args.indexOf('--base');
const BASE = bi >= 0 ? args.splice(bi, 2)[1] : 'http://localhost:5173';
const only = new Set(args);

const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/seo/routes.json'), 'utf8')).routes;
const insightSlugs = Object.keys(routes).filter((p) => p.startsWith('/insights/')).map((p) => p.slice(10));

// Each service page's slug, its menu photo, and the photo's framing (SERVICE_PHOTOS in NavPanel.tsx).
const SERVICES = {
  'armed-security-officers': { src: '/images/careers-team.jpg', position: '55% 40%' },
  'unarmed-security-officers': { src: '/images/officer-portrait.jpg', position: '50% 22%' },
  // Not the menu's photo (backbone-officer, 733px wide, soft at 1200): two officers at a door and its panel.
  'access-control': { src: '/images/about-security.jpg', position: '50% 40%' },
  'restricted-area-escort': { src: '/images/market/government-military.webp', position: '30% 60%' },
  'mobile-patrol': { src: '/images/mission-vehicle.jpg', position: '55% 80%' },
  'relief-surge-coverage': { src: '/images/careers-philosophy.jpg', position: '50% 55%' },
};

const W = 1200;
const H = 630;
const QUALITY = 82;

fs.mkdirSync(path.join(OUT, 'insights'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'services'), { recursive: true });

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
// The plate's wipe runs only where motion does; reduced motion draws it whole.
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);

const titlesFile = path.join(ROOT, 'src/seo/og-titles.json');
const ogTitles = fs.existsSync(titlesFile) ? JSON.parse(fs.readFileSync(titlesFile, 'utf8')) : {};

for (const slug of insightSlugs) {
  if (only.size && !only.has(slug)) continue;
  await page.goto(`${BASE}/insights/${slug}`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  // The title card (owner, 2026-12-05: the bare drawing read as a dark box at preview size): the
  // article's title on the left in the headline face, the Ares lockup under it, and the plate on the
  // right on its own dot grid, all on the card surface.
  await page.evaluate((W, H) => {
    const title = document.querySelector('h1').textContent.trim().replace(/\.$/, '');
    const frame = document.querySelector('.ds-in-plate-frame');
    const card = document.createElement('div');
    card.id = 'og-card';
    card.innerHTML = `
      <div class="og-copy">
        <p class="og-title"></p>
        <div class="og-lockup"><span class="og-mark"></span><span class="og-rule"></span><span class="og-word"></span></div>
      </div>`;
    card.querySelector('.og-title').textContent = title;
    card.appendChild(frame);
    document.body.appendChild(card);
    return title;
  }, W, H).then((title) => { ogTitles[`/insights/${slug}`] = title; });
  await page.addStyleTag({
    content: `
      html, body { background: #000 !important; overflow: hidden !important; }
      #og-card { position: fixed; inset: 0; width: ${W}px; height: ${H}px; z-index: 2147483647; background: var(--ds-card);
        display: grid; grid-template-columns: 540px 1fr; }
      #og-card .og-copy { display: flex; flex-direction: column; justify-content: space-between; padding: 64px 0 60px 64px; }
      #og-card .og-title { margin: 0; font-family: var(--ds-display); font-weight: 600; font-size: 54px; line-height: 1.04;
        letter-spacing: -0.04em; color: #eef0f2; text-wrap: balance; }
      #og-card .og-lockup { display: flex; align-items: center; gap: 18px; }
      #og-card .og-mark { width: 38px; height: 40px; background: #fff; -webkit-mask: url(/ares-logo.svg) center / contain no-repeat; mask: url(/ares-logo.svg) center / contain no-repeat; }
      #og-card .og-rule { width: 1px; height: 44px; background: rgb(238 240 242 / 0.5); }
      #og-card .og-word { width: 112px; height: 34px; background: #fff; -webkit-mask: url(/images/ares-text.svg) center / contain no-repeat; mask: url(/images/ares-text.svg) center / contain no-repeat; }
      #og-card .ds-in-plate-frame { position: relative !important; width: auto !important; height: ${H}px !important;
        aspect-ratio: auto !important; border-radius: 0 !important; }
      #og-card .ds-in-plate-frame::after { display: none !important; }
      #og-card .ds-in-plate-frame .ds-ia { width: 88% !important; height: auto !important; max-height: 80% !important; }
    `,
  });
  await new Promise((r) => setTimeout(r, 300));
  const file = path.join(OUT, 'insights', `${slug}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: QUALITY, clip: { x: 0, y: 0, width: W, height: H } });
  console.log('[og]', path.relative(ROOT, file));
}

fs.writeFileSync(titlesFile, JSON.stringify(Object.fromEntries(Object.entries(ogTitles).sort()), null, 2) + '\n');

// The largest optimized copy of each photo (src/lib/images.generated.ts), loaded from public/ as a
// data URI, since the dev server answers /images/<original> with the app's HTML.
const generated = fs.readFileSync(path.join(ROOT, 'src/lib/images.generated.ts'), 'utf8');
function dataUri(src) {
  const m = generated.match(new RegExp(`"${src.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}": \\{\\s*"src": "([^"]+)"`));
  if (!m) throw new Error(`no optimized copy of ${src} in images.generated.ts`);
  return `data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'public', m[1])).toString('base64')}`;
}

for (const [slug, ph] of Object.entries(SERVICES)) {
  if (only.size && !only.has(slug)) continue;
  await page.setContent(
    `<html><body style="margin:0;background:#000"><img src="${dataUri(ph.src)}" style="display:block;width:${W}px;height:${H}px;object-fit:cover;object-position:${ph.position}"></body></html>`,
    { waitUntil: 'load' },
  );
  await page.evaluate(() => document.images[0].decode());
  const file = path.join(OUT, 'services', `${slug}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: QUALITY, clip: { x: 0, y: 0, width: W, height: H } });
  console.log('[og]', path.relative(ROOT, file));
}

await browser.close();
