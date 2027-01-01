// The Record's pictures that plain tweens can't draw (owner, 2026-12-31): the hundred as a split-flap
// departure board and the 45 criteria as a bloom. Both run backwards as well as forwards. The resolved
// page doesn't use this file's motion.
import { isRestoring } from '../../lib/restoring';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const seg = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Room round the tiles for the last one's glow; nx-record.css pulls the canvas out by the same. */
const BLEED = 40;

// The board's faces: blank, the characters it runs through, and the two it lands on.
const CHARS = 'ARES0123456789COLORADO';
const BLANK = 0;
const LIT = CHARS.length + 1;
const HOT = CHARS.length + 2; // the last tile, which carries the rust light
const FLIP = 95; // ms for one flap to fall, running through the characters
const LAND = 190; // the last one, slow enough to follow

type Tile = { at: number; queue: number[]; t: number; wait: number; on: boolean; order: number };

/**
 * 100 split-flap tiles on a canvas laid over the squares (owner, 2026-12-31: like an airport's departure
 * board; one slow flip tied to the scroll read as a fade). `draw(u)` only says which tiles are due: from
 * 0.08 to 0.52 of the figure's turn, top left corner to bottom right, they go to white, the last one rust;
 * from 0.82 they go back to blank. Each then falls in its own time, as a board does: the top half drops
 * forward over the bottom one, through a few characters, and lands.
 */
export function flipTiles(canvas: HTMLCanvasElement, grid: HTMLElement) {
  const c = canvas.getContext('2d');
  let size = 0;
  let dpr = 1;
  let want = 0;
  let raf = 0;
  let before = 0;
  let stopped = false;
  let faces: HTMLCanvasElement[] = [];
  const tiles: Tile[] = Array.from({ length: 100 }, (_, i) => ({
    at: BLANK, queue: [], t: 0, wait: 0, on: false, order: (Math.floor(i / 10) + (i % 10) * 0.8) / 16.2,
  }));
  const metrics = () => {
    const gap = size / 60;
    return { gap, s: (size - 9 * gap) / 10 };
  };

  // Each face is drawn once, whole; the flaps are its halves.
  const paint = () => {
    const { s } = metrics();
    const px = Math.max(2, Math.round(s * dpr));
    const family = getComputedStyle(document.documentElement).getPropertyValue('--ds-data') || 'monospace';
    faces = Array.from({ length: HOT + 1 }, (_, f) => {
      const face = document.createElement('canvas');
      face.width = px;
      face.height = px;
      const g = face.getContext('2d')!;
      const lit = f >= LIT;
      // The lower half sits a shade under the upper one, as flaps lit from above do.
      const [top, foot] = f === HOT ? ['#f3ccae', '#eec2a2'] : lit ? ['#f1f3f5', '#e9ebee'] : ['#22262c', '#181b20'];
      g.beginPath();
      g.roundRect(0, 0, px, px, Math.max(1, px * 0.06));
      g.clip();
      g.fillStyle = top;
      g.fillRect(0, 0, px, px / 2);
      g.fillStyle = foot;
      g.fillRect(0, px / 2, px, px / 2);
      if (f > BLANK && !lit) {
        g.fillStyle = '#eef0f2';
        g.font = `400 ${px * 0.74}px ${family}`;
        g.textAlign = 'center';
        const m = g.measureText('0');
        g.fillText(CHARS[f - 1], px / 2, px / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      }
      return face;
    });
  };

  const half = (face: number, lower: boolean, x: number, y: number, s: number) => {
    const img = faces[face];
    c!.drawImage(img, 0, lower ? img.height / 2 : 0, img.width, img.height / 2, x, lower ? y + s / 2 : y, s, s / 2);
  };
  const shade = (x: number, y: number, w: number, h: number, a: number) => {
    c!.fillStyle = `rgb(0 0 0 / ${a.toFixed(3)})`;
    c!.fillRect(x, y, w, h);
  };
  const hinge = (x: number, y: number, s: number) => {
    const h = Math.max(1, s * 0.03);
    c!.fillStyle = '#000';
    c!.fillRect(x, y + s / 2 - h / 2, s, h);
    // The pins the flaps turn on, at each side.
    const n = s * 0.055;
    c!.fillRect(x, y + s / 2 - n * 1.3, n, n * 2.6);
    c!.fillRect(x + s - n, y + s / 2 - n * 1.3, n, n * 2.6);
  };

  const render = () => {
    if (!c || !size || !faces.length) return;
    c.clearRect(-BLEED, -BLEED, size + 2 * BLEED, size + 2 * BLEED);
    const { gap, s } = metrics();
    const place = (i: number) => [(i % 10) * (s + gap), Math.floor(i / 10) * (s + gap)] as const;
    if (tiles[99].at === HOT && !tiles[99].queue.length) {
      const [x, y] = place(99);
      c.shadowColor = 'rgb(188 111 64 / 0.8)';
      c.shadowBlur = 28 * dpr;
      c.fillStyle = '#f0c7a8';
      c.fillRect(x + 1, y + 1, s - 2, s - 2);
      c.shadowBlur = 0;
    }
    // What sits still first, so a flap coming forward passes over its neighbors.
    tiles.forEach((tile, i) => {
      const [x, y] = place(i);
      const turning = tile.queue.length > 0 && tile.wait <= 0;
      half(turning ? tile.queue[0] : tile.at, false, x, y, s);
      half(tile.at, true, x, y, s);
      if (turning) {
        const k = tile.t ** 1.6;
        shade(x, y, s, s / 2, 0.55 * (1 - k)); // the new top, behind the flap
        shade(x, y + s / 2, s, s / 2, 0.6 * k); // the flap's shadow on the half it falls onto
      }
      hinge(x, y, s);
    });
    tiles.forEach((tile, i) => {
      if (!tile.queue.length || tile.wait > 0) return;
      const [x, y] = place(i);
      // Falling, so it gathers speed; the free edge comes toward the eye as it passes level.
      const angle = Math.PI * tile.t ** 1.6;
      const lean = Math.sin(angle);
      const near = 1 / (1 - lean * 0.2);
      const reach = (s / 2) * Math.cos(angle) * near; // above the hinge, then below it
      const lower = reach < 0;
      const img = faces[lower ? tile.queue[0] : tile.at];
      const h = img.height / 2;
      const strips = 6;
      for (let n = 0; n < strips; n++) {
        const a = n / strips; // from the hinge out
        const b = (n + 1) / strips;
        const w = s * lerp(1, near, (a + b) / 2);
        const y1 = y + s / 2 - reach * (lower ? a : b);
        const y2 = y + s / 2 - reach * (lower ? b : a);
        c.drawImage(img, 0, lower ? h + a * h : h - b * h, img.width, h / strips, x + (s - w) / 2, y1, w, y2 - y1 + 0.3);
      }
      c.fillStyle = `rgb(0 0 0 / ${(lower ? 0.5 * lean : 0.35 * lean).toFixed(3)})`;
      c.beginPath();
      c.moveTo(x, y + s / 2);
      c.lineTo(x + s, y + s / 2);
      c.lineTo(x + s / 2 + (s * near) / 2, y + s / 2 - reach);
      c.lineTo(x + s / 2 - (s * near) / 2, y + s / 2 - reach);
      c.fill();
      // The flap's own edge catches the light.
      c.fillStyle = `rgb(255 255 255 / ${(0.5 * lean).toFixed(3)})`;
      c.fillRect(x + (s - s * near) / 2, y + s / 2 - reach - 0.5, s * near, 1);
    });
  };

  // Which tiles are due, read once a frame: a re-measure puts the scene at its start and back within one.
  const due = () => {
    const turned = tiles.filter((tile) => {
      const slack = tile.on ? 0.012 : 0; // so a resting finger at the line doesn't chatter
      return (want > 0.08 + tile.order * 0.44 - slack && want < 0.82 + tile.order * 0.08 + slack) !== tile.on;
    });
    if (!turned.length) return;
    const first = Math.min(...turned.map((tile) => tile.order));
    turned.forEach((tile) => {
      tile.on = !tile.on;
      const i = tiles.indexOf(tile);
      const end = !tile.on ? BLANK : i === 99 ? HOT : LIT;
      const idle = !tile.queue.length;
      const through = Array.from({ length: tile.on ? 3 + ((i * 7) % 4) : 1 + (i % 2) }, (_, n) => 1 + ((i * 13 + n * 5) % CHARS.length));
      // A flap already falling finishes its fall, then the tile turns to its new face.
      tile.queue = idle ? [...through, end] : [tile.queue[0], through[0], end];
      // A fast scroll makes many due at once: they still go in a wave across the board.
      if (idle) {
        tile.t = 0;
        tile.wait = (tile.order - first) * 700;
      }
    });
  };

  const settle = () => tiles.forEach((tile) => {
    if (tile.queue.length) tile.at = tile.queue[tile.queue.length - 1];
    tile.queue = [];
    tile.t = 0;
    tile.wait = 0;
  });

  const tick = (now: number) => {
    raf = 0;
    const dt = before ? Math.min(40, now - before) : 16;
    due();
    if (isRestoring()) settle(); // back on the page partway down: already turned
    let busy = false;
    tiles.forEach((tile) => {
      if (!tile.queue.length) return;
      busy = true;
      if (tile.wait > 0) {
        tile.wait -= dt;
        return;
      }
      tile.t += dt / (tile.queue.length === 1 ? LAND : FLIP);
      if (tile.t < 1) return;
      tile.at = tile.queue.shift()!;
      tile.t = tile.queue.length ? tile.t - 1 : 0;
    });
    render();
    before = busy ? now : 0;
    if (busy) raf = requestAnimationFrame(tick);
  };

  const draw = (u: number) => {
    want = u;
    if (!raf && !stopped) raf = requestAnimationFrame(tick);
  };

  const fit = () => {
    size = grid.clientWidth;
    dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1)) /* 3x phones: as crisp to the eye, under half the pixels */;
    canvas.width = Math.round((size + 2 * BLEED) * dpr);
    canvas.height = canvas.width;
    c?.setTransform(dpr, 0, 0, dpr, BLEED * dpr, BLEED * dpr);
    if (size) paint();
    render();
  };
  const ro = new ResizeObserver(fit);
  ro.observe(grid);
  fit();
  document.fonts?.ready.then(() => !stopped && fit()); // the characters in the data face
  return {
    draw,
    stop: () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
    },
  };
}

/** Where each of the 45 dots rests: seeds packed round a center, as percentages of the picture. */
const TURN = 2.39996; // the golden angle
const radius = (i: number) => 45 * Math.sqrt((i + 0.35) / 44.35);
export const BLOOM = Array.from({ length: 45 }, (_, i) => ({
  x: (50 + Math.cos(i * TURN) * radius(i)).toFixed(2),
  y: (50 + Math.sin(i * TURN) * radius(i)).toFixed(2),
}));

/** The dots turn outward from the center into place, one after another, by 0.63 of the figure's turn; from
 * 0.76 to 0.95 they wind back in the same way, the last one out first in (owner, 2026-12-31: it only faded). */
export function bloom(dots: HTMLElement[], size: number, turn: number) {
  const u = turn > 0.76 ? lerp(0.63, 0.03, seg(turn, 0.76, 0.95)) : turn;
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
