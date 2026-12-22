# /// script
# requires-python = ">=3.11"
# dependencies = ["nanoemoji", "picosvg", "fonttools", "brotli", "lxml"]
# ///
"""Writes lib/font/fontData.ts, the flag font of the "country-flag-emojis/font" export.

Run: npm install && uv run scripts/build-flag-font.py
Art: the public domain SVGs of noto-emoji/third_party/region-flags at a pinned commit,
except Serbia (picosvg cannot convert that file), which comes from flag-icons (MIT).
"""
import base64, io, re, subprocess, sys, tempfile, traceback
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from fontTools.ttLib import TTFont
from picosvg.svg import SVG
from picosvg.svg_types import SVGPath

ROOT = Path(__file__).resolve().parent.parent
LIB = ROOT / "lib/flags"
OUTPUT = ROOT / "lib/font/fontData.ts"
NOTO_REPO = "https://github.com/googlefonts/noto-emoji"
NOTO_COMMIT = "3f09871afd5de7289104b2feb6192f5c196af32a"
ALIASES = {"ENG": "GB-ENG", "SCT": "GB-SCT", "WLS": "GB-WLS"}
KEEP_SHAPE = {"CH", "VA", "NP"}          # square or non-rectangular: never stretch
UPEM, MIN_DETAIL = 512, 8

def flags():
    for p in sorted(LIB.glob("*.ts")):
        if p.stem != "index":
            u = re.search(r"unicode:\s*[\"']([^\"']+)", p.read_text()).group(1)
            yield p.stem, "_".join(x.lower() for x in re.findall(r"U\+([0-9A-Fa-f]+)", u))

def simplify(svg):
    pico = SVG.fromstring(svg).topicosvg()
    out = pico.tostring()
    for d in {s.d for s in pico.shapes()}:
        parts = re.findall(r"M[^M]*", d if d.startswith("M") else "M" + d[1:])
        keep = [p.strip() for p in parts if max((b := SVGPath(d=p).bounding_box()).w, b.h) >= MIN_DETAIL]
        out = out.replace(f'd="{d}"', f'd="{" ".join(keep)}"')
    return re.sub(r'<path[^>]*\bd=""[^>]*/>', "", out)

def preprocess(svg):
    """Rewrites what picosvg cannot read: pt units, percentages and <switch>."""
    svg = re.sub(r"""(?<=["':])(-?\d*\.?\d+)pt\b""", lambda m: f"{float(m[1]) * 4 / 3:g}", svg)
    box = re.search(r'viewBox="([^"]+)"', svg)
    if box:
        _, _, w, h = map(float, box[1].replace(",", " ").split())
        def percent(m):
            if m[1] not in ("x", "y", "width", "height"):
                return m[0]
            return f'{m[1]}="{float(m[2]) / 100 * (w if m[1] in ("x", "width") else h):g}"'
        head_end = svg.index(">", svg.index("<svg")) + 1
        svg = svg[:head_end] + re.sub(r'\b([a-z]+)="(-?[\d.]+)%"', percent, svg[head_end:])
    svg = re.sub(r"<foreignObject.*?</foreignObject>|<foreignObject[^>]*/>", "", svg, flags=re.S)
    return re.sub(r"</?switch[^>]*>", "", svg)

def convert(code, source_dir):
    """Fits one flag into a uniform rounded box with a subtle outline."""
    try:
        source = ROOT / "node_modules/flag-icons/flags/4x3/rs.svg" if code == "RS" else source_dir / f"{ALIASES.get(code, code)}.svg"
        raw = source.read_bytes()
        raw = raw.decode("latin-1" if b"iso-8859-1" in raw[:100] else "utf-8")
        raw = re.sub(r"^<\?xml[^>]*\?>", "", raw.lstrip("\ufeff"))
        pico = SVG.fromstring(preprocess(raw)).topicosvg()
        x, y, w, h = [pico.view_box().x, pico.view_box().y, pico.view_box().w, pico.view_box().h]
        text = pico.tostring()
        body = text[text.index(">") + 1 : text.rindex("</svg>")]
        defs = "".join(re.findall(r"<defs>.*?</defs>", body, re.S))
        body = re.sub(r"<defs\s*/>|<defs>.*?</defs>", "", body, flags=re.S)
        bx, by, bw, bh = 40, 70, 640, 460
        sx, sy = bw / w, bh / h
        if code in KEEP_SHAPE:
            sx = sy = min(sx, sy)
        tx, ty = bx + (bw - w * sx) / 2, by + (bh - h * sy) / 2
        fw, fh = w * sx, h * sy
        group = f'<g transform="translate({tx} {ty}) scale({sx} {sy}) translate({-x} {-y})">{body}</g>'
        if code != "NP":
            group = (f'<clipPath id="corner"><rect x="{tx}" y="{ty}" width="{fw}" height="{fh}" rx="56"/></clipPath>'
                     f'<g clip-path="url(#corner)">{group}</g>'
                     f'<rect x="{tx+4}" y="{ty+4}" width="{fw-8}" height="{fh-8}" rx="52" fill="none" '
                     f'stroke="#000" stroke-opacity=".12" stroke-width="8"/>')
        svg = f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 720 600">{defs}{group}</svg>'
        return code, simplify(svg), None
    except Exception as e:
        return code, None, f"{type(e).__name__}: {str(e)[:150]}"

# Strokes of A-Z on a 4 x 6 grid, for regional indicators that do not form a flag.
LETTERS = [
    "M0 6V2L2 0L4 2V6M0 4H4", "M0 0V6H3L4 5V4L3 3H0M3 3L4 2V1L3 0H0", "M4 1L3 0H1L0 1V5L1 6H3L4 5",
    "M0 0V6H2L4 4V2L2 0H0", "M4 0H0V6H4M0 3H3", "M4 0H0V6M0 3H3", "M4 1L3 0H1L0 1V5L1 6H3L4 5V3H2",
    "M0 0V6M4 0V6M0 3H4", "M1 0H3M2 0V6M1 6H3", "M4 0V5L3 6H1L0 5", "M0 0V6M4 0L0 4M1 3L4 6",
    "M0 0V6H4", "M0 6V0L2 3L4 0V6", "M0 6V0L4 6V0", "M1 0H3L4 1V5L3 6H1L0 5V1L1 0",
    "M0 6V0H3L4 1V2L3 3H0", "M1 0H3L4 1V5L3 6H1L0 5V1L1 0M2 4L4 6", "M0 6V0H3L4 1V2L3 3H0M2 3L4 6",
    "M4 1L3 0H1L0 1V2L1 3H3L4 4V5L3 6H1L0 5", "M0 0H4M2 0V6", "M0 0V5L1 6H3L4 5V0", "M0 0L2 6L4 0",
    "M0 0L1 6L2 3L3 6L4 0", "M0 0L4 6M4 0L0 6", "M0 0L2 3L4 0M2 3V6", "M0 0H4L0 6H4",
]
SVG_HEAD = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 600">'

def fallback_glyphs():
    """Without these, a lone black flag or regional indicator would be invisible."""
    black = (SVG_HEAD + '<path fill="none" stroke="#666" stroke-width="28" stroke-linecap="round" d="M190 90V520"/>'
             '<path fill="#222" d="M200 110C300 60 390 170 560 120V330C390 380 300 270 200 320Z"/></svg>')
    yield "1f3f4", black
    for index, strokes in enumerate(LETTERS):
        yield f"{0x1F1E6 + index:x}", (
            SVG_HEAD + '<path fill="#3b88c3" d="M180 80H540Q580 80 580 120V480Q580 520 540 520H180Q140 520 140 480V120Q140 80 180 80Z"/>'
            f'<g transform="translate(240 120) scale(60)"><path fill="none" stroke="#fff" stroke-width=".8" '
            f'stroke-linecap="round" stroke-linejoin="round" d="{strokes}"/></g></svg>')

def fetch_noto(target):
    git = ["git", "-C", str(target)]
    subprocess.run(["git", "init", "-q", str(target)], check=True)
    subprocess.run([*git, "sparse-checkout", "set", "third_party/region-flags/svg"], check=True)
    subprocess.run([*git, "fetch", "-q", "--depth=1", "--filter=blob:none", NOTO_REPO, NOTO_COMMIT], check=True)
    subprocess.run([*git, "checkout", "-q", "FETCH_HEAD"], check=True)
    return target / "third_party/region-flags/svg"

def main():
    table = dict(flags())
    with tempfile.TemporaryDirectory() as checkout, ProcessPoolExecutor() as pool:
        source_dir = fetch_noto(Path(checkout))
        results = list(pool.map(convert, table, [source_dir] * len(table)))
    failed = [(c, e) for c, s, e in results if e]
    if failed:
        print("FAILED", len(failed))
        for c, e in failed: print(c, e)
        sys.exit(1)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp); inputs = []
        for code, svg, _ in results:
            f = tmp / f"emoji_u{table[code]}.svg"; f.write_text(svg); inputs.append(str(f))
        for points, svg in fallback_glyphs():
            f = tmp / f"emoji_u{points}.svg"; f.write_text(svg); inputs.append(str(f))
        subprocess.run(["nanoemoji", "--color_format=glyf_colr_1", "--family=Country Flags",
                        f"--upem={UPEM}", f"--width={round(UPEM*1.2)}", f"--ascender={round(UPEM*.8)}",
                        f"--descender={-round(UPEM*.2)}", f"--build_dir={tmp/'b'}", "--output_file=font.ttf", *inputs], check=True)
        font = TTFont(tmp / "b/font.ttf")
        for t in font["cmap"].tables: t.cmap.pop(0x20, None)
        font.flavor = "woff2"
        data = io.BytesIO(); font.save(data)
    OUTPUT.write_text(
        "// Generated by scripts/build-flag-font.py. Do not edit. Sources: THIRD-PARTY-NOTICES.md.\n"
        f'const fontData = "data:font/woff2;base64,{base64.b64encode(data.getvalue()).decode()}";\n\n'
        "export default fontData;\n"
    )
    print(len(table), "flags", len(data.getvalue()) // 1024, "KB")

if __name__ == "__main__":
    main()
