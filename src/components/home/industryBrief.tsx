import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';
import { SERVICE_PHOTOS } from '../servicePhotos';
import { responsive } from '../../lib/responsive';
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
// in the data face over plain text felt off). After three rounds the owner kept the rust wire and asked
// for it on the other three: every form now hangs its services off Home's rust wire, a still line that
// drops from the industry and branches on a rounded elbow to each one (no drawing, no light; owner). The
// top (the tab and the industry name), the industry's line, and the closing link are the same in all.
//   wire     the wire to each service, its line under it
//   tabs     the wire to tabs that advance on their own (a line filling under the current one) and to the
//            current one's line, large (Heron AI, Aurora, Zoox); hover pauses, a click picks
//   command  the wire into each row of a command menu: a prompt with a caret, the row pointed at lit, its
//            line in the menu's foot (Linear's command menu, Intercom)
//   photos   the wire to a real Ares photo beside each service (the phone menu's photos)
// ?brief=<form> sticks for the session; ?brief=current goes back. The current brief is the default.
const FORMS = ['wire', 'tabs', 'command', 'photos'] as const;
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

type Item = { slug: string; name: string; short: string; line: string; cap: string };

// Short tab names: the service's name without "Officers" or "Coverage" (Access Control, Unarmed...).
const tabName = (n: string) => n.replace(/ Security Officers$| Officers$| Coverage$/, '');

// Restart when this brief comes up in the scene (data-on on the card), so it always opens on the first.
function useBriefOn(ref: React.RefObject<HTMLElement>, onShow: () => void) {
  useEffect(() => {
    const card = ref.current?.closest('.nx-ind-brief');
    if (!card) return;
    const mo = new MutationObserver(() => card.getAttribute('data-on') === 'true' && onShow());
    mo.observe(card, { attributes: true, attributeFilter: ['data-on'] });
    return () => mo.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function Tabs({ items }: { items: Item[] }) {
  const [k, setK] = useState(0);
  const [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useBriefOn(ref, () => {
    setK(0);
    setRun((r) => r + 1);
  });
  const it = items[k];
  return (
    <div className="nx-ind-tabs nx-wired" ref={ref}>
      <div className="nx-ind-tabs-row nx-wt" role="tablist" aria-label="What we staff">
        {items.map((t, j) => (
          <button
            key={t.slug}
            type="button"
            role="tab"
            aria-selected={j === k}
            className="nx-ind-tab"
            onClick={() => {
              setK(j);
              setRun((r) => r + 1);
            }}
          >
            {tabName(t.name)}
            <i key={j === k ? `on-${run}` : 'off'} onAnimationEnd={() => j === k && setK((k + 1) % items.length)} />
          </button>
        ))}
      </div>
      <div className="nx-ind-tabs-panel nx-wt" role="tabpanel" key={it.slug}>
        <p>{it.line}</p>
        <Link to={`/services/${it.slug}`} className="ds-link">
          {it.name}
          <Arrow />
        </Link>
      </div>
    </div>
  );
}

function Command({ items }: { items: Item[] }) {
  const [k, setK] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useBriefOn(ref, () => setK(0));
  return (
    <div className="nx-ind-cmd-wrap nx-wired" ref={ref}>
    <div className="nx-ind-cmd">
      <p className="nx-ind-cmd-q" aria-hidden="true">
        What does your site need?<span className="nx-ind-cmd-caret" />
      </p>
      <ul aria-label="What we staff">
        {items.map((it, j) => (
          <li key={it.slug} className="nx-wt" data-on={j === k || undefined}>
            <Link to={`/services/${it.slug}`} onMouseEnter={() => setK(j)} onFocus={() => setK(j)}>
              <span className="nx-ind-cmd-dot" aria-hidden="true" />
              <span className="nx-ind-cmd-name">{it.name}</span>
              <span className="nx-ind-cmd-hint" aria-hidden="true">Open</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="nx-ind-cmd-foot" aria-live="polite">{items[k].line}</p>
    </div>
    </div>
  );
}

function Services({ ind, form }: { ind: IndustryPageData; form: Exclude<BriefForm, 'current'> }) {
  const items: Item[] = ind.deliver.map((d) => {
    const r = roleBySlug(d.role);
    return { slug: d.role, name: r?.name ?? d.role, short: r?.name ?? d.role, line: d.line, cap: r?.capabilityId ?? '' };
  });
  if (form === 'tabs') return <Tabs items={items} />;
  if (form === 'command') return <Command items={items} />;
  if (form === 'wire') {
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
  if (form === 'photos') {
    return (
      <ul className="nx-ind-photos nx-wired" aria-label="What we staff">
        {items.map((it) => {
          const ph = SERVICE_PHOTOS[it.cap];
          return (
            <li key={it.slug} className="nx-wt">
              <Link to={`/services/${it.slug}`}>
                <span className="nx-ind-photos-img">
                  {ph && <img {...responsive(ph.src, '56px')} alt={ph.alt} loading="lazy" decoding="async" style={{ objectPosition: ph.position }} />}
                </span>
                <span className="nx-ind-photos-name">{it.name}</span>
                <span className="nx-ind-photos-line">{it.line}</span>
                <Arrow />
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }
  return null;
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
