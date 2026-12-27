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
  // Hidden for now (2026-12-27): remove `hidden` to show the Random deals button again.
  { key: 'random', label: L('Random deals', 'חלוקות אקראיות'), hidden: true },
];
const shownLeadTopics = () => LEAD_TOPICS.filter(t => !t.hidden);
const leadTopicHands = key => practiceHands('openingLeads').filter(h => h.section === key);

const LeadTrainer = (() => {
  const stats = makeStats();
  let hand, contract, answer, answered, item = null, last = false, chosen = null;
  let topic = LEAD_TOPICS[0].key, index = 0;
  let leads = null; // the solver's count for each opening lead: { hands, scores } or { error }
  const $ = id => document.getElementById(id);

  function next() {
    const list = topic === 'random' ? [] : leadTopicHands(topic);
    leads = null;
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
    return (note ? `<div>${note}</div>` : '') + exampleAuction(it.dealer, it.auction, it.alerts) + `<p>${L(
      `${declarer} is declarer in <strong>${bid}</strong> (${trumpText(it.contract[1])}). You are ${you}, on declarer's left, so you make the opening lead. Click the card you would lead.`,
      `${declarer} הוא הכרוז בחוזה <strong>${bid}</strong> (${trumpText(it.contract[1])}). אתם ב${you}, משמאל לכרוז, ולכן אתם מבצעים את הובלת הפתיחה. לחצו על הקלף שהייתם מובילים.`)}</p>`;
  }

  // ---------- After the lead: the full deal, with the solver's count for each lead ----------

  const needed = () => 6 + Number(item.contract[0]);
  const same = (a, b) => a.suit === b.suit && a.rank === b.rank;

  // The defenders' tricks for each card you could lead, with best play by both sides (double dummy).
  async function countLeads() {
    const me = item;
    try {
      const hands = item.hands.map(parseHand);
      const scores = await DDS.plays(hands, [], item.leader, item.contract[1]);
      if (item !== me) return;
      leads = { hands, scores };
    } catch (e) {
      if (item !== me) return;
      leads = { error: e.code === 'isolation'
        ? L('The trick count needs the solver, which runs only on the website.', 'ספירת הלקיחות צריכה את הפותר, שפועל רק באתר.')
        : L('The solver could not count the tricks for this hand.', 'הפותר לא הצליח לספור את הלקיחות ביד הזו.') };
    }
    renderDeal();
    renderHand(chosen);
  }

  // A card's count. The solver may list only one of two touching cards (the ♠Q and ♠J are the
  // same lead when no one else holds a card between them), so look for its equal.
  function tricksFor(card) {
    const { hands, scores } = leads;
    const direct = scores.find(r => r.suit === card.suit && r.value === card.value);
    if (direct) return direct.score;
    const others = hands.filter((_, s) => s !== item.leader).flat().filter(c => c.suit === card.suit).map(c => c.value);
    const mine = hands[item.leader].filter(c => c.suit === card.suit);
    for (const c of mine) {
      const lo = Math.min(c.value, card.value), hi = Math.max(c.value, card.value);
      const r = scores.find(x => x.suit === c.suit && x.value === c.value);
      if (r && !others.some(v => v > lo && v < hi)) return r.score;
    }
    return null;
  }

  // "Your lead ♠4: the defenders take 3 tricks, so 3NT makes."
  function leadLine(label, card) {
    const n = tricksFor(card);
    if (n === null) return '';
    const down = n - (13 - needed());
    const result = down > 0
      ? L(`<strong>down ${down}</strong>`, `<strong>נפילה של ${down}</strong>`)
      : L(`<strong>${bidHtml(item.contract)} makes</strong>`, `<strong>${bidHtml(item.contract)} מבוצע</strong>`);
    return `<div>${label} ${cardHtml(card)}: ${L(`the defenders take ${n} trick${n === 1 ? '' : 's'}`, n === 1 ? 'המגינים לוקחים לקיחה אחת' : `המגינים לוקחים ${n} לקיחות`)}, ${result}.</div>`;
  }

  // After the lead: all four hands, with the key cards marked, and on each of your cards the
  // number of tricks the defenders take if you lead it.
  function renderDeal() {
    const box = $('lead-deal');
    const keys = item.key || [];
    const isKey = (seat, card) => keys.some(k => k.seat === seat && k.card === card.suit + card.rank);
    const beat = 14 - needed(); // the defenders' tricks that defeat the contract
    let summary = `<span class="muted">${L('Counting the tricks…', 'סופר את הלקיחות…')}</span>`;
    if (leads?.error) summary = `<span class="muted">${leads.error}</span>`;
    else if (leads) {
      summary = leadLine(L('Your lead', 'ההובלה שלכם'), chosen) +
        (same(chosen, answer.card) ? '' : leadLine(L('The right lead', 'ההובלה הנכונה'), answer.card));
    }
    box.innerHTML = `
      <div class="lead-deal-title">${L('The full deal', 'החלוקה המלאה')}</div>
      ${keys.length ? `<p class="muted small">${L('The cards with a gold ring are the ones that show why the lead is right.', 'הקלפים עם הטבעת הזהובה הם אלה שמראים למה ההובלה נכונה.')}</p>` : ''}
      <div class="table puzzle-table deal-table lead-table">
        ${exampleAuction(item.dealer, item.auction, item.alerts)}
        ${[0, 3, 1, 2].map(s => `<div class="seat ${['north', 'east', 'south', 'west'][s]}" data-seat="${s}"></div>`).join('')}
        <div class="deal-center">${bidHtml(item.contract)}<br>${L(`by ${SEAT_NAMES[item.declarer]}`, `הכרוז: ${SEAT_NAMES[item.declarer]}`)}</div>
      </div>
      <div class="lead-count">${summary}</div>
      ${leads && !leads.error ? `<p class="muted small">${L(
        `The number on each of your cards above is how many tricks the defenders take if you lead it, when both sides then play perfectly, as if they could see all four hands. Green defeats ${bidHtml(item.contract)}: the defenders need ${beat}.`,
        `המספר על כל אחד מהקלפים שלכם למעלה הוא מספר הלקיחות שהמגינים לוקחים אם תובילו אותו, כששני הצדדים משחקים אחר כך בצורה מושלמת, כאילו הם רואים את כל ארבע הידיים. ירוק מפיל את ${bidHtml(item.contract)}: המגינים צריכים ${beat}.`)}</p>` : ''}`;
    item.hands.map(parseHand).forEach((cards, s) => {
      const el = box.querySelector(`[data-seat="${s}"]`);
      const role = s === item.declarer ? L(' (declarer)', ' (כרוז)') : s === item.leader ? L(' (you)', ' (אתם)')
        : s === (item.declarer + 2) % 4 ? L(' (dummy)', ' (דומם)') : L(' (partner)', ' (השותף)');
      el.innerHTML = `<div class="seat-label"><strong>${SEAT_NAMES[s]}</strong>${role}</div>`;
      renderSuitRows(el, cards, (c, card) => {
        if (isKey(s, card)) c.classList.add('key-card');
      });
    });
  }

  function renderHand(pick) {
    const area = $('lead-hand');
    area.innerHTML = '';
    renderFan(area, hand, (el, card) => {
      if (answered) {
        if (card === answer.card) el.classList.add('hint');
        else if (card === pick) el.classList.add('wrong-pick');
        // The solver's count for each lead: the defenders' tricks, green when they defeat the contract.
        const n = item && leads && !leads.error ? tricksFor(card) : null;
        if (n !== null) el.insertAdjacentHTML('beforeend', `<span class="lead-tricks ${n >= 14 - needed() ? 'good' : 'bad'}">${n}</span>`);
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
    if (item) { renderDeal(); countLeads(); }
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
    topic = shownLeadTopics().some(t => t.key === key) ? key : LEAD_TOPICS[0].key; // a hidden topic, even if saved, isn't shown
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
          ${shownLeadTopics().map(t => `<button type="button" data-topic="${t.key}">${levelDot(PART_LEVELS[t.key])}${t.label}${t.key === 'random' ? '' : ` (${leadTopicHands(t.key).length})`}</button>`).join('')}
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
