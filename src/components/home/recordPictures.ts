// The Record's pictures that plain tweens can't draw (owner, 2026-12-31): the hundred as split-flap tiles
// and the 45 criteria as a bloom. Both are pure functions of the scroll, so they run backwards as well as
// forwards. The resolved page doesn't use this file's motion.

const INK = '#eef0f2';
const HOT = '#f0c7a8'; // the lit square that carries the rust light
const DARK = '#15171b';
const FLAP = '#2a2e35';
const RIM = '#59606a';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Room round the tiles for the last one's glow; nx-record.css pulls the canvas out by the same. */
const BLEED = 40;

/**
 * 100 dark tiles on a canvas laid over the squares. `draw(u)`: from 0.06 to 0.61 of the figure's turn
 * they flip to white from the top left corner to the bottom right, the last one rust; from 0.84 they
 * flip back to dark as the figure leaves.
 */
export function flipTiles(canvas: HTMLCanvasElement, grid: HTMLElement) {
  const c = canvas.getContext('2d');
  let size = 0;
  let last = 0;

  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    c!.fillStyle = fill;
    c!.fillRect(x, y, w, h);
  };

  const tile = (x: number, y: number, s: number, t: number, hot: boolean) => {
    const half = s / 2;
    const lit = hot ? HOT : INK;
    if (t <= 0) {
      box(x, y, s, s, DARK);
      c!.globalAlpha = 0.7;
      c!.strokeStyle = RIM;
      c!.lineWidth = 1;
      c!.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
      c!.globalAlpha = 1;
    } else if (t >= 1) {
      if (hot) {
        c!.shadowColor = 'rgb(188 111 64 / 0.8)';
        c!.shadowBlur = 28;
      }
      box(x, y, s, s, lit);
      c!.shadowBlur = 0;
    } else {
      // The lit top shows behind the falling flap; past halfway the flap is the lit bottom, in shade.
      box(x, y, s, half, lit);
      box(x, y + half, s, half, DARK);
      const k = Math.cos(t * Math.PI);
      if (k > 0) box(x, y + half - half * k, s, half * k, FLAP);
      else {
        const g = Math.round(150 - 88 * k);
        box(x, y + half, s, half * -k, hot ? lit : `rgb(${g} ${g + 2} ${g + 4})`);
      }
    }
    c!.globalAlpha = 0.55;
    box(x, y + half - 0.5, s, 1, '#000');
    c!.globalAlpha = 1;
  };

  const draw = (u: number) => {
    last = u;
    if (!c || !size) return;
    c.clearRect(-BLEED, -BLEED, size + 2 * BLEED, size + 2 * BLEED);
    const gap = size / 60;
    const s = (size - 9 * gap) / 10;
    for (let i = 0; i < 100; i++) {
      const col = i % 10;
      const row = Math.floor(i / 10);
      const d = (row + col * 0.8) / 16.2;
      const on = seg(u, 0.06 + d * 0.4, 0.21 + d * 0.4);
      const off = seg(u, 0.84 + d * 0.07, 0.91 + d * 0.07);
      tile(col * (s + gap), row * (s + gap), s, on * (1 - off), i === 99);
    }
  };

  const fit = () => {
    size = grid.clientWidth;
    const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1)) /* 3x phones: as crisp to the eye, under half the pixels */;
    canvas.width = Math.round((size + 2 * BLEED) * dpr);
    canvas.height = canvas.width;
    c?.setTransform(dpr, 0, 0, dpr, BLEED * dpr, BLEED * dpr);
    draw(last);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(grid);
  fit();
  return { draw, stop: () => ro.disconnect() };
}

/** Where each of the 45 dots rests: seeds packed round a center, as percentages of the picture. */
const TURN = 2.39996; // the golden angle
const radius = (i: number) => 45 * Math.sqrt((i + 0.35) / 44.35);
export const BLOOM = Array.from({ length: 45 }, (_, i) => ({
  x: (50 + Math.cos(i * TURN) * radius(i)).toFixed(2),
  y: (50 + Math.sin(i * TURN) * radius(i)).toFixed(2),
}));

/** The dots turn outward from the center into place, one after another, by 0.63 of the figure's turn. */
export function bloom(dots: HTMLElement[], size: number, u: number) {
  dots.forEach((dot, i) => {
    const start = 0.03 + (i / 45) * 0.34;
    const k = easeOut(seg(u, start, start + 0.26));
    const a = i * TURN;
    const from = a - (1 - k) * 1.1;
    const r = (radius(i) / 100) * size;
    const now = r * lerp(0.35, 1, k);
    const x = Math.cos(from) * now - Math.cos(a) * r;
    const y = Math.sin(from) * now - Math.sin(a) * r;
    dot.style.opacity = String(k);
    dot.style.transform = k >= 1 ? 'none' : `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${lerp(0.2, 1, k).toFixed(3)})`;
  });
}
