import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
import Fold from '../Fold';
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
// in the data face over plain text felt off; of the first round the owner kept `lines` and `spec`). The
// top (the tab and the industry name), the industry's line, and the closing link are the same in every
// form; only how the services are set changes. All in the text face.
//   lines  a ruled list of links, each service's line under it, quiet
//   spec   a two-column ledger, the service left and its line right (In Common With, Lightship)
//   file   a case file's facts, small labels over values side by side: what we staff, what to send
//          (metic., basement.studio, Attio case-study sidebars)
//   fold   ruled rows with a +, one open at a time on the site's fold, the first open (Zoox, Airtable)
//   keys   two-ended rows, the service left and its three keywords right (Deel, Nite Riot)
//   tiles  each service its own small raised tile inside the card, name over line (Attio, Framer)
// ?brief=<form> sticks for the session; ?brief=current goes back. The current brief is the default.
const FORMS = ['lines', 'spec', 'file', 'fold', 'keys', 'tiles'] as const;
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

type Item = { slug: string; name: string; line: string; keys: string[] };

function FoldList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="nx-ind-fold" aria-label="What we staff">
      {items.map((it, k) => {
        const id = `nx-fold-${it.slug}-${k}`;
        return (
          <li key={it.slug} data-open={open === k || undefined}>
            <button type="button" className="nx-ind-fold-row" aria-expanded={open === k} aria-controls={id} onClick={() => setOpen(open === k ? -1 : k)}>
              <span>{it.name}</span>
              <span className="nx-ind-plus" aria-hidden="true" />
            </button>
            <Fold open={open === k} id={id} className="nx-ind-fold-panel">
              <p>
                {it.line}{' '}
                <Link to={`/services/${it.slug}`} className="nx-ind-fold-link">
                  The service
                  <Arrow />
                </Link>
              </p>
            </Fold>
          </li>
        );
      })}
    </ul>
  );
}

function Services({ ind, form }: { ind: IndustryPageData; form: Exclude<BriefForm, 'current'> }) {
  const items: Item[] = ind.deliver.map((d) => {
    const r = roleBySlug(d.role);
    return { slug: d.role, name: r?.name ?? d.role, line: d.line, keys: r ? capabilityFor(r).keys : [] };
  });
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
  if (form === 'file') {
    // The ask's first sentence: what to send, without the promise after it.
    const send = ind.ask.split('. ')[0].replace(/\.$/, '') + '.';
    return (
      <dl className="nx-ind-file">
        <div>
          <dt>We staff</dt>
          <dd>
            <ul>
              {items.map((it) => (
                <li key={it.slug}>
                  <Link to={`/services/${it.slug}`}>{it.name}</Link>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>Send us</dt>
          <dd>{send.replace(/^Send us /, '').replace(/^./, (c) => c.toUpperCase())}</dd>
        </div>
      </dl>
    );
  }
  if (form === 'fold') return <FoldList items={items} />;
  if (form === 'keys') {
    return (
      <ul className="nx-ind-keys" aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug}>
            <Link to={`/services/${it.slug}`}>
              <span className="nx-ind-keys-name">{it.name}</span>
              <span className="nx-ind-keys-k">{it.keys.join(' \u00b7 ')}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if (form === 'tiles') {
    return (
      <ul className="nx-ind-tiles" aria-label="What we staff">
        {items.map((it) => (
          <li key={it.slug}>
            <Link to={`/services/${it.slug}`}>
              <span className="nx-ind-tiles-name">{it.name}</span>
              <span className="nx-ind-tiles-line">{it.line}</span>
              <Arrow />
            </Link>
          </li>
        ))}
      </ul>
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
