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
 *   pages/, industries/, locations/, careers/   the owner's picks from share-image-ideas.html (2026-12-05;
 *                        PICKS below): a photo with the Ares lockup on glass (main pages, job pages) or
 *                        in the lower left over a shade (industry pages), the Insights index's own opening,
 *                        or a city page's title card (its headline and map). This part writes each file's
 *                        `ogImage` and `ogImageAlt` into routes.json. Run it alone with --picks.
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
// --picks: only the page share images below (PICKS), not the Insights cards or the service photos.
const pi = args.indexOf('--picks');
const picksOnly = pi >= 0 && Boolean(args.splice(pi, 1));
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

for (const slug of picksOnly ? [] : insightSlugs) {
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

if (!picksOnly) fs.writeFileSync(titlesFile, JSON.stringify(Object.fromEntries(Object.entries(ogTitles).sort()), null, 2) + '\n');

// The largest optimized copy of each photo (src/lib/images.generated.ts), loaded from public/ as a
// data URI, since the dev server answers /images/<original> with the app's HTML.
const generated = fs.readFileSync(path.join(ROOT, 'src/lib/images.generated.ts'), 'utf8');
function dataUri(src) {
  const m = generated.match(new RegExp(`"${src.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}": \\{\\s*"src": "([^"]+)"`));
  if (!m) throw new Error(`no optimized copy of ${src} in images.generated.ts`);
  return `data:image/webp;base64,${fs.readFileSync(path.join(ROOT, 'public', m[1])).toString('base64')}`;
}

for (const [slug, ph] of picksOnly ? [] : Object.entries(SERVICES)) {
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

// ---------- The owner's picks (share-image-ideas.html, 2026-12-05) ----------
// photo: a photo from assets/ at the share size, with the lockup on glass (centered, as the site image)
// or in the corner (lower left, over a shade from that corner). page: the page itself at 1200 by 630, the
// nav left off and the lockup in its place; `card` for a city, its headline and map as a title card.
const SRC = 'assets/images-src/';
const PICKS = [
  // `wash`: the glass's black tint (default 0.36); `lift` brightens what shows through it; `blur` and `sat` its
  // blur (20px) and color lift (1.5). P1c's glass is more see-through (owner, 2026-12-05: on the dark terrain
  // the blur alone made it a dark slab), then less saturated, a little more blur, a little less bright.
  // P1c, P2a, P3a, P4b, P5a, P6 (the new dunes), P7b, P8 (as P1b), P9a
  { route: '/', file: 'pages/home', src: SRC + 'hero-topo/terrain-desktop.png', pos: '50% 78%', treat: 'glass', wash: 0.04, lift: 1.4, blur: 26, sat: 1.05, alt: 'Ares Security logo on glass over rust contour lines' },
  { route: '/about', file: 'pages/about', src: SRC + 'about-hero.jpg', pos: '50% 64%', treat: 'glass', alt: 'Ares Security logo on glass over Pikes Peak and Garden of the Gods' },
  { route: '/services', file: 'pages/services', src: SRC + 'hero6.jpg', pos: '50% 30%', treat: 'glass', alt: 'Ares Security logo on glass over copper-glass towers' },
  { route: '/capability-statement', file: 'pages/capability-statement', src: 'assets/images-unused/denver-sunset.webp', pos: '50% 55%', treat: 'glass', alt: 'Ares Security logo on glass over downtown Denver at sunset' },
  { route: '/careers', file: 'pages/careers', src: SRC + 'careers-hero.jpg', pos: '50% 40%', treat: 'glass', alt: 'Ares Security logo on glass over the Cadet Chapel' },
  { route: '/contact', file: 'pages/contact', src: SRC + 'services-hero/great-sand-dunes-wide.jpg', pos: '50% 55%', treat: 'glass', alt: 'Ares Security logo on glass over Great Sand Dunes' },
  { route: '/teaming', file: 'pages/teaming', src: SRC + 'market/base-aerial-denver.jpg', pos: '50% 52%', treat: 'glass', alt: 'Ares Security logo on glass over a Space Force base from the air' },
  { route: '/locations', file: 'pages/locations', src: 'assets/images-unused/services-hero/colorado-springs-pikes-peak.jpg', pos: '50% 55%', treat: 'glass', alt: 'Ares Security logo on glass over Colorado Springs and Pikes Peak' },
  { route: '/insights', file: 'pages/insights', page: true, alt: 'The Insights page: its headline and topics' },
  // P10a to P15a, the logo in the corner; P11 the Services page's commercial photo
  { route: '/industries/government-defense', file: 'industries/government-defense', src: SRC + 'market/government-radomes.jpg', pos: '50% 78%', treat: 'corner', alt: 'Radomes behind a fence on a Space Force base' },
  { route: '/industries/commercial-property', file: 'industries/commercial-property', src: SRC + 'services-commercial-storefront.jpg', pos: '50% 50%', treat: 'corner', alt: 'Shoppers passing a retail storefront' },
  { route: '/industries/critical-infrastructure', file: 'industries/critical-infrastructure', src: SRC + 'market/data-center-campus.webp', pos: '50% 72%', treat: 'corner', alt: 'A data center in view of the Rockies' },
  { route: '/industries/institutional-community', file: 'industries/institutional-community', src: SRC + 'market/community-apartments-dusk.jpg', pos: '50% 66%', treat: 'corner', alt: 'Apartment buildings at blue hour' },
  { route: '/industries/construction-industrial', file: 'industries/construction-industrial', src: SRC + 'market/construction-colorado-springs-clean.png', pos: '50% 35%', treat: 'corner', alt: 'A steel-frame build in downtown Colorado Springs' },
  { route: '/industries/airport-transportation', file: 'industries/airport-transportation', src: SRC + 'market/airport-denver-sunset.jpg', pos: '50% 86%', treat: 'corner', alt: 'Denver International at sunset, a jet climbing out' },
  // P16 to P25, the title cards
  ...['colorado-springs', 'denver', 'aurora', 'lakewood', 'fort-collins', 'pueblo', 'grand-junction', 'glenwood-springs', 'montrose', 'durango', 'alamosa', 'trinidad']
    .map((c) => ({ route: `/locations/${c}`, file: `locations/${c}`, page: true, card: true })),
  // P26 as P16b, P27 as P17b (owner, 2026-12-05), P28b, on glass
  { route: '/careers/colorado-springs', file: 'careers/colorado-springs', src: 'assets/careers-hero-options/8-colorado-springs-sunset.jpg', pos: '50% 40%', treat: 'glass', alt: 'Ares Security logo on glass over downtown Colorado Springs at sunset' },
  { route: '/careers/denver', file: 'careers/denver', src: 'assets/images-unused/services-hero/denver-capitol-night.jpg', pos: '50% 55%', treat: 'glass', alt: 'Ares Security logo on glass over Denver at night' },
  { route: '/careers/pueblo', file: 'careers/pueblo', src: SRC + 'careers-team.jpg', pos: '55% 40%', treat: 'glass', alt: 'Ares Security logo on glass over an Ares officer at the range' },
];

const svgUri = (f) => `data:image/svg+xml;base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const MIME = { '.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp' };
const fileUri = (f) => `data:image/${MIME[path.extname(f).toLowerCase()]};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const LOCKUP_CSS = `
  .og-lk { position: absolute; z-index: 2147483647; display: flex; align-items: center; gap: 18px; }
  .og-lk .m { width: 38px; height: 40px; background: #fff; -webkit-mask: url(${svgUri('public/ares-logo.svg')}) center / contain no-repeat; }
  .og-lk .r { width: 1px; height: 44px; background: rgb(238 240 242 / 0.5); }
  .og-lk .w { width: 112px; height: 34px; background: #fff; -webkit-mask: url(${svgUri('public/images/ares-text.svg')}) center / contain no-repeat; }`;
const LOCKUP = '<div class="og-lk"><span class="m"></span><span class="r"></span><span class="w"></span></div>';
// The city title card, as on share-image-ideas.html.
const CITY_CSS = `
  .ds-crumbs, .ds-loc-actions, .ds-loc-open .ds-lead { display: none !important; }
  .ds-loc-open { height: 630px !important; padding: 0 !important; margin: 0 !important; display: block !important; }
  .ds-loc-open-grid { height: 630px; align-items: center !important; padding-top: 0 !important; }
  .ds-loc-open-copy { align-self: stretch; display: flex; flex-direction: column; justify-content: flex-start; padding: 64px 0 60px; }
  .ds-loc-open h1 { font-size: 76px !important; }
  .ds-loc-open .ds-loc-map { align-self: center; max-height: 540px; }`;

const routesFile = path.join(ROOT, 'src/seo/routes.json');
const routesJson = JSON.parse(fs.readFileSync(routesFile, 'utf8'));
let wrote = 0;
for (const pk of PICKS) {
  if (only.size && !only.has(pk.file) && !only.has(pk.route)) continue;
  fs.mkdirSync(path.join(OUT, path.dirname(pk.file)), { recursive: true });
  let alt = pk.alt;
  if (pk.page) {
    await page.goto(`${BASE}${pk.route}`, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: `header.ds-np { display: none !important; } html, body { overflow: hidden !important; scrollbar-width: none; }
      ${LOCKUP_CSS} .og-lk { left: ${pk.card ? '64px' : '32px'}; ${pk.card ? 'bottom: 60px' : 'top: 22px'}; } ${pk.card ? CITY_CSS : ''}` });
    await page.evaluate((html) => { window.scrollTo(0, 0); document.body.insertAdjacentHTML('beforeend', html); }, LOCKUP);
    if (pk.card) {
      alt = `${await page.evaluate(() => document.querySelector('h1').textContent.trim().replace(/\.$/, ''))}, with a map`;
    }
    await new Promise((r) => setTimeout(r, 400));
  } else {
    await page.setContent(`<html><head><style>
      body { margin: 0; background: #000; } .st { position: relative; width: ${W}px; height: ${H}px; overflow: hidden; }
      .st img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .shade { position: absolute; inset: 0; z-index: 1; background: linear-gradient(20deg, rgb(0 0 0 / 0.72) 0%, rgb(0 0 0 / 0.28) 38%, transparent 62%); }
      .glass { position: absolute; z-index: 1; left: 50%; top: 50%; width: 620px; height: 156px; transform: translate(-50%, -50%); border-radius: 4px;
        background: rgb(0 0 0 / 0.36); backdrop-filter: blur(20px) saturate(1.5);
        box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.12), inset 0 1px 0 rgb(255 255 255 / 0.16), 0 12px 36px rgb(0 0 0 / 0.28); }
      ${LOCKUP_CSS}
      .glass + .og-lk { left: 50%; top: 50%; transform: translate(-50%, -50%) scale(1.5); }
      .shade + .og-lk { left: 64px; bottom: 60px; transform: scale(1.3); transform-origin: 0 100%; }
    </style></head><body><div class="st"><img src="${fileUri(pk.src)}" style="object-position:${pk.pos}">
      <div class="${pk.treat === 'glass' ? 'glass' : 'shade'}"${pk.wash != null ? ` style="background: rgb(0 0 0 / ${pk.wash});${pk.lift ? ` backdrop-filter: blur(${pk.blur ?? 20}px) saturate(${pk.sat ?? 1.5}) brightness(${pk.lift});` : ''}"` : ''}></div>${LOCKUP}</div></body></html>`, { waitUntil: 'load' });
    await page.evaluate(() => document.images[0].decode());
    await new Promise((r) => setTimeout(r, 150));
  }
  const file = path.join(OUT, `${pk.file}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: QUALITY, clip: { x: 0, y: 0, width: W, height: H } });
  const r = routesJson.routes[pk.route];
  if (r) { r.ogImage = `/images/og/${pk.file}.jpg`; r.ogImageAlt = alt; wrote++; }
  console.log('[og]', path.relative(ROOT, file), '·', alt);
}
if (wrote) fs.writeFileSync(routesFile, JSON.stringify(routesJson, null, 2) + '\n');

await browser.close();
