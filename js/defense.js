// Opening-lead rules and the opening-lead drill.

// The kind of sequence a suit (sorted high to low) offers for a no-trump lead, or null:
//   'solid'    three touching cards from the jack up: K-Q-J, Q-J-10, J-10-9 (lead the top)
//   'broken'   two touching honors and the next card but one: K-Q-10, Q-J-9, J-10-8 (lead the top)
//   'interior' the J-10 under A or K, or the 10-9 under K or Q: A-J-10, K-J-10, K-10-9, Q-10-9
//              (lead the top of the touching pair, the second card)
function ntSequence(g) {
  if (g.length < 3) return null;
  const [a, b, c] = g.map(x => x.value);
  if (a >= 11 && b === a - 1 && c === a - 2) return 'solid';
  if (a >= 11 && b === a - 1 && c === a - 3) return 'broken';
  const top3 = g.slice(0, 3).map(x => x.rank).join('');
  if (['AJT', 'KJT', 'KT9', 'QT9'].includes(top3)) return 'interior';
  return null;
}

// Textbook opening lead. `trump` is a suit letter, or null for no-trump. Returns { card, why }.
function openingLead(hand, trump) {
  const groups = {};
  SUITS.forEach(s => (groups[s] = hand.filter(c => c.suit === s).sort((a, b) => b.value - a.value)));
  const sides = SUITS.filter(s => s !== trump && groups[s].length);
  const touching = (g, n) => g.length >= n && g[0].value >= 11 && g.slice(1, n).every((c, i) => c.value === g[i].value - 1);
  const pick = (list, cmp) => list.slice().sort(cmp)[0];
  const longest = (a, b) => groups[b].length - groups[a].length || hcp(groups[b]) - hcp(groups[a]);
  const lbl = c => cardHtml(c);

  if (!sides.length) {
    const c = groups[trump][groups[trump].length - 1];
    return { card: c, why: L(`You only hold trumps, so lead your lowest: ${lbl(c)}.`, `יש לכם רק שליטים, ולכן הובילו את הנמוך ביותר: ${lbl(c)}.`) };
  }

  if (!trump) {
    const seq = sides.map(s => ({ s, kind: ntSequence(groups[s]) })).filter(x => x.kind);
    if (seq.length) {
      const { s, kind } = pick(seq, (a, b) => longest(a.s, b.s));
      const g = groups[s];
      if (kind === 'solid') {
        const c = g[0];
        return { card: c, why: L(
          `Against no-trump, lead the top of a three-card sequence: ${lbl(c)}. It pushes out declarer's higher cards without giving away a trick.`,
          `נגד ללא שליט, הובילו את העליון ברצף של שלושה קלפים: ${lbl(c)}. הוא מוציא את הקלפים הגבוהים של הכרוז בלי למסור לו לקיחה.`) };
      }
      if (kind === 'broken') {
        const c = g[0];
        return { card: c, why: L(
          `Against no-trump, lead the top of a broken sequence (two touching honors and the next card but one, like K-Q-10): ${lbl(c)}. It works almost like a full sequence: it pushes out declarer's higher cards without giving away a trick.`,
          `נגד ללא שליט, הובילו את העליון ברצף שבור (שני הונורים צמודים והקלף שאחרי הבא, כמו K-Q-10): ${lbl(c)}. הוא עובד כמעט כמו רצף מלא: מוציא את הקלפים הגבוהים של הכרוז בלי למסור לו לקיחה.`) };
      }
      const c = g[1];
      return { card: c, why: L(
        `Against no-trump, lead the top of an interior sequence (the touching cards under your top honor, like the J from A-J-10 or the 10 from K-10-9): ${lbl(c)}. Your top honor stays behind to capture one of declarer's cards.`,
        `נגד ללא שליט, הובילו את העליון ברצף פנימי (הקלפים הצמודים שמתחת להונור העליון, כמו ה-J מתוך A-J-10 או ה-10 מתוך K-10-9): ${lbl(c)}. ההונור העליון נשאר אצלכם כדי לתפוס אחד מהקלפים של הכרוז.`) };
    }
    const s = pick(sides, longest);
    const c = groups[s][3];
    return { card: c, why: L(
      `Against no-trump, lead your longest and strongest suit, ${SUIT_NAME[s]}, and lead the fourth-highest card in it (<em>fourth best</em>): ${lbl(c)}. Once the high cards are gone, your remaining small cards in the suit become winners.`,
      `נגד ללא שליט, הובילו מהסדרה הארוכה והחזקה ביותר שלכם, ${SUIT_NAME[s]}, את הקלף <em>הרביעי מלמעלה</em>: ${lbl(c)}. אחרי שהקלפים הגבוהים ייצאו, הקלפים הקטנים שנשארו לכם בסדרה יהפכו לזוכים.`) };
  }

  const trumps = groups[trump].length;
  const ak = sides.filter(s => groups[s].length >= 2 && groups[s][0].rank === 'A' && groups[s][1].rank === 'K');
  if (ak.length) {
    const c = groups[pick(ak, longest)][0];
    return { card: c, why: L(
      `Against a suit contract, lead the ace from ace-king: ${lbl(c)}. You win the trick, see dummy, and still hold the king.`,
      `נגד חוזה בשליט, הובילו את האס מתוך אס-מלך: ${lbl(c)}. אתם זוכים בלקיחה, רואים את הדומם, והמלך עדיין בידכם.`) };
  }
  const seq = sides.filter(s => groups[s][0].rank !== 'A' && touching(groups[s], 2));
  if (seq.length) {
    const c = groups[pick(seq, (a, b) => groups[b][0].value - groups[a][0].value)][0];
    return { card: c, why: L(
      `Lead the top of touching honors: ${lbl(c)}. It's safe because it can't give declarer a cheap trick, and it helps set up a trick for your side.`,
      `הובילו את העליון מבין הונורים צמודים: ${lbl(c)}. זו הובלה בטוחה, כי היא לא יכולה לתת לכרוז לקיחה זולה, והיא עוזרת לפתח לקיחה לצד שלכם.`) };
  }
  const single = sides.filter(s => groups[s].length === 1 && groups[s][0].value <= 10);
  if (single.length && trumps >= 2) {
    const c = groups[single[0]][0];
    return { card: c, why: L(
      `Lead your singleton ${lbl(c)}. When the suit is played again you'll be out of it, and you can ruff with one of your ${trumps} trumps.`,
      `הובילו את הסינגלטון ${lbl(c)}. כשהסדרה תשוחק שוב, כבר לא יהיו לכם קלפים בה, ותוכלו לחתוך באחד מ-${trumps} השליטים שלכם.`) };
  }
  const dbl = sides.filter(s => groups[s].length === 2 && groups[s][0].value <= 10);
  if (dbl.length && trumps >= 1) {
    const c = groups[dbl[0]][0];
    return { card: c, why: L(
      `Lead the top of a small doubleton: ${lbl(c)}. If partner wins and plays the suit back, you may get to ruff the third round.`,
      `הובילו את העליון מדאבלטון קטן: ${lbl(c)}. אם השותף יזכה ויחזיר את הסדרה, ייתכן שתוכלו לחתוך בסיבוב השלישי.`) };
  }
  const safe = sides.filter(s => groups[s].length >= 3 && groups[s][0].rank !== 'A');
  if (safe.length) {
    const s = pick(safe, longest);
    const g = groups[s];
    if (g[0].value >= 11) {
      const c = g.length >= 4 ? g[3] : g[g.length - 1];
      return {
        card: c,
        why: g.length >= 4
          ? L(`Lead fourth best from your longest suit headed by an honor: ${lbl(c)}. Leading low keeps your honor to capture one of declarer's cards later.`,
            `הובילו את הרביעי מלמעלה מהסדרה הארוכה שלכם שבראשה הונור: ${lbl(c)}. הובלה נמוכה שומרת את ההונור כדי לתפוס אחד מהקלפים של הכרוז בהמשך.`)
          : L(`Lead low from three cards headed by an honor: ${lbl(c)}. Your honor stays behind to win a trick later.`,
            `הובילו נמוך משלושה קלפים שבראשם הונור: ${lbl(c)}. ההונור נשאר אצלכם כדי לזכות בלקיחה בהמשך.`),
      };
    }
    if (g.length >= 4) {
      return { card: g[1], why: L(
        `Your longest safe suit has no honors. From four or more small cards, lead the second-highest: ${lbl(g[1])}. A high spot card tells partner you have nothing worth leading low from.`,
        `בסדרה הבטוחה הארוכה שלכם אין הונורים. מתוך ארבעה קלפים קטנים ומעלה, הובילו את השני מלמעלה: ${lbl(g[1])}. קלף גבוה יחסית אומר לשותף שאין לכם בסדרה משהו ששווה להוביל ממנו נמוך.`) };
    }
    return { card: g[0], why: L(
      `Your longest safe suit has no honors, so lead the top card to tell partner you have nothing there (<em>top of nothing</em>): ${lbl(g[0])}.`,
      `בסדרה הבטוחה הארוכה שלכם אין הונורים, ולכן הובילו את הקלף העליון כדי לומר לשותף שאין לכם שם כלום (<em>עליון מכלום</em>): ${lbl(g[0])}.`) };
  }
  if (trumps >= 2 && groups[trump][0].value <= 10) {
    const c = groups[trump][trumps - 1];
    return { card: c, why: L(
      `Every side suit is dangerous to lead from: it would give away an ace or an honor. A small trump is the safe lead: ${lbl(c)}.`,
      `כל סדרה צדדית מסוכנת להובלה: היא הייתה מוסרת אס או הונור. שליט קטן הוא ההובלה הבטוחה: ${lbl(c)}.`) };
  }
  const aces = sides.filter(s => groups[s][0].rank === 'A');
  if (aces.length) {
    const c = groups[pick(aces, longest)][0];
    return { card: c, why: L(
      `Against a suit contract, never lead low from a suit headed by the ace: declarer's king could win the trick and your ace might later be ruffed. With no better choice, lead the ace itself: ${lbl(c)}.`,
      `נגד חוזה בשליט, אל תובילו נמוך מסדרה שבראשה אס: המלך של הכרוז עלול לזכות, והאס שלכם עלול להיחתך מאוחר יותר. כשאין ברירה טובה יותר, הובילו את האס עצמו: ${lbl(c)}.`) };
  }
  const s = pick(sides, longest);
  const c = groups[s][groups[s].length - 1];
  return { card: c, why: L(
    `There's no attractive lead, so lead low from your longest side suit: ${lbl(c)}.`,
    `אין הובלה אטרקטיבית, ולכן הובילו נמוך מהסדרה הצדדית הארוכה שלכם: ${lbl(c)}.`) };
}

// The opening-lead topics of the Defense tab: one for each lead part of the Defense lesson (the same
// keys, so the lesson's practice buttons open them), and random deals. The selected hands come
// from practice/opening-leads.txt, where each hand names its topic in a "Section:" line.
const LEAD_TOPICS = [
  { key: 'lead-nt', label: L('Leading against no-trump', 'הובלה נגד ללא שליט') },
  { key: 'lead-suit', label: L('Leading against a suit contract', 'הובלה נגד חוזה בשליט') },
  { key: 'lead-card', label: L('Which card to lead', 'איזה קלף להוביל') },
  { key: 'lead-auction', label: L('Listening to the auction', 'הקשבה למכרז') },
  { key: 'random', label: L('Random deals', 'חלוקות אקראיות') },
];
const leadTopicHands = key => practiceHands('openingLeads').filter(h => h.section === key);

const LeadTrainer = (() => {
  const stats = makeStats();
  let hand, contract, answer, answered, item = null, last = false, chosen = null;
  let topic = LEAD_TOPICS[0].key, index = 0;
  let po = null; // the play-out after the lead: { hands, trick, turn, tricks, first, busy, error }
  const $ = id => document.getElementById(id);
  const PAUSE = 450;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  function next() {
    const list = topic === 'random' ? [] : leadTopicHands(topic);
    po = null;
    chosen = null;
    if (topic !== 'random') {
      if (!list.length) {
        item = null;
        $('lead-context').innerHTML = `<p class="muted">${L('No practice hands for this topic yet.', 'עדיין אין ידיים לתרגול בנושא הזה.')}</p>`;
        $('lead-hand').innerHTML = $('lead-feedback').innerHTML = $('lead-deal').innerHTML = '';
        $('lead-nav').hidden = true;
        return;
      }
      const i = index % list.length;
      item = list[i];
      last = i === list.length - 1; // no Next hand after your last hand: the hands don't start over
      hand = parseHand(item.hands[item.leader]);
      const strain = item.contract[1];
      const card = hand.find(c => c.suit === item.answer[0] && c.rank === item.answer[1]);
      const textbook = openingLead(hand, strain === 'N' ? null : strain);
      answer = { card, why: practiceText(item.why) || (textbook.card === card ? textbook.why : '') };
      const title = practiceText(item.title);
      $('lead-context').innerHTML = practiceCounter(i + 1, list.length) + (title ? `<h3 class="lead-title">${title}</h3>` : '') + practiceContext(item);
    } else {
      item = null;
      last = false;
      ({ hands: [, , , hand], contract } = Play.dealTable());
      answer = openingLead(hand, contract.strain === 'N' ? null : contract.strain);
      const bid = bidHtml(contract.level + contract.strain);
      $('lead-context').innerHTML = L(
        `South is declarer in <strong>${bid}</strong> (${trumpText(contract.strain)}). You are West, so you make the opening lead. Click the card you would lead.`,
        `דרום הוא הכרוז בחוזה <strong>${bid}</strong> (${trumpText(contract.strain)}). אתם במערב, ולכן אתם מבצעים את הובלת הפתיחה. לחצו על הקלף שהייתם מובילים.`);
    }
    answered = false;
    $('lead-feedback').className = 'feedback';
    $('lead-feedback').innerHTML = '';
    $('lead-deal').innerHTML = '';
    // You can skip a hand without answering it; the button stays outlined until you answer.
    navButtons();
    $('lead-next').classList.add('secondary');
    renderHand();
  }

  // One of your hands from practice/opening-leads.txt: the note, the auction (drawn like the
  // lessons' example hands) and the contract.
  function practiceContext(it) {
    const bid = bidHtml(it.contract) + [L('', ''), L(' doubled', ' בדאבל'), L(' redoubled', ' ברידאבל')][it.doubled];
    const declarer = SEAT_NAMES[it.declarer], you = SEAT_NAMES[it.leader];
    const note = practiceText(it.note);
    return (note ? `<div>${note}</div>` : '') + exampleAuction(it.dealer, it.auction) + `<p>${L(
      `${declarer} is declarer in <strong>${bid}</strong> (${trumpText(it.contract[1])}). You are ${you}, on declarer's left, so you make the opening lead. Click the card you would lead.`,
      `${declarer} הוא הכרוז בחוזה <strong>${bid}</strong> (${trumpText(it.contract[1])}). אתם ב${you}, משמאל לכרוז, ולכן אתם מבצעים את הובלת הפתיחה. לחצו על הקלף שהייתם מובילים.`)}</p>`;
  }

  // ---------- The play-out: from the lead on, every card is the solver's best (double dummy) ----------

  const trumpOf = () => (item.contract[1] === 'N' ? null : item.contract[1]);
  const declarerSide = () => item.declarer % 2;
  const needed = () => 6 + Number(item.contract[0]);
  const same = (a, b) => a.suit === b.suit && a.rank === b.rank;

  // The trick that defeats the contract: the defenders' (14 - needed)th.
  const settingTrick = () => 14 - needed();

  function play(seat, card) {
    Sound.cardPlayed();
    po.setNow = false;
    po.hands[seat] = po.hands[seat].filter(c => !same(c, card));
    if (po.trick.length && po.trick.length < 4 && card.suit !== po.trick[0].card.suit) po.voids[seat].add(po.trick[0].card.suit); // showed out
    po.trick.push({ seat, card });
    po.turn = (seat + 1) % 4;
    if (po.trick.length === 4) {
      const w = trickWinnerOf(po.trick, trumpOf());
      po.tricks[w % 2 === declarerSide() ? 1 : 0]++;
      po.turn = w;
      if (!po.set && po.tricks[0] === settingTrick()) {
        po.set = po.setNow = true;
        setTimeout(() => Sound.correct(), 150); // after the card's own sound
      }
    }
  }

  function startPlay(first) {
    po = { hands: item.hands.map(parseHand), trick: [], turn: item.leader, tricks: [0, 0], first, busy: false, error: null, voids: [0, 1, 2, 3].map(() => new Set()), set: false, setNow: false, setShown: false };
    play(item.leader, first);
    renderDeal();
  }

  // The solver's best card. When several cards are equally good, declarer (who also plays dummy's
  // cards) picks the one that works best without seeing the defenders' hands: see naturalChoice.
  async function bestCard(seat) {
    const scores = await DDS.plays(po.hands, po.trick, seat, item.contract[1]);
    const top = Math.max(...scores.map(r => r.score));
    const options = po.hands[seat].filter(c => scores.some(r => r.score === top && r.suit === c.suit && r.value === c.value));
    if (seat % 2 === declarerSide() && options.length > 1 && !equivalent(options)) {
      const picks = await naturalChoice(seat, options);
      if (picks.length === 1) return picks[0];
      return defenderChoice(picks, po.trick, seat, trumpOf());
    }
    return defenderChoice(options, po.trick, seat, trumpOf());
  }

  // Cards that are truly the same: one suit, with no card still held by anyone between them (the 7 and 6 of a suit).
  function equivalent(options) {
    if (options.some(c => c.suit !== options[0].suit)) return false;
    const vals = options.map(c => c.value).sort((a, b) => a - b);
    const held = po.hands.flat().filter(c => c.suit === options[0].suit).map(c => c.value);
    return held.every(v => v <= vals[0] || v >= vals[vals.length - 1] || vals.includes(v));
  }

  // Declarer sees only dummy and their own hand. Deal the defenders' cards at random many times (a
  // player who showed out of a suit gets none of it), ask the solver about each deal, and keep the
  // equally good cards that take the most tricks on average. The result of the hand doesn't change:
  // only which of the equally good cards is played.
  const SAMPLES = 24, SAMPLE_TIME = 900; // at most 24 deals, and stop after 0.9 s
  async function naturalChoice(seat, options) {
    const hidden = [0, 1, 2, 3].filter(s => s % 2 !== declarerSide());
    const pool = hidden.flatMap(s => po.hands[s]);
    const totals = options.map(() => 0);
    const start = performance.now();
    let n = 0;
    while (n < SAMPLES && performance.now() - start < SAMPLE_TIME) {
      const deal = sampleHands(hidden, pool);
      if (!deal) break;
      const scores = await DDS.plays(deal, po.trick, seat, item.contract[1]);
      options.forEach((c, i) => { totals[i] += scores.find(r => r.suit === c.suit && r.value === c.value)?.score ?? 0; });
      n++;
      await wait(0); // let the page breathe between solves
    }
    if (!n) return options;
    const most = Math.max(...totals);
    return options.filter((_, i) => totals[i] === most);
  }

  // One random layout of the defenders' cards, each keeping their number of cards and their voids.
  function sampleHands(hidden, pool) {
    for (let tries = 0; tries < 50; tries++) {
      const deal = po.hands.map(h => [...h]);
      hidden.forEach(s => { deal[s] = []; });
      const room = hidden.map(s => po.hands[s].length);
      const cards = [...pool].sort(() => Math.random() - 0.5);
      // The cards only one of them can hold go first.
      cards.sort((a, b) => hidden.filter(s => po.voids[s].has(b.suit)).length - hidden.filter(s => po.voids[s].has(a.suit)).length);
      let ok = true;
      for (const c of cards) {
        const can = [0, 1].filter(i => room[i] > 0 && !po.voids[hidden[i]].has(c.suit));
        if (!can.length) { ok = false; break; }
        const i = can.length === 1 ? can[0] : (Math.random() * (room[0] + room[1]) < room[0] ? 0 : 1);
        deal[hidden[i]].push(c);
        room[i]--;
      }
      if (ok) return deal;
    }
    return null;
  }

  // Plays the next card (the first of a new trick, if this one is complete).
  async function playCard() {
    if (po.trick.length === 4) po.trick = [];
    const me = po, seat = po.turn;
    const card = await bestCard(seat);
    if (po !== me) return; // another hand, or Start again, while the solver was thinking
    play(seat, card);
    renderDeal();
  }

  // One card, or (`all`) every card to the end, with a pause between cards and a longer one between tricks.
  async function run(all) {
    if (!po || po.busy) return;
    po.busy = true;
    const me = po;
    renderDeal();
    try {
      do {
        await playCard();
        if (po !== me) return;
        if (po.setNow) await wait(all ? PAUSE * 4 : 700); // a moment on the card that defeats the contract
        else if (all && po.hands.some(h => h.length)) await wait(po.trick.length === 4 ? PAUSE * 2 : PAUSE);
      } while (all && po.hands.some(h => h.length) && po === me);
    } catch (e) {
      me.error = e.code === 'isolation'
        ? L('Playing the hand on needs the solver, which runs only on the website.', 'כדי להמשיך לשחק את היד צריך את הפותר, שפועל רק באתר.')
        : L('The solver could not play this hand on.', 'הפותר לא הצליח להמשיך לשחק את היד.');
    }
    me.busy = false;
    if (po === me) renderDeal();
  }

  // The current trick in the middle of the table, each card on its player's side, as in the lessons' examples.
  // The card that defeats the contract glows, with a note beside it; the burst plays only once.
  function trickHtml() {
    const win = po.trick.length === 4 ? trickWinnerOf(po.trick, trumpOf()) : -1;
    const burst = po.setNow && !po.setShown;
    if (burst) po.setShown = true;
    const slot = s => {
      const t = po.trick.find(x => x.seat === s);
      const setting = s === win && po.setNow;
      const cls = (s === win ? ' win' : '') + (setting ? ' setting' + (burst ? ' burst' : '') : '');
      const note = setting ? `<span class="set-callout">✨ ${L('Setting trick!', 'לקיחת ההפלה!')}</span>` : '';
      return `<span class="tr-slot tr-${'NESW'[s]}${cls}">${t ? cardHtml(t.card) : ''}${note}</span>`;
    };
    return `<div class="tr-trick lead-trick">${[0, 3, 1, 2].map(slot).join('')}</div>`;
  }

  function scoreHtml() {
    const [def, decl] = po.tricks;
    const done = !po.hands.some(h => h.length);
    let text = L(`Tricks: defenders ${def}, declarer ${decl} (needs ${needed()})`, `לקיחות: המגינים ${def}, הכרוז ${decl} (צריך ${needed()})`);
    if (done) {
      const over = decl - needed();
      text = over >= 0
        ? L(`Declarer takes ${decl} tricks: <strong>${bidHtml(item.contract)} made</strong>.`, `הכרוז לוקח ${decl} לקיחות: <strong>${bidHtml(item.contract)} בוצע</strong>.`)
        : L(`Declarer takes ${decl} tricks: <strong>down ${-over}</strong>.`, `הכרוז לוקח ${decl} לקיחות: <strong>נפילה של ${-over}</strong>.`);
    }
    if (po.set && !done) {
      text = `<span class="set-pill">✓ ${L(`Tricks: defenders ${def}, declarer ${decl}`, `לקיחות: המגינים ${def}, הכרוז ${decl}`)} · <strong>${L('Contract defeated', 'החוזה נפל')}</strong></span>`;
    } else if (po.set) text = `<span class="set-pill">✓ ${text}</span>`;
    return `<div class="lead-score">${text}</div>`;
  }

  // After the lead: all four hands, with the key cards marked, and the play-out.
  function renderDeal() {
    const box = $('lead-deal');
    const keys = item.key || [];
    const isKey = (seat, card) => keys.some(k => k.seat === seat && k.card === card.suit + card.rank);
    box.innerHTML = `
      <div class="lead-deal-title">${L('The full deal', 'החלוקה המלאה')}</div>
      ${keys.length ? `<p class="muted small">${L('The cards with a gold ring are the ones that show why the lead is right.', 'הקלפים עם הטבעת הזהובה הם אלה שמראים למה ההובלה נכונה.')}</p>` : ''}
      <div class="table puzzle-table deal-table lead-table">
        ${exampleAuction(item.dealer, item.auction)}
        ${[0, 3, 1, 2].map(s => `<div class="seat ${['north', 'east', 'south', 'west'][s]}" data-seat="${s}"></div>`).join('')}
        <div class="deal-center">${bidHtml(item.contract)}<br>${L(`by ${SEAT_NAMES[item.declarer]}`, `הכרוז: ${SEAT_NAMES[item.declarer]}`)}
          ${po ? trickHtml() + scoreHtml() : ''}</div>
      </div>
      <div class="lead-play"></div>`;
    // During the play-out every card stays in its hand: the ones already played are grayed out.
    const hands = item.hands.map(parseHand);
    const played = (s, card) => po && !po.hands[s].some(c => same(c, card));
    hands.forEach((cards, s) => {
      const el = box.querySelector(`[data-seat="${s}"]`);
      const role = s === item.declarer ? L(' (declarer)', ' (כרוז)') : s === item.leader ? L(' (you)', ' (אתם)')
        : s === (item.declarer + 2) % 4 ? L(' (dummy)', ' (דומם)') : L(' (partner)', ' (השותף)');
      el.innerHTML = `<div class="seat-label"><strong>${SEAT_NAMES[s]}</strong>${role}</div>`;
      renderSuitRows(el, cards, (c, card) => {
        if (played(s, card)) c.classList.add('played-card');
        else {
          if (isKey(s, card)) c.classList.add('key-card');
          if (po && po.set) c.classList.add('after-set'); // the contract is already down: the rest is dimmed
        }
      });
    });
    const bar = box.querySelector('.lead-play');
    const button = (label, fn, primary) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = primary ? 'btn' : 'btn secondary';
      b.textContent = label;
      b.disabled = !!(po && po.busy);
      b.addEventListener('click', fn);
      bar.appendChild(b);
    };
    if (!po) {
      button(L('Play the hand on from your lead', 'שחקו את היד מההובלה שלכם'), () => startPlay(chosen), true);
      if (!same(chosen, answer.card)) button(L('Play it with the right lead', 'שחקו אותה עם ההובלה הנכונה'), () => startPlay(answer.card));
      return;
    }
    if (po.error) bar.insertAdjacentHTML('beforeend', `<p class="muted">${po.error}</p>`);
    const more = po.hands.some(h => h.length);
    const which = same(po.first, answer.card) ? L('Playing on with the right lead.', 'ממשיכים לשחק עם ההובלה הנכונה.') : L('Playing on with your lead.', 'ממשיכים לשחק עם ההובלה שלכם.');
    bar.insertAdjacentHTML('beforeend', `<p class="muted small">${which} ${L("Every card is the best play for its side. When several cards are equally good, declarer plays the one that works best without seeing the defenders' cards.", 'כל קלף הוא המשחק הטוב ביותר עבור הצד שלו. כשכמה קלפים טובים באותה מידה, הכרוז משחק את זה שעובד הכי טוב בלי לראות את הקלפים של המגינים.')}</p>`);
    if (more) {
      button(L('Next card ▶', 'הקלף הבא ◀'), () => run(false), true);
      button(L('Play to the end', 'שחקו עד הסוף'), () => run(true));
    }
    if (!same(po.first, answer.card)) button(L('Play it with the right lead', 'שחקו אותה עם ההובלה הנכונה'), () => startPlay(answer.card));
    else if (!same(po.first, chosen)) button(L('Play it with your lead', 'שחקו אותה עם ההובלה שלכם'), () => startPlay(chosen));
    if (!more || po.tricks[0] + po.tricks[1] > 0 || po.trick.length > 1) button(L('Start again', 'התחילו מחדש'), () => startPlay(po.first));
  }

  function renderHand(pick) {
    const area = $('lead-hand');
    area.innerHTML = '';
    renderFan(area, hand, (el, card) => {
      if (answered) {
        if (card === answer.card) el.classList.add('hint');
        else if (card === pick) el.classList.add('wrong-pick');
        return;
      }
      el.classList.add('playable');
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.addEventListener('click', () => choose(card));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(card); }
      });
    });
  }

  function choose(card) {
    if (answered) return;
    answered = true;
    chosen = card;
    const correct = card === answer.card;
    record(stats, correct);
    if (correct) Sound.correct();
    renderHand(card);
    let verdict = L('Correct!', 'נכון!');
    if (!correct) {
      const best = cardHtml(answer.card);
      verdict = card.suit === answer.card.suit
        ? L(`Right suit, but the textbook card is ${best}.`, `הסדרה נכונה, אבל הקלף לפי הספר הוא ${best}.`)
        : L(`The textbook lead is ${best}.`, `ההובלה לפי הספר היא ${best}.`);
    }
    $('lead-feedback').className = 'feedback ' + (correct ? 'good' : 'bad');
    $('lead-feedback').innerHTML = `<strong>${verdict}</strong>${answer.why ? `<div>${answer.why}</div>` : ''}`;
    $('lead-stats').textContent = statsText(stats);
    if (item) renderDeal();
    navButtons();
    $('lead-next').classList.remove('secondary');
    $('lead-next').focus({ preventScroll: true });
  }

  // Previous and Next: the selected hands don't start over, so Previous is off on the first hand and
  // Next on the last. Random deals have only Next.
  function navButtons() {
    $('lead-nav').hidden = false;
    $('lead-prev').hidden = topic === 'random';
    $('lead-prev').disabled = index === 0;
    $('lead-next').disabled = last;
  }

  function showTopic(key) {
    topic = LEAD_TOPICS.some(t => t.key === key) ? key : LEAD_TOPICS[0].key;
    index = 0;
    Saved.set('lead-topic', topic);
    document.querySelectorAll('#lead-topic button').forEach(b => b.classList.toggle('active', b.dataset.topic === topic));
    const part = topic !== 'random';
    $('lead-read').hidden = !part;
    if (part) $('lead-read').dataset.lessonPart = topic;
    next();
  }

  function init() {
    $('lead-topic').innerHTML = `
      <div class="topic-group">
        <div class="segmented" role="group" aria-label="${L('Opening leads', 'הובלות פתיחה')}">
          ${LEAD_TOPICS.map(t => `<button type="button" data-topic="${t.key}">${levelDot(PART_LEVELS[t.key])}${t.label}${t.key === 'random' ? '' : ` (${leadTopicHands(t.key).length})`}</button>`).join('')}
        </div>
      </div>${levelLegend()}`;
    document.querySelectorAll('#lead-topic button').forEach(b => b.addEventListener('click', () => showTopic(b.dataset.topic)));
    $('lead-read').textContent = L('📖 Read the lesson', '📖 לקריאת השיעור');
    $('lead-next').addEventListener('click', () => { index++; next(); });
    $('lead-prev').addEventListener('click', () => { index--; next(); });
    $('lead-stats').textContent = statsText(stats);
    showTopic(Saved.get('lead-topic'));
  }

  // From a lesson part's practice button.
  const open = key => showTopic(key);
  const count = key => leadTopicHands(key).length;
  const label = key => (LEAD_TOPICS.find(t => t.key === key) || {}).label;

  return { init, open, count, label };
})();
