"""Practice-test kit: build one unit's page.   python3 <kit>/build.py <unit folder>

Reads <unit>/unit.json:
  {"title": "...", "file": "m7-unit-4-practice-test.html", "download": "M7 Unit 4 Practice Test.html",
   "css": ["fig.css", "unit.css"], "scripts": ["engine.js", "fig.js", "coach.js", "pt.js", "unit.js"],
   "second": "pt-BR"}                      ← optional: the second-language toggle, with kit/lang/pt-BR.js
and writes, in the unit folder:
  <file>      the artifact body (the claude.ai publisher adds the document skeleton)
  preview.html and <download>   the same page as a complete document (doctype, lang, charset): for Google Sites,
              Netlify Drop, or opening locally.
Order: kit/core.js, kit/nline.js, kit/cgraph.js and kit/lgraph.js (the graphs a student builds; lgraph.js 27 Nov 2026), kit/judge.js (the judge, 15 Nov 2026), kit/bilingual.js, kit/explain.js (the help's terms and pictures, 14 Nov 2026), kit/lang/<second>.js (if any), the unit's scripts (their last one sets window.Unit; a teacher copy's
end with test.js and kit/teacher.js), the lesson bank and kit/bank.js (if any), kit/approvals.js (the disapproved questions, from the
site, 8 Nov 2026), kit/pager.js (one question at a time, 14 Nov 2026; with kit/pager.css after kit.css), kit/ui.js, kit/calc.js (the calculators, 8 Nov 2026), kit/scratch.js (scratch paper, 15 Nov 2026; loaded before kit/ui.js, with kit/scratch.css after kit/explain.css). A teacher copy also gets kit/teacher.css (its bar, Approve questions, Tests A and B). Refuses to build when the unit's
checks have not passed since its sources last changed (run its check script; it writes CHECKED with the source hash)."""
import re
import hashlib, json, os, sys
KIT = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 2: sys.exit(__doc__)
UD = os.path.abspath(sys.argv[1])
cfg = json.load(open(os.path.join(UD, "unit.json"), encoding="utf-8"))
rk = lambda f: open(os.path.join(KIT, f), encoding="utf-8").read()
ru = lambda f: open(os.path.join(UD, f), encoding="utf-8").read()

KITFILES = ["core.js", "nline.js", "cgraph.js", "lgraph.js", "judge.js", "bilingual.js", "ui.js", "tex.js", "kit.css", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css", "bank.js", "approvals.js", "teacher.css", "calc.js", "keyset.js", "pager.js", "pager.css", "explain.js", "explain.css", "scratch.js", "scratch.css", "exam_pool.js", "pack.js", "exam/server.js", "exam_link.js"] + (["lang/" + cfg["second"] + ".js"] if cfg.get("second") else [])
# a teacher copy (its scripts end with kit/teacher.js): the teacher's own styles too — a student page never carries them
TEACHER = any(s.replace("\\", "/").endswith("kit/teacher.js") for s in cfg["scripts"])
# the test as drawn (16 Nov 2026; kit/exam_show.js, exam_show.css): a teacher copy only, and hashed for a teacher copy only, so a
# student page's sources — and its CHECKED stamp — are exactly what they were
TEACHER_ONLY = ["exam_show.js", "exam_show.css", "exam_lesson.js"]   # and a test on one lesson (16 Nov 2026, 8:12 pm)

# a lesson's practice from Cadence (7 Nov 2026): the unit's bank/ (Windmill tools/cadence_bank.py) — the student page's own
# folder, or for a teacher copy its unit's — is inlined, as everything is: the page loads nothing
def bank_dir():
    for d in (os.path.join(UD, "bank"), os.path.join(os.path.dirname(UD), "bank")):
        if all(os.path.exists(os.path.join(d, f)) for f in ("cadence.json", "map.json", "BANK.sha256")): return d
    return None
BANK = bank_dir()
def bank_files():
    return [os.path.join(BANK, f) for f in ("cadence.json", "map.json")] if BANK else []
def bank_script():
    """the bank as the page reads it: what bank.js uses and nothing else — no benchmark codes (they stay off student pages),
    no plain-text copies. BANK.sha256 must match the two files (a hand-edited bank is refused)."""
    if not BANK: return ""
    want = {}
    for line in open(os.path.join(BANK, "BANK.sha256"), encoding="utf-8"):
        if line.strip(): h, f = line.split(); want[f] = h
    for f in ("cadence.json", "map.json"):
        got = hashlib.sha256(open(os.path.join(BANK, f), "rb").read()).hexdigest()
        if want.get(f) != got: sys.exit(f"REFUSED: bank/{f} does not match bank/BANK.sha256 — re-make the bank with Windmill tools/cadence_bank.py")
    bank = json.load(open(os.path.join(BANK, "cadence.json"), encoding="utf-8")); mp = json.load(open(os.path.join(BANK, "map.json"), encoding="utf-8"))
    les = {}
    for lid, L in bank["lessons"].items():
        codes = L["codes"]
        items = []
        for it in L["items"]:
            o = {k: it[k] for k in ("id", "lesson", "rigor", "rt", "stem", "solution", "gen") if k in it}
            o["sk"] = codes.index(it["codes"][0]) if it["codes"][0] in codes else 0
            for k in ("fig", "figText", "inst", "cols", "rows"):
                if k in it: o[k] = it[k]
            if "choices" in it: o["choices"] = [{"t": c["t"]} for c in it["choices"]]
            A = dict(it["answer"])
            if "parts" in A:
                A["parts"] = [{k: v for k, v in p.items() if not (k == "label" and "labelS" in p)} for p in A["parts"]]
            A.pop("also", None)
            o["answer"] = A
            items.append(o)
        les[lid] = {"title": L["title"], "skills": [L["labels"].get(c, "") for c in codes], "items": items}
    m = {"order": mp["order"], "lessons": {c: {k: r[k] for k in ("status", "cadence", "title") if k in r} for c, r in mp["lessons"].items()}}
    dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    return f"<script>window.CADENCE_BANK={dump({'unit': bank['unit'], 'lessons': les})};window.CADENCE_MAP={dump(m)};window.KIT_KEYSET={dump(keyset())};</script>\n"
# a lesson item's keys (8 Nov 2026; Croix: "Can you fix the symbols across everything so that they are even looking not like
# stretching across the screen. It's sloppy."): the unit's keys — the keys any answer of the unit can use, its practice-test
# families and its lesson items alike (kit/keyset.js, under Node, as the checks run the unit) — never all fourteen everywhere
def keyset():
    import subprocess
    r = subprocess.run(["node", os.path.join(KIT, "keyset.js"), UD], capture_output=True, text=True)
    try: ks = json.loads(r.stdout)
    except ValueError: ks = None
    if r.returncode or not isinstance(ks, list): sys.exit("REFUSED: the unit's keys could not be worked out (kit/keyset.js): " + (r.stderr or r.stdout).strip()[:300])
    return ks
# the page's own fonts (7 Nov 2026, the site review: the page joins mrshaffer.org's family — Croix: "Ok sounds well thought
# out. Proceed."): Lexend for the sheet (ruling 46), DM Serif Display for the title, DM Sans for the bar and the eyebrow.
# Inlined as data URIs, never a <link>: the page is a claude.ai artifact and a Google Sites download too, and loads nothing
# (the one exception: a calculator, its author's page in a frame, when a student opens it — calc.js, 8 Nov 2026).
FONTS = [("Lexend", "400", "lexend-regular.woff2", "100 549"), ("Lexend", "700", "lexend-bold.woff2", "550 900"),
         ("DM Sans", "400 700", "dm-sans.woff2", "400 700"), ("DM Serif Display", "400", "dm-serif-display.woff2", "400")]
def fonts_css():
    """@font-face rules for the four faces in vendor/fonts (SIL OFL 1.1, the licences beside them). Lexend has two real
    weights; 500 draws as Regular and 600 as Bold (the ranges below), so nothing is ever a faux bold."""
    import base64
    out = ["/* Lexend, DM Sans, DM Serif Display: SIL Open Font License 1.1 (practice/kit/vendor/fonts/OFL-*.txt) */"]
    for fam, _w, f, rng in FONTS:
        b64 = base64.b64encode(open(os.path.join(KIT, "vendor", "fonts", f), "rb").read()).decode()
        out.append('@font-face{font-family:"' + fam + '";font-style:normal;font-weight:' + rng + ';font-display:swap;src:url(data:font/woff2;base64,' + b64 + ') format("woff2")}')
    return "\n".join(out)
def katex_css():
    """KaTeX's stylesheet with the shipped fonts inlined (woff2 only); faces not shipped fall back to KaTeX_Main."""
    import base64
    css = open(os.path.join(KIT, "vendor", "katex", "katex.min.css"), encoding="utf-8").read()
    fdir = os.path.join(KIT, "vendor", "katex", "fonts")
    def face(m):
        block = m.group(0); name = re.search(r"url\(fonts/(KaTeX_[A-Za-z0-9-]+)\.woff2\)", block)
        if not name: return block
        fp = os.path.join(fdir, name.group(1) + ".woff2")
        if not os.path.exists(fp): return ""
        b64 = base64.b64encode(open(fp, "rb").read()).decode()
        return re.sub(r"src:[^;}]*", 'src:url(data:font/woff2;base64,' + b64 + ') format("woff2")', block)
    return re.sub(r"@font-face\{[^}]*\}", face, css)

def source_hash():
    h = hashlib.sha256()
    for f in KITFILES: h.update(rk(f).encode())
    for f in (TEACHER_ONLY if TEACHER else []): h.update(rk(f).encode())
    for f in cfg["scripts"] + cfg.get("css", []): h.update(ru(f).encode())
    for _fam, _w, f, _r in FONTS: h.update(open(os.path.join(KIT, "vendor", "fonts", f), "rb").read())
    for f in bank_files(): h.update(open(f, "rb").read())
    return h.hexdigest()[:16]
# the test's pool (15 Nov 2026; practice/exam/DESIGN.md): a teacher copy draws the tests the site hands out (kit/exam_pool.js,
# before kit/ui.js, which it reads), packs them (kit/pack.js) and proves each with the site's own judge (kit/exam/server.js,
# given the page's Kit in place of its require()s); the kit's version (its manifest's hash) goes with every test
def kit_version():
    f = os.path.join(KIT, "KIT.sha256")
    return hashlib.sha256(open(f, "rb").read()).hexdigest()[:12] if os.path.exists(f) else ""
def exam_pool_scripts():
    req = "var module={exports:{}},Kit=window.Kit,R={'../core.js':Kit,'../nline.js':Kit.NL,'../cgraph.js':Kit.CG,'../lgraph.js':Kit.LG,'../judge.js':{Judge:Kit.Judge}};var require=function(p){if(!(p in R))throw new Error('exam/server.js: '+p);return R[p];};"
    return (f"<script>window.KIT_V={json.dumps(kit_version())};</script>\n<script>{rk('pack.js')}</script>\n"
            f"<script>(function(){{{req}\n{rk('exam/server.js')}\nKit.ExamServer=module.exports;}})();</script>\n<script>{rk('exam_pool.js')}</script>\n<script>{rk('exam_lesson.js')}</script>\n")
if "--force" not in sys.argv:
    ok = os.path.exists(os.path.join(UD, "CHECKED")) and open(os.path.join(UD, "CHECKED")).read().split()[0] == source_hash()
    if not ok: sys.exit("build: the checks have not passed for these sources — run the unit's checks first (or --force for a look only)")

esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")
# the Appearance choice (7 Nov 2026, Croix: "I want it to be based on the system, also give me an option"): ui.js keeps it under
# practice.theme; this runs before any style or content, first in <head> (on the first line, with the title), so a Light or
# Dark choice is on <html> before the first paint and nothing flashes. Storage refused: nothing is set and the page follows the device.
SHOW_JS = ("<script>" + rk("exam_show.js") + "</script>\n") if TEACHER else ""   # first of the scripts: it reads #test= and holds every request (a teacher copy only)
THEME_JS = "try{var t=localStorage.getItem('practice.theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}"
body = f"""<title>{esc(cfg['title'])}</title><script>{THEME_JS}</script>
<style id="kit-fonts">{fonts_css()}</style>
<style>{rk('kit.css')}{rk('pager.css')}{rk('explain.css')}{rk('scratch.css')}{''.join(ru(c) for c in cfg.get('css', []))}{rk('teacher.css') if TEACHER else ''}{rk('exam_show.css') if TEACHER else ''}</style>
<div class="watch" role="region" aria-label="Stopwatch and score"><div class="in">
  <a class="back" id="back" href="#" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span id="backl">Unit</span></a>
  <div class="time" id="time" aria-label="Time on the clock">0:00</div>
  <div class="score" id="score"></div>
  <div class="btns"><button type="button" class="calcb" id="bCalc" aria-expanded="false" aria-label="Calculator" translate="no"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.75" width="14" height="18.5" rx="2.6"/><rect x="8" y="5.75" width="8" height="3.5" rx=".9"/><circle class="kd" cx="8.9" cy="12.7" r="1.05"/><circle class="kd" cx="12" cy="12.7" r="1.05"/><circle class="kd" cx="15.1" cy="12.7" r="1.05"/><circle class="kd" cx="8.9" cy="16.7" r="1.05"/><circle class="kd" cx="12" cy="16.7" r="1.05"/><circle class="kd" cx="15.1" cy="16.7" r="1.05"/></svg><span class="cw">Calculator</span></button><button type="button" class="calcb scrb" id="bScratch" aria-expanded="false" aria-label="Scratch paper" translate="no" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1-4.2L15.8 5a1.9 1.9 0 012.7 0l.5.5a1.9 1.9 0 010 2.7L8.7 18.5z"/><path d="M13.9 6.9l3.2 3.2"/></svg><span class="cw">Scratch paper</span></button><button type="button" id="bPause" hidden>Pause</button><button type="button" class="go" id="bResume" hidden>Resume</button><button type="button" id="bFinish">Finish</button></div>
  <div class="confirm" id="confirm" role="alertdialog" aria-live="assertive" hidden></div>
</div><div class="qbar"><span class="qof" id="qof"></span><span class="bar" aria-hidden="true"><i id="prog"></i></span></div></div>
<div class="result" id="result" hidden></div>
<main class="sheet">
  <div class="head"><div><div class="eyebrow" id="eyebrow"></div><h1 id="h1"></h1><div class="total"><span id="total"></span></div></div></div>
  <p class="intro" id="intro"></p>
  <div class="ctl"><div class="mode" role="group" aria-label="How to practice"><button type="button" data-mode="practice" aria-pressed="true">Check as I go</button><button type="button" data-mode="test" aria-pressed="false">Like the real test</button></div>
  <div class="tools"><div class="mwrap"><button type="button" id="bMore" aria-haspopup="dialog" aria-expanded="false" aria-controls="mMenu" aria-label="More: what to practice, print, set number" title="More"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button>
  <div class="menu" id="mMenu" role="dialog" aria-label="More" hidden>
    <label class="mlab" for="scope">What to practice</label><select id="scope"></select>
    <div class="mprint"></div>
    <details class="setbox"><summary>Set <b id="setno"></b> · <span class="chg">Change</span></summary>
    <div class="setrow"><label for="setin">Set number</label><input type="text" inputmode="numeric" id="setin" autocomplete="off"><button type="button" id="setgo">Go</button><button type="button" class="go" id="bNew">New set</button><button type="button" id="bAgain">Start this set over</button></div></details>
  </div></div></div></div>
  <p class="notice" id="notice" role="status" hidden></p>
  <div id="paper"></div>
</main>
{SHOW_JS}<script>{rk('core.js')}</script>
<script>{rk('nline.js')}</script>
<script>{rk('cgraph.js')}</script>
<script>{rk('lgraph.js')}</script>
<script>{rk('judge.js')}</script>
<script>{rk('bilingual.js')}</script>
<script>{rk('explain.js')}</script>
""" + (f"<script>{rk('lang/' + cfg['second'] + '.js')}</script>\n" if cfg.get("second") else "") + "".join(f"<script>{ru(s)}</script>\n" for s in cfg["scripts"]) + (bank_script() + f"<script>{rk('bank.js')}</script>\n" if BANK else "") + f"<script>{rk('approvals.js')}</script>\n<script>{rk('pager.js')}</script>\n<script>{rk('scratch.js')}</script>\n" + (exam_pool_scripts() if TEACHER else "") + f"<script>{rk('ui.js')}</script>\n" + ("" if TEACHER else f"<script>{rk('exam_link.js')}</script>\n") + f"<script>{rk('calc.js')}</script>\n<style id=\"katex-css\">{katex_css()}</style>\n<script>{rk('vendor/katex/katex.min.js')}</script>\n<script>{rk('tex.js')}</script>\n"
# the test's own numbers never ship (24 Oct 2026): a unit keeps them in test_forms.js, loaded by its checks alone. A page that
# holds that file's name, or any line of its data, is refused — on the student page and the teacher copy alike.
tf = os.path.join(UD, "test_forms.js")
if not os.path.exists(tf) and os.path.basename(UD) == "teacher": tf = os.path.join(os.path.dirname(UD), "test_forms.js")
if os.path.exists(tf):
    if re.search(r"TEST_FORMS\s*=\s*\{", body): sys.exit("REFUSED: the page defines TEST_FORMS — the test's numbers must not ship")
    for line in open(tf, encoding="utf-8"):
        line = line.strip()
        if line.startswith("//") or line.startswith("/*") or line.startswith("*") or len(line) < 12 or line.startswith("const ") or line.startswith("if ("): continue
        if line.rstrip(",") in body: sys.exit("REFUSED: the page holds a line of test_forms.js: " + line[:60])
# the test page (kit/exam/build_exam.py, 15 Nov 2026) is made from this page as built: it asks for the body and nothing is written here
if "--body-to" in sys.argv:
    open(sys.argv[sys.argv.index("--body-to") + 1], "w", encoding="utf-8").write(body); sys.exit(0)
open(os.path.join(UD, cfg["file"]), "w", encoding="utf-8").write(body)
title = body.split("\n", 1)[0]
full = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        + title + '</head><body>' + body.split("\n", 1)[1] + "</body></html>")
for name in ["preview.html", cfg["download"]]:
    open(os.path.join(UD, name), "w", encoding="utf-8").write(full)
print(cfg["file"], len(body), "bytes;", "preview.html and", cfg["download"], "written")
