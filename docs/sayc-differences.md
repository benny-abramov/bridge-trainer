# Our bot against the SAYC test hands

The test hands come from [saycbridge/yarborough](https://github.com/saycbridge/yarborough), file
`src/engine/harness/sayc_data.ts`: hands with the auction so far and the call Standard American
Yellow Card (SAYC) expects. They are © 2013 The SAYCBridge Authors, under the BSD 3-Clause license.

Made by `tools/sayc/` (`extract.py`, `run.py`, `report.py`; see the notes at the end). Each
**L** number is the line in `tools/sayc/sayc_data.ts`.

| | Cases |
|---|---:|
| Our bot bids the same as SAYC | 333 |
| Our bot bids differently | 326 |
| Our bot never reaches the test's auction | 321 |
| **Total** | **980** |

## Contents

- [1. Different calls](#1-different-calls), by topic
- [2. Auctions our bot never reaches](#2-auctions-our-bot-never-reaches)
- [3. Topics where our bot agrees](#3-topics-where-our-bot-agrees)
- [4. How this was made](#4-how-this-was-made)

Topics, with the number of different calls / auctions not reached / same:

- `test_open_one_nt`: 0 / 0 / 7
- `test_three_nt_open`: 2 / 0 / 2
- `test_open_two_nt`: 0 / 0 / 1
- `test_weak_game_jump_over_one_nt`: 2 / 0 / 0
- `test_minimum_stayman`: 2 / 1 / 8
- `test_invitational_stayman`: 0 / 5 / 0
- `test_3c_stayman`: 0 / 2 / 2
- `test_escape_route_stayman`: 0 / 9 / 0
- `test_jacoby_transfers`: 10 / 7 / 6
- `test_invitational_two_nt_over_one_nt`: 1 / 0 / 3
- `test_three_level_calls_over_one_nt`: 3 / 0 / 0
- `test_slam_invitations_over_one_nt`: 2 / 11 / 0
- `test_interference_over_one_nt`: 0 / 21 / 0
- `test_rule_of_twenty_open`: 2 / 0 / 15
- `test_third_and_fourth_seat_opens`: 2 / 0 / 4
- `test_minimum_response_to_one_of_a_major`: 2 / 0 / 7
- `test_invitational_response_to_one_of_a_major`: 1 / 0 / 4
- `test_game_forcing_resonse_to_one_of_a_major`: 1 / 0 / 3
- `test_jacoby_two_nt_response_to_one_of_a_major`: 11 / 0 / 4
- `test_slam_zone_responses_to_one_of_a_major`: 2 / 2 / 0
- `test_minimum_response_to_one_of_a_minor`: 4 / 0 / 10
- `test_invitational_response_to_one_of_a_minor`: 4 / 1 / 5
- `test_game_forcing_response_to_one_of_a_minor`: 7 / 0 / 7
- `test_slam_zone_response_to_one_of_a_minor`: 4 / 0 / 0
- `test_minimum_rebid_by_opener`: 2 / 2 / 8
- `test_invitational_rebid_by_opener`: 5 / 3 / 7
- `test_game_forcing_rebid_by_opener`: 6 / 1 / 6
- `test_opener_rebid_after_a_limit_raise`: 4 / 1 / 6
- `test_reverses`: 9 / 7 / 2
- `test_subsequent_bidding_by_responder`: 15 / 21 / 11
- `test_fourth_suit_forcing`: 2 / 19 / 2
- `test_preemption`: 39 / 6 / 35
- `test_preemptive_overcalls`: 1 / 0 / 9
- `test_strong_two_club`: 6 / 8 / 7
- `test_overcalls`: 14 / 1 / 21
- `test_michaels_and_unusual_notrump`: 21 / 12 / 10
- `test_responses_to_michaels`: 0 / 8 / 0
- `test_overcalling_one_notrump`: 12 / 12 / 4
- `test_doubles`: 46 / 20 / 14
- `test_negative_double`: 14 / 18 / 25
- `test_reopening_double`: 7 / 7 / 0
- `test_balancing`: 13 / 8 / 10
- `test_slam_biding`: 8 / 26 / 2
- `test_misc_hands_from_play`: 36 / 68 / 63
- `test_balancing_cappelletti`: 3 / 1 / 2
- `test_passout_double_after_notrump_auction`: 1 / 2 / 1
- `test_sayc_gaps`: 0 / 11 / 0

## 1. Different calls

Our bot reached the test's auction but chose another call. "Ours" is followed by the
explanation our bot gives in Play a Hand; "Note" is the comment in the SAYC file (page and hand
numbers refer to the SAYC book), if any.

### test_three_nt_open (2)

- **L43** ♠A32 ♥AQJ ♦KQ4 ♣AKQ2 (25 HCP, 3-3-3-4)
  - Auction: opening bid
  - SAYC: **3N** · Ours: **2C** (25 HCP is 23 or more, so open 2♣︎: the strong, artificial opening. It says nothing about clubs. It tells partner you have a very big hand.)

- **L46** ♠A4 ♥AQJ ♦AKQ4 ♣AKQJ (30 HCP, 2-3-4-4)
  - Auction: 2C P 2D P → ?
  - SAYC: **4N** · Ours: **3N** (30 HCP and balanced: rebid 3NT. After a 2♣ opening, 2NT shows 22–24 balanced and 3NT shows 25–27.)

### test_weak_game_jump_over_one_nt (2)

- **L54** ♠KJT742 ♥J98 ♦9 ♣K74 (8 HCP, 6-3-1-3)
  - Auction: 1N P 2H P 2S P → ?
  - SAYC: **4S** · Ours: **3S** (8 HCP and 6 spades: with six spades the fit is certain, so invite game with 3♠︎.)
  - Note: p6, h1

- **L55** ♠Q93 ♥K65 ♦J843 ♣Q87 (8 HCP, 3-3-4-3)
  - Auction: 1N P → ?
  - SAYC: **P** · Ours: **2N** (8 HCP with no major to look for: raise to 2NT, inviting partner to bid 3NT with 16–17.)
  - Note: p6, h2

### test_minimum_stayman (2)

- **L59** ♠Q732 ♥K65 ♦AJ72 ♣T9 (10 HCP, 4-3-4-2)
  - Auction: 1N 2C → ?
  - SAYC: **X** · Ours: **P** (No-trump needs a stopper in their clubs, and North has none. With no known fit either, pass and let partner decide.)

- **L64** ♠QJ32 ♥J652 ♦AJ7 ♣T2 (9 HCP, 4-4-3-2)
  - Auction: 1N P 2C P 2H P → ?
  - SAYC: **3H** · Ours: **4H** (Partner's 2♥︎ shows 4 hearts, so you have an 8-card fit. 9 HCP + 1 for a doubleton = 10 support points: opposite 15–17 that's enough for game, so bid 4♥︎.)
  - Note: p6, h4

### test_jacoby_transfers (10)

- **L110** ♠65 ♥KJ9832 ♦Q2 ♣J97 (7 HCP, 2-6-2-3)
  - Auction: 1N P 2D P 2H P → ?
  - SAYC: **3H** · Ours: **P** (Transfer and pass. With only 7 HCP, game is out of reach. North transferred just to play in hearts, so pass 2♥︎.)
  - Note: h18, p10

- **L113** ♠QT765 ♥KJ832 ♦32 ♣A (10 HCP, 5-5-2-1)
  - Auction: 1N P 2H P 2S P → ?
  - SAYC: **4H** · Ours: **3N** (Partner's 2♠︎ only completed the transfer: it says nothing about how many spades partner has. With 10 HCP you have enough for game, and with five spades you offer a choice: 3NT. Partner bids 4♠︎ with three or more spades.)
  - Note: h20, p11 (5-5, no slam interest: the book's 4H)

- **L116** ♠QT765 ♥AKJ82 ♦32 ♣A (14 HCP, 5-5-2-1)
  - Auction: 1N P 2H P 2S P → ?
  - SAYC: **3H** · Ours: **3N** (Partner's 2♠︎ only completed the transfer: it says nothing about how many spades partner has. With 14 HCP you have enough for game, and with five spades you offer a choice: 3NT. Partner bids 4♠︎ with three or more spades.)
  - Note: 29-31 combined hcp. Looks slammy.

- **L118** ♠JT764 ♥KJ8532 ♦3 ♣A (9 HCP, 5-6-1-1)
  - Auction: 1N P 2D P 2H P → ?
  - SAYC: **4H** · Ours: **3H** (9 HCP and 6 hearts: with six hearts the fit is certain, so invite game with 3♥︎.)
  - Note: With 6-5 and weak, no need to explore spades?

- **L121** ♠J76 ♥KJ9832 ♦A2 ♣97 (9 HCP, 3-6-2-2)
  - Auction: 1N P 2D P 2H P → ?
  - SAYC: **4H** · Ours: **3H** (9 HCP and 6 hearts: with six hearts the fit is certain, so invite game with 3♥︎.)
  - Note: h21, p11

- **L122** ♠KJT76 ♥2 ♦AQ982 ♣97 (10 HCP, 5-1-5-2)
  - Auction: 1N P 2H P 2S P → ?
  - SAYC: **3D** · Ours: **3N** (Partner's 2♠︎ only completed the transfer: it says nothing about how many spades partner has. With 10 HCP you have enough for game, and with five spades you offer a choice: 3NT. Partner bids 4♠︎ with three or more spades.)
  - Note: h22, p11

- **L123** ♠KJT76 ♥2 ♦97 ♣AQ982 (10 HCP, 5-1-2-5)
  - Auction: 1N P 2H P 2S P → ?
  - SAYC: **3C** · Ours: **3N** (Partner's 2♠︎ only completed the transfer: it says nothing about how many spades partner has. With 10 HCP you have enough for game, and with five spades you offer a choice: 3NT. Partner bids 4♠︎ with three or more spades.)
  - Note: corollary to h22

- **L125** ♠J865 ♥AQT4 ♦AQ5 ♣A9 (17 HCP, 4-4-3-2)
  - Auction: 1N P 2D P → ?
  - SAYC: **3H** · Ours: **2H** (Completes the transfer: North's 2♦︎ showed 5+ hearts, so South bids 2♥︎.)
  - Note: p12

- **L135** ♠QT97542 ♥5 ♦852 ♣83 (2 HCP, 7-1-3-2)
  - Auction: 2C P 2D P 3N P → ?
  - SAYC: **4H** · Ours: **P** (Partner has bid game in 3NT. North has 2 HCP (+3 for distribution) and South has shown 25–27 HCP (30–32 points together): not enough for a slam, so pass.)
  - Note: weakened 2026-09-01: the 3N rebid now shows 28-29, so the old 5-count has slam math and bids 6N by design (games < NT responses < slams)

- **L137** ♠5 ♥QT97542 ♦852 ♣83 (2 HCP, 1-7-3-2)
  - Auction: 2C P 2D P 3N P → ?
  - SAYC: **4D** · Ours: **P** (Partner has bid game in 3NT. North has 2 HCP (+3 for distribution) and South has shown 25–27 HCP (30–32 points together): not enough for a slam, so pass.)
  - Note: weakened likewise

### test_invitational_two_nt_over_one_nt (1)

- **L149** ♠Q52 ♥A86 ♦QT87 ♣952 (8 HCP, 3-3-4-3)
  - Auction: 1N P → ?
  - SAYC: **P** · Ours: **2N** (8 HCP with no major to look for: raise to 2NT, inviting partner to bid 3NT with 16–17.)
  - Note: p13, h27

### test_three_level_calls_over_one_nt (3)

- **L156** ♠43 ♥75 ♦984 ♣AQT942 (6 HCP, 2-2-3-6)
  - Auction: 1N P → ?
  - SAYC: **3C** · Ours: **P** (6 HCP with no 5-card major: opposite 15–17, game is out of reach (you need about 25 combined). Pass.)
  - Note: p13, h28

- **L157** ♠542 ♥86 ♦KQ98752 ♣8 (5 HCP, 3-2-7-1)
  - Auction: 1N P → ?
  - SAYC: **3D** · Ours: **P** (5 HCP with no 5-card major: opposite 15–17, game is out of reach (you need about 25 combined). Pass.)
  - Note: p13, h29

- **L158** ♠542 ♥86 ♦AK98752 ♣8 (7 HCP, 3-2-7-1)
  - Auction: 1N P → ?
  - SAYC: **3N** · Ours: **P** (7 HCP with no 5-card major: opposite 15–17, game is out of reach (you need about 25 combined). Pass.)
  - Note: p13, h30

### test_slam_invitations_over_one_nt (2)

- **L163** ♠KQJ743 ♥A2 ♦J85 ♣K7 (14 HCP, 6-2-3-2)
  - Auction: 1N P → ?
  - SAYC: **3S** · Ours: **2H** (Jacoby transfer. With 5+ spades, bid the suit just below: 2♥︎. Partner must bid 2♠︎, so the strong 1NT hand becomes declarer and its cards stay hidden. Transfer with any strength: with a weak hand you pass 2♠︎, and with more you bid again.)
  - Note: p14, h31

- **L164** ♠AT8 ♥KQT652 ♦5 ♣KQ9 (14 HCP, 3-6-1-3)
  - Auction: 1N P → ?
  - SAYC: **3H** · Ours: **2D** (Jacoby transfer. With 5+ hearts, bid the suit just below: 2♦︎. Partner must bid 2♥︎, so the strong 1NT hand becomes declarer and its cards stay hidden. Transfer with any strength: with a weak hand you pass 2♥︎, and with more you bid again.)
  - Note: p14, h32

### test_rule_of_twenty_open (2)

- **L231** ♠J52 ♥A93 ♦KQJT9 ♣84 (11 HCP, 3-3-5-2)
  - Auction: P P → ? (the first 2 passes dropped)
  - SAYC: **1D** · Ours: **P** (Our bot has no opening bid with this hand.)

- **L235** ♠KJ8 ♥A876 ♦Q75 ♣Q75 (12 HCP, 3-4-3-3)
  - Auction: opening bid
  - SAYC: **P** · Ours: **1C** (12 HCP is enough to open. No 5-card major, so open a minor: with 3-3 in the minors, open 1♣︎. (12–14 balanced is too weak for 1NT: open a suit and rebid 1NT.))
  - Note: p26, h3

### test_third_and_fourth_seat_opens (2)

- **L256** ♠J32 ♥QJ8 ♦T87 ♣AKT9 (11 HCP, 3-3-3-4)
  - Auction: P P → ? (the first 2 passes dropped)
  - SAYC: **1C** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p30, h16

- **L260** ♠AQJ75 ♥K83 ♦765 ♣43 (10 HCP, 5-3-3-2)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **1S** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p32, h15 (ha, she-misnumbered the hands!)

### test_minimum_response_to_one_of_a_major (2)

- **L278** ♠T6 ♥AT874 ♦J98 ♣742 (5 HCP, 2-5-3-3)
  - Auction: 1S P → ?
  - SAYC: **1N** · Ours: **P** (5 HCP: with fewer than 6, pass. Even if partner has a good hand, game is unlikely.)
  - Note: p36, h7

- **L279** ♠T6 ♥AT874 ♦J98 ♣742 (5 HCP, 2-5-3-3)
  - Auction: 1H P → ?
  - SAYC: **4H** · Ours: **2H** (5 HCP + 1 for a doubleton = 6 support points with 4-card support: a simple raise to 2♥︎. Jacoby 2NT needs 13+.)
  - Note: p36, h7

### test_invitational_response_to_one_of_a_major (1)

- **L293** ♠54 ♥J9743 ♦J ♣AKJ52 (10 HCP, 2-5-1-5)
  - Auction: 1H P → ?
  - SAYC: **2C** · Ours: **2N** (Jacoby 2NT. 10 HCP + 2 for a singleton + 1 for a doubleton = 13 support points. With 4+ card support and 13+ points, respond 2NT. It's a game-forcing raise of partner's major. Partner then describes their hand: a new suit at the 3-level shows a singleton or void, and 4♥︎ shows a minimum.)
  - Note: deal 8791080045553853812852250533176, N underbid by using length points instead of support points

### test_game_forcing_resonse_to_one_of_a_major (1)

- **L302** ♠KJ2 ♥97 ♦AKQ7 ♣QJ52 (16 HCP, 3-2-4-4)
  - Auction: 1H P → ?; vulnerable: Both
  - SAYC: **3N** · Ours: **2C** (16 HCP with no fit for partner and 4 clubs: bid 2♣︎. A new suit at the 2-level needs 11+ HCP.)
  - Note: 4-492cd4cb87895e311feda2b247, E

### test_jacoby_two_nt_response_to_one_of_a_major (11)

- **L308** ♠AKJT9 ♥8 ♦AQJT9 ♣87 (15 HCP, 5-1-5-2)
  - Auction: 1S P 2N P → ?
  - SAYC: **4D** · Ours: **4S** (South has 15 HCP (+2 for distribution) and North has shown 13+ HCP (30+ points together), with at least 9 spades between them, so South places the contract: 4♠︎.)
  - Note: p40, h16

- **L309** ♠AKQJ8 ♥8 ♦Q9763 ♣AQ (18 HCP, 5-1-5-2)
  - Auction: 1S P 2N P → ?
  - SAYC: **3H** · Ours: **6S** (South has 18 HCP (+2 for distribution) and North has shown 13+ HCP (33+ points together), with at least 9 spades between them, so South places the contract: 6♠︎.)
  - Note: p40, h17 (the singleton first, slam interest later)

- **L311** ♠A75 ♥KQT83 ♦KJ72 ♣2 (13 HCP, 3-5-4-1)
  - Auction: 1H P 2N P → ?
  - SAYC: **3C** · Ours: **4H** (South has 13 HCP (+1 for distribution) and North has shown 13+ HCP (27+ points together), with at least 9 hearts between them, so South places the contract: 4♥︎.)
  - Note: p40, h19

- **L315** ♠A5 ♥KQT853 ♦K7 ♣AJ2 (17 HCP, 2-6-2-3)
  - Auction: 1H P 2N P → ?
  - SAYC: **3H** · Ours: **4H** (South has 17 HCP (+2 for distribution) and North has shown 13+ HCP (32+ points together), with at least 10 hearts between them, so South places the contract: 4♥︎.)
  - Note: p40, h20

- **L316** ♠A754 ♥KQT83 ♦KJ ♣K3 (16 HCP, 4-5-2-2)
  - Auction: 1H P 2N P → ?
  - SAYC: **3N** · Ours: **4H** (South has 16 HCP (+1 for distribution) and North has shown 13+ HCP (30+ points together), with at least 9 hearts between them, so South places the contract: 4♥︎.)
  - Note: p40, h21

- **L317** ♠K9 ♥AJ973 ♦KQJ72 ♣8 (14 HCP, 2-5-5-1)
  - Auction: 1H P 2N P → ?
  - SAYC: **4D** · Ours: **4H** (South has 14 HCP (+2 for distribution) and North has shown 13+ HCP (29+ points together), with at least 9 hearts between them, so South places the contract: 4♥︎.)
  - Note: p40, h22

- **L320** ♠AKJT8 ♥98 ♦AQ976 ♣2 (14 HCP, 5-2-5-1)
  - Auction: 1S P 2N P → ?
  - SAYC: **4D** · Ours: **4S** (South has 14 HCP (+2 for distribution) and North has shown 13+ HCP (29+ points together), with at least 9 spades between them, so South places the contract: 4♠︎.)

- **L323** ♠AK2 ♥AK32 ♦432 ♣432 (14 HCP, 3-4-3-3)
  - Auction: 1S P → ?
  - SAYC: **2N** · Ours: **2D** (14 HCP and 3-card support: enough for game. A direct jump to 4♠︎ would show a weak, distributional hand, so first bid 2♦︎, then jump to 4♠︎ on your next turn: a delayed game raise.)

- **L324** ♠T42 ♥Q874 ♦AK8 ♣A82 (13 HCP, 3-4-3-3)
  - Auction: 1S P → ?; vulnerable: Both
  - SAYC: **2N** · Ours: **2D** (13 HCP and 3-card support: enough for game. A direct jump to 4♠︎ would show a weak, distributional hand, so first bid 2♦︎, then jump to 4♠︎ on your next turn: a delayed game raise.)
  - Note: 10-ca4d11e0a301f6ebe2e7792355, W has no good response.  A 2N "lie" is definitely better than 3N (15-17) or a pass.

- **L332** ♠AJ65432 ♥K ♦A743 ♣K (15 HCP, 7-1-4-1)
  - Auction: 1S P 2N P → ?; vulnerable: E-W
  - SAYC: **3C** · Ours: **4S** (South has 15 HCP (+3 for distribution) and North has shown 13+ HCP (31+ points together), with at least 11 spades between them, so South places the contract: 4♠︎.)
  - Note: 3-7fc1123a1b75645f732eaa1c82,

- **L335** ♠AK97653 ♥7 ♦K932 ♣K (13 HCP, 7-1-4-1)
  - Auction: P 1S P 2N P → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **3C** · Ours: **4S** (South has 13 HCP (+3 for distribution) and North has shown 13+ HCP (29+ points together), with at least 11 spades between them, so South places the contract: 4♠︎.)
  - Note: 9-c8bb29160f407ae9223e757735, E

### test_slam_zone_responses_to_one_of_a_major (2)

- **L343** ♠AKJ ♥KQ3 ♦65 ♣AKJ95 (21 HCP, 3-3-2-5)
  - Auction: 1S P → ?
  - SAYC: **3C** · Ours: **2C** (21 HCP + 1 for a doubleton = 22 support points and 3-card support: enough for game. A direct jump to 4♠︎ would show a weak, distributional hand, so first bid 2♣︎, then jump to 4♠︎ on your next turn: a delayed game raise.)
  - Note: p41, h23

- **L344** ♠KQJ ♥A32 ♦AKJ76 ♣AQ (24 HCP, 3-3-5-2)
  - Auction: 1S P → ?
  - SAYC: **3D** · Ours: **2D** (24 HCP + 1 for a doubleton = 25 support points and 3-card support: enough for game. A direct jump to 4♠︎ would show a weak, distributional hand, so first bid 2♦︎, then jump to 4♠︎ on your next turn: a delayed game raise.)
  - Note: p41, h24 (the book: "hard to quarrel with an immediate 4NT")

### test_minimum_response_to_one_of_a_minor (4)

- **L359** ♠K975 ♥T8 ♦KJ76 ♣863 (7 HCP, 4-2-4-3)
  - Auction: 1C P → ?
  - SAYC: **1D** · Ours: **1S** (7 HCP and 4 spades: bid 1♠︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: p46, h4 (up the line with 4-4)

- **L360** ♠KT95 ♥84 ♦KJ752 ♣98 (7 HCP, 4-2-5-2)
  - Auction: 1C P → ?
  - SAYC: **1D** · Ours: **1S** (7 HCP and 4 spades: bid 1♠︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: p46, h5 (longer suit first)

- **L366** ♠9652 ♥KQT862 ♦7 ♣T8 (5 HCP, 4-6-1-2)
  - Auction: 1C P → ?; vulnerable: N-S
  - SAYC: **1H** · Ours: **P** (5 HCP: with fewer than 6, pass. Even if partner has a good hand, game is unlikely.)
  - Note: 5-14c98344f93dc85b98ae1ad9f3, S

- **L375** ♠A ♥K86 ♦953 ♣AK9842 (14 HCP, 1-3-3-6)
  - Auction: P 1C P → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **5C** · Ours: **3C** (14 HCP + 2 for a singleton = 16 support points, no 4-card major and 6-card support: jump to 3♣︎, a limit raise inviting game.)
  - Note: 7-4725fd646f6238c44adabbb00d, E

### test_invitational_response_to_one_of_a_minor (4)

- **L381** ♠A42 ♥KT8 ♦J753 ♣QJ5 (11 HCP, 3-3-4-3)
  - Auction: 1D P → ?
  - SAYC: **1N** · Ours: **2N** (11 HCP with 4 diamonds: invite game with 2NT (11–12). A jump to 3♦︎ would promise five diamonds, because partner's 1♦︎ may be only three or four cards long.)
  - Note: p48, h8

- **L389** ♠T742 ♥Q863 ♦KT953 ♣— (5 HCP, 4-4-5-0)
  - Auction: 1D P → ?
  - SAYC: **2D** · Ours: **P** (5 HCP: with fewer than 6, pass. Even if partner has a good hand, game is unlikely.)

- **L395** ♠432 ♥432 ♦AKQ ♣QJ32 (12 HCP, 3-3-3-4)
  - Auction: 1C P → ?
  - SAYC: **1N** · Ours: **2N** (12 HCP with no fit and no suit to show: bid 2NT, inviting game (11–12 HCP).)
  - Note: from none-finder

- **L397** ♠432 ♥AKT ♦AJ32 ♣432 (12 HCP, 3-3-4-3)
  - Auction: 1D P → ?
  - SAYC: **3D** · Ours: **2N** (12 HCP with 4 diamonds: invite game with 2NT (11–12). A jump to 3♦︎ would promise five diamonds, because partner's 1♦︎ may be only three or four cards long.)
  - Note: from none-finder

### test_game_forcing_response_to_one_of_a_minor (7)

- **L402** ♠K75 ♥KJ3 ♦KJ65 ♣Q73 (13 HCP, 3-3-4-3)
  - Auction: 1C P → ?
  - SAYC: **2N** · Ours: **1D** (13 HCP and 4 diamonds, no 4-card major: bid 1♦︎. A new suit at the 1-level shows 4+ cards and asks partner to bid again.)
  - Note: p49, h11 (Some partners respond 3N! may need option.)

- **L403** ♠K75 ♥KJ3 ♦KJ65 ♣Q73 (13 HCP, 3-3-4-3)
  - Auction: 1D P → ?
  - SAYC: **2N** · Ours: **3N** (13 HCP, balanced, with 4-card support: too strong for the limit raise (11–12). With game values and no other suit to show, bid 3NT.)
  - Note: p49, h11 (Some partners respond 3N! may need option.)

- **L409** ♠KJ2 ♥97 ♦AKQ7 ♣QJ52 (16 HCP, 3-2-4-4)
  - Auction: 1D P → ?
  - SAYC: **3N** · Ours: **2C** (16 HCP + 1 for a doubleton = 17 support points and 4-card support: too strong for the limit raise to 3♦︎, which shows 11–12. Bid a new suit first, 2♣︎ with your 4 clubs, and support partner's diamonds later.)
  - Note: 16 hcp

- **L410** ♠KQ2 ♥97 ♦AKQ7 ♣QJ52 (17 HCP, 3-2-4-4)
  - Auction: 1D P → ?
  - SAYC: **3N** · Ours: **2C** (17 HCP + 1 for a doubleton = 18 support points and 4-card support: too strong for the limit raise to 3♦︎, which shows 11–12. Bid a new suit first, 2♣︎ with your 4 clubs, and support partner's diamonds later.)
  - Note: 17 hcp

- **L416** ♠KQJ ♥T54 ♦K ♣AJ9853 (14 HCP, 3-3-1-6)
  - Auction: 1C P → ?
  - SAYC: **4C** · Ours: **3C** (14 HCP + 2 for a singleton = 16 support points, no 4-card major and 6-card support: jump to 3♣︎, a limit raise inviting game.)
  - Note: 2-d9b5da4882e3635ca730883f57, E

- **L417** ♠J43 ♥AT ♦AQ9632 ♣Q8 (13 HCP, 3-2-6-2)
  - Auction: 1D P → ?
  - SAYC: **4D** · Ours: **3D** (13 HCP + 2 for two doubletons = 15 support points, no 4-card major and 6-card support: jump to 3♦︎, a limit raise inviting game.)
  - Note: 6-ec87e494127d1eb3a4c45bc86e, E

- **L418** ♠AQ5 ♥T98 ♦5 ♣AKJ973 (14 HCP, 3-3-1-6)
  - Auction: 1C P → ?
  - SAYC: **4C** · Ours: **3C** (14 HCP + 2 for a singleton = 16 support points, no 4-card major and 6-card support: jump to 3♣︎, a limit raise inviting game.)
  - Note: 11-6166228f84d41073ab743bfde6, S

### test_slam_zone_response_to_one_of_a_minor (4)

- **L427** ♠AKJ75 ♥A8 ♦K76 ♣AJ3 (20 HCP, 5-2-3-3)
  - Auction: 1D P → ?
  - SAYC: **2S** · Ours: **1S** (20 HCP and 5 spades: bid 1♠︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: p49, h14

- **L430** ♠AKQT9 ♥— ♦QJ72 ♣AT98 (16 HCP, 5-0-4-4)
  - Auction: 1D P → ?
  - SAYC: **2S** · Ours: **1S** (16 HCP and 5 spades: bid 1♠︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: p49, h15

- **L431** ♠K2 ♥AKQ987 ♦3 ♣K985 (15 HCP, 2-6-1-4)
  - Auction: 1C P → ?
  - SAYC: **2H** · Ours: **1H** (15 HCP and 6 hearts: bid 1♥︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: p49, h16

- **L435** ♠KJ4 ♥AKJ ♦J42 ♣AKJ8 (21 HCP, 3-3-3-4)
  - Auction: 1H P → ?; vulnerable: Both
  - SAYC: **2N** · Ours: **2C** (21 HCP and 3-card support: enough for game. A direct jump to 4♥︎ would show a weak, distributional hand, so first bid 2♣︎, then jump to 4♥︎ on your next turn: a delayed game raise.)
  - Note: 10-a00db3fb841e695a077cb618dd, W

### test_minimum_rebid_by_opener (2)

- **L442** ♠A987 ♥9765 ♦AJ ♣KQ8 (14 HCP, 4-4-2-3)
  - Auction: 1C P 1H P → ?
  - SAYC: **2H** · Ours: **3H** (14 HCP + 1 for a doubleton = 15 support points: a medium hand (15–17) with 4-card support for partner's hearts. You've found an 8-card major fit: jump to 3 to invite game (3♥︎).)
  - Note: p51, h1

- **L449** ♠AKQT87 ♥K4 ♦34 ♣K92 (15 HCP, 6-2-2-3)
  - Auction: 1S P 1N P → ?
  - SAYC: **2S** · Ours: **3S** (15 HCP + 2 for 6 spades = 17 points: a medium hand (16–17) with 6 spades: jump to 3♠︎ to show a good 6-card suit and 16–17. It invites game.)

### test_invitational_rebid_by_opener (5)

- **L476** ♠A9 ♥AQ765 ♦A976 ♣K9 (17 HCP, 2-5-4-2)
  - Auction: 1H P 2H P → ?
  - SAYC: **3D** · Ours: **4H** (17 HCP + 1 for 5 hearts = 18 points: a maximum hand (18–22). Even opposite 6 points you have enough for game: bid 4♥︎.)
  - Note: p52, h9 (modified per comments on page)

- **L477** ♠A9 ♥AJ7654 ♦A3 ♣K73 (16 HCP, 2-6-2-3)
  - Auction: 1H P 2H P → ?
  - SAYC: **3H** · Ours: **4H** (16 HCP + 2 for 6 hearts = 18 points: a maximum hand (18–22). Even opposite 6 points you have enough for game: bid 4♥︎.)
  - Note: p52, h10

- **L483** ♠KQ632 ♥A8 ♦K4 ♣KJ86 (16 HCP, 5-2-2-4)
  - Auction: 1S P 2S P → ?
  - SAYC: **3C** · Ours: **3S** (16 HCP + 1 for 5 spades = 17 points: a medium hand (15–17). Game is possible if partner is at the top of their 6–10 range, so invite with 3♠︎.)
  - Note: p53, h15

- **L487** ♠4 ♥432 ♦AKJ4 ♣AKJ43 (16 HCP, 1-3-4-5)
  - Auction: 1C P 2C P → ?
  - SAYC: **2D** · Ours: **3C** (16 HCP + 1 for 5 clubs = 17 points: a medium hand (15–17). Game is possible if partner is at the top of their 6–10 range, so invite with 3♣︎.)
  - Note: 2D is the lowest HelpSuitGameTry.

- **L495** ♠Q3 ♥3 ♦AQJ652 ♣AKJT (17 HCP, 2-1-6-4)
  - Auction: P 1D P 1N P → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **2C** · Ours: **3C** (17 HCP + 2 for 6 diamonds = 19 points: a maximum hand (18+) with 6 diamonds and 4 clubs. A jump to 3♦︎ shows only 16–17, so make a jump shift to 3♣︎: it shows 18+ and forces to game.)
  - Note: 4-96e6080b0ef0cc55dae51eeb4d, N

### test_game_forcing_rebid_by_opener (6)

- **L500** ♠AK87 ♥K4 ♦AK875 ♣K7 (20 HCP, 4-2-5-2)
  - Auction: 1D P 1H P → ?
  - SAYC: **2S** · Ours: **1S** (You have 4 spades and can show them at the 1-level: bid 1♠︎. Partner may have four too, and an 8-card major fit is worth looking for before no-trump.)
  - Note: p54, h17 (over 1D-1H the 2S rebid is a jump shift, not a reverse)

- **L505** ♠AKQ8 ♥3 ♦AKJ763 ♣K2 (20 HCP, 4-1-6-2)
  - Auction: 1D P 2C P → ?
  - SAYC: **3S** · Ours: **3D** (Partner's 2♣︎ shows 11+ HCP and is forcing. 20 HCP is a maximum hand (18–22) with 6 diamonds: jump to 3♦︎ to show a good 6-card suit and extra strength.)
  - Note: the jump shift to 3S (the purposes conversion had dropped the call)

- **L508** ♠A ♥AQ9842 ♦Q2 ♣AKJ5 (20 HCP, 1-6-2-4)
  - Auction: P 1H P 1S P → ? (the first 1 pass dropped)
  - SAYC: **3C** · Ours: **4H** (20 HCP + 2 for 6 hearts = 22 points: a maximum hand (18+) with 6 hearts. That's enough for game in your long major even opposite a minimum response, so bid 4♥︎ directly.)
  - Note: 8-7855840deedca11a0d32bf79b8, N

- **L510** ♠A9 ♥AKJT5 ♦QT96 ♣KQ (19 HCP, 2-5-4-2)
  - Auction: P P 1H P 2H P → ? (the first 2 passes dropped); vulnerable: N-S
  - SAYC: **4D** · Ours: **4H** (19 HCP + 1 for 5 hearts = 20 points: a maximum hand (18–22). Even opposite 6 points you have enough for game: bid 4♥︎.)
  - Note: 15-fbd9a0694f04a9c9e0c16dd2f4, N

- **L513** ♠A5 ♥AK54 ♦J ♣AKQT54 (21 HCP, 2-4-1-6)
  - Auction: 1C 1D P 2D → ?; vulnerable: N-S
  - SAYC: **3H** · Ours: **3C** (Partner passed your opening (0–5 HCP), and then the opponents bid 2♦︎. With 21 HCP and 6 clubs, compete by rebidding your suit: 3♣︎.)
  - Note: 5-a0f9103e6691db09bfc153a7b4, N

- **L521** ♠AKJ75 ♥AKQ6 ♦K95 ♣9 (20 HCP, 5-4-3-1)
  - Auction: P P P 1S P 2S P → ? (the first 3 passes dropped); vulnerable: Both
  - SAYC: **4H** · Ours: **4S** (20 HCP + 1 for 5 spades = 21 points: a maximum hand (18–22). Even opposite 6 points you have enough for game: bid 4♠︎.)
  - Note: 4-cdde3c43bd9d843873a918958a, S

### test_opener_rebid_after_a_limit_raise (4)

- **L525** ♠AQ982 ♥KT5 ♦Q86 ♣Q6 (13 HCP, 5-3-3-2)
  - Auction: 1S P 3S P → ?
  - SAYC: **P** · Ours: **4S** (13 HCP + 1 for 5 spades = 14 points: a minimum hand (12–14), the top of a minimum. Partner's limit raise shows 11–12, so 14 is enough to accept: bid 4♠︎.)
  - Note: p55, h22

- **L539** ♠AQT3 ♥AK76 ♦T ♣KQ43 (18 HCP, 4-4-1-4)
  - Auction: 1C P 2C 3D → ?; vulnerable: Both
  - SAYC: **3H** · Ours: **4C** (South has 18 HCP (+2 for distribution) and North has shown 6–10 HCP (26–30 points together), with at least 8 clubs between them, so South places the contract: 4♣︎.)
  - Note: 13-817aa06f5f8fbf90e741265c48, N

- **L545** ♠A873 ♥AJ964 ♦9 ♣AT5 (13 HCP, 4-5-1-3)
  - Auction: P P P 1H P 3H P → ? (the first 3 passes dropped); vulnerable: N-S
  - SAYC: **P** · Ours: **4H** (13 HCP + 1 for 5 hearts = 14 points: a minimum hand (12–14), the top of a minimum. Partner's limit raise shows 11–12, so 14 is enough to accept: bid 4♥︎.)
  - Note: 2-945e3a17db2d5f3288f11e06e8, N

- **L546** ♠K9872 ♥8 ♦A963 ♣AQ2 (13 HCP, 5-1-4-3)
  - Auction: 1S P 3S P → ?
  - SAYC: **P** · Ours: **4S** (13 HCP + 1 for 5 spades = 14 points: a minimum hand (12–14), the top of a minimum. Partner's limit raise shows 11–12, so 14 is enough to accept: bid 4♠︎.)
  - Note: 11-853fcb98ec8d2d44bd56cca918, S

### test_reverses (9)

- **L555** ♠AKT32 ♥AKJ762 ♦8 ♣T (15 HCP, 5-6-1-1)
  - Auction: 1H P 1N P → ?
  - SAYC: **2S** · Ours: **4H** (15 HCP + 2 for 6 hearts + 1 for 5 spades = 18 points: a maximum hand (18+) with 6 hearts. That's enough for game in your long major even opposite a minimum response, so bid 4♥︎ directly.)
  - Note: p60, h2

- **L558** ♠KJ9 ♥AKT7 ♦KJT96 ♣A (19 HCP, 3-4-5-1)
  - Auction: 1D P 1N P → ?
  - SAYC: **3H** · Ours: **2H** (19 HCP is a maximum hand (18–22) with 4 hearts: bid 2♥︎. Bidding a higher-ranking suit than your first at the 2-level is a reverse; it shows 16+ HCP because partner may have to go to the 3-level to choose between your suits.)
  - Note: p60, h3 (3H may be better/more intuitive)

- **L560** ♠Q ♥AQJ642 ♦AKJ94 ♣2 (17 HCP, 1-6-5-1)
  - Auction: 1H P 1S P → ?
  - SAYC: **3D** · Ours: **4H** (17 HCP + 2 for 6 hearts + 1 for 5 diamonds = 20 points: a maximum hand (18+) with 6 hearts. That's enough for game in your long major even opposite a minimum response, so bid 4♥︎ directly.)
  - Note: p60, h4

- **L562** ♠987 ♥A ♦AQJ ♣AQT542 (17 HCP, 3-1-3-6)
  - Auction: 1C P 1H P → ?
  - SAYC: **2D** · Ours: **3N** (17 HCP + 2 for 6 clubs = 19 points: a maximum hand (18+) with 6 clubs. A jump to 3♣︎ shows only 16–17, and with no second suit to jump in, bid game directly: 3NT.)
  - Note: p60, h6

- **L563** ♠987 ♥A ♦AQJ ♣AQT542 (17 HCP, 3-1-3-6)
  - Auction: 1C P 1S P → ?
  - SAYC: **2D** · Ours: **3N** (17 HCP + 2 for 6 clubs = 19 points: a maximum hand (18+) with 6 clubs. A jump to 3♣︎ shows only 16–17, and with no second suit to jump in, bid game directly: 3NT.)
  - Note: p60, h6

- **L571** ♠JT3 ♥Q83 ♦QJ7 ♣J932 (7 HCP, 3-3-3-4)
  - Auction: 1C P 1N P 2D P → ?
  - SAYC: **2N** · Ours: **3N** (North has 7 HCP and South has shown 16–21 HCP (23–28 points together), so North places the contract: 3NT.)
  - Note: p62, h7

- **L575** ♠5 ♥KJ8 ♦AK72 ♣KQJ62 (17 HCP, 1-3-4-5)
  - Auction: 1C P 1S P 2D P 2S P → ?
  - SAYC: **2N** · Ours: **3N** (South has 17 HCP and North has shown 6–10 HCP (23–27 points together), so South places the contract: 3NT.)
  - Note: p63

- **L577** ♠K75 ♥J ♦AK72 ♣AQJ76 (18 HCP, 3-1-4-5)
  - Auction: 1C P 1S P 2D P 2S P → ?
  - SAYC: **3S** · Ours: **4S** (South has 18 HCP (+2 for distribution) and North has shown 6–10 HCP (26–30 points together), with at least 9 spades between them, so South places the contract: 4♠︎.)
  - Note: p63

- **L581** ♠KJ8 ♥AK72 ♦KQJ62 ♣5 (17 HCP, 3-4-5-1)
  - Auction: 1D P 1N P 2H P 2N P → ?
  - SAYC: **3D** · Ours: **P**

### test_subsequent_bidding_by_responder (15)

- **L614** ♠J984 ♥76 ♦Q9 ♣K8754 (6 HCP, 4-2-2-5)
  - Auction: 1C P 1S P 1N P → ?
  - SAYC: **2C** · Ours: **P** (You have 6 HCP, a minimum response (6–10). Partner's 1NT shows 12–14, so game is out of reach and 1NT is a fine spot: pass.)
  - Note: p70, h4

- **L622** ♠9 ♥T5 ♦QJ8643 ♣A873 (7 HCP, 1-2-6-4)
  - Auction: 1S P 1N P 2C P → ?
  - SAYC: **3C** · Ours: **2D** (You have 7 HCP and a good 6-card diamonds suit. Rather than choose between partner's suits, bid 2♦︎: it shows a long, good suit in a hand too weak to have bid it at the 2-level before (under 11 HCP), and asks partner to pass.)
  - Note: 1-60eb708ae67af767784c500bc5, S

- **L626** ♠J9 ♥KQJ986 ♦97 ♣K95 (10 HCP, 2-6-2-3)
  - Auction: 1C P 1H P 1S P → ?
  - SAYC: **3H** · Ours: **2H** (You have 10 HCP, a minimum response (6–10), no fit for partner's spades, and 6 hearts: rebid 2♥︎ to show 6+ cards.)
  - Note: p70, h8

- **L637** ♠7 ♥KQT97 ♦KT ♣KJ642 (12 HCP, 1-5-2-5)
  - Auction: 1D P 1H P 1S P → ?
  - SAYC: **2C** · Ours: **2N** (You have 12 HCP, enough to invite game (11–12) and no fit for partner's suits: bid 2NT to invite game.)
  - Note: p71, h10 (FSF)

- **L638** ♠A8765 ♥K9 ♦T42 ♣QJ4 (10 HCP, 5-2-3-3)
  - Auction: 1H P 1S P 2D P → ?
  - SAYC: **2N** · Ours: **2H** (You have 10 HCP, a minimum response (6–10). Partner has five hearts and four diamonds, so your 2 hearts make a 7-card fit, at least as good as the 7-card fit your 3 diamonds make. So give preference to partner's first suit: 2♥︎. This shows no extra strength.)
  - Note: p71, h11

- **L642** ♠KQ74 ♥KQT97 ♦T ♣KJ6 (14 HCP, 4-5-1-3)
  - Auction: 1C P 1H P 1N P → ?
  - SAYC: **2S** · Ours: **3N** (You have 14 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: p71, h13

- **L643** ♠— ♥KQT97 ♦KQJ87 ♣K54 (14 HCP, 0-5-5-3)
  - Auction: 1C P 1H P 1N P → ?
  - SAYC: **3D** · Ours: **3N** (You have 14 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: p71, h14

- **L650** ♠6 ♥AK75 ♦Q32 ♣KJ643 (13 HCP, 1-4-3-5)
  - Auction: 1S P 2C P 2S P → ?
  - SAYC: **3H** · Ours: **3N** (North has 13 HCP and South has shown 12–15 HCP (25–28 points together), so North places the contract: 3NT.)

- **L654** ♠QT98 ♥KQT8 ♦KQ43 ♣2 (12 HCP, 4-4-4-1)
  - Auction: 1D P 1H P 1S P → ?
  - SAYC: **4S** · Ours: **3S** (12 HCP + 2 for a singleton = 14 support points and 4 spades: you've found an 8-card major fit. That's enough to invite game: jump to 3♠︎.)
  - Note: p72, h16

- **L664** ♠K9 ♥A9 ♦9863 ♣KJ643 (11 HCP, 2-2-4-5)
  - Auction: 1S P 2C P 2H P → ?
  - SAYC: **2S** · Ours: **3N** (North has 11 HCP and South has shown 12–21 HCP (23–32 points together), so North places the contract: 3NT.)
  - Note: p73, h18

- **L666** ♠5 ♥763 ♦KQ75 ♣AQ643 (11 HCP, 1-3-4-5)
  - Auction: 1S P 2C P 2D P → ?
  - SAYC: **3D** · Ours: **3N** (North has 11 HCP and South has shown 12–21 HCP (23–32 points together), so North places the contract: 3NT.)
  - Note: p73, h20

- **L667** ♠K97 ♥T ♦A874 ♣KJ643 (11 HCP, 3-1-4-5)
  - Auction: 1S P 2C P 2H P → ?
  - SAYC: **3S** · Ours: **4S** (North has 11 HCP (+2 for distribution) and South has shown 12–21 HCP (25–34 points together), with at least 8 spades between them, so North places the contract: 4♠︎.)
  - Note: p73, h21

- **L669** ♠AQ ♥QT7 ♦J85 ♣AJ432 (14 HCP, 2-3-3-5)
  - Auction: 1S P 2C P 2H P → ?
  - SAYC: **3D** · Ours: **3N** (North has 14 HCP and South has shown 12–21 HCP (26–35 points together), so North places the contract: 3NT.)
  - Note: p73, h22 (FSF)

- **L679** ♠K752 ♥— ♦KQ52 ♣KQ732 (13 HCP, 4-0-4-5)
  - Auction: 1C P 1H P 1S P 3H P → ?
  - SAYC: **P** · Ours: **3N** (South has 13 HCP and North has shown 11–12 HCP (24–25 points together), so South places the contract: 3NT.)
  - Note: 1-0d4f904737542aeadfa8b126d3, N

- **L707** ♠QT42 ♥AKJ98 ♦KQ43 ♣— (15 HCP, 4-5-4-0)
  - Auction: P 1C P 1H P 2C P → ? (the first 1 pass dropped); vulnerable: N-S
  - SAYC: **3D** · Ours: **3N** (You have 15 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: 5-a416416f614bd80af3bfb65b30, W

### test_fourth_suit_forcing (2)

- **L713** ♠AK97 ♥A8 ♦742 ♣QT72 (13 HCP, 4-2-3-4)
  - Auction: 1H P 1S P 2C P → ?
  - SAYC: **2D** · Ours: **3N** (You have 13 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: p75, h1

- **L725** ♠732 ♥AK2 ♦A983 ♣K92 (14 HCP, 3-3-4-3)
  - Auction: 1C P 1D P 1H P → ?
  - SAYC: **2S** · Ours: **3N** (You have 14 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: p76, h5

### test_preemption (39)

- **L756** ♠AKQJ97 ♥432 ♦32 ♣32 (10 HCP, 6-3-2-2)
  - Auction: 2S P 2N P → ?
  - SAYC: **3N** · Ours: **P**

- **L761** ♠KQT932 ♥83 ♦Q765 ♣4 (7 HCP, 6-2-4-1)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **P** · Ours: **2S** (7 HCP with a good 6-card spades suit: open a weak two (2♠︎). It shows a good long suit (two of the top four honors) in a hand too weak to open at the 1-level.)
  - Note: p83, h1

- **L764** ♠AKT95 ♥53 ♦JT8 ♣Q98 (10 HCP, 5-2-3-3)
  - Auction: P P → ? (the first 2 passes dropped)
  - SAYC: **2S** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p83, h2

- **L765** ♠AKT95 ♥53 ♦JT8 ♣Q98 (10 HCP, 5-2-3-3)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **1S** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p83, h2

- **L769** ♠AQJ874 ♥Q8 ♦K9 ♣Q83 (14 HCP, 6-2-2-3)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **2S** · Ours: **1S** (14 HCP is enough to open. With a 6-card major, open 1♠︎.)
  - Note: p83, h3 (Could use 1S), Special (optional) treatment for 4th seat minimum 6-card openers.

- **L776** ♠KQT932 ♥843 ♦Q765 ♣— (7 HCP, 6-3-4-0)
  - Auction: opening bid
  - SAYC: **P** · Ours: **2S** (7 HCP with a good 6-card spades suit: open a weak two (2♠︎). It shows a good long suit (two of the top four honors) in a hand too weak to open at the 1-level.)

- **L777** ♠KQT932 ♥Q843 ♦76 ♣3 (7 HCP, 6-4-2-1)
  - Auction: opening bid
  - SAYC: **P** · Ours: **2S** (7 HCP with a good 6-card spades suit: open a weak two (2♠︎). It shows a good long suit (two of the top four honors) in a hand too weak to open at the 1-level.)

- **L787** ♠986 ♥AQT984 ♦QJ2 ♣9 (9 HCP, 3-6-3-1)
  - Auction: 2H P 2S P → ?
  - SAYC: **3S** · Ours: **P**
  - Note: p85, h4

- **L789** ♠82 ♥AQT984 ♦982 ♣74 (6 HCP, 2-6-3-2)
  - Auction: 2H P 2S P → ?
  - SAYC: **3H** · Ours: **P**
  - Note: p85, h6

- **L792** ♠82 ♥AKQT94 ♦982 ♣74 (9 HCP, 2-6-3-2)
  - Auction: 2H P 2S P → ?
  - SAYC: **2N** · Ours: **P**

- **L794** ♠AKQT94 ♥82 ♦982 ♣74 (9 HCP, 6-2-3-2)
  - Auction: 2S P 3C P → ?
  - SAYC: **3N** · Ours: **P**

- **L797** ♠98 ♥AKT984 ♦982 ♣T9 (7 HCP, 2-6-3-2)
  - Auction: 2H P 2N P → ?
  - SAYC: **3H** · Ours: **P**
  - Note: p85, h7

- **L798** ♠82 ♥AQT984 ♦KT2 ♣T9 (9 HCP, 2-6-3-2)
  - Auction: 2H P 2N P → ?
  - SAYC: **3D** · Ours: **P**
  - Note: p85, h8

- **L799** ♠J2 ♥KQJ984 ♦QT2 ♣J9 (10 HCP, 2-6-3-2)
  - Auction: 2H P 2N P → ?
  - SAYC: **3D** · Ours: **P**
  - Note: p85, h9

- **L801** ♠2 ♥KQJ986 ♦Q63 ♣T32 (8 HCP, 1-6-3-3)
  - Auction: P 2H P 2N P → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **3H** · Ours: **P**
  - Note: 13-58e04ce61e0da8e75d5d2383bb, E - despite a protected queen, 8 hcp is still "minimum"

- **L804** ♠AJT7653 ♥QJT ♦T ♣J4 (9 HCP, 7-3-1-2)
  - Auction: opening bid
  - SAYC: **P** · Ours: **3S** (9 HCP with a good 7-card spades suit: preempt with 3♠︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p86, h10

- **L805** ♠AJT7653 ♥QJT ♦T ♣J4 (9 HCP, 7-3-1-2)
  - Auction: P → ? (the first 1 pass dropped)
  - SAYC: **P** · Ours: **3S** (9 HCP with a good 7-card spades suit: preempt with 3♠︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p86, h10

- **L807** ♠AJT7653 ♥QJT ♦T ♣J4 (9 HCP, 7-3-1-2)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **1S** · Ours: **3S** (9 HCP with a good 7-card spades suit: preempt with 3♠︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p86, h10 (Ro15)

- **L811** ♠5 ♥KQT9852 ♦85 ♣J64 (6 HCP, 1-7-2-3)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **P** · Ours: **3H** (6 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p86, h11

- **L816** ♠7 ♥98 ♦AKJ9852 ♣J97 (9 HCP, 1-2-7-3)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **P** · Ours: **3D** (9 HCP with a good 7-card diamonds suit: preempt with 3♦︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p87, h13

- **L817** ♠9 ♥62 ♦T987 ♣AKQ985 (9 HCP, 1-2-4-6)
  - Auction: opening bid
  - SAYC: **3C** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p87, h14

- **L818** ♠9 ♥62 ♦T987 ♣AKQ985 (9 HCP, 1-2-4-6)
  - Auction: P → ? (the first 1 pass dropped)
  - SAYC: **3C** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p87, h14

- **L819** ♠9 ♥62 ♦T987 ♣AKQ985 (9 HCP, 1-2-4-6)
  - Auction: P P → ? (the first 2 passes dropped)
  - SAYC: **3C** · Ours: **P** (Our bot has no opening bid with this hand.)
  - Note: p87, h14

- **L825** ♠4 ♥KQJT872 ♦QT6 ♣J4 (9 HCP, 1-7-3-2)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **P** · Ours: **3H** (9 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p87, h16

- **L831** ♠AKJT74 ♥K84 ♦A7 ♣Q4 (17 HCP, 6-3-2-2)
  - Auction: 3C P → ?
  - SAYC: **3S** · Ours: **4S** (North has 17 HCP (+2 for distribution) and South has shown 5–10 HCP (24–29 points together), with at least 8 spades between them, so North places the contract: 4♠︎.)
  - Note: p88, h20

- **L832** ♠AK5 ♥A3 ♦A95 ♣T9842 (15 HCP, 3-2-3-5)
  - Auction: 3S P → ?
  - SAYC: **3N** · Ours: **P** (North has 15 HCP (+1 for distribution) and South has shown 5–10 HCP (21–26 points together), with at least 10 spades between them: 3♠︎ is the right contract, so pass.)
  - Note: p88, h21

- **L833** ♠983 ♥82 ♦A87643 ♣K4 (7 HCP, 3-2-6-2)
  - Auction: 3S P → ?
  - SAYC: **4S** · Ours: **P** (North has 7 HCP (+2 for distribution) and South has shown 5–10 HCP (14–19 points together), with at least 10 spades between them: 3♠︎ is the right contract, so pass.)
  - Note: p88, h22

- **L834** ♠— ♥AKQ ♦A8652 ♣A9432 (17 HCP, 0-3-5-5)
  - Auction: 3S P → ?
  - SAYC: **4S** · Ours: **P** (North has 17 HCP and South has shown 5–10 HCP (22–27 points together): bidding higher would be too ambitious, so pass and play 3♠︎.)
  - Note: p88, h23

- **L839** ♠A85 ♥— ♦AKT93 ♣AKQ83 (20 HCP, 3-0-5-5)
  - Auction: 2H P → ?
  - SAYC: **2N** · Ours: **3N** (North has 20 HCP and South has shown 5–10 HCP (25–30 points together), so North places the contract: 3NT.)
  - Note: bidder-fight 13-245b5abb34a4a431f051f8ecde

- **L842** ♠KQJ983 ♥AQ8 ♦K6 ♣74 (15 HCP, 6-3-2-2)
  - Auction: 3C P → ?; vulnerable: Both
  - SAYC: **3N** · Ours: **3S** (North has 15 HCP (+2 for distribution) and South has shown 5–10 HCP (22–27 points together), with at least 8 spades between them, so North places the contract: 3♠︎.)
  - Note: 10-5d3926683428d109caced97cfe, W

- **L851** ♠AT97 ♥A4 ♦JT962 ♣AK (16 HCP, 4-2-5-2)
  - Auction: P 3C P → ? (the first 1 pass dropped); vulnerable: N-S
  - SAYC: **3N** · Ours: **P** (North has 16 HCP (+1 for distribution) and South has shown 5–10 HCP (22–27 points together), with at least 9 clubs between them: 3♣︎ is the right contract, so pass.)
  - Note: 5-118157f932fc16e1620ea4dfab, W

- **L854** ♠— ♥Q96 ♦KT2 ♣AKQJ852 (15 HCP, 0-3-3-7)
  - Auction: P 2H P → ? (the first 1 pass dropped)
  - SAYC: **2N** · Ours: **3H** (North has 15 HCP (+3 for distribution) and South has shown 5–10 HCP (23–28 points together), with at least 9 hearts between them, so North places the contract: 3♥︎.)
  - Note: 1-d38ebff0963ac68d71d690504a, W

- **L860** ♠AJT87432 ♥74 ♦— ♣KT3 (8 HCP, 8-2-0-3)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **1S** · Ours: **4S** (8 HCP with a good 8-card spades suit: preempt with 4♠︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p88, h25

- **L862** ♠4 ♥AKQT864 ♦9873 ♣8 (9 HCP, 1-7-4-1)
  - Auction: opening bid
  - SAYC: **4H** · Ours: **3H** (9 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p88, h27

- **L863** ♠4 ♥AKQT864 ♦9873 ♣8 (9 HCP, 1-7-4-1)
  - Auction: P → ? (the first 1 pass dropped)
  - SAYC: **4H** · Ours: **3H** (9 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p88, h27

- **L864** ♠4 ♥AKQT864 ♦9873 ♣8 (9 HCP, 1-7-4-1)
  - Auction: P P → ? (the first 2 passes dropped)
  - SAYC: **4H** · Ours: **3H** (9 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p88, h27

- **L865** ♠4 ♥AKQT864 ♦9873 ♣8 (9 HCP, 1-7-4-1)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **4H** · Ours: **3H** (9 HCP with a good 7-card hearts suit: preempt with 3♥︎ to crowd the opponents' bidding. The 3-level shows 7 cards, the 4-level 8, and a preempt needs two of the top four honors (A, K, Q, J).)
  - Note: p88, h27

- **L868** ♠J42 ♥A ♦AK87652 ♣A4 (16 HCP, 3-1-7-2)
  - Auction: 4C P → ?; vulnerable: Both
  - SAYC: **5C** · Ours: **P** (North has 16 HCP (+2 for distribution) and South has shown 5–10 HCP (23–28 points together), with at least 10 clubs between them: 4♣︎ is the right contract, so pass.)
  - Note: 4-f7f3af5c5522528c0b251bb84a, E

- **L874** ♠AK9753 ♥Q42 ♦— ♣Q842 (11 HCP, 6-3-0-4)
  - Auction: P P 1D → ? (the first 2 passes dropped); vulnerable: Both
  - SAYC: **2S** · Ours: **1S** (11 HCP + 2 for the 6-card suit = 13 points with 6 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: 10-22e151e6eeb7f119772d2313a0, N

### test_preemptive_overcalls (1)

- **L894** ♠KQJ864 ♥K ♦J8 ♣J843 (11 HCP, 6-1-2-4)
  - Auction: 1D P 1H → ?; vulnerable: N-S
  - SAYC: **2S** · Ours: **1S** (11 HCP + 2 for the 6-card suit = 13 points with 6 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: 12-e9386cf73e09c755012d2e27a9, S

### test_strong_two_club (6)

- **L900** ♠AQJ ♥AK ♦AJ5 ♣QJ842 (22 HCP, 3-2-3-5)
  - Auction: opening bid
  - SAYC: **2C** · Ours: **2N** (Balanced with 22 HCP (20–22): open 2NT.)
  - Note: p91, h1

- **L901** ♠K83 ♥AKQ543 ♦AK ♣K4 (22 HCP, 3-6-2-2)
  - Auction: opening bid
  - SAYC: **2C** · Ours: **1H** (22 HCP is enough to open. With a 6-card major, open 1♥︎.)
  - Note: p91, h2

- **L903** ♠AKQT985432 ♥2 ♦A4 ♣— (13 HCP, 10-1-2-0)
  - Auction: opening bid
  - SAYC: **2C** · Ours: **1S** (13 HCP is enough to open. With a 10-card major, open 1♠︎.)
  - Note: p91, h4

- **L913** ♠653 ♥Q76 ♦984 ♣QJ95 (5 HCP, 3-3-3-4)
  - Auction: 2C P 2D P 2S P → ?
  - SAYC: **4S** · Ours: **3N** (North has 5 HCP and South has shown 23+ HCP (28+ points together), so North places the contract: 3NT.)
  - Note: p93, Responder

- **L923** ♠AKQT987 ♥A2 ♦AK ♣K8 (23 HCP, 7-2-2-2)
  - Auction: 2C P 2D P → ?
  - SAYC: **3S** · Ours: **2S** (23 HCP with 7 spades: show your suit with 2♠︎. After a 2♣ opening the auction is forcing, so partner will bid again.)

- **L932** ♠J32 ♥9863 ♦542 ♣872 (1 HCP, 3-4-3-3)
  - Auction: P 2C P 2D P 2N P → ? (the first 1 pass dropped)
  - SAYC: **P** · Ours: **3N** (North has 1 HCP and South has shown 23–24 HCP (24–25 points together), so North places the contract: 3NT.)

### test_overcalls (14)

- **L944** ♠AKJT73 ♥6 ♦Q84 ♣AKJ (18 HCP, 6-1-3-3)
  - Auction: 1H X P 2C P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p98, h5

- **L945** ♠AKJT73 ♥6 ♦Q84 ♣AKJ (18 HCP, 6-1-3-3)
  - Auction: 1H X P 2D P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p98, h5

- **L949** ♠3 ♥AKJ74 ♦K96 ♣AQJ6 (18 HCP, 1-5-3-4)
  - Auction: 1C → ?
  - SAYC: **1H** · Ours: **X** (18 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: p98, h6

- **L955** ♠K8 ♥AQ953 ♦76 ♣QJT2 (12 HCP, 2-5-2-4)
  - Auction: 1S → ?
  - SAYC: **2H** · Ours: **P** (Your hearts would have to be bid at the 2-level, which needs 11+ HCP (not counting length) and a strong suit: three of A, K, Q, J, 10 in a 5-card suit, or two of A, K, Q, J in a 6-card suit. Pass.)
  - Note: p99 (not-vulnerable)

- **L962** ♠975 ♥KQJ873 ♦A8 ♣53 (10 HCP, 3-6-2-2)
  - Auction: 1S → ?
  - SAYC: **2H** · Ours: **P** (10 HCP with 6 hearts, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: p99, h7

- **L965** ♠9 ♥AQT95 ♦8 ♣KQ8765 (11 HCP, 1-5-1-6)
  - Auction: 1S → ?
  - SAYC: **2H** · Ours: **2C** (11 HCP with a strong 6-card clubs suit: overcall 2♣︎. A 2-level overcall is riskier, so it needs 11+ HCP (not counting length) and a strong suit: three of A, K, Q, J, 10 in a 5-card suit, or two of A, K, Q, J in a 6-card suit.)

- **L967** ♠AKQT ♥32 ♦85 ♣KQ873 (14 HCP, 4-2-2-5)
  - Auction: 1H → ?
  - SAYC: **1S** · Ours: **P** (Your clubs would have to be bid at the 2-level, which needs 11+ HCP (not counting length) and a strong suit: three of A, K, Q, J, 10 in a 5-card suit, or two of A, K, Q, J in a 6-card suit. Pass.)
  - Note: Prefer 1S over 2C?

- **L969** ♠KQT ♥AQJT9 ♦T9 ♣AJ8 (17 HCP, 3-5-2-3)
  - Auction: 1S P 1N → ?; vulnerable: Both
  - SAYC: **2H** · Ours: **P**
  - Note: 7-ef06184f0e5e80b0d576acb9d6, E

- **L975** ♠K2 ♥KQ873 ♦K98 ♣KQ4 (16 HCP, 2-5-3-3)
  - Auction: 1S → ?
  - SAYC: **2H** · Ours: **1N** (Balanced with 16 HCP and a stopper in their spades: overcall 1NT. It shows 15–18 HCP, like a 1NT opening, plus a card that can win a trick in their suit.)
  - Note: K2 is only a 66% stopper, so we can't bid 1N, but with only 16 points we shouldn't big-hand double.

- **L986** ♠J5 ♥KT87 ♦Q843 ♣J63 (7 HCP, 2-4-4-3)
  - Auction: 1C 1H P → ?
  - SAYC: **3H** · Ours: **2H** (7 HCP + 1 for a doubleton = 8 support points and 4-card support for partner's hearts: raise to 2♥︎ to compete.)
  - Note: p101, h9

- **L988** ♠KQ5 ♥AT87 ♦Q843 ♣63 (11 HCP, 3-4-4-2)
  - Auction: 1C 1H P → ?
  - SAYC: **2C** · Ours: **2H** (11 HCP + 1 for a doubleton = 12 support points and 4-card support for partner's hearts: raise to 2♥︎ to compete.)
  - Note: p101, h10

- **L989** ♠KQ5 ♥KJ75 ♦Q876 ♣K7 (14 HCP, 3-4-4-2)
  - Auction: 1C 1H P → ?
  - SAYC: **2C** · Ours: **2H** (14 HCP + 1 for a doubleton = 15 support points and 4-card support for partner's hearts: raise to 2♥︎ to compete.)
  - Note: p101, h11

- **L993** ♠AKQ42 ♥Q2 ♦5432 ♣43 (11 HCP, 5-2-4-2)
  - Auction: 1D 1H P → ?
  - SAYC: **1S** · Ours: **P** (No fit for partner's 1♥︎ worth showing, so East passes.)

- **L996** ♠Q842 ♥KQ43 ♦4 ♣J843 (8 HCP, 4-4-1-4)
  - Auction: 1D 1H P → ?
  - SAYC: **2D** · Ours: **2H** (8 HCP + 2 for a singleton = 10 support points and 4-card support for partner's hearts: raise to 2♥︎ to compete.)

### test_michaels_and_unusual_notrump (21)

- **L1007** ♠JT432 ♥T8753 ♦J ♣AK (9 HCP, 5-5-1-2)
  - Auction: 1C → ?
  - SAYC: **P** · Ours: **1S** (9 HCP + 1 for the 5-card suit = 10 points with 5 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p104, h1

- **L1008** ♠QT984 ♥AQJ97 ♦754 ♣— (9 HCP, 5-5-3-0)
  - Auction: 1C → ?
  - SAYC: **2C** · Ours: **1S** (9 HCP + 1 for the 5-card suit = 10 points with 5 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p104, h2

- **L1009** ♠QT984 ♥AQJ97 ♦754 ♣— (9 HCP, 5-5-3-0)
  - Auction: 1D → ?
  - SAYC: **2D** · Ours: **1S** (9 HCP + 1 for the 5-card suit = 10 points with 5 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p104, h2

- **L1011** ♠QT9865 ♥KJT87 ♦3 ♣5 (6 HCP, 6-5-1-1)
  - Auction: 1C → ?
  - SAYC: **2C** · Ours: **1S** (6 HCP + 2 for the 6-card suit = 8 points with 6 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p104, h4

- **L1012** ♠QT9865 ♥KJT87 ♦3 ♣5 (6 HCP, 6-5-1-1)
  - Auction: 1D → ?
  - SAYC: **2D** · Ours: **1S** (6 HCP + 2 for the 6-card suit = 8 points with 6 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p104, h4

- **L1017** ♠KQT87 ♥KQT87 ♦Q4 ♣A (16 HCP, 5-5-2-1)
  - Auction: 1C → ?
  - SAYC: **2C** · Ours: **1S** (16 HCP + 1 for the 5-card suit = 17 points with 5 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p105, h8

- **L1018** ♠KQT87 ♥KQT87 ♦Q4 ♣A (16 HCP, 5-5-2-1)
  - Auction: 1D → ?
  - SAYC: **2D** · Ours: **1S** (16 HCP + 1 for the 5-card suit = 17 points with 5 spades and good honors: overcall 1♠︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p105, h8

- **L1022** ♠AKT653 ♥— ♦A3 ♣QJ972 (14 HCP, 6-0-2-5)
  - Auction: 2H → ?
  - SAYC: **3H** · Ours: **P**
  - Note: p105, h11

- **L1034** ♠86 ♥KQT87 ♦— ♣QJ9864 (8 HCP, 2-5-0-6)
  - Auction: 1D → ?
  - SAYC: **2N** · Ours: **P** (8 HCP with 6 clubs, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: p106, h12

- **L1035** ♠87 ♥— ♦KQT875 ♣AJ986 (10 HCP, 2-0-6-5)
  - Auction: 1H → ?
  - SAYC: **2N** · Ours: **P** (10 HCP with 6 diamonds, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: p106, h13

- **L1036** ♠87 ♥— ♦KQT875 ♣AJ986 (10 HCP, 2-0-6-5)
  - Auction: 1S → ?
  - SAYC: **2N** · Ours: **P** (10 HCP with 6 diamonds, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: p106, h13

- **L1037** ♠5 ♥KQT86 ♦QJT876 ♣4 (8 HCP, 1-5-6-1)
  - Auction: 1C → ?
  - SAYC: **2N** · Ours: **2D** (8 HCP with 6 good diamonds: make a weak jump overcall of 2♦︎. Like a weak two, it shows a good 6-card suit (two of the top four honors) and 6–10 HCP, and uses up the opponents' bidding space.)
  - Note: p106, h14

- **L1038** ♠5 ♥KQT86 ♦QJT876 ♣4 (8 HCP, 1-5-6-1)
  - Auction: 1D → ?
  - SAYC: **P** · Ours: **1H** (8 HCP + 1 for the 5-card suit = 9 points with 5 hearts and good honors: overcall 1♥︎. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p106, h14

- **L1040** ♠5 ♥KQT86 ♦QJT876 ♣4 (8 HCP, 1-5-6-1)
  - Auction: 1S → ?
  - SAYC: **2S** · Ours: **P** (8 HCP with 6 diamonds, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: p106, h14

- **L1044** ♠5 ♥KQT86 ♦QJT876 ♣4 (8 HCP, 1-5-6-1)
  - Auction: 2S → ?
  - SAYC: **3S** · Ours: **P**
  - Note: p106, h14

- **L1045** ♠86 ♥KQJT8 ♦A ♣AQJ98 (17 HCP, 2-5-1-5)
  - Auction: 1D → ?
  - SAYC: **2N** · Ours: **X** (17 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: p107, h15

- **L1046** ♠A ♥4 ♦AKQT8 ♣AQT987 (19 HCP, 1-1-5-6)
  - Auction: 1H → ?
  - SAYC: **4N** · Ours: **X** (19 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: p107, h16

- **L1047** ♠A ♥4 ♦AKQT8 ♣AQT987 (19 HCP, 1-1-5-6)
  - Auction: 1S → ?
  - SAYC: **4N** · Ours: **X** (19 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: p107, h16

- **L1052** ♠2 ♥43 ♦KQT87 ♣KT987 (8 HCP, 1-2-5-5)
  - Auction: 2C → ?
  - SAYC: **2N** · Ours: **P**

- **L1054** ♠KQT ♥AK4 ♦KQ2 ♣KT98 (20 HCP, 3-3-3-4)
  - Auction: 2S → ?
  - SAYC: **2N** · Ours: **P**

- **L1058** ♠K2 ♥KQ873 ♦AQ8 ♣KQ4 (19 HCP, 2-5-3-3)
  - Auction: 1D P P → ?
  - SAYC: **2N** · Ours: **X** (Balancing. After 1♦︎ and two passes, the auction would end here, so compete as you would directly over the opening. 19 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: (my example) p141 points out that 2N in the balancing seat is not Unusual.  Why would we ever jump to 2N instead of start with a double?

### test_overcalling_one_notrump (12)

- **L1086** ♠KQ632 ♥AQT75 ♦86 ♣3 (11 HCP, 5-5-2-1)
  - Auction: 1N → ?
  - SAYC: **2D** · Ours: **P** (11 HCP. Over a strong 1NT you need a long suit to compete: six cards for a 2-level overcall, or seven for a preempt. Pass.)
  - Note: p110, h2

- **L1087** ♠5 ♥AQ875 ♦T9 ♣AKJ42 (14 HCP, 1-5-2-5)
  - Auction: 1N → ?
  - SAYC: **2H** · Ours: **P** (14 HCP. Over a strong 1NT you need a long suit to compete: six cards for a 2-level overcall, or seven for a preempt. Pass.)
  - Note: p110, h3

- **L1088** ♠AQJ84 ♥642 ♦KQT73 ♣— (12 HCP, 5-3-5-0)
  - Auction: 1N → ?
  - SAYC: **2S** · Ours: **P** (12 HCP. Over a strong 1NT you need a long suit to compete: six cards for a 2-level overcall, or seven for a preempt. Pass.)
  - Note: p110, h4

- **L1089** ♠87 ♥— ♦AQT62 ♣KJT643 (10 HCP, 2-0-5-6)
  - Auction: 1N → ?
  - SAYC: **2N** · Ours: **2C** (10 HCP with 6 clubs: overcall 2♣︎. Over a strong 1NT, a natural 2-level overcall shows a good 6-card suit.)
  - Note: p110, h5

- **L1092** ♠Q632 ♥J984 ♦96 ♣865 (3 HCP, 4-4-2-3)
  - Auction: 1N 2C P → ?
  - SAYC: **2D** · Ours: **P** (No fit for partner's 2♣︎ worth showing, so East passes.)
  - Note: p111, h8

- **L1095** ♠873 ♥4 ♦JT62 ♣QT643 (3 HCP, 3-1-4-5)
  - Auction: 1N 2D P → ?
  - SAYC: **2S** · Ours: **P** (No fit for partner's 2♦︎ worth showing, so East passes.)
  - Note: p112, h11

- **L1096** ♠A3 ♥QJ65 ♦QJ7 ♣9742 (10 HCP, 2-4-3-4)
  - Auction: 1N 2D P → ?
  - SAYC: **3H** · Ours: **3D** (10 HCP + 1 for a doubleton = 11 support points and 3-card support for partner's diamonds: raise to 3♦︎ to compete.)
  - Note: p112, h12

- **L1098** ♠73 ♥4 ♦T62 ♣AKQT643 (9 HCP, 2-1-3-7)
  - Auction: 1N 2D P → ?
  - SAYC: **3C** · Ours: **3D** (9 HCP + 2 for a singleton + 1 for a doubleton = 12 support points and 3-card support for partner's diamonds: raise to 3♦︎ to compete.)
  - Note: p112, h14

- **L1100** ♠965 ♥4 ♦T962 ♣QT643 (2 HCP, 3-1-4-5)
  - Auction: 1N 2H P → ?
  - SAYC: **2N** · Ours: **P** (No fit for partner's 2♥︎ worth showing, so East passes.)
  - Note: p112, h16

- **L1102** ♠KQT9843 ♥42 ♦72 ♣76 (5 HCP, 7-2-2-2)
  - Auction: 1N 2H P → ?
  - SAYC: **2S** · Ours: **P** (No fit for partner's 2♥︎ worth showing, so East passes.)
  - Note: p112, h18

- **L1116** ♠K52 ♥T5 ♦AKQJT83 ♣4 (13 HCP, 3-2-7-1)
  - Auction: 1N → ?; vulnerable: N-S
  - SAYC: **3D** · Ours: **2D** (13 HCP with 7 diamonds: overcall 2♦︎. Over a strong 1NT, a natural 2-level overcall shows a good 6-card suit.)
  - Note: 12-61e69af17c8009cb537cd25ea3, N

- **L1117** ♠KQJ9874 ♥Q8 ♦J ♣K75 (12 HCP, 7-2-1-3)
  - Auction: P 1N → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **3S** · Ours: **2S** (12 HCP with 7 spades: overcall 2♠︎. Over a strong 1NT, a natural 2-level overcall shows a good 6-card suit.)
  - Note: 13-d6e476331ccb540cb394e5a8ab, S

### test_doubles (46)

- **L1130** ♠A2 ♥KJ54 ♦KQ42 ♣A93 (17 HCP, 2-4-4-3)
  - Auction: 4S → ?
  - SAYC: **X** · Ours: **P**

- **L1133** ♠AQ98 ♥72 ♦Q75 ♣KJ83 (12 HCP, 4-2-3-4)
  - Auction: 1D P 1H P 2H → ?
  - SAYC: **X** · Ours: **P**
  - Note: 12 hcp, 4-4 in the unbid suits (passed 1D: no shape for a 1-level double)

- **L1142** ♠J9874 ♥— ♦KQ72 ♣KJ76 (10 HCP, 5-0-4-4)
  - Auction: 1H → ?
  - SAYC: **X** · Ours: **P** (10 HCP, but your spades are too weak to overcall. With fewer than 12 HCP, a 1-level overcall needs a good suit (at least two of A, K, Q, J, 10). Pass.)
  - Note: p117, h6

- **L1145** ♠Q8754 ♥KJ983 ♦A6 ♣3 (10 HCP, 5-5-2-1)
  - Auction: 1C P 1D → ?
  - SAYC: **X** · Ours: **P**
  - Note: p118, h9

- **L1148** ♠T ♥KT87 ♦AQ9 ♣KT843 (12 HCP, 1-4-3-5)
  - Auction: 3S → ?
  - SAYC: **X** · Ours: **P**
  - Note: Takeout double of preempt.

- **L1149** ♠QJ64 ♥KJ7 ♦AK742 ♣2 (14 HCP, 4-3-5-1)
  - Auction: 3C P P → ?
  - SAYC: **X** · Ours: **P**

- **L1155** ♠K8 ♥AKT84 ♦Q9 ♣AKQ6 (21 HCP, 2-5-2-4)
  - Auction: 2D → ?; vulnerable: E-W
  - SAYC: **X** · Ours: **P**
  - Note: 6-c097fa8c5d96d39c9b6b10234b, S

- **L1157** ♠K8 ♥AKT84 ♦T9 ♣KQT6 (15 HCP, 2-5-2-4)
  - Auction: 2D → ?; vulnerable: E-W
  - SAYC: **2H** · Ours: **P**

- **L1159** ♠AQ54 ♥KQJ72 ♦A3 ♣K2 (19 HCP, 4-5-2-2)
  - Auction: P 2D → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **X** · Ours: **P**
  - Note: 9-bc5ccef8c155683612a069fd2e, S

- **L1162** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3)
  - Auction: 1H X P 1S P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p118, h11

- **L1164** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3)
  - Auction: 1H X P 2C P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p118, h11

- **L1165** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3)
  - Auction: 1H X P 2D P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p118, h11

- **L1172** ♠AQJ76 ♥5 ♦AKT86 ♣K2 (17 HCP, 5-1-5-2)
  - Auction: 1C → ?
  - SAYC: **1S** · Ours: **X** (17 HCP is too strong for a simple overcall (8–16). Double first, then bid your suit or no-trump on the next round to show the extra strength.)
  - Note: p118, h13

- **L1179** ♠AK84 ♥A98 ♦AK9 ♣T87 (18 HCP, 4-3-3-3)
  - Auction: 1C X P 1D P → ?
  - SAYC: **1N** · Ours: **P**

- **L1182** ♠AT84 ♥A98 ♦AK9 ♣A87 (19 HCP, 4-3-3-3)
  - Auction: 1H X P 2C P → ?
  - SAYC: **2N** · Ours: **P**

- **L1183** ♠KQ4 ♥AQ7 ♦AQJ9 ♣K98 (21 HCP, 3-3-4-3)
  - Auction: 1H X P 1S P → ?
  - SAYC: **2N** · Ours: **P**
  - Note: 21 hcp

- **L1185** ♠AKJ4 ♥AJ76 ♦AKQ ♣98 (22 HCP, 4-4-3-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **2C** · Ours: **P**

- **L1188** ♠AK84 ♥A98 ♦AK9 ♣A87 (22 HCP, 4-3-3-3)
  - Auction: 1C X P 1D P → ?
  - SAYC: **2N** · Ours: **P**
  - Note: 22 hcp

- **L1189** ♠KQ4 ♥AQ7 ♦AQJ9 ♣KQ8 (23 HCP, 3-3-4-3)
  - Auction: 1H X P 1S P → ?
  - SAYC: **3N** · Ours: **P**
  - Note: 23 hcp

- **L1192** ♠KJ84 ♥Q763 ♦AKJ8 ♣A (18 HCP, 4-4-4-1)
  - Auction: 1C X P 1S P → ?
  - SAYC: **2S** · Ours: **P**

- **L1193** ♠K984 ♥AQ7 ♦KQJ9 ♣A8 (19 HCP, 4-3-4-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **1N** · Ours: **P**

- **L1194** ♠AK84 ♥AJ7 ♦KQJ9 ♣98 (18 HCP, 4-3-4-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **2D** · Ours: **P**

- **L1197** ♠KJ84 ♥KQJ32 ♦A43 ♣A (18 HCP, 4-5-3-1)
  - Auction: 1C X P 1S P → ?
  - SAYC: **2S** · Ours: **P**

- **L1198** ♠K98 ♥AQ732 ♦KQ8 ♣AJ (19 HCP, 3-5-3-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **1H** · Ours: **P**

- **L1199** ♠K982 ♥AK73 ♦KJ4 ♣AJ (19 HCP, 4-4-3-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **1N** · Ours: **P**

- **L1202** ♠KJ84 ♥A976 ♦AKQ ♣A8 (21 HCP, 4-4-3-2)
  - Auction: 1C X P 1S P → ?
  - SAYC: **3S** · Ours: **P**

- **L1203** ♠AQ84 ♥AJ7 ♦KQJ9 ♣A8 (21 HCP, 4-3-4-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **2N** · Ours: **P**

- **L1204** ♠AK84 ♥AQ7 ♦KQJ9 ♣98 (19 HCP, 4-3-4-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **3D** · Ours: **P**

- **L1207** ♠QJ84 ♥AK9876 ♦AK ♣A (21 HCP, 4-6-2-1)
  - Auction: 1C X P 1S P → ?
  - SAYC: **3S** · Ours: **P**

- **L1208** ♠KJ9 ♥AQJ832 ♦KQ ♣AJ (21 HCP, 3-6-2-2)
  - Auction: 1C X P 1D P → ?
  - SAYC: **2H** · Ours: **P**

- **L1220** ♠986 ♥KJ76 ♦AJ64 ♣J7 (10 HCP, 3-4-4-2)
  - Auction: 1S X P → ?
  - SAYC: **3H** · Ours: **2H** (Partner's takeout double asks East to bid. With 4 hearts, the longest unbid suit, bid 2♥︎.)
  - Note: p119, h15

- **L1221** ♠QT65 ♥K74 ♦QJ2 ♣J86 (9 HCP, 4-3-3-3)
  - Auction: 1S X P → ?
  - SAYC: **1N** · Ours: **2H** (Partner's takeout double asks East to bid. With 3 hearts, the longest unbid suit, bid 2♥︎.)
  - Note: p119, h16

- **L1222** ♠AQ43 ♥AJT8 ♦76 ♣K87 (14 HCP, 4-4-2-3)
  - Auction: 1D X P → ?
  - SAYC: **2D** · Ours: **1S** (Partner's takeout double asks East to bid. With 4 spades, the longest unbid suit, bid 1♠︎.)
  - Note: p120, h17

- **L1223** ♠Q8 ♥K76 ♦AJ64 ♣J783 (11 HCP, 2-3-4-4)
  - Auction: 1D X P → ?
  - SAYC: **2N** · Ours: **2C** (Partner's takeout double asks East to bid. With 4 clubs, the longest unbid suit, bid 2♣︎.)
  - Note: p120, h18

- **L1224** ♠Q8 ♥K76 ♦AQ64 ♣QJ83 (14 HCP, 2-3-4-4)
  - Auction: 1D X P → ?
  - SAYC: **3N** · Ours: **2C** (Partner's takeout double asks East to bid. With 4 clubs, the longest unbid suit, bid 2♣︎.)
  - Note: p120 (modified h18 to have 13-16hcp)

- **L1225** ♠AQT65 ♥K7 ♦J32 ♣Q86 (12 HCP, 5-2-3-3)
  - Auction: 1D X P → ?
  - SAYC: **4S** · Ours: **1S** (Partner's takeout double asks East to bid. With 5 spades, the longest unbid suit, bid 1♠︎.)
  - Note: p120, h19

- **L1235** ♠AK863 ♥6 ♦876 ♣T874 (7 HCP, 5-1-3-4)
  - Auction: 1D X 1H → ?
  - SAYC: **3S** · Ours: **P** (North-South bid, so East no longer has to answer partner's takeout double. With 7 HCP, pass.)
  - Note: p120, h20

- **L1236** ♠Q986 ♥K7 ♦7642 ♣A73 (9 HCP, 4-2-4-3)
  - Auction: 1D X 1H → ?
  - SAYC: **1S** · Ours: **P** (North-South bid, so East no longer has to answer partner's takeout double. With 9 HCP, pass.)
  - Note: p120, h21

- **L1244** ♠J86 ♥32 ♦KQT632 ♣Q3 (8 HCP, 3-2-6-2)
  - Auction: 1H X → ?
  - SAYC: **3D** · Ours: **1N** (8 HCP with no fit and no new suit to show at the 1-level: respond 1NT (6–10 HCP).)
  - Note: p122, h26

- **L1249** ♠52 ♥963 ♦KQJ85 ♣985 (6 HCP, 2-3-5-3)
  - Auction: 1S X → ?
  - SAYC: **2D** · Ours: **1N** (6 HCP with no fit and no new suit to show at the 1-level: respond 1NT (6–10 HCP).)
  - Note: 6 with five diamonds: natural and weak

- **L1250** ♠752 ♥KQJ85 ♦A3 ♣A85 (14 HCP, 3-5-2-3)
  - Auction: 1S X → ?
  - SAYC: **2N** · Ours: **XX** (Redouble. After West's takeout double, a redouble shows 10+ HCP. With 14 HCP, your side has most of the strength, and if the opponents run to a new suit you may double them for penalty.)
  - Note: 12 with three spades: Jordan, not 2H

- **L1253** ♠5 ♥Q865 ♦QJ96 ♣K743 (8 HCP, 1-4-4-4)
  - Auction: 1H X → ?
  - SAYC: **2N** · Ours: **2H** (8 HCP + 2 for a singleton = 10 support points with 4-card support: a simple raise to 2♥︎. Jacoby 2NT needs 13+.)
  - Note: p123, h28

- **L1254** ♠5 ♥T987 ♦A653 ♣Q864 (6 HCP, 1-4-4-4)
  - Auction: 1H X → ?
  - SAYC: **3H** · Ours: **2H** (6 HCP + 2 for a singleton = 8 support points with 4-card support: a simple raise to 2♥︎. Jacoby 2NT needs 13+.)
  - Note: p123, h29

- **L1260** ♠AK7642 ♥KQ3 ♦J3 ♣K4 (16 HCP, 6-3-2-2)
  - Auction: P 1S X 3S P → ? (the first 1 pass dropped)
  - SAYC: **P** · Ours: **4S** (16 HCP + 2 for 6 spades = 18 points: a maximum hand (18–22). That's more than a minimum, so accept partner's invitation and bid game: 4♠︎.)
  - Note: 14-795dc2f94c38f2cdd4a626843a, S

- **L1263** ♠63 ♥AKJ987 ♦876 ♣74 (8 HCP, 2-6-3-2)
  - Auction: 1N P 2H → ?
  - SAYC: **X** · Ours: **P**
  - Note: p124, h30

- **L1264** ♠Q986 ♥97 ♦95 ♣AKQ83 (11 HCP, 4-2-2-5)
  - Auction: 1N P 2C → ?
  - SAYC: **X** · Ours: **P**
  - Note: p124, h31

### test_negative_double (14)

- **L1273** ♠A863 ♥KQ73 ♦876 ♣74 (9 HCP, 4-4-3-2)
  - Auction: 1D 2C → ?
  - SAYC: **X** · Ours: **P** (9 HCP. After West's 2♣︎ there's no good bid: no fit for partner, no suit to show cheaply and no stopper for no-trump. Pass for now.)
  - Note: p127, h1

- **L1304** ♠K76 ♥A54 ♦AQ864 ♣J5 (14 HCP, 3-3-5-2)
  - Auction: 1D 1S X P → ?
  - SAYC: **2D** · Ours: **1N** (Partner's double shows four hearts. With no fit for it but a stopper in their suit, bid 1NT.)
  - Note: p131, h10 (1NT is also valid)

- **L1311** ♠A3 ♥Q4 ♦QJ5 ♣AKQJT2 (19 HCP, 2-2-3-6)
  - Auction: 1C 1S X P → ?
  - SAYC: **3C** · Ours: **2C** (Partner's double shows four hearts. Without four of them, rebid your 6-card clubs: 2♣︎.)

- **L1312** ♠87 ♥A5 ♦KQJ5 ♣AKQ63 (19 HCP, 2-2-4-5)
  - Auction: 1C 1S X P → ?
  - SAYC: **2S** · Ours: **2D** (Partner's double shows four hearts. You have only 2, so show your second suit instead: 2♦︎.)
  - Note: 19+: the cuebid outranks a jump shift (which used to tie with a duplicate rule and bid nothing)  # 8-e814ffd1ea2f99d681d2c91423, W

- **L1320** ♠A8 ♥K7 ♦KQ874 ♣A964 (16 HCP, 2-2-5-4)
  - Auction: 1D 1S X P → ?
  - SAYC: **2N** · Ours: **2C** (Partner's double shows four hearts. You have only 2, so show your second suit instead: 2♣︎.)

- **L1322** ♠AJ6 ♥K5 ♦AQJ93 ♣KJ6 (19 HCP, 3-2-5-3)
  - Auction: 1D 1S X P → ?
  - SAYC: **3N** · Ours: **1N** (Partner's double shows four hearts. With no fit for it but a stopper in their suit, bid 1NT.)
  - Note: p131, h13, Why 3N instead of 2N?  Minor followed by 2N show 18-19 points?  A Cuebid would also show 19+ points.

- **L1323** ♠5 ♥AQ76 ♦KQJ97 ♣AQ6 (18 HCP, 1-4-5-3)
  - Auction: 1D 1S X P → ?
  - SAYC: **2S** · Ours: **3H** (Partner's double shows four hearts. With 4 of them you have an 8-card fit: bid 3♥︎, jumping to show extra strength.)
  - Note: p131, h14

- **L1326** ♠QJ75 ♥A7 ♦AQ6 ♣KQJ6 (19 HCP, 4-2-3-4)
  - Auction: 1C 1H X P → ?
  - SAYC: **2H** · Ours: **2S** (Partner's double shows four spades. With 4 of them you have an 8-card fit: bid 2♠︎, jumping to show extra strength.)

- **L1340** ♠AQT93 ♥K4 ♦QT ♣Q832 (13 HCP, 5-2-2-4)
  - Auction: 1D 2H → ?; vulnerable: N-S
  - SAYC: **2S** · Ours: **3N** (13 HCP + 1 for 5 spades = 14 points, with a stopper in West's hearts: enough for game opposite an opening bid, so bid 3NT. 2NT (11–12) would undersell the hand.)
  - Note: 2-f41c9d56243758ca09bae48fb3, W

- **L1341** ♠AQT9 ♥K4 ♦QT2 ♣Q832 (13 HCP, 4-2-3-4)
  - Auction: 1D 2H → ?
  - SAYC: **X** · Ours: **3N** (13 HCP, with a stopper in West's hearts: enough for game opposite an opening bid, so bid 3NT. 2NT (11–12) would undersell the hand.)

- **L1352** ♠9 ♥9542 ♦KQ2 ♣QJ875 (8 HCP, 1-4-3-5)
  - Auction: 1C 2S → ?; vulnerable: N-S
  - SAYC: **X** · Ours: **P** (8 HCP. After West's 2♠︎ there's no good bid: no fit for partner, no suit to show cheaply and no stopper for no-trump. Pass for now.)
  - Note: 5-722868214ffeb9a3ef51407947, S

- **L1359** ♠KT843 ♥AT3 ♦A95 ♣Q2 (13 HCP, 5-3-3-2)
  - Auction: 1H 2C → ?
  - SAYC: **2S** · Ours: **4H** (13 HCP + 1 for a doubleton = 14 support points and 3-card support for partner's hearts: raise to 4♥︎ despite West's 2♣︎. Showing the fit comes first.)

- **L1362** ♠A942 ♥A ♦J32 ♣K8732 (12 HCP, 4-1-3-5)
  - Auction: 1H 2D → ?; vulnerable: Both
  - SAYC: **X** · Ours: **P** (No-trump needs a stopper in their diamonds, and North has none. With no known fit either, pass and let partner decide.)
  - Note: 4-5a96c9d60ac4cefae0359cc4cd, E

- **L1365** ♠AK ♥A74 ♦A854 ♣8532 (15 HCP, 2-3-4-4)
  - Auction: P 1H 2S → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **X** · Ours: **4H** (15 HCP + 1 for a doubleton = 16 support points and 3-card support for partner's hearts: raise to 4♥︎ despite West's 2♠︎. Showing the fit comes first.)
  - Note: 13-f34c952bc728b5d3914e62886f, W

### test_reopening_double (7)

- **L1386** ♠K7652 ♥A42 ♦93 ♣AK6 (14 HCP, 5-3-2-3)
  - Auction: P P 1S 2D P P → ? (the first 2 passes dropped)
  - SAYC: **X** · Ours: **P** (Partner passed 2♦︎, so partner may have very little. With 14 HCP and nothing more to show, pass. Bidding again on your own needs extra values: 18–19 balanced for no-trump, a 6-card suit, or a good second suit.)
  - Note: p136, West

- **L1390** ♠AJ6543 ♥2 ♦QJ3 ♣KQ5 (13 HCP, 6-1-3-3)
  - Auction: P 1S 2H P P → ? (the first 1 pass dropped)
  - SAYC: **X** · Ours: **P**
  - Note: p137, East

- **L1392** ♠AKJ53 ♥AT93 ♦5 ♣Q93 (14 HCP, 5-4-1-3)
  - Auction: P 1S 2D P P → ? (the first 1 pass dropped)
  - SAYC: **X** · Ours: **P** (Partner passed 2♦︎, so partner may have very little. With 14 HCP and nothing more to show, pass. Bidding again on your own needs extra values: 18–19 balanced for no-trump, a 6-card suit, or a good second suit.)
  - Note: p138, West

- **L1395** ♠AK3 ♥KT2 ♦A92 ♣AJ75 (19 HCP, 3-3-3-4)
  - Auction: 1C 1D P P → ?; vulnerable: Both
  - SAYC: **2N** · Ours: **1N** (Partner passed 1♦︎, so partner may have very little. With 19 HCP, balanced, and a stopper in their diamonds, bid 1NT. Bidding no-trump on your own after partner's pass shows 18–19 balanced: with 15–17 you would have opened 1NT.)
  - Note: 10-f912dc5ece6e9682f41b48f085, E

- **L1400** ♠A843 ♥K ♦QT87 ♣KT86 (12 HCP, 4-1-4-4)
  - Auction: 1D P P 1H → ?; vulnerable: N-S
  - SAYC: **X** · Ours: **P** (Partner passed your opening (0–5 HCP), and then the opponents bid 1♥︎. With 12 HCP and nothing more to show, pass. Bidding again on your own needs extra values: 18–19 balanced for no-trump, a 6-card suit, or a good second suit.)
  - Note: 12-51ced3125f33a24691baf8b44b, W

- **L1401** ♠A ♥AK54 ♦KQ86 ♣J762 (17 HCP, 1-4-4-4)
  - Auction: 1D P P 1S → ?; vulnerable: Both
  - SAYC: **X** · Ours: **2H** (Partner passed your opening (0–5 HCP), and then the opponents bid 1♠︎. With 17 HCP and a second suit of 4 hearts, compete with 2♥︎.)
  - Note: 10-7850d282d1ad6f5fead708ce81, E

- **L1404** ♠AKQ2 ♥KQJ7 ♦KQ874 ♣— (20 HCP, 4-4-5-0)
  - Auction: 1D 2C P P → ?; vulnerable: Both
  - SAYC: **3H** · Ours: **2S** (Partner passed 2♣︎, so partner may have very little. With 20 HCP and a second suit of 4 spades, compete with 2♠︎.)
  - Note: 7-3757fc0e4a32bd72d2ae41506a, S

### test_balancing (13)

- **L1411** ♠J65 ♥AKT872 ♦KQ5 ♣9 (13 HCP, 3-6-3-1)
  - Auction: 1C P P → ?
  - SAYC: **2H** · Ours: **1H** (Balancing. After 1♣︎ and two passes, the auction would end here, so compete as you would directly over the opening. 13 HCP + 2 for the 6-card suit = 15 points with 6 hearts and good honors: overcall 1♥︎. In the balancing seat you can overcall with about 3 points less. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p140, h2

- **L1418** ♠KQ6 ♥KT8 ♦KJ4 ♣JT43 (13 HCP, 3-3-3-4)
  - Auction: 1S P P → ?
  - SAYC: **1N** · Ours: **P**
  - Note: p141, You

- **L1423** ♠JT4 ♥K4 ♦K864 ♣KJT8 (11 HCP, 3-2-4-4)
  - Auction: 1S P P 1N P → ?
  - SAYC: **2N** · Ours: **P** (No fit for partner's 1NT worth showing, so West passes.)

- **L1426** ♠QT87 ♥K954 ♦AJ3 ♣42 (10 HCP, 4-4-3-2)
  - Auction: 1C P P → ?
  - SAYC: **X** · Ours: **P**
  - Note: p142, h7

- **L1428** ♠AT6 ♥A94 ♦73 ♣QT752 (10 HCP, 3-3-2-5)
  - Auction: 1D P P → ?
  - SAYC: **X** · Ours: **P**
  - Note: p142, h8

- **L1430** ♠AT84 ♥84 ♦QT87 ♣KT6 (9 HCP, 4-2-4-3)
  - Auction: 1H P 2H P P → ?
  - SAYC: **X** · Ours: **P**
  - Note: p142, h9

- **L1434** ♠AQJ93 ♥72 ♦84 ♣AKQ5 (16 HCP, 5-2-2-4)
  - Auction: 1H P P → ?
  - SAYC: **X** · Ours: **1S** (Balancing. After 1♥︎ and two passes, the auction would end here, so compete as you would directly over the opening. 16 HCP + 1 for the 5-card suit = 17 points with 5 spades and good honors: overcall 1♠︎. In the balancing seat you can overcall with about 3 points less. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: p142, h11

- **L1436** ♠AJ7 ♥KQ4 ♦QJT7 ♣K92 (16 HCP, 3-3-4-3)
  - Auction: 1H P P → ?
  - SAYC: **X** · Ours: **1N** (Balancing. After 1♥︎ and two passes, the auction would end here, so compete as you would directly over the opening. Balanced with 16 HCP and a stopper in their hearts: overcall 1NT. It shows 15–18 HCP, like a 1NT opening, plus a card that can win a trick in their suit.)
  - Note: p142, h12

- **L1440** ♠9 ♥KT9854 ♦A ♣QJ875 (10 HCP, 1-6-1-5)
  - Auction: 1S P P → ?
  - SAYC: **2S** · Ours: **P**
  - Note: p142, h13

- **L1441** ♠AKT932 ♥KQT762 ♦J ♣— (13 HCP, 6-6-1-0)
  - Auction: 1D P P → ?; vulnerable: E-W
  - SAYC: **2D** · Ours: **1S** (Balancing. After 1♦︎ and two passes, the auction would end here, so compete as you would directly over the opening. 13 HCP + 2 for the 6-card suit = 15 points with 6 spades and good honors: overcall 1♠︎. In the balancing seat you can overcall with about 3 points less. A 1-level overcall shows 8–16 HCP and a good 5+ card suit. It competes for the contract and tells partner what to lead.)
  - Note: 6-da7b9d695ae253d0f30827e070, N

- **L1450** ♠K843 ♥A4 ♦K32 ♣QJ62 (13 HCP, 4-2-3-4)
  - Auction: 1C P P 1S P → ?
  - SAYC: **3S** · Ours: **2S** (13 HCP + 1 for a doubleton = 14 support points and 4-card support for partner's spades: raise to 2♠︎ to compete.)
  - Note: p144, h18

- **L1458** ♠K6 ♥KT4 ♦AQT43 ♣543 (12 HCP, 2-3-5-3)
  - Auction: 1D P P X P → ?
  - SAYC: **P** · Ours: **1H** (Partner's takeout double asks West to bid. With 3 hearts, the longest unbid suit, bid 1♥︎.)
  - Note: p145, h20

- **L1462** ♠Q64 ♥KT43 ♦T64 ♣AQ3 (11 HCP, 3-4-3-3)
  - Auction: 1D P P 1N P → ?
  - SAYC: **2C** · Ours: **P** (No fit for partner's 1NT worth showing, so West passes.)

### test_slam_biding (8)

- **L1471** ♠A62 ♥KT6 ♦AK8 ♣QT64 (16 HCP, 3-3-3-4)
  - Auction: 1N P → ?
  - SAYC: **4N** · Ours: **3N** (North has 16 HCP and South has shown 15–17 HCP (31–33 points together), so North places the contract: 3NT.)
  - Note: p156, East

- **L1476** ♠A62 ♥KQ6 ♦AK8 ♣JT64 (17 HCP, 3-3-3-4)
  - Auction: 1N P → ?
  - SAYC: **4N** · Ours: **3N** (North has 17 HCP and South has shown 15–17 HCP (32–34 points together), so North places the contract: 3NT.)
  - Note: p156, East

- **L1481** ♠T43 ♥Q76 ♦KJ2 ♣AQ32 (12 HCP, 3-3-3-4)
  - Auction: 2N P → ?
  - SAYC: **4N** · Ours: **3N** (12 HCP opposite 20–22 is enough for game, and you have no major to look for: bid 3NT.)

- **L1485** ♠AKQ ♥QT76432 ♦AKQ ♣— (20 HCP, 3-7-3-0)
  - Auction: 1H P 3H P → ?
  - SAYC: **5H** · Ours: **4H** (20 HCP + 3 for 7 hearts = 23 points: a maximum hand (18–22). That's more than a minimum, so accept partner's invitation and bid game: 4♥︎.)

- **L1503** ♠AKQ ♥K2 ♦2 ♣KQJT987 (18 HCP, 3-2-1-7)
  - Auction: 1N P → ?
  - SAYC: **4C** · Ours: **6C** (North has 18 HCP (+3 for distribution) and South has shown 15–17 HCP (36–38 points together), with at least 9 clubs between them, so North places the contract: 6♣︎.)

- **L1505** ♠2 ♥QJT9876 ♦K2 ♣QJT (9 HCP, 1-7-2-3)
  - Auction: 2C P → ?
  - SAYC: **2H** · Ours: **2D** (2♦︎ waiting. With anything else, respond 2♦︎. It's artificial and says nothing about diamonds: it just lets partner describe their big hand. Never pass 2♣︎.)

- **L1511** ♠73 ♥AK8753 ♦KQJ3 ♣A (17 HCP, 2-6-4-1)
  - Auction: 1H P 3H P → ?
  - SAYC: **4C** · Ours: **4H** (17 HCP + 2 for 6 hearts = 19 points: a maximum hand (18–22). That's more than a minimum, so accept partner's invitation and bid game: 4♥︎.)

- **L1519** ♠AK876 ♥QJ5 ♦AQ753 ♣— (16 HCP, 5-3-5-0)
  - Auction: 1S P 3S P → ?
  - SAYC: **4C** · Ours: **4S** (16 HCP + 1 for 5 spades + 1 for 5 diamonds = 18 points: a maximum hand (18–22). That's more than a minimum, so accept partner's invitation and bid game: 4♠︎.)

### test_misc_hands_from_play (36)

- **L1534** ♠T52 ♥74 ♦QT42 ♣AQJ5 (9 HCP, 3-2-4-4)
  - Auction: 1S P → ?
  - SAYC: **3S** · Ours: **2S** (9 HCP + 1 for a doubleton = 10 support points and 3-card support for partner's major: raise to 2♠︎. Showing an 8-card major fit comes first.)

- **L1542** ♠K ♥875 ♦Q865 ♣AKQT5 (14 HCP, 1-3-4-5)
  - Auction: 1N P → ?
  - SAYC: **2C** · Ours: **3N** (14 HCP with no major to look for: you have enough for game, so bid 3NT.)

- **L1547** ♠T6 ♥8 ♦AJ65 ♣AKJT94 (13 HCP, 2-1-4-6)
  - Auction: 1D → ?
  - SAYC: **P** · Ours: **2C** (13 HCP with a strong 6-card clubs suit: overcall 2♣︎. A 2-level overcall is riskier, so it needs 11+ HCP (not counting length) and a strong suit: three of A, K, Q, J, 10 in a 5-card suit, or two of A, K, Q, J in a 6-card suit.)
  - Note: deal 12948369311012751542781072470235, p99 be cautious about overcalling for 4 cards in opponent's suit.

- **L1550** ♠— ♥A9653 ♦AJ8 ♣Q9754 (11 HCP, 0-5-3-5)
  - Auction: 1H P 3H P → ?
  - SAYC: **4H** · Ours: **P** (11 HCP + 1 for 5 hearts + 1 for 5 clubs = 13 points: a minimum hand (12–14). Partner's limit raise invites game. With the bottom of a minimum, decline by passing.)
  - Note: deal 16395022320723557606872785241182, E failed to bid game after invitational 3H from W.

- **L1558** ♠T8 ♥632 ♦AT96 ♣KQT4 (9 HCP, 2-3-4-4)
  - Auction: 1C P 1D P 1S P → ?; vulnerable: Both
  - SAYC: **2C** · Ours: **1N** (You have 9 HCP, a minimum response (6–10) and no fit for partner's suits: bid 1NT.)
  - Note: deal 14821420111709134787520015678345, N should retreat to clubs instead of NT.

- **L1568** ♠AKQT64 ♥7 ♦Q92 ♣Q76 (13 HCP, 6-1-3-3)
  - Auction: P P 1D 1S 2C 2S 3C → ? (the first 2 passes dropped); vulnerable: N-S
  - SAYC: **3S** · Ours: **P**
  - Note: deal 172713781760825487196521615525, north should not bid NT after finding a major fit!

- **L1574** ♠5 ♥T987 ♦AK832 ♣KJ9 (11 HCP, 1-4-5-3)
  - Auction: 1S P 1N → ?; vulnerable: E-W
  - SAYC: **2D** · Ours: **P**
  - Note: Slightly modified W from deal 8087525203290005445964033020522

- **L1575** ♠J85 ♥KJ5 ♦AQ75 ♣742 (11 HCP, 3-3-4-3)
  - Auction: P P P 1C 1H 1S → ? (the first 3 passes dropped); vulnerable: N-S
  - SAYC: **2C** · Ours: **2H** (11 HCP and 3-card support for partner's hearts: raise to 2♥︎ to compete.)
  - Note: 15-10222479319156695433645509043224-W:NS: E should have competed for part score.  # reshaped 2026-09-01 to 4-3-3-3: 11 with AQ752 now opens third seat (rule of nineteen)

- **L1582** ♠A ♥J975 ♦AKT92 ♣K67 (15 HCP, 1-4-5-3)
  - Auction: 1D P 1S P → ?
  - SAYC: **1N** · Ours: **2D** (15 HCP is a medium hand (15–17). Showing your hearts at the 2-level would be a reverse, which needs 16+ HCP. So rebid your diamonds at the cheapest level, 2♦︎.)
  - Note: 16-3454156737664725749576366666997, too weak to reverse and no other good bid.

- **L1583** ♠AT942 ♥J975 ♦2 ♣K67 (8 HCP, 5-4-1-3)
  - Auction: 1C 1D → ?
  - SAYC: **X** · Ours: **1S** (8 HCP and 5 spades: bid 1♠︎. A new suit at the 1-level shows 4+ cards and 6+ HCP, and looking for a major fit comes before raising a minor.)
  - Note: Negative doubles after 1C 1D can be used to show 4+/4+ in the majors.

- **L1586** ♠AKQJ753 ♥82 ♦J5 ♣75 (11 HCP, 7-2-2-2)
  - Auction: 1H P 2C → ?; vulnerable: E-W
  - SAYC: **3S** · Ours: **P**
  - Note: deal 6804290325301182951483855664194, E should mention his spades at first opportunity

- **L1589** ♠75 ♥A ♦A8742 ♣QJ973 (11 HCP, 2-1-5-5)
  - Auction: P P P → ? (the first 3 passes dropped)
  - SAYC: **P** · Ours: **1D** (11 HCP plus your two longest suits (5 + 5) makes 21, so the Rule of 20 says open. No 5-card major, so open a minor: with 5-5 in the minors, open 1♦︎.)
  - Note: deal 7975802526261699718647409200414, W should P without a rule of 15 opening

- **L1594** ♠AQ87 ♥T8 ♦KJ7 ♣AKQ8 (19 HCP, 4-2-3-4)
  - Auction: 1H P 1S P 2D P → ?; vulnerable: N-S
  - SAYC: **4C** · Ours: **3N** (You have 19 HCP: with 13+ opposite an opening bid you have enough for game (25+ together). Don't just invite: there is no 8-card major fit, so play in no-trump. Bid 3NT.)
  - Note: deal 16286079713409328537740982237218, W can bid 1S, even with 19+ points.

- **L1596** ♠KJ6 ♥8 ♦QJT7 ♣A9863 (11 HCP, 3-1-4-5)
  - Auction: P 1C P 1H P → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **1N** · Ours: **2C** (11 HCP is a minimum hand (12–14). Showing your diamonds at the 2-level would be a reverse, which needs 16+ HCP. So rebid your clubs at the cheapest level, 2♣︎.)
  - Note: deal 12456243253839719652904629983622, E can bid 1N despite having only one heart.

- **L1623** ♠K86 ♥T6 ♦64 ♣AQT972 (9 HCP, 3-2-2-6)
  - Auction: P P 1H → ? (the first 2 passes dropped); vulnerable: Both
  - SAYC: **2C** · Ours: **P** (9 HCP with 6 clubs, but a jump would take you to the 3-level, which needs a 7-card suit. With six cards, a weak jump overcall is only at the 2-level. Pass.)
  - Note: 10-25483338c6b67fe361ed9849d2, N should overcall 2C with 6 clubs though he only has 9 hcp.

- **L1624** ♠432 ♥432 ♦AKQJ ♣432 (10 HCP, 3-3-4-3)
  - Auction: 1C → ?
  - SAYC: **1D** · Ours: **P** (10 HCP is not enough to compete. Pass.)
  - Note: Make sure 4-card overcalls work.

- **L1626** ♠986 ♥QJT76 ♦K83 ♣AK (13 HCP, 3-5-3-2)
  - Auction: 3D P → ?
  - SAYC: **4D** · Ours: **P** (North has 13 HCP and South has shown 5–10 HCP (18–23 points together): bidding higher would be too ambitious, so pass and play 3♦︎.)
  - Note: 1-d35c1698320c817afa9d76e837, S should extend the preempt to 4D.

- **L1635** ♠876 ♥K985 ♦432 ♣876 (3 HCP, 3-4-3-3)
  - Auction: 2C P 2D P 2N P → ?
  - SAYC: **3C** · Ours: **3N** (North has 3 HCP and South has shown 23–24 HCP (26–27 points together), so North places the contract: 3NT.)
  - Note: Stayman should only require 3+ hcp and a 4-card suit over 2C->2N.

- **L1640** ♠AQJ53 ♥KQ854 ♦QJ ♣J (16 HCP, 5-5-2-1)
  - Auction: P 1S P 1N P 2H P 2S P → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **P** · Ours: **4S** (South has 16 HCP (+2 for distribution) and North has shown 6–10 HCP (24–28 points together), with at least 8 spades between them, so South places the contract: 4♠︎.)
  - Note: 4-9f76c5e69bb0e70b260e31d508, N should pass after South's sign-off.

- **L1642** ♠QT42 ♥874 ♦AK8 ♣AK2 (16 HCP, 4-3-3-3)
  - Auction: 1C P 1S → ?; vulnerable: Both
  - SAYC: **1N** · Ours: **P**
  - Note: Indirect 1NT overcalls should be possible.

- **L1645** ♠T63 ♥QT8 ♦AJT7 ♣K42 (10 HCP, 3-3-4-3)
  - Auction: P 1N P → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **2N** · Ours: **3N** (10 HCP with no major to look for: you have enough for game, so bid 3NT.)
  - Note: 6-13bfb4a5d2c1859b113b1cac6e, N should only bid 2N, discounting 1 point for having a flat hand.

- **L1646** ♠AQ87 ♥A64 ♦K82 ♣AT6 (17 HCP, 4-3-3-3)
  - Auction: P 1N P 2N P → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **P** · Ours: **3N** (South has 17 HCP and North has shown 8–9 HCP (25–26 points together), so South places the contract: 3NT.)
  - Note: 6-13bfb4a5d2c1859b113b1cac6e, S should pass the game invitation, discounting 1 point for having a flat hand.

- **L1648** ♠5 ♥987632 ♦AT9 ♣J42 (5 HCP, 1-6-3-3)
  - Auction: 1D 1H 1S → ?
  - SAYC: **4H** · Ours: **2H** (5 HCP + 2 for a singleton = 7 support points and 6-card support for partner's hearts: raise to 2♥︎ to compete.)
  - Note: 8-8b54e731fdaf2a0aa43149f057, S should only jump to 4H, despite having 6 hearts.

- **L1650** ♠J7 ♥KQ964 ♦A62 ♣732 (10 HCP, 2-5-3-3)
  - Auction: P P 1D 1S P → ? (the first 2 passes dropped); vulnerable: E-W
  - SAYC: **2H** · Ours: **P** (No fit for partner's 1♠︎ worth showing, so East passes.)
  - Note: 3-f239907a319831ecb4f162dad5, W should mention his hearts in response to his partner's overcall.

- **L1655** ♠AQJ ♥KJ8 ♦5 ♣A96432 (15 HCP, 3-3-1-6)
  - Auction: P 1D → ? (the first 1 pass dropped); vulnerable: N-S
  - SAYC: **2C** · Ours: **X** (15 HCP, short in their diamonds (1) and 3+ cards in every other suit: make a takeout double. It asks partner to bid their best suit.)
  - Note: 5-a89274b18744111cbee73f3da6, S with 6 clubs and 15 points seems we can compete for a part score.  Takeout double is wrong shape (if he has a 5 card major he'll mention it).

- **L1658** ♠A763 ♥4 ♦KT9765 ♣84 (7 HCP, 4-1-6-2)
  - Auction: 1H 2C → ?; vulnerable: Both
  - SAYC: **X** · Ours: **P** (7 HCP. After West's 2♣︎ there's no good bid: no fit for partner, no suit to show cheaply and no stopper for no-trump. Pass for now.)
  - Note: 10-8e9ca498fef0d5e42468e3c553, W should arguably negative double, despite having only 7hcp.

- **L1660** ♠KQ43 ♥Q ♦AKQ3 ♣T973 (16 HCP, 4-1-4-4)
  - Auction: P P 1D P 1H P 1S P 1N P → ? (the first 2 passes dropped); vulnerable: E-W
  - SAYC: **2N** · Ours: **3N** (South has 16 HCP and North has shown 6+ HCP (22+ points together), so South places the contract: 3NT.)
  - Note: 9-2f2e91795346a1f5038fa137e8, S should invite to game with 16 points.

- **L1662** ♠AK8 ♥Q432 ♦K62 ♣KQ8 (17 HCP, 3-4-3-3)
  - Auction: P 1S P → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **3N** · Ours: **2D** (17 HCP and 3-card support: enough for game. A direct jump to 4♠︎ would show a weak, distributional hand, so first bid 2♦︎, then jump to 4♠︎ on your next turn: a delayed game raise.)
  - Note: 6-dd73a0c5859e201b572fbd8ae0, N should jump to 3N.  Possibly missing a spade slam, but anything else seems a lie (maybe 2C first?).

- **L1664** ♠KQJ76 ♥98 ♦AK54 ♣AK (20 HCP, 5-2-4-2)
  - Auction: 2H P → ?; vulnerable: E-W
  - SAYC: **2N** · Ours: **4H** (North has 20 HCP (+1 for distribution) and South has shown 5–10 HCP (26–31 points together), with at least 8 hearts between them, so North places the contract: 4♥︎.)
  - Note: 6-02a6a3c7e285f146f4154bc6fe, W should make a feature request response to East's preempt.

- **L1665** ♠4 ♥AQ97 ♦KJ93 ♣AKQ5 (19 HCP, 1-4-4-4)
  - Auction: 1S X 2S P P → ?; vulnerable: E-W
  - SAYC: **X** · Ours: **P**
  - Note: 3-83852fec64ddc46770ed7a290a, W should probably double again and certainly can't bid 2N.

- **L1670** ♠Q763 ♥72 ♦AQJ8 ♣J83 (10 HCP, 4-2-4-3)
  - Auction: P P 1D P 1S P 1N P → ? (the first 2 passes dropped); vulnerable: E-W
  - SAYC: **2D** · Ours: **P** (You have 10 HCP, a minimum response (6–10). Partner's 1NT shows 12–14, so game is out of reach and 1NT is a fine spot: pass.)
  - Note: 6-1cc61a8fe185d429cece79639c, E does not need to jump to 3D, 2D is sufficient.

- **L1684** ♠KJT943 ♥K2 ♦K ♣A853 (14 HCP, 6-2-1-4)
  - Auction: P 1S P 2D P → ? (the first 1 pass dropped); vulnerable: Both
  - SAYC: **3S** · Ours: **2S** (Partner's 2♦︎ shows 11+ HCP and is forcing. 14 HCP is a minimum hand (12–14) with 6 spades: rebid 2♠︎ to show 6+ cards.)
  - Note: 26-227bdd84f4c788f0552da7ca98, S should use length points for computing his rebid?

- **L1689** ♠Q9543 ♥A9842 ♦K54 ♣— (9 HCP, 5-5-3-0)
  - Auction: P P 1D P 1S P 2C P → ? (the first 2 passes dropped); vulnerable: E-W
  - SAYC: **2N** · Ours: **2D** (You have 9 HCP, a minimum response (6–10). With 3 diamonds and 0 clubs, partner's first suit is usually at least as long. So give preference to partner's first suit: 2♦︎. This shows no extra strength.)
  - Note: 3-45cdcc468c0489bcafdba9db61, S should mention spades first, then invite to NT game.

- **L1698** ♠AJ8 ♥K6 ♦J86532 ♣K5 (12 HCP, 3-2-6-2)
  - Auction: P P P 1D P 1S P → ? (the first 3 passes dropped); vulnerable: E-W
  - SAYC: **P** · Ours: **2D** (12 HCP + 2 for 6 diamonds = 14 points: a minimum (12–15) with 6 diamonds: rebid your suit at the cheapest level, 2♦︎. Rebidding a suit shows 6+ cards.)
  - Note: 3-8da8bd165934e3c70a93c0da7d, W is already a passed hand, game is remote.

- **L1699** ♠AT84 ♥AT32 ♦— ♣AKQ76 (17 HCP, 4-4-0-5)
  - Auction: P P 1N → ? (the first 2 passes dropped); vulnerable: N-S
  - SAYC: **X** · Ours: **P** (17 HCP. Over a strong 1NT you need a long suit to compete: six cards for a 2-level overcall, or seven for a preempt. Pass.)
  - Note: 2-b90e90257d67b07a61f38788dc, N needs to begin with a big-hand double.

- **L1700** ♠A42 ♥A4 ♦KJ864 ♣AT6 (16 HCP, 3-2-5-3)
  - Auction: P 2H → ? (the first 1 pass dropped); vulnerable: E-W
  - SAYC: **X** · Ours: **P**
  - Note: 6-51d4cadbb32cc5caa28fb06553, W should takeout double.

### test_balancing_cappelletti (3)

- **L1712** ♠K5 ♥AQ9876 ♦T65 ♣65 (9 HCP, 2-6-3-2)
  - Auction: 1N P P → ?
  - SAYC: **2C** · Ours: **P**
  - Note: 11 hcp, 6-card suit: bid 2C then show hearts

- **L1713** ♠K54 ♥A87 ♦Q54 ♣AQ54 (15 HCP, 3-3-3-4)
  - Auction: 1N P P → ?
  - SAYC: **X** · Ours: **P**
  - Note: 15 balanced: penalty-oriented double

- **L1714** ♠6 ♥AQ987 ♦T5 ♣KJ765 (10 HCP, 1-5-2-5)
  - Auction: 1N P P → ?
  - SAYC: **2H** · Ours: **P**
  - Note: hearts + a minor two-suiter

### test_passout_double_after_notrump_auction (1)

- **L1723** ♠9 ♥KJ54 ♦AJ65 ♣Q765 (11 HCP, 1-4-4-4)
  - Auction: 1N P 2H P 2S P P → ?
  - SAYC: **X** · Ours: **P**
  - Note: 11, short in their spades, support

## 2. Auctions our bot never reaches

For these the other three hands were dealt at random many times, and our bot never bid the
test's auction. "Stops at" is the first call our bot never made, with the calls it made there
instead (how often, in the deals that got that far). Often it's a call our bot doesn't know
(a convention it doesn't play), or a call the test hand itself would have made differently.

### test_minimum_stayman (1)

- **L65** ♠QJ32 ♥J652 ♦AJ7 ♣T2 (9 HCP, 4-4-3-2): SAYC **3S** after 1N P 2C P 2S P → ?
  - Stops at: **2S** (call 5: 1N P 2C P → 2S); ours instead: 2H ×8, 2D ×4
  - Note: p6, h4

### test_invitational_stayman (5)

- **L75** ♠QT732 ♥K652 ♦AJ ♣T9 (10 HCP, 5-4-2-2): SAYC **3S** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2H ×3600
  - Note: p7, h6

- **L76** ♠QT732 ♥K652 ♦AJ ♣T9 (10 HCP, 5-4-2-2): SAYC **4H** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2H ×3600
  - Note: p7, h6

- **L77** ♠QT732 ♥K652 ♦AJ ♣T9 (10 HCP, 5-4-2-2): SAYC **4S** after 1N P 2C P 2S P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2H ×3600
  - Note: p7, h6

- **L78** ♠JT73 ♥QJ652 ♦A ♣832 (8 HCP, 4-5-1-3): SAYC **2H** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2D ×3600
  - Note: p7, h7

- **L79** ♠KT73 ♥QJ652 ♦A7 ♣82 (10 HCP, 4-5-2-2): SAYC **3H** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2D ×3600
  - Note: p7, h8

### test_3c_stayman (2)

- **L85** ♠T9739 ♥T652 ♦AJ2 ♣T (5 HCP, 5-4-3-1): SAYC **X** after 2N 3C → ?
  - Stops at: **3C** (call 2: 2N → 3C); ours instead: P ×3000
  - Note: Stolen stayman works too (and also prefers stolen stayman over a transfer with 4-5)

- **L86** ♠KT863 ♥JT92 ♦T43 ♣Q (6 HCP, 5-4-3-1): SAYC **4H** after P 2N P 3C P 3H P → ? (the first 1 pass dropped)
  - Stops at: **3C** (call 3: 2N P → 3C); ours instead: 3H ×3600
  - Note: 14-59d6f2b05f85e1f680b938c4a3, N, 3C is never garbage stayman.

### test_escape_route_stayman (9)

- **L90** ♠8732 ♥7652 ♦8753 ♣9 (0 HCP, 4-4-4-1): SAYC **P** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h9

- **L91** ♠8732 ♥7652 ♦8753 ♣9 (0 HCP, 4-4-4-1): SAYC **P** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h9

- **L92** ♠8732 ♥7652 ♦8753 ♣9 (0 HCP, 4-4-4-1): SAYC **P** after 1N P 2C P 2S P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h9

- **L93** ♠Q732 ♥652 ♦J8742 ♣2 (3 HCP, 4-3-5-1): SAYC **P** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h10

- **L94** ♠Q732 ♥652 ♦J8742 ♣2 (3 HCP, 4-3-5-1): SAYC **P** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h10

- **L95** ♠Q732 ♥652 ♦J8742 ♣2 (3 HCP, 4-3-5-1): SAYC **P** after 1N P 2C P 2S P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h10

- **L96** ♠J65 ♥Q732 ♦T9762 ♣8 (3 HCP, 3-4-5-1): SAYC **P** after 1N P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h11

- **L97** ♠J65 ♥Q732 ♦T9762 ♣8 (3 HCP, 3-4-5-1): SAYC **P** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h11

- **L98** ♠J65 ♥Q732 ♦T9762 ♣8 (3 HCP, 3-4-5-1): SAYC **P** after 1N P 2C P 2S P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: P ×3600
  - Note: p8, h11

### test_jacoby_transfers (7)

- **L105** ♠97652 ♥KT843 ♦8 ♣83 (3 HCP, 5-5-1-2): SAYC **P** after 1N P 2D P 2H P → ?
  - Stops at: **2D** (call 3: 1N P → 2D); ours instead: 2H ×3600
  - Note: h14, p9

- **L109** ♠QJ765 ♥KJ832 ♦32 ♣9 (7 HCP, 5-5-2-1): SAYC **2S** after 1N P 2D P 2H P → ?
  - Stops at: **2D** (call 3: 1N P → 2D); ours instead: 2H ×3600
  - Note: h17, p10

- **L127** ♠543 ♥75 ♦2 ♣JT98765 (1 HCP, 3-2-1-7): SAYC **P** after 1N P 2S P 3C P → ?
  - Stops at: **2S** (call 3: 1N P → 2S); ours instead: P ×3600
  - Note: p12, h23

- **L128** ♠543 ♥75 ♦QT87542 ♣5 (2 HCP, 3-2-7-1): SAYC **3D** after 1N P 2S P 3C P → ?
  - Stops at: **2S** (call 3: 1N P → 2S); ours instead: P ×3600
  - Note: p12, h24

- **L131** ♠AKQ9 ♥AT3 ♦KJ52 ♣97 (17 HCP, 4-3-4-2): SAYC **3C** after 1N P 2S P → ?
  - Stops at: **2S** (call 3: 1N P → 2S); ours instead: P ×1084, 2C ×808, 2D ×544, 3N ×489

- **L140** ♠J ♥97653 ♦T872 ♣972 (1 HCP, 1-5-4-3): SAYC **P** after P 2C P 2D P 2N P 3D P 3H P → ? (the first 1 pass dropped)
  - Stops at: **3D** (call 7: 2C P 2D P 2N P → 3D); ours instead: 3N ×5
  - Note: 10-19847dc6f0cba48049a7f75f2a, N

- **L143** ♠84 ♥AK6 ♦AK763 ♣KQT (19 HCP, 2-3-5-3): SAYC **3H** after P 1D P 1H P 2N P 3D P → ? (the first 1 pass dropped)
  - Stops at: **3D** (call 7: 1D P 1H P 2N P → 3D); ours instead: 3N ×7
  - Note: 1-0ba065f416fa5fc432d61c9af2, E

### test_slam_invitations_over_one_nt (11)

- **L167** ♠J8 ♥K52 ♦K2 ♣AK8743 (14 HCP, 2-3-2-6): SAYC **3C** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 3N ×3600
  - Note: p14, h33

- **L168** ♠76 ♥KQ2 ♦KJT976 ♣A3 (13 HCP, 2-3-6-2): SAYC **3D** after 1N P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 3N ×3600
  - Note: p14, h34

- **L171** ♠AQJ32 ♥— ♦A7642 ♣Q43 (13 HCP, 5-0-5-3): SAYC **4S** after 1N P 2C P 2S P → ?
  - Stops at: **2C** (call 3: 1N P → 2C); ours instead: 2H ×3600
  - Note: 5-287fd9266bc32547d472b40fa2, S

- **L174** ♠K2 ♥K9873 ♦KQJ ♣KQ4 (17 HCP, 2-5-3-3): SAYC **5D** after 1N P 4C P 4D P 5C P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: P ×1110, 2H ×1029, 2C ×696, 3N ×297

- **L175** ♠K2 ♥K9873 ♦AQ8 ♣KQ4 (17 HCP, 2-5-3-3): SAYC **5N** after 1N P 4C P 4H P 5C P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: P ×1126, 2C ×775, 2H ×721, 3N ×469

- **L176** ♠AKQ95 ♥AT3 ♦KJ2 ♣97 (17 HCP, 5-3-3-2): SAYC **5S** after 1N P 4C P 4S P 5C P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: P ×1095, 2D ×932, 2C ×642, 3N ×472

- **L177** ♠AKQ95 ♥AT3 ♦A2 ♣972 (17 HCP, 5-3-2-3): SAYC **5H** after 1N P 4C P 4N P 5C P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: P ×1088, 2D ×799, 2C ×788, 2H ×351

- **L178** ♠A65 ♥A52 ♦A73 ♣A975 (16 HCP, 3-3-3-4): SAYC **5D** after 1N P 4C P 4D P 5C P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: P ×1186, 2C ×751, 2D ×546, 2H ×431

- **L181** ♠Q2 ♥K9873 ♦KQ8 ♣AJ4 (15 HCP, 2-5-3-3): SAYC **P** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: P ×1279, 2H ×814, 2C ×672, 3N ×468

- **L182** ♠K2 ♥K9873 ♦KQ8 ♣AJ4 (16 HCP, 2-5-3-3): SAYC **5N** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: P ×1271, 2C ×738, 2H ×651, 3N ×417

- **L183** ♠A2 ♥K9873 ♦KQ8 ♣AJ4 (17 HCP, 2-5-3-3): SAYC **6N** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: 2H ×1212, P ×1002, 2C ×688, 3N ×341

### test_interference_over_one_nt (21)

- **L189** ♠543 ♥5 ♦632 ♣987654 (0 HCP, 3-1-3-6): SAYC **P** after 1N X XX P 2C P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×2833, 2H ×518, 2D ×122, 2S ×55
  - Note: p16, h35

- **L190** ♠32 ♥86 ♦T75432 ♣982 (0 HCP, 2-2-6-3): SAYC **2D** after 1N X XX P 2C P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3125, 2H ×176, 2S ×173, 2C ×97
  - Note: p16, h36

- **L193** ♠KQ43 ♥J5 ♦KJ87 ♣AQT (16 HCP, 4-2-4-3): SAYC **2C** after 1N X XX P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3244, 2H ×140, 2C ×71, 2D ×53

- **L196** ♠KQ43 ♥J5 ♦KJ87 ♣AQT (16 HCP, 4-2-4-3): SAYC **2S** after 1N P 2C X → ?
  - Stops at: **X** (call 4: 1N P 2C → X); ours instead: P ×3600
  - Note: p17, h37

- **L197** ♠A62 ♥Q8 ♦AKT8 ♣KT82 (16 HCP, 3-2-4-4): SAYC **P** after 1N P 2C X → ?
  - Stops at: **X** (call 4: 1N P 2C → X); ours instead: P ×3600
  - Note: p17, h38

- **L198** ♠862 ♥Q8 ♦AKT ♣AKT82 (16 HCP, 3-2-3-5): SAYC **XX** after 1N P 2C X → ?
  - Stops at: **X** (call 4: 1N P 2C → X); ours instead: P ×3000, 3H ×300, 3S ×300
  - Note: p17, h39

- **L200** ♠KQ43 ♥J5 ♦KJ8 ♣AQT9 (16 HCP, 4-2-3-4): SAYC **2S** after 1N P 2C 2H → ?
  - Stops at: **2H** (call 4: 1N P 2C → 2H); ours instead: P ×3000, 3H ×300
  - Note: p18, h40

- **L201** ♠62 ♥AQT8 ♦AKT8 ♣KT8 (16 HCP, 2-4-4-3): SAYC **X** after 1N P 2C 2H → ?
  - Stops at: **2H** (call 4: 1N P 2C → 2H); ours instead: P ×3600
  - Note: p18, h41

- **L202** ♠A62 ♥Q83 ♦AKT8 ♣KT8 (16 HCP, 3-3-4-3): SAYC **P** after 1N P 2C 2H → ?
  - Stops at: **2H** (call 4: 1N P 2C → 2H); ours instead: P ×3300
  - Note: p18, h42

- **L205** ♠A2 ♥AQT8 ♦AKT8 ♣KT8 (20 HCP, 2-4-4-3): SAYC **X** after 2N P 3C 3H → ?
  - Stops at: **3H** (call 4: 2N P 3C → 3H); ours instead: P ×3600

- **L206** ♠AQT8 ♥A2 ♦AKT8 ♣KT8 (20 HCP, 4-2-4-3): SAYC **X** after 2N P 3C 3S → ?
  - Stops at: **3S** (call 4: 2N P 3C → 3S); ours instead: P ×3600

- **L209** ♠43 ♥AK987 ♦KJ8 ♣AQT (17 HCP, 2-5-3-3): SAYC **XX** after 1N P 2H X → ?
  - Stops at: **X** (call 4: 1N P 2H → X); ours instead: P ×3300, 3H ×300
  - Note: p18, h43

- **L210** ♠Q62 ♥AT8 ♦AKT8 ♣K87 (16 HCP, 3-3-4-3): SAYC **2S** after 1N P 2H X → ?
  - Stops at: **X** (call 4: 1N P 2H → X); ours instead: P ×3300
  - Note: p18, h44

- **L211** ♠QT76 ♥87 ♦AKJT ♣AKT (17 HCP, 4-2-4-3): SAYC **3S** after 1N P 2H X → ?
  - Stops at: **X** (call 4: 1N P 2H → X); ours instead: P ×3600
  - Note: p17, h45

- **L212** ♠62 ♥AT8 ♦AKT8 ♣KJ87 (15 HCP, 2-3-4-4): SAYC **P** after 1N P 2H X → ?
  - Stops at: **X** (call 4: 1N P 2H → X); ours instead: P ×3600
  - Note: p17, h46

- **L214** ♠A2 ♥Q86 ♦KJ87 ♣AQT9 (16 HCP, 2-3-4-4): SAYC **3H** after 1N P 2D 2S → ?
  - Stops at: **2S** (call 4: 1N P 2D → 2S); ours instead: P ×3600
  - Note: p17, h47

- **L215** ♠AQT7 ♥86 ♦AKT8 ♣KT8 (16 HCP, 4-2-4-3): SAYC **X** after 1N P 2C 2S → ?
  - Stops at: **2S** (call 4: 1N P 2C → 2S); ours instead: P ×3600
  - Note: p17, h48

- **L216** ♠A32 ♥Q8 ♦AKT8 ♣KT82 (16 HCP, 3-2-4-4): SAYC **P** after 1N P 2C 2S → ?
  - Stops at: **2S** (call 4: 1N P 2C → 2S); ours instead: P ×3600
  - Note: p17,

- **L219** ♠K54 ♥KT942 ♦KQ ♣A43 (15 HCP, 3-5-2-3): SAYC **2H** after 1N X 2D P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3205, 2D ×133, 2S ×112, 2C ×83
  - Note: 10-d6eab272800d646f171c16bfe4, E

- **L222** ♠Q53 ♥A5 ♦AKJ76 ♣J53 (15 HCP, 3-2-5-3): SAYC **2D** after 1N 2C X P → ?
  - Stops at: **X** (call 3: 1N 2C → X); ours instead: 2H ×927, P ×704, 2S ×547, 3N ×477
  - Note: 16-372932667d6df870144eeda832, W

- **L224** ♠Q53 ♥A5 ♦J53 ♣AKJ76 (15 HCP, 3-2-3-5): SAYC **P** after 1N 2C X P → ?
  - Stops at: **X** (call 3: 1N 2C → X); ours instead: 2H ×409, 4H ×376, 4S ×241, P ×236

### test_slam_zone_responses_to_one_of_a_major (2)

- **L346** ♠AKJ ♥KQ3 ♦65 ♣AKJ95 (21 HCP, 3-3-2-5): SAYC **4S** after 1S P 3C P 3S P → ?
  - Stops at: **3C** (call 3: 1S P → 3C); ours instead: 2C ×3600
  - Note: p41, h23

- **L347** ♠KQJ ♥A32 ♦AKJ76 ♣AQ (24 HCP, 3-3-5-2): SAYC **4S** after 1S P 3D P 3S P → ?
  - Stops at: **3D** (call 3: 1S P → 3D); ours instead: 2D ×3000
  - Note: p41, h24

### test_invitational_response_to_one_of_a_minor (1)

- **L392** ♠J54 ♥9 ♦T863 ♣AKQJ6 (11 HCP, 3-1-4-5): SAYC **3N** after P 1C P 1D P 2N P → ? (the first 1 pass dropped)
  - Stops at: **2N** (call 5: 1C P 1D P → 2N); ours instead: 1S ×3, 1H ×1, 1N ×1, 2D ×1
  - Note: deal 4285488505698364167172343412243, S should prefer 3N over 5C.

### test_minimum_rebid_by_opener (2)

- **L455** ♠AJT63 ♥J864 ♦Q2 ♣A4 (12 HCP, 5-4-2-2): SAYC **P** after P 1S P 3N P → ? (the first 1 pass dropped)
  - Stops at: **3N** (call 3: 1S P → 3N); ours instead: 1N ×852, 2D ×645, 2C ×522, 2S ×461
  - Note: 10-f970d1a53c42cdb89e43b6d286, S

- **L458** ♠AJ84 ♥AT74 ♦J ♣AT86 (14 HCP, 4-4-1-4): SAYC **P** after P 1C P 1D X → ? (the first 1 pass dropped)
  - Stops at: **X** (call 4: 1C P 1D → X); ours instead: P ×2700, 1S ×600, 1H ×300
  - Note: 15-49dcc1d485ac66e70dadb0b8e3, W

### test_invitational_rebid_by_opener (3)

- **L472** ♠KQ542 ♥K64 ♦AJ6 ♣K3 (16 HCP, 5-3-3-2): SAYC **2N** after 1S P 2S P → ?
  - Stops at: **1S** (call 1: the opening → 1S); ours instead: 1N ×3600
  - Note: p52, h7

- **L473** ♠KJ432 ♥KJ7 ♦KQ5 ♣A2 (17 HCP, 5-3-3-2): SAYC **2N** after 1S P 2S P → ?
  - Stops at: **1S** (call 1: the opening → 1S); ours instead: 1N ×3600
  - Note: p52, h8

- **L475** ♠A9 ♥AQ765 ♦A97 ♣K98 (17 HCP, 2-5-3-3): SAYC **2N** after 1H P 2H P → ?
  - Stops at: **1H** (call 1: the opening → 1H); ours instead: 1N ×3600
  - Note: p52, h9

### test_game_forcing_rebid_by_opener (1)

- **L501** ♠A9876 ♥K87 ♦AJT ♣KQ (17 HCP, 5-3-3-2): SAYC **4H** after 1S P 2H P → ?
  - Stops at: **1S** (call 1: the opening → 1S); ours instead: 1N ×3600
  - Note: p54, h18

### test_opener_rebid_after_a_limit_raise (1)

- **L527** ♠AKQJ8 ♥KT5 ♦Q86 ♣98 (15 HCP, 5-3-3-2): SAYC **4S** after 1S P 3S P → ?
  - Stops at: **1S** (call 1: the opening → 1S); ours instead: 1N ×3600
  - Note: p55, h24

### test_reverses (7)

- **L564** ♠987 ♥A ♦AQJ ♣AQT542 (17 HCP, 3-1-3-6): SAYC **3S** after 1C P 1S P 2D P 3D P → ?
  - Stops at: **2D** (call 5: 1C P 1S P → 2D); ours instead: 3N ×11
  - Note: p60, h6

- **L574** ♠AQ985 ♥T8 ♦85 ♣8763 (6 HCP, 5-2-2-4): SAYC **2S** after 1D P 1S P 2H P → ?
  - Stops at: **2H** (call 5: 1D P 1S P → 2H); ours instead: 2D ×4, 2C ×2, 3N ×2, 2S ×1
  - Note: p62, h8

- **L576** ♠5 ♥K9 ♦KQ72 ♣AKJ762 (16 HCP, 1-2-4-6): SAYC **3C** after 1C P 1S P 2D P 2S P → ?
  - Stops at: **2D** (call 5: 1C P 1S P → 2D); ours instead: 3D ×8
  - Note: p63

- **L579** ♠AQ98 ♥T86 ♦8 ♣87632 (6 HCP, 4-3-1-5): SAYC **2N** after 1D P 1S P 2H P → ?
  - Stops at: **2H** (call 5: 1D P 1S P → 2H); ours instead: 3S ×3, 2S ×3, 2D ×2, 3N ×1
  - Note: p64, h9

- **L586** ♠J7 ♥AKQJ7 ♦AKJ974 ♣— (19 HCP, 2-5-6-0): SAYC **4H** after 1D P 1S P 2H P 2N P → ?
  - Stops at: **2H** (call 5: 1D P 1S P → 2H); ours instead: 3H ×12

- **L595** ♠A ♥KQ76 ♦A5 ♣KQT965 (18 HCP, 1-4-2-6): SAYC **3N** after P 1C P 1S P 2H P 3S P → ? (the first 1 pass dropped)
  - Stops at: **2H** (call 5: 1C P 1S P → 2H); ours instead: 3H ×12
  - Note: 15-5bc3ef62e10530af9af2685543, W

- **L597** ♠AKJ72 ♥T74 ♦T986 ♣K (11 HCP, 5-3-4-1): SAYC **3C** after 1D P 1S P 2H P → ?
  - Stops at: **2H** (call 5: 1D P 1S P → 2H); ours instead: 2C ×4, 2D ×2, 2N ×2, 3S ×2
  - Note: 16-2ecca1239d5bf07906fd2c4a65, E

### test_subsequent_bidding_by_responder (21)

- **L604** ♠KQT8 ♥7 ♦42 ♣AJT864 (10 HCP, 4-1-2-6): SAYC **P** after 1C P 1S P 3N P → ?
  - Stops at: **3N** (call 5: 1C P 1S P → 3N); ours instead: 1N ×6, 2S ×2, 4S ×1, 2N ×1

- **L608** ♠Q82 ♥93 ♦AKJ93 ♣KJT (14 HCP, 3-2-5-3): SAYC **P** after 1C P 2N P 3N P → ?
  - Stops at: **2N** (call 3: 1C P → 2N); ours instead: 1D ×3600

- **L613** ♠98 ♥K98743 ♦K53 ♣75 (6 HCP, 2-6-3-2): SAYC **2H** after 1C P 1H P 1N P → ?
  - Stops at: **1N** (call 5: 1C P 1H P → 1N); ours instead: 1S ×5, 2H ×2, 4H ×1
  - Note: p69, h3

- **L618** ♠A543 ♥8 ♦K532 ♣JT64 (8 HCP, 4-1-4-4): SAYC **P** after 1H P 1S P 2C P → ?
  - Stops at: **2C** (call 5: 1H P 1S P → 2C); ours instead: 1N ×3, 2D ×3, 4H ×2, 3D ×1
  - Note: p70, h5

- **L629** ♠AJ4 ♥KQ6 ♦K97 ♣J642 (14 HCP, 3-3-3-4): SAYC **P** after 1C P 1D P 1N P 2D P → ?
  - Stops at: **2D** (call 7: 1C P 1D P 1N P → 2D); ours instead: P ×3, 3N ×3, 2C ×1, 2N ×1
  - Note: 9-332687aaf2252d73b90dcd5934, N

- **L634** ♠72 ♥QJ8654 ♦Q ♣KT76 (8 HCP, 2-6-1-4): SAYC **2H** after P P 1D P 1H P 1N P → ? (the first 2 passes dropped)
  - Stops at: **1N** (call 5: 1D P 1H P → 1N); ours instead: 1S ×4, 2D ×1
  - Note: deal 11132096549145279831166942029099 E

- **L646** ♠A95 ♥QJT2 ♦KQJ965 ♣— (13 HCP, 3-4-6-0): SAYC **4H** after 1C P 1D P 1H P → ?
  - Stops at: **1D** (call 3: 1C P → 1D); ours instead: 1H ×3600
  - Note: 7-5a95f6b50b3022a5f039f3729c, N

- **L649** ♠Q65 ♥AK75 ♦KJ643 ♣3 (13 HCP, 3-4-5-1): SAYC **2H** after 1C P 1D P 2C P → ?
  - Stops at: **1D** (call 3: 1C P → 1D); ours instead: 1H ×3600

- **L655** ♠65 ♥AK95 ♦AQT743 ♣3 (13 HCP, 2-4-6-1): SAYC **5D** after 1D P 1H P 1N P → ?
  - Stops at: **1N** (call 5: 1D P 1H P → 1N); ours instead: 1S ×5, 3H ×2, 2C ×1, 3C ×1
  - Note: p72, h17

- **L658** ♠JT874 ♥86 ♦KQ65 ♣96 (6 HCP, 5-2-4-2): SAYC **4H** after 1H P 1S P 3H P → ?
  - Stops at: **3H** (call 5: 1H P 1S P → 3H); ours instead: 2H ×2, 2D ×2, 3S ×1, 2N ×1
  - Note: 1-f78e3471afc69448b501e7a683, S

- **L665** ♠7 ♥KT8 ♦K74 ♣KJT432 (10 HCP, 1-3-3-6): SAYC **3C** after 1S P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1S P → 2C); ours instead: 1N ×3600
  - Note: p73, h19

- **L670** ♠65 ♥K975 ♦K3 ♣KJ643 (10 HCP, 2-4-2-5): SAYC **2N** after 1S P 2C P 2D P → ?
  - Stops at: **2C** (call 3: 1S P → 2C); ours instead: 1N ×3600
  - Note: p73, h23

- **L673** ♠964 ♥53 ♦975 ♣AKQJ2 (10 HCP, 3-2-3-5): SAYC **P** after 1H P 2C P 2H P → ?
  - Stops at: **2C** (call 3: 1H P → 2C); ours instead: 1N ×3600

- **L676** ♠J ♥J653 ♦KJT7 ♣Q974 (8 HCP, 1-4-4-4): SAYC **4H** after P 1C P 1D P 2N P 3C P 3H P → ? (the first 1 pass dropped)
  - Stops at: **1D** (call 3: 1C P → 1D); ours instead: 1H ×3600
  - Note: 4-c8e6f9057b689eeb42135cc5b0, S

- **L682** ♠K7542 ♥— ♦QJ7652 ♣A4 (10 HCP, 5-0-6-2): SAYC **P** after 1S P 2H P 2S P 3H P → ?
  - Stops at: **1S** (call 1: the opening → 1S); ours instead: 1D ×3600
  - Note: 16-4e00a6f0fe2f594696537ed88c, W

- **L685** ♠Q876 ♥5 ♦J7 ♣AQJ754 (10 HCP, 4-1-2-6): SAYC **3N** after P 1C P 1D P 1S P 3H P → ? (the first 1 pass dropped)
  - Stops at: **3H** (call 7: 1C P 1D P 1S P → 3H); ours instead: 3N ×2, 1N ×1
  - Note: 11-0f3abee58c5c40b0a5658bf971, W

- **L688** ♠K76 ♥AJ93 ♦AQ76 ♣52 (14 HCP, 3-4-4-2): SAYC **4H** after 1D P 1H P 2H P 3H P → ?
  - Stops at: **2H** (call 5: 1D P 1H P → 2H); ours instead: 3H ×10
  - Note: 12-cb1851a23e07b7a5734c8be46d, W

- **L691** ♠T953 ♥7652 ♦842 ♣87 (0 HCP, 4-4-3-2): SAYC **P** after 1C P P X 1S P → ?
  - Stops at: **1S** (call 5: 1C P P X → 1S); ours instead: 2C ×4, P ×3, 1N ×1
  - Note: 14-92bd953b430a6e7f8241de1f24, W

- **L694** ♠AJ74 ♥8 ♦QJ7532 ♣74 (8 HCP, 4-1-6-2): SAYC **1S** after P P 1C P 1D P 1H P → ? (the first 2 passes dropped)
  - Stops at: **1D** (call 3: 1C P → 1D); ours instead: 1S ×3600
  - Note: 11-d920d3698b4a43d4bcd36c9f86, S

- **L697** ♠A6 ♥QJ96 ♦QJT65 ♣A9 (14 HCP, 2-4-5-2): SAYC **3N** after P 1S X XX P 1N P → ? (the first 1 pass dropped)
  - Stops at: **P** (call 4: 1S X XX → P); ours instead: 2H ×1500, 2C ×1200
  - Note: 3-cc29236c5b15cea4114ea9fef1, E

- **L700** ♠75 ♥2 ♦AKJ82 ♣KQ843 (13 HCP, 2-1-5-5): SAYC **4S** after 1D P 1S P 2C P 3S P → ?
  - Stops at: **3S** (call 7: 1D P 1S P 2C P → 3S); ours instead: 3N ×3, 2D ×3, 2S ×2, 3C ×1
  - Note: 9-4162b0cdf4d20297dfda523e6a, N

### test_fourth_suit_forcing (19)

- **L714** ♠KQJ732 ♥A8 ♦K9 ♣T73 (13 HCP, 6-2-2-3): SAYC **3S** after 1D P 1S P 2C P 2H P 3C P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 4S ×1
  - Note: p76, h2

- **L715** ♠KQJ732 ♥A8 ♦K9 ♣T73 (13 HCP, 6-2-2-3): SAYC **3S** after 1D P 1S P 2C P 2H P 3D P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 4S ×3
  - Note: p76, h2

- **L716** ♠KQJ732 ♥A8 ♦K9 ♣T73 (13 HCP, 6-2-2-3): SAYC **4S** after 1D P 1S P 2C P 2H P 2S P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 4S ×2
  - Note: p76, h2

- **L717** ♠AJT75 ♥732 ♦Q8 ♣KT2 (10 HCP, 5-3-2-3): SAYC **3S** after 1D P 1S P 2C P 2H P 2S P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: P ×2
  - Note: p76, h3

- **L718** ♠AJT75 ♥732 ♦Q8 ♣KT2 (10 HCP, 5-3-2-3): SAYC **4C** after 1D P 1S P 2C P 2H P 3C P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: P ×3
  - Note: p76, h3

- **L719** ♠AQJ72 ♥Q8 ♦K97 ♣J73 (13 HCP, 5-2-3-3): SAYC **4S** after 1D P 1S P 2C P 2H P 2S P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 3N ×1
  - Note: p76, h4

- **L720** ♠AQJ72 ♥Q8 ♦K97 ♣J73 (13 HCP, 5-2-3-3): SAYC **3N** after 1D P 1S P 2C P 2H P 2N P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 3N ×2
  - Note: p76, h4

- **L721** ♠AQJ72 ♥Q8 ♦K97 ♣J73 (13 HCP, 5-2-3-3): SAYC **4C** after 1D P 1S P 2C P 2H P 3C P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 3N ×3
  - Note: p76, h4

- **L722** ♠AQJ72 ♥Q8 ♦K97 ♣J73 (13 HCP, 5-2-3-3): SAYC **4D** after 1D P 1S P 2C P 2H P 3D P → ?
  - Stops at: **2H** (call 7: 1D P 1S P 2C P → 2H); ours instead: 3N ×1
  - Note: p76, h4

- **L728** ♠Q732 ♥82 ♦A983 ♣932 (6 HCP, 4-2-4-3): SAYC **1S** after 1C P 1D P 1H P → ?
  - Stops at: **1D** (call 3: 1C P → 1D); ours instead: 1S ×3600

- **L731** ♠82 ♥KQ974 ♦83 ♣AK83 (12 HCP, 2-5-2-4): SAYC **2H** after 1H P 1S P 2C P 2D P → ?
  - Stops at: **2D** (call 7: 1H P 1S P 2C P → 2D); ours instead: P ×4, 3N ×2, 2N ×2, 3C ×1
  - Note: p77, h6

- **L732** ♠AK97 ♥A8 ♦742 ♣QT72 (13 HCP, 4-2-3-4): SAYC **4H** after 1H P 1S P 2C P 2D P 2H P → ?
  - Stops at: **2C** (call 5: 1H P 1S P → 2C); ours instead: 1N ×2, 2D ×2, 3H ×2, 2H ×2
  - Note: p77, h6-partner

- **L733** ♠6 ♥QJ72 ♦K7 ♣AQJ754 (13 HCP, 1-4-2-6): SAYC **3C** after 1C P 1D P 1H P 2S P → ?
  - Stops at: **2S** (call 7: 1C P 1D P 1H P → 2S); ours instead: 3N ×2, 3D ×1, 1N ×1, 2D ×1
  - Note: p77, h7

- **L734** ♠AQ ♥QJ64 ♦JT7 ♣A643 (14 HCP, 2-4-3-4): SAYC **3N** after 1C P 1D P 1H P 2S P → ?
  - Stops at: **2S** (call 7: 1C P 1D P 1H P → 2S); ours instead: 1N ×3, 3N ×1, 2N ×1
  - Note: p77, h8 -- FIXME: We have a minimum, why jump to 3N? is 2S FSF a game force?

- **L736** ♠AQ ♥QJ64 ♦JT7 ♣AK43 (17 HCP, 2-4-3-4): SAYC **3N** after 1C P 1D P 1H P 2S P → ?
  - Stops at: **1C** (call 1: the opening → 1C); ours instead: 1N ×3600
  - Note: Modified p77, h8

- **L737** ♠AQ72 ♥KJ6 ♦84 ♣K732 (13 HCP, 4-3-2-4): SAYC **2N** after 1C P 1D P 1S P 2H P → ?
  - Stops at: **2H** (call 7: 1C P 1D P 1S P → 2H); ours instead: 3N ×5, 1N ×2
  - Note: p77, h9

- **L738** ♠K5 ♥92 ♦AK972 ♣AJT6 (15 HCP, 2-2-5-4): SAYC **3N** after 1C P 1D P 1S P 2H P 2N P → ?
  - Stops at: **2H** (call 7: 1C P 1D P 1S P → 2H); ours instead: 3N ×3
  - Note: p78, h9-partner

- **L742** ♠AKQ2 ♥— ♦8432 ♣KJ632 (13 HCP, 4-0-4-5): SAYC **3D** after 1C P 1H P 1S P 2D P → ?
  - Stops at: **2D** (call 7: 1C P 1H P 1S P → 2D); ours instead: 1N ×6, 2H ×3, 3N ×1

- **L747** ♠982 ♥AK753 ♦9 ♣AT97 (11 HCP, 3-5-1-4): SAYC **2S** after 1H P 1S P 2C P 2D P → ?
  - Stops at: **2D** (call 7: 1H P 1S P 2C P → 2D); ours instead: 2H ×3, 2N ×1, 3N ×1, P ×1

### test_preemption (6)

- **L788** ♠2 ♥AQT984 ♦QT82 ♣Q9 (10 HCP, 1-6-4-2): SAYC **3D** after 2H P 2S P → ?
  - Stops at: **2H** (call 1: the opening → 2H); ours instead: 1H ×3600
  - Note: p85, h5

- **L830** ♠A ♥9732 ♦JT95 ♣KJ74 (9 HCP, 1-4-4-4): SAYC **5C** after 3C P → ?
  - Stops at: **3C** (call 1: the opening → 3C); ours instead: P ×1873, 1S ×477, 1D ×354, 1C ×311
  - Note: p88, h19

- **L835** ♠K83 ♥A2 ♦AKQT6 ♣864 (16 HCP, 3-2-5-3): SAYC **5S** after 3S P 4N P 5C P → ?
  - Stops at: **4N** (call 3: 3S P → 4N); ours instead: P ×1800
  - Note: p88, h24

- **L836** ♠K83 ♥A2 ♦AKQT6 ♣864 (16 HCP, 3-2-5-3): SAYC **6S** after 3S P 4N P 5D P → ?
  - Stops at: **4N** (call 3: 3S P → 4N); ours instead: P ×1800
  - Note: p88, h24

- **L845** ♠Q87 ♥62 ♦42 ♣AK7432 (9 HCP, 3-2-2-6): SAYC **P** after 3C P 3N P → ?
  - Stops at: **3C** (call 1: the opening → 3C); ours instead: P ×3600
  - Note: 7-ab60c6a6737408d94f47ffa520, S

- **L871** ♠QT8754 ♥K32 ♦— ♣AK92 (12 HCP, 6-3-0-4): SAYC **X** after 1S 3D 3S 5D → ?
  - Stops at: **5D** (call 4: 1S 3D 3S → 5D); ours instead: P ×3600
  - Note: 14-72898d4e2ae885bc3fd3145d1e, E

### test_strong_two_club (8)

- **L914** ♠AJ3 ♥AKQT2 ♦AK ♣K94 (24 HCP, 3-5-2-3): SAYC **6S** after 2C P 2S P 4N P 5C P → ?
  - Stops at: **4N** (call 5: 2C P 2S P → 4N); ours instead: 2N ×3
  - Note: p94, Opener

- **L915** ♠KQ652 ♥53 ♦984 ♣QJ7 (8 HCP, 5-2-3-3): SAYC **5C** after 2C P 2S P 4N P → ?
  - Stops at: **4N** (call 5: 2C P 2S P → 4N); ours instead: 2N ×6, 3N ×1, 3H ×1
  - Note: p94, Responder

- **L917** ♠A974 ♥AKQ ♦AK ♣K842 (23 HCP, 4-3-2-4): SAYC **3S** after 2C P 2D P 2N P 3C P → ?
  - Stops at: **3C** (call 7: 2C P 2D P 2N P → 3C); ours instead: 3N ×8, 6D ×1, 6S ×1, 4H ×1
  - Note: p94, Opener

- **L918** ♠KQ65 ♥72 ♦764 ♣JT65 (6 HCP, 4-2-3-4): SAYC **4S** after 2C P 2D P 2N P 3C P 3S P → ?
  - Stops at: **3C** (call 7: 2C P 2D P 2N P → 3C); ours instead: 3N ×2
  - Note: p94, Responder

- **L919** ♠AKQJT6 ♥AK4 ♦AJ3 ♣6 (22 HCP, 6-3-3-1): SAYC **3S** after 2C P 2D P 2S P 3C P → ?
  - Stops at: **2C** (call 1: the opening → 2C); ours instead: 1S ×3600
  - Note: p94, Opener, FIXME: If this isn't a self-supporting spade suit, what is?

- **L920** ♠82 ♥T863 ♦952 ♣T954 (0 HCP, 2-4-3-4): SAYC **P** after 2C P 2D P 2S P 3C P 3S P → ?
  - Stops at: **3C** (call 7: 2C P 2D P 2S P → 3C); ours instead: 3N ×3
  - Note: p94, Responder

- **L927** ♠KT ♥AK762 ♦K ♣AKQ85 (22 HCP, 2-5-1-5): SAYC **2H** after P 2C P 2D P → ? (the first 1 pass dropped)
  - Stops at: **2C** (call 1: the opening → 2C); ours instead: 1H ×3600
  - Note: 1-a9e6b542f0be44052397af31f4, E

- **L930** ♠J32 ♥9863 ♦542 ♣872 (1 HCP, 3-4-3-3): SAYC **P** after P 2C P 2D P 3D P → ? (the first 1 pass dropped)
  - Stops at: **3D** (call 5: 2C P 2D P → 3D); ours instead: 2N ×4, 3N ×3, 3C ×3, 2S ×1
  - Note: 9-e23d9177e825572cf297c028da, W

### test_overcalls (1)

- **L990** ♠KQ5 ♥KJ75 ♦Q876 ♣K7 (14 HCP, 3-4-4-2): SAYC **3H** after 1C 1H P 2C P 2H P → ?
  - Stops at: **2C** (call 4: 1C 1H P → 2C); ours instead: 2H ×6
  - Note: p101, h11, The book says to rebid 3H to show your extra values, partner has already capped at 10hcp, so seems unecessary?

### test_michaels_and_unusual_notrump (12)

- **L1010** ♠AKT95 ♥9 ♦KQ ♣AJ943 (17 HCP, 5-1-2-5): SAYC **4S** after 1H 2H P 3S P → ?
  - Stops at: **2H** (call 2: 1H → 2H); ours instead: X ×3600
  - Note: p104, h3

- **L1014** ♠5 ♥AQT86 ♦QJT876 ♣4 (9 HCP, 1-5-6-1): SAYC **3D** after 1S 2S P 3C P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600
  - Note: p104, h6

- **L1019** ♠AK865 ♥QJT43 ♦3 ♣86 (10 HCP, 5-5-1-2): SAYC **2D** after 1D P 1N → ?
  - Stops at: **1N** (call 3: 1D P → 1N); ours instead: 1S ×1200, 2D ×900, 1H ×900, 2C ×300
  - Note: p105, h9

- **L1020** ♠QJT875 ♥KJT65 ♦54 ♣— (7 HCP, 6-5-2-0): SAYC **2C** after 1C P P → ?
  - Stops at: **P** (call 3: 1C P → P); ours instead: 1D ×1500, 1H ×900, 1S ×600, 3C ×300
  - Note: p105, h10

- **L1021** ♠QJT875 ♥KJT65 ♦54 ♣— (7 HCP, 6-5-2-0): SAYC **2D** after 1D P P → ?
  - Stops at: **P** (call 3: 1D P → P); ours instead: 1H ×1200, 1S ×900, 1N ×900, 2C ×600
  - Note: p105, h10

- **L1025** ♠— ♥A4 ♦AQ43 ♣QJT9763 (13 HCP, 0-2-4-7): SAYC **4C** after 2H 3H P → ?
  - Stops at: **3H** (call 2: 2H → 3H); ours instead: P ×3600
  - Note: 11-125d5625bef1d842faa60c0cbf, E

- **L1029** ♠2 ♥KJ986 ♦93 ♣KJ984 (8 HCP, 1-5-2-5): SAYC **3C** after 1S 2S P 2N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600

- **L1030** ♠2 ♥AKJ86 ♦AKJ94 ♣Q3 (18 HCP, 1-5-5-2): SAYC **4D** after 1S 2S P 2N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: X ×3600

- **L1031** ♠AKQ72 ♥AQ ♦3 ♣K9874 (18 HCP, 5-2-1-5): SAYC **4C** after P 1H 2H P 2N P → ? (the first 1 pass dropped)
  - Stops at: **2H** (call 2: 1H → 2H); ours instead: X ×3600
  - Note: 14-0e3f5b9e514a9894a6cf10c93f, W jumps to show the maximum

- **L1057** ♠KT984 ♥QJ8752 ♦3 ♣2 (6 HCP, 5-6-1-1): SAYC **2D** after 1D P P → ?
  - Stops at: **P** (call 3: 1D P → P); ours instead: 2C ×1200, 1H ×600, 3D ×600, 1N ×600
  - Note: p107 (BOOK_ERROR: The hand only has 12 cards in the book!)

- **L1062** ♠KJ8732 ♥84 ♦A92 ♣86 (8 HCP, 6-2-3-2): SAYC **3D** after P 1C 2N P → ? (the first 1 pass dropped)
  - Stops at: **2N** (call 2: 1C → 2N); ours instead: P ×1953, 1H ×746, 1D ×414, 2H ×119
  - Note: 5-6731f54beb3ac91e29ec190931, N

- **L1063** ♠QT953 ♥Q84 ♦AT93 ♣4 (8 HCP, 5-3-4-1): SAYC **3H** after 1D 2N P → ?
  - Stops at: **2N** (call 2: 1D → 2N); ours instead: P ×2389, 1H ×483, 2C ×290, X ×120
  - Note: 3-c70feaa630589e606f7c7625d0, E

### test_responses_to_michaels (8)

- **L1068** ♠K ♥KJ986 ♦93 ♣KJ984 (11 HCP, 1-5-2-5): SAYC **3C** after 1S 2S P 2N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600
  - Note: deal 6177852048991998477340369815114, N should respond with his minor when asked.

- **L1069** ♠K ♥KJ986 ♦KJ984 ♣93 (11 HCP, 1-5-5-2): SAYC **3D** after 1S 2S P 2N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600
  - Note: modified from deal 6177852048991998477340369815114, N should respond with his minor when asked.

- **L1070** ♠2 ♥KJ986 ♦93 ♣KJ984 (8 HCP, 1-5-2-5): SAYC **P** after 1S 2S 3S 4C P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600
  - Note: This is not covered in the book, but seems reasonable.

- **L1071** ♠2 ♥KJ986 ♦KJ984 ♣93 (8 HCP, 1-5-5-2): SAYC **4D** after 1S 2S 3S 4C P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600

- **L1072** ♠2 ♥KJ986 ♦93 ♣KJ984 (8 HCP, 1-5-2-5): SAYC **5C** after 1S 2S 4S 4N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600

- **L1073** ♠2 ♥KJ986 ♦KJ984 ♣93 (8 HCP, 1-5-5-2): SAYC **5D** after 1S 2S 4S 4N P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×3600

- **L1076** ♠T763 ♥542 ♦AQ5 ♣K75 (9 HCP, 4-3-3-3): SAYC **3H** after P 1S 2S P → ? (the first 1 pass dropped)
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×2861, X ×214, 2H ×207, 2C ×127
  - Note: 11-c66f5e1c834268a144ccb69edf, S

- **L1079** ♠9 ♥53 ♦AJT9 ♣AJT952 (10 HCP, 1-2-4-6): SAYC **2N** after 1D 2D P → ?
  - Stops at: **2D** (call 2: 1D → 2D); ours instead: P ×1608, 1S ×986, 1H ×397, 2S ×244
  - Note: 12-b6feacbc53abe224151d4c3845, S

### test_overcalling_one_notrump (12)

- **L1085** ♠AQJ764 ♥3 ♦K97 ♣Q52 (12 HCP, 6-1-3-3): SAYC **2S** after 1N 2C P 2D P → ?
  - Stops at: **2C** (call 2: 1N → 2C); ours instead: 2S ×3600
  - Note: p110, h1

- **L1091** ♠852 ♥3 ♦T9 ♣AQJ7642 (7 HCP, 3-1-2-7): SAYC **P** after 1N 2C P → ?
  - Stops at: **2C** (call 2: 1N → 2C); ours instead: P ×2978, 2H ×290, 2D ×177, 3H ×62
  - Note: p111, h7

- **L1093** ♠53 ♥AQJT65 ♦T9 ♣542 (7 HCP, 2-6-2-3): SAYC **2H** after 1N 2C P → ?
  - Stops at: **P** (call 3: 1N 2C → P); ours instead: 2S ×1200, 2D ×900, 4S ×600, 3D ×300
  - Note: p111, h9

- **L1094** ♠84 ♥42 ♦AQJT73 ♣872 (7 HCP, 2-2-6-3): SAYC **P** after 1N 2D P → ?
  - Stops at: **2D** (call 2: 1N → 2D); ours instead: P ×3093, 2S ×232, 2H ×128, 2C ×84
  - Note: p112, h10

- **L1097** ♠— ♥4 ♦QJT732 ♣T76432 (3 HCP, 0-1-6-6): SAYC **2N** after 1N 2D P → ?
  - Stops at: **2D** (call 2: 1N → 2D); ours instead: P ×2523, 2S ×520, 2H ×439, 3H ×59
  - Note: p112, h13

- **L1103** ♠73 ♥KT43 ♦T62 ♣AK43 (10 HCP, 2-4-3-4): SAYC **3H** after 1N 2H P 2N P 3C P → ?
  - Stops at: **2N** (call 4: 1N 2H P → 2N); ours instead: 3H ×3
  - Note: p112, h19

- **L1104** ♠73 ♥KT43 ♦T62 ♣AK43 (10 HCP, 2-4-3-4): SAYC **3H** after 1N 2H P 2N P 3D P → ?
  - Stops at: **2N** (call 4: 1N 2H P → 2N); ours instead: 3H ×5
  - Note: p112, h19

- **L1106** ♠5 ♥AQ875 ♦T9 ♣AKJ42 (14 HCP, 1-5-2-5): SAYC **3C** after 1N 2H P 2N P → ?
  - Stops at: **2H** (call 2: 1N → 2H); ours instead: P ×3600

- **L1109** ♠T73 ♥9874 ♦J873 ♣63 (1 HCP, 3-4-4-2): SAYC **P** after 1N X 2C → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3301, 2C ×144, 2S ×76, 2H ×55
  - Note: 16-2791340b7a497786a5f38c86fc, S

- **L1110** ♠9854 ♥83 ♦J82 ♣9875 (1 HCP, 4-2-3-4): SAYC **P** after P P 1N X 2H → ? (the first 2 passes dropped)
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3257, 2H ×185, 2D ×82, 2C ×42
  - Note: 9-b1d53bdfb1a4f9384ca81714a8, E

- **L1113** ♠T9743 ♥KJ753 ♦2 ♣T9 (4 HCP, 5-5-1-2): SAYC **2H** after P P 1N X P → ? (the first 2 passes dropped)
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×2775, 2D ×540, 2C ×175, 3D ×66
  - Note: 1-8c0d7edab3c0ad9da1dc50658e, E

- **L1123** ♠KJT ♥KJ8763 ♦— ♣QT62 (10 HCP, 3-6-0-4): SAYC **2H** after 1N 2C X P P → ?
  - Stops at: **2C** (call 2: 1N → 2C); ours instead: 2H ×3600
  - Note: 16-372932667d6df870144eeda832, N

### test_doubles (20)

- **L1131** ♠KQ85 ♥A2 ♦A93 ♣KQT4 (18 HCP, 4-2-3-4): SAYC **X** after 3N → ?
  - Stops at: **3N** (call 1: the opening → 3N); ours instead: P ×2836, 1H ×171, 1D ×160, 1C ×122

- **L1135** ♠Q875 ♥863 ♦KQ4 ♣T98 (7 HCP, 4-3-3-3): SAYC **P** after 1N X P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3289, 2D ×96, 2C ×92, 2H ×82
  - Note: p116, h1

- **L1136** ♠QJ9874 ♥53 ♦872 ♣J7 (4 HCP, 6-2-3-2): SAYC **2S** after 1N X P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3114, 2C ×194, 2H ×167, 2D ×78
  - Note: p116, h2

- **L1137** ♠JT9 ♥86 ♦87 ♣JT9872 (2 HCP, 3-2-2-6): SAYC **2C** after 1N X P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3054, 2D ×187, 2H ×166, 2S ×149
  - Note: p116, h3 (Note: not stayman! RHO bid of 2C would have been stayman.)

- **L1138** ♠432 ♥Q9843 ♦5 ♣7643 (2 HCP, 3-5-1-4): SAYC **2H** after 1N X P → ?
  - Stops at: **X** (call 2: 1N → X); ours instead: P ×3094, 2D ×351, 2S ×78, 3D ×30
  - Note: p116, h4

- **L1152** ♠764 ♥A962 ♦Q5 ♣KQ76 (11 HCP, 3-4-2-4): SAYC **P** after 2S P 3D → ?
  - Stops at: **3D** (call 3: 2S P → 3D); ours instead: P ×3300
  - Note: 14-f60b50eb1e9cf2638ad14c2597, N

- **L1163** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3): SAYC **2S** after 1H X P 1N P → ?
  - Stops at: **1N** (call 4: 1H X P → 1N); ours instead: 2D ×2100, 2C ×900, 1S ×600
  - Note: p118, h11

- **L1166** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3): SAYC **2S** after 1H X 2C P 2H → ?
  - Stops at: **2C** (call 3: 1H X → 2C); ours instead: P ×1485, 2H ×1385, 1N ×184, 1S ×177
  - Note: p118, h11

- **L1167** ♠AK875 ♥8 ♦AK96 ♣A87 (18 HCP, 5-1-4-3): SAYC **2S** after 1H X 2D P P → ?
  - Stops at: **2D** (call 3: 1H X → 2D); ours instead: P ×1526, 2H ×1371, 1N ×235, 4H ×201
  - Note: p118, h11

- **L1174** ♠AK84 ♥8 ♦AK96 ♣A874 (18 HCP, 4-1-4-4): SAYC **2S** after 1H X P 2S P → ?
  - Stops at: **2S** (call 4: 1H X P → 2S); ours instead: 1S ×3000, 2D ×600

- **L1176** ♠AKQT92 ♥K ♦KQT53 ♣8 (17 HCP, 6-1-5-1): SAYC **3S** after P P 3C X P 3H P → ? (the first 2 passes dropped)
  - Stops at: **X** (call 2: 3C → X); ours instead: P ×3600
  - Note: 3-c83708b64b994a8f83ddf8e515, E

- **L1214** ♠AKQ4 ♥AQ7 ♦KQJ9 ♣98 (21 HCP, 4-3-4-2): SAYC **4S** after 2D X P 2S P → ?
  - Stops at: **2D** (call 1: the opening → 2D); ours instead: P ×3169, 1C ×202, 1D ×79, 1H ×54

- **L1215** ♠AKQ4 ♥AQ7 ♦KQJ9 ♣98 (21 HCP, 4-3-4-2): SAYC **3H** after 2H X P 3D P → ?
  - Stops at: **X** (call 2: 2H → X); ours instead: P ×3600

- **L1229** ♠QT942 ♥853 ♦72 ♣Q84 (4 HCP, 5-3-2-3): SAYC **3S** after 3D X P → ?
  - Stops at: **X** (call 2: 3D → X); ours instead: P ×1800
  - Note: forced: cheapest spade advance over a doubled preempt

- **L1230** ♠85 ♥973 ♦72 ♣KQ9842 (5 HCP, 2-3-2-6): SAYC **4C** after 3D X P → ?
  - Stops at: **X** (call 2: 3D → X); ours instead: P ×2700
  - Note: forced: no major, the club advance sits at the four level

- **L1231** ♠8 ♥QT9642 ♦853 ♣842 (2 HCP, 1-6-3-3): SAYC **4H** after 3S X P → ?
  - Stops at: **X** (call 2: 3S → X); ours instead: P ×2700
  - Note: forced: pulling with a singleton in their suit beats sitting

- **L1233** ♠KQ52 ♥AQ64 ♦2 ♣A642 (15 HCP, 4-4-1-4): SAYC **4D** after 3D X P → ?
  - Stops at: **X** (call 2: 3D → X); ours instead: P ×3600
  - Note: cuebid: 14 with both majors, partner picks the game

- **L1237** ♠KJ86 ♥K7 ♦7642 ♣A73 (11 HCP, 4-2-4-3): SAYC **2S** after 1D X 1H → ?
  - Stops at: **1H** (call 3: 1D X → 1H); ours instead: P ×3300, 2D ×300
  - Note: p120 (modified h21 to have 10-12hcp)

- **L1257** ♠A42 ♥QJ97 ♦A62 ♣963 (11 HCP, 3-4-3-3): SAYC **P** after 1H X 2N P 3H P → ?
  - Stops at: **2N** (call 3: 1H X → 2N); ours instead: XX ×3300

- **L1265** ♠6532 ♥A7 ♦— ♣T986542 (4 HCP, 4-2-0-7): SAYC **X** after 1H P 3H P 4N P 5D → ?
  - Stops at: **4N** (call 5: 1H P 3H P → 4N); ours instead: P ×1
  - Note: p124, h32

### test_negative_double (18)

- **L1290** ♠KJT865 ♥KQ65 ♦A3 ♣4 (13 HCP, 6-4-2-1): SAYC **P** after 1C 1S P P X P → ?
  - Stops at: **P** (call 3: 1C 1S → P); ours instead: X ×1200
  - Note: p130, h6

- **L1293** ♠AQ64 ♥— ♦K9864 ♣KJ52 (13 HCP, 4-0-5-4): SAYC **3H** after 1C 2H X P 2S P → ?
  - Stops at: **X** (call 3: 1C 2H → X); ours instead: 4C ×3600
  - Note: p131, h7 (cuebid)

- **L1294** ♠AQ64 ♥— ♦K9864 ♣KJ52 (13 HCP, 4-0-5-4): SAYC **3H** after 1C 2H X P 3C P → ?
  - Stops at: **X** (call 3: 1C 2H → X); ours instead: 4C ×3300
  - Note: p131, h7 (cuebid)

- **L1295** ♠AQ64 ♥— ♦K9864 ♣KJ52 (13 HCP, 4-0-5-4): SAYC **3H** after 1C 2H X P 3D P → ?
  - Stops at: **X** (call 3: 1C 2H → X); ours instead: 4C ×3600
  - Note: p131, h7 (cuebid)

- **L1296** ♠K963 ♥AQT7 ♦86 ♣KJ3 (13 HCP, 4-4-2-3): SAYC **3N** after 1D 2C X P 2D P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 3N ×1800
  - Note: p131, h8

- **L1297** ♠K963 ♥AQT7 ♦86 ♣KJ3 (13 HCP, 4-4-2-3): SAYC **4H** after 1D 2C X P 2H P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 3N ×1200
  - Note: p131, h8

- **L1298** ♠K963 ♥AQT7 ♦86 ♣KJ3 (13 HCP, 4-4-2-3): SAYC **4S** after 1D 2C X P 2S P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 3N ×1200
  - Note: p131, h8

- **L1299** ♠Q875 ♥AJ74 ♦T9 ♣KJ4 (11 HCP, 4-4-2-3): SAYC **2N** after 1D 2C X P 2D P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 2N ×1500
  - Note: p131, h9

- **L1300** ♠Q875 ♥AJ74 ♦T9 ♣KJ4 (11 HCP, 4-4-2-3): SAYC **3H** after 1D 2C X P 2H P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 2N ×1500
  - Note: p131, h9

- **L1301** ♠Q875 ♥AJ74 ♦T9 ♣KJ4 (11 HCP, 4-4-2-3): SAYC **3S** after 1D 2C X P 2S P → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: 2N ×600
  - Note: p131, h9

- **L1315** ♠KJ8 ♥Q98 ♦K63 ♣AT76 (13 HCP, 3-3-3-4): SAYC **2N** after P 1C 2S X P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 3: 1C 2S → X); ours instead: P ×2281, 4C ×258, 5C ×112, 4H ×106
  - Note: 13-3e5b4b44d80b70f05a7ce29e66, E

- **L1316** ♠Q ♥J43 ♦KJT82 ♣A973 (11 HCP, 1-3-5-4): SAYC **P** after P 1S 2H X P 2N P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 3: 1S 2H → X); ours instead: P ×1800
  - Note: deal 17874141946813701341102482461267

- **L1317** ♠Q ♥Q43 ♦KQT82 ♣A973 (13 HCP, 1-3-5-4): SAYC **3N** after P 1S 2H X P 2N P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 3: 1S 2H → X); ours instead: 3N ×2700

- **L1345** ♠Q53 ♥KJT95 ♦AQ94 ♣A (16 HCP, 3-5-4-1): SAYC **2D** after P P P 1H 1S X P → ? (the first 3 passes dropped)
  - Stops at: **X** (call 3: 1H 1S → X); ours instead: 2H ×1231, P ×1163, 1N ×455, 3H ×334
  - Note: 4-4ddd50827c9e21e4eae4881def, S needs to bid 2D in response to the negative double.

- **L1355** ♠AQT942 ♥9 ♦AQ43 ♣93 (12 HCP, 6-1-4-2): SAYC **2S** after P 1S 2C X P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 3: 1S 2C → X); ours instead: P ×1651, 2S ×1100, 3S ×289, 4S ×241
  - Note: 6-2c52fcca44f260dd251e67dae2, S

- **L1356** ♠— ♥KJ9854 ♦AT93 ♣Q43 (10 HCP, 0-6-4-3): SAYC **2H** after P 1H 1S X P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 3: 1H 1S → X); ours instead: 4H ×627, 1N ×618, P ×609, 2H ×601
  - Note: 11-7ca9ad5e49f43af1fb76214080, W

- **L1371** ♠K84 ♥— ♦AQ93 ♣KQJ754 (15 HCP, 3-0-4-6): SAYC **3D** after P P 1C 2S X P → ? (the first 2 passes dropped)
  - Stops at: **X** (call 3: 1C 2S → X); ours instead: P ×2890, 4H ×350, 3N ×174, 4C ×73
  - Note: 6-9f793fad48e7b484a64631324c, W

- **L1374** ♠2 ♥AK32 ♦AK32 ♣J432 (15 HCP, 1-4-4-4): SAYC **3S** after 1C P 1S P 2S X P → ?
  - Stops at: **X** (call 6: 1C P 1S P 2S → X); ours instead: P ×2

### test_reopening_double (7)

- **L1382** ♠87542 ♥T4 ♦643 ♣865 (0 HCP, 5-2-3-3): SAYC **2S** after 1D 2C P P X P → ?
  - Stops at: **X** (call 5: 1D 2C P P → X); ours instead: P ×5, 2D ×3, 2H ×1, 2N ×1
  - Note: p135, Partner 1

- **L1383** ♠87 ♥T4 ♦Q9863 ♣8743 (2 HCP, 2-2-5-4): SAYC **2D** after 1D 2C P P X P → ?
  - Stops at: **X** (call 5: 1D 2C P P → X); ours instead: P ×7, 2D ×2, 2S ×1, 2N ×1
  - Note: p135, Partner 2

- **L1384** ♠42 ♥Q2 ♦843 ♣AQT753 (8 HCP, 2-2-3-6): SAYC **P** after 1D 2C P P X P → ?
  - Stops at: **X** (call 5: 1D 2C P P → X); ours instead: 2H ×1, P ×1
  - Note: p135, Partner 3

- **L1387** ♠QT ♥863 ♦KJ876 ♣QJ3 (9 HCP, 2-3-5-3): SAYC **P** after P P 1S 2D P P X P → ? (the first 2 passes dropped)
  - Stops at: **X** (call 5: 1S 2D P P → X); ours instead: P ×2, 2S ×1
  - Note: p136, East

- **L1389** ♠7 ♥AKJ53 ♦KT94 ♣643 (11 HCP, 1-5-4-3): SAYC **P** after P 1S 2H P P X P → ? (the first 1 pass dropped)
  - Stops at: **2H** (call 2: 1S → 2H); ours instead: P ×3294, 2C ×145, X ×57, 1N ×46
  - Note: p137, West

- **L1393** ♠T2 ♥874 ♦AQJ74 ♣KT6 (10 HCP, 2-3-5-3): SAYC **P** after P 1S 2D P P X P → ? (the first 1 pass dropped)
  - Stops at: **2D** (call 2: 1S → 2D); ours instead: P ×3147, 2H ×208, X ×96, 1N ×68
  - Note: p138, East

- **L1397** ♠AK5 ♥A985 ♦AK954 ♣3 (18 HCP, 3-4-5-1): SAYC **P** after P 1D 1H P P X P 1S P → ? (the first 1 pass dropped)
  - Stops at: **X** (call 5: 1D 1H P P → X); ours instead: P ×10
  - Note: 6-255c53f6b385a123a7f81b1f0a, S cannot say 2H once East has mentioned hearts and should Double and then pass.

### test_balancing (8)

- **L1410** ♠9 ♥AJT872 ♦J85 ♣974 (6 HCP, 1-6-3-3): SAYC **2H** after 1S P P → ?
  - Stops at: **P** (call 3: 1S P → P); ours instead: 2D ×1200, 2S ×900, 2C ×600, 3S ×600
  - Note: p140, h1

- **L1412** ♠86 ♥JT874 ♦A74 ♣KJ8 (9 HCP, 2-5-3-3): SAYC **2H** after 1D P 2D P P → ?
  - Stops at: **P** (call 2: 1D → P); ours instead: 1H ×3600
  - Note: p140, h3

- **L1413** ♠QJ874 ♥43 ♦K74 ♣Q98 (8 HCP, 5-2-3-3): SAYC **2S** after 1H P 2H P P → ?
  - Stops at: **P** (call 2: 1H → P); ours instead: 1S ×3600
  - Note: p140, h4

- **L1421** ♠K864 ♥KJT8 ♦K4 ♣JT4 (11 HCP, 4-4-2-3): SAYC **2C** after 1S P P 1N P → ?
  - Stops at: **1N** (call 4: 1S P P → 1N); ours instead: P ×2100, X ×900, 2D ×600

- **L1431** ♠Q863 ♥65 ♦AJ76 ♣K87 (10 HCP, 4-2-4-3): SAYC **X** after 1H P P → ?
  - Stops at: **P** (call 3: 1H P → P); ours instead: 1N ×1500, 1S ×1200, 3H ×600, 2C ×300
  - Note: p142, h10

- **L1437** ♠AJ7 ♥KQ4 ♦QJT7 ♣K92 (16 HCP, 3-3-4-3): SAYC **2N** after 1H P P X P 2C P → ?
  - Stops at: **X** (call 4: 1H P P → X); ours instead: 1N ×5
  - Note: p142, h12 (continuation)

- **L1456** ♠KQ73 ♥JT4 ♦864 ♣AJ3 (11 HCP, 4-3-3-3): SAYC **2S** after 1D P P X P → ?
  - Stops at: **X** (call 4: 1D P P → X); ours instead: P ×2100, 1H ×1200, 1S ×300
  - Note: p145, h19

- **L1463** ♠Q64 ♥KT4 ♦T643 ♣AQ3 (11 HCP, 3-3-4-3): SAYC **2N** after 1D P P 1N P → ?
  - Stops at: **1N** (call 4: 1D P P → 1N); ours instead: P ×1800, 1S ×900, 2H ×300, 3H ×300

### test_slam_biding (26)

- **L1475** ♠KQ3 ♥A873 ♦QJT9 ♣KJ (16 HCP, 3-4-4-2): SAYC **6N** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: P ×1432, 2H ×814, 2C ×567, 3N ×327

- **L1477** ♠QJ73 ♥A87 ♦QJT9 ♣KQ (15 HCP, 4-3-4-2): SAYC **P** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: P ×1069, 2C ×799, 2D ×493, 2H ×488
  - Note: p156, West

- **L1486** ♠62 ♥J985 ♦JT98 ♣AKQ (11 HCP, 2-4-4-3): SAYC **P** after 1H P 3H P 5H P → ?
  - Stops at: **5H** (call 5: 1H P 3H P → 5H); ours instead: 4H ×7, P ×4
  - Note: Not good enough for slam.

- **L1488** ♠AKQ ♥KJ76432 ♦AKQ ♣— (22 HCP, 3-7-3-0): SAYC **5H** after 2C P 2N P 3H P 4H P → ?
  - Stops at: **2C** (call 1: the opening → 2C); ours instead: 1H ×3600
  - Note: Another way to bid the hand.

- **L1489** ♠62 ♥J985 ♦AK98 ♣QJT (11 HCP, 2-4-4-3): SAYC **6H** after 2C P 2N P 3H P 4H P 5H P → ?
  - Stops at: **4H** (call 7: 2C P 2N P 3H P → 4H); ours instead: 6H ×1
  - Note: Slamtastic?

- **L1492** ♠K8762 ♥AJ5 ♦AQ753 ♣— (14 HCP, 5-3-5-0): SAYC **6S** after 1S P 5N P → ?
  - Stops at: **5N** (call 3: 1S P → 5N); ours instead: 2S ×1017, 1N ×764, P ×561, 3S ×398
  - Note: p157

- **L1493** ♠QJT43 ♥— ♦— ♣AKQJT987 (13 HCP, 5-0-0-8): SAYC **P** after 1S P 5N P 6S P → ?
  - Stops at: **5N** (call 3: 1S P → 5N); ours instead: 2N ×3600
  - Note: p157

- **L1495** ♠AK8762 ♥J5 ♦AQ753 ♣— (14 HCP, 6-2-5-0): SAYC **7S** after 1S P 5N P → ?
  - Stops at: **5N** (call 3: 1S P → 5N); ours instead: 1N ×1100, 2C ×553, 2S ×525, 2H ×502

- **L1499** ♠AKT8 ♥KJ832 ♦KQ ♣Q3 (18 HCP, 4-5-2-2): SAYC **5H** after 1H P 1S P 3S P 4N P → ?
  - Stops at: **3S** (call 5: 1H P 1S P → 3S); ours instead: 4S ×12

- **L1500** ♠AKT8 ♥KJ832 ♦KQ ♣Q3 (18 HCP, 4-5-2-2): SAYC **6H** after 1H P 1S P 3S P 4N P 5H P 5N P → ?
  - Stops at: **3S** (call 5: 1H P 1S P → 3S); ours instead: 4S ×12

- **L1501** ♠KQ43 ♥3 ♦KQJ ♣QJT97 (14 HCP, 4-1-3-5): SAYC **5D** after 1C P 1S P 3S P 4N P → ?
  - Stops at: **4N** (call 7: 1C P 1S P 3S P → 4N); ours instead: 4S ×6

- **L1504** ♠AKQ ♥K2 ♦2 ♣KQJT987 (18 HCP, 3-2-1-7): SAYC **7N** after 1N P 4C P 4N P → ?
  - Stops at: **4C** (call 3: 1N P → 4C); ours instead: 6C ×3000

- **L1506** ♠KQJ3 ♥AK ♦AQJ6 ♣K84 (23 HCP, 4-2-4-3): SAYC **2N** after 2C P 2H P → ?
  - Stops at: **2H** (call 3: 2C P → 2H); ours instead: 2D ×2843, 2N ×622, 3C ×135

- **L1507** ♠2 ♥QJT9876 ♦K2 ♣QJT (9 HCP, 1-7-2-3): SAYC **4C** after 2C P 2H P 2N P → ?
  - Stops at: **2H** (call 3: 2C P → 2H); ours instead: 2D ×1500

- **L1508** ♠KQJ3 ♥AK ♦AQJ6 ♣K84 (23 HCP, 4-2-4-3): SAYC **P** after 2C P 2H P 2N P 4C P 4S P 4N P → ?
  - Stops at: **2H** (call 3: 2C P → 2H); ours instead: 2D ×2958, 2N ×524, 3C ×118

- **L1512** ♠J82 ♥Q964 ♦A62 ♣KQ4 (12 HCP, 3-4-3-3): SAYC **4D** after 1H P 3H P 4C P → ?
  - Stops at: **4C** (call 5: 1H P 3H P → 4C); ours instead: 4H ×6, P ×4

- **L1513** ♠73 ♥AK8753 ♦KQJ3 ♣A (17 HCP, 2-6-4-1): SAYC **5D** after 1H P 3H P 4C P 4D P → ?
  - Stops at: **4C** (call 5: 1H P 3H P → 4C); ours instead: 4H ×11

- **L1514** ♠J82 ♥Q964 ♦A62 ♣KQ4 (12 HCP, 3-4-3-3): SAYC **5H** after 1H P 3H P 4C P 4D P 5D P → ?
  - Stops at: **4C** (call 5: 1H P 3H P → 4C); ours instead: 4H ×6, P ×6

- **L1515** ♠AT43 ♥Q8 ♦T932 ♣987 (6 HCP, 4-2-4-3): SAYC **4D** after 1H P 1S P 3D P → ?
  - Stops at: **3D** (call 5: 1H P 1S P → 3D); ours instead: 2D ×3, 1N ×2, 3C ×2, 3H ×1

- **L1516** ♠K5 ♥AK9762 ♦AKQJ7 ♣— (20 HCP, 2-6-5-0): SAYC **4H** after 1H P 1S P 3D P 4D P → ?
  - Stops at: **3D** (call 5: 1H P 1S P → 3D); ours instead: 4H ×12

- **L1517** ♠AT43 ♥Q8 ♦T932 ♣987 (6 HCP, 4-2-4-3): SAYC **4S** after 1H P 1S P 3D P 4D P 4H P → ?
  - Stops at: **3D** (call 5: 1H P 1S P → 3D); ours instead: 2H ×4, 3H ×1, 2D ×1, 1N ×1

- **L1518** ♠K5 ♥AK9762 ♦AKQJ7 ♣— (20 HCP, 2-6-5-0): SAYC **7D** after 1H P 1S P 3D P 4D P 4H P 4S P → ?
  - Stops at: **3D** (call 5: 1H P 1S P → 3D); ours instead: 4H ×11

- **L1520** ♠Q943 ♥83 ♦K82 ♣AJ73 (10 HCP, 4-2-3-4): SAYC **4S** after 1S P 3S P 4C P → ?
  - Stops at: **4C** (call 5: 1S P 3S P → 4C); ours instead: 4S ×12

- **L1521** ♠AK876 ♥QJ5 ♦AQ753 ♣— (16 HCP, 5-3-5-0): SAYC **5D** after 1S P 3S P 4C P 4S P → ?
  - Stops at: **4C** (call 5: 1S P 3S P → 4C); ours instead: 4S ×12

- **L1522** ♠Q943 ♥83 ♦K82 ♣AJ73 (10 HCP, 4-2-3-4): SAYC **5S** after 1S P 3S P 4C P 4S P 5D P → ?
  - Stops at: **4C** (call 5: 1S P 3S P → 4C); ours instead: 4S ×10, P ×2

- **L1524** ♠A2 ♥AKQJT ♦J43 ♣A63 (19 HCP, 2-5-3-3): SAYC **5S** after 1H P 2N P 3H P 4N P → ?
  - Stops at: **3H** (call 5: 1H P 2N P → 3H); ours instead: 6H ×8
  - Note: 4N is blackwood after Jacoby2N

### test_misc_hands_from_play (68)

- **L1543** ♠QJ932 ♥A9 ♦AK9 ♣J94 (15 HCP, 5-2-3-3): SAYC **3N** after 1N P 2C P 2S P 3C P → ?
  - Stops at: **3C** (call 7: 1N P 2C P 2S P → 3C); ours instead: 2N ×5, 3N ×3, 4S ×3
  - Note: West's hand is a minimum and plays best in NT.

- **L1549** ♠J85 ♥KJ64 ♦943 ♣852 (5 HCP, 3-4-3-3): SAYC **P** after 1D 2C X → ?
  - Stops at: **X** (call 3: 1D 2C → X); ours instead: P ×3000, 4S ×300, 4D ×300

- **L1551** ♠K83 ♥J3 ♦AQ8 ♣AQ765 (16 HCP, 3-2-3-5): SAYC **P** after P P 1H 2C 3H P 4H → ? (the first 2 passes dropped)
  - Stops at: **2C** (call 2: 1H → 2C); ours instead: X ×3600
  - Note: deal 15672814881672178555734100647993, N should overcall 2C and then shut up.

- **L1554** ♠J3 ♥K832 ♦Q762 ♣A93 (10 HCP, 2-4-4-3): SAYC **P** after 1D P 1H P 1S P 2N P 3N P → ?
  - Stops at: **2N** (call 7: 1D P 1H P 1S P → 2N); ours instead: 1N ×3
  - Note: deal 13032830395998601871443699251555, N I believe N's 2NT was correct (p70)

- **L1557** ♠A4 ♥KJT86 ♦AKJ75 ♣6 (16 HCP, 2-5-5-1): SAYC **P** after 1H P 2N P 4D P 4H P → ?
  - Stops at: **4D** (call 5: 1H P 2N P → 4D); ours instead: 4H ×10
  - Note: deal 2137828841254613144319938747574, exception interpreting Jacoby 2N (south's bid is wrong, but useful as a test)

- **L1559** ♠954 ♥AJ32 ♦KT4 ♣KQ4 (13 HCP, 3-4-3-3): SAYC **3N** after P 1C P 1H P 1N P → ? (the first 1 pass dropped)
  - Stops at: **1N** (call 5: 1C P 1H P → 1N); ours instead: 1S ×5, 2C ×3, 4H ×2, 3H ×1
  - Note: deal 19769130892564304556643507165641, N needs a spade stopper to go to 2N? (south shouldn't have opened, oops!)

- **L1562** ♠4 ♥KJ532 ♦AQ95 ♣QT8 (12 HCP, 1-5-4-3): SAYC **P** after 1H P 1S 2D → ?
  - Stops at: **2D** (call 4: 1H P 1S → 2D); ours instead: P ×3600
  - Note: deal 2713109889156458295693804380142, E should pass.

- **L1563** ♠AKT87 ♥T95 ♦AT ♣432 (11 HCP, 5-3-2-3): SAYC **1S** after P P 1D P P → ? (the first 2 passes dropped)
  - Stops at: **P** (call 3: 1D P → P); ours instead: 1H ×2100, 2D ×600, 1S ×300, 3D ×300
  - Note: deal 12734075338630212034897921725930, S should overcall 1S.

- **L1572** ♠94 ♥K8754 ♦98 ♣KT76 (6 HCP, 2-5-2-4): SAYC **P** after P 1H X 3H P 4H X P → ? (the first 1 pass dropped)
  - Stops at: **3H** (call 3: 1H X → 3H); ours instead: P ×1800, 1S ×900, XX ×300, 1N ×300
  - Note: deal 8382037091299794628457966133495, N bid 4N after S's game double!

- **L1573** ♠T2 ♥QT542 ♦T ♣KQ742 (7 HCP, 2-5-1-5): SAYC **P** after P 1C P 1H P 2H P → ? (the first 1 pass dropped)
  - Stops at: **2H** (call 5: 1C P 1H P → 2H); ours instead: 1S ×6, 4H ×2, 2D ×1, 1N ×1
  - Note: deal 983851022516199954010479458001, E should mention delayed club support, but only once.

- **L1580** ♠J5 ♥AK84 ♦K92 ♣KJ52 (15 HCP, 2-4-3-4): SAYC **P** after 1D 1N P 2C P 2H P 3H P → ?
  - Stops at: **2C** (call 4: 1D 1N P → 2C); ours instead: P ×3600
  - Note: 11-14607544081589328645359823665724, NT overcall and stayman.

- **L1581** ♠A96 ♥87 ♦AKQJ94 ♣K4 (17 HCP, 3-2-6-2): SAYC **6N** after 1D P 2H P → ?
  - Stops at: **2H** (call 3: 1D P → 2H); ours instead: 1H ×1531, P ×921, 1S ×844, 1N ×169
  - Note: Misentered version of p54, h21

- **L1587** ♠72 ♥9 ♦KQ76 ♣AKQ643 (14 HCP, 2-1-4-6): SAYC **P** after P P 1C P 1S P 2C P 3C P → ? (the first 2 passes dropped)
  - Stops at: **2C** (call 5: 1C P 1S P → 2C); ours instead: 3C ×9
  - Note: deal 6377263314736776685553120514792, S

- **L1588** ♠AJ73 ♥8 ♦8652 ♣AK83 (12 HCP, 4-1-4-4): SAYC **3N** after 1D P 1S P 1N P 2N P 3S P → ?
  - Stops at: **3S** (call 9: 1D P 1S P 1N P 2N P → 3S); ours instead: P ×2, 3N ×1
  - Note: deal 1979684472506296751065025333154, N should be optimistic and place the contract in 3N

- **L1592** ♠7 ♥J9843 ♦A9 ♣J7542 (6 HCP, 1-5-2-5): SAYC **3H** after 1S 1N 2S P P X P → ?
  - Stops at: **X** (call 6: 1S 1N 2S P P → X); ours instead: P ×2
  - Note: deal 2516264305691961020389553592486, a complex auction where N/S appear to miss their game

- **L1593** ♠Q75 ♥K3 ♦T874 ♣AJ93 (10 HCP, 3-2-4-4): SAYC **P** after P 1C P 1H P 1N P 4H → ? (the first 1 pass dropped)
  - Stops at: **1N** (call 5: 1C P 1H P → 1N); ours instead: 1S ×2, 2C ×1
  - Note: deal 17957643975053861560971898729953, N should jump straight to game, knowing his partner has at least 2 hearts.

- **L1597** ♠J4 ♥QT865 ♦T96 ♣KJ3 (7 HCP, 2-5-3-3): SAYC **2D** after 1D P 1H P 2C P → ?
  - Stops at: **2C** (call 5: 1D P 1H P → 2C); ours instead: 1S ×4, 1N ×1, 2D ×1
  - Note: deal 7051096585500849502473608601267, N is assuming that by mentioning Diamonds first South has more of them.  He happens to be right.

- **L1598** ♠86 ♥743 ♦JT52 ♣Q632 (3 HCP, 2-3-4-4): SAYC **P** after 1S 2S P 2N P 3C P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×2521, 2H ×353, X ×329, 1N ×186
  - Note: deal 6177852048991998477340369815114, S should ask for North to name his Minor, planning to pass him.

- **L1599** ♠86 ♥743 ♦JT52 ♣Q632 (3 HCP, 2-3-4-4): SAYC **P** after 1S 2S P 2N P 3D P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×2316, X ×508, 1N ×339, 2C ×183
  - Note: modified from deal 6177852048991998477340369815114, S should ask for North to name his Minor, planning to pass him.

- **L1600** ♠T653 ♥864 ♦AQ ♣K654 (9 HCP, 4-3-2-4): SAYC **4H** after 2D X P 3C P 3H P → ?
  - Stops at: **X** (call 2: 2D → X); ours instead: P ×3300
  - Note: deal 13247511199031202103262541969417, N should bid game seeing 26 points and an 8-card fit.

- **L1601** ♠KQ9752 ♥KJ43 ♦T ♣85 (9 HCP, 6-4-1-2): SAYC **3H** after 1D 2S P 2N P → ?
  - Stops at: **2N** (call 4: 1D 2S P → 2N); ours instead: 3S ×2400, P ×1200
  - Note: deal 10261368563172950620196330721081, N should show his protected K of hearts as his "feature".

- **L1602** ♠AT ♥AQ9 ♦864 ♣KQJT3 (16 HCP, 2-3-3-5): SAYC **4S** after 1D 2S P 2N P 3H P → ?
  - Stops at: **2N** (call 4: 1D 2S P → 2N); ours instead: P ×10
  - Note: deal 10261368563172950620196330721081, S should bid game, seeing N has a maximum.

- **L1603** ♠AT ♥AQ9 ♦864 ♣KQJT3 (16 HCP, 2-3-3-5): SAYC **4S** after 1D 2S P 2N P 3N P → ?
  - Stops at: **2N** (call 4: 1D 2S P → 2N); ours instead: P ×6
  - Note: modified deal 10261368563172950620196330721081, S should bid game, seeing N has a maximum.

- **L1607** ♠KQJ72 ♥— ♦A732 ♣JT87 (11 HCP, 5-0-4-4): SAYC **4S** after 1D 1S P 2D P → ?
  - Stops at: **2D** (call 4: 1D 1S P → 2D); ours instead: P ×2700, 2S ×900

- **L1609** ♠T52 ♥5 ♦AQT3 ♣AQJT9 (13 HCP, 3-1-4-5): SAYC **5N** after 2S X P 3C P 3H P → ?
  - Stops at: **X** (call 2: 2S → X); ours instead: P ×3300
  - Note: deal 5046897236076953230543124332887, S shouldn't pass.  Our current behavior of 5N is better than nothing (they make 6N cold).

- **L1612** ♠KQ973 ♥K84 ♦KJ ♣KQ4 (17 HCP, 5-3-2-3): SAYC **6N** after P 1N P 2C P 2S P 5N P → ? (the first 1 pass dropped)
  - Stops at: **5N** (call 7: 1N P 2C P 2S P → 5N); ours instead: 3N ×4, 3S ×3, 4S ×3, 2N ×2
  - Note: deal c60ab53c02077a6c78df6a7497, E should accept quantitative 5N

- **L1613** ♠AQJ ♥765 ♦AQJ ♣QJT4 (17 HCP, 3-3-3-4): SAYC **6N** after 1N P 4N P → ?
  - Stops at: **4N** (call 3: 1N P → 4N); ours instead: P ×1289, 2D ×707, 2C ×691, 3N ×375
  - Note: deal a3a7019de7e087c077a99e750c, N should accept quantitative 4N

- **L1617** ♠763 ♥K6 ♦432 ♣A8763 (7 HCP, 3-2-3-5): SAYC **P** after 1S 2S P 2N P 3D P → ?
  - Stops at: **2S** (call 2: 1S → 2S); ours instead: P ×2536, 2H ×285, X ×257, 2D ×235
  - Note: 2-cd03e500ebb695a1ebc92c3765, N previously was bidding 3S as "raise response" over michaels.

- **L1621** ♠K986 ♥— ♦AQJ42 ♣A642 (14 HCP, 4-0-5-4): SAYC **3N** after 1D X 1H P 1S P 2N P → ?
  - Stops at: **2N** (call 7: 1D X 1H P 1S P → 2N); ours instead: 1N ×8, 2H ×2, 2S ×1
  - Note: 6-767cfa51c085dea3803eb1d4a6, E should be 1S to show his 4 spades

- **L1622** ♠74 ♥AK72 ♦K5 ♣JT873 (11 HCP, 2-4-2-5): SAYC **P** after 1D X 1H P 1S P 2N P 3N P → ?
  - Stops at: **1H** (call 3: 1D X → 1H); ours instead: XX ×2400
  - Note: 6-767cfa51c085dea3803eb1d4a6, W should bid 2N since 5 clubs is definitely a club stopper.

- **L1625** ♠K3 ♥9 ♦AK7432 ♣KQT8 (15 HCP, 2-1-6-4): SAYC **P** after 1D 1H 2C 4H → ?
  - Stops at: **4H** (call 4: 1D 1H 2C → 4H); ours instead: P ×1500, 2H ×900
  - Note: 10-8fe7659526cf50831bb870a387, E should not bid 7D as a DoubleJumpRebid by opener!

- **L1629** ♠82 ♥T863 ♦952 ♣T954 (0 HCP, 2-4-3-4): SAYC **P** after 2C P 2D P 2S P 3C P P → ?
  - Stops at: **3C** (call 7: 2C P 2D P 2S P → 3C); ours instead: 3N ×1
  - Note: Turbo-pass the whole way down.

- **L1631** ♠96 ♥AT985 ♦532 ♣AQ8 (10 HCP, 2-5-3-3): SAYC **3N** after 1S P 2H P 3D P → ?
  - Stops at: **2H** (call 3: 1S P → 2H); ours instead: 1N ×3600
  - Note: N has a club stopper and should just bid 3N

- **L1632** ♠Q6 ♥AT9852 ♦A3 ♣876 (10 HCP, 2-6-2-3): SAYC **3H** after 1S P 2H P 3D P → ?
  - Stops at: **2H** (call 3: 1S P → 2H); ours instead: 1N ×3600
  - Note: No club stopper, but 6 hearts warrants a rebid.

- **L1633** ♠Q6 ♥AT985 ♦A32 ♣876 (10 HCP, 2-5-3-3): SAYC **3N** after 1S P 2H P 3D P → ?
  - Stops at: **2H** (call 3: 1S P → 2H); ours instead: 1N ×3600
  - Note: Despite having no club stopper, 3N is the best option?

- **L1634** ♠J ♥7652 ♦KQ7 ♣AQ852 (12 HCP, 1-4-3-5): SAYC **P** after P 1C 1H 1S P 1N P 2S P → ? (the first 1 pass dropped)
  - Stops at: **1N** (call 5: 1C 1H 1S P → 1N); ours instead: 2C ×11
  - Note: 14-b658499f5bc29bea047f047383, South's call is hard here.  He has no Heart stopper, but 2C would show 6-clubs,  He just hopes 1N won't go too badly.

- **L1637** ♠J98 ♥KT2 ♦2 ♣AKQJT4 (14 HCP, 3-3-1-6): SAYC **5C** after P 1D 2S 3C P 3D P → ? (the first 1 pass dropped)
  - Stops at: **3C** (call 3: 1D 2S → 3C); ours instead: 5C ×2100
  - Note: 6-d1f7000aa6b6639e51496f833f, N needs to mention his clubs, even at the 3 level, then could bid 5C offering a game choice?

- **L1638** ♠74 ♥A74 ♦AQ986543 ♣— (10 HCP, 2-3-8-0): SAYC **3D** after P 1D 2S 3C P → ? (the first 1 pass dropped)
  - Stops at: **3C** (call 3: 1D 2S → 3C); ours instead: P ×1911, 3N ×1057, 2N ×227, 5C ×153
  - Note: 6-d1f7000aa6b6639e51496f833f, S is forced to bid and should use his 3D minimum rebid.

- **L1641** ♠J7 ♥T9432 ♦AQ84 ♣J2 (8 HCP, 2-5-4-2): SAYC **2N** after P P 1C 1N P 2D P 2H P → ? (the first 2 passes dropped)
  - Stops at: **2D** (call 4: 1C 1N P → 2D); ours instead: P ×11
  - Note: 6-bc55e0d60e426ab7e8704c97bc, S should invite to game with 2N.

- **L1644** ♠5 ♥QJ9 ♦543 ♣AK7432 (10 HCP, 1-3-3-6): SAYC **X** after 1S 2C 2S P P → ?
  - Stops at: **2C** (call 2: 1S → 2C); ours instead: P ×3600
  - Note: 16-014994301ed667fa883de39deb, N should balancing double to protect his partner.

- **L1647** ♠Q ♥KJT6 ♦KJ73 ♣KT54 (13 HCP, 1-4-4-4): SAYC **2H** after 1C 2C P → ?
  - Stops at: **2C** (call 2: 1C → 2C); ours instead: P ×2666, 1S ×534, 1D ×134, 2S ×127
  - Note: 8-7a03b6d95bd9b30b1a605c43e3, S should pick a major.  Unclear if this should be 2H or 3H.

- **L1649** ♠Q63 ♥T972 ♦A ♣AK742 (13 HCP, 3-4-1-5): SAYC **4S** after 1C P 1S P 1N P 3S P → ?
  - Stops at: **1N** (call 5: 1C P 1S P → 1N); ours instead: 2C ×10
  - Note: 15-8b6d469cdfcd684e68f7867020, S should rebid with 1N, having no better bid.

- **L1652** ♠KJ93 ♥T ♦K8 ♣AKQ852 (16 HCP, 4-1-2-6): SAYC **4S** after 1S P 2N P 3H P → ?
  - Stops at: **3H** (call 5: 1S P 2N P → 3H); ours instead: 4S ×10
  - Note: 15-14d3b03b685a1ff7937625e222, N should bid Jacoby2N and consider slam (they make 6S).

- **L1653** ♠963 ♥AKQ74 ♦KJ7 ♣J5 (14 HCP, 3-5-3-2): SAYC **4H** after 1H X 2N P → ?
  - Stops at: **2N** (call 3: 1H X → 2N); ours instead: P ×1433, 2H ×1297, XX ×296, 1S ×219
  - Note: 13-f8b7c66e93521b3cab0114539e, N should jump to game after Jordan2N.

- **L1654** ♠Q97 ♥K85 ♦J965 ♣AT8 (10 HCP, 3-3-4-3): SAYC **3H** after 1D 2N P → ?
  - Stops at: **2N** (call 2: 1D → 2N); ours instead: P ×2540, 1S ×393, 1H ×301, X ×120
  - Note: 2-9ba21f160f1157893a8bf532c7, N should chose hearts over clubs, assuming 5 in each.

- **L1657** ♠K74 ♥32 ♦AT82 ♣AQ72 (13 HCP, 3-2-4-4): SAYC **P** after P 1D P 1S P 2C P 2D P → ? (the first 1 pass dropped)
  - Stops at: **2C** (call 5: 1D P 1S P → 2C); ours instead: 1N ×10
  - Note: 13-681ac45cad9ed503e22f1f7c86, E doesn't have enough strength to show delayed support after partner sign-off.

- **L1663** ♠965 ♥7 ♦975 ♣AKT964 (7 HCP, 3-1-3-6): SAYC **5D** after 2C P 3C P 4N P → ?
  - Stops at: **3C** (call 3: 2C P → 3C); ours instead: 2D ×2400
  - Note: 11-d1181429212aeffcddeb50d1ba, N cannot pass blackwood.

- **L1667** ♠KT7542 ♥K6 ♦9 ♣KJ64 (10 HCP, 6-2-1-4): SAYC **P** after 1S P 2C P 3C P 3S P 4S P → ?
  - Stops at: **2C** (call 3: 1S P → 2C); ours instead: 2N ×3600
  - Note: 10-acd53782a0e0994e20b37ddb5d, W shouldn't bid 5C over partner's 4S.

- **L1668** ♠Q4 ♥5 ♦AJT9762 ♣AQ7 (13 HCP, 2-1-7-3): SAYC **P** after P 1H P 2D P 2H P 3D P 3N P → ? (the first 1 pass dropped)
  - Stops at: **3D** (call 7: 1H P 2D P 2H P → 3D); ours instead: 5D ×8
  - Note: 8-fd63c9a069ab206373306d5f64, S should rebid his diamonds at the 3 level, lacking anything better to do.

- **L1669** ♠KT76 ♥J94 ♦Q8 ♣QT62 (8 HCP, 4-3-2-4): SAYC **3H** after P P P 1H P 2H P 3D P → ? (the first 3 passes dropped)
  - Stops at: **3D** (call 5: 1H P 2H P → 3D); ours instead: P ×4, 3H ×3, 4H ×3
  - Note: 12-351b317a7c78e636489b742ce2, N should retreat to 3H being one point short of game.

- **L1672** ♠AJT53 ♥Q8 ♦AK4 ♣982 (14 HCP, 5-2-3-3): SAYC **P** after P P 1S 1N P 2D → ? (the first 2 passes dropped)
  - Stops at: **2D** (call 4: 1S 1N P → 2D); ours instead: P ×3600
  - Note: 1-957a7f12330ca57485bd883eb2, S should not rebid his spades.

- **L1673** ♠2 ♥JT6432 ♦2 ♣T6543 (1 HCP, 1-6-1-5): SAYC **P** after P P 1S 1N P 2D 2S P P → ? (the first 2 passes dropped)
  - Stops at: **2D** (call 4: 1S 1N P → 2D); ours instead: P ×4
  - Note: 1-957a7f12330ca57485bd883eb2, E should just pass if partner fails to accept the transfer.

- **L1674** ♠K85 ♥Q96532 ♦A74 ♣6 (9 HCP, 3-6-3-1): SAYC **4H** after P P 1S 1N P 2D P 3D P → ? (the first 2 passes dropped)
  - Stops at: **2D** (call 4: 1S 1N P → 2D); ours instead: P ×5
  - Note: 12-6f1de5b8e3ea40424a3b634771, N should do something reasonable, even if partner doesn't accept our transfer.

- **L1675** ♠96 ♥J5 ♦J7652 ♣AT62 (6 HCP, 2-2-5-4): SAYC **3D** after 1S X 2S P P X P → ?
  - Stops at: **X** (call 6: 1S X 2S P P → X); ours instead: P ×2
  - Note: 6-351a160a02f2b98ffcbb747165, N should recognize partner's second double as takeout and bid.

- **L1676** ♠Q8654 ♥Q74 ♦KJ7 ♣T8 (8 HCP, 5-3-3-2): SAYC **2S** after P P P 1D P 2C P 2D P P X P → ? (the first 3 passes dropped)
  - Stops at: **P** (call 7: 1D P 2C P 2D P → P); ours instead: 3N ×2
  - Note: 9-a7523e7fa171372ce91e40858e, N needs to recognize this double as for takeout.

- **L1678** ♠KJ7 ♥5 ♦AK98765 ♣A5 (15 HCP, 3-1-7-2): SAYC **3S** after P 1D P 1S P 2D P 2N P → ? (the first 1 pass dropped)
  - Stops at: **2D** (call 5: 1D P 1S P → 2D); ours instead: 3N ×8
  - Note: 2-d2534c9caa9da7e35f130580bb, S should give delayed support for spades.

- **L1679** ♠5 ♥A82 ♦AKJ53 ♣AQ72 (18 HCP, 1-3-5-4): SAYC **P** after P 1D 1S 1N P 2C P 2D P → ? (the first 1 pass dropped)
  - Stops at: **2C** (call 5: 1D 1S 1N P → 2C); ours instead: 3C ×8
  - Note: 16-3fcad21139a1019d3eb3a35e59, N should know how to pass.

- **L1680** ♠QJ7 ♥J743 ♦QT5 ♣A54 (10 HCP, 3-4-3-3): SAYC **P** after P P 1N P 2C P 2S P 2N P 3N P → ? (the first 2 passes dropped)
  - Stops at: **2N** (call 7: 1N P 2C P 2S P → 2N); ours instead: 3N ×4
  - Note: 19-5ac1f4b495ee32b6d2f01d93a0, S should just pass, slam is remote.

- **L1681** ♠JT964 ♥T5 ♦AQ972 ♣J (8 HCP, 5-2-5-1): SAYC **P** after 1H 2H 3C 4S P → ?
  - Stops at: **2H** (call 2: 1H → 2H); ours instead: 1S ×3600
  - Note: 6-f34c2fec19b6e76d19d4220a85, S should pass after partner jumps to 4S.

- **L1682** ♠AKJ9 ♥Q2 ♦KQ732 ♣83 (15 HCP, 4-2-5-2): SAYC **2D** after P 1C 1D P P 1H 1S P P X → ? (the first 1 pass dropped)
  - Stops at: **1H** (call 5: 1C 1D P P → 1H); ours instead: P ×5, 2C ×1
  - Note: 9-2d0b506bd9f29b0d71b735388a, S should be able to bid after making a previously invalid bid?

- **L1683** ♠K872 ♥QT95 ♦932 ♣94 (5 HCP, 4-4-3-2): SAYC **P** after 2C P P → ?
  - Stops at: **P** (call 3: 2C P → P); ours instead: 2D ×2400, 2N ×300
  - Note: 9-9c67513c92c605b9bcc391faac, If south fails to respond to partner's artificial club, just leave them there.

- **L1685** ♠K865 ♥AQ ♦AKQT63 ♣9 (18 HCP, 4-2-6-1): SAYC **X** after 2H X 4H P P → ?
  - Stops at: **X** (call 2: 2H → X); ours instead: P ×3600
  - Note: 6-c11e74c92722addf159bca23d8, S can't bid game w/o his partner, but he can double for penalties.

- **L1686** ♠986 ♥Q6 ♦K8752 ♣875 (5 HCP, 3-2-5-3): SAYC **P** after 1C X P 1D 1S 2N P → ?
  - Stops at: **1S** (call 5: 1C X P 1D → 1S); ours instead: P ×5, 2C ×3
  - Note: 7-e916fad3458f72c42078e9942f, E should continue on to game.

- **L1687** ♠86 ♥J6 ♦T73 ♣AJ6532 (6 HCP, 2-2-3-6): SAYC **3D** after 1C 2N P → ?
  - Stops at: **2N** (call 2: 1C → 2N); ours instead: P ×1571, 1S ×630, 1H ×520, 1D ×330
  - Note: 16-a2b5ef987820733902df5e654c, S should prefer 3D as it is a better fit.

- **L1691** ♠AKQ ♥T ♦942 ♣J98652 (10 HCP, 3-1-3-6): SAYC **2S** after P 1D 2D P → ? (the first 1 pass dropped)
  - Stops at: **2D** (call 2: 1D → 2D); ours instead: P ×2203, 1H ×722, 2H ×250, 1S ×219
  - Note: 14-61451c9daa40eae3f7202ff2d5, E should pick spades.

- **L1693** ♠AQ2 ♥AKQ65 ♦962 ♣Q5 (17 HCP, 3-5-3-2): SAYC **4S** after 1N P 2H P 2S P 2N P → ?
  - Stops at: **2N** (call 7: 1N P 2H P 2S P → 2N); ours instead: P ×7, 3S ×2, 4S ×2, 3N ×1
  - Note: 13-58e7e18d893db7c3670069eac4, N should prefer 4S over 3N.

- **L1696** ♠QJ63 ♥QJ ♦AT6 ♣AQ73 (16 HCP, 4-2-3-4): SAYC **P** after 1H P 2H X P 3C P → ?
  - Stops at: **X** (call 4: 1H P 2H → X); ours instead: P ×3
  - Note: 11-93d3c46a1398dc2bb16a41cf5e, E passes after his takeout double, showing < 17 hcp.

- **L1697** ♠A643 ♥8632 ♦54 ♣K83 (7 HCP, 4-4-2-3): SAYC **3C** after 1S P 2H X P → ?
  - Stops at: **X** (call 4: 1S P 2H → X); ours instead: P ×3300, 4D ×300
  - Note: Responding to a two-suited takeout double, have to pick the lesser of evils.

### test_balancing_cappelletti (1)

- **L1717** ♠432 ♥976 ♦943 ♣8765 (0 HCP, 3-3-3-4): SAYC **2D** after 1N P P 2C P → ?
  - Stops at: **2C** (call 4: 1N P P → 2C); ours instead: P ×3600
  - Note: advancer relays to hear the suit

### test_passout_double_after_notrump_auction (2)

- **L1726** ♠KJ4 ♥AQ7 ♦Q54 ♣T954 (12 HCP, 3-3-3-4): SAYC **2N** after 1N P 2H P 2S P P X P → ?
  - Stops at: **X** (call 8: 1N P 2H P 2S P P → X); ours instead: P ×11
  - Note: balanced 11-12 with their suit stopped

- **L1727** ♠T54 ♥KJ54 ♦K54 ♣A54 (11 HCP, 3-4-3-3): SAYC **3H** after 1N P 2H P 2S P P X P → ?
  - Stops at: **X** (call 8: 1N P 2H P 2S P P → X); ours instead: P ×6
  - Note: 11 with 4 hearts: 3H, not 4H

### test_sayc_gaps (11)

- **L1743** ♠4 ♥QT873 ♦852 ♣9753 (2 HCP, 1-5-3-4): SAYC **2D** after 1C 1D X P 2C X P → ?
  - Stops at: **2C** (call 5: 1C 1D X P → 2C); ours instead: 1S ×1

- **L1749** ♠AQ752 ♥82 ♦AJ3 ♣T32 (11 HCP, 5-2-3-3): SAYC **2S** after 1H 1S P 2H P → ?
  - Stops at: **2H** (call 4: 1H 1S P → 2H); ours instead: 2S ×2100, P ×1500
  - Note: minimum: retreat

- **L1750** ♠87 ♥Q98 ♦75 ♣AKT965 (9 HCP, 2-3-2-6): SAYC **4C** after 1D 2C 2D 3D P → ?
  - Stops at: **2C** (call 2: 1D → 2C); ours instead: P ×3600
  - Note: minimum: retreat over the three-level cuebid

- **L1751** ♠AQJ752 ♥8 ♦A93 ♣KQ4 (16 HCP, 6-1-3-3): SAYC **4S** after 1H 1S P 2H P → ?
  - Stops at: **2H** (call 4: 1H 1S P → 2H); ours instead: 2S ×2100, P ×1500
  - Note: maximum: game opposite the promised eleven

- **L1752** ♠KQ75 ♥82 ♦AJ73 ♣T32 (10 HCP, 4-2-4-3): SAYC **P** after 1H 2C P 2H P 3C P → ?
  - Stops at: **2H** (call 4: 1H 2C P → 2H); ours instead: 3C ×6
  - Note: advancer passes the retreat with a bare limit raise (no five-card major, so the cuebid is the only limit raise)

- **L1756** ♠— ♥987432 ♦A9432 ♣KJ (8 HCP, 0-6-5-2): SAYC **5D** after P 1C 1D 1S 2C 3C 4D P → ? (the first 1 pass dropped)
  - Stops at: **2C** (call 4: 1C 1D 1S → 2C); ours instead: 2D ×9
  - Note: 8 hcp but a void: 13 support opposite the jump's 15

- **L1757** ♠J932 ♥AT94 ♦QJ8 ♣K8 (11 HCP, 4-4-3-2): SAYC **P** after P 1C 1D 1S 2C 3C 4D P → ? (the first 1 pass dropped)
  - Stops at: **2C** (call 4: 1C 1D 1S → 2C); ours instead: 2D ×2
  - Note: the bare limit raise still passes

- **L1758** ♠AQ62 ♥6 ♦KQT875 ♣A3 (15 HCP, 4-1-6-2): SAYC **3N** after 1C 1D 1S 2C 3C → ?
  - Stops at: **2C** (call 4: 1C 1D 1S → 2C); ours instead: P ×2700, 2D ×900
  - Note: 19 opposite eleven is a game; both their suits stopped: 3N over 5D

- **L1759** ♠KQ62 ♥6 ♦KJT875 ♣A3 (13 HCP, 4-1-6-2): SAYC **5D** after 1C 1D 1S 2C 3C → ?
  - Stops at: **2C** (call 4: 1C 1D 1S → 2C); ours instead: P ×2700, 2D ×900
  - Note: 17 opposite eleven: the table's 28, the minor game itself

- **L1760** ♠KJ62 ♥6 ♦KJT875 ♣A3 (12 HCP, 4-1-6-2): SAYC **4D** after 1C 1D 1S 2C 3C → ?
  - Stops at: **2C** (call 4: 1C 1D 1S → 2C); ours instead: P ×1800, 2D ×1800
  - Note: 15: the extras jump, short of game

- **L1765** ♠AQT ♥J987654 ♦KJ ♣3 (11 HCP, 3-7-2-1): SAYC **P** after 1S P 2H P 4H P → ?
  - Stops at: **4H** (call 5: 1S P 2H P → 4H); ours instead: 2S ×9, 3H ×3

## 3. Topics where our bot agrees

- `test_open_one_nt`: 7 of 7
- `test_three_nt_open`: 2 of 4
- `test_open_two_nt`: 1 of 1
- `test_minimum_stayman`: 8 of 11
- `test_3c_stayman`: 2 of 4
- `test_jacoby_transfers`: 6 of 23
- `test_invitational_two_nt_over_one_nt`: 3 of 4
- `test_rule_of_twenty_open`: 15 of 17
- `test_third_and_fourth_seat_opens`: 4 of 6
- `test_minimum_response_to_one_of_a_major`: 7 of 9
- `test_invitational_response_to_one_of_a_major`: 4 of 5
- `test_game_forcing_resonse_to_one_of_a_major`: 3 of 4
- `test_jacoby_two_nt_response_to_one_of_a_major`: 4 of 15
- `test_minimum_response_to_one_of_a_minor`: 10 of 14
- `test_invitational_response_to_one_of_a_minor`: 5 of 10
- `test_game_forcing_response_to_one_of_a_minor`: 7 of 14
- `test_minimum_rebid_by_opener`: 8 of 12
- `test_invitational_rebid_by_opener`: 7 of 15
- `test_game_forcing_rebid_by_opener`: 6 of 13
- `test_opener_rebid_after_a_limit_raise`: 6 of 11
- `test_reverses`: 2 of 18
- `test_subsequent_bidding_by_responder`: 11 of 47
- `test_fourth_suit_forcing`: 2 of 23
- `test_preemption`: 35 of 80
- `test_preemptive_overcalls`: 9 of 10
- `test_strong_two_club`: 7 of 21
- `test_overcalls`: 21 of 36
- `test_michaels_and_unusual_notrump`: 10 of 43
- `test_overcalling_one_notrump`: 4 of 28
- `test_doubles`: 14 of 80
- `test_negative_double`: 25 of 57
- `test_balancing`: 10 of 31
- `test_slam_biding`: 2 of 36
- `test_misc_hands_from_play`: 63 of 167
- `test_balancing_cappelletti`: 2 of 6
- `test_passout_double_after_notrump_auction`: 1 of 4

## 4. How this was made

- Our bot always deals as South and South always opens, so when the test's auction starts with
  passes, those passes are dropped and the first bidder is treated as the dealer.
- The test hand is put in its seat; the other three hands are dealt at random, one seat at a
  time, until our bot (`bidAuction` in `js/auction.js`) bids the test's auction. Our bot judges
  partner only by the auction, so its call with the test hand is then the same for any such deal.
- Vulnerability is ignored: our bot doesn't use it.
- East-West use our bot's competitive rules (section 8.2 of `docs/bot-rules.md`), which are much
  narrower than North-South's, so many competitive auctions can't be reached.
- To run it again: `python -I tools/sayc/run.py` then `python -I tools/sayc/report.py`.
