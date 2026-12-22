// When a page's opening may play (owner, 2026-12-22: nothing in a hero starts behind the page
// transition; it plays as the panel sweeps off, like a reveal). lib/pageCurtain.ts covers the page
// before it changes and reveals it partway through the lift; a page's own load-in goes through
// onReveal(), which runs it at once when nothing is in the way (a first load, Back, reduced motion).
let covered = false;
const waiting = new Set<() => void>();

export function cover() {
  covered = true;
  // For openings that are CSS alone (the Insights drawing, insights.css).
  document.documentElement.setAttribute('data-covered', '');
}

export function reveal() {
  if (!covered) return;
  covered = false;
  document.documentElement.removeAttribute('data-covered');
  const run = [...waiting];
  waiting.clear();
  run.forEach((f) => f());
}

export const isCovered = () => covered;

/** Run `play` once the page is in view. Returns a cancel, for an effect's cleanup. */
export function onReveal(play: () => void) {
  if (!covered) {
    play();
    return () => {};
  }
  waiting.add(play);
  return () => void waiting.delete(play);
}
