import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
import { responsive } from '../../lib/responsive';
import { INDUSTRY_PAGES, type IndustryPageData } from '../market/industries';
import { roleBySlug } from '../market/roles';

// The post brief for one industry (home-flora, 2026-10-20), shared by the desktop scene and the
// desktop list; the phone deck (2026-10-22) carries its own shorter brief.

export const N = INDUSTRY_PAGES.length;

// The card's label, a black tab across the card's top (owner, 2026-10-25): the name, a fainter note
// at the right.
export function CardLabel({ label, note }: { label: string; note?: string }) {
  return (
    <p className="nx-card-label" aria-hidden="true">
      <span>{label}</span>
      {note && <span>{note}</span>}
    </p>
  );
}

// The body (owner, 2026-12-02, `lines`, after four rounds of options): the industry's line, then the
// services as a ruled list of links in the text face, each with its own line under it and an arrow,
// then the industry page. It replaced "What we staff" (the services in the data face over plain text)
// and "What to send us", which read cluttered; the ask lives on each industry page.
export function Brief({ ind, scene }: { ind: IndustryPageData; i: number; scene?: boolean }) {
  const foot = useFootForm();
  return (
    <>
      {scene && <CardLabel label="Post brief" note="Ares Security" />}
      {scene && <h3 className="nx-ind-brief-name">{ind.name}</h3>}
      <p className="nx-ind-short">{ind.short}</p>
      <ul className="nx-ind-svc" aria-label="What we staff">
        {ind.deliver.map((d) => (
          <li key={d.role}>
            <Link to={`/services/${d.role}`} className="nx-ind-svc-link">
              <span className="nx-ind-svc-name">{roleBySlug(d.role)?.name ?? d.role}</span>
              <span className="nx-ind-svc-line">{d.line}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
      <div className="nx-ind-actions" data-foot={scene && foot !== 'current' ? foot : undefined}>
        {/* Each brief ends on its industry page (owner, 2026-10-22: no quote button per industry). */}
        {scene && foot === 'icon' && <PageGlyph />}
        {scene && foot === 'photo' && (
          <span className="nx-ind-foot-thumb" aria-hidden="true">
            <img {...responsive(ind.image.src, '56px')} alt="" data-decorative loading="lazy" decoding="async" style={{ objectPosition: ind.image.position ?? '50% 60%' }} />
          </span>
        )}
        <Link to={`/industries/${ind.slug}`} className="ds-link">
          Open the {ind.name} page
          <Arrow />
        </Link>
      </div>
    </>
  );
}

// Preview (owner, 2026-12-03): the brief's foot as a darker glass strip holding only the industry page
// link, to compare with the current foot. Desktop scene only; the phone deck keeps its own brief.
//   strip   the darker strip, the link alone
//   icon    the strip with an authored page glyph left of the link (1.5px stroke, like the arrows)
//   photo   the strip with a small thumbnail of the industry's own photo left of the link
// ?foot=<form> sticks for the session; ?foot=current goes back. The current foot is the default.
const FOOTS = ['strip', 'icon', 'photo'] as const;
type FootForm = 'current' | (typeof FOOTS)[number];
const isFoot = (v: string | null): v is (typeof FOOTS)[number] => !!v && (FOOTS as readonly string[]).includes(v);
function useFootForm(): FootForm {
  const [form, setForm] = useState<FootForm>('current');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('foot');
    try {
      if (isFoot(asked)) sessionStorage.setItem('ares-foot', asked);
      else if (asked !== null) sessionStorage.removeItem('ares-foot');
      const kept = sessionStorage.getItem('ares-foot');
      setForm(isFoot(kept) ? kept : 'current');
    } catch {
      setForm(isFoot(asked) ? asked : 'current');
    }
  }, []);
  return form;
}

// A page with a folded corner and three lines of text, drawn like the site's arrows.
function PageGlyph() {
  return (
    <svg className="nx-ind-foot-glyph" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 2.75h6.5L15.25 6.5v10.75H5z" />
      <path d="M11.5 2.75V6.5h3.75" />
      <path d="M7.75 10h4.5M7.75 13h4.5" />
    </svg>
  );
}
