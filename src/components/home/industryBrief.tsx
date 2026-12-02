import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
import { INDUSTRY_PAGES, type IndustryPageData } from '../market/industries';
import { capabilityFor, roleBySlug } from '../market/roles';

// The post brief for one industry (home-flora, 2026-10-20), shared by the desktop scene, the
// desktop list, and the phone deck (2026-10-22).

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

export function Roles({ ind }: { ind: IndustryPageData }) {
  return (
    <ul className="nx-ind-roles">
      {ind.deliver.map((d) => {
        const r = roleBySlug(d.role);
        return (
          <li key={d.role}>
            <Link to={`/services/${d.role}`} className="nx-ind-role">
              {r?.name ?? d.role}
            </Link>
            <span>{d.line}</span>
          </li>
        );
      })}
    </ul>
  );
}

// Other bodies for the brief, to compare (owner, 2026-12-02: the brief read cluttered, and the services
// in the data face over plain text felt off). The top (the tab and the industry name), the industry's
// line, and the closing link are the same in all. All in the text face.
// On Home's rust wire, still (owner: no drawing, no light):
//   wire       the wire to each service, its line under it
//   lines      the wire into a ruled list of links, each service's line under it, an arrow at the right
//   spec       the wire into a two-column ledger, the service left and its line right
// Round four, "clean and modern, Apple, Flora, Framer" (owner):
//   apple      one paragraph each with a bold lead-in, "Access Control Officers. Credential checks..."
//              (Apple's "And so much more")
//   statement  each service a confident two-line title with a period, its line quiet, "Learn more"
//              (Apple's values cards)
//   flora      each service a small node: a label bar (name, keywords) over its line, the nodes joined by
//              short connectors (Flora's canvas nodes)
//   bento      the services as dark tiles on a two-column grid, an odd last one across (Framer)
// ?brief=<form> sticks for the session; ?brief=current goes back. The current brief is the default.
const FORMS = ['wire', 'lines', 'spec', 'apple', 'statement', 'flora', 'bento'] as const;
type BriefForm = 'current' | (typeof FORMS)[number];
const isForm = (v: string | null): v is (typeof FORMS)[number] => !!v && (FORMS as readonly string[]).includes(v);
function useBriefForm(): BriefForm {
  const [form, setForm] = useState<BriefForm>('current');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('brief');
    try {
      if (isForm(asked)) sessionStorage.setItem('ares-brief', asked);
      else if (asked !== null) sessionStorage.removeItem('ares-brief');
      const kept = sessionStorage.getItem('ares-brief');
      setForm(isForm(kept) ? kept : 'current');
    } catch {
      setForm(isForm(asked) ? asked : 'current');
    }
  }, []);
  return form;
}

function Services({ ind, form }: { ind: IndustryPageData; form: Exclude<BriefForm, 'current'> }) {
  const items = ind.deliver.map((d) => {
    const r = roleBySlug(d.role);
    return { slug: d.role, name: r?.name ?? d.role, line: d.line, keys: r ? capabilityFor(r).keys : [] };
  });
  if (form === 'apple') {
    return (
      <div className="nx-ind-apple" aria-label="What we staff">
        {items.map((it) => (
          <p key={it.slug}>
            <Link to={`/services/${it.slug}`}>{it.name}.</Link> {it.line}
          </p>
        ))}
      </div>
    );
  }
  if (form === 'statement') {
    return (
      <ul className="nx-ind-stmt" aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug}>
            <h4>{it.name}.</h4>
            <p>{it.line}</p>
            <Link to={`/services/${it.slug}`} className="nx-ind-stmt-more">
              Learn more
              <span className="nx-sr"> about {it.name}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if (form === 'flora') {
    return (
      <ul className="nx-ind-flora" aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug}>
            <Link to={`/services/${it.slug}`}>
              <span className="nx-ind-flora-bar">
                <span>{it.name}</span>
                <span>{it.keys.join(' \u00b7 ')}</span>
              </span>
              <span className="nx-ind-flora-body">{it.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if (form === 'bento') {
    return (
      <ul className="nx-ind-bento" data-odd={items.length % 2 === 1 || undefined} aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug}>
            <Link to={`/services/${it.slug}`}>
              <span className="nx-ind-bento-name">{it.name}</span>
              <span className="nx-ind-bento-line">{it.line}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if (form === 'spec') {
    return (
      <dl className="nx-ind-spec nx-wired" aria-label="What we staff">
        {items.map((it) => (
          <div key={it.slug} className="nx-wt">
            <dt>
              <Link to={`/services/${it.slug}`}>{it.name}</Link>
            </dt>
            <dd>{it.line}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (form === 'lines') {
    return (
      <ul className="nx-ind-svc nx-wired" aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug} className="nx-wt">
            <Link to={`/services/${it.slug}`} className="nx-ind-svc-link">
              <span className="nx-ind-svc-name">{it.name}</span>
              <span className="nx-ind-svc-line">{it.line}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="nx-ind-wire nx-wired" aria-label="What we staff">
      {items.map((it) => (
        <li key={it.slug} className="nx-wt">
          <Link to={`/services/${it.slug}`}>
            <span className="nx-ind-wire-name">{it.name}</span>
            <span className="nx-ind-wire-line">{it.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Brief({ ind, i, scene }: { ind: IndustryPageData; i: number; scene?: boolean }) {
  const form = useBriefForm();
  if (form !== 'current') {
    return (
      <>
        {scene && <CardLabel label="Post brief" note="Ares Security" />}
        {scene && <h3 className="nx-ind-brief-name">{ind.name}</h3>}
        <p className="nx-ind-short">{ind.short}</p>
        <Services ind={ind} form={form} />
        <div className="nx-ind-actions">
          <Link to={`/industries/${ind.slug}`} className="ds-link">
            Open the {ind.name} page
            <Arrow />
          </Link>
        </div>
      </>
    );
  }
  return (
    <>
      {scene && <CardLabel label="Post brief" note="Ares Security" />}
      {scene && <h3 className="nx-ind-brief-name">{ind.name}</h3>}
      <p className="nx-ind-short">{ind.short}</p>
      <p className="nx-ind-label">What we staff</p>
      <Roles ind={ind} />
      <p className="nx-ind-label">What to send us</p>
      <p className="nx-ind-ask">{ind.ask}</p>
      <div className="nx-ind-actions">
        {/* Each brief ends on its industry page (owner, 2026-10-22: no quote button per industry). */}
        <Link to={`/industries/${ind.slug}`} className="ds-link">
          Open the {ind.name} page
          <Arrow />
        </Link>
      </div>
    </>
  );
}
