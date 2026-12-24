# Bridge Trainer

A small, dependency-free web app for learning contract bridge.

Open `index.html` in a browser. There is no build step or server.

The app is available in **English and Hebrew**. Use the switch in the header; Hebrew uses a right-to-left layout. The choice is remembered, and links can carry it as `?lang=he`.

## Sections

- **Learn**: seventeen short lessons covering tricks, trumps, the auction, scoring, declarer and dummy, point counting, opening bids, responses, opener's and responder's rebids, overcalls, SAYC conventions, declarer play, defense, slam bidding and advanced techniques.
- **Count Points**: count the high-card points in a random hand and see the breakdown.
- **Opening Bids**: choose an opening bid (simplified Standard American) and get an explanation.
- **Responding**: partner opens one of a suit; choose your response with a 0–12 HCP hand and get an explanation.
- **Opener's Rebid**: you opened and partner responded; choose your second bid and get an explanation.
- **Responder's Rebid**: partner opened, you responded and partner rebid; choose your second bid and get an explanation.
- **Overcalls**: an opponent opens; choose between passing, an overcall, a weak jump overcall, 1NT or a takeout double.
- **Conventions**: practice the common SAYC conventions (Stayman, Jacoby transfers, Jacoby 2NT, Blackwood, Gerber, Michaels, Unusual 2NT, negative doubles and responses to 2♣), one at a time or mixed.
- **Declarer Play**: basic card-play technique (developing suits, ruffing losers in the short hand, and five kinds of finesse), with an explanation and puzzles for each.
- **Defense**: an opening-lead drill (pick the textbook lead against a suit or no-trump contract), and a link to defend a full hand.
- **Advanced**: squeezes and endplays. Each has an explanation and hand-built puzzles in which you play North-South against perfect (double-dummy) defense.
- **Play a Hand**: either declare as South (playing dummy's cards too) against computer defenders, or defend as West with a computer partner against a computer declarer. It includes hints, replaying the same deal, and non-vulnerable scoring.

## Your own practice hands

The Count Points, Opening Bids, Responding, Opener's Rebid, Responder's Rebid, Overcalls and opening-lead drills can use your own hands, answers and explanations instead of random deals:

1. Write the hands in the matching file in [`practice/`](practice/). Each file explains the format at the top and has examples you can uncomment.
2. Run `python tools/import_practice.py` from the project folder. It checks every hand (13 cards, no duplicates, a legal auction and answer) and writes `js/practice-data.js`. If anything is wrong, it lists each problem with its file and line and writes nothing.
3. Open `index.html` to try them, then commit and push.

A drill with hands in its file shows only those hands, in your order, and starts again after the last one. A drill whose file has no hands keeps its random deals.

## Updates reach open pages

Every commit that changes the app gets a new version stamp (`tools/stamp_version.py`, run by the git hook in `.githooks/`). The stamp goes into `version.json`, the `app-version` meta tag and a `?v=` on every script and stylesheet link. An open page checks `version.json` when it loads and whenever you return to the tab, and offers to reload when a newer version is published.

After cloning, enable the hook once with `git config core.hooksPath .githooks`.

## Preview: diagram-style puzzles

[`mockup.html`](mockup.html) shows the card-play puzzles in a hand-diagram style (text hands, trick chips, step back/forward, trick counters and trick slots that show tricks won, still possible, or lost through a mistake). It's a separate page for comparison and doesn't change the main app. Open a specific puzzle with `mockup.html?p=12`.

## Code layout

| File | Purpose |
| --- | --- |
| `practice/*.txt`, `tools/import_practice.py`, `js/practice-data.js` | Your own practice hands: the text files, the importer, and the data it generates |
| `js/sound.js` | Card-play sound (generated in the browser) and the sound on/off button |
| `js/i18n.js` | Language selection; `L(english, hebrew)` picks the text for the current language |
| `js/cards.js` | Deck, dealing, HCP/shape evaluation, card rendering |
| `js/learn.js` | Lesson content and the lesson viewer |
| `js/trainers.js` | Point-count drill, bidding rules (`openingBid`, `responseBid`, `rebidBid`, `responderRebid`), bidding drills |
| `js/overcalls.js` | Overcall and takeout-double rules (`overcallBid`) and the overcall drill |
| `js/conventions.js` | SAYC convention rules and the conventions drill |
| `js/defense.js` | Opening-lead rules (`openingLead`) and the opening-lead drill |
| `js/play.js` | Contract selection, play rules, declare/defend modes, computer play, scoring |
| `js/advanced.js` | Double-dummy solver, the reusable card-play puzzle player, and the squeeze and endplay puzzles |
| `js/declarer.js` | Declarer-play puzzles: developing suits, ruffing losers, finesses |
| `mockup.html`, `js/mockup.js`, `css/mockup.css` | The diagram-style preview page |
| `js/main.js` | Tab navigation (`#learn`, `#hcp`, `#opening`, `#responding`, `#rebid`, `#rrebid`, `#overcalls`, `#conventions`, `#declarer`, `#defense`, `#advanced`, `#play`) |
| `css/style.css` | Styles, with light and dark themes |
