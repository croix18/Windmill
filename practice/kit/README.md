# Practice-test kit

This is the shared template for Croix's student practice-test pages. One unit test turns into one practice page. Every unit
uses the same page, the same rules and the same checks. The A7 Unit 3 and M7 Unit 4 pages are built on it, and so is every
unit after them.

The design comes from Croix (10–15 Oct 2026). The Apple review (15 Oct) changed it in places, marked [R1-n] / [R2-Nn] / [J-n] / [W-n]
in the code; the four reports are in the Windmill HANDOFF.

## What a student gets
- **A new set of numbers every time.** The questions are the same kinds as the unit test, in the same order, with the same
  points. `#set-4821` in the link always opens set 4821, so a teacher can say "everyone do set 4821".
  - The real test forms' numbers are not on the page (24 Oct 2026; see "Making the next unit"). A unit built before ruling 49
    keeps its forms' numbers in `test_forms.js` for its checks, which count the parts that print a test part's numbers.
  - **A set never changes under a student.** Each question slot draws from its own random stream (`core.js`: `slot`, `draw`),
    and `check/lock.js` holds the questions of sets 1–300. If any set changes, the unit's `contentVersion` must be bumped.
    Saved answers on a changed set are then cleared, with a notice.
- **Two modes:** *Check as I go*, or *Like the real test*. In test mode nothing is marked until Finish. The only thing said
  before then is "Can't read this yet".
- **The coach.** It names the exact mistake ("That is what you get if you…") and says *Almost* when the value is right but the
  form isn't (and, since 7 Nov 2026, *right* when the form is only another way of writing the key). Its *Next time* rule is
  Hint 1 now.
  - **The clean rule:** no modelled mistake, printed number or other part's answer may equal an answer. The generator
    draws such numbers again, so a wrong method is never marked right.
- **Help is a ladder of three rungs** (7 Nov 2026; see "The help ladder" below): **Hint** beside Check opens *Hint 1 · What to
  notice*; under it *Hint 2: the first step*, then *Hint 3: the whole solution* — the worked solution that "Show me how" was
  (every step, the step where the student's answer went off, "See why it works", the answer). The rungs opened stay open.
  - Hint 2 also offers **Step by step with me**: the walkthrough as before ("Hint · step 2 of 5"). Tap-a-choice steps give a
    reason for every wrong choice; type-a-number steps give a smaller step after a miss, and after two misses offer *Show this
    step*; the picture appears at the step it explains; it ends with the answer, as Croix chose.
- **After an answer:**
  - **See the worked solution** after a right answer (rung 3 in one tap).
  - **After a miss — explain, then two buttons** (7 Nov 2026, item 2): the card names that wrong answer ("That is what you get
    if you…", a choice's own misconception), or, when nothing names it, says *Look at:* with Hint 1; then exactly **Try a
    similar one** (the primary) and **Move on** (to the next question not right yet, else Finish). The ladder stays beside
    Check for a second try. No penalty questions, ever: nothing is added to the set for a miss.
  - **Try a similar one** (was "Try another like this"): the same kind of question with new numbers, never a repeat, in the
    question's own box ("A similar one"), replacing the last. It is offered after a miss and whenever the question's point is
    not earned yet (then as the primary button), and on a fresh one after any check.
  - **Next ↓** after a right answer. Focus never jumps by itself.
- **Scoring — the point comes from one on your own (24 Oct 2026).** A question's point is earned by a right answer on the
  first check with no Hint and no Show me how — on the question itself, or on a fresh one of the same kind ("Try another like
  this") solved that way. Help is unlimited and never shamed: a question solved with the Hint says "✓ Correct" with the small
  gray bulb (the Hint button's own icon, no words) and "One on your own earns the point."; its fresh one, right unaided, earns
  it, and the question's card then says "point earned". A fresh one answered wrong and then corrected earns nothing; the next
  fresh one can. Two measures, never conflated: the bar and the end panel lead with the points earned ("9 earned 💡2 · 12 of
  36 done"; "9 / 36 points"); "Right on the first try: 7 / 36" is kept beneath as what happened on the
  original first check, and is never rewritten. Help after the point is earned changes nothing. Croix brought the rule from a
  ChatGPT review of the A7 Unit 4 page (24 Oct): "The student may learn with as much help as needed. The final practice point
  must represent a complete and independent solution to a fresh problem, not merely recognition of an answer they just saw."
  (Before, from 11 Oct: right on the first check was a point, Hint or not; 23 Oct: the bulb in place of "with help".) Each
  section counts up ("4 / 9", then "9 / 9 ✓").
  - **One rule for misses:** a first check right with no help is one in a row; two in a row clear the miss. Any other first
    check — wrong, or right after help — adds the miss and starts the count over. The question itself and its fresh ones count
    alike (before: one unaided first try on the question cleared it; a fresh one needed two). A blank left at Finish in
    Check-as-I-go is a miss too (before: "not done", and not practised).
  - *Like the real test* is untouched: no help before Finish, so its score is what was right at Finish; help and fresh ones
    after Finish never change it.
- **Two streaks** (24 Oct 2026; Croix: "Several kids loved the streak of getting multiple questions right in a row. Can you
  make sure that's well thought out and implemented well."):
  - **A question's own count**, in the "Try another" header: fresh ones of that question in a row solved on your own, kept on
    the device across sets. "✓ one in a row", "✓✓ 2 in a row — you've got this one" (the second clears the miss), then
    "✓✓ 5 in a row" — the count goes on; it never drops to nothing while the kid is on a roll.
  - **The run**, in the bar: first checks right on your own in a row across the set, questions and fresh ones alike, in the
    order checked. A wrong first check, or a right one after help, ends it; second tries change nothing. Shown from two
    ("✓✓ 4 in a row"), short enough for a phone's bar. The end panel says "Best run this set: 7 in a row", with "— a new
    record" or "· your record: 12" (the device keeps the unit's record run). Not in test mode before Finish: nothing there
    says right or wrong until then.
  - One primary button at a time: when the point is still owed, "Try another like this" is the primary and "Next ↓" is not.
- **Where you are, and how it went** (7 Nov 2026, item 5): the bar says *"Question 4 of 16"* over a thin turquoise line (the question
  holding the focus, else the first on the screen; questions, not parts). The end panel keeps the first-try score and adds a
  chip per skill (the unit's sections) — **● Secure** (80% or more right on the first check with no help), **◐ Getting there**
  (50% or more), **○ Not yet** — a word and an icon, never colour alone; and *"Last time: 12 / 36"* from this device's history of the same practice choice and mode.
  Calm: no confetti, nothing that nags.
- **Practice menu:** whole test, one part (two rounds with new numbers), or my misses (new numbers; one round if there
  are more than 8).
- **The end:**
  - "Every one on the first try." when it's perfect; "Every point earned." when every point came, some from a fresh one.
  - Otherwise, jump links to the parts not right yet, "Practice my misses", and the parts under 80%.
  - "Last time: 12 / 36" (15 Nov 2026; it was "Since last time: up — … then, … today.", and before that "Last time: … Today: … (+6)").
- **The clock:** it starts with the first answer and pauses when the page is hidden (Resume brings it back). It is shown only in
  *Like the real test* (7 Nov 2026); in *Check as I go* it runs unseen, so the end panel still has the time.
- **Progress:** each device keeps its last 25 sets in its own browser storage. Nothing is sent anywhere.
- **Made on purpose to be absent:** no Start button, no typing-tip box, no footer, no "Help me solve this", no row of controls
  above question 1 (what to practice, Print and the set number are in the ⋯ menu), no clock in *Check as I go*, no font or
  anything else from the network — but for the two calculators, each only once a student opens it (8 Nov 2026, below).

## The look: mrshaffer.org's family (7 Nov 2026)
Croix asked *"What would you change about the practice tests?"*, was given five changes, and said *"Ok sounds well thought out.
Proceed."* The page is a practice test on mrshaffer.org, so it now looks like the site:
- **The palette** is Deckhand's, as the site's is (re-themed the same day; Croix: *"use my color palette from deckhand
  instead"*; the tokens are `public/site.css` `:root`, at the top of `kit.css`): a cream desk (`#F8F2E4`), white paper, navy
  ink and pen (`#17324D`); teal ink (`#0F6B74`) for links, the item IDs and the small caps (the eyebrow, the menu's labels, the
  rung headings); **turquoise** (`#40E0D0`, navy on it) is the one live accent and stays small — the "Question 4 of 16" line,
  the pressed mode (with a navy edge, so the state is not colour alone), the keypad key being pressed, Larger text when on;
  **sand** at low alpha for every quiet fill (the Hint panel, the walkthrough, ⋯ and its menu, the coach's rule box, the
  secondary buttons, the teacher bar); **pale turquoise** beside the live thing (Hint 3 · the worked solution, the "A similar
  one" box); **navy** for the one primary button (Check / Try a similar one / Next), white words; **green** for right;
  **coral ink** (`#AD3B28`) on a coral-pale tint for a miss — never solid coral; solid coral (`#FF7F6A`, navy words) only for
  the alarm (the "this set was updated" notice). The skill chips: Not yet a navy outline, Getting there teal, Secure green —
  never turquoise. Nothing yellow. Every text colour is measured at ≥ 4.5:1 on each surface it sits on (≥ 3:1 for a control's
  edge). Print is dark ink on white, whatever the theme.
- **Dark is true dark (7 Nov 2026).** Croix, on his tablet in dark mode, of the navy desk with navy cards: *"That's entirely
  too difficult to look at"* — *"dark mode should be true dark mode. Black background not dark teal."* — *"And white
  letters."* It is Apple's dark mode: a **black** desk (`#000000`), **near-black grey** paper (`#121418` — never navy), the ⋯
  menu a step lighter (`#181B21`); **white** ink and pen (`#FFFFFF`) for the title, the questions, the answers and the coach,
  a light grey (`#B4B9C2`) only for the quiet lines; the primary is **white with black words**; turquoise (`#40E0D0`, black
  words) only where something is live, as in light; a lighter teal (`#5FD9CC`) for links, the IDs and the small caps; right
  `#7EE2A7`; a miss `#FF9B8A` on a coral tint; the alarm solid coral with black words; the bar black glass. The quiet fills are
  white at 6 % and 10 %; the answer boxes' underline is white at 42 % (`--edge`, ≥ 3:1 on the paper — the hairline `--rule`
  is not a control's edge). The figures (number lines, triangles, the coordinate plane) are drawn in the tokens, so they turn
  white with the ink; KaTeX inherits it. Every text pair is measured ≥ 4.5:1, every control edge and figure line ≥ 3:1.
- **Appearance: System · Light · Dark**, in the ⋯ menu under Larger text — one radiogroup (each choice 44 px; Tab reaches the
  chosen one, the arrows, Home and End move and choose). **System** follows the device (no attribute); **Light** and **Dark**
  set `data-theme` on `<html>`. The choice is remembered on this device for every unit and the teacher copy
  (`localStorage` `practice.theme`, in try/catch); `build.py` puts a one-line script first in `<head>` that applies it before
  the first paint, so nothing flashes. Storage refused (a private window): the control still works for the visit. The chosen
  word has the ink's edge and weight — not turquoise, nothing about it is live. `check/page.js` part I checks it: a dark
  device is black with grey paper and white ink, the mathematics in the same ink; Light under a dark device is the light
  page; the control by keyboard, remembered across a reload, back to System; Dark printed is still dark on white; without
  storage; and every line and word of a figure found in the unit's first sets ≥ 3:1 on the dark paper.
- **Fonts:** Lexend stays on the sheet (ruling 46 — questions, answers, coach, buttons); the title is the site's DM Serif Display,
  the bar and the eyebrow its DM Sans. All four faces are in `vendor/fonts/` (cut by `make_fonts.py`; SIL OFL 1.1, the licences
  beside them) and `build.py` inlines them as data URIs — the Google Fonts `<link>` is gone; the page loads nothing (`page.js` F
  fails any request off the page; the calculators, opened only by a student, are part N's — 8 Nov 2026, below). Lexend's 500 draws as its Regular and 600 as its Bold; no faux weights.
- **A quiet top:** the eyebrow, the title, the points, the unit's `notes` as a small muted line, then the mode toggle and **⋯**.
  ⋯ is a button (`aria-haspopup`, `aria-expanded`) whose menu holds *What to practice*, **Print** and **Set N · Change** — the
  same controls with the same ids and functions as before. Enter opens it with focus inside; Escape, a tap outside, or any of
  them acting closes it, and focus goes back to ⋯. On a phone question 1 is on the first screen.
- **The clock** shows only in *Like the real test* (above).
- **Answering on a phone:** the box takes the width; Check and Hint share one row under it (a/b parts too). **Check is the
  primary** (navy) until "Try another like this" or "Next ↓" is — still one primary button at a time.
- **After Finish:** "Try a new set" — New set from behind Set · Change: a new random set, the same practice choice and mode. On
  the whole test in *Check as I go* it takes the place of "New whole test", its twin.
- **The way back (the site only):** on `/<course>/practice/unit-N/` the bar's far left has the site's "‹ Unit N", to
  `../../unit-N/`, with N from `Unit.id`. As an artifact or a Google Sites download it is hidden.
`check/page.js` part F checks all of this; the flows that use Print, the practice menu or the set box open ⋯ first.

## The help ladder (7 Nov 2026, the practice-test deepening, item 1)
From the survey (Khan: *"a hint for each step … viewing all the hints gives a worked example"*): one ladder in place of Hint
and Show me how. **Hint 1 · What to notice** is the coach's rule for the kind of question (what "Next time:" said after a
miss); **Hint 2 · The first step** is the worked solution's first line (with "Step by step with me", the walkthrough);
**Hint 3 · The worked solution** is every line, one per line with a thin rule between them, never a paragraph.
- **The authoring API:** `Unit.rungs(x, type, ctx) → {notice, first: {say, ex}, steps: [{say, ex}]}`, any of the three. What a
  unit leaves out is derived: `notice` from the coach's `rule` (else the walkthrough's first question), `first` from
  `solution()[0]` (a one-line solution takes the walkthrough's first step and its answer instead), `steps` is `solution()`.
- **Kept per attempt:** `R.rung`, the deepest rung opened (the question and each fresh one has its own), and `R.rungFirst`, the
  rung open at the first check. A set saved before the ladder reads its Show me how as rung 3 and its Hint as rung 1.
- **Scoring is unchanged:** the point is earned only by a first check with no rung open, on the question or a fresh one; a
  rung opened before the first check is the bulb; rung 3 before any check makes the first try "not first" (as Show me how
  did). The first-try store is never rewritten. A rung opened after a right answer changes nothing for that part. Help on one part
  is help on every other part of its question not yet right, as if opened there (28 Nov 2026, ruling 32, below).
- **Effort, beside correctness:** the end panel says *"Solved without help: 7 · With a hint: 2 · Saw the solution: 1"* — each
  question counted once, by the most help opened before it was right (its fresh ones too); in *Check as I go* only.

## Named distractors (7 Nov 2026, the practice-test deepening, item 4)
From the survey (Diagnostic Questions: *"the three distractors are designed to expose specific misconceptions"*): each wrong
choice may carry its misconception line, and picking it shows that line on the card — *"✗ Not yet That adds the exponents.
(13⁵)³ is 3 factors of 13⁵ … multiply, 5 × 3."* The authoring field is **`view.why(x, k)`** (a function of the item and the
choice) or **`whys: [line per choice]`** on the item (`''` for the right one); with neither, the coach's own words stand. On a
select-all, the wrong picks are named on the first check, and missed ones are counted ("One more choice is right too.").
- **Already named before 7 Nov** (the coach's `mcFeedback` names every wrong choice): every single-answer choice question of
  M7 Units 4, 8, 9 and 10 and A7 Units 3–6, and M7 Unit 8's, 9's and 10's select-alls.
- **Named from 7 Nov:** the select-alls that waited for the second try — A7 Unit 3 Q8, Unit 4 Q4 and Q13, Unit 5 Q3 and Q10,
  Unit 6 Q2 — by `view.why` returning the coach's own second-try line for that choice (no new sentence).
- `check/page.js` part G picks two wrong choices of every choice question on a set and each select-all's first wrong choice,
  and fails a card that does not show that choice's line, or two choices of one question that say the same thing.

## Speakable IDs (7 Nov 2026, the practice-test deepening, item 6)
*8 Nov 2026 (the review of Tests A and B): **the ID alone** — no skill or family code follows it anywhere (on a student's printed
test "U10·3 · solveAdd/graphAdd" cued the method, and it was jargon on the page); and on paper it sits on its own line at the
top right of its question, as on the card, so a one-part question's "1 pt" stays at the right of its line.*
From the survey's don't-do table (badge codes that need a legend): every question card has a short stable ID, quiet at its
top right — **U9·3**, the unit and the question's place in the whole test — then the generator's skill code
(`view.skill(item)` if the unit gives one, else the item's family codes: "U9·4 · sumDec/diffDec"). A teacher can say "look at
U9·3": the ID is the same in every set, practice choice and round, on the printed worksheet (top right of each question), in
every answer key's last column (the worksheet's, the make-ups', the ruling-49 test's) and on the teacher copy's real test and
its key (`teacher.js`, ID only — the paper has no generator). A question left out of the real test keeps its ID; only the
printed numbers close up. The print styles keep them (`.qid`, `.pqid`, `td.pid`). `page.js` part D checks the cards, the
worksheet, the keys, the test forms and the real paper.

## On a phone (7 Nov 2026, the practice-test deepening, item 7)
- **Mathematics never widens the page:** a worked line, a Start line, a key and a long choice scroll sideways inside
  themselves (`overflow-x: auto`), and the choices' grid cannot grow past the sheet. KaTeX stays inlined.
- **Worked steps one per line,** a thin rule between them (rung 3).
- **The keypad only on a touch screen** (`pointer: coarse`; a mouse and keyboard get none — but for ≤ and ≥, which no keyboard
  has: since 30 Nov 2026 a box whose keys hold either shows < ≤ ≥ > with a mouse too, below): the unit's keys for the box's
  kind, and beside a fraction bar the **fraction template**, which writes `()/()` with the caret in the top (the page reads
  `(3)/(4)` as `3/4` before the coach sees it, and `(4)/(7)^8` as `(4/7)^8`). Keys are 44 px, insert at the caret, are not
  tab stops, and sit above the box in the page's flow, so they never cover it or its Check row. A unit with no `keypad` at
  all gets the kit's: − / a/b ^ ( ) π · (the times key shows a dot since 15 Nov 2026; it still types *).
- **Larger text** in the ⋯ menu: two sizes (the sheet and the end panel at 116%), remembered on the device for every unit
  (`practice.textsize`, every read and write in try/catch: with storage refused it lasts the visit).
- `check/page.js` part H, in a touch context and a mouse one: the keypad's presence, its key sizes, insertion at the caret,
  the template, nothing covered or moved; Larger text in the menu, larger, remembered, off again, and safe without storage;
  no sideways scroll at either size with every worked solution of a set open. Part F already fails any request off the page.

## Equivalent forms are right (7 Nov 2026, the practice-test deepening, item 3)
From the 170-site survey (its items 14–19, which Croix approved): the most concrete failure it found was *"x=3 was not
accepted unless written as 3=x"*. The unit's coach still judges first — its mistake models, its "Almost" — and then, when it
says not yet, `core.js` **`Kit.Ans`** asks whether the typed answer *is* the key (`keyText`) written another way. If it is,
it is right (and counts as right on the first check), with a quiet nudge under ✓ where the form could be tidier.
- **The same:** `3 = x` and `x = 3`; `0.5`, `1/2` and `2/4` (nudge *"Simplify: 2/4 = 1/2."* when the key is in lowest terms
  and the box does not say `simplest: false`); `1 1/2` and `3/2`; trailing zeros, spaces, a leading `+`, `.5`; the unicode
  minus and dashes; `×`, `*`, `·` and `x` between two numbers; `÷` and `/`; `^` and superscript digits; `pi` and `π`; thousands
  commas; `$` in a money box and `%` in a percent box; the box's own unit typed after the number; `x*2`, `2x` and `2·x`;
  the terms of a sum and the factors of a product in any order; one sign for a term (`−(2x)`, `(−2)x`, `−2x`); `x/2` and
  `½x`; the sides of an inequality turned round with its sign (`3 < x` is `x > 3`, chains too); an ordered pair `(2, 3)`, or
  `98, 24` for `98 and 24`; `n = 9` (or `9 = n`) in a box that already says `n =`; a template's `(3)/(4)`.
- **Never the same** (the question asks for these, so the coach marks them): like terms combined (`3x + 2x` is not `5x`),
  products worked out (`7 × 3` is not `21`), a power and its value (`9^5`, `59049`), `(−3)^2` and `−3^2`, the grouping of a
  sum (`(a + b) + c` is not `a + (b + c)`), one scientific notation and another, a negative exponent for a positive one,
  distributing, a rounded decimal for a fraction (`0.33`, `1/3`), words, two numbers side by side, a number after a letter.
- **Rounding:** a box that declares a precision (or whose placeholder says "nearest tenth") takes any answer within half of
  it; more places than asked is right with *"Round to the nearest tenth: 9.2."*
- **The form label:** every box may carry a quiet line over it — *"To the nearest tenth"*, *"In scientific notation"*, *"As an
  inequality"*, *"As a power"*. A unit declares it with **`view.form(part) → {label, expect, precision, simplest, money,
  percent, v, equiv}`** (or `part.form`); with no declaration the label is read from the key only where it cannot be wrong, and
  a box with a placeholder gets none. `expect: 'fraction'` with `label: 'as a fraction a/b'` also nudges a decimal; `equiv:
  false` leaves a box to its coach alone (M7 Unit 9's associative-property question, where the grouping is the answer).
- **Checked:** `check/norm.js` (run by `run.py`) — 101 cases, 28 of them answers that must *not* be the same.
- **Known limits:** it reads one-letter variables only (a word, "bus 85.33", is the unit's reader's); it does not combine
  numbers (`2·3x` is not `6x`); `x` is "times" only between two numbers; a fraction bar binds left to right (`1/2x` is `½x`,
  as the units write it); `|x|` and roots are not read.

## A lesson's practice from Cadence (7 Nov 2026)
Croix: *"instead of having the entire practice test, the days should have practice questions directly from that day's lessons"*
and *"have it pull Cadence questions … Cadence already tracks by unit and lesson"*; told the figures needed rendering support:
*"Can you provide rendering support?"*
- **The bank.** Windmill `tools/cadence_bank.py` runs Cadence (its one file) headlessly and writes `<unit>/bank/`: `cadence.json`
  (per Cadence lesson of the unit's plan days, 60 of Cadence's own items — 45 regular, then 15 high rigor where the skill has
  them — each with its stem, figure, choices, key read into checkable parts, worked solution and a stable id), `map.json` (every
  lesson code of the unit on the plan → its Cadence lessons, `cadence`, or `whole-unit` with the reason: a review day, a test
  day, no Cadence lesson, a title that does not agree, too few items), `BANK.sha256` and a README. `build.py` inlines the two
  files (refusing them if they do not match their hashes) with `bank.js`, before `ui.js`; benchmark codes stay out of the page.
- **The practice choices.** *What to practice* lists, under **Lessons**, "Lesson 9.03 · Title" for every lesson of the plan the
  map gives to Cadence (a two-lesson day, 9.03+04, is a choice too, opened by its link; a thread day is one choice). The scope is
  `lesson-<code>`: `#lesson-9.03` (the site's link: a new set) or `#set-4821-lesson-9.03`. The eyebrow reads "Grade 7 Math ·
  Unit 9 · Lesson 9.03 Practice" and the lesson's title replaces the unit's. The whole test, its sections and My misses are
  untouched.
- **A set** is 8 items: 6 regular, then 2 high rigor when the lesson has them (a two-lesson day: 3 + 1 of each), one of each of
  Cadence's templates before any comes twice, never repeating on this device until the lesson's bank is used up, then
  reshuffled. A set number gives the same order to any device that has not used the bank; a set once drawn on a device keeps
  its questions there (`<unit id>.bank.sets`, `.bank.used.<lesson>`, every read and write in try/catch). The end panel offers
  **Another set from this lesson** and **The whole practice test**.
- **An item is a native card.** `bank.js` turns a Cadence item into a kit item — one box (`solo`), a box or a choice per claim of
  Cadence's key (`parts`: "shorter base 11 cm; longer base 16 cm" is two boxes, "Step 3; the correct expression is …" a choice
  of step and a box, a matching grid one choice per row), `mc` or `multi` — and wraps the unit interface (view, judge,
  solution, rungs, walk, key, keyText) so a bank item is answered by it and anything else by the unit, unchanged. So the coach
  card, first-try scoring, the IDs, the keypad (of its own keys − / a/b ^ ( ) π × √ = < ≤ ≥ >, the unit's — the same on every lesson
  item of the unit; since 8 Nov 2026, "The keypad, even and tidy" below), Larger text and print work as for
  native questions. The ID is **U9·L3·7**: the unit, the lesson, the item's place in the lesson's bank.
- **The help ladder** for a bank item: Hint 1 · What to notice is the skill's name and the first sentence of Cadence's
  solution; Hint 2 · The first step is the solution's next step (its final "= …" kept back when it would be the answer); Hint 3
  is Cadence's whole worked solution, one step per line. **Try a similar one** is another item of the same lesson — the same
  Cadence template where there is one, the same kind of answer, never one in this set or served before for the question.
- **Answers.** A choice is Cadence's key. A typed answer is right when it is the key, or a form Cadence's key itself accepts
  ("(or 4.75)", "(28.00 also accepted)"), written any way `Kit.Ans` reads as the same — the box's unit typed after it, `$` in a
  money box, a precision the stem names; where Cadence allows "an equivalent equation / inequality / expression", the same
  solution (one letter, linear, the same root and direction) or the same value everywhere is right too. The right value in
  another form than asked is *Almost* (a decimal for an answer in terms of π, a standard number for scientific notation).
  `Kit.Ans` reads square roots (√85, √(85), sqrt(85); √18 is not 3√2) and drops a degree sign since 7 Nov 2026 (`norm.js`).
- **Rendering is Cadence's.** Its strings were cut into prose and TeX by Cadence's own converter at export; each math run is a
  `<span class="m" data-tex>` that `tex.js` draws with the inlined KaTeX (a display line at the margin, set smaller down to 72%
  before it scrolls sideways on a phone). Figures are Cadence's SVG, verbatim: up to 420 px wide and 320 px tall, a wide one
  (four graphs to choose from) scrolling sideways in its own box, never clipped; light on dark in the dark theme (inverted,
  the hues turned back); dark on white on paper. Its tables take the sheet's rules.
- **Checked** by `check/bank.js` (run by `run.py` on a unit with a bank): the schema and the hashes; every lesson code of the
  plan (the course's `build/assets/windmill/spine.js`) in the map, resolved; at least 20 items per `cadence` lesson; every item
  of every lesson drawn at 390 px in light and dark — no error, no request, no sideways scroll, every TeX run drawn, a figure
  wherever the item has one, light on dark in dark, its ID; 30 items at random answered through the page with Cadence's key,
  ✓ on the first try; a wrong answer not; the three rungs; a similar one; the end panel; the print keeping the IDs; on a touch
  screen the keypad is the unit's keys (44 px, even rows at 390 px), a key in at the caret, and where the unit has inequalities
  = < ≤ ≥ > among them and an inequality's key typed tight with its sign tapped ("c<-16.5" for U10·L4·58) ✓ on the first try.

## A graph the student builds (7 Nov 2026)
Croix: *"I'd like the practice tests and tests to make them graph inequalities with an open or closed dot and an arrow instead of
just describing them. Adjust the practice tests and the tests to reflect this."* A part of kind **`nline`** (`nline.js`) asks for
the graph of a one-variable inequality, built, not chosen:
- **The authoring shape:** `{kind: 'nline', line: {lo, st, n}, graph: {c, closed, dir}}` (`dir` `'left' | 'right'`; numbers or exact
  strings). The line is drawn as M7 Unit 10's number lines are (ten steps, a label on every tick — on every whole number when the
  step is ½ — an arrowhead at each end). The student's answer is the same triple; `keyText` is `nline:c|open|right`.
- **On the screen:** the line, its tap zone per tick the line's full height (≥ 44 px on a phone); a tap places the point, a drag
  moves it, ← → move it a step and Home / End to the ends (the line is a `role=slider`). Under it **Dot · Open | Closed** and
  **Arrow · Left | Right**, a word and a glyph each, 44 px radiogroups (Tab reaches each group's one stop, the arrows move and
  choose). The ray draws from the point to the edge as soon as a point and a direction exist; a point with no dot yet is the one
  live thing (turquoise with the ink's edge). A visually hidden live line says "Boundary at 3, open dot, arrow to the right." No
  typing, so no keypad. Strokes are the pen (`currentColor`): white on the dark paper, a 2 px ring for open, filled for closed.
- **Judging:** right only when all three match. Not finished is *Not counted yet* ("Choose which way the arrow points."). When
  wrong, the card names ONE thing, in the order **boundary → dot → arrow**; a unit gives its own words with
  `judge.nline(part, which, answer, ctx)` (M7 Unit 10 names the wrong operation's or a lost sign's boundary, and the arrow read
  from the unwritten side), else the kit's three lines. The rungs follow the same order (a unit's `rungs`, else the kit's), and
  Hint 3 ends on the graph drawn. Unlimited help; the point only on a clean first check (unchanged).
- **Paper:** the worksheet and every printed test form print the part's line ("Graph the solution on the number line.") over the
  empty number line with a 10 mm band — nothing else; the keys (the worksheet's, the make-ups', the ruling-49 test's) draw the
  graph in ink with its words ("Open dot at −7, arrow left"). The teacher copy shows the key's graph under the item on screen.
- **Bank items:** Cadence's "graph: open circle at 4, shaded to the right" keys on its blank number line are exported as `nline`
  parts by `tools/cadence_bank.py` (the line read from Cadence's own figure, exactly, or the four described graphs stay a choice
  and are counted); so are Cadence's choice items whose options are all described graphs ("Which number line shows the
  solution? A. Closed circle at 2, shaded right …"): the question leaves the stem, the part asks it, keyed from the right
  option, on Cadence's figure or, with none, ten steps of 1 or ½ with the boundary in the middle (a boundary off every tick
  stays a choice, counted). The page then hides Cadence's blank line, since the part draws its own.
- **Checked:** `check/page.js` part J (tap, drag, keys, both radiogroups, the live ray, ✓, the three lines in order, the ladder,
  "Try a similar one", print with the band and the drawn key, the teacher copy's test and key, a touch screen with no keypad,
  ≥ 3:1 in dark, 44 px, no sideways scroll at 390); `check/bank.js` builds a bank's graphs through the page; `check/variety.js`
  counts a graph's line among its numbers.

## Two rulings of 7 Nov 2026 (evening)
- **7 Nov 2026 — the follow-through line is not printed or shown anywhere (Croix).** *"Can you get rid of 'if an earlier part is
  wrong a later part still earns its point' line across everything."* The line is gone from the student pages' notes, the
  worksheets, the teacher copies, every printed test form and make-up, and the keys (`teacher_gen.py` writes
  `follow_through_student` empty; `ui.js` and `teacher.js` print nothing for it; each unit's `notesPrint` drops it). The policy
  stands: ruling 19's scoring — a later part right from the student's own earlier answer in *Like the real test* — is code in the
  units' coaches and is unchanged, and a key's own grading note (`follow_through_key`, the teacher's instruction, where a unit's
  spec has one) still prints on the teacher's key. `check/page.js` part K fails a built page that holds "earlier part is wrong".
- **Which practice this is, always in sight.** Croix: *"It was the switching mechanism that confused me. I would assume that if I
  open a specific lesson it would open to that section. Likewise if I open the full practice test."* A chip under the title names
  the choice from What to practice — the section's name, "My misses", "Lesson 10.04"; none on the whole test, whose title is
  the unit's (15 Nov 2026, the words pass) — and in a lesson the line under the title reads "[Lesson 10.04] 8 questions", the
  chip leading it (the count is the set's).
  A lone graph to build says its instruction line on the screen and on paper. Teacher copies the same.
  `check/page.js` part K checks the chip per scope and the lesson line against the cards.

## 7 Nov 2026 — edits layer (`edits.js`)
*Superseded on 8 Nov 2026 (the next section): of all this, only Hide is left, as **Disapproved**.*

Croix: *"I also want the ability across the board to edit test questions."* — from the cockpit on mrshaffer.org, without a
rebuild. The ruling: **the edits are a layer, stored in the site's Worker (`items.js`, `GET /api/items/<course>/<unit>`) and
applied by the kit when a page is drawn; the course repositories stay the source of truth.**
- **A question is a family**, not one instance: its numbers are generated and are never hand-edited. What is edited:
  a family's **wording** (its stem and each lettered part's line) as a **template** — the stem the unit's view draws, cut into
  the kit's markup and placeholders: a number, money or a percent in the text is `{{nK}}` (with its "a"/"an"), a word the set
  drew (a parameter's string value: a name, an item) is `{{<parameter>}}`, `<i>x</i>` is `{{vK}}`, any other element (a math
  span, a "shown" line, a fraction) is `{{mK}}` whole; `<br>` is a new line, `<b>` is `**bold**`. Filling puts the set's own
  HTML back, so **extract → fill is the stem exactly** (`check/edits.js`, every field of every family on 300+ sets). A family
  whose stories are worded differently has one template per **wording**, keyed by a hash of its original template; an edit
  names the wording it was made for, and is not applied (the teacher copy says *Edit not applied*) if the unit's wording
  changes. More than 12 wordings, or nothing but generated mathematics: **"wording not editable"**, with the reason.
- **Also**: **hidden** (the family is left out of NEW sets: `ui.js` `build()` filters by the set's composition `S.eh`, snapshotted
  when a set is first opened, so a set saved on a device keeps its questions — and its saved answers — until "Try a new set" or
  "Start over"; printing always uses the current composition); **points** per lettered part (0–20; the sheet, the totals, the
  score, the history and every printed form count them — `pw()`; 1 stays "1 pt"); **Hint 1** (the coach's "What to notice");
  a **lesson item** from Cadence (its stem, its key, hidden: `bank.js` `kitItem` and the draw); the teacher's **own questions**
  (number, expression, words, choice, inequality, number line) — Cadence-shaped items that `bank.js` draws, judges and helps
  with — after the native questions of their section or in "More questions" at the end, numbered **U10·C1** (the native IDs
  keep their places: `_qn`), part of Like the real test and every printed test, with no "Try a similar one".
- **The page**: on the site (`/<course>/practice/unit-N/`, `/teacher/<course>/unit-N/practice/`, or `window.KIT_EDITS_BASE` in
  the checks) `ui.js` waits for the edits — at most 1.5 s; offline, the last copy kept on the device; a failure, the plain page.
  Off the site nothing is fetched and nothing changes. The teacher copy marks a changed question **Edited** (its own questions
  **Added**) on the screen and in its keys' ID column; the student page and every student sheet never do. A teacher copy whose
  real test is the build's fixed Forms A/B (M7 U4, U9; A7 U3–U5) says its edits reach the page, worksheets and make-ups only.
- **The cockpit's preview pane** is the unit's teacher copy at `?kedit=1`: `Kit.Edits` there lists the families (`survey(1500)`),
  the lesson items (`bank()`), fills and checks templates, and draws the question being edited with `window.PracticePreview`
  exactly as students see it (nothing is saved under the teacher's own practice state: storage prefix `<unit>.kedit.`).
- **Checked**: `check/edits.js` (run by `run.py`): the round trip, the survey and its not-editable list, a template applied and a
  wrong one refused, the markup (no HTML from the teacher's words), hidden-family and points totals, custom questions of every
  type; `check/page.js` part L (then `check/edits_page.js`, now `check/approve_page.js`), with a mocked `/api/items` (page.route): an edited stem on the screen,
  on the worksheet and its key; a hidden family absent from a new set and its points gone from the total; a custom question in
  its section, ✓ with its key and ✗ otherwise; "More questions"; a set saved before the edits keeping its composition; the
  address failing → the plain page; on a teacher copy the printed test and key with the edit, "Edited" and "Added".

## 8 Nov 2026 — approve, and Tests A and B (`approvals.js`, `teacher.js`)
Croix, of the edits layer: *"I don't want to edit the practice questions that generate, I just want to be able to approve or
disapprove and be able to tweak tests a and b. Otherwise, I don't need that massive setup in the cockpit. It was very messy in
there."* The ruling: **the generated questions are approved or disapproved, never reworded; a unit's test is two pinned forms,
A and B, that can be tweaked; both live on the unit's teacher copy, where the tests print. Nothing of it is on the cockpit
but two ways in.**
- **Gone:** a family's wording as a template, points per part, Hint 1, notes, his own questions, a lesson item's stem and key,
  the cockpit's Test questions section and its `?kedit=1` preview, the teacher bar's line about edits, the 2 Nov *Choose
  questions…* panel (now the editor's *On the test*), and the random units' *1–5 forms* buttons (make-ups stay under ⋯ → Print).
- **Approve questions** (the teacher bar): every **kind** of question of the practice test — a family, `ui.js` `famKey`, found
  over sets 1–240 — by section, each with a sample drawn as students see it (static: no box, no Check) and its answer, *Another
  example*, and **Approved | Disapproved** (`aria-pressed`, 44 px); a tab **Lesson sets** (a unit with a bank) does the same for
  every lesson item, by lesson. Every one is approved until he says otherwise. A press saves at once — `PUT
  /teacher/api/items/<course>/<unit>/approval/<family|bank>/<target>` `{approved}` — with a quiet *Saved* or *Couldn't save —
  try again* (the row goes back). A disapproved row dims and says it is left out of new sets.
- **Disapproved** means what 7 Nov's Hide meant: out of **new** practice sets, misses rounds and *Try a similar one* (`ui.js`
  `keepIt`, `similarOk`: where every kind of a place is disapproved there is no fresh one), out of new lesson sets (`bank.js`),
  and out of new random test forms; a set already saved on a device keeps its questions (`S.eh`; a lesson set's saved items).
  `approvals.js` reads `GET /api/items/<course>/<unit>` on the site — at most 1.5 s, the device's copy offline — and honours
  only `hidden: true`, from any answer or any copy a device kept on 7 Nov (`practice.edits.<unit>`): a wording or a question of
  his own from then is never used.
- **Tests A and B** (the teacher bar; *Edit test* where the paper has one form): the unit test's two forms, **pinned** and kept
  on the site — `GET`/`PUT /teacher/api/tests/<course>/<unit>`, both behind the teacher password — so the same test prints from
  any computer, today or as a make-up next week. A random unit (ruling 49) pins two sets on first use, from two different
  seeds, no disapproved kind (that place drawn again from another set; a place with no approved kind left off); a fixed unit
  (Forms A/B from `unit.py`) pins the build's paper. The editor shows a form as it prints (`ui.js` draws a random form with the
  make-ups' own builders), and under each question its key and **On the test** (unticked: off both forms, the test and the
  key; the rest renumber; the points and the score tracker follow — the tracker keeps its benchmarks), **New version** (random:
  the same place from another set, a key unlike this one and unlike the form's others, never a disapproved kind), **Edit**
  (random: in place on the paper — the words, each part's line, each choice and each typed key editable, the figures not; a
  graph or a choice's letter stays, and says so; saved as the kit's own markup, `span i b sup sub br` with a class and nothing
  else — fixed: the TeX of the words, each part's words and answer, each choice and which is right, the paper redrawn as it is
  typed; an answer changed drops that part's printed notes), **Undo** (back to the form's original) and per form **Start
  over** (asked once more). A pinned question whose kind has been disapproved since is flagged, with *New version*. Printing
  — from the bar (Form A | Form B · Print test · Test + key · Key only) or the editor — is the pinned, tweaked form; the key is
  drawn from the same questions and says how many were changed. The student's sheet never prints a set number.
- **Offline, or as a download:** the last copy kept on this browser (`teacher.tests.<course>.<unit>`), else the build's own, and
  one line: *Changes are only on this computer.* Back on the site, changes made offline go up when the site's copy has not
  changed since (otherwise the site's wins, and the bar says so). A pick kept on the browser on 2 Nov
  (`teacher.pick.<course>.<unit>`) moves up once.
- **The cockpit:** no section; each unit with a teacher copy has *Tests A·B* and *Approve* beside its links, to
  `…/practice/?open=tests` and `?open=approve` (a query: the page's `#` is its set and lesson router).
- **From the review (8 Nov 2026):** a question's ID is the ID alone — "U10·3", a lesson item's "U10·L1·7" (Approve questions
  adds "· high rigor" to a lesson item's row, which means something) — on the card, every printout, the editor and Approve
  questions; on paper it is on its own line at the top right, the points at the right of their line. The editor's and the
  panel's sticky bar is opaque in light and dark (`--ground`), so no question shows through it on a phone.
- **The student page carries only the filter.** The bar, the panels, their styles (`teacher.css`, added by `build.py` to a
  teacher build) and `window.PracticeKit` (what `ui.js` lends the teacher's tools to draw with) are on the teacher copy only.
- **Checked:** `check/page.js` part L (`check/approve_page.js`, a mocked `/api/items` and `/teacher/api/items`): a disapproved
  kind out of a new set and kept in a saved one, no fresh one of it, a two-kind place's fresh ones, a disapproved lesson item
  out of a new lesson set, 7 Nov's copy read for its hidden rows only, the address down; the panel's rows and its PUTs, a
  failed save; the student page with none of the teacher's tools. Part M (`check/tests_page.js`, teacher copies, a mocked
  `/teacher/api/tests`): pinned and sent up; the same forms after a reload; New version on one question and its key rows only;
  On the test renumbering with the points and the tracker; Edit (in place, and the fixed paper's TeX) on the printed words and
  key; Undo; Start over; a flagged kind; a hostile spec drawn clean; offline and back; `?open=tests`. `check/teacher_check.js`
  runs the paper's builders under Node, as before.

## 8 Nov 2026 — the FAST calculator (`calc.js`)
Croix, of the Desmos scientific calculator students get on the Florida FAST math test: *"if you can get it to load inside the
practices and practice tests that would be a dream come true."* Then, of Alden Bradford's TI-30Xa emulator: *"I would also like
this t130xa calculator embedded as well … it should be the same as the desmos."* The ruling: **every practice page and teacher
copy — the whole practice test, its sections and every lesson set — has a Calculator in its top bar, with the two calculators in
one panel. They are the kit's only outside requests, each made only when a student opens that calculator:**
- **FAST (Desmos):** `https://desmosforassessment.cambiumtds.com/TDSCalculator.html?mode=tds_dc_scirestricted`
- **TI-30Xa:** `https://aldenbradford.com/calculator_emulator/`

Until then the page holds the two addresses as text in `calc.js` and nothing else: no iframe, no link, no prefetch, so a student
who never opens a calculator makes no request at all (`page.js` F still fails any request off the page in every other flow).
- **The button** (`#bCalc`, written by `build.py` into the bar's buttons, before Pause and Finish): the bar's own quiet button, a
  calculator icon and the word on a wide screen, the icon alone on a phone, 44 px, `aria-expanded` and `aria-controls`; open, it
  has the ink's edge (nothing live about it, so never turquoise).
- **The panel:** a switch in its header, **FAST (Desmos) | TI-30Xa** (a radiogroup — the arrows move and choose); FAST is the
  first pick, and the last pick is remembered on the device (`practice.calc.pick`). Each calculator's iframe is made the first
  time it is picked — `referrerpolicy="no-referrer"`, `title="FAST calculator (Desmos scientific)"` or `"TI-30Xa calculator"`,
  its exact address — and after that closing only hides the panel and switching only hides the other one, so a student's work
  in either stays while the page is open. Each has its own natural size: the FAST one 360 × 560, as on the test; the TI-30Xa
  389 × 636 (the emulator's 315.6 × 600 picture 28 px into its page, with room for a scrollbar). Each is laid out once at that
  size and never sized again: in a short or narrow window, and on a phone, it is drawn smaller whole (a transform), so the
  frame's own window never changes and Desmos never lays itself out again because of the page (15 Nov 2026, below).
- **The header** is one row: the title, the switch and Close (it wraps, the switch under the title and Close, only when the
  panel is too narrow for the row). No link and no way out to a new tab (15 Nov 2026). Offline (`navigator.onLine` false) one
  line under the row says *The calculator needs the internet.*; a frame first opened offline loads again when the device is
  back online. Until a frame has loaded its place pulses quietly; if it has not loaded 12 seconds after its address was set,
  *The calculator didn’t load.* and **Try again**, which makes the frame again at the same address.
- **Wide screens:** a floating window, as the test's own calculator is — dragged by its header, docked at the right side at
  first, never over the top bar, its place remembered on the device (`practice.calc.pos`, from its nearer side) and kept on the
  screen when the window changes size. It floats over the page, as the test's does; a student drags it where it helps.
- **Phones** (≤ 600 px wide or ≤ 460 px tall): a full-height sheet with Close; the page behind it is inert while it is open.
- **Keyboard:** opening on a wide screen puts focus in the calculator, so typing reaches it without a click first (picking a
  calculator by a click does too; by the arrows, focus stays on the switch); on a phone's sheet focus goes to the title. Tab
  goes Close → the switch → the calculator; Escape (in the panel's header, or on the button) closes it and gives focus back to
  the button. The panel and the button are `translate="no"`.
- **Never printed:** the button and the panel are hidden in `@media print` and never show over a print preview or the teacher's
  panels; the worksheets, keys and tests print exactly as before.
- **Embedded, never copied:** each calculator is its author's page in a frame, by its address. No file of either — not the
  emulator's code (GPL-3.0, github.com/AldenMB/calculator_emulator) nor its photo of the calculator, which is Texas Instruments'
  — is in Windmill or a course repository. Under the TI-30Xa the panel credits it in plain text: *TI-30Xa emulator by Alden
  Bradford*.
- **The look:** the ⋯ menu's surface (true dark in dark: a neutral near-black with white words, never navy), the Appearance
  row's switch, DM Sans as the bar. What the calculators draw inside their frames is their own.
- **Checked:** `check/page.js` part N (`check/calc_page.js`), both addresses answered by small stand-in pages (`page.route`): no
  iframe and no request to either host before it is picked, and nothing in the built page that could fetch one; the button
  (44 px, the word on a wide screen, the icon alone on a phone); the FAST frame's exact address, attributes and 360 × 560, asked
  once with no Referer, docked at the right under the bar; the header one row, no link; focus in the calculator and a key typed
  at once reaching it; Tab order; Escape back to the button; the same frame again with what was typed in it; the TI-30Xa made
  only when picked, with its plain credit, both frames kept through switching and neither loaded again, the pick after a
  reload; dragging (never over the bar, remembered across closing and a reload, kept inside a smaller window); the phone's
  sheet at 390 (whole screen, the page inert, focus on the title, Close 44 px back to the button); the offline line under the
  row; print (neither prints, a worksheet's pages the same with the panel open, nothing over a print preview); true dark; a
  lesson set; and the hardening below. On student pages and teacher copies alike.

**15 Nov 2026 — hardened.** Croix: *"Also get rid of open in new tab for the calculators inside of the practice tests and
tests. Harden the calculators to work. They do now, just harden to make sure they do always. The desmos I was having issues
with, it wouldn't respond when I was clicking clear and it only reacted when I clicked the number pad."* Desmos's site cannot
be reached from the build's sandbox, so his report could not be reproduced. Nothing on the page covered the frame; what a
probe of the published Unit 10 did show is that on a Chromebook-height window (1366 × 657) the FAST frame was resized to 454 px
tall, and resized again on every window or bar change, so Desmos laid itself out again under the student. The likeliest cause:
a button that needs a whole click (clear) lost it when the frame was re-laid or had no focus, while the keypad acts on a press.
So every way the page could disturb the frame is gone:
- **No way out:** the *Open in a new tab* link is gone; the TI-30Xa's credit is plain text.
- **One header row** (the title, the switch, Close), about 50 px more for the calculator.
- **The test's own layout, always:** the FAST frame's own window is 360 × 560 from the moment it is made, at every window size
  and on the phone's sheet (scaled to fit, centered, never above 1); a window too small draws it smaller whole.
- **Nothing moves under a click:** `layout()` runs at most once an animation frame and writes a style only when its value
  changes; called 20 times it writes nothing.
- **Focus in the calculator** on opening and on a click of the switch (wide screens).
- **The drag never leaves the frame dead:** the frames lose the pointer (`kcdrag`) only once a drag has moved 3 px, never on a
  plain press, and get it back at the drag's end, a cancel, a lost capture, the window's blur, a hidden page, closing, and the
  next press anywhere in the panel.
- **A calculator that did not load says so:** the loading state, then after 12 seconds *The calculator didn’t load.* and
  **Try again** (offline keeps its own line). `window.KitCalc` is the checks' hook: `layout()`, and `wait`, the 12 seconds.
- **Checked** (part N): the FAST frame's own window 360 × 560 with no `resize` in it at six window sizes and on a phone, drawn
  smaller whole at its own shape (at least 490 px tall at 1366 × 657); a grid of 63 points across the frame all reach it —
  docked, dragged to each corner, 1366 × 657, 560 px tall, after a press on the header that did not move, the phone's sheet,
  the sheet with the pager's drawer open, the unit's keypad showing on a touch screen, after a drag left on and a press in the
  panel; real clicks at its top right and in its lower half reach the stand-in; `layout()` 20 times writes nothing; the stuck
  drags; a calculator that never answers (a route that never replies, the wait shortened through the hook): the loading
  state, the line, Try again asking again and then loading.

## 8 Nov 2026 — the keypad, even and tidy (`ui.js`, `keyset.js`)
Croix, of an A7 Unit 6 lesson set on his phone: *"Can you fix the symbols across everything so that they are even looking not
like stretching across the screen. It's sloppy."* His screenshot: a lesson item's fourteen keys (− / a/b ^ ( ) π × √ = < ≤ ≥ >)
in a row of twelve and a row of two, edge to edge, on a perimeter question. The ruling, for every keypad (practice tests and
lesson sets, student pages and teacher copies):
- **Even rows, never ragged.** `ui.js` puts the keys in as few rows as fit between the box's left edge and its row's right edge,
  and splits them evenly, the longer rows first (14 keys at 390 px in two rows are 7 + 7; 9 are 5 + 4); one row whenever they
  fit, as on a tablet. Each key keeps its fixed size — 44 × 44, a longer label ("× 10^") its own width — and is never stretched
  to fill the width; the block starts where the box starts. A turned phone lays the keys out again.
- **Grouped, in one order:** operations first (− × / a/b ^ √ π), then grouping and relations (( ) = < ≤ ≥ >), 6 px between keys
  and 14 px where the two groups meet in a row. A unit's own key the kit does not know goes at the end of the operations.
- **Only the unit's keys.** A lesson item's box shows the keys any answer of its unit can use: the union over the unit's
  practice-test families (their keys as a student types them, `Unit.keyText`, sets 1–600) and its lesson items from Cadence
  (each typed part's key), worked out by `keyset.js` when the page is built and inlined as `window.KIT_KEYSET`. Decided per
  unit, never per question: a key shown only when a question's answer needs it would give the answer away. A symbol brings its
  family (any of < ≤ ≥ > all four, a fraction bar the fraction template, either parenthesis both), and a key a unit's answers
  might need is kept. So A7 Unit 6's lesson items have √ alone, and M7 Unit 10's keep − / a/b ( ) = < ≤ ≥ >. The practice
  test's own boxes keep the unit's own keys for each kind of answer (16 Oct 2026, "Keypad by kind"), in the new order and rows,
  less any that no answer of the unit uses (`ui.js`: M7 Unit 4's × and /, which none of its answers has; "× 10^" counts as × and
  ^, "xⁿ" as a power; the decimal point is in `KIT_KEYSET` for this, though it is no lesson item's key; a key the list does not
  speak of is kept).
- **Unchanged:** the keypad only on a touch screen, above the box, never covering it or its Check row and never moving it;
  44 px keys that insert at the caret and are not tab stops; the fraction template; the keys' own look, light and dark.
- **Checked:** `check/page.js` part O (`check/keys_page.js`): the unit's keys worked out again on their own (sets 1–1500 and every
  lesson item) and equal to the page's and to a lesson item's keypad; no practice-test key that no answer uses; < ≤ ≥ > wherever
  the unit has an inequality; at 320, 360, 390, 412 and 768 px on a lesson item's box and the practice test's boxes, rows of
  even length, as few as fit, one when they fit, starting at the box and ending inside its row, every key 44 × 44 and the same
  width at every width, the order and the gaps, no sideways scroll; and a lesson item's key typed with its symbols tapped from
  the keypad, ✓ on the first try.
  `check/bank.js` F: the unit's keys on a lesson item, even rows at 390, a key at the caret, and an inequality's sign tapped.

## 14 Nov 2026 — an all-multiple-choice test on paper (`ui.js`, `teacher.js`)
Croix: *"I'd like the retakes that I print up to be all multiple choice."* A teacher copy can print a test with every part
as a choice of four. Paper only; the page a student answers on never offers it.
- **Where:** ⋯ → Print → **Make-up tests, all multiple choice** (1–5 new sets, as Make-up tests), and on a random-test unit
  the bar's **All multiple choice** switch, which makes Print test, Test + key and Key only print the pinned form (Tests A
  and B) that way. The switch is off on every load, and the editor's paper is never changed by it.
- **A typed part** prints a short work space, then A–D two by two: its key and three wrong answers from the unit —
  `Unit.choices(part)` → the wrong answers as the key would show them, the likeliest first. A unit builds them from its
  coach's mistake models, so each wrong choice is what a named slip gives. The kit drops one that reads as the key or as
  another choice, whatever the unit gave; a part left with fewer than three prints as it was written.
- **A number line to graph** prints four graphs two by two: the key, its arrow turned round, its dot changed, and both
  (Croix chose "pick from 4 graphs" over keeping the graphing or leaving those questions off). The kit draws them; a unit
  gives nothing for them.
- **A choice question and a select-all** are untouched.
- **The number line's instruction** reads *"Which graph shows the solution?"* on that paper (Croix, 14 Nov 2026: it must not say
  "Graph the solution" where the student is choosing); a unit may give its own with `view.mcLine(part)`, and a line the teacher
  edited on a pinned form is printed as he wrote it.
- **The right choice's place** comes from the question itself (`mcOrder`: its key and its words, hashed), not from chance,
  so a paper and a key printed a week apart agree.
- **The key** gives the letter and the answer, and says "All multiple choice" beside its set number; the student's sheet
  says neither.
- **A unit without `Unit.choices`** is not offered it. The unit's own check must show three wrong answers for every typed
  part over thousands of sets, none the answer (A7 Unit 6 and M7 Unit 10: `mc_check.js`).
- **Checked** by `check/mc_page.js` (page.js part P, teacher copies): every part of three forms is a choice; each key
  letter's choice is the answer of that form's own set, worked out again from the set number; the other three are the
  unit's own wrong answers (a line: the three other graphs); the same set prints the same paper twice; a plain make-up is
  untouched; the bar's switch on and off. page.js also refuses the new menu, and a forged request, on a student page.

## 14 Nov 2026 — the test's directions
Croix's wording revisions to the M7 Unit 10 test, *"General Test Directions — Replace with"*: every printed test (`teacher_gen.py`
`SHOW_WORK`, the teacher copy's `notes`) opens with **"Show your work for problems that require calculations. Each numbered
question or lettered part is worth 1 point."** (it was "Show your work. One point for each lettered part."), and a two-period
test only adds, after it, **"You will have two class periods to complete this test. Stop working when the first class period
ends. You will continue where you left off during the next class period."** (`TWO_DAY_LINE`, `two_day`; it was "This assessment
runs over two class periods. Stop when the period ends; you will continue from where you stopped."). A one-period test (every
A7 test, ruling 51) prints the first paragraph only. `teacher.js` now prints the scoring line first and the two-period line
after it, as `ui.js` already did. A unit whose `notesPrint` carries these lines must carry the new words, or both wordings print:
every course's teacher copies regenerate `test.js` (`gen_test.py`) after this kit is vendored.

## 14 Nov 2026 — a section's name stays with its first question on paper
Croix, of "The Pythagorean Theorem" printed as the last line of a page with its questions over the page: *"The tests are
littered with that and I hate it."* On every printed test, make-up and worksheet the section's name and its first question
are one block (`.pkeep`, `break-inside: avoid`), so the name goes to the next page with the question. A wrapper, not only
`break-after: avoid` on the heading, because not every browser honors that. `check/page.js` checks the block on every form.

## 14 Nov 2026 — set numbers, valid and accurate (`ui.js`, `teacher.js`, `check/lock.js`, `check/set_page.js`)
Croix: *"ensure all the test codes are valid and accurate. Harden that system across the whole project"* — asked which codes,
he chose the set numbers on the keys, which reopen a test's exact questions and answers. The audit that day: every published
teacher copy's make-ups (A7 Units 3–6, M7 Units 4, 9, 10), each key's number opened on the teacher copy and on the student
page — the same questions and answers every time. What was loose, and is now held:
- **A check code on every key.** After the set number: the unit's version and five characters (no 0, O, 1 or I) worked out
  from the unit, its `contentVersion` and every question and answer of that paper — "Set 4821 · Whole test · version 4 ·
  check K7Q2F". A teacher copy shows the open set's code at the foot of the ⋯ menu ("Set 4821 · version 4 · check K7Q2F"). The code is its own piece and is never translated (A7 Units 3–4 and M7 Unit 4 keep Português). The same code
  means the same questions and answers. A key whose code is not its set's today was printed before the unit was rebuilt
  (a version bump changes every code), or from a form that was changed.
- **A changed form says how.** A pinned form (Tests A and B) names, on its key, each question drawn from another set with
  that set, each one edited, and each one left off: "· 2 questions changed (Q3 from set 911; Q7 edited) · left off: U6·12".
  A make-up that leaves out a disapproved kind says how many it left out.
- **A number that is not a set says so.** A link like `#set-0`, `#set-123456` or `#set-12x` used to open the last set, or
  another, with no word; now the page says the link is not a set and which set this is. The set box takes 1 to 99999 in
  digits only — "48.5" used to open set 48 and "4.8e3" set 4800.
- **The lock holds 600 sets,** not 300: 1–300 and 300 spread from 301 to 99999 (a make-up's set is any number up to 99999),
  and each of four sets is made twice and must be the same. A lock from before is checked on its 300, then widened.
- **Every device makes the same set:** the page check holds a real browser to the lock's 600.
- **Checked** by `check/set_page.js` (page.js part Q, every page): the lock in the browser; bad links and numbers; each
  key's code worked out again in Node; on a teacher copy three make-ups reopened by their numbers (questions, answers, code)
  and a pinned form's left-off and other-set notes.
What a set number still cannot do, and the key now shows instead: reopen a paper printed from an older version of the unit
(the code differs), or a form with changed questions (named on the key).

## 14 Nov 2026 — one question at a time, as on the FAST (`pager.js`, `pager.css`)
Croix: *"Can you change my practice tests to be same style that the fast practice on my page is. So one question per page in the
same style as the actual fast test."* He chose the lesson sets too. So **every practice page — the whole practice test, a section,
My misses and every lesson set — shows one question at a time**, in the released-test page's look and flow (mrshaffer.org
`/a7/practice/fast-2025/`; the site's `released/kit/fast.js` and `fast.css`):
- **The question's number** over it ("QUESTION 4 OF 16", the eyebrow's teal capitals; the bar's "Question 4 of 16" and its line
  follow it), with **Flag for review** beside it (a quiet pill; pressed, the ink's edge and a filled flag). The section's name and
  count, the question's ID and everything in its card are as before.
- **Back and Next** under it (Next the navy primary). Next on the last question is **Finish**: it asks in the bar, as the bar's
  Finish does. Each one puts the focus on the question's number, and brings it under the bar when it was out of sight.
- **The map** under the sheet: a button per question, navy when answered (every part), a flag in the corner when flagged, a
  turquoise ring on the one on the screen, each labelled ("Question 2, answered, flagged"). On a phone (≤ 600 px) it is a
  drawer, one line until opened — "Questions: 5 of 16 answered, 1 flagged".
- **Check as I go** marks on the question's own screen, as before; **Like the real test** says nothing until Finish.
- **A start, then the question alone** (Croix, 14 Nov 2026: "Yeah let's build it!"): the page's header — the title, the
  practice chip, the unit's typing tip, how to practice and the ⋯ menu — shows once, on a start screen with **Start** (**Keep
  going** and "Answered so far: 3 of 17" when the set has answers). Then each screen is the question card: how to practice and
  the ⋯ menu sit at the top of the map card under it, and the typing tip is also at the top of the ⋯ menu. A lesson link opens
  its first question past the start; a set opened from inside the page (Try a new set, Practice my misses) opens question 1.
- **One readout, no section totals on a question's screen:** the question's number on its card and the map's count; the bar
  keeps its score line and thin progress line, not "Question 4 of 16" too. The section's name stays over the question; its
  total ("14 points") is hidden there, as each question says its own "1 pt". Print and the summary are unchanged.
- **One way forward** (Croix, 14 Nov 2026: "I don't want sloppy work"): the coach's Next ↓ after a right answer and its Move on
  after a miss are not shown with the pager — its Next does what they did (the next question not right yet, the focus in its
  box) and takes the focus after a right answer; otherwise it opens the next question. The end panel's "Not right yet" links
  open their question. The bar's "Question 4 of 16" is hidden on the summary, where no question is on the screen.
- **Finish** gives the score: the end panel, as before, and under it every question, with no heading over the list (15 Nov
  2026) — ✓ Right, ✗ Not right (or
  "1 of 2 right"), – Blank, with its section and ID. A tap opens the question to review (its verdict beside its number, the end
  panel out of the way); **Score summary** goes back. A finished set reopens on its summary.
- **Saved:** the question on the screen and the flags are kept in the set's own record (`S.pg`), so a reload or a return opens
  the same question with its flags; a new set, Start over and a mode switch open question 1, and so does a lesson link
  (`#lesson-6.05`), which is always a new set. A second tab on the same set keeps its own question and shares the flags.
- **Print is unchanged:** only the screen pages (`@media screen`); on paper every question and section prints as before and none
  of the pager does, and the print previews and the teacher copy's own views (Approve questions, Tests A and B) are untouched.
- **Português:** the pager's words are in `lang/pt-BR.js`; a question's Right, Not right or Blank stays in English, as its ✓ or ✗
  says it.
- **Its own module:** `pager.js` (loaded before `ui.js`) and `pager.css` (after `kit.css`). `ui.js` keeps everything it did and
  has three hooks: it hands `Kit.Pager(api)` a few of its functions once, at its end; `paintAll` tells the pager the sheet was
  painted; `paintProgress` asks it which question is on the screen.
- **Checked:** `check/page.js` part R (`check/pager_page.js`), on student pages and teacher copies: one question and one section on
  the screen; the number, the bar, Back, Next, the map's buttons and labels, focus on the number; Flag for review; the
  question, answers and flags after a reload; Next ↓ and Move on opening their question with the focus in its box; every key
  typed through the pager on set 4821, Next to the last question, Finish there: every point, the summary with every question
  Right, one reviewed and back, and the summary again after a reload; Like the real test silent before Finish, then Not right
  and Blank; a lesson link opening its first question, its question and flag after a reload, its summary and a review; at
  390 × 844 every question of a test and of a lesson set with no sideways scroll and no figure past the edge, the map a drawer,
  44 px targets; print (every question and section, none of the pager), a print preview and a teacher's view hiding the map;
  and Português for the pager's words. **Parts A–Q check what they always have with every question on one screen:** the
  checks' switch, `window.KIT_PAGER_OFF`, set in every browser context before a page loads by `check/page.js` and
  `check/bank.js` (nothing on a page sets it), leaves the page exactly as it was before the pager.

## 14 Nov 2026 — every choice of a question in one type (`check/mctype.js`)
M7 Unit 10 question 6 set "m > −16.5" as plain text beside "m > −4/3" typeset. A choice that is only math and carries math
markup (a variable, a fraction, a power, a root) is one math span, which tex.js sets in KaTeX, and the math-only choices of a
question are all math spans or none; a sentence may carry math inside it. The cause was the unit's content (M7 Unit 10
`unit.js` `view.opt`, family mcFrac); `check/mctype.js` (page.js part S) holds every unit to it over sets 1–300.

## 14 Nov 2026 — the help standard (`explain.js`, `explain.css`, `HELP_STANDARD.md`, `check/help.js`, `check/help_page.js`)
Croix, 14 Nov: "I want this helper to be absolutely phenomenal." The standard every hint, worked line, walkthrough step and coach
line meets is **`HELP_STANDARD.md`**. The kit carries what it needs as a module of its own, so `ui.js` and `kit.css` are untouched:
- **`explain.js`** (`Kit.X`, loaded after `bilingual.js`, before the unit's scripts; pure, so Node checks use it): a unit's glossary
  (`gloss`), `[[id]]` terms in a help string (`teach`: every one tappable, its definition shown only on a tap — Croix, 14 Nov 2026, after seeing it
  live: "Don't spell it out first"; since 27 Nov 2026 a tap opens the term's card, below), three signal colors with their own line styles (`c`), and the pictures — a balance
  (`balance`, chips two to a row), a tape diagram (`tape`), opposites on a number line (`mirror`), a right triangle (`rightTri`), two
  similar triangles with corresponding sides matched (`simPair`), and `big` for a unit's own figure. Each is drawn on a 280-unit
  canvas at the full width of its line, so a label reads at 13 px or more on a 390 px phone (the 14 Nov review: "the pictures are
  too small").
- **`explain.css`**: the terms, the colors (light and dark), the figures, and the units' own pictures inside the help at full width.
- A unit opts in with **`help.js`** (before `coach.js`); `run.py` then runs **`check/help.js`** (300 sets: every required term
  named in Hint 1 as a tappable term with its definition, no `[[token]]` left, every property or theorem move with its Why:, every picture family with a picture,
  caption and screen-reader sentence, Hint 1 at most three sentences of at most 25 words) and, after `page.js`,
  **`check/help_page.js`** (390 px, light and dark: every help picture at least 85% of its line's width, every label at least
  12.5 px, contrast at least 4.5:1).
- First met by M7 Unit 10 and A7 Unit 6. Other units are unchanged until they write a `help.js`; vendoring this kit into them is
  harmless (the module loads, nothing calls it).

## 15 Nov 2026 — the words pass (`ui.js`, `pager.js`, `teacher.js`, `lang/pt-BR.js`, `check/page.js`)

Croix, 15 Nov 2026, after circling notes on the site's pages for three days: *"Can you see the pattern in the text I am
asking you to remove. They are what I consider ai mannerisms that make a project feel like ai. The over explaining, the odd
phrasing, etc."* — and of the list that pass left for him, the unit practice pages among them: *"Fix them all."* The rule is
in Windmill's HANDOFF ("Words on a page") and the site's README: a row is its name and a button is its verb; no note on how
to use the screen, no choice said back, no count nobody asked for. What the kit's own words lost (the units' questions,
feedback, hints and help are the units' and were not touched):

- **The bar** says nothing before the first check (it said "18 parts to answer"), and in *Like the real test* "3 of 18
  answered" (no "marked when you finish"). The button is **Finish** in both modes (it was "Finish & mark").
- **The start sheet** has no chip on the whole test (it said "Whole practice test"; a section, My misses and a lesson keep
  theirs), and a lesson's line is "8 questions" (no "today's practice").
- **The end panel** is headed "Set 4821" (the practice choice only when it is not the whole test; the mode is not said back),
  the score is "9 / 36 points" and the time "time"; "Last time: 12 / 36" for "Since last time: up — … then, … today."; the note
  under "Not right yet" (what Hint and Try a similar one do) is gone. The list under it has no heading and no note ("Every
  question", "Tap a question to review it.").
- **Asking:** "Leave this set? It stays saved." · "12 of 18 still blank. Finish anyway?" / "Finish and see your score?" ·
  "Switching clears your answers." · "Switch to “…”? This set stays saved." · "Start a new set? This one stays saved." ·
  "Clear your answers and start over?" · the notice "This set was updated, so it starts over." · "No misses yet. Finish a set
  first."
- **Names:** What to practice says "My misses" (it was "My misses, with new numbers"); a right answer first checked at Finish
  says "✓ Correct"; the chip's label for a screen reader is "Practicing: …".
- **Print:** the preview's bar has Print and Close and no line under them (student page and teacher copy); the results sheet
  says "points" and "time". The printed results still name the mode: on paper it is the teacher's to read.
- **Kept on purpose:** the two streak lines, the first-try and effort lines, the skill chips and the table, "One on your own
  earns the point.", the map's three-word legend, and every message a student needs in order to go on.

`lang/pt-BR.js` has the same words as they now are, and the keys of the lines that went are gone (M7 Unit 4's own
`bi_check.js`, the one unit check that wrote a kit sentence out, says "This set stays saved." since the same evening).
`check/page.js` part K fails a built page that still holds any of the old lines (its `WORDS` list, read in the page with its
comments taken out), holds the whole test to no chip and a lesson's line to its count; the "Last time" check reads the new
line. A unit's page changes when it is next built on this kit; no question, key
or set number moves, and `contentVersion` stays.

## 15 Nov 2026 — scratch paper (`scratch.js`, `scratch.css`)

Croix, 15 Nov 2026: *"add a scratch notes to the practice and fast practice as well as a scratch grid."* Asked what the grid
should be, he chose **graph paper to plot on**: a click drops a point, points join into lines, things can be erased, and a
Chromebook's trackpad is enough. The FAST gives a typed notepad per question, so the notes are typed and kept per question;
students never handwrite on a computer (his ruling), so nothing here is freehand. The same two files, byte for byte, are on the
site's FAST pages (`mrshaffer-site` `released/kit/`), so `scratch.css` uses only the tokens both pages define.
- **The button** (`#bScratch`, written by `build.py` right after the Calculator): the Calculator's look (`class="calcb scrb"`),
  a pencil and *Scratch paper*, the icon alone at ≤ 480 px, 44 px, `aria-expanded`, `aria-controls`, `translate="no"`. Hidden
  when no question is on the screen (the start, the score summary, a print preview, a teacher's view). On a question with notes
  or anything on its grid it carries a small teal dot, and its label is "Scratch paper, used on this question".
- **The panel:** *Scratch paper*, the question's number as a teal-caps chip ("QUESTION 4"), Close; under them **Notes | Grid**
  (a radiogroup; the last pick remembered, `practice.scratch.tab`). It always shows the question on the screen: when the
  question changes it saves and shows the new one's; when no question is on the screen it closes.
- **Wide screens:** a floating window like the calculator's, docked at the **left** under the bar at first (the calculator docks
  right), dragged by its header, never over the bar, its place remembered (`practice.scratch.pos`) and kept on the screen when
  the window changes size; with both open, the one pressed last is on top. **Phones** (≤ 600 px wide or ≤ 460 px tall): a
  bottom sheet, not modal; the page gets bottom padding as tall as the sheet (screen only), so the question scrolls clear.
- **Notes:** one textarea (Lexend 16 px, no spellcheck, 2,000 characters), no placeholder. **Clear**, then **Undo** until the next
  edit or question.
- **Grid:** 20 × 20 squares, **four quadrants** (−10 to 10) or the **first** (0 to 20); **Scale 1 · 2 · 5 · 10** is what one
  square is worth (the numbers and the readout change; what is plotted stays on the paper); both kept per question. Gridlines,
  axes with arrowheads, "x" and "y", numbers every 2 squares — all under what is plotted. **Point · Segment · Line · Erase**,
  every end on an intersection: a segment by two clicks or a drag (a dashed preview after the first end); a line runs to the
  paper's edges with an arrowhead at each end and shows its two points; Erase takes the nearest thing within about 10 px (a
  point before a line), shown dashed first. A turquoise ring marks the intersection under the pointer, and the readout says it,
  `(3, −2)`. **Undo** (adds, erases, clears; per question, for the visit) and **Clear**. At most 200 things. Nothing on it
  computes anything: no slope, no equation, no length.
- **Keyboard:** the graph is one tab stop (`role="application"`); the arrows move a cursor a square (Shift: five), Enter or Space
  plots with the tool, Backspace or Delete erases at the cursor, Escape first cancels a half-drawn segment or line and then
  closes. A polite live region says where the cursor is and lists what is on the paper after each change.
- **Words:** only Scratch paper, Question N, Close, Notes, Grid, Point, Segment, Line, Erase, Scale, Undo, Clear, and labels for
  a screen reader. No instructions, captions or empty-state text.
- **Saved on the device:** `practice.scratch.v1.<set>` → `{t, q: {"<q>": {n, g: {v: [4 or 1, scale], o: [["p",x,y],
  ["s",x1,y1,x2,y2], ["l",x1,y1,x2,y2]]}}}}`, in squares from the paper's lower left. Saved 300 ms after typing, on blur, close,
  a question change and `pagehide`; each write reads the entry again and replaces only its question (a second tab keeps the
  other's), and a `storage` event redraws when focus is not in the panel. The 30 sets used last are kept; a full storage
  prunes and tries once more. Storage refused: it all works for the visit. Never sent anywhere; the module makes no request.
- **Never printed** (`@media print`), never over a print preview or a teacher's view (`body.printing`, `body.tview`).
- **Its own module:** `scratch.js` (before `ui.js`) defines `Kit.Scratch(host)`; `scratch.css` comes after `explain.css`. The
  page hands it `where()` (null, or `{set, q, label}`) and `set()` (the set's storage name, for a reset with no question on the
  screen), calls `at()` when the question may have changed and `reset()` when the set starts over. `ui.js`: created once at its
  end (`set` is the set's own record name, `q` the card's `data-q`, the question the bar's line names with the checks' switch);
  `paintProgress` calls `at()`; Start over, a mode switch that clears and the "this set was updated" restart call `reset()`. A
  new set number has its own name and starts empty. A body class change (a print preview, a teacher's view) also calls `at()`.
- **Checked:** `check/page.js` part W (`check/scratch_page.js`), on student pages and teacher copies: the button (after the
  Calculator, 44 px, the word wide and the icon on a phone, hidden on the start and the summary, the dot); open, docked left
  under the bar, focus in the notes, Escape back to the button, Tab order; notes per question across Next and Back and a reload,
  Clear and Undo; the grid by mouse (a point, a segment by two clicks and by a drag, a line to the edges, the ring and readout,
  erase with its dashed preview, Undo, Clear and Undo, both views, Scale 5's numbers and readout, kept after a reload, another
  question's own grid) and by keyboard (the arrows, Shift, Enter, Space, Escape cancelling first, Delete, the live region);
  Start over and a mode switch empty the set, a new set starts empty; the 30-set pruning; a second tab; dragging (never over
  the bar, remembered, kept inside a smaller window, on top of the calculator when pressed last); the phone's sheet at 390 × 844
  (focus on the title, 44 px targets, no sideways scroll, the question scrolls clear, Next usable behind it); true dark and
  forced light; print (none of it, the same pages with the panel open), nothing over a print preview or a teacher's view; the
  panel's words exactly its list; every question on one screen (the checks' switch) naming the bar's question; storage
  refused; no request off the page.

**The page makes room for a docked panel (15 Nov 2026, the coordinator's ruling on a panel covering Back).** A panel must not
sit on the question. On a wide screen a panel within 24 px of the window's left or right edge (its first place, or dragged
back there) reports how far it reaches to `window.KitDock` — the same few lines at the top of `calc.js` and `scratch.js`,
defined by whichever loads first. The registry sets `--dockL` and `--dockR` on `<html>` (the reach plus a 12 px gap, less the
body's own 16 px) and the classes `kdock` (one side) and `kdock2` (both); if under 520 px would be left between the panels it
reserves nothing and they float, as before. The rules are in `kit.css`'s calculator block (so the site's `calc.css` has them):
the body's sides grow, so the sheet and the map card center in what is left and narrow if they must; the bar stays full-bleed
and its row centers with them, so its buttons end where the sheet ends; with both docked the Calculator and Scratch paper
buttons are their icons. Screen only; never under a print preview or a teacher's view; nothing on a phone; no animation.
Opening, closing, dragging and a resize update it; the calculator's frame is never re-laid by it. At 1366 × 657: scratch paper
docks left and the sheet keeps 736 px; the calculator docks right; both leave a sheet of about 517 px. At 1280 × 800 both float
(under 520 px would be left). At 1024 × 700 one panel still docks (604 px is left), the sheet narrowing to 576 px.
**Checked:** `check/dock.js`, run by part N (the calculator) and part W (scratch paper, and both): at 1366 × 657 Back, Next,
Flag for review, Check and the first answer not under a panel, the bar's buttons ending at the sheet's edge, no sideways
scroll, both leaving 460–600 px; 1280 × 800 reserving nothing; dragged away and closed reserving nothing; a print preview, a
teacher's view and print reserving nothing.

## Files
| Kit (`practice/kit/`) | |
|---|---|
| `core.js` | `slot(unit, seed, slotName)`, `draw(unit, seed, slot, build, ok)`, `fnv1a`, `hint.mul/div/add/sub/sq` (one smaller step of arithmetic, never the final answer), and `Ans` (the answer normaliser: `parse`, `canon`, `form`, `equiv`) |
| `nline.js` | the number-line graph a student builds (kind `nline`): the line, the widget, judging, paper; pure, so a unit's Node checks use it |
| `cgraph.js` | the circle graph a student builds (kind `cgraph`, 15 Nov 2026, below): the marked circle, the widget, the edits, judging, the key, paper, the four graphs; pure, so a unit's Node checks use it |
| `lgraph.js` | a line the student graphs on a coordinate grid (kind `lgraph`, 27 Nov 2026, below): the grid, the widget, the edits, judging, the key, paper, the four lines; exact arithmetic (BigInt rationals); pure, so a unit's Node checks use it |
| `ui.js` | the whole page: sets, scopes, the coach card, Hint, Show me how, Try another, scoring, the clock, saved state, focus, keypad |
| `judge.js` | the judge, one source for the page and the site (15 Nov 2026, below): a part's boxes, blank, can't read, the unit's judge, equivalent forms, what Finish makes of a part on Like the real test; `Kit.Judge({U, V, K, NL, CG, LG})`, pure, the context passed in (no `LG` under Node: the kit's own `lgraph.js`) |
| `pack.js` | a part as text and back, BigInt kept exact; refuses what is not data (a function, a class's object), saying where (15 Nov 2026, below) |
| `exam/server.js` | the site's side of a test: `read`, `grade` (n parts a call), `summary`; Node and the site's Worker, no DOM (15 Nov 2026, below) |
| `exam/seal.js` | the lock on a test's record, both ends in one file: the site's `seal`, Tally's `open`, the code, the keys, the four-word check; Web Crypto only (16 Nov 2026, below) |
| `exam_pool.js` | the test's pool, in a teacher copy at `#exam-pool`: n tests drawn for the cockpit, each `{seed, pub, priv, fams}`, proved by `exam/server.js` before it goes (15 Nov 2026, below); teacher builds only, with `pack.js` and `exam/server.js` |
| `exam_unit.js` | the stub unit the test page runs on: the test's skeleton and the recorded view, no judge, solution, walk or key (15 Nov 2026, below) |
| `exam.js`, `exam.css` | the test on the student's device: the start, the site's routes, the clock, Grading…, the results, Turn in (15 Nov 2026, below) |
| `trace.js` | the test's log: everything the test page can see, in the pinned shape, kept on the device as it grows, sent at Finish, removed after the seal (16 Nov 2026, below); test page only |
| `proctor.js` | the test's proctor: full screen at Start, each leaving counted and covered, Back to the test, the site's rule (count, lock, end), no copying or printing the sheet (16 Nov 2026, below); test page only |
| `exam_show.js`, `exam_show.css` | the test as drawn: a teacher copy at `#test=<payload>` shows the questions a student was drawn, proved by the seed, with each part's answer, verdict and key (16 Nov 2026, below); teacher builds only, hashed for a teacher copy only |
| `exam_lesson.js` | a test on one lesson: the 8 items of a lesson's practice set as a pure function of the scope and a seed, drawn and proved by the pool for the cockpit (`lessonDraw`), `Kit.ExamLesson` (16 Nov 2026, below); teacher builds only, hashed for a teacher copy only; under Node for `build_exam.py` |
| `check/exam_show_page.js` | the test as drawn, checked: run by `run.py` for a teacher copy | and a lesson test's |
| `exam_link.js` | a student page on the site: Test on its start screen while the unit's test is open (15 Nov 2026, below) |
| `exam/build_exam.py` | `python3 kit/exam/build_exam.py <unit>`: the test page and the site's bundle, gated on `check/pack.js`, checked by `check/exam_page.js` (15 Nov 2026, below); the bundle's start-up held to 60 ms of CPU by `check/exam_startup.js` (28 Nov 2026) |
| `check/exam_startup.js` | a test bundle's start-up in a fresh Node — its load and the judging of its sample, in CPU time — refused past 60 ms, each file's own load named (28 Nov 2026, ruling 53) |
| `kit.css` | the sheet: light and dark mode (the site's palette), 44px tap targets, print |
| `vendor/fonts/` | Lexend, DM Sans, DM Serif Display as small woff2 (SIL OFL), inlined by `build.py`; `make_fonts.py` cuts them |
| `build.py` | `python3 kit/build.py <unit>` writes `<file>` (the claude.ai artifact body) and `preview.html` plus `<download>` (a complete page for Google Sites or Netlify Drop). It refuses to build unless the checks passed on these exact sources. |
| `check/run.py` | `python3 kit/check/run.py <unit>`: the unit's own checks, then the lock, then the browser checks. If all pass it writes `CHECKED` and builds. |
| `check/hints.js` | the kit's own arithmetic hints (`core.js` `hint.div`, and `hint.mul` by 0.5) never state their answer: 400,000 divisions read for "= the answer" (25 Oct 2026 — "45 ÷ 3: Start with 3 × 10 = 30; 45 − 30 = 15 is left", and 15 is the answer). `run.py` runs it first |
| `check/norm.js` | the answer normaliser's cases (≥ 60; the ones that must not be equivalent too). `run.py` runs it second |
| `check/lock.js` | set stability (see above) |
| `check/variety.js` | the variety floor (ruling 49): over set numbers 1–20000 every question part comes in at least `floor` versions (unit.json `"variety"`; default 100; `--all` counts all 99,999; `--list` prints every part). A version is the question's numbers and symbols as the page shows them, words left out: a new name, object or letter, or the same choices shuffled, is not a new version. A part that cannot be wider is allowed there, with its reason |
| `approvals.js` | which kinds of question and lesson items are disapproved, from the site (8 Nov 2026, above); was 7 Nov's `edits.js` |
| `calc.js` | the Calculator in the top bar: the FAST (Desmos) and TI-30Xa panel, each calculator's frame made only when a student picks it (8 Nov 2026, above) |
| `keyset.js` | a unit's keys — the keypad keys any of its answers can use — for its lesson items, run by `build.py` under Node (8 Nov 2026, above) |
| `teacher.js`, `teacher.css` | the teacher copy: the bar, the real test's paper, Tests A and B, Approve questions (8 Nov 2026, above); `teacher.css` is in teacher builds only |
| `check/approve_page.js`, `check/tests_page.js` | page.js parts L (approvals) and M (Tests A and B), against a mocked site |
| `check/set_page.js` | page.js part Q (set numbers valid and accurate, 14 Nov 2026, above), on every page |
| `check/mc_page.js` | page.js part P (an all-multiple-choice test, 14 Nov 2026, above), on a teacher copy of a unit with `Unit.choices` |
| `explain.js`, `explain.css`, `HELP_STANDARD.md` | the help's terms and pictures, and the standard the help meets (14 Nov 2026, above); the card a term opens (27 Nov 2026, below) |
| `check/help.js`, `check/help_page.js` | the help standard, in Node over 300 sets and in a browser at 390 px, light and dark (a unit with `help.js`); the cards, in Node and in a browser at 360, 390 and 1280 (27 Nov 2026, below) |
| `pager.js`, `pager.css` | one question at a time, as on the FAST: the number, Flag for review, Back and Next, the map, the summary after Finish (14 Nov 2026, above) |
| `check/pager_page.js` | page.js part R (one question at a time, 14 Nov 2026, above), on every page, without the checks' switch that parts A–Q use |
| `scratch.js`, `scratch.css` | scratch paper: Notes and graph paper to plot on, per question, in a panel from the top bar (15 Nov 2026, above); the same two files on the site's FAST pages |
| `check/scratch_page.js` | page.js part W (scratch paper, 15 Nov 2026, above), on every page |
| `check/dock.js` | the room the page makes for a docked panel (15 Nov 2026, above), run by parts N and W |
| `check/calc_page.js`, `check/keys_page.js` | page.js parts N (the calculators, against stand-ins for both addresses) and O (the keypad: the unit's keys, even rows at five widths, typing through it) |
| `bank.js` | a lesson's practice from Cadence: the bank's practice choices, sets, items, judging and help (above) |
| `check/bank.js` | a unit's lesson bank: schema, map against the plan, every item drawn light and dark, 30 answered through the page, the keypad's = < ≤ ≥ > on a touch screen ("c<-16.5" with its sign tapped, ✓) |
| `check/walk.js`, `check/times.js` | a walkthrough's options shuffled by the question; no × for multiplication, the kit's words and the unit's (15 Nov 2026, below). `run.py` runs both on every student page |
| `check/boxes.js`, `check/boxes_page.js`, `check/order_page.js` | typing into a part's boxes for every page check; page.js part T (several boxes in one part) and part U (a walkthrough's order in the browser, no × on the sheet or any paper), 15 Nov 2026 |
| `check/cgraph.js`, `check/cgraph_page.js` | answering a circle graph through the page for every page check (the keyboard, as a student without a mouse does); page.js part V (a circle graph the student builds), 15 Nov 2026 |
| `check/lgraph.js`, `check/lgraph_page.js` | answering a line on a grid through the page for every page check (the keyboard: Home, the arrows, Space); page.js part Y (a line the student graphs), 27 Nov 2026 |
| `check/pack.js` | every part judges the same after `unpack(pack())`, over 60 sets; not one of `run.py`'s steps (it will gate the test page) |
| `check/exam_server.js` | the site's verdicts and score are the page's on Like the real test, 30 sets, through the page in Chromium; `read` against the page's "can't read" and preview; the CPU time of a grade call and a read |
| `check/exam_site.js` | a stand-in for the site's test routes, in memory, on `exam/server.js`: the reference the site is built from (its routes written at its top); not for production |
| `check/seal.js` | the lock holds: round trips, every byte of a locked record changed, the wrong keys, a record a student made, the four words, and `check/seal_vector.json` (a record locked on 16 Nov 2026) still opens; no unit, no browser; `tools/check.sh` runs it |
| `check/exam_page.js` | the test page in Chromium against the stand-in: the pool through a cockpit, the same sheet on 12 tests, nothing to steal, a whole test, a phone in dark, the words; run by `exam/build_exam.py` |
| `check/exam_link_page.js` | page.js part X: the practice page's Test link on the site; the teacher copy at `#exam-pool` |
| `check/page.js` | **in a real browser** (Playwright): every key typed on 3 sets scores N / N; then the flows: Cancel, re-checking the same answer, focus after Hint / Show me how / Try another / Next / Close, Show this step, Finish marking typed-but-unchecked answers, test mode, tap targets, the keypad not being a tab stop, bad links |

| A unit (`practice/u4/`, …) | |
|---|---|
| `unit.json` | title, the artifact file name, the download name, CSS, scripts (in load order, `unit.js` last), and the check commands |
| `engine.js` | exact arithmetic, the answer reader, `generate(seed)`. Each question is drawn with `KIT.draw(UNIT_ID, seed, 'qN', build, ok)`, where ok checks the test forms and the clean rule. |
| `coach.js` | per kind of question: mistake models, rule, worked solution, walkthrough steps; `feedback(part, typed, ctx)`; `clean(item)` registered with `E.setClean` |
| pictures | A7 `visual.js` (counting tiles, the ladder, the decimal hop); M7 `fig.js` (figures drawn to scale; every label checked against its segment) |
| `unit.js` | **the unit interface** (below) |
| checks | the unit's own exhaustive checks plus an independent sympy oracle (A7: test_engine, coach_check, steps_check, verify, verify_coach; M7: m7_check, verify_m7) |
| `sets.lock.json` | written by `check/lock.js` |

## The unit interface (`window.Unit`, `module.exports` under Node)
```
id, contentVersion, legacy: [old storage prefixes, migrated once],
title, eyebrow, h1, notes: [html],
keypad: [{label, say, ins(kind) → text, kinds?, set?}],   // kinds: the box kinds a key shows for; set: true writes its text over the box's
                                                // whole value (a Yes or No key: "yes", whatever was there; 27 Nov 2026)
generate(seed) → {sections: [{title, items}]}
   item: {type: 'parts' | 'solo' | 'mc' | 'multi', stem, fig?, parts | part | opts+correct}
   part: {label, kind ('mc' for a lettered multiple choice; 'nline' a number line to graph; 'cgraph' a circle graph to draw; 'lgraph' a
          line to graph on a grid), fam, prm, …}
   a cgraph part: {kind: 'cgraph', circle: {step: 10}, graph: [{name, deg}, …], title?}   // 2–6 categories, each deg a positive
                                                                       // multiple of step, 360 in all (Kit.CG.check(part) says what is wrong)
   an lgraph part: {kind: 'lgraph', grid: {x: [lo, hi], y: [lo, hi], xs, ys, xn, yn, xname, yname}, line: {m, b}, domain?: [x0, x1], title?}
                                                                       // m and b exact strings ('-3/4', '1.5', '2'); two or more of the
                                                                       // key's points on grid intersections inside the window (and the
                                                                       // domain); a story's window from the origin (Kit.LG.check(part))
key(partOrItem) → string                      // what makes two questions the same
view: {stem(item), figure(item), line(part), pre(part), unit(part), placeholder(part), opt(x, k), why?(x, k), key(part), form?(part),
       boxes?(part), start(x, type), ex(x, ast, type), got(step), picture(x, type), pretty(text, kind)}
   boxes?(part) → [{pre, unit, say, placeholder, imode, kind, form}]   // two or more: several boxes in one part (15 Nov 2026);
                                                                       // fewer (or none): the one box, exactly as before
judge: {text(part, typed, ctx), mc(item, k), multi(item, ks, tries)} → {v: right|form|wrong|unread|blank, what: [html], rule, step}
   typed: a string — or, for a part with boxes, one string per box, in order (never all blank, never one blank: the kit says so)
   ctx = {prev: the student's part (a) answer, prevPart, prevOk (is part (a) right yet), extra (a fresh "Try another", with no
          part (a) of its own), aShown, mode}
   part.imode: an inputmode for the phone's keyboard ('decimal' for a box that never needs a space, a slash or a minus)
judge.nline?(part, which, graph, ctx) → html     // which: 'boundary' | 'dot' | 'arrow' — the one thing off, in the unit's words (else the kit's)
judge.cgraph?(part, which, answer, ctx) → html   // which: 'size' | 'names' — the one thing off; answer: [{name, deg}] clockwise from 0°
                                                 // (else the kit's two lines); '' falls back to the kit's line
judge.lgraph?(part, which, answer, ctx) → html   // which: 'points' | 'start' | 'slope' | 'domain' — the one thing off, in that order;
                                                 // answer: [[x, y], …] the points placed, exact strings, in order (2 or 3); '' falls
                                                 // back to the kit's line for which
rungs?(x, type, ctx) → {notice, first, steps}   // the help ladder's three rungs, any of them (else derived)
view.mcLine?(part) → html                      // a graph's instruction on an all-multiple-choice paper (default "Which graph shows the solution?";
                                                // a circle graph's "Which graph shows the data?"; a line on a grid's "Which graph shows the line?")
choices?(part) → [html]                        // a typed part's wrong answers as its key would show them, the likeliest first, three
                                                // or more: an all-multiple-choice paper (14 Nov 2026); never the answer. A cgraph part:
                                                // wrong GRAPHS in the part's own shape ([{name, deg}] lists, each a named mistake),
                                                // the likeliest first; the kit adds its own after them (15 Nov 2026). An lgraph part:
                                                // wrong LINES [{m, b, domain?}] (exact strings; a choice keeps the part's domain unless
                                                // it gives one), each a named mistake, the likeliest first; the kit adds its own (27 Nov 2026)
solution(x, type, ctx) → [{say, ex}]          // every ex equals the answer (checked); ctx as judge's — a part (b) can keep part (a)'s
                                                // number out of its lines until part (a) is right
walk(x, type, ctx) → steps: {type: 'choice', ask, opts: [{label, ok, why}], then?, pic} | {type: 'num', ask, ans, hint, then?}
readNum(text) → rational | null, numOk(step, value) → bool
keyText(part) → what a student would type (for the checks); a part with boxes: one string per box; a cgraph part:
                                                // Kit.CG.keyText(part.graph), e.g. cgraph:Fruit=160|Chips=90|Yogurt=70|Nuts=40; an lgraph
                                                // part: Kit.LG.keyText(part), e.g. lgraph:0,2|4,-1
rungs / solution / walk get type 'cgraph' for a circle graph, 'lgraph' for a line on a grid (and 'nline' for a number line); a unit with
none gets the kit's
```

## Making the next unit (the skill "practice-test-from-unit-test" walks through it)
1. Read the unit's test spec (`build/uN/unit.py`): every question, its points, and the rulings. Transfer items stay off the
   practice page. **The test's own numbers never go on the page** (24 Oct 2026): a unit with fixed forms keeps them in
   `test_forms.js`, which only a check may load (and then only as a count — a check must generate what the page generates);
   `build.py` refuses a page that holds that file's name or a line of its data. Since ruling 49 the test is a random set of
   the page, so a new unit has no forms to keep off it.
2. Copy the closest unit folder. Write each question kind as a generator plus its family: models, rule, solution and walk.
3. Fill in `unit.json` and `unit.js`. Set `contentVersion: 1`.
4. Write the unit's checks to the same standard, plus the sympy oracle.
5. Run `python3 practice/kit/check/run.py practice/uN` until it passes. **Since ruling 49 (22 Oct 2026) the unit test is a
   random set of this page**, so every question part needs many versions: the variety check fails a part with fewer than
   100 over 20,000 set numbers. Widen its numbers inside the benchmark's limits — the same question, more versions.
6. Run the Apple review (four reviewers), fix what it finds, and run again.
7. Publish the artifact and send the download.
8. **No second language on a new unit** (Croix, 24 Oct 2026: "Drop the Portuguese. You don't have to change it retroactively
   but you don't need it going forward."): no `"second"` in `unit.json`, no `pt.js`. A7 Units 3–4 and M7 Unit 4 keep theirs.


## A second language under the English (16 Oct 2026; not for new units since 24 Oct)
Croix: *"a Portuguese version of the question and explanation for my kids from Brazil … toggle it on and off."* He chose
everything on the page, with both languages stacked (the English stays; the translation sits under each line).

- **Turn it on for a unit:** add `"second": "pt-BR"` to `unit.json`, add the unit's table (`pt.js`) to its scripts, and give
  `Unit.second = {code, name, table, names}`. The kit adds a **Português** button by the menus; the choice is remembered on the device.
- **Off is exactly the English page** — nothing is added. **On**, `bilingual.js` watches the page and puts the translation
  under every block of words (questions, choices, feedback, hints, Show me how, picture captions, buttons, scores, results).
- **The math cannot change:** every number, math span, figure and name is lifted out of the English before the lookup and put
  back into the Portuguese template unchanged (`#`, `§`, `@`; `#{2}` reorders). A sentence the table does not know shows
  nothing (never a guess).
- **Tables:** `lang/pt-BR.js` has the page's own words; the unit's `pt.js` has its questions and coaching. Keys are the
  English with `#` for numbers; "That is what you get if you …" is looked up as its verb phrase (`vp:…`).
- **Checks:** `check/bi.js` (called from the unit's `bi_check.js`): every sentence the unit produces is translated, the same
  numbers appear, the "a = b" statements are the same and true, no English words left, every table entry uses exactly its
  English's pieces. `check/page.js` part C: off adds nothing and on → off restores the English to the letter; through every flow
  no sentence is missing, no duplicate ids, the numbers under each line match; typing still scores N / N with it on.
- Decimals stay with a point (as on the test, and as the answer box reads them); "48 e 18" is read like "48 and 18".

## Print (16 Oct 2026)
Croix: *"Can I get the ability to print?"* A **Print** button by the menus offers: **Worksheet** (this set on paper: name and date
lines, every question with its figure, an answer blank or choice circles, room to work), **Worksheet + answer key** (the key
on a new page — the same key the page marks with), and **My results** (score, time, each section, and every part: the
student's answer, how it went, the right answer; in "Like the real test" only after Finish). A preview opens first with its
own Print button; on paper only the printout shows, dark on white. With Português on, the printout has it too.
Checked by `check/page.js` part D (same stems as the screen, a blank or choices for every part, the key equals what the page
marks right, results match, only the printout on paper, Close restores the page, Portuguese covered).

## Small kit additions from the A7 Unit 4 review (16 Oct 2026)
- **Keypad by kind:** a keypad entry may carry `kinds: ['sci', 'num', …]`; a box shows only the keys for its part's kind, and
  no keypad at all when none apply (a "how many significant digits" box gets none). Since 7 Nov 2026 only on a touch screen
  (and, since 30 Nov 2026, the inequality signs with a mouse where the box has ≤ or ≥).
- **Hint number boxes** are plain text boxes: a phone's decimal pad has no minus and no slash, and many Hint steps need them.
- **Print:** a unit may give `notesPrint` (paper is not a keyboard) and `view.blank(part)` (e.g. "___ × 10^__" for
  scientific-notation answers).
- **No line about the page (21 Oct 2026).** Croix: *"eliminate the little texts that you do in the menu like (Same kinds of
  questions as the unit test, new numbers every set.)"* Under the title there is only the unit's `notes` — how to write an
  answer ("Use 3.14 for π…") — and nothing at all when it has none; the old `intro` is not read. He added *"And this line
  'Same kinds of questions as the unit test, new numbers every set.'"*, so the menus' asides went too: the make-up prompt is
  just "How many different forms?", and the practice menu's "My misses" has no "(none yet)" (it still
  shows how many when there are some).

## Make-up tests (18 Oct 2026)
Croix: *"I want the print function to be able to just print tests or make ups directly from here… I'll need it to print the
answer key too."* Print → **Make-up tests** → how many forms (1–5). Each form is a different set of the whole unit (the
current set is Form A), headed "<unit> Test" / "Make-up · Form A · 18 points" with a name and date line; every form's answer
key follows on its own page, "Answer key — Form A" over "Set 4821 · Whole test", so the keys stay with the teacher (the set
number is on the key only since 25 Oct — see "The printed test" below). The forms are drawn with
`withSet()` (the page's own data drawn from another set, then put back) and the usual worksheet and key builders, so a form
is exactly what a student would see on screen for that set number — a student can also be sent to `#set-4821` to practise
the same form. page.js part D checks three forms: three different sets, one name line each, every key row recomputed from
that form's set, and the page unchanged afterwards.

**Teacher copy only (21 Oct 2026).** Croix: *"I don't want the students to be able to print the make up tests."* The option
shows only on a teacher build (the page with `TEACHER_TEST` in it); a student page's Print menu is Worksheet, Worksheet +
answer key and My results, and a make-up request there prints nothing. page.js part D checks both: no make-up tests on a
student page (in the menu or forged), the three-form check on the teacher copy.

## Lexend and the math in TeX (17–18 Oct 2026)
Croix: *"Can you make it in the lexend font?"* then *"Make the math in latex."* The page is set in Lexend (ruling 46;
no italics anywhere — Lexend has none; variables upright). The math is drawn by KaTeX: `tex.js` gives every `<span class="m">`
a shadow root, converts the kit's math HTML inside it (fractions `.fr/.nu/.de`, radicals `.rad/.rc/.ri`, `<sup>`, `<i>`
variables, the symbols × · ÷ − ≈ π …) to a TeX string with `toTex()`, and renders it there. **The HTML is not changed** —
checks, keys, the Português engine and screen readers read the same markup as before; only the picture changes. KaTeX
(0.16.11) is **inlined by the build** from `vendor/katex/` with eight woff2 faces as data URIs (~+450 KB; claude.ai artifacts and
filtered school networks block CDNs); without it (an old browser, a string KaTeX refuses) the span shows the kit's own
HTML through a `<slot>` — the 17 Oct look. page.js part E (no network needed) requires: every
math span on the page drawn by KaTeX, none fallen back; and over 60 sets every stem, line, option, key and worked line
renders with `throwOnError` and its TeX keeps the HTML's digits and letters in order (`Kit.Tex.skeleton`). Rule of thumb
for unit authors: write math as the kit's HTML inside `M()`; TeX comes for free. Text in a math span becomes `\text{…}`;
`<i>` is a variable; parentheses grow around a fraction or root.

## The teacher copy (19 Oct 2026)
Croix: *"I want to be able to print the test as well, not just make up tests"* — a **separate teacher page** per unit (the key
must never sit in the student page's source). A `teacher/` folder beside the unit holds `unit.json` (the student scripts by
`../` path, then `test.js` and `../../kit/teacher.js`), a two-line `gen_test.py` calling kit `teacher_gen.py` (the unit's
assessment from the course's `build/<unit>/unit.py` → `test.js`: every form, stems/answers in TeX, figures as SVG from the
paper's shape specs; `--check` re-runs every `check` tuple under sympy and refuses a stale test.js), and a `unit.js` shim for
Node. `kit/teacher.js` adds the bar (Form A/B, Test, Test + key, Key only) and prints the paper with the kit's print classes:
the two-period line when the test runs two periods, "Show your work…" (+ the π line), follow-through note, work space per
part (no answer line — house rule 2, as the paper, 25 Oct 2026), the key with notes, transfer flags and the score tracker.
**The test's length (25 Oct 2026):** `teacher_gen.py` reads it as the build kit's paper does — the plan's test days for the
unit (`<build>/assets/windmill/spine.js`), else the course's `EXAM_PERIODS` — and writes `two_day` empty for a one-period
test (ruling 51: every A7 test is one period), so nothing on the paper speaks of its length — no "one class period"
(Croix, 25 Oct 2026: "I don't need that text at all") and no continue-tomorrow line.
`check/teacher_check.js` is Rule 0 for the printout (the period line both ways, no answer line). The bar and the paper are `translate="no"`.
The bar tells the teacher that students use the student page, on the class website or Google Sites; on the website a
teacher copy sits behind the teacher password (`/teacher/<course>/unit-N/practice/`).
Never for Google Sites or anywhere a student can open it (22 Oct 2026: the website keeps it behind the teacher
password). A unit with one `sections` (no Form A/B) prints as
"the test". A check's variables (a, b, m, n, x, y, …) are sympy symbols declared positive, exactly as the build kit's gate
declares them, so a check passes in `teacher_gen.py` exactly when it passes in the build (21 Oct 2026, for A7 Unit 3's
variable bases — the first teacher copy of a test with algebra in it).

## The printed test: a random set on paper (25 Oct 2026)
*Since 8 Nov 2026 a random unit's test is its two pinned forms, Tests A and B (above), not 1–5 fresh forms; what follows is
still the shape of every printed form.*
Since ruling 49 the unit test is the teacher copy's bar → *1–5 forms*, each form a random set of the page. Building A7 Unit 6
showed that print was the make-up worksheet with a test's name on it, so Croix said *"Fix it. I give you permission"* to
this list: the student's sheet printed "Set N", and the student page opens any set with its worked answers (`#set-N`), so
the number on a test paper was its answer key; and it had no points, no follow-through line, no score tracker, and
"Answer:" labels (house rule 2: no answer lines, leave work space). Now every printed form — the ruling-49 test and the
make-ups — has the paper's shape (`ui.js` `testFormHtml`, `testKeyHtml`, `pqTest`):
- **The student's sheet:** "<unit> Test" (the title's "Practice Test" made "Test") over "Test · Form A · 18 points", name and
  date; the teacher copy's notes ("Show your work…", the π line) then the unit's print notes, each line once (M7 Unit 10's
  `notesPrint` already carries the scoring lines and, on a teacher page, the two-period line); each section with its points;
  the follow-through line under a section that has parts (`TEACHER_TEST.follow_through_student`), not again in the notes;
  "1 pt" on every part; work space under every typed part, choice boxes for a choice; **no set number anywhere and no
  answer line.**
- **The key, on its own page:** "Answer key — Form A", then "Set 4821 · Whole test" (the only place the number prints), the
  key's grading note (`follow_through_key`, where the spec has one), a row per part, and the **score tracker** — by benchmark when the spec's
  `tracker` agrees with the page's points section by section (`tracker_order`), by section otherwise; questions, possible,
  earned, the total. The tracker never splits across a page.
`check/page.js` part D checks the shape on the make-ups and on the ruling-49 test: no "Set N" on a student sheet, no answer
line, no line printed twice, a point label per part, section points and the head's points equal to the parts, the
tracker's total equal to the parts; on the make-ups (the same builder) every key row is recomputed from its form's set.
The same commit fixed `page.js` reading "&lt;" in a choice as four characters (its text is now decoded the way a browser
shows it).

## 15 Nov 2026 — several boxes in a part, shuffled walkthroughs, no × (`ui.js`, `kit.css`, `core.js`, `bank.js`)
Croix, 15 Nov, 8:40 am: *"Fix windmill. Fix the other kits. Fix everything."* Three limits the units had hit, each now the kit's, each
with a check; and what was found on the way.

**1. Several boxes in one part.** A part had one box, so "x = ▢ and y = ▢" was typed as one ordered pair (A7 Unit 11's question 12,
whose paper says "Give its x and its y"). Now a unit may give a part labeled boxes:
- **The interface:** `view.boxes(part) → [{pre, unit, say, placeholder, imode, kind, form}]`, two or more (`x =`, `y =`; or `after ▢
  weeks`, `$▢ each`): `pre` and `unit` are the words before and after the box (HTML), `say` its name for a screen reader ("x"),
  `kind` its keypad's kind, `form` its form as `view.form` gives one. The part is still **one point**: its answer is one string per
  box, in order (`S.ans[id]` an array), and the unit's `judge.text(part, [typed…], ctx)` judges them together, each box read by the
  unit's own reader, so a named mistake may depend on every box ("swapped the coordinates"). `Unit.keyText(part)` gives one string
  per box. `view.key(part)` stays the whole key ("(4, −2)"), and `Unit.choices(part)` whole answers in its shape (pairs), so the
  all-multiple-choice paper, the keys and the teacher copy print as before.
- **The kit around it:** every box blank is blank; some blank is *Not counted yet. Fill in every box: y is still empty.*, never a
  try (in *Like the real test*, a miss at Finish that says so); the equivalent-forms rule box by box (each box's own `pre`, so
  `x = 4` in the `x =` box is 4); Hint 1's rule probed with every box; first-try scoring, the streaks, the run, Try a similar one
  (its own boxes), the ladder and Show me how unchanged; the pager's map counts the question answered only when every box is
  filled; saved and restored box by box (a string saved before a part had boxes is dropped, never put in a box); the worksheet
  prints a blank per box with its label, My results each box; the printed test keeps its work space (house rule 2).
  **Keyboard and screen reader:** box 1, box 2 … then Check and Hint in Tab order; Enter in a box whose next box is empty goes to it
  (`enterkeyhint="next"`), else checks; each box is named "Answer to question 12, x", the row is a group ("… 2 boxes"), the labels
  shown and hidden from the reader. **On a phone** (≤ 480 px) the boxes share one line while they fit (the input
  at least 4.5rem), Check and Hint on the row under them; wider, one row with Check beside it. A box's label, box and unit never wrap
  apart ("after ▢ weeks" is one piece), at any width; on a phone a box with a unit after it (`unit`; ui.js gives its `.bx` the class
  `bxu`) took a row of its own — "after ▢ weeks" over "$ ▢ each" — while boxes without one ("x = ▢  y = ▢") still shared a line (15 Nov
  2026, evening: A7 Unit 11's 14(a) at 390 px put "weeks" under its box, and its lettered parts' x and y boxes took two lines at
  360 px; the old "at least 8rem a box" is gone, as a phone's input is 4.5rem wide before it grows). Box k's input is `#a<id>` for the
  first and `#a<id>_<k>` after, with `data-part` and `data-box`.
- **27 Nov 2026 — the lead's rulings, after A7 Unit 10's boxes** (Q1: `y = ▢` and `Proportional? ▢`, the second a box of its own
  keypad kind `yn`; Q9(a): four labeled boxes, a table's values):
  **The line.** A part's boxes keep one line while they fit; when they do not, they wrap as even columns — every label-and-box pair
  the same width, as many to a row as fit, each label on its box's row, nothing past the screen's edge, Check on the screen. A pair
  at its narrowest is its label, its unit and its box at its least width (4.5rem), with the gaps; `ui.js` (`bxFit`) measures each
  row when it is drawn, when its width changes (a turn of the phone, the pager showing it) and when a label's does (its math typeset,
  the fonts arriving), and gives a row that does not fit `.bxcols` and `--bxc`, its columns (`kit.css`: a grid of equal columns); a row
  that fits is left exactly as drawn (the row is `nowrap` now: before, a flex wrap broke the line at the boxes' wide 7.5rem and left
  uneven rows). The "a row each for a box with a unit" rule is gone: the columns are the rule at every width. Part T holds every
  boxed place to it at 360, 390, 800, 1024, 1280 and 1366 px.
  **A one-line row shrinks as bxFit counts it** (28 Nov 2026, the lead's ruling after A7 Unit 7): `bxFit` counts each box at its
  4.5rem least, but `.bx{min-width:auto}` held each box at its 7.5rem input, so a row bxFit had fitted could not shrink to it —
  Unit 7's Q1(a), three "… pounds: $" boxes, ran 122 px past its card at 1280 px, and part T, which held the boxes to the screen,
  passed. Now above 480 px a box in a one-line row has `min-width:0` (`.ans.boxes .bxs:not(.bxcols) .bx`), so it shrinks to its
  label, its unit and a 4.5rem input; at 480 px and under, where each input is already 4.5rem and grows, `min-width:auto` stays (it
  is what keeps a box from going under its label and 4.5rem there). Part T holds every box, label, unit and preview to its answer
  area and its question's card, with the part's key typed in, and no two of a row's pieces over each other.
  **A key that sets.** A keypad key may say `set: true`: it writes its text over the box's whole value (a Yes key types "yes" whatever
  the box held), where any other key goes in at the caret; part T's keypad test expects exactly the key's text for such a key.
  Such a key is spoken by its label, "Yes" — every other key is "Insert" and its `say` (28 Nov 2026, ruling 27).
  **The keypad over its box's row** (28 Nov 2026, ruling 27: at 360 px the Yes and No keys sat over the y box when Q1's two boxes
  wrapped to two rows): a box in a later row of wrapped boxes gets the keypad inside the boxes' grid, a row of its own just before
  its row's first box; any other box, as before, just before its answer row. When a row is fitted again with the keypad at one of
  its boxes (a turned phone), the keypad goes where that box's row now is.
  **The checks' wrong answer.** No kit check assumes what a part's boxes read: "987654" in a yes-or-no box reads as nothing, so it
  is not a try, and part B and the pager's check (part R) fell over on Unit 10's Q1. Where a check needs a wrong answer that counts
  as a try, it types the part's key with only its first box that reads as a number changed to the key's value plus 1, written as
  the key writes numbers (`check/boxes.js` `wrongOf`: `["-4", "no"]` → `["-3", "no"]`; no box that reads as a number, 987654 in
  each); a part without boxes keeps 987654. No new unit interface. In `check/page.js` (parts B and D, the flows, test mode),
  `check/pager_page.js` (part R), `check/approve_page.js`, `check/boxes_page.js` (part T, when the key reversed is not wrong),
  `check/exam_page.js`, `check/exam_server.js`, `check/pack.js` and `check/times.js`. A unit whose part has a yes-or-no box gives it
  its own `rungs`: the kit's Hint 1 is found by probing the judge with 987654 in every box, which such a box reads as nothing. Two
  more checks that had assumed one box: part T's wrong pair takes the kit's "Look at:" line where the unit's own is its generic "Not
  one of the usual slips." (the kit shows Hint 1 in its place), and page.js's two tabs allow the other tab one re-render for each box
  typed, as each box is its own change.
  Proved on the kit's `lgraph` fixture, whose first question is Unit 10's Q1 (Yes and No keys with `set: true`; its two boxes one
  line at 390 and 1280 px, one column at 360) and whose table of four boxes is one line at 1280 px, two even columns at 390 and one
  at 360.
- **A unit that gives no boxes is exactly as before**: the same HTML, the same answers, the same locks (A7 Units 6 and 11, M7 Units
  10 and 13, student pages and teacher copies, every check passing on this kit untouched). The boxes are a view of the part, so
  giving a part boxes does not change a set's questions or its lock.
- **Checked:** `check/page.js` part T (`check/boxes_page.js`, a unit with a part that has boxes — in a lettered question too: the
  worksheet's blanks are read for that part alone, and the pager's map after the question's other typed parts are filled; M7
  Unit 7's 6(a), 15 Nov): the names, the group, the Tab order;
  one line at 360, 390, 800, 1024, 1280 and 1366 px, nothing past its answer area; and every part with boxes in the unit (each boxed place in each SHAPE of its
  boxes — how many, a label before each or not, a unit after it or not, its kind — measured where its labels are longest, over set
  4821 and sets 1–300; 28 Nov 2026, the lead's ruling after A7 Unit 7, whose labels carry the question's numbers: counted by their
  text, its places were 375 over 289 sets, about 870 loads in one page, and the renderer's heap grew to 4.8 GB and crashed; and a
  fresh page, in a context of its own, every 40 sets), its key typed in, at the same six widths: each box's label and unit on its box's
  row; every box, label, unit and preview inside its answer area and its question's card, none over another; the Check button on the
  screen, no sideways scroll, boxes without a unit on one line, boxes with a unit a row each on a phone; one box filled is not a try; Enter; a wrong pair (the key reversed), its
  coach's words, one try, saved as one string per box; the ladder; a similar one with its own boxes, ✓; the key ✓ on the first try
  with the point, the boxes locked, every box back after a reload; the worksheet's blanks and labels, the key's row, My results;
  *Like the real test* both ways; the keypad in the box being typed in; the pager's map. Every other page check types into a part's
  boxes through `check/boxes.js` (page.fill on `#a<id>` fills every box: an array, a string per box; one string, the same in each).
  First used by A7 Unit 11's question 12 (`x =`, `y =`).
- **For a unit author:** give `view.boxes(part)` for the parts that need it; make `judge.text` read an array for them (each box with
  your reader; a box may hold its own letter, "x = 4"); give `keyText` one string per box; keep `view.key` and `choices` whole; let
  your own checks type arrays. Nothing else.

**2. A walkthrough's options are shuffled.** The kit showed a choice step's options in the order the unit wrote them, so the right
one sat in the same place every time (first, in most units; HELP_STANDARD §5.2 says it must vary). `ui.js` `walkOrder` shows them in
`Kit.order(n, key | step | ask)` (`core.js`): a hash of the question (`Unit.key`), the step's place and its words. It is the same order
every time the question is opened, on any device, as the all-multiple-choice paper's right choice is; another question, another
order. Each button keeps its own option's index (`data-wopt`), so a pick, a saved wrong pick and every check read the unit's order
as before. **Checked:** `check/walk.js` (run.py, 300 sets): every choice step has a right option; the right one's place over the
unit near even (no place under 20% for two or three options), and no step of a family in one place more than 80% of the time;
page.js part U: set 4821's walkthroughs in that order on the page, the same after a reload.

**3. No × for multiplication.** Croix's classroom rule: x is always a variable, so multiplication is a dot or parentheses. The kit
wrote ×: its arithmetic hints ("Think: 3 × ? = 12", "26 × 1.4 = 26 × 1 + 26 × 0.4"), the keypad's times key, and a lesson item's
"like 3.2 × 10^5". Now the hints write a dot ("Think: 3 · ? = 12", the wording A7 Unit 11 and M7 Units 5 and 13 already gave them in
their own coaches), the times key shows · (it is still named × and types *), and the lesson message says "3.2 · 10^5".
- **A unit built before the rule**, one whose own words use × (A7 Units 3, 4, 5, 6; M7 Units 4, 8, 9, 10: `core.js` `LEGACY_TIMES`,
  counted by `check/times.js`), keeps the × in its hints word for word. Their sentence readers read × (A7 Unit 6's and Unit 3's
  read "6 · 6 = 6 · 5 + 6" as the false "6 = 30 + 6"), and their Portuguese tables hold those sentences (M7 Unit 4's `bi_check`
  fails on any new wording). The kit knows the unit by the id it draws its questions with (`slot`, `draw`). When such a unit is
  rebuilt without ×, take it off the list.
- **Checked:** `check/hints.js`: every kind of hint, over 296,000 cases with negatives, writes no × for a unit not on the list, and
  the list's units get the old words exactly. `check/times.js` (run.py, every student page): the kit's own scripts hold no × except
  where they read one (a reader's character class, the TeX map, the keypad's key names), and over 300 sets no string a student reads
  from the unit has one (stems, lines, choices, named distractors, keys, worked lines, the three rungs, walkthrough steps, the
  coach's words, the paper's choices); a unit on the list is reported with its count, not failed. page.js part U: with every worked
  solution open, the sheet, the worksheet and key, My results, and on a teacher copy a make-up and the all-multiple-choice paper
  print no × (the list's units are reported). Cadence's own lesson items keep Cadence's words; they are the bank's, not the kit's.

**4. Found on the way, and fixed.**
- **A hint for a negative number threw.** `hint.mul(−3, 4)` built `Array(−3)`, and `hint.add`, `hint.sub` and `hint.mul` read a
  negative integer's minus sign as a digit (`BigInt('-')`), so a unit's walkthrough that asked for one lost its Hint without a word
  (ui.js catches the error and shows none). Now: "First the size: 3 · 4 = 4 + 4 + 4. Then the sign: one number is negative, so the
  product is negative." (the quotient alike), and "Adding −23 is taking away 23. …" / "Taking away −23 is adding 23. …". Only inputs
  that threw before get new words. `check/hints.js` reads them all.
- **A copy of uncommitted changes did not say so.** `tools/practice_kit.py --vendor` wrote "Windmill practice/kit at <commit>" even
  when the kit had changes not yet committed; it now adds "+ uncommitted kit changes", as `vendor_into.py` does for the build kit.

## 15 Nov 2026 — a circle graph the student builds (`cgraph.js`)
Croix, 7 Nov 2026, of number lines: *"I'd like the practice tests and tests to make them graph … instead of just describing
them."* MA.7.DP.1.4's first verb is **construct**, so M7 Unit 7's test has a student draw a circle graph. In class they draw on a
printed circle marked every 10° (no protractor), with a line already drawn from the center to 0° at the top, and the data are chosen
so every central angle is a multiple of 10°. A part of kind **`cgraph`** (`cgraph.js`, on the model of `nline` on every surface) asks
for that graph, built, not chosen.
- **The authoring shape:** `{kind: 'cgraph', circle: {step: 10}, graph: [{name: 'Fruit', deg: 160}, {name: 'Chips', deg: 90},
  {name: 'Yogurt', deg: 70}, {name: 'Nuts', deg: 40}], title?: '…'}` — 2 to 6 categories, every `deg` a positive multiple of `step`
  (10 unless the unit says otherwise), the degs summing to 360. `Kit.CG.check(part)` returns what is wrong with a part ('' when
  nothing); a unit's own checks call it on every part they make and fail loudly (the kit draws whatever it is given). The categories
  are the names the student chooses from, in the part's order. The student's answer is a list in the same shape — the sectors as
  built, clockwise from 0°, a `name` null while a sector has none (`[]` when nothing is drawn); `keyText` is
  `cgraph:Fruit=160|Chips=90|Yogurt=70|Nuts=40`. **Right** = every category names exactly one sector and that sector is the key's
  size; the order of the sectors is free.
- **On the screen** (`ui.js`, `kit.css`): the circle marked every 10°, numbered every 30° outside the rim (0°, 30°, … 330°), the
  fixed line from the center to 0°; strokes in the pen (`currentColor`: navy on the paper, white in the dark). The circle is drawn
  400 × 340 (the circle 208 across) and fills the column, so it is as large as a phone allows with no sideways scroll at 360 px.
  **Lines:** a tap or a click on a mark draws a line from the center to it, the same again erases it (never the 0° line); while the
  pointer is down a ghost line (turquoise with the ink's edge, the one live thing) follows to the nearest mark and a readout pill says
  it ("160°"); releasing commits; a line can be dragged to another mark (its sector's name goes with it). A touch on the ring of
  marks draws and does not scroll the page; a touch anywhere else scrolls as usual (the ring an HTML touch zone since 28 Nov 2026,
  below: as SVG shapes it let a finger's drag scroll the page). **Keyboard:** the circle is one Tab stop (a
  `role=slider` over the marks): ← → ↑ ↓ move a cursor 10° at a time, Home to 0°, End to 350°, Space or Enter draws or erases a line
  at the cursor. **Names:** the sectors are the regions between neighboring lines. A tap inside one, or the second Tab stop (a slider
  "Sector 2 of 4: 160° to 250°, Chips"; ← → Home End; ‹ › beside it for a touch screen, where a thin sector is hard to hit) selects it,
  drawn in the live tint with a turquoise edge; under it a radiogroup of the category names (44 px, a word each; a name already on
  another sector is underlined dotted, and choosing it moves it there; in the group an arrow key only moves the focus and Space or
  Enter names the sector — an arrow that chose would take names off sectors on the way past). A name is drawn inside its sector when it fits and beside the
  circle with a short leader when it does not (labels beside the circle keep off the numbers and each other). **Start over** clears
  the lines and the names. One muted line under the circle says what to do ("Tap a mark to draw a line from the center. Tap it
  again to erase it. Then choose each sector and tap its name."; not printed). A visually hidden live line says the state in words ("4 lines: 0°, 160°, 250°, 320°. The sector from 0° to
  160° is Fruit. …"). No typing, so no keypad.
- **Judging** (`Kit.CG.judge(part, answer, ctx, Unit.judge.cgraph)`): not finished is *Not counted yet*, never a try — nothing drawn
  ("Tap a mark on the circle to draw a line first."), the wrong number of sectors ("Draw one sector for each category: 4 sectors."),
  a sector with no name ("Name every sector."). When wrong, the card names ONE thing, **sizes before names** (`which` is `'size'` when
  the sizes, as a set, are not the key's; `'names'` when they are and a name is on the wrong one): a unit gives its own words with
  `judge.cgraph(part, which, answer, ctx)` (M7 Unit 7: the percent used as degrees, a count used as degrees, each angle measured
  from the 0° line instead of from the line before), else the kit's two lines. The rungs follow the same order (a unit's
  `rungs(x, 'cgraph', ctx)`, else the kit's: the sizes, the first line from 0°, every sector in turn), and Hint 3 ends on the graph
  drawn with its words. First-try scoring, the streaks, Try a similar one (a fresh circle in focus), the ladder, Show me how, *Like
  the real test*, saving and restoring (the list, as built), the pager's map (answered only when every sector is named): as `nline`.
- **Paper:** the worksheet and every printed test form print the part's line ("Draw and label the circle graph.") over the blank
  marked circle — 60 mm across, marks every 10°, numbers every 30°, the 0° line — and nothing else. The keys (the worksheet's, the
  make-ups', the ruling-49 test's) draw the finished graph in ink, each sector's name and size inside it or beside it, with its words
  ("Fruit 160°, Chips 90°, Yogurt 70°, Nuts 40°. Any order of sectors earns the point."). The teacher copy shows the key's graph under
  the item on screen; a pinned form's graph is not editable (New version changes its numbers), as `nline`'s. My results draws the
  student's own graph with its words.
- **The all-multiple-choice paper** prints four graphs two by two — the key and three wrong ones — under "Which graph shows the
  data?" (a unit may give `view.mcLine`). The wrong graphs are the unit's (`Unit.choices(part)` returning graphs in the part's own
  shape, `[{name, deg}]` lists, each a named mistake, the likeliest first) and then the kit's: the names of the largest and the
  smallest sector traded; every sector the same size; the sizes in the reverse order against the names; and, if one of those is the
  key or another choice, the names turned one sector on, the two largest traded, the two smallest traded. A graph is the same graph
  in any order of its sectors; each choice differs from the key and from the others (`Kit.CG.choices(part, unitGraphs)`). The
  choice graphs show the names only (the sizes are what the student reads off the marks); the key's row draws the key with its
  sizes. The key's place among the four comes from the question, as for every other part.
- **Nothing changes for a unit with no `cgraph` part** but the page carrying one more inlined script (`cgraph.js`, after
  `nline.js`; `build.py`, `check/run.py`'s hash, `tools/practice_kit.py`'s manifest).
- **Checked:** `check/page.js` part V (`check/cgraph_page.js`, a unit with a `cgraph` part on sets 11, 4821, 12–15 or 1–300; else
  skipped): the untouched circle (its 36 marks, its 12 numbers, only the 0° line, the names disabled, 44 px, no text box); a tap (the
  ghost and the readout while down, the line on release, the focus, the saved list, the live line), the same tap again, the 0° mark;
  a drag; the keys (→ ← Home End, Space and Enter both ways); Tab to the sectors and to the names, → in each, a tap inside a sector,
  a name that moves; a sector with no name and too few sectors are not a try; the key built through the widget ✓ on the first try
  with its point and locked; a reload restores it; a size off, names traded, and both (the size first), each its own line, three
  tries; Hint 3 ends on the graph drawn with its words; Try a similar one; the worksheet's blank circle (60 mm ± 6, black ink, no
  controls, the line) and the key's graph; on a teacher copy the key's graph under the item, Tests' blank circles and their keys'
  graphs, the all-multiple-choice paper's four different graphs and its line; a touch screen at 390 and 360 (a tap draws, a tap
  names, no keypad, nothing past the edge; and since 28 Nov 2026 a finger dragging a line, the touch zone, and swipes that
  scroll — below); the pager's map; every stroke and word ≥ 3:1 in the dark. `KIT_CG_SHOTS=<folder>` saves
  screenshots of each state at 390 and 1280, light and dark, and of the paper. Every other page check that answers questions with
  their keys answers a `cgraph` part through `check/cgraph.js` (the keyboard: Home, → and Space for each line; the sectors' stop and
  the names' buttons); `check/mc_page.js` reads the four graphs; `check/set_page.js` the check code; `check/variety.js` counts a
  graph's angles among its numbers; `check/times.js`, `check/walk.js` and `check/help.js` read its words and steps.
- **For a unit author** (M7 Unit 7 first): give the part its shape and
  `view.line` its line; `view.key` → `Kit.CG.keyHtml(part)`, `keyText` → `Kit.CG.keyText(part.graph)`, `view.pre`/`view.unit` '' for
  it; `judge.cgraph` your one line for `'size'` and `'names'`; `rungs`, `solution` and `walk` for type `'cgraph'` (or none, for the
  kit's); `choices(part)` your named wrong graphs (or `[]`, for the kit's); in your own checks, `Kit.CG.check(part)` on every part,
  the key and the key in another order right, unfinished graphs never a try, each named mistake judged on its own `which`.

## 15 Nov 2026 — one judge for the page and the site (`judge.js`), parts as text (`pack.js`), the site's side of a test (`exam/server.js`)
The first stage of the test the site grades (`practice/exam/DESIGN.md`; Croix, 7:52 pm: *"I'm fully on board with a bigger
build. Make it airtight."*). Nothing a student sees changes.
- **`judge.js`, one judge:** what `ui.js` did to judge an answer — `boxesOf`, `boxAns`, `boxSay`, `answered`, `judgeAns`,
  `formOf`, `tidy`, `equivUp`, `boxForm`, `boxKeys`, `equivBoxes` — moved, unchanged, into `Kit.Judge({U, V, K, NL, CG})`, with
  one more: `atFinish(it, a, ctx)`, what Finish makes of a part on Like the real test (a blank is "Left blank.", an answer that
  cannot be read keeps the reader's line, both marked wrong; an "Almost" earns no point). No DOM and no page state: the context
  (`ctxOf`: part (a)'s answer, whether it is right, the mode) is passed in, by the page from its state and by the site from
  its own. `ui.js` keeps every one of those names as a one-line call into it, and `finish()` calls `atFinish`; nothing else in
  `ui.js` moved. A box's name in "Fill in every box" was read through a DOM element; `judge.js` has its own `plainText` (tags
  out, character references decoded), the same on every box of every unit (A7 Unit 11's, the only boxes, 24,000 over 3,000
  sets). Loaded after `cgraph.js`, before the unit's scripts (`build.py`, `check/run.py`'s hash, `tools/practice_kit.py`);
  `check/times.js` reads its words.
- **Proved the same:** M7 Unit 10 and A7 Unit 6 built before and after, 40 sets each, both modes, five rounds a set so every
  part is typed its key, a wrong answer, its key written another way, an unreadable string and a blank (every other part
  checked in Check as I go), then Finish: the saved set, misses and streaks, every feedback card, readout and preview, the
  score and the end panel, identical (800 rounds, 16,800 parts).
- **`pack.js`, a part as text:** `Kit.pack(part)` → text, `Kit.unpack(text)` → the part, BigInt, undefined, NaN, ±Infinity
  and −0 kept exact. What is not data — a function, a symbol, a Date, an object made by a class, an object inside itself — is
  refused, with where it is (`Kit.pack.problems(part)`). `check/pack.js <unit>`: 60 sets, every part judged as drawn and after
  `unpack(pack())`, its key, a wrong answer, each choice, a number line and a circle graph by their keys, every verdict and word
  the same. **Not one of `run.py`'s steps:** a practice page does not need it; it will gate the test page's build. Every unit
  passes but A7 Unit 11, whose story part (14(a)) carries three functions (`st.say`, `st.ask`, `st.amt`), and so its 14(b),
  which has 14(a) as its part (a); that is fixed in the unit.
- **`exam/server.js`, the site's side** (Node and the site's Worker; CommonJS, static `require`s only): `read(U, item, text)`
  → `{ok, pretty}` — `ok` false exactly where the page says "Can't read this yet" (not for boxes still empty), `pretty` the
  unit's preview (one per box for a part with boxes), never right or wrong; `grade(U, items, answers, verdicts, from, n)` →
  `[{v: right|wrong|blank|unread}]` for the next n parts, part (a)'s verdict feeding its part (b), so it refuses to be called
  out of order; `summary(items, verdicts)` → `{points, of}`, as the end panel counts them. The items are the page's own,
  `Kit.items()` (read only: id, type, part, its part (a), what was shown, place, label), packed and unpacked.
  `check/exam_server.js <unit>`: 30 sets through the built page on Like the real test, every part answered (the five in turn),
  Finish; the site's verdict for every part and its score are the page's, and its `read` the page's readout and preview.
  It prints the CPU time of a grade call of three parts and of a read, cold and warm, against the site's 10 ms a request.

## 15 Nov 2026 — the test page (`exam_pool.js`, `exam_unit.js`, `exam.js`, `exam/build_exam.py`, `check/exam_site.js`)
The second stage of the test the site grades (`practice/exam/DESIGN.md`). The full-screen rule and the log
(`proctor.js`, `trace.js`) are the next stage; `exam.js` calls them when they are there.
- **The pool is drawn in the teacher copy.** A teacher build carries `exam_pool.js` (before `ui.js`), `pack.js` and
  `exam/server.js` (its `require`s given the page's `Kit`). At `…/practice/#exam-pool`, in a frame of a page on the same
  origin, it says `{kit: 'exam-pool', ready: true, course, unit, cv, kitv}`; told `{kit: 'exam-pool', draw: n}`, it answers in
  fives, `{kit: 'exam-pool', forms: [{seed, pub, priv, fams}], done, of}`, or `{kit: 'exam-pool', error}`. A message is read
  only from its parent, on its origin. Each seed is 128 bits, 32 hex characters: every unit draws through `Kit.draw`, which
  hashes `unit|seed|slot`, so no `#set-N` opens a test. The set is drawn as *Like the real test* by the page itself
  (`PracticeKit.draw`, a hook in `ui.js`: `render()` and the paint, as a student page draws — no key under a graph — and every
  kind kept, since the site leaves out a disapproved kind by `fams`), then the page is put back.
  - `pub`: every call the page made to the unit's `view` while it drew, its result under `fn|place|args` (`stem|@0.2`,
    `opt|@1.0|3`; a place is `si.ii` for an item, `si.ii.pi` for a part, `si.ii.-1` for a solo item's part); which view
    functions the unit has; a skeleton of the set; the unit's title, eyebrow, h1, notes, its keypad as data (each key's
    typing for each kind of box in the test), `contentVersion` and the kit's version (the manifest's hash). The skeleton's
    fields are a whitelist written down once, with a reason each, at the top of `exam_pool.js`: an item's `type`, `parts`,
    `part` and how many choices; a part's `label`, `kind`, `imode`, how many choices, a number line's `line` (`{lo, st, n}`),
    a circle graph's `circle` and `cats` (its names, no sizes), declared `boxes` and `form`, and `flab`, the form label the
    page shows over a box (it comes from the key, so the copy works it out). No `fam`: nothing reads it on the test page,
    and it names the method.
  - `priv`: the page's `ITEMS` (`Kit.items()`), each packed with its `keyText`, in order.
  - Before it goes, each test proves itself through `exam/server.js` after `unpack(pack())`: every key right, a wrong answer
    not, the keys every point; two seeds that drew the same set are an error.
- **The stub unit** (`exam_unit.js`, the same for every unit): `generate()` gives the skeleton, fresh objects each call;
  `view.*` gives back what was recorded; a call that was not is `''` and counted (`Kit.ExamUnit.unknown`). No `judge`,
  `solution`, `walk`, `key`, `keyText`, `rungs` or `choices`. `Kit.ExamUnit.judge(J)` gives `ui.js` a judge whose form label
  is the recorded one and whose judging refuses.
- **`ui.js` in exam mode** (`window.KIT_EXAM`, set only by the test page; hooks marked "the test"): the set is the test (its
  id for the set number, `HASHV` from it, no link read or written, its storage under `exam.<unit>.`); always *Like the real
  test*; Check, Enter and the coach do nothing; "Can't read this yet" and the preview come from `exam.js`; the clock is the
  site's; Pause does nothing; Finish (the bar's or the pager's, after the kit's own question) goes to `exam.js`, and
  `examDone` marks each part right or not as the site says and paints it with no card, no key and no help, every box
  locked. The mode switch, What to practice, the set number, Print, Pause and Resume are not shown (`exam.css`). Everything
  else is the page: the pager, flags, the keypad, boxes, the number line, the circle graph, the Calculator, Scratch paper,
  docking, dark, Larger text.
- **The test page** (`python3 kit/exam/build_exam.py <unit>` → `M7 Unit 10 Test.html` beside the page): `build.py` makes the
  page's body (`--body-to`, nothing written there) and the build takes the unit out — its scripts, the lesson bank (its key
  list stays, for the keypad), `bilingual.js`, `explain.js`, `approvals.js` — and holds `pager.js`, `scratch.js`, `ui.js` and
  `calc.js` inert (`<script type="text/x-kit-held">`); `exam.js` runs them, in order, once the test has come. It refuses a
  page that holds a line of the unit's scripts. `judge.js` stays: `ui.js` makes its judge at load (it holds no unit).
- **`exam.js`:** the start (the unit's title, Test, Start — or "This test isn't open."); the routes as `check/exam_site.js`
  writes them; a save at most every 20 s while anything changed (a question change is a change) and at once when the page
  goes; a read on a pause in typing and on leaving a box (a read that fails is dropped; the next asks again); Finish → finish,
  grade until done, seal; Grading…; the results (`24 / 36 points`, `41:07`, the code `K7QF-2M9D-X4TB`, Turn in, and each
  question Right, Not right or Blank in the pager's list, read, not opened, when the site shows them), kept on the device
  so the page reopens on them; New test while the test is open, after a second New test (Back keeps the result). Turn in
  copies the code and opens the form with `CODE` replaced, or says "Copied". A request that fails says "Can't reach the
  site. Your answers are saved on this device." with Try again. Its words are DESIGN.md's list, New test, Copied and Back.
- **The site's bundle** (`test_bundle/` beside the page): the unit's scripts and the kit files they `require`, in the same
  layout; `judge.js`, `pack.js`, `exam/server.js`; `index.js` → `{course, unit, cv, kit, U, server, pack}`; `sample.json`, a
  test drawn under Node with its keys as answers, judged every point before the build ends.
- **Its start-up, held to 60 ms** (28 Nov 2026, ruling 53): the site's Worker loads every published unit's bundle and judges each
  one's sample when it starts, its build stops past 600 ms of CPU for all of them together, and Cloudflare allows 1 s; A7 Unit 10's
  bundle alone took 461 ms (its `engine.js` built big tables as it loaded) where the others took 19–41, and nothing here caught it.
  Now `build_exam.py` runs `check/exam_startup.js` on the bundle: in a fresh Node, its load (`index.js` and every file it requires)
  plus the judging of its own sample as the site judges it (each part unpacked, graded two at a time, every typed part read, one
  unreadable answer read, the summary; the lesson sample too), in CPU time (`process.cpuUsage`: a busy machine stretches the clock,
  not the work). Past 60 ms it measures twice more and the least of the three counts; then the build is refused, with each file's
  own load (its code, less the files it requires) and the judging, largest first: "a7-unit-10/bundle takes 450 ms of CPU in a fresh
  Node … loading 435 ms (u10/engine.js 417 ms, u10/help.js 5.3 ms, …), judging its sample 14 ms; the limit is 60 ms". Measured on
  every published bundle: A7 Units 3, 4, 5, 6 and 11 take 41, 24, 23, 30 and 37 ms; M7 Units 4, 5, 7, 9, 10 and 13 take 30, 21, 24,
  28, 37 and 19 ms; A7 Unit 10, 433–474 ms. `node check/exam_startup.js <test_bundle> [--limit MS]` runs it on its own.
- **The practice page** gets `exam_link.js`: on the site, Test beside Start while `GET /api/test/status` says `{open: true}`.
- **`check/exam_site.js`**, a stand-in for the site's routes, in memory, on `exam/server.js` — the reference for the site;
  `exam/server.js`'s `grade` now marks an "Almost" (`{v: 'wrong', almost: true}`).
- **Checked** (`check/exam_page.js`, run by the build): the pool through a page that plays the cockpit; on 12 tests every
  question card of the test page is the teacher copy's own HTML for that seed (the pager's `pg-on` aside) and the stub was
  asked nothing it did not have; nothing to steal (the unit's lines searched, the stub's fields, every `pub` against the
  whitelist, every response of the stand-in before seal); a whole test (keys, wrong answers, equivalent forms, an unreadable
  one fixed, blanks, two flags, Back, Next, the map, a reload, the network lost on a save and on Finish, the score the site's
  and the practice page's judge's, the code, Turn in, reopened, New test, a second finish refused, no token refused, closed
  again); 390 × 844 in dark. page.js part X (`check/exam_link_page.js`): the Test link and `#exam-pool`.

## 16 Nov 2026 — the lock on a test's record (`exam/seal.js`, `check/seal.js`)
The record a test ends in (`practice/exam/DESIGN.md`, "3. The record and the code"; Croix, 15 Nov, 7:40 pm: *"The code also has
to be something crazy looking that is impossible for the students to figure out or fake."*; 9:03 pm: *"How do I know it'll
open on my tally?"*). Written once, for both ends: the site's Worker calls `seal`, Tally calls `open`, from this one file — so
the two cannot drift apart on a byte. Nothing on a practice page or a test page loads it.
- **A locked record:** the record as JSON, deflated; signed by the site (ECDSA P-256, a key that never leaves the site);
  then locked to Tally's public key (a fresh ECDH P-256 pair a record, HKDF-SHA-256, AES-256-GCM) — `01 ‖ fresh public key ‖
  iv ‖ ciphertext`, carried as base64url text. Only Tally's private half opens one; one that opens and passes was signed by
  the site; the record is inflated and read only after the signature holds.
- **`open` says why it refuses** (`.why`): `format` (not a locked record), `key` (not locked to this Tally's key, or
  damaged), `signature` (it opened, and the site did not sign it — the record is not handed back), `code` (another code's
  record). It takes one site key or a list, so a site key made again never orphans the old records.
- **The code:** `newCode()` 12 Crockford base-32 characters of fresh randomness, always with a digit (so a twelve-letter word
  in a pasted sheet is never taken for one); `showCode` `K7QF-2M9D-X4TB`; `readCode` forgives case, spacing, hyphens and
  I/L/O; `findCodes(text)` for a pasted sheet of form answers — a code as the site shows it (no I, L, O, U; a digit) before
  one that needs a letter forgiven, and of overlapping runs the one written as one thing, so `code K7QF-2M9D-X4TB` and
  `Mary K7QF 2M9D X4TB` both give the code (Tally's review, 16 Nov).
- **The keys, as text:** the site's public key is base64url of the 65-byte point; Tally's is `TALLY1.` and the same (what
  Croix pastes into the cockpit); private halves are JWK and stay where they were made.
- **Proving a pairing:** `newTrial(code, now)` is the made-up record the site locks when a Tally key is pasted;
  `words(nonce, sitePub, tallyPub)` gives the four words both ends show — only a Tally that opened the trial knows its nonce,
  and the words change with either key.
- **`check/seal.js`** (no unit, no browser; `tools/check.sh` runs it): a record comes back as it went in, small and at the
  log's largest; every byte of a locked record changed in turn, bytes cut and added, none opens; another Tally's key, another
  site's key, another code; a record locked by someone holding Tally's public key and not the site's key is not shown; the four
  words; and `check/seal_vector.json` — a record locked on 16 Nov 2026 with keys made for that file — must open, so the format
  cannot change under records already turned in. It prints the time to lock and open the largest record (about 3 ms each).

## 16 Nov 2026 — the proctor and the log (`proctor.js`, `trace.js`)
The third stage of the test the site grades (`practice/exam/DESIGN.md`, "The log" and "The log's shape"). Croix, 15 Nov: a test
mode — *full screen, the times a student navigated away shown on screen, the questions hard to copy*; of a student who leaves,
*"Count it and show it. Give me the option in the cockpit to turn on lock or end after x amount of times."*; of the record, *"I
want literally all the data that is possible to get."* Both files are on the test page only, before `exam.js` (`build_exam.py`);
no practice page, teacher copy or FAST page has them, and no shared file has a hook for them: they watch the page from outside.
- **Full screen at Start.** `exam.js` calls `Kit.Proctor.enter()` inside the Start press (a browser asks for a press). Where the
  browser allows it Escape is kept for the page (`navigator.keyboard.lock`), so Escape closes the calculator without leaving full
  screen; a press and hold still leaves. A test begun with no press (New test) opens under a cover with **Start**, which counts
  nothing.
- **Away.** The page hidden (`"tab"`: another tab or app), the window without focus (`"window"`: `document.hasFocus()`, polled
  five times a second, so a click into the calculator's frame, part of this page, is not away), out of full screen where full
  screen is available (`"fullscreen"`), or the page loaded again mid-test (`"reload"`). One leaving is one entry however many
  signals fire, from the first signal to the press that brings the student back, and its kind is the strongest seen (reload, tab,
  window, full screen). A loss of focus shorter than `GRACE` (1 s) with the page never hidden is logged nowhere and counted
  nowhere, so a stray system pop-up never locks a child out.
- **The cover.** While away the sheet is covered: opaque (`--ground`), everything under it `inert`, nothing under it readable;
  its one button, **Back to the test**, takes the focus and brings the student back, into full screen again (its press is the
  gesture). Escape and Tab do nothing there. The bar shows **Left the test: 2** once the count is not zero: solid coral with the
  alarm's ink, the only coral on the page; on a phone it shares the answered line, so the clock and the buttons keep one row.
- **The rule** comes from the site at start (`{leave, after}`). *Count only*: nothing more. *Lock after N*: from the Nth leaving
  on, each leaving locks — **Locked. Ask your teacher.**, one box, **Unlock**; the code goes to `POST /api/test/<id>/unlock`; a
  right one goes back to the test (and into full screen); a wrong one clears the box and shakes it (not with reduced motion) and
  says nothing; after the site's five tries a minute (`429`) the box and Unlock wait a minute. *End after N*: the Nth leaving
  finishes the test as it stands (`ended: 'left'`), and the end panel says **Test ended: left the test 3 times.** The end panel
  always says **Left the test 2 times · 1 min 5 s** when the count is not zero, from the log's `away`.
- **Not copied.** Outside the answer boxes and scratch notes the sheet cannot be selected (CSS and `selectstart`), copied, cut,
  dragged, right-clicked, printed or saved: Ctrl/⌘+C, X, A, P and S, the context menu, `dragstart` and `beforeprint` are stopped
  and each is a `blocked` entry; printed, the test page is nothing at all (`exam.css`). The boxes and the notes keep typing,
  selection and paste; a paste into an answer box is counted in that part's `pastes`.
- **The log** (`trace.js`), in exactly the pinned shape — `v, t0, t1, q, visits, parts, calc, scratch, away, blocked, idle,
  device, fails, drop` — with `device.fs` added to the shape (full screen available on this device). Every `sec` is the
  difference of two `at`s, so the visits add up to the test's length. The question on the screen comes from the page's own
  `at()`; a part's values from the page's saves (`exam.js` hands each `S` on), `"typed"` for a keyboard's input, `"keypad"` for
  the kit's on-screen keypad (its input is the page's own, not the browser's), `"tap"` for a choice, a number line or a circle
  graph — the first 4 and the last 8 kept, `n` counting all; the calculator's openings from its panel (`fast` or `ti`, calc.js's
  ids) and scratch paper's from its panel (Notes or Grid), a new entry when the calculator, the tab or the question changes; what
  is on scratch paper at Finish from `scratch.js`'s own saved entry, 4 KB in all (the longest notes cut first, to one length that
  fits; then the largest grids' last things); `idle` each stretch over a minute with nothing typed or tapped, never counted
  while away; the device from `navigator.userAgentData` where there is one (else the user-agent string), the time zone's name,
  the kit's dark and Larger text, and zoom as the window's outer width over its inner (a browser's zoom step within 3%). Caps:
  300 visits, 100 of each other list, `drop` counting the rest. It is kept under `exam.log.<test>` (half a second after a change,
  every 5 s, and when the page goes), so a reload loses nothing, and removed once the record is sealed. It never makes a request.
- **Finish** asks in the bar with the list's words, **Finish** and **Back** (the practice page's question counts the blanks and
  says Keep working). After Finish a question with only some parts right is **Not right** in the list.
- **The words.** The test page shows only DESIGN.md's list (and New test and Copied, from stage 2): the map has no heading or
  legend and on a phone shows its buttons in place of the drawer's line; "Question 4 of 16" is read to a screen reader only (the
  number is on the question and the map); the unit's typing tip is not shown. The calculator's and scratch paper's own panels
  and the ⋯ menu keep their words (`BUILD_NOTES.md` lists them for Croix).
- **Checked** (`check/exam_page.js` part 7, run by `build_exam.py`, against `check/exam_site.js` in Chromium): full screen asked
  for in the Start press; one leaving of each kind on questions 1, 2 and 3, logged with its kind, length and question and counted
  once, the cover over the sheet at 25 points with the sheet inert and the focus on Back to the test, Escape and Tab staying on
  it, back into full screen; a blur of 0.45 s and a click and typing in the calculator's frame, nothing; the coral count and
  nothing else coral; a drag across the sheet selecting nothing, and Ctrl+A, C, X, the context menu, a drag, Ctrl+P, Ctrl+S and
  the print event doing nothing and logged; printed, nothing; typing, Ctrl+A, copy and paste in an answer box and in scratch
  notes, the paste counted; an idle stretch (the page's clock moved on 75 s); a failed save; a reload mid-test (the log the same,
  one `"reload"` more, the cover); Finish's question; the whole log at Finish against the session (every field, the visits in
  the session's order adding up to the test's length, typed and tapped values, the calculator's openings, scratch paper's
  openings and its notes and point, four leavings, eight blocked, the idle stretch, the device, one failed save, nothing
  dropped); the end panel's line; the log gone after the seal; no request but the page, the test routes and the calculator
  opened. Lock after 3 on a touch tablet: the keypad's key logged `"keypad"` (on a part whose kind of box shows keys; M7 Units 7 and 13 have no keypad); locked on the third; five wrong codes, the box
  shaking only without reduced motion; the sixth try `429` and the box waiting; the right code; locked again on the fourth; the
  record's `unlocks` 2. End after 3 at 390 × 844 in dark: finished as it stood, both lines, the record's `ended`. The caps (the
  visits' and the blocked list's lowered through `Kit.Trace.CAP`), a part's 15 values, 4 KB of scratch paper. The visible words of
  every state (the start, a question, can't reach the site, Finish asked, Grading…, the end panel, locked, ended, closed), and
  the words in `exam.js` and `proctor.js`. With `--shots`: the start, a question, away, the bar, locked and the end panel, light
  and dark, at 1366 × 657 and 390 × 844.
- **The start code** (16 Nov 2026, after the review of the site's side; `practice/exam/DESIGN.md`): when the site's status says
  `{open: true, pin: true}`, the start screen has one box over Start, *Start code* its placeholder and its label, focused,
  upper-cased as typed, Enter starts; Start sends `{course, unit, pin}` (upper-cased, spaces stripped); `403 {error: 'pin'}`
  shakes and clears the box as the unlock box does, and `429` makes the box and Start wait a minute; no other words. A reload
  of a started test never asks. With a start code asked for, New test goes back to the start screen and its box. The stand-in
  has the same (`cfg.startCode`, a code per opening living 15 minutes on its clock, `POST /teacher/api/test/pin`), and a test
  belongs to its opening there too (save, read and unlock `403 closed` once it is over; finish then commits the last saved
  answers, `ended: 'teacher'`; the record's `site.opened`). Checked (part 8): no box with it off; with it on the box, empty,
  wrong and lapsed codes refused with the shake and no new words and no test started, a new code, the right one typed in lower
  case with a space, a reload asking nothing; with `--shots` the start screen with the box, light and dark, 1366 × 657 and 390.
- **A test over in the middle** (16 Nov 2026): a save, a read or an unlock answered `403 {error: 'closed'}` — Croix closed the
  test or opened it again, or the test's time allowed ran out — and the page finishes at once, as Finish does (Grading…, then
  the results); the site commits what it last saved. No words of its own. Checked (part 8): the unit opened again mid-test,
  the next save refused, the page finished, the record the last saved answers with `ended: 'teacher'`.
- **One start a browser, an opening; the end of the time** (16 Nov 2026, after the second review of the site; CHANGES-16NOV §10).
  The page makes a random id once (`exam.dev`, 32 hex from `crypto.getRandomValues`; in memory only if storage is refused) and
  sends it with Start (`{course, unit, pin, dev}`); a second start from it in the same opening is `403 {error: 'again'}`, shown
  as a refused code is — the box shakes and clears, and with no box Start (or New test) shakes; no word. Start, a reload and
  every save answer with `ends` (ms, the site's clock), when the test stops being live; the page keeps the newest, saves 3 s
  before it and finishes 1 s before it by the ordinary Finish, so what was typed up to then is committed (a finish after `ends`
  would commit only the last save), and it follows an `ends` moved later. It reckons on the site's clock (the device's plus
  the offset from the site's `now`), so a device clock that is wrong changes nothing. The stand-in keeps the id's hash on the
  test, answers `ends` (the opening's `until`) and has `POST /teacher/api/test/extend`. Checked (part 9): a Start from the same
  browser in the same opening refused with the shake, a malformed id `400`, storage refused still starting; New test refused in
  the same opening and starting after a new opening; with the device's clock an hour ahead, an `ends` moved later by a save's
  answer and followed, a digit typed 1.6 s before `ends`, the test finished by itself before `ends`, the record holding it.
- **Never stuck, never losing work, never looking like they left** (16 Nov 2026, after the review of the test page;
  CHANGES-16NOV §11, `/home/claude/reviews/test-page/REVIEW.md`). When the site has ended a test (`403 closed` or `409
  finished` on a save, a read, an unlock or the reload's GET) the page goes straight to grading and the seal, whatever cover is
  up — a locked child included. A save, a Finish refused 429 or 5xx, a grade step and the seal that fail are tried again by
  themselves (5 s, 10 s, 20 s, then every 30 s; at once on `online`), the line and Try again up meanwhile; `409 order` takes
  the site's `next`; `409 grading` on the seal grades again; a Finish refused for good puts the child back in the test, the
  proctor on again (Start first, which counts nothing). Start answers the same test again while it is open (a lost answer, a
  mistaken New test), and New test never takes a result off the device until a new test has started. The screen is kept
  awake. A reload whose GET is refused goes on from the device's copy (the rule, the start time, the form link) and asks
  again; the test's id, token and the browser's id are in sessionStorage too. End after N holds across a reload. The
  not-open screen asks again every 20 s and has Try again. Ctrl/⌘+F, Ctrl/⌘+G and F3 are stopped and logged as `find`; a
  touch long-press is not `menu`. The log is never over 60 KB. Turn in is a real link; the results are a live region and the
  focus goes to the code; lengths come from `performance.now()`; nothing runs off a 390 px screen at 200%; a second tab of a
  finished test shows the code. The stand-in: the same test again for a `dev` whose test is open, `409 finished` on unlock,
  Lock refused with no code. Checked (part 10, one claim each, the review's probes in essence) on four units, M7 Unit 7's
  circle graph among them.

## 16 Nov 2026 — see the test (`exam_show.js`, `exam_show.css`, `check/exam_show_page.js`)
Croix, 16 Nov, 6:34 pm, after his first dummy run: *"That's really excellent! … Is there any way to have it be able to show me
the exact questions as well?"* The record holds the seed, so the unit's teacher copy can draw the test again.
- **The address:** Tally opens `…/teacher/<course>/unit-<N>/practice/#test=<payload>` in a new tab; the fragment never reaches
  the site. The payload is base64url of UTF-8 JSON `{v: 1, course, unit, seed, cv, kit, code, points, of, parts: [[id, answer,
  result, key], …]}`: the record's own fields, the parts in the record's order, `answer` the text Tally made readable,
  `result` right | almost | wrong | blank | unread, `key` the record's key exactly (a string or a list). It never holds a name.
- **Drawn, then proved:** `exam_show.js` reads the fragment before `ui.js` runs, then draws the seed with the page's own pool
  (`Kit.ExamPool.draw`, the cards `check/exam_page.js` holds the test page to) and shows nothing until the drawn test is that
  test: the same number of parts, the same ids in order, every key equal to the record's. Otherwise one plain line and a link
  back: "This link doesn't hold a test." (it cannot be read, or holds no parts or more than 200), "This link is for A7 Unit 6;
  this is M7 Unit 10.", "This unit has changed since this test was taken, so its questions can't be redrawn here. Tally still
  has every answer and key." A content version that differs while the proof holds: the test, with one quiet line that the
  wording may have been edited since. The address is left at `#test=…`, so a reload shows the same.
- **The view:** the head (Test as drawn, the unit, its title, the score, the code as `XXXX-XXXX-XXXX`, the number of
  questions, Print, Back to the teacher copy); every question as the page drew it, under its section's name, still (no box,
  choice, slider or button takes a press or the focus; the box, a graph's controls and Check are not shown); under each part
  its verdict (Right, Almost, Not right, Blank, Can't read), what was answered (as text — "Blank" when blank) and the key, typeset
  by the page (`PracticeKit.keyHtml`: a number line or circle graph drawn). The kit's light and true dark, a tablet's width,
  and print (the head once, a question never split when it fits).
- **Nothing leaves, nothing stays:** while it shows a test the page makes no request (fetch, XMLHttpRequest and sendBeacon
  refuse; the approvals' and Tests A and B's requests with them) and localStorage and sessionStorage are kept in memory for
  the visit, so the practice page's own saved state is exactly as it was. Everything from the payload is text (`textContent`),
  capped: 200 KB, 200 parts, 400 characters a string. Without `#test=` the file does nothing.
- **A student page never has it:** `build.py` adds the two files to a teacher copy only (`TEACHER_ONLY`) and hashes them for a
  teacher copy only, and `check/run.py` does the same, so a student page's sources and its CHECKED stamp are byte for byte what
  they were (M7 Unit 10 and A7 Unit 3 built with a plain `build.py` before and after: the same bytes).
- **Checked** (`check/exam_show_page.js`, run by `run.py` for every teacher copy): a seed drawn on the copy made into a payload;
  the cards shown are that seed's sheet, in order; every part's verdict, answer and key; answers that look like markup (a script
  tag, an `img` with `onerror`) stay text and run nothing; nothing in a card takes the focus; a reload shows the same; nothing in
  storage changed and no request but the page; refused, with its line, a link back and no card: a key changed, another unit's,
  another seed, junk, not JSON, no parts, too many; another content version shows its line; without `#test=` nothing is
  different (no view, `#set-N` as before); the student page does not hold the file. With `--shots`: light, dark, 400 px, the
  print as a PDF, a refused line.

## 16 Nov 2026 — lesson tests (`exam_lesson.js`; `exam.js`, `exam_unit.js`, `exam_show.js`, `exam/build_exam.py`, `check/exam_site.js`, `check/exam_page.js`)
Croix, 16 Nov, 8:12 pm: *"apply that across all of the practice tests, so I can test on a specific unit or lesson to test on"*;
its size, *"8, like a practice set"*. The design and the contract: `practice/exam/DESIGN.md`, "6. Lesson tests".
- **Drawn in the teacher copy** (`exam_lesson.js`, teacher builds only): a lesson choice's 8 items (bank.js's quotas: 6 + 2
  high rigor, a two-lesson day 3 + 1 and 3 + 1; one of each Cadence template before a repeat) as a pure function of the unit,
  the scope and a 128-bit seed — no "used" memory, no approvals, salted `test`. For the seeds being drawn `Unit.generate` gives
  the set as one section (bank.js's kit items); `Kit.ExamPool.draw` does the rest as for a unit's form, proof included. The
  form adds `scope` and `bank` (Cadence ids); its pub `scope`, `lesson`, `qids`, the lesson's head and keypad.
  `Kit.ExamLesson`: `lessons()`, `draw(n, scope, seeds)`, `sheet(seed)`, `items(scope, seed)`, `withSet(scope, seeds, fn)`.
- **The test page** (same file, same address): `exam.js` shows the lesson's head on the start screen (from `status`) and the
  pub's title on the test; a lesson item's ID comes from `pub.qids` through the stub (`exam_unit.js`: `item.bank = {qid}`) and a
  `Kit.Bank` of one function (`qid`); no bank, no bank.js on the page.
- **The bundle** (`build_exam.py`): `kit/bank_node.js` (bank.js's text, unchanged, in a function of a window), `index.js`
  `UL` (the unit as bank.js makes it, with no bank loaded) and `lessons`, `lesson_sample.json`; refused unless `UL` judges the
  lesson sample every part right. About 42–56 KB more for a unit with a bank (bank_node.js 32 KB, the lesson sample 8–21 KB, index.js about 2.5 KB); 25 bytes for a unit without one.
- **See the test:** the payload's `scope`; drawn again with `Kit.ExamLesson` and proved as a unit's; the head names the lesson.
- **The stand-in** (`check/exam_site.js`): a pool a scope, `open {scope}`, one test of a unit open at a time (409 `open`),
  `status {open, pin, scope, name}`, `hiddenBank`, the record's `scope` and `scopeName` (a unit's record as it was).
- **Checked** (`check/exam_page.js` part 11, every lesson choice of the unit: 3 forms each): the copy's lessons are the
  bundle's; every form 8 questions, the pure pick's ids, proved in the page and under Node by `UL`; every pub on the list with
  no key, accepted form or worked solution in it; the test page holds no bank; for every lesson its first form's cards on the
  test page are the copy's sheet, under the lesson's head; a whole lesson test through the stand-in (the site's, the bundle's
  and the practice page's judge agree; the record's scope); one test open at a time; a hidden item's form left out; 390 px
  dark; each lesson's form drawn again on a fresh copy, the same. `check/exam_show_page.js`: a lesson test shown and proved,
  the head naming the lesson; refused without its scope or with a lesson the unit has not.
- **Not secret:** a lesson's bank (~60 questions) is what its students practice on; a lesson test is a check on a lesson, not a
  sealed unit test.
- **A student page never changes:** `exam_lesson.js` is in `TEACHER_ONLY`; nothing a practice page is built from changed (M7
  4, 7, 8, 9, 10 and A7 3, 4, 5, 6 built with a plain `build.py` on their old stamps: the same bytes, the same as published).

## 27 Nov 2026 — a line the student graphs (`lgraph.js`)
Croix, 27 Nov 2026, 4:11 pm: *"Build the practice test"* — A7 Unit 10's, Linear Relationships. Asked how a student answers "Graph
the line", he chose *"Plot on a grid"*: the student places points on a coordinate grid and the line is drawn through them. A part of
kind **`lgraph`** (`lgraph.js`, on the model of `cgraph` on every surface) asks for that graph, built, not chosen. The contract is the
unit's plan's ("The contract: part kind `lgraph`"); what it left open is said below.
- **The authoring shape:** `{kind: 'lgraph', grid: {x: [-6, 6], y: [-6, 6], xs: 1, ys: 1, xn: 2, yn: 1, xname: 'x', yname: 'y'},
  line: {m: '-3/4', b: '2'}, domain: [0, 8]?, title?: '…'}` — the window in the story's numbers, a grid line every `xs` (`ys`), a
  number on every `xn`-th (`yn`-th) line **counted from the origin** (so 0 is always numbered, as the paper's figures number them),
  the axis names; the key y = m·x + b in exact strings (an integer, a decimal or p/q); a story's `domain`, the part of the line from
  x0 to x1. `Kit.LG.check(part)` says what is wrong ('' when nothing): the window holds the origin on grid lines, and a story's
  window has it as its corner; m and b exact (a number that is not an integer is refused: write `'0.75'`); at least two of the
  key's points on grid intersections inside the window (and the domain); a domain's ends in order and inside the window; 2 to 30
  squares each way. The student's answer is the points placed, `[['0', '2'], ['4', '-1']]`, exact strings on intersections, in
  the order placed, at most three, `[]` when nothing is placed; `keyText` is `lgraph:0,2|4,-1` — the y-intercept (or a domain's
  first end) and the next of the key's grid points, or a domain's two ends when both are intersections. **Right** when the points
  are distinct, all on the key's line and, for a domain, all inside it.
- **On the screen** (`ui.js`, `kit.css`): the grid is the practice paper's (its Q8 and Q9 figures): light grid lines, the axes in
  the pen, the numbers along the left and the bottom edges (as the figures set them, so a point on an axis never sits on a number),
  a short axis name ("x", "y") at its axis's end and a long one ("time in hours") under the x numbers or over the y-axis. It is drawn
  about 300 units wide and fills the column, so at 360 px a unit is about a pixel: every number at 12.5 px or more, a −6…6 grid's
  square about 21 px, a 0…8 by 0…12 story grid's about 32 px; the squares are square; on a wide screen it is at most 28rem, and
  no taller than about two thirds of the window. **Points:** a tap or a click snaps to the nearest intersection and places a
  point there **on release**; while the pointer is down a ghost point (turquoise with the ink's edge, the one live thing) and its
  row and column follow the nearest intersection, and a readout pill says it, "(2, −1)", in the top corner away from the ghost — a
  thumb covers the point it is placing, not the row, the column or the pill. A tap on a point takes it away; a point can be dragged
  to another intersection. The grid and a margin around it are the touch zone (`touch-action: none`: a touch there plots and
  does not scroll), so the edge intersections are easy to reach; a touch on the numbers or the names scrolls as usual. The margin
  is 0.6 of a square but never more than 8 units, so it ends before the axis numbers, which start 10 units from the grid (28 Nov
  2026, ruling 19: on a story's grid, squares of 31–45 px, 0.6 of a square covered the numbers, and a thumb swiping up on the "4"
  placed a point instead of scrolling). The zone is
  an HTML box laid over the drawing (`.lgtz`, gone once the grid is locked): Chrome honors `touch-action` on HTML and not on an SVG
  shape, and with a shape in the drawing a finger's drag scrolled the page and lost the drag. Two points
  draw the line across the window, clipped to it — a `domain` part's too (28 Nov 2026, ruling 20, amending the contract's "only
  between the domain's ends": a wrong line cut where the key's domain ends told the student where the graph ends; a story's window
  starts at (0, 0), so a falling line ends at the x-axis). A domain is for judging and for drawing the KEY only. A third is the check (with three not on
  one line, the line is drawn through the first two and the live line says which point is off it); **never a fourth**: the line
  under the grid then says "Three points at most. Tap a point to take it away." Points are filled dots in the pen, 12 units
  across; the line is the pen at 2.5 px whatever the size (non-scaling strokes). **Keyboard:** the grid is one Tab stop
  (`role=application`, "coordinate grid", "Coordinate grid, question 8. Arrow keys move one grid line. Space places or takes away
  a point."): ← → ↑ ↓ move a cursor one grid line, Home to the origin (a `domain` part: its first end's column, on the x-axis),
  Space or Enter places or takes away a point at the cursor; Start over clears it. The cursor is a turquoise ring with the ink's
  edge and dashed guides, shown only while the keyboard is in use on the grid (a Tab to it, an arrow, Space) — never after a tap,
  where Chrome counts the focus a tap gives as the keyboard's and a ring would sit on the point just placed (the class `lgkb` on
  `<html>`, so a question's own markup is the same however it was answered: the test page's reload check compares it). Two polite live lines: the state ("2 points: (0, 2) and (4, −1). The line through them is drawn.", a story's too) and the cursor as it
  moves ("(2, −1)", "(0, 2), a point"). One muted line under the grid says what to do ("Tap two points on the line. The line is
  drawn through them."; not printed). No typing, so no keypad. **The look in the dark:** the grid lines `#60676F` on the dark
  paper (3.2:1) and `#8A94A0` on white (3.1:1) — light beside the axes, and still ≥ 3:1 as every figure line is; nothing moves, so
  reduced motion changes nothing.
- **Judging** (`Kit.LG.judge(part, answer, ctx, Unit.judge.lgraph)`): not counted yet, never a try — nothing placed ("Tap a point on
  the grid to start."), one point ("Place a second point. Two points make a line."), two the same ("Your two points are the same
  point. …"). When wrong, the card names ONE thing, `which`, in the contract's order: `'points'` (three points not on one line),
  `'start'` (the line misses the y-intercept, or a domain's first end when it is not at x = 0), `'slope'` (through the start, another
  slope; a vertical line too), `'domain'` (the right line, a point outside the domain). A unit gives its own words with
  `judge.lgraph(part, which, answer, ctx)`, else the kit's line for `which`. The kit's rungs follow the same order — the start
  point, one move with the slope, the line — and Hint 3 ends with a check ("Check: when x is 4, y = −3/4 · 4 + 2 = −1. …"), then
  the key's line drawn with its words. First-try scoring, the streaks, Try a similar one (a fresh grid in focus), the ladder, Show
  me how, *Like the real test*, saving and restoring (the points), the pager's map (answered with two points): as `cgraph`.
- **Paper:** the worksheet and every printed test form print the part's line (`view.line`; when a unit gives none, "Graph the line on
  the grid.") over the blank grid — squares of 6 mm, more when the drawing's numbers would print under about 9 pt (`paperMM`), the
  grid lines light grey, the axes, numbers and names black — and nothing else. The keys (the worksheet's, the make-ups', Tests A
  and B) draw the key's line, or its domain's segment, in ink with its two points and its words ("The line through (0, 2) and
  (4, −1)."; "The segment from (0, 12) to (8, 0)."). The teacher copy shows the key's graph under the item on screen; on a pinned
  form the graph stays (New version changes its numbers). My results draws the student's own points and line (across the window) with the live line's
  words; the test as drawn (`exam_show.js`) draws them too, the line across the window, from the answer read back as points on the grid's intersections
  (`Kit.LG.parseAnswer`: `lgraph:0,2|4,-1`, "(0, 2), (4, −1)" or JSON pairs — nothing of the text but its numbers reaches the
  drawing); its card above is the question as drawn, still — the line under the grid and Start over hidden as a circle graph's are
  (`exam_show.css`), the grid out of the Tab order and disabled.
- **The all-multiple-choice paper** prints four graphs two by two under "Which graph shows the line?" (`view.mcLine` may say more):
  the key and three wrong lines, each a line alone on the part's own window — no dots, which would mark the key — the unit's
  (`Unit.choices(part)` → `[{m, b, domain?}]`, each a named mistake, the likeliest first) and then the kit's: the slope's sign
  flipped; rise and run swapped (m → 1/m); b negated; then m + 1, b + 1, b − 1. All four are drawn alike, each line across the
  window, the key's too — no choice a shorter segment (28 Nov 2026, ruling 20; a `domain` a unit gives a choice is not drawn), so two
  choices are the same when their lines are; each differs from the key and the others and shows at least a square of line on the
  window (b negated on a story's grid shows nothing, and is passed over). Each graph is printed at its own width in mm
  (`Kit.LG.choiceMM`), its numbers 3.2 mm, 9 pt, as the blank grid's floor (28 Nov 2026, ruling 26: they printed at 7.9 pt, the
  drawing shrunk to its column); the four take the page's whole width, two by two (no indent: a graph is at most 71.1 mm). The key's row draws the key with its words; its place among the four comes from the
  question, as for every part.
- **The test** (`exam_pool.js`, `exam_unit.js`, `exam/server.js`, `exam/build_exam.py`): the skeleton carries a part's `grid` and a
  story's `domain` (the window the student plots on, and where Home goes) and never its line; the stub drops a `line` if one ever came. `exam/server.js` requires `lgraph.js`, so the site's bundle carries it; the
  test page inlines it after `cgraph.js`; the pool proves each test with the key's points and a wrong answer (`LG.keyAns`,
  `LG.wrongAns`).
- **Nothing changes for a unit with no `lgraph` part** (but, by the rulings of the same evening in the boxes section above, a row of
  boxes too wide for its line wraps as even columns, and a keypad key may say `set: true`) but the page carrying one more inlined script (`lgraph.js`, after `cgraph.js`;
  `build.py`, `check/run.py`'s hash, `tools/practice_kit.py`'s manifest), one more custom property on `:root` (`--lgGrid`), and on a
  teacher copy the map for `exam/server.js` naming `../lgraph.js` and two more classes hidden in the test as drawn. Proved on the
  courses as they stood (A7 `2fac9dd`, M7 `827a71d`; this kit vendored into detached worktrees of each): `check/run.py` passes with
  the locks unchanged on A7 Units 6 and 11 (and Unit 11's teacher copy) and M7 Units 7 (and its teacher copy), 10 and 13;
  `check/pack.js` and `check/exam_server.js` pass on A7 Unit 11 and M7 Unit 7; and A7 Unit 11, M7 Unit 7 and M7 Unit 10, 20 sets
  each, were built on the old kit and on this one and opened side by side in Chromium, every question on one screen — the sheet's
  DOM (`main.sheet`), the end panel, the bar's score and the set's saved record after load, after each part was answered with its
  key and checked, and after Finish: identical (the clock's readings and the record's times aside).
- **Checked:** `check/page.js` part Y (`check/lgraph_page.js`, a unit with an `lgraph` part on sets 11, 4821, 12–15 or 1–300; else
  skipped): the untouched grid (its numbers and names as `lgraph.js` lays them out, no point, Start over disabled, the line under it,
  the live line, no text box, 44 px, nothing past 390); a tap (the ghost and the readout on the far side while down, the point on
  release, the focus, no cursor, the saved point, the live line), a second tap and the line, a tap that takes a point away, a drag;
  the keys (Home, → ↑ ← ↓, the cursor's words, Space places, Enter takes away, the cursor on a point); a third point on the line and
  never a fourth; nothing placed and one point not a try; the key placed by the keys, kept by a reload, ✓ on the first try with its
  point and locked; three points off a line, the start and the slope (and a story's domain), each judged on its own `which`, its
  own line, one try each; Hint 3 ends on the key's line with its words; Try a similar one; a story's segment between its domain's
  ends and Home at its first end's column (a story whose line goes on inside the window past its domain, when a set has one: only
  there can a point be placed past the domain, and the segment's ends be told from the window's edges); the worksheet's blank grids (squares ≥ 5 mm, black ink, no controls, under each part's
  line) and the key's lines; on a teacher copy the key's graph under the item, Tests' blank grids and their keys' lines, the
  all-multiple-choice paper's four different lines, no dots, under its line; a touch screen at 390 and 360 (two taps and the line,
  a touch just past the corner snapping to it, a finger dragging a point as a phone sends it — CDP touch events, so `touch-action`
  decides — with the ghost following and the page still, a finger on the numbers scrolling the page and changing nothing, squares
  ≥ 18 px, numbers ≥ 12.5 px, no keypad, nothing past the edge); the pager's
  map; every stroke and word ≥ 3:1 in the dark; nothing moving. `KIT_LG_SHOTS=<folder>` saves screenshots of each state at 390 and
  1280, light and dark, and of the paper. Every other page check that answers questions with their keys answers an `lgraph` part
  through `check/lgraph.js` (the keyboard: Start over, Home, the arrows, Space); `check/mc_page.js` reads the four lines;
  `check/set_page.js` the check code; `check/variety.js` counts the line's m and b, the window, the steps and a domain among a
  version's numbers; `check/times.js` reads the kit's lines and the unit's, `check/walk.js` and `check/help.js` its steps;
  `check/pack.js` the points round-trip exactly; `check/exam_server.js` and `check/exam_page.js` answer it (the key, a wrong
  answer, one point, other points of the line in another order); `check/exam_show_page.js` draws the student's points from each form
  an answer comes back in and holds the grid's card still. page.js's Move on flow accepts a graph as the next open part's field.
- **Built against a fixture**, a unit outside the courses (A7 "Unit 90", `a7u90`, nine questions: Unit 10's Q1 — y when x is 0 and
  also proportional?, a number box and a yes-or-no box; an `lgraph` on −6…6 with a fractional slope; a story's `lgraph` with a
  domain, named axes and the y-axis counting by 2; a table → (a) its slope typed, (b) its line; the slope through two points; which
  equation; and three typed questions page.js's flows need, one of them a table of four boxes) with its own check, a teacher copy
  and a test page; it is not kept in Windmill.
- **For a unit author** (A7 Unit 10 first): give the part its shape and `view.line` its line; `view.key` → `Kit.LG.keyHtml(part)`,
  `keyText` → `Kit.LG.keyText(part)`, `view.pre`/`view.unit` '' for it; `judge.lgraph` your one line for each `which` you can name
  (the slope's sign lost, rise and run swapped, the slope and the y-intercept traded, b on the x-axis, a point with x and y swapped,
  a story's scale misread), '' for the rest; `rungs`, `solution` and `walk` for type `'lgraph'` (or none, for the kit's);
  `choices(part)` your named wrong lines `[{m, b, domain?}]` (or `[]`, for the kit's); in your own checks, `Kit.LG.check(part)` on
  every part, the key and the key reversed right, unfinished graphs never a try, each named mistake judged on its own `which`.
  Under Node a unit requires `../kit/lgraph.js`; in a page it is `Kit.LG`.

## 27 Nov 2026 — a term opens its card (`explain.js`, `explain.css`)
Croix, from his tablet on A7 Unit 11's live page: *"When I click on a vocab word, instead of opening in parentheses on the
line, I would like a card to pop up that's the definition and everything else in depth about the word."* A term in the help
(bold, a dotted underline) no longer shows its definition in parentheses on the line: a tap, a click, Enter or Space opens its
card, on every appearance (hints, worked solutions, walkthrough steps, coach lines; the student page and the teacher copy).
- **The card** (`Kit.X.card(id[, from])`, pure, so Node checks read it): the word; *Say it:* when the entry has a respelling;
  the definition, the lead line; then What it means, In symbols, Example (on the help's picture background, pictures
  allowed), Watch out (one item, or two as two separate points with a quiet bar beside each), Related words (a 44 px chip
  each). The glossary entry's fields, and the lead's Watch out rule, are `HELP_STANDARD.md` §3.
- **The dialog** (the end of `explain.js`, the only part that touches the page): one `<dialog>`, made on first use, reused,
  opened modal and appended to `body`. The term carries `aria-haspopup="dialog"`; the dialog is named by its title and
  described by the definition. On a phone (560 px or less) it is a bottom sheet: the screen's width, rounded top corners, up
  to 85% of the screen tall, its own scroll (`overscroll-behavior: contain`). Wider, it is centered, at most 520 px wide and
  80% tall. Lexend, the page's paper and ink, light and dark; its labels in the help's eyebrow style. A 160 ms fade and rise,
  none under `prefers-reduced-motion`; never printed. The focus moves to the title when it opens and back to the term when it
  closes. ×, Esc and a tap on the backdrop (a press and a release both outside the card) close it. A related chip swaps the
  card, "← Back to *word*" walks the trail back, and closing forgets the trail. The page does not scroll under it
  (`html.xlock`, its scrollbar's room kept). Every key pressed inside it stops at the window in the capture phase, so the
  page's own handlers (`ui.js`'s keydown handlers on the document, `teacher.js`'s Escape on the window) never hear it; the
  card's own buttons still work, as their default actions are untouched.
- **The ×** sits at the text's inset from the card's right edge: 16 px on a phone, 20 px wider (the lead, 27 Nov 2026, of the
  first 390 px sheet, where it sat about 8 px in). `check/help_page.js` holds it at 360, 390 and 1280.
- **Android's back gesture:** a modal `<dialog>` is the target of a close request in Chrome 120 and later, so the gesture
  closes the card and leaves the page's `#set-…` alone (no history entry is made). Not tried on a device here.
- **Unchanged:** a term inside an option button stays plain bold (a button cannot hold a button). `X.def` is `X.term` now
  (it spelled the definition out inline). `ui.js`, `pager.js` and `kit.css` are untouched.
- **Checks:** `check/help.js` part K (every term a student can meet has a card; every entry's fields to §3; the Watch out
  rule, as far as a machine can hold it) and `check/help_page.js` part K (the card in Chromium, by touch at 390 and by mouse at
  1280, light and dark, and every card of the glossary at 360, 390 and 1280; its header lists each check). Each unit proves its
  cards' arithmetic in its own `cards_check.js`. `KIT_X_SHOTS=<folder> node check/help_page.js <unit>` saves the card as a
  student sees it. Part L (the lead, 27 Nov 2026): a label on a box (`rect.xlabbg` and its text, a point's coordinates) sits
  centered in a box that hugs it, with even padding, in every card and Hint at 360, 390 and 1280, light and dark.
- First met by A7 Units 11 and 6 and M7 Unit 10: 63 glossary entries, 60 cards (three singulars open their plural's card).

## 28 Nov 2026 — the A7 Unit 10 review's kit rulings (`lgraph.js`, `ui.js`, `kit.css`)
The review of A7 Unit 10's practice page found five things in the kit; the lead ruled (the numbers are the review's,
`A7 Unit 10 Practice Page - Review Rulings.md`):
- **19 — a swipe on a story grid's numbers scrolls.** On a phone a scroll swipe on a story grid's axis numbers placed a point (set
  4821 Q9(b) at 390 px: a thumb on the y-number "4" swiped up 200 px, the page did not move, a third point landed at (0, 10)). The
  touch zone was the grid and 0.6 of a square around it, and a story grid's squares are 31–45 units. Now the margin is 0.6 of a
  square, 8 units at most (`lgraph.js` `ZM`): the numbers start 10 units from the grid, so the zone ends before them at any size.
  `hit()` uses the same margin.
- **20 — the student's line crosses the window.** A wrong line was cut off where the key's domain ends (set 1 Q9(b): (0, 50) and
  (1, 45) stopped in mid-air at (4, 30), telling the student where the graph ends; on the test as drawn too). Now the student's own
  line — the widget's, My results', the test as drawn's — is drawn across the window, clipped to it (a story's window starts at
  (0, 0), so a falling line ends at the x-axis); a `domain` is for judging and for drawing the key only (the key's graph, the
  keys' rows, Hint 3). The live line says "The line through them is drawn." for a story too. On the all-multiple-choice paper all
  four graphs are drawn alike, across the window, the key's too: `Kit.LG.choices` gives every choice `domain: null`, and two
  choices are the same when their lines are. This amends the contract's "only between the domain's ends".
- **26 — the four graphs' numbers at 9 pt.** They printed at 7.9 pt (the teacher copy's Form A): the drawing shrank to its column
  (`.plgc` was 2.9 in at most). Now each is printed at its own width in mm, `Kit.LG.choiceMM(part)` — its numbers (13.5 of the
  drawing's units) 3.2 mm, 9.07 pt, the blank grid's floor — and the four take the page's whole width (`.pchoices.pmc.plg4` has
  no max-width and no indent: a drawing is at most 300 units, so a graph at most 71.1 mm, and two with their boxes and letters need
  177 mm of the 179 mm a Letter page leaves them), two by two.
- **27 — the keypad over its box's row, and a set key spoken by its label.** At 360 the Yes and No keys sat over the y box when
  Q1's boxes wrapped to two rows, and were spoken "Insert yes". Now a box in a later row of wrapped boxes (`.bxcols`) gets the
  keypad inside the boxes' grid, a row of its own just before that row's first box (`ui.js` `placeKeys`, `kit.css`
  `.bxcols > .keys`); any other box as before; a row fitted again (a turned phone) takes the keypad with it (`keysRefit`). A key
  with `set: true` is spoken by its label ("Yes").
- **32 — help on one part is help on its question.** A7 Unit 10's Q9(b) Hint 3 draws the line, which gives Q9(a)'s table away, and
  (a) then still earned "Correct on the first try". Now help opened on a part — any rung, the worked solution (after a right answer
  too), the walkthrough — counts as help on every other part of the same question that is not yet right, exactly as if it had been
  opened on that part (`ui.js` `helpAcross`, from `openRung` and `walkStart`): `R.hinted`, and with the worked solution `R.shown`
  and a first try that is not first, so the scoring (the point, the bulb, the run, the streak and My misses), the saved record
  (`R.via` keeps the parts whose help counted) and My results (its verdicts, the end panel's effort line) are those of help on that
  part. Those parts' own ladders stay shut, and they offer "Try a similar one" as the way to their point, as after their own hint.
  A part already right keeps its record; a fresh one ("Try a similar one") has numbers of its own, so help on it counts on it
  alone. *Like the real test* has no help before Finish, so a test's score is unchanged.
- **What changes for a unit.** Rulings 19, 20 and 26 change only a unit with an `lgraph` part (A7 Unit 10). Ruling 27's spoken
  label changes only a unit with a `set: true` key (A7 Unit 10); its keypad row, only a box in a later row of boxes that wrap,
  on a touch screen (most of A7 Unit 10's 43 boxed places at 360 and 390 px; 4 of A7 Unit 11's; M7 Unit 7's boxes keep one line
  there). Ruling 32 changes the scoring of every unit with lettered questions — but only when a student opens help on one part
  before another part of the question is right; a student who never does scores as before. Where it matters most, a later
  part's help shows an earlier part's answer (a scan of the help's text for the other part's numbers, 300 sets): A7 Unit 6
  Q10 and M7 Unit 4 Q3, Q7, Q12, Q15 and Q16 in every set, A7 Unit 11 Q13, A7 Unit 10 Q9 and M7 Unit 7 Q1 and Q4 in about half;
  the other way, M7 Unit 8 Q20 and M7 Unit 13 Q3 (part (a)'s worked solution shows (b)'s answer) in every set.
- **Proved:** on the fixture, `check/run.py` (the student page and the teacher copy), `check/pack.js`, `check/exam_server.js`,
  `exam/build_exam.py` and `check/exam_show_page.js` pass; the same checks with `163d58a`'s `ui.js`, `lgraph.js` and `kit.css`
  fail on each ruling (part Y: 651 lines short of the window, a story's line cut and called "graph", 7.9 pt, four swipes that
  placed points; part T: "Insert yes" and "Insert no", 31 keypads over the row before the box's own; part B: 15 of 9c's lines,
  9b's effort line; the test as drawn: a story's line cut where the key ends). On scratch copies of the courses (A7 as builder
  U's worktree has it, Unit 10 with it; M7 `827a71d`): A7 Unit 10's part Y, student page and teacher copy, fails on `163d58a`
  (7.9 pt, the y-number 1200 and the x-number 5 placing points at 360 and 390, 743 lines short) and passes on this kit;
  `check/page.js` passes on A7 Units 10 and 11 with this kit (Unit 10's part Q aside: its lock is not its sets on either kit —
  the unit is being changed); and A7 Unit 11, M7 Unit 7 and M7 Unit 10, 20 sets each, built on `163d58a` and on this kit and
  answered side by side with their keys (no help opened, 1280 px): the sheet, the end panel, the score and the saved record
  identical.
- **Checked:** part Y swipes a story grid's y and x numbers at 360 and 390 (CDP touch events) and the page scrolls with nothing
  placed; draws a story's line through the key's points, and through a point past the domain, across the window; over sets 1–300
  under Node (`sweepN`), every `lgraph` part's line through two key points and each of its four choices reach the window's edges,
  no two choices the same line; on the teacher copy the four graphs print their numbers at 9 pt or more at a printed page's width
  (718 px), two by two, nothing past the edge. `check/exam_show_page.js` draws a story's wrong line that leaves the key's domain
  inside the window, and every line, to the window's edges. Part T, on a touch screen at 360 and 390, focuses each box of every
  boxed place that wraps there: the keypad below the rows before the box's own, above that row, over no box, on the screen; and
  every key of the unit's keypad spoken as it should be. Part B (9c), on the first lettered question of sets 1–300: Hint 1 on its
  last part, then (a) right on its first check — helped, no point, the card ("One on your own earns the point"), the bar, after a
  reload, and My results ("✓ First check" with the bulb); the worked solution on (a), then the last part right — "Correct after
  seeing the steps", My results "✓ After seeing the steps", the end panel's "Saw the solution" for every part of the question;
  the worked solution after a right answer counting on (a); a part right before keeping its point; Hint 1 on a fresh one counting
  on nothing else. Part B's five typed parts (9b) are now five questions', and its effort line counts their questions' other parts.
  Each of these fails on the kit before (`163d58a`) and passes on this one ("Proved", above).

## 28 Nov 2026 — the circle graph's touch zone (`cgraph.js`, `kit.css`, `exam_show.css`)
The lead, after M7 Unit 7 on a phone: a finger dragging a circle graph's line scrolled the page 179 px and the line stayed (taps
worked). The ring of marks and the handles were SVG shapes with `touch-action: none`, which Chrome ignores on an SVG shape — the
grid's lesson of 27 Nov. Ruled: an HTML touch zone over the drawing, as the grid's, ending before any label a swipe should scroll.
- **The zone** (`cgraph.js` `zoneHtml`, live drawing only): `.cgtz`, a box over the whole drawing (`.cgc` is `position: relative`
  now), `touch-action: none`, its shape a `clip-path` polygon — Chrome's touch-action honors the clip, so a touch outside the
  shape scrolls. The shape is the ring from `RING0` (0.7 of the radius) out to `ZOUT` (14 units past the circle), every 3°, each
  corner the tightest of the degrees its edges span, ending 2 units (`ZGAP`) short of every label: the numbers round the circle
  (near a number's corner, at 60° for one, the zone ends at the rim, so a line is dragged by its outer part) and the names, inside
  the circle (the ring's inner edge moves out past them) or beside it. A name moved by naming moves the shape with it: the zone is
  drawn with the picture. A finger inside the circle, on a number or on a name scrolls; a tap works anywhere, as before. The ring's
  SVG path and the handles stay, for the pointer and the checks.
- **Only where a finger may touch:** `@media (any-pointer: coarse)` shows the zone; with a mouse only it is `display: none`, so
  under a mouse the marks keep their hover and nothing is different. A locked graph and the test as drawn hide it.
- **What changes:** only a unit with a circle graph (M7 Unit 7), and there only on a touch screen.
- **Checked:** part V (`check/cgraph_page.js`) at 390 and 360 px with real touch events (CDP): a finger drags a drawn line one mark
  along the ring — the line moves, the ghost and the readout follow, the page holds still; `elementFromPoint` (which honors the
  clip) finds the zone on the ring at 0.9 of the radius at every mark clear of a label, and on no number's or name's box (its middle
  and corners); a finger swiping on the number 90°, on a name and inside the circle scrolls the page and changes nothing.
- **Proved** on a scratch copy of M7 Unit 7 (`827a71d`; its full `check/run.py` not run): part V passes on its student page and
  teacher copy with this kit; with `929fcf7`'s code it fails — "a finger dragging the line at 120° to 150° left
  [Smoothie 120°, …] (the ghost 0, ""), the page moved −87 px" at 390 (−75 at 360), and the ring is the zone at none of its
  marks.
  Built on `929fcf7` and on this kit and answered side by side with their keys, 20 sets at 1280 px, no drag: the sheet, the end
  panel, the score and the saved record identical once the new `.cgtz` is set aside (520 snapshots, one circle each).

## 28 Nov 2026 — the grid's numbers: a comma from 1,000, and never touching (`lgraph.js`; A7 Unit 10's third pass, rulings 49 and 51)
- **51 — the thousands comma.** Axis numbers of 1,000 or more had none (set 12000 Q9(b): "1000, 1200"; the live line "(8,
  1400)"), though the rest of the page writes "1,000". Every number the graph shows or speaks now has it from 1,000 up — the axis
  numbers, the readout, the cursor's words, the live line, the key's words, the four graphs' words, the ladder, the kit's judge
  lines, the drawings' labels — through `fmt` and `fq` (`grp`: the integer digits only, never a decimal's tail; "1,234.5",
  "−12,345", "−1,500/7"). `kstr` is unchanged, so `keyText` ("lgraph:8,1400"), the saved points, `parseAnswer` and the points'
  data stay plain. The axis numbers' widths are measured with their commas, so the margins make room for them.
- **49 — the axis numbers never touch.** On a −8…8 grid numbered on every line the negative x numbers ran together ("−8−7−6…",
  −0.4 px apart at 1280; a −7…7 one 2.0 px at 360). The unit's half: a grid wider than −6…6 numbers every second line. The kit's
  half, part Y: every grid kind of the unit (each `lgraph` part's window, steps, numbering and names over set 4821 and sets
  1–300, and a part of the check's own whose axis counts to 2,000) is drawn as the page draws it — the widget, in the part's own
  column — at 360, 390 and 1280 px, and every two neighboring axis numbers must be at least a space apart: 0.3 of their drawn
  size, side by side on the x-axis, and beyond a digit's height on the y-axis (a −6…6 grid numbered on every line is 4.8 px apart
  at 360, its space 3.8). The drawn numbers are held to the comma too.
- **Proved:** part Y passes on the fixture (33 grid kinds) and on A7 Unit 10 as builder U's worktree has it now (254 grid kinds;
  24,309 numbers shown or spoken). With the wide grids numbered on every line, as set 15151 Q8 was, it fails: "set 23 8 (−7…7) at
  360 px, −5 and −4 2.0 px apart (a space is 3.9) | set 29 8 (−8…8) at 1280 px, −5 and −4 −0.4 px apart (a space is 6.0)". With
  `a5ee6a7`'s `lgraph.js` it fails on the comma, on the fixture (its own part's "1000 … 2000") and on A7 Unit 10 (570 numbers;
  set 2 Q9(b)'s axis "1000 1500 2000 2500").

## 29 Nov 2026 — the A7 Unit 7 review's kit rulings, K2–K6 (`explain.js`, `core.js`, `lgraph.js`, `ui.js`, `kit.css`; checks `help.js`, `hints.js`, `help_page.js`, `figtext_page.js`, `page.js`, `lgraph_page.js`)
- **K2 — a definition that starts with math keeps its letter.** The card read "Y = px, with p the constant of proportionality"
  (R3): `lead()` capitalized any first letter. Now `X.cap` capitalizes a word and leaves math as written: a lone letter is a
  quantity ("y = px, …", "x-axis, …", "k, the constant …"), and so is "a" before a sign, a comma or a digit; "a number …" is a
  word ("A number …"). A Why: that goes on in math after its property sentence keeps its letter too (`X.whyOf`). `check/help.js`
  draws three cards of its own and a Why: on every run, and holds every card of the unit to it.
- **K4 — two walkthrough steps.** Times 10, 100, …: "To find 75 · 10, write 75, then put one 0 on the end." (it was "75 · 10: work
  out 1 · 75, then …"; 20 · 6 still works out 2 · 6). Taking away tens, hundreds, …: a step in that place, "Think in hundreds:
  take 7 hundreds from the 7 hundreds in 750." (it was "Count back from 750 by 700."; a single digit still counts back). Neither
  states its answer, and both start with words — A7 Units 10 and 7 allow no sentence that starts with a numeral, and their
  coaches put "To find" only before "work out". A unit on `LEGACY_TIMES` keeps both sentences as they were (its readers and its
  translations hold them: M7 Unit 4's Portuguese has "# × #: work out # × #, then put one # on the end."). `check/hints.js`
  holds both texts, reads 9,266 such hints for the answer and for a numeral first, and holds the legacy sentences.
- **K3 — no help line wider than its box.** A line of a Hint scrolled sideways with no cue (R1, ruling 18). `help_page.js` part W:
  at 360 and 390 px, Hints 1–3 open on every question part and their math drawn, on set 7 (light and dark) and sets 1–12
  (`KIT_HELP_SETS`) — no line of a Hint scrolls sideways or is cut off (its content wider than its box) or reaches past its Hint.
- **K6 — every figure's text at four widths.** Figure text was measured at 390 px only. `page.js` part Z (`figtext_page.js`):
  at 360, 390, 1280 and 1366 px on sets 1–40 (`KIT_FIG_SETS`), every text of every drawing in a question's card, as drawn —
  its font size times the drawing's scale where it stands — an axis number at least 12 px and every other text (the labels a
  student reads) at least 14 px (ruling 36's floors). An axis number is a text of class `tick` (a unit's figures), `lgn`, `nlb`
  or `cgb` (the kit's), or a classless text that is only a number. On a student page: a teacher copy's questions are its unit's
  (its key's grid, under the question, is the teacher's). The kit's own grid names drew at 13.6 px at 360: `lgraph.js` `FN` and
  `.lgname` are 15 units now (14.6 px at 360).
- **K5 — the all-multiple-choice paper.** A7 Unit 7's Q1 ran over four pages (R1: the head alone, then the stem and (a), then
  "b. Which graph shows the relationship?" alone, then the four graphs, each 122 mm tall). Now the four graphs take about half a
  page: drawn with `fit: CHOICE_H`, a graph taller than 58 mm (at its 9-pt numbers) gets smaller squares, still square and at
  least 11 units (2.6 mm), and its numbers on every second numbered line where they would crowd, never smaller (`geom(p, fit)`,
  `choiceMM`). A part's line stays with its graphs (`.ppart>.line`, `break-after: avoid`). And only the stem keeps with the
  section's name: on a test or a make-up the name is the first line of its section's first question's head (`ui.js` `pqTest`),
  one unbreakable block with the stem and its figure, and that question (`.pqfirst`) may go on past the page between its parts;
  every other question is still never split. A section that prints no question keeps its name in a `.pkeep` of its own. The
  worksheet and `teacher.js`'s fixed tests are as they were. `page.js` checks the name's block and every part's line on every
  form; part Y holds each of the four graphs to 58 mm, the four to 135 mm, and their numbers a space apart.
- **Proved** (29 Nov 2026): on the fixture, run.py (student and teacher), pack, the exam server, `build_exam.py` (start-up 11 ms)
  and exam_show pass; its part Z's smallest axis number 13.1 px and label 14.6 px. With `5c015c5`'s kit part Z fails on the
  fixture's grid names (13.6 px at 360), part Y on the four graphs (A7 Unit 7's teacher copy: "each 92.3 mm tall, the four 192
  mm"), `page.js`'s print predicates on every section name and 30 of 60 parts of three make-ups, `help.js` on the cards (A7 Unit
  7's eqProp: "Y = px, …") and `hints.js` on the two steps; with the x numbers planted at 11 units part Z fails (10.7 px at 360,
  11.7 at 390). A7 Unit 10 (40ff5ce, a detached worktree; the locks unchanged): every unit check passes, its teacher copy's
  run.py passes, and `page.js` fails only part Z at 360 on its own figures — Q3 (numbers 11.4 px, names 13.6) and Q6 (numbers
  11.7, point labels 13.3); 390, 1280 and 1366 pass. Part W finds 23 of its help lines wider than their box over sets 1–12 and
  7 at 360 and 390 (the slope fractions of Hint 3 of Q6(a), Q11(a) and Q16, and Hint 2 of Q16: 184–305 px in 179–268 px
  boxes), which the old `help_page.js` passed. Its all-multiple-choice Test A prints on 12 pages (13 before) and five make-ups
  on 65 (75), no part's line apart from its graphs (three before). A7 Unit 7 (a copy of S's of 29 Nov, 00:22): its Test A on 15
  pages (18: the head alone on page 1, "b. Which graph shows the relationship?" alone on page 3) and five make-ups on 77 (86:
  the head alone on all five, a line alone on two), each graph 58 mm tall (91–122); part W finds 120 lines (Q1(a) Hint 3, Q10
  Hints 2–3, Q14(a) Hints 2–3 among them); part Z fails Q2 at 1280 and 1366 (numbers 9.7 px, names 11.5 — ruling 17) and Q11
  at 360 (11.4, 12.9). Its own checks fail the same on either kit (S's work on Q8, in progress).
- **Part Y's pager step types boxes box by box** (29 Nov 2026, the lead's ruling after S on A7 Unit 7 with `ba15967`). Before it
  drew its two points, the step answered the grid's other parts with `fill('#a' + id, String(keyText))`. A part with boxes got
  its whole key, "0,180,540", in its first box and nothing in the others. So A7 Unit 7's Q1 was never answered, and the map read
  "Question 1, not answered". It now fills each box with its own string, as part T does (`boxesOf`, `boxSel`). The fixture's
  Q2 is now (a) a table of three boxes and (b) the line, so the grid part Y builds on shares its question with a part that has
  boxes (contentVersion 4, 11 points).

## 29 Nov 2026 — the second look's kit rulings, K7 and K8 (`lgraph.js`, `kit.css`, `ui.js`; checks `figtext_page.js`, `lgraph_page.js`, `help_page.js`)
- **K7: a grid is never drawn under its text's floors** (ruling 37). The widget was held to about two thirds of the window's
  height (`.lgw` max-width `68vh` times its aspect ratio). On a short window that shrank a tall grid's text: R1 measured A7 Unit
  10's Q9(b) at 9.2 px numbers on 1366 × 650 (a Chromebook's browser window) and 360 × 640, and Unit 7's Q1(b) at 10.5 px.
  - The widget now carries `--lgmin`, the width at which its numbers are 12 px and its names 14 px (`lgraph.js` `LGMIN`), and
    is never narrower than that unless its column is. A grid taller than the window scrolls with the page.
  - The keyboard's cursor is kept on the screen as the arrow keys move it, below the stopwatch's bar (`ui.js` `lgSeen`).
  - Part Z also measures at 1366 × 650 and 360 × 640.
  - Part Y puts the unit's tallest grid on a window about 0.7 of its height:
    - by keyboard at 1366, the cursor stays on the screen from the top row to the bottom one, and Space places at both;
    - by touch at 360, a tap places in the top row, a finger on the y numbers scrolls the page down without placing anything,
      and a tap places in the bottom row and draws the line.
- **K8: part W reads every help line of 300 sets** (ruling 38: on 13 sets it missed 119 of A7 Unit 10's lines at 360 px, which
  R1's reading of every rung over 300 sets found).
  - One page at each width. Each set is opened by its link in the page (`#set-n`, which the page draws as it changes), its
    Hints 1–3 are opened in the page and their math drawn, and every line is measured.
  - About a third of a second a set at each width (`KIT_HELP_SETS` sets the count).
  - After the first 25 lines, each Hint that has lines too wide is reported with the sets it has them in.
- **Proved** (29 Nov 2026):
  - **Fixture:** everything passes — run.py for student and teacher, pack, the exam server, `build_exam.py` (start-up 12 ms) and
    exam_show. Part Z's smallest sizes are 12.7 px and 14.1 px, at 360 × 640. Part Y's tallest grid is 440 px on a 307 px
    window by keyboard and on a 318 px window by touch.
    - With `a27ce25`'s `ui.js`, `lgraph.js` and `kit.css` the grid shrinks to 163 px on a 240 px window, never taller.
    - With only `a27ce25`'s `ui.js`, the cursor leaves the screen: (0, 2) at 353–372 px of a 307 px window.
  - **K7 on S's copies of A7 Units 10 and 7:** with `a27ce25`, part Z fails at both short windows.
    - Unit 10 Q9(b): 9.4 and 10.4 px on 1366 × 650; 9.2 and 10.3 px on 360 × 640.
    - Unit 7 Q1(b): 10.7 and 11.9 px; 10.5 and 11.7 px.
    - With this kit both pages pass at all six sizes (smallest 12.7 and 14.1 px, the grid at its floor on 1366 × 650).
  - **K8, part W over sets 1–300** (about 3 minutes):
    - S's Unit 10: 121 lines — Q1 Hint 3 in 54 sets and Q9(a) Hint 3 in 20 at 360 px, and Q1 Hint 3 in 2 sets at 390 —
      where the old part W found none.
    - The published Unit 10 (`40ff5ce`): 717 lines.
    - S's Unit 7: none of 282,286.
  - **Locks:** unchanged throughout.

## 30 Nov 2026 — ≤ and ≥ with a mouse and a keyboard (`ui.js`; check `page.js` part H)

Croix, on M7's Unit 10 review day, the class on laptops: *"There is no inequalities symbols on the ch10 practice tests."* The
keypad had been a touch screen's alone since 7 Nov 2026 (item 7: "a keyboard has these keys") — but no keyboard has ≤ or ≥. The
page did read `<=` and `>=` as ≤ and ≥, and the start screen said so; a seventh-grader in the middle of question 2 does not go
back to the start screen.

- **The rule.** With a mouse and a keyboard (`pointer: fine`), a box whose keys hold ≤ or ≥ (`KNOKEY`) shows the inequality
  signs above it — < ≤ ≥ >, those the box has (`KFINE`), in the keypad's own order, size and place — and nothing else: every
  other key a keyboard types. A box without ≤ or ≥ shows no keypad, as before. A lesson item's box has the unit's keys, so in a
  unit with inequalities every lesson item's box shows the four, and a key still never hints at an answer. A touch screen is
  unchanged.
- **`check/page.js` part H**, the mouse context: each typed box of set 4821 shows exactly < ≤ ≥ > as the unit's keys for its
  kind have them, when they hold ≤ or ≥, and otherwise nothing; 44 px keys, no tab stops, never over the box or its Check
  row, the box not moved when they open, each key in at the caret with the typing left in the box.
- **On the site the same morning:** the three built M7 Unit 10 pages (practice test, teacher copy, test) had this change put
  in by hand, on kit b67e97a, so the class had the keys within the hour (mrshaffer-site `09c3291`; its `tools/test_site.mjs`
  fails a page with ≤ ≥ keys that lacks the rule). **A course that vendors this kit rebuilds its units with inequalities** —
  M7 Unit 10 first — and every other unit gets the rule at its next build, with nothing to show for it.

## 30 Nov 2026 — no directions on a printed test (`teacher_gen.py`, `teacher.js`, `ui.js`; checks `teacher_check.js`, `page.js`)

Croix, 5:14 pm, of M7 Unit 10's Form B, with the head's "· two class periods" and the paragraph under the name line circled
("Show your work for problems that require calculations. Each numbered question or lettered part is worth 1 point." and "You
will have two class periods to complete this test. Stop working when the first class period ends. You will continue where you
left off during the next class period."): *"Can you remove all of this text from the tests."* This takes back the directions
of 14 Nov 2026 and ruling 54's "two class periods"; a one-period test has said nothing about its length since 25 Oct 2026.

- **The kit prints none.** `teacher_gen.py` writes `notes` as the unit's π line alone, where it has one (mathematics the
  student needs: M7 Unit 4's "Use 3.14 for π unless the question says otherwise."), and otherwise `[]`; `two_day` is always
  empty, and how many periods the test runs is `periods` (a number, printed nowhere). `teacher.js`'s head and `ui.js`'s
  `testFormHtml` say the unit's name, the form and the points; the directions paragraph is drawn only when there is a note.
- **The unit's own lines go too.** A unit that gives the scoring line or a two-period line itself (`unit.js`: `PRINT`,
  `TWO_DAY`, a `notesPrint` that adds one for the teacher copy) takes them out — `PRINT = []`, `notesPrint` returning it — and
  so its printed practice sheet loses them as well. A unit's note that is mathematics (a rounding rule, how to write an
  answer on paper) is the unit's to keep.
- **Checks.** `teacher_check.js`: the fixed paper carries none of the lines, `two_day` is empty and `notes` has no scoring
  line. `page.js` (the make-ups and the bar's random-set forms): no form prints them, whichever file they came from — so a
  unit still carrying them fails its build on this kit until its `unit.js` is cleaned.

## 30 Nov 2026 — the teacher copy's way back (`ui.js`; check `page.js` part F)

Croix, 5:17 pm, with a set finished on M7 Unit 10's teacher copy: *"there's no back button or way out of the test when done."*
The bar's "‹ Unit N" (7 Nov 2026) showed at the student page's address only. At `/teacher/<course>/unit-N/practice/` it shows
too and goes one up (`../`), to the unit's teacher page; from the start screen through to the end panel. Anywhere else — a
download, an artifact — it stays hidden, as before. Part F serves the page at the teacher copy's address, reads the link, and
finishes a set to see it still there.

**On the site the same evening** (mrshaffer-site `d048521`, `1656ac8`): both changes put by hand into the built pages — the
thirteen teacher copies (the lines out of `notes`, `two_day`, `PRINT`, `TWO_DAY`; the back link's rule) and the practice pages
(`PRINT`, `TWO_DAY`) — on the kits they were built on. The site's `tools/test_site.mjs` (FT) fails a page without them. The
course repositories' `unit.js` and `teacher/test.js` files are as they were; the unit packages' own test PDFs (`Assessment/
Form A`, `Form B`, older units) are the build kit's, not this kit's, and still carry their directions.

## 30 Nov 2026 — a number-line graph says what it still lacks (`nline.js`, `judge.js`, `ui.js`, `exam.js`, `kit.css`)

Croix took a mock M7 Unit 10 test on the site that evening. Question 4(b) came back "Can't read" in Tally: he had placed the
point and chosen the arrow, and no dot. The page had drawn a dot there all the same (the placed point: a teal disc with a dark
centre), shaded the ray, counted the part as answered in the bar and the list, and said what was missing only to a screen
reader. *"I didn't even know that I didn't answer it completely."* Then: *"Build it. And fix whatever else needs to be fixed with
10. I understand it's the night before the test."*

- **What is missing, in sight** (`nline.js` `lacks`, `need`; the widget's `.nneed`; `ui.js` `nlPaint`). A started graph shows,
  under its controls, the one thing it lacks next — the point, then the dot, then the arrow — in the judge's own words ("Choose
  an open or a closed dot."), and rings the control that is not chosen (`data-need` on `.nlw`). Nothing for an empty graph or a
  whole one, and nothing once the set is done or the part is right. The words are not read out a second time: `.nsay` already
  tells a screen reader.
- **The placed point is a question** (`.npq`): a "?" on the disc until Open or Closed is chosen, where a dark centre made it
  look like a dot of its own.
- **Answered when it is whole** (`judge.js` `answered`: `NL.complete`, as the circle graph and the grid already were): the
  bar's "n of N answered", the list's squares and Finish's count no longer take a half-made graph for an answer. What Check
  and the judge make of one is unchanged ("unread", with the same words).
- **The test's Finish says how many are not answered** (`exam.js`; `ui.js` hands the test page `answered`): "3 of 24 not
  answered" beside Finish and Back, when any part is not; nothing when every part is. Two words on the test page's list
  (`practice/exam/DESIGN.md`).
- **Checks.** `page.js` part J: after a tap, the words, the ring, the "?", 14 px or more, and nline.js's own account of a point
  alone. `exam_page.js`: Finish's question against the bar's count; the words' lists; and the reload comparison leaves the
  keypad out (it sits by the box last typed in, a mouse's too since the morning's ≤ ≥ keys, and is no part of the sheet —
  the morning's change had made that comparison fail, unseen until this run).

**On the site the same evening** (mrshaffer-site `3e8c14b`): put by hand into M7 Unit 10's practice test, teacher copy and test
page — the only unit with these graphs. Rebuilt from the unit's sources on kit `b67e97a` with the day's changes, the three
pages are those pages line for line, but for the leftovers of the two earlier hand changes (code that prints nothing).
`check/page.js` (the practice page and the teacher copy) and `check/exam_page.js` (the whole test through the stand-in, a
half-made graph on the test page itself) pass on that build.

## 1 Dec 2026 — a unit's key the page leaves out is not asked to speak (`check/boxes_page.js`); words a unit has not taught (`tools/cadence_bank.py`)
Croix, 1 Dec: *"Id like to be able to run tests on the unit 11 lessons for a7 but they are not showing up in the cockpit."*
A7 Unit 11 had no lesson bank, so its bundle listed no lessons. Two things stood between the bank and a build:
- **Part T** asked every key of the unit's own keypad for its spoken label. A unit with a bank carries `KIT_KEYSET`, and
  `ui.js` leaves out a key of the unit's own that no answer uses (Unit 11's "/": every answer is a whole number or a
  decimal). The check now asks only the keys the page has, by `ui.js`'s own rule.
- **`tools/cadence_bank.py`** reads `<unit>/not_yet.json`: words the unit has not taught (Unit 11 comes before Unit 10:
  "slope", "intercept") — an item that says one is left out, a figure's spoken label that says one is cut back to the
  words before it — and benchmarks to leave out whole where the words gut them (MA.8.AR.4.2: Cadence explains the number
  of solutions by slope; what was left was "infinitely many" nearly every time). A unit without the file is built as before.
