import { IMAGES } from './images.generated';

// How wide each hero is drawn (2026-10-09, measured): the full-bleed heroes fill tall
// boxes with object-fit: cover, so on phones the photo is drawn well past the screen's
// width. Without these the browser would pick a file too small and the hero would go soft.
// The page's <img> and its preload in <Seo> both read this, so they fetch the same file.
const SIZES: Record<string, string> = {
  '/images/hero6.jpg': '(max-width: 743px) 240vw, (max-width: 1023px) 145vw, (max-width: 1439px) 128vw, 106vw',
  '/images/services-hero/colorado-springs.webp': '(max-width: 743px) 371vw, (max-width: 1023px) 182vw, (max-width: 1439px) 117vw, 101vw',
  '/images/services-hero/union-station.webp': '(max-width: 599px) 160vw, (max-width: 1199px) 105vw, 100vw',
  '/images/services-hero/great-sand-dunes.webp': '(max-width: 599px) 120vw, 100vw',
  '/images/services-hero/union-station-day.webp': '(max-width: 599px) 125vw, 100vw',
  '/images/services-hero/union-station-snow.webp': '(max-width: 599px) 105vw, 100vw',
  // The Request a Quote hero since 2026-12-05 (a 1.53:1 crop; about 128vw on phones, full width from 600px).
  '/images/services-hero/great-sand-dunes-wide.webp': '(max-width: 599px) 130vw, 100vw',
  // Tried for the Request a Quote hero (a 2.72:1 crop, drawn by the band's height: about 225vw on phones,
  // 140vw on tablets, up to 125vw on laptops).
  '/images/services-hero/union-station-17th.webp': '(max-width: 599px) 225vw, (max-width: 1199px) 140vw, 125vw',
  // Services photo options (?photo=): the same opening, so the same measured sizes.
  '/images/services-hero/denver-skyline-dusk.webp': '(max-width: 743px) 371vw, (max-width: 1023px) 182vw, (max-width: 1439px) 117vw, 101vw',
  '/images/services-hero/denver-capitol-night.webp': '(max-width: 743px) 371vw, (max-width: 1023px) 182vw, (max-width: 1439px) 117vw, 101vw',
  // Now the Capability Statement hero (2026-10-12), so it takes that hero's measured sizes.
  '/images/services-hero/denver-sunset.webp': '(max-width: 743px) 256vw, (max-width: 1023px) 142vw, (max-width: 1439px) 118vw, 100vw',
  '/images/about-hero.jpg': '(max-width: 743px) 195vw, (max-width: 1023px) 117vw, 106vw',
  '/images/careers-hero.jpg': '(max-width: 743px) 142vw, 100vw',
  '/images/services-hero/nb-s1-towers.webp': '(max-width: 743px) 148vw, 100vw',
};
const MARKET_HERO = '(max-width: 743px) 170vw, (max-width: 1023px) 105vw, 100vw';

// Heroes use decoding="sync" (2026-10-09): when the file is already in the cache the page
// paints with the photo in it, instead of a dark frame and then the photo.
//
// Responsive WebP for an image the code names by its original path: the srcSet, sizes,
// and intrinsic width and height from the manifest that assets/tools/optimize-images.py
// writes. Logos come back as one small WebP with their size. Anything not in the manifest
// falls back to the path as given.
export function responsive(path: string, sizes?: string) {
  const e = IMAGES[path];
  if (!e) return { src: path };
  if (!e.srcSet) return { src: e.src, width: e.width, height: e.height };
  const s = sizes ?? SIZES[path] ?? (path.startsWith('/images/market/') ? MARKET_HERO : '100vw');
  // sizes before srcSet (2026-10-22): React sets attributes in this order, and the browser picks a
  // file as soon as srcset is set; without sizes yet it took the full-width file as well.
  return { sizes: s, srcSet: e.srcSet, src: e.src, width: e.width, height: e.height };
}
