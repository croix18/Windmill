/* Practice-test kit checks — typing into a part with several boxes (15 Nov 2026; ui.js "several boxes in one part").
   A part's boxes are #a<id>, #a<id>_1, #a<id>_2 …; Unit.keyText gives one string per box. The page checks were written for one
   box a part, and type with page.fill('#a<id>', text) everywhere. wire(page) makes that one call fill every box of such a part:
   an array, one string per box (a key, or wrongOf's wrong answer); one string, the same in every box ('((3' for an unreadable
   one). A one-box part, and every other selector, is filled exactly as before. wireBrowser(b) wires every page of every context
   the checks open. */
const boxesOf = (U, p) => { try { const b = U && U.view && U.view.boxes ? U.view.boxes(p) : null; return Array.isArray(b) && b.length >= 2 ? b : null; } catch (e) { return null; } };
const boxSel = (id, k) => '#a' + id + (k ? '_' + k : '');
function wire(page) {
  if (!page || page.__boxes) return page;
  const raw = page.fill.bind(page); page.__boxes = true;
  page.fill = async (sel, v, o) => {
    const m = typeof sel === 'string' && /^#a([\w.]+)$/.exec(sel);
    if (m) {
      const n = await page.evaluate(id => { const e = document.getElementById('a' + id); if (!e || !e.hasAttribute('data-part')) return 0; let k = 1; while (document.getElementById('a' + id + '_' + k)) k++; return k; }, m[1]).catch(() => 0);
      if (n > 1) { const vs = Array.isArray(v) ? v : Array(n).fill(String(v)); for (let k = 0; k < n; k++) await raw(boxSel(m[1], k), vs[k] == null ? '' : String(vs[k]), o); return; }
    }
    return raw(sel, Array.isArray(v) ? v.join(', ') : v, o);
  };
  return page;
}
function wireContext(c) { if (!c || c.__boxes) return c; const np = c.newPage.bind(c); c.newPage = async (...a) => wire(await np(...a)); c.__boxes = true; c.on('page', pg => wire(pg)); return c; }
function wireBrowser(b) { const nc = b.newContext.bind(b); b.newContext = async o => wireContext(await nc(o)); return b; }
/* a wrong answer that counts as a try (27 Nov 2026, the lead's ruling after A7 Unit 10's Q1 — a number box and a yes-or-no box,
   where 987654 reads as nothing and so is not a try: no check may assume what a part's boxes read). A part with boxes is answered
   with its key (Unit.keyText, one string per box) with only the FIRST box that reads as a number changed, to the key's value plus 1
   written as the key writes numbers, and every other box as the key has it (["-4", "no"] → ["-3", "no"]); no box that reads as a
   number, 987654 in each. A part without boxes keeps 987654, unless its unit reads 987654 as nothing: then the key with its first
   number plus 1 ("39 and 32" → "40 and 32") when the unit reads that as wrong (K3, 29 Nov 2026).
     wrongOf(U, part) → '987654' | one string per box;  wrongKey(keys) → the same from a part's key;  plusOne(text) → text | null */
function plusOne(t) {
  const m = /^(\s*\$?\s*)([-−]?)(\d*)(?:\.(\d+)|\/(\d+))?(\s*%?\s*)$/.exec(String(t == null ? '' : t));
  if (!m || m[3] === '' && (m[4] == null || m[5] != null)) return null;   /* an integer, a decimal, p/q; a $ before or a % after */
  const B = BigInt, neg = !!m[2], minus = m[2] || '-', sgn = v => (v < B(0) ? minus : '') + (v < B(0) ? -v : v).toString();
  let body;
  if (m[5] != null) { const d = B(m[5]); if (d === B(0)) return null; body = sgn((neg ? -B(m[3]) : B(m[3])) + d) + '/' + d.toString(); }
  else if (m[4] != null) { const k = m[4].length, sc = B(10) ** B(k), v = (neg ? -B(1) : B(1)) * B((m[3] || '0') + m[4]) + sc, a = v < B(0) ? -v : v;
    body = (v < B(0) ? minus : '') + (a / sc).toString() + '.' + (a % sc).toString().padStart(k, '0'); }
  else body = sgn((neg ? -B(m[3]) : B(m[3])) + B(1));
  return m[1] + body + m[6];
}
function wrongKey(keys) {
  const out = (Array.isArray(keys) ? keys : [keys]).map(v => v == null ? '' : String(v));
  for (let k = 0; k < out.length; k++) { const w = plusOne(out[k]); if (w != null) { out[k] = w; return out; } }
  return out.map(() => '987654');
}
/* the verdict the unit's own judge gives a typed answer under Node ('' when it cannot say) */
function verdict(U, p, a) { try { const f = U.judge && typeof U.judge.text === 'function' ? U.judge.text(p, a, { prevOk: true }) : null; return f && f.v || ''; } catch (e) { return ''; } }
/* the key with its first number plus 1 ("39 and 32" → "40 and 32"), or null */
function bumpFirst(k) { const m = /[-−]?\$?\d[\d,]*(?:\.\d+)?(?:\/\d+)?/.exec(String(k == null ? '' : k)); if (!m) return null;
  const w = plusOne(m[0].replace(/,/g, '').replace('$', '')); return w == null ? null : k.slice(0, m.index) + (m[0].indexOf('$') >= 0 ? '$' : '') + w + k.slice(m.index + m[0].length); }
/* a part without boxes: 987654, unless the unit's judge reads that as nothing (a unit's own kind, M7 Unit 4's 'pair', "39 and 32":
   K3, 29 Nov 2026, FM) — then the key with its first number plus 1, when the unit reads that as wrong. readable(U, part) says
   whether wrongOf's answer is a try the unit reads (true when the unit has no judge to ask) */
function wrongPlain(U, p) {
  if (verdict(U, p, '987654') !== 'unread') return '987654';
  let k = null; try { k = U.keyText(p); } catch (e) { k = null; }
  const w = typeof k === 'string' ? bumpFirst(k) : null; return w && verdict(U, p, w) === 'wrong' ? w : '987654';
}
function readable(U, p) { const w = wrongOf(U, p); if (Array.isArray(w)) return true; const v = verdict(U, p, w); return v !== 'unread' && v !== 'blank'; }
function wrongOf(U, p) {
  const B = boxesOf(U, p); if (!B) return wrongPlain(U, p);
  let k = null; try { k = U.keyText(p); } catch (e) { k = null; }
  return Array.isArray(k) && k.length === B.length ? wrongKey(k) : B.map(() => '987654');
}
module.exports = { boxesOf, boxSel, wire, wireContext, wireBrowser, plusOne, wrongKey, wrongOf, readable };
