#!/usr/bin/env python3
"""The practice-test kit (practice/kit/): its manifest and its copies in the course repositories.

    python3 tools/practice_kit.py                    rewrite practice/kit/KIT.sha256
    python3 tools/practice_kit.py --check            exit 1 if the manifest is not what the files say
    python3 tools/practice_kit.py --vendor DEST      copy the kit to DEST (a course's practice/kit) with KIT.sha256 and KIT_VERSION
    python3 tools/practice_kit.py --verify DEST      exit 1 if a course's copy differs from its own manifest

Edit the kit here only; then rewrite the manifest, commit, and vendor it into each course."""
import hashlib, os, shutil, subprocess, sys
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
KIT = os.path.join(ROOT, "practice", "kit")
FILES = ["core.js", "nline.js", "cgraph.js", "lgraph.js", "judge.js", "pack.js", "exam/server.js", "exam/seal.js", "check/pack.js", "check/exam_server.js", "check/seal.js", "check/seal_vector.json", "exam_pool.js", "exam_show.js", "exam_show.css", "exam_lesson.js", "check/exam_show_page.js", "check/exam_startup.js", "exam_unit.js", "trace.js", "proctor.js", "exam.js", "exam.css", "exam_link.js", "exam/build_exam.py", "check/exam_site.js", "check/exam_page.js", "check/exam_link_page.js", "bilingual.js", "ui.js", "calc.js", "keyset.js", "tex.js", "teacher.js", "teacher_gen.py", "check/teacher_check.js", "kit.css", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css", "vendor/katex/fonts/KaTeX_Main-Regular.woff2", "vendor/katex/fonts/KaTeX_Main-Bold.woff2", "vendor/katex/fonts/KaTeX_Math-Italic.woff2", "vendor/katex/fonts/KaTeX_Size1-Regular.woff2", "vendor/katex/fonts/KaTeX_Size2-Regular.woff2", "vendor/katex/fonts/KaTeX_Size3-Regular.woff2", "vendor/katex/fonts/KaTeX_Size4-Regular.woff2", "vendor/katex/fonts/KaTeX_AMS-Regular.woff2", "vendor/fonts/lexend-regular.woff2", "vendor/fonts/lexend-bold.woff2", "vendor/fonts/dm-sans.woff2", "vendor/fonts/dm-serif-display.woff2", "vendor/fonts/OFL-Lexend.txt", "vendor/fonts/OFL-DM-Sans.txt", "vendor/fonts/OFL-DM-Serif-Display.txt", "vendor/fonts/make_fonts.py", "lang/pt-BR.js", "build.py", "README.md", "check/run.py", "check/hints.js", "check/norm.js", "check/lock.js", "check/variety.js", "check/page.js", "check/bi.js", "bank.js", "check/bank.js", "approvals.js", "teacher.css", "check/approve_page.js", "check/tests_page.js", "check/calc_page.js", "check/keys_page.js", "check/mc_page.js", "check/set_page.js", "pager.js", "pager.css", "check/pager_page.js", "check/mctype.js", "explain.js", "explain.css", "HELP_STANDARD.md", "check/help.js", "check/help_page.js", "check/times.js", "check/walk.js", "check/boxes.js", "check/boxes_page.js", "check/order_page.js", "check/cgraph.js", "check/cgraph_page.js", "check/lgraph.js", "check/lgraph_page.js", "check/figtext_page.js", "scratch.js", "scratch.css", "check/scratch_page.js", "check/dock.js"]

def manifest(base):
    lines = ["# The practice-test kit, file by file (sha256). Written by Windmill's tools/practice_kit.py; never by hand."]
    for rel in FILES:
        with open(os.path.join(base, rel), "rb") as fh:
            lines.append(hashlib.sha256(fh.read()).hexdigest() + "  " + rel)
    return "\n".join(lines) + "\n"

args = sys.argv[1:]
if not args:
    open(os.path.join(KIT, "KIT.sha256"), "w").write(manifest(KIT)); print("practice/kit/KIT.sha256 written")
elif args[0] == "--check":
    ok = open(os.path.join(KIT, "KIT.sha256")).read() == manifest(KIT)
    print("practice kit manifest " + ("matches" if ok else "IS STALE — run python3 tools/practice_kit.py")); sys.exit(0 if ok else 1)
elif args[0] == "--vendor":
    dest = os.path.abspath(args[1])
    if open(os.path.join(KIT, "KIT.sha256")).read() != manifest(KIT): sys.exit("vendor: the manifest is stale — rewrite and commit it first")
    for rel in FILES + ["KIT.sha256"]:
        os.makedirs(os.path.dirname(os.path.join(dest, rel)), exist_ok=True); shutil.copyfile(os.path.join(KIT, rel), os.path.join(dest, rel))
    sha = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    dirty = subprocess.run(["git", "status", "--porcelain", "practice/kit"], cwd=ROOT, capture_output=True, text=True).stdout.strip()   # 15 Nov 2026: a copy of uncommitted changes says so, as vendor_into.py's does
    open(os.path.join(dest, "KIT_VERSION"), "w").write("Windmill practice/kit at " + sha + (" + uncommitted kit changes" if dirty else "") + " — do not edit here; edit Windmill and vendor again.\n")
    print("vendored into " + dest)
elif args[0] == "--verify":
    dest = os.path.abspath(args[1]); ok = open(os.path.join(dest, "KIT.sha256")).read() == manifest(dest)
    print("course copy " + ("matches its manifest" if ok else "DIFFERS from its manifest")); sys.exit(0 if ok else 1)
