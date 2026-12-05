// The site's layout ranges (owner, 2026-12-05; docs/tablet-plan.md). The desktop forms run on landscape
// screens from 1024px and on everything from 1200px; tablets held upright up to 1199px (iPad Pro 12.9,
// Surface) get the tablet forms with the smaller screens. The CSS uses the same pair of queries, written
// out in each @media rule.
export const DESKTOP = '(min-width: 1024px) and (orientation: landscape), (min-width: 1200px)';
export const BELOW_DESKTOP = '(max-width: 1023px), (max-width: 1199px) and (orientation: portrait)';
/** Tablets: 600px up to the desktop forms (the phone forms widened to 767, the tablet forms from 768). */
export const TABLET = '(min-width: 600px) and (max-width: 1023px), (min-width: 600px) and (max-width: 1199px) and (orientation: portrait)';
