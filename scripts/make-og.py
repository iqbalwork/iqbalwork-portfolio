"""Regenerate public/og.png (ID) and public/og-en.png (EN). Run from the repo root: SITE_URL=https://example.com python3 scripts/make-og.py
Without SITE_URL the address in the bottom right is left out.
Needs Pillow, fontTools and brotli. Keep the headlines in step with ui.ogAlt in src/data/id.ts and en.ts."""
import os, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageColor, ImageDraw, ImageFont

D = tempfile.mkdtemp()
FB = 'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'
def inst(axes, out):
    f = TTFont(FB); f.flavor = None
    instantiateVariableFont(f, axes, inplace=True); f.save(out); return out
head = inst({'wght': 700, 'wdth': 78, 'opsz': 96}, f'{D}/brico-head.ttf')
name = inst({'wght': 700, 'wdth': 85, 'opsz': 36}, f'{D}/brico-name.ttf')
INTER = '/usr/share/fonts/inter/InterVariable.ttf'

GROUND, INK, SOFT, PINK = '#0c0d1b', '#ffe3b3', '#c9c2e8', '#ffb2c6'

def render(before, mark, after, role, out):
    W, H, X = 1200, 630, 80
    im = Image.new('RGB', (W, H), GROUND); d = ImageDraw.Draw(im)
    fh = ImageFont.truetype(head, 104)
    words = [(w, False) for w in before.split()] + [(w, True) for w in mark.split()]
    words[-1] = (words[-1][0] + after, words[-1][1])  # closing punctuation sticks to the last word
    space = d.textlength(' ', font=fh); maxw = W - 2 * X
    lines, cur, cw = [], [], 0
    for w, m in words:
        ww = d.textlength(w, font=fh)
        # The marked phrase starts its own line so the highlighter is one stroke.
        if cur and (cw + space + ww > maxw or (m and not cur[-1][1])): lines.append(cur); cur, cw = [], 0
        cw += (space if cur else 0) + ww; cur.append((w, m, ww))
    lines.append(cur)
    lh, y = 114, 78
    asc, desc = fh.getmetrics()
    for line in lines:
        x = X
        for k, (w, m, ww) in enumerate(line):
            if m:
                txt = w[:-len(after)] if (after and w.endswith(after) and k == len(line) - 1 and line is lines[-1]) else w
                tw = d.textlength(txt, font=fh)
                nxt_marked = k + 1 < len(line) and line[k + 1][1]
                d.rectangle([x - 6, y + 4, x + tw + (space if nxt_marked else 6), y + lh + 2], fill=PINK)
            x += ww + space
        x = X
        for w, m, ww in line:
            txt = w.removesuffix(after) if m else w
            d.text((x, y), txt, font=fh, fill=GROUND if m else INK)
            if txt != w: d.text((x + 8 + d.textlength(txt, font=fh), y), after, font=fh, fill=INK)
            x += ww + space
        y += lh
    d.text((X, 482), 'Iqbal Fauzi', font=ImageFont.truetype(name, 34), fill=INK)
    fi = ImageFont.truetype(INTER, 28)
    d.text((X, 528), role, font=fi, fill=SOFT)
    url = os.environ.get('SITE_URL', '').removeprefix('https://').removeprefix('http://').rstrip('/')
    if url:
        d.text((W - X - d.textlength(url, font=fi), 528), url, font=fi, fill=SOFT)
    a, b = ImageColor.getrgb('#ff7f9f'), ImageColor.getrgb('#ffe3b3')  # the sunset bar of the site
    for x in range(W):
        d.line([(x, H - 16), (x, H)], fill=tuple(round(p + (q - p) * x / W) for p, q in zip(a, b)))
    im.save(out, optimize=True)
    print(out, len(lines), 'lines, last y', y)

ROLE = 'Senior Android Engineer · Kotlin Multiplatform'
render('Aplikasi Android dan iOS dari', 'satu kode', '.', ROLE, 'public/og.png')
render('Android and iOS apps from', 'one codebase', '.', ROLE, 'public/og-en.png')
