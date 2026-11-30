import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../Arrow';

// Escort staffing planner (owner, 2026-11-29: Insights should bring in leads, not just readers).
// Inside the military escorts article (it was built for an escorted-access article, cut 2026-11-29
// as too close to that one): the reader enters how many people need escorting at once,
// the site's ratio, how many places the work happens at once, and the shifts, and gets the escorts
// on post per shift and the escort hours a week. "Request a quote for this plan" carries the plan
// into the quote form's message (?plan=), with the escort service picked and the article named
// (?from=), so the request arrives already scoped and traceable to this article. No prices: rates
// are the owner's decision. The prerender shows the default plan worked out; the fields work once
// the page's script runs.

const RATIOS = [
  { n: 3, label: '1 to 3' },
  { n: 5, label: '1 to 5' },
  { n: 6, label: '1 to 6' },
  { n: 10, label: '1 to 10' },
];

/** Escorts needed when `people` work split as evenly as they can be across `places`. */
export function escortsNeeded(people: number, ratio: number, places: number): number {
  const groups = Math.max(1, Math.min(places, people));
  const base = Math.floor(people / groups);
  const extra = people % groups;
  let total = 0;
  for (let g = 0; g < groups; g++) total += Math.ceil((base + (g < extra ? 1 : 0)) / ratio);
  return total;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(v) || lo));

export default function EscortPlanner({ from }: { from: string }) {
  const id = useId();
  // The two typed fields keep what is typed (empty included), so clearing one to type a new number
  // doesn't snap it to 1 and turn "8" into "18"; the figures use the clamped number, and the field
  // tidies to it on blur.
  const [peopleText, setPeopleText] = useState('12');
  const [placesText, setPlacesText] = useState('1');
  const people = clamp(+peopleText, 1, 500);
  const places = clamp(+placesText, 1, 50);
  const [ratio, setRatio] = useState(5);
  const [shifts, setShifts] = useState(1);
  const [hours, setHours] = useState(10);
  const [days, setDays] = useState(5);

  const escorts = escortsNeeded(people, ratio, places);
  const weekly = escorts * shifts * hours * days;
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

  const plan =
    `Escort plan from the escort staffing planner: ${plural(people, 'person', 'people')} escorted at once, ` +
    `a 1 to ${ratio} ratio, ${plural(places, 'work area', 'work areas')} at once, ` +
    `${plural(shifts, 'shift', 'shifts')} of ${hours} hours a day, ${plural(days, 'day', 'days')} a week. ` +
    `That is ${plural(escorts, 'escort', 'escorts')} on post per shift and ${weekly.toLocaleString('en-US')} escort hours a week.`;
  const quote = `/contact?${new URLSearchParams({ service: 'restricted-area-escort', from, plan }).toString()}`;

  const f = (k: string) => `${id}-${k}`;

  // The prerendered page keeps each select on its first option (the snapshot drops the chosen
  // option), and hydration leaves it there, so the fields showed 1 to 3 while the figures used 1 to 5.
  // Drawing the fields again once mounted puts every select on its value.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="ds-ep" aria-labelledby={f('title')}>
      <div className="ds-ep-head">
        <h3 id={f('title')} className="ds-ep-title">Escort staffing planner</h3>
        <p className="ds-ep-line">Your crew, the site’s ratio, and your shifts. The escorts it takes, worked out.</p>
      </div>

      <div className="ds-ep-grid" key={mounted ? 'live' : 'static'}>
        <label className="ds-ep-field" htmlFor={f('people')}>
          <span>People escorted at once</span>
          <input id={f('people')} className="ds-qt-input" type="number" inputMode="numeric" min={1} max={500} value={peopleText} onChange={(e) => setPeopleText(e.target.value)} onBlur={() => setPeopleText(String(people))} />
        </label>
        <label className="ds-ep-field" htmlFor={f('ratio')}>
          <span>The site’s escort ratio</span>
          <select id={f('ratio')} className="ds-qt-input ds-qt-select" value={ratio} onChange={(e) => setRatio(+e.target.value)}>
            {RATIOS.map((r) => (
              <option key={r.n} value={r.n}>{r.label}</option>
            ))}
          </select>
        </label>
        <label className="ds-ep-field" htmlFor={f('places')}>
          <span>Places they work at once</span>
          <input id={f('places')} className="ds-qt-input" type="number" inputMode="numeric" min={1} max={50} value={placesText} onChange={(e) => setPlacesText(e.target.value)} onBlur={() => setPlacesText(String(places))} />
        </label>
        <label className="ds-ep-field" htmlFor={f('shifts')}>
          <span>Shifts a day</span>
          <select id={f('shifts')} className="ds-qt-input ds-qt-select" value={shifts} onChange={(e) => setShifts(+e.target.value)}>
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="ds-ep-field" htmlFor={f('hours')}>
          <span>Hours a shift</span>
          <select id={f('hours')} className="ds-qt-input ds-qt-select" value={hours} onChange={(e) => setHours(+e.target.value)}>
            {[8, 10, 12].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label className="ds-ep-field" htmlFor={f('days')}>
          <span>Days a week</span>
          <select id={f('days')} className="ds-qt-input ds-qt-select" value={days} onChange={(e) => setDays(+e.target.value)}>
            {[5, 6, 7].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="ds-ep-out" aria-live="polite">
        <div className="ds-ep-figure">
          <span className="ds-ep-num ds-data">{escorts}</span>
          <span className="ds-ep-label">{escorts === 1 ? 'escort' : 'escorts'} on post per shift</span>
        </div>
        <div className="ds-ep-figure">
          <span className="ds-ep-num ds-data">{weekly.toLocaleString('en-US')}</span>
          <span className="ds-ep-label">escort hours a week</span>
        </div>
      </div>

      <p className="ds-ep-note">
        A planning figure from your numbers, not a quote. Each place the crew splits to needs its own escort, and breaks
        need cover.
      </p>

      <div className="ds-ep-act">
        <Link to={quote} className="ds-btn ds-btn-primary">
          Request a quote for this plan
          <Arrow />
        </Link>
        <span className="ds-ep-act-line">Your numbers go with the request.</span>
      </div>
    </section>
  );
}
