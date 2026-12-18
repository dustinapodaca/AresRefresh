import { lazy, Suspense, useEffect, useState } from 'react';

// The ground behind every role page, the whole length of it (owner, 2026-12-17: "you can barely see it and i
// need it to span the length of the page"). React Bits' GradientWaves ("try playing with this one instead";
// GradientASCII in shade blocks before it that day, `e70faa6`, and ReactDrops' Topographic Flow contours from
// 2026-10-26, only behind the opening): a rust sea seen from above, held fixed to the screen while the page
// scrolls over it, rolling slowly toward the reader into a deep rust haze; the light follows the cursor and a
// click on the black sends a swell in. The footer's own canvas covers it as the footer comes up. At 0.6 the
// brightest crest would take ink faint text below 4.5:1, so these pages set ink faint a step lighter
// (dossier.css, `.ds-mk[data-waves]`). Drawn at 1x: the sea is soft, and a full-screen ray march at 2x is
// heavy on phones. It loads on its own after the page, and only in a real browser: the prerender and
// automated checks (unless ?motion) keep the plain black page, so the static page never changes. It pauses
// when the tab is hidden and holds still under reduced motion (the component's own handling).
const GradientWaves = lazy(() => import('./GradientWaves'));

export default function RoleGround() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has('motion');
    if (!navigator.webdriver || forced) setOn(true);
  }, []);
  return (
    <div className="ds-mk-waves" aria-hidden="true">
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
            opacity={0.6}
            dpr={1}
            grain={0.15}
            intro={false}
          />
        </Suspense>
      )}
    </div>
  );
}
