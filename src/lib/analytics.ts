// Google Analytics 4 (owner, 2026-10-11). Off unless VITE_GA_ID (the G-... Measurement ID) is set,
// as .env.production does for every build (G-V4GCEJYB3L, 2026-10-19), and only on the live domain, so local dev, deploy previews, and the
// prerender never report. Setup and the GA4 settings it expects: docs/analytics.md.
//
// Page views are sent here on every route change (the GA4 setting "Page changes based on
// browser history events" must be off, or each page counts twice). Conversions:
//   generate_lead  the quote form was sent (Contact.tsx calls track)
//   phone_call     a tel: link was tapped
//   email_click    a mailto: link was clicked
//   apply_click    a careers Apply link (a mailto with "Application:" in its subject)
//   file_download  the capability statement PDF (GA4's enhanced measurement sends it)
//   web_vitals     how fast each page loads and responds for real visitors (owner, 2026-12-02), one event
//                  per measure: metric_name (LCP, INP, CLS, FCP, TTFB), metric_value (ms; CLS x1000),
//                  metric_rating (good, needs-improvement, poor), page_path, and device (phone, tablet,
//                  desktop by width). Google's web-vitals library, loaded after the page, never in the
//                  first load. See docs/analytics.md for the GA4 custom dimensions to register.
// Google's own script loads about 3s in, once the opening has played (startAnalytics); events before
// then are queued, and a visit shorter than that is not counted.
// No form contents, names, emails, or phone numbers are ever sent.

const ID = import.meta.env.VITE_GA_ID;
const HOSTS = ['aressecurity.co', 'www.aressecurity.co'];

// Our own visits stay out of the numbers (owner, 2026-10-19): open aressecurity.co/?notrack once
// on each phone, laptop, and browser, and that browser never loads Analytics again. /?track undoes
// it, as does clearing the browser's site data.
const OPT_OUT = 'ares-notrack';

// Automated browsers never report (owner, 2026-12-04): on Nov 30 speed tests and headless checks of the
// live site made 68 "Direct" sessions in a day (800x600 and 412x823 screens, almost none engaged), which
// buried the real visitors. Playwright, Puppeteer, and Selenium set navigator.webdriver; Lighthouse and
// PageSpeed Insights name themselves in the user agent; headless Chrome says HeadlessChrome.
function automated() {
  try {
    if (navigator.webdriver) return true;
    return /HeadlessChrome|Chrome-Lighthouse|Google-PageSpeed|PTST|GTmetrix|Pingdom/i.test(navigator.userAgent);
  } catch {
    return false;
  }
}

function optedOut() {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.has('notrack')) localStorage.setItem(OPT_OUT, '1');
    if (q.has('track')) localStorage.removeItem(OPT_OUT);
    return localStorage.getItem(OPT_OUT) === '1';
  } catch {
    return false;
  }
}

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let started = false;

export function startAnalytics() {
  if (started || !ID || !HOSTS.includes(window.location.hostname) || automated() || optedOut()) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, not an array.
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', ID, { send_page_view: false });
  document.addEventListener('click', onClick, true);
  // Google's script waits until the opening has played (owner, 2026-12-02): starting up, it took 67-75ms
  // in the middle of the Home load-in and stalled the terrain inside the headline. Everything sent before
  // then (the page view, clicks) waits in the dataLayer and goes when it loads; a visit shorter than
  // about 3s is not counted.
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.appendChild(s);
    reportVitals();
  };
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  window.setTimeout(() => (w.requestIdleCallback ? w.requestIdleCallback(load, { timeout: 1500 }) : load()), 3000);
}

// Real visitors' Core Web Vitals (owner, 2026-12-02), so speed work can follow what buyers' own phones and
// office PCs do, not only a test machine. Loaded once the page is idle.
function reportVitals() {
  const go = () =>
    import('web-vitals').then(({ onLCP, onINP, onCLS, onFCP, onTTFB }) => {
      const w = window.innerWidth;
      const device = w < 768 ? 'phone' : w < 1024 ? 'tablet' : 'desktop';
      const send = (m: { name: string; value: number; rating: string; id: string }) =>
        track('web_vitals', {
          metric_name: m.name,
          // A number, not text (2026-12-04): GA4's custom metric "Metric value" counts numbers only.
          metric_value: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value),
          metric_rating: m.rating,
          metric_id: m.id,
          page_path: window.location.pathname,
          device,
        });
      onLCP(send);
      onINP(send);
      onCLS(send);
      onFCP(send);
      onTTFB(send);
    });
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 4000 });
  else window.setTimeout(go, 2000);
}

export function track(name: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', name, params);
}

// One view per address: React's development mode runs effects twice, and a repeat of the
// same address is never a new visit.
let lastPage = '';

export function trackPage(title = document.title) {
  const href = window.location.href;
  if (href === lastPage) return;
  lastPage = href;
  track('page_view', { page_location: href, page_title: title });
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute('href') || '';
  const page = window.location.pathname;
  if (href.startsWith('tel:')) {
    track('phone_call', { page });
  } else if (href.startsWith('mailto:')) {
    const subject = decodeURIComponent(href.split('subject=')[1] || '');
    if (subject.startsWith('Application:')) track('apply_click', { page, role: subject.replace('Application:', '').trim() });
    else track('email_click', { page });
  }
}
