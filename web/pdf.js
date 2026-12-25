/* Turns the papers of apply.js into a PDF file, on the visitor's own device. No library, no network. */
(function (root) {
  'use strict';
  const W = 595.28, H = 841.89, MX = 50, TOP = 52, BOTTOM = 56, INK = '0.055 0.11 0.2', GREY = '0.33 0.4 0.5', LINE = '0.55 0.61 0.69';
  const n2 = x => String(Math.round(x * 100) / 100);

  function build(papers, font) {
    const F = {};
    ['r', 'b'].forEach(k => { const m = new Map(), f = font[k]; Array.from(f.c).forEach((ch, i) => m.set(ch, f.g[i])); F[k] = { m, w: f.w, f, used: new Map() }; });
    // Letters outside the font lose their accents, or are left out.
    const clean = s => Array.from(String(s == null ? '' : s).normalize('NFC').replace(/[\u00ad\u200b-\u200f\ufeff]/g, '').replace(/\s/g, ' ')).map(ch => (F.r.m.has(ch) ? ch : Array.from(ch.normalize('NFD')).filter(c => F.r.m.has(c)).slice(0, 1).join(''))).join('');
    const wide = (s, size, k) => { let x = 0; for (const ch of s) x += F[k].w[F[k].m.get(ch) || 0]; return x * size / 1000; };
    const hex = (s, k) => Array.from(s).map(ch => { const g = F[k].m.get(ch) || 0; F[k].used.set(g, ch); return g.toString(16).padStart(4, '0'); }).join('');
    function wrap(text, size, k, max) {
      const out = []; let line = '';
      clean(text).split(' ').forEach(word => {
        while (wide(word, size, k) > max) { let i = word.length - 1; while (i > 1 && wide(word.slice(0, i), size, k) > max) i--; if (line) { out.push(line); line = ''; } out.push(word.slice(0, i)); word = word.slice(i); }
        const next = line ? line + ' ' + word : word;
        if (wide(next, size, k) > max && line) { out.push(line); line = word; } else line = next;
      });
      out.push(line); return out;
    }

    const pages = []; let ops, y, first;
    const text = (s, x, yy, size, k, color) => { s = clean(s); if (s) ops.push(`BT ${color || INK} rg /${k === 'b' ? 'F2' : 'F1'} ${n2(size)} Tf 1 0 0 1 ${n2(x)} ${n2(H - yy)} Tm <${hex(s, k || 'r')}> Tj ET`); };
    const rect = (x, yy, w, h) => ops.push(`${LINE} RG 0.7 w ${n2(x)} ${n2(H - yy - h)} ${n2(w)} ${n2(h)} re S`);
    const rule = (x1, yy, x2, dash) => ops.push(`${LINE} RG 0.7 w ${dash ? '[1.5 2.5] 0 d' : '[] 0 d'} ${n2(x1)} ${n2(H - yy)} m ${n2(x2)} ${n2(H - yy)} l S [] 0 d`);
    const tick = (x, yy) => ops.push(`${INK} RG 1.5 w ${n2(x)} ${n2(H - yy)} m ${n2(x + 2.6)} ${n2(H - yy - 3)} l ${n2(x + 7)} ${n2(H - yy + 4.2)} l S`);
    const page = p => { ops = []; pages.push({ ops, p }); y = TOP; };
    const room = (h, p) => { if (y + h > H - BOTTOM) page(p); };
    const inner = W - 2 * MX;

    papers.forEach(p => {
      page(p); first = true;
      wrap(p.title, 20, 'b', inner).forEach(l => { text(l, MX, y + 15, 20, 'b'); y += 25; });
      wrap(p.sub, 12, 'r', inner).forEach(l => { text(l, MX, y + 9, 12, 'r'); y += 16; });
      if (p.to) { text(p.to, MX, y + 9, 12, 'b'); y += 16; }
      y += 8;
      p.blocks.forEach((b, i) => {
        if (b.t === 'h') {
          const next = p.blocks[i + 1]; room(20 + (next && next.t === 'grid' ? 34 : 18), p);
          y += first ? 2 : 9; text(b.x, MX, y + 10, 11.5, 'b'); y += 17;
        } else if (b.t === 'grid') {
          b.rows.forEach(row => {
            const cells = row.map(c => ({ c, w: c.w * inner, lines: c.side ? [] : wrap(c.v, 11, 'r', c.w * inner - 14), lab: wrap(c.l, c.side ? 10 : 7.6, 'r', c.w * inner - (c.side ? 90 : 14)) }));
            const h = Math.max.apply(null, cells.map(c => (c.c.side ? 12 + c.lab.length * 12 : 8 + c.lab.length * 9 + c.lines.length * 13.5)));
            room(h, p); let x = MX;
            cells.forEach(c => {
              rect(x, y, c.w, h);
              if (c.c.side) { c.lab.forEach((l, j) => text(l, x + 7, y + 15 + j * 12, 10, 'r')); text(c.c.v || '……………', x + c.w - 70, y + 15, 11, 'b'); } else {
                c.lab.forEach((l, j) => text(l, x + 7, y + 11 + j * 9, 7.6, 'r', GREY));
                c.lines.forEach((l, j) => text(l, x + 7, y + 5 + c.lab.length * 9 + 11 + j * 13.5, 11, 'r'));
              }
              x += c.w;
            });
            y += h;
          });
          y += 4;
        } else if (b.t === 'p') {
          y += 6; wrap(b.x, b.strong ? 11.5 : 10.5, 'r', inner).forEach(l => { room(16, p); text(l, MX, y + 11, b.strong ? 11.5 : 10.5, 'r'); y += b.strong ? 17 : 15; });
        } else if (b.t === 'ul') {
          b.items.forEach(it => { const ls = wrap(it.x, 10.5, 'r', inner - 22); room(ls.length * 14 + 5, p); rect(MX + 1, y + 2.5, 9.5, 9.5); if (it.on) tick(MX + 2.4, y + 7.4); ls.forEach((l, j) => text(l, MX + 20, y + 11 + j * 14, 10.5, 'r')); y += ls.length * 14 + 5; });
        } else if (b.t === 'lines') {
          for (let j = 0; j < b.n; j++) { room(24, p); y += 24; rule(MX, y, W - MX, true); } y += 6;
        } else if (b.t === 'sign') {
          room(112, p); y += 20; text('Ημερομηνία: ' + (b.date || '……/……/20……'), MX, y + 10, 10.5, 'r');
          const cx = W - MX - 110, mid = (s, yy, size, k) => { const c = clean(s); text(c, cx - wide(c, size, k) / 2, yy, size, k); };
          mid(b.who, y + 10, 10.5, 'b'); rule(cx - 90, y + 66, cx + 90, true); mid('(Υπογραφή)', y + 78, 8, 'r'); if (b.name) mid(b.name, y + 91, 10.5, 'r'); y += 96;
        } else if (b.t === 'small') {
          y += 5; wrap(b.x, 7.8, 'r', inner).forEach(l => { room(11, p); text(l, MX, y + 8, 7.8, 'r', GREY); y += 10.5; }); y += 5;
        }
        first = false;
      });
    });
    papers.forEach(p => { const mine = pages.filter(x => x.p === p); if (mine.length > 1) mine.forEach((g, i) => { ops = g.ops; const s = 'Σελίδα ' + (i + 1) + ' από ' + mine.length; text(s, W - MX - wide(s, 8, 'r'), H - 28, 8, 'r', GREY); }); });

    // ---------- File ----------
    const chunks = [], offs = []; let len = 0;
    const bytes = s => { const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255; return a; };
    const put = x => { const a = typeof x === 'string' ? bytes(x) : x; chunks.push(a); len += a.length; };
    const obj = (id, body, data) => { offs[id] = len; put(id + ' 0 obj\n' + body); if (data !== undefined) { put('\nstream\n'); put(data); put('\nendstream'); } put('\nendobj\n'); };
    const utf = s => '<FEFF' + Array.from(clean(s)).map(c => c.charCodeAt(0).toString(16).padStart(4, '0')).join('') + '>';
    const raw = b64 => { const s = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('latin1'); return bytes(s); };
    put('%PDF-1.7\n%\u00e2\u00e3\u00cf\u00d3\n');
    const P0 = 14;
    obj(1, '<</Type/Catalog/Pages 2 0 R/Lang(el-GR)/ViewerPreferences<</DisplayDocTitle true>>>>');
    obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => (P0 + i * 2) + ' 0 R').join(' ')}]>>`);
    obj(3, `<</Title ${utf(papers.map(p => p.title + ': ' + p.sub).join(', '))}/Creator ${utf('Οδηγός επιδομάτων')}>>`);
    [['r', 4, 'EpidomataSans'], ['b', 9, 'EpidomataSans-Bold']].forEach(([k, id, name]) => {
      const f = F[k].f, file = raw(f.f), map = Array.from(F[k].used).sort((a, b) => a[0] - b[0]), tag = 'EPIDOM+' + name;
      obj(id, `<</Type/Font/Subtype/Type0/BaseFont/${tag}/Encoding/Identity-H/DescendantFonts[${id + 1} 0 R]/ToUnicode ${id + 4} 0 R>>`);
      obj(id + 1, `<</Type/Font/Subtype/CIDFontType2/BaseFont/${tag}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ${id + 2} 0 R/CIDToGIDMap/Identity/DW 500/W[0[${f.w.join(' ')}]]>>`);
      obj(id + 2, `<</Type/FontDescriptor/FontName/${tag}/Flags 32/FontBBox[${f.x.join(' ')}]/ItalicAngle 0/Ascent ${f.a}/Descent ${f.d}/CapHeight 698/StemV ${k === 'b' ? 130 : 85}/FontFile2 ${id + 3} 0 R>>`);
      obj(id + 3, `<</Length ${file.length}/Length1 ${file.length}>>`, file);
      const rows = []; for (let i = 0; i < map.length; i += 100) { const part = map.slice(i, i + 100); rows.push(part.length + ' beginbfchar\n' + part.map(([g, ch]) => `<${g.toString(16).padStart(4, '0')}><${ch.charCodeAt(0).toString(16).padStart(4, '0')}>`).join('\n') + '\nendbfchar'); }
      const cm = '/CIDInit/ProcSet findresource begin 12 dict begin begincmap/CIDSystemInfo<</Registry(Adobe)/Ordering(UCS)/Supplement 0>>def/CMapName/Adobe-Identity-UCS def/CMapType 2 def 1 begincodespacerange<0000><FFFF>endcodespacerange\n' + rows.join('\n') + '\nendcmap CMapName currentdict/CMap defineresource pop end end';
      obj(id + 4, `<</Length ${cm.length}>>`, cm);
    });
    pages.forEach((g, i) => {
      const s = g.ops.join('\n');
      obj(P0 + i * 2, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</F1 4 0 R/F2 9 0 R>>>>/Contents ${P0 + i * 2 + 1} 0 R>>`);
      obj(P0 + i * 2 + 1, `<</Length ${s.length}>>`, s);
    });
    const start = len, count = P0 + pages.length * 2;
    put(`xref\n0 ${count}\n0000000000 65535 f \n` + Array.from({ length: count - 1 }, (_, i) => String(offs[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<</Size ${count}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${start}\n%%EOF\n`);
    const out = new Uint8Array(len); let at = 0; chunks.forEach(a => { out.set(a, at); at += a.length; });
    return { bytes: out, pages: pages.length };
  }
  const api = { build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Pdf = api;
})(typeof window !== 'undefined' ? window : globalThis);
