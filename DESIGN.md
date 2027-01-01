---
name: Ares Security
description: A dark, documented record of a federal security contractor, read top to bottom like a dossier.
colors:
  canvas: "#0a0b0d"
  ink: "#eef0f2"
  ink-muted: "#9aa0a8"
  ink-faint: "#7d838c"
  hairline: "#1d2025"
  hairline-strong: "#2c3037"
  rust: "#bc6f40"
  rust-deep: "#8b4920"
typography:
  # Typography adopted from v10 (tag home-v10-mobbin-redesign), owner request 2026-10-04.
  display-xl:
    fontFamily: "'Die Grotesk D Ares Display', system-ui, sans-serif"
    fontSize: "clamp(44px, 6vw, 88px)"
    fontWeight: 600
    lineHeight: 0.94
    letterSpacing: "-0.05em"
  display-lg:
    fontFamily: "'Die Grotesk D Ares Display', system-ui, sans-serif"
    fontSize: "clamp(34px, 4.2vw, 60px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  display-md:
    fontFamily: "'Die Grotesk D Ares Display', system-ui, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 38px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  city:
    fontFamily: "'Die Grotesk D Ares Display', system-ui, sans-serif"
    fontSize: "clamp(36px, 6vw, 88px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.05em"
  title:
    fontFamily: "'Die Grotesk D Ares Text', system-ui, sans-serif"
    fontSize: "22px (steps 24px, 28px desktop)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "'Die Grotesk D Ares Text', system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Die Grotesk D Ares Text', system-ui, sans-serif"
    fontSize: "16px (steps 17px)"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'cv01', 'cv05', 'cv09', 'cv11', 'ss03'"
  small:
    fontFamily: "'Die Grotesk D Ares Text', system-ui, sans-serif"
    fontSize: "14px (labels 13px)"
    fontWeight: 400
    lineHeight: 1.45
  data:
    fontFamily: "'PP Fraktion Mono', ui-monospace, Menlo, monospace"
    fontSize: "15px, 18px desktop (ledger values 17px)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.01em"
    fontFeature: "'tnum' 1, 'zero' 1"
  figure:
    fontFamily: "'PP Fraktion Mono', ui-monospace, Menlo, monospace"
    fontSize: "clamp(96px, 11vw, 160px)"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "-0.06em"
  phone:
    fontFamily: "'PP Fraktion Mono', ui-monospace, Menlo, monospace"
    fontSize: "30px, 44px from 640px"
    fontWeight: 400
    letterSpacing: "-0.01em"
  mark:
    fontFamily: "'PP Fraktion Mono', ui-monospace, Menlo, monospace"
    fontSize: "14px rail, 12px running head and footer"
    fontWeight: 400
    letterSpacing: "0.02em (footer column titles: uppercase, 0.1em)"
rounded:
  none: "0px"
  hair: "2px"
  photo: "4px"
spacing:
  gutter: "clamp(1.25rem, 3vw, 2rem)"
  beat-tight: "clamp(3.5rem, 6vw, 5rem)"
  beat: "clamp(5.5rem, 10vw, 8.5rem)"
  beat-open: "clamp(8rem, 16vw, 13rem)"
  rail: "168px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.hair}"
    height: "48px"
    padding: "0 22px"
    typography: "{typography.small}"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.canvas}"
  button-quiet:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hair}"
    height: "48px"
    padding: "0 4px"
  ledger-row:
    textColor: "{colors.ink}"
    typography: "{typography.data}"
    padding: "18px 0"
  rail-mark:
    textColor: "{colors.ink-faint}"
    typography: "{typography.mark}"
  rail-mark-active:
    textColor: "{colors.ink}"
---

# Design System: Ares Security

> **Type replaced (owner, 2026-11-22).** Inter Tight is now Die Grotesk D and Inter is now Die Grotesk
> B (Typography, "Font loading"). Where this file names Inter Tight for a headline, read Die Grotesk D;
> where it names Inter for text, read Die Grotesk B. Sizes, weights, and the CSS tracking values are
> unchanged: the font files carry the difference. Final (owner, 2026-11-22); Inter is in tag
> `type-font-switch-option`.

> **Text face now D (owner, 2026-11-30).** Die Grotesk B is replaced by Die Grotesk D Ares Text, D cut to
> set like Inter as B was (the 2026-11-22 trial's `?font=ares-dtext`), so the site is all D. Where this
> file names Die Grotesk B (or Inter) for text, read Die Grotesk D Ares Text; sizes, measures, and the
> mono-to-text ratio hold (same x-height, line metrics, and 0.767em caps). B text is in tag
> `type-font-b-text-option`.

> **Home replaced (owner, 2026-10-20).** The Home is now "The Ground" (Components, "Home"). Other
> entries that mention the Home Record cards, the Home hero strip or photo, the credential strip,
> the Home rail, or the Home close describe the Dossier Home it replaced, kept in
> `docs/home-dossier.md` and git tag `home-dossier-final`.

> **Services and Capability Statement replaced (owner, 2026-10-24).** Both pages are now the
> home-flora designs (Components, "Services page" and "Capability Statement page"). Other entries that
> mention the Services dock, division cards, opening, schedule chart, or relief panel, or the Capability
> ticks rail, cards, frost band, or Download close, describe the pages they replaced, kept in
> `docs/services-schedule.md` and `docs/capability-served.md` (live through commit `931e70d`).

> **Option switches removed (owner, 2026-10-19).** Where this file says an alternative "stays at
> `?…`" or lists forms "to compare at `?…`", that alternative is no longer on the site: only the
> chosen version ships. Each is archived in git tag `options-archive-2026-10-19` and described in
> `docs/options-archive.md`.

## Overview

**Creative North Star: "The Dossier"**

The Ares site reads like the file a contracting officer builds on a vendor: one dark
sheet, read top to bottom, where every claim has a number beside it and every number
has a place to check it. The page is a continuous document, not a stack of panels. Type,
spacing, and hairlines do all of the grouping. Photographs are real Ares people and
Colorado places, set like exhibits.

The tone is precise and calm. It borrows the discipline of a technical specification
(label column, mono values, running section marks) and the pacing of long-form
editorial (big open quotes, a pinned passage, photographs that cross a turn in the
story). It is never luxury and never startup-playful: no gradients for decoration, no
glass, no bounce.

This system was written fresh for the clean-slate redesign (2026-10-04) from the brief,
PRODUCT.md, and the Mobbin board in `docs/inspiration.md`. It replaces nothing in
`_archive/`, which is not a design reference.

**Key Characteristics:**
- One true-black canvas from header to footer. No bands, no fills, no dividers.
- Three faces with fixed jobs: Die Grotesk D states (display cut), Die Grotesk D explains (text cut), Fraktion Mono proves.
- Proof as a ledger: label column, mono values, a verification route on every row.
- A running document rail on desktop and a running head on mobile (About, Careers; Home since
  2026-10-20 and Services since 2026-10-24 read as one scene without them; the Capability Statement
  has its own rail and phone bar).
- Uneven rhythm on purpose: dense, open, image, tight.
- Square-shouldered controls (2px corners). Nothing is a pill.

## Colors

A cool, nearly colorless palette with one warm light source.

- **Canvas `#000000`** (true black; owner, 2026-10-10, was #0a0b0d blue-black) is the only
  page surface, everywhere, including the header, the mobile menu, and the footer.
- **Ink `#eef0f2`** for headlines, values, and primary text.
- **Ink muted `#9aa0a8`** for body copy, ledger labels, and secondary links (7.4:1).
- **Ink faint `#7d838c`** for captions, rail marks at rest, and source notes. Never
  below 12px (4.9:1).
- **Hairline `#1d2025`** draws ledger rows, list rules, and photo edges.
- **Hairline strong `#2c3037`** for the one rule that must read (ledger group heads, the
  rail track, focused inputs).
- **Rust `#bc6f40` / rust deep `#8b4920`** is light, not paint. It was sampled from the
  copper glass in the hero photograph. It is used for: the closing horizon glow, the
  active rail tick, focus rings, and text selection (40% alpha). Never a button fill,
  never a text color for body copy, never a background block.

Links are ink with a 1px underline in hairline strong, offset 4px; on hover the
underline turns ink. There is no link blue.

## Typography

Adopted from v10 (tag `home-v10-mobbin-redesign`) at the owner's request on 2026-10-04;
only the type came over, not that version's layout or colors. The hero and Contact
headlines, the figure, and the city list were then scaled down on desktop (owner); mobile
sizes are unchanged.

- **Display: Die Grotesk D 600** (was Inter Tight until 2026-11-22; the tracking values below were set for
  Inter Tight and the font file carries +0.045em, so -0.05em sets at -0.005em), very tight (-0.05em at display-xl and the city list,
  -0.04em at display-lg, -0.03em at display-md, which drops to weight 500). Leading 0.94
  to 1.15. Reduce size before loosening tracking.
  - display-xl: the hero headline (two lines on desktop, set over the full-bleed photo;
    on Home the quote button under the lead shows below 1024px only (the call link was removed, owner 2026-10-13), since
    the nav carries the quote button from there up; owner, 2026-10-06)
    and the Contact headline.
  - display-lg: section headlines (Record, Staffing, Careers).
  - display-md: the Coverage headline.
  - city: the three city rows (smaller on desktop, owner 2026-10-05).
- **Text: Die Grotesk D Ares Text** (since 2026-11-30, owner; Die Grotesk B from 2026-11-22, Inter with
  `cv01 cv05 cv09 cv11 ss03` before; no feature tags now, since in Die Grotesk they pick alternates). Cut to set like Inter: same x-height, line metrics,
  line length, and digit widths, so every size and measure below holds.
  - Sub-heads (ledger groups, staffing steps, divisions heading) are
    Inter 600 at 22 to 28px, -0.02em.
  - The pull quote is Inter 500 at display-md size.
  - Lead and intro paragraphs 18px; body 16px (steps 17px); labels 13 to 15px.
  - Hand-off lines 20px / 500. Links 15px / 500. Nav 14px / 400; buttons 14px / 500.
- **Data: PP Fraktion Mono 400** (owner, 2026-10-25, after a font trial; was IBM Plex Mono) with
  slashed-zero numerals: identifiers, phone
  numbers, the measured figure, rail marks, and the footer's column titles and legal
  line (uppercase only for the column titles). Never prose or headings.
  Its own zero is dotted, so every rule that sets the data face also sets the slashed zero
  (`font-variant-numeric: tabular-nums slashed-zero`; site-wide since 2026-10-25, owner). Labels in it are 13px or
  larger (12px only where a narrow phone needs it, like Home's Record names at 360px), and mono set
  beside the text face is 1.125 times its size (15.75px by 14px, 14.625px by 13px; inline, 1.125em) so
  the capitals match: Fraktion's caps are 0.682em, the text face's 0.767em (owner, 2026-11-22; it was
  one step up, 14px by 13px, for Inter). Step numbers, map labels, captions, and drawing labels stay
  smaller on purpose. Inter labels are 13px or larger. Labels inside drawings show at
  about 12px on screen (owner, 2026-10-25). Exception: on phones the Services "What we staff" cards and four stages
  keep their original mono sizes (10 to 11.5px, the drawing labels 8.5 to 9; owner, 2026-10-25). Under 390px
  (2026-12-04) the cards' padding tightens, the Armed rows drop their avatar squares, and the drawing labels
  go to 10 to 10.5, so every row stays on one line and the shrunken drawings stay legible.
- **Figure:** "<1%" in the data face 400 at clamp(96px, 11vw, 160px), clamp(88px, 8.4vw, 124px) on desktop
  (owner, 2026-10-05), top-aligned with its note.
- **Phone in the close:** the data face at 30px, 44px from 640px. The Contact headline carries
  the size.
- **No headline carries a closing period:** hero headlines (every H1) since 2026-10-10 (owner,
  `heroTitle()` in src/lib), section headlines (H2) since 2026-11-22 (owner: most sites set them without
  one). Headlines quoted elsewhere in this file with a period predate that. A sentence of copy set inside
  a headline keeps its period ("Six industries, from ... to offices and campuses.").
- No eyebrows or kickers above headings. No bracketed labels. (Breadcrumbs above the
  headline on service, industry, city, and article pages are navigation, not a label: the
  owner's one exception, 2026-10-10. On an Insights article the trail ends on the topic, not the title;
  owner, 2026-11-27. 13px, ink faint, links in ink muted, "/" in hairline
  strong, from the same trail as the BreadcrumbList JSON-LD. On phones one line, a long
  current page ending in an ellipsis; owner, 2026-10-16.)
- Font loading (owner, 2026-11-22): self-hosted (`src/fonts.css`), `display=swap`, the first screen's
  three files preloaded in index.html so the first paint is already in them: Die Grotesk D Ares Display
  (500, 600, 700) and Die Grotesk D Ares Text (300 to 700; was Die Grotesk B Ares Text until 2026-11-30), Klim's Die Grotesk, licensed by the owner;
  PP Fraktion Mono (400 and 700 only, so text set at 500 shows as 400; Pangram Pangram, licensed by the
  owner). The Die Grotesk files are built from Klim's test font and the specimen PDF and named after Ares
  (`scripts/fonts/README.md`: how, the coverage check, known limits, and what to do when the licensed
  files turn up). Every character on the site is in both (86 of 86, 2026-11-22).

## Layout

- **Container:** 1280px content max, fluid gutter 20 to 32px. Desktop (1200px and up)
  splits into the content column and a 168px rail column on the right.
- **Grid:** 12 columns, 24px gap. Text blocks rarely exceed 7 columns; data may run the
  full content width.
- **Rhythm:** sections hand off with uneven space. `beat-tight` (56 to 80px) between
  dense blocks of the same thought, `beat` (88 to 136px) between sections, `beat-open`
  (128 to 208px) before and after the quote and the close. Never the same gap twice in a
  row.
- **Order of beats on Home:** see Components, "Home" (2026-10-20).
- **Copy hand-offs:** each section ends on a line that sets up the next headline, so the
  headlines read as one argument.
- **Layout ranges (owner, 2026-12-05; docs/tablet-plan.md, `src/lib/ranges.ts`):** phones under 600px;
  tablets from 600px up to the desktop forms (the phone forms widened from 600 to 743, the tablet forms from
  744; a short landscape screen such as a Fold held sideways adds short-height rules); the desktop forms on
  landscape screens from 1024px and on everything from 1200px. **The tablet line is 744, not 768 (owner, 2026-12-05:
  "fix iPad mini sizes also"):** every 768/767 breakpoint on the site moved to 744/743 so the iPad mini held
  upright (744 by 1133) gets the tablet forms; no phone is that wide. Where an entry below says "from 768px"
  or "600 to 767", read 744 and 600 to 743. A tablet held upright up to 1199px (iPad Pro
  12.9, Surface) gets the tablet forms: every 1024 split is written as `(min-width: 1024px) and (orientation:
  landscape), (min-width: 1200px)` and its complement, and scripts use `DESKTOP` / `BELOW_DESKTOP`. Tablets
  have wider edges than phones: the gutter is clamp(32px, 4vw, 48px) from 600px to the desktop forms.
- **Mobile (below 768px):** single column, gutters 20px, the rail becomes the running
  head, ledger rows stack (label above value), buttons run full width.

### The document rail

- Desktop only (1200px and up). A sticky column on the right edge of the document, from
  the first section to Contact, in mono at 14px. Each page sets its own marks. Home has no rail
  since 2026-10-20 (it had `01 Record` to `06 Contact`). Services none since 2026-10-24
  (the earlier page had `01 Divisions`, `02 Process`, `03 Areas`).
- A 1px vertical track (hairline strong) runs beside the marks. The current mark turns
  ink and gains a 12px rust tick on the track. Marks are links to their section.
- These are the only section numbers on the page. Section numbers never appear above
  headlines.
- **One form per page (owner, 2026-10-05).** Same marks, links, active section, and
  running head everywhere; each redesigned page draws the desktop rail its own way, all
  flat, typographic, and on the canvas (references: Linear's edge minimap, Intercom's
  dimmed list, Raw Materials' status line, Shupatto's counter). `DocRail variant=`:
  - `rail` (the Dossier Home; unused since 2026-10-20): the track and rust tick above.
  - `dock` (the earlier Services page, unused since 2026-10-24): a 44px bar fixed at the bottom center (solid canvas, hairline-strong
    edge, 2px corners) with the current mark left, a 44px segment per section filling
    with the reading position (like the page's stage meter), and `02 / 03` right. Slides
    up once the first section is reached and away once the footer comes into view; it
    counts every section (the close was removed, owner, 2026-10-06). With nothing
    on the side, Services drops the rail column: its sections run the full container,
    centered like the opening (owner, 2026-10-05).
  - `counter` (About until 2026-10-25, unused since; About now draws `ticks`, owner): the section number in the data face at 72px, rolling up into place
    (260ms) when it changes, `/ 04` beside it, the name beneath, and a 24px bar per
    section to jump with.
  - `ticks` (About since 2026-10-25, owner: "lines like a book"; was the earlier Capability Statement's,
    whose live page has its own rail and phone bar): a column of 1px dashes, one per ~360px of each section
    (3 to 9, the first longer); dashes already read turn ink muted and the current one is
    the rust tick. Only the current label shows at rest; all show on hover or focus. Labels are the
    section names only, no numbers (owner, 2026-10-25).
- **Running head (below 1200px):** a 36px strip fixed under the header showing the
  current mark (`02 Quality`) left, its count (`02 / 05`) right, and a 1px progress line
  along its bottom edge. It appears once the first section reaches the top and is solid
  canvas, not glass.

## Cards and glass (owner, 2026-10-10)

Cards and glass are part of the system, not exceptions.
- **Cards** are flat black, a shade darker than nothing would suggest on a true-black page:
  `--ds-card #060708` (a card on a card, such as a diagram node or an opened card,
  `--ds-card-raised #0d0e11`), with a 1px glass edge (`--ds-card-edge`, owner 2026-10-12): light
  rakes across it on a 150deg diagonal, white 28% at the top-left corner, never below about 10%
  (no dark band down the sides), a warm grey glint with a tad of rust (212 186 166 at 30%, owner 2026-10-12) low on the right,
  and 20% again at the bottom-right corner; drawn as a gradient border (was lit top and bottom,
  fading to 4% mid-side, 2026-10-10). No glow, no gradient fill, no blur, no
  drop shadow. 4px corners. Hover brightens the edge (`--ds-card-edge-hover`).
- **Used by:** the Home Record cards and the prime-contractor panel (with its diagram), the
  Capability Statement cards and GSA MAS block, the Services industry cards (the edge drawn
  over the photo as a masked ring), the Teaming diagram, the About founder portrait, and the
  quote form's fields and chips (the same surface at control scale, with a quieter edge, no warm
  glint, owner 2026-11-27; focus a 1px rust edge, not the 2px ring; errors amber).
- **Glass cards, the default since 2026-10-15** (owner; the earlier solid lit-edge cards stay at
  `?cards=solid`, which sticks for the session; after
  gladia.io's speech-to-text page): every card becomes see-through glass: a dark wash from 52%
  black at the top to 32% at the foot, the page behind blurred 22px with its color lifted
  (saturate 1.65), a 1px white/10% edge with a white/14% inner line along the top, a soft shadow
  beneath (0 12px 36px, black 28%), the site's 4px corners (owner, 2026-10-15; cards inside cards
  are lighter: white 6% to 1.5%, 16px blur). The three Home Record cards and the six Capability Statement
  cards (open or closed) copy gladia.io's "How it compares" cards: one light inside each card, a rust glow tucked into the lower right corner
  (centred just outside it, kept as faint as Gladia's: rust 42% at the core, 16% a third of the
  way out, gone by 72%), so only its edge shows (owner, 2026-10-15). Since 2026-10-18 (owner) that light takes the prime panel's
  ramp, a step darker (rust 52% at the core, deep rust, then umber, gone by 78%; `--ds-card-rust`); the six cards now live on Services. On those six (owner, 2026-10-18) the light sits on its
  own layer: hovering a closed card fades it out over 400ms on an even ease while an inner black fill fades in, so
  the card goes fully black (owner; its edge no longer brightens), and opening a card fades the black out and the light back over 520ms once the 320ms open has finished (an owner
  exception to the 300ms limit: "softly"). The whole card is the button (owner, 2026-10-18): the
  header button's hit area stretches over it, so hovering anywhere animates the + and turns the number rust, and a
  click anywhere opens or closes it; "Open the full page" stays on top. Instant under reduced motion. Glows behind the cards (in their corners,
  or under them) were tried the same day and removed. The same stroke (`--ds-glass-edge` white/10%, `--ds-glass-top` the
  white/14% inner top line) goes on every glass surface in this mode: the nav bar and float card,
  the Home hero strip, the Services opening and card panels, the Capability frost band, the
  footer band, the toast, and the 404 card. Gladia's "liquid" edge refraction (an SVG
  displacement filter) works in Chrome only, so it was left out.
- **Liquid glass, the default** (owner 2026-10-15; plain glass `?cards=glass`, solid `?cards=solid`; after gladia.io's audio
  intelligence and meeting assistant pages): the glass cards plus a rim that bends the light behind
  them like the edge of a lens. `src/lib/liquidGlass.ts` builds an SVG backdrop filter for each
  card's exact size, matched to Gladia's own filter (owner, 2026-10-15: the first version faded at the
  edges instead of bending): the filter region runs 12% past the element so the rim has real page to
  bend, the bend is strongest right at the rim and dies off within about 20px (e^(-d/4) over a 24px
  rim), reaching 100px, then a light frost (7px on the cards, 10px on the Home hero strip, Services
  cards, and 404; 18px on the Services opening, footer, and Capability hero (owner, 2026-10-15); the footer alone has a
  14px frost along its rim easing into its full 18px (was 3px), so its bend shows (it read as a fade); 12px on the Home Record cards) with the color lifted and a
  thin highlight along the rim lit from the top left) on the Record, Capability, and pipeline
  cards. Chromium only; Safari and Firefox keep the CSS frost. No light behind the cards (a rust
  arc like Gladia's purple planet was tried and removed, owner 2026-10-15); the Record and
  Capability cards keep their faint rust light in the lower right corner, so the rim bends only the
  dot grid and the page. More color through all of it (owner, 2026-10-15): the cards' wash is 36% to
  20% black (was 52% to 32%), the Home hero's glass strip 50% to 30% (was 72% to 48%) and liquid too
  (its 24px blur, through `--ds-liquid` on its ::before), and the nav bar 50% (was 72%; 82% with a
  desktop menu open). The nav keeps its CSS frost: on its thin bar the liquid filter didn't take and
  the page showed through sharp. Since 2026-10-15 (owner) the liquid is on every glass surface,
  each at its CSS blur: the Home hero strip (through `--ds-liquid` on its ::before; the
  Capability hero's frost band was too, until 2026-10-22: full width, it re-ran on every scroll frame
  and dropped the top of the page to about 92fps on a 120Hz Mac, so it keeps its CSS frost and holds
  120), the Services opening and its card panels, the footer band, and
  the 404 card, each checked to frost (fine detail behind cut by half or more). Chrome doesn't run
  the filter on fixed or sticky glass. Performance (owner, 2026-10-15, after an audit: the Capability
  page stuttered on phones from the hero through the cards, where liquid glass covered up to 88% of
  the screen): the Capability cards have no backdrop filter (they sit on plain black, so it showed
  nothing; tint, edge, and corner light kept), and on phones and tablets the frost band under the
  Capability hero ends 4rem past the quick facts (was about 26rem) with the CSS frost, not the
  liquid; the page now has no liquid on a phone. Full-width bands bend and light only the edges that read as glass,
  never their sides or an edge that only shows when a phone's address bar slides away (owner,
  2026-10-15): the footer band, the Capability hero band, and the Services card panels their top, the
  Services opening its bottom, the Home hero strip its top and bottom. Also, so the nav, the quote toast, and the Home Record cards'
  phone pile keep the CSS frost (the pile at 26px with 62% to 50% black so the card beneath
  doesn't show). The Home Record cards are a little denser on desktop too (26px, 46% to 30%
  black). The prime pipeline's cards and tiles are solid, not glass, on Home and now on /teaming,
  which shows the same pipeline and animation in place of the diagram (owner, 2026-10-15). The Government industry page's smaller prime panel shows it thin (owner, 2026-10-15: Home
  and /teaming carry the full one; `PrimeStrip.tsx`): the copy across the top with the button at
  the right, then under a hairline the prime, Ares (WOSB · WBENC), and the three posts in one row of
  the pipeline's tiles (upright on phones), moving like the full pipeline: the line grows with the
  scroll with its rust tip, and each tile lifts, traces its edge, catches the shine, and brings up
  its green tag (Teaming, Subcontracting credit) as the line reaches it; the posts light in turn
  off a rust bracket. The full pipeline stays there at `?prime=pipeline`, the diagram at
  `?prime=diagram`. Three whole forms of the strip to compare (owner, 2026-10-15: the upright tiles looked bad
  on phones; each form has its desktop and phone layout) at `?pstrip=`: **`card` (chosen, owner 2026-10-16)**, `ledger` (three ruled columns under a hairline that fills left to right with the scroll, its rust tip
  lighting each column's dot and bringing up its tag; on phones the same as rows on a rail that
  grows downward), `card` (one pipeline card that lifts, traces, and shines, holding prime, Ares, and
  the posts as square chips joined by small rust arrows; side by side on desktop, stacked on phones),
  `track` (the stage meter's look: three stops on a line that fills with the scroll, labels under
  each, the posts as one-width chips under Posts); `row` keeps the row of tiles.
- **Glass** (backdrop blur over a dark tint) is for things that sit over moving or
  photographic content: the header bar, the Home hero strip, the Services opening, the
  footer's closing band, the 404 card, the toast. Not for cards on the plain canvas.

## Elevation & Depth

Flat. No shadows, no blur, no glass, no tonal card lifts. Depth comes from three sources
only: photographs that fade into the canvas, the scale gap between display type and
body, and the single rust horizon glow at the close. The footer's closing stage (owner,
2026-10-06, restored 2026-10-08) is the one place with a CSS light and glass at the end of
every page.

## Shapes

- **Controls:** 2px corners. Buttons are rectangles, never pills or circles.
- **Photos inside the column:** 4px corners, a 1px hairline edge (inset), and a mono
  caption line beneath when the photo documents something. Stock photographs (the
  Services division photos) carry no caption and are graded down
  (`saturate(0.78) brightness(0.84)`) to sit on the canvas.
- **Full-bleed photos:** square edges, edge to edge, faded into the canvas top and
  bottom with a linear gradient (at least 22% of the height each end).
- **Hero background (Home), from 2026-10-15 (owner).** Since 2026-10-20 the Home hero shows the
  terrain through its cut-out headline with its own settings (Components, "Home"); the fallback still
  and the inline `data-terrain` check below still apply. The rest of this entry describes the terrain
  on the Dossier hero: React Bits' Topography
  (`src/components/home/Topography.tsx`, WebGL2), contour lines of a terrain in the site's rust
  (since 2026-10-16, owner: the prime panel's ramp by brightness, dim lines umber and deep rust,
  brighter ones rust and copper, pale clay only on the brightest ridges; was one rust, `#7a3c17`; 22 lines, every fifth bolder, elevation 0.5 (owner, 2026-10-15; was 1.15, then 0.65), landforms at 0.65 scale from 900px so
  desktop reads zoomed out a little (the component narrows its camera on wide screens; phones keep
  1; it was 0.55, too busy, then 0.75), with lower, rounder hills there (0.26) and less fine detail (0.12, phones
  0.35), like Colorado's rolling high plains rather than pointy or busy (owner, 2026-10-15), tilt 32, a slow forward glide, glow
  0.6), drifting under the copy in the photo's box with the same shades and the glass strip over
  it; the cursor lifts the land and a click sends a ring out over it. It rises from flat on load,
  pauses off screen, and holds still under reduced motion. It runs behind the nav and reads through
  it (owner, 2026-10-15): no shade from the top (the photo's), less distance fog (0.12, was 0.35),
  and the terrain starts above the window (160px on desktop, 100px on phones, the box growing by as
  much so the copy stays put) so mid-distance land, not the dark horizon, sits behind the nav. The nav
  glass is lighter for it in the liquid mode (42% black over an 18px blur; was 50% over 24px, then 32% over 14px). On desktop it fades to black into 01 Record over a longer
  stretch than the photo did (transparent at the foot, 35% at a fifth of the way up, solid by 46%; owner, 2026-10-15). Below 900px the terrain runs on to the end of the
  lead, 16px above the quote button (owner, 2026-10-16; it ended at the headline): the box grows by the
  measured headline-and-lead height and the copy is pulled up by the same, so the copy stays put. 50px shorter
  there since the headline went to three lines on phones (owner, 2026-10-19; after 24, 20, 16, and 58px). The copper-glass tower photo below moved
  to the Services opening and stays here at `/?herobg=photo`. (One change to the React Bits source:
  its cleanup no longer destroys the WebGL context, which drew the hero white under React's
  development Strict Mode.)
  **Fallback still (2026-10-18, owner):** a captured frame of the live terrain (`/images/hero-topo/
  terrain-desktop.webp` from 900px, `terrain-phone.webp` below; captured at 1440 and 390, 2x) shows
  only where the terrain can't run: WebGL2 blocked or missing, a software renderer, no JavaScript,
  the prerender, reduced motion. Never one then the other (owner, 2026-10-18: the still-then-terrain
  crossfade was rejected). A small inline script in index.html (allowed by its sha256 in
  public/_headers) opens a WebGL2 context before the first paint and sets `<html data-terrain>`:
  `live` runs the terrain and hides the still (not even fetched), `still` shows the still and never
  loads the terrain. `lib/terrainSupport.ts` does the same when Home is reached from another page.
  If the terrain was expected but draws nothing within 4s of visible time, the still fades in
  (`fallback`, 600ms), the only fade. Recapture the still if the terrain's colors or camera change.
- **Rules:** 1px hairlines only. Rules belong to rows and lists (ledger rows, city rows,
  division rows). A rule is never used to separate one section from the next.
- **Icons:** authored SVG arrows only (1.5px stroke, round caps): `→` for internal
  links, `↗` for external verification links. No icon sets, no icon circles. Every arrow turns rust on hover (owner, 2026-10-19), on links
  and in the nav, but not on the filled buttons (Request a Quote and the like); underlines and text keep their own hover colors. The one
  exception (owner, 2026-10-10): a phone handset drawn the same way (`PhoneIcon.tsx`, 22px,
  no fill) as the call link beside the menu button on phones and tablets.

## Components

### Buttons
- **Primary:** ink fill, canvas text, 48px tall (40px in the header), 2px corners, Inter
  14px / 500. Hover lightens to pure white. Only "Request a quote" carries an arrow.
- **Quiet:** text in ink with the standard underline and an arrow; no box. Used for every
  secondary action (call, download, view on eLibrary).
- Press: `scale(0.98)` over 140ms. Mobile stacks run full width.
- **Call link** (owner, 2026-11-22; `CallLink.tsx`): beside a page's Request a Quote, the handset icon and
  the number in the data face at 15.75px, one underline under the number (read out as "Call 719-696-3966").
  Was "Call" in the text face plus the number in the data face, which drew two underlines at two heights.
- The nav and menu "Request a Quote" is the same primary button (2px corners; the v08
  pill was retired by the owner, 2026-10-05). Nothing on the site is a pill.

### Ledger (the proof table)
- A `<dl>`-style table on hairline rows. Three columns on desktop: label (Inter,
  ink muted, 3 cols), value (the data face, ink, 5 cols), verification route (quiet link,
  right-aligned, remaining cols).
- Rows are grouped (Contract vehicle, Registration, Certification); each group opens with
  its name in the Inter `title` style on a hairline-strong rule.
- Opens with a key row of four identifiers (GSA contract, UEI, CAGE, NAICS) as large mono
  values with labels beneath.
- Each group folds behind a tappable row (name, entry count, chevron) at every width,
  closed by default; the key row above stays visible.
- On mobile each row stacks: label, value, link.

### Typographic lists
- **City list:** each city at display-lg on its own row between hairlines, a link to its
  location page, with an arrow that nudges 4px on hover. On desktop (owner, 2026-10-16) the
  list sits under the Coverage lead, left of the map (5 columns), the names at 26 to 32px.
- **Division list:** two columns at every width (Inter 17px / 500 in ink; 15px on phones),
  1px hairline under each item.

### Pull quote
- Inter 500 at display-md size, ink, set across up to 10 columns with hanging punctuation. The
  attribution sits beneath in Inter small: role in ink, base in ink muted. No avatar, no card, no quote
  icon.

### Home ("The Ground", the official Home since 2026-10-20, owner)
Branch `home-flora`, studied from flora.ai and Framer-built sites: one ground (the terrain), one
line (rust light and wires that run through the sections), one camera (the scroll engine). It
replaced the Dossier Home (01 Record cards through the two-route close), whose entries moved to
`docs/home-dossier.md`; that Home is restorable from git tag `home-dossier-final` (audit
`44e1f8f`). `src/pages/Home.tsx`, the sections in `src/components/home/` (`Hero`, `Record`,
`Industries`, `Prime`, `Quality`, `Coverage`, `Careers`, `Contact`), their styles in `home.css`
and `nx-*.css` (class prefix `nx-`).
- **Order:** the cut-out hero; 01 The record so far; 02 The sites we protect; For prime
  contractors; 03 Quality over quantity; 04 Where we work; 05 Now hiring; 06 Request a quote, or
  call us. Section ids `record`, `industries`, `prime`, `quality`, `coverage`, `careers`,
  `contact`. No rail and no running head on Home: the page reads as one scene.
- **Two shared objects.** The Statement: every headline is Inter Tight 600 at
  `clamp(48px, 8.4vw, 150px)`, leading 0.92, -0.055em (`clamp(40px, 5.8vw, 96px)` for the prime
  contractors line), much larger than the other pages' heads, so scale does the grouping. The
  card label (AI-tells pass, owner 2026-10-25; replaced flora's "Node" bar of a rust square, tracked
  mono capitals, and a counter at the right): a pure black tab across the card's top, Inter 12.5px /
  500 in white, a fainter note at the right in white 58%; the card keeps its own surface. On the
  prime diagram a tab's type is ink faint until its node lights, then white, and the wires meet the
  tab. The industry post brief carries "Post brief / Ares Security"; the phone deck's cards have no
  tab and the deck no blurred-photo glow. Elsewhere a label is plain data-face text in sentence case.
  Tags are square (2px corners), never pills.
- **Hero:** the headline "Security officers for sites across Colorado" (no period; owner, 2026-11-22: was
  "Security officers for Colorado's Front Range"; Ares went Colorado-wide. "Security officers across
  Colorado" was tried the same day and dropped: two lines on desktop left too much black. "Sites" hands
  off to 02 The sites we protect; the Service Areas page says "Service areas across Colorado") is cut out of
  the black, a window onto the rust terrain moving behind it: a black layer holds the headline
  in white over the ground with `mix-blend-mode: multiply`, so the letters show the land and the
  h1 stays real text. Inter Tight 600 at `clamp(54px, 12.2vw, 188px)`, and no larger than the window's
  height allows (owner, 2026-12-02: on a wide, short window the headline ran into the lead): the three
  lines take 2.64em under the nav and its gap and the foot (lead, buttons, proof) about 210px, so the size
  is the most that leaves 56px between them; 188px wherever there is room, 1680x900 and up (phones
  `clamp(48px, 14.4vw, 80px)`), leading 0.88, three lines on desktop at every size ("Security officers / for sites across / Colorado"; the 7em measure keeps the breaks), four on phones.
  **The ground is a moving gradient since 2026-12-16 (owner, for Deidre: the terrain read as a "tactical
  movement thing"):** React Bits' Grainient (`Grainient.tsx`), one smooth sweep of the site's rust
  (#3a1a0a, #5a2a10, #8b4920, #bc6f40, #e0884f at 340deg: brightest at the top left, the lines rising left
  to right) that drifts slowly (flow 1.25, scale 0.7, speed 2.6, contrast 1.12, silk 0.35), with a fine
  grain (0.07) that changes slowly, a new pattern fading in about every 0.7s; the scroll speeds the drift,
  the cursor drags the colors, and a click twists a swirl. It runs where the terrain did
  (`html[data-terrain='live']`); elsewhere (no GPU, reduced motion, the prerender, no JavaScript) the same
  ramp shows as a still CSS gradient. The terrain and four other trials stay at `/?ground=terrain|copper|
  ascii|pillar|rays` (rays: React Bits' ParticleRays in the site's rust over a deep rust floor, owner 2026-12-17) (`docs/options-archive.md`). Until then: the ground was a warm rust field (brightest low and to the right) with the Topography terrain
  screened over it (`#9c4f22`, 26 lines at 1.4px, glow 0.9, brightness 1.5, tilt 32; from 900px
  elevation 0.3, scale 0.7, detail 0.14; phones 0.5, 1, 0.35), or the captured still where the
  terrain can't run (the same `data-terrain` check as before, in index.html). Below the
  headline, across the foot of the screen: the lead in #c4c8ce (5 columns, 44ch; 20px on desktop, owner 2026-11-22, 18px below 1024px, 16px on phones), Request a
  Quote and the phone link at the right (on desktop the phone link first, then the button at the far
  right; owner, 2026-10-23) (the phone link hidden on phones, owner 2026-10-22: the nav's
  handset carries it), then the proof row (the GSA mark in white, 16px, then GSA MAS 47QSMS25D009Q to eLibrary;
  Minority woman-owned (WOSB, WBENC, M/WBE: Denver's certification, owner 2026-10-23); Licensed city by city across Colorado, since 2026-11-22) on white/14%
  hairlines, one column below 1024px (on short phones, where the headline and this foot don't both fit, the
  proof row moves just under the first screen, which then fits the window: an iPhone SE in Safari, small
  Androids; owner, 2026-12-04; `data-short` in `Hero.tsx`); a vertical mono "Scroll" cue at the top right at every width (phones and tablets too
  since 2026-10-22, owner), fading out over the first 160px of scroll.
  Load-in where motion runs: the light comes up inside the letters (1.8s) and the copy rises 18px
  after it (0.9s, from 0.9s). Build first, then move (owner, 2026-12-02): every scroll scene on Home builds in one go while the hero
  is still black (about 0.1s on a fast Mac), and only then does the terrain start and the light come up,
  on the terrain's first drawn frame (at most 900ms after it mounts), so nothing competes with the
  opening and the scenes are ready for the reader's first scroll: no hitches in the fly-in into the C
  from 0.4s after load. The light starts about 0.15s later than before (1.5s on a slow laptop, 4x CPU).
  Tried and dropped the same day: building the scenes one per idle moment after the load-in (a quick first
  scroll stuttered), and from 250ms into it (the terrain stalled inside the letters). Before 2026-12-01
  each scene re-measured the whole page: a 0.3s freeze as the light came up (`engine.tsx`, `Hero.tsx`). On a first load the hero starts dark from the first paint (owner, 2026-11-13: the
  prerendered lit hero showed, went black when the script armed the load-in, then came back): index.html's
  inline script sets <html data-hero-arm> where the load-in will run and takes it off after 5s if the
  page's script never starts it; its hash is in public/_headers and public/.htaccess. On scroll the screen holds for 165% of a screen: the copy lifts
  away, the camera flies into the left stroke of the C of "Colorado" (the F of "Front" until 2026-11-22; its open
  middle was tried and dropped; the headline layer scaling up to 40x about the middle of that stroke, halfway
  up, read from the glyph drawn on a canvas, while the black fades out, so the land is all there is; the terrain pitching from tilt 32 to
  62 and speeding up). Then the Ares mark in white comes up dead center of the screen (owner,
  2026-10-22: like a title card in a film; `clamp(132px, 24vmin, 260px)`, rising from 0.94; a second vertical mono "Scroll" cue in white 90% sits
  at its lower right, its foot level with the mark's, 10 to 18px away, and travels with it) once most of
  the land shows, holds for a beat, and scrolls away with the land as the stage lets go: the land
  dims to 22% as it leaves and a shade rises from its foot, so it melts into the black above 01. The layer carries no `will-change`:
  with it, Chrome on a Mac kept its zoomed tiles and drew only "Fro" on the way back up
  (2026-10-20).
  Tablets (owner, 2026-12-05, decision D; 600px up to the desktop forms): the first screen is one stack.
  `Hero.tsx` sizes the headline to the room above the lead, buttons, and proof row and to the width, in
  the phones' four lines or the desktop's three, whichever sets it larger (four on every upright tablet
  checked, three on a Fold held sideways), and splits what room is left above the headline and under the
  proof row, so no black band on a tall iPad and no overlap on a short landscape screen. Sideways, the
  lead sits beside the phone link and button and the proof row runs three across; upright, the proof row
  keeps to 40rem, and the lead no longer ends on a lone "shift.". From 768px (owner, 2026-12-05, decision F:
  "the text too small on the Home hero, but the main text in the middle is huge"; was 141 to 199px over a
  16 to 18px lead) the hero takes desktop proportions: the desktop's three lines at the desktop's size for
  the width (12.2vw, so about 94px at 768 and 125px at 1024; smaller only if the height asks), the lead at
  20px beside the phone link and Request a Quote, the proof row three across, and the whole stack centered
  in the screen (a little more room between the headline and the lead on a tall screen). 600 to 767 keep
  the stack above. On tall upright tablets (iPad Air and both iPad Pros, about 1060px of screen and
  taller; owner, 2026-12-05: "make the home hero fill the iPad Pro screen better") the headline is four lines
  ("Security / officers for / sites across / Colorado"), as large as the width allows up to 16.1vw (164px on
  the 12.9-inch iPad Pro, 134 on the 11-inch), and the lead steps up to `clamp(20px, 2.35vw, 24px)`.
- **01 Record:** "The record so far." with one lead line ("Federal agencies and commercial
  clients hold us to the same record."; on desktop one line in the headline face, 500 at
  `clamp(26px, 2.3vw, 36px)` in #c4c8ce, flush right (owner, 2026-12-17), owner 2026-12-17: at 18px it wrapped and read small under the headline; a
  two-tone version was tried and dropped the same day as an AI tell; 28px plus 0.35 of the headline's size below it, the
  distance the headline's words read in from, so they never crowd it as they rise). Each proof gets its own moment: the figure in the data face
  at `clamp(96px, 14vw, 232px)` (the "/45" and "/5" quieter at 0.42em), its caption (Personnel's
  links to Indeed), its line, and a diagram drawn only from its own number, never a count we
  don't have: <1% as 100 squares, 43/45 as 45 dots, 4.8/5 as five columns, each over a low rust light with a mono note under it.
  **Since 2026-12-31 (owner: the words beside the figures were too small to read, and the second and third pictures
  too slight next to the first; picked from six pictures per figure; desktop first, phones and tablets the same day;
  `recordPictures.ts`):** the three pictures share one square. The hundred are an airport departure
  board (owner, 2026-12-31; one slow flip tied to the scroll read as a fade): split-flap tiles with a hinge and pins,
  the top half falling forward over the lower one, a blank flap or two (110ms) and then the white (280ms), corner to
  corner, the last one rust; no letters or numbers (tried the same day; owner); the scroll says which
  tiles are due, each falls in its own time, and they turn back to blank as the figure leaves. The 45 turn outward
  from the center into a packed bloom by half of the figure's turn, hold whole for a third of it, and wind back into it, the last one out first in, as the figure leaves (owner,
  2026-12-31: it only faded), 43 lit, the 43rd rust, the 2 rated Satisfactory solid #59606a (owner: outlined, they
  read as nothing; ink faint was too close to the white); the five points rise as columns, the last to 80% under an
  outline. Mixed type: the title in the headline face, 500, ink; its line in the text face, #c4c8ce, 42ch; the
  meter's names and the note in the data face. The note is a short fact, never an explanation of the picture ("Fewer
  than 1 in every 100 shifts", "Five evaluations, none below Satisfactory", "Public reviews on Indeed"). Titles and
  notes are sized so the longest stays on one line:
  desktop title `clamp(26px, 2.3vw, 36px)`, line 20, note 15 to 18, names 18, picture up to 420px;
  tablets side by side (744 up) title `clamp(20px, 2.6vw, 36px)`, line 17 to 20, note 13 to 18, names 16, picture the
  column's width; 600 to 743 title 26, line 18, note 16, names 16;
  phones title `clamp(17px, 5.3vw, 26px)` (about 21 at 390), line 16, note `clamp(11.5px, 3.6vw, 14px)`; the picture
  takes the height left under the words, up to 80% of the column (Record.tsx measures it: 280px on a 390 by 844 phone,
  205 with Safari's bars showing); under 600px tall the figure drops to 60px and the line to 15.
  In one column (under 744px; owner, 2026-12-31: the pictures sat to the left and the section read tight) the picture
  and its note are centered, the words stay flush left, the figure is pulled 0.045em left so its edge meets the
  title's, and it keeps 24px or more from the meter (20 under 600px tall), the height left over shared above and
  below; phones 780px and taller take a larger figure (25vw) and wider gaps. There the first figure's words rise as
  the frame comes up the screen, not once it holds, so no hole shows between the figure and its picture.
  The words rise in turn and leave upward, the picture stays put and changes, and it all runs backwards.
  Desktop with motion: the section pins for about a screen per figure, with a meter across the top and the three names (Reliability, Client rating,
  Personnel; no numbers since 2026-10-25; under 334px wide "Client rating" reads "Rating", owner 2026-12-04) each set where its stretch of the meter starts, on a tick
  that drops to the line: as the rust fill reaches a tick, the tick lights with a small glowing point
  where the tick meets the line, drawn over the line so the fill passes behind it, and its name turns ink; names already passed stay ink muted (owner, 2026-10-25); the moments cross over, the diagrams
  build, and each figure's digits roll into place from nearby values (never from 0) as its
  moment arrives. Phones and tablets pin the same way since 2026-10-25 (owner; they had the three stacked), about 80% of a
  screen per figure, everything a step smaller so each figure, its lines, and its diagram fit one screen
  (checked at 390 by 664, Safari with its bars showing); 64px from the lead to the meter (owner, 2026-10-26; was about 136), and no bottom padding once pinned, since the frame ends on its own room (owner, 2026-10-26: about 245px from the last diagram to 02's headline, was 310). The resolved page: the three stacked, every
  diagram built. Tablets from 600 to 743 pinned (2026-12-05): one column flush left under the headline and meter, the figure
  sized by the height too (`min(21vw, 15svh)`, up to 176px).
  From 768px (owner, 2026-12-05, decision E; the one column left the right half and the foot of the screen
  black) the pinned moment is the desktop's: the figure and its lines on the left, the picture on the right,
  the figure `min(20vw, 16svh)`, the lead at 20px. On tall upright tablets (900px and taller) the held frame is
  shorter than the screen (`max(36rem, 56svh)`) and holds centered under the nav, so the black around it is
  shared with the sections before and after (it had added a screen of black before 02); no room under the
  section once pinned.
- **02 Industries:** "The sites we protect." and its lead. Desktop with motion (1024px and up):
  the scene pins for about 80% of a screen per industry in the owner's order (Government & Defense;
  Commercial & Retail; Critical & High-Liability Sites; Institutional & Community; Construction,
  Industrial & Logistics; Airport & Transportation. Owner, 2026-10-26: Commercial & Retail and
  Institutional & Community brought into the first half so commercial and community buyers see
  themselves within a swipe or two; Government stays first. The same order everywhere the six
  appear); the active
  industry's photo (its industry page's photo and framing) fills the window behind everything,
  each new one wiping up from the foot and settling from 1.12; the six names (with mono numbers)
  slide up a large list so the active one sits at the optical center beside a rust tick, the
  others fading with distance; a glass post brief on the right (22px blur) carries that
  industry's name and short line, then its services as a ruled list of links in the text face (each
  service's name, its one line under it in ink faint, an arrow at the right that turns rust and nudges
  on hover; owner, 2026-12-02, after four rounds of options at `?brief=`: the earlier "What we staff"
  with the services in the data face and "What to send us" read cluttered), and ends on "Open the
  <industry> page →" (the per-industry Request a Quote was removed, owner 2026-10-22) alone on a darker
  glass strip (black 50%) from the last service's rule to the card's foot, 1px inside the card's edge like
  the tab, so it bookends the tab (owner, 2026-12-03); a
  counter and six segments along the foot. Clicking a name glides to its step; so does clicking a
  segment (each a 44px target whose 2px bar thickens to 6px on hover; the current one rust, those
  passed white; owner, 2026-11-19). Phones and tablets
  (below 1024px; owner, 2026-10-22; "All services & how a post starts →" to /services under the lead,
  above the cards (under the lead on desktop too since 2026-10-23), from a bundle: the stacked list ran about 6,400px on a phone):
  a swipe deck (`IndustryDeck.tsx` on Swiper's cards effect since 2026-10-23, owner, after
  skiper-ui's card carousel: Swiper's touch handling with momentum and snap-back; was framer-motion;
  loaded on its own below 1024px so desktop never fetches it, and not in the prerender). One card at a
  time at the full column width (up to 480px on tablets); swipe or use the arrows for the next; past
  the last card it rewinds to the first. The motion (owner, 2026-10-23, after skiper-ui's creative
  carousel, skiper50; the cards effect felt like "1, 2", and a deck version came between) is Swiper's
  creative effect: the neighbours fold back at the front card's edges like doors, turned 100 degrees
  and 200px deep, the outgoing one shaded, so a swipe swings the card away around its left edge as the
  next swings in from the right; 650ms on an ease-out curve. The backdrop's color follows the card at once
  (a 0.3s crossfade from the moment the swipe is let go; owner, 2026-10-23); focus waits until it settles. Each card (owner, 2026-10-22: the text and its shade hid most
  of the photo) is the industry's photo on top in a 3:2 frame with nothing over it (the Home
  industry grade, saturate 0.78, brightness 0.84), then the short post brief under it on the card
  surface (`--ds-card`): the Node bar ("Post brief" in ink muted, 01 / 06 in ink faint), the name in
  ink, its one line in ink muted, and "Open the page →" at the card's foot (the industry page holds
  the roles and what to send us). Every card is the same height, the photo plus the longest brief,
  so the photos match from card to card. The active photo, blurred, is the section's backdrop; a
  counter, a six-step meter (rust for the current), and no arrows (owner, 2026-10-25: each step is a 44px tap target named for its industry); "Swipe" (owner, 2026-11-13: one word on every swipe row, 12px in the data face, ink faint, at the right just under the meter's last step, like a caption). Above the deck, the six industries' short names (Government, Commercial, Critical sites, Community,
  Construction, Airport) three across and two down, every name the same size and evenly spaced,
  Inter 13px on 2px-cornered boxes: the active one in ink with an ink edge, the rest ink muted on a
  hairline; each a button (44px to tap) that jumps to its card through the row's own control, the
  same as the meter's steps, and follows the swipe (owner, 2026-10-26; `IndustryIndex.tsx`). No
  counters, capitals, dots, or glow. It sits 50px above the deck so the
  peeking cards clear it. The first card deals in
  once when first seen, and as it does (owner, 2026-10-23) the next two peek out above it as a stack,
  each a step smaller (about 24 and 47px showing), hold a beat, and tuck in behind it, so the reader
  sees there are more to swipe to. Everywhere else (desktop without motion, the prerender, no JavaScript; on phones
  until the deck has drawn): six stacked blocks, the photo (16:10, 4px corners, its number in mono)
  beside or above the same brief.
  Tablets (2026-12-05): the six names, the card, and the meter with its "Swipe" are one centered column at
  the card's width (they had run the full width around a 480px card), never more than lets all three
  show in one screen under the nav (`IndustryDeck.tsx`). Upright the card is 4:3 across the full column
  (owner, 2026-12-05: "more rectangle to fill more space"; it was up to 560px wide, about as tall as wide),
  the photo taking what the longest brief leaves above it, the same on every card; held sideways (a Fold) the
  card lies on its side, the photo beside the brief, up to 640px. From 768px (2026-12-05) the head is the
  desktop's: the headline on the left, the lead (18px) and the all-services link beside it; the deck stays.
- **Questions buyers ask** (owner, 2026-11-20; between 02 Industries and For prime contractors; first
  placed before 05, moved up the same day: too low): a quiet way into Insights for buyers not ready to
  call, not a numbered section: no Statement headline, pin, or scene. From a Cowork handoff (owner,
  2026-11-20) and reworked the same day (`Reads.tsx`, `nx-reads.css`, id
  `insights`): a `beat` under the industries, a small head (the heading "Questions buyers ask." in Inter
  Tight 600 at 24 to 32px over its line in ink muted on the left, "All 12 articles →" at the right, level
  with the line's foot; the count follows the articles), then the list's own hairline-strong top rule,
  which draws left to right as the list comes up (scrubbed, from 92% down the screen to the middle on
  desktop, to 62% below 1024px; drawn in the resolved page; a list rule, not a
  rule between sections), and three articles in a row, each its plate (`InsightArt` small, 160px, 16:10,
  the card surface and hairline edge) beside the title with one quiet line under it in Inter 13px, ink
  faint ("Buying security · 4 min read"; owner, 2026-11-20: it sat above the title, the time in the data face), an arrow that nudges rust on
  hover (the plate's lines brighten). Tablets: the plate over the title as a 3:1 band. Phones: stacked
  rows with a 104px plate, then "All 12 articles →" after them. Picks (`PICKS`): choosing a company, cost,
  escorts (the last hands off to the prime block). Nothing below it (the prime block opens on its own beat). After Linear's "More
  news" and the header rows of Squarespace and Rox. Four other forms
  compared at `/?reading=` (cards, list, feature, questions) were removed the same day (owner); git tag
  `home-reading-options-archive`.
- **For prime contractors:** the copy (the two-tone line and "Teaming & subcontracting →") beside
  cards joined by wires, no panel around them: Prime contractor (Needs posts covered under its
  contract) to Ares Security (SBA WOSB WOSB250470, WBENC WBE2303571) to three posts
  (Restricted-Area Escort, Access Control, Relief & Surge). Each card carries the black label tab
  (Home's card label, above); "Teaming" sits on the first wire as plain data-face text on the black,
  and two proof notes sit beside the cards they prove (subcontracting credit; restricted areas on a
  Space Force base in Colorado, 2025 to 2027; the reliability note was removed, owner 2026-10-25). No dot
  grid, no rust pulses, no wire end squares, no boxed capital tags, no dashed leaders (AI-tells pass,
  owner 2026-10-25). The low rust light stays. On desktop the wires draw with the scroll and each card
  lights as its wire reaches it. Phones and tablets with motion (owner, 2026-10-25; was a rail drawing
  down one column): the heading and its line hold the screen together with the row beneath them
  (owner, 2026-10-25, after Midday's and Stripe's how-it-works: the row alone left the screen mostly
  black), centered in the room under the nav and tightened on short phones. Below 1024px "Teaming &
  subcontracting →" is a text link under the line (like the industries' all-services link), not the
  button (owner, 2026-10-25). The row slides sideways with
  the scroll, like the Services stages on desktop, in three stops: the prime; Ares with its note under
  it; the three posts in one column. The row slides for about two thirds of the hold, then stops while
  the posts fall out of one another with the scroll (the second slides down from behind the first,
  then the third from behind the second). Until then they wait as a deck: only the lower edges of the
  second and third show under the first, 7px apart, each a step narrower (after Superpower's stacked
  steps); the cards are solid and the waiting stack dims by brightness, not opacity, so no text shows
  through (owner, 2026-10-25). The escort note comes
  up last, and the rail runs on to its far end before the section lets go. The rail runs across the
  card tops and fills rust to the reading line (62% across) with a bright tip; each stop lights as it
  reaches the line. No rust light behind the row on phones (owner, 2026-10-25). Where the browser has scroll-driven animations (owner, 2026-10-25: the scripted pan was choppy on an
  iPhone), the frame holds with `position: sticky` over a runway as long as the pan, and the row's slide,
  the rail and its tip, the posts falling, and the note are CSS animations on the section's view timeline, so they move with the scroll itself; script
  only measures on load and resize and flips the lit states (`lib/stickyPan.ts`). Other browsers keep the
  GSAP pin.
  The Scroll cue (owner, 2026-12-04): the hero's vertical "Scroll" (13px data face, capitals, ink faint)
  fixed at the screen's left edge, reading upward (owner, 2026-12-17; was the right edge, reading down), centered in the free band under the row's lowest text and never more
  than 48px up, so the reader keeps scrolling down rather than swiping. It fades in (240ms) the moment the
  frame holds and out as the row stops sliding (owner, 2026-12-17; was just before); it stays hidden on screens too short to hold it
  with 16px clear on each side (about 640px tall and under on Services, under 640 on Home). Phones and
  tablets with motion only (`PanCue.tsx`, `placeCue` in `lib/stickyPan.ts`).
  Reduced motion and the
  resolved page: one column, built. The Government & Defense page keeps its own panel (below).
  Tablets from 768px (owner, 2026-12-05, decision E; the sliding row, its cards capped at 340px, barely
  moved on a tablet and left 330 to 500px of black above and below it): the desktop's wired cards with the
  copy over them (beside them the cards were too narrow for their names) and the button, the canvas across
  the width, Ares a column further left so its note keeps a measure, the rows a step closer on a short
  screen; the wires draw and the cards light with the scroll as on desktop. The sliding row is now the
  phones' alone (below 768px).
- **03 Quality:** "Quality [photo] over quantity.": the patrol vehicles sit in the headline as a
  word-sized photo (`clamp(48px, 11.4vw, 196px)`). Its headline reads in from the moment it comes up the
  screen (finishing at the middle like the others), and on desktop with motion the room above it is 32px
  under the beat (owner, 2026-12-04: once the headline started faint, the gap under the prime block read
  as empty too long). Desktop with motion: the stage pins for 270%
  of a screen; the photo grows out of the line to fill the screen while the headline blurs away;
  the four facts (Established, Primary NAICS, Longest client, Post training) come in as small
  glass chips, each with a rust leader line drawn to a point on the cars; then a beat on the finished
  spec sheet (owner, 2026-10-22: about a quarter of a screen), then the photo dims and the principle
  ("We would rather staff fewer posts well...") rises, while the four facts stay in view and step back into darker glass (their
  leader lines dimmed; owner, 2026-10-25: they faded away before; Established raised to clear the
  principle). The inline photo is a background, not an `<img>` (2026-12-05: its alt read as words of the
  headline), loaded as the section nears the screen. Resolved: the headline with
  its inline photo, the principle, the photo full width (16:10; 4:5 on phones) captioned "Ares
  patrol vehicles", and the facts as a ledger with rust ticks (four across, two on tablets, one
  on phones).
- **04 Coverage** (Colorado-wide since 2026-11-22, owner): "Where we work." and its lead ("...sites
  across Colorado, from our base in Colorado Springs."), the three regions set large on the left
  (`clamp(36px, 4.3vw, 72px)`: Front Range, Western Slope, San Luis Valley), each with its cities
  beneath in the data face (14px, ink faint) and a link to its column on the Service Areas page
  (`/locations#front-range` and so on), then "All service areas →" to the hub under the San Luis Valley
  (15px, like the industries' all-services link; it rises in with the regions; pointing at it or
  focusing it lights all three regions at once, on the same real-move rule as the rows; owner, 2026-11-22), and Colorado to scale on the right (the coverage map's
  projection, its dot grid, a rust glow on Colorado Springs, Pikes Peak as an open triangle; I-25 and
  I-70 whole as faint dashed ground). The line is one route that leaves headquarters and comes home:
  Colorado Springs north on I-25 through Denver to Fort Collins, over Trail Ridge Road (US-34) to
  Granby, Kremmling, and Silverthorne, west on I-70 through Glenwood Springs to Grand Junction,
  south on US-50 and US-550 through Montrose to Durango, east on US-160 through Alamosa to La Veta, the
  Highway of Legends (CO-12) down to Trinidad, and back up I-25 through Walsenburg and Pueblo, a bright
  tip riding it, and each of the ten cities comes up as the line
  reaches it (owner, 2026-10-22: the dot grows in place, one sonar ping ripples out from it, the ring
  opens around it, the name rises 6px into place, Pikes Peak with Colorado Springs; radii, not scale).
  The names are Inter 15px in the drawing (Colorado Springs 18; about 12px on a phone's map), each
  placed to clear the roads, with a black edge where a road passes under. From 1024px the regions and
  the map pin, centered under the nav, for 110% of a screen while the route draws, then a beat on the
  finished map; below 1024px no pin, and it draws while the map's center crosses from 80% to 30% of
  the screen. Pointing at or focusing a region lights its cities and dims the others. Resolved: the
  route drawn, every pin lit. (Until 2026-11-22: the three Front Range cities on the left and I-25 alone
  drawing north to south, done by the time the map's top was a quarter of the way down the screen.)
  On phones (below 768px) the route's map shows no city names (owner, 2026-11-22: they crowded it).
  The lead sits in the held frame on desktop (owner, 2026-11-22: the column above the regions was
  empty): at the top of the left column, level with the map's top, the regions at its foot, so the
  pin holds lead, regions, and map together; below 1024px it stays under the headline (headline,
  lead, map, regions). The lead runs out to the map's edge (no measure cap) and always keeps at least
  28px, about a line, above the Front Range row's rule (owner, 2026-11-22).
  The map is centered on the lead and regions beside it: on smaller desktops, where that column is the
  taller, the map sits in its middle; on wide screens the map is the taller and the lead meets its top.
  The regions' city lines ("Colorado Springs · Denver · Fort Collins · Pueblo") show only while their
  region is pointed at or focused, with a mouse: they fade in under the region's name (260ms), their
  room kept so nothing moves; phones and other touch screens don't show them (the rows are the region
  names alone; owner, 2026-11-22). The regions rise in as their list comes up the screen, from 90%
  to 45% on desktop and a tad sooner below 1024px, from the screen's foot to 65% (owner, 2026-11-22).
  With a mouse the region names rest 12px
  in and, pointed at, slide left to the lead's edge over their city line, which doesn't move (owner,
  2026-11-22: the reverse of the earlier 10px slide right); the arrow turns rust and nudges 6px. Touch
  screens keep the names flush left. Two-word names stay whole
  (no-break spaces). The map shows no city names. Moving the mouse over a region on the map lights it
  and its row, on the same real-move rule as the rows (pointermove, never touch, never a page
  scrolling under a resting pointer); leaving the map clears it.
  From 1024px a vertical "Scroll" cue sits in the map's top right corner, set like the hero's (13px
  data face, capitals, ink faint; owner, 2026-11-22), while the section holds, and fades as the map
  finishes; none on phones or in the resolved page. On the regions form "COLORADO" sits left of it.
  A region lights only from a real move of the mouse onto its row (pointermove; or a keyboard focus),
  never from the rows scrolling under a resting pointer (owner, 2026-11-22: that lit a region mid-draw
  and fought the scroll; briefly it was held off until the map was whole, then the owner asked for
  pointing to work during the draw too). On the regions form a region pointed at before its turn comes
  up whole (outline, wash, dots, name, cities) and the others dim; let go, it eases back to wherever the
  scroll has it. Both ways ease over about 420ms (a `data-easing` flag on the map for 450ms after each
  change; eased all the time, the scrubbed draw would lag the scroll).
  **The map is `regions` (owner, 2026-11-22; `CoverageRegions.tsx`):** the `route` form above and its
  `?coverage=` switch were removed the same day (tag `options-archive-2026-11-22`). `regions`: no city names, and only I-25 and I-70 as thin quiet lines (1px, #3d4249, unlabeled; owner, 2026-11-22) under the regions from the start; the Front Range, the Western
  Slope (west of the Continental Divide), and the San Luis Valley come up one after another over the
  same pin, each a third of it. The three tile the whole state (owner, 2026-11-22): the Western Slope
  west of the Divide; the Front Range east of it out to Kansas, south to a line from Poncha Pass round
  the south of Pueblo to Kansas; the San Luis Valley everything south of that line, Walsenburg and
  Trinidad included. In each, the map's dots light rust (#d9864f) in six rings rippling out
  from its city (Colorado Springs, Grand Junction, Alamosa; Trinidad is a dot in the San Luis Valley), a 1.2px rust outline draws round it over a
  7% rust wash, its name rises in the data face in two lines on a solid black plate (2px corners; "HQ" too; owner,
  2026-11-22: a strip, not an outline round the letters), and its cities come up as plain dots
  (Colorado Springs in rust with its ring and "HQ" beside it in the data face) as the light reaches
  them. Each ring of dots flashes full rust as the light passes, then settles to 28% (owner, 2026-11-22, was 40%:
  the fully lit state read too orange); pointing at a region brings its dots back to full. "COLORADO" moves to the top right
  there. Pointing at a region lights it and dims the other two. Resolved: all three lit.
  Tablets (2026-12-05): the lead keeps to 60ch, and the map to 48rem and to the screen's height under the
  nav (it ran past a Fold held sideways and spread its labels across an upright iPad Pro), flush left.
  From 768px (owner, 2026-12-05, decision E) the desktop's arrangement instead: the lead over the regions
  on the left, the map beside them centered on that column (it had sat under the lead, flush left, with a
  strip of black beside it); no pin, the regions light as the map crosses the screen.
- **05 Careers:** "Now hiring armed and unarmed officers." over two Ares officers seen from
  behind. From 768px with motion the stage pins for 150% of a screen and the photo opens from a
  narrow vertical slit to the full screen, two rust edges riding out like a door; the headline
  reads in over its lower third, then the line ("Training for your city license, schedules
  posted ahead, and a supervisor who answers. Veterans encouraged to apply."), "See open roles →",
  and three nodes (Training: For your city license; Schedules: Posted ahead; Supervisors: Who
  answer). Phones: the photo (4:5) with the copy beneath; where motion runs (owner, 2026-10-23) it opens as it
  comes up the screen, no pin: from a centered window 40% wide to the full width, settling from 1.25, the
  rust edges riding out and fading. Tablets from 768px (2026-12-05): the door opens from a window 30% wide
  (the desktop's 3% slit left a line in a screen of black on an upright iPad), the stage holds for 70% of a
  screen, not 150% (owner, 2026-12-05: "so long on tablet portrait views"), and the foot is the
  desktop's: the headline on the left (8 columns), the line (17px) and its link beside it.
  Upright tablets (owner, 2026-12-05: "it still takes up the entire screen and you see that long strip ...
  make it a landscape view still within a portrait viewport"): the photo is a 3:2 frame across the width,
  not the whole screen, with the headline and line under it where it fades to black. From 768px with
  motion the frame and copy hold together, centered under the nav, while the door opens inside the frame
  (the section about 1,450 to 1,900px, was 3,000 to 3,500); from 600 to 743 (a Fold; the iPad mini moved to the tablet forms) the
  phones' flow, opening as it comes up the screen, in the same frame (it was 4:5, about 930px tall).
- **06 Contact:** "Request a quote, or call us." across the width on one line from 768px (owner, 2026-11-20: `min(8vw, 112px)`; it ran two lines at up to 150px on wide screens), then the phone as the largest
  object on the page (the data face, `min(11.6vw, 180px)`, a tel: link under a "Call us" node bar
  with "For urgent procurement timelines or active contracts."): its digits read in and a rust
  line draws in as its underline, an arrow at its end; the email and base in mono beneath. Then,
  quieter, the quote line and Request a Quote, and a low rust horizon that comes up as the page
  ends and hands over to the footer's closing light.
  From 600 to 767px (2026-12-05) the quote button keeps its own width under the line (it stretched about
  650px).
- **Phones:** about 130 to 150px between one section and the next (owner, 2026-10-25, as on Services; was
  168 to 216px); the Contact foot keeps its room for the light rising into the footer.
- **Short tablets** (768px and wider up to the desktop forms, 760px tall or less, such as a Fold held
  sideways; 2026-12-05): the beats are capped by the height too (`beat-open` at 14svh, `beat` at 10svh, the
  space above 02 at 10svh), so no fixed beat leaves a hole of a third of the screen.
- **Motion and the resolved page.** The scroll engine (`components/home/engine.tsx`): GSAP
  ScrollTrigger for every pin and scrub on the browser's own scrolling, loaded by dynamic import on
  Home only, after the first paint, and torn down when Home unmounts. Native scroll since
  2026-10-21 (owner: the Lenis glide felt weighted; flora.ai scrolls like any page): the wheel and
  trackpad move the page directly and only the animations ease, trailing the scroll by 0.25s (owner, 2026-12-01; was 0.2s, 0.3s tried)
  (`SCRUB`; was 0.4 to 0.7). The Lenis glide's `?glide` switch and the package were removed with
  the other option switches (owner, 2026-10-25); in-page links use the browser's smooth scroll
  (`scrollToSection`). Every headline reads in word by
  word with the scroll (from 0.12 opacity and 38% lower), scrubbed so scrolling back un-reads it.
  The resolved page is the default and is what the prerender, no JavaScript, reduced motion, and
  automated browsers get: every section laid out and fully visible, nothing pinned or scrubbed
  (`?motion` forces the engine on in an automated browser for checks).
  Home's `main` clips what spills past it (`overflow: clip`, 2026-12-31): the hero headline keeps its 40x size
  after the fly-in and had made the page scroll on thousands of pixels past the footer.

### Prime contractors panel (Government & Defense page and /teaming; was Home, end of 02 Industries; owner 2026-10-10, pass 2)
- **Replaced 2026-10-25 (owner, the AI-tells pass) on both pages by "How teaming works"**
  (`src/components/market/TeamingChain.tsx`): three plain steps on one hairline, the prime contractor
  (holds the contract and needs posts covered under it), Ares Security as subcontractor (SBA
  WOSB250470 and WBENC WBE2303571 in the data face, the work counting toward the prime's
  small-business subcontracting goals), and the posts. Each step a title in Inter Tight 600 and a
  line in ink muted; no boxes, green tags, dots, tiles, or glow. The hairline on the left fills rust
  with the scroll (from the chain's top at 75% of the window to its foot at 35%) and each step comes
  up from 0.62 as the fill reaches it; scrubbed both ways; drawn and lit without JavaScript or under
  reduced motion. On /teaming it sat under "What the prime gets." until 2026-10-26, when the page was
  rebuilt (Components, "Teaming page"); on the Government & Defense page the panel and its glow are gone: the heading, the two-tone line, and the
  Teaming & subcontracting button on the left, the chain on the right (stacked on phones).
  `PrimePipeline`, `PrimeStrip`, and `PrimeGlow` were deleted; what follows describes them.
- **Since 2026-10-20 Home has its own prime section** (the node canvas, under "Home" above). This
  entry stays for the Government & Defense page's strip (`PrimeStrip`, `PrimeGlow`) and the /teaming
  pipeline (`PrimePipeline`); where it says "Home" it describes the Dossier Home.
- **Being redone (owner, 2026-10-16: it read as AI-made).** So far, after gladia.io's "Start
  transcribing in minutes" card: black, the site's lit glass edge (`--ds-card-edge`) with a white/12%
  line along the top and a faint inner rim, so the edge reads as glass; inside, one wedge of light
  rising from the lower right corner behind the diagram, like Gladia's eclipse glow (owner: "more
  pronounced, uniform, clean"): concentric ellipses through the clay and rust family, pale clay
  (250 214 182) at the core, then copper (232 150 98), rust (196 104 58), deep rust (122 56 26), and
  umber (58 24 10) into black, turned 26deg to fan up and to the left, blurred 26px into one smooth
  ramp, with Gladia's faint grey streak beyond it. Sized in px (820 by 440; phones 520 by 300) so
  every panel gets the same light. The copy stays on clean black. **Now a flowing mesh gradient**
  (owner, 2026-10-16, after a ColorFlow embed; `PrimeGlow.tsx`, WebGL1): broad shapes from a
  two-octave, low-frequency domain warp with smooth wavy edges, mostly black and umber with deep
  rust, and rust and copper only in the hottest folds, no pale clay (darker, owner 2026-10-16; a
  second field shifts the hue between deeper and warmer rust). The motion is a seamless 90-second
  loop (every offset travels around a circle), so it repeats instead of drifting until the light
  all but vanished; with a dim floor in the corner, the lit side stays within a narrow range. **Drawn in
  CSS by default since 2026-10-16** (owner: it looked poor on a phone, where the shader ran at half
  the CSS size and a 3x screen showed it stretched about 6x): four large soft radial-gradient shapes
  (umber, deep rust, rust, copper; a touch browner and dimmer than at first, owner 2026-10-18) on their own long loops (23 to 38s, ease-in-out, transform only,
  so the compositor does the work and it is crisp at any density), masked to the lower right
  (phones: the lower part of the panel), with a faint still SVG grain against banding. Still under
  reduced motion. The shader stays at `?primeglow=webgl`. Kept to the lower right (phones: the lower part of the
  panel), black over the copy. Drawn at half resolution, paused off screen, one still frame under
  reduced motion, skipped for automated browsers (the prerender); the CSS wedge above is the
  fallback without WebGL. No dot grid, no backdrop
  blur. Home and the Government & Defense panel. What follows describes the panel before the redo.
- A contained panel (an owner exception to "no card containers", like the Record cards),
  after Slash, Flora, and Resend: near-black (#0c0d10) with a soft white/4.5% light from
  above, white/8% inset edge, white/12% top line, 4px corners, 40px padding (22 on phones).
  The line is two-toned (claim in ink, detail muted, Flora). Three proof points
  (subcontracting credit WOSB250470 · WBE2303571; restricted areas, Space Force base in
  Colorado, 2025 to 2027; reliability <1% since 2021) and a solid "Teaming and
  subcontracting →" button. Forms at `/?prime=split|diagram|vignettes`: **diagram (chosen,
  owner 2026-10-10: prime → Ares → three posts; reworked 2026-10-12, owner: the dot grid spans
  the whole panel, masked to black over the copy and in from the middle, vignetted to black in
  the right corners (from the top half on phones); the diagram has no frame, its hairline wires
  are SVG (the fork curves into the posts) and draw on scroll, and a rust light runs a 3.6s
  cycle from the prime through Ares (its rust dot pulses) down each wire, lighting each post's
  corner dot rust as it lands; it first starts when the diagram rises above the bottom quarter of
  the window, then loops; ambient, still under reduced motion)** The same diagram and light run on /teaming (one
  component, `src/components/home/PrimeFlow.tsx`), on the plain black page with no dot grid
  (owner, 2026-10-12).,
  **pipeline (the default since 2026-10-15, owner; the diagram is `/?prime=diagram`)**, after gladia.io's "foundation of every voice
  product"): Prime contractor and Ares Security (WOSB250470, WBE2303571) as cards on a vertical
  line that grows with the scroll, its rust tip riding at 70% of the window
  (`PrimePipeline.tsx`); from the foot of Ares three separate straight lines drop to the three
  posts as small tiles, the service name only, stepping down 28px each left to right (18px on
  phones). The drops fill with the scroll like the main line, and each tile lights as its drop
  reaches it, left first (owner, 2026-10-15: they were full cards, then curved wires). Every card
  and tile also gets gladia's shine as it lights: a soft band of light sweeping across it once
  (1.2s). Cards wait at 0.62
  opacity, 22px lower; as the tip reaches one it lifts into place, a light runs once around its
  edge (1.1s), its values brighten in turn, and a small status tag in the status green comes up
  (2px corners). Nothing loops once it is built (owner, 2026-10-15: a rust light running down
  the line and a green "Fewer than 1% of shifts missed" finish were removed). On desktop the copy sits centered in the panel beside it
  (owner, 2026-10-15; it was sticky). Built and still under reduced motion.
  split (ask left, proof right, a vertical hairline), vignettes (three small working pictures; the term bar
  fills on scroll). The panel settles 24px on scroll. All static under reduced motion.

### Pinned passage (About 01 Staffing, moved from Home 2026-10-06)
- "How we staff a post." On desktop the officer photograph holds still (sticky) in the
  left half while the four steps scroll in the right half. The active step reads at full
  ink; the rest rest at 0.8 opacity. Below 1024px the steps become a swipe row with a meter.

### Expandable service cards (owner request, 2026-10-05)
- The one exception to "no card containers", "no glow shadows", and "no icon circles":
  the division cards on Services and the competency cards on the Capability Statement.
  Near-black fill, a white/8 to 10% inset edge, a faint inner light from below, 4px
  corners like the photos (owner, 2026-10-05; were 14 to 18px), and a + that turns to an x. The + has no disc or box (owner, 2026-10-06): a 12px +
  (1.5px strokes) inside four 7px corner ticks on a 36px target, like crop marks on a spec
  sheet; the ticks tighten in on hover (180ms) and turn ink when the card is open. Nowhere else.

### Coverage map
- Removed 2026-11-23 (owner): the Request a Quote page now shows Home's regions map
  (`CoverageRegions.tsx`), and `CoverageMap.tsx` was deleted; what follows describes it.
- Since 2026-10-20 (owner) Home draws its own map (Components, "Home", 04 Coverage); this map
  (`CoverageMap.tsx`) was the Request a Quote page's. Where this entry says "Home" it describes the
  Dossier Home.
- An authored SVG of Colorado to scale (37°N to 41°N, 102.05°W to 109.05°W) on a faint dot
  grid, with Denver, Colorado Springs, and Pueblo plotted from real coordinates and
  Interstate 25 traced through them. Colorado Springs is marked in rust as HQ with one
  soft rust glow. Sits beside the Coverage headline on desktop, under it on mobile.
  On Home's map (owner, 2026-10-16) Pikes Peak in ink faint, drawn as on the location maps (an
  open triangle, its name to the left of it), at every width; not on the quote page. (DEN was
  tried the same day and removed.)

### Services page ("The Post", live since 2026-10-24, owner)
From the home-flora bundles (3) and (5), on Home's language and scroll engine (`src/pages/Services.tsx`,
the sections in `src/components/svc/`, styles in `svc.css` and `sv-*.css`). It replaced "The
Schedule" (archived in `docs/services-schedule.md`; live through `931e70d`). No rail, dock, or running
head: the page reads as one scene like Home. Section ids `sv-services`, `divisions` (industries; old
`/services#divisions` links still land), `sv-process`, `sv-relief`, `areas` (the close).
- **Hero, "the establishing shot":** the copper-glass towers (`hero6.jpg`, the route's preload) full
  bleed behind the headline "A prepared / officer on / every post" (three lines at every width; owner
  2026-10-23), Inter Tight 600, centered. Load-in where motion runs: the photo opens out of a slit of
  light in the middle of the black (1.5s) while it settles from a close, low framing; the three lines
  rise in turn from behind masks with room for descenders (the waiting lines sit fully below their
  masks, so nothing peeks); the lead and actions follow; then the six services come in as nodes with
  wires to a "Your post · Colorado Springs · Denver · Pueblo" bar; a rust light runs each wire. After it
  settles the photo breathes (22s) and leans from the cursor.
  - Desktop: the six nodes around the headline (mono bar with number and key, the title, keys) are the
    site's dark glass as plain CSS frost (14px blur, saturate 1.2; not the liquid filter, light on the
    GPU), drift with the cursor by depth, and each links down to its card in "What we staff." (it
    glides; the card is `svc-<id>`). Wires leave from the middle of each node's foot (from its top for
    the two below the post bar) and curve into the bar's side; they redraw as the leave runs so they
    meet the nodes on the way back up. Lead in #c4c8ce, Request a Quote and "See the six industries →"
    (to `#divisions`); 1024 to 1279px the lead narrows to 36ch so it clears the side nodes; 1024 to 1199 wide, landscape (2026-12-05), a key's dot ends its line rather than starting the next. Scrolling:
    the stage holds (sticky, 90vh) while the photo closes to a framed window and dims, the nodes spread
    out and fade, and the copy lifts away. (The phones' glass Ares mark was tried here too, with a hold
    while it played, and removed the same day, owner 2026-11-13: too busy.)
  - Phones (below 768px; owner, 2026-10-25, from a Claude Cowork patch): no nodes. The headline sits
    at the top (about 40px of black under the nav, was about 59; owner, 2026-10-25), centered as on desktop (owner, 2026-10-26; was left aligned like Home), at Home's phone size before Home's 6px bump
    (`clamp(48px, 14.4vw, 80px)` below 600px). Under it the copper-glass towers stand in a window of
    their own (4px corners, the hairline photo edge), measured from just under the headline to just
    above the lead (`--wt`, `--wb`), with the canopy's copper light spilling onto the black below; then
    the lead (left aligned) and "Who we protect ↓" (no quote button: the nav carries it). On load the
    window's shutter rises while the camera settles. With motion on, the stage holds while scrolling
    opens the window out to the whole screen (the reverse of the desktop aperture; its hairline outline
    gone within the first 5% of the scroll, at once however soon the reader scrolls, owner 2026-10-25); the headline lifts
    away behind the photo (it sits under the photo layer, so the opening window slides over the words and
    cuts them off as they fade; owner, 2026-10-25) and a shade comes up under the lead. In the window the Ares mark comes in as glass (owner,
    2026-10-25, from the same Cowork work; ReactDrops' Liquid Glass Logo, its license kept in the four
    `src/components/liquid-glass-logo*` files, set up by `svc/SvGlassMark.tsx`):
    nothing shows on load; on the reader's first scroll (owner, 2026-10-25) it plays once with
    ReactDrops' own setup (owner, 2026-10-25, replacing a glass card held mid-sequence): the
    sphere-to-tile glass entrance with chromatic edges, its plate see-through so the towers show through the
    glass as it forms (owner, 2026-10-26: was a dark navy tile) and the plate filling the window it sits in,
    measured on every phone (owner, 2026-10-26; was a rectangle 24px wider than the square on each side;
    `stretch` and `stretchY` settings we added to the component elongate the shape so its rim and
    refraction stay exact; the sphere stays round and widens as it squares off; the logo keeps its size; squarer corners than
    the component's own, through a `corner` setting we added, 18 for its rounded square's 5, owner 2026-10-26); no back wall or
    nested lines inside the rim, through a `walls` setting we added, 0 here (owner, 2026-11-13: they read as a
    border about 20px in), so the plate is one pane with a single rim, then the glass clears and leaves the original
    mark alone at its normal size, white on the dark setting, `logoScale` 0.93, no text reveal. The
    ARES / SECURITY text logo (`ares-text.svg`; owner, 2026-10-25, was the mark) on a 288px tile (the
    glass's box runs past the window so the component has room to draw it that size; once the glass
    has settled, 2.6s in, the real SVG fades in over 0.3s on top of the canvas, which is hidden once it is in (no crossfade,
    which blinked), at the same size (the canvas's own fit
    to its box) and spot, since the
    canvas draws it from a bitmap at 2x and read soft on a phone; owner, 2026-10-25), centered in the
    window (owner, 2026-10-25: back where it started), it stays over the photo while the window opens. Phones only and lazy-loaded (desktop never fetches it); reduced motion shows the component's
    still mark. (Was the towers dimmed behind a centered headline with the lead in a black glass card.)
  - Tablets (600px up to the desktop forms; 2026-12-05): the phones' window, sized up, in place of a
    centered headline over a 2x3 grid of the nodes (it repeated "What we staff" and the canopy never
    showed). The headline holds 80px from the phones and grows with the width, capped by the height
    (`min(max(80px, 10.4vw), 112px, max(52px, 14svh - 38px))`); from 768 the lead is 18px in a 44ch
    column with Request a Quote and "See the six industries →" (the nav has no quote button there), and
    on a wide, short screen (a Fold sideways) the lead and actions sit side by side so the window keeps
    its height.
    From 768 since the second pass (2026-12-05, owner decision F: "the image on the hero in the services
    page, too big"): desktop proportions. The headline about the desktop's size for the width
    (`min(max(62px, 9vw), 104px, max(52px, 14svh - 38px))`), the window capped (`--win`, about 38% of the
    screen's height, 540px at most) and no longer the full column (about 4:3, 60 to 80% of the column,
    centered; SvHero sets `--wg`, which the clip, the outline, the scroll's opening, and the glass plate
    read), the lead 18 to 20px centered and balanced over the centered actions, the four held as one group
    in the middle of the first screen. A Fold held sideways stacks the lead over the actions too (56ch).
    The window still opens out to the whole screen on scroll and the glass mark still plays in it.
- **01 What we staff.** (owner, 2026-10-24; the bundle's "Pick a service."): the headline left, the
  lead right; six tall panels (pure black with the site's glass edge and top line, no dot grid or
  corner light; owner 2026-10-25) (armed, unarmed, access, escort, patrol, relief; owner 2026-10-26: Mobile Patrol before Relief & Surge Coverage, everywhere the six services appear), each a big number (the data face; owner, 2026-10-25) and
  one word at the top, a small working example of the post in the middle (a qualification card, a
  patrol round, a visitor log, an escort plan, a patrol route, a relief week; no "Example" label and no status lines under the escort plan or patrol route (owner, 2026-10-25); running
  only in view, still under reduced motion), and the service's name (a link to its page), line, and
  keys at the foot. Desktop three by two; phones a swipe row with the shared swipe controls under it (below).
  Tablets from 768 (2026-12-05, second pass): the headline and the lead side by side as on desktop.
  From 1024 to 1199 wide (2026-12-05: at 1024 to about 1100 the examples ran over the titles) the 4:5 panel is a
  floor, not a limit, so a panel grows to hold its example, and below 1100 the Armed and Access rows take the
  small phones' compact form. On phones
  (owner, 2026-10-25) the six are one height with the text at the foot of every card and each piece
  centered between the header and the text (at least 20px and 24px clear), and each piece waits at its start until its card is
  swiped in (most of it on screen), then runs; it pauses when swiped away and picks up where it was.
  600 to 767 (2026-12-05): the swipe row with each card capped at `clamp(320px, 62vw, 400px)` (it was 82vw,
  up to 630px, and the drawings set every card's height, leaving the lists in empty bands); two across
  doesn't fit there (a 260px column can't hold the Armed rows). From 768, two by three, every example whole, each row only as
  tall as its tallest example (no 4:5 floor; owner, 2026-12-05: the 4:5 panels on an iPad Pro were too
  big); from 1000px held upright (the 12.9-inch iPad Pro) three by two, as on the 1024 laptop.
- **02 The sites we protect.** (`divisions`): the six industries in a row running off the right edge
  (swipe, wheel, drag, arrows, a progress bar); on desktop the row drifts left as the page passes. With a mouse or
  trackpad the row is not a native scroller (owner, 2026-11-13: scrolling the page over it caught the row and snapped
  it): a vertical scroll passes to the page, and the arrows, a drag, or a clearly sideways swipe move it, each
  settling on a card; touch keeps the native swipe and snap.
  Redrawn 2026-10-25 (owner: the AI-tells pass; after the industry rows of Dropbox and Beside on
  Mobbin), the same at every width: each industry an open column with no box and nothing over the
  photo. The photo (4:3, 4px corners, the hairline photo edge, the stock grade), then on the black:
  the name (Inter Tight 600), its one line in full (no clipped paragraph; it names the sites, so the
  separate site line was folded into it, owner 2026-10-25), and "Open the page →" as the standard
  underlined link at the foot, so the six line up. No mono chips, rust squares, or wire and nodes. Nothing reveals on
  hover; the one pointer response is the photo easing up 2% in its frame, the underline turning ink,
  and the arrow nudging (mouse only). Phones and tablets: above the row, the six industries' short names (Government, Commercial, Critical sites, Community,
  Construction, Airport) three across and two down, every name the same size and evenly spaced,
  Inter 13px on 2px-cornered boxes: the active one in ink with an ink edge, the rest ink muted on a
  hairline; each a button (44px to tap) that jumps to its card through the row's own control, the
  same as the meter's steps, and follows the swipe (owner, 2026-10-26; `IndustryIndex.tsx`). No
  counters, capitals, dots, or glow. It shows only once the
  page's script runs (the prerender and no-JavaScript page have no row to move).
  Tablets (2026-12-05): one set of controls, the name index; the progress bar and arrows that also
  showed from 768 are gone below the desktop forms. The heading grows from the phones' 34px
  (`clamp(34px, 5.8vw, 96px)` from 600, no step at 768; the page's section-head size since 2026-12-05, was 5.2vw
  up to 56px), and the index runs the full width, as on Home
  (owner, 2026-12-05; it was held to a 600px column).
- **Phone swipe controls** (both rows above; owner, 2026-10-25; `SwipeControls.tsx`): under the row,
  the same as Home's industry deck and the Capability Statement's reasons: a meter with one step per
  card (passed steps white, the current one rust; tap a step to go there), no arrows (owner, 2026-10-25:
  each step is a 44px tap target named for its card, the tap alternative to the swipe), and "Swipe" (owner, 2026-11-13: one word on every swipe row, 12px in the data face, ink faint, at the right just under the meter's last step, like a caption). On
  phones the industries' header bar and arrows give way to these; wider screens keep them.
- **03 Four stages, from site walk to first shift.** Desktop with motion: the section holds and a wide
  canvas pans sideways: four stage nodes wired left to right (each in Home's dossier form since
  2026-10-25, owner: the number (the data face) and the stage's keys (Inter, fainter, at the right) in a
  pure black tab across the card's top, the card under it pure black with the glass edge), stage 03's six systems as satellites
  (each a pure black box with the glass edge that hugs its authored icon and name, centered on its
  spot; owner 2026-10-25), faint phase labels. Phones and tablets with motion (owner, 2026-10-25; was a rail drawing down the
  stacked list): the same pan in one row, without the canvas's tells (AI-tells pass; after the
  editorial step rows of Craft Agency and Trawelt on Mobbin). The heading holds about 88px under
  the nav (less on short phones; owner, 2026-10-25: halfway between centered and 20px) with the row
  beneath it, and the intro sits 72px under the row in a clean black card (then 72px to the closing line and 72px
  from it to the relief schedule: one even step on phones) (the site's
  glass edge and top line on pure black like the "What we staff" panels, 4px corners; no lit edge;
  owner 2026-10-26, was a faint white wash), held with them (owner, 2026-10-25). The card waits until
  the pan has finished, as the section lets go, then fades up 14px like the Capability Statement's
  blocks (owner, 2026-10-26: an exception to "no entrance from opacity 0"), and goes again if
  scrolled back into the pan. Each stage is an open column with no box: its number in the data face (faint,
  rust once reached), the title, the paragraph; no keyword triplets. One hairline across the row, to the far edge of stage 04,
  fills rust to a reading line (62% across, easing out to the line's end as the pan finishes; the
  section lets go the moment it is full, no hold; owner 2026-10-25), no glow or tip; a stage not yet reached rests at 0.62 and comes
  up over 300ms. Stage 03's systems are a plain two-column list on hairlines in Inter, each with its icon. As stage 03 comes in (its left edge 52% across;
  owner, 2026-10-26) the six fall into place one after another in reading order, each dropping 14px from
  above, 70ms apart, and lift back out together when scrolled back (an owner exception to "no entrance
  from opacity 0"; motion only). Scrubbed, so it
  reverses. Where the browser has scroll-driven animations (owner, 2026-10-25: the scripted pan was choppy on an
  iPhone), the frame holds with `position: sticky` over a runway as long as the pan, and the row's slide
  and the rust fill are CSS animations on the section's view timeline, so they move with the scroll itself; script
  only measures on load and resize and flips the lit states (`lib/stickyPan.ts`). Other browsers keep the
  GSAP pin.
  The Scroll cue (owner, 2026-12-04): the hero's vertical "Scroll" (13px data face, capitals, ink faint)
  fixed at the screen's left edge, reading upward (owner, 2026-12-17; was the right edge, reading down), centered in the free band under the row's lowest text and never more
  than 48px up, so the reader keeps scrolling down rather than swiping. It fades in (240ms) the moment the
  frame holds; on Services it shows over stages 01 and 02 only and goes as Guard training's systems start to fall in (owner, 2026-12-17: a little later than before), so it
  never sits by the systems falling in (owner, 2026-12-04; on Home it goes as the row stops). Hidden
  where there isn't 16px clear on each side (Home under 640px tall; Services fits it on every phone since
  2026-12-04). Phones and tablets with motion only (`PanCue.tsx`, `placeCue` in `lib/stickyPan.ts`).
  Short screens (under 620px tall, or under 340px wide; owner, 2026-12-04: Guard training's systems ran past
  the window's foot): the held frame a step tighter (the heading, the stage titles, the gaps), the stages a
  little wider, and the systems by their short names (Card readers, CCTV, Visitor software, Radios, Gates
  and docks, Alarms), one line each, so stage 03 shows whole.
  Reduced motion and the resolved page: the four stacked on a rust wire.
  Tall tablets (600px wide and 900px tall up to the desktop forms; 2026-12-05): the held frame filled the
  top half with room kept for the waiting intro card, so there the intro reads under the heading from the
  start as the lead (no card), the stages are a step larger (400 to 500px columns, titles 28 to 34px, body
  16.5px), and the frame holds centered in the screen under the nav; the closing line keeps clear of the
  Scroll cue's lane. Shorter tablets (690x830, 830x690) keep the phones' frame.
  Second pass (2026-12-05): from 640px tall (so a Fold upright, 690x830, and sideways, 830x690, too; their
  frames left 330px of black for the waiting card) the same frame, fitted to the screen: the heading
  `clamp(36px, min(5.8vw, 6.3svh), 88px)` (the page's section-head size, as What we staff; owner, 2026-12-05: it
  was 7.6vw, half again the industries' heading above it), the stages `clamp(360px, 46vw, 520px)` (two in view on a tall
  iPad), titles, paragraphs (16 to 21px), the systems, and the gaps growing with the screen's height, so the
  frame fills about 65 to 75% of a tall screen. Under 760px tall the systems take their short names.
- **04 The relief schedule.** An example week of day, swing, and night posts on a canvas card; in view
  it loops one moment: Thursday night's officer is out (red), an "On-call" cursor picks the shift up
  from this week's on-call slot and it locks in green ("Covered the same shift from this week's on-call
  schedule"), then the On-call cursor fades out where it is, so it never sits on the status line (owner,
  2026-11-13); a quieter "Supervisor" cursor drifting over the week. Finished and still by default.
  Tablets from 768px (owner, 2026-12-05: "too much black space to the right"): the heading on the left and
  the paragraph with its proof line beside it, the card under both across the width (stacked, the
  paragraph's 46ch left the right 40% of the screen black).
- **The close** (`areas`): "Armed and unarmed officers in **Colorado Springs**, **Denver**, and
  **Pueblo**." with the call link and Request a Quote, then Denver in front of the Front Range dissolving
  into the black with the three cities as large links over its foot (each arrow stays beside the last
  word when a name wraps). Desktop with motion: the photo opens from an inset as it scrolls in.
  Tablets (2026-12-05): the phones' close, widened: the three regions one per row under the photo
  (three across wrapped unevenly), the names holding 40px from 600 (they dropped to 30 at 768) up to
  48, the line `clamp(30px, 4.4vw, 44px)` in a 17em column, the button its own width.
- **Phones:** about 88 to 120px between one section's last line and the next one's first (owner,
  2026-10-23).
- The resolved page (prerender, no JavaScript, reduced motion, automated browsers) shows every section
  built and still.

### About page ("The Company File", 2026-10-05)
Home argues, Services schedules, About introduces. Concept and Mobbin board:
docs/about-concepts.md. Rail marks (owner, 2026-10-19): 01 Why Ares exists, 02 What we do differently (owner, 2026-10-28; was What clients told us), 03 Who stands your post.
- **Opening:** Pikes Peak and Garden of the Gods (`about-hero.jpg`, a real place, so a
  mono caption, top right under the nav) full bleed behind the headline, with a heavy
  shade from the top so the overcast sky stays in the canvas. Under the copy, the four
  certification marks on hairlines, each with its identifier in mono (GSA links to
  eLibrary); a label shows only where the mark says less than we do ("Minority
  woman-owned"). Entrance (owner, 2026-10-23: one after another, in quick succession): the hairlines draw left
  to right at an even speed, 110ms each, so they read as one line running across the row, and as it
  reaches each mark the logo rises 12px into place, then its number or label (8px), both out of
  nothing (from opacity 0: an owner exception to "no entrance from opacity 0", 2026-10-23), 420ms on
  a strong ease-out; once. Each mark plays once 40% of it is on screen, and whatever comes on
  screen together cascades together, after a short beat at load: on desktop all four at load; on
  phones the first two at load (they sit at the foot of the first screen) and the second two as they
  scroll up (owner, 2026-10-23). Static without JS or under reduced motion.
- **Why Ares exists** (founder block, before 01; owner 2026-10-10, pass 2 after Slash,
  Flora, Resend): **`letter` (chosen, owner 2026-10-10)**: the headline in columns 1 to 4, the story
  in Inter 500 at 20 to 26px in two tones in columns 6 to 12 (all of it ink muted but the last
  sentence, in ink; owner, 2026-10-19). Since 2026-10-23 (owner) it speaks in company voice, not as
  Deidre's own story, and has no signature: the portrait, her name and LinkedIn link, and the role
  line were removed (`founder-deidre.jpg` stays in the repo, unused; the founder Person in
  index.html's JSON-LD stays). Under the timeline, a footnote 48px below it (owner, 2026-12-06; it sat between the story and the timeline; added 2026-12-05 for search: two unrelated companies
  share the name) one quiet line in ink faint at 12px, the floor for ink faint (owner, 2026-12-06: smaller again; 13px on 2026-12-05, ink muted at 15px before): "Ares Security LLC is a Colorado security guard
  company headquartered in Colorado Springs. It is not affiliated with ARES Security Corporation of
  Virginia or ARES Corporation." In its place, under the story, a "Since 2021" timeline (owner,
  2026-10-23): the label in mono 13px ink faint (ink was tried 2026-12-06 and reverted the same day), then an ordered list of five years (2021 Founded in
  Colorado Springs; 2022 Longest client on post, continuously since; 2023 Registered on SAM.gov ·
  WBENC certified; 2025 Restricted-area escort and access control on a Space Force base; 2026 Denver
  M/WBE and SBE · Colorado Verified) as 2px ticks on a hairline-strong
  rule, each year in mono above its tick and its line beneath in ink muted (14px). From 768px
  horizontal, the five evenly across the letter's width; below, vertical with the rule on the left.
  As its top passes 72% of the way down the screen, a little before the middle (owner, 2026-10-23; it was the middle), the years
  come in one after another in quick succession (owner, 2026-10-23): the rule runs from the first
  tick to the last at an even speed, 90ms a step (on phones one segment per step), and as it reaches
  each year its tick draws in and turns rust (240ms) while the year and its line rise 10px from 0.62
  opacity (360ms, a strong ease-out); the 2026 tick then keeps a soft rust glow. Drawn and rust by default (prerender, no JavaScript, reduced motion); the
  waiting state is armed only after mount. The rule and ticks are decorative. Tablets from 768px
  (2026-12-05): the story at 24 to 28px in a 38ch column (it held the phone's 440px), the timeline across
  the full width under it.
- **02 What we do differently.** (owner, 2026-10-28: Deidre found "What clients told us." corny; owner, 2026-10-18; replaced "How we work.", whose process lives on
  Services): the page's signature section, `Heard.tsx`. Four things clients said about their last
  guard company (paraphrased, not testimonials: no quotation marks, no names) and what Ares does
  instead, each a liquid glass card, softer than the site's other glass (owner, 2026-10-19: CSS frost 30px at 1.2
  color lift, the liquid 18px at 1.1, over a light about 40% dimmer) (LIQUID from 768px; the CSS frost below, where Android Chrome drew a seam across
  the card, owner 2026-10-19, and in other browsers): a mono "What we heard"
  in ink faint, the complaint in display type, a hairline, a mono "What we do" in rust, the answer in
  ink at lead size. Desktop: the headline, intro, and a mono counter (01 / 04, the card nearest the
  center) hold still on the left (sticky under the nav); the cards pass on the right, 24vh apart so one
  holds the center at a time, over a very soft rust light held at the middle of the screen (the prime
  panel's CSS shapes, quieter). As a card's top passes 42% of the way down the screen, a little above the middle (owner, 2026-10-19; it was
  the center band), a rust line draws through each line of
  the complaint (a background on the inline text, 600ms), the complaint dims from ink muted to ink
  faint, and the answer rises 12px from 0.8 to full; passed cards stay resolved (Heard's own observer). Phones and tablets: one column, the same moment. The
  resolved state is the default (prerender, no JavaScript, reduced motion); the waiting state applies
  only once armed after mount. Then "Those details are what clients thank us for most." and "Tell us
  about your site →". Tablets from 768px (2026-12-05): the four cards two across (one column left the
  right half of each card empty).
- **03 Who stands your post.** (owner, 2026-10-18; replaced "What we commit to our officers." and
  the five traits): an officer credential (`People.tsx`). Two real officers share one plate
  (`officer-portrait.jpg` first, `backbone-officer.jpg` second; same 4:5 crop and dark grade, a soft
  rust rim light from the lower right, no captions or names; the "Officer 01" / "Officer 02"
  captions were removed, owner 2026-10-19) while a
  liquid glass card set like an ID checks off five standards a buyer can check (Screened, Licensed,
  Trained, Qualified, Supervised): a mono bar "Officer standard" / "05 checks", five rows (mono number,
  the word in display type, its line in ink muted, a circular check), a mono foot "Ares Security ·
  Colorado". The card's wash is denser than other glass (64% to 54% black) and its mono labels ink muted
  (the numbers #c4c8ce), so all stay AA over the photo. Desktop: a 260vh stage with a sticky frame; the
  plate takes the left 55% and the card overlaps its right edge by about 15% (LIQUID at 12px); scroll
  progress (--p, one passive rAF listener) eases the photo from 1.06 to 1 and checks the rows at 0.12,
  0.30, 0.48, 0.66, and 0.84 (the ring fills and a rust mark draws in, 300ms; rows never uncheck); as
  row 03 checks, the plate turns to the second officer (500ms crossfade, an 8px drift), and back to the
  first on the way up (owner; the checks stay). Phones and
  tablets (owner, 2026-10-18): the photo (4:5, at most 58% of the screen's height) holds under the nav
  and running head while the card passes over it, from over the photo's foot by 72px at the start to the
  photo clear below the card (144px, so officer 02 holds in full view a little longer) at the end, so the
  officer passes behind the glass and comes out the other side, face in full view; the two officers crossfade with the scroll (--swap, an 8px drift) from
  when the card covers about 85% of the first to when row 05 checks, so the second is whole before it comes
  out, and it all reverses on the way up (CSS frost only below 768px, the Android seam). The closing line follows the card
  and holds 24px under the photo, so it is already there when the card clears; the photo and the line
  let go together (owner). Rows check at the optical center (the page's scroll
  observer, once). Without JavaScript, in the prerender, and under reduced
  motion: both officers side by side above the card, every row checked; the motion is armed only after
  mount. Then the closing line two-toned like the founder letter, and the Indeed proof as a small mono
  link with the external arrow. Tablets (2026-12-05): held upright, the photo fills the screen down to the
  closing line (40px above the foot; at 58% half a tall screen sat empty) and the card is capped at 36rem,
  centered; a short landscape tablet (768 to 1023 wide, 640px or taller: a Fold held sideways) takes the
  desktop scene under the running head, the photo 48% wide and the card 58% at the right, its lines 14px.
- **No close** (owner, 2026-10-06): the page ends on 03 Who stands your post and hands straight to the
  footer. (04 Statement, the capability statement plate with its links, was removed; the
  Capability Statement page carries it.)

### Capability Statement page ("The company card", live since 2026-10-24, owner)
From the home-flora bundle (4) (`src/pages/CapabilityStatement.tsx`, `src/components/capnext/cn.css`,
content from `components/capability/data.ts`). It replaced "The Statement, Served" (archived in
`docs/capability-served.md`; live through `931e70d`). For people who just need the information: one
striking object, then a document. Formal third person ("Ares"), as the PDF. Low motion: the card's
tilt and one fade-up per block (`data-rv`, once).
- **Hero:** downtown Denver at sunset (`services-hero/denver-sunset.webp`) full bleed with the place
  caption "Downtown Denver, Colorado" top right under the nav (the site's `ds-caption ds-cs-hero-cap`,
  as on the other photo heroes); "Capability Statement" (Inter Tight 600, no period), a two-sentence
  lead, Download the PDF and "Verify on SAM.gov ↗" (on phones always side by side, the link centered
  on the button; the gap, the button's padding, and both labels step down from their full size at 390px
  to 12px type at 320px so the pair fits; owner, 2026-10-25; the link smaller, 13px at 390px, owner 2026-10-26), the spec line "1 page · PDF · 1.5 MB · 2026"
  (hidden on phones; on phones the headline sits lower, about 200px under the nav). Beside it (under it
  below 768px, up to 560px wide; beside it again, as on desktop, from 768px: 560px from 1024px held
  upright, 420px on landscape tablets and 380px upright from 768 to 1023 (owner, 2026-12-05: under the
  copy it ran 720px wide and read too big), with its height, the fields two across, and "Capability
  statement · 2026" on its own line under the lockup) **the company card**: the CR80 badge ratio on desktop, the site's black glass (wash,
  edge, top line, 22px blur at 1.65, soft shadow; every line 4.96:1 or better over the sunset), 4px
  corners, no glow or sheen; the mark and the wordmark with a 1px rule between them like the nav's
  (from 600px larger: the mark 38px, the rule 44px, the wordmark 118px; owner, 2026-11-13) and
  "Capability statement · 2026", then its line (the big "Ares Security LLC" removed from 600px, owner
  2026-11-13); from 600px, in the room under that line, a mountain drawing (owner, 2026-11-13), the
  **`sketch`** (owner, 2026-11-22: kept; the other three forms below and `?ridge=` removed, tag
  `options-archive-2026-11-22`): one range at full
  height in the manner of the owner's one-line mountain reference, drawn fresh: a long flat horizon, low
  foothills with a second line under them on both sides, five peaks bunched at the center with curved
  flanks, curved lines down the faces, and a front ridge dipping across the base, the inner lines near the
  outline's weight (white 60%). The rust point draws the skyline from 0.5s over 2.8s, each inner line
  drawing in as it passes; then the `glow` light from 3.2s and the summit warmth from 4.2s. No fills or
  depth. **`both`:** the `layers` below, then
  the `glow` light along the near ridge from 3.8s and, at 45%, along the middle ridge, the warmth on the near
  summit fading in from 4.8s and staying. **`glow` (alpenglow):** the
  one-line range of `layers`' near range drawn by its rust point, then a band of warm light (rust to amber #f1c49a, softly
  blurred) carried along the ridge once, left to right over 2s from 3s, like sunrise on the Front Range,
  leaving a warm edge on the summit and the peaks beside it that fades in and stays (topographic contours
  were tried the same day and dropped). **`layers`:** three mountain ranges layered in depth, edge to edge across the card: a far range of broad faint peaks, a middle range, and the
  near range (a one-line drawing after the owner's reference, drawn fresh: a flat horizon, low foothills,
  a cluster of sharp peaks, Pikes Peak the high one, short lines down the peak faces and a lower ridge in
  front). Each is a white line over a dark fill that hides the ranges behind it and fades toward the foot.
  They draw back to front on load (far from 0.3s, middle from 0.75s, near from 1.3s over 2.6s): a rust
  point draws the near skyline, its detail lines drawing in as it passes, then fades; the ranges stay.
  When the card turns toward the cursor each range shifts by its depth, the near one most. SVG animation,
  so it runs in the prerender; it flattens to fit a short card, 10px clear of the text each side; drawn
  and still under reduced motion); then fields: UEI, CAGE code, GSA MAS (each with a copy button), NAICS · PSC,
  Set-aside (WOSB eligible), SAM (Active, with its date), and a foot with the GSA mark in white (owner, 2026-11-13, was a
  drawn contact chip; 26px on phones; an SBA WOSB mark beside it was tried and removed the same day) and the WOSB and WBE numbers. It turns toward the cursor (up to 7 to 9 degrees). Phones (the lockup unchanged 2026-11-13): the rail card's
  lockup (the mark at 26px and "ARES SECURITY LLC" in mono caps, 16px since 2026-11-13, owner) instead of the wordmark and big
  name, fields two across, more air.
- **The document:** the site container (the same edges as the nav). Desktop (1100px and up): a sticky
  left rail (280px) with a compact copy of the card (UEI, CAGE, GSA, NAICS, SAM), the section index (the
  current one lit), and Download the PDF; it lets go when its foot meets the end of the last section.
  Below 1100px the rail is replaced by a slim bar that slides down under the nav once the hero card has
  scrolled away: the current section (opens the index), a PDF button, and a row of the identifiers that
  copy with a tap (a 6px strip tucked under the nav so no seam shows); from 600px it lets go once the
  footer comes up the screen (pass 2, 2026-12-05: it stayed over the whole footer). Five sections, "01 / 05" to
  "05 / 05"; no closing Download section (owner, 2026-10-23: the hero, rail, and bar carry the PDF).
- **01 Core competencies.** The six as a ruled list: mono number, the title as a link to its service
  page, one line, and what it includes as small tags (dropped on phones). Tablets from 768px (owner, 2026-12-05) set the six two across, three
  rows, each the title, its line, and the tags under them.
- **02 Why Ares.** Four cards in a 2x2 grid on hairlines, each led by a large mono figure: "Restricted
  areas", "4-stage deployment" (both two lines at every width), "43 / 45", "4.8 / 5", then the title
  (the second reads "Ready before the first shift"; owner), the body, and a mono source line (the
  second names the stages: "Audit · Compliance · Training · Deployment · Trained on post by
  leadership"). The cards stay black while their contents rise in. Phones: a swipe row with the Home
  industry deck's controls (a meter with the current step in rust, each step a 44px tap target; no
  arrows since 2026-10-25, owner) and "Swipe" (owner, 2026-11-13: one word on every swipe row, 12px in the data face, ink faint, at the right just under the meter's last step, like a caption).
- **03 Past performance.** (owner, 2026-10-24: no revenue figure; revenue is company data, not past
  performance.) The lead "Selected contracts since 2021. Clients are not named here."; then, reading
  like the PDF and without the AI tells (owner, 2026-10-25: was a featured card with a status light and
  a Scope / Where / Term / Status ledger with status dots and mono heads), one list in the PDF's order on
  hairlines: each contract's scope (Inter 500) and where it was beneath ("Space Force base, Colorado ·
  Subcontractor on a federal construction program", "Denver metro · Multiple contract renewals",
  "Pueblo" under "Unarmed retail security"), its term at the right in the data face ("2025 to late 2027", "Since 2022, ongoing", "Since
  2024, ongoing"; under the where on phones); then the PDF's footnote, "Plus seven completed armed
  security contracts in Colorado, 2021 to 2025.", and "References available on request." to /contact.
  A value renders only where `data.ts` has one (values wait on Deidre).
- **04 How to buy from Ares.** The GSA MAS block: label and a green "Active" light, the contract number
  large with a copy button, SIN, schedule, and period as a ledger, "View on GSA eLibrary ↗"; then the
  other procurement paths with status lights (green available, an outlined dot on request) and the
  WOSB set-aside note.
- **05 Codes and certifications.** "All data matches our SAM.gov registration." Three groups (Codes and
  registration, Certifications, Licensing) as ledgers: the mark, label, value (copy where useful), note.
  Marks are white silhouettes in a 56px slot with the label 32px past it; the square GSA mark keeps its
  colors at 40px. Phones: the first group as two-column tiles, the GSA mark at its tile's top right, its label
  wrapping short of it (2026-12-04). Under 360px the company card's UEI and GSA MAS fields take the card's
  width so neither ends in an ellipsis.

### Teaming page ("Your contract, our officers", live since 2026-10-26, owner)
The second of two forms in the owner's teaming-previews bundle (the first, "The teaming sheet", read
too close to the Capability Statement and was not built). `src/pages/Teaming.tsx`,
`src/components/teaming/tb.css` (class prefix `tb-`). It replaced the market-parts page (identifiers
sheet, Roles we fill, the How teaming works chain, How we work). Every fact is the previous page's.
Teaming is two companies, so the hero is two photos, not one card.
- **Hero:** two panels side by side (stacked on phones, the headline above them), 4px corners and the
  hairline photo edge: a Space Force base from the air, its row of domes and a C-17 on the apron,
  Denver and the Front Range behind (owner, 2026-10-26; zoomed 1.12x, brightness 0.88; tried before it the same day:
  the base at golden hour zoomed on its domes; the bundle had the steel-frame build downtown), "Your contract" / "You hold the
  contract and the posts under it." (on desktop each half's line is one line, so the two names sit level; owner,
  2026-12-31); About's two Ares officers seen from behind, "Our officers" /
  "Trained on your post, with relief behind every shift." A 2px rust wire with a soft glow crosses the
  seam (down the right edge on phones) with a small glass "Teaming" label where it crosses (2px corners,
  sentence case; a 34% wash over a 20px blur at 1.6 color, the glass edge and top line; owner,
  2026-10-26, was 72% and read as solid; on phones the wire and label sit 48px in from the edge so the
  label is wholly on the photos). Under the panels, "Teaming & subcontracting" on one line on desktop, then the lead with
  Talk teaming and "Capability Statement (PDF)" (on phones side by side on one row, the link centered on
  the button, stepping down to 12px type at 320px like the Capability Statement hero; owner, 2026-10-26). On phones each panel has a soft dark corner at its foot left behind the
  copy (owner, 2026-10-26). On load (motion only) the halves close in on the seam while the photos
  settle, the wire draws out from the middle, then the label comes up. Tablets from 768px (2026-12-05):
  each half's line holds two lines' room so the two names sit level; on a short landscape tablet (a Fold
  held sideways) the panels are 44% of the screen's height, so the buttons show on the first screen.
- **Who we team with.** Three wide rows on hairlines: a 16:9 photo strip (the Space Force base at golden hour, cloud-free edit, for primes (owner, 2026-10-26; was the
  radomes behind the fence), the
  Ares patrol vehicles for guard companies (owner, 2026-10-26; was an Ares officer), offices in Colorado
  Springs under Pikes Peak, the builder's sign edited out, for builders (owner, 2026-10-26; was the data
  center campus), cropped in 1.16x from the left so another company's name on the brick building there
  stays out of frame), the partner and its line, and
  the posts it needs as ruled links. From 600 to 767 (2026-12-05) the photo sits beside the name and line
  with the posts under both (full width it was about 370px tall).
- **What the prime gets.** The line on subcontracting goals as the lead, then the three certification
  numbers large in the data face (WOSB250470, WBE2303571, 21353671) with their labels (each centered in
  its column from 1024px; owner, 2026-11-30), then a short
  ledger (links in it take the row's type): licensed ("Armed and unarmed, city by city across Colorado", the link to the Service Areas
  licensing table, `/locations#licensing`; owner, 2026-11-30, was each of three cities a link, 2026-10-26), reliability, past performance, the GSA MAS contract vehicle, and the identifiers as
  a link to the Capability Statement (they live there, not here). The three numbers run across from
  600px (2026-12-05; they stacked with big gaps from 600 to 767).
- **From the contract to the first shift.** Five steps (send the contract; who we can staff and when;
  post orders written with you, with mutual non-solicitation; trained on your post; relief behind every
  post) on a hairline that fills rust with the scroll, each number turning rust as it is reached
  (across on desktop, down on phones; from 768px up to the desktop forms three and two across, each
  step's own hairline filling in turn, pass 2, 2026-12-05).
- **Questions,** the shared questions block, then the close: "Send us the contract." with the phone as
  the largest object (the data face, a rust rule drawing under it), the email and city in mono (stacked
  on phones), Talk teaming, and a low rust horizon into the footer.
- Quiet motion: the hero opener, one fade-up per block (`data-rv`, once), the step line. The resolved
  page (prerender, no JavaScript, reduced motion) shows everything, the wire drawn.

### Insights ("The Reading Room", 2026-11-19)
The buyer-education articles (`src/pages/Insights.tsx`, `src/pages/InsightPage.tsx`,
`src/components/insights/`, class prefix `ds-in-`). After Linear's blog (line drawings on black
cards, then a ruled list), Basedash (a plate beside each post), Retool's Cache (topics with counts),
and Attio's articles ("On this page" beside the text) on Mobbin. No photographs, no eyebrows.
- **Plates** (`InsightArt.tsx`): every article has its own authored line drawing of what it is
  about, never a photo or a stock illustration: the entry point and its log (access control), the
  prime, Ares, and three posts (primes), the escort's line of sight inside a restricted area
  (escorts), a checklist with one open item (choosing a company), 168 hours as a week of cells
  (cost), a week's shifts with Thursday night covered from on-call (relief), a presence ring beside
  a target (armed or unarmed), a post order with one duty marked (post orders), a frame, crane,
  and gate (construction), agency to schedule to order (GSA), Colorado with I-25 and the three
  cities (licensing), the old company's line ending at a rust handover where the new company's line
  begins, its work before day one dashed and a check at day 30 (switching companies, 2026-11-29)), the layers of a data center from the fence and gate to the cage, the officer at the lobby window and the escort's path in rust to the cage, a log by the window (data center officers, 2026-12-07), a qualification target beside a card of four checks, Licensed, Qualified, Insured, and Post orders, Insured in rust (the armed guide, 2026-12-17). Drawn at 320 by 200: 1.25px ink hairlines (non-scaling), fainter 1px lines,
  one rust accent with a soft rust light behind it (the light, not paint), labels in the data face
  at about 12px on screen (dropped on the small plates), on the dot grid faded at the edges, the
  card surface, 4px corners, the hairline photo edge. A new article without a drawing gets a plain
  sheet; draw it one when it is published.
- **Index hero** (owner, 2026-11-19; four forms were compared at `/insights?hero=`, and the three not chosen
  were removed 2026-11-22, tag `options-archive-2026-11-22`): `topics` (the topics
  set large beside the headline as the filter, after Claude's blog), `front` (the newest article and
  "Latest" on the first screen, after Mural and Webflow), `ask` (a search over the articles and their
  questions, and five questions buyers ask, after Airbnb's and Upwork's resource centers), `plates` (the
  six newest drawings as a wall beside the headline, after Linear and Slack). **`topics` is the
  default (owner, 2026-11-19), from 1024px only**: the headline, lead, and count on the left (columns 1
  to 7) and the five topics (All articles and the four) on the right (8 to 12) as ruled rows, the name
  in Inter Tight 600 at 24 to 36px, its count in the data face (rust when chosen, with a 12px rust tick
  before the name), and an arrow that nudges rust on hover; they filter the list, so the toggle row
  goes. Below 1024px the page keeps the earlier hero, `current` (below), with its toggle row.
- **Index:** the headline and lead, then "12 articles · last updated <date>" in the data face. Each article on the index shows its original post date only; "Updated <date>" shows on the article page alone (owner, 2026-11-27), and the count line's date is the newest article's. The
  topics (All, Buying security, Operations, Federal & teaming, Licensing) as square-cornered
  toggles with their counts in the data face (the chosen one ink-edged, its count rust; one
  scrolling line on phones, 44px tall); they filter in place and keep the choice in `?topic=`,
  applied after hydration so the static page (every article) matches. The newest article in the
  topic is the featured card (the card surface with the glass edge: the plate large on the left,
  "topic · date · N min read" above the title in Inter Tight 600, the summary, "Read the article →");
  the rest are ruled rows: the plate, the title and summary, topic and date and reading time in a
  column, the arrow. Phones (below 768px; owner, 2026-11-19: easier to tell apart) put each row in a
  card like the featured one (the card surface with the glass edge, 4px corners, 12px between cards):
  a 3:1 strip of the plate across the card's top over a hairline (`band`, the owner's pick, 2026-11-19:
  bigger than the 104px plate, smaller than the full 16:9), then the title, summary, and meta at the
  rows' sizes. The other sizes (`compact`, the 104px plate beside the title, and `side`,
  150px) and `?rowcard=` were removed 2026-11-22. The meta
  line (owner, 2026-11-27): "topic · date · N min read" in the text face, 13px (14 on the featured
  card), ink faint with the topic in ink muted, middle dots, never a dot at the start of a line.
  Above the title on the featured card (the topic alone there looked bare); in the rows' side column
  on desktop (stacked, no dots), under the summary on tablets, and on phones (below 768px) a footer
  under a hairline: the topic at the left, "Nov 9, 2026 · 4 min read" (short month) at the right; below
  360px the topic over the date and time. On phones the featured card's topic takes its own line over
  the date and time (owner, 2026-11-27: the one line wrapped at random and the footer ran into the
  summary); above the title on the
  "More insights" cards. Hover
  brightens a plate's lines and nudges the arrow rust. An ask strip closes the page.
- **Article:** crumbs ending on the topic (Home / Insights / Buying security, the topic a link to the
  filtered index; the JSON-LD trail unchanged), the headline, and the byline (owner, 2026-11-27, after
  Quartz, Uxcel, Matter, and Substack on Mobbin; was one mono run of topic, dates, time, and author):
  on a hairline, "By Dustin Apodaca ↗" (15px, the name in ink, to LinkedIn) over the post date and
  "Updated <date>" (14px, ink faint, a middle dot between), and "N min read" (about 230 words a
  minute) at the right, level with the dates. No labels, text face only. Phones: "<date> · N min
  read", then "Updated <date>" on its own line. Then, where the article has one, the short answer (owner,
  2026-12-05; `shortAnswer`, 40 to 60 words, empty until the owner supplies them): the article's question
  answered in one paragraph, 20px in ink (18 on phones), under the byline. The body doesn't open by saying it again: where an
  article's first paragraph repeated the answer it was trimmed to what it adds, or dropped (owner, 2026-12-05). Then the
  plate wide (16:9; 16:11 on phones) on the dot grid with its caption in mono. The drawing wipes in
  once, left to right (1100ms), where motion runs. Desktop (1200px and up): the article (46rem) and
  an "On this page" column (15rem) centered together in the page (owner, 2026-11-19: they sat to the
  left), the list beside the headline, plate, and text, sticky, on a hairline-strong track,
  the section in view in ink with a rust tick (the policies' list); below 1200px the article is one 46rem
  column, centered (2026-12-05: the text had run the full page from 900 to 1199), and the same list
  folds under the plate (a details row with the count). A 1px rust line under the nav shows how
  far through the page the reader is (scroll-driven CSS; none where unsupported). Then Sources,
  Related, the questions, the ask strip ("Have a post to cover in Colorado?"), and "More
  insights." as three cards (the plate on top, topic and reading time, title, arrow), same topic
  first, with "All N articles →". A table of facts (`{ table: ... }`, 2026-12-07; the data center article's evidence map and retention floors) sits in the text on the ledger's hairline rows: heads in ink faint, the row's name in ink, the rest ink muted, a mono caption under it; wider than a phone's column, it scrolls sideways inside its frame (`.ds-in-table`; the article column takes `min-width: 0` so it never pushes past the screen). Use one only where the comparison is the point. A sample document (the escort post order PDF, 2026-11-19) sits in
  the text as its preview image like a photo (4px corners, the hairline edge), a mono caption (what,
  pages, format), and the download as a quiet link with an arrow (`.ds-mk-doc`).
- **Tablets (2026-12-05).** From 600 to 899px the featured card sets its plate beside the copy at half
  each; an article's "More insights" go three across from 768px (pass 2, 2026-12-05; was from 900) and
  two across from 600 to 767, an odd last card taking the full width with its plate in the left half; from 600 to 767px the phone row cards go two across, each as tall as its row
  with its footer at the foot. On tablets the article is a 40rem column (headline, plate, and text, about
  75 characters a line); laptops below 1200 keep 46rem.
- **Lead tools and attribution (owner, 2026-11-29: Insights should bring in leads, not just readers).**
  An article can hold a tool (`{ tool: ... }` in its body). The first is the escort staffing planner
  (`EscortPlanner.tsx`, class prefix `ds-ep-`) in the military escorts article (it was built for a separate
  escorted-access article, cut 2026-11-29 as too close to that one): the card surface with the
  glass edge, the quote form's fields (its edge tokens), six inputs (people escorted at once, the site's
  ratio, places they work at once, shifts a day, hours a shift, days a week), then under a hairline-strong
  rule two figures in the data face (escorts on post per shift in rust, escort hours a week in ink), a
  faint note that it is a planning figure, not a quote, and "Request a quote for this plan →". No prices.
  The button opens the quote form with the escort service picked, the plan in the message, and the
  article named. Every article's ask strip now links `/contact?from=<slug>` (and `&service=` where the
  article has one, `service` in `insights.ts`), and the form sends "Came from: Insight: <slug>" with the
  request, so each lead can be traced to its article. A tool goes in only where it works out something a
  reader can't easily do in their head (owner, 2026-11-29: a coverage hours planner for the cost article was
  built and cut the same day as filler).

### Executive Protection division (removed 2026-11-13)

A preview of an Executive Protection division page (/executive-protection-next, 2026-10-30) was removed
by the owner on 2026-11-13: Ares does not offer executive protection. The page, its styles, its
Industries menu link, and the "Request a consultation" header button are kept in git tag
`archive/executive-protection`; restore them from there if Ares starts offering it. The preview-page
setup (`src/lib/previewPages.ts`, `VITE_PREVIEW_PAGES`) stays for future test pages.

### Request a Quote page ("The Intake", 2026-10-05)
A short form page, so no rail and no scroll effects (owner). Concept and Mobbin board:
docs/contact-concepts.md.
- **Opening:** Great Sand Dunes under the Sangre de Cristo Mountains, wide, storm clouds above
  (`services-hero/great-sand-dunes-wide.webp`, owner 2026-12-05, final: chosen back after all eight were compared;
  Unsplash, Colin Lloyd, in the owner's color edit). Zoomed in a little (owner: more dunes and mountains, less of the flat prairie): the
  source is a 4750 by 3100 crop of the 5460 by 3633 original (`great-sand-dunes-wide-original.jpg`), 355px in
  and 300px down, saved at 2400 wide. Tried the same day: Colorado Springs with alpenglow on Pikes Peak,
  Union Station at dusk, by day, in falling snow, and at dusk down 17th Street (Unsplash, Josh Hild; the hero
  at `478f3ad`), and a taller Great Sand Dunes in the owner's color edit (git tag `quote-hero-dunes-option`);
  before them the generated Denver towers at blue hour (from 2026-10-08). Their originals and crops moved to
  `assets/images-unused/services-hero/` on 2026-12-06 (out of the pipeline); the side-by-side preview of all
  eight, `/quote-heroes.html`, is at commit `1445cec`.
  A band under the nav with "Request a quote." and the lead low on it. It runs up behind the nav like the
  other heroes, full width and centered, framed at `50% 55%` so the clouds and the snowy range sit under the
  nav, the dunes just above the headline, and a strip of prairie behind the copy, masked into the canvas at
  its foot. From 900px the band is 72svh (was 62svh) and its foot fades over 26% (was 45%). A real place, so it
  carries the caption "Great Sand Dunes, Colorado" top right in full ink with no shade of its own (owner,
  2026-12-05: a soft patch behind it was tried and dropped; set like the Capability Statement's). Like that
  hero it reads on even bands across the photo: a top band a step deeper than Capability's (black 80% to 55%
  at 14% to none by 30% from 900px, with the left shade behind the copy; 78% to 55% at 30% to none by 52% on
  phones) and a light edge at the right (30%). Measured over the words on the brightest pixel behind
  them (the color edit): the caption 8.6:1 or better, the headline 7.6:1 or better, and the lead 5.3:1 or better. The route preloads it. On a tablet held upright from 900px (iPad Pro 12.9;
  2026-12-05) the band is at most 36rem tall (the headline sat about 700px down).
- **Shortened (owner, 2026-11-23: too long to bother with; shorter again 2026-11-27).** In view, in
  this order: What can we help with? (required; was "What needs covering?", owner 2026-11-27: it
  asked about a place, the answers are services; a dropdown, "Choose one", at every width, owner 2026-11-27: less to read and scroll;
  it was two columns of radio rows), Where is the site? (the same dropdown; optional; was chips),
  How to reach you (name and email, both required), the "Add details · Optional" row (native
  details, the questions block's +; opened when `?industry=` picks the site type) holding phone and
  organization, the officers, schedule, and start chips, the site type, and "How did you hear about
  us?", then the optional message ("Anything we should know?") last, at every width. "Add details"
  opens and shuts on a spring (owner, 2026-11-27; `src/lib/disclosure.ts`, to go on every fold on
  the site once it reads right; an owner exception to the 300ms limit, like the Services cards):
  tuned never to overshoot, it lands in about 360ms opening and 290ms shutting, and a click
  mid-way turns it around with the speed it has. While it moves, the panel's lower edge is a
  48px fade, so the contents come out of a soft edge, not a hard cut. The groups follow the
  opening 35ms apart, each settling 6px down out of a 5px blur and 0.62 opacity, and dim and
  soften back as it shuts. A 1px line of rust light runs along the fold's rule, left to right as
  it opens (no glow; none as it shuts, owner 2026-12-02). Opened from low on the screen (the row's foot
  below 70% of the window) the page glides up with it so the row sits a third of the way down,
  and stops the moment the reader scrolls or touches; higher up it stays put. The + turns the
  moment it starts either way; a double click never selects the panel's text. Native details
  without JS; a snap under reduced motion. The selects
  carry their chevron over the card surface. The contact column's map is Home's regions map, drawn
  whole, pointing at a region lights it. Where the entry below differs, this wins.
- **The intake (6 columns):** three parts, each a legend (Inter 600, 22 to 26px) on a
  hairline-strong rule. "What needs covering?" is a required radio group of the six
  divisions and something else, as rows on hairlines in two
  columns (16px ring in ink faint; checked fills ink with a canvas dot). Fields: label
  above (13px, ink muted, "Optional" in ink faint), a 48px filled field (#0e1013, white/16%
  edge, 2px corners, 16px text so phones don't zoom). Errors are amber (#f2b84b) once the
  reader has tried to send, with a line under the radio group. Then the primary button,
  the discretion line, and an inline status (aria-live) that only says "Sending your
  request…". The result shows as a **toast front and center** (owner, 2026-10-09; Mobbin:
  GetYourGuide, Perplexity): a dark glass card (canvas-tinted 80% over a 22px blur,
  white/12% edge, a light top line, a soft drop shadow, 4px corners, up to 440px), the green
  or amber light with one ring pulsing out, "Request sent." (Inter 600 20px), "Leadership
  reads every request and will reply to {email}.", then (design review, owner 2026-10-13) what happens next as three short numbered
  steps on hairlines (We read your request; We walk your site, before anything is signed; You
  get a scoped proposal), the call link and the capability statement PDF, and the request's
  subject in mono under a hairline. No reply time. Closes itself after 14s (was 7s). Not a modal (no scrim, no focus trap; Escape and the x close it). A sent request
  closes itself after 7s, a 2px hairline on its foot draining the time (paused on hover and
  focus); a failure stays, with the contact email. Motion (Emil): in 320ms
  `cubic-bezier(0.23, 1, 0.32, 1)` rising 14px from 0.96 scale and an 8px blur; out 180ms,
  faster, settling away; reduced motion is a short fade.
  On desktop the message box grows so the form ends level with the map (owner,
  2026-10-05).
- **The contact column (5 columns, from column 8):** "Rather talk?" with the phone in
  mono (30 to 40px) over the rust light, the email; "What happens next" as three ruled
  steps; the Colorado coverage map from Home. On desktop the column scrolls with the form, the two one height (owner, 2026-11-27; the map block was sticky while the form scrolled, 2026-10-08). Phones: the intake first, then this column. Tablets from 768px (2026-12-05): under the
  form in two columns, "Rather talk?" on the left and the map on the right, then "What happens next"
  across both, its three steps side by side (pass 2 the same day: under the call, the steps left the map
  ending 200px above them; full width the map was nearly a screen tall on a Fold held sideways).

### Careers page ("The Roster", 2026-10-05)
Recruits: the roles first, the reasons beside real Ares people. Concept and Mobbin board:
docs/careers-concepts.md. Rail marks: Roles, Why people stay, Apply.
- **Opening:** the Cadet Chapel at the U.S. Air Force Academy, Colorado Springs (owner,
  2026-10-09; desktop framed at 50% 40%; the client may pick another of the eight in
  `assets/careers-hero-options/`; was the Colorado Springs skyline, then Denver from the
  foothills;
  `careers-hero.jpg` key, captioned; the route's SEO preload) as a band, "Security officer jobs in Colorado" (owner, 2026-10-19; was "Join the team.", then "Officer jobs with paid training") and the lead low on it, then the Indeed rating as a small
  linked proof ("4.8 / 5 Rated by our employees on Indeed"), a 1px rule like the logo
  lockup's, and the careers email beside it; stacked on phones (owner, 2026-10-09: the
  "See open roles" button was dropped, the roles sit right below). Phones and tablets get
  the Capability Statement's tall frame (clamp(27rem, 66svh, 38rem), copy low in it, a
  shade behind the copy, lightened twice at the owner's request on 2026-10-09 on both phones
  and desktop; headline 4.6:1 or better, lead 8:1).
- **01 Roles:** a quiet table on hairlines (Runway and Linear on Mobbin): role and line,
  location, and an Apply route that opens an email with the role in the
  subject. Column heads in mono on desktop (visually hidden but announced below 1024px);
  rows stack on phones. No type column: the title names it. Tablets (2026-12-05): the table with its
  column heads from 768px; from 600 to 767 the role on the left and its location over Apply on the right.
- **02 Why people stay:** the headline with the Indeed rating and the well-being paragraph
  beside it, then one photo that holds still (sticky; under the running head on phones)
  while the four reasons scroll past. Halfway down (the third reason) it crossfades from
  the team to the officer at the range (260ms), and the caption follows. No pan or zoom
  (owner, 2026-10-05: camera moves were too much). The reason in view reads ink with a
  rust number (on phones it lights in the middle of the open area below the photo); the
  rest rest at 0.8. Roles hands straight to this section (its hand-off
  line was removed by the owner). Tablets (2026-12-05): the held photo is at most 44% of the screen's
  height (cropped, not narrowed), so on a Fold held sideways a reason has room under it (it left 47px).
  Second pass (2026-12-05, owner decision E): from 768 the desktop's two columns, fitted: the headline
  beside the paragraph, the photo held on the left (7 columns, its height `clamp(280px, 46svh, 600px)`,
  centered under the nav and running head; the crop goes upright on a tall iPad, the officer framed to
  keep "SECURITY" whole), the reasons passing on the right (5 columns, about 40% of the screen each), the
  reason in view read at the middle of the screen as on desktop. On every tablet the section opens on the
  full beat after "Jobs by city" (it was the tight one, about 70px, while the reasons sat far apart).
- **04 Apply (the close):** "Send us your résumé." with the careers email large in mono over
  the rust light.
- **Rail (`list`):** the section names in Inter, dimmed, the current one in ink with a 6px
  dot that moves to it (220ms; instant under reduced motion).
- The docked apply card and the footer's extra top padding on /careers were removed.

### Location pages ("The Local File", 2026-10-06)
SEO landing pages for "security guards in <city>": answer the search, show the city's own
license, say what only this city's page can, list the sites we are ready to staff there,
answer two local questions, then hand off. Concept and Mobbin
board: docs/locations-concepts.md. One component (`src/components/locations/`), one record
per city. No rail, no close, no photo, no section numbers.
- **Opening:** the search phrase as the headline (display-xl, 7 columns) and a two-sentence
  lead; the call link under it at every width, the quote button below 1024px only (the
  nav carries it from there up). Beside it (5
  columns; under it on phones) the Front Range drawn to scale (37.95 to 40.05°N, 106.2 to
  103.6°W) on the dot grid: I-25, the page's city in rust with its glow and ring, the other
  two cities faint, a local landmark (Colorado Springs: Pikes Peak, 14,115 ft, an open
  triangle; Denver: DEN, Pueblo: PUB, airports as open squares; Pueblo's name sits left of
  its dot so the airport can sit right), the city's
  coordinates and a 25-mile scale bar in mono. The drawing is SVG; its words are HTML laid
  over it from the same projection, in CSS pixels (faint 12px, landmark 14px, other cities
  15px, the city 13 to 20px by plate width so it always ends inside the frame).
  Tablets from 768px (2026-12-05): the map beside the copy as on desktop (half each below 1024px, the
  city's name at the phone's 15px; 7 and 5 columns on an upright 1024 to 1199), so "Security in <city>"
  comes up close under the first screen; the quote button stays (the tablet bar has none).
- **Security in <city>.** (copy audit, 2026-10-10): right after the opening, the headline
  left and one paragraph of about 120 to 130 words right (`local` in data.ts), only facts
  already on the site and "ready to staff" wording, never current clients. Two questions
  per city (the city's license, and starting a post or the area covered) sit after the
  sites list as the shared questions block, with FAQPage JSON-LD. Pueblo's "where our CEO
  started" line waits for Deidre. From 768px (pass 2, 2026-12-05) the headline and paragraph sit side by
  side as on desktop (the market pages' `.ds-mk-split`).
- **Licensed in <city>:** Colorado has no statewide license; the city licenses security
  companies itself. The city's license as Home's ledger row (label, mono value, route):
  license number with "Verify ↗" (on its line at the right at every width; owner, 2026-10-08) (the city's public record; Colorado Springs: Accela;
  Denver: Accela; Pueblo has none, so "Request a copy", an email), status (licensed and bonded, armed and
  unarmed), training provider, armed endorsements, office (CO 80906 only, never a street; its note on one line, "Headquarters" with the distance or "since 2021"). On the Denver map the airport reads "DEN AIRPORT" on one line, lifted clear of the city's name.
- **Sites we are ready to staff here:** a ruled list, two columns from 768px read downward
  (4 + 3), each column closed by a hairline; each row is
  the site type (Inter 17px / 500), its division beneath (13px faint), and an arrow that
  nudges 4px on hover; it links to `/services#<division>` (ScrollToTop scrolls to the
  anchor). Never phrased as current clients or posts. Since 2026-10-10 (copy audit) each row
  links to its industry's own page instead.
- **Where to next:** the page's ending, after a `beat-open`: three routes (Services,
  Capability Statement, About Ares) in the Services city-strip style on hairline-strong
  rules, then "Also licensed in Denver and Pueblo." Its heading is for screen readers
  only.
- **Motion:** one moment. I-25 draws down the map once it is well in view (1200ms, the
  standard ease; owner, 2026-10-08: was on load, which on phones ran before the map was
  reached; without JavaScript it plays on load), then a second ring pulses out twice from the
  city's ring, which stays. Reduced motion: drawn
  and still.

### Service Areas hub and Colorado-wide pages (owner, 2026-11-22)
**Aurora and Lakewood (owner, 2026-12-17):** twelve cities now; the two Denver metro cities have pages of
their own (`AURORA`, `LAKEWOOD` in `data.ts`, `metro: true`) at the same level as the others, listed in the
Front Range after Denver. Neither city licenses security; Aurora requires its general business license
(Ares holds S20111703-0001, in the City's public lookup) and Lakewood its sales and use tax license, its
business license. At the statewide and Front Range scales they would sit on Denver, so the hub's map draws
no dot or name for them (pointing at one in the list lights Denver's) and the Front Range plate leaves them
off; their own pages share a closer metro window (about 60 km across, the plates' shape, a 10-mile scale
bar) with I-70, I-225, and US-6 (6th Avenue, then up Clear Creek Canyon off the plate) over I-25, Denver
and the other metro city faint. The window draws its own I-25 (OpenStreetMap, owner 2026-12-17: "finish
the lines"), in place of the region's straight one, so I-225 meets it at the Tech Center and US-6 at 6th
Avenue. A road's
name shows only where its spot is on the plate (I-25's region spot fell below the metro window and showed
over the next heading on a phone). **Where we staff** went from three columns to two from 900px (owner,
2026-12-17: six Front Range cities ran one column long): the Front Range on the left, the Western Slope
over the San Luis Valley on the right; tablets keep the bands, phones the accordion.
The Denver page links to both under its "Security in Denver" paragraph (owner, 2026-12-17): a sub-head,
"Elsewhere in the Denver metro" (`ds-title`), over two rows in the sites list's style, "Security in
Aurora" and "Security in Lakewood" with their counties beneath (`LocationFile.nearby`).

Ares goes Colorado-wide: ten cities in three regions (Front Range: Colorado Springs, Denver, Fort
Collins (added by the owner, 2026-11-22), Pueblo;
Western Slope: Grand Junction, Glenwood Springs, Montrose, Durango; San Luis Valley, which takes in the
southern end of the state: Alamosa, Trinidad (added by the owner, 2026-11-22)). The three
Front Range city pages keep their URLs; `/locations` is the hub over all ten (`pages/locations/
ServiceAreas.tsx`, `components/locations/ColoradoMap.tsx`, `areas.css`, class prefix `ds-sa-`).
- **Hub opening:** "Service areas across Colorado" (no period; owner, 2026-11-22, was "Security officers
  across Colorado", which Home now carries; it matches the menu label and breadcrumb) and its lead (the count spelled out)
  left, Colorado to scale right (700 by 512, the dot grid, I-25 and I-70 in the route grey, US-50/550
  and US-160 a step fainter, all drawing in once in view). Colorado Springs lit in rust as HQ ("HQ,
  since 2021"); the other nine faint dots with their names to the right, each a link. Region names
  faint mono capitals, hidden below 480px (2026-11-22: with Trinidad there was no clear room for the
  San Luis Valley's; the columns under the map name all three). After Cloudflare's "Where we work" on
  Mobbin.
- **Where we staff.** Three regions in ruled columns (stacked below 900px): the region name, one line,
  then its cities as rows (name, counties beneath, arrow); hovering or focusing a row lights its dot
  on the map. On phones (below 768px; owner, 2026-11-22) the regions are an accordion on the
  questions block's look, one open at a time, closed to start: each a row with its name, a city count
  in the data face ("4 cities"), and the + that folds into a minus; tapping opens the panel (its line
  and cities) and shuts any other on the site's fold motion (Motion, "Folds"; owner, 2026-11-27;
  was a 260ms and 200ms grid-rows ease);
  closed panels leave the tab order; a link to a region (`/locations#western-slope`) opens it. Each column carries the region's id (`#front-range`, `#western-slope`,
  `#san-luis-valley`). After Shopify's "Where we hire" and Slack's "Explore by region".
  From 768 to 899px (2026-12-05; pass 2 the same day) each region is a band under one rule: its name
  with its line beside it, then its cities two across under both (on the right of the name, about 250px
  sat empty under it); the three columns come in at 900.
- **Licensing, city by city.** One ruled table, City / What the city requires / What Ares holds
  (numbers in the data face); phones stack each row.
- Then the questions (FAQPage JSON-LD) and the ask strip.
  On tablets (2026-12-05) the questions open on their own beat, without the extra margin that left
  about 200px of black under the licensing table.
- **City pages** use one component for all ten. Each region has its own map plate (`REGIONS` in
  `data.ts`: bounds, roads, dashed state borders), so a Western Slope page draws I-70, US-50 and
  US-550 with the UTAH line; the San Luis Valley plate (widened east for Trinidad, 2026-11-22) draws
  US-160, I-25 from Pueblo to Raton Pass, and the NEW MEXICO line, Blanca Peak's name centered above
  its triangle (`above`) on Alamosa's page. Trinidad's page: the City business license (Sec. 9-4 of
  the City's code, renewed each year through February, Sec. 9-8); the code has no security license.
  Fort Collins sits north of the Front Range plate, so its page has a window of its own on it
  (`LocationFile.bounds`: the plate moved north to take in Fort Collins down to Denver; a plate shows
  only the region's cities that fall on it). Its page: the City's sales and use tax license, which
  the City calls its "Sales Tax/Business License", required of a business that sends employees to
  work in the city (the City's "Engaged in Business" guide, May 2024; Sec. 25-91). The ending's city
  list takes a serial comma from three names up. The other cities shown are the ones in the same region. The ending
  reads "Also in the <region>: …" and "Every city we staff across Colorado →" to the hub. Breadcrumbs:
  Home / Service Areas / <city>.
- **Sitewide:** Home's proof row "Licensed city by city across Colorado" (owner, 2026-11-22: Grand Junction and Montrose require no license, so not "licensed in eight cities"); Home 04 keeps the three I-25
  cities large, with "All eight cities, the Western Slope to the San Luis Valley →" under them; the
  Services hero's post bar reads "Your post · Anywhere in Colorado"; the Services close names the
  three regions as its large links (to the hub's columns; the names alone, the city lines above them
  removed, owner 2026-11-22); the footer's Service areas lists Colorado Springs, Denver, Fort Collins,
  Pueblo, and Grand Junction (owner, 2026-12-05: it read Front Range only) and ends on "All
  service areas", and the desktop Company menu's footer row holds that link alone (owner, 2026-11-22:
  the three city links there were removed; the cities live on the Service Areas page).

### 404 ("The Search Light", 2026-10-06)
Owner request: modern, clean, a glass panel over an aurora. Concept: docs/notfound-concepts.md.
- The first screen only: a giant "404" (Inter Tight 600, up to 330px, -0.05em) over a slow
  rust and amber aurora (the footer's glow, pooled behind the numerals) and soft conic
  beams from above that sway ±9deg over 16s, like a search light. The light fades out before
  the footer. Ambient; still under reduced motion.
  From 600 to 1199px (2026-12-05) the numerals are sized by the screen's height too
  (`min(34vw, 30svh)`), so on short landscape screens (1024 by 768, Fold sideways) they clear the nav and
  the card's call line stays on the first screen. On tablets (pass 2, 2026-12-05) the stage is at most
  56rem tall, so on a 1366px screen the numerals and card don't float in the middle of the screen.
- A dark glass card (canvas at 55% over a 22px blur, a white/10% edge, 4px corners, up to
  680px) rides up over the numerals' foot so they blur beneath it; the text starts below
  that frosted strip, never on it. Inside: "Page not found." (display-lg), one line of
  help, the address that was not found in mono ("No page at /…", filled in after
  hydration; the static 404.html reads "No page at this address"), four routes on
  white/10% hairlines (Home, Services, Capability Statement, Request a quote; two columns
  from 640px, arrows nudge on hover), and "Or call 719-696-3966". Text on the glass is ink
  or #c4c8ce (7:1 or better at the brightest point). The site's only glass card.

### Policies ("The Fine Print", 2026-10-06)
Privacy policy, terms of use, and accessibility statement at `/privacy`, `/terms`,
`/accessibility`. Concept: docs/legal-concepts.md. One layout, Read mode, no effects.
- Desktop: a sticky side column (3 columns): the three documents on a 1px hairline-strong
  track, the current one in ink with the rail's 12px rust tick; then "On this page" (13px
  faint label, 14px links, the section in view in ink). The document in columns 5 to 11.
  Phones: the documents as a row of links under the header (the current one underlined in
  ink); no table of contents.
- The document: title (display-lg, no period since 2026-10-10), "Effective <date>" and "Ares Security
  LLC" in mono 13px faint, an 18px intro, an at-a-glance ledger (Home's ledger row, label 3
  and value 7 parts), then sections: Inter 600 20 to 24px sub-heads, 16px / 1.7 body in ink
  muted at 68ch, strong in ink, lists with a 10px hairline marker.

### Role, industry, insight, and city job pages (test branch, 2026-10-08)
From the CenCore review (docs/market-concepts.md). One shared vocabulary (`ds-mk-*`), no
rail, no cards, no eyebrows (breadcrumbs live in JSON-LD only).
- **Role pages (`/services/<slug>`):** the search phrase as the headline (display-xl, 7
  columns), lead, quote button (`/contact?service=<slug>`; below 1024px only since 2026-11-22, owner: the nav carries it
  from there up) and call link; behind the opening (owner,
  2026-12-17: "you can barely see it", then "I dont want it to go past how it works at your site"; ReactDrops'
  Topographic Flow contours from 2026-10-26 removed with their files, then React Bits' GradientASCII the same
  day in sparse characters, binary, and shade blocks, `e70faa6`, then the waves at 0.35 behind the opening,
  `55352fb`, then fixed behind the whole page, `cee3c0c`) React Bits' GradientWaves (`market/GradientWaves.tsx`;
  `market/RoleGround.tsx`) behind the opening and "How it works at your site" (`.ds-mk-sea`): a rust sea seen
  from above (horizon #3a1a0a, waves #8b4920, crests #e0884f; scale 0.8, height 2.6, speed 0.2, 0.6, drawn at
  1x; on phones tilt 52 and fog 22, not 64 and 15, so the waves start by the headline, owner 2026-12-17: "a little
  higher up"; and smaller there, "less huge": scale 1.6, height 1.8, at 0.5), rolling slowly toward the reader out of a deep rust haze, running up behind the nav and on 160px past
  that section, fading into the canvas over its last third, so it is gone before "What the post covers"; the
  light follows the pointer and a click on the black sends a swell in. Inside it ink faint is #969ca4 (owner
  exception to the palette, 2026-12-17) so it keeps 4.5:1 over the brightest crest (measured 4.7; the usual
  #7d838c 3.6, ink muted 4.9, #c4c8ce 7.8); loaded on its own after the page,
  not in the prerender or automated browsers, still under reduced motion; beside it a spec
  sheet on hairlines (label 13px faint over value 16px ink; GSA routes to eLibrary; across the full width
  below the desktop forms, from 600px the label in three columns beside its value in nine, pass 2,
  2026-12-05). Then
  "What the post covers." (four duties two by two, the mono number on the title's line),
  "Where it is asked for." (industry routes), questions, an ask strip, "More services.".
- **Industry pages (`/industries/<slug>`):** a long headline (up to 15em), lead and actions
  in one row (from 1024px since 2026-11-22, owner: the headline in columns 1 to 8 and the lead with the call
  link under it in 9 to 12 (set in a little), centered on the headline; the quote button below 1024px only, the nav carries it), then a full-bleed scene masked into the canvas, no caption. The scenes are
  moving to real photos the owner finds, one industry at a time (owner, 2026-10-12: the
  generated ones read as generic and fake; a second generated round was rejected too).
  Construction, Industrial & Logistics is the first: a steel-frame build in downtown
  Colorado Springs on a winter day, the contractor's name on the elevator core removed,
  framed at `50% 35%` so the crane and roofline show (each image can set its own `position`
  in `industries.ts`; default `50% 60%`). Government & Defense (renamed from Government & Military,
  owner 2026-10-16: federal agencies, military installations, and defense contractors, pitched
  like CenCore's defense page without its clearance claims): radomes behind a barbed-wire fence on a
  Space Force base in Colorado (DVIDS 7084760), strip at `50% 90%` (whole radomes, the mountains, the
  fence line), Home's card on the left radome behind the fence (`0% 50%`, 1.35x toward `22% 88%`; on desktop `29% 50%`, about
  three-fifths of the left radome showing, owner 2026-10-18, through the card's `desktopPosition`).
  The golden-hour base photo before it (and its cloud-free edit) is in images-unused. Airport & Transportation:
  Denver International's terminal and hotel at sunset with a jet climbing out (owner,
  2026-10-12, chosen back over a blue-hour roadway photo, kept graded and plain in
  images-unused), strip at `50% 96%` so the terminal rides above the bottom fade; phones zoom
  1.6x toward the right end and the jet (`mobile` in `industries.ts`: position, zoom, origin). Critical & High-Liability Sites: a data center campus under snowy peaks
  (owner, 2026-10-12, over a server-aisle photo kept in images-unused), strip at `50% 80%` on
  the building; phones and Home's card show the peaks too.
  Commercial & Retail (owner, 2026-10-16): the Denver Pavilions sign on 16th Street, its letters
  in rust with a glass tower behind (Unsplash, Benigno Hoyuela), strip at `50% 50%` on the D and the
  tower; phones show the whole word. The Coyote Ugly signs (on the wall and over the door) were
  removed with a masked edit, only the two patches put back (owner, 2026-10-16); the original is
  kept beside it. Institutional & Community (owner, 2026-10-16): apartment
  buildings at blue hour, balconies and warm lit windows (Unsplash, Getty Images), strip at `50% 72%`
  so the lit windows sit above the fade. All six industries now use real photos. "What is at stake." (headline left, prose
  right), "What we deliver." (role routes), "Why Ares here." (spec sheet), the ask,
  questions, "Other industries.".
- **Questions:** the heading left (sticky on desktop) and native details on hairlines
  right, a + that folds into a minus (220ms). One open at a time (owner, 2026-10-16), the open one closing as another opens;
  the answer opens and shuts on the site's fold motion (Motion, "Folds"; owner, 2026-11-27; was a
  260ms ease open and 200ms shut); native details without JS, a snap under reduced motion. FAQPage JSON-LD in the body.
- **Ask strip:** one plain line (Inter Tight 500, 22 to 30px), the quote button and the
  call link, on a hairline-strong rule. Beside each other from 768px (pass 2, 2026-12-05; was desktop
  only): on tablets the line takes the room the button and call link leave on their one row.
- **Routes:** ruled links, a title (Inter Tight 600, 20 to 24px) and a line, three across
  from 768px, arrows nudge on hover.
  On tablets from 768px the columns follow the count (pass 2, 2026-12-05; the first pass set two across
  to 899, which left a fifth route alone): three across for three, five, or six, two across for two or
  four. Headline over prose (`.ds-mk-split`: "What is at stake", "Security in <city>", "How it works at
  your site", "Why Ares here") is side by side from 768px (pass 2, 2026-12-05; was desktop only), the
  headline in columns 1 to 5 and the prose or sheet in 7 to 12; from 600 to 767 stacked, the prose in a
  34em column and a full-width sheet's label beside its value.
- **Insights:** redesigned 2026-11-19 as "The Reading Room" (Components, "Insights", above). Until
  then: the index as ruled rows (title, summary, category and date in a right column on desktop);
  articles in one 46rem reading column with Sources, Related, the questions, and more insights.
- **Jobs by city (`/careers/<city>`):** open roles on hairlines with Apply (email with the
  role and city), licensing handled, why people stay (two by two) with the Indeed rating, the shared
  questions block (owner, 2026-12-05: "Do I need a license to work security in <city>?" and the state
  question, from the licensing article, with FAQPage), other cities. Tablets (2026-12-05, second pass; class `ds-cj`): the licensing note follows the roles on
  the tight beat, "Why people stay" keeps the full beat, and the other cities close on the tight beat (every
  section had the same full beat, so the page read as evenly spaced boxes).
- **Quote form:** "About the post" adds square chips (40px, 2px corners, ink when chosen;
  never pills) for location, officers on post, schedule, and start, and selects for site
  type and how they heard. Prefilled from `?service=` and `?industry=`.
- **Services:** "By role, or by industry." (the index) after the divisions. "A security program,
  not a headcount." was folded away (owner, 2026-10-15: it repeated the four stages; tagged
  `services-program-option`): its post orders and SOPs went into stage 02, training on the post
  into 03, and leadership on the first shift and the audit logs into 04. Two parts stood on their
  own after the stages; since 2026-10-16 only the relief schedule does:
  - **04 The relief schedule** (owner, 2026-10-15; was "The relief roster"): a contained panel (the prime contractors panel's surface, 4px
    corners, 48px padding on desktop; since 2026-10-18 (owner) its redone surface: black, the lit glass edge, a brighter top line and
    a faint inner rim, without the rust light) with "The relief schedule." (display-md), its paragraph, and
    the proof beside the green status light ("Fewer than 1% of shifts missed since 2021", mono) in
    columns 1 to 5, and a small week of shifts in columns 7 to 12 (stacked on phones): Mon to Sun
    in mono over Day, Swing, and Night rows of small hairline tiles with a dot each, an On-call
    row of hatched slots a little apart (rust edge and hatch since 2026-10-18, owner), and a status line in mono under a hairline. One quiet
    moment once the whole week is on screen below the nav (owner, 2026-10-18; was 55% of it) (an example week, labeled as one for screen readers): the
    week fills in cell by cell (28ms apart), Thursday night's dot turns red (#e5534b; owner,
    2026-10-15, was amber) ("Thursday night: officer out", held 2.4s), the on-call slot beneath it
    lights green and a hairline rises into the shift (1560ms), and 1.8s later the shift turns green
    (from the call-out on, three times the first pace so it can be read; owner, 2026-10-15), "Covered
    the same shift from this week's on-call schedule" (owner). Once, then it holds; the finished week is the default (prerendered, no JS,
    reduced motion, or already on screen). The green is the Capability page's status green; the
    red is used only here.
  - **Trained on your systems** (folded into stage 03 Guard training, owner 2026-10-16; the
    section is tagged `services-systems-option`): the stage's line now ends on "the systems already
    there", and the six systems follow it as square tags with their authored icons (2px corners,
    hairline-strong edge, 14px, the icon in ink muted), wrapping. Below 1024px, in the swipe row,
    short names on smaller tags (13px, 30px tall: Card readers, CCTV, Visitor software, Radios,
    Gates and docks, Alarms) so the six take three rows, not six (owner, 2026-10-16). (Was its own
    section: headline and lead left, the tags two by two right.)
  The dock counts five sections (Services, Industries, Process, Relief schedule, Areas).

### Mobile breaks (below 1024px unless noted)
- **Swipe rows** (About Staffing and People, Capability Why Ares; scroll snap, 84% slides
  so the next one peeks) with a hairline progress bar that fills as the row scrolls.
- **Ledger groups fold** (at every width since 2026-10-05, owner request; first built
  for phones) behind tappable rows showing the group name, the entry count, and a
  chevron. The four key identifiers stay visible above them.
- **The figure** is set at 22vw on phones.
- **The pull quote sits right** (flush to the right edge, right-aligned), echoing the
  desktop layout where it lives in the right-hand columns. **The hero's proof row** is two
  by two (with the "current" option, the GSA line is centered instead).

### Header
- **Panel nav (owner, 2026-10-13; live), edge to edge:** the bar runs across the whole top at
  the old bar's height (`--ds-header`), square, one hairline along its foot, content aligned
  with the page container; on phones the open list covers the screen. The floating card
  described next stays at `?nav=float`.
- **Panel nav (owner, 2026-10-13; live).** From a 21st.dev "navbar2" the owner chose, rebuilt
  for the site (React Router, CSS motion, the site's own icons, 2px and 4px corners, no
  language switcher or sign-in). A floating dark-glass card (canvas at 72% over a 24px blur,
  90% when open, the site's glass edge as a masked ring), 60px tall on phones and 68px on
  desktop, inside the same `--ds-header` height (64px and 72px since 2026-10-13, owner). The lockup is the footer's scaled down: the
  mark, a 1px divider at ink 50% a little taller than it, and the wordmark nearly its height
  (owner, 2026-10-13). Desktop: the lockup, then
  Services, Industries, and Company as menu buttons (on hover and when open a band of 48% black the bar's full height that fades out toward its top and bottom; owner, 2026-11-13, was a 2px-cornered black box, before that a lighter tint) and
  Capability Statement as a link, held in a centered column so they never shift when the
  context button at the right changes length; no phone number on desktop (owner). A
  menu grows the card downward (grid rows, 350ms): a 288px real photo with a mono caption beneath on the
  left (owner, 2026-10-19; was on the right), 96px from the links, then two columns of large Inter Tight links under a small
  faint label, and a row of
  footer links under a hairline (Company adds LinkedIn, Google, and Indeed). In Services and
  Industries the footer holds the overview links (All services and how a post starts, Teaming;
  All industries and how a post starts), drawn with weight: ink, 16px / 500, a brighter
  underline (owner, 2026-10-13). Each photo sets its own framing: the patrol cars just below
  center (50% 90%), the Space Force base zoomed 1.6 toward the radomes on the left. In Industries the photo follows the
  link hovered or focused (owner, 2026-10-16): each industry's own page photo, crossfading in 220ms
  and holding until the menu closes, each with a one-line caption (Space Force base, data center in
  view of the Rockies, downtown Colorado Springs build, Denver International, Denver Pavilions, an
  apartment community in Colorado; the data center and apartment lines are the owner's).
  Services and Company keep one photo. Phones: lockup,
  handset, and a two-line menu button that turns to an X; the card opens into a list with the
  three menus as accordions (Services opens on "All services and how a post starts" and Teaming, Industries on "All industries and how a post starts" (also to /services), each then a divider and the six; Company lists its links, no city links; owner 2026-10-13), then a solid strip pinned to the bottom of the open menu so it stays on screen while the list scrolls: the phone (mono) with LinkedIn, Google, and Indeed as small monochrome marks on the right, the email, and the main button. No PDF button in the phone menu (owner, 2026-10-13). Company lists its links only. Closing the menu resets every section to folded. Since 2026-10-15 (owner, after gigaenergy.com's
  phone menu) the open sections carry photos: Services lists the six with a 56px real Ares photo
  beside each (the officer at the range for Armed, the officer with the badge for Unarmed, the
  officer portrait for Access Control, the Space Force base for Restricted-Area Escort, the patrol cars for
  Mobile Patrol, the team at the range for Relief & Surge), its name, and its tags in mono;
  Industries is a row of photo cards (the industry pages' photos, 16:10, 72% wide so the next one
  peeks) that swipes sideways, with the name and short line. The plain lists stay at ?mnav=list.
  Since later on 2026-10-15 (owner, a hybrid with yucca.co.za) the phone menu is pages that slide
  over: the main page lists Services, Industries, Service Areas (straight to /locations; owner, 2026-11-22), Company, and Capability Statement as large links
  (Inter Tight 600 20px, was 25; each page's title the same 20px) with arrows; tapping one slides the list a quarter to the left and dims it
  while that section's page slides in over it from the right (460ms, the drawer curve), with a bar holding
  Back (focused) on the left and the section's name on the right (owner, 2026-10-15), its content
  coming up in turn. Services and Industries keep the
  photo list and the swipe row; Company is four photo tiles, in this order (owner, 2026-11-20): About Ares with Pikes Peak,
  Insights with the owner's LinkedIn banner (`/images/nav/insights.png`), Capability Statement with
  Denver at sunset, Careers with the two officers from the Home careers band; 90px (thinner, owner 2026-10-26; was 104), 4px corners, a dark
  wash from the foot). Teaming and Request a Quote aren't repeated there on phones: Teaming is on the
  Services page and the quote button is always pinned at the foot (owner, 2026-10-15). The pages reset to the main one when the menu closes. While a page scrolls, the logo bar stays at the top and the Back bar
  just under it, both solid, the content scrolling behind them (owner, 2026-10-15). The photo accordions stay at
  ?mnav=accordion. The menu button is three bars (the top one long) that slide off to the right one
  after another, then an X that draws in stroke by stroke; the reverse on close. The strip with the phone, email, and Request a Quote
  always sits on the bottom of the screen while the menu is open, however short the list (owner,
  2026-10-15): the open card is a column whose menu part grows to fill it.
  Tablets (600px up to the desktop forms; owner decision C, 2026-12-05): the same menu opens as a side
  sheet 440px wide on the right, hung from the black bar's hairline to the foot of the screen, over the
  page under the site's dark glass (the page blurred 22px with its color lifted under 50% black; owner,
  2026-12-05, was a flat 56% black dim), with the same pages that slide and the strip pinned at its foot; it slides
  in from the right (440ms, the drawer curve) and out (340ms). Escape, the X, a tap on the dimmed page,
  and a page change close it; while open the page is inert, the focus goes to the first link, and it
  returns to the menu button on close. Phones keep the full-screen menu. The sheet is as tall as its
  tallest page (Services), the strip under it and the dimmed page below it, and holds that height on every
  page, so it never grows or shrinks between menus (owner, 2026-12-05; pass 2 had sized it to the page
  showing on tablets 900px and taller, since hung to the foot the five links sat over 700 to 850px of
  empty sheet). Only where that page wouldn't fit under the bar (a Fold either way, a short window;
  measured on open and on resize) does the sheet run to the foot of the screen, each page as tall as
  itself, so a long page scrolls and a short one doesn't scroll into empty sheet.
  Home on desktop (owner, 2026-10-23): the nav's Request a Quote waits until the wordmark folds in at
  01 (the hero carries its own), or a menu opens. It comes out of a line, the mirror of the wordmark
  going into the mark: a hairline draws in at its right edge, the button opens out of it to the left,
  and the line goes; on the way back up the button folds into the line and the line goes.
  On phones and desktop, once the reader reaches the page's sections (when the running head
  would slide out; on desktop the rail shows instead), the divider folds away and the wordmark
  slides left into the mark (shrinking, fading, clipped behind it), and the mark grows (to about
  33px on phones, 39px on desktop) and stays that size; all of it slides back out on the way up or when a menu opens. Pages
  without a running head do this past 80% of the first screen. Reduced motion: a short fade
  only. (Owner, 2026-10-13.) On desktop, hovering the lockup grows it from its left edge (220ms), so it
  reads as the link home: 1.04 with the wordmark showing, 1.07 for the mark alone once folded (owner,
  2026-10-19); none under reduced motion.
  The bar holds the section the page is in as if pressed (owner, 2026-12-22): Services for the service pages,
  Industries for the industry pages, Company for About, Insights, Careers, Service Areas, Teaming, and the
  quote form, and Capability Statement for its own; none on Home or the policies. The word white, the pressed
  band, and a 2px rust tick under the word on the bar's hairline (the band can't show on a black page). With
  another menu open the band moves to that one and the tick stays.
  The phone and tablet menu's main list has the same tick under the current section's word (owner,
  2026-12-22), except that Service Areas is marked on its own row there. The phone menu's Company page has a
  fifth tile, Teaming, between Capability Statement and Careers, with the Space Force base from the air off the
  Teaming page (owner, 2026-12-22; earlier mentions of four tiles predate it).
  The profiles (LinkedIn, Google, Indeed; `components/profiles.tsx`) carry their small monochrome mark beside
  the name, in place of the external arrow, in the desktop menus and the footer (owner, 2026-12-22); the
  phone menu's strip keeps the marks alone.
  The Industries menu has no link to the Services page (owner, 2026-12-22: it lit Services, whose menu has
  it; earlier mentions of "All industries & how a post starts" predate this); its foot is Company's, All
  service areas and the profiles. On phones the industries' page opens straight on its photo row.
  The desktop Company menu's Ares column reads About, Insights, Careers (owner, 2026-11-20).
  Desktop menus since 2026-10-15 (owner): the overview links (All services and how a post starts,
  Teaming; All industries and how a post starts) sit in a row above the columns, under a hairline,
  in Inter Tight 600 22px white, the menu links' size, with an 18px down-right arrow drawn like the
  site's arrows (turning rust on hover, owner 2026-10-19), no underline (owner, 2026-10-16; were 17px with a small arrow; they were the footer
  row before that). "&" in their names: "All services & how a post starts", "Teaming &
  subcontracting", "All industries & how a post starts" (the services link was just "All services" for part of
  2026-12-22, then back to the longer name, owner: Google's sitelinks take their names from page titles, not menu
  text; the industries link is gone). On the phone pages they are 20px rows with
  the 18px arrow at the right, like the main list, no underline (were 16px, underlined), with a
  hairline between them. On desktop the row is two columns like the menu's, so Teaming sits over the
  right-hand links (owner, 2026-10-16). The menu links have no underline: on hover the text slides 24px right and a rust → comes
  in on its left (260ms; rust since 2026-10-19, owner), sliding back out after; the current page holds that state, and so does
  the page it sits under (Insights on an article, Careers on a city's jobs page; owner, 2026-12-22). The desktop
  bar's items carry no + (owner, 2026-11-13; it was a + that turned into a -) and no rules between
  them (tried the same day and removed); 48px between the words (was 36). Each menu's caption slot holds
  two lines, every caption stacked in it, so a longer caption never grows the menu and all three open
  to one height (owner, 2026-11-13).
  While a desktop menu is open, a frosted glass covers the page under the nav (after Figma's
  Glass: a 22px blur with the color lifted, a pale white frost over 12% black, a sheen from the top,
  and a fine grain), fading in and out with the menu (320ms); clicks pass through it.
  Not on phones, where the menu already covers the screen (owner, 2026-10-15).
  On desktop the menus open on hover (a 90ms delay, then moving between items swaps at once;
  leaving the card closes after 40ms and the panel folds away in 200ms; hovering Capability
  Statement closes it; owner, 2026-10-13); click keeps it open with a mouse and toggles for
  keyboards and touch. Closes on Escape, a click outside, or a page change. `src/components/NavPanel.tsx`. The
  previous nav (below) stays at `?nav=classic`.
- Modeled on the v08 nav (tag `home-v08-framer-flow-final`, owner request 2026-10-04).
- Fixed, 84px desktop / 68px mobile (owner, 2026-10-08: 8px slimmer; were 92 / 76). Transparent over the page at the top (the hero photo
  runs up behind it, darkened at the top edge); once the page scrolls, a frosted black
  glass bar fades in (200ms): as dark as the Home hero's glass strip (canvas 72% to 48%
  left to right over a 24px blur; owner, 2026-10-08, was a flat 55% over 20px), with a faint
  white hairline.
  The mobile running head under it is flat canvas. With the mobile menu open the bar is solid.
  Owner request (2026-10-04); with the footer's closing band and the Services opening
  (2026-10-06), the only glass outside the Services cards.
- Desktop: a three-column grid. The Ares mark alone on the left (46px, white; was 52px), the links
  centered (About, Services, Careers, Insights, Capability Statement since 2026-10-10:
  no Home link, the mark goes home; Inter 15px / 400 (14px below 1024px), white,
  with a 1px underline that draws in on hover and stays under the current page), and a
  primary button (2px corners) with an arrow on the right, naming the next step for the page (design review, owner 2026-10-13): "Talk teaming" on /teaming and the Capability Statement (to the quote form's teaming option), "Apply" on Careers and the city job pages (to #apply), "Request a Quote" everywhere else; the phone menu's button matches. No phone number in the bar.
- **Services panel** (desktop, owner 2026-10-10): a chevron beside Services (and hovering)
  opens a solid canvas panel (hairline-strong edge, 4px corners, 600px) under the bar with
  first a row with "All services and how a post starts →" and "Teaming and subcontracting →"
  (15px / 500, set apart with space above and below; owner, 2026-10-10; 660px wide so both
  stay on one line), then the six services and the six industries in their fixed
  orders on hairline rows. Closes on Escape, a click outside, or a page change.
- Mobile: the mark (38px; was 44px), the phone icon (a call link, 44px target), and a
  three-line menu icon that turns into an X. The phone menu has a quiet "Teaming and
  subcontracting →" line under the links (phones have no Services panel). The menu is a
  solid canvas sheet over the whole screen (the bar's area included, a hairline where the
  bar ends) with 20px links on hairline rows, the phone and email, and the primary button.
  It grows out of the hamburger as a circle (300ms, drawer curve) and draws back into it
  (260ms, accelerating); the links ease in just behind it, 28ms apart, from 0.3 opacity
  and 10px (owner, 2026-10-09). Instant under reduced motion.

### Footer
Redesigned 2026-10-06, restored 2026-10-08 (owner, after trying Ada's and Pally's
footers; Mobbin: Retool's ruled columns, Railway's wordmark under
glass, Windsurf's beams, Opacity's light). A bigger footer with no quote button (the nav
and each page's close carry it). Same canvas, no top rule, a `beat` above it.
- **Top:** the Ares lockup (the mark at 52px, a 60px rule at ink 50%, and the ARES /
  SECURITY text logo at 44px, 28px apart; owner's reference), the company line set large
  under it (Inter Tight 500, 26 to 36px, ink, balanced, about 24ch) in 7 columns; on the
  right (3 columns, bottom-aligned) the phone and email in mono at 15px (small: the close
  above carries the phone large), then the profiles as quiet external links: LinkedIn,
  Google (Business), Indeed. These are the only social profiles. Phones: stacked. Tablets from 768px
  (pass 2, 2026-12-05; stacked before, the right half empty): the same two columns, the reach in 8 to 12.
- **Columns** (Retool): each opens on a 1px vertical hairline (hairline strong), a mono
  uppercase label in ink faint (plain text tied to its list, not a heading; design review, owner 2026-10-13), links in Inter 18px ink (16px on phones). Company (About
  Us, Services, Insights, Capability Statement, Teaming, Careers; Insights and Careers swapped, owner
  2026-11-22); Service areas; Contracting as label and
  mono value, matching the email signature (copy audit, 2026-10-10): GSA MAS 47QSMS25D009Q
  linking to eLibrary, UEI, CAGE, SBA WOSB, WBENC, Denver M/WBE and SBE, B2G vendor
  21353671 (labels in a 6.5em column); Registration as a
  live status: the green light (#7cb85f) and "Active on SAM.gov", "Through March 26,
  2027", and a Verify route. Four columns on desktop; an even 2x2 on phones, the
  identifiers stacked label over value.
- Then the certification marks (GSA, SBA, Women Owned, WBENC, Denver Economic Development &
  Opportunity; on phones, owner 2026-10-23: GSA on its own band across the top between two hairlines,
  the same height as each row below, then a 2x2 cross of SBA, Denver, Women Owned, WBENC, Denver a touch
  smaller) and the thin vertical lines between them spread across the footer's full
  width (owner, 2026-10-19; was up to 980px) with every gap the same, each line midway, and GSA starting on the footer's left
  text edge (owner, 2026-10-10; the lines are hidden list items so the spacing can do
  this). Marks 26px tall below 1024px (22px from 700 to 899px, owner 2026-10-19). Phones (below 700px): a 2x2 cross with the fifth mark
  centered across the bottom. Contracting labels are uppercase like GSA MAS: DENVER,
  B2G VID.
  Since 2026-12-05 the cross is for phones only (below 600px): from 600 to 699px the row of five with
  19px marks, and the identifiers keep label and value on one line from 600 (was 640).
- **The closing stage** (owner request: "aurora or gradient or opacity or glass"): the ARES
  letters of the text logo across the full container (only the letters, not SECURITY),
  over a slow rust and amber light rising from the bottom edge (soft radial glows, a
  white-hot core, and a faint conic fan of beams, all blurred, drifting side to side over
  17 to 22s; still under reduced motion). The letters are lit from below: ink at the top
  warming to amber (#f1c49a to #e2925a) at the foot (a black-to-rust version was tried
  and dropped, owner 2026-10-08). Their lower third sinks under a band
  of dark glass (canvas at 55% over a 22px blur, a white/10% top edge) that holds the
  legal row (mono 12px in a light grey, #c4c8ce): copyright, "Colorado Springs,
  Colorado", Privacy, Terms, Accessibility. Static, no pointer tracking (a pointer-led wordmark light was tried and removed,
  2026-10-05). The large "Get to know Ares" index was removed earlier (2026-10-04).
- Tried and replaced on 2026-10-08: the aurora band without the letters, Ada's split
  lower half with a large lockup, and Pally's rippled band with ghosted letters.

## Motion

Few, fast, and crisp. Four to six moments per page.

- **Easing:** `cubic-bezier(0.2, 0.8, 0.2, 1)` for state changes and feedback; `linear`
  for anything driven by scroll position.
- **Durations:** press 140ms; hover and rail state 180ms; menu open 220ms (close 160ms).
  No UI transition above 300ms.
- **Scroll-driven effects** use CSS `animation-timeline: view()` / `scroll()` inside
  `@supports (animation-timeline: view())`. The default, unsupported, and
  `prefers-reduced-motion: reduce` states are static and fully visible.
- **Text is never hidden.** Scroll effects may move or dim text, but never below AA
  contrast: body copy dims no lower than 0.8 opacity (the hard floor for any text is 0.62). Opacity entrances from 0 are not allowed.
- **Home is the exception (owner, 2026-10-20):** one continuous, choreographed scroll on the
  scroll engine (Components, "Home"). There the four-to-six-moments rule, the 300ms limit for
  scroll-linked and entrance motion (UI feedback keeps it), and "no entrance from opacity 0" are
  lifted, but only where motion runs: the resolved page (prerender, no JavaScript, reduced motion,
  automated browsers) shows every section whole. No bounce or elastic easing there either.
- **Allowed moments on the earlier Services page (2026-10-05; the live page runs on Home's engine,
  Components, "Services page"):** the opening band drifts as it leaves;
  the stage bars draw along the axis; the Denver photo settles inside its frame. The
  division cards open with a FLIP on the real cards (320ms, drawer curve
  `cubic-bezier(0.32, 0.72, 0, 1)`): every card glides from where it was to where it is;
  a card that grows opens out of its old size with a clip-path (never a scale, so text
  never stretches), the opening one riding above the others. The cards stay in the page, under the fixed nav, so the nav keeps its glass.
  The + rotates into an x (220ms). Under reduced motion it opens instantly. Plus the index and city
  arrow nudges.
- **Added for mobile pacing (2026-10-04):** the credential strip's slow loop (removed with the
  Dossier Home, 2026-10-20), a single soft pulse ring on the HQ dot, I-25 drawing itself as the map enters, and the swipe
  row's progress bar. The two loops are ambient and stop under reduced motion.
- **Position indicators** (the rail fill, the running-head progress line, and the swipe
  row's bar) are tied
  to scroll position and stay on under reduced motion; they move only as fast as the
  reader scrolls.
- Photographs dissolve into the canvas with CSS masks, never with overlay gradients that
  leave a visible edge.
- Hover motion is gated behind `(hover: hover) and (pointer: fine)`.
- **Folds** (owner, 2026-11-27; `src/lib/disclosure.ts`, `components/Fold.tsx`): every fold on
  the site opens and shuts the same way: the quote form's "Add details", the questions blocks, the
  Insights "On this page" fold, the Service Areas regions on phones, and the Capability Statement
  phone bar's index (the nav menus keep their own motion; native selects can't be animated). The
  height moves on a spring tuned never to overshoot, landing in about 360ms opening and 290ms
  shutting (an owner exception to the 300ms limit), and a click mid-way turns it around with the
  speed it has; while it moves the panel's lower edge is a 48px fade; its contents follow the
  opening 35ms apart, each settling 6px down out of a 5px blur and 0.62 opacity, and dim and
  soften back as it shuts; a 1px line of rust light runs along the fold's rule (class
  `ds-fold-line`), left to right as it opens, no glow, and none as it shuts (owner, 2026-12-02: it ran
  right to left); the tapped row rides up with
  any fold shutting above it (one open at a time), with no scrolling against it, and if it would
  still land low on the screen (its foot below 70% of the window) one glide brings it up to a third
  of the way down; if the fold above would carry it up under the nav (that fold mostly off screen),
  the row holds its place and the fold shuts out of sight. The page only ever moves one way (owner,
  2026-11-29: tapping a region low under an open one bounced the page; it had held the row against
  the fold shutting above while also nudging it, and the corrections went back and forth). Double clicks never select a fold's text. Native details without JS; a
  snap under reduced motion.
- **In-page links glide** (owner, 2026-10-09): every same-page "#" link (the section rails,
  the policies' table of contents, "See open roles", the skip link) smooth-scrolls and lands
  the section's first line of content 32px under the nav (24px under the running head on
  phones), on every page; links from other pages (e.g. /services#industrial) land the same
  way. `src/lib/scrollToSection.ts`; instant under reduced motion.
- **Where a page starts** (owner, 2026-11-22; `src/components/ScrollToTop.tsx`): a link opens the
  next page at the top (or its anchor); Back and Forward return to where the reader left that page,
  kept per history entry in sessionStorage and retried while Home's and Services' pins grow the page
  (up to 1.5s, given up the moment the reader scrolls); coming back mid-page to Home or Services, their
  scroll scenes build all at once and jump straight to the reader's place (no trailing through the steps
  between), the page held hidden for that moment, about 0.15s (owner, 2026-12-02: back from a service
  page the industries scene flashed through other industries; `lib/restoring.ts`); a link that changes only the query (the
  Insights topics) keeps the place. The first load is left alone, so a reader who scrolls before the
  script runs is no longer sent back to the top; the browser's own restoring is off, so a reload still
  starts at the top.
- **Page changes** (owner, 2026-12-22, after dapper.agency; `src/lib/pageCurtain.ts`): two transitions, at
  every width, from the page, the menus, and the footer.
  **Between main pages, the full one** (about 2.1s): a wave of rust light with
  black behind it rises over the page (720ms); the Ares mark comes together in the middle (the ring grows in,
  the arc swings round it into place); with nothing moving, the page changes (drawing it stalls the browser
  for 30 to 90ms); once the new page has settled and its first photo is in, the mark undoes itself in one cut
  (the arc trims to its foot, then the ring carries on from there; 560ms) and the plain black slides up off
  the page (400 to 1080ms).
  **Inside a section, a quick fade** (about 0.45s): down to black (150ms), the next page, up (260ms), under the
  nav, which stays put (over it when a menu is open). It plays for a link to any service, industry, city,
  article, city jobs, or policy page, from anywhere, and from one of those to the quote form. Back up to a main
  page, its own included, is the full one (owner, 2026-12-22). `insideSection()` holds the rule.
  A page's own opening waits for either ("almost like a reveal"; `src/lib/reveal.ts`, `onReveal()`); Home and
  Services, which open out of black, start sooner. An owner exception to the 300ms limit and to "no entrance
  from opacity 0". Not on the first load, a link to the same page, or a change of the query alone; nothing
  under reduced motion. Back and Forward get the soft CSS fade (opacity 0.35 to 1, 260ms). Thirty other
  forms of the full one were compared and removed the same day (tag `page-transition-options-archive`).
  Until then: a View Transition crossfade on phones and tablets, that CSS fade on desktop.
  **The phone menu's own close** (the X, Escape; its links go behind the panel since 2026-12-22): until then the page changed behind the menu, and
  the menu, still on the page that was tapped, is drawn back up into the hairline under the logo
  bar (340ms, the drawer curve, transform only; owner, 2026-11-29, "into the line"). The menu lives
  only below the logo bar's hairline, clipped there, so nothing passes behind the bar. The bar is
  solid black while the menu is open, so it matches the menu on any page (owner, 2026-11-29: glass
  over a light hero beside the black menu looked odd): it eases from the resting glass to black as
  the menu unfolds (260ms), holds black while the menu folds into the line, then eases back to the
  glass slowly and evenly (520ms, from 240ms; owner, 2026-11-29: 240ms read as snappy) once the menu is gone; taps reach the page meanwhile. While the menu is open
  and closing, the bar's hairline is drawn inside the bar, over its own background, as the resting
  bar's bottom border is, so the line doesn't change at the handoff (owner, 2026-11-29: drawn below
  the bar over the bare page it read brighter and dropped at the end of the ease). The open menu runs to the screen's last row of pixels (the
  nav's bottom border is dropped while it is open; it let the page show through there). A line of rust light
  runs along the hairline as the menu opens (not as it shuts, owner 2026-12-02), like the site's folds. Opening is the reverse:
  the menu unfolds down out of the line (440ms) at full height; the strip pinned to its foot (the
  phone, the email, Request a Quote) waits until it is down, then rises from the bottom edge (380ms,
  from 300ms), and fades as it drops when it closes (140ms). The menu part scrolls on its own under
  the line, the Back row held at its top. The X and Escape close it the same way, and it reopens on
  the main list. (Tried and dropped the same day: a dissolve, which put the menu's text over the
  page's; a sheet rolling up behind the bar, which showed the bar going from black to see-through;
  the bar was solid black while open before that, and the menu threw itself back to its main list,
  then collapsed into the bar with a jump. The glass bar over the open menu, "into the line"
  alone, was tried the same day; the solid bar was added to it.) Between the policy pages (/privacy,
  /terms, /accessibility) on phones and tablets, no transition at all (owner, 2026-10-09). A link to the page already open closes
  the menu and scrolls to the top. Not on the first load; nothing under reduced motion.
  `src/components/SmoothAnchors.tsx`.

## Do's and Don'ts

**Do**
- Keep every fact exact: GSA MAS 47QSMS25D009Q, SIN 561612, UEI XQXDN6E33SF4, CAGE 9KL18,
  NAICS 561612, WOSB250470, WBE2303571, founded 2021 in Colorado Springs, 719-696-3966,
  contact@aressecurity.co.
- Pair every proof element with a way to verify it.
- Every `<img>` gets a short, true description of the photo in `alt` (under about 8 words; no "click",
  no keywords); empty `alt=""` only with `data-decorative`, since Bing reports an empty alt as missing
  (2026-11-20). `check:seo` errors on a missing alt and warns on an empty one.
- Write plain, natural copy. No em-dashes, no slogans, no stacked adjectives.
- "&" in names, "and" in sentences (owner, 2026-10-16). Use "&" in the names of the six services,
  the six industries, and named offerings ("Teaming & subcontracting"), and in the nav, button, and
  link labels that point to them ("All services & how a post starts"). Keep "and" in headlines,
  leads, body copy, FAQ answers, and descriptive lists ("Apartments and HOAs"), and keep official
  names as issued ("Merchant patrol and security license").
- Use real Ares and Colorado photography. Patrol-vehicle photos on Home only in Quality (owner, 2026-10-06).
- Say "minority woman-owned". Veterans: veteran supervisors, a veteran NRA firearms
  instructor, veterans encouraged to apply. Never "veteran-led".
- Clearances (owner, 2026-10-06): Ares has no facility clearance (FCL) yet and cannot
  sponsor clearances. Keep copy general: never "cleared officers/roles" or
  "clearance-eligible". Lead with the restricted-area work instead: entry control for a
  experience: access control for restricted areas on military installations (plural, not
  named), alongside base security forces, on SOPs Ares writes. Succinct and client-facing,
  not a duty list. Only the
  Careers escort role states a clearance requirement.

**Never**
- **Card containers:** cards follow "Cards and glass" above; no other boxed or filled
  containers, and no tile grids of icons with captions.
- **Glass:** only over moving or photographic content (see "Cards and glass"); never as a
  card surface on the plain canvas.
- **Background bands:** no section fills or alternating light and dark strips; the canvas
  never changes.
- **Section dividers:** no rule, gradient line, or ornament between sections; space and
  the hand-off line do that work.
- **Italic accent words:** no italic or colored word inside a headline for emphasis.
- **Bracketed eyebrows:** no `[ LABEL ]`, no tracked uppercase kickers above headings.
- **Icon-circle grids:** no rows of icons in circles or squares with captions.
- **Uniform spacing:** no single repeated section padding; every gap is chosen.
- No pills anywhere, no gradient text, no glow shadows, no blue accent, no bounce or elastic
  easing, no entrance that starts from opacity 0.
- No invented statistics, clients, logos, quotes, staff counts, or response times.
