import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
import { INDUSTRY_PAGES, type IndustryPageData } from '../market/industries';
import { roleBySlug } from '../market/roles';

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
// line, and the closing link are the same in every form; only how the services are set changes.
//   lines     a ruled list of links in the text face, each service's line under it, quiet
//   spec      a two-column ledger: the service on the left, its line on the right (after In Common With
//             and Lightship's spec tables)
//   columns   the three side by side between hairlines, a step number over each (after Linear)
//   rail      the names larger, stacked tight against one vertical rule, no lines (after Analogue and
//             Locomotive's capability lists)
//   sentence  one sentence with the services as inline links (after Phantom Studios)
// ?brief=<form> sticks for the session; ?brief=current goes back. The current brief is the default.
const FORMS = ['lines', 'spec', 'columns', 'rail', 'sentence'] as const;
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

// A service's name inside a sentence: lower case, "&" as "and" (names take "&", sentences "and").
const inSentence = (name: string) => name.toLowerCase().replace(' & ', ' and ');

function Services({ ind, form }: { ind: IndustryPageData; form: Exclude<BriefForm, 'current'> }) {
  const items = ind.deliver.map((d) => ({ slug: d.role, name: roleBySlug(d.role)?.name ?? d.role, line: d.line }));
  if (form === 'sentence') {
    return (
      <p className="nx-ind-sentence">
        We staff{' '}
        {items.map((it, k) => (
          <span key={it.slug}>
            <Link to={`/services/${it.slug}`}>{inSentence(it.name)}</Link>
            {k < items.length - 2 ? ', ' : k === items.length - 2 ? (items.length > 2 ? ', and ' : ' and ') : ''}
          </span>
        ))}{' '}
        here, each trained on your site before the first shift.
      </p>
    );
  }
  if (form === 'spec') {
    return (
      <dl className="nx-ind-spec" aria-label="What we staff">
        {items.map((it) => (
          <div key={it.slug}>
            <dt>
              <Link to={`/services/${it.slug}`}>{it.name}</Link>
            </dt>
            <dd>{it.line}</dd>
          </div>
        ))}
      </dl>
    );
  }
  if (form === 'columns') {
    return (
      <ol className="nx-ind-cols" aria-label="What we staff">
        {items.map((it, k) => (
          <li key={it.slug}>
            <span className="nx-ind-cols-n ds-data" aria-hidden="true">0{k + 1}</span>
            <Link to={`/services/${it.slug}`} className="nx-ind-cols-name">{it.name}</Link>
            <span className="nx-ind-cols-line">{it.line}</span>
          </li>
        ))}
      </ol>
    );
  }
  if (form === 'rail') {
    return (
      <div className="nx-ind-rail">
        <p className="nx-ind-rail-label">What we staff</p>
        <ul aria-label="What we staff">
          {items.map((it) => (
            <li key={it.slug}>
              <Link to={`/services/${it.slug}`}>
                {it.name}
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <ul className="nx-ind-svc" data-lines aria-label="What we staff">
      {items.map((it) => (
        <li key={it.slug}>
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
