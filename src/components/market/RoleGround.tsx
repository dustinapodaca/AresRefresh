import { lazy, Suspense, useEffect, useState } from 'react';

// The ground behind every role page's opening. React Bits' GradientWaves (owner, 2026-12-17: "try playing
// with this one instead"; GradientASCII in shade blocks before it that day, `e70faa6`, and ReactDrops'
// Topographic Flow contours from 2026-10-26): a rust sea seen from above, rolling slowly toward the reader
// and fading into a deep rust haze at its horizon; the light follows the cursor and a click on the black
// sends a swell in. It loads on its own after the page, and only in a real browser: the prerender and
// automated checks (unless ?motion) keep the plain black hero, so the static page never changes. It pauses
// off screen and holds still under reduced motion (the component's own handling). Opacity 0.35 keeps ink
// faint text (breadcrumbs, sheet labels) at 4.5:1 over the brightest crest (measured 2026-12-17: 4.63; 0.6
// read better but fell to 3.6).
const GradientWaves = lazy(() => import('./GradientWaves'));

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
          <GradientWaves
            horizonColor="#3a1a0a"
            waveColor="#8b4920"
            crestColor="#e0884f"
            speed={0.2}
            amplitude={2.6}
            relief={1}
            lightAngle={60}
            waveScale={0.8}
            waveRatio={0.6}
            swell={40}
            turbulence={12}
            opacity={0.35}
            grain={0.15}
            intro={false}
          />
        </Suspense>
      )}
    </div>
  );
}
