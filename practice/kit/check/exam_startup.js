/* Practice-test kit: a test bundle's start-up, measured (28 Nov 2026, ruling 53 of A7 Unit 10's review).
     node check/exam_startup.js <test_bundle folder> [--limit MS]
   The site's Worker loads every published unit's bundle and judges each one's sample.json when it starts, and Cloudflare allows
   that start-up 1 s of CPU; the site's build stops past 600 ms for all of them together (mrshaffer-site tools/build.mjs). A7 Unit
   10's bundle alone took 461 ms (its engine built big tables as it loaded), where every other unit's took 9–22 ms, and nothing in
   the kit caught it. So each bundle is held to its share: in a fresh Node, its load (index.js and every file it requires) plus the
   judging of its own sample as the site judges it (each part unpacked, graded two at a time, every typed part read, one unreadable
   answer read, the summary; a lesson sample too, when there is one), in CPU time (process.cpuUsage: a busy machine stretches the
   clock, not the work), must stay under the limit — 60 ms. Past it the bundle is measured twice more and the least of the three
   counts; then it is refused, with each file's own load (its code, less the files it requires) and the judging, largest first.
   build_exam.py runs it on every test it builds. */
'use strict';
const path = require('path'), { spawnSync } = require('child_process');
const B = path.resolve(process.argv[2] || 'test_bundle'), li = process.argv.indexOf('--limit'), LIMIT = li > 0 ? +process.argv[li + 1] : 60;
const PROBE = `
const M = require('module'), fs = require('fs'), path = require('path'), B = process.argv[1];
const cpu = () => { const u = process.cpuUsage(); return (u.user + u.system) / 1000; };
const own = {}, stack = [], compile = M.prototype._compile;
M.prototype._compile = function (content, filename) {      /* each file's own load: its code run, less the files it requires */
  const t0 = cpu(); stack.push(0);
  try { return compile.call(this, content, filename); }
  finally { const dt = cpu() - t0, kids = stack.pop(); own[filename] = (own[filename] || 0) + dt - kids; if (stack.length) stack[stack.length - 1] += dt; } };
const c0 = cpu(), b = require(B), c1 = cpu();
const judge = (U, s) => { const items = s.priv.map(x => b.pack.unpack(x)); let v = [], unread = false;
  for (let k = 0; k < items.length; k += 2) v = v.concat(b.server.grade(U, items, s.answers, v, k, 2));
  for (const t of items) if (t.type === 'text') { b.server.read(U, t, s.answers[t.id], t.sib ? s.answers[t.sib] : undefined); if (!unread) { b.server.read(U, t, '((3', undefined); unread = true; } }
  const m = b.server.summary(items, v); return m.points === m.of; };
let ok = judge(b.U, JSON.parse(fs.readFileSync(path.join(B, 'sample.json'), 'utf8')));
const lf = path.join(B, 'lesson_sample.json'); if (ok && b.UL && fs.existsSync(lf)) ok = judge(b.UL, JSON.parse(fs.readFileSync(lf, 'utf8')));
const c2 = cpu();
process.stdout.write(JSON.stringify({ ok, load: c1 - c0, judge: c2 - c1, total: c2 - c0, files: Object.keys(own).map(f => [path.relative(B, f), own[f]]).sort((x, y) => y[1] - x[1]) }));
`;
const once = () => { const r = spawnSync(process.execPath, ['-e', PROBE, B], { encoding: 'utf8' });
  if (r.status !== 0) { console.error('exam start-up: the bundle does not load under Node: ' + (r.stderr || '').trim().split('\n').slice(-3).join(' | ')); process.exit(1); }
  return JSON.parse(r.stdout); };
let m = once(); const runs = [m];
if (m.total > LIMIT) for (let k = 0; k < 2; k++) { const n = once(); runs.push(n); if (n.total < m.total) m = n; }   /* past the limit: the least of three fresh processes */
const ms = v => (v < 10 ? v.toFixed(1) : v.toFixed(0)) + ' ms', files = m.files.filter(f => f[1] >= 0.05).slice(0, 6).map(f => f[0] + ' ' + ms(f[1])).join(', ');
if (!m.ok) { console.error('exam start-up: the bundle does not judge its own sample right'); process.exit(1); }
const line = ms(m.total) + ' of CPU in a fresh Node' + (runs.length > 1 ? ' (the least of ' + runs.length + ': ' + runs.map(r => ms(r.total)).join(', ') + ')' : '') + ' — loading ' + ms(m.load) + ' (' + files + '), judging its sample ' + ms(m.judge);
if (m.total > LIMIT) { console.error('exam start-up: ' + path.basename(path.dirname(B)) + '/' + path.basename(B) + ' takes ' + line + '; the limit is ' + LIMIT + ' ms (the site starts every published unit\'s bundle together in 600 ms, and Cloudflare allows 1 s). Make what the largest file builds as it loads lazy: built when a question first needs it.'); process.exit(1); }
console.log('exam start-up: ' + line + '; under the ' + LIMIT + ' ms limit');
