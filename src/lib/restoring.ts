// Whether the page is being put back where the reader left it (Back or Forward; ScrollToTop's restore,
// up to 1.5s). While it is, Home's and Services' scroll scenes build all at once instead of one per
// idle moment and jump straight to the reader's place instead of trailing there, so the half-built page
// never shows at the restored spot (owner, 2026-12-02: back from a service page, the industries scene
// flashed through the wrong industries before settling). Until the scenes are in place, <html
// data-restoring> keeps Home and Services hidden (home.css), at most 700ms; other pages ignore it.
let until = 0;
let cap = 0;

export function markRestoring(ms = 1500) {
  until = performance.now() + ms;
  document.documentElement.setAttribute('data-restoring', '');
  window.clearTimeout(cap);
  cap = window.setTimeout(restored, 700);
}

export function isRestoring() {
  return typeof performance !== 'undefined' && performance.now() < until;
}

/** The scenes are in place: show the page. */
export function restored() {
  window.clearTimeout(cap);
  document.documentElement.removeAttribute('data-restoring');
}
