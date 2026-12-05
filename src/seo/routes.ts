/**
 * Typed accessors over src/seo/routes.json — the single source of truth
 * for route metadata.
 *
 * Three consumers read that JSON so they can never drift:
 *   1. <Seo>                  (src/seo/Seo.tsx)   — runtime <head> tags
 *   2. scripts/sitemap.mjs                        — sitemap.xml
 *   3. scripts/prerender.mjs                      — which routes get HTML
 *
 * `host` is the PRODUCTION domain and is used deliberately before the
 * domain is cut over to Netlify: canonicals and og:url must point at the
 * content's final home from day one. The preview host is kept out of the
 * index by an edge function instead (netlify/edge-functions), not by
 * pointing canonicals at netlify.app.
 */
import data from './routes.json';

export type Breadcrumb = { name: string; path: string };

export type RouteMeta = {
  title: string;
  description: string;
  /** Excluded from the sitemap and rendered with <meta name="robots" content="noindex">. */
  noindex?: boolean;
  /** Trail (between Home and the current page) for BreadcrumbList JSON-LD. */
  breadcrumbs?: Breadcrumb[];
  /** Emits page-level Service JSON-LD when present. */
  serviceType?: string;
  areaServed?: string[];
  /** LCP hero for this route; emitted as <link rel="preload" as="image">. */
  preloadImage?: string;
  /** A preview page: built, prerendered, and checked only on the dev server and Netlify (lib/previewPages.ts). */
  preview?: boolean;
  /** The page's own 1200 by 630 share image and its alt (2026-12-05; scripts/og-images.mjs makes them).
   *  Without one the page shares the site's image. */
  ogImage?: string;
  ogImageAlt?: string;
};

export const HOST: string = data.host;
export const OG_IMAGE: string = HOST + data.ogImage;
export const OG_IMAGE_ALT: string = data.ogImageAlt;

export const SEO = data.routes as Record<string, RouteMeta>;

/** Paths that belong in the sitemap (indexable only). */
export const INDEXABLE_PATHS: string[] = Object.keys(SEO).filter((p) => !SEO[p].noindex);

/** Every path the prerenderer emits (includes /404). */
export const ALL_PATHS: string[] = Object.keys(SEO);

/** Absolute URL for a route. No trailing slash except root. */
export function urlFor(path: string): string {
  return path === '/' ? `${HOST}/` : HOST + path;
}

/** The share image for a route, absolute, and its alt: the page's own where it has one, else the site's. */
export function ogFor(path: string): { url: string; alt: string } {
  const m = SEO[path];
  return m?.ogImage ? { url: HOST + m.ogImage, alt: m.ogImageAlt ?? OG_IMAGE_ALT } : { url: OG_IMAGE, alt: OG_IMAGE_ALT };
}
