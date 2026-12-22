import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Arrow from '../Arrow';
import PhoneIcon from '../PhoneIcon';
import { GSA_ELIBRARY } from './links';
import { responsive } from '../../lib/responsive';
import { terrainMode } from '../../lib/terrainSupport';
import { loadEngine, motionAllowed, useScene, SCRUB } from './engine';
import { TABLET, TABLET_WIDE } from '../../lib/ranges';
import { onReveal } from '../../lib/reveal';

// Hero, "The ground" (home-flora, 2026-10-20). One visual, no floating images (owner): the
// headline is cut out of the black, a window onto the rust terrain moving behind it. Scrolling
// holds the screen, lifts the copy away, and flies the camera into the C of "Colorado" (was the F of "Front") until the
// stroke fills the window and the land is all there is; then the land dims under 01 Record.
//
// How the window works: the ground (a rust light with the terrain screened over it) sits under a
// black layer that holds the headline in white with mix-blend-mode: multiply. Black times the
// ground is black; white times the ground is the ground. The h1 is real text throughout.

const Topography = lazy(() => import('./Topography'));
const VantaGradient = lazy(() => import('./VantaGradient'));
const GradientASCII = lazy(() => import('./GradientASCII'));
const LightPillar = lazy(() => import('./LightPillar'));
const Grainient = lazy(() => import('./Grainient'));
// ?ground=rays (owner, 2026-12-17): React Bits' ParticleRays in the site's rust, light shafts and drifting motes.
const ParticleRays = lazy(() => import('./ParticleRays'));
// The ground behind the letters (Deidre, via the owner, 2026-12-16: try a moving gradient in place of the
// terrain), to compare at /?ground=grain|terrain|copper|ascii|pillar|rays. `grain` is the default (owner,
// 2026-12-16): React Bits' Grainient, a smooth sweep of the site's rust with a slow grain. `terrain` is the
// Topography contours over the rust light (the default until then); `copper` is Vanta Supply's "Fall ·
// Copper" gradient (VantaGradient.tsx), retuned; `ascii` and `pillar` are React Bits' GradientASCII and
// LightPillar in the site's rust. Each is seen through the cut-out letters (owner, 2026-12-16: not full
// bleed behind white type). Our own ribbon, drift, and rays shader was tried the same day and removed (owner); it is in tag
// home-ground-rustfield-option.
const GROUNDS = ['terrain', 'copper', 'ascii', 'pillar', 'grain', 'rays'] as const;
type Ground = (typeof GROUNDS)[number];
const STILL = responsive('/images/hero-topo/terrain-desktop.webp');
const TEL = 'tel:+17196963966';
// The most the headline layer is ever scaled on the fly-in (see measure()).
const MAX_ZOOM = 40;
// Tablets: 600px up to the desktop forms (the layout ranges in dossier.css and lib/ranges.ts).

// The ascii ground's light, from the edge of the shadow to the brightest: deep rust to copper, no pale clay
// (tuned in the letters, 2026-12-16: starting at umber left "Colorado" too dark to read).
const ASCII_COLORS = ['#8b4920', '#bc6f40', '#e0884f', '#ec955c'];

// ?motion forces the engine on in an automated browser for checks (engine.tsx); the grain follows it.
const forcedMotion = () =>
  typeof window !== 'undefined' && !!navigator.webdriver && new URLSearchParams(window.location.search).has('motion');

type Control = { current: Record<string, unknown> & { wake?: () => void } };

// Where a one-letter span's first stroke is, in px from its box's left and top: the middle of the
// glyph's height, and the middle of the first run of ink across that row (the C's left stroke, as the
// F's stem was before). The glyph is drawn on a canvas and its middle row read, so the aim follows the
// font and the letter-spacing (which narrows the box but not the ink). Null if the canvas can't.
function strokeOf(el: HTMLElement): { x: number; y: number } | null {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  const cs = getComputedStyle(el);
  const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  ctx.font = font;
  const t = ctx.measureText(el.textContent || '');
  if (!t.actualBoundingBoxAscent) return null;
  const pad = 4;
  const w = Math.ceil(t.actualBoundingBoxLeft + t.actualBoundingBoxRight) + pad * 2;
  const h = Math.ceil(t.fontBoundingBoxAscent + t.fontBoundingBoxDescent);
  canvas.width = w;
  canvas.height = h;
  ctx.font = font;
  ctx.fillStyle = '#000';
  const ox = pad + t.actualBoundingBoxLeft;
  ctx.fillText(el.textContent || '', ox, t.fontBoundingBoxAscent);
  const y = Math.round(t.fontBoundingBoxAscent - t.actualBoundingBoxAscent / 2);
  const row = ctx.getImageData(0, y, w, 1).data;
  let a = -1;
  let b = -1;
  for (let x = 0; x < w; x++) {
    const on = row[x * 4 + 3] > 128;
    if (on && a < 0) a = x;
    if (!on && a >= 0) { b = x; break; }
  }
  if (a < 0 || b < 0) return null;
  return { x: (a + b) / 2 - ox, y };
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [wide, setWide] = useState(false);
  const control = useRef<Control>({ current: {} }).current;
  const [params] = useSearchParams();
  const asked = params.get('ground');
  const ground: Ground = GROUNDS.includes(asked as Ground) ? (asked as Ground) : 'grain';
  const copper = ground !== 'terrain';
  const groundRef = useRef(ground);
  groundRef.current = ground;

  const terrainWanted = useRef(false);
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!html.dataset.terrain) html.dataset.terrain = terrainMode();
    terrainWanted.current = html.dataset.terrain === 'live';
    // Fetch the terrain's code now, alongside the engine, so mounting it after the scenes waits on nothing.
    if (groundRef.current === 'copper') void import('./VantaGradient');
    else if (groundRef.current === 'ascii') void import('./GradientASCII');
    else if (groundRef.current === 'pillar') void import('./LightPillar');
    else if (groundRef.current === 'rays') void import('./ParticleRays');
    else if (groundRef.current === 'grain') {
      if (terrainWanted.current || forcedMotion()) void import('./Grainient');
    }
    else if (terrainWanted.current) void import('./Topography');
    setWide(window.matchMedia('(min-width: 900px)').matches);
    // Arm the load-in before the first paint, only where motion runs; the prerender and reduced
    // motion keep the lit headline from the start.
    if (motionAllowed()) ref.current?.setAttribute('data-arm', 'true');
  }, []);

  // Build first, then move (owner, 2026-12-02). Every scroll scene on Home builds at once while the
  // hero is still black (engine.tsx: useScene builds as the engine loads), and only then does the
  // terrain start and the light come up, so nothing competes with the opening (scenes built during it
  // stalled the terrain inside the letters) and the scenes are ready for the reader's first scroll
  // (built after it, they stuttered the fly-in into the C). The terrain mounts on the task after the
  // engine has loaded, which is after every scene's build.
  // The light comes up with the land (owner, 2026-12-01: it started before the terrain drew, so the
  // hero hung for a moment and then flowed): where the terrain runs, the load-in starts on its first
  // frame, or 900ms after the terrain is mounted if that hasn't come; with the still, at once.
  // Short phones (owner, 2026-12-04): where the headline and the foot of the first screen don't both fit
  // (an iPhone SE in Safari, small Androids), the proof row moves just under the first screen and the
  // stage fits the window (no 600px floor). Portrait phones only; measured on layout, not on screen, so
  // the load-in's lift and the fly-in's zoom don't count; again once the fonts are in and when the width
  // changes.
  // Tablets (owner, 2026-12-05, decision D): the first screen is one stack, the headline as large as the
  // room above the lead, buttons, and proof row allows (and the width), in the phones' four lines or the
  // desktop's three, whichever sets it larger; what room is left goes half above the headline and half
  // under the proof row, so a tall iPad has no black band and a Fold held sideways no overlap. Measured
  // like the short phones: on layout, again once the fonts are in and when the screen changes size.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const svhNow = () => {
      const probe = document.createElement('div');
      probe.style.cssText = 'position:absolute;top:0;width:0;height:100svh;visibility:hidden';
      document.body.appendChild(probe);
      const svh = probe.offsetHeight;
      probe.remove();
      return svh;
    };
    const fit = () => {
      delete root.dataset.short;
      delete root.dataset.fit;
      delete root.dataset.tall;
      root.style.removeProperty('--nx-hero-fs');
      root.style.removeProperty('--nx-hero-pad');
      const stage = root.querySelector<HTMLElement>('.nx-hero-stage')!;
      const mask = root.querySelector<HTMLElement>('.nx-hero-mask')!;
      const title = root.querySelector<HTMLElement>('.nx-hero-title')!;
      const copy = root.querySelector<HTMLElement>('.nx-hero-copy')!;
      if (window.innerWidth >= 600) {
        // Not in an automated browser (the prerender's 800px window would bake its sizes into the
        // static page for every screen; without the script the CSS sizes stand in).
        if (window.matchMedia(TABLET).matches && !navigator.webdriver) fitTablet(stage, mask, title, copy);
        return;
      }
      const svh = svhNow();
      const titleFoot = mask.offsetTop + title.offsetTop + title.offsetHeight;
      if (copy.offsetTop - titleFoot < 24 || stage.offsetHeight > svh + 1) root.dataset.short = 'true';
    };
    const fitTablet = (stage: HTMLElement, mask: HTMLElement, title: HTMLElement, copy: HTMLElement) => {
      const svh = svhNow();
      // Tall upright tablets from 768px (owner, 2026-12-05: "make the home hero fill the iPad Pro screen
      // better"; iPad Air and both iPad Pros upright): four lines, the lead a step larger (home.css).
      // Set before measuring, since the larger lead makes the foot taller.
      const tall = window.matchMedia(TABLET_WIDE).matches && svh >= 1060 && svh > window.innerWidth * 1.2;
      if (tall) root.dataset.tall = 'true';
      const ms = getComputedStyle(mask);
      const top = parseFloat(ms.paddingTop);
      const width = mask.clientWidth - parseFloat(ms.paddingLeft) - parseFloat(ms.paddingRight);
      const foot = stage.offsetHeight - copy.offsetTop;
      const gap = Math.min(64, Math.max(32, svh * 0.05));
      const room = stage.offsetHeight - top - foot - gap;
      // Each line's width in em, set in the headline's own face and tracking.
      const probe = title.cloneNode(true) as HTMLElement;
      probe.removeAttribute('id');
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;max-width:none;width:auto';
      mask.appendChild(probe);
      const em = (s: string) => {
        probe.textContent = s;
        return probe.getBoundingClientRect().width / 100;
      };
      const four = Math.max(em('Security'), em('officers for'), em('sites across'), em('Colorado'));
      const three = Math.max(em('Security officers'), em('for sites across'), em('Colorado'));
      probe.remove();
      // From 768px (owner, 2026-12-05, decision F): desktop proportions. The desktop's three lines at the
      // desktop's size for the width (12.2vw, 188px at most), smaller only if the height asks; the stack
      // (headline, lead, buttons, proof row) centered in the screen, the room left over split above and
      // below it, with a little more between the headline and the lead on a tall screen.
      if (tall) {
        // Four lines, as large as the width allows up to 16.1vw (165px on a 12.9-inch iPad Pro), so the
        // stack fills the tall screen without the headline taking it over.
        const size = Math.floor(Math.min(window.innerWidth * 0.161, (width / four) * 0.98, room / (4 * 0.88)));
        const spare = Math.max(0, room - 4 * 0.88 * size);
        const extra = Math.min(spare * 0.2, 96);
        root.dataset.fit = '4';
        root.style.setProperty('--nx-hero-fs', `${Math.max(54, size)}px`);
        root.style.setProperty('--nx-hero-pad', `${Math.floor((spare - extra) / 2)}px`);
        return;
      }
      if (window.matchMedia(TABLET_WIDE).matches) {
        const size = Math.floor(Math.min(188, window.innerWidth * 0.122, ((width - 40) / three) * 0.98, room / (3 * 0.88)));
        const spare = Math.max(0, room - 3 * 0.88 * size);
        const extra = Math.min(spare * 0.2, 96);
        root.dataset.fit = '3';
        root.style.setProperty('--nx-hero-fs', `${Math.max(54, size)}px`);
        root.style.setProperty('--nx-hero-pad', `${Math.floor((spare - extra) / 2)}px`);
        return;
      }
      // Three lines run the full width on the first line, so they keep clear of the Scroll cue at the
      // top right; four lines start on "Security", which leaves it room.
      const by4 = Math.min((width / four) * 0.98, room / (4 * 0.88));
      const by3 = Math.min(((width - 40) / three) * 0.98, room / (3 * 0.88));
      const lines = by4 >= by3 ? 4 : 3;
      const size = Math.floor(Math.min(220, Math.max(54, Math.max(by4, by3))));
      const spare = Math.max(0, room - lines * 0.88 * size);
      root.dataset.fit = String(lines);
      root.style.setProperty('--nx-hero-fs', `${size}px`);
      root.style.setProperty('--nx-hero-pad', `${Math.floor(spare / 2)}px`);
    };
    fit();
    let alive = true;
    void document.fonts?.ready.then(() => alive && fit());
    let w = window.innerWidth;
    let h = window.matchMedia(TABLET).matches ? svhNow() : 0;
    const onResize = () => {
      // Phones only when the width changes (the address bar sliding never re-fits); tablets when the
      // screen turns or a split view changes its height too.
      const tablet = window.matchMedia(TABLET).matches;
      const nh = tablet ? svhNow() : 0;
      if (window.innerWidth === w && nh === h) return;
      w = window.innerWidth;
      h = nh;
      fit();
    };
    window.addEventListener('resize', onResize);
    return () => {
      alive = false;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const started = useRef(false);
  const doneTimer = useRef(0);
  const begin = useCallback(() => {
    if (started.current) return;
    started.current = true;
    // Not behind the page transition (lib/reveal.ts).
    onReveal(() => {
      requestAnimationFrame(() => {
        if (ref.current && !ref.current.dataset.in) ref.current.setAttribute('data-in', 'true');
      });
      // After the load-in (its last step ends about 2.3s in), drop its transitions so they never
      // smooth or delay the scroll's own motion.
      doneTimer.current = window.setTimeout(() => {
        if (ref.current?.dataset.in === 'true') ref.current.dataset.in = 'done';
      }, 2600);
    });
  }, []);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Wait for the scenes (the terrain mounts after them), then for the terrain's first frame, 900ms at
    // most; with the still (no terrain), at once.
    if (!mounted) return;
    const cap = window.setTimeout(begin, live ? 900 : 0);
    return () => window.clearTimeout(cap);
  }, [mounted, live, begin]);
  useEffect(() => () => window.clearTimeout(doneTimer.current), []);
  useEffect(() => {
    let cancelled = false;
    loadEngine().then(() =>
      window.setTimeout(() => {
        if (cancelled) return;
        // The terrain and the grain (the default) run only where the inline check says a GPU can
        // (html[data-terrain='live']: no software renderer, no automated browser unless ?motion, no
        // reduced motion); elsewhere the grain's CSS gradient stands in, still. The other trial grounds
        // run wherever WebGL2 does.
        const g = groundRef.current;
        setLive(g === 'terrain' || g === 'grain' ? terrainWanted.current || (g === 'grain' && forcedMotion()) : true);
        setMounted(true);
      }, 0),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useScene(ref, ({ gsap, ScrollTrigger }, root) => {
    const stage = root.querySelector<HTMLElement>('.nx-hero-stage')!;
    const mask = root.querySelector<HTMLElement>('.nx-hero-mask')!;
    const title = root.querySelector<HTMLElement>('.nx-hero-title')!;
    const fly = root.querySelector<HTMLElement>('.nx-fly')!;
    const copy = root.querySelectorAll<HTMLElement>('.nx-hero-copy .nx-hero-lift');
    const cue = root.querySelector<HTMLElement>('.nx-hero-cue')!;
    const ground = root.querySelector<HTMLElement>('.nx-hero-ground')!;
    const card = root.querySelector<HTMLElement>('.nx-hero-card')!;

    // Where to fly: the middle of the fly letter's left stroke (the C of Colorado), and how far to scale. Capped (2026-10-20): the
    // full-window stroke took about 210x, and Chrome on a Mac dropped tiles of a layer that big
    // (the headline came back as a fragment and the nav blanked). The black fades out while it
    // grows, so the land is all there is without the stroke having to cover the window.
    let px = 0;
    let py = 0;
    let scale = 60;
    const measure = () => {
      gsap.set(mask, { clearProps: 'transform' });
      const m = mask.getBoundingClientRect();
      const f = fly.getBoundingClientRect();
      const size = parseFloat(getComputedStyle(title).fontSize);
      // Aim at the middle of the C's left stroke, halfway up (owner, 2026-11-22: the C of "Colorado", into
      // the stroke the way it flew into the F's stem; its open middle was tried and dropped). Falls back
      // to the F's old offsets if the canvas can't measure.
      const stroke = strokeOf(fly);
      px = f.left - m.left + (stroke ? stroke.x : size * 0.15);
      py = f.top - m.top + (stroke ? stroke.y : f.height * 0.56);
      const stem = size * 0.13;
      scale = Math.min(MAX_ZOOM, (window.innerWidth * 1.1) / stem);
      mask.style.transformOrigin = `${px}px ${py}px`;
    };
    measure();

    // Declared before the timeline: when the engine starts with the page already scrolled (a reader
    // who scrolled before the script ran, or Back to Home), ScrollTrigger runs onUpdate while the
    // timeline is still being built, and reaching `tl` or `attached` then threw and left the whole
    // scroll engine half set up (2026-11-22). So a scroll that early is noted, and the copy joins
    // once the timeline exists.
    let attached = false;
    let built = false;
    let early = false;
    const later = gsap.context(() => {}, root);

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: '+=165%',
        pin: stage,
        scrub: SCRUB,
        invalidateOnRefresh: true,
        onRefreshInit: measure,
        onUpdate: (self) => {
          // The camera pitches down and speeds up as we dive in.
          const p = self.progress;
          // Once the reader scrolls, the scroll owns the copy.
          if (p > 0.002) {
            if (built) attachCopy();
            else early = true;
          }
          control.current.tilt = 32 + 30 * p;
          control.current.speed = 0.25 + 1.4 * p * p;
          control.current.wake?.();
        },
      },
    });
    tl.to(
        mask,
        {
          scale: () => scale,
          // Bring the aim point (the C's left stroke) to the middle of the window while it grows (the stage is
          // pinned at the top-left of the window).
          x: () => window.innerWidth / 2 - px,
          y: () => stage.clientHeight / 2 - py,
          duration: 0.8,
          ease: 'power2.in',
          force3D: true,
        },
        0.08,
      )
      // autoAlpha: hidden once faded, so the browser stops drawing the zoomed layer.
      .to(mask, { autoAlpha: 0, duration: 0.24 }, 0.6)
      // The Ares mark in white, dead center, once most of the land shows (owner, 2026-10-22: like a
      // title card in a film), then a beat on it before the stage lets go.
      .fromTo(card, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'power1.out' }, 0.72)
      .to({}, { duration: 0.18 }, 0.86);

    // The land and the mark scroll away together, the land dimming as it goes (it dimmed under the
    // pin before the mark, which would have swallowed it), and a shade rising from its foot so
    // its lower edge melts into the black below instead of a hard line.
    const away = { trigger: root, start: 'bottom bottom', end: 'bottom top', scrub: SCRUB };
    gsap.fromTo(ground, { opacity: 1 }, { opacity: 0.22, ease: 'none', immediateRender: false, scrollTrigger: away });
    gsap.fromTo(root.querySelector('.nx-hero-foot'), { opacity: 0 }, { opacity: 1, ease: 'power1.out', immediateRender: false, scrollTrigger: { ...away, end: 'bottom 75%' } });

    // The copy joins the scroll only once the load-in has finished, or at the first scroll if that
    // comes first (2026-10-22): built mid-load-in (arriving on Home from another page), GSAP
    // recorded the button and proof half faded and held them at opacity 0 until the reader
    // scrolled. So the load-in ends first, then the tweens start from the copy fully shown.
    function attachCopy() {
      if (attached) return;
      attached = true;
      root.dataset.in = 'done';
      tl.fromTo(copy, { yPercent: 0, opacity: 1 }, { yPercent: -40, opacity: 0, stagger: 0.04, duration: 0.25, immediateRender: false }, 0);
      tl.render(tl.time(), false, true);
      // The Scroll cue goes first (owner, 2026-10-22): gone over the first 160px at any screen height.
      later.add(() => {
        gsap.fromTo(
          cue,
          { opacity: 1 },
          { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: root, start: 'top top', end: '+=160', scrub: SCRUB } },
        );
      });
    }
    built = true;
    if (early || root.dataset.in === 'done') attachCopy();
    const watch = new MutationObserver(() => root.dataset.in === 'done' && attachCopy());
    watch.observe(root, { attributes: true, attributeFilter: ['data-in'] });

    return () => {
      watch.disconnect();
      later.revert();
      ScrollTrigger.refresh();
    };
  });

  return (
    <section ref={ref} className="nx-hero" data-ground={ground} aria-labelledby="nx-hero-title">
      <div className="nx-hero-stage">
        <div className="nx-hero-ground" aria-hidden="true">
          <div className="nx-hero-light">
            {copper && live && (
              <Suspense fallback={null}>
                {ground === 'copper' ? (
                  <VantaGradient onReady={begin} />
                ) : ground === 'grain' ? (
                  <Grainient
                    className="nx-hero-gradient"
                    colors={['#3a1a0a', '#5a2a10', '#8b4920', '#bc6f40', '#e0884f']}
                    angle={340}
                    flow={1.25}
                    scale={0.7}
                    speed={2.6}
                    silk={0.35}
                    contrast={1.12}
                    grainAmount={0.07}
                    grainSpeed={1.5}
                    grainSize={1.2}
                    control={control}
                    onReady={begin}
                  />
                ) : ground === 'rays' ? (
                  <ParticleRays
                    color="#bc6f40"
                    particleColor="#e0884f"
                    intensity={1.5}
                    spread={2.5}
                    length={1.4}
                    originX={0.39}
                    angle={10}
                    rayCount={13}
                    particleCount={wide ? 30000 : 16000}
                    sparkle={1.25}
                    hoverRadius={0.43}
                    rippleStrength={1.45}
                    control={control}
                    onReady={begin}
                  />
                ) : ground === 'pillar' ? (
                  <LightPillar
                    topColor="#7a3a16"
                    bottomColor="#c8683a"
                    intensity={1}
                    glowAmount={0.0022}
                    bloom={0.35}
                    pillarWidth={8}
                    pillarHeight={0.55}
                    pillarRotation={18}
                    rotationSpeed={0.15}
                    flow={1.6}
                    noiseIntensity={0.3}
                    quality="high"
                    mixBlendMode="screen"
                    control={control}
                    onReady={begin}
                  />
                ) : (
                  <GradientASCII
                    className="nx-hero-gradient"
                    colors={ASCII_COLORS}
                    shape="pinch"
                    characters={' .:+*#%@'}
                    fontFamily={"'PP Fraktion Mono', ui-monospace, Menlo, monospace"}
                    cellSize={wide ? 20 : 14}
                    density={0.95}
                    glyphOpacity={1}
                    gradientOpacity={1}
                    glow={0.7}
                    flicker={0.25}
                    flow={1.2}
                    scale={1.8}
                    grain={0.06}
                    control={control}
                    onReady={begin}
                  />
                )}
              </Suspense>
            )}
          </div>
          {ground === 'terrain' && (
            <picture className="nx-hero-still">
              <source media="(min-width: 900px)" srcSet={STILL.srcSet} sizes="100vw" />
              <img {...responsive('/images/hero-topo/terrain-phone.webp', '100vw')} alt="Rust contour lines of rolling terrain" decoding="async" />
            </picture>
          )}
          {live && !copper && (
            <Suspense fallback={null}>
              <Topography
                color="#9c4f22"
                lineCount={26}
                lineWidth={1.4}
                elevation={wide ? 0.3 : 0.5}
                scale={wide ? 0.7 : 1}
                detail={wide ? 0.14 : 0.35}
                foreground={0.2}
                tilt={32}
                speed={0.25}
                direction="forward"
                glow={0.9}
                brightness={1.5}
                depthOfField={0.3}
                fog={0.1}
                hoverEffect="lift"
                clickEffect="pulse"
                control={control}
                onReady={begin}
              />
            </Suspense>
          )}
        </div>

        <div className="nx-hero-mask">
          <h1 id="nx-hero-title" className="nx-hero-title">
            {/* "Security officers for sites across Colorado" (owner, 2026-11-22; was "...for Colorado's Front
                Range": Ares went Colorado-wide). Three lines on desktop like before, "Colorado" alone on the last;
                "sites" hands off to 02 The sites we protect. The camera flies into the C's left stroke
                (owner, 2026-11-22). */}
            Security officers for sites across <span className="nx-fly">C</span>olorado
          </h1>
        </div>

        {/* The title card: the mark, and a second Scroll cue at its lower right (owner, 2026-10-22). */}
        <span className="nx-hero-card" aria-hidden="true">
          <span className="nx-hero-logo" />
          <span className="nx-hero-card-cue ds-data">Scroll</span>
        </span>
        <span className="nx-hero-foot" aria-hidden="true" />

        <div className="nx-hero-copy">
          <p className="nx-hero-lead nx-hero-lift">
            From restricted areas and critical sites to offices and campuses: officers trained on your
            post before the first shift.
          </p>
          <div className="nx-hero-actions nx-hero-lift">
            <Link to="/contact" className="ds-btn ds-btn-primary">
              Request a Quote
              <Arrow />
            </Link>
            <a href={TEL} className="ds-link nx-hero-call">
              <PhoneIcon />
              719-696-3966
            </a>
          </div>
          <ul className="nx-hero-proof nx-hero-lift" aria-label="Proof">
            <li>
              {/* The GSA mark (owner, 2026-10-23): the official logo, cropped to its square, 96px for 3x screens. */}
              <img className="nx-hero-gsa" src="/images/gsa-mark.webp" alt="GSA" width={16} height={16} decoding="async" />
              <span>GSA MAS</span>{' '}
              <a href={GSA_ELIBRARY} target="_blank" rel="noopener noreferrer" className="ds-data">
                47QSMS25D009Q
                <Arrow external size={12} />
              </a>
            </li>
            <li>Minority woman-owned (WOSB, WBENC, M/WBE)</li>
            <li>Licensed city by city across Colorado</li>
          </ul>
        </div>
        <p className="nx-hero-cue ds-data nx-hero-lift" aria-hidden="true">
          Scroll
        </p>
      </div>
      {/* On short phones only (data-short, above): the same proof row, just under the first screen. */}
      <ul className="nx-hero-proof nx-hero-proof-below" aria-label="Proof">
        <li>
          {/* The GSA mark (owner, 2026-10-23): the official logo, cropped to its square, 96px for 3x screens. */}
          <img className="nx-hero-gsa" src="/images/gsa-mark.webp" alt="GSA" width={16} height={16} decoding="async" />
          <span>GSA MAS</span>{' '}
          <a href={GSA_ELIBRARY} target="_blank" rel="noopener noreferrer" className="ds-data">
            47QSMS25D009Q
            <Arrow external size={12} />
          </a>
        </li>
        <li>Minority woman-owned (WOSB, WBENC, M/WBE)</li>
        <li>Licensed city by city across Colorado</li>
      </ul>
    </section>
  );
}
