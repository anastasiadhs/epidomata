#!/usr/bin/env python3
"""Makes web/pdf-font.js: the letters used in the PDFs, from the site's own font files (IBM Plex Sans, OFL).
Run once by hand, only if the font changes:  pip install fonttools brotli && python3 tools/pdf-font.py"""
import base64, io, json, os, tempfile
from fontTools.merge import Merger
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont

W = os.path.join(os.path.dirname(__file__), '../web')
CHARS = [chr(c) for c in range(0x20, 0x7F)] + [chr(c) for c in range(0xA0, 0x100) if c != 0xAD] + [chr(c) for c in range(0x386, 0x3CF) if c not in (0x387, 0x38B, 0x38D, 0x3A2)] + list('–—‘’‚“”„…€')

def build(weight):
    parts = []
    for script in ('greek', 'latin'):
        f = TTFont(f'{W}/fonts/plex-{script}-{weight}.woff2'); f.flavor = None
        for t in ('GSUB', 'GPOS', 'GDEF', 'STAT', 'DSIG', 'gasp', 'kern'):
            if t in f: del f[t]
        p = tempfile.NamedTemporaryFile(suffix='.ttf', delete=False); f.save(p.name); parts.append(p.name)
    font = Merger().merge(parts)
    o = Options(); o.hinting = False; o.layout_features = []; o.name_IDs = []; o.notdef_outline = True; o.glyph_names = False; o.drop_tables += ['post', 'OS/2', 'meta', 'name']
    have = set(font.getBestCmap()); s = Subsetter(o); s.populate(unicodes=[ord(c) for c in CHARS if ord(c) in have]); s.subset(font)
    cmap = font.getBestCmap(); order = font.getGlyphOrder(); gid = {n: i for i, n in enumerate(order)}
    upm = font['head'].unitsPerEm; k = 1000 / upm; hm = font['hmtx']
    pairs = sorted(cmap.items())
    out = {'c': ''.join(chr(u) for u, _ in pairs), 'g': [gid[n] for _, n in pairs], 'w': [round(hm[n][0] * k) for n in order],
           'a': round(font['hhea'].ascent * k), 'd': round(font['hhea'].descent * k), 'x': [round(font['head'].__dict__[a] * k) for a in ('xMin', 'yMin', 'xMax', 'yMax')]}
    # Only what a PDF reader needs; the reserved font name is not carried over.
    for t in list(font.keys()):
        if t not in ('GlyphOrder', 'glyf', 'loca', 'head', 'hhea', 'hmtx', 'maxp', 'cvt ', 'fpgm', 'prep'): del font[t]
    b = io.BytesIO(); font.save(b); out['f'] = base64.b64encode(b.getvalue()).decode()
    missing = [c for c in CHARS if ord(c) not in cmap]
    print(weight, len(order), 'glyphs', len(b.getvalue()), 'bytes', 'missing:', ''.join(missing))
    return out

data = {'r': build(400), 'b': build(600)}
with open(f'{W}/pdf-font.js', 'w', encoding='utf-8') as fh:
    fh.write('/* Letters for the PDFs, made by tools/pdf-font.py. Font: IBM Plex Sans subset, SIL Open Font License (fonts/LICENSE.txt). */\n')
    fh.write("(function(r){var d=" + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ";if(typeof module!=='undefined'&&module.exports)module.exports=d;r.PdfFont=d})(typeof window!=='undefined'?window:globalThis);\n")
