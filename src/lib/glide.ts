import type Lenis from 'lenis';

// The Lenis glide, back as a preview to compare with native scroll (owner, 2026-12-01). It was
// Home's scroll from 2026-10-20 to 10-21 (the owner found it weighted), then the `?glide` switch
// until 2026-10-25. Now on every page, and lighter (owner, 2026-12-01: "slightly less weighted and a
// bit more responsive"): lerp 0.13 and the wheel at full distance (was 0.09 and 0.9).
//
// `?glide` turns it on and it sticks for the session; `?glide=off` turns it off. Only the mouse
// wheel and trackpad glide (Lenis leaves touch alone, so phones scroll natively either way). Off
// under reduced motion and in automated browsers (the prerender, Lighthouse).

const KEY = 'ares-glide';

export function glideWanted(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.webdriver) return false;
  const asked = new URLSearchParams(window.location.search).get('glide');
  try {
    if (asked === 'off') sessionStorage.removeItem(KEY);
    else if (asked !== null) sessionStorage.setItem(KEY, '1');
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return asked !== null && asked !== 'off';
  }
}

let lenis: Lenis | null = null;
let starting: Promise<Lenis | null> | null = null;
const hooks = new Set<(l: Lenis) => void>();

/** Start the glide if it was asked for. Safe to call more than once. */
export function startGlide(): Promise<Lenis | null> {
  if (starting) return starting;
  if (!glideWanted()) return Promise.resolve(null);
  starting = Promise.all([import('lenis'), import('lenis/dist/lenis.css')]).then(([m]) => {
    lenis = new m.default({ lerp: 0.13, smoothWheel: true, wheelMultiplier: 1, autoRaf: true, allowNestedScroll: true });
    document.documentElement.dataset.glide = 'lenis';
    // The site's `scroll-behavior: smooth` would ease each of Lenis's frames a second time. A rule with
    // !important, since ScrollTrigger writes `smooth` back inline after each refresh.
    if (!document.getElementById('glide-style')) {
      const style = document.createElement('style');
      style.id = 'glide-style';
      style.textContent = 'html[data-glide="lenis"] { scroll-behavior: auto !important; }';
      document.head.appendChild(style);
    }
    hooks.forEach((fn) => fn(lenis!));
    listeners.forEach((fn) => fn(true));
    return lenis;
  });
  return starting;
}

/** Turn the glide on or off in place (the dev switch), and remember it for the session. */
export function setGlide(on: boolean): Promise<Lenis | null> {
  try {
    if (on) sessionStorage.setItem(KEY, '1');
    else sessionStorage.removeItem(KEY);
  } catch {
    /* private mode: this page only */
  }
  const url = new URL(window.location.href);
  url.searchParams.set('glide', on ? 'on' : 'off');
  window.history.replaceState(window.history.state, '', url);
  if (on) return startGlide();
  if (lenis) {
    lenis.destroy();
    lenis = null;
    delete document.documentElement.dataset.glide;
    listeners.forEach((fn) => fn(false));
  }
  starting = null;
  return Promise.resolve(null);
}

const listeners = new Set<(on: boolean) => void>();
/** Hear when the glide turns on or off. Returns the unsubscribe. */
export function watchGlide(fn: (on: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** The running glide, or null (native scroll). */
export function glide(): Lenis | null {
  return lenis;
}

/** Run `fn` with the glide now if it is running, and again each time it starts. Returns the unsubscribe. */
export function onGlide(fn: (l: Lenis) => void) {
  hooks.add(fn);
  if (lenis) fn(lenis);
  return () => {
    hooks.delete(fn);
  };
}

/** Drop any glide in progress and take the page where it is now (after a page change jumps it). */
export function settleGlide() {
  if (!lenis) return;
  lenis.stop();
  lenis.start();
}
