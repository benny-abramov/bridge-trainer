// Tools › Hand Dealer: deals random hands that meet restrictions you set for each hand, a range of
// high-card points and of cards in each suit. An empty box means no restriction. The search
// shuffles and checks whole deals until one fits, in small batches so the page stays responsive.

const HandDealer = (() => {
  const $ = id => document.getElementById(id);
  const KEYS = ['P', ...SUITS]; // P = high-card points, then ♠ ♥ ♦ ♣
  const TOP = { P: 37, S: 13, H: 13, D: 13, C: 13 }; // the highest value each box can take
  const MAX_TRIES = 3000000;
  const BATCH = 40000;
  // Card c (0-51) is suit SUITS[c / 13 | 0] and rank RANKS[c % 13], as makeDeck() orders them.
  const CARD_HCP = RANKS.map(r => HCP_VALUES[r] || 0);
  let lastDeal = null;
  let searchId = 0;

  const box = (seat, key, end) => document.querySelector(`#dl-form [data-seat="${seat}"][data-key="${key}"][data-end="${end}"]`);
  const keyLabel = key => (key === 'P' ? L('points', 'נקודות') : SUIT_SYMBOL[key]);

  // The restrictions as typed: lo/hi per seat and key (null = none), or a list of problems.
  function readRestrictions() {
    const problems = [];
    const lo = [], hi = [];
    for (const seat of [0, 1, 2, 3]) {
      lo[seat] = {}; hi[seat] = {};
      for (const key of KEYS) {
        for (const end of ['min', 'max']) {
          const text = box(seat, key, end).value.trim();
          let v = null;
          if (text) {
            v = /^\d+$/.test(text) ? Number(text) : NaN;
            const where = `${SEAT_NAMES[seat]}, ${keyLabel(key)}`;
            if (Number.isNaN(v)) problems.push(L(`${where}: "${text}" is not a number.`, `${where}: "${text}" אינו מספר.`));
            else if (v > TOP[key]) problems.push(L(`${where}: the most is ${TOP[key]}.`, `${where}: המקסימום הוא ${TOP[key]}.`));
          }
          (end === 'min' ? lo : hi)[seat][key] = Number.isNaN(v) ? null : v;
        }
        if (lo[seat][key] !== null && hi[seat][key] !== null && lo[seat][key] > hi[seat][key]) {
          problems.push(L(`${SEAT_NAMES[seat]}, ${keyLabel(key)}: "from" is more than "to".`,
            `${SEAT_NAMES[seat]}, ${keyLabel(key)}: ה"מ־" גדול מה"עד".`));
        }
      }
    }
    if (problems.length) return { problems };
    const bal = [0, 1, 2, 3].map(seat => $(`dl-bal-${seat}`).checked);

    // Restrictions that can never be met together.
    const min = (seat, key) => lo[seat][key] ?? 0;
    const max = (seat, key) => hi[seat][key] ?? TOP[key];
    for (const seat of [0, 1, 2, 3]) {
      const least = SUITS.reduce((n, s) => n + min(seat, s), 0);
      const most = SUITS.reduce((n, s) => n + max(seat, s), 0);
      if (least > 13) problems.push(L(`${SEAT_NAMES[seat]}: the suits need at least ${least} cards, but a hand has 13.`,
        `${SEAT_NAMES[seat]}: הסדרות דורשות לפחות ${least} קלפים, אבל ביד יש 13.`));
      if (most < 13) problems.push(L(`${SEAT_NAMES[seat]}: the suits allow at most ${most} cards, but a hand has 13.`,
        `${SEAT_NAMES[seat]}: הסדרות מאפשרות לכל היותר ${most} קלפים, אבל ביד יש 13.`));
      // Balanced = every suit 2-5 cards, at most one doubleton and at most one five-card suit.
      if (bal[seat] && (SUITS.some(s => min(seat, s) > 5 || max(seat, s) < 2)
        || SUITS.filter(s => max(seat, s) === 2).length > 1 || SUITS.filter(s => min(seat, s) === 5).length > 1)) {
        problems.push(L(`${SEAT_NAMES[seat]}: a balanced hand (4-3-3-3, 4-4-3-2 or 5-3-3-2) can't meet these suit restrictions.`,
          `${SEAT_NAMES[seat]}: יד מאוזנת (4-3-3-3, 4-4-3-2 או 5-3-3-2) לא יכולה לעמוד בדרישות הסדרות האלה.`));
      }
    }
    for (const suit of SUITS) {
      const least = [0, 1, 2, 3].reduce((n, seat) => n + min(seat, suit), 0);
      const most = [0, 1, 2, 3].reduce((n, seat) => n + max(seat, suit), 0);
      if (least > 13) problems.push(L(`${SUIT_SYMBOL[suit]}: the hands need at least ${least} cards in the suit, but it has 13.`,
        `${SUIT_SYMBOL[suit]}: הידיים דורשות לפחות ${least} קלפים בסדרה, אבל יש בה 13.`));
      if (most < 13) problems.push(L(`${SUIT_SYMBOL[suit]}: the hands allow at most ${most} cards in the suit, but it has 13.`,
        `${SUIT_SYMBOL[suit]}: הידיים מאפשרות לכל היותר ${most} קלפים בסדרה, אבל יש בה 13.`));
    }
    const leastP = [0, 1, 2, 3].reduce((n, seat) => n + min(seat, 'P'), 0);
    const mostP = [0, 1, 2, 3].reduce((n, seat) => n + max(seat, 'P'), 0);
    if (leastP > 40) problems.push(L(`The hands need at least ${leastP} points together, but the deck has 40.`,
      `הידיים דורשות יחד לפחות ${leastP} נקודות, אבל בחפיסה יש 40.`));
    if (mostP < 40) problems.push(L(`The hands allow at most ${mostP} points together, but the deck has 40.`,
      `הידיים מאפשרות יחד לכל היותר ${mostP} נקודות, אבל בחפיסה יש 40.`));
    return { lo, hi, bal, problems };
  }

  // Shuffles up to `count` deals and returns the first that fits (cards 0-51 by seat), or null.
  // Only seats with restrictions are checked; limits are [♠ ♥ ♦ ♣ points] lo/hi arrays per seat,
  // and `bal` asks for a balanced hand: no void or singleton and at most one doubleton.
  function tryDeals(checks, count, deck) {
    const len = [0, 0, 0, 0];
    for (let t = 1; t <= count; t++) {
      for (let i = 51; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const x = deck[i]; deck[i] = deck[j]; deck[j] = x;
      }
      let ok = true;
      for (const { seat, lo, hi, bal } of checks) {
        len[0] = len[1] = len[2] = len[3] = 0;
        let points = 0;
        for (let k = seat * 13; k < seat * 13 + 13; k++) {
          const c = deck[k];
          len[(c / 13) | 0]++;
          points += CARD_HCP[c % 13];
        }
        if (points < lo[4] || points > hi[4] || len[0] < lo[0] || len[0] > hi[0] || len[1] < lo[1] || len[1] > hi[1]
          || len[2] < lo[2] || len[2] > hi[2] || len[3] < lo[3] || len[3] > hi[3]) { ok = false; break; }
        if (bal && (len[0] < 2 || len[1] < 2 || len[2] < 2 || len[3] < 2
          || (len[0] === 2) + (len[1] === 2) + (len[2] === 2) + (len[3] === 2) > 1)) { ok = false; break; }
      }
      if (ok) return { tries: t, cards: [0, 1, 2, 3].map(seat => Array.from(deck.slice(seat * 13, seat * 13 + 13))) };
    }
    return null;
  }

  function showMessage(html, kind = 'bad') {
    $('dl-result').innerHTML = `<div class="feedback ${kind}">${html}</div>`;
  }

  async function deal() {
    const r = readRestrictions();
    if (r.problems.length) {
      lastDeal = null;
      $('dl-analyze').hidden = true;
      showMessage(`<strong>${L('Please check the restrictions:', 'בדקו את הדרישות:')}</strong><ul>${r.problems.map(p => `<li>${p}</li>`).join('')}</ul>`);
      return;
    }
    const checks = [];
    for (const seat of [0, 1, 2, 3]) {
      const keys = [...SUITS, 'P'];
      if (!r.bal[seat] && keys.every(k => r.lo[seat][k] === null && r.hi[seat][k] === null)) continue;
      checks.push({ seat, bal: r.bal[seat], lo: keys.map(k => r.lo[seat][k] ?? 0), hi: keys.map(k => r.hi[seat][k] ?? TOP[k]) });
    }
    const id = ++searchId;
    const btn = $('dl-deal');
    btn.disabled = true;
    const deck = Uint8Array.from({ length: 52 }, (_, i) => i);
    let found = null;
    let tries = 0;
    while (tries < MAX_TRIES) {
      const got = tryDeals(checks, BATCH, deck);
      if (got) { found = got; tries += got.tries; break; }
      tries += BATCH;
      showMessage(L(`Searching… ${tries.toLocaleString('en')} deals tried`, `מחפש… נבדקו ${tries.toLocaleString('en')} חלוקות`), 'info');
      await new Promise(res => setTimeout(res, 0)); // let the page update between batches
      if (id !== searchId) return;
    }
    btn.disabled = false;
    if (!found) {
      lastDeal = null;
      $('dl-analyze').hidden = true;
      showMessage(L(`No deal fits after ${MAX_TRIES.toLocaleString('en')} tries. The restrictions are too rare; try loosening them.`,
        `אחרי ${MAX_TRIES.toLocaleString('en')} ניסיונות לא נמצאה חלוקה מתאימה. הדרישות נדירות מדי; נסו להקל עליהן.`));
      return;
    }
    lastDeal = found.cards.map(hand => hand.map(c => ({ suit: SUITS[(c / 13) | 0], rank: RANKS[c % 13], value: (c % 13) + 2 })));
    showDeal(lastDeal, found.tries, r);
    $('dl-analyze').hidden = false;
  }

  // The restrictions in words, e.g. "South: 15–17 points, balanced · North: 5+ ♥", so it is
  // easy to see which were used (and to notice a number typed into the wrong box).
  function describe(r) {
    const ltr = text => `<bdi dir="ltr">${text}</bdi>`; // keeps "15–17" and "5+" in this order in Hebrew too
    const range = (lo, hi) => (lo !== null && hi !== null ? (lo === hi ? `${lo}` : ltr(`${lo}–${hi}`))
      : lo !== null ? ltr(`${lo}+`) : L(`up to ${hi}`, `עד ${hi}`));
    const parts = [0, 1, 2, 3].map(seat => {
      const items = KEYS.filter(k => r.lo[seat][k] !== null || r.hi[seat][k] !== null).map(k => {
        const span = range(r.lo[seat][k], r.hi[seat][k]);
        return k === 'P' ? L(`${span} points`, `${span} נקודות`) : `${span} ${suitHtml(k)}`;
      });
      if (r.bal[seat]) items.push(L('balanced', 'מאוזנת'));
      return items.length ? `<b>${SEAT_NAMES[seat]}:</b> ${items.join(', ')}` : '';
    }).filter(Boolean);
    return parts.length ? `${L('Restrictions', 'דרישות')} — ${parts.join(' · ')}` : L('No restrictions: a completely random deal.', 'ללא דרישות: חלוקה אקראית לגמרי.');
  }

  function showDeal(hands, tries, r) {
    const handHtml = seat => {
      const cards = hands[seat];
      return `<div class="an-hand ${['n', 'e', 's', 'w'][seat]}">
        <div class="an-seat" dir="${L('ltr', 'rtl')}">${SEAT_NAMES[seat]} <span class="an-hcp">${L(`${hcp(cards)} HCP`, `${hcp(cards)} נק'`)}</span></div>
        ${SUITS.map(suit => {
          const ranks = cards.filter(c => c.suit === suit).sort((a, b) => b.value - a.value).map(c => rankLabel(c.rank)).join(' ');
          return `<div class="an-row"><span class="an-suit">${suitHtml(suit)}</span><span class="dl-cards">${ranks || '—'}</span></div>`;
        }).join('')}
      </div>`;
    };
    $('dl-result').innerHTML = `
      <p class="dl-rules">${describe(r)}</p>
      <div class="an-deal dl-deal">${[0, 3, 1, 2].map(handHtml).join('')}<div class="an-center" aria-hidden="true"></div></div>
      <p class="muted dl-tries">${tries === 1
        ? L('The first deal tried fits.', 'החלוקה הראשונה שנבדקה מתאימה.')
        : L(`Found after ${tries.toLocaleString('en')} deals tried.`, `נמצאה אחרי ${tries.toLocaleString('en')} חלוקות שנבדקו.`)}</p>`;
  }

  // The restrictions are kept in this browser, so they are still there next time.
  const numberBoxes = () => document.querySelectorAll('#dl-form input[type="text"]');
  const balancedBoxes = () => document.querySelectorAll('#dl-form input[type="checkbox"]');
  function save() {
    Saved.set('dealer', JSON.stringify({ values: [...numberBoxes()].map(i => i.value), balanced: [...balancedBoxes()].map(i => i.checked) }));
  }
  function restore() {
    try {
      const saved = JSON.parse(Saved.get('dealer') || '{}');
      const values = Array.isArray(saved) ? saved : saved.values || []; // the first version kept only the numbers
      numberBoxes().forEach((i, n) => (i.value = values[n] ?? ''));
      balancedBoxes().forEach((i, n) => (i.checked = !!(saved.balanced || [])[n]));
    } catch { /* nothing saved */ }
  }

  function init() {
    $('dl-form').innerHTML = [0, 1, 2, 3].map(seat => `
      <fieldset class="dl-seat">
        <legend>${SEAT_NAMES[seat]}</legend>
        <span></span><span class="dl-head">${L('from', 'מ־')}</span><span></span><span class="dl-head">${L('to', 'עד')}</span>
        ${KEYS.map(key => `
          <span class="dl-label">${key === 'P' ? L('Points', 'נקודות') : suitHtml(key)}</span>
          ${['min', 'max'].map(end => `<input type="text" inputmode="numeric" maxlength="2" autocomplete="off" data-seat="${seat}" data-key="${key}" data-end="${end}" placeholder="${end === 'min' ? L('from', 'מ־') : L('to', 'עד')}"
            aria-label="${SEAT_NAMES[seat]} ${key === 'P' ? L('points', 'נקודות') : SUIT_NAME[key]} ${end === 'min' ? L('from', 'מ־') : L('to', 'עד')}">`).join('<span class="dl-dash">–</span>')}`).join('')}
        <label class="dl-bal"><input type="checkbox" id="dl-bal-${seat}"> ${L('Balanced', 'מאוזנת')}
          <span class="muted">${L('4-3-3-3, 4-4-3-2, 5-3-3-2', '4-3-3-3, 4-4-3-2, 5-3-3-2')}</span></label>
      </fieldset>`).join('');
    restore();
    $('dl-form').addEventListener('input', save);
    $('dl-form').addEventListener('keydown', e => { if (e.key === 'Enter' && !$('dl-deal').disabled) deal(); });
    $('dl-deal').addEventListener('click', deal);
    $('dl-clear').addEventListener('click', () => {
      searchId++;
      $('dl-deal').disabled = false;
      numberBoxes().forEach(i => (i.value = ''));
      balancedBoxes().forEach(i => (i.checked = false));
      save();
      lastDeal = null;
      $('dl-analyze').hidden = true;
      $('dl-result').innerHTML = '';
    });
    $('dl-analyze').addEventListener('click', () => {
      if (!lastDeal) return;
      showTab('analyzer');
      Analyzer.load(lastDeal);
    });
  }

  return { init };
})();
