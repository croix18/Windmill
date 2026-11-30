/* Practice-test kit — the circle graph a student builds (15 Nov 2026).

   Croix, 7 Nov 2026, of number lines: "I'd like the practice tests and tests to make them graph … instead of just describing
   them." MA.7.DP.1.4's first verb is construct: in class students draw circle graphs on a printed circle marked every 10° (no
   protractor), with a line already drawn from the center to 0° at the top, and the data are chosen so that every central angle
   is a multiple of 10°. A part of kind 'cgraph' asks for that graph, built, not chosen. The authoring shape:

       {kind: 'cgraph', circle: {step: 10}, graph: [{name: 'Fruit', deg: 160}, {name: 'Chips', deg: 90}, …], title?: '…'}

   2 to 6 categories, every deg a positive multiple of step, the degs summing to 360 (check() says what is wrong with a part that
   is not; a unit's checks refuse it). The student's answer is a list in the same shape — the sectors as built, clockwise from
   0°, a name null while the sector has none ([] when nothing is drawn). It is right when every category names exactly one
   sector and that sector is the key's size; the order of the sectors is free. When it is not, the coach names one thing:
   the sizes first, then the names.

   Everything here is pure — strings in, strings out — so a unit's Node checks run it; ui.js wires the events. */
(function (root) {
'use strict';
/* the drawing (29 Nov 2026, the lead's K3 item 1: in a 400-wide drawing the numbers were 10.6 px and the names 11 px on a 360 px
   phone, where the widget is 292 px wide): 300 units wide, so its numbers (FN, 14.5 units) are 14.1 px there and its names (FS,
   15) 14.6 px, over ruling 36's floors of 12 and 14; the circle a little larger on the phone than before (164 px across) and the
   text the same size beside it on every screen. A name that does not fit in its sector goes outside the ring of numbers — above
   or below it where the sides are too narrow (layout) — so the drawing is 300 high; a key or a blank circle is cut to what it
   draws (svg, crop). */
let W = 300, H = 330, CX = 150, CY = 165, R = 96, RN = R + 18, RING0 = 0.7 * R, RING1 = R + 30, RL = R + 36;
const FS = 15, FN = 14.5;
/* the all-multiple-choice paper's four graphs (29 Nov 2026, K3 item 3, as lgraph's K5): numbers at 9 pt (3.2 mm for FN), each graph
   at most 58 mm tall (CHOICE_H units) and 70.7 mm wide (two to a row): a smaller circle in a wider drawing, so every name fits
   beside it with no second line (svg's {fit: true}; the four are drawn with their names only) */
const FIT = { W: 320, H: 262, CX: 160, CY: 131, R: 80 }, CHOICE_H = Math.floor(58 / (3.2 / FN)), CHOICE_MM = Math.ceil(3.2 * FIT.W / FN * 10) / 10;
function withGeom(g, f) { const was = { W, H, CX, CY, R };
  const set = q => { W = q.W; H = q.H; CX = q.CX; CY = q.CY; R = q.R; RN = R + 18; RING0 = 0.7 * R; RING1 = R + 30; RL = R + 36; };
  set(g); try { return f(); } finally { set(was); } }
const f1 = v => (Math.round(v * 10) / 10).toString();
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const rad = d => d * Math.PI / 180;
const pt = (d, r) => [CX + r * Math.sin(rad(d)), CY - r * Math.cos(rad(d))];          /* clockwise from the top */
const deg = d => d + '°';

/* ---------------------------------------------------------------- the part */
function spec(p) {
  const step = +((p && p.circle && p.circle.step) || 10), key = ((p && p.graph) || []).map(s => ({ name: String(s.name), deg: +s.deg }));
  return { step, n: Math.round(360 / step), key, cats: key.map(s => s.name) };
}
/* what is wrong with a part as authored ('' when nothing): a unit's checks call it on every part they make */
function check(p) {
  const S = spec(p), k = S.key, bad = [];
  if (!(S.step > 0) || 360 % S.step) bad.push('the step ' + S.step + ' does not divide 360');
  if (k.length < 2 || k.length > 6) bad.push(k.length + ' categories (2 to 6)');
  if (new Set(k.map(s => s.name.toLowerCase())).size !== k.length) bad.push('a category named twice');
  if (k.some(s => !s.name.trim())) bad.push('a category with no name');
  k.forEach(s => { if (!(Number.isInteger(s.deg) && s.deg > 0 && s.deg % S.step === 0)) bad.push(s.name + ' = ' + s.deg + '° is not a positive multiple of ' + S.step + '°'); });
  const sum = k.reduce((a, s) => a + s.deg, 0); if (sum !== 360) bad.push('the angles add to ' + sum + '°, not 360°');
  return bad.join('; ');
}
const graphOf = p => spec(p).key;
/* the answer, normalised: sectors clockwise from 0° whose sizes are positive multiples of the step adding to 360, each name one
   of the part's categories and on one sector at most — or [] (nothing drawn) */
function norm(p, a) {
  const S = spec(p); let list = Array.isArray(a) ? a : a && Array.isArray(a.graph) ? a.graph : [];
  list = list.map(s => ({ name: s && s.name != null && S.cats.indexOf(String(s.name)) >= 0 ? String(s.name) : null, deg: s ? Math.round(+s.deg) : 0 }));
  if (!list.length || list.some(s => !(s.deg > 0) || s.deg % S.step) || list.reduce((t, s) => t + s.deg, 0) !== 360) return [];
  const seen = {}; list.forEach(s => { if (s.name != null) { if (seen[s.name]) s.name = null; else seen[s.name] = 1; } });
  return list.length === 1 && list[0].name == null ? [] : list;
}
const empty = (p, a) => norm(p, a).length === 0;
/* answered, for the pager's map and Finish: a line drawn and every sector named */
const done = (p, a) => { const g = norm(p, a); return g.length > 0 && g.every(s => s.name != null); };
/* the lines drawn (0 first) and back */
function linesOf(p, a) { const L = [0]; let t = 0; norm(p, a).forEach((s, i, all) => { t += s.deg; if (i < all.length - 1) L.push(t); }); return L; }
function sectors(p, a) { let t = 0; return norm(p, a).map((s, i) => { const o = { i, from: t, to: t + s.deg, deg: s.deg, name: s.name }; t += s.deg; return o; }); }
function fromLines(lines, names) {
  const L = Array.from(new Set(lines.concat([0]))).filter(d => d >= 0 && d < 360).sort((x, y) => x - y);
  if (L.length < 2) return [];
  return L.map((d, i) => ({ name: names && names[d] != null ? names[d] : null, deg: (i < L.length - 1 ? L[i + 1] : 360) - d }));
}
const namesOf = (p, a) => { const m = {}; sectors(p, a).forEach(s => { m[s.from] = s.name; }); return m; };
/* the edits ui.js makes: a line drawn or erased at a mark (never the 0° line), a line moved, a sector named, all cleared */
function toggle(p, a, d) {
  const S = spec(p); d = ((Math.round(d / S.step) * S.step) % 360 + 360) % 360; if (d === 0) return norm(p, a);
  const L = linesOf(p, a), nm = namesOf(p, a), i = L.indexOf(d);
  if (i >= 0) { L.splice(i, 1); delete nm[d]; } else L.push(d);
  return fromLines(L, nm);
}
function move(p, a, from, to) {
  const L = linesOf(p, a), nm = namesOf(p, a);
  if (from === 0 || to === 0 || from === to || L.indexOf(from) < 0 || L.indexOf(to) >= 0) return norm(p, a);
  const n = nm[from]; L.splice(L.indexOf(from), 1); delete nm[from]; L.push(to); nm[to] = n;
  return fromLines(L, nm);
}
function name(p, a, i, nmv) {
  const list = norm(p, a).map(s => ({ name: s.name, deg: s.deg })); if (!list[i]) return list;
  list.forEach(s => { if (s.name === nmv) s.name = null; }); list[i].name = nmv == null ? null : String(nmv);
  return norm(p, list);
}
const sectorAt = (p, a, ang) => { const s = sectors(p, a); ang = ((ang % 360) + 360) % 360; for (const x of s) if (ang >= x.from && ang < x.to) return x.i; return s.length ? s.length - 1 : -1; };
const markAt = (p, ang) => { const S = spec(p); return ((Math.round(ang / S.step) * S.step) % 360 + 360) % 360; };
/* a point of the drawing (its own units) → {r, ang, mark, zone: 'ring' (the lines) | 'sector'} */
function hit(p, x, y) {
  const dx = x - CX, dy = y - CY, r = Math.sqrt(dx * dx + dy * dy); let ang = Math.atan2(dx, -dy) * 180 / Math.PI; if (ang < 0) ang += 360;
  return { r, ang, mark: markAt(p, ang), zone: r >= RING0 && r <= RING1 ? 'ring' : 'sector' };
}

/* ---------------------------------------------------------------- words */
const sectorWords = s => 'The sector from ' + deg(s.from) + ' to ' + deg(s.to) + (s.name ? ' is ' + s.name + '.' : ' has no name yet.');
function say(p, a) {                                   /* "4 lines: 0°, 160°, 250°, 320°. The sector from 0° to 160° is Fruit. …" */
  const L = linesOf(p, a);
  if (L.length < 2) return 'A circle marked every ' + spec(p).step + '°, with a line from the center to 0°. No other lines yet.';
  return L.length + ' lines: ' + L.map(deg).join(', ') + '. ' + sectors(p, a).map(sectorWords).join(' ');
}
const listWords = g => g.map(s => s.name + ' ' + deg(s.deg)).join(', ');
const ANY = 'Any order of sectors earns the point.';
const keyWords = p => listWords(graphOf(p)) + '. ' + ANY;

/* ---------------------------------------------------------------- the picture
   o: {mode: 'live' (the student's widget) | 'key' (a graph drawn: the key, an answer, a choice) | 'blank' (paper: the circle
   alone), degs: the sizes beside the names (key mode; default true), focus: the mark the keyboard is on, ghost: the mark a
   pointer is at, sel: the sector selected, cls} */
/* a label's width at that size: Lexend's letters as measured at 600 (29 Nov 2026, K3: 0.58 an em for every letter put "Lemonade" 6
   units short, past the drawing's edge, and "Robotics" 7 long) */
const EM = c => /[mwMW]/.test(c) ? 0.92 : /[iljI|.,:;'!]/.test(c) ? 0.3 : /[tfr]/.test(c) ? 0.4 : c === ' ' ? 0.28 : c === '°' ? 0.42 : /[A-Z]/.test(c) ? 0.7 : 0.6;
const tw = (s, fs) => Array.from(String(s)).reduce((t, c) => t + EM(c), 0) * fs + 4;
function inSector(s, x, y) { const h = hit(null, x, y); if (h.r > R - 7 || h.r < 6) return false; const d = s.to - s.from; let a = h.ang - s.from; if (a < 0) a += 360; return a > 2 && a < d - 2; }
function boxIn(s, x, y, w, h) { return [[-w / 2, -h / 2], [w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2], [0, -h / 2], [0, h / 2], [-w / 2, 0], [w / 2, 0]].every(c => inSector(s, x + c[0], y + c[1])); }
/* the numbers round the circle, as boxes [x, y, w, h] (layout keeps the names off them; zoneHtml ends the touch zone short of them) */
function numBoxes() { const b = []; for (let d = 0; d < 360; d += 30) { const c = pt(d, RN), w = tw(d + '°', FN); b.push([c[0] - w / 2, c[1] - FN * 0.62, w, FN * 1.15]); } return b; }
const meets = (a, b2) => a[0] < b2[0] + b2[2] && b2[0] < a[0] + a[2] && a[1] < b2[1] + b2[3] && b2[1] < a[1] + a[3];
const grow = (b, g) => [b[0] - g, b[1] - g, b[2] + 2 * g, b[3] + 2 * g];
const nearIn = (b, q) => [Math.max(b[0], Math.min(q[0], b[0] + b[2])), Math.max(b[1], Math.min(q[1], b[1] + b[3]))];   /* a box's point nearest q */
/* does the segment from a to c cross the box? (Liang–Barsky) */
function crosses(a, c, b) { let t0 = 0, t1 = 1; const dx = c[0] - a[0], dy = c[1] - a[1];
  for (const [pp, q] of [[-dx, a[0] - b[0]], [dx, b[0] + b[2] - a[0]], [-dy, a[1] - b[1]], [dy, b[1] + b[3] - a[1]]]) {
    if (Math.abs(pp) < 1e-9) { if (q < 0) return false; } else { const r = q / pp; if (pp < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } } }
  return t1 - t0 > 1e-6; }
/* does a leader from the rim at e to l pass inside the circle? */
const into = (e, l) => { for (let q = 0.05; q <= 1; q += 0.05) if (Math.hypot(e[0] + (l[0] - e[0]) * q - CX, e[1] + (l[1] - e[1]) * q - CY) < R - 0.5) return true; return false; };
function layout(secs, degs) {
  const out = [], side = [];
  secs.forEach(s => {
    if (!s.name) return;
    const t = [s.name].concat(degs ? [deg(s.deg)] : []), w = Math.max.apply(null, t.map(z => tw(z, FS))), h = t.length * (FS + 2), mid = s.from + s.deg / 2;
    for (const da of [0, -0.15, 0.15, -0.3, 0.3]) for (const rr of [0.56 * R, 0.5 * R, 0.44 * R, 0.62 * R, 0.68 * R, 0.38 * R, 0.32 * R, 0.74 * R]) { const c = pt(mid + da * s.deg, rr);
      if (boxIn(s, c[0], c[1], w, h)) { out.push({ s, t, x: c[0], y: c[1], w, h, inside: true }); return; } }
    if (s.deg >= 180) { const c = pt(mid, 0.4 * R); out.push({ s, t, x: c[0], y: c[1], w, h, inside: true }); return; }
    const o = { s, t, w, h, inside: false, mid, e: pt(mid, R) }; side.push(o); out.push(o);
  });
  /* beside the circle, with a short leader from the rim (29 Nov 2026, K3): the nearest place out past the ring of numbers, along the
     sector's middle or turned toward the top or the bottom, where the box is inside the drawing and clear of the circle, the numbers
     and the names placed already, its leader crossing no number if it can */
  const nums = numBoxes(), placed = [];
  side.forEach(o => { let best = null;
    for (const dr of [0, 8, 16, 26, 38, 52, 68]) for (const dt of [0, -10, 10, -20, 20, -30, 30, -42, 42, -56, 56, -72, 72, -90, 90, -110, 110, -135, 135]) {
      const a = o.mid + dt, P = pt(a, RN + 8 + dr), sn = Math.sin(rad(a)), cs = -Math.cos(rad(a)), anchor = Math.abs(sn) < 0.34 ? 'middle' : sn > 0 ? 'start' : 'end';
      const bx = anchor === 'start' ? P[0] : anchor === 'end' ? P[0] - o.w : P[0] - o.w / 2, by = anchor === 'middle' ? (cs > 0 ? P[1] : P[1] - o.h) : P[1] - o.h / 2, b = [bx, by, o.w, o.h];
      if (bx < 4 || bx + o.w > W - 4 || by < 1 || by + o.h > H - 1) continue;
      const nb = nearIn(b, [CX, CY]); if (Math.hypot(nb[0] - CX, nb[1] - CY) < R + 6) continue;
      if (nums.some(n => meets(grow(n, 3), b)) || placed.some(q => meets(grow(q, 4), b))) continue;
      /* the leader: from the sector's arc (its middle, else nearer an edge) to the label, between the numbers where it can */
      const sp = o.s.deg / 2 - Math.min(4, o.s.deg / 4); let lead = null;
      for (const u of [0, -0.5, 0.5, -1, 1]) { const e = pt(o.mid + u * sp, R), l = nearIn(grow(b, 2), e);
        /* straight, or where that would cross the circle, out from the rim past the numbers first and then across (an elbow) */
        const a1 = o.mid + u * sp, m = into(e, l) ? pt(a1, RN + 14) : null; if (m && into(m, l)) continue;
        const segs = m ? [[e, m], [m, l]] : [[e, l]], cross = segs.some(g => nums.concat(placed).some(n => crosses(g[0], g[1], grow(n, 1))));
        const c = (cross ? 30 : 0) + (m ? 12 + (Math.hypot(m[0] - e[0], m[1] - e[1]) + Math.hypot(l[0] - m[0], l[1] - m[1])) * 0.5 : Math.hypot(l[0] - e[0], l[1] - e[1]) * 0.5) + Math.abs(u) * 3;
        if (!lead || c < lead.c) lead = { c, e, l, m }; }
      if (!lead) continue;
      const cost = dr + Math.abs(dt) * 1.2 + lead.c;
      if (!best || cost < best.cost) best = { cost, b, anchor, l: lead.l, e: lead.e, m: lead.m };
    }
    if (!best) { /* nowhere clear: along the middle, kept in the drawing */
      const sn = Math.sin(rad(o.mid)), anchor = Math.abs(sn) < 0.34 ? 'middle' : sn > 0 ? 'start' : 'end', P = pt(o.mid, RN + 8);
      let bx = anchor === 'start' ? P[0] : anchor === 'end' ? P[0] - o.w : P[0] - o.w / 2, by = P[1] - o.h / 2;
      bx = Math.max(2, Math.min(W - 2 - o.w, bx)); by = Math.max(1, Math.min(H - 1 - o.h, by)); const b = [bx, by, o.w, o.h];
      best = { b, anchor, l: nearIn(grow(b, 2), o.e), e: o.e }; }
    const b = best.b; placed.push(b);
    o.anchor = best.anchor; o.x = best.anchor === 'start' ? b[0] : best.anchor === 'end' ? b[0] + b[2] : b[0] + b[2] / 2; o.y = b[1] + b[3] / 2; o.l = best.l; o.e = best.e; o.m = best.m || null; });
  return out;
}
function sectorPath(s) {
  if (s.deg >= 360) return 'M' + f1(CX) + ' ' + f1(CY - R) + 'A' + R + ' ' + R + ' 0 1 1 ' + f1(CX - 0.01) + ' ' + f1(CY - R) + 'z';
  const a = pt(s.from, R), b = pt(s.to, R);
  return 'M' + CX + ' ' + CY + 'L' + f1(a[0]) + ' ' + f1(a[1]) + 'A' + R + ' ' + R + ' 0 ' + (s.deg > 180 ? 1 : 0) + ' 1 ' + f1(b[0]) + ' ' + f1(b[1]) + 'z';
}
function textEl(o) {
  const n = o.t.length, y0 = o.y - (n - 1) * (FS + 2) / 2 + FS * 0.35, anchor = o.inside ? 'middle' : o.anchor;   /* o.y is the label's middle */
  return o.t.map((t, k) => '<text class="' + (k ? 'cgd' : 'cgn') + '" x="' + f1(o.x) + '" y="' + f1(y0 + k * (FS + 2)) + '" text-anchor="' + anchor + '">' + esc(t) + '</text>').join('');
}
function svg(p, a, o) {
  o = o || {}; if (o.fit) return withGeom(FIT, () => svg(p, a, Object.assign({}, o, { fit: false }))); const S = spec(p), mode = o.mode || 'key', els = [], list = mode === 'blank' ? [] : norm(p, a), L = linesOf(p, list), secs = sectors(p, list);
  if (mode === 'live' && o.sel != null && secs[o.sel]) els.push('<path class="cgsel" d="' + sectorPath(secs[o.sel]) + '"/>');
  els.push('<circle class="cgo" cx="' + CX + '" cy="' + CY + '" r="' + R + '"/>');
  for (let d = 0; d < 360; d += S.step) { const big = d % 30 === 0, a0 = pt(d, R), a1 = pt(d, R - (big ? 11 : 7));
    els.push('<line class="' + (big ? 'cgk' : 'cgk2') + '" x1="' + f1(a0[0]) + '" y1="' + f1(a0[1]) + '" x2="' + f1(a1[0]) + '" y2="' + f1(a1[1]) + '"/>');
    if (big) { const t = pt(d, RN); els.push('<text class="cgb" x="' + f1(t[0]) + '" y="' + f1(t[1] + FN * 0.36) + '">' + d + '°</text>'); } }
  if (mode === 'live' && o.focus != null) { const c = pt(o.focus, R); els.push('<g class="cgcur"><line x1="' + CX + '" y1="' + CY + '" x2="' + f1(c[0]) + '" y2="' + f1(c[1]) + '"/><circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="9"/></g>'); }
  L.forEach(d => { const e = pt(d, R); els.push('<line class="' + (d === 0 ? 'cgz' : 'cgl') + '" data-d="' + d + '" x1="' + CX + '" y1="' + CY + '" x2="' + f1(e[0]) + '" y2="' + f1(e[1]) + '"/>'); });
  if (mode === 'live' && o.ghost != null) { const e = pt(o.ghost, R + 4); els.push('<line class="cggh0" x1="' + CX + '" y1="' + CY + '" x2="' + f1(e[0]) + '" y2="' + f1(e[1]) + '"/><line class="cggh" x1="' + CX + '" y1="' + CY + '" x2="' + f1(e[0]) + '" y2="' + f1(e[1]) + '"/>'); }
  els.push('<circle class="cgc0" cx="' + CX + '" cy="' + CY + '" r="2.6"/>');
  const lbs = mode !== 'blank' ? layout(secs, mode === 'key' && o.degs !== false) : [];
  lbs.forEach(lb => {
    if (!lb.inside) els.push('<polyline class="cgld" points="' + [lb.e].concat(lb.m ? [lb.m] : [], [lb.l]).map(q => f1(q[0]) + ',' + f1(q[1])).join(' ') + '"/>');
    els.push(textEl(lb)); });
  if (mode === 'live') {
    /* the lines' ring and a handle on every mark, for the pointer and the checks (a finger's drag is held by the HTML zone below,
       zoneHtml: Chrome ignores touch-action on an SVG shape) */
    const ring = (r0, r1) => 'M' + CX + ' ' + f1(CY - r1) + 'A' + r1 + ' ' + r1 + ' 0 1 1 ' + CX + ' ' + f1(CY + r1) + 'A' + r1 + ' ' + r1 + ' 0 1 1 ' + CX + ' ' + f1(CY - r1) + 'z' +
      'M' + CX + ' ' + f1(CY - r0) + 'A' + r0 + ' ' + r0 + ' 0 1 0 ' + CX + ' ' + f1(CY + r0) + 'A' + r0 + ' ' + r0 + ' 0 1 0 ' + CX + ' ' + f1(CY - r0) + 'z';
    els.push('<path class="cgring" d="' + ring(RING0, RING1) + '"/>');
    for (let d = 0; d < 360; d += S.step) { const c = pt(d, R); els.push('<circle class="cgm" data-d="' + d + '" cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="8"/>'); }
  }
  const alt = mode === 'blank' ? 'A blank circle marked every ' + S.step + '°, numbered every 30°, with a line from the center to 0°.' : list.length ? 'Circle graph: ' + listWords(list.map(s => ({ name: s.name || 'no name', deg: s.deg }))) + '.' : say(p, list);
  /* crop: a key or a blank circle is cut to what it draws, top and bottom (the same scale; on paper the four graphs stay short);
     the student's circle keeps the whole height, so it never moves as names are placed */
  let y0 = 0, vh = H;
  if (mode !== 'live') { let lo = Infinity, hi = -Infinity; numBoxes().concat(lbs.map(lb => [0, lb.y - lb.h / 2, 0, lb.h])).forEach(b => { lo = Math.min(lo, b[1]); hi = Math.max(hi, b[1] + b[3]); });
    y0 = Math.max(0, Math.floor(lo - 3)); vh = Math.min(H, Math.ceil(hi + 3)) - y0; }
  return '<svg class="cgg cg-' + mode + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 ' + y0 + ' ' + W + ' ' + vh + '"' + (mode === 'live' ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + esc(alt) + '"') + '>' + els.join('') + '</svg>' + (mode === 'live' ? zoneHtml(lbs) : '');
}
/* the touch zone, live only (28 Nov 2026, the lead's ruling after M7 Unit 7: a finger dragging a line scrolled the page 179 px and
   the line stayed; taps worked): where a finger draws and drags the lines and the page does not scroll — an HTML box laid over the
   drawing, as the grid's (lgraph.js zoneHtml), because Chrome honors touch-action on HTML and not on an SVG shape (the ring and the
   handles had touch-action:none, which a finger's drag ignored). Its shape (clip-path, which Chrome's touch-action honors too) is the
   ring from RING0 out to ZOUT, a little past the circle, ending ZGAP short of every label a swipe should scroll: the numbers round
   the circle and the names, inside it or beside it — so near a number's corner the zone ends at the rim, and a line is dragged by
   its outer part. A finger inside the circle, on a number or on a name scrolls; a tap works anywhere, as before. */
const ZOUT = R + 14, ZGAP = 2, ZSTEP = 3;
function zoneHtml(lbs) {
  const boxes = [];
  numBoxes().forEach(b => boxes.push(b));   /* as layout() boxes the numbers */
  (lbs || []).forEach(o => boxes.push([o.anchor === 'start' ? o.x : o.anchor === 'end' ? o.x - o.w : o.x - o.w / 2, o.y - o.h / 2, o.w, o.h]));
  /* where a ray from the center at angle a meets a box (grown by ZGAP): [in, out] along it, or null */
  const span = (b, sx, sy) => { let lo = -Infinity, hi = Infinity;
    for (const [s, a0, a1] of [[sx, b[0] - ZGAP - CX, b[0] + b[2] + ZGAP - CX], [sy, b[1] - ZGAP - CY, b[1] + b[3] + ZGAP - CY]]) {
      if (Math.abs(s) < 1e-9) { if (a0 > 0 || a1 < 0) return null; } else { const t0 = a0 / s, t1 = a1 / s; lo = Math.max(lo, Math.min(t0, t1)); hi = Math.min(hi, Math.max(t0, t1)); } }
    return hi >= Math.max(lo, 0) ? [lo, hi] : null; };
  /* a degree at a time: the zone along each ray, pushed out past a label inside the circle and in before one outside it */
  const rin = [], rout = [];
  for (let a = 0; a < 360; a++) { const sx = Math.sin(rad(a)), sy = -Math.cos(rad(a)); let i = RING0, u = ZOUT;
    boxes.forEach(b => { const t = span(b, sx, sy); if (!t) return;
      if (Math.hypot(b[0] + b[2] / 2 - CX, b[1] + b[3] / 2 - CY) < R) i = Math.max(i, t[1]); else u = Math.min(u, Math.max(t[0], 0)); });
    rin.push(i); rout.push(u); }
  /* the outline every ZSTEP degrees, each corner the tightest of the degrees its edges span, so no edge cuts into a label; the ring
     as one polygon, the outer edge clockwise and the inner one back, the even-odd rule making the hole */
  const tight = (arr, a, f) => { let v = arr[a]; for (let k = -ZSTEP; k <= ZSTEP; k++) v = f(v, arr[(a + k + 360) % 360]); return v; };
  const out = [], inn = [];
  for (let a = 0; a < 360; a += ZSTEP) { let u = tight(rout, a, Math.min), i = tight(rin, a, Math.max); if (u < i) u = i = (u + i) / 2;   /* a label across the ring: none there */
    out.push(pt(a, u)); inn.push(pt(a, i)); }
  const pc = q => (Math.round(q[0] / W * 10000) / 100) + '% ' + (Math.round(q[1] / H * 10000) / 100) + '%';
  const ring = out.concat([out[0], inn[0]]).concat(inn.slice(1).reverse()).concat([inn[0]]).map(pc).join(',');
  return '<div class="cgtz" aria-hidden="true" style="clip-path:polygon(evenodd,' + ring + ')"></div>';
}
/* the key, drawn, with its words under it (the teacher reads both; a screen reader the label) */
function keyHtml(p) { return '<span class="cgkey">' + svg(p, graphOf(p), { mode: 'key' }) + '<span class="cgkw">' + esc(keyWords(p)) + '</span></span>'; }
const keyText = g => 'cgraph:' + (Array.isArray(g) ? g : graphOf(g)).map(s => s.name + '=' + s.deg).join('|');

/* ---------------------------------------------------------------- the widget (ui.js draws it, wires it and repaints it) */
function namesHtml(id, p, a, sel) {
  const S = spec(p), secs = sectors(p, a), cur = secs[sel] ? secs[sel].name : null, on = secs.length >= 2 && secs[sel];
  const where = {}; secs.forEach(s => { if (s.name) where[s.name] = s; });
  return S.cats.map((c, k) => { const ch = c === cur, at = where[c];
    return '<button type="button" role="radio" data-cg="' + id + '" data-cgn="' + esc(c) + '" aria-checked="' + ch + '" tabindex="' + (ch || (cur == null && k === 0) ? 0 : -1) + '"' + (on ? '' : ' disabled') +
      ' class="' + (at && !ch ? 'used' : '') + '" aria-label="' + esc(c + (at && !ch ? ', now on the sector from ' + deg(at.from) + ' to ' + deg(at.to) : '')) + '">' + esc(c) + '</button>'; }).join('');
}
function pickText(p, a, sel) {
  const secs = sectors(p, a), s = secs[sel];
  if (secs.length < 2) return 'Draw a line to make sectors';
  return 'Sector ' + (sel + 1) + ' of ' + secs.length + ': ' + deg(s.from) + ' to ' + deg(s.to) + (s.name ? ', ' + s.name : '');
}
function widget(id, p, a, o) {
  o = o || {}; const S = spec(p), sel = o.sel || 0, secs = sectors(p, a), ok = secs.length >= 2, cur = o.focus || 0, lineAt = linesOf(p, a).indexOf(cur) >= 0;
  return '<div class="cgw" data-cgw="' + id + '"><div class="cgrd" id="cgr' + id + '" aria-hidden="true"></div>' +
    '<div class="cgc" id="cgc' + id + '" role="slider" tabindex="0" data-cg="' + id + '" aria-label="' + esc(o.label || 'Lines on the circle') + '. Arrow keys move ' + S.step + '°, Space draws or erases a line." aria-valuemin="0" aria-valuemax="' + (360 - S.step) + '" aria-valuenow="' + cur + '" aria-valuetext="' + esc(markWords(p, a, cur)) + '"' + (o.describedby ? ' aria-describedby="' + o.describedby + '"' : '') + '>' +
    svg(p, a, { mode: 'live', focus: cur, sel: ok ? sel : null }) + '</div>' +
    '<p class="cghow" aria-hidden="true">' + HOW + '</p>' +
    '<div class="cgctl"><div class="cgrow"><button type="button" class="cgpv" data-cg="' + id + '" data-cgstep="-1" tabindex="-1" aria-hidden="true"' + (ok ? '' : ' disabled') + '>‹</button>' +
    '<div class="cgpk" id="cgp' + id + '" role="slider" tabindex="0" data-cg="' + id + '" aria-label="Sector to name" aria-valuemin="1" aria-valuemax="' + Math.max(1, secs.length) + '" aria-valuenow="' + (ok ? sel + 1 : 1) + '" aria-valuetext="' + esc(pickText(p, a, sel)) + '"' + (ok ? '' : ' aria-disabled="true"') + '>' + esc(pickText(p, a, sel)) + '</div>' +
    '<button type="button" class="cgnx" data-cg="' + id + '" data-cgstep="1" tabindex="-1" aria-hidden="true"' + (ok ? '' : ' disabled') + '>›</button></div>' +
    '<div class="nseg cgseg" role="radiogroup" aria-label="Name for the sector" id="cgs' + id + '"><span class="nsl" aria-hidden="true">Name</span><span class="nsb cgnb">' + namesHtml(id, p, a, sel) + '</span></div>' +
    '<div class="cgacts"><button type="button" class="cgclr" data-cg="' + id + '" data-cgclr="1">Start over</button></div></div>' +
    '<div class="nsay" id="cgy' + id + '" aria-live="polite">' + esc(say(p, a)) + '</div></div>';
}
/* what to do, in a line under the circle (a screen reader hears the circle's own label instead) */
const HOW = 'Tap a mark to draw a line from the center. Tap it again to erase it. Then choose each sector and tap its name.';
function markWords(p, a, d) { return d === 0 ? '0°: the line to 0° is drawn' : deg(d) + (linesOf(p, a).indexOf(d) >= 0 ? ': a line is drawn' : ': no line'); }

/* ---------------------------------------------------------------- paper */
const INSTR = 'Draw and label the circle graph.';
const MC_LINE = 'Which graph shows the data?';
function blankHtml(p) { return '<div class="pcg">' + svg(p, null, { mode: 'blank', cls: 'cg-paper' }) + '</div>'; }

/* ---------------------------------------------------------------- the four graphs of an all-multiple-choice paper
   the key and three wrong graphs: the unit's (its graphs, each a named mistake) first, then the kit's — the names of the largest
   and the smallest sector traded; every sector the same size; the sizes in the reverse order against the names; then, if one of
   those is the key or another choice, the names turned one sector on, the two largest traded, the two smallest traded */
const canon = g => g.map(s => s.name + '=' + s.deg).sort().join('|');
function okGraph(p, g) { const S = spec(p); return Array.isArray(g) && g.length === S.key.length && canon(g.map(s => ({ name: s.name, deg: 0 }))) === canon(S.key.map(s => ({ name: s.name, deg: 0 }))) && Math.abs(g.reduce((t, s) => t + +s.deg, 0) - 360) < 1e-9 && g.every(s => +s.deg > 0); }
function defaults(p) {
  const k = graphOf(p), n = k.length, by = k.map((s, i) => i).sort((x, y) => k[y].deg - k[x].deg || x - y), big = by[0], small = by[n - 1];
  const trade = (i, j) => k.map((s, m) => ({ name: m === i ? k[j].name : m === j ? k[i].name : s.name, deg: s.deg }));
  return [trade(big, small), k.map(s => ({ name: s.name, deg: 360 / n })), k.map((s, m) => ({ name: s.name, deg: k[n - 1 - m].deg })),
    k.map((s, m) => ({ name: k[(m + 1) % n].name, deg: s.deg })), trade(by[0], by[1]), trade(by[n - 2], by[n - 1])];
}
function choices(p, unitGraphs) {
  const key = graphOf(p), seen = [canon(key)], wrong = [];
  (unitGraphs || []).map(g => Array.isArray(g) ? g : g && Array.isArray(g.graph) ? g.graph : null).concat(defaults(p)).forEach(g => {
    if (wrong.length >= 3 || !okGraph(p, g)) return; const c = canon(g); if (seen.indexOf(c) >= 0) return; seen.push(c); wrong.push(g.map(s => ({ name: String(s.name), deg: +s.deg }))); });
  return wrong.length === 3 ? [key].concat(wrong) : null;
}

/* ---------------------------------------------------------------- judging
   → {v: right | wrong | unread | blank, what, which: 'size' | 'names' | null, rule}
   lines(part, which, answer, ctx) may give the unit's own words for the one thing that is off; else the kit's */
function defaultLine(p, which) {
  if (which === 'size') return 'Each sector is its category’s fraction of the whole, times 360°. Find every angle first: together they make 360°. Then draw each sector from the line before it.';
  return 'The sizes are right, but a name is on the wrong sector. Match each name to the sector with its own angle.';
}
function judge(p, a, ctx, lines) {
  const k = graphOf(p), g = norm(p, a), n = k.length;
  if (!g.length) return { v: 'blank', what: [] };
  if (g.length !== n) return { v: 'unread', what: ['Draw one sector for each category: ' + n + ' sectors.'] };
  if (g.some(s => s.name == null)) return { v: 'unread', what: ['Name every sector.'] };
  const sz = l => l.map(s => s.deg).sort((x, y) => x - y).join(',');
  const which = sz(g) !== sz(k) ? 'size' : k.some(s => !g.some(t => t.name === s.name && t.deg === s.deg)) ? 'names' : null;
  if (!which) return { v: 'right', what: [] };
  let w = ''; try { w = lines ? lines(p, which, g, ctx || {}) || '' : ''; } catch (e) { w = ''; }
  return { v: 'wrong', what: [w || defaultLine(p, which)], which, rule: defaultLine(p, 'size') };
}
/* the three rungs a part without its own: the sizes, the first line, then every sector in turn — Hint 3 ends on the graph drawn */
function rungs(p) {
  const k = graphOf(p); let t = 0;
  const run = k.map(s => { const o = s.name + ' from ' + deg(t) + ' to ' + deg(t + s.deg); t += s.deg; return o; }).join(', ');
  const first = 'Start at the 0° line. Count ' + k[0].deg / spec(p).step + ' marks clockwise for ' + k[0].name + ' (' + deg(k[0].deg) + ') and draw its line there.';
  return { notice: defaultLine(p, 'size'), first: { say: first, ex: null },
    steps: [{ say: 'The angles: ' + listWords(k) + '. They add to 360°.', ex: null }, { say: 'Go clockwise from 0°, each sector starting at the line before it: ' + run + '.', ex: null }, { say: 'Label each sector with its category. Any order of sectors is fine, as long as each is its own size.', ex: null }] };
}

const api = { W, H, CX, CY, R, RING0, RING1, FIT, CHOICE_H, CHOICE_MM, FS, FN, spec, check, graphOf, norm, empty, done, linesOf, sectors, fromLines, toggle, move, name, sectorAt, markAt, hit, pt, say, svg, keyHtml, keyText, keyWords, listWords, widget, namesHtml, pickText, markWords, blankHtml, INSTR, MC_LINE, choices, defaults, canon, judge, rungs, defaultLine, ANY };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else { const K = root.Kit = root.Kit || {}; K.CG = api; }
})(this);
