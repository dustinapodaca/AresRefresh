import { forwardRef, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motionAllowed } from './engine';

/**
 * The Scroll cue on a phone pan (owner, 2026-12-04; lib/stickyPan.ts panCue and placeCue, home.css). It
 * is fixed to the screen, so it renders at the end of <body>, outside the section: where the browser has
 * no scroll-driven animations the section itself is pinned by GSAP, and a fixed element inside it was
 * placed against the section, off the bottom of the screen. Added after mount, and only where motion
 * runs: the resolved page has no pan to cue, and the prerender (an automated browser, so no motion) would
 * otherwise write it into the static HTML.
 */
const PanCue = forwardRef<HTMLParagraphElement>(function PanCue(_props, ref) {
  const [mounted, setMounted] = useState(false);
  useLayoutEffect(() => setMounted(motionAllowed()), []);
  if (!mounted) return null;
  return createPortal(
    <p ref={ref} className="nx-pan-cue ds-data" aria-hidden="true">
      Scroll
    </p>,
    document.body,
  );
});

export default PanCue;
