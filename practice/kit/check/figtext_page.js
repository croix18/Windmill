/* check/page.js part Z — every figure's text, as a student sees it (29 Nov 2026, the lead's K6: figure text was measured at 390 px
   only; ruling 36 of A7 Unit 10 and ruling 17 of A7 Unit 7, where B2 found Q2's four graphs' numbers at 9.4 px on a 1280 px
   Chromebook). At 360, 390, 1280 and 1366 px (900 px high), and on the short windows 1366 × 650 and 360 × 640 (K7), on sets 1–40
   (KIT_FIG_SETS=<n> for more), every text of every drawing in a question's
   card (each svg with a viewBox under #paper .q; a Hint's pictures are help_page.js part F's) is measured as drawn on the screen —
   its font size times the drawing's scale where it stands — against ruling 36's floors: an axis number at least 12 px, every other
   text, the labels a student reads, at least 14 px.
   An axis number is a text of class tick (a unit's own figures, as A7's units mark them), lgn, nlb or cgb (the kit's grid, number
   line and circle graph), or a text with no class that is only a number; every other text is a label. Each failure names the
   width, the question, the kind, its smallest size, the set and the text; the summary gives the smallest of each kind. Run on a
   student page (a teacher copy's questions are its unit's; its keys are the teacher's). */
'use strict';
/* the widths the checks use, 900 px high, and two short windows (29 Nov 2026, the lead's K7: R1 measured A7 Unit 10's Q9(b) at 9.2 px on
   1366 × 650, a Chromebook's browser window, and 360 × 640): a grid never scales its text under the floors there either */
const SIZES = [[360, 900], [390, 900], [1280, 900], [1366, 900], [1366, 650], [360, 640]], FLOOR = { number: 12, label: 14 };
/* in the page: every figure text of every question card, its size on the screen */
/* in the page: the drawings with text in the question cards, seen or not (a page behind the pager's start screen has them all
   unseen: K3, 29 Nov 2026, M7 Unit 4 measured none and passed) */
const HAS = () => Array.from(document.querySelectorAll('#paper .q svg')).filter(s => !s.closest('.rung') && s.viewBox && s.viewBox.baseVal && s.viewBox.baseVal.width && s.querySelector('text')).length;
const MEASURE = () => { const out = [], NUM = /\b(tick|lgn|nlb|cgb)\b/, BARE = /^[−-]?\d[\d,]*(?:\.\d+)?(?:\/\d+)?°?$/;
  document.querySelectorAll('#paper .q').forEach((q, qi) => q.querySelectorAll('svg').forEach(svg => {
    if (svg.closest('.rung') || !svg.viewBox || !svg.viewBox.baseVal || !svg.viewBox.baseVal.width) return;
    svg.querySelectorAll('text').forEach(t => { const s = t.textContent.trim(); if (!s || !t.getClientRects().length) return;
      const cs = getComputedStyle(t); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return;
      const m = t.getScreenCTM(), k = m ? Math.hypot(m.a, m.b) : svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
      const cls = t.getAttribute('class') || '', number = NUM.test(cls) || !!t.closest('.tick') || !cls && BARE.test(s);
      out.push({ q: q.getAttribute('data-q') || String(qi + 1), kind: number ? 'number' : 'label', px: parseFloat(cs.fontSize) * k, s: s.slice(0, 24), cls }); }); }));
  return out; };
/* in the page: every circle graph to build drawn as a student finishes it, its names on it (29 Nov 2026, K3: a fresh circle has numbers
   only, so the names a student places were never measured — 11 px at 360 in a 400-wide drawing); the page is reloaded after */
const BUILD = () => { const m = /set-(\d+)/.exec(location.hash), map = {}; if (!m || !window.Kit || !Kit.CG || !window.Unit) return 0; let qn = 0;
  Unit.generate(+m[1]).sections.forEach(sec => sec.items.forEach(it => { qn++;
    (it.type === 'parts' ? it.parts.map(p => [qn + p.label, p]) : it.type === 'solo' ? [[String(qn), it.part]] : []).forEach(([id, p]) => { if (p && p.kind === 'cgraph') map[id] = p; }); }));
  let n = 0; Object.keys(map).forEach(id => { const c = document.getElementById('cgc' + id), sv = c && c.querySelector('svg'); if (!sv) return;
    const t = document.createElement('div'); t.innerHTML = Kit.CG.svg(map[id], Kit.CG.graphOf(map[id]), { mode: 'live' }); sv.replaceWith(t.querySelector('svg')); n++; });
  return n; };
module.exports = async function partZ(b, url, U, dir, fail) {
  /* a teacher copy draws its unit's questions, and the teacher's key under each (a key's grid narrower than the question's): the
     figures a student reads are measured on the student page */
  if (/^teacher$/.test(require('path').basename(dir))) { console.log('Z. figure text: a teacher copy\'s questions are its unit\'s, measured on the student page'); return; }
  const N = Math.max(1, +(process.env.KIT_FIG_SETS || 40)), worst = {}, least = { number: null, label: null }; let texts = 0, figs = 0, drawn = 0;
  for (const [W, H] of SIZES) {
    /* the pager off, as help_page.js has it: every question's card on the page (K3, 29 Nov 2026) */
    const ctx = await b.newContext({ viewport: { width: W, height: H } }); await ctx.addInitScript(() => { window.KIT_PAGER_OFF = true; });
    const p = await ctx.newPage(), at = W + ' × ' + H;
    for (let s = 1; s <= N; s++) {
      await p.goto('about:blank'); await p.goto(url + '#set-' + s); await p.waitForTimeout(120);
      await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      const r = await p.evaluate(MEASURE); if (r.length) figs++; drawn += await p.evaluate(HAS);
      if (await p.evaluate(BUILD)) (await p.evaluate(MEASURE)).filter(z => z.kind === 'label').forEach(z => r.push(Object.assign(z, { s: z.s + ' (named)' })));
      r.forEach(z => { texts++; const key = at + '|' + z.q + '|' + z.kind;
        if (!worst[key] || z.px < worst[key].px) worst[key] = Object.assign({ W: at, set: s }, z);
        if (!least[z.kind] || z.px < least[z.kind].px) least[z.kind] = Object.assign({ W: at, set: s }, z); });
    }
    await ctx.close();
  }
  if (drawn && !texts) fail('Z. figure text: ' + drawn + ' drawings with text in the question cards and none measured (none on the screen)');
  Object.keys(worst).forEach(k => { const z = worst[k]; if (z.px < FLOOR[z.kind] - 0.005) fail('Z. figure text at ' + z.W + ': Q' + z.q + '\'s ' + (z.kind === 'number' ? 'axis numbers' : 'labels') + ' are ' + z.px.toFixed(1) + ' px (set ' + z.set + ', "' + z.s + '"' + (z.cls ? ', class ' + z.cls : '') + '; at least ' + FLOOR[z.kind] + ')'); });
  const say = z => z ? z.px.toFixed(1) + ' px (Q' + z.q + ' at ' + z.W + ', set ' + z.set + ')' : 'none';
  console.log('Z. figure text at ' + SIZES.map(z => z.join(' × ')).join(', ') + ' on sets 1–' + N + ': ' + texts + ' texts in ' + figs + ' set pages with figures; the smallest axis number ' + say(least.number) + ', the smallest label ' + say(least.label) + ' (floors ' + FLOOR.number + ' and ' + FLOOR.label + ')');
};
