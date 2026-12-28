// Tools › Hand Analyzer: type in (or paste) a full deal and see, for each declarer and strain, how
// many tricks are made with perfect play by both sides, all cards visible (double dummy). The
// solving is done by DDS (js/dds.js).

const Analyzer = (() => {
  const SEATS = [0, 3, 1, 2]; // the order the hands are laid out in the page: North, West, East, South
  const STRAINS = ['N', 'S', 'H', 'D', 'C'];
  const $ = id => document.getElementById(id);
  const input = (seat, suit) => document.querySelector(`#an-deal [data-seat="${seat}"][data-suit="${suit}"]`);

  // One suit as typed: "AK1052", "a k 10 5 2" or "-" (void). Returns ranks ('T' for 10) or an error.
  function readSuit(text) {
    const clean = text.toUpperCase().replace(/10/g, 'T').replace(/[\s,\-–—]/g, '');
    const bad = clean.replace(/[AKQJT98765432]/g, '');
    if (bad) return { error: bad[0] };
    return { ranks: [...clean] };
  }

  // The four hands from the inputs, or a list of problems to show.
  function readDeal() {
    const problems = [];
    const hands = [[], [], [], []];
    const seen = new Map();
    for (const seat of [0, 1, 2, 3]) {
      for (const suit of SUITS) {
        const r = readSuit(input(seat, suit).value);
        if (r.error) {
          problems.push(L(`${SEAT_NAMES[seat]}, ${SUIT_NAME[suit]}: "${r.error}" is not a card.`,
            `${SEAT_NAMES[seat]}, ${SUIT_NAME[suit]}: "${r.error}" אינו קלף.`));
          continue;
        }
        for (const rank of r.ranks) {
          const key = suit + rank;
          const card = `${rankLabel(rank)}${SUIT_SYMBOL[suit]}`;
          if (seen.has(key)) {
            const other = seen.get(key);
            problems.push(other === seat
              ? L(`${SEAT_NAMES[seat]} has the ${card} twice.`, `ה-${card} מופיע פעמיים אצל ${SEAT_NAMES[seat]}.`)
              : L(`The ${card} is in both ${SEAT_NAMES[other]} and ${SEAT_NAMES[seat]}.`, `ה-${card} מופיע גם אצל ${SEAT_NAMES[other]} וגם אצל ${SEAT_NAMES[seat]}.`));
            continue;
          }
          seen.set(key, seat);
          hands[seat].push({ suit, rank, value: RANKS.indexOf(rank) + 2 });
        }
      }
    }
    return { hands, problems };
  }

  function writeHand(seat, cards) {
    for (const suit of SUITS) {
      input(seat, suit).value = cards.filter(c => c.suit === suit).sort((a, b) => b.value - a.value).map(c => rankLabel(c.rank)).join(' ');
    }
  }

  // With three hands complete and the fourth empty, the fourth gets the remaining 13 cards.
  function fillLastHand(hands) {
    const empty = [0, 1, 2, 3].filter(s => !hands[s].length);
    if (empty.length !== 1 || hands.some((h, s) => s !== empty[0] && h.length !== 13)) return false;
    const used = new Set(hands.flat().map(c => c.suit + c.rank));
    hands[empty[0]] = makeDeck().filter(c => !used.has(c.suit + c.rank));
    writeHand(empty[0], hands[empty[0]]);
    return true;
  }

  // A deal in PBN, as many bridge programs copy it: "N:AKQ2.J43.K7.A86 T9.AK.QJ4.KQJ32 ...".
  // The letter says whose hand comes first; the others follow clockwise.
  function pastePbn(text) {
    const m = text.trim().replace(/^\[?\s*Deal\s+"?/i, '').match(/^([NESW])\s*:\s*(.+?)"?\s*\]?$/i);
    if (!m) return false;
    const parts = m[2].trim().split(/\s+/);
    if (parts.length !== 4 || parts.some(p => p.split('.').length !== 4)) return false;
    const first = 'NESW'.indexOf(m[1].toUpperCase());
    parts.forEach((part, i) => {
      const seat = (first + i) % 4;
      part.split('.').forEach((ranks, k) => { input(seat, SUITS[k]).value = ranks.split('').map(rankLabel).join(' '); });
    });
    return true;
  }

  // Par: the result when both sides bid perfectly, knowing the tricks in the table. Each side bids
  // on while that pays: a side doubles any contract that goes down, and the other side may outbid
  // a making contract with a sacrifice that costs less, and so on up. Scores are for North-South.
  const PAR_STRAINS = ['C', 'D', 'H', 'S', 'N']; // the order of the bids, lowest first
  const SIDE_SEATS = [[0, 2], [1, 3]];           // N-S, E-W
  function contractScore(level, strain, tricks, vul) {
    const need = level + 6;
    if (tricks < need) { // doubled
      const down = need - tricks;
      return -(vul ? [200, 500, 800][down - 1] ?? 800 + 300 * (down - 3) : [100, 300, 500][down - 1] ?? 500 + 300 * (down - 3));
    }
    const per = strain === 'C' || strain === 'D' ? 20 : 30;
    const base = per * level + (strain === 'N' ? 10 : 0);
    let score = base + per * (tricks - need) + (base >= 100 ? (vul ? 500 : 300) : 50);
    if (level === 6) score += vul ? 750 : 500;
    if (level === 7) score += vul ? 1500 : 1000;
    return score;
  }
  function par(t, dealer, vul) {
    const vulOf = side => vul === 'both' || vul === (side ? 'ew' : 'ns');
    const tricks = (k, side) => Math.max(...SIDE_SEATS[side].map(s => t[PAR_STRAINS[k % 5]][s]));
    const result = (k, side) => {
      const s = contractScore(Math.floor(k / 5) + 1, PAR_STRAINS[k % 5], tricks(k, side), vulOf(side));
      return side ? -s : s;
    };
    const better = (side, a, b) => (side ? a < b : a > b); // N-S wants more, E-W less
    // V[side][k]: the outcome once `side` has bid contract k and the other side is to act. The
    // other side passes (the contract stands) or bids a higher contract of its own.
    const V = [[], []], ends = [[], []];
    for (let k = 34; k >= 0; k--) {
      for (const side of [0, 1]) {
        const opp = 1 - side;
        let best = result(k, side), list = [[k, side]];
        for (let j = k + 1; j < 35; j++) {
          const v = V[opp][j];
          if (better(opp, v, best)) { best = v; list = [...ends[opp][j]]; } else if (v === best) list.push(...ends[opp][j]);
        }
        V[side][k] = best;
        ends[side][k] = list;
      }
    }
    // The opening: the dealer's side may open any contract, or wait and let the other side choose.
    const first = dealer % 2, second = 1 - first;
    const choose = (side, options) => options.reduce((acc, [v, list]) =>
      (better(side, v, acc[0]) ? [v, [...list]] : v === acc[0] ? [v, [...acc[1], ...list]] : acc));
    const opens = side => Array.from({ length: 35 }, (_, k) => [V[side][k], ends[side][k]]);
    const waited = choose(second, [[0, []], ...opens(second)]);
    const [score, list] = choose(first, [waited, ...opens(first)]);
    const seen = new Set();
    const contracts = list.filter(([k, side]) => !seen.has(k * 2 + side) && seen.add(k * 2 + side)).map(([k, side]) => {
      const level = Math.floor(k / 5) + 1, strain = PAR_STRAINS[k % 5], n = tricks(k, side);
      return { level, strain, side, tricks: n, declarers: SIDE_SEATS[side].filter(s => t[strain][s] === n) };
    }).filter((c, _, all) => c.tricks < c.level + 6 // a making contract, unless the same one lower down scores the same (1♠ +1, not also 2♠)
      || !all.some(o => o !== c && o.side === c.side && o.strain === c.strain && o.tricks === c.tricks && o.level < c.level))
    .sort((a, b) => a.side - b.side || (a.level * 5 + PAR_STRAINS.indexOf(a.strain)) - (b.level * 5 + PAR_STRAINS.indexOf(b.strain)));
    return { score, contracts };
  }

  function parHtml(p) {
    const sideName = side => (side ? L('E-W', 'מזרח-מערב') : L('N-S', 'צפון-דרום'));
    const who = c => c.declarers.map(s => SEAT_NAMES[s]).join(L(' or ', ' או '));
    const line = c => {
      const need = c.level + 6;
      const res = c.tricks >= need
        ? (c.tricks === need ? L(`makes ${c.tricks} tricks`, `לוקח ${c.tricks} לקיחות`) : L(`makes ${c.tricks} tricks (+${c.tricks - need})`, `לוקח ${c.tricks} לקיחות (<bdi dir="ltr">+${c.tricks - need}</bdi>)`))
        : L(`doubled, down ${need - c.tricks}`, `בכפל, ${need - c.tricks} חסרות`);
      return `<li>${bidHtml(c.level + c.strain)}${c.tricks < need ? 'X' : ''} ${L('by', 'של')} ${who(c)}: ${res}</li>`;
    };
    const score = p.score === 0 ? '0'
      : `${p.score > 0 ? sideName(0) : sideName(1)} <bdi dir="ltr">+${Math.abs(p.score)}</bdi>`;
    return `<div class="an-par">
      <h4>${L('Par', 'פאר')}: <span class="an-par-score">${score}</span></h4>
      ${p.contracts.length ? `<ul>${p.contracts.map(line).join('')}</ul>` : `<p>${L('Passed out: no contract pays for either side.', 'כולם פאס: אף חוזה לא משתלם לאף צד.')}</p>`}
      <p class="muted an-note">${L(
        'Par is the result when both sides bid perfectly, knowing the tricks in the table: a side bids on while it pays, doubles the opponents when they go down, and sacrifices when going down doubled costs less than the opponents\' contract. It depends on the vulnerability, and in rare cases on the dealer.',
        'פאר הוא התוצאה כששני הצדדים מכריזים בצורה מושלמת ויודעים את הלקיחות שבטבלה: צד ממשיך להכריז כל עוד זה משתלם, מכפיל את היריבים כשהם נכשלים, ומקריב כשכישלון בכפל עולה פחות מהחוזה של היריבים. הוא תלוי בפגיעות, ובמקרים נדירים גם במחלק.')}</p>
    </div>`;
  }

  function showMessage(html, kind = 'bad') {
    $('an-result').innerHTML = `<div class="feedback ${kind}">${html}</div>`;
  }

  async function analyze() {
    const { hands, problems } = readDeal();
    if (!problems.length) fillLastHand(hands);
    hands.forEach((h, seat) => {
      if (!problems.length && h.length !== 13) problems.push(L(`${SEAT_NAMES[seat]} has ${h.length} cards, not 13.`, `ל${SEAT_NAMES[seat]} יש ${h.length} קלפים, ולא 13.`));
    });
    if (problems.length) {
      showMessage(`<strong>${L('Please check the deal:', 'בדקו את החלוקה:')}</strong><ul>${problems.map(p => `<li>${p}</li>`).join('')}</ul>`);
      return;
    }
    const btn = $('an-analyze');
    btn.disabled = true;
    showMessage(L('Analyzing… (the first time, the solver takes a few seconds to load)', 'מנתח… (בפעם הראשונה הטעינה של הפותר לוקחת כמה שניות)'), 'info');
    await new Promise(r => setTimeout(r, 30)); // let the message show before the solver blocks the page
    try {
      last = { t: await DDS.table(hands), hands };
      showTable(last.t, last.hands);
    } catch (e) {
      showMessage(e.code === 'isolation'
        ? L('The analyzer can\'t run on this copy of the site: the solver needs the security headers the published site sends. Open the site from its usual address.',
          'הניתוח לא יכול לרוץ בעותק הזה של האתר: הפותר צריך כותרות אבטחה שהאתר המפורסם שולח. פתחו את האתר מהכתובת הרגילה שלו.')
        : L(`The solver failed: ${e.message}`, `הפותר נכשל: ${e.message}`));
    } finally {
      btn.disabled = false;
    }
  }

  let last = null; // the last table solved, so a new dealer or vulnerability shows a new par at once

  function showTable(t, hands) {
    const seats = [0, 2, 1, 3]; // North, South, East, West
    const cell = (strain, seat) => {
      const n = t[strain][seat];
      const makes = n >= 7 ? `<span class="an-makes">${bidHtml((n - 6) + strain)}</span>` : '';
      return `<td class="${n >= 7 ? 'an-yes' : 'an-no'}"><span class="an-tricks">${n}</span>${makes || '<span class="an-makes">&nbsp;</span>'}</td>`;
    };
    const points = seat => L(`${hcp(hands[seat])} HCP`, `${hcp(hands[seat])} נק'`);
    const dir = L('ltr', 'rtl'); // the table runs left to right; the Hebrew labels in it read right to left
    $('an-result').innerHTML = `
      <h3 class="an-title">${L('Tricks for each declarer, with perfect play by both sides', 'לקיחות לכל כרוז, כששני הצדדים משחקים בצורה מושלמת')}</h3>
      <table class="tbl an-table">
        <tr><th dir="${dir}">${L('Declarer', 'כרוז')}</th>${STRAINS.map(z => `<th>${suitHtml(z)}</th>`).join('')}</tr>
        ${seats.map(seat => `<tr><th dir="${dir}">${SEAT_NAMES[seat]} <span class="muted an-hcp">${points(seat)}</span></th>${STRAINS.map(z => cell(z, seat)).join('')}</tr>`).join('')}
      </table>
      ${parHtml(par(t, Number($('an-dealer').value), $('an-vul').value))}
      <p class="muted an-note">${L(
        'Each number is how many tricks that player makes as declarer in that strain, when both sides play perfectly and can see all the cards (<em>double dummy</em>). Under it is the highest contract that makes. At the table, players can\'t see the other hands, so real results can be higher or lower.',
        'כל מספר הוא מספר הלקיחות שהשחקן לוקח ככרוז בסדרה הזאת, כששני הצדדים משחקים בצורה מושלמת ורואים את כל הקלפים (<em>דאבל דאמי</em>). מתחתיו מופיע החוזה הגבוה ביותר שמצליח. ליד השולחן השחקנים לא רואים את הידיים האחרות, ולכן התוצאות בפועל יכולות להיות גבוהות או נמוכות יותר.')}</p>
      <p class="muted an-note an-credit">${L(
        'Calculated with <a href="https://github.com/dds-bridge/dds" target="_blank" rel="noopener">DDS</a>, the double-dummy solver by Bo Haglund and Soren Hein.',
        'החישוב נעשה בעזרת <a href="https://github.com/dds-bridge/dds" target="_blank" rel="noopener">DDS</a>, פותר הדאבל דאמי של בו הגלונד וסורן היין.')}</p>`;
  }

  function init() {
    $('an-deal').innerHTML = SEATS.map(seat => `
      <div class="an-hand ${['n', 'e', 's', 'w'][seat]}">
        <div class="an-seat">${SEAT_NAMES[seat]}</div>
        ${SUITS.map(suit => `<label class="an-row"><span class="an-suit">${suitHtml(suit)}</span>
          <input type="text" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" data-seat="${seat}" data-suit="${suit}"
            aria-label="${SEAT_NAMES[seat]} ${SUIT_NAME[suit]}"></label>`).join('')}
      </div>`).join('') + '<div class="an-center" aria-hidden="true"></div>';
    $('an-analyze').addEventListener('click', analyze);
    ['an-dealer', 'an-vul'].forEach(id => $(id).addEventListener('change', () => { if (last && $('an-result').querySelector('.an-table')) showTable(last.t, last.hands); }));
    // A new random deal, analyzed right away.
    $('an-random').addEventListener('click', () => {
      const deck = shuffle(makeDeck());
      for (const seat of [0, 1, 2, 3]) writeHand(seat, deck.slice(seat * 13, seat * 13 + 13));
      $('an-paste').value = '';
      analyze();
    });
    $('an-clear').addEventListener('click', () => {
      document.querySelectorAll('#an-deal input').forEach(i => (i.value = ''));
      $('an-paste').value = '';
      $('an-result').innerHTML = '';
      last = null;
    });
    $('an-paste').addEventListener('input', e => {
      if (!e.target.value.trim()) return;
      if (pastePbn(e.target.value)) $('an-result').innerHTML = '';
      else showMessage(L('That doesn\'t look like a PBN deal, such as N:AKQ2.J43.K7.A86 T9.AK.QJ4.KQJ32 …', 'זו לא נראית כמו חלוקה בפורמט PBN, כמו N:AKQ2.J43.K7.A86 T9.AK.QJ4.KQJ32 …'));
    });
    $('an-deal').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) analyze(); });
  }

  // Analyze a deal handed over from another tool (the Hand Dealer): four hands of cards, N E S W.
  function load(hands) {
    hands.forEach((cards, seat) => writeHand(seat, cards));
    $('an-paste').value = '';
    analyze();
  }

  return { init, load };
})();
