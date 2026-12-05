import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { isRestoring, restored } from '../../lib/restoring';

// The scroll engine for Home (home-flora, 2026-10-20): GSAP ScrollTrigger for pins and
// scrubbed timelines, on the browser's own scrolling. Loaded on this page only, after first
// paint, so no other page carries it. Native scroll (owner, 2026-10-21): the Lenis glide felt
// weighted; flora.ai scrolls like any page, so the wheel and trackpad move the page directly and
// only the animations ease. (The `?glide` switch to compare the Lenis glide was removed with the
// other option switches, owner 2026-10-25.)
//
// The resolved page is the default: the prerender (an automated browser), no JavaScript, and
// reduced motion get every section laid out and fully visible, with nothing pinned or scrubbed.
// Once the engine loads it sets <html data-nx-motion="on">, and the sections' motion layouts
// switch on from that attribute. `?motion` forces the engine on in an automated browser (for
// Playwright checks).

export type Engine = {
  gsap: typeof GsapType;
  ScrollTrigger: typeof ScrollTriggerType;
};

let enginePromise: Promise<Engine | null> | null = null;
let quieted = false;
let engine: Engine | null = null;

export function motionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const forced = new URLSearchParams(window.location.search).has('motion');
  if (navigator.webdriver && !forced) return false;
  return true;
}

/** ScrollTrigger.refresh, keeping the reader where they are (2026-10-23). A refresh sets the page to
 * the top to measure, then restores the position it last cached; a reader who had just scrolled
 * (in the first moments after load, while the scenes and the phone deck settle) was sent back up. */
export function refreshInPlace(ScrollTrigger: typeof ScrollTriggerType) {
  const y = window.scrollY;
  ScrollTrigger.refresh();
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
}

// No transitions while ScrollTrigger measures (2026-12-02), whoever asks (this file, a scene, a resize):
// measuring puts every scene back at its start for a moment and reads the layout, which commits that
// start state, so the industries brief faded the first industry in and out over the reader's own
// (owner: "bouncing" after Back). <html data-refreshing> (home.css) turns them off until two frames after.
function quietRefreshes(ScrollTrigger: typeof ScrollTriggerType) {
  const root = document.documentElement;
  ScrollTrigger.addEventListener('refreshInit', () => root.setAttribute('data-refreshing', ''));
  ScrollTrigger.addEventListener('refresh', () => {
    void root.offsetHeight;
    requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute('data-refreshing')));
  });
}

// When the reader last scrolled, so a re-measure can wait for them to stop: a refresh mid-fling
// cancels the fling (and can put the page back where it was).
let lastScroll = 0;
if (typeof window !== 'undefined') window.addEventListener('scroll', () => (lastScroll = performance.now()), { passive: true });

/** refreshInPlace, once the reader has not scrolled for a quarter of a second (2026-10-23). For the
 * re-measures that can wait: fonts landing, the phone deck replacing the stacked list. */
export function refreshWhenSettled(ScrollTrigger: typeof ScrollTriggerType) {
  const attempt = () => {
    if (performance.now() - lastScroll < 250) window.setTimeout(attempt, 150);
    else refreshInPlace(ScrollTrigger);
  };
  attempt();
}

export function loadEngine(): Promise<Engine | null> {
  if (enginePromise) return enginePromise;
  if (!motionAllowed()) {
    // No scenes to rebuild (reduced motion): nothing to wait for on Back.
    restored();
    return (enginePromise = Promise.resolve(null));
  }
  enginePromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
    ([g, st]) => {
      const gsap = g.gsap;
      const ScrollTrigger = st.ScrollTrigger;
      // Registering measures the page too (and jumps it to the top and back): keep the reader's place.
      const y = window.scrollY;
      gsap.registerPlugin(ScrollTrigger);
      if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
      if (!quieted) {
        quieted = true;
        quietRefreshes(ScrollTrigger);
      }
      document.documentElement.dataset.nxMotion = 'on';
      engine = { gsap, ScrollTrigger };
      // Fonts change line lengths and section heights: measure again once they land.
      document.fonts?.ready.then(() => refreshWhenSettled(ScrollTrigger));
      return engine;
    },
  );
  return enginePromise;
}

/** Tear the engine down when the page unmounts (another route takes over the window). */
export function destroyEngine() {
  if (!engine) {
    enginePromise = null;
    return;
  }
  engine.ScrollTrigger.getAll().forEach((t) => t.kill());
  delete document.documentElement.dataset.nxMotion;
  engine = null;
  enginePromise = null;
}

/** Glide to a scroll position with the browser's smooth scroll. */
export function scrollToY(y: number) {
  window.scrollTo({ top: y, behavior: 'smooth' });
}

/** How far the animations trail the scroll: a short ease, so they settle softly without the page
 * itself feeling weighted (was 0.4 to 0.7 with the Lenis glide; 0.2 until 2026-12-01, when the owner
 * kept native scroll after a Lenis trial and asked for a touch softer: 0.3 tried, 0.25 kept). */
export const SCRUB = 0.25;

// Building the scenes (owner, 2026-12-02). Every section builds its scene as the engine loads, all in one
// go, with no re-measure of the whole page after each (each ScrollTrigger measures itself as it is
// created, and they are created in page order, so pins above are already in place). Home's hero keeps the
// terrain and the light back until this has run (Hero.tsx), so the opening never competes with it and
// the scenes are ready for the reader's first scroll. (Before 2026-12-01 each scene re-measured the whole
// page: a 0.3s freeze as the light came up. Tried and dropped on 2026-12-02: one scene per idle moment,
// held through the load-in, which stuttered a quick first scroll; and the same from 250ms into the
// load-in, which stalled the terrain inside the letters.)
//
// Coming back to a page partway down (Back or Forward, lib/restoring.ts): each scrubbed scene is also
// put at the reader's place at once (no trailing through the steps between), and the page stays hidden
// until it has.
let settleQueued = false;

/** Coming back mid-page, every scrubbed scene starts at the top of its timeline and would trail its
 * way down to the reader's place, showing each step on the way (the industries ran through four of
 * them). Put each one at the scroll position at once, for a few frames while the restore settles, and
 * show the page two frames after (2026-12-02). */
function snapScrubs(ScrollTrigger: typeof ScrollTriggerType) {
  let n = 0;
  const step = () => {
    n += 1;
    if (n <= 4) {
      // Read the scroll now (so each scrub tween has its target), then finish every tween at once.
      ScrollTrigger.update();
      ScrollTrigger.getAll().forEach((t) => {
        const tw = t.getTween();
        if (tw) tw.progress(1);
      });
    }
    // Show the page two frames after the last jump, once every state has been drawn with no
    // transitions (home.css), so nothing starts its fade or slide as it shows.
    if (n === 6) return restored();
    requestAnimationFrame(step);
  };
  step();
}

function afterBuild(e: Engine) {
  if (!isRestoring() || settleQueued) return;
  settleQueued = true;
  queueMicrotask(() => {
    settleQueued = false;
    snapScrubs(e.ScrollTrigger);
    refreshWhenSettled(e.ScrollTrigger);
  });
}

/**
 * Runs `setup` inside a gsap.context scoped to `ref` once the engine is loaded. Everything the
 * setup creates (tweens, ScrollTriggers, matchMedia blocks) is reverted on unmount. With no
 * engine (reduced motion, prerender) setup never runs and the section stays resolved.
 */
export function useScene(
  ref: RefObject<HTMLElement>,
  setup: (e: Engine, root: HTMLElement) => void | (() => void),
) {
  useEffect(() => {
    let dead = false;
    let ctx: gsap.Context | undefined;
    let extra: void | (() => void);
    loadEngine().then((e) => {
      const root = ref.current;
      if (!e || dead || !root) return;
      // Building a scene measures each of its triggers, and each measure jumps to the top and back to
      // a cached position: keep the reader where they were through all of it (2026-10-23).
      const y = window.scrollY;
      ctx = e.gsap.context(() => {
        extra = setup(e, root);
      }, root);
      e.ScrollTrigger.sort();
      if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
      afterBuild(e);
    });
    return () => {
      dead = true;
      if (typeof extra === 'function') extra();
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** The scroll-read headline (flora-like): each word rises from faint to full ink as the line
 * travels up the screen, scrubbed, so scrolling back un-reads it.
 * `lazy: false` (2026-12-04, owner: "Quality over quantity" and "Where we work" skipped): creating the
 * trigger re-measures the scenes above, and one with invalidateOnRefresh (Prime's, Quality's pin) is
 * reverted while that runs; a lazy first render landed inside that revert and cleared the words'
 * faint start instead of setting it, so each word sat at full ink until its turn, then dropped to
 * faint and read in again. Written at once, the start state is in place before anything measures. */
export function readIn(e: Engine, el: Element | null, start = 'top 88%', end = 'top 50%') {
  if (!el) return;
  const ws = el.querySelectorAll('.nx-w');
  if (!ws.length) return;
  e.gsap.fromTo(
    ws,
    { opacity: 0.12, yPercent: 38 },
    { opacity: 1, yPercent: 0, ease: 'none', stagger: 0.1, lazy: false, scrollTrigger: { trigger: el, start, end, scrub: true } },
  );
}

/** Whether a headline's words are split into spans (2026-12-05, the SEO / AI visibility handoff): only
 * where the engine runs, and only after hydration. The prerendered page, no JavaScript, reduced motion,
 * and automated browsers keep the headline as plain text, so the static HTML has each word once (it
 * held the screen-reader copy and the word spans, which text extractors read twice). Set in a layout
 * effect, so the spans are in place before paint and before any scene (which waits on the engine's
 * import) looks for them. */
export function useSplitWords(): boolean {
  const [split, setSplit] = useState(false);
  useLayoutEffect(() => {
    if (motionAllowed()) setSplit(true);
  }, []);
  return split;
}

function Words({ text }: { text: string }) {
  const split = useSplitWords();
  if (!split) return <>{text}</>;
  const parts = text.split(' ');
  return (
    <>
      <span className="nx-sr">{text}</span>
      {parts.map((w, i, all) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={i} className="nx-w" aria-hidden="true">
          {w}
          {i < all.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/** A headline's words as spans for the scroll-read reveal (the h2 keeps the full text for screen
 * readers); plain text until the engine can run (useSplitWords). */
export function words(text: string) {
  return <Words text={text} />;
}
