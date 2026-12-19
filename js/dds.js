// The double-dummy solver: DDS (Bo Haglund and Soren Hein, Apache License 2.0; see js/dds/).
// Its WebAssembly is about 1 MB, so it's loaded the first time it's needed, not with the page.
// DDS runs in WebAssembly threads, which only work when the page is cross-origin isolated
// (vercel.json sends the headers for that).

const DDS = (() => {
  let loading = null;

  const addScript = src => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });

  function load() {
    if (!loading) {
      loading = (async () => {
        if (!window.crossOriginIsolated) {
          const e = new Error('The page is not cross-origin isolated, so the solver cannot run here.');
          e.code = 'isolation';
          throw e;
        }
        await addScript('js/dds/dds_web_wasm_bin.js');
        await addScript('js/dds/dds_web_wasm.js');
        return createDdsModule({ wasmBinary: ddsWebWasmBytes() });
      })().catch(e => { loading = null; throw e; }); // allow another try
    }
    return loading;
  }

  // A deal in PBN, starting with North: "N:AKQ2.J43.K7.A86 ...", suits ♠ ♥ ♦ ♣, 10 written as T.
  const pbn = hands => 'N:' + hands.map(h => ['S', 'H', 'D', 'C']
    .map(s => h.filter(c => c.suit === s).sort((a, b) => b.value - a.value).map(c => c.rank).join('')).join('.')).join(' ');

  // `hands` is [North, East, South, West], each a list of cards. Returns the tricks each seat
  // takes as declarer in each strain: { S: [N, E, S, W], H: [...], D: [...], C: [...], N: [...] }.
  async function table(hands) {
    const m = await load();
    const out = m._malloc(20 * 4);
    try {
      const rc = m.ccall('dds_web_calc_table', 'number', ['string', 'number'], [pbn(hands), out]);
      if (rc !== 1) throw new Error('DDS error ' + rc);
      const result = {};
      ['S', 'H', 'D', 'C', 'N'].forEach((strain, i) => {
        result[strain] = [0, 1, 2, 3].map(seat => m.getValue(out + (i * 4 + seat) * 4, 'i32'));
      });
      return result;
    } finally {
      m._free(out);
    }
  }

  // The value of every legal card for the player on turn, from any position: `hands` are the cards
  // still held [N, E, S, W] (not those already in the current trick), `trick` is the current
  // trick so far as [{ seat, card }], `turn` is the seat to play and `trump` is 'S' 'H' 'D' 'C' or
  // 'N'. Returns [{ suit, value, score }] for each legal card, where score is the number of the
  // remaining tricks (the current one included) that the side on turn takes with best play.
  async function plays(hands, trick, turn, trump) {
    const m = await load();
    const out = m._malloc((1 + 13 * 3) * 4);
    try {
      const t = [0, 1, 2].flatMap(i => (trick[i] ? [SUITS.indexOf(trick[i].card.suit), trick[i].card.value] : [0, 0]));
      const first = trick.length ? trick[0].seat : turn;
      const rc = m.ccall('dds_web_solve_plays', 'number',
        ['string', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number', 'number'],
        [pbn(hands), ['S', 'H', 'D', 'C', 'N'].indexOf(trump), first, ...t, out]);
      if (rc !== 1) throw new Error('DDS error ' + rc);
      const n = m.getValue(out, 'i32');
      return Array.from({ length: n }, (_, i) => ({
        suit: SUITS[m.getValue(out + (1 + i * 3) * 4, 'i32')],
        value: m.getValue(out + (2 + i * 3) * 4, 'i32'),
        score: m.getValue(out + (3 + i * 3) * 4, 'i32'),
      }));
    } finally {
      m._free(out);
    }
  }

  return { table, plays };
})();
