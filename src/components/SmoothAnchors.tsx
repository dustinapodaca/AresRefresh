import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { scrollToSection } from '../lib/scrollToSection';
import { curtainRunning, pageCurtain } from '../lib/pageCurtain';
import { BELOW_DESKTOP } from '../lib/ranges';

// How clicks move around the site (owner, 2026-10-09).
// - Same-page "#" links glide to their section (src/lib/scrollToSection.ts).
// - A link to the page already open scrolls back to the top instead of doing nothing.
// - With the phone menu open, the page changes behind the solid sheet and the sheet then
//   rolls up off it (NavPanel's 'leaving'); the roll is the transition.
// - Otherwise the page changes behind a black panel that rises over it, puts the Ares mark
//   together, and lifts off the new page (src/lib/pageCurtain.ts; owner, 2026-12-22). Back and
//   forward keep the soft CSS fade (html[data-nav-fade], set by ScrollToTop).
//   None of it under reduced motion.
// Capture phase, so this runs before React Router's own Link handler (which then sees the
// click already handled and stands down).

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function SmoothAnchors() {
  const navigate = useNavigate();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      // A file (the sample post order PDF, llms.txt...), not a page: the browser opens it. Routed in
      // the app it showed the 404 page (2026-12-02, the escorts article's PDF).
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;

      const samePage = url.pathname === location.pathname && url.search === location.search;
      const menuOpen = document.querySelector('[data-site-header][data-open="true"]') !== null;

      // Same page with a section: glide to it.
      if (samePage && url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (menuOpen) window.dispatchEvent(new Event('ares:close-menu'));
        if (!scrollToSection(id, { focus: true })) return;
        e.preventDefault();
        if (location.hash !== url.hash) history.pushState(history.state, '', url.hash);
        return;
      }

      // Same page, no section: close the menu if it is open, and go back to the top.
      if (samePage) {
        e.preventDefault();
        if (menuOpen) window.dispatchEvent(new Event('ares:close-menu'));
        window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
        return;
      }

      const to = url.pathname + url.search + url.hash;
      e.preventDefault();

      // Between the policy pages on phones and tablets, no transition at all (owner,
      // 2026-10-09): the documents switch in place.
      const POLICIES = ['/privacy', '/terms', '/accessibility'];
      if (POLICIES.includes(location.pathname) && POLICIES.includes(url.pathname) && window.matchMedia(BELOW_DESKTOP).matches) {
        const root = document.documentElement;
        root.setAttribute('data-nav-quiet', '');
        navigate(to);
        window.setTimeout(() => root.removeAttribute('data-nav-quiet'), 400);
        return;
      }

      // The phone menu: change the page now, hidden behind the solid sheet, with no other
      // transition; the Header then closes the sheet over the painted page, revealing it.
      if (menuOpen) {
        const root = document.documentElement;
        root.setAttribute('data-nav-quiet', '');
        navigate(to);
        window.setTimeout(() => root.removeAttribute('data-nav-quiet'), 400);
        return;
      }

      // Only the query changes (an Insights topic), or motion is off: no panel.
      if (url.pathname === location.pathname || reduceMotion()) {
        navigate(to);
        return;
      }

      // Every other page change goes behind the panel. A second click while it covers is ignored.
      if (curtainRunning()) return;
      void pageCurtain(() => {
        // The panel is the transition: ScrollToTop's fade stands down.
        const root = document.documentElement;
        root.setAttribute('data-nav-quiet', '');
        flushSync(() => navigate(to));
        window.setTimeout(() => root.removeAttribute('data-nav-quiet'), 400);
      });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);

  return null;
}
