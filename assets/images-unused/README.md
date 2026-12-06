# Unused images

Moved out of `public/images/` on 2026-10-09 so they stop shipping with every deploy (about
9.6MB). Nothing on the site referenced them: old hero options, the retired client logos from
the old capability page, and superseded certification marks. Kept here in case one is
wanted again; move it back into `public/images/` to use it.

## services-hero/ (2026-12-06)

The Request a Quote hero options tried on 2026-12-05 (the wide Great Sand Dunes won and stays in
`assets/images-src/`), each with its uncropped `-original`: Colorado Springs with alpenglow on Pikes Peak
(also the Services opening option of 2026-10-12), Union Station at dusk (`union-station-denver`), by day
(the owner's photo), in falling snow, and down 17th Street (Josh Hild), and the tall Great Sand Dunes in the
owner's color edit. Also the two other Services opening options of 2026-10-12 (`denver-skyline-dusk`,
`denver-capitol-night`) and the generated towers the quote page had from 2026-10-08 (`nb-s1-towers.webp`).
Pikes Peak and Denver at night are still the sources of two share images (`scripts/og-images.mjs` reads them
here). To use one on the site again, move it back to `assets/images-src/services-hero/` and add it to
`PHOTOS` in `assets/tools/optimize-images.py`.
