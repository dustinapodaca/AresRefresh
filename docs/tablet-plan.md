# Tablet overhaul plan (2026-12-05)

Owner, 2026-12-05: phones and desktops look great; tablet sizes and unfolded foldable phones look bad
(spacing, layouts; Home's hero text overlaps). Plan it, study the model sites, delegate.

Evidence (gitignored, in the main copy): `.playwright-mcp/tablet/<area>/FINDINGS.md` and the shots beside
them, for `home`, `services`, `company` (About, Capability, Careers, Contact, Teaming), `content` (Service
Areas, cities, Insights, role and industry pages, policies, 404, nav, footer) and `refs` (the model sites).
Sizes audited, touch, motion on: portrait 600x960, 690x830 (Galaxy Fold open), 768x1024 (iPad mini),
820x1180 (iPad Air), 1024x1366 (iPad Pro 12.9); landscape 830x690 (Fold), 1024x768, 1180x820.

## What the audit found, in one paragraph

Nothing scrolls sideways and nothing errors. The trouble is that the site has two forms, phone and desktop,
and tablets fall into whichever is nearest: 600-767 get the phone form stretched (cards 500px wide with
phone-sized type, photos 370px tall, rows with text in the left half); 768-1023 get the phone form with a
few 2-column grids (held scenes filling half a tall screen, a phone menu across a whole iPad, hero headlines
that jump down at 768); 1024x1366 portrait gets the desktop forms built for a landscape laptop (small
content floating in 300-600px of black). The hero headlines scale with width (12.2vw on Home) so they
leave a black band on tall tablets and overlap on short wide ones. A few page styles lose to the shared
container rules (maps stuck at 560px; the article width, fixed).

## What the model sites do (refs/FINDINGS.md)

Flora, Linear, Stripe, Gladia, Framer, Apple: headline sizes hold steady at tablet widths (about 40-64px,
4-8% of the width; Ares uses 12.2%) and step up once; the split is near 800, not 1024 (below it a widened
phone form, above it a trimmed desktop form); Apple uses three tiers and counts a 1024 portrait iPad as a
tablet; landscape tablets get desktop; portrait heroes either fill one screen as a centered stack or end
around 75% with the next section peeking; pinned scenes are dropped or shortened below ~820; cards two
across in portrait, three or four in landscape; text in a 380-560px column, extra width left empty.

## The system (decided once, used by every page)

Four ranges, named in CSS comments and DESIGN.md so every fix points at the same thing:

| Range | Who | Form |
|---|---|---|
| < 600 | phones | phone form, unchanged |
| 600-1023, portrait or square | Fold open, small Android tablets, iPad mini/Air portrait | **tablet form** (new) |
| 600-1023, landscape and short (height < ~760) | Fold and Pixel Fold sideways | tablet form with the short-height rules |
| 1024-1199 portrait (decision A) | iPad Pro 12.9, Surface portrait | tablet form, or desktop form with spacing fixed |
| >= 1024 landscape | iPads sideways, laptops, desktops | desktop form, unchanged (1024-1199 laptop fixes only) |

The tablet form, everywhere:
- **Type holds steady.** Display headlines get a tablet size that depends on both width and height (a
  `min()` of a vw size and an svh size), so no band on tall screens and no overlap on short ones; no jumps
  at 768. Body 17px, text in a column of about 560-640px.
- **Edges and measure.** Gutter 32-40px; text blocks capped near 60ch and left-aligned to the headline;
  extra width stays empty rather than stretching rows.
- **Two across.** Card sets, swipe rows that are short enough, link lists and stats go two across in
  portrait (three where the cards are small); swipe rows keep swiping only where there are more than
  about four large cards, and then show two cards at a time with the next peeking.
- **Held scenes fit the screen.** Every pinned or sticky scene sizes to the screen's height (svh) in the
  tablet form; anything waiting to appear doesn't hold empty room; on short landscape screens the scene
  shrinks or falls back to its stacked form.
- **Nav.** The phone menu on a tablet becomes a sheet of a set width (about 440px) from the right with
  the page dimmed behind it, the same pages-that-slide inside (decision C).

## Work batches

Done ahead of the plan (laptops, 1024-1199): `beedbe2` Services "What we staff" panels hold their examples;
`ad46b01` Insights articles one centered column below 1200.

1. **Foundations** (one person, first; everything else builds on it): the range names and media queries
   (a shared `custom-media`-style comment block and, where script needs them, one helper in
   `lib/`), the tablet display sizes and gutter tokens in `dossier.css`, the cascade fixes (Service Areas
   and city maps stuck at 560px), and the engine's split if decision A moves 1024-1199 portrait into the
   tablet form (`components/home/engine.tsx` matchMedia, the `(max-width: 1023px)` scenes in Home and
   Services).
2. **Home** (`components/home/*`): hero (overlap at 830x690, band on portrait tablets, orphan "shift.");
   01 Record (centered column, chunky diagram, 1024 portrait); 02 Industries deck (card and controls
   aligned, fits 830x690); Questions at 1024; Prime note at 1024; Coverage and Careers at 1024 portrait;
   Contact button width 600-767; phone menu.
3. **Services** (`components/svc/*`): the hero from 600 to 1023 (one tablet form instead of the
   in-between one; the canopy shows; fits 830x690); headline and close sizes without the 768 jump; four
   stages frame filling a tall tablet (no reserved room for the hidden card); "What we staff" 600-767 two
   across or sized to content; "The sites we protect" one set of controls; the desktop canvas at 1024
   portrait if it stays desktop.
4. **Company pages**: Careers "Why people stay" at 830x690 (photo capped by height); About "Who stands
   your post" in short landscape and on tall portrait, founder letter and timeline, "What we do
   differently" at 1024 portrait; Teaming and Careers 600-767 (partner photos, numbers, role rows); Contact
   photo band and map; Capability hero card at 768-1023.
5. **Templated pages**: Service Areas hub and city maps; Insights index and "More insights" two across
   from 600; industry page lead at 1024 portrait; route lists two across from 768 to 900 then three;
   desktop menu wraps at 1024; 404 at 1024x768; long measure on articles, city and policy text.
6. **Verify**: the full sweep at every size above plus 390x844, 1440x900 and 1920x1080 to prove phones and
   desktops didn't move; then the owner on a real iPad and a Fold if one is to hand.

## How the work is split

Batch 1 first, by the main session, committed. Then batches 2 to 5 run in parallel, each by its own agent
in its own git worktree on its own branch with its own dev server port (never the main copy, whose dev
server the owner uses), each committing small, phone- and desktop-neutral changes and returning
before/after shots. The main session reviews each by looking, merges them in order, runs batch 6, and asks
the owner before any deploy. Shared files (`dossier.css`, `home.css`, `engine.tsx`, `stickyPan.ts`)
belong to batch 1; the page batches only add to their own files, or to the shared files in a clearly
marked block, so the merges stay clean.

## Decisions for the owner

- **A. iPad Pro 12.9 and Surface held upright (1024-1199 wide, portrait):** tablet form (recommended;
  Apple treats it as a tablet, and the desktop scenes leave 300-600px of black there) or desktop form with
  the spacing fixed.
- **B. 600-767 (Fold open, small tablets):** a widened phone form with capped widths and two-across cards
  where they fit (recommended; Gladia and Flora) or the same tablet form as 768-1023.
- **C. The menu on tablets:** a right-hand sheet about 440px wide over the dimmed page (recommended) or the
  full-screen phone menu with its content capped and centered.
- **D. Home hero on tablets:** the headline sized to fill the screen above the lead as one centered stack
  (Gladia, Apple), or held to a fixed size with the hero ending around 75% and 01 peeking (Stripe).

## Owner's decisions (2026-12-05)

- A: 1024-1199 portrait gets the **tablet form**.
- B: 600-767 gets the **widened phone form** (wider edges, capped widths, two across where cards fit).
- C: the tablet menu is a **right-hand side sheet** about 440px wide over the dimmed page.
- D: Home's tablet hero is a **one-screen stack**: the headline sized to fill the room above the lead,
  buttons, and proof row, no black band.

## Second pass (owner, 2026-12-05, after a screen-by-screen layout review)

The first pass gave 768-1199 the phone forms widened: content parked in the left half, phone-sized type and
diagrams, held scenes filling ~45% of a tall screen, gaps stacking into 500-720px holes, and the two heroes
out of proportion (Home's headline 141-199px over a 16-18px lead; the Services towers window taking over the
screen). Owner: "a lot of black space and empty space", "components and layouts just way too big".

- E: from **768px** (iPad mini/Air/Pro upright, Fold sideways) the tablet pages use the **desktop
  compositions, fitted to the screen's width and height** (figure beside diagram, photo beside reasons,
  headline beside prose, ask line beside its actions, footer in two columns). 600-767 keeps the widened phone
  form. Phones and desktops unchanged.
- F: the heroes take **desktop proportions**: Home's headline around laptop size with a 20px lead, the stack
  centered; Services' towers in a capped window (~60% of the screen's height) between headline and lead.

Evidence: /private/tmp/claude-501/s/649060801901/scratchpad/layout-a1 and layout-a2 (frames per page and
size), the empty-space measure .playwright-mcp/tablet/empty.js.
