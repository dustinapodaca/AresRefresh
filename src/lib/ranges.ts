// The site's layout ranges (owner, 2026-12-05; docs/tablet-plan.md). The desktop forms run on landscape
// screens from 1024px and on everything from 1200px; tablets held upright up to 1199px (iPad Pro 12.9,
// Surface) get the tablet forms with the smaller screens. The CSS uses the same pair of queries, written
// out in each @media rule.
export const DESKTOP = '(min-width: 1024px) and (orientation: landscape), (min-width: 1200px)';
export const BELOW_DESKTOP = '(max-width: 1023px), (max-width: 1199px) and (orientation: portrait)';
/** Tablets: 600px up to the desktop forms (the phone forms widened to 743, the tablet forms from 744).
 * The tablet forms started at 768 until 2026-12-05 (owner: "fix iPad mini sizes also"); 744 takes in the
 * iPad mini held upright (744 by 1133), and no phone is that wide. Every 768/767 line in the CSS moved with it. */
export const TABLET = '(min-width: 600px) and (max-width: 1023px), (min-width: 600px) and (max-width: 1199px) and (orientation: portrait)';
/** From 744px up (tablets proper and everything wider): where the desktop compositions start (owner, 2026-12-05,
 * decision E). Below the desktop forms they are fitted to the tablet's width and height. */
export const WIDE = '(min-width: 744px)';
/** Tablets from 744px up to the desktop forms. */
export const TABLET_WIDE = '(min-width: 744px) and (max-width: 1023px), (min-width: 744px) and (max-width: 1199px) and (orientation: portrait)';
