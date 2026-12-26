# Plan: Defense tutorials by topic, like Declarer play

Status: **started 2026-12-26**: the Defense tab has opening-lead topics (one per lead part of the
Defense lesson, with level dots) and 12 selected hands in practice/opening-leads.txt, three per
topic, each checked with the solver. After the lead, all four hands are shown with the key cards
marked, and the solver can play the hand on from your lead or from the right lead. Each lead part
of the lesson ends with a practice button. The rest of the plan is not started.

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

1. **Lesson in parts** (done): restructure the Defense lesson into the 15 parts with the existing text
   moved into place and new explanations written (English and Hebrew). Ship on its own.
2. **Defense tab layout**: the groups and sections like Declarer Play, with the opening-lead drill
   under its two topics and "coming soon" for the rest.
3. **Question exercises**: the file fields, the importer, the question player, and the first
   hands (about 4 per topic, starting with signals and second/third hand).
4. **Deal examples** for each part (done, shipped with step 1).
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

---

## 8. A sample deal for every part

One deal per part (and one for the overview), each built around one defender's decision. All
sixteen were checked with the double-dummy solver: at the key moment, the right card beats the
contract and the wrong card lets it make. `tools/check_defense_deals.py` holds the deals and
repeats the check (it needs `python -m pip install endplay`). In the lesson each becomes a deal
example with Next card, and the wrong card a "what if" line, like the Declarer play examples.

### Overview: cash your tricks before declarer discards (`overview`)

You are **West**. Auction: N 1♣ – S 1♠ – N 2♠ – S 4♠ (East-West pass).

| | |
|---|---|
| North (dummy) | ♠ Q 10 4  ♥ 8 6 3  ♦ K 5  ♣ A K Q J 2 |
| West | ♠ 7 3  ♥ A K Q 10  ♦ J 10 9 6  ♣ 9 8 5 |
| East | ♠ 8 6  ♥ J 9 5 2  ♦ A Q 3 2  ♣ 10 7 4 |
| South (declarer) | ♠ A K J 9 5 2  ♥ 7 4  ♦ 8 7 4  ♣ 6 3 |

You lead the ♥A and cash the ♥K. Dummy has five club winners, so declarer will throw diamonds on them once trumps are drawn. Count: two hearts, so you need two more, and they can only be diamonds.

- **Right:** Switch to the ♦J through dummy's ♦K: partner's ♦A-Q take two tricks. Down one.
- **Wrong:** A third heart (ruffed) or a "safe" trump: declarer draws trumps and discards the diamonds on the clubs. Ten or eleven tricks.

### Leading against no-trump (`lead-nt`)

You are **West**. Auction: S 1♣ – N 1♦ – S 1♠ – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ K 7 4  ♥ A 7 6  ♦ K Q J 10 5  ♣ 8 3 |
| West | ♠ 9 6 3  ♥ K Q J 10 9  ♦ A 7 3  ♣ 9 6 |
| East | ♠ Q 10 8  ♥ 8 5 2  ♦ 8 6 4  ♣ J 10 7 4 |
| South (declarer) | ♠ A J 5 2  ♥ 4 3  ♦ 9 2  ♣ A K Q 5 2 |

Lead from your long suit: the ♥K from K-Q-J-10-9.

- **Right:** The ♥K: declarer holds up twice and wins the third heart with dummy's ♥A, then leads the ♦K from dummy. You play last to that trick, so take the ♦A at once and cash the ♥10-9. Five tricks.
- **Wrong:** A spade, club or diamond: declarer knocks out the ♦A before your hearts are set up and takes twelve tricks.

### Leading against a suit contract (`lead-suit`)

You are **West**. Auction: S 1♥ – N 2♥ – S 4♥.

| | |
|---|---|
| North (dummy) | ♠ J 10 9  ♥ Q 9 6 4  ♦ J 4 3  ♣ K Q 5 |
| West | ♠ A K 7 6 5 2  ♥ 8 3  ♦ 10 9 8 6  ♣ 2 |
| East | ♠ 4 3  ♥ 7 2  ♦ 7 5 2  ♣ A J 10 9 7 3 |
| South (declarer) | ♠ Q 8  ♥ A K J 10 5  ♦ A K Q  ♣ 8 6 4 |

Lead your singleton ♣2. Partner wins the ♣A and returns a club for you to ruff, and you still have the ♠A-K.

- **Right:** The ♣2 (or the ♠A or ♠K first and then the ♣2, before declarer can draw trumps): ♣A, a club ruff and two spades.
- **Wrong:** A trump or a diamond: declarer wins and draws your two trumps, and the ruff is gone. Ten tricks.

### Listening to the auction: lead partner's suit (`lead-auction`)

You are **West**. Auction: N 1♦ – E 1♠ – S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ 7 5 2  ♥ A 4  ♦ A K Q J 3  ♣ 8 6 4 |
| West | ♠ 8 4  ♥ Q J 10 7 2  ♦ 9 8 6  ♣ J 9 3 |
| East | ♠ A K Q 10 6  ♥ 9 5  ♦ 10 4 2  ♣ Q 10 5 |
| South (declarer) | ♠ J 9 3  ♥ K 8 6 3  ♦ 7 5  ♣ A K 7 2 |

Partner overcalled 1♠. Your own hearts look tempting, but lead partner's suit.

- **Right:** A spade: partner's ♠A-K-Q-10 run, five tricks at once.
- **Wrong:** The ♥Q: declarer has nine tricks ready (five diamonds and the ♥A-K, ♣A-K) and takes them before you find spades.

### Second hand low (`second`)

You are **West**. Auction: S 1♠ – N 2♠ – S 4♠.

| | |
|---|---|
| North (dummy) | ♠ 10 4 3  ♥ 10 9 7 5  ♦ Q 6 2  ♣ K Q J |
| West | ♠ 8 7  ♥ A 8 6 4  ♦ A 9 5  ♣ 8 7 6 5 |
| East | ♠ 9 6 2  ♥ J 3 2  ♦ J 10 8 4  ♣ A 10 3 |
| South (declarer) | ♠ A K Q J 5  ♥ K Q  ♦ K 7 3  ♣ 9 4 2 |

Declarer draws trumps (three rounds) and leads a low diamond toward dummy's ♦Q. You hold the ♦A-9-5.

- **Right:** Play low: dummy's ♦Q wins, but later your ♦A captures declarer's ♦K, and partner's ♦J-10 take a trick too. With the ♥A and ♣A, down one.
- **Wrong:** The ♦A: it captures only small cards, and declarer's ♦K and ♦Q both win. Ten tricks.

### Third hand high (and the Rule of 11) (`third`)

You are **East**. Auction: S 1♣ – N 1♦ – S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ 8 5 3  ♥ K 7 4  ♦ K Q J 10 9  ♣ 7 3 |
| West | ♠ Q 10 7 6 2  ♥ J 10 9  ♦ 8 7  ♣ J 10 9 |
| East | ♠ K 9 4  ♥ 6 5 3  ♦ A 3 2  ♣ Q 8 6 4 |
| South (declarer) | ♠ A J  ♥ A Q 8 2  ♦ 6 5 4  ♣ A K 5 2 |

Partner leads the ♠6, fourth best. Rule of 11: 11 − 6 = 5 cards above the 6 in the other three hands; you see the 8 in dummy and your K-9, so declarer has two. Dummy plays low.

- **Right:** The ♠K: it forces out declarer's ♠A. When you win the ♦A, your ♠9 goes through declarer's ♠J to partner's ♠Q-10, and partner runs the suit. Five tricks.
- **Wrong:** The ♠9: declarer wins cheaply with the ♠J and still has the ♠A as a second stopper. Twelve tricks.

### Covering an honor with an honor (`cover`)

You are **West**. Auction: S 1♠ – N 2♠ – S 4♠.

| | |
|---|---|
| North (dummy) | ♠ 10 4 3  ♥ 10 9 7 5  ♦ A 6 4  ♣ K Q 9 |
| West | ♠ 8 7  ♥ A 8 6 4  ♦ K 7 2  ♣ 8 7 6 5 |
| East | ♠ 9 6 2  ♥ J 3 2  ♦ J 10 9 5  ♣ A 10 3 |
| South (declarer) | ♠ A K Q J 5  ♥ K Q  ♦ Q 8 3  ♣ J 4 2 |

Declarer leads the ♦Q from hand. You hold the ♦K-7-2; dummy has the ♦A-6-4.

- **Right:** Cover with the ♦K: dummy's ♦A takes it, and partner's ♦J-10 are now the highest diamonds: two diamond tricks, plus the ♥A and ♣A.
- **Wrong:** Play low: the ♦Q wins, and later your ♦K falls to the ♦A or wins only one trick. Ten tricks.

### Holding up as a defender (`def-holdup`)

You are **East**. Auction: S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ 7 5 2  ♥ 8 6 3  ♦ K Q J 10 9  ♣ 4 2 |
| West | ♠ Q J 10 9  ♥ Q J 10 9  ♦ 8 7 4  ♣ 8 3 |
| East | ♠ 8 6 3  ♥ 7 4 2  ♦ A 5 2  ♣ Q J 10 9 |
| South (declarer) | ♠ A K 4  ♥ A K 5  ♦ 6 3  ♣ A K 7 6 5 |

Dummy has ♦K-Q-J-10-9 and no other entry. Declarer leads a diamond to dummy's ♦K.

- **Right:** Duck: when declarer leads the second diamond, take the ♦A. Declarer has no diamond left, and dummy's winners are cut off. Down one.
- **Wrong:** Take the first diamond: declarer still has a diamond to reach dummy and runs the suit. Ten tricks.

### Unblocking (`unblock`)

You are **East**. Auction: S 1♣ – N 1♠ – S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ K J 5 2  ♥ 9 7 2  ♦ 6 4 3  ♣ A K 5 |
| West | ♠ 8 4  ♥ K Q J 10 6  ♦ 7 5 2  ♣ 9 7 6 |
| East | ♠ 10 9 6 3  ♥ A 4  ♦ J 10 9 8  ♣ 10 8 4 |
| South (declarer) | ♠ A Q 7  ♥ 8 5 3  ♦ A K Q  ♣ Q J 3 2 |

Partner leads the ♥K from K-Q-J-10-6. You hold the ♥A-4.

- **Right:** Overtake with the ♥A and return the ♥4: partner's hearts run. Five tricks.
- **Wrong:** Play low: the ♥K wins, but on the next heart your ♥A has to win, and partner's ♥J-10-6 are stranded. Eleven tricks for declarer.

### Attitude signals (`attitude`)

You are **West (partner signals)**. Auction: S 1♠ – N 2♦ – S 2♠ – N 4♠.

| | |
|---|---|
| North (dummy) | ♠ K 8 4  ♥ 8 6 5  ♦ A K Q J 2  ♣ 7 3 |
| West | ♠ 7 6  ♥ A K 7 4  ♦ 10 9 8 7  ♣ 9 8 5 |
| East | ♠ 5 3 2  ♥ Q 9 2  ♦ 5 4 3  ♣ A 10 6 2 |
| South (declarer) | ♠ A Q J 10 9  ♥ J 10 3  ♦ 6  ♣ K Q J 4 |

You lead the ♥A from A-K-7-4. Partner plays the ♥9: high, encouraging (partner has the ♥Q). Dummy's diamonds will take care of declarer's other losers.

- **Right:** Continue hearts: the ♥K and a third heart to partner's ♥Q, and partner's ♣A sets it.
- **Wrong:** A "safe" trump or diamond: declarer draws trumps and throws the hearts on dummy's diamonds. Eleven tricks.

### Count signals (`count`)

You are **West (partner signals)**. Auction: S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ 7 5 2  ♥ 8 6 3  ♦ K Q J 10 9  ♣ 4 2 |
| West | ♠ Q J 10 9  ♥ Q J 10 9  ♦ A 8 7  ♣ 8 3 |
| East | ♠ 8 6 3  ♥ 7 4 2  ♦ 5 2  ♣ Q J 10 9 5 |
| South (declarer) | ♠ A K 4  ♥ A K 5  ♦ 6 4 3  ♣ A K 7 6 |

Dummy's ♦K-Q-J-10-9 has no outside entry. On the first diamond partner plays the ♦5, then the ♦2 later: high-low shows an even number (two), so declarer has three.

- **Right:** Duck twice and take the ♦A on the third round: declarer is out of diamonds and dummy's are dead. Down one.
- **Wrong:** Take the ♦A on the second round: declarer still has a diamond to reach dummy. Ten tricks.

### Suit-preference signals (`preference`)

You are **West (partner signals)**. Auction: E 1♣ – S 1♠ – W pass – N 4♠.

| | |
|---|---|
| North (dummy) | ♠ 10 9 4  ♥ Q J 10  ♦ K Q J 10  ♣ K 6 3 |
| West | ♠ 7 6 2  ♥ 8 6 5 4 3 2  ♦ 9 8 7  ♣ 2 |
| East | ♠ 8 3  ♥ A 7  ♦ 5 3 2  ♣ A Q J 10 9 8 |
| South (declarer) | ♠ A K Q J 5  ♥ K 9  ♦ A 6 4  ♣ 7 5 4 |

You lead your singleton ♣2. Partner wins and returns the ♣J for you to ruff: a high card asks for the higher of the other two suits, hearts.

- **Right:** Return a heart to partner's ♥A, and ruff another club: ♣A, two ruffs and the ♥A.
- **Wrong:** Return a diamond: declarer wins, draws trumps, and the second ruff is gone. Ten tricks.

### Discards (`discards`)

You are **West**. Auction: S 1♣ – N 1NT – S 2NT – N 3NT.

| | |
|---|---|
| North (dummy) | ♠ 7 3 2  ♥ K 6 5  ♦ K 5 4  ♣ J 5 4 3 |
| West | ♠ Q J 10  ♥ 10 9 8  ♦ 10 9 8  ♣ A 9 8 7 |
| East | ♠ 9 8 6 5  ♥ J 3 2  ♦ A Q J 7 6  ♣ 2 |
| South (declarer) | ♠ A K 4  ♥ A Q 7 4  ♦ 3 2  ♣ K Q 10 6 |

You lead the ♠Q; partner discourages with the ♠5. You hold up the ♣A twice, and on the second club partner discards the ♥2 (low: no hearts). You take the ♣A on the third round and must switch, holding the same ♥10-9-8 and ♦10-9-8.

- **Right:** A diamond: partner said no to spades and no to hearts, so diamonds. Partner lets the ♦10 hold so you can lead through dummy's ♦K again: five diamond tricks and the ♣A, down three.
- **Wrong:** A heart or a spade: declarer takes the ♠A-K, four hearts and three clubs. Nine tricks.

### Counting declarer's points (`count-hcp`)

You are **West**. Auction: S pass – W pass – N 1♦ – E pass – S 1♠ – W pass – N 2♠ – E pass – S 4♠.

| | |
|---|---|
| North (dummy) | ♠ K J 3  ♥ 7 5 4  ♦ K Q J 10 9  ♣ K 6 |
| West | ♠ 6 5  ♥ K Q J 3  ♦ A 8 7  ♣ 10 9 5 3 |
| East | ♠ 4 2  ♥ 10 9 8 2  ♦ 6 5 4  ♣ A Q J 2 |
| South (declarer) | ♠ A Q 10 9 8 7  ♥ A 6  ♦ 3 2  ♣ 8 7 4 |

Declarer passed as dealer, so has at most 11 HCP. You lead the ♥K and declarer shows the ♥A, ♠A and ♠Q: 10 HCP. You win the ♦A. Declarer can't also hold the ♣A, so partner has it.

- **Right:** Switch to clubs (you may cash the ♥Q first): partner's ♣A-Q sit over dummy's ♣K. ♦A, ♥Q and two clubs.
- **Wrong:** A diamond: declarer discards the clubs on dummy's diamonds. Eleven tricks.

### Counting your tricks: defend passively (`count-tricks`)

You are **West**. Auction: S 1♠ – N 2♠ – S 4♠.

| | |
|---|---|
| North (dummy) | ♠ Q 8 4  ♥ J 5 3  ♦ Q 6 5 4  ♣ 7 6 5 |
| West | ♠ 7 6 5  ♥ A K 8 4  ♦ 7 2  ♣ K 9 8 2 |
| East | ♠ 3 2  ♥ Q 10 9 2  ♦ J 10 9 8  ♣ J 10 3 |
| South (declarer) | ♠ A K J 10 9  ♥ 7 6  ♦ A K 3  ♣ A Q 4 |

You cash the ♥A-K. Dummy is flat, with no long suit and no ruffs, so declarer can't get rid of losers: wait for your tricks.

- **Right:** Exit with a trump: declarer must play clubs alone and loses two of them to your ♣K and partner's ♣J-10. Down one.
- **Wrong:** A club from your ♣K: declarer's ♣Q wins cheaply. Ten tricks.

### Defending against trumps: the uppercut (`def-trumps`)

You are **East**. Auction: S 1♠ – W 2♥ – N 2♠ – E pass – S 4♠.

| | |
|---|---|
| North (dummy) | ♠ 7 6 3  ♥ J 10 9  ♦ 7 6 5 4  ♣ Q J 4 |
| West | ♠ Q 5  ♥ A K Q 8 6 2  ♦ A 9 8  ♣ 9 8 |
| East | ♠ J 4  ♥ 7 4  ♦ 10 3 2  ♣ 10 7 6 5 3 2 |
| South (declarer) | ♠ A K 10 9 8 2  ♥ 5 3  ♦ K Q J  ♣ A K |

Partner cashes the ♥A-K (you play high-low: a doubleton) and leads the ♥Q. You have ♠J-4; declarer's ♠A-K-10-9-8-2 would drop both defenders' trumps.

- **Right:** Ruff with the ♠J: declarer has to overruff with an honor, and partner's ♠Q-5 becomes a trump trick. ♥A, ♥K, ♦A and the ♠Q.
- **Wrong:** Ruff with the ♠4: declarer overruffs with the ♠8, keeps the ♠A-K and drops partner's ♠Q and your ♠J. Ten tricks.
