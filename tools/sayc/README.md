# SAYC test hands

Compares our bot's bidding with the SAYC test hands of
[saycbridge/yarborough](https://github.com/saycbridge/yarborough) (`src/engine/harness/sayc_data.ts`,
copied here as `sayc_data.ts`; © 2013 The SAYCBridge Authors, BSD license: `LICENSE-SAYCBridge.txt`).
Nothing here is part of the website.

1. `python -I tools/sayc/extract.py` turns `sayc_data.ts` into `cases.json` and `cases.js`.
2. `python -I tools/sayc/run.py [retries]` bids every case with our bot (`run.html` and `run.js` in
   headless Chrome) and saves `results.json` after each pass. It resumes from `results.json`;
   delete it to start over (needed after any change to the bidding rules).
3. `python -I tools/sayc/report.py` writes `docs/sayc-differences.md`.
