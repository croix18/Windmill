/* Practice-test kit checks: answering a line the student graphs on a grid (kit kind lgraph, 27 Nov 2026) through the page, the
   way a student without a mouse does it — Start over if anything is placed, the grid in focus, Home, then the arrows to each
   point and Space. Every page check that answers questions with their keys uses it.
     const LGF = require('./lgraph.js');  await LGF.fill(page, id, part, points)   (points: [[x, y], …] as strings; default the key)
     LGF.kind(part) → 'lgraph' for such a part;  LGF.wrong(part) → a wrong answer (the key's second point a row off the line) */
'use strict';
const LG = require('../lgraph.js');
async function fill(p, id, part, pts) {
  await p.evaluate(id => { const b = document.querySelector('[data-lg="' + id + '"][data-lgclr]'); if (b && !b.disabled) b.click(); }, id);
  pts = pts || LG.keyAns(part);
  await p.focus('#lgg' + id); await p.keyboard.press('Home');
  const at = LG.home(part);
  for (const q of pts) {
    const to = LG.idx(part, q[0], q[1]); if (to.i < 0 || to.j < 0) throw new Error('lgraph fill: ' + JSON.stringify(q) + ' is not on the grid of ' + id);
    for (; at.i < to.i; at.i++) await p.keyboard.press('ArrowRight');
    for (; at.i > to.i; at.i--) await p.keyboard.press('ArrowLeft');
    for (; at.j < to.j; at.j++) await p.keyboard.press('ArrowUp');
    for (; at.j > to.j; at.j--) await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Space');
  }
}
const kind = part => part && part.kind === 'lgraph' ? 'lgraph' : null;
const wrong = part => LG.wrongAns(part);
module.exports = { fill, kind, wrong, LG };
