# Makes the QR code of the page "Get the app" again (web/install.js). Needed only when the site moves to another address:
#   pip install segno && python3 tools/qr.py https://new.address/
import re, sys, os
import segno
site = sys.argv[1]; u = site + '#install'
m = [list(r) for r in segno.make(u, error='m', micro=False, boost_error=False).matrix]; n = len(m); d = ''
for y, row in enumerate(m):
    x = 0
    while x < n:
        if row[x]:
            e = x
            while e < n and row[e]: e += 1
            d += f'M{x} {y}h{e - x}v1h-{e - x}z'; x = e
        else: x += 1
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../web/install.js'); s = open(p, encoding='utf-8').read()
s, k = re.subn(r"const QR = \{.*?\};", lambda _: f"const QR = {{ u: '{u}', n: {n}, d: '{d}' }};", s, count=1); assert k == 1
open(p, 'w', encoding='utf-8').write(s); print(u, n)
