# Plan: Defense tutorials by topic, like Declarer play

Status: **plan only, not started** (written 2026-12-23).

Goal: turn the Defense lesson and the Defense tab into what Declarer play already is: a lesson in
parts (one part per technique, each with an explanation, a played-out deal example and a "Practice
hands" link), and a tab where each technique has its own practice hands, in groups.

The topic list started from another bridge-teaching site's defense menu. **Ours must not be a copy**:
the groups, names, order, explanations and hands below are our own, and some topics are split, merged
or added. No text or hands are taken from that site.

---

## 1. The topics

Four groups. "Section" is the key used in the lesson (`data-key`), the tab, and the practice file.
Hebrew names should be checked against `docs/hebrew-glossary.txt` (and added there) before they go in.

### Group 1: The opening lead (ההובלה הראשונה)

| English | Hebrew | Section | Notes |
|---|---|---|---|
| Leading against no-trump | הובלה נגד ללא שליט | `lead-nt` | Today's lesson table; the existing drill covers it |
| Leading against a suit contract | הובלה נגד חוזה בשליט | `lead-suit` | Today's lesson table; existing drill |
| Using the auction to choose a lead | בחירת הובלה לפי המכרז | `lead-auction` | **New.** Partner's suit, the unbid suit, leading trumps against a two-suiter, avoiding the suit declarer bid |

### Group 2: Playing to the trick (משחק בלקיחה)

| English | Hebrew | Section | Notes |
|---|---|---|---|
| Second hand low | יד שנייה נמוך | `second` | Exists as a pop-up today |
| Third hand high (and the Rule of 11) | יד שלישית גבוה (וכלל ה-11) | `third` | Pop-up exists; **add** the Rule of 11 after a fourth-best lead |
| Covering an honor with an honor | כיסוי הונור בהונור | `cover` | Pop-up exists; add when *not* to cover (dummy has touching honors) |
| Holding up and ducking as a defender | השהיה וויתור של המגינים | `def-holdup` | **New.** Hold up the ace to cut declarer off from dummy's long suit |
| Unblocking | שחרור חסימה | `unblock` | **New.** Throwing a high card so partner's long suit can run |

### Group 3: Talking to partner: signals (איתותים לשותף)

| English | Hebrew | Section | Notes |
|---|---|---|---|
| Attitude: I like this suit | איתות עידוד | `attitude` | High encourages, low discourages (as the lesson already says). Includes playing the top of touching honors |
| Count: how many cards I hold | איתות ספירה | `count` | High-low = even. Used when declarer runs a long suit, so partner knows when to take the ace |
| Suit preference | איתות העדפת סדרה | `preference` | When partner will ruff, or returning a suit: high card = the higher remaining suit |
| Discards | השלכות | `discards` | **Ours.** What your first discard tells partner, and keeping the right cards (don't bare the king) |

### Group 4: Planning the defense (תכנון ההגנה)

| English | Hebrew | Section | Notes |
|---|---|---|---|
| Counting declarer's points | ספירת הנקודות של הכרוז | `count-hcp` | From the auction and the cards seen, place the missing honors |
| Counting your tricks: active or passive defense | ספירת לקיחות: הגנה פעילה או סבילה | `count-tricks` | Where will the defense's tricks come from? Cash out now, or wait and give nothing away |
| Defending against trump contracts | הגנה נגד חוזה בשליט | `def-trumps` | Getting ruffs, trump promotion (uppercut), the forcing defense (make declarer ruff), not giving a ruff and discard |

That is 15 sections. The opening-lead drill stays and covers `lead-nt` and `lead-suit`.

---

## 2. The lesson (Learn tab)

Make the Defense lesson `parts: true` like Declarer play:

- **Overview** (part 0): the goal (count the tricks you need), and what the three tools are:
  the lead, the play to each trick, and signals. Keep it short, like the Declarer play overview.
- One `<h3 data-key="...">` part per section above. Each part has:
  - a short explanation (the existing lead tables and the four "During the play" rules move into
    their parts; nothing is lost);
  - where it helps, a pop-up of card layouts (`FinesseLayouts` already does this for second hand,
    third hand, cover and return: add `def-holdup`, `unblock` and the signals the same way);
  - a **deal example** (`<div class="deal-example">`, played with Next card, like Declarer play),
    seen from the defender's seat;
  - `<p class="part-practice" data-topic="...">`, linking to that topic's practice hands.
- English and Hebrew together, as always.
- The Defense tab's "Read the lesson" links use `openPart(key)`, which already works for any lesson.

---

## 3. Practice hands: two kinds of exercise

Declarer practice hands are played out to the end, with you on North-South. That doesn't suit every
defense topic (signals in particular depend on partner's card), so there are two kinds.

### A. "What do you play?" (one decision)

The situation is shown up to one decision, and you pick a card:

- the auction and contract, **your hand and dummy** (the other two hands hidden),
- the tricks played so far (including partner's signal, when that's the point),
- the question ("Partner led the ♠K. What do you play?"), then right/wrong and the explanation.

Afterwards all four hands are shown. This is cheap to write (no solver needed, any number of cards),
and fits leads, second and third hand, covering, every signal, counting points and active versus
passive defense. **Most hands should be this kind.**

### B. Play the defense to the end

You play West (or East) for the rest of the hand. The computer plays declarer and dummy perfectly
(the double-dummy solver), and partner plays either a scripted card (`Partner:` lines, for when a
signal matters) or the solver's best card. A card is a mistake when it lets the contract make
(or gives declarer a trick), the same light and ✕ as declarer practice. For: holding up and ducking,
unblocking, trump promotion, the forcing defense.

**Hidden cards:** you see only your hand and dummy (plus cards already played). The solver knows
everything, so each hand must be designed so the winning play **follows from what you can see**
and the auction. That's a reviewing step for every hand, not something the code can check.

---

## 4. The practice file

A new file, `practice/defense-play.txt`, in the same style as `practice/declarer-play.txt`, read by
`tools/import_practice.py` into `js/practice-data.js`. New fields beside the familiar ones
(`Section:`, `Title:`, `Contract:`, the four hands, `Note:`, `Explanation:` and their Hebrew):

| Field | Meaning |
|---|---|
| `You:` | `W` or `E`: the defender you play |
| `Kind:` | `question` (A) or `play` (B) |
| `Auction:` | the bidding, shown above the table (and used by `count-hcp` and `lead-auction`) |
| `Played:` | the tricks already played, e.g. `W:SK N:S2 E:S9 S:S4` (for a question) |
| `Answer:` | the right card for a question, or several with ` or ` |
| `Partner:` | for a play hand: partner's cards in order, when partner must signal |

The importer checks that each hand is legal, that `Played:` cards are in the right hands and
follow suit, and, for play hands, that the defense can beat the contract.

---

## 5. The code

| Piece | Work |
|---|---|
| `js/defense.js` | Becomes the Defense tab like `js/declarer.js`: `DEFENSE_GROUPS`, one section per topic with a short reminder, a "Read the lesson" link and "Practice hands". The opening-lead drill becomes the practice for `lead-nt` and `lead-suit`. |
| Question player | **New**, small: draws the table with hidden hands, the played tricks, the question, the answer and the explanation. |
| Puzzle player (`js/advanced.js`) | Today it assumes you play North-South. **Generalize** it to let you play one defender: you control one seat, the solver plays declarer and dummy, partner is scripted or solved, and the score counts the defenders' tricks. The biggest single piece of work. |
| Deal examples (`js/learn.js`) | The existing `dealExample` engine already plays any four hands; add a "seen from West" option (your hand at the bottom, or labelled "you"). |
| Computer defenders (Play a Hand) | Optional, later: if the lessons teach signals, the robots in Play a Hand could signal the same way, so what you see there matches. That changes play rules, so `docs/bot-rules.md` would be updated too. |

---

## 6. Order of work

1. **Lesson in parts**: restructure the Defense lesson into the 15 parts with the existing text
   moved into place and new explanations written (English and Hebrew). Ship on its own.
2. **Defense tab layout**: the groups and sections like Declarer Play, with the opening-lead drill
   under its two topics and "coming soon" for the rest.
3. **Question exercises**: the file fields, the importer, the question player, and the first
   hands (about 4 per topic, starting with signals and second/third hand).
4. **Deal examples** for each part.
5. **Play-to-the-end exercises**: generalize the puzzle player, then hands for `def-holdup`,
   `unblock` and `def-trumps`.
6. Optional: robots that signal in Play a Hand.

Each step is useful on its own and can be pushed as it's done.

---

## 7. Questions to settle before starting

- **Signal method:** standard (high encourages, high-low shows an even number), as the lesson says
  today, or upside-down? The plan assumes standard.
- **How deep:** are the Rule of 11, trump promotion and the forcing defense right for this course, or
  should some go to the Advanced techniques lesson?
- **Hands:** written by hand (with the importer's checks), or also a generator like the one in
  `declarer-play-generation.md`? Question hands are short enough to write by hand.
