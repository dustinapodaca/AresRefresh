import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { settleGlide, startGlide } from '../lib/glide';

// The `?glide` preview (owner, 2026-12-01; lib/glide.ts): starts Lenis when asked for, drops any glide
// in progress when the page changes (so a new page that opens at the top isn't carried down by the
// old page's glide), and on the dev server shows a Native / Lenis switch at the bottom left. Each
// side reloads the same page with the glide on or off.
export default function GlideSwitch() {
  const { pathname, search, hash } = useLocation();
  const [on, setOn] = useState(false);

  useEffect(() => {
    startGlide().then((l) => setOn(!!l));
  }, []);

  useEffect(() => {
    settleGlide();
  }, [pathname]);

  if (!import.meta.env.DEV) return null;
  const href = (glide: boolean) => {
    const q = new URLSearchParams(search);
    q.set('glide', glide ? 'on' : 'off');
    return `${pathname}?${q.toString()}${hash}`;
  };
  const box: React.CSSProperties = {
    position: 'fixed',
    left: 12,
    bottom: 12,
    zIndex: 9999,
    display: 'flex',
    padding: 3,
    gap: 3,
    borderRadius: 4,
    background: 'rgb(12 13 15 / 0.94)',
    boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.16), 0 12px 32px rgb(0 0 0 / 0.5)',
    font: '500 13px/1 var(--font-sans), system-ui, sans-serif',
  };
  const tab = (active: boolean): React.CSSProperties => ({
    padding: '8px 12px',
    borderRadius: 2,
    textDecoration: 'none',
    color: active ? '#000' : 'rgb(255 255 255 / 0.72)',
    background: active ? '#fff' : 'transparent',
  });
  return (
    <nav aria-label="Scroll preview" style={box}>
      <a href={href(false)} style={tab(!on)} aria-current={!on ? 'true' : undefined}>
        Native
      </a>
      <a href={href(true)} style={tab(on)} aria-current={on ? 'true' : undefined}>
        Lenis
      </a>
    </nav>
  );
}
