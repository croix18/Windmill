/* Practice-test kit — a line the student graphs on a coordinate grid (27 Nov 2026).

   Croix, 27 Nov 2026, 4:11 pm: "Build the practice test" (A7 Unit 10, Linear Relationships); asked how a student answers "Graph
   the line", he chose "Plot on a grid": the student places points on the grid and the line is drawn through them. A part of
   kind 'lgraph' asks for that graph, built, not chosen. The authoring shape (practice PLAN.md, "The contract"):

       {kind: 'lgraph',
        grid: {x: [lo, hi], y: [lo, hi], xs: 1, ys: 1, xn: 1, yn: 1, xname: 'x', yname: 'y'},   // the window, a grid line every
                                         // xs (ys), a number on every xn-th (yn-th) grid line counted from the origin, the names
        line: {m: '-3/4', b: '2'},       // the key: y = m·x + b, exact strings (an integer, a decimal or p/q)
        domain: [x0, x1]?,               // a story's graph: the key is the part of the line from x0 to x1
        title?: '…'}

   check() says what is wrong with a part ('' when nothing); a unit's checks call it on every part they make. The student's answer
   is the points placed, on grid intersections, as exact strings in the order placed — [['0', '2'], ['4', '-1']] — at most 3 (two
   make the line, a third is the check), [] when nothing is placed. It is right when the points are distinct, all on the key's
   line and, for a domain, all inside it. When it is not, the coach names one thing: three points not on one line, then the
   start (the y-intercept, or a domain's first end), then the slope, then the domain.

   Everything here is pure — strings in, strings out — so a unit's Node checks run it; ui.js wires the events. No ×: a product
   is a dot. */
(function (root) {
'use strict';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const f1 = v => (Math.round(v * 10) / 10).toString();

/* ---------------------------------------------------------------- exact numbers: BigInt rationals {n, d}, d > 0 */
const B0 = BigInt(0), B1 = BigInt(1), B10 = BigInt(10);
function gcd(a, b) { a = a < B0 ? -a : a; b = b < B0 ? -b : b; while (b) { const t = a % b; a = b; b = t; } return a; }
function Q(n, d) { n = BigInt(n); d = d === undefined ? B1 : BigInt(d); if (d === B0) return null; if (d < B0) { n = -n; d = -d; } const g = gcd(n, d) || B1; return { n: n / g, d: d / g }; }
/* a number as authored or saved: an integer, a decimal, or p/q, as a string (a Unicode minus too) or an integer number */
function num(v) {
  if (v && typeof v === 'object' && typeof v.n === 'bigint') return v;
  if (typeof v === 'number') { if (!isFinite(v)) return null; v = Number.isInteger(v) ? String(v) : String(v); if (/e/i.test(v)) return null; }
  if (typeof v !== 'string') return null;
  const s = v.trim().replace(/−/g, '-');
  let m = /^([+-]?)(\d+)\/(\d+)$/.exec(s);
  if (m) { const q = Q((m[1] === '-' ? '-' : '') + m[2], m[3]); return q; }
  m = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(s);
  if (!m || (m[2] === '' && m[3] == null)) return null;
  const fr = m[3] || '', n = BigInt((m[2] || '0') + fr) * (m[1] === '-' ? -B1 : B1);
  return Q(n, B10 ** BigInt(fr.length));
}
const add = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Q(a.n * b.n, a.d * b.d), div = (a, b) => b.n === B0 ? null : Q(a.n * b.d, a.d * b.n);
const eq = (a, b) => !!a && !!b && a.n === b.n && a.d === b.d, cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x < B0 ? -1 : x > B0 ? 1 : 0; };
const isInt = a => a.d === B1, neg = a => Q(-a.n, a.d), ZERO = Q(0), ONE = Q(1);
const toNum = a => Number(a.n) / Number(a.d);
/* the exact string of data ("1.5", "-2", "1/3"): an integer, a terminating decimal, else p/q */
function kstr(a) {
  if (a.d === B1) return a.n.toString();
  let d = a.d, two = 0, five = 0; while (d % BigInt(2) === B0) { d /= BigInt(2); two++; } while (d % BigInt(5) === B0) { d /= BigInt(5); five++; }
  if (d !== B1) return a.n.toString() + '/' + a.d.toString();
  const k = Math.max(two, five), sc = B10 ** BigInt(k), n = a.n * sc / a.d, ng = n < B0, s = (ng ? -n : n).toString().padStart(k + 1, '0');
  return (ng ? '-' : '') + (s.slice(0, s.length - k) + '.' + s.slice(s.length - k)).replace(/0+$/, '').replace(/\.$/, '');
}
/* a thousands comma from 1,000 up, as the rest of the page writes numbers (28 Nov 2026, ruling 51: "1000, 1200" on an axis, "(8, 1400)"
   in the live line) — in every number the graph shows or speaks; never in kstr, so keyText and the saved points stay plain */
const grp = t => t.replace(/\d+/g, (d, i, all) => all[i - 1] === '.' || d.length < 4 ? d : d.replace(/\B(?=(\d{3})+$)/g, ','));
const fmt = a => grp(kstr(a)).replace(/-/g, '−');            /* as a student reads it: −1.5, −3/4, 1,200 */
/* a slope as the part writes its own: a fraction stays a fraction (−3/4, not −0.75) when the part's m is written as one */
const fq = (a, frac) => frac && !isInt(a) ? (a.n < B0 ? '−' : '') + grp((a.n < B0 ? -a.n : a.n).toString()) + '/' + grp(a.d.toString()) : fmt(a);
const ptw = (x, y) => '(' + fmt(x) + ', ' + fmt(y) + ')';         /* "(4, −1)" */

/* ---------------------------------------------------------------- the part */
const SHORT = s => String(s).length <= 2;                           /* x, y: set at the axis's end; a longer name as the paper sets it */
function spec(p) {
  const G = (p && p.grid) || {}, X = Array.isArray(G.x) ? G.x : [-6, 6], Y = Array.isArray(G.y) ? G.y : [-6, 6];
  const S = { x0: num(X[0]), x1: num(X[1]), y0: num(Y[0]), y1: num(Y[1]), xs: num(G.xs == null ? 1 : G.xs), ys: num(G.ys == null ? 1 : G.ys),
    xn: G.xn == null ? 1 : +G.xn, yn: G.yn == null ? 1 : +G.yn, xname: G.xname == null ? 'x' : String(G.xname), yname: G.yname == null ? 'y' : String(G.yname) };
  const ok = ['x0', 'x1', 'y0', 'y1', 'xs', 'ys'].every(k => S[k]) && cmp(S.xs, ZERO) > 0 && cmp(S.ys, ZERO) > 0 && cmp(S.x0, S.x1) < 0 && cmp(S.y0, S.y1) < 0;
  if (!ok) { S.bad = true; Object.assign(S, { x0: Q(-6), x1: Q(6), y0: Q(-6), y1: Q(6), xs: ONE, ys: ONE }); }
  const nx = div(sub(S.x1, S.x0), S.xs), ny = div(sub(S.y1, S.y0), S.ys);
  S.nx = isInt(nx) ? Number(nx.n) : Math.floor(toNum(nx)); S.ny = isInt(ny) ? Number(ny.n) : Math.floor(toNum(ny)); S.whole = isInt(nx) && isInt(ny);
  if (!(S.xn >= 1) || !Number.isInteger(S.xn)) S.xn = 1; if (!(S.yn >= 1) || !Number.isInteger(S.yn)) S.yn = 1;
  const L = (p && p.line) || null;
  S.m = L ? num(L.m) : null; S.b = L ? num(L.b) : null; S.frac = !!L && /\//.test(String(L.m));
  S.dom = p && Array.isArray(p.domain) && p.domain.length === 2 ? [num(p.domain[0]), num(p.domain[1])] : null;
  if (S.dom && !(S.dom[0] && S.dom[1])) S.dom = null;
  return S;
}
/* a grid line's value, and the line a value is on (or −1) */
const gx = (S, i) => add(S.x0, mul(Q(i), S.xs)), gy = (S, j) => add(S.y0, mul(Q(j), S.ys));
function ix(S, x) { const t = div(sub(x, S.x0), S.xs); return t && isInt(t) && t.n >= B0 && Number(t.n) <= S.nx ? Number(t.n) : -1; }
function jy(S, y) { const t = div(sub(y, S.y0), S.ys); return t && isInt(t) && t.n >= B0 && Number(t.n) <= S.ny ? Number(t.n) : -1; }
const keyY = (S, x) => add(mul(S.m, x), S.b);
const inDom = (S, x) => !S.dom || (cmp(x, S.dom[0]) >= 0 && cmp(x, S.dom[1]) <= 0);
const inWin = (S, x, y) => cmp(x, S.x0) >= 0 && cmp(x, S.x1) <= 0 && cmp(y, S.y0) >= 0 && cmp(y, S.y1) <= 0;
/* every point of the key on a grid intersection inside the window (and the domain), left to right */
function keyGrid(p) {
  const S = spec(p), out = []; if (!S.m || !S.b) return out;
  for (let i = 0; i <= S.nx; i++) { const x = gx(S, i); if (!inDom(S, x)) continue; const y = keyY(S, x), j = jy(S, y); if (j >= 0) out.push({ x, y, i, j }); }
  return out;
}
/* the start: the y-intercept (0, b), or for a domain that does not start at x = 0 its first end */
function startOf(S) { const x = S.dom && !eq(S.dom[0], ZERO) ? S.dom[0] : ZERO; return { x, y: keyY(S, x) }; }
/* the key's two points the keys and the checks use: a domain's two ends when both are on grid intersections; else the start
   (when it is one) and the next grid point of the key, to its right if there is one */
function two(p) {
  const S = spec(p), all = keyGrid(p); if (all.length < 2) return all;
  if (S.dom) { const a = all.find(q => eq(q.x, S.dom[0])), b = all.find(q => eq(q.x, S.dom[1])); if (a && b) return [a, b]; }
  const st = startOf(S), s = all.find(q => eq(q.x, st.x)) || all[0], k = all.indexOf(s);
  return [s, all[k + 1] || all[k - 1]];
}
/* what is wrong with a part as authored ('' when nothing): a unit's checks call it on every part they make */
function check(p) {
  const bad = [], G = (p && p.grid) || {}, S = spec(p);
  if (!p || p.kind !== 'lgraph') bad.push('not an lgraph part');
  if (!Array.isArray(G.x) || !Array.isArray(G.y) || G.x.length !== 2 || G.y.length !== 2) bad.push('grid.x and grid.y are each [lo, hi]');
  if (S.bad) bad.push('the window or its steps cannot be read (lo < hi, steps > 0, numbers written exactly)');
  else {
    if (!S.whole) bad.push('the window is not a whole number of grid steps');
    if (S.nx < 2 || S.ny < 2 || S.nx > 30 || S.ny > 30) bad.push(S.nx + ' by ' + S.ny + ' squares (2 to 30 each way)');
    if (cmp(S.x0, ZERO) > 0 || cmp(S.x1, ZERO) < 0 || cmp(S.y0, ZERO) > 0 || cmp(S.y1, ZERO) < 0) bad.push('the window does not hold the origin');
    else if (ix(S, ZERO) < 0 || jy(S, ZERO) < 0) bad.push('the axes are not on grid lines (lo is not a multiple of the step)');
    if (S.dom && (!eq(S.x0, ZERO) || !eq(S.y0, ZERO))) bad.push('a story\'s window has the origin as its corner (x and y from 0)');
  }
  ['xs', 'ys'].forEach(k => { if (G[k] != null && !(typeof G[k] === 'number' || typeof G[k] === 'string')) bad.push(k + ' is not a number'); });
  if (G.xn != null && !(Number.isInteger(+G.xn) && +G.xn >= 1)) bad.push('xn is not a whole number of lines');
  if (G.yn != null && !(Number.isInteger(+G.yn) && +G.yn >= 1)) bad.push('yn is not a whole number of lines');
  ['xname', 'yname'].forEach(k => { if (G[k] != null && (typeof G[k] !== 'string' || !G[k].trim() || G[k].length > 40)) bad.push(k + ' is not a short name'); });
  const L = p && p.line;
  if (!L) bad.push('no line (the key)');
  else ['m', 'b'].forEach(k => { const v = L[k]; if (!(typeof v === 'string' || (typeof v === 'number' && Number.isInteger(v))) || !num(v)) bad.push(k + ' = ' + JSON.stringify(v) + ' is not exact (an integer, a decimal or p/q, as a string)'); });
  if (p && p.domain != null) {
    if (!S.dom) bad.push('the domain is not [x0, x1] in exact numbers');
    else if (cmp(S.dom[0], S.dom[1]) >= 0) bad.push('the domain\'s ends are not in order');
    else if (S.m && S.b) S.dom.forEach((x, k) => { const y = keyY(S, x); if (!inWin(S, x, y)) bad.push('the domain\'s ' + (k ? 'second' : 'first') + ' end ' + ptw(x, y) + ' is outside the window'); });
  }
  if (!bad.length && keyGrid(p).length < 2) bad.push('fewer than two points of the key on grid intersections inside the window' + (S.dom ? ' and the domain' : ''));
  return bad.join('; ');
}

/* ---------------------------------------------------------------- the answer */
/* the points placed, normalised: each a pair of exact strings on a grid intersection inside the window, distinct, in the order
   placed, at most three ([] when nothing is placed) */
function norm(p, a) {
  const S = spec(p), out = [], seen = {}; if (!Array.isArray(a)) return out;
  for (const q of a) {
    if (!Array.isArray(q) || q.length !== 2) continue;
    const x = num(q[0]), y = num(q[1]); if (!x || !y || ix(S, x) < 0 || jy(S, y) < 0) continue;
    const k = kstr(x) + ',' + kstr(y); if (seen[k]) continue; seen[k] = 1; out.push([kstr(x), kstr(y)]); if (out.length === 3) break;
  }
  return out;
}
const ptsOf = (p, a) => { const S = spec(p); return norm(p, a).map(q => { const x = num(q[0]), y = num(q[1]); return { x, y, i: ix(S, x), j: jy(S, y) }; }); };
const empty = (p, a) => norm(p, a).length === 0;
/* answered, for the pager's map and Finish: two points make a line */
const done = (p, a) => norm(p, a).length >= 2;
const idxOf = (p, a, i, j) => ptsOf(p, a).findIndex(q => q.i === i && q.j === j);
/* the edits ui.js makes: a point placed or taken away at an intersection (never a fourth), a point moved, all cleared */
function toggle(p, a, i, j) {
  const S = spec(p), P = norm(p, a), k = idxOf(p, P, i, j);
  if (i < 0 || j < 0 || i > S.nx || j > S.ny) return P;
  if (k >= 0) { P.splice(k, 1); return P; }
  if (P.length >= 3) return P;
  P.push([kstr(gx(S, i)), kstr(gy(S, j))]); return P;
}
function move(p, a, from, to) {
  const S = spec(p), P = norm(p, a), k = idxOf(p, P, from.i, from.j);
  if (k < 0 || to.i < 0 || to.j < 0 || to.i > S.nx || to.j > S.ny || idxOf(p, P, to.i, to.j) >= 0) return P;
  P[k] = [kstr(gx(S, to.i)), kstr(gy(S, to.j))]; return P;
}
/* the line through two points: {v: true, x} for a vertical one, else {m, b} */
function lineThrough(A, Bp) {
  if (eq(A.x, Bp.x)) return { v: true, x: A.x };
  const m = div(sub(Bp.y, A.y), sub(Bp.x, A.x)); return { m, b: sub(A.y, mul(m, A.x)) };
}
const onLine = (L, q) => L.v ? eq(q.x, L.x) : eq(q.y, add(mul(L.m, q.x), L.b));
const collinear = P => P.length < 3 || onLine(lineThrough(P[0], P[1]), P[2]);

/* ---------------------------------------------------------------- words */
const eqWords = (m, b, frac) => {                                   /* "y = −3/4 x + 2", "y = −x", "y = 3" */
  let s = 'y = '; const mt = eq(m, ONE) ? 'x' : eq(m, neg(ONE)) ? '−x' : fq(m, frac) + (isInt(m) ? 'x' : ' x');
  if (m.n === B0) return s + fmt(b);
  return s + mt + (b.n === B0 ? '' : b.n < B0 ? ' − ' + fmt(neg(b)) : ' + ' + fmt(b));
};
function gridWords(S) {
  const name = (n, lo, hi) => (SHORT(n) ? n : n) + ' from ' + fmt(lo) + ' to ' + fmt(hi);
  return 'A coordinate grid, ' + name(S.xname, S.x0, S.x1) + ', ' + name(S.yname, S.y0, S.y1);
}
const list = a => a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
/* the live line: "2 points: (0, 2) and (4, −1). The line through them is drawn." */
function say(p, a) {
  const S = spec(p), P = ptsOf(p, a), w = P.map(q => ptw(q.x, q.y)), what = 'line';   /* the student's line crosses the window (ruling 20) */
  if (!P.length) return gridWords(S) + '. No points yet.';
  if (P.length === 1) return '1 point: ' + w[0] + '. Place a second point.';
  const head = P.length + ' points: ' + list(w) + '. ';
  if (P.length === 2) return head + 'The ' + what + ' through them is drawn.';
  return collinear(P) ? head + 'They are on one line, and the ' + what + ' is drawn.' : head + 'The ' + what + ' is drawn through the first two; ' + w[2] + ' is not on it.';
}
/* the key's words: "The line through (0, 2) and (4, −1)." / "The segment from (0, 12) to (8, 0)." */
function keyWords(p) {
  const S = spec(p);
  if (S.dom && S.m && S.b) return 'The segment from ' + ptw(S.dom[0], keyY(S, S.dom[0])) + ' to ' + ptw(S.dom[1], keyY(S, S.dom[1])) + '.';
  const t = two(p); return t.length === 2 ? 'The line through ' + ptw(t[0].x, t[0].y) + ' and ' + ptw(t[1].x, t[1].y) + '.' : '';
}
const keyText = p => 'lgraph:' + two(p).map(q => kstr(q.x) + ',' + kstr(q.y)).join('|');
/* for the checks and the pool's proof: the key as the page saves it, and a wrong answer — the second point a row off the line */
const keyAns = p => two(p).map(q => [kstr(q.x), kstr(q.y)]);
function wrongAns(p) { const S = spec(p), t = two(p); if (t.length < 2) return []; const q = t[1], j = q.j < S.ny ? q.j + 1 : q.j - 1; return [[kstr(t[0].x), kstr(t[0].y)], [kstr(q.x), kstr(gy(S, j))]]; }
/* a line as words, for a choice graph's label: "The line y = 3/4 x + 2." or "The segment of y = … from x = 0 to x = 8." */
function lineWords(S, l) { return l.dom ? 'The segment of ' + eqWords(l.m, l.b, S.frac) + ' from x = ' + fmt(l.dom[0]) + ' to x = ' + fmt(l.dom[1]) + '.' : 'The line ' + eqWords(l.m, l.b, S.frac) + '.'; }

/* ---------------------------------------------------------------- the drawing
   The grid is the paper's (the practice paper's Q8 and Q9 figures): light grid lines, the axes darker, the numbers along the left
   and the bottom edges (every yn-th and xn-th line, counted from the origin), a short axis name (x, y) at the axis's end, a long
   one ("time in hours") under the x numbers or over the y-axis. Drawn about 300 units wide, so on a 360 px phone a unit is
   about a pixel and every number reads at 13 px or more; the squares are square. An axis's name is a label a student reads:
   15 units, so 14 px or more at 360 px (29 Nov 2026, the lead's K6: ruling 36's floors at every width; at 14 units it read 13.6). */
const FS = 13.5, FN = 15, PR = 6, WT = 300;
/* the least scale a grid is drawn at on the page: its numbers 12 px and its names 14 px at least, ruling 36's floors (29 Nov 2026, the
   lead's K7: the widget was held to two thirds of the window's height, so on a 1366 × 650 Chromebook window A7 Unit 10's Q9(b) drew
   its numbers at 9.2 px). A grid taller than the window is drawn at this scale, and the page scrolls. */
const LGMIN = Math.max(12 / FS, 14 / FN) + 0.005;
const tw = (s, fs) => String(s).length * fs * 0.6 + 2;               /* a label's width, near enough for Lexend at that size */
/* fit (a height in units, the all-multiple-choice paper's four graphs): a grid taller than that is drawn with smaller squares, still
   square, to that height — its numbers the same size, on every second numbered line (every fourth …) where they would crowd
   (29 Nov 2026, the lead's K5: R1 found A7 Unit 7's four graphs taking a page; "numbers on every second line rather than smaller") */
const FIT_C = 11;                                                     /* the smallest square a fitted grid is drawn with: 2.6 mm at 9 pt, as engineering paper's 1/10 in */
function geom(p, fit) {
  const S = spec(p), xl = [], yl = []; let xn = S.xn, yn = S.yn;
  const i0 = ix(S, ZERO) >= 0 ? ix(S, ZERO) : 0, j0 = jy(S, ZERO) >= 0 ? jy(S, ZERO) : 0;
  const number = () => { xl.length = 0; yl.length = 0;
    for (let i = 0; i <= S.nx; i++) if ((i - i0) % xn === 0) xl.push({ i, t: fmt(gx(S, i)) });
    for (let j = 0; j <= S.ny; j++) if ((j - j0) % yn === 0) yl.push({ j, t: fmt(gy(S, j)) }); };
  number();
  const xs = SHORT(S.xname), ys = SHORT(S.yname);
  let mL, mR;
  const sides = () => { mL = Math.max(14, Math.max.apply(null, yl.map(l => tw(l.t, FS)).concat([0])) + 11, xl.length && xl[0].i === 0 ? tw(xl[0].t, FS) / 2 + 2 : 0);   /* a dot on the y-axis clears its number */
    const lastX = xl.length && xl[xl.length - 1].i === S.nx ? tw(xl[xl.length - 1].t, FS) / 2 + 2 : 4;
    mR = Math.max(10, lastX, xs ? tw(S.xname, FN) + 10 : 0); };
  sides();
  const mT = Math.max(FS * 0.6 + 4, ys ? FN + 10 : FN + 12);
  const mB = FS + 13 + (xs ? 0 : FN + 8);
  let C = Math.min(40, (WT - mL - mR) / S.nx);
  if (fit && mT + S.ny * C + mB > fit) {
    C = Math.min(C, Math.max(FIT_C, (fit - mT - mB) / S.ny));       /* never larger than it was */
    const widest = () => Math.max.apply(null, xl.map(l => tw(l.t, FS)).concat([0]));
    while (C * yn < 1.5 * FS && yn < S.ny) { yn *= 2; number(); }
    while (C * xn < widest() + 0.5 * FS && xn < S.nx) { xn *= 2; number(); }
    sides();
  }
  const W = mL + S.nx * C + mR, H = mT + S.ny * C + mB;
  return { S, mL, mR, mT, mB, C, W, H, nx: S.nx, ny: S.ny, i0, j0, xl, yl, xs, ys, xn, yn };
}
const X = (g, i) => g.mL + i * g.C, Yd = (g, j) => g.mT + (g.ny - j) * g.C;
const Xv = (g, x) => g.mL + toNum(div(sub(x, g.S.x0), g.S.xs)) * g.C, Yv = (g, y) => g.mT + (g.ny - toNum(div(sub(y, g.S.y0), g.S.ys))) * g.C;
/* the touch zone's margin past the grid's edge lines: 0.6 of a square, but never into the axis numbers, which end 10 units from
   the grid (28 Nov 2026, ruling 19: on a story grid, whose squares are 31–45 units, 0.6 of a square covered the numbers, and a thumb
   swiping up on the "4" placed a point instead of scrolling) — so 8 units at most */
const ZM = g => Math.min(0.6 * g.C, 8);
/* a point of the drawing (its own units) → the nearest intersection {i, j, zone}: zone, the grid and its margin around it */
function hit(p, u, v) {
  const g = geom(p), fi = (u - g.mL) / g.C, fj = g.ny - (v - g.mT) / g.C, m = ZM(g) / g.C;
  return { i: Math.max(0, Math.min(g.nx, Math.round(fi))), j: Math.max(0, Math.min(g.ny, Math.round(fj))), zone: fi >= -m && fi <= g.nx + m && fj >= -m && fj <= g.ny + m };
}
/* a line {m, b} (or vertical {v, x}) from x = lo to x = hi, clipped to the window: the two ends in the drawing's units, or null */
function seg(g, L, dom) {
  const S = g.S, x0 = toNum(S.x0), x1 = toNum(S.x1), y0 = toNum(S.y0), y1 = toNum(S.y1);
  if (L.v) { const x = toNum(L.x); if (x < x0 - 1e-9 || x > x1 + 1e-9) return null; return [[Xv(g, L.x), Yd(g, 0)], [Xv(g, L.x), Yd(g, g.ny)]]; }
  const m = toNum(L.m), b = toNum(L.b);
  let lo = Math.max(x0, dom ? toNum(dom[0]) : x0), hi = Math.min(x1, dom ? toNum(dom[1]) : x1);
  if (m !== 0) { const ya = (y0 - b) / m, yb = (y1 - b) / m; lo = Math.max(lo, Math.min(ya, yb)); hi = Math.min(hi, Math.max(ya, yb)); }
  else if (b < y0 - 1e-9 || b > y1 + 1e-9) return null;
  if (hi - lo < 1e-9) return null;
  const P = x => [g.mL + (x - x0) / toNum(S.xs) * g.C, g.mT + (g.ny - (m * x + b - y0) / toNum(S.ys)) * g.C];
  return [P(lo), P(hi)];
}
/* o: {mode: 'live' (the student's widget) | 'key' (a graph drawn: the key, an answer, a choice) | 'blank' (paper: the grid alone),
   line: a line to draw ({m, b, dom?}, exact) in place of the one the points make, dots: false to leave the points off,
   cur: the intersection the keyboard is on {i, j}, ghost: the one a pointer is at, cls, paper: the width in mm on paper} */
function svg(p, a, o) {
  o = o || {}; const g = geom(p, o.fit), S = g.S, mode = o.mode || 'key', els = [], P = mode === 'blank' ? [] : ptsOf(p, a);
  /* the grid: light lines, then the axes in the pen */
  let gl = '';
  for (let i = 0; i <= g.nx; i++) if (i !== g.i0) gl += 'M' + f1(X(g, i)) + ' ' + f1(Yd(g, g.ny)) + 'V' + f1(Yd(g, 0));
  for (let j = 0; j <= g.ny; j++) if (j !== g.j0) gl += 'M' + f1(X(g, 0)) + ' ' + f1(Yd(g, j)) + 'H' + f1(X(g, g.nx));
  els.push('<path class="lggl" d="' + gl + '"/>');
  els.push('<path class="lgax" d="M' + f1(X(g, 0)) + ' ' + f1(Yd(g, g.j0)) + 'H' + f1(X(g, g.nx)) + 'M' + f1(X(g, g.i0)) + ' ' + f1(Yd(g, g.ny)) + 'V' + f1(Yd(g, 0)) + '"/>');
  /* the numbers: y along the left edge, x along the bottom */
  g.yl.forEach(l => els.push('<text class="lgn lgny" x="' + f1(g.mL - 10) + '" y="' + f1(Yd(g, l.j) + FS * 0.36) + '" text-anchor="end">' + esc(l.t) + '</text>'));
  g.xl.forEach(l => els.push('<text class="lgn lgnx" x="' + f1(X(g, l.i)) + '" y="' + f1(Yd(g, 0) + FS + 8) + '" text-anchor="middle">' + esc(l.t) + '</text>'));
  /* the names: x at the right end of its axis, y over the top of its axis; a long name under the x numbers, over the y-axis */
  if (g.xs) els.push('<text class="lgname" x="' + f1(X(g, g.nx) + 7) + '" y="' + f1(Yd(g, g.j0) + FN * 0.36) + '">' + esc(S.xname) + '</text>');
  else els.push('<text class="lgname" x="' + f1(X(g, g.nx / 2)) + '" y="' + f1(Yd(g, 0) + FS + FN + 15) + '" text-anchor="middle">' + esc(S.xname) + '</text>');
  if (g.ys) els.push('<text class="lgname" x="' + f1(X(g, g.i0)) + '" y="' + f1(g.mT - 7) + '" text-anchor="middle">' + esc(S.yname) + '</text>');
  else { const w = tw(S.yname, FN), cx = X(g, g.i0), x = g.i0 === 0 ? Math.max(2, cx - g.mL + 2) : Math.max(2, Math.min(g.W - w - 2, cx - w / 2));
    els.push('<text class="lgname" x="' + f1(x) + '" y="' + f1(g.mT - 9) + '">' + esc(S.yname) + '</text>'); }
  /* the live things: the cursor (shown while the grid has the keyboard's focus) and the ghost a pointer moves, each with its row and column */
  const live = (q, cls, r) => { const cx = X(g, q.i), cy = Yd(g, q.j);
    return '<g class="' + cls + '"><path class="lgguide" d="M' + f1(X(g, 0)) + ' ' + f1(cy) + 'H' + f1(X(g, g.nx)) + 'M' + f1(cx) + ' ' + f1(Yd(g, g.ny)) + 'V' + f1(Yd(g, 0)) + '"/>' +
      '<circle class="lgring0" cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '"/><circle class="lgring" cx="' + f1(cx) + '" cy="' + f1(cy) + '" r="' + r + '"/></g>'; };
  if (mode === 'live' && o.cur) els.push(live(o.cur, 'lgcur', 10));
  /* the line: the one asked for, or through the first two points — across the window, or for a domain between its ends */
  /* the student's own line crosses the window, clipped to it (28 Nov 2026, ruling 20: cut where the key's domain ends, a wrong
     line told the student where the graph ends); a domain is for judging and for drawing the key — the line asked for (o.line)
     takes the part's domain unless it gives its own (null: across the window) */
  let L = null, dom = null;
  if (o.line) { L = { m: num(o.line.m), b: num(o.line.b) }; dom = o.line.dom === undefined ? S.dom : Array.isArray(o.line.dom) && num(o.line.dom[0]) && num(o.line.dom[1]) ? [num(o.line.dom[0]), num(o.line.dom[1])] : null; if (!L.m || !L.b) L = null; }
  else if (P.length >= 2) L = lineThrough(P[0], P[1]);
  if (L) { const s = seg(g, L, dom); if (s) els.push('<line class="lgln" x1="' + f1(s[0][0]) + '" y1="' + f1(s[0][1]) + '" x2="' + f1(s[1][0]) + '" y2="' + f1(s[1][1]) + '"/>'); }
  if (o.dots !== false) P.forEach(q => els.push('<circle class="lgpt" data-x="' + kstr(q.x) + '" data-y="' + kstr(q.y) + '" cx="' + f1(X(g, q.i)) + '" cy="' + f1(Yd(g, q.j)) + '" r="' + PR + '"/>'));
  if (mode === 'live' && o.ghost) els.push(live(o.ghost, 'lggh', 9));
  const alt = mode === 'blank' ? 'A blank ' + gridWords(S).replace(/^A /, '') + '.' : o.line && L ? lineWords(S, { m: L.m, b: L.b, dom }) : P.length ? say(p, norm(p, a)) : gridWords(S) + '.';
  const style = o.paper ? ' style="width:' + o.paper + 'mm"' : '';
  return '<svg class="lgsvg lg-' + mode + (o.cls ? ' ' + o.cls : '') + '" viewBox="0 0 ' + f1(g.W) + ' ' + f1(g.H) + '"' + style + (mode === 'live' ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + esc(alt) + '"') + '>' + els.join('') + '</svg>' + (mode === 'live' ? zoneHtml(g) : '');
}
/* the touch zone, live only: the grid and its margin (ZM: 0.6 of a square, 8 units at most, never the numbers), where a finger plots and drags and the page
   does not scroll — an HTML box laid over the drawing, because Chrome honors touch-action on HTML and not on an SVG shape (27 Nov
   2026: a rect in the drawing let a finger's drag scroll the page and cancel the drag). A finger on the numbers or the names scrolls. */
function zoneHtml(g) {
  const pc = (v, of) => Math.round(v / of * 100000) / 1000 + '%';
  const m = ZM(g) / g.C, x0 = Math.max(0, X(g, -m)), x1 = Math.min(g.W, X(g, g.nx + m)), y0 = Math.max(0, Yd(g, g.ny + m)), y1 = Math.min(g.H, Yd(g, -m));
  return '<div class="lgtz" aria-hidden="true" style="left:' + pc(x0, g.W) + ';top:' + pc(y0, g.H) + ';width:' + pc(x1 - x0, g.W) + ';height:' + pc(y1 - y0, g.H) + '"></div>';
}
/* on paper the squares are at least 5 mm (6 mm, more when the drawing's numbers would print under about 9 pt) */
const paperMM = p => { const g = geom(p), sq = Math.max(6, 3.25 * g.C / FS); return Math.round(g.W / g.C * sq * 10) / 10; };
/* a graph of the all-multiple-choice paper: its numbers at 9 pt or more, as the blank grid's (28 Nov 2026, ruling 26: they printed at
   7.9 pt, the drawing shrunk to its column): its width in mm, the numbers FS units of it. At most CHOICE_H units tall — 58 mm at
   that size, so the four, two by two, take about half a page (29 Nov 2026, the lead's K5): drawn with svg(p, …, {fit: CHOICE_H}) */
const CHOICE_H = Math.floor(58 / (3.2 / FS));
const choiceMM = p => { const g = geom(p, CHOICE_H); return Math.ceil(3.2 * g.W / FS * 10) / 10; };
/* the key, drawn, with its words under it (the teacher reads both; a screen reader the label) */
function keyHtml(p) { const S = spec(p), t = two(p); return '<span class="lgkey">' + svg(p, t.map(q => [kstr(q.x), kstr(q.y)]), { mode: 'key', line: S.m && S.b ? { m: kstr(S.m), b: kstr(S.b) } : null }) + '<span class="lgkw">' + esc(keyWords(p)) + '</span></span>'; }

/* ---------------------------------------------------------------- the widget (ui.js draws it, wires it and repaints it) */
const HOW = 'Tap two points on the line. The line is drawn through them.';
const FULL = 'Three points at most. Tap a point to take it away.';
function widget(id, p, a, o) {
  o = o || {}; const g = geom(p);
  return '<div class="lgw" data-lgw="' + id + '" style="--lgar:' + (Math.round(g.W / g.H * 1000) / 1000) + ';--lgmin:' + Math.ceil(g.W * LGMIN) + 'px"><div class="lgrd" id="lgr' + id + '" aria-hidden="true"></div>' +
    '<div class="lgg" id="lgg' + id + '" role="application" tabindex="0" data-lg="' + id + '" aria-roledescription="coordinate grid" aria-label="' + esc(o.label || 'Coordinate grid') + '. Arrow keys move one grid line. Space places or takes away a point." aria-describedby="lgy' + id + '">' +
    svg(p, a, { mode: 'live', cur: o.cur || null }) + '</div>' +
    '<p class="lghow" id="lgh' + id + '" aria-hidden="true">' + HOW + '</p>' +
    '<div class="lgacts"><button type="button" class="lgclr" data-lg="' + id + '" data-lgclr="1">Start over</button></div>' +
    '<div class="nsay" id="lgy' + id + '" aria-live="polite">' + esc(say(p, a)) + '</div><div class="nsay" id="lgk' + id + '" aria-live="polite"></div></div>';
}
/* where the keyboard's cursor starts, and where Home takes it: the origin; a domain part, its first end's column on the x-axis */
function home(p) { const S = spec(p), g = geom(p), i = S.dom ? Math.max(0, Math.min(S.nx, Math.round(toNum(div(sub(S.dom[0], S.x0), S.xs))))) : g.i0; return { i, j: g.j0 }; }
function at(p, i, j) { const S = spec(p); return ptw(gx(S, i), gy(S, j)); }
/* a point's intersection {i, j} (−1 when it is not on one), and an intersection's point as exact strings */
function idx(p, x, y) { const S = spec(p), qx = num(x), qy = num(y); return { i: qx ? ix(S, qx) : -1, j: qy ? jy(S, qy) : -1 }; }
function pointAt(p, i, j) { const S = spec(p); return [kstr(gx(S, i)), kstr(gy(S, j))]; }
/* the cursor in words, for a screen reader as it moves: "(2, −1)", "(0, 2), a point" */
function cursorWords(p, a, i, j) { return at(p, i, j) + (idxOf(p, a, i, j) >= 0 ? ', a point' : ''); }

/* ---------------------------------------------------------------- paper */
const INSTR = 'Graph the line on the grid.';
const MC_LINE = 'Which graph shows the line?';
function blankHtml(p) { return '<div class="plg">' + svg(p, null, { mode: 'blank', cls: 'lg-paper', paper: paperMM(p) }) + '</div>'; }

/* ---------------------------------------------------------------- the four graphs of an all-multiple-choice paper
   the key and three wrong lines: the unit's (lines {m, b, domain?}, each a named mistake, the likeliest first), then the kit's —
   the slope's sign flipped; rise and run swapped (m → 1/m); b negated; then, if one of those is the key or another choice, or
   shows nothing on the window, m + 1, b + 1, b − 1. A choice keeps the part's domain unless it gives its own. Each differs from
   the key and the others, and shows at least a square of line on the part's own window. */
function asLine(S, l) {
  if (!l || typeof l !== 'object') return null; const src = l.line && typeof l.line === 'object' ? l.line : l;
  const m = num(src.m), b = num(src.b); if (!m || !b) return null;
  const d = l.domain !== undefined ? l.domain : src.domain, dom = d === undefined ? S.dom : Array.isArray(d) && d.length === 2 && num(d[0]) && num(d[1]) ? [num(d[0]), num(d[1])] : null;
  return { m, b, dom };
}
/* the four graphs are drawn alike, each line across the window (28 Nov 2026, ruling 20: a choice drawn as a shorter segment, the
   key's among them, gave it away) — so two choices are the same when their lines are, whatever domains they were given */
const canonLine = l => kstr(l.m) + '|' + kstr(l.b);
function shows(p, l) { const g = geom(p), s = seg(g, l, null); return !!s && Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) >= g.C * 0.99; }
function defaults(p) {
  const S = spec(p), m = S.m, b = S.b, out = [], L = (mm, bb) => ({ m: mm, b: bb, dom: S.dom });
  out.push(L(neg(m), b)); if (m.n !== B0) out.push(L(div(ONE, m), b)); if (b.n !== B0) out.push(L(m, neg(b)));
  out.push(L(add(m, ONE), b), L(m, add(b, ONE)), L(m, sub(b, ONE)));
  return out;
}
function choices(p, unitLines) {
  const S = spec(p); if (!S.m || !S.b) return null;
  const key = { m: S.m, b: S.b, dom: S.dom }, seen = [canonLine(key)], wrong = [];
  (unitLines || []).map(l => asLine(S, l)).concat(defaults(p)).forEach(l => {
    if (wrong.length >= 3 || !l || !shows(p, l)) return; const c = canonLine(l); if (seen.indexOf(c) >= 0) return; seen.push(c); wrong.push(l); });
  const out = l => ({ m: kstr(l.m), b: kstr(l.b), dom: null });   /* drawn across the window, the key's too */
  return wrong.length === 3 ? [out(key)].concat(wrong.map(out)) : null;
}
/* a choice graph's words (its label), as choices() gives it */
const choiceWords = (p, l) => { const S = spec(p), L = asLine(S, { m: l.m, b: l.b, domain: l.dom === null ? null : l.dom }); return L ? lineWords(S, L) : ''; };

/* ---------------------------------------------------------------- judging
   → {v: right | wrong | unread | blank, what, which: 'points' | 'start' | 'slope' | 'domain' | null, rule}
   lines(part, which, answer, ctx) may give the unit's own words for the one thing that is off; else the kit's */
const ONE_PT = 'Place a second point. Two points make a line.', SAME = 'Your two points are the same point. Place the second one somewhere else on the line.';
function slopeMove(m) {                                             /* "go down 3 and right 4" */
  if (m.n === B0) return 'stay at the same height';
  const up = m.n > B0 ? 'go up ' : 'go down ', r = (m.n < B0 ? -m.n : m.n).toString();
  return up + r + ' and right ' + m.d.toString();
}
function defaultLine(p, which) {
  const S = spec(p), st = startOf(S), fromZero = !S.dom || eq(S.dom[0], ZERO);
  if (which === 'points') return 'These three points are not on one line. Check each one: put its x into the equation and see if you get its y.';
  if (which === 'start') return fromZero ? 'Your line misses the y-intercept, ' + ptw(st.x, st.y) + '. Plot the point where x is 0 first.'
    : 'Your graph misses its first point, where x is ' + fmt(st.x) + '. Find y there, and plot that point first.';
  if (which === 'slope') return S.m.n === B0 ? 'Your line goes through the start, but it is not flat. A slope of 0 keeps y the same for every x.'
    : 'Your line goes through the start, but its slope is not ' + fq(S.m, S.frac) + '. From the start, ' + slopeMove(S.m) + '.';
  return 'That is the right line, but a point is outside the graph, which runs from x = ' + fmt(S.dom[0]) + ' to x = ' + fmt(S.dom[1]) + '. Place your points there.';
}
function judge(p, a, ctx, lines) {
  const S = spec(p), P = ptsOf(p, a), raw = Array.isArray(a) ? a.filter(q => Array.isArray(q) && q.length === 2 && num(q[0]) && num(q[1])) : [];
  if (!P.length) return { v: 'blank', what: [] };
  if (P.length === 1) return { v: 'unread', what: [raw.length >= 2 ? SAME : ONE_PT] };
  if (!S.m || !S.b) return { v: 'unread', what: ['This graph has no key.'] };
  const K = { m: S.m, b: S.b }, st = startOf(S), L = lineThrough(P[0], P[1]);
  let which = null;
  if (!collinear(P)) which = 'points';
  else if (P.every(q => onLine(K, q))) which = P.every(q => inDom(S, q.x)) ? null : 'domain';
  else if (!onLine(L, st)) which = 'start';
  else which = 'slope';
  if (!which) return { v: 'right', what: [] };
  let w = ''; try { w = lines ? lines(p, which, norm(p, a), ctx || {}) || '' : ''; } catch (e) { w = ''; }
  return { v: 'wrong', what: [w || defaultLine(p, which)], which, rule: rungs(p).notice };
}
/* the three rungs a part without its own: the start point, one move with the slope, the line — Hint 3 ends with a check, and then
   the line drawn with its words (ui.js draws the key under the last line) */
function rungs(p) {
  const S = spec(p), all = keyGrid(p), st = startOf(S);
  const s = all.find(q => eq(q.x, st.x) && eq(q.y, st.y)) || all[0] || { x: st.x, y: st.y }, k = all.indexOf(s), n = all[k + 1] || all[k - 1] || s;
  const isStart = eq(s.x, st.x), fromZero = !S.dom || eq(S.dom[0], ZERO);
  const prod = (m, x) => fq(m, S.frac) + ' · ' + (x.n < B0 ? '(' + fmt(x) + ')' : fmt(x)), plus = b => b.n < B0 ? ' − ' + fmt(neg(b)) : ' + ' + fmt(b);
  const rise = sub(n.y, s.y), run = sub(n.x, s.x), r = rise.n < B0 ? neg(rise) : rise, u = run.n < B0 ? neg(run) : run;
  const mv = (rise.n === B0 ? 'stay level' : (rise.n > B0 ? 'go up ' : 'go down ') + fmt(r)) + ' and ' + (run.n > B0 ? 'right ' : 'left ') + fmt(u);
  const startSay = isStart && fromZero ? 'Plot the y-intercept, ' + ptw(s.x, s.y) + '. Why: the y-intercept is the point of the line where x is 0.'
    : 'Plot the point where x is ' + fmt(s.x) + ': ' + ptw(s.x, s.y) + '. Why: when x is ' + fmt(s.x) + ', y = ' + prod(S.m, s.x) + plus(S.b) + ' = ' + fmt(s.y) + '.';
  const notice = fromZero ? 'Start with the y-intercept, the point where x is 0. Then move with the slope, the rise over the run, to a second point.'
    : 'Start with the graph\'s first point, where x is ' + fmt(S.dom[0]) + '. Then move with the slope, the rise over the run, to a second point.';
  const draw = S.dom ? 'Draw the segment from ' + ptw(S.dom[0], keyY(S, S.dom[0])) + ' to ' + ptw(S.dom[1], keyY(S, S.dom[1])) + '.' : 'Draw the line through ' + ptw(s.x, s.y) + ' and ' + ptw(n.x, n.y) + '.';
  const chk = 'Check: when x is ' + fmt(n.x) + ', y = ' + prod(S.m, n.x) + plus(S.b) + ' = ' + fmt(n.y) + '. The point ' + ptw(n.x, n.y) + ' is on the line.';
  return { notice, first: { say: startSay, ex: null },
    steps: [{ say: startSay, ex: null }, { say: 'Move with the slope, ' + fq(S.m, S.frac) + ': ' + mv + ', to ' + ptw(n.x, n.y) + '. Why: the slope is the rise over the run.', ex: null },
      { say: draw, ex: null }, { say: chk, ex: null }] };
}
/* an answer as text, back to points (the test as drawn: Tally's readable text) — "lgraph:0,2|4,-1", "(0, 2), (4, −1)" or JSON pairs */
function parseAnswer(p, t) {
  if (Array.isArray(t)) return norm(p, t);
  let s = String(t == null ? '' : t).trim().replace(/−/g, '-'); if (!s) return [];
  if (/^\[/.test(s)) { try { return norm(p, JSON.parse(s)); } catch (e) { return []; } }
  s = s.replace(/^lgraph:/, '');
  const pairs = /\(/.test(s) ? (s.match(/\(\s*[^()]+?\s*\)/g) || []).map(x => x.replace(/[()]/g, '').split(',')) : s.split('|').map(x => x.split(','));
  return norm(p, pairs.map(q => q.map(v => String(v).trim())));
}

const api = { spec, check, num, kstr, fmt, ptw, norm, ptsOf, empty, done, toggle, move, keyGrid, two, startOf, say, keyWords, keyText, keyAns, wrongAns, eqWords, svg, geom, hit, home, at, idx, pointAt, cursorWords,
  keyHtml, widget, HOW, FULL, blankHtml, paperMM, choiceMM, CHOICE_H, INSTR, MC_LINE, choices, defaults, choiceWords, judge, rungs, defaultLine, parseAnswer, FS, PR, WT };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else { const K = root.Kit = root.Kit || {}; K.LG = api; }
})(this);
