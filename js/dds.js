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

  return { table };
})();
