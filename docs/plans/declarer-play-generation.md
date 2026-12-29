# Plan: more declarer play practice hands, by technique and level

Status: **plan, mostly not started** (written 2026-12-20; updated 2026-12-25). Done so far: the
`discard` section (lesson part, a 13-card example deal, one practice hand) and full 13-card double and
triple squeeze hands. Since 2026-12-26 also the `reversal`, `danger`, `trumps`, `timing` and `entryplays`
(creating entries) sections: lesson parts in Advanced techniques, each with a 13-card example
deal, and eleven practice hands (five short endings and six full deals). Section 8 checks the plan against a second outline of declarer play
subjects.

Goal: cover every declarer play technique in the list below (taken from a Hebrew course outline),
give every practice hand a level, and produce new hands in the format of
`practice/declarer-play.txt` with a tool. **Every new hand is a full 13-card deal** (played with
the double-dummy solver, which runs in the browser but needs the page served with the COOP/COEP
headers: it works on the website, not from a file opened from disk; see section 7 for offline). With the tool, writing a new hand
means reviewing a checked candidate instead of building it by hand.

---

## 1. The techniques, translated

The outline has three groups. "Section" is the key for the `Section:` line in
`practice/declarer-play.txt`: existing keys are kept, and **new** marks a key to add.

### General play techniques (טכניקות משחק כלליות)

| Hebrew | English | Section |
|---|---|---|
| פיתוח סדרה | Developing a suit | `develop` |
| חלוקה ידידותית | Playing for a favorable split | `split` (new) |
| עקיפות | Finesses | `finesse` |
| השלכת מפסידים | Discarding losers | `discard` (done 2026-12-25) |
| היד המסוכנת | The danger hand (avoidance) | `danger` (new) |
| עיכוב | The hold up | `holdup` |

### Trump techniques (טכניקות משחק בשליט)

| Hebrew | English | Section |
|---|---|---|
| חיתוכים | Ruffing (including the cross ruff) | `ruff`, `crossruff` |
| משחק נכון בשליט | Handling the trump suit | `trumps` (new) |
| היפוך הדומם | Dummy reversal | `reversal` (new) |
| תזמון הוצאת שליטים | When to draw trumps | `draw` |

### Advanced techniques (טכניקות משחק מתקדמות)

| Hebrew | English | Section |
|---|---|---|
| תורת הסיכויים | Odds and probabilities | `odds` (new) |
| תזמון משחק | Timing | `timing` (new) |
| מעברים | Entries | `entries` (new) |
| משחק בטוח | Safety plays | `safety` |
| משחק סופי | Endplays | `endplay` |
| משחק לחץ | Squeezes | `squeeze` |
| טכניקות נוספות | Other techniques | `other` (new) |

### Added: techniques not in the outline

Two new topics, and two kinds of hand added to existing topics. The Hebrew names are suggestions
(they aren't in `docs/hebrew-glossary.txt` yet): check them before they go into the app.

| Hebrew | English | Section |
|---|---|---|
| תכנון המשחק | Making a plan: counting winners and losers at trick one | `plan` (new; General group) |
| ספירת הידיים של המגינים | Counting the defenders' hands | `counting` (new; Advanced group) |
| (in מעברים) | Winning the opening lead in the right hand | `entries` |
| (in חיתוכים) | Setting up dummy's long suit by ruffing | `ruff` |

The outline's other practice modes are: תרגול לקיחות (counting tricks), תרגול לפי רמות
(practice by level), תרגול לפי נושאים (practice by topic, the view in the outline) and
צירופי קלפים (suit combinations). "By topic" is what the app has now; "by level" comes with the
`Level:` field (section 3); counting tricks and suit combinations are possible later drills
(section 7).

---

## 2. Levels

| Level | Hebrew | What a hand at this level is like |
|---|---|---|
| `beginner` | מתחילים | One technique, shown plainly: the rest of the hand plays itself. The wrong play is the "natural" one a beginner makes. |
| `advanced` | מתקדמים | One technique with one complication: an entry problem, the order of plays, a second suit to watch. |
| `tournament` | שחקני תחרויות | Two techniques together, timing, counting the hand, or choosing between lines by the odds. |
| `expert` | מומחים | Squeezes beyond the simple one, endplays that need careful preparation, trump coups, restricted choice: plays most club players never find. |

### Suggested levels for the existing 31 hands

| Section | Hand | Level |
|---|---|---|
| develop | Knock out the ace first | beginner |
| develop | Knock out two missing honors | beginner |
| finesse | The simple finesse | beginner |
| finesse | Lead toward the king | beginner |
| finesse | Finessing against the queen | beginner |
| finesse | The double finesse | advanced |
| finesse | The two way finesse | advanced |
| finesse | Two missing honors | advanced |
| finesse | The ruffing finesse | advanced |
| finesse | Finesse in a trump suit | advanced (could move to `trumps`) |
| finesse | The Backward finesse | tournament |
| draw | Draw trumps first | beginner |
| ruff | Draw trumps and then ruff 2 losers in dummy | beginner |
| ruff | Before drawing trumps use dummy's trumps to ruff losers | beginner |
| discard | Throw a heart, then ruff one | beginner |
| crossruff | Ruff back and forth | advanced |
| holdup | Hold up the ace | beginner |
| duck | Duck to keep a link | advanced (could move to `entries`) |
| safety | Cash the ace first | advanced |
| endplay | The basic throw-in | tournament |
| endplay | Strip first | tournament |
| endplay | Throw-in with a trump | tournament |
| endplay | Throw-in at no-trump | expert |
| squeeze | The simple squeeze | tournament |
| squeeze | The automatic squeeze | tournament |
| squeeze | Cash everything first | tournament |
| squeeze | Rectifying the count | expert |
| squeeze | Double squeeze | expert |
| squeeze | Triple squeeze | expert |
| squeeze | Double squeeze: a full hand | expert |
| squeeze | Triple squeeze: a full hand | expert |

Today there is no `duck` heading in the outline: "Duck to keep a link" fits **Entries**, and
ducking to develop a suit fits **Developing a suit**. Decide whether to keep `duck` as its own
section or split it.

---

## 3. Example hands to make, with levels

Each line is one hand to generate. Existing hands are not repeated.

### Making a plan (`plan`), added
- No-trump: count your sure winners, and see which suit gives the extra tricks before playing to
  trick one: **beginner**
- Suit contract: count your losers, and see how to get rid of the extra one (ruff it or discard
  it) before drawing trumps: **beginner**
- Don't take a finesse you don't need: you have enough sure tricks, and a losing finesse lets the
  defenders cash their suit: **beginner**
- Two possible lines; the count of winners and losers shows which one makes the contract:
  **advanced**
- Mirror shape: both hands have the same shape (e.g. 4-3-3-3 opposite 4-3-3-3), so there are no
  ruffs and no discards; look for the extra trick in a long suit or an endplay instead (added from the fifth source, section 8):
  **advanced**
- Blind spot: the "automatic" play at trick one (the obvious discard or the obvious ruff) is the
  one that loses; stop and plan before playing it (added from the fifth source, section 8): **advanced**

### Developing a suit (`develop`)
- Give up a trick to set up dummy's long suit (A-K-x-x-x opposite x-x, the suit splits 3-2): **beginner**
- Which suit first: develop the suit that needs one lead before the one that needs two: **advanced**
- Duck the first round to keep a link with dummy's long suit (no side entry): **advanced**

### Playing for a favorable split (`split`)
- Cash the top cards and hope the suit splits 3-3 for the 13th card: **beginner**
- Ruff out a 4-2 split to set up dummy's long card, with trumps as entries: **advanced**
- Test the split first, and take the finesse only if it fails (combining chances): **tournament**
- The order of chances: with three chances (e.g. a 3-3 split, a finesse and a squeeze), try them in
  the order that keeps the others open; avoid a finesse until the other chances have failed (added from the fifth source, section 8):
  **tournament**

### Finesses (`finesse`), beyond the existing nine
- Finesse into the safe hand when you can finesse either way: **tournament**
- Repeating a finesse: A-Q-J opposite x-x-x, finesse, come back to hand with an entry in another
  suit, and finesse again; plan the entries before the first finesse (added from section 8):
  **advanced**
- Deep finesse: finesse a low card first, e.g. A-10-9 opposite x-x-x: lead toward it and play the
  9, then the 10 (added from section 8): **tournament**
- Intra-finesse: lead low to finesse one honor out of a defender's hand, then cash a high card to
  drop the other honor, now bare (added from section 8; check the exact suit layout with the
  all-layouts test of 5.3 before writing the hand): **expert**

### Ruffing to set up a long suit (`ruff`), added
- Ruff dummy's side suit until its last cards are winners, using dummy's trumps as entries
  (a 5-card suit splitting 4-3 or 3-3 between the defenders): **advanced**
- The same, when you must keep a trump entry and draw trumps only after the suit is set up:
  **tournament**

### Discarding losers (`discard`)
- Discard a loser on dummy's extra winner before drawing trumps: **beginner**
- Discard one of dummy's cards on your extra winner so dummy can ruff the suit (dummy x-x-x
  opposite A-x-x): **beginner**. Done as the lesson example (13 cards) and a 6-card practice hand;
  a 13-card practice hand is still to make
- Set up a side suit for a discard before the opponents can cash their tricks (a race): **advanced**
- Loser on loser: discard a loser instead of ruffing, to keep the danger hand off lead: **tournament**.
  Done as its own section, `loseronloser`: dummy discards a loser instead of ruffing into an
  overruff, then ruffs that suit later (lesson example, an ending and a full deal)

### The danger hand (`danger`)
- 3NT: take the finesse so that, if it loses, it loses to the hand with no long suit to cash: **advanced**.
  Done: the lesson example, two endings and a full deal (one of them a two-way finesse)
- Lead toward K-x so the danger hand can't lead through it: **tournament**
- Avoidance: duck a trick into the safe hand while the danger hand has the long suit: **tournament**

### The hold up (`holdup`)
- Hold up with A-x-x and Rule of 7 counting (one more than the existing hand): **beginner**
- Hold up with two stoppers (A-J-x after the king lead, the Bath coup): **advanced**
- Block the defenders' suit: play the card at trick one that leaves their long suit blocked (e.g.
  win with the honor that strands the partner's doubleton honor) (added from the fifth source, section 8): **tournament**
- Don't hold up: the switch to another suit is more dangerous: **tournament**

### Ruffing (`ruff`, `crossruff`)
- Ruff high when a defender might overruff: **advanced**
- Cross ruff: cash the side-suit winners first, then ruff back and forth: **advanced**

### Handling the trump suit (`trumps`)
- Play the high honor from the short side first, to pick up a 4-0 split: **advanced**
- Leave the top trump out and get on with the side suit: **advanced**. Done: the lesson example (4-1
  split), an ending and a full deal
- Keep trump control: don't let the defenders force you to ruff in the long hand: **tournament**
- Trumps split 4-1: stop drawing trumps, leave the defender's master trump out and play the side
  suits; or refuse to ruff (discard a loser instead) so the long-trump defender can't shorten you
  (added from section 8): **advanced** and **tournament**
- Trump coup (reduce your trumps to finesse without a trump): **expert**
- Smother play: a trump coup where a defender's guarded trump honor is caught because their partner
  must ruff in front of it (added from the fifth source, section 8): **expert**
- Grand coup: ruff one of dummy's *winners* to shorten your trumps for the trump coup (added from
  section 8): **expert**

### Dummy reversal (`reversal`)
- Ruff three times in the long hand and draw trumps with dummy's: **tournament**. Done: the lesson
  example (6♠), and a full deal (4♥)
- A simple dummy reversal with obvious entries: **advanced**. Done: an ending

### When to draw trumps (`draw`)
- Stop drawing trumps once only the master trump is out: **advanced**
- Delay drawing trumps to keep a trump entry to a long side suit: **tournament**

### Counting the defenders' hands (`counting`), added
- Play the other suits first to learn who is long where, then decide the finesse in the last
  suit from the count (a "complete count"): **tournament**
- Inferences from the auction: the defender who opened (or overcalled) must hold the missing
  king, so play the other defender for the queen (uses the `Auction:` field): **tournament**
- Discovery play: play the other suits first to learn the defenders' shape and points before a
  two-way finesse (added from section 8): **tournament**
- Inferences from what was *not* bid or led: a defender who passed can't hold another ace; a
  defender who didn't lead from A-K or K-Q in a suit doesn't hold both (added from the fifth source, section 8): **tournament**
- False finesse for discovery: take a finesse that can't gain, to see who wins it, and use that to
  place the other honors (added from the fifth source, section 8): **tournament**
- Rule of 11 from the opening lead (fourth highest) tells you where the missing cards are:
  **tournament**
- Vacant spaces: the defender with more unknown cards is more likely to hold the missing queen:
  **expert**

### Odds and probabilities (`odds`)
- With nine cards missing the queen, play for the drop ("eight ever, nine never"): **advanced**
- Combining chances: try for the split before committing to a finesse: **tournament**
- Restricted choice: after an honor falls, finesse on the second round: **expert**
  Done 2026-12-28 as a lesson part in Advanced techniques (`restricted`), with a full 13-card
  example in 4S (East drops the singleton J under the ace; finesse through West's Q-x-x) and the
  wrong line (playing for the drop). No practice hand yet.

### Timing (`timing`)
- Knock out the entry to the opponents' long suit before developing your own: **advanced**. Done:
  the lesson example, an ending and a full deal
- Count your tricks and theirs: which suit to set up first in a race: **tournament**

### Entries (`entries`)
- Unblock: play the high card from the short hand first: **beginner**
- Overtake an honor to get to dummy's long suit: **tournament**. Done: the lesson example, in the
  `entryplays` section (the basic lesson part already uses the key `entries`)
- Take a finesse for an entry rather than for a trick: **tournament**
- Done as a full practice deal: win the opening lead in the right hand: choose which card wins trick one so you keep the entry
  you need later (added): **beginner** (an obvious version) and **advanced**
- Done as an ending: jettison: discard (or play) a high card from the short hand on a winner, so it no longer blocks
  the long suit (added from the fifth source, section 8): **advanced**
- Keep a low trump in dummy as an entry: draw trumps with the high ones so the last trump can be
  overtaken or ruffed to reach dummy (added from the fifth source, section 8): **advanced**

### Safety plays (`safety`)
- A-K-10-x-x opposite x-x-x: cash one top honor first to guard against J-x-x-x: **tournament**
- Give up an overtrick to make sure of the contract (duck the first round): **tournament**

### Endplays (`endplay`), beyond the existing four
- A throw-in that makes a defender lead from K-x into your A-Q: **tournament**
- Morton's fork (throw a defender in with a choice of two losing plays): **expert**
- Frozen suit: throw a defender in when neither defender can lead the suit without giving you a
  trick (added from section 8; check the suit layout with the solver before writing the hand):
  **tournament**
- Don't break a new suit: with a two-way guess (A-J-x opposite K-10-x) or a stopper that holds only
  if the defenders lead the suit (Q-x opposite J-x-x), eliminate the other suits and make the
  defenders open it (added from the fifth source, section 8): **tournament**
- Delayed endplay: take out the defender's safe exit cards one by one before the throw-in, even when
  that means giving up a trick early (added from the fifth source, section 8): **tournament**
- Loser on loser to set up a throw-in: discard a loser on a defender's winner, leaving that
  defender on lead with no safe exit (added from section 8): **tournament**

### Squeezes (`squeeze`): the existing eight (six endings, plus the double and triple squeeze as
full hands) cover the outline well. Possibly later:
- The criss-cross squeeze: **expert**
- Vienna coup: cash a high card early so it no longer blocks the threat, letting the squeeze work
  (added from section 8): **expert**
- Trump squeeze: in a suit contract, one threat is a long suit that you can set up by ruffing, so a
  defender's length guard that would hold in no-trump is not enough. The squeeze card (often a
  trump) makes the defender give up either that length or their guard in the other suit. You keep a
  trump to ruff with and an entry to the established card (added from section 8): **expert**.
  Done 2026-12-26: a "Trump squeeze" part of the Squeeze lesson with a full 52-card example in 6S
  (played trick by trick, with the wrong line of cashing the last trump), a 6-card practice ending in
  4H and the same 6S deal as a full practice hand (East squeezed in the minors).
- Strip squeeze (squeeze endplay): the squeeze card makes a defender throw away their safe exit
  cards, then you throw them in to lead into your tenace (added from section 8): **expert**
- Entry-shifting: keep (or unblock) the right entries so the squeeze card is led from the right
  hand and the threat can be reached afterwards (added from section 8): **expert**
- Turn the simple, automatic and rectifying-the-count endings into full 13-card hands: **tournament**

### Other techniques (`other`)
- The scissors coup (cut the defenders' communications): **expert**
- Merrimac and Deschapelles coups, declarer's versions: give up a high card on purpose to knock out
  a defender's only entry to their long suit, or to make an entry you need (added from section 8):
  **expert**
- Deception (falsecarding as declarer): win with the higher card to hide a holding, e.g. win with
  the K from K-Q, or with the K from A-K; choose your spot cards so the defenders' signals are hard
  to read (e.g. follow with the 6, not the 2); a false finesse to tempt a defender to win and
  switch (added from the fifth source): **tournament** (only when DDS can show it
  matters, which it usually can't: see section 5)

---

## 4. Changes to the app (before generating)

1. **`Level:` field** in `practice/declarer-play.txt` (`beginner`, `advanced`, `tournament`,
   `expert`), checked by `tools/import_practice.py`. Add it to the 31 existing hands (table above).
2. **Show the level** in each hand's header (a small badge in English and Hebrew).
3. **Practice by level**: a second way into the hands, like the outline's תרגול לפי רמות: pick a
   level and play all hands at that level, across topics.
4. **New sections** (table in section 1), each with a short lesson text in English and Hebrew like
   the existing ones, and the topic buttons regrouped. Decide whether to use the outline's three
   groups (General / Trump / Advanced) or keep today's four (Basic suit play / Trump contracts /
   Advanced play / Expert play) and add the new sections to them.
5. **`Auction:` field** (optional) in `practice/declarer-play.txt`, e.g.
   `Auction: W 1H N P E P S 1S W P N 2S E P S 4S W P N P E P` (dealer first, then the calls in
   order). The importer checks that it's a legal auction and that it ends in the hand's
   `Contract:`. The hand shows it as a small bidding table above the cards, so card-reading hands
   (section 3, `counting`) can say "West opened 1♥". Hands without it look as they do today.
6. Update `docs/bot-rules.md` section 12 if the defenders' play rules change (not expected).

---

## 5. The generator (`tools/puzzlegen/`)

The generator makes candidate hands; a person reviews them before they go into the file. It reuses
what the project already has: the double-dummy solver (`js/dds.js`, `DDS.plays` gives the value
of every card in a position), the Hand Dealer's restricted random dealing (`js/dealer.js`), and
our opening-lead rules (`openingLead` in `js/defense.js`) so the opening lead looks natural. It
runs as a page in headless Chrome, like `tools/sayc/`, served with the COOP/COEP headers DDS needs
(a small Python server in the tool folder).

### 5.1 A spec for each hand to make

A spec file, one block per example line in section 3:

```
Technique:  holdup
Level:      beginner
Contract:   3NT
Fixed:      South S Axx; North S xx; West S KQJxx   (the cards that make the technique)
Leader:     W                   (lead from openingLead, or fixed: Lead: SK)
Auction:    W 1H N P E P S 1S W P N 2S E P S 4S W P N P E P   (optional; for card reading)
Wrong:      SA at trick 1       (the natural mistake; must cost at least one trick)
Right:      a low spade         (the intended play; must keep the maximum)
```

### 5.2 Checks on every candidate

The rest of the cards are dealt at random within the spec. A candidate is kept only if DDS shows
that:
1. **`Need:` is reachable**: the maximum with best play is at least the contract (or the target).
2. **The intended play is needed**: the "Right" card keeps the maximum, and the "Wrong" card
   costs at least one trick.
3. **There is no easier way**: no other line makes the target without the technique. In practice:
   at the key position only the intended card (or cards equivalent to it, such as touching
   honors) keeps the maximum.
4. **It's not too busy**: the number of positions where only some cards keep the maximum (the
   "critical decisions") is small for beginner hands and larger for expert hands. This number is
   also how the tool **suggests a level**. A person confirms it.
5. **The rest plays itself** (beginner and advanced): apart from the technique, the other suits
   hold no traps, so a 13-card hand stays about one idea.

### 5.3 Hands where the defenders' cards matter (odds, safety plays, danger hand, counting)

DDS sees all the cards, so in a single layout it can find a line that works only because it knows
where the cards are. For `odds`, `safety` and some `danger` hands, the check also runs DDS on
**every layout of the key suit** between East and West (with the other cards fixed), and keeps the
candidate only if the intended line is the best over all layouts (or the most likely to succeed),
and the "Wrong" line fails in the layout dealt. These hands are best played with **Hide the
defenders' cards** on; the hand's `Note:` can say so.

For `counting` hands the layouts checked are only those that fit what declarer can know: the
auction (a defender who opened 1♥ has 5+ hearts and 12+ HCP; one who passed has fewer than 12),
the opening lead (our `openingLead` rules), and the cards the defenders have already followed
with. The intended line must be best over those layouts. The `Auction:` is made by our bidding
bot (`bidAuction` in `js/auction.js`) for the dealt hands, or written by hand.

### 5.4 Output

The tool writes `practice/generated-candidates.txt` in exactly the format of
`practice/declarer-play.txt`, with a `Level:` line and a `# CHECK:` line for anything a person
should look at. Claude drafts the `Title`, `Note` and `Explanation` in English and Hebrew (Hebrew
from `docs/hebrew-glossary.txt`). The user reviews each candidate and moves the good ones into
`practice/declarer-play.txt`, then runs `python tools/import_practice.py`.

---

## 6. Steps

1. App changes 1–3 (`Level:` field, badge, practice by level) and levels for the 31 existing hands.
2. New sections with their lesson texts (change 4), and the `Auction:` field (change 5).
3. The generator for the single-layout techniques (sections with no "odds" problem): `plan`, `develop`,
   `split` (with a fixed split), `discard`, `holdup`, `ruff`, `crossruff`, `draw`, `trumps`,
   `reversal`, `timing`, `entries`. A few hands per section, reviewed, then imported.
4. The all-layouts check (5.3), then `odds`, `safety` and `danger` hands, then `counting` hands
   (layouts limited by the auction and the lead).
5. More `endplay`, `squeeze` and `other` hands: these are easier to build by hand from a book
   pattern (as a full deal) and check with DDS than to generate at random.
6. Optional: turn the existing endings (up to 6 cards) into full 13-card deals with the same
   idea, so every hand is a whole deal. The endings could also stay, as short warm-ups.

## 7. Later, separate drills

- **Counting tricks** (תרגול לקיחות): show a contract and the two hands, ask how many sure
  winners (or losers) there are, before any play.
- **Suit combinations** (צירופי קלפים): one suit only, e.g. A-Q-9-x opposite x-x-x-x,
  A-J-10-9 opposite x-x-x (finesse twice), or K-Q-9-x opposite A-10-x-x (cash the K first,
  keeping A-10 and Q-9, so J-x-x-x can be picked up on either side): choose the play that gives
  the most tricks (or the best chance of N tricks) over all layouts. The all-layouts check of 5.3
  is exactly what this needs.

  **Where it goes (decided 2026-12-29, to build later):**
  1. Its own item in the Practice menu, **Suit Combinations** (צירופי קלפים), after Declarer Play:
     a quick question-and-answer drill like Count Points, not one more topic in the Declarer Play
     tab, which plays full 13-card deals. It has its own topics: finesses, drop or finesse, safety
     plays, restricted choice, entries within one suit. You click the card to lead and the cards
     for each round; the answer shows success or fail and how often your line wins, with the
     percentages worked out by the solver over every layout of the defenders' cards.
  2. Short quizzes inside the matching lesson parts (like the lead practice under the leads
     table), three or four holdings each, with a link to the full drill: Finesses (A-Q-x opposite
     x-x-x, A-J-10 opposite x-x-x), Safety plays (A-K-10-x-x opposite x-x-x), Restricted choice
     (the Q falls: finesse or drop?).
  3. Later, perhaps, a Tools item, **Suit combination analyzer**: type any holding and see the
     best play and its odds over all layouts, like the Hand Analyzer does for a whole deal.
  Start with the Practice item and one topic (finesses), then add the lesson quizzes.

- **Offline use**: a service worker could cache the app and add the COOP/COEP headers itself,
  so the whole app, solver included, works offline after the first visit (and can be installed
  on a phone's home screen). Not decided.

## Notes

- The hands are generated, not copied: no hands are taken from the course or software the
  outline comes from.
- The defenders already play double-dummy (perfectly, with second hand low among equal cards), so
  the light (green/red) in each hand works for generated hands with no extra work.

## 8. Checked against a second outline (2026-12-25)

The user gave a second list of declarer play subjects in four levels: Beginner (the foundations),
Intermediate (control and timing), Advanced (deduction and manipulation) and Expert (high-level
endgames). Those four levels map roughly to this plan's `beginner`, `advanced`, `tournament` and
`expert`. Each subject is listed below with where it is covered. "Added" marks the lines that were
new to this plan and are now in section 3.

| Level there | Subject | Where it is covered |
|---|---|---|
| Beginner | Making a plan at trick 1 | `plan` (section 3) |
| Beginner | Promoting high cards | `develop`: in the app |
| Beginner | Developing long suits | `develop`: in the app |
| Beginner | Basic finessing | `finesse`: in the app |
| Beginner | Drawing trumps | `draw`: in the app |
| Beginner | Ruffing losers in dummy | `ruff`: in the app |
| Beginner | Basic entry management | `entries` (section 3) |
| Intermediate | The hold up | `holdup`: in the app |
| Intermediate | Avoiding the danger hand | `danger` (section 3) |
| Intermediate | Suit combinations | Section 7 drill; the high honor from the short hand is in `entries`, drop or finesse in `odds` |
| Intermediate | Cross ruff | `crossruff`: in the app |
| Intermediate | Dummy reversal | `reversal` (section 3) |
| Intermediate | Ducking to keep control of a long suit | `duck`: in the app |
| Intermediate | Trump control and 4-1 breaks | `trumps`: added the 4-1 line |
| Advanced | Counting the hand | `counting` (section 3) |
| Advanced | Safety plays | `safety`: in the app |
| Advanced | Elimination and throw-in | `endplay`: in the app |
| Advanced | Loser on loser | `discard` (to keep the danger hand off lead), and added: `endplay` (to set up a throw-in) |
| Advanced | Double, deep, ruffing and backward finesses | `finesse`: double, ruffing and backward are in the app; added: deep finesse |
| Advanced | Deceptive play (falsecarding) | `other` (section 3; DDS can't show why it matters) |
| Expert | Simple squeezes (positional and automatic) | `squeeze`: in the app |
| Expert | Double and triple squeezes | `squeeze`: in the app, as endings and as full hands |
| Expert | Trump coups and grand coups | `trumps`: trump coup in section 3; added: grand coup |
| Expert | Vienna coup and entry-shifting | added: `squeeze` |
| Expert | Discovery plays | added: `counting` |

A third list (2026-12-25), "Expert: High-Level Tactical Execution", repeated the squeezes and the
trump coup and added four more subjects:

| Level there | Subject | Where it is covered |
|---|---|---|
| Expert | Simple squeezes and the double squeeze | `squeeze`: in the app |
| Expert | Trump squeeze | added: `squeeze` |
| Expert | Strip squeeze | added: `squeeze` |
| Expert | Trump coup | `trumps` (section 3) |
| Expert | Intra-finesse | added: `finesse` |
| Expert | Merrimac and Deschapelles coups (declarer's versions) | added: `other` |

A fourth list (2026-12-25), in three levels (Beginner, Intermediate, Advanced), mostly repeated the
subjects above. What it added:

| Level there | Subject | Where it is covered |
|---|---|---|
| Beginner | High cards from the short side first | `entries` (unblock, section 3) |
| Beginner | Lead toward an honor, not away from it | `finesse`: "Lead toward the king" in the app |
| Intermediate | Managing entries: overtaking, no "dead" dummy | `entries` (section 3) |
| Intermediate | Setting up a side suit by ruffing | `ruff` (section 3) |
| Intermediate | Repeating finesses | added: `finesse` |
| Intermediate | Standard suit combinations (A-J-10-9 opposite x-x-x, K-Q-9-x opposite A-10-x-x) | added as examples to the section 7 drill |
| Intermediate | Avoidance plays | `danger` (section 3) |
| Advanced | Loser on loser to keep control, keep trumps, or set up an endplay | `discard`, `trumps` (4-1 line) and `endplay` (section 3) |
| Advanced | Endplays with a frozen suit | added: `endplay` |
| Advanced | Falsecarding: win with the K from A-K | `other` (example added) |

A fifth source (2026-12-25) was a book on declarer techniques (Bob McConnell, *Declarer
Techniques*, 2014), arranged by subject from A to Z rather than by level. Its hands were not
copied; only the subjects were checked. Most were already in the plan:

| Subject there | Where it is covered |
|---|---|
| Play planning (three phases), advanced play planning | `plan`; added: the order of chances (`split`) |
| Blind spot avoidance | added: `plan` |
| Breaking a new suit | added: `endplay` (make the defenders open it) |
| Blocking the opponents | added: `holdup` |
| Unblocking, visualization | `entries` (unblock); added: jettison |
| Card combinations, duplication of values | Section 7 drill; added: mirror shape (`plan`) |
| Counting, reconciling the count | `counting`; rectifying the count in the `squeeze` endings |
| Cross ruff, dummy reversal (also partial) | `crossruff`, `reversal` |
| Dangerous opponent | `danger` |
| Deception (false cards, spot cards, false finesse) | `other`: added spot cards and the false finesse |
| Discovery (also by a false finesse) | `counting`; added: false finesse for discovery |
| Split odds | `odds` |
| Elimination, safe exit cards, throw-in, ruff and sluff | `endplay`; added: delayed endplay |
| Entry management (low trumps as entries, a finesse for an entry) | `entries`; added: keep a low trump as an entry |
| Extreme hand patterns, mirror hands | added: mirror shape (`plan`) |
| Finesse avoidance | `split` (combining chances) and added: the order of chances |
| Finesses (two-way, ruffing, vacant places) | `finesse`, `counting` (vacant spaces) |
| Hold up, Bath coup, scissors coup | `holdup` (Bath coup named), `other` (scissors coup) |
| Inference from the bidding and the lead | `counting`; added: what was not bid or led |
| Jettison | added: `entries` |
| Loser on loser, trading losers | `discard`, `endplay` |
| Play a duck | `duck`: in the app |
| Smother play | added: `trumps` |
| Squeeze, strip squeeze | `squeeze` |
| Trump management (4-0 splits, keep the danger hand off lead) | `trumps`, `danger` |
