# How the computer bids and plays

This is a plain-language copy of the rules the app's code follows. It is for reading and checking:
**changing this file does not change the app.** To change a rule, say which one (the section and
number are enough) and what it should do, and the code and this file are updated together.

Within each list, the computer goes **from the top and uses the first rule that fits**. "Pass"
at the end of a list means none of the rules above fitted.

The code for each part is named in its heading, for reference.

---

## 1. Hand evaluation

These definitions are used everywhere below.

- **HCP**: A = 4, K = 3, Q = 2, J = 1.
- **Balanced**: no void, no singleton, and at most one doubleton (4-3-3-3, 4-4-3-2, 5-3-3-2).
- **Support points** (when raising partner's suit): HCP, plus 3 for each void, 2 for each
  singleton and 1 for each doubleton outside the trump suit.
- **Length points** (for the hand with the long trumps, or when rebidding a long suit): HCP, plus
  1 for each card beyond four in every suit of 5+ cards.
- **Stopper** in a suit: the A, K-x, Q-x-x or J-x-x-x.
- **Good suit for a preempt or weak two**: two of the top four honors (A, K, Q, J).
- **Strong suit for a 2-level overcall**: with 5 cards, three of A, K, Q, J, 10; with 6+ cards,
  two of A, K, Q, J.
- **Good suit for a 1-level overcall**: two of A, K, Q, J, 10.

---

## 2. Opening bid (`openingBid`, trainers.js)

1. **23+ HCP** → **2♣** (strong, artificial).
2. **Balanced, 20–22** → **2NT**.
3. **Balanced, 15–17** → **1NT** (even with a 5-card major).
4. **12+ HCP, or 10–11 HCP with the Rule of 20** (HCP + the lengths of the two longest suits ≥ 20)
   → open one of a suit:
   1. A minor longer than your longest 5+ card major → open the minor (6♦-5♥ opens 1♦).
   2. A 5+ card major → open it. With both majors 5+, the longer one; with equal length, spades.
   3. Otherwise a minor: the longer minor; with 3-3 → 1♣; with 4-4 (or 5-5) → 1♦.

   (12–14 balanced and 18–19 balanced also come here: open a suit, then rebid no-trump.)
5. **5–10 HCP**:
   1. A **7+ card suit** with two of the top four honors → **preempt**: 3 of the suit with 7
      cards, 4 of the suit with 8+. (This includes clubs and diamonds.)
   2. A **6-card spade, heart or diamond suit** with two of the top four honors → **weak two**
      (2♠, 2♥, 2♦). Never 2♣.
   3. Otherwise → Pass.
6. Everything else → **Pass**.

---

## 3. Responding to partner's 1 of a suit (`responseBid`, trainers.js)

The hand counts **support points** if it has a fit for partner:

- a **major fit** = 3+ cards in partner's major;
- a **minor fit** = no 4-card major, and 4+ diamonds over 1♦, or 5+ clubs (and fewer than 4
  diamonds) over 1♣.

Otherwise it counts HCP. Then:

1. **Fewer than 6 points** → **Pass**.
2. **Major fit** (3+ cards):
   1. **Preemptive raise**: 5+ trumps, 9 HCP or fewer and a singleton or void → **4 of the major**.
   2. **6–10 support points** → **2 of the major**.
   3. **13+ with 4+ trumps** → game-forcing raise. In the Conventions drill and in Play a Hand this
      is **Jacoby 2NT** (see section 7.2).
   4. **13+ with exactly 3 trumps** → **delayed game raise**: bid a side suit first (your longest
      3+ card suit that you can bid: a lower suit at the 2-level, where 2♥ needs five, or 1♠ with
      four over 1♥), then jump to game next turn. With no such suit, fall through to the next rule.
   5. **11–12** (or 13+ with no side suit) → **3 of the major** (limit raise).
3. **Partner opened a minor**:
   1. A **4+ card major** → bid it at the 1-level. With both majors, the longer one; with 5-5,
      spades; with 4-4, hearts (up the line).
   2. Over **1♣**, **4+ diamonds** → **1♦**.
4. **Partner opened 1♥ and you have 4+ spades** → **1♠**.
5. **Minor fit**:
   1. **6–10 support points** → **2 of the minor**.
   2. **13+** → a new suit first (a lower 4+ card suit, or 1♦ over 1♣), and support later. With
      none and a balanced hand → **3NT**.
   3. **Only 4 cards in partner's minor** (and under 13): 11+ HCP → **2NT**; otherwise
      **2 of the minor**. (A jump to 3 of a minor promises five.)
   4. Otherwise → **3 of the minor** (limit raise, 11–12).
6. **Exactly 10 HCP and a strong long suit** (6+ cards with two of A, K, Q) that you can bid at
   the 2-level → **2 of that suit** instead of 1NT.
7. **Up to 10 HCP** → **1NT** (6–10, no fit, nothing to show at the 1-level).
8. **11+ HCP** → a **new suit at the 2-level** (a lower-ranking suit, 4+ cards; hearts need 5):
   - the longest suit first;
   - with two 5-card suits, the higher-ranking first;
   - with two 4-card suits, the cheaper one.
9. Otherwise → **2NT** (11–12, no fit, no suit to show).

---

## 4. Opener's rebid (`rebidBid`, trainers.js)

Opener's strength: **minimum 12–14**, **medium 15–17**, **maximum 18+**.

### 4.1 Partner raised your suit

Opener counts **length points** here.

- **Partner jumped to 4 (preemptive raise)** → **Pass**.
- **Simple raise (2 level, 6–10)**: minimum → **Pass**; medium → **3 of the suit** (invite);
  maximum → **game** (4 of a major, or 3NT with a minor).
- **Limit raise (3 level, 11–12)**: 13 or fewer → **Pass**; 14+ → **game** (4 of a major, or
  3NT with a minor).

### 4.2 Partner bid a new suit at the 2-level (two over one: 11+, forcing)

1. **Support**: 3+ hearts after 2♥, or 4+ in partner's minor with an unbalanced hand → raise to
   **3 of partner's suit**.
2. **Balanced**: minimum → **2NT** (12–14); otherwise → **3NT** (18–19).
3. **6+ cards in your suit**: minimum → **2 of your suit**; otherwise **jump to 3** of your suit.
4. **A 4+ card second suit you can still bid at the 2-level** (it ranks above partner's suit)
   → **2 of that suit**. A suit higher than your own is a reverse and needs 16+ HCP.
5. **A 4+ card second suit that needs the 3-level**, with 15+ → **3 of that suit**.
6. Otherwise → **2 of your own suit** (shows a minimum; doesn't promise six here).

### 4.3 Partner bid a new suit at the 1-level (forcing)

1. **4-card support for partner's major** (counting support points): minimum → **2**,
   medium → **3**, maximum → **4** of partner's major.
2. **A 4-card major you can still bid at the 1-level** → bid it (1♦ – 1♥ – **1♠**).
3. **Partner bid 1♦ and you have 4+ diamonds** (after 1♣): minimum → **2♦**; otherwise **3♦**.
4. **Balanced**: minimum → **1NT** (12–14); otherwise **jump to 2NT** (18–19).
5. Otherwise → the **unbalanced-hand rules** (4.5).

### 4.4 Partner responded 1NT (6–10, not forcing)

1. **Balanced**: minimum → **Pass**; otherwise → **2NT** (invites 3NT).
2. Otherwise → the **unbalanced-hand rules** (4.5), but:
   - a **5-card suit is not rebid** (rebidding promises six). With a 5-card suit and no second
     suit to show (a lower suit, or a higher one with 16+ as a reverse) → **Pass**, at any strength.

### 4.5 Unbalanced hands

1. **6+ cards in your suit** (strength counted in length points: minimum 12–15, medium 16–17,
   maximum 18+):
   1. Maximum, in a major → **game in your major** directly.
   2. Minimum → **2 of your suit**.
   3. Medium → **jump to 3 of your suit** (invites game).
   4. Maximum with a solid suit (A, K and Q) → **3NT**.
   5. Maximum with a 4+ card second suit → **jump shift** in it (18+, forcing to game).
   6. Maximum, otherwise → **3NT**.
2. **A lower-ranking 4+ card second suit**: maximum (18+) → **jump shift** to the 3-level;
   otherwise → **2 of that suit** (any strength up to 17).
3. **A higher-ranking 4+ card second suit with 16+ HCP** → **reverse** at the 2-level.
4. After **1NT** with a 5-card suit → **Pass** (see 4.4).
5. Otherwise → **2 of your own suit**.

---

## 5. Responder's second bid (`responderRebid`, trainers.js)

Responder's strength: **6–10 minimum**, **11–12 invitational**, **13+ game**.
"Accepting an invitation" usually means **9+ HCP** (the top of 6–10).

### 5.1 Before anything else

- **Delayed game raise**: partner opened a major, you hold 3+ cards in it and 13+ HCP, and you
  bid a new suit first → now **4 of partner's major**.

### 5.2 You raised partner's suit (1M – 2M)

- Partner invites with **3 of the suit**: 9+ support points → **game**; otherwise **Pass**.

### 5.3 You responded 1NT

1. Partner bids **2NT** (18–19): 9+ HCP → **3NT**; otherwise **Pass**.
2. Partner rebids **2 of the suit** (minimum, 6+ cards) → **Pass**.
3. Partner jumps to **3 of the suit** → accept with 9+ HCP (game), otherwise **Pass**.
4. Partner bids a **lower new suit at the 2-level** (can be up to 17):
   1. A **good 6+ card suit of your own** (two of A, K, Q, J, 10) that you can bid at the 2-level
      → **2 of that suit** (weak, asks partner to pass).
   2. **8+ HCP**: 4+ cards in partner's second suit → **3 of it** (invite); otherwise **2NT**.
   3. Otherwise choose the better fit: if partner's second suit makes a longer fit → **Pass**;
      otherwise **preference** to partner's first suit at the 2-level. (A major opening promises
      5 cards and the second suit 4; equal fits go back to the first suit.)

### 5.4 You bid a new suit at the 1-level

1. **13+ HCP** (and partner's rebid was at the 1- or 2-level, not 2NT and not a reverse) → **game**:
   - partner raised your major → **4 of your major**;
   - 4 of partner's new major → **4 of that major**;
   - 3+ of partner's major (2+ if partner rebid it) → **4 of partner's major**;
   - 6+ cards in your own major → **4 of your major**;
   - otherwise → **3NT**.
2. **Partner raised your suit** (count length points):
   - to the 2-level: 11+ → **3 of the suit** (invite); otherwise **Pass**;
   - to the 3-level (15–17): 9+ → **game**; otherwise **Pass**;
   - to game → **Pass**.
3. **Partner rebid 1NT** (12–14):
   1. 6+ cards in your suit: 11–12 → **jump to 3** of it; otherwise **2** of it.
   2. 5+ cards in your suit, unbalanced, and a lower 4+ card suit (it may be partner's): 11–12 →
      **3 of that suit**; otherwise **2 of that suit** (not forcing).
   3. 11–12 → **2NT**; otherwise → **Pass**.
4. **Partner jumped to 3NT** (18+ with a long suit): 15+ → **slam**; otherwise **Pass**.
5. **Partner jumped to 2NT** (18–19): 15+ → **slam**; 6+ cards in your major → **4 of your
   major**; otherwise → **3NT**.
6. **Partner bid a new major at the 1-level**:
   1. 4+ cards in it → raise: 11+ support points → **3**; otherwise **2**.
   2. 6+ cards in your suit → 11–12: **3 of your suit**; otherwise **2**.
   3. 11–12 → **2NT**; otherwise → **1NT**.
7. **Partner rebid their own suit**:
   1. At the 4-level or higher → **Pass**.
   2. At the 2-level (minimum, 6+ cards):
      - 11–12: 2+ cards in it → **3 of partner's suit**; a 6+ card suit of your own →
        **3 of your suit**; otherwise **2NT**.
      - 6–10: 6+ cards in your suit and a singleton or void in partner's → **2 of your suit**;
        otherwise **Pass**.
   3. A jump to the 3-level (16–17):
      - 6+ cards in your own major, a singleton or void in partner's suit, 8+ HCP → **4 of your
        major**.
      - 9+ HCP → **game** (4 of partner's major with 2+ cards in it, otherwise 3NT); otherwise
        **Pass**.
8. **Partner made a jump shift** (18+, forcing to game): 15+ → **slam**; 3+ cards in partner's
   major → **4 of the major**; otherwise **3NT**.
9. **Partner bid a lower new suit at the 2-level** (12–17, not forcing):
   1. 4+ cards in it and 11+ support points → **3 of that suit**.
   2. 11–12: 3+ cards in partner's first suit → **3 of it**; otherwise **2NT**.
   3. 6+ cards in your suit, at most 2 in partner's first suit and at most 3 in the second →
      **2 of your suit**.
   4. Otherwise the better fit: **Pass** (play the second suit) or **preference** to the first
      suit at the 2-level.
10. **Partner reversed** (16+, forcing for one round):
    1. 11–12 → **game**: 4 of partner's second major with 4+ cards in it; 4 of partner's first
       major with 3+; otherwise 3NT.
    2. 5+ cards in your suit → **2 of your suit**.
    3. Otherwise → **3 of partner's first suit** (preference).

**Slam rule** (5.4, rules 4, 5 and 8): opposite partner's 18+, responder with **15–18 HCP** bids a
**small slam** (6) and with **19+** a **grand slam** (7).

---

## 6. Overcalls (`overcallBid`, overcalls.js)

The opponent on your right opened one of a suit. Only your **longest other suit** is considered
(on equal length, the higher-ranking). In the **balancing seat** (after the opening and two passes)
3 points are added to your strength for suit overcalls.

1. **Balanced, 15–18 HCP and a stopper in their suit** → **1NT**.
2. **17+ HCP** → **Double** (too strong to overcall; bid again next round).
3. **6–10 HCP and a 7+ card suit** with two of the top four honors → **preempt**: 3-level with 7
   cards, 4-level with 8+.
4. **6–10 HCP and a 6-card suit** with two of the top four honors, biddable at the 1-level
   → **weak jump overcall** at the 2-level.
5. **5+ card suit**:
   1. Biddable at the **1-level**, with HCP + 1 per card beyond four **≥ 8**, and either a good suit
      (two of A, K, Q, J, 10) or 12+ → **1 of the suit**.
   2. Needs the **2-level**: **11+ HCP** (length doesn't count) and a strong suit → **2 of the suit**.
6. **12+ HCP, 2 or fewer cards in their suit and 3+ in every other suit** → **takeout double**.
7. Otherwise → **Pass**.

---

## 7. Conventions (conventions.js, and auction.js for Play a Hand)

### 7.1 Responding to partner's 1NT (15–17) (`respondTo1NT`)

1. **5+ card major** → **Jacoby transfer** (2♦ for hearts, 2♥ for spades), any strength. With
   5-5 in the majors, spades first.
2. **A 4-card major and 8+ HCP** → **Stayman, 2♣**.
3. **0–7 HCP** → **Pass**.
4. **8–9 HCP** → **2NT**.
5. **10+ HCP** → **3NT**.

In Play a Hand, North with 16+ HCP doesn't use these rules but places the contract (section 9).

**After a transfer** (opener completes it: 2♦ → 2♥, 2♥ → 2♠), responder:
- 0–7 HCP → **Pass**.
- 6+ cards: 10–15 → **4 of the major**; 8–9 → **3 of the major** (invite).
- 5 cards: 10–15 → **3NT** (choice of games); 8–9 → **2NT** (invite).
- 16+ → places the contract.

Opener then: after **2NT**, with 16–17 → 4 of the major with 3+ cards, else 3NT; with 15 →
3 of the major with 3+ cards, else Pass. After **3NT** → 4 of the major with 3+ cards, else Pass.
After **3 of the major** → 16–17: game; 15: Pass.

**After Stayman** opener answers **2♥** with 4 hearts, else **2♠** with 4 spades, else **2♦**.
Then responder:
- With 4 cards in the major partner showed: 10+ support points → **4 of it**; otherwise **3 of it**.
- Without a fit: 10+ HCP → **3NT**; otherwise **2NT**.
- 16+ → places the contract.

Opener then: if partner bid no-trump after a 2♥ answer, opener has 4 spades too → **4♠** (or 3♠
over 2NT with 15). After an invitation (3 of a major or 2NT): 16–17 → game; 15 → Pass.

### 7.2 Raising partner's major with 4+ cards (`raiseMajor`), counting support points

1. Fewer than 6 → **Pass**.
2. Preemptive raise (as in section 3, 2.1) → **4 of the major**.
3. **13+** → **Jacoby 2NT** (game-forcing raise).
4. **11–12** → **3 of the major** (limit raise).
5. **6–10** → **2 of the major**.

### 7.3 Blackwood (4NT) and Gerber (4♣) answers

Number of aces: **5♣/4♦ = 0 or 4, 5♦/4♥ = 1, 5♥/4♠ = 2, 5♠/4NT = 3**.

The computer never asks for aces itself; these are only answered in the Conventions drill.

### 7.4 Michaels and Unusual 2NT (`twoSuitedOvercall`)

Needs two 5+ card suits other than the opponents' suit.

1. Both are the **two lowest unbid suits** → **2NT** (Unusual).
2. Over a minor, **both majors**; or over a major, **the other major plus a minor** → **Michaels**,
   2 of their suit.

### 7.5 Negative double (`negativeDouble`)

Partner opened a minor and the right-hand opponent overcalled 1♥ or 1♠:

1. **Exactly 4 cards in the other major** → **Double**.
2. Spades are the other major and you have 5+ → **1♠**.
3. 5+ hearts and **10+ HCP** → **2♥**.
4. 5+ hearts with fewer than 10 → **Double**.

In Play a Hand, after **1♣ – (1♦)** a double shows **4-4 in the majors**.

### 7.6 Responding to 2♣ (`respondTo2C`)

1. **8+ HCP and a 5+ card suit** with two of A, K, Q → **positive response** in it (2♥/2♠ or
   3♣/3♦), the longest such suit.
2. **8+ HCP and balanced** → **2NT**.
3. Otherwise → **2♦** (waiting).

In Play a Hand, the 2♣ opener then rebids: balanced 23–24 → **2NT**, balanced 25+ → **3NT**;
otherwise its **longest suit** (spades first on equal length) at the cheapest level.

### 7.7 The 2NT opening (20–22), in Play a Hand

North:
1. **5+ card major** → **transfer** (3♦ for hearts, 3♥ for spades).
2. **0–3 HCP** → **Pass**.
3. **A 4-card major and 4–12 HCP** → **Stayman, 3♣** (South answers 3♥, 3♠ or 3♦).
4. **13+** → **6NT**; otherwise → **3NT**.

North's second call: after a transfer, 0–3 → Pass; 6+ cards → 4 of the major (6 with 12+);
otherwise 3NT. After Stayman: a fit → 4 of the major (6 with 12+); otherwise 3NT (6NT with 12+).
South's last word: after 3NT on a transfer, 4 of the major with 3+ cards; after 3NT on Stayman
with a 3♥ answer and 4 spades, 4♠; otherwise Pass.

---

## 8. Play a Hand: the whole auction (`bidAuction`, auction.js)

South deals. Each deal is bid with the rules above; this section says who uses which rule.

### 8.1 North-South

- **South opens** with the opening rules (section 2). If South would pass, the hand is redealt.
- **North responds**:
  - after 1NT: section 7.1; after 2NT: 7.7; after 2♣: 7.6;
  - with 4+ cards in South's major: 7.2 (Jacoby 2NT);
  - otherwise: section 3.
- **South rebids**: transfers and Stayman are answered (7.1); after a raise, a 1-level new suit,
  1NT or a two-over-one: section 4.
- **North's second call**: after a transfer or Stayman: 7.1; otherwise section 5.
- **Opener accepts responder's invitation** (2NT, or a raise to the 3-level, after opener rebid
  1NT or a 2-level suit): with **14+** after rebidding 1NT or the own suit (12–14), or **15+**
  after a new suit (12–17) → **game**; otherwise **Pass**.
- After 1NT – 2 of a new suit by responder (a weak long suit) → opener **passes**.
- Where none of these rules applies, the next North-South player **places the contract**
  (section 9). After that, North-South pass, except that a player who has bid a 7-card suit
  twice corrects partner's no-trump part-score to that suit.
- A no-trump bid from these rules is replaced by placing the contract when the player has no
  stopper in a suit the opponents bid.

### 8.2 When East-West compete

- **West** may overcall South's 1-of-a-suit opening (section 6). Over South's **1NT**: a
  **7+ card suit** with two top honors and 5–10 HCP → **preempt** (3-level, or 4-level with 8);
  a **6+ card suit with 8–15 HCP** → **2 of the suit**; otherwise Pass.
- **East**, when West passed:
  - after 1 of a suit – Pass – Pass: **balancing** with the overcall rules, 3 points lighter;
  - after North bid: an overcall in a suit North-South haven't bid; or a preempt with a 7+ card
    suit (5–10 HCP, two top honors).
- **Answering partner's overcall or double** (once):
  - takeout double → the **longest unbid suit** at the cheapest level (up to 3); after North's
    redouble, the same, to escape; if North-South bid in between → Pass;
  - overcall at the 1- or 2-level → raise one level (up to 3) with **3+ cards and 6+ support
    points**; otherwise Pass.
- **North after West's overcall**:
  1. Fewer than 6 points → **Pass**.
  2. 3+ cards in South's major → raise: 2 (6–10), 3 (11–12), 4 (13+) of the major, at least one
     level above West's bid, not above the 3-level unless 13+.
  3. After 1♣ – (1♦) with 4-4 in the majors → **Double**.
  4. After a minor opening and a 1♥/1♠ overcall, with 4+ in the other major → **negative double**
     rules (7.5).
  5. The normal response (section 3), if it's legal, isn't in West's suit, and no-trump has a
     stopper in it.
  6. A stopper in West's suit: **13+ length points → 3NT**; 6–10 → **1NT**; 11–12 → **2NT**.
  7. 11+ → places the contract; otherwise → **Pass**.
- **North after West's takeout double**: **10+ HCP → Redouble**. After that, either North-South
  player doubles the opponents' new suit for penalty with 4+ cards and two top honors in it;
  otherwise South passes and North places the contract.
- **North after 1NT – (overcall)**: Stayman and transfers are off. 8+ HCP → places the contract;
  a 5+ card suit → **2 of it**; otherwise **Pass**.
- **South after North's negative double**: 4+ cards in the shown major → bid it (jump with 15+);
  otherwise a 4+ card second suit; otherwise a 6+ card own suit; otherwise no-trump with a stopper;
  otherwise Pass if East bid, else rebid the own suit.
- **South after the opponents competed and North passed** (`reopen`):
  1. Balanced 18+ with a stopper in their suit → no-trump at the cheapest level (up to 2).
  2. 6+ cards in the opened suit → rebid it (up to the 2-level, the 3-level with 16+).
  3. Unbalanced 13+ with a second suit (4 cards at the 1-level, 5 in a lower suit, or any four
     with 16+) → bid it (up to the 2-level).
  4. Otherwise → **Pass**.
- **North after South bid again alone**: South's no-trump (18–19) with 7+ HCP → **3NT**; a raise
  of South's suit with 3+ cards and 8+ support points (up to the 3-level); otherwise **Pass**.
- **South, when the opponents bid over North's new suit**: with 13 HCP or fewer, fewer than 3
  cards in North's suit and no 6-card suit → **Pass** (North's suit is unlimited).

### 8.3 Penalty doubles

Any player doubles for penalty when either:
- the opponents bid **game in a suit** where this player has **6+ HCP** and **5+ trumps**, or
  4 trumps with two of A, K, Q, J, 10; or
- North-South bid game and the opponents bid on at the 4-level or higher (a **sacrifice**);
  only North-South make this double.

After a penalty double everyone passes.

---

## 9. Placing the contract (`place` and `chooseContract`, auction.js)

When no specific rule applies, a North-South player chooses the final contract from **their own
hand plus what partner has shown in the auction** (never partner's actual cards).

**Partner's strength** is read from partner's calls as a range (for example a 1NT opening is
15–17, a 2-level new suit 11+). The computer assumes:
- an open-ended range (like "16+"): the minimum + 3;
- a range wider than 4 points: the minimum + 2;
- otherwise: the middle of the range.

**Fits** count partner's shown length (a 5-card major opening shows five). A 6+ card suit of your
own assumes two cards opposite.

**Strain**:
1. A major with an **8+ card fit** (the longer fit first).
2. Otherwise a minor with a **9+ card fit**, unless the hand is balanced.
3. Otherwise **no-trump**.
4. A minor fit with **25+** points plays **3NT** instead, unless the hand has a singleton or void
   and 29+ points (then 5 of the minor).
5. No-trump needs a **stopper in every suit the opponents bid** (in this hand, or shown by partner
   bidding no-trump over it). Without one: play in a 7+ card fit in another suit, or **Pass**.

**Points**: own HCP + partner's assumed points, plus distribution in a suit contract (support
points if this hand has fewer trumps than partner showed, otherwise length points).

**Level**:

| Strain    | Level by combined points                          |
|-----------|---------------------------------------------------|
| No-trump  | 1NT below 23 · 2NT with 23–24 · 3NT with 25+      |
| Major     | 2 below 23 · 3 with 23–25 · 4 with 26+            |
| Minor     | 2 below 23 · 3 with 23–25 · 4 with 26–28 · 5 with 29+ |
| Any       | **6 with 33+**, only if 33 is certain even when partner has the bottom of the range |

The computer never bids a grand slam here (only through the slam rule in section 5).

**Then**:
- If partner has bid a natural game and there is no slam → **Pass**.
- If the side's last bid is already in the chosen strain at the chosen level or higher → **Pass**.
- It bids the chosen strain at the lowest legal level; never higher than the points call for
  (except to leave an artificial bid), and never a part-score above partner's game.

---

## 10. Opening leads (`openingLead`, defense.js)

Used for the Opening leads drill, for the computer's opening lead in Play a Hand, and for its hint.

**Against no-trump**:
1. A **sequence** in a side suit (the longest such suit):
   - solid, three touching from the jack up (K-Q-J, Q-J-10, J-10-9) → the **top** card;
   - broken (K-Q-10, Q-J-9, J-10-8) → the **top** card;
   - interior (A-J-10, K-J-10, K-10-9, Q-10-9) → the **second** card (top of the touching pair).
2. Otherwise → **fourth best** from the longest suit (the stronger on equal length).

**Against a suit contract** (side suits only):
1. **A-K** → the **ace**.
2. **Touching honors** (J or higher, not headed by the ace), the highest such suit → the **top**.
3. A **singleton** (10 or lower) with 2+ trumps → the **singleton**.
4. A **small doubleton** (10 or lower) with 1+ trump → the **top** of it.
5. The longest **3+ card suit not headed by the ace**:
   - headed by an honor (J+): 4+ cards → **fourth best**; 3 cards → the **lowest**;
   - no honor: 4+ cards → the **second highest**; 3 cards → the **top** (top of nothing).
6. **2+ small trumps** (none above the 10) → the **lowest trump**.
7. A suit **headed by the ace** → the **ace**.
8. Otherwise → **low** from the longest side suit.

If the hand holds only trumps → the lowest trump.

---

## 11. Card play in Play a Hand (`chooseCard`, play.js)

The computer plays the defenders (and, when you defend, declarer and your partner). It sees only
its own cards and the cards already played; it does **not** look ahead.

### 11.1 Leading

- **Opening lead** → section 10.
- **Declarer's side**:
  1. While the defenders still hold trumps, **draw trumps**: the top trump if it is the highest
     left, otherwise the lowest trump.
  2. Otherwise **cash a winner**: a side-suit card nobody else can beat.
  3. Otherwise lead from the **long suit** (below).
- **A defender**:
  1. If partner **signalled high-low** in a suit (see 11.2): cash the top card if it's the highest
     left and partner can still follow; once partner is out, lead the suit for partner to ruff.
  2. Otherwise lead from the **long suit**.
- **Long-suit lead** (side suits preferred to trumps):
  1. A suit with **touching top cards** (J or higher; the longest such suit) → the **top** card.
  2. Otherwise from the longest suit: 4+ cards → **fourth best**; a doubleton or a suit without
     an honor → the **top**; otherwise the **lowest**.

### 11.2 Following suit

1. **Partner is winning the trick**:
   1. **High-low signal**: partner (a defender) led the A or K in a trump contract, you hold a
      small doubleton (10 or lower) and a trump → play the **higher** card, asking for a third round.
   2. **Third hand high**: partner led and is winning only with a card below the jack, and you can
      beat it → play your **highest** card, the lowest of touching cards (the Q from K-Q).
   3. Otherwise → your **lowest** card.
2. **The opponents are winning**:
   1. **Second hand low**: the leader's card is below the jack → your **lowest** card.
   2. Otherwise → the **cheapest card that wins**, or your lowest card if none wins (this also
      covers an honor with an honor).

### 11.3 Can't follow suit

1. Partner is winning → **discard** your lowest card outside trumps.
2. The opponents are winning: **ruff** with the cheapest trump that wins (overruffing if needed);
   otherwise **discard** your lowest card outside trumps.

---

## 12. Declarer play practice hands (`makeSolver`, advanced.js; DDS for longer hands)

The practice hands in Declarer play don't use rules. The defenders **see all the cards** and
search every possible way the hand can be played. Endings of up to 6 cards per hand use the
app's own small solver (`makeSolver`); hands with 7 to 13 cards use DDS (`js/dds.js`), which
gives the same perfect answers but only runs on the website. They always pick a card that holds you to the
fewest tricks. Among equally good cards, a defender:
- plays its **lowest** card when leading, when **second to play** (second hand low), or when
  partner is already winning;
- otherwise (third or fourth to play) plays the **cheapest card that wins** the trick so far, or
  its lowest card.

The same search gives your target (the most tricks perfect play can make), the ✕ marks for a
trick lost through a mistake, and the Hint button.
