import { lazy, Suspense, useEffect, useState } from 'react';

// The ground behind every role page's opening (owner, 2026-12-17: the Topographic Flow contours it had
// since 2026-10-26 removed; "play with [GradientASCII] in our rust and make it subtle"). React Bits'
// GradientASCII (the Home trial's copy, home/GradientASCII.tsx): a faint band of rust light across the hero
// under a grid of shade blocks (░ ▒ ▓ █, owner 2026-12-17: "try blocks instead and maybe slightly more
// subtle"; binary 0s and 1s before that day), about a third of them out of focus for depth, the cursor scrambling the ones under it. It
// loads on its own after the page, and only in a real browser: the prerender and automated checks (unless
// ?motion) keep the plain black hero, so the static page never changes. It pauses off screen and holds still
// under reduced motion (the component's own handling). The wash is kept at 0.16 so ink faint text over its
// brightest part stays above 4.5:1 (measured 2026-12-17: 4.6 at 0.18, 4.95 at 0.12).
const GradientASCII = lazy(() => import('../home/GradientASCII'));

export default function RoleGround() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has('motion');
    if (!navigator.webdriver || forced) setOn(true);
  }, []);
  return (
    <div className="ds-mk-terrain" aria-hidden="true">
      {on && (
        <Suspense fallback={null}>
          <GradientASCII
            colors={['#3a1a0a', '#5a2a10', '#8b4920', '#bc6f40']}
            shape="pinch"
            characters={' ░▒▓█'}
            fontFamily={"'PP Fraktion Mono', ui-monospace, Menlo, monospace"}
            cellSize={15}
            density={0.6}
            glyphOpacity={0.6}
            gradientOpacity={0.16}
            glow={0.2}
            depthOfField={0.3}
            flicker={0.3}
            softness={0.8}
            scale={1.6}
            flow={0.8}
            speed={0.6}
            grain={0.03}
            scrambleRadius={0.08}
            clickEffect="none"
          />
        </Suspense>
      )}
    </div>
  );
}
