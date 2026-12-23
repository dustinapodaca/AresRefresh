// The page change (owner, 2026-12-22; after dapper.agency's): a black panel with a low rust light
// rises over the page, the Ares mark comes together on it (the outer arc swings round
// the ring), the page changes while it is covered, and the panel lifts off the new one.
// Built on demand, so nothing of it is in the prerendered pages. Transforms and opacity only, on
// whole elements, so the compositor keeps it moving while React draws the next page. The page itself
// is only dimmed, never scaled as Dapper's is: a transform on it would break Home's pinned sections
// and throw off what its scroll engine measures.

import { cover, reveal } from './reveal';

const COVER = 640;
const LIFT = 840;
/** Into the lift, when the new page's own opening starts: most of the page is clear by then. */
const REVEAL_AT = 440;
/** How long the lift waits for the new page's first photo. */
const PHOTO_WAIT = 500;
/** And for it to finish setting itself up (Services' and Home's scroll scenes). */
const CALM_WAIT = 700;

// Eased at both ends with a gentle middle: a steeper curve crosses the screen in a few big jumps.
const RISE = 'cubic-bezier(0.6, 0, 0.2, 1)';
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

// Forms to compare at ?curtain=<name> (owner, 2026-12-22: subtler, less rust, the light at the side).
// The choice sticks for the browser session, so it holds from page to page. `dawn-wave-relay-quick` (25b) is the
// default (owner, 2026-12-22). All share the mark and the timing; the lights are in dossier.css ([data-form]).
export const FORMS = ['foot', 'left', 'sides', 'sweep', 'doors', 'line', 'halo', 'slant', 'fade', 'grain',
  // Rust gradients with grain, all moving like `line` (owner, 2026-12-22).
  'grain-sides', 'grain-left', 'grain-band', 'grain-foot', 'grain-corners', 'grain-full',
  // Light instead of a panel, after icomat.co.uk's, and hybrids of it with the ones above (owner, 2026-12-22).
  'dawn', 'dawn-rust', 'dawn-lift', 'dawn-sides', 'dawn-horizon', 'dawn-mark', 'dawn-line', 'dawn-wave',
  // The wave, then the lift; and the same with the new page zooming out as it is uncovered (owner, 2026-12-22).
  'dawn-wave-up', 'dawn-wave-relay', 'dawn-wave-zoom',
  // `dawn-wave-relay`, quicker, four ways (owner, 2026-12-22: the page ready behind once the mark is done).
  'dawn-wave-relay-quick', 'dawn-wave-relay-over', 'dawn-wave-relay-iris', 'dawn-wave-relay-through'] as const;
type Form = (typeof FORMS)[number];

function form(): Form {
  const known = (v: string | null): v is Form => FORMS.includes(v as Form);
  try {
    const asked = new URLSearchParams(location.search).get('curtain');
    if (known(asked)) sessionStorage.setItem('ares-curtain', asked);
    const kept = sessionStorage.getItem('ares-curtain');
    return known(kept) ? kept : 'dawn-wave-relay-quick';
  } catch {
    return 'dawn-wave-relay-quick';
  }
}
// The grain for the `grain-` forms: one small tile of rust and black specks, drawn once while the page is
// idle. (As an SVG noise filter it stalled a first visit's first click for 1.8s while the graphics chip
// prepared it; 2026-12-22.)
let grain = '';
const GRAINY = /^(grain-|dawn-)/;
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

// Read on arrival, before a link drops the query.
if (typeof window !== 'undefined' && GRAINY.test(form())) window.setTimeout(drawGrain, 600);

// Where each part starts, covers, and leaves to; or, where it leaves another way than it came, the two
// moves in full (from, to, from, to).
type Moves = Record<string, [string, string, string] | [string, string, string, string]>;
// As it leaves, the mark is fixed to the black and goes with it, so the last thing seen is the black's plain
// far half (owner, 2026-12-22: it used to hold back, and was the last thing to go).
const RISES: Moves = { panel: ['translateY(100%)', 'none', 'translateY(-100%)'], still: ['translateY(-100%)', 'none', 'none'] };
const MOVES: Partial<Record<Form, Moves>> = {
  // Across, right to left.
  sweep: { panel: ['translateX(100%)', 'none', 'translateX(-100%)'], still: ['translateX(-100%)', 'none', 'none'] },
  // Two halves meet in the middle, then part.
  doors: { 'door-a': ['translateX(-100%)', 'none', 'translateX(-100%)'], 'door-b': ['translateX(100%)', 'none', 'translateX(100%)'] },
  // Opens out of the middle of the screen, then lifts off the top like `sides` (owner, 2026-12-22). The
  // black (door-a) is scaled open, not clipped: a clip is redrawn on every frame, a scale is not.
  line: {
    'door-a': ['scaleY(0.001)', 'none', 'none', 'none'],
    panel: ['none', 'none', 'none', 'translateY(-100%)'],
  },
  // Comes down from the top and goes back up.
  halo: { panel: ['translateY(-100%)', 'none', 'translateY(-100%)'], still: ['translateY(100%)', 'none', 'none'] },
  // A rising edge on a slant, higher at the right.
  slant: {
    panel: [
      'clip:polygon(0% 130%, 100% 100%, 100% 130%, 0% 160%)',
      'clip:polygon(0% 0%, 100% -30%, 100% 100%, 0% 130%)',
      'clip:polygon(0% -30%, 100% -60%, 100% -30%, 0% 0%)',
    ],
    // The edge is cut, not moved, so the mark is taken up at its pace.
    still: ['none', 'none', 'translateY(-130%)'],
  },
  // No travel: the page goes down to black and the next one comes up out of it.
  fade: { panel: ['fade:0', 'fade:1', 'fade:0'] },
};

// The `dawn` forms (after icomat.co.uk): the page washes out into light, the light goes and leaves black, and
// the next page comes up out of the dark. Each is a list of moves: part, keyframes, start, length, easing.
type Step = [string, PropertyIndexedKeyframes, number, number, string?];
type Light = { cover: Step[]; leave: Step[]; mark: number | null; reveal: number; emerge?: boolean; zoom?: boolean; hold?: number; dim?: number;
  /** `reveal` for Home and Services, which open out of black: sooner, so the mark doesn't leave a black page. */ dark?: number;
  /** How long the mark takes to come in, against the usual. */ pace?: number;
  /** The mark stands on the screen, over the new page, not on the black. */ over?: boolean };
const SOFT = 'cubic-bezier(0.45, 0, 0.55, 1)';
const WASH = 420;
const wash = (part: string): Step => [part, { opacity: [0, 1] }, 0, WASH, SOFT];
/** The black behind the light, in once the light hides it. */
const NIGHT: Step = ['door-a', { opacity: [0, 1] }, WASH, 1];
/** The light goes up and off, its curved lower edge crossing the screen. */
const DRAIN: Step = ['door-b', { transform: ['none', 'translateY(-100%)'] }, WASH, 820, 'cubic-bezier(0.5, 0, 0.3, 1)'];
const EMERGE = { leave: [['panel', { opacity: [1, 0] }, 0, 760, SOFT]] as Step[], reveal: 260, emerge: true };
const LIFTS = {
  leave: [['panel', { transform: ['none', 'translateY(-100%)'] }, 0, LIFT, LEAVE]] as Step[],
  reveal: REVEAL_AT,
};
const UNDO = 'cubic-bezier(0.5, 0, 0.35, 1)';
const UNDONE = 480;
// One cut travelling back round the whole mark (owner, 2026-12-22): from the arc's tip down to its foot, then
// on from there round the ring, at one eased pace, so the hand-over doesn't hitch. In degrees clockwise from
// the top; sampled into keyframes, since the two parts share the one curve.
const RELAY = 800;
const ARC_FOOT = 188;
const RING_FROM = 194;
const relay = Array.from({ length: 41 }, (_, i) => 394 - 566 * ((1 - Math.cos((Math.PI * i) / 40)) / 2));
const cuts = (left: (at: number) => number) => ({ '--cut': relay.map((at) => `${Math.max(-8, Math.min(368, left(at))).toFixed(1)}deg`) });
const WAVE = {
  cover: [['door-a', { transform: ['translateY(66%)', 'none'] }, 0, 860, 'cubic-bezier(0.45, 0, 0.25, 1)']] as Step[],
  mark: 420,
};
const QUICK = {
  cover: [['door-a', { transform: ['translateY(66%)', 'none'] }, 0, 720, 'cubic-bezier(0.45, 0, 0.25, 1)']] as Step[],
  mark: 300,
  pace: 0.8,
};
/** The mark's one cut, as `dawn-wave-relay`. */
const undo = (ms: number): Step[] => [
  ['arc', cuts((at) => at - ARC_FOOT), 0, ms],
  ['ring', cuts((at) => (at > RING_FROM ? 368 : at + 360 - RING_FROM)), 0, ms],
];
const LIGHTS: Partial<Record<Form, Light>> = {
  // As icomat's: white light, and no mark.
  dawn: { cover: [wash('door-b'), NIGHT, DRAIN], mark: null, ...EMERGE },
  'dawn-rust': { cover: [wash('door-b'), NIGHT, DRAIN], mark: 640, ...EMERGE },
  // Their opening, our ending.
  'dawn-lift': { cover: [wash('door-b'), NIGHT, DRAIN], mark: 640, ...LIFTS },
  // The black opens from the middle and leaves the light along both sides.
  'dawn-sides': { cover: [wash('door-a'), ['door-b', { opacity: [0, 1] }, WASH - 60, 1], ['door-b', { transform: ['scaleX(0.001)', 'none'] }, WASH - 60, 760, RISE]], mark: 600, ...LIFTS },
  // The black comes down and leaves the light along the foot.
  'dawn-horizon': { cover: [wash('door-a'), ['door-b', { transform: ['translateY(-100%)', 'none'] }, WASH - 100, 820, RISE]], mark: 640, ...LIFTS },
  // The light draws in behind the mark.
  'dawn-mark': {
    // (Its wash and its fading to a glow are one move: two on one property would override each other.)
    cover: [['door-b', { opacity: [0, 1, 1, 0.6], offset: [0, WASH / 1220, 0.42, 1] }, 0, 1220], NIGHT, ['door-b', { transform: ['none', 'scale(0.2)'] }, WASH, 800, 'cubic-bezier(0.5, 0, 0.2, 1)']],
    mark: 700, ...EMERGE,
  },
  // Our opening (`grain-sides`), their ending.
  'dawn-line': { cover: [['door-a', { transform: ['scaleY(0.001)', 'none'] }, 0, COVER, RISE]], mark: 240, ...EMERGE },
  // One soft-edged wave of light with the black behind it, up and off.
  'dawn-wave': {
    ...WAVE,
    leave: [['door-a', { transform: ['none', 'translateY(-66%)'] }, 0, 980, 'cubic-bezier(0.6, 0, 0.4, 1)']],
    reveal: 420, emerge: true,
  },
  // The mark undoes itself before the black goes (owner, 2026-12-22): the arc swings back the way it came,
  // trimmed from its tip until it is gone, and the ring unwinds beside it from the same
  // place (owner), all the way round.
  // --cut is how much of each is left (a conic mask, dossier.css). The black starts up over the last of it.
  'dawn-wave-up': {
    ...WAVE,
    leave: [
      ['arc', { '--cut': ['205deg', '-8deg'], transform: ['none', 'rotate(-40deg)'] }, 0, 500, UNDO],
      ['ring', { '--cut': ['368deg', '-8deg'] }, 0, 620, UNDO],
      ['panel', { transform: ['none', 'translateY(-100%)'] }, UNDONE, LIFT, LEAVE],
    ],
    hold: UNDONE,
    reveal: UNDONE + REVEAL_AT,
  },
  'dawn-wave-relay': {
    ...WAVE,
    leave: [
      ...undo(RELAY),
      ['panel', { transform: ['none', 'translateY(-100%)'] }, RELAY - 130, LIFT, LEAVE],
    ],
    hold: RELAY - 130,
    reveal: RELAY - 130 + REVEAL_AT,
  },
  // The same, tightened: a quicker wave and mark, and the black off as the last of the ring goes.
  'dawn-wave-relay-quick': {
    ...QUICK,
    leave: [...undo(560), ['panel', { transform: ['none', 'translateY(-100%)'] }, 400, 680, LEAVE]],
    hold: 400, dim: 680, reveal: 740, dark: 420,
  },
  // The black slides off from behind the mark while it undoes itself in place: both done together.
  'dawn-wave-relay-over': {
    ...QUICK,
    leave: [...undo(740), ['panel', { transform: ['none', 'translateY(-100%)'] }, 0, 740, LEAVE]],
    dim: 740, reveal: 480, dark: 180, over: true,
  },
  // The page opens out of the middle of the ring as it goes.
  'dawn-wave-relay-iris': {
    ...QUICK,
    leave: [...undo(640), ['panel', { '--hole': ['-2px', '75vmax'] }, 160, 740, 'cubic-bezier(0.6, 0, 0.35, 1)']],
    hold: 160, dim: 740, reveal: 560, dark: 180, over: true,
  },
  // The page comes up through the black behind the mark.
  'dawn-wave-relay-through': {
    ...QUICK,
    leave: [...undo(700), ['panel', { opacity: [1, 0] }, 60, 640, SOFT]],
    dim: 1, reveal: 440, dark: 120, over: true,
  },
  'dawn-wave-zoom': { ...WAVE, ...LIFTS, zoom: true },
};

/** The new page starts a little close and draws back to its size as the panel leaves. Not Home or Services:
 * scaled, they would mismeasure their scroll scenes, and their own openings already settle from close. */
function zoomOut() {
  const main = document.querySelector<HTMLElement>('main');
  if (!main || main.querySelector('.nx-hero, .sv-hero')) return;
  const middle = window.innerHeight / 2 - main.getBoundingClientRect().top;
  main.style.transformOrigin = `50% ${middle}px`;
  const done = () => {
    main.style.transformOrigin = '';
    // Whatever checks if it is on screen (About's marks) checks again at the page's real size.
    window.dispatchEvent(new Event('scroll'));
  };
  main.animate({ scale: ['1.1', '1'] }, { delay: 120, duration: 1250, easing: 'cubic-bezier(0.4, 0, 0.1, 1)', fill: 'backwards' }).finished.then(done, done);
}

const frames = (from: string, to: string): PropertyIndexedKeyframes => {
  const cut = (v: string) => v.slice(v.indexOf(':') + 1);
  if (from.startsWith('clip:')) return { clipPath: [cut(from), cut(to)] };
  if (from.startsWith('fade:')) return { opacity: [cut(from), cut(to)] };
  return { transform: [from, to] };
};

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

/** Cover the page, call `swap` once nothing of it shows, and lift off what it left. */
export async function pageCurtain(swap: () => void) {
  if (running) return;
  running = true;

  const el = document.createElement('div');
  el.className = 'ds-curtain';
  const name = form();
  el.dataset.form = name;
  if (GRAINY.test(name)) {
    drawGrain();
    el.style.setProperty('--grain', grain || 'none');
  }
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="ds-curtain-dim"></div><div class="ds-curtain-panel"><div class="ds-curtain-door-a"></div><div class="ds-curtain-door-b"></div><div class="ds-curtain-still"><div class="ds-curtain-mark">${svg('ring', RING)}${svg('arc', ARC)}</div></div></div>`;
  document.body.append(el);
  const $ = (part: string) => el.querySelector(`.ds-curtain-${part}`)!;
  const [dim, mark, ring, arc] = ['dim', 'mark', 'ring', 'arc'].map($);
  const moves = Object.entries(MOVES[name.startsWith('grain-') ? 'line' : name] ?? RISES);
  const light = LIGHTS[name];
  if (light?.over) el.append($('still'));
  const play = (steps: Step[]) =>
    Promise.all(steps.map(([part, keys, delay, duration, easing = 'linear']) => $(part).animate(keys, { delay, duration, easing, fill: 'both' }).finished));
  /** Run every part from one place to the next; done when they all are. */
  const run = (from: 0 | 1, timing: KeyframeAnimationOptions) =>
    Promise.all(moves.map(([part, at]) => {
      const i = from && at.length === 4 ? 2 : from;
      return $(part).animate(frames(at[i], at[i + 1]!), timing).finished;
    }));

  // Back or Forward while the panel is still rising: the reader has gone elsewhere, so don't.
  let left = false;
  const onPop = () => { left = true; };
  window.addEventListener('popstate', onPop);

  try {
    const rise = { duration: COVER, easing: RISE, fill: 'both' } as const;
    // (In the light, the page is not dimmed: it washes out.)
    if (!light) dim.animate({ opacity: [0, 0.75] }, rise);
    const markAt = light ? light.mark : 240;
    const pace = light?.pace ?? 1;
    // The mark is whole before the page changes. Drawing a page stalls the browser for 30 to 90ms
    // (more on a phone), and it used to land mid-swing, freezing the arc (owner, 2026-12-22: stutter).
    // Now nothing on the screen is moving when it happens.
    const whole = markAt === null ? [] : [
      ring.animate({ transform: ['scale(0.55)', 'none'], opacity: [0, 1] }, { duration: 520 * pace, delay: markAt, easing: SETTLE, fill: 'both' }),
      arc.animate({ transform: ['rotate(-110deg) scale(0.8)', 'none'], opacity: [0, 1] }, { duration: 560 * pace, delay: markAt + 60, easing: SETTLE, fill: 'both' }),
    ];
    // (The panel's contents hold still on the screen while its edge travels over them: `still`.)
    if (markAt === null) mark.remove();
    await Promise.all([light ? play(light.cover) : run(0, rise), ...whole.map((a) => a.finished)]);
    await frame();

    window.removeEventListener('popstate', onPop);
    cover();
    if (!left) swap();
    await frame();
    await Promise.all([calm(), firstPhoto()]);

    const lift = { duration: LIFT, easing: LEAVE, fill: 'both' } as const;
    // The next page can be used as soon as the panel starts to leave.
    el.style.pointerEvents = 'none';
    el.dataset.leaving = '';
    running = false;
    if (!light?.emerge) dim.animate({ opacity: [0.75, 0] }, { ...lift, duration: light?.dim ?? LIFT, delay: light?.hold ?? 0 });
    // Nothing carries the mark off in these, so it goes first.
    if (name === 'doors' || name === 'fade' || light?.emerge) mark.animate({ opacity: [1, 0] }, { duration: 240, easing: 'ease-out', fill: 'both' });
    if (light?.zoom) zoomOut();
    const dark = document.querySelector('.nx-hero, .sv-hero') ? light?.dark : undefined;
    window.setTimeout(reveal, dark ?? light?.reveal ?? REVEAL_AT);
    await (light ? play(light.leave) : run(1, lift));
  } finally {
    window.removeEventListener('popstate', onPop);
    running = false;
    reveal();
    el.remove();
  }
}
