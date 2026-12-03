import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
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
      <div className="nx-ind-actions" data-foot={scene && foot === 'strip' ? 'strip' : undefined}>
        {/* Each brief ends on its industry page (owner, 2026-10-22: no quote button per industry). */}
        <Link to={`/industries/${ind.slug}`} className="ds-link">
          Open the {ind.name} page
          <Arrow />
        </Link>
      </div>
    </>
  );
}

// The brief's foot (owner, 2026-12-03): a darker glass strip from the last service's rule to the card's
// foot, holding only the industry page link; the default. Desktop scene only; the phone deck keeps its
// own brief. ?foot=current (the link on the card's glass, as before) sticks for the session to compare;
// ?foot=strip goes back.
// (`icon`, a page glyph left of the link, and `photo`, a thumbnail of the industry's photo, were tried
// the same day and dropped: b510fdc.)
type FootForm = 'current' | 'strip';
function useFootForm(): FootForm {
  const [form, setForm] = useState<FootForm>('strip');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('foot');
    try {
      if (asked === 'current') sessionStorage.setItem('ares-foot', asked);
      else if (asked !== null) sessionStorage.removeItem('ares-foot');
      setForm(sessionStorage.getItem('ares-foot') === 'current' ? 'current' : 'strip');
    } catch {
      setForm(asked === 'current' ? 'current' : 'strip');
    }
  }, []);
  return form;
}
