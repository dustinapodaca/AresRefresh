// The page change (owner, 2026-12-22; after dapper.agency's and icomat.co.uk's). Between main pages: a wave of
// rust light with black behind it rises over the page, the Ares mark comes together on it (the outer arc
// swings round the ring), the page changes while it is covered, the mark undoes itself in one cut, and the
// black slides up off the new page. Inside a section: a quick fade (pageFade). Thirty other forms were
// compared at ?curtain=; they are in git tag page-transition-options-archive.
// Built on demand, so nothing of it is in the prerendered pages. The wave, the black, and the mark coming in
// move by transform and opacity only, so the compositor keeps them going. The page itself is never scaled: a
// transform on it would break Home's pinned sections and throw off what its scroll engine measures.

import { cover, reveal } from './reveal';

/** How long the lift waits for the new page's first photo. */
const PHOTO_WAIT = 500;
/** And for it to finish setting itself up (Services' and Home's scroll scenes). */
const CALM_WAIT = 700;

// Eased at both ends with a gentle middle: a steeper curve crosses the screen in a few big jumps.
const LEAVE = 'cubic-bezier(0.65, 0, 0.3, 1)';
const SETTLE = 'cubic-bezier(0.3, 0.7, 0.1, 1)';

// public/ares-logo.svg, its two shapes apart.
const RING =
  'M407.7,421.8h-156.8c-10.1,0-20.1-.5-30.1-2.2-12.2-2.1-24.1-5.4-35.6-10.3-13.3-5.6-25.6-12.7-36.9-21.6-23-18.1-40.2-40.7-51.1-67.9-4-10-6.8-20.4-8.8-31.1-2.3-12.3-2.6-24.7-2.1-37.2.4-9.5,2-18.8,4.2-28,2.7-11.5,6.7-22.6,12-33.1,10.2-20.2,23.8-37.7,41.1-52.2,16.4-13.7,34.8-24,55.3-30.4,7.9-2.5,15.9-4.5,24.1-5.6,12.2-1.6,24.4-2.3,36.6-1.2,9.6.8,19,2.4,28.3,4.8,15.8,4.2,30.7,10.7,44.5,19.5,24.6,15.8,43.8,36.6,57.3,62.5,5.1,9.8,9.1,20,12,30.6,3.6,13.5,5.8,27.2,5.8,41.2v159.9c.2.8.2,1.4.2,2.3h0ZM332.6,346.2v-10.4c0-23.4-.1-46.9,0-70.3,0-11.2-1.4-22.2-5.1-32.8-6.2-17.6-17.2-31.6-32.6-42.2-12.1-8.3-25.4-13.1-40.1-14.3-12.6-1-24.9.1-36.7,4.5-14.5,5.4-26.8,13.9-36.8,25.9-10.2,12.3-16.7,26.2-19,42-2,13.9-.8,27.6,4,40.9,4.8,13.4,12.4,25,22.9,34.6,16.3,14.8,35.6,22.3,57.7,22.4h83.4c.7-.1,1.4,0,2.3-.3h0Z';
const ARC =
  'M195.1,425.3c-.8.6-1.6.4-2.4.5-8.2.4-16.4-.3-24.5-1.7-19.7-3.5-38.3-10.2-55.8-19.8-18.9-10.3-35.5-23.5-50.3-39-16-16.7-28.9-35.5-39.1-56.2-5.3-10.6-9.7-21.6-13.1-33-3.3-10.8-6-21.8-7.5-33-2-14.4-3.1-29-1.8-43.6.9-10.9,2.3-21.7,4.9-32.3,3.4-13.9,8.2-27.4,14.5-40.2,6.7-13.4,14.6-26.1,24-37.8,20.1-25,44.4-45,72.7-60,12.6-6.7,25.8-12.3,39.4-16.8,10.4-3.4,21.1-6.1,31.9-8.1C207.2.8,226.4-.5,245.9.2c11.7.4,23.4,1.8,34.9,3.8,20.2,3.5,39.8,9.3,58.7,17.3,2.2,1,4.5,1.9,7,3-11,24.3-21.9,48.5-32.9,72.8-3.5-1.2-6.9-2.3-10.2-3.5-12.3-4.2-24.8-7-37.7-8.2-7.8-.8-15.6-1.2-23.4-1-6.4,0-12.7.9-19,1.7-15.4,1.9-30.2,6.2-44.5,12.1-13.8,5.7-26.6,13.1-38.4,22.1-22.7,17.2-40.1,38.7-52.2,64.5-4.8,10.3-8.4,21-11.2,32-2.4,9.3-3.5,18.7-4.4,28.2-.8,8.5-.8,17.1,0,25.6.6,6,1,12,2.2,17.9,5.2,27.1,16.2,51.7,33,73.6,14.4,18.8,31.6,34.5,51.8,47,10.8,6.7,22.1,12.2,34.2,16,.2-.2.6,0,1.2.2h0Z';

const svg = (name: string, d: string) =>
  `<svg class="ds-curtain-${name}" viewBox="0 0 407.7 425.9" fill="currentColor"><path d="${d}"/></svg>`;

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/** The new page's first photo, decoded, so the panel lifts off a finished page (or the time is up). */
function firstPhoto() {
  const img = document.querySelector<HTMLImageElement>('main img:not([loading="lazy"])');
  return img ? Promise.race([img.decode().catch(() => {}), wait(PHOTO_WAIT)]) : Promise.resolve();
}

/** A stretch of smooth frames: the new page is done with its heavy work, so the lift won't skip. */
async function calm() {
  const start = performance.now();
  let last = start;
  let since = start;
  while (last - since < 120 && last - start < CALM_WAIT) {
    await frame();
    const now = performance.now();
    if (now - last > 34) since = now;
    last = now;
  }
}

// The wave's grain: one small tile of rust and black specks, drawn once while the page is idle. (As an SVG
// noise filter it stalled a first visit's first click for 1.8s while the graphics chip prepared it; 2026-12-22.)
let grain = '';
function drawGrain() {
  if (grain) return;
  const n = 256;
  const c = document.createElement('canvas');
  c.width = c.height = n;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  const px = ctx.createImageData(n, n);
  for (let i = 0; i < px.data.length; i += 4) {
    const v = Math.random() + Math.random() - 1; // mostly faint, a few strong
    if (v > 0) px.data.set([219, 115, 51], i);
    px.data[i + 3] = Math.abs(v) * 200;
  }
  ctx.putImageData(px, 0, 0);
  grain = `url(${c.toDataURL()})`;
  const img = new Image();
  img.src = grain.slice(4, -1);
  void img.decode().catch(() => {});
}

if (typeof window !== 'undefined') window.setTimeout(drawGrain, 600);

// The mark undoes itself in one cut travelling back round it (owner, 2026-12-22): from the arc's tip down to
// its foot, then on from there round the ring, at one eased pace, so the hand-over doesn't hitch. --cut is how
// much of each is left (a conic mask, dossier.css), in degrees clockwise from the top; sampled into keyframes,
// since the two parts share the one curve.
const ARC_FOOT = 188;
const RING_FROM = 194;
const relay = Array.from({ length: 41 }, (_, i) => 394 - 566 * ((1 - Math.cos((Math.PI * i) / 40)) / 2));
const cuts = (left: (at: number) => number) => ({ '--cut': relay.map((at) => `${Math.max(-8, Math.min(368, left(at))).toFixed(1)}deg`) });
const ARC_CUTS = cuts((at) => at - ARC_FOOT);
const RING_CUTS = cuts((at) => (at > RING_FROM ? 368 : at + 360 - RING_FROM));

/** As the mark undoes itself: the black starts up over the last of it. */
const UNDO = 560;
const SLIDE_AT = 400;
const SLIDE = 680;
/** When the new page's own opening starts, most of the page clear; sooner on Home and Services, which open
 * out of black, so the mark doesn't leave a black page. */
const REVEAL_AT = 740;
const REVEAL_DARK_AT = 420;

let running = false;
export const curtainRunning = () => running;

// Two transitions (owner, 2026-12-22): the full one between main pages, a quick fade once inside a section
// (its service, industry, city, article, or city job pages, and the policies).
const DETAIL = /^\/(?:(services|industries|locations|insights|careers)\/.+|privacy|terms|accessibility)$/;
const trim = (path: string) => path.replace(/(.)\/+$/, '$1');

/** Whether going from one path to another stays inside a section: into a detail page, between them, back up
 * to their main page, or from one to the quote form (nobody asking for a quote should wait). */
export function insideSection(from: string, to: string) {
  if (DETAIL.test(trim(to))) return true;
  const at = trim(from).match(DETAIL);
  if (!at) return false;
  // The industries' main page is Services.
  const up = at[1] === 'industries' ? '/services' : `/${at[1]}`;
  return trim(to) === up || trim(to) === '/contact';
}

/** The quick one: down to black, the next page, up. Under the nav, which stays; over it if a menu is open. */
export async function pageFade(swap: () => void) {
  if (running) return;
  running = true;
  const el = document.createElement('div');
  el.className = 'ds-curtain';
  el.dataset.form = 'quick';
  if (document.querySelector('[data-site-header][data-open="true"]')) el.dataset.over = '';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="ds-curtain-dim"></div>';
  document.body.append(el);
  const dim = el.firstElementChild!;
  let left = false;
  const onPop = () => { left = true; };
  window.addEventListener('popstate', onPop);
  try {
    await dim.animate({ opacity: [0, 1] }, { duration: 150, easing: 'ease-out', fill: 'both' }).finished;
    window.removeEventListener('popstate', onPop);
    cover();
    if (!left) swap();
    await frame();
    await frame();
    await Promise.race([firstPhoto(), wait(200)]);
    el.style.pointerEvents = 'none';
    running = false;
    window.setTimeout(reveal, 60);
    await dim.animate({ opacity: [1, 0] }, { duration: 260, easing: 'cubic-bezier(0.3, 0, 0.3, 1)', fill: 'both' }).finished;
  } finally {
    window.removeEventListener('popstate', onPop);
    running = false;
    reveal();
    el.remove();
  }
}

/** The full one: cover the page, call `swap` once nothing of it shows, and lift off what it left. */
export async function pageCurtain(swap: () => void) {
  if (running) return;
  running = true;
  drawGrain();

  const el = document.createElement('div');
  el.className = 'ds-curtain';
  el.style.setProperty('--grain', grain || 'none');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="ds-curtain-dim"></div><div class="ds-curtain-panel"><div class="ds-curtain-wave"></div><div class="ds-curtain-still"><div class="ds-curtain-mark">${svg('ring', RING)}${svg('arc', ARC)}</div></div></div>`;
  document.body.append(el);
  const play = (part: string, keys: PropertyIndexedKeyframes, delay: number, duration: number, easing = 'linear') =>
    el.querySelector(`.ds-curtain-${part}`)!.animate(keys, { delay, duration, easing, fill: 'both' }).finished;

  // Back or Forward while the black is still rising: the reader has gone elsewhere, so don't.
  let left = false;
  const onPop = () => { left = true; };
  window.addEventListener('popstate', onPop);

  try {
    // The mark is whole before the page changes. Drawing a page stalls the browser for 30 to 90ms
    // (more on a phone), and it used to land mid-swing, freezing the arc (owner, 2026-12-22: stutter).
    // Now nothing on the screen is moving when it happens.
    await Promise.all([
      play('wave', { transform: ['translateY(66%)', 'none'] }, 0, 720, 'cubic-bezier(0.45, 0, 0.25, 1)'),
      play('ring', { transform: ['scale(0.55)', 'none'], opacity: [0, 1] }, 300, 416, SETTLE),
      play('arc', { transform: ['rotate(-110deg) scale(0.8)', 'none'], opacity: [0, 1] }, 360, 448, SETTLE),
    ]);
    await frame();

    window.removeEventListener('popstate', onPop);
    cover();
    if (!left) swap();
    await frame();
    await Promise.all([calm(), firstPhoto()]);

    // The next page can be used as soon as the black starts to leave.
    el.style.pointerEvents = 'none';
    running = false;
    window.setTimeout(reveal, document.querySelector('.nx-hero, .sv-hero') ? REVEAL_DARK_AT : REVEAL_AT);
    await Promise.all([
      play('arc', ARC_CUTS, 0, UNDO),
      play('ring', RING_CUTS, 0, UNDO),
      play('dim', { opacity: [0.75, 0] }, SLIDE_AT, SLIDE, LEAVE),
      play('panel', { transform: ['none', 'translateY(-100%)'] }, SLIDE_AT, SLIDE, LEAVE),
    ]);
  } finally {
    window.removeEventListener('popstate', onPop);
    running = false;
    reveal();
    el.remove();
  }
}
