/* check/page.js part T — several boxes in one part (15 Nov 2026; ui.js "several boxes in one part"), on a unit that has one
   (view.boxes(part) gives two or more over sets 1–300; else skipped). On the student page and the teacher copy:
   - the boxes: one input per box (#a<id>, #a<id>_1 …), each with its label shown and its own name for a screen reader ("Answer to
     question 12, x"), the group named; Tab goes box → box → Check → Hint;
   - the boxes at 360, 390, 800, 1024, 1280 and 1366 px on one line while they fit (each pair at its narrowest: its label, its unit,
     its box at its least width, the gaps), else as even columns — every pair the same width, as many to a row as fit (27 Nov 2026,
     the lead's ruling); nothing past the answer area (28 Nov 2026: not just the screen);
   - EVERY part with boxes in the unit (each boxed place of the test in each shape of its boxes, where its labels are longest — 28
     Nov 2026: never by their text, and a fresh page every 40 sets), its key typed in, at the same six widths: each box's label and
     unit on its box's row; every box, label, unit and preview inside its answer area and its question's card, none over another
     (28 Nov 2026, after A7 Unit 7's boxes ran past their card on a wide screen); the Check button on the screen; and that one line or
     those even columns;
   - a box left empty is not a try ("Not counted yet", "Fill in every box"); Enter in a box with the next one empty goes to it;
   - the key, one string per box: ✓ Correct on the first try and the point; the saved answer is one string per box, the boxes
     locked; after a reload every box holds its own string;
   - a wrong pair (the key's boxes the other way round when the unit calls that wrong, else the key with its first number box plus 1,
     check/boxes.js wrongKey — 27 Nov 2026): ✗ Not yet with the coach's words, one try; the help
     ladder's worked solution; "Try a similar one" with its own boxes, ✓ with its key;
   - Like the real test: one box filled at Finish is a miss that says "Fill in every box"; both filled and right, right at Finish;
   - print: the worksheet has a blank per box with its label; the key's row is the unit's key; My results shows each box;
   - on a touch screen the keypad comes to the box being typed in and a key goes in at its caret (the key's own text: a Yes key
     types "yes", 27 Nov 2026); at 360 and 390, for each box of every boxed place that wraps there, the keypad sits over the box's
     own row — below the rows before it, over no box — and a key that sets the box is spoken by its label (28 Nov 2026, ruling 27);
   - one question at a time (the pager, as students have it): the map says "answered" only when every box is filled. */
'use strict';
const path = require('path');
const { boxesOf, boxSel, wrongKey } = require('./boxes.js');
/* the boxes' line (27 Nov 2026): measured in the page — the row's width, the gap, each pair's narrowest width and where it is drawn */
const LAY = ([id]) => { const e0 = document.getElementById('a' + id), a = e0 && e0.closest('.ans.boxes'), r = a && a.querySelector('.bxs'); if (!a || !r) return null;
  const cs = getComputedStyle(a), A = a.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0), gap = parseFloat(getComputedStyle(r).columnGap) || 0;
  return { A, gap, pairs: Array.from(r.children).filter(e => e.classList.contains('bx')).map(bx => { const g = parseFloat(getComputedStyle(bx).columnGap) || 0; let w = 0, k = 0;
    Array.from(bx.children).forEach(c => { if (c.classList.contains('pv')) return; k++; w += c.tagName === 'INPUT' ? parseFloat(getComputedStyle(c).minWidth) || 0 : c.getBoundingClientRect().width; });
    const b = bx.getBoundingClientRect(); return { nat: w + g * Math.max(0, k - 1), t: b.top, l: b.left, w: b.width }; }) }; };
/* a page settles after its width changes or it loads: the resize, a label's math typeset, and the boxes' fit that follows each
   (ui.js bxFit, on the next frame) — waited for until every row's fit and its labels' widths hold still over two frames (a second
   at most) */
const settle = pg => pg.evaluate(() => new Promise(done => {
  const sig = () => Array.from(document.querySelectorAll('.ans.boxes .bxs')).map(r => r.className + '|' + (r.getAttribute('style') || '') + '|' + Array.from(r.querySelectorAll('.pre, .unit')).map(e => Math.round(e.getBoundingClientRect().width)).join(',')).join(';');
  const t0 = Date.now(); let last = sig();
  const step = () => requestAnimationFrame(() => requestAnimationFrame(() => { const now = sig(); if (now === last || Date.now() - t0 > 1000) done(); else { last = now; step(); } }));
  step(); }));
/* … and held to the rule: one line while the pairs fit at their narrowest; else even columns, as many to a row as fit ('' when right) */
const lineRule = L => { if (!L || !L.pairs.length) return 'no row of boxes';
  const P = L.pairs, n = P.length, one = P.reduce((t, x) => t + x.nat, 0) + L.gap * (n - 1), wide = Math.max.apply(null, P.map(x => x.nat)), rows = [];
  P.forEach(x => { const r = rows.find(r => Math.abs(r.t - x.t) <= 3); if (r) r.n++; else rows.push({ t: x.t, n: 1 }); });
  if (one <= L.A + 0.5) return rows.length === 1 ? '' : 'the boxes fit on one line (' + Math.round(one) + ' of ' + Math.round(L.A) + ' px) but take ' + rows.length + ' rows';
  const cols = Math.max(1, Math.min(n - 1, Math.floor((L.A + L.gap + 0.5) / (wide + L.gap))));
  if (rows[0].n !== cols) return 'the boxes do not fit on one line (' + Math.round(one) + ' of ' + Math.round(L.A) + ' px) and the first row holds ' + rows[0].n + ', not the ' + cols + ' that fit';
  if (P.some(x => Math.abs(x.w - P[0].w) > 1.5)) return 'the boxes wrap, but not as even columns (pairs ' + P.map(x => Math.round(x.w)).join(', ') + ' px wide)';
  if (P.some((x, k) => Math.abs(x.l - P[k % cols].l) > 1.5)) return 'the boxes wrap, but not in columns (lefts ' + P.map(x => Math.round(x.l)).join(', ') + ')';
  return ''; };
module.exports = async function partT(b, rawContext, url, U, dir, fail) {
  const F = m => fail('T. several boxes: ' + m), teacher = /^teacher$/.test(path.basename(dir));
  /* the widths: two phones, and four wide screens where an input is 7.5rem (28 Nov 2026) */
  const WIDTHS = [360, 390, 800, 1024, 1280, 1366];
  /* the first set (from 4821, then 1–300) with a part that has boxes */
  const find = seed => { const g = U.generate(seed); let qn = 0, hit = null;
    g.sections.forEach((sec, si) => sec.items.forEach((it, ii) => { qn++; if (hit) return;
      const ps = it.type === 'parts' ? it.parts.map(p => ({ p, id: qn + p.label })) : it.type === 'solo' ? [{ p: it.part, id: String(qn) }] : [];
      /* bi: this part's place among its question's parts that have boxes (the worksheet prints one group of blanks a part);
         others: the question's other parts — a lettered question is "answered" on the map only when each of them is too */
      ps.forEach(({ p, id }, k) => { if (!hit && boxesOf(U, p)) hit = { seed, id, x: p, qn, pos: si + '.' + ii,
        bi: ps.slice(0, k).filter(o => boxesOf(U, o.p)).length, others: ps.filter((o, j) => j !== k) }; }); }));
    return hit; };
  let T = find(4821); for (let s = 1; !T && s <= 300; s++) T = find(s);
  if (!T) { console.log('T. no part with several boxes — skipped'); return; }
  const B = boxesOf(U, T.x), n = B.length, key = U.keyText(T.x), id = T.id;
  if (!Array.isArray(key) || key.length !== n) { F('Unit.keyText gives ' + JSON.stringify(key) + ' for a part with ' + n + ' boxes (one string per box)'); return; }
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  /* a clean start: the page saves a running set as it is put away (pagehide, the clock's pause), so: clear, reload, clear, reload */
  const clear = pg => pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  const fresh = async (pg, seed) => { await pg.goto(url + '#set-' + seed); for (let k = 0; k < 2; k++) { await clear(pg); await pg.reload(); await pg.waitForSelector('#paper .q', { state: 'attached' }); } await pg.waitForTimeout(120); };
  /* one box at a time (a Locator's fill: check/boxes.js wires page.fill to fill every box of the part) */
  const put = (pg, sel, v) => pg.locator(sel).fill(v == null ? '' : String(v));
  const fillBoxes = async (pg, pid, vals) => { for (let k = 0; k < n; k++) await put(pg, boxSel(pid, k), vals[k]); };
  const check = (pg, pid) => pg.evaluate(i => document.querySelector('[data-check="' + i + '"]').click(), pid);
  const st = pg => pg.evaluate(([pre, seed]) => JSON.parse(localStorage.getItem(pre + 'set.' + seed + '.all') || 'null'), [U.id + '.', T.seed]);
  const card = (pg, pid) => pg.$eval('#fb' + pid, e => e.innerText.replace(/\s+/g, ' ').trim()).catch(() => '');
  /* the boxed places of the test (28 Nov 2026, the lead's ruling after A7 Unit 7, whose box labels carry the question's numbers —
     "5 pounds: $", "w when g = 2:": counted by their labels' text, its places were 375 over 289 sets, about 870 page loads in one
     page, and the renderer's heap grew until it crashed): each place (section, item, part) once for each SHAPE of its boxes — how
     many, whether each has a label before it and a unit after it, its kind — the layouts this part exists to test, never their text.
     Each shape is measured once, where its labels and units are longest (the hardest to fit), over set 4821 and sets 1–300; a set
     is opened once for all its places. */
  const placesOf = () => { const places = {}, bySeed = {}, len = t => String(t || '').replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ' ').length;
    const scan = seed => { const g = U.generate(seed); let qn = 0;
      g.sections.forEach((sec, si) => sec.items.forEach((it, ii) => { qn++;
        const ps = it.type === 'parts' ? it.parts.map(q => ({ q, id: qn + q.label, pl: si + '.' + ii + '.' + q.label })) : it.type === 'solo' ? [{ q: it.part, id: String(qn), pl: si + '.' + ii }] : [];
        ps.forEach(({ q, id, pl }) => { const bx = boxesOf(U, q); if (!bx) return;
          pl += '|' + bx.map(x => (x.pre ? 'label ' : '') + '▢' + (x.unit ? ' unit' : '') + ' ' + (x.kind || q.kind || '')).join(', ');
          const L = bx.reduce((t, x) => t + len(x.pre) + len(x.unit), 0);
          if (!places[pl] || L > places[pl].L) places[pl] = { seed, L, P: { id, n: bx.length, unit: bx.map(x => !!x.unit), key: U.keyText(q) } }; }); })); };
    scan(4821); for (let s = 1; s <= 300; s++) scan(s);
    Object.values(places).forEach(o => (bySeed[o.seed] = bySeed[o.seed] || []).push(o.P));
    return { places, bySeed }; };
  /* … and a page for a run of sets, a fresh one (in a context of its own) every 40 sets: a guard, as each set opened leaves the
     renderer's heap a little larger */
  const batch = opts => { let c = null, pg = null, k = 0;
    return { page: async () => { if (!pg || k % 40 === 0) { if (c) await c.close(); c = await b.newContext(opts); pg = await c.newPage(); pg.on('pageerror', e => errs.push(e.message)); } k++; return pg; },
      close: async () => { if (c) await c.close(); c = null; pg = null; } }; };
  await fresh(p, T.seed);

  /* the boxes, their names and the keyboard's order */
  const dom = await p.evaluate(([id, n]) => { const out = [];
    for (let k = 0; k < n; k++) { const e = document.getElementById('a' + id + (k ? '_' + k : '')); if (!e) { out.push(null); continue; }
      const pre = e.parentNode.querySelector('.pre'); out.push({ label: e.getAttribute('aria-label') || '', part: e.getAttribute('data-part'), box: e.getAttribute('data-box'), pre: pre ? pre.textContent.trim() : '', shown: !!(pre && pre.getBoundingClientRect().width > 0) }); }
    const g = document.getElementById('a' + id) && document.getElementById('a' + id).closest('[role=group]');
    return { boxes: out, group: g ? g.getAttribute('aria-label') : '', extra: !!document.getElementById('a' + id + '_' + n) }; }, [id, n]);
  dom.boxes.forEach((d, k) => {
    if (!d) { F('box ' + (k + 1) + ' of ' + n + ' (#' + boxSel(id, k).slice(1) + ') is not on the page'); return; }
    const say = B[k].say || d.pre.replace(/\s*=\s*$/, '');
    if (!/question \S+/.test(d.label) || (say && d.label.indexOf(say) < 0)) F('box ' + (k + 1) + ' is named "' + d.label + '" (it should say its question and "' + say + '")');
    if (d.part !== id || d.box !== String(k)) F('box ' + (k + 1) + ' is not marked as its part\'s');
    if (B[k].pre && !d.shown) F('box ' + (k + 1) + '\'s label is not shown');
  });
  if (!/\d+ boxes/.test(dom.group)) F('the boxes are not a named group: "' + dom.group + '"');
  if (dom.extra) F('more boxes on the page than the unit gives');
  { await p.focus(boxSel(id, 0)); const order = [];
    for (let k = 0; k < n + 1; k++) { await p.keyboard.press('Tab'); order.push(await p.evaluate(() => { const a = document.activeElement; return a ? (a.id || (a.dataset && (a.dataset.check ? 'check' : a.dataset.rung ? 'hint' : '')) || a.tagName) : ''; })); }
    const want = B.slice(1).map((x, k) => boxSel(id, k + 1).slice(1)).concat(['check', 'hint']);
    if (order.join(',') !== want.join(',')) F('Tab from the first box goes ' + order.join(' → ') + ', not ' + want.join(' → ')); }
  /* one line while they fit, else even columns, at the widths below (and below them, every boxed part) */
  const lines = [];
  for (const w of WIDTHS) {
    await p.setViewportSize({ width: w, height: 844 }); await p.waitForTimeout(80); await settle(p);
    const r = await p.evaluate(([id, n]) => { const tops = [], rights = [], a = document.getElementById('a' + id).closest('.ans.boxes').getBoundingClientRect();
      for (let k = 0; k < n; k++) { const e = document.getElementById('a' + id + (k ? '_' + k : '')), b = e.closest('.bx').getBoundingClientRect(); tops.push(Math.round(e.getBoundingClientRect().top)); rights.push(b.right); }
      return { tops, right: Math.max.apply(null, rights), area: a.right, vw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, wd: Math.round(document.getElementById('a' + id).getBoundingClientRect().width) }; }, [id, n]);
    const L = await p.evaluate(LAY, [id]), e = lineRule(L); if (e) F('at ' + w + ' px ' + e);
    lines.push(w + ': ' + (new Set(r.tops).size <= 1 || Math.max.apply(null, r.tops) - Math.min.apply(null, r.tops) <= 3 ? 'one line' : 'columns'));
    if (r.right > r.area + 0.5) F('at ' + w + ' px a box goes past its answer area (' + Math.round(r.right) + ' of ' + Math.round(r.area) + ')');
    if (r.sw > r.vw + 1) F('at ' + w + ' px the page scrolls sideways (' + r.sw + ' of ' + r.vw + ')');
    if (r.wd < 44) F('at ' + w + ' px a box is ' + r.wd + ' px wide');
  }
  await p.setViewportSize({ width: 390, height: 844 });

  /* every part with boxes, its key typed in (so the previews show), at the widths below: the label and the unit on the box's row;
     every box, label, unit and preview inside its answer area and its question's card — not merely the screen (28 Nov 2026, the
     lead's ruling: A7 Unit 7's three "… pounds: $" boxes ran 122 px past their card at 1280 px, on a 1280 px screen); no two of a
     row's labels, boxes and units over each other; Check on the screen; one line while they fit, else even columns — each boxed
     place of the test in each shape of its boxes (placesOf, above), a page of its own every 40 sets */
  { const { places, bySeed } = placesOf(), bt = batch({ viewport: { width: 390, height: 844 } });
    let nMeas = 0, nCols = 0;
    for (const seed of Object.keys(bySeed)) {
      const q = await bt.page(); await fresh(q, +seed);
      for (const P of bySeed[seed]) if (Array.isArray(P.key)) for (let k = 0; k < P.n; k++) await put(q, boxSel(P.id, k), P.key[k]);
      for (const w of WIDTHS) {
        await q.setViewportSize({ width: w, height: 844 }); await q.waitForTimeout(60); await settle(q);
        for (const P of bySeed[seed]) {
          const r = await q.evaluate(([id, n]) => { const vw = document.documentElement.clientWidth, out = { vw, sw: document.documentElement.scrollWidth, boxes: [] };
            const R = e => { if (!e) return null; const b = e.getBoundingClientRect(); return b.width || b.height ? { t: b.top, b: b.bottom, l: b.left, r: b.right, m: (b.top + b.bottom) / 2 } : null; };
            for (let k = 0; k < n; k++) { const e = document.getElementById('a' + id + (k ? '_' + k : '')); if (!e) { out.boxes.push(null); continue; } const bx = e.closest('.bx');
              out.boxes.push({ inp: R(e), pre: R(bx && bx.querySelector('.pre')), unit: R(bx && bx.querySelector('.unit')), pv: R(bx && bx.querySelector('.pv')) }); }
            const e0 = document.getElementById('a' + id); out.area = R(e0 && e0.closest('.ans.boxes')); out.card = R(e0 && e0.closest('.q'));
            out.chk = R(document.querySelector('[data-check="' + id + '"]')); return out; }, [P.id, P.n]);
          const at = 'part ' + P.id + ' (set ' + seed + ') at ' + w + ' px: '; nMeas++;
          if (r.boxes.some(x => !x || !x.inp)) { F(at + 'a box is not shown'); continue; }
          r.boxes.forEach((x, k) => { const row = y => y.m >= x.inp.t - 2 && y.m <= x.inp.b + 2;
            if (x.pre && !row(x.pre)) F(at + 'box ' + (k + 1) + '\'s label is not on its box\'s row (label ' + Math.round(x.pre.m) + ', box ' + Math.round(x.inp.t) + '–' + Math.round(x.inp.b) + ')');
            if (x.unit && !row(x.unit)) F(at + 'box ' + (k + 1) + '\'s unit is not on its box\'s row (unit ' + Math.round(x.unit.m) + ', box ' + Math.round(x.inp.t) + '–' + Math.round(x.inp.b) + ')');
            [['box', x.inp], ['label', x.pre], ['unit', x.unit], ['preview', x.pv]].forEach(([wh, y]) => { if (!y) return;
              for (const [nm, c] of [['answer area', r.area], ['card', r.card]]) if (c && (y.r > c.r + 0.5 || y.l < c.l - 0.5)) F(at + 'box ' + (k + 1) + '\'s ' + wh + ' reaches past its ' + nm + ' (' + Math.round(y.l) + '–' + Math.round(y.r) + ' in ' + Math.round(c.l) + '–' + Math.round(c.r) + ')'); }); });
          { const bits = []; r.boxes.forEach((x, k) => [['box', x.inp], ['label', x.pre], ['unit', x.unit]].forEach(([wh, y]) => { if (y) bits.push({ y, w: 'box ' + (k + 1) + '\'s ' + wh }); }));
            for (let i = 0; i < bits.length; i++) for (let j = i + 1; j < bits.length; j++) { const a = bits[i].y, c = bits[j].y;
              if (a.r > c.l + 0.5 && c.r > a.l + 0.5 && a.b > c.t + 0.5 && c.b > a.t + 0.5) F(at + bits[i].w + ' and ' + bits[j].w + ' are over each other'); } }
          if (!r.chk || r.chk.r > r.vw + 0.5 || r.chk.l < -0.5) F(at + 'the Check button is off the screen');
          if (r.sw > r.vw + 1) F(at + 'the page scrolls sideways (' + r.sw + ' of ' + r.vw + ')');
          { const e = lineRule(await q.evaluate(LAY, [P.id])); if (e) F(at + e); else if (r.boxes.some((x, k) => k && Math.abs(x.inp.t - r.boxes[0].inp.t) > 3)) nCols++; }
        }
      }
    }
    await bt.close(); await p.setViewportSize({ width: 390, height: 844 }); await fresh(p, T.seed);
    T.every = Object.keys(places).length + ' boxed places, ' + nMeas + ' measured, ' + nCols + ' of them in even columns'; T.lines = lines.join(', '); }

  /* a box left empty is not a try; Enter goes on to the empty box */
  await fillBoxes(p, id, [key[0]].concat(Array(n - 1).fill(''))); await check(p, id); await p.waitForTimeout(60);
  { const c = await card(p, id), S = await st(p); if (!/Not counted yet/.test(c) || !/Fill in every box/.test(c)) F('one box filled: the card says "' + c.slice(0, 90) + '"');
    if (S && S.res && S.res[id] && S.res[id].tries) F('one box filled was counted as a try'); }
  await p.focus(boxSel(id, 0)); await p.press(boxSel(id, 0), 'Enter'); await p.waitForTimeout(40);
  { const a = await p.evaluate(() => document.activeElement && document.activeElement.id); if (a !== boxSel(id, 1).slice(1)) F('Enter in the first box with the next one empty went to ' + a); }

  /* a wrong answer: the key's boxes the other way round (a named mistake on most units), else the key with its first box that reads
     as a number plus 1 (never 987654 in each: a yes-or-no box reads that as nothing — A7 Unit 10's Q1, 27 Nov 2026) */
  const rev = key.slice().reverse(), wrong = JSON.stringify(rev) !== JSON.stringify(key) && U.judge.text(T.x, rev, { aShown: true, mode: 'practice' }).v === 'wrong' ? rev : wrongKey(key);
  await fillBoxes(p, id, wrong); await p.press(boxSel(id, n - 1), 'Enter'); await p.waitForTimeout(60);
  { const c = await card(p, id), S = await st(p); if (!/^✗ Not yet \S/.test(c)) F('a wrong pair ' + JSON.stringify(wrong) + ': the card says "' + c.slice(0, 90) + '"');
    if (!S || !S.res[id] || S.res[id].tries !== 1) F('a wrong pair is not one try: ' + JSON.stringify(S && S.res[id]));
    if (!S || JSON.stringify(S.ans[id]) !== JSON.stringify(wrong)) F('the saved answer is ' + JSON.stringify(S && S.ans[id]) + ', not one string per box');
    const own = U.judge.text(T.x, wrong, { aShown: true, mode: 'practice' }); const w0 = ((own.what || [])[0] || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
    const gen = /^Not one of the usual slips\./.test(w0);   /* the units' generic line: the kit shows "Look at:" and Hint 1 in its place (ui.js, item 2) */
    if (w0 && c.indexOf(w0.slice(0, 20)) < 0 && !(gen && /Look at:/.test(c))) F('the card does not carry the coach\'s words for it ("' + w0 + '")'); }
  for (let k = 1; k <= 3; k++) await p.evaluate(([i, k]) => { const x = document.querySelector('[data-rung="' + i + '"][data-to="' + k + '"]'); if (x) x.click(); }, [id, k]);
  if (!(await p.$('#st' + id + ' ol.sol li'))) F('the help ladder has no worked solution after a wrong pair');
  await p.click('[data-another="' + id + '"]'); await p.waitForTimeout(80);
  { const xid = id + 'x1', xa = await p.$(boxSel(xid, n - 1));
    if (!xa) F('"Try a similar one" has no ' + n + ' boxes');
    else { const xs = await p.evaluate(([pre, seed, base]) => { const S = JSON.parse(localStorage.getItem(pre + 'set.' + seed + '.all')); return S.more[base]; }, [U.id + '.', T.seed, id]);
      const g = U.generate(xs.seed), x = (() => { const [si, ii] = T.pos.split('.').map(Number), it = g.sections[si].items[ii]; return it.type === 'solo' ? it.part : it.parts.find(q => q.label === T.x.label); })();
      await fillBoxes(p, xid, U.keyText(x)); await check(p, xid); await p.waitForTimeout(60);
      const c = await card(p, xid); if (!/✓ Correct/.test(c)) F('the similar one\'s key in its boxes: "' + c.slice(0, 80) + '"'); } }

  /* the key: right on the first try, the point, saved, locked, restored */
  await fresh(p, T.seed); await fillBoxes(p, id, key); await check(p, id); await p.waitForTimeout(60);
  { const c = await card(p, id), S = await st(p); if (!/✓ Correct on the first try/.test(c)) F('the key ' + JSON.stringify(key) + ': "' + c.slice(0, 80) + '"');
    if (!S || !S.res[id] || !S.res[id].earned) F('the key in its boxes did not earn the point');
    const ro = await p.evaluate(([id, n]) => { const o = []; for (let k = 0; k < n; k++) o.push(document.getElementById('a' + id + (k ? '_' + k : '')).readOnly); return o; }, [id, n]);
    if (ro.some(x => !x)) F('a box is still open after a right answer: ' + ro.join(',')); }
  await p.reload(); await p.waitForSelector('#paper .q'); await p.waitForTimeout(100);
  { const vals = await p.evaluate(([id, n]) => { const o = []; for (let k = 0; k < n; k++) o.push(document.getElementById('a' + id + (k ? '_' + k : '')).value); return o; }, [id, n]);
    if (JSON.stringify(vals) !== JSON.stringify(key.map(String))) F('after a reload the boxes hold ' + JSON.stringify(vals));
    if (!/✓ Correct/.test(await card(p, id))) F('after a reload the part is not right'); }

  /* print: the worksheet's blanks, the key, My results */
  await p.click('#bMore'); await p.click('#bPrint'); await p.click('[data-print="wk"]'); await p.waitForTimeout(100);
  { const pr = await p.evaluate(([qn, bi]) => { const q = Array.from(document.querySelectorAll('#printview .pq'))[qn - 1]; if (!q) return null;
      const grp = Array.from(q.querySelectorAll('.pboxes'))[bi];   /* this part's own blanks: a lettered question may have another boxed part */
      return { boxes: Array.from(grp ? grp.querySelectorAll('.pbx') : []).map(x => (x.querySelector('.pre') || { textContent: '' }).textContent.trim()), rows: Array.from(document.querySelectorAll('#printview .pkey tr')).map(r => [r.cells[0].textContent.trim(), r.cells[1].textContent.replace(/\s+/g, ' ').trim()]) }; }, [T.qn, T.bi]);
    const want = B.map(x => (x.pre || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim());
    if (!pr || pr.boxes.length !== n || pr.boxes.join('|') !== want.join('|')) F('the worksheet\'s blanks for it: ' + JSON.stringify(pr && pr.boxes) + ', not ' + JSON.stringify(want));
    const row = pr && pr.rows.find(r => r[0] === String(id) || r[0] === String(T.qn)), kv = String(U.view.key(T.x)).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (!row || row[1] !== kv) F('the key\'s row is "' + (row && row[1]) + '", not the unit\'s key "' + kv + '"'); }
  await p.click('#pvClose'); await p.click('#bMore'); await p.click('#bPrint'); await p.click('[data-print="res"]'); await p.waitForTimeout(100);
  { const t = await p.evaluate(id => { const r = Array.from(document.querySelectorAll('#printview .pans2 tr')).find(x => x.cells[0] && x.cells[0].textContent.trim() === id); return r ? r.cells[1].textContent : ''; }, String(id));
    if (key.some(k => t.replace(/−/g, '-').indexOf(String(k).replace(/−/g, '-')) < 0)) F('My results shows "' + t + '" for the boxes ' + JSON.stringify(key)); }
  await p.click('#pvClose');

  /* Like the real test: one box at Finish is a miss that says why; the key in its boxes is right at Finish */
  for (const full of [false, true]) {
    await fresh(p, T.seed); await p.click('.mode button[data-mode="test"]'); await p.waitForTimeout(60);
    await fillBoxes(p, id, full ? key : [key[0]].concat(Array(n - 1).fill('')));
    await p.click('#bFinish'); await p.click('#cy'); await p.waitForTimeout(120);
    const S = await st(p), R = S && S.res[id];
    if (full ? !(R && R.v === 'right') : !(R && R.v === 'wrong' && /Fill in every box/.test(R.unreadMsg || ''))) F('Like the real test, ' + (full ? 'every box' : 'one box') + ' filled at Finish: ' + JSON.stringify(R));
  }

  /* the keypad on a touch screen: it moves to the box being typed in, and a key goes in at that box's caret */
  { const tc = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), t = await tc.newPage(); await fresh(t, T.seed);
    await t.focus(boxSel(id, n - 1)); await t.waitForTimeout(60);
    const ks = await t.evaluate(() => { const k = document.querySelector('.keys'); return k && !k.hidden ? Array.from(k.querySelectorAll('button:not([hidden])')).map(b => b.dataset.k) : []; });
    if (ks.length) { const lab = ks[0]; await put(t, boxSel(id, n - 1), '5'); await t.evaluate(i => { const e = document.getElementById(i); e.focus(); e.setSelectionRange(0, 0); }, boxSel(id, n - 1).slice(1));
      await t.click('.keys button[data-k="' + lab + '"]'); const v = await t.$eval(boxSel(id, n - 1), e => e.value), v0 = await t.$eval(boxSel(id, 0), e => e.value);
      const kd = (U.keypad || []).find(k => k.label === lab), ins = kd && kd.tpl ? '()/()' : kd && kd.ins ? String(kd.ins(B[n - 1].kind)) : lab;   /* what the page puts in (ui.js): a key's ins(kind), else its label */
      const want = kd && kd.set ? ins : ins + '5';   /* a key that says set: true writes its text over the whole box (27 Nov 2026) */
      if (v !== want || v0 !== '') F('the keypad key "' + lab + '" in the last box gave "' + v + '" there, not "' + want + '", and "' + v0 + '" in the first'); }
    await tc.close(); }

  /* the keypad over its box's own row (28 Nov 2026, ruling 27: at 360 the Yes and No keys sat over the y box when Q1's two boxes
     wrapped to two rows), and a key that sets the box spoken by its label ("Yes", not "Insert yes"): on a touch screen at 360 and
     390, each box of every boxed place that wraps there — the keypad below the rows before the box's own, above that row, over no
     box and on the screen */
  { const { bySeed } = placesOf();
    let nWrap = 0, nFocus = 0, nLater = 0;
    for (const w of [360, 390]) {
      const bt = batch({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true });
      if (w === 360) { const t = await bt.page(); await fresh(t, T.seed); await t.focus(boxSel(id, n - 1)); await t.waitForTimeout(60);   /* the keypad joins the page at a box's focus; every key is in it, shown or not */
        const said = await t.evaluate(() => Array.from(document.querySelectorAll('.keys button')).map(b => [b.dataset.k, b.getAttribute('aria-label')]));
        /* a unit's key that no answer of the unit uses is not on the page at all (ui.js's used(), from the page's KIT_KEYSET: a unit
           with a lesson bank; 1 Dec 2026, A7 Unit 11's "/" once it had one): there is nothing to speak */
        const kset = await t.evaluate(() => window.KIT_KEYSET || null), KNOWN = ['−', '×', '/', 'a/b', '^', '√', 'π', '.', '(', ')', '=', '<', '≤', '≥', '>'];
        const onPage = k => !kset || (k.label === '× 10^' ? ['×', '^'] : k.label === 'xⁿ' ? ['^'] : [k.label]).every(x => KNOWN.indexOf(x) < 0 || kset.indexOf(x) >= 0);
        (U.keypad || []).filter(onPage).forEach(k => { const got = (said.find(x => x[0] === k.label) || [])[1], want = k.set ? k.label : 'Insert ' + (k.say || k.label);
          if (got !== want) F('the keypad key "' + k.label + '" is spoken "' + got + '", not "' + want + '"' + (k.set ? ' (it sets the box)' : '')); }); }
      for (const seed of Object.keys(bySeed)) {
        const t = await bt.page(); await fresh(t, +seed); await settle(t);
        for (const P of bySeed[seed]) {
          const L = await t.evaluate(LAY, [P.id]); if (!L || new Set(L.pairs.map(x => Math.round(x.t))).size < 2) continue; nWrap++;
          for (let k = 0; k < P.n; k++) {
            await t.focus(boxSel(P.id, k)); await t.waitForTimeout(60); await settle(t);
            const r = await t.evaluate(([id, n]) => { const kp = document.querySelector('.keys'); if (!kp || kp.hidden || !kp.querySelector('button:not([hidden])')) return null;
              const R = e => { const b = e.getBoundingClientRect(); return { t: b.top, b: b.bottom, l: b.left, r: b.right }; }, bx = [];
              for (let j = 0; j < n; j++) bx.push(R(document.getElementById('a' + id + (j ? '_' + j : '')).closest('.bx')));
              return { keys: R(kp), bx, vw: document.documentElement.clientWidth }; }, [P.id, P.n]);
            if (!r) continue; nFocus++;
            const me = r.bx[k], row = r.bx.filter(x => Math.abs(x.t - me.t) <= 3), before = r.bx.filter(x => x.t < me.t - 3), at = 'part ' + P.id + ' (set ' + seed + ') at ' + w + ' px, box ' + (k + 1) + ': ';
            if (before.length) nLater++;
            if (r.keys.b > Math.min.apply(null, row.map(x => x.t)) + 1) F(at + 'the keypad (' + Math.round(r.keys.t) + '–' + Math.round(r.keys.b) + ') is not above the box\'s own row (' + Math.round(me.t) + ')');
            else if (before.some(x => x.b > r.keys.t + 1)) F(at + 'the keypad (' + Math.round(r.keys.t) + '–' + Math.round(r.keys.b) + ') sits over the row before the box\'s own (' + before.map(x => Math.round(x.t) + '–' + Math.round(x.b)).join(', ') + ')');
            if (r.bx.some(x => x.b > r.keys.t + 1 && x.t < r.keys.b - 1)) F(at + 'the keypad covers a box');
            if (r.keys.r > r.vw + 0.5 || r.keys.l < -0.5) F(at + 'the keypad goes past the screen (' + Math.round(r.keys.l) + '–' + Math.round(r.keys.r) + ' of ' + r.vw + ')');
          }
        }
      }
      await bt.close();
    }
    T.keysRow = nWrap + ' wrapped places at 360/390, ' + nFocus + ' boxes focused, ' + nLater + ' in a later row';
    if (!nWrap) console.log('T. no boxed place wraps at 360 or 390 — the keypad over a later row is not checked'); }

  /* one question at a time: answered only when every box is filled */
  { const pc = await rawContext({ viewport: { width: 1280, height: 800 } }), q = await pc.newPage(); q.on('pageerror', e => errs.push(e.message));
    await fresh(q, T.seed); await q.waitForTimeout(80);
    const go = await q.$('#pgStart'); if (go) await go.click(); await q.waitForTimeout(80);
    const tap = await q.$('#pgGrid [data-pgi="' + (T.qn - 1) + '"]'); if (tap) { await tap.click(); await q.waitForTimeout(80); }
    const lab = async () => q.$eval('#pgGrid [data-pgi="' + (T.qn - 1) + '"]', e => e.getAttribute('aria-label')).catch(() => '');
    /* a lettered question: its other typed parts are filled first, so the map's word turns on this part's boxes alone; with
       a part this check cannot type (a choice, a graph to build) only the "not answered" half is held */
    let all = true;
    for (const o of T.others) { const kt = U.keyText(o.p), bo = boxesOf(U, o.p);
      if (o.p.kind === 'mc' || o.p.kind === 'nline' || o.p.kind === 'cgraph' || o.p.kind === 'lgraph' || kt == null || (bo && !Array.isArray(kt))) { all = false; continue; }
      if (bo) { for (let k = 0; k < bo.length; k++) await put(q, boxSel(o.id, k), kt[k]); } else await put(q, boxSel(o.id, 0), kt); }
    await put(q, boxSel(id, 0), key[0]); await q.waitForTimeout(80); const a1 = await lab();
    for (let k = 1; k < n; k++) await put(q, boxSel(id, k), key[k]); await q.waitForTimeout(80); const a2 = await lab();
    if (!/not answered/.test(a1) || (all && !/, answered/.test(a2))) F('the pager\'s map: one box filled "' + a1 + '", every box "' + a2 + '"');
    await pc.close(); }
  if (errs.length) F('page errors: ' + errs.slice(0, 3).join(' | '));
  await ctx.close();
  console.log('T. several boxes: ' + (teacher ? 'teacher copy, ' : '') + 'U' + (T.qn) + ' (set ' + T.seed + ', ' + n + ' boxes: ' + B.map(x => x.say || '').join(', ') + ') — names, Tab order, the line at ' + WIDTHS.join('/') + ' (' + T.lines + '; one line while they fit, else even columns), every boxed part at ' + WIDTHS.join('/') + ', each piece inside its answer area and card, none over another (' + T.every + '), a box left empty, Enter, a wrong pair, the ladder, a similar one, the key, saved and restored, print, Like the real test, the keypad, the keypad over its box\'s row (' + (T.keysRow || 'no wrapped boxes') + '), the pager');
};
