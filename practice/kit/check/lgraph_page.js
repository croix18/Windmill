/* check/page.js part Y — a line the student graphs on a coordinate grid (kit kind lgraph, lgraph.js; 27 Nov 2026 — Croix chose "Plot
   on a grid" for A7 Unit 10's "Graph the line"), on a unit that has one (sets 11, 4821, 12–15, then 1–300; else skipped). On the
   student page and the teacher copy:
   - untouched: the grid (role=application, one Tab stop, named), its numbers along the left and bottom edges and its axis names
     as lgraph.js lays them out, no point and no line, Start over disabled, the line under it saying what to do, the live line
     saying the grid, no text box, 44 px controls, nothing past 360 or 390;
   - a tap (the ghost and its readout while the pointer is down, the point on release, the focus, the saved point, the live line),
     a second tap and the line drawn, a tap on a point that takes it away, a drag that moves a point; the keys (Home, → ← ↑ ↓ one
     grid line, Space places, Enter takes away, the cursor's words, the cursor shown for the keyboard and not after a tap); a third
     point on the line and the words; never a fourth (its words); a touch just past the grid's edge, inside the touch zone's
     margin (0.6 of a square, 8 units at most: ruling 19), snaps to the edge;
   - not a try: nothing placed ("Tap a point on the grid to start."), one point ("Place a second point."); the key placed by the
     keys is ✓ on the first try with its point, and locks; a reload brings the points back; each `which` — three points off one
     line, the start, the slope (and a story's domain) — its own line, in the unit's words when it gives them, one try each;
   - Hint 3 ends on the key's line drawn with its words; "Try a similar one" opens a fresh grid in focus; a story's line — the
     student's own — is drawn across the window, past its domain too, and Home goes to its first end's column (28 Nov 2026, ruling
     20: a domain is for judging and drawing the key); under Node over sets 1–300, every part's line through two key points and
     each of its four choices reach the window's edges, no two choices the same line;
   - print: the worksheet's blank grid (squares at least 5 mm, black ink, no controls, no point, under the part's line) and the
     key's line drawn with its words; the teacher copy's key graph under the item, its test forms' blank grids and their keys'
     graphs, the all-multiple-choice paper's four different lines (no dots, the key's place from the question) under its line,
     their numbers at 9 pt or more at a printed page's width, two by two (ruling 26);
   - a touch screen at 390 and 360 (a tap places, two draw the line, no keypad, nothing past the edge; a finger on a grid's numbers
     and on a story grid's y and x numbers scrolls and places nothing: ruling 19); the pager's map (answered with two points, the
     question's other parts answered with their keys — a part with boxes box by box, 29 Nov 2026); the unit's tallest grid on a
     window shorter than it (K7, 29 Nov 2026: never drawn under its text's floors, the page scrolls) — by keyboard the cursor stays
     on the screen from the top row to the bottom one and Space places at both, by touch a tap places at the top, a finger on the y
     numbers scrolls down, a tap places at the bottom; every stroke and word ≥ 3:1 in the dark; no motion.
   - every grid kind of the unit (each part's window, steps, numbering and names over set 4821 and sets 1–300, and the check's own
     part to 2,000) drawn as the page draws it at 360, 390 and 1280 px: every two axis numbers at least a space apart (0.3 of their
     size; 28 Nov 2026, ruling 49); every number the graph shows or speaks, 1,000 and up, with its thousands comma, keyText plain
     (ruling 51).
   KIT_LG_SHOTS=<folder> saves screenshots of each state at 390 and 1280, light and dark, and of the paper. */
'use strict';
const path = require('path'), fs = require('fs');
const LGF = require('./lgraph.js'), LG = LGF.LG, { boxesOf, boxSel } = require('./boxes.js');
module.exports = async function partY(b, rawContext, url, U, dir, fail) {
  const F = m => fail('Y. line on a grid: ' + m), teacher = /^teacher$/.test(path.basename(dir)), SHOTS = process.env.KIT_LG_SHOTS || '';
  const find = (seed, want) => { const g = U.generate(seed); let qn = 0, hit = null;
    g.sections.forEach((sec, si) => sec.items.forEach((it, ii) => { qn++; if (hit) return;
      const ps = it.type === 'parts' ? it.parts.map((p, pi) => ({ p, id: qn + p.label, pi })) : it.type === 'solo' ? [{ p: it.part, id: String(qn), pi: -1 }] : [];
      ps.forEach(({ p, id, pi }) => { if (!hit && p.kind === 'lgraph' && want(p)) hit = { seed, id, x: p, qn, item: it, pos: si + '.' + ii + '.' + pi }; }); }));
    return hit; };
  const seek = want => { let t = null; for (const s of [11, 4821, 12, 13, 14, 15]) if (!t) t = find(s, want); for (let s = 1; !t && s <= 300; s++) t = find(s, want); return t; };
  const T = seek(p => !p.domain && LG.keyGrid(p).length >= 3) || seek(p => !p.domain) || seek(() => true);
  if (!T) { console.log('Y. no line on a grid to build on this unit — skipped'); return; }
  /* a story's graph: one whose line goes on inside the window past its domain if any set has one — only there can a point past the
     domain be placed, and the segment's ends be told from the window's edges */
  const cmpQ = (a, c) => { const d = a.n * c.d - c.n * a.d; return d < BigInt(0) ? -1 : d > BigInt(0) ? 1 : 0; };
  const pastOf = p => { const S = LG.spec(p); if (!S.dom) return null; const q = LG.keyGrid(Object.assign({}, p, { domain: undefined })).find(q => cmpQ(q.x, S.dom[0]) < 0 || cmpQ(q.x, S.dom[1]) > 0); return q ? [LG.kstr(q.x), LG.kstr(q.y)] : null; };
  const TD = seek(p => !!p.domain && !!pastOf(p)) || seek(p => !!p.domain); let domTried = false;
  /* 28 Nov 2026, ruling 20: a line the student draws crosses the window, clipped to it, whatever the domain (a domain is for judging
     and for the key). acrossOf: y = m·x + b clipped to the window, its two ends in the drawing's units, left to right — worked out
     here, apart from lgraph.js; near: a drawn line's ends are those */
  const qn = r => Number(r.n) / Number(r.d);
  const acrossOf = (part, m, b) => { const S = LG.spec(part), g = LG.geom(part), x0 = qn(S.x0), x1 = qn(S.x1), y0 = qn(S.y0), y1 = qn(S.y1); let lo = x0, hi = x1;
    if (m !== 0) { const a = (y0 - b) / m, c = (y1 - b) / m; lo = Math.max(lo, Math.min(a, c)); hi = Math.min(hi, Math.max(a, c)); } else if (b < y0 || b > y1) return null;
    const P = x => [g.mL + (x - x0) / qn(S.xs) * g.C, g.mT + (g.ny - (m * x + b - y0) / qn(S.ys)) * g.C]; return hi > lo ? [P(lo), P(hi)] : null; };
  const lineOf2 = pts => { const [a, c] = pts.map(v => [qn(LG.num(v[0])), qn(LG.num(v[1]))]), m = (c[1] - a[1]) / (c[0] - a[0]); return { m, b: a[1] - m * a[0] }; };
  const near = (ln, want) => { if (!ln || !want) return false; const d = [[ln[0], ln[1]], [ln[2], ln[3]]].sort((u, v) => u[0] - v[0] || u[1] - v[1]); return d.every((e, k) => Math.hypot(e[0] - want[k][0], e[1] - want[k][1]) <= 0.8); };
  /* … and over sets 1–300, in Node: every grid's own line (two of its key's points) and the paper's four graphs reach the window's
     edge at both ends — none drawn as a shorter segment, the key's included — and no two of the four are the same line */
  let sweepN = 0; { const bad = [], ends = h => { const m = /<line class="lgln" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/.exec(h); return m ? [+m[1], +m[2], +m[3], +m[4]] : null; };
    for (let s0 = 1; s0 <= 300; s0++) U.generate(s0).sections.forEach(sec => sec.items.forEach(it => (it.type === 'parts' ? it.parts : it.type === 'solo' ? [it.part] : []).forEach(pt => {
      if (pt.kind !== 'lgraph') return; sweepN++; const S = LG.spec(pt), kp = LG.keyGrid(pt).map(z => [LG.kstr(z.x), LG.kstr(z.y)]);
      if (kp.length >= 2) { const e = ends(LG.svg(pt, kp.slice(0, 2), { mode: 'key' })), l = lineOf2(kp.slice(0, 2)); if (!near(e, acrossOf(pt, l.m, l.b))) bad.push('set ' + s0 + ' ' + LG.keyText(pt) + ': the student\'s line ' + JSON.stringify(e)); }
      const four = LG.choices(pt, typeof U.choices === 'function' ? U.choices(pt) || [] : []);
      if (four) { const es = four.map(l => ends(LG.svg(pt, null, { mode: 'key', line: l })));
        four.forEach((l, k) => { if (!near(es[k], acrossOf(pt, qn(LG.num(l.m)), qn(LG.num(l.b))))) bad.push('set ' + s0 + ' ' + LG.keyText(pt) + ': graph ' + 'ABCD'[k] + ' of the four ' + JSON.stringify(es[k])); });
        if (new Set(four.map(l => qn(LG.num(l.m)) + '|' + qn(LG.num(l.b)))).size !== 4) bad.push('set ' + s0 + ': two of the four graphs are one line'); } })));
    if (bad.length) F(bad.length + ' lines short of the window\'s edge (or alike) over sets 1–300: ' + bad.slice(0, 3).join(' | ')); }
  /* every number the graph shows or speaks carries the page's thousands comma from 1,000 up, and keyText keeps its plain form (28 Nov
     2026, ruling 51: A7 Unit 10 set 12000 Q9(b), "1000, 1200" on the axis and "(8, 1400)" in the live line) — under Node, over sets
     1–300 and a part of the check's own whose axis counts to 2,000: the axis numbers, the live line for the key's points, the readout
     and the cursor at each of them, the key's words, the four graphs' words, the ladder's lines, the kit's line for each `which` */
  const OWN = { kind: 'lgraph', label: '', grid: { x: [0, 10], y: [0, 2000], xs: 1, ys: 100, yn: 2, xname: 'time in hours', yname: 'height in feet' }, line: { m: '150', b: '500' }, domain: [0, 10] };
  const PLAIN = /(^|[^\d.,])\d{4,}/;   /* four digits or more in a row that are not a decimal's tail: a number with no comma */
  let commaN = 0; { const bad = [], see = (w, t) => { commaN++; const m = PLAIN.exec(String(t)); if (m) bad.push(w + ': "' + String(t).slice(Math.max(0, m.index - 24), m.index + 28) + '"'); };
    const parts = [['the check\'s own part', OWN]];
    for (let s0 = 1; s0 <= 300; s0++) { let qn = 0; U.generate(s0).sections.forEach(sec => sec.items.forEach(it => { qn++; (it.type === 'parts' ? it.parts.map(q => [q, qn + q.label]) : it.type === 'solo' ? [[it.part, String(qn)]] : []).forEach(([pt, pid]) => { if (pt.kind === 'lgraph') parts.push(['set ' + s0 + ' ' + pid, pt]); }); })); }
    parts.forEach(([w, pt]) => { const g = LG.geom(pt), ka = LG.keyAns(pt);
      g.xl.concat(g.yl).forEach(l => see(w + ', the axis', l.t));
      see(w + ', the live line', LG.say(pt, ka)); see(w + ', the key', LG.keyWords(pt));
      ka.forEach(q => { const ij = LG.idx(pt, q[0], q[1]); see(w + ', the readout', LG.at(pt, ij.i, ij.j)); see(w + ', the cursor', LG.cursorWords(pt, ka, ij.i, ij.j)); });
      (LG.choices(pt, typeof U.choices === 'function' && pt !== OWN ? U.choices(pt) || [] : []) || []).forEach(l => see(w + ', the four graphs', LG.choiceWords(pt, l)));
      const r = LG.rungs(pt); [r.notice, r.first && r.first.say].concat((r.steps || []).map(z => z.say)).forEach(t => { if (t) see(w + ', the ladder', t); });
      ['points', 'start', 'slope'].concat(LG.spec(pt).dom ? ['domain'] : []).forEach(wh => see(w + ', the kit\'s line for ' + wh, LG.defaultLine(pt, wh)));
      if (LG.keyText(pt) !== 'lgraph:' + ka.map(q => q.join(',')).join('|') || ka.some(q => q.some(v => /,/.test(v)))) bad.push(w + ': keyText ' + LG.keyText(pt) + ' is not plain'); });
    if (!/^0 200 400 600 800 1,000 1,200 1,400 1,600 1,800 2,000$/.test(LG.geom(OWN).yl.map(l => l.t).join(' '))) bad.push('the check\'s own part numbers its axis ' + LG.geom(OWN).yl.map(l => l.t).join(' '));
    if (bad.length) F(bad.length + ' numbers of 1,000 or more shown or spoken without a comma (or keyText not plain): ' + bad.slice(0, 4).join(' | ')); }
  const id = T.id, key = LG.keyAns(T.x), all = LG.keyGrid(T.x).map(q => [LG.kstr(q.x), LG.kstr(q.y)]), G = LG.geom(T.x), errs = [];
  const geomOf = p => { const g = LG.geom(p); return { W: g.W, H: g.H, mL: g.mL, mT: g.mT, C: g.C, ny: g.ny, nx: g.nx }; };
  const pre = U.id + '.';
  const fresh = async (pg, s0) => { await pg.goto('about:blank'); await pg.goto(url + '#set-' + (s0 || T.seed)); await pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} }); await pg.goto(url + '#set-' + (s0 || T.seed)); await pg.reload(); await pg.waitForSelector('#paper .q', { state: 'attached' }); await pg.waitForTimeout(150);
    if (teacher) await pg.waitForFunction(() => window.TEACHER && window.TEACHER.ready && window.TEACHER.ready(), null, { timeout: 8000 }).catch(() => {}); };
  const st = (pg, s0) => pg.evaluate(([k, s]) => JSON.parse(localStorage.getItem(k + 'set.' + s + '.all') || 'null'), [pre, s0 || T.seed]);
  const ans = async (pg, i, s0, part) => { const s = await st(pg, s0); return LG.norm(part || T.x, s && s.ans ? s.ans[i || id] : null); };
  const resOf = async (pg, i) => { const s = await st(pg); return (s && s.res && s.res[i || id]) || {}; };
  const at = (pg, i, j, part, gid) => pg.evaluate(([gid, i, j, g]) => { const s = document.querySelector('#lgg' + gid + ' svg'); s.scrollIntoView({ block: 'center' }); const r = s.getBoundingClientRect(), k = r.width / g.W;
    return { x: r.left + (g.mL + i * g.C) * k, y: r.top + (g.mT + (g.ny - j) * g.C) * k }; }, [gid || id, i, j, geomOf(part || T.x)]);
  const atPt = (pg, q, part, gid) => { const ij = LG.idx(part || T.x, q[0], q[1]); return at(pg, ij.i, ij.j, part, gid); };
  const check = (pg, i) => pg.evaluate(i => document.querySelector('[data-check="' + i + '"]').click(), i || id);
  const card = (pg, i) => pg.$eval('#fb' + (i || id), e => e.textContent.replace(/\s+/g, ' ').trim());
  const more = async pg => { if (await pg.isHidden('#mMenu')) await pg.click('#bMore'); };
  const look = (pg, i) => pg.evaluate(id => { const w = document.querySelector('[data-lgw="' + id + '"]'), c = document.getElementById('lgg' + id), s = c && c.querySelector('svg'), rd = document.getElementById('lgr' + id);
    const vis = e => !!e && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
    return { w: !!w, role: c && c.getAttribute('role'), label: c && c.getAttribute('aria-label'), tab: c && c.tabIndex, pts: s ? Array.from(s.querySelectorAll('.lgpt')).map(e => [e.dataset.x, e.dataset.y]) : [], lines: s ? s.querySelectorAll('.lgln').length : 0,
      line: s && s.querySelector('.lgln') ? ['x1', 'y1', 'x2', 'y2'].map(k => +s.querySelector('.lgln').getAttribute(k)) : null,
      ghost: s ? s.querySelectorAll('.lggh').length : 0, cur: s && s.querySelector('.lgcur') ? vis(s.querySelector('.lgcur')) : false, rd: rd ? rd.textContent : '', rdOn: !!(rd && getComputedStyle(rd).visibility === 'visible'), rdSide: rd && rd.classList.contains('r') ? 'right' : 'left',
      say: (document.getElementById('lgy' + id) || {}).textContent || '', curSay: (document.getElementById('lgk' + id) || {}).textContent || '', how: (document.getElementById('lgh' + id) || {}).textContent || '',
      focus: document.activeElement ? document.activeElement.id : '', nums: s ? Array.from(s.querySelectorAll('.lgn')).map(t => t.textContent) : [], names: s ? Array.from(s.querySelectorAll('.lgname')).map(t => t.textContent) : [],
      clr: w && w.querySelector('.lgclr') ? { dis: w.querySelector('.lgclr').disabled, h: w.querySelector('.lgclr').getBoundingClientRect().height } : null, input: w ? w.querySelectorAll('input').length : -1,
      chk: (document.querySelector('[data-check="' + id + '"]') || { getBoundingClientRect: () => ({ height: 0 }) }).getBoundingClientRect().height, lock: c ? c.getAttribute('aria-disabled') : null, sx: document.documentElement.scrollWidth }; }, i || id);
  const shot = async (pg, name, i) => { if (!SHOTS) return; try { fs.mkdirSync(SHOTS, { recursive: true }); const q = await pg.$('.q:has([data-host="' + (i || id) + '"])'); if (q) await q.screenshot({ path: path.join(SHOTS, name + '.png') }); } catch (e) {} };
  const judgeIn = (pg, g, t) => pg.evaluate(([pos, g, seed]) => { const P = pos.split('.').map(Number), x = Unit.generate(seed).sections[P[0]].items[P[1]], pt = P[2] >= 0 ? x.parts[P[2]] : x.part;
    const f = Kit.LG.judge(pt, g, { prevOk: false }, Unit.judge.lgraph), d = document.createElement('div'); d.innerHTML = (f.what || [])[0] || ''; return { v: f.v, which: f.which, want: d.textContent.replace(/\s+/g, ' ').trim() }; }, [(t || T).pos, g, (t || T).seed]);
  const wantNums = g => g.yl.map(l => l.t).concat(g.xl.map(l => l.t));
  const same = (a, b2) => JSON.stringify(a) === JSON.stringify(b2);

  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await fresh(p);
  /* untouched */
  { const L = await look(p);
    if (!L.w || L.role !== 'application' || L.tab !== 0 || !/^Coordinate grid, question /.test(L.label || '')) F('no grid to plot on for ' + id + ': ' + JSON.stringify({ role: L.role, tab: L.tab, label: L.label }));
    if (L.pts.length || L.lines || L.ghost) F('an untouched grid shows ' + JSON.stringify({ pts: L.pts, lines: L.lines, ghost: L.ghost }));
    if (!same(L.nums, wantNums(G))) F('the numbers are ' + L.nums.join(' ') + ', not ' + wantNums(G).join(' '));
    if (!same(L.names, [LG.spec(T.x).xname, LG.spec(T.x).yname])) F('the axis names are ' + JSON.stringify(L.names));
    if (!L.clr || !L.clr.dis || L.clr.h < 44 || L.chk < 44) F('Start over / Check: ' + JSON.stringify(L.clr) + ', Check ' + L.chk + ' px');
    if (L.how !== LG.HOW) F('the line under the grid is "' + L.how + '"');
    if (L.say !== LG.say(T.x, [])) F('the live line says "' + L.say + '"');
    if (L.input) F('the graph has a text box');
    if (L.sx > 391) F('the page scrolls sideways at 390 (' + L.sx + ')'); }
  await shot(p, '390-light-1-empty');
  /* the axis numbers never touch (28 Nov 2026, ruling 49: A7 Unit 10 set 15151 Q8, a −8…8 grid numbered on every line, ran them
     together, "−8−7−6…", gaps under a pixel): every grid kind of the unit — each lgraph part's window, steps, numbering and names over
     set 4821 and sets 1–300, and the check's own part to 2,000 — drawn as the page draws it (the widget, in this part's own column) at
     360, 390 and 1280 px: two numbers side by side on the x-axis at least a space apart (0.3 of their drawn size: a −6…6 grid numbered
     on every line is 4.8 px apart at 360, its space 3.8; a −7…7 grid 2.0 px and a −8…8 one −0.2, the two the review found run
     together), two on the y-axis a space apart beyond a digit's height; and no number of four digits or more without its comma */
  let gapN = 0, gapKinds = 0; { const kinds = {}, kindOf = pt => JSON.stringify(pt.grid || null);
    const scanK = s0 => { let qn = 0; U.generate(s0).sections.forEach(sec => sec.items.forEach(it => { qn++; (it.type === 'parts' ? it.parts.map(q => [q, qn + q.label]) : it.type === 'solo' ? [[it.part, String(qn)]] : []).forEach(([pt, pid]) => {
      if (pt.kind === 'lgraph' && !kinds[kindOf(pt)]) kinds[kindOf(pt)] = { where: 'set ' + s0 + ' ' + pid, x: pt }; }); })); };
    scanK(4821); for (let s0 = 1; s0 <= 300; s0++) scanK(s0); if (!kinds[kindOf(OWN)]) kinds[kindOf(OWN)] = { where: 'the check\'s own part', x: OWN };
    const list = Object.values(kinds), worst = {}, nocomma = []; gapKinds = list.length;
    for (const w of [360, 390, 1280]) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(80);
      const res = await p.evaluate(([id, parts]) => { const w0 = document.querySelector('[data-lgw="' + id + '"]'), host = document.createElement('div'), out = []; w0.parentNode.insertBefore(host, w0.nextSibling);
        parts.forEach(pt => { host.innerHTML = Kit.LG.widget('zzgap', pt, [], { label: 'x' }); const sv = host.querySelector('svg'), k = sv.getBoundingClientRect().width / sv.viewBox.baseVal.width;
          const box = e => { const r = e.getBoundingClientRect(); return { t: e.textContent, l: r.left, r: r.right, cy: (r.top + r.bottom) / 2 }; };
          const xs = Array.from(sv.querySelectorAll('.lgnx')).map(box).sort((a, c) => a.l - c.l), ys = Array.from(sv.querySelectorAll('.lgny')).map(box).sort((a, c) => a.cy - c.cy);
          const fs = parseFloat(getComputedStyle(sv.querySelector('.lgn')).fontSize) * k, dig = 0.75 * fs; let min = Infinity, at = '';   /* the numbers' size and a digit's height, drawn */
          for (let i = 1; i < xs.length; i++) { const g = xs[i].l - xs[i - 1].r; if (g < min) { min = g; at = xs[i - 1].t + ' and ' + xs[i].t; } }
          for (let i = 1; i < ys.length; i++) { const g = ys[i].cy - ys[i - 1].cy - dig; if (g < min) { min = g; at = ys[i].t + ' and ' + ys[i - 1].t; } }
          out.push({ min, need: 0.3 * fs, at, texts: xs.concat(ys).map(b => b.t) }); });   /* a space: 0.3 of the size */
        host.remove(); return out; }, [id, list.map(k => k.x)]);
      res.forEach((r, k) => { gapN++; const kk = list[k].where; if (r.min < r.need && (!worst[kk] || r.min < worst[kk].min)) worst[kk] = { min: r.min, need: r.need, at: r.at, w };
        r.texts.forEach(t => { if (PLAIN.test(t) && nocomma.indexOf(kk + ' "' + t + '"') < 0) nocomma.push(kk + ' "' + t + '"'); }); });
    }
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(80);
    const ws = Object.keys(worst); if (ws.length) F(ws.length + ' of ' + list.length + ' grid kinds draw two axis numbers closer than a space: ' + ws.slice(0, 4).map(k => k + ' (' + JSON.stringify(kinds[Object.keys(kinds).find(z => kinds[z].where === k)].x.grid) + ') at ' + worst[k].w + ' px, ' + worst[k].at + ' ' + worst[k].min.toFixed(1) + ' px apart (a space is ' + worst[k].need.toFixed(1) + ')').join(' | '));
    if (nocomma.length) F('axis numbers drawn without their comma: ' + nocomma.slice(0, 4).join(', ')); }
  /* a tap: the ghost and the readout while down, the point on release; a second tap and the line; a tap on a point takes it away */
  { let m = await atPt(p, key[0]); await p.mouse.move(m.x, m.y); await p.mouse.down(); await p.waitForTimeout(30);
    let L = await look(p); const want0 = LG.at(T.x, LG.idx(T.x, key[0][0], key[0][1]).i, LG.idx(T.x, key[0][0], key[0][1]).j);
    if (L.ghost !== 1 || L.rd !== want0 || !L.rdOn) F('pointer down on ' + want0 + ': ghost ' + L.ghost + ', readout "' + L.rd + '" ' + (L.rdOn ? 'shown' : 'hidden'));
    if ((LG.idx(T.x, key[0][0], key[0][1]).i < G.nx / 2) !== (L.rdSide === 'right')) F('the readout is on the ghost\'s side (' + L.rdSide + ')');
    await shot(p, '390-light-2-ghost');
    await p.mouse.up(); await p.waitForTimeout(30); L = await look(p);
    if (L.ghost || L.rdOn) F('the ghost or the readout stays after release');
    if (!same(L.pts, [key[0]]) || L.lines) F('a tap placed ' + JSON.stringify(L.pts) + ' and ' + L.lines + ' lines');
    if (L.focus !== 'lgg' + id) F('after a tap the focus is on ' + L.focus);
    if (L.cur) F('after a tap the keyboard\'s cursor shows');
    let a = await ans(p); if (!same(a, [key[0]])) F('a tap saved ' + JSON.stringify(a));
    if (L.say !== LG.say(T.x, a)) F('the live line says "' + L.say + '", not "' + LG.say(T.x, a) + '"');
    m = await atPt(p, key[1]); await p.mouse.click(m.x, m.y); await p.waitForTimeout(30); L = await look(p); a = await ans(p);
    if (!same(a, key) || L.lines !== 1) F('a second tap: ' + JSON.stringify(a) + ', ' + L.lines + ' lines drawn');
    if (L.say !== LG.say(T.x, key) || !/The line through them is drawn\.$/.test(L.say)) F('with two points the live line says "' + L.say + '"');
    await shot(p, '390-light-3-line');
    m = await atPt(p, key[0]); await p.mouse.click(m.x, m.y); await p.waitForTimeout(30); a = await ans(p); L = await look(p);
    if (!same(a, [key[1]]) || L.lines) F('a tap on a point did not take it away: ' + JSON.stringify(a) + ', ' + L.lines + ' lines');
    /* a drag: a point placed off the line, then dragged onto it */
    const k0 = LG.idx(T.x, key[0][0], key[0][1]), off = { i: k0.i, j: k0.j < G.ny ? k0.j + 1 : k0.j - 1 };
    m = await at(p, off.i, off.j); await p.mouse.click(m.x, m.y); await p.waitForTimeout(30);
    const m0 = await at(p, off.i, off.j), m1 = await at(p, k0.i, k0.j);
    await p.mouse.move(m0.x, m0.y); await p.mouse.down(); await p.mouse.move((m0.x + m1.x) / 2, (m0.y + m1.y) / 2 + 2, { steps: 2 }); await p.mouse.move(m1.x, m1.y, { steps: 3 });
    const mid = await look(p); if (mid.ghost !== 1 || mid.rd !== want0) F('dragging: the ghost ' + mid.ghost + ', readout "' + mid.rd + '"');
    await p.mouse.up(); await p.waitForTimeout(30); a = await ans(p);
    if (!same(a.slice().sort(), key.slice().sort())) F('a drag from ' + LG.at(T.x, off.i, off.j) + ' to ' + want0 + ' left ' + JSON.stringify(a)); }
  /* the keys: Start over, the grid in focus, Home, → ← ↑ ↓, Space places, Enter takes away; the cursor for the keyboard */
  { await p.click('[data-lg="' + id + '"][data-lgclr]'); let a = await ans(p), L = await look(p);
    if (a.length || L.focus !== 'lgg' + id) F('Start over left ' + JSON.stringify(a) + ', the focus on ' + L.focus);
    await p.focus('#lgg' + id); await p.keyboard.press('Home'); const h = LG.home(T.x); L = await look(p);
    if (L.curSay !== LG.cursorWords(T.x, [], h.i, h.j) || !L.cur) F('Home: the cursor says "' + L.curSay + '", shown ' + L.cur);
    await p.keyboard.press('ArrowRight'); L = await look(p); if (L.curSay !== LG.at(T.x, Math.min(G.nx, h.i + 1), h.j)) F('→ from Home says "' + L.curSay + '"');
    await p.keyboard.press('ArrowUp'); L = await look(p); if (L.curSay !== LG.at(T.x, Math.min(G.nx, h.i + 1), Math.min(G.ny, h.j + 1))) F('↑ says "' + L.curSay + '"');
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowDown'); L = await look(p); if (L.curSay !== LG.at(T.x, h.i, h.j)) F('← ↓ back to Home says "' + L.curSay + '"');
    await p.keyboard.press('Space'); a = await ans(p); if (!same(a, [LG.pointAt(T.x, h.i, h.j)])) F('Space at Home placed ' + JSON.stringify(a));
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowLeft'); L = await look(p);
    if (L.curSay !== LG.cursorWords(T.x, [LG.pointAt(T.x, h.i, h.j)], h.i, h.j) || !/, a point$/.test(L.curSay)) F('the cursor on a point says "' + L.curSay + '"');
    await p.keyboard.press('Enter'); a = await ans(p); if (a.length) F('Enter on a point did not take it away: ' + JSON.stringify(a));
    await LGF.fill(p, id, T.x); a = await ans(p); if (!same(a, key)) F('the keys placed ' + JSON.stringify(a) + ', not ' + JSON.stringify(key));
    L = await look(p); if (L.say !== LG.say(T.x, key)) F('after the keys the live line says "' + L.say + '"');
    await shot(p, '390-light-4-keys');
    /* a third point on the line; never a fourth */
    if (all.length >= 3) { const third = all.find(q => !key.some(k => same(k, q)));
      const m = await atPt(p, third); await p.mouse.click(m.x, m.y); await p.waitForTimeout(30); a = await ans(p); L = await look(p);
      if (a.length !== 3 || L.lines !== 1 || !/They are on one line, and the line is drawn\.$/.test(L.say)) F('a third point on the line: ' + JSON.stringify(a) + ', ' + L.lines + ' lines, "' + L.say + '"');
      const k0 = LG.idx(T.x, key[0][0], key[0][1]), free = { i: k0.i, j: k0.j < G.ny ? k0.j + 1 : k0.j - 1 }, m4 = await at(p, free.i, free.j);
      await p.mouse.click(m4.x, m4.y); await p.waitForTimeout(30); a = await ans(p); L = await look(p);
      if (a.length !== 3 || L.how !== LG.FULL || L.say.indexOf(LG.FULL) !== 0) F('a fourth point: ' + JSON.stringify(a) + ', the line under the grid "' + L.how + '", the live line "' + L.say.slice(0, 60) + '"');
      await shot(p, '390-light-5-three'); } }
  /* not a try: nothing placed, one point; then the key, ✓ on the first try, locked, after a reload */
  await fresh(p);
  { await check(p); let cd = await card(p), R = await resOf(p);
    if (!/Tap a point on the grid to start\./.test(cd) || (R.tries || 0) !== 0) F('nothing placed: "' + cd.slice(0, 80) + '", tries ' + R.tries);
    await LGF.fill(p, id, T.x, key.slice(0, 1)); await check(p); cd = await card(p); R = await resOf(p);
    if (!/Not counted yet/.test(cd) || cd.indexOf('Place a second point. Two points make a line.') < 0 || (R.tries || 0) !== 0) F('one point: "' + cd.slice(0, 100) + '", tries ' + R.tries);
    await LGF.fill(p, id, T.x); await p.reload(); await p.waitForSelector('#paper .q'); await p.waitForTimeout(150);
    let L = await look(p), a = await ans(p);
    if (!same(a, key) || !same(L.pts, key) || L.lines !== 1 || L.say !== LG.say(T.x, key)) F('after a reload: ' + JSON.stringify({ a, pts: L.pts, lines: L.lines, say: L.say }));
    await check(p); cd = await card(p); R = await resOf(p);
    if (!/Correct on the first try/.test(cd) || R.earned !== true) F('the key placed is not ✓ on the first try with its point: "' + cd.slice(0, 80) + '" earned ' + R.earned);
    L = await look(p); if (L.lock !== 'true' || !L.clr.dis) F('a right graph is not locked: ' + L.lock);
    const m = await at(p, 0, 0); await p.mouse.click(m.x, m.y); await p.waitForTimeout(30); a = await ans(p); if (!same(a, key)) F('a tap on a locked grid changed it: ' + JSON.stringify(a));
    await shot(p, '390-light-6-right'); }
  /* each which, its own line, one try each: three points off one line, the start, the slope */
  await fresh(p);
  { const tries = [], k0 = LG.idx(T.x, key[0][0], key[0][1]), k1 = LG.idx(T.x, key[1][0], key[1][1]);
    const up = (q, d) => { const ij = LG.idx(T.x, q[0], q[1]); return ij.j + d >= 0 && ij.j + d <= G.ny ? LG.pointAt(T.x, ij.i, ij.j + d) : null; };
    tries.push(['points', [key[0], key[1], up(key[1], k1.j < G.ny ? 1 : -1)]]);
    const d = k0.j < G.ny && k1.j < G.ny ? 1 : -1; tries.push(['start', [up(key[0], d), up(key[1], d)]]);
    tries.push(['slope', LGF.wrong(T.x)]);
    let n = 0; const seen = {};
    for (const [which, g] of tries) {
      if (g.some(q => !q)) continue;
      const r = await judgeIn(p, g); if (r.which !== which) { F('the ' + which + ' answer ' + JSON.stringify(g) + ' is judged on the ' + r.which); continue; }
      await LGF.fill(p, id, T.x, g); await check(p); n++; const cd = await card(p);
      if (!/^✗ Not yet/.test(cd) || cd.indexOf(r.want) < 0) F('the ' + which + ' card is "' + cd.slice(0, 140) + '", not its line "' + r.want.slice(0, 140) + '"');
      if (which === 'slope') await shot(p, '390-light-7-wrong');
      seen[which] = r.want;
    }
    if (new Set(Object.values(seen)).size !== Object.keys(seen).length) F('two whichs share a line: ' + JSON.stringify(seen));
    const R = await resOf(p); if (R.tries !== n) F(n + ' wrong graphs made ' + R.tries + ' tries');
    /* Hint 3 ends on the key's line drawn with its words */
    for (let k = 1; k <= 3; k++) await p.evaluate(([id, k]) => { const x = document.querySelector('[data-rung="' + id + '"][data-to="' + k + '"]'); if (x) x.click(); }, [id, k]);
    const H = await p.evaluate(id => { const k = document.querySelector('#rg' + id + '-3 .key .lgkey'); return k ? { lines: k.querySelectorAll('svg .lgln').length, pts: Array.from(k.querySelectorAll('svg .lgpt')).map(e => [e.dataset.x, e.dataset.y]), words: (k.querySelector('.lgkw') || {}).textContent || '', last: (Array.from(document.querySelectorAll('#rg' + id + '-3 ol.sol > li')).pop() || {}).textContent || '' } : null; }, id);
    if (!H || H.lines !== 1 || !same(H.pts, key)) F('Hint 3 does not end on the key\'s line drawn: ' + JSON.stringify(H));
    else if (H.words !== LG.keyWords(T.x)) F('the drawn key says "' + H.words + '"');
    await shot(p, '390-light-8-hint3');
    await LGF.fill(p, id, T.x); await check(p); if (!/✓/.test(await card(p))) F('the key after the misses is not ✓');
    /* Try a similar one: a fresh grid on its own, in focus */
    const b0 = await p.$('[data-another="' + id + '"]'); if (!b0) F('no "Try a similar one" on the graph'); else { await b0.click(); await p.waitForTimeout(80);
      const x1 = await p.evaluate(id => { const w = document.querySelector('#ag' + id + ' .lgw'); return w ? { id: w.dataset.lgw, focus: document.activeElement && document.activeElement.id, pts: w.querySelectorAll('.lgpt').length } : null; }, id);
      if (!x1 || x1.focus !== 'lgg' + x1.id || x1.pts) F('"Try a similar one" did not open a fresh grid in focus: ' + JSON.stringify(x1)); } }
  /* a story's graph: Home to its first end's column; the student's line across the window, whatever the domain (ruling 20); the
     domain's own line when a point is past it */
  if (TD) { await fresh(p, TD.seed); const kd = LG.keyAns(TD.x);
    await p.focus('#lgg' + TD.id); await p.keyboard.press('Home'); const h = LG.home(TD.x);
    const cs = await p.$eval('#lgk' + TD.id, e => e.textContent); if (cs !== LG.cursorWords(TD.x, [], h.i, h.j)) F('Home on a story\'s grid says "' + cs + '"');
    await LGF.fill(p, TD.id, TD.x, kd); const L = await look(p, TD.id);
    { const k = lineOf2(kd), want = acrossOf(TD.x, k.m, k.b); if (!near(L.line, want)) F('a story\'s line through the key\'s points is drawn ' + JSON.stringify(L.line) + ', not across the window ' + JSON.stringify(want && want.map(e => e.map(v => Math.round(v * 10) / 10)))); }
    if (!/The line through them is drawn\.$/.test(L.say)) F('a story\'s live line says "' + L.say + '"');
    const past = pastOf(TD.x);
    if (past) { domTried = true; const g2 = [kd[0], past], r = await judgeIn(p, g2, TD); await LGF.fill(p, TD.id, TD.x, g2); await check(p, TD.id); const cd = await card(p, TD.id);
      if (r.which !== 'domain' || cd.indexOf(r.want) < 0) F('a point past a story\'s domain: judged ' + r.which + ', the card "' + cd.slice(0, 120) + '"');
      const Lp = await look(p, TD.id), k = lineOf2(g2); if (!near(Lp.line, acrossOf(TD.x, k.m, k.b))) F('with a point past the domain the line is drawn ' + JSON.stringify(Lp.line) + ', not across the window'); }
    await shot(p, '390-light-9-story', TD.id);
    /* a new set with another grid under the same question: the keyboard's cursor starts afresh at Home, never off the new grid */
    const other = (() => { for (let s0 = TD.seed + 1; s0 < TD.seed + 400; s0++) { const t2 = find(s0, q => !!q.domain); if (t2 && t2.id === TD.id && JSON.stringify(t2.x.grid) !== JSON.stringify(TD.x.grid)) return t2; } return null; })();
    if (other) { await p.focus('#lgg' + TD.id); await p.keyboard.press('Home'); for (let k = 0; k < 8; k++) { await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowRight'); }
      await p.goto(url + '#set-' + other.seed); await p.waitForTimeout(250); await p.focus('#lgg' + TD.id); await p.keyboard.press('ArrowRight');
      const h2 = LG.home(other.x), want = LG.at(other.x, Math.min(LG.geom(other.x).nx, h2.i + 1), h2.j), got = await p.$eval('#lgk' + TD.id, e => e.textContent);
      if (got !== want) F('a new set with another grid under ' + TD.id + ': the cursor says "' + got + '", not "' + want + '" (afresh from Home)'); } }
  /* print: the worksheet's blank grids and the key's lines */
  await p.setViewportSize({ width: 1280, height: 900 });
  await fresh(p); await more(p); await p.click('#bPrint'); await p.click('[data-print="wk"]'); await p.waitForTimeout(100); await p.emulateMedia({ media: 'print' });
  { const parts = []; { const g = U.generate(T.seed); let qn = 0; g.sections.forEach(sec => sec.items.forEach(it => { qn++; (it.type === 'parts' ? it.parts : it.type === 'solo' ? [it.part] : []).forEach(pt => { if (pt.kind === 'lgraph') parts.push(pt); }); })); }
    const pr = await p.evaluate(() => { const pv = document.getElementById('printview');
      return { grids: Array.from(pv.querySelectorAll('.plg svg.lgsvg')).map(s => { const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal; return { w: r.width, vbw: vb.width, ink: getComputedStyle(s).color, grid: getComputedStyle(s.querySelector('.lggl')).stroke, drawn: s.querySelectorAll('.lgpt, .lgln, .lggh, .lgcur').length }; }),
        ctl: pv.querySelectorAll('.lgacts, .lgrd, .lghow, .lgtz, [role=application]').length, sheet: Array.from(document.querySelectorAll('.sheet .lgacts, .sheet .lghow')).map(e => getComputedStyle(e).display),
        instr: Array.from(pv.querySelectorAll('.ppart')).filter(pp => pp.querySelector('.plg')).map(pp => pp.querySelector('.line .st').textContent.trim()),
        key: Array.from(pv.querySelectorAll('.pkey .lgkey')).map(k => ({ lines: k.querySelectorAll('svg .lgln').length, words: (k.querySelector('.lgkw') || {}).textContent || '' })) }; });
    if (pr.grids.length !== parts.length) F('the worksheet prints ' + pr.grids.length + ' grids for ' + parts.length + ' parts');
    pr.grids.forEach((g, k) => { const mm = g.w / 96 * 25.4, sqmm = LG.geom(parts[k]).C / g.vbw * mm;   /* a square of the drawing, as it prints */
      if (sqmm < 5) F('grid ' + (k + 1) + '\'s squares print ' + sqmm.toFixed(1) + ' mm, under 5');
      if (g.ink.replace(/\s/g, '') !== 'rgb(0,0,0)' || g.drawn) F('grid ' + (k + 1) + ' prints in ' + g.ink + ' with ' + g.drawn + ' things drawn on it'); });
    if (pr.ctl || pr.sheet.some(d => d !== 'none')) F('the controls print: ' + JSON.stringify(pr.sheet));
    const wantLines = parts.map(pt => { const l = U.view.line(pt); return String(l || LG.INSTR).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); });
    if (!same(pr.instr.map(t => t.replace(/\s+/g, ' ')), wantLines)) F('the printed lines are ' + JSON.stringify(pr.instr) + ', not ' + JSON.stringify(wantLines));
    if (pr.key.length !== parts.length || pr.key.some((k, i) => k.lines !== 1 || k.words !== LG.keyWords(parts[i]))) F('the printed key is ' + JSON.stringify(pr.key)); }
  if (SHOTS) { const pv = await p.$('#printview .pq:has(.plg)'); if (pv) await pv.screenshot({ path: path.join(SHOTS, 'print-blank.png') }); const pk = await p.$('#printview .pkey tr:has(.lgkey)'); if (pk) await pk.screenshot({ path: path.join(SHOTS, 'print-key.png') }); }
  await p.emulateMedia({ media: 'screen' }); await p.click('#pvClose');
  /* the teacher copy: the key's graph under the item; its test forms' blank grids and their keys' graphs; four lines on the
     all-multiple-choice paper */
  if (teacher) {
    const tk = await p.evaluate(id => { const k = document.querySelector('[data-host="' + id + '"] .lgtk .lgkey svg'); return k ? [k.querySelectorAll('.lgln').length, k.querySelectorAll('.lgpt').length] : null; }, id);
    if (!tk || tk[0] !== 1 || tk[1] !== 2) F('the teacher copy does not show the key\'s graph under ' + id + ' (' + JSON.stringify(tk) + ')');
    await more(p); await p.click('#bPrint'); await p.click('[data-print="mk"]'); await p.click('[data-print="mk2"]'); await p.waitForTimeout(150); await p.emulateMedia({ media: 'print' });
    const tp = await p.evaluate(() => ({ forms: Array.from(document.querySelectorAll('#printview .pform:not(.pkeyform)')).map(f => [f.querySelectorAll('.plg svg.lgsvg').length, f.querySelectorAll('.plg .lgpt, .plg .lgln, .lgtk').length]),
      keys: Array.from(document.querySelectorAll('#printview .pkeyform')).map(k => Array.from(k.querySelectorAll('.lgkey')).filter(x => x.querySelectorAll('svg .lgln').length === 1).length) }));
    tp.forms.forEach((f, k) => { if (!f[0] || f[1]) F('test form ' + 'AB'[k] + ' prints ' + JSON.stringify(f) + ' (grids, things drawn)'); if (tp.keys[k] !== f[0]) F('key ' + 'AB'[k] + ' draws ' + tp.keys[k] + ' lines for ' + f[0] + ' grids'); });
    if (SHOTS) { const e = await p.$('#printview .pform:not(.pkeyform) .ppart:has(.plg)'); if (e) await e.screenshot({ path: path.join(SHOTS, 'print-test-blank.png') }); }
    await p.emulateMedia({ media: 'screen' }); await p.click('#pvClose');
    if (typeof U.choices === 'function') {
      /* laid out at a printed page's width (Letter less its 13 mm margins: 718 px), as it prints (28 Nov 2026, ruling 26) */
      await p.setViewportSize({ width: 718, height: 900 });
      await more(p); await p.click('#bPrint'); await p.click('[data-print="mc"]'); await p.click('[data-print="mc1"]'); await p.waitForTimeout(150); await p.emulateMedia({ media: 'print' });
      const mc = await p.evaluate(() => Array.from(document.querySelectorAll('#printview .pform:not(.pkeyform) .ppart')).filter(x => x.querySelector('.plgc')).map(pp => ({ line: (pp.querySelector('.line .st') || {}).textContent.trim(),
        alts: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => s.getAttribute('aria-label')), blank: pp.querySelectorAll('.plg').length,
        lines: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => s.querySelectorAll('.lgln').length), dots: pp.querySelectorAll('.plgc .lgpt').length,
        pt: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => Math.round(13.5 * s.getBoundingClientRect().width / s.viewBox.baseVal.width * 0.75 * 10) / 10),   /* the numbers' size in print: 13.5 units at the graph's scale, px → pt */
        past: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).filter(s => s.getBoundingClientRect().right > document.documentElement.clientWidth + 1).length,
        rows: new Set(Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => Math.round(s.getBoundingClientRect().top))).size,
        /* about half a page (29 Nov 2026, the lead's K5): each graph's height and the four's block in mm, and the numbers never crowd —
           two x numbers side by side a space apart (0.3 of their size), two y numbers one over the other with room between */
        mm: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => Math.round(s.getBoundingClientRect().height * 25.4 / 96 * 10) / 10),
        block: Math.round((pp.querySelector('.pchoices') || pp).getBoundingClientRect().height * 25.4 / 96 * 10) / 10,
        crowd: Array.from(pp.querySelectorAll('.plgc svg.lgsvg')).map(s => { const fs = parseFloat(getComputedStyle(s.querySelector('.lgn')).fontSize) * s.getBoundingClientRect().width / s.viewBox.baseVal.width, bad = [];
          const xs = Array.from(s.querySelectorAll('.lgnx')).map(t => t.getBoundingClientRect()).sort((a, b) => a.left - b.left), ys = Array.from(s.querySelectorAll('.lgny')).map(t => t.getBoundingClientRect()).sort((a, b) => a.top - b.top);
          xs.forEach((r, i) => { if (i && r.left - xs[i - 1].right < 0.3 * fs) bad.push('x'); }); ys.forEach((r, i) => { if (i && r.top - ys[i - 1].bottom < 0.1 * fs) bad.push('y'); }); return bad.join(''); }).join('') })));
      if (!mc.length) F('the all-multiple-choice paper has no four lines');
      mc.forEach((m, k) => { if (m.alts.length !== 4 || new Set(m.alts).size !== 4 || m.lines.some(n => n !== 1) || m.dots) F('the all-multiple-choice paper\'s graphs ' + (k + 1) + ': ' + JSON.stringify(m));
        if (m.blank) F('the all-multiple-choice paper still prints a blank grid');
        if (!/^Which graph shows /.test(m.line)) F('the all-multiple-choice line is "' + m.line + '"');
        if (m.pt.some(v => v < 8.95)) F('the four graphs print their numbers at ' + m.pt.join(', ') + ' pt (the blank grid\'s floor is 9)');
        if (m.past || m.rows !== 2) F('the four graphs do not fit two by two on the page (' + m.past + ' past its edge, ' + m.rows + ' rows)');
        if (m.mm.some(v => v > 58.5) || m.block > 135) F('the four graphs take more than about half a page: each ' + m.mm.join(', ') + ' mm tall (58 at most), the four ' + m.block + ' mm (135 at most)');
        if (m.crowd) F('the four graphs\' numbers crowd (' + m.crowd + '): a number on every second line, not smaller'); });
      if (SHOTS) { const e = await p.$('#printview .pform:not(.pkeyform) .ppart:has(.plgc)'); if (e) await e.screenshot({ path: path.join(SHOTS, 'print-four-graphs.png') }); }
      await p.emulateMedia({ media: 'screen' }); await p.click('#pvClose'); await p.setViewportSize({ width: 1280, height: 900 });
    }
  }
  await ctx.close();
  /* a touch screen at 390 and 360: a tap places, two draw the line, a touch just past the edge snaps to it, a finger drags a point and the
     page holds still, a finger on the numbers scrolls, no keypad, nothing past the edge */
  for (const w of [390, 360]) {
    const tc = await b.newContext({ viewport: { width: w, height: 800 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), t = await tc.newPage(); t.on('pageerror', e => errs.push(e.message));
    await fresh(t); let m = await atPt(t, key[0]); await t.touchscreen.tap(m.x, m.y); await t.waitForTimeout(40);
    m = await atPt(t, key[1]); await t.touchscreen.tap(m.x, m.y); await t.waitForTimeout(40);
    let a = await ans(t); const L = await look(t); if (!same(a, key) || L.lines !== 1) F(w + ' px touch: two taps placed ' + JSON.stringify(a) + ', ' + L.lines + ' lines');
    if (L.cur) F(w + ' px touch: the keyboard\'s cursor shows after a tap');
    const sq = await t.evaluate(([id, g]) => { const s = document.querySelector('#lgg' + id + ' svg'); return s.getBoundingClientRect().width / g.W * g.C; }, [id, geomOf(T.x)]);
    if (sq < 18) F(w + ' px touch: a square is ' + sq.toFixed(1) + ' px');
    /* just past the corner, inside the touch zone's margin: 0.6 of a square, 8 of the drawing's units at most, so that it ends before
       the axis numbers (28 Nov 2026, ruling 19) */
    const e0 = await at(t, 0, G.ny), zm = Math.min(0.6 * sq, 8 * sq / LG.geom(T.x).C); await t.touchscreen.tap(e0.x - zm * 0.6, e0.y - zm * 0.6); await t.waitForTimeout(40); a = await ans(t);
    if (!a.some(q => same(q, LG.pointAt(T.x, 0, G.ny)))) F(w + ' px touch: a touch just past the corner did not snap to it: ' + JSON.stringify(a));
    if (await t.evaluate(() => { const k = document.querySelector('.keys'); return !!(k && !k.hidden && k.offsetParent); })) F(w + ' px touch: a keypad shows for a line on a grid');
    const sx = await t.evaluate(() => document.documentElement.scrollWidth); if (sx > w + 1) F(w + ' px touch: the page scrolls sideways (' + sx + ')');
    const nf = await t.evaluate(([id, g]) => { const s = document.querySelector('#lgg' + id + ' svg'), k = s.getBoundingClientRect().width / g.W; return Math.min.apply(null, Array.from(s.querySelectorAll('.lgn')).map(e => parseFloat(getComputedStyle(e).fontSize) * k)); }, [id, geomOf(T.x)]);
    if (nf < 12.5) F(w + ' px: the grid\'s numbers draw at ' + nf.toFixed(1) + ' px');
    const mk = await t.evaluate(id => { const s = document.querySelector('#lgg' + id + ' svg'), d = s.querySelector('.lgpt'), l = s.querySelector('.lgln'); return { dot: d ? d.getBoundingClientRect().width : 0, line: l ? parseFloat(getComputedStyle(l).strokeWidth) : 0, ve: l ? getComputedStyle(l).vectorEffect : '' }; }, id);
    if (mk.dot < 10 || mk.line < 2 || mk.line > 3 || mk.ve !== 'non-scaling-stroke') F(w + ' px: a point is ' + mk.dot.toFixed(1) + ' px across, the line ' + mk.line + ' px (' + mk.ve + ')');
    /* a finger dragging a point, as a phone sends it (CDP touch events, so touch-action decides whether the page scrolls instead; 27
       Nov 2026: a drag on an SVG shape scrolled the page and lost the drag) — the corner's point to a free intersection beside it: the
       ghost and the readout follow, the point moves, the page holds still; then a finger on the numbers scrolls the page, nothing else */
    { const cdp = await tc.newCDPSession(t), fin = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q.x, y: q.y, id: 1, radiusX: 1, radiusY: 1, force: 1 }] : [] });
      const a0 = await ans(t), corner = LG.pointAt(T.x, 0, G.ny), to = [[1, G.ny], [1, G.ny - 1], [0, G.ny - 1], [2, G.ny]].map(([i, j]) => ({ i, j })).find(q => !a0.some(x => same(x, LG.pointAt(T.x, q.i, q.j))));
      const p0 = await at(t, 0, G.ny), p1 = await at(t, to.i, to.j), y0 = await t.evaluate(() => window.scrollY);
      await fin('touchStart', p0); for (let s = 1; s <= 8; s++) { await fin('touchMove', { x: p0.x + (p1.x - p0.x) * s / 8, y: p0.y + (p1.y - p0.y) * s / 8 }); await t.waitForTimeout(16); }
      const mid = await look(t); await fin('touchEnd', null); await t.waitForTimeout(80);
      const a1 = await ans(t), y1 = await t.evaluate(() => window.scrollY), want = a0.map(x => same(x, corner) ? LG.pointAt(T.x, to.i, to.j) : x);
      if (!same(a1, want) || mid.ghost !== 1 || mid.rd !== LG.at(T.x, to.i, to.j) || Math.abs(y1 - y0) > 1) F(w + ' px: a finger dragging ' + LG.at(T.x, 0, G.ny) + ' to ' + LG.at(T.x, to.i, to.j) + ' left ' + JSON.stringify(a1) + ' (the ghost ' + mid.ghost + ', "' + mid.rd + '"), the page moved ' + (y1 - y0) + ' px');
      const gg = LG.geom(T.x), lab = gg.yl[Math.floor(gg.yl.length / 2)];
      const nu = await t.evaluate(([id, u, v, W]) => { const r = document.querySelector('#lgg' + id + ' svg').getBoundingClientRect(), k = r.width / W; return { x: r.left + u * k, y: r.top + v * k, room: document.documentElement.scrollHeight - innerHeight - scrollY }; },
        [id, gg.mL - 10 - (String(lab.t).length * LG.FS * 0.6 + 2) / 2, gg.mT + (gg.ny - lab.j) * gg.C, gg.W]);
      const dir = nu.room > 150 ? -1 : 1, s0 = await t.evaluate(() => window.scrollY);   /* the finger up, the page down (or the other way at the page's foot) */
      await fin('touchStart', nu); for (let s = 1; s <= 10; s++) { await fin('touchMove', { x: nu.x, y: nu.y + dir * s * 12 }); await t.waitForTimeout(16); } await fin('touchEnd', null); await t.waitForTimeout(300);
      const s1 = await t.evaluate(() => window.scrollY), a2 = await ans(t);
      if (Math.abs(s1 - s0) < 20 || !same(a2, a1)) F(w + ' px: a finger on the number ' + lab.t + ' moved the page ' + (s1 - s0) + ' px and left ' + JSON.stringify(a2));
      /* a story's grid too (28 Nov 2026, ruling 19: its squares are 31–45 units, and a touch zone of 0.6 of a square covered its numbers —
         a thumb swiping up on the "4" placed a point): a finger on a y-number's digits where they near the grid, and on an x-number's
         upper half, scrolls the page and places nothing */
      if (TD) { await fresh(t, TD.seed); const gs = LG.geom(TD.x), ly = gs.yl.find(l => l.t === '4') || gs.yl[Math.floor(gs.yl.length / 2)], lx = gs.xl[Math.floor(gs.xl.length / 2)];
        for (const [what, u, v] of [['the y-number ' + ly.t, gs.mL - 12, gs.mT + (gs.ny - ly.j) * gs.C], ['the x-number ' + lx.t, gs.mL + lx.i * gs.C, gs.mT + gs.ny * gs.C + 13]]) {
          const at0 = await t.evaluate(([id, u, v, W]) => { const sv = document.querySelector('#lgg' + id + ' svg'); sv.scrollIntoView({ block: 'center' }); const r = sv.getBoundingClientRect(), k = r.width / W; return { x: r.left + u * k, y: r.top + v * k, room: document.documentElement.scrollHeight - innerHeight - scrollY }; }, [TD.id, u, v, gs.W]);
          const d2 = at0.room > 150 ? -1 : 1, z0 = await t.evaluate(() => window.scrollY), b0 = await ans(t, TD.id, TD.seed, TD.x);
          await fin('touchStart', at0); for (let k = 1; k <= 10; k++) { await fin('touchMove', { x: at0.x, y: at0.y + d2 * k * 12 }); await t.waitForTimeout(16); } await fin('touchEnd', null); await t.waitForTimeout(300);
          const z1 = await t.evaluate(() => window.scrollY), b1 = await ans(t, TD.id, TD.seed, TD.x);
          if (Math.abs(z1 - z0) < 20 || !same(b1, b0)) F(w + ' px: a finger swiping on ' + what + ' of a story\'s grid moved the page ' + (z1 - z0) + ' px and left ' + JSON.stringify(b1) + ' (it had ' + JSON.stringify(b0) + ')'); } } }
    await tc.close(); }
  /* a grid taller than the window (29 Nov 2026, the lead's K7: a grid is never drawn under its text's floors, so on a short window
     it can be taller than the window, and the page scrolls instead): the unit's tallest grid on a window 0.7 of the grid's height.
     By keyboard, at 1366 px: from Home to the top row and down to the bottom one, the cursor stays on the screen at every press,
     and Space places at the bottom and at the top. By touch, at 360 px: a tap in the top row places; a finger on the y numbers
     scrolls the page down, placing nothing; a tap in the bottom row places the second point and the line is drawn. */
  const tallNote = [];
  { let TT = null;
    for (const s0 of [11, 4821].concat(Array.from({ length: 60 }, (_, k) => k + 1))) { let qn0 = 0; U.generate(s0).sections.forEach(sec => sec.items.forEach(it => { qn0++;
      (it.type === 'parts' ? it.parts.map(q => [q, qn0 + q.label]) : it.type === 'solo' ? [[it.part, String(qn0)]] : []).forEach(([pt, pid]) => {
        if (pt.kind !== 'lgraph') return; const gg = LG.geom(pt); if (!TT || gg.H / gg.W > TT.r + 1e-9) TT = { r: gg.H / gg.W, seed: s0, id: pid, x: pt }; }); })); }
    const gT = LG.geom(TT.x), tall = 'the tallest grid (' + TT.id + ' on set ' + TT.seed + ', ' + gT.nx + ' by ' + gT.ny + ')';
    const where = (pg, i, j) => pg.evaluate(([gid, i, j, g]) => { const s = document.querySelector('#lgg' + gid + ' svg'), r = s.getBoundingClientRect(), k = r.width / g.W;
      return { x: r.left + (g.mL + i * g.C) * k, y: r.top + (g.mT + (g.ny - j) * g.C) * k, gh: r.height, wh: innerHeight, sy: scrollY }; }, [TT.id, i, j, geomOf(TT.x)]);
    const topIn = pg => pg.evaluate(gid => { const s = document.querySelector('#lgg' + gid + ' svg'), w = document.querySelector('.watch'); s.scrollIntoView({ block: 'start' });   /* the grid's top under the stopwatch's bar */
      window.scrollBy(0, -((w && w.offsetParent ? Math.max(0, w.getBoundingClientRect().bottom) : 0) + 12)); }, TT.id);
    /* the window made about 0.7 of the grid's height (the grid's own height follows the window's, down to its floor: so twice or more) */
    const shortOf = async (pg, w) => { await pg.setViewportSize({ width: w, height: 900 }); await fresh(pg, TT.seed); let hw = 900, gh = (await where(pg, 0, 0)).gh;
      for (let n = 0; n < 4 && gh / hw < 1.3; n++) { hw = Math.max(240, Math.round(gh / 1.43)); await pg.setViewportSize({ width: w, height: hw }); await pg.waitForTimeout(150); gh = (await where(pg, 0, 0)).gh; }
      return gh; };
    /* the keyboard, at 1366 */
    { const kc = await b.newContext({ viewport: { width: 1366, height: 900 } }), k = await kc.newPage(); k.on('pageerror', e => errs.push(e.message));
      const gh = await shortOf(k, 1366), wh = await k.evaluate(() => innerHeight), off = [];
      if (gh <= wh) F('1366 px: ' + tall + ' is ' + Math.round(gh) + ' px on a ' + wh + ' px window, not taller');
      await topIn(k); await k.focus('#lgg' + TT.id); await k.keyboard.press('Home');
      const seen = async what => { const c = await k.evaluate(gid => { const r = document.querySelector('#lgg' + gid + ' .lgcur .lgring'); if (!r) return null; const q = r.getBoundingClientRect(); return { t: q.top, b: q.bottom, h: innerHeight, w: q.width }; }, TT.id);
        if (!c || !c.w) off.push(what + ': no cursor'); else if (c.t < -0.5 || c.b > c.h + 0.5) off.push(what + ' at ' + Math.round(c.t) + '–' + Math.round(c.b) + ' px of a ' + c.h + ' px window'); };
      const h0 = LG.home(TT.x); let cj = h0.j, ci = h0.i;
      while (cj < gT.ny) { await k.keyboard.press('ArrowUp'); cj++; await seen(LG.at(TT.x, ci, cj)); }
      while (cj > 0) { await k.keyboard.press('ArrowDown'); cj--; await seen(LG.at(TT.x, ci, cj)); }
      await k.keyboard.press('Space'); const p1 = LG.pointAt(TT.x, ci, 0);
      while (cj < gT.ny) { await k.keyboard.press('ArrowUp'); cj++; await seen(LG.at(TT.x, ci, cj)); }
      const ci2 = ci < gT.nx ? ci + 1 : ci - 1; await k.keyboard.press(ci2 > ci ? 'ArrowRight' : 'ArrowLeft'); await seen(LG.at(TT.x, ci2, cj)); await k.keyboard.press('Space'); await k.waitForTimeout(60);
      const a = await ans(k, TT.id, TT.seed, TT.x), want = LG.norm(TT.x, [p1, LG.pointAt(TT.x, ci2, gT.ny)]);
      if (off.length) F('1366 × ' + wh + ', the keyboard on ' + tall + ', ' + Math.round(gh) + ' px tall: the cursor left the screen — ' + off.slice(0, 3).join(' | '));
      if (!same(a, want)) F('1366 × ' + wh + ', the keyboard on ' + tall + ': Space at the bottom and the top placed ' + JSON.stringify(a) + ', not ' + JSON.stringify(want));
      tallNote.push('keyboard on ' + Math.round(gh) + ' px in ' + wh); await kc.close(); }
    /* touch, at 360 */
    { const tc2 = await b.newContext({ viewport: { width: 360, height: 900 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), t = await tc2.newPage(); t.on('pageerror', e => errs.push(e.message));
      const gh = await shortOf(t, 360), wh = await t.evaluate(() => innerHeight), cdp = await tc2.newCDPSession(t), bad2 = [];
      const fin = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q.x, y: q.y, id: 1, radiusX: 1, radiusY: 1, force: 1 }] : [] });
      if (gh <= wh) F('360 px: ' + tall + ' is ' + Math.round(gh) + ' px on a ' + wh + ' px window, not taller');
      const onZone = q0 => t.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.classList.contains('lgtz')); }, [q0.x, q0.y]);
      await topIn(t); let q = await where(t, 1, gT.ny);
      if (q.y < 0 || q.y > q.wh || !await onZone(q)) bad2.push('the top row is not under a finger after scrolling to the grid (' + Math.round(q.y) + ' px)'); else { await t.touchscreen.tap(q.x, q.y); await t.waitForTimeout(60); }
      let a = await ans(t, TT.id, TT.seed, TT.x); if (!same(a, LG.norm(TT.x, [LG.pointAt(TT.x, 1, gT.ny)]))) bad2.push('a tap in the top row placed ' + JSON.stringify(a));
      const lab = gT.yl[Math.floor(gT.yl.length / 2)], y0 = await t.evaluate(() => scrollY); let swipes = 0;
      for (; swipes < 6; swipes++) { q = await where(t, 2, 0); if (q.y > 8 && q.y < q.wh - 40) break;
        const nu = await t.evaluate(([gid, u, g]) => { const r = document.querySelector('#lgg' + gid + ' svg').getBoundingClientRect(), k = r.width / g.W; return { x: r.left + u * k, y: Math.min(innerHeight - 20, Math.max(r.top + 20, innerHeight * 0.75)) }; },
          [TT.id, gT.mL - 10 - (String(lab.t).length * LG.FS * 0.6 + 2) / 2, geomOf(TT.x)]);
        await fin('touchStart', nu); for (let s = 1; s <= 10; s++) { await fin('touchMove', { x: nu.x, y: nu.y - s * 16 }); await t.waitForTimeout(16); } await fin('touchEnd', null); await t.waitForTimeout(250); }
      const y1 = await t.evaluate(() => scrollY), a1 = await ans(t, TT.id, TT.seed, TT.x);
      if (y1 - y0 < 20) bad2.push('a finger on the y numbers moved the page ' + Math.round(y1 - y0) + ' px'); if (!same(a1, a)) bad2.push('a finger on the y numbers placed ' + JSON.stringify(a1));
      q = await where(t, 2, 0); if (q.y < 0 || q.y > q.wh || !await onZone(q)) bad2.push('the bottom row is not under a finger after ' + swipes + ' swipes (' + Math.round(q.y) + ' px)'); else { await t.touchscreen.tap(q.x, q.y); await t.waitForTimeout(60); }
      const a2 = await ans(t, TT.id, TT.seed, TT.x), L2 = await look(t, TT.id);
      if (!same(a2, LG.norm(TT.x, [LG.pointAt(TT.x, 1, gT.ny), LG.pointAt(TT.x, 2, 0)])) || L2.lines !== 1) bad2.push('a tap in the bottom row left ' + JSON.stringify(a2) + ', ' + L2.lines + ' lines');
      if (bad2.length) F('360 × ' + wh + ', touch on ' + tall + ', ' + Math.round(gh) + ' px tall: ' + bad2.join(' | '));
      tallNote.push('touch on ' + Math.round(gh) + ' px in ' + wh + ' (' + swipes + ' swipes)'); await tc2.close(); } }
  /* the pager (one question at a time, as students have it): answered with two points */
  { const pc = await rawContext({ viewport: { width: 1280, height: 800 } }), q = await pc.newPage(); q.on('pageerror', e => errs.push(e.message));
    await fresh(q); const go = await q.$('#pgStart'); if (go) await go.click(); await q.waitForTimeout(80);
    const tap = await q.$('#pgGrid [data-pgi="' + (T.qn - 1) + '"]'); if (tap) { await tap.click(); await q.waitForTimeout(80); }
    const lab = () => q.$eval('#pgGrid [data-pgi="' + (T.qn - 1) + '"]', e => e.getAttribute('aria-label')).catch(() => '');
    const g = U.generate(T.seed); let qn = 0; for (const sec of g.sections) for (const it of sec.items) { qn++; if (qn !== T.qn || it.type !== 'parts') continue;
      for (const pt of it.parts) { const pid = qn + pt.label; if (pt.kind === 'lgraph') continue; if (pt.kind === 'mc') await q.evaluate(([i, k]) => document.querySelector('input[name="q' + i + '"][value="' + k + '"]').click(), [pid, pt.correct]); else if (pt.kind !== 'nline' && pt.kind !== 'cgraph') { const B = boxesOf(U, pt), kt = U.keyText(pt);
          /* a part with boxes takes its key box by box, as part T types it (29 Nov 2026, the lead's ruling after S on A7 Unit 7: Q1(a)'s
             three boxes got "0,180,540" in the first and nothing in the others, so Q1 was never answered) */
          if (B) { const vs = Array.isArray(kt) ? kt : B.map(() => kt); for (let k = 0; k < B.length; k++) await q.locator(boxSel(pid, k)).fill(vs[k] == null ? '' : String(vs[k])); }
          else await q.fill('#a' + pid, String(kt)); } } }
    await LGF.fill(q, id, T.x, key.slice(0, 1)); await q.waitForTimeout(80); const a1 = await lab();
    await LGF.fill(q, id, T.x); await q.waitForTimeout(80); const a2 = await lab();
    if (!/not answered/.test(a1) || !/, answered/.test(a2)) F('the pager\'s map: one point "' + a1 + '", two points "' + a2 + '"');
    await pc.close(); }
  /* the dark theme: every stroke and word of the grid and the line ≥ 3:1 on the paper; no motion; the screenshots at 1280 */
  for (const [w, scheme] of [[390, 'dark'], [1280, 'light'], [1280, 'dark']]) {
    const dc = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' }), d = await dc.newPage(); d.on('pageerror', e => errs.push(e.message)); await fresh(d);
    const tag = w + '-' + scheme; await shot(d, tag + '-1-empty');
    await LGF.fill(d, id, T.x, key.slice(0, 1)); await shot(d, tag + '-2-one');
    await LGF.fill(d, id, T.x); await d.keyboard.press('ArrowRight');
    if (scheme === 'dark') {
      const cs = await d.evaluate(id => { const c = document.getElementById('lgg' + id), bg = getComputedStyle(document.querySelector('.sheet')).backgroundColor, out = [];
        c.querySelectorAll('.lggl, .lgax, .lgn, .lgname, .lgln, .lgpt').forEach(e => { const k = e.getAttribute('class'), s = getComputedStyle(e); out.push([k, /lgn|lgname|lgpt/.test(k) ? s.fill : s.stroke, s.opacity]); }); return { bg, out }; }, id);
      const rgb = c => (String(c).match(/[\d.]+/g) || []).map(Number), lum = v => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(v[0]) + .7152 * f(v[1]) + .0722 * f(v[2]); };
      const bg = rgb(cs.bg), low = cs.out.filter(([k, c, op]) => { const x = lum(rgb(c)), y = lum(bg); return +op < 1 || (Math.max(x, y) + .05) / (Math.min(x, y) + .05) < 3; });
      if (!cs.out.length || low.length) F(tag + ': ' + low.length + ' of ' + cs.out.length + ' strokes and words under 3:1 on ' + cs.bg + ': ' + JSON.stringify(low.slice(0, 3)));
    }
    const moving = await d.evaluate(id => Array.from(document.querySelectorAll('[data-lgw="' + id + '"], [data-lgw="' + id + '"] *')).filter(e => { const s = getComputedStyle(e); return (parseFloat(s.transitionDuration) || 0) > 0 || (s.animationName && s.animationName !== 'none'); }).map(e => e.className.baseVal || e.className), id);
    if (moving.length) F(tag + ': something moves: ' + JSON.stringify(moving.slice(0, 3)));
    await shot(d, tag + '-3-line');
    await check(d); await shot(d, tag + '-4-right');
    if (TD) { await fresh(d, TD.seed); await LGF.fill(d, TD.id, TD.x); await shot(d, tag + '-5-story', TD.id); }
    await dc.close(); }
  if (errs.length) F('page errors: ' + errs.slice(0, 3).join(' | '));
  console.log('Y. line on a grid: ' + (teacher ? 'teacher copy, ' : '') + id + ' on set ' + T.seed + ' (' + LG.keyText(T.x) + ')' + (TD ? ', a story ' + TD.id + ' on set ' + TD.seed : '') + ' — the grid and its numbers (' + gapKinds + ' grid kinds at 360/390/1280, every two numbers a space apart; ' + commaN + ' numbers shown or spoken, 1,000 and up with their comma), tap, ghost and readout, a second tap and the line, a tap that takes away, drag, keys and the cursor, a third point and never a fourth, not a try, ✓ first try and locked, reload, points / start / slope' + (domTried ? ' / domain' : '') + ' each its line,' + (TD ? ' a story\'s line across the window, past its domain too' + (domTried ? '' : ' (no set puts a point of a story\'s line past its domain inside the window: the domain judged by the unit\'s own checks only)') + ',' : '') + ' Hint 3\'s line, a similar one, print' +
    (teacher ? ', teacher key and forms, the four lines' : '') + ', touch at 390 and 360 (taps, a finger dragging a point, a finger on the numbers scrolling — a story grid\'s too)' + (tallNote.length ? ', a grid taller than the window (' + tallNote.join('; ') + ')' : '') + ', the student\'s line and the paper\'s four across the window (' + sweepN + ' grids of sets 1–300 in Node, and on the page), the pager\'s map, dark ≥ 3:1, no motion');
};
