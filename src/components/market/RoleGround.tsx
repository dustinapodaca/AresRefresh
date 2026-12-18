import { lazy, Suspense, useEffect, useState } from 'react';

// The ground behind every role page's opening and "How it works at your site" (owner, 2026-12-17: "you can
// barely see it", then "I dont want it to go past how it works at your site"). React Bits' GradientWaves ("try
// playing with this one instead"; GradientASCII in shade blocks before it that day, `e70faa6`, and ReactDrops'
// Topographic Flow contours from 2026-10-26): a rust sea seen from above, rolling slowly toward the reader out
// of a deep rust haze; the light follows the cursor and a click on the black sends a swell in. It fades into
// the canvas before "What the post covers" (dossier.css, `.ds-mk-sea`). At 0.6 the brightest crest would take
// ink faint text below 4.5:1, so inside the sea ink faint is a step lighter. Drawn at 1x: the sea is soft, and
// a ray march over the whole opening at 2x is heavy on phones. It loads on its own after the page, and only in
// a real browser: the prerender and automated checks (unless ?motion) keep the plain black page, so the static
// page never changes. It pauses off screen and holds still under reduced motion (the component's own handling).
const GradientWaves = lazy(() => import('./GradientWaves'));

export default function RoleGround() {
  const [on, setOn] = useState(false);
  // Phones (owner, 2026-12-17: "on mobile, it needs to be a little higher up, desktop looks okay"): on a tall
  // narrow opening the far haze left the top of the screen black, so the camera looks a little further down
  // (tilt 52, was 64) and sees a little further (fog 22, was 15); the waves start by the headline. And smaller
  // ("less huge ... stretched over the small viewport"): twice as many waves (scale 1.6, was 0.8), lower (1.8,
  // was 2.6), at 0.5 since the steeper faces catch more light (faint text 4.85:1 over the brightest).
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).has('motion');
    if (!navigator.webdriver || forced) setOn(true);
    const q = window.matchMedia('(max-width: 743px)');
    const update = () => setPhone(q.matches);
    update();
    q.addEventListener('change', update);
    return () => q.removeEventListener('change', update);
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
            amplitude={phone ? 1.8 : 2.6}
            relief={1}
            lightAngle={60}
            waveScale={phone ? 1.6 : 0.8}
            waveRatio={0.6}
            swell={40}
            turbulence={12}
            opacity={phone ? 0.5 : 0.6}
            dpr={1}
            grain={0.15}
            intro={false}
            tilt={phone ? 52 : 64}
            fogDepth={phone ? 22 : 15}
          />
        </Suspense>
      )}
    </div>
  );
}
