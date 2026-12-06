#!/usr/bin/env python3
"""Responsive WebP variants for every photo and logo the pages show (2026-10-09).

The originals live in assets/images-src/ (not deployed). For each entry below, encode
WebP copies at a set of widths (never above the source) into public/images/opt/, from the
best original available (a full-size master when one exists), and write
src/lib/images.generated.ts, the manifest that `responsive()` in src/lib/responsive.ts
reads. The code keeps naming images by their old /images/... paths; those are keys into the
manifest, not files. To add or replace an image: put the original in assets/images-src/,
add an entry here, and run:

    python3 -I assets/tools/optimize-images.py            # from the repo root
    MASTERS=/path/to/.impeccable/gen python3 -I ...       # masters elsewhere

Needs cwebp and sips (macOS). A missing source stops the script.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys

ROOT = os.getcwd()
MASTERS = os.environ.get('MASTERS', os.path.join(ROOT, '.impeccable', 'gen'))
OUT_DIR = os.path.join(ROOT, 'public', 'images', 'opt')
MANIFEST = os.path.join(ROOT, 'src', 'lib', 'images.generated.ts')

PHOTO_WIDTHS = [480, 800, 1200, 1600, 2000, 2400]

# key: the path the code uses; source: the best original; q: WebP quality.
# Full-bleed photos with smooth skies get sharp YUV (it keeps gradients from banding).
PHOTOS = [
    {'key': '/images/hero6.jpg', 'source': 'assets/images-src/hero6.jpg', 'q': 80},
    # Home hero terrain stills (2026-10-18): frames of the live WebGL terrain, shown where it can't run.
    {'key': '/images/hero-topo/terrain-desktop.webp', 'source': 'assets/images-src/hero-topo/terrain-desktop.png', 'q': 80},
    {'key': '/images/hero-topo/terrain-phone.webp', 'source': 'assets/images-src/hero-topo/terrain-phone.png', 'q': 80},
    {'key': '/images/about-hero.jpg', 'source': 'assets/images-src/about-hero.jpg', 'q': 80},
    {'key': '/images/careers-hero.jpg', 'source': 'assets/images-src/careers-hero.jpg', 'q': 80},
    {'key': '/images/about-security.jpg', 'source': 'assets/images-src/about-security.jpg', 'q': 80},
    # The phone menu's Insights tile: the owner's LinkedIn banner (2026-10-15).
    {'key': '/images/nav/insights.png', 'source': 'assets/images-src/nav/insights-linkedin-banner.png', 'q': 82},
    {'key': '/images/about-banner.jpg', 'source': 'assets/images-src/about-banner.jpg', 'q': 80},
    # A noisy sunset under glass: q76 looks the same as q82 at a third less.
    # Services opening (owner, 2026-10-12): downtown Colorado Springs at dusk, Pikes Peak in
    # alpenglow (a stormy-day view of downtown was tried first, kept in images-unused).
    {'key': '/images/services-hero/colorado-springs.webp', 'source': 'assets/images-src/services-hero/colorado-springs-pikes-peak.jpg', 'q': 80},
    # The Request a Quote hero (owner, 2026-12-05): Denver's Union Station at dusk (Unsplash, Colin Lloyd),
    # a crop of the portrait original (union-station-denver-original.jpg), 3263x1800 from 2400px down, saved at 2400 wide.
    {'key': '/images/services-hero/union-station.webp', 'source': 'assets/images-src/services-hero/union-station-denver.jpg', 'q': 80},
    # Tried next for the Request a Quote hero (owner, 2026-12-05): Great Sand Dunes and the Sangre de Cristos
    # (Unsplash, Colin Lloyd; the owner's color edit, 2026-12-05), a crop of the portrait original (great-sand-dunes-original.jpg), 3536x2600
    # from 2150px down (peaks, dunes, and the grass under them), saved at 2400 wide.
    {'key': '/images/services-hero/great-sand-dunes.webp', 'source': 'assets/images-src/services-hero/great-sand-dunes.jpg', 'q': 80},
    # Tried next for the Request a Quote hero (owner, 2026-12-05): Union Station in late-afternoon light down
    # 17th Street, a crop of the owner's original (union-station-day-original.jpg), 5378x3780 from 1900px down,
    # saved at 2400 wide.
    {'key': '/images/services-hero/union-station-day.webp', 'source': 'assets/images-src/services-hero/union-station-day.jpg', 'q': 80},
    # Tried next for the Request a Quote hero (owner, 2026-12-05): Great Sand Dunes under the Sangre de Cristos,
    # wide (Unsplash, Colin Lloyd; the owner's color edit, 2026-12-05); zoomed in a little (owner, 2026-12-05): a 4750x3100 crop of the original
    # (great-sand-dunes-wide-original.jpg) from 355px in and 300px down, less sky and prairie, saved at 2400 wide.
    {'key': '/images/services-hero/great-sand-dunes-wide.webp', 'source': 'assets/images-src/services-hero/great-sand-dunes-wide.jpg', 'q': 80},
    # Tried next for the Request a Quote hero (owner, 2026-12-05): Union Station in falling snow (Unsplash, Colin
    # Lloyd), a crop of the portrait original (union-station-snow-original.jpg), 3715x3950 from 300px down, saved at 2400 wide; q 76 for the falling snow (noisy).
    {'key': '/images/services-hero/union-station-snow.webp', 'source': 'assets/images-src/services-hero/union-station-snow.jpg', 'q': 76},
    # Tried next for the Request a Quote hero (owner, 2026-12-05): Union Station at dusk down 17th Street from Blake
    # (Unsplash, Josh Hild), the top half of the original (union-station-17th-original.jpg), 4240x1560, saved at 2400 wide.
    {'key': '/images/services-hero/union-station-17th.webp', 'source': 'assets/images-src/services-hero/union-station-17th.jpg', 'q': 80},
    # Two more Services opening options for the owner to compare (2026-10-12, Unsplash: Jakob
    # Rosen, Kevin Bree): /services?photo=skyline|capitol.
    {'key': '/images/services-hero/denver-skyline-dusk.webp', 'source': 'assets/images-src/services-hero/denver-skyline-dusk.jpg', 'q': 80},
    {'key': '/images/services-hero/denver-capitol-night.webp', 'source': 'assets/images-src/services-hero/denver-capitol-night.jpg', 'q': 80},
    # Denver at sunset: the Services opening until 2026-10-12, now the Capability Statement hero.
    {'key': '/images/services-hero/denver-sunset.webp', 'source': 'assets/images-src/hero1.jpg', 'q': 76},
    {'key': '/images/services-hero/nb-s1-towers.webp', 'source': 'MASTERS/services-hero/s1-towers.jpg', 'q': 82, 'fallback': 'assets/images-src/services-hero/nb-s1-towers.webp'},
    # Careers, Why people stay, first photo: the team at the range, replaced 2026-10-09 (owner).
    {'key': '/images/careers-philosophy.jpg', 'source': 'assets/images-src/careers-philosophy.png', 'q': 82},
    {'key': '/images/careers-team.jpg', 'source': 'assets/images-src/careers-team.jpg', 'q': 80},
    # Two Ares patrol SUVs outside an apartment building (owner, 2026-10-12; the previous photo is
    # in images-unused). Arrived 1142 x 1378. The wrap's number read 719-686-3966 in the photo; the
    # 8 was replaced with the 9 copied from "3966" on the same line (pixels only, no AI;
    # 2026-10-12). The untouched photo is mission-vehicle.jpg beside it.
    {'key': '/images/mission-vehicle.jpg', 'source': 'assets/images-src/mission-vehicle-fixed.png', 'q': 82},
    # The About portrait, replaced 2026-10-09 (owner): a PNG original, so encode a touch higher.
    {'key': '/images/officer-portrait.jpg', 'source': 'assets/images-src/officer-portrait.png', 'q': 82},
    {'key': '/images/backbone-officer.jpg', 'source': 'assets/images-src/backbone-officer.jpg', 'q': 80},
    # Deidre Herrera-Ruiz, the About founder portrait (owner, 2026-10-19): the owner's own square crop
    # (1713 x 1713, tight on her face) of founder-deidre-full.jpg (3456 x 5184, by the river). The first, smaller
    # close-up she sent is in images-unused.
    {'key': '/images/founder-deidre.jpg', 'source': 'assets/images-src/founder-deidre.jpg', 'q': 82},
    {'key': '/images/matrix-government.jpg', 'source': 'assets/images-src/matrix-government.jpg', 'q': 80},
    {'key': '/images/matrix-government.webp', 'source': 'assets/images-src/matrix-government.webp', 'q': 82},
    {'key': '/images/matrix-specialized.jpg', 'source': 'assets/images-src/matrix-specialized.jpg', 'q': 80},
    {'key': '/images/matrix-industrial.jpg', 'source': 'assets/images-src/matrix-industrial.jpg', 'q': 80},
    {'key': '/images/matrix-airport-denver.jpg', 'source': 'assets/images-src/matrix-airport-denver.jpg', 'q': 80},
    {'key': '/images/matrix-commercial.jpg', 'source': 'assets/images-src/matrix-commercial.jpg', 'q': 80},
    {'key': '/images/services-commercial-storefront.jpg', 'source': 'assets/images-src/services-commercial-storefront.jpg', 'q': 80},
    {'key': '/images/matrix-community.jpg', 'source': 'assets/images-src/matrix-community.jpg', 'q': 80},
    {'key': '/images/capability-page1.webp', 'source': 'assets/images-src/capability-page1.webp', 'q': 84},
    # Test branch only (skipped where missing).
    # A real photo (owner, 2026-10-12): a data center campus under snowy peaks (the server-aisle
    # photo tried first is in images-unused). 2048px.
    {'key': '/images/market/data-centers.webp', 'source': 'assets/images-src/market/data-center-campus.webp', 'q': 82},
    # A real photo (owner, 2026-10-16): radomes behind a barbed-wire fence on a Space Force base in
    # Colorado (DVIDS 7084760, via Wikimedia Commons). Master downsized from 3840px to 3200px. The
    # golden-hour base photo it replaced (and its cloud-free edit) is in images-unused.
    {'key': '/images/market/government-military.webp', 'source': 'assets/images-src/market/government-radomes.jpg', 'q': 80},
    # The Space Force base at golden hour, cloud-free edit (owner, 2026-10-26: Teaming's prime contractors row).
    {'key': '/images/market/government-schriever.jpg', 'source': 'assets/images-src/market/government-schriever-clean.jpg', 'q': 80},
    # Offices in Colorado Springs under Pikes Peak, the builder's sign removed by a masked edit (owner,
    # 2026-10-26: Teaming's builders row). Another company's name stays on the brick building at the
    # left; the row crops it out (Teaming.tsx).
    # A Space Force base from the air, its domes and a C-17, Denver and the Front Range behind (owner,
    # 2026-10-26, Untitled-14.jpg: the Teaming hero's Your contract panel).
    {'key': '/images/market/base-aerial.jpg', 'source': 'assets/images-src/market/base-aerial-denver.jpg', 'q': 80},
    {'key': '/images/market/office-pikes-peak.jpg', 'source': 'assets/images-src/market/office-pikes-peak-clean.png', 'q': 82},
    # A real photo (owner, 2026-10-12): a steel-frame build in downtown Colorado Springs, winter.
    # The contractor's name on the elevator core was removed (OpenAI masked edit of that patch
    # only); the untouched original is construction-colorado-springs.jpg beside it.
    {'key': '/images/market/construction-industrial.webp', 'source': 'assets/images-src/market/construction-colorado-springs-clean.png', 'q': 80},
    # A real photo (owner, 2026-10-16): the Denver Pavilions sign on 16th Street, its letters in rust,
    # a glass tower behind (Unsplash, Benigno Hoyuela). 2400px. The generated dusk scene it
    # replaced is in images-unused. The Coyote Ugly signs on the wall and over the door were
    # removed (owner, 2026-10-16): OpenAI masked edit (gpt-image-1) of a 1024px crop, only the two
    # masked patches composited back with a 2px feather; the untouched original is
    # commercial-denver-pavilions.jpg beside it.
    {'key': '/images/market/commercial-property.webp', 'source': 'assets/images-src/market/commercial-denver-pavilions-clean.png', 'q': 80},
    # A real photo (owner, 2026-10-16): apartment buildings at blue hour, balconies and warm lit
    # windows (Unsplash, Getty Images). Master downsized from the 6149px original to 3200px. The
    # generated scene it replaced is in images-unused.
    {'key': '/images/market/institutional-community.webp', 'source': 'assets/images-src/market/community-apartments-dusk.jpg', 'q': 80},
    # A real photo (owner, 2026-10-12): Denver International's terminal and hotel at sunset, a jet
    # climbing out. Arrived 2048px and already compressed. (The blue-hour roadway photo, plain and
    # graded, was tried after it and is kept in images-unused.)
    {'key': '/images/market/airport-transportation.webp', 'source': 'assets/images-src/market/airport-denver-sunset.jpg', 'q': 82},
]

# Logos show 30 to 48px tall; 128px covers 2.5x screens. Lossless keeps their edges and
# alpha exact (they are recolored to white silhouettes in CSS).
LOGO_HEIGHT = 128
LOGOS = [
    'cert-gsa-footer.png', 'cert-sba-footer.png', 'cert-women-owned.png', 'cert-wbenc.png',
    'cert-denver-edo.webp', 'cert-sba-wosb.webp',
    'cert-co-diverse.webp', 'cert-co-small.webp', 'cert-gsa-square.png',
]


def size_of(path):
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', path], capture_output=True, text=True).stdout
    vals = [int(line.split()[-1]) for line in out.splitlines() if 'pixel' in line]
    return vals[0], vals[1]


def resolve(entry):
    for p in (entry['source'], entry.get('fallback')):
        if not p:
            continue
        p = p.replace('MASTERS', MASTERS) if p.startswith('MASTERS') else os.path.join(ROOT, p)
        if os.path.exists(p):
            return p
    return None


def slug(key):
    base = key.removeprefix('/images/').rsplit('.', 1)[0]
    return base.replace('/', '-')


def encode(src, out, width=None, height=None, q=80, lossless=False):
    args = ['cwebp', '-quiet', '-m', '6', '-mt', '-metadata', 'none']
    args += ['-lossless', '-z', '9'] if lossless else ['-q', str(q), '-sharp_yuv', '-af']
    if width or height:
        args += ['-resize', str(width or 0), str(height or 0)]
    subprocess.run(args + [src, '-o', out], check=True)


def hashed(path):
    """Rename a written file to name.<hash8>.webp, so it can be cached forever (public/_headers)."""
    digest = hashlib.sha256(open(path, 'rb').read()).hexdigest()[:8]
    base, ext = path.rsplit('.', 1)
    out = f'{base}.{digest}.{ext}'
    os.replace(path, out)
    return os.path.basename(out)


def main():
    # Start clean: every name carries its content hash, so old files would only pile up.
    shutil.rmtree(OUT_DIR, ignore_errors=True)
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = {}
    for e in PHOTOS:
        src = resolve(e)
        if not src:
            sys.exit(f'missing source for {e["key"]}')
        sw, sh = size_of(src)
        # The code's aspect wins (a master may be larger than the shipped file).
        widths = [w for w in PHOTO_WIDTHS if w < sw] + [min(sw, PHOTO_WIDTHS[-1] if sw <= PHOTO_WIDTHS[-1] else sw)]
        widths = sorted(set(widths))
        variants = []
        for w in widths:
            name = f'{slug(e["key"])}-{w}.webp'
            out = os.path.join(OUT_DIR, name)
            # 2000px and up only reach high-density screens, which hide compression; 6 points
            # lower there is indistinguishable and about 20% smaller (checked at 1:1).
            encode(src, out, width=w, q=e['q'] - 6 if w >= 2000 else e['q'])
            kb = round(os.path.getsize(out) / 1024)
            variants.append({'w': w, 'src': f'/images/opt/{hashed(out)}', 'kb': kb})
        h = round(sh * widths[-1] / sw)
        fallback = next((v for v in variants if v['w'] >= 1200), variants[-1])
        manifest[e['key']] = {
            'src': fallback['src'],
            'srcSet': ', '.join(f'{v["src"]} {v["w"]}w' for v in variants),
            'width': widths[-1],
            'height': h,
        }
        print(f'{e["key"]}: ' + ', '.join(f'{v["w"]}w {v["kb"]}KB' for v in variants))
    for name in LOGOS:
        src = os.path.join(ROOT, 'assets', 'images-src', name)
        if not os.path.exists(src):
            sys.exit(f'missing source: {src}')
        sw, sh = size_of(src)
        h = min(LOGO_HEIGHT, sh)
        w = round(sw * h / sh)
        out_name = name.rsplit('.', 1)[0] + '.webp'
        out = os.path.join(OUT_DIR, out_name)
        # Keep whichever is smaller: lossless, or near-transparent-exact lossy at q90.
        encode(src, out, height=h, lossless=True)
        alt = out + '.lossy.webp'
        subprocess.run(['cwebp', '-quiet', '-m', '6', '-q', '90', '-alpha_q', '100', '-exact', '-metadata', 'none',
                        '-resize', '0', str(h), src, '-o', alt], check=True)
        if os.path.getsize(alt) < os.path.getsize(out):
            os.replace(alt, out)
        else:
            os.remove(alt)
        key = '/images/' + name
        kb = round(os.path.getsize(out) / 1024)
        manifest[key] = {'src': f'/images/opt/{hashed(out)}', 'width': w, 'height': h}
        print(f'{key}: {w}x{h} {kb}KB')
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, 'w') as f:
        f.write('// Generated by assets/tools/optimize-images.py. Do not edit by hand.\n')
        f.write('export type ImageEntry = { src: string; srcSet?: string; width: number; height: number };\n\n')
        f.write('export const IMAGES: Record<string, ImageEntry> = ')
        f.write(json.dumps(manifest, indent=2))
        f.write(';\n')


if __name__ == '__main__':
    sys.exit(main())
