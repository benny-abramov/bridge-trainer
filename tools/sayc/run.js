// For each SAYC test hand: put the hand in its seat, deal the other three hands at random (one
// seat at a time), and keep the first deal where our bot bids the test's auction so far. Then
// our bot's next call is its answer for the test hand. Each call depends only on the caller's own
// hand and the auction, so one matching deal is enough.
(function () {
  const Q = new URLSearchParams(location.search);
  const PER_SEAT = Number(Q.get('seat')) || 300; // random hands tried for one seat before starting over
  const RESTARTS = Number(Q.get('restarts')) || 12;

  const toCards = spec => { // clubs.diamonds.hearts.spades
    const [C, D, H, S] = spec.split('.');
    return parseHand(`S:${S} H:${H} D:${D} C:${C}`);
  };
  const key = c => c.suit + c.rank;
  const strip = html => String(html || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

  function solve(c) {
    let hist = c.history.trim() ? c.history.trim().split(/\s+/) : [];
    let lead = 0;
    while (lead < hist.length && hist[lead] === 'P') lead++;
    hist = hist.slice(lead); // our bot's dealer (South) always opens, so leading passes are dropped
    const k = hist.length, subject = (2 + k) % 4;
    const mine = toCards(c.hand);
    if (mine.length !== 13) return { status: 'bad-hand', lead };
    const rest = makeDeck().filter(x => !mine.some(m => key(m) === key(x)));
    const matches = (calls, n) => calls && calls.length >= n && hist.slice(0, n).every((h, i) => calls[i].call === h);
    let best = { depth: -1, got: {} };
    const note = (calls, n) => { // how far this deal followed the test auction
      let d = 0;
      while (d < n && calls && calls.length > d && calls[d].call === hist[d]) d++;
      if (d > best.depth) best = { depth: d, got: {} };
      if (d === best.depth && d < n) {
        const g = !calls ? 'P' : calls.length > d ? calls[d].call : '(auction over)';
        best.got[g] = (best.got[g] || 0) + 1;
      }
    };
    let runs = 0;
    const run = hands => { runs++; return bidAuction(hands, { anyDeclarer: true })?.calls ?? null; };
    for (let r = 0; r < RESTARTS; r++) {
      const hands = [null, null, null, null];
      hands[subject] = mine;
      let ok = true;
      for (let i = 0; i < 4; i++) {
        const seat = (2 + i) % 4;
        if (seat === subject) continue;
        let found = false;
        for (let t = 0; t < PER_SEAT; t++) {
          const used = new Set(hands.filter(Boolean).flat().map(key));
          const deck = shuffle(rest.filter(x => !used.has(key(x))));
          const trial = hands.slice();
          trial[seat] = sortHand(deck.slice(0, 13));
          let p = 13;
          for (let s = 0; s < 4; s++) if (!trial[s]) { trial[s] = sortHand(deck.slice(p, p + 13)); p += 13; }
          const calls = run(trial);
          // Only this seat's first call (and those before it) can be checked now.
          if (i >= k || matches(calls, i + 1)) {
            if (matches(calls, k)) return finish(calls, k, lead, runs);
            hands[seat] = trial[seat];
            found = true;
            break;
          }
          note(calls, i + 1);
        }
        if (!found) { ok = false; break; }
      }
      if (!ok) continue;
      const calls = run(hands.map(h => h));
      if (matches(calls, k)) return finish(calls, k, lead, runs);
      note(calls, k);
    }
    // When the test hand's own seat is the one left to fill (k === 0), the loop above never runs.
    if (k === 0) {
      const hands = [null, null, null, null];
      hands[subject] = mine;
      const deck = shuffle(rest.slice());
      for (let s = 0, p = 0; s < 4; s++) if (!hands[s]) { hands[s] = sortHand(deck.slice(p, p + 13)); p += 13; }
      return finish(run(hands), 0, lead, runs);
    }
    return { status: 'unreached', lead, depth: best.depth, wanted: hist[best.depth], got: best.got, runs };
  }

  function finish(calls, k, lead, runs) {
    if (!calls) return { status: 'ok', ours: 'P', why: 'Our bot has no opening bid with this hand.', lead, runs };
    if (calls.length <= k) return { status: 'ok', ours: '(auction over)', why: '', lead, runs };
    return { status: 'ok', ours: calls[k].call, why: strip(calls[k].why), lead, runs };
  }

  const LIMIT = Number(new URLSearchParams(location.search).get('limit')) || CASES.length;
  // ?only=3,17,40 bids just those cases (run.py uses it to retry the ones not reached).
  const ONLY = Q.get('only') ? Q.get('only').split(',').map(Number) : null;
  const out = [];
  let i = 0;
  const t0 = performance.now();
  (function next() {
    const end = Math.min(LIMIT, i + 20);
    for (; i < end; i++) {
      let r;
      if (ONLY && !ONLY.includes(i)) continue;
      try { r = solve(CASES[i]); } catch (e) { r = { status: 'error', error: String(e && e.stack || e).slice(0, 300) }; }
      out.push(Object.assign({ index: i }, r));
    }
    if (i < LIMIT) return setTimeout(next, 0);
    document.getElementById('out').textContent = JSON.stringify({ ms: Math.round(performance.now() - t0), results: out });
  })();
})();
