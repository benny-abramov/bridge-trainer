// Card-play puzzles: hand-built endings where all four hands are shown, you play North and South,
// and the defenders play perfectly using a small exhaustive (double-dummy) solver.
// This file holds the solver and the reusable puzzle player; js/declarer.js holds the Declarer Play
// techniques, and the hands come from practice/declarer-play.txt.

// ---------- Double-dummy solver for small endings ----------

function trickWinnerOf(trick, trump) {
  let best = trick[0];
  for (const t of trick.slice(1)) {
    const a = t.card, b = best.card;
    if ((a.suit === b.suit && a.value > b.value) || (a.suit === trump && b.suit !== trump)) best = t;
  }
  return best.seat;
}

// A defender's choice among equally good cards, so the play looks like real defence: lead the
// lowest, second hand low, and when partner is already winning play the lowest; otherwise (third
// or fourth hand) take the trick with the cheapest card that wins it so far, or play the lowest.
function defenderChoice(options, trick, seat, trump) {
  const lowest = cards => cards.reduce((a, b) => (b.value < a.value ? b : a));
  if (trick.length < 2 || trickWinnerOf(trick, trump) === (seat + 2) % 4) return lowest(options);
  const winners = options.filter(c => trickWinnerOf([...trick, { seat, card: c }], trump) === seat);
  return lowest(winners.length ? winners : options);
}

function legalOf(hand, trick) {
  if (!trick.length) return hand;
  const follow = hand.filter(c => c.suit === trick[0].card.suit);
  return follow.length ? follow : hand;
}

// Returns helpers that count how many of the remaining tricks North-South take with best play by both sides.
function makeSolver(trump) {
  const memo = new Map();
  const key = (hands, turn) => hands.map(h => h.map(c => c.suit + c.rank).join('')).join('|') + turn;

  function search(hands, trick, turn) {
    if (trick.length) return explore(hands, trick, turn);
    if (!hands[turn].length) return 0;
    const k = key(hands, turn);
    if (!memo.has(k)) memo.set(k, explore(hands, trick, turn));
    return memo.get(k);
  }

  // The legal cards worth trying: of cards in one hand that touch (no card still in play between
  // them, counting the cards on the table), only the top one, since they all give the same result.
  function distinct(hands, trick, turn) {
    const legal = legalOf(hands[turn], trick);
    if (legal.length < 2) return legal;
    const mine = new Set(hands[turn]);
    const inPlay = [...hands.flat(), ...trick.map(t => t.card)];
    const out = [], tops = new Set();
    for (const card of legal) {
      const above = inPlay.filter(c => c.suit === card.suit && c.value > card.value).sort((a, b) => a.value - b.value);
      let top = card;
      for (const c of above) { if (!mine.has(c)) break; top = c; }
      if (!tops.has(top)) { tops.add(top); out.push(card); }
    }
    return out;
  }

  function explore(hands, trick, turn) {
    const ns = turn % 2 === 0;
    let best = ns ? -1 : Infinity;
    for (const card of distinct(hands, trick, turn)) {
      const v = after(hands, trick, turn, card);
      if (ns ? v > best : v < best) best = v;
    }
    return best;
  }

  // North-South tricks from here on (including the current trick) after `turn` plays `card`.
  function after(hands, trick, turn, card) {
    const next = hands.map((h, i) => (i === turn ? h.filter(c => c !== card) : h));
    const played = [...trick, { seat: turn, card }];
    if (played.length === 4) {
      const w = trickWinnerOf(played, trump);
      return (w % 2 === 0 ? 1 : 0) + search(next, [], w);
    }
    return search(next, played, (turn + 1) % 4);
  }

  return { search, after };
}

// ---------- Trick slots ----------

// One mark per trick in the puzzle: won, still winnable with best play, lost through a mistake,
// or a trick the defenders were always going to take.
const slotMark = kind => `<span class="ts-mark ${kind}">${kind === 'lost' ? '✕' : kind === 'theirs' ? '–' : ''}</span>`;

function trickSlotsHtml(won, possible, best, total) {
  return [
    ...Array(won).fill('won'),
    ...Array(possible - won).fill('open'),
    ...Array(best - possible).fill('lost'),
    ...Array(total - best).fill('theirs'),
  ].map(slotMark).join('');
}

const TRICK_SLOTS_LEGEND = L(
  `${slotMark('won')} won · ${slotMark('open')} still possible · ${slotMark('lost')} lost by a mistake · ${slotMark('theirs')} the defenders' trick`,
  `${slotMark('won')} נלקחה · ${slotMark('open')} עדיין אפשרית · ${slotMark('lost')} אבדה בגלל טעות · ${slotMark('theirs')} לקיחה של המגינים`);

// ---------- Puzzle player ----------

// A puzzle section: `topics` maps a key to { label, intro, puzzles }, and `groups` lists the topic
// keys under group labels for the menu. Each topic shows its intro and a "Practice hands" button
// that opens the puzzle player.
// Endings of up to SMALL_ENDING cards per hand are solved by makeSolver, instantly and offline.
// Longer puzzles, up to full 13-card deals, are solved by DDS (js/dds.js), which loads the first
// time it's needed and only runs on the website.
const SMALL_ENDING = 6;

function makePuzzleSection(prefix, topics, groups) {
  const TRICK_PAUSE = 1000;
  const AI_DELAY = 550;
  let topic = Object.keys(topics)[0];
  let index = 0;
  let st = null;
  let timer = null;
  let hideDefenders = Saved.get(prefix + '-hide') === '1'; // kept in this browser
  let showPlayed = Saved.get(prefix + '-played') === '1'; // each hand shows its played cards, grayed
  let hintOn = false; // Hint is on: each time it's your turn, a good card is marked (until the page is reloaded)
  // Whether West's and East's cards are face down right now. When the hand ends they're turned
  // face up for review (st.showAll), but the button can still hide and show them.
  const defendersHidden = () => hideDefenders && !st.showAll;
  const $ = id => document.getElementById(prefix + '-' + id);

  const puzzle = () => topics[topic].puzzles[index];
  const isHuman = seat => seat % 2 === 0;

  async function start() {
    clearTimeout(timer);
    const p = puzzle();
    if (!p) return;
    releaseHeights();
    const size = parseHand(p.hands[0]).length;
    st = {
      hands: p.hands.map(parseHand),
      dealt: null, // the starting hands (the same card objects), for "Show played cards
      trick: [],
      turn: p.leader,
      tricks: [0, 0],
      busy: false,
      done: false,
      dds: size > SMALL_ENDING,
      solver: size > SMALL_ENDING ? null : makeSolver(p.trump),
      showSolution: false,
      solving: true,
      error: null,
      verdict: null, // your last card: { good: true } or { good: false, cost: tricks lost }
      lost: 0, // tricks your mistakes have cost so far: the light stays red once this is above 0
      greenPoint: null, // the position before your last card while the light was still green
      showAll: false, // the hand is over and West's and East's cards are turned face up
      made: false, // the target has been reached
      madeNow: false, // ... with the trick on the table: its winning card glows
      madeAt: 0, // when: the trick is drawn again during the pause, and its burst carries on from there
      history: [], // the position at the start of each trick: history[i] is after i tricks
      at: 0, // which of them this trick started from
    };
    st.dealt = st.hands.map(h => [...h]);
    // Shown while the first position is solved (with DDS, that includes loading it).
    st.possible = st.bestAtStart = st.target = p.target ?? size;
    render();
    const me = st;
    if (!(await refresh())) return;
    if (st !== me) return;
    st.bestAtStart = st.possible;
    // Without a "Need:" line, the target is the most that perfect play can make.
    st.target = p.target ?? st.bestAtStart;
    st.history = [snapshot()];
    render();
    schedule();
  }

  // The trick navigation (Start, Previous trick, Next trick, Latest): each trick's starting
  // position is kept, so you can go back and replay from there, or step forward again through
  // the tricks you played. Playing a card of your own from an earlier position drops the later ones.
  function snapshot() {
    return {
      hands: st.hands.map(h => [...h]), turn: st.turn, tricks: [...st.tricks], verdict: st.verdict, lost: st.lost,
      greenPoint: st.greenPoint, values: st.values, possible: st.possible, made: st.made, done: st.done,
    };
  }
  function goTo(i) {
    const g = st.history[i];
    if (!g || st.solving) return; // wait for the solver, or its answer would land on the old position
    clearTimeout(timer);
    Object.assign(st, {
      hands: g.hands.map(h => [...h]), trick: [], turn: g.turn, tricks: [...g.tricks], verdict: g.verdict, lost: g.lost,
      greenPoint: g.greenPoint, values: g.values, possible: g.possible, made: g.made, done: g.done, showAll: g.done,
      busy: false, solving: false, madeNow: false, at: i,
    });
    render();
    schedule();
  }
  // Previous trick: back to the start of this trick once you have played to it (or it is
  // complete), otherwise to the start of the trick before.
  const prevTrick = () => (st.trick.some(t => isHuman(t.seat)) ? st.at : st.at - 1);

  // The position being played: during the pause after a trick, the next trick's lead.
  const position = () => ({ hands: st.hands, trick: st.trick.length === 4 ? [] : st.trick, turn: st.turn });

  // North-South tricks from here on (the current trick included) for each legal card of the
  // player on turn, with best play by both sides afterwards.
  async function cardValues({ hands, trick, turn }) {
    const legal = legalOf(hands[turn], trick);
    if (!st.dds) return new Map(legal.map(c => [c, st.solver.after(hands, trick, turn, c)]));
    const scores = await DDS.plays(hands, trick, turn, puzzle().trump || 'N'); // no-trump puzzles have trump null
    const left = hands[turn].length; // tricks still to play, the current one included
    return new Map(legal.map(c => {
      const r = scores.find(x => x.suit === c.suit && x.value === c.value);
      return [c, isHuman(turn) ? r.score : left - r.score];
    }));
  }

  // Solves the current position: each legal card's value (for the defenders' choice and the
  // hint) and the most tricks North-South can still end up with. Returns false if this puzzle
  // was left meanwhile or the solver failed.
  async function refresh() {
    const me = st;
    const pos = position();
    if (pos.hands.every(h => !h.length)) {
      st.values = new Map();
      st.possible = st.tricks[0];
      st.solving = false;
      return true;
    }
    st.solving = true;
    let values;
    try {
      values = await cardValues(pos);
    } catch (e) {
      if (st !== me) return false;
      st.solving = false;
      st.error = e.code === 'isolation'
        ? L(`This puzzle has more than ${SMALL_ENDING} cards in each hand, so it needs the double-dummy solver, which only runs on the website. Open the site from its usual address.`,
          `בחידה הזאת יש יותר מ־${SMALL_ENDING} קלפים בכל יד, ולכן היא צריכה את פותר הדאבל דאמי, שפועל רק באתר עצמו. פתחו את האתר מהכתובת הרגילה שלו.`)
        : L(`The solver failed: ${e.message}`, `הפותר נכשל: ${e.message}`);
      render();
      return false;
    }
    if (st !== me) return false;
    const all = [...values.values()];
    st.values = values;
    st.possible = st.tricks[0] + (isHuman(pos.turn) ? Math.max(...all) : Math.min(...all));
    st.solving = false;
    return true;
  }

  // Best cards for `seat` right now: max for North-South, min for the defenders.
  function bestCards(seat) {
    const legal = legalOf(st.hands[seat], st.trick);
    const values = legal.map(c => st.values.get(c));
    const target = isHuman(seat) ? Math.max(...values) : Math.min(...values);
    return legal.filter((c, i) => values[i] === target);
  }

  async function playCard(seat, card) {
    if (st.done || st.busy || st.solving || st.error || seat !== st.turn) return;
    const me = st;
    if (isHuman(seat)) {
      st.history.length = st.at + 1;
      // While no mistake has been made, remember this position: if this card turns out to be the
      // mistake, "Back to before the mistake" returns here.
      if (!st.lost) {
        st.greenPoint = {
          hands: [...st.hands], trick: [...st.trick], turn: st.turn, tricks: [...st.tricks],
          verdict: st.verdict, values: st.values, possible: st.possible,
        };
      }
      const best = Math.max(...st.values.values());
      const cost = best - st.values.get(card);
      st.verdict = { good: cost === 0, cost };
      st.lost += cost;
    }
    st.hands[seat] = st.hands[seat].filter(c => c !== card);
    st.trick.push({ seat, card });
    st.madeNow = false;
    Sound.cardPlayed();
    if (isHuman(seat) && !st.verdict.good) setTimeout(() => Sound.wrong(), 120); // after the card's own sound
    if (st.trick.length < 4) {
      st.turn = (seat + 1) % 4;
      render();
      if (!(await refresh()) || st !== me) return;
      render();
      schedule();
      return;
    }
    const w = trickWinnerOf(st.trick, puzzle().trump);
    st.tricks[w % 2]++;
    st.turn = w;
    st.busy = true;
    if (!st.made && st.tricks[0] >= st.target) {
      st.made = st.madeNow = true;
      st.madeAt = Date.now();
      setTimeout(() => Sound.correct(), 150); // after the card's own sound
    }
    render();
    if (!(await refresh()) || st !== me) return;
    render();
    timer = setTimeout(() => {
      st.trick = [];
      st.busy = false;
      if (!st.hands[w].length) {
        st.done = true;
        st.showAll = true;
      }
      st.at++;
      st.history[st.at] = snapshot();
      render();
      schedule();
    }, st.madeNow ? TRICK_PAUSE * 2 : TRICK_PAUSE); // a longer moment on the trick that makes the contract
  }

  function schedule() {
    if (st.done || st.busy || st.solving || st.error || isHuman(st.turn)) return;
    timer = setTimeout(() => {
      const options = bestCards(st.turn);
      playCard(st.turn, defenderChoice(options, st.trick, st.turn, puzzle().trump));
    }, AI_DELAY);
  }

  function renderSeat(seat) {
    const el = $('seat-' + seat);
    el.innerHTML = '';
    el.classList.toggle('to-play', !st.done && !st.busy && st.turn === seat);
    const roles = L(['Dummy (you play)', 'Defender', 'You — declarer', 'Defender'], ['דומם (אתם משחקים)', 'מגן', 'אתם: הכרוז', 'מגן']);
    const label = document.createElement('div');
    label.className = 'seat-label';
    label.innerHTML = `<strong>${SEAT_NAMES[seat]}</strong> <span>${roles[seat]}</span>`;
    el.appendChild(label);
    // Once the hand is over, show the starting cards again so you can look back at the whole position.
    const hand = sortForTrump(st.done ? parseHand(puzzle().hands[seat]) : st.hands[seat], puzzle().trump);
    // "Show played cards": the cards this hand played in earlier tricks, grayed (the ones on
    // the table now are left out). Not once the hand is over, when every hand is shown whole.
    const onTable = st.trick.length === 4 ? [] : st.trick.map(t => t.card);
    const gone = showPlayed && !st.done
      ? st.dealt[seat].filter(c => !st.hands[seat].includes(c) && !onTable.includes(c)) : [];
    if (!hand.length && !gone.length) return;
    // Hidden defenders: just the backs of their cards, and after them any played cards, face up
    // (everyone saw them), so their place gives nothing away.
    if (!isHuman(seat) && defendersHidden()) {
      const fan = document.createElement('div');
      fan.className = 'fan backs';
      hand.forEach(() => fan.appendChild(createCardEl(null, { faceDown: true })));
      sortForTrump(gone, puzzle().trump).forEach((c, i) => {
        const cardEl = createCardEl(c, { gap: i === 0 && hand.length > 0 });
        cardEl.classList.add('played-out');
        fan.appendChild(cardEl);
      });
      el.appendChild(fan);
      return;
    }
    const shown = gone.length ? sortForTrump([...hand, ...gone], puzzle().trump) : hand;

    const myTurn = isHuman(seat) && !st.done && !st.busy && !st.solving && !st.error && st.turn === seat;
    const legal = myTurn ? legalOf(hand, st.trick) : [];
    const hintCard = hintOn && myTurn ? bestCards(seat)[0] : null;
    // West and East show one row per suit so they fit beside the trick: on a phone, and always
    // when the hands are longer than an ending.
    const draw = seat % 2 && (longHands() || matchMedia('(max-width: 560px)').matches) ? renderSuitRows : renderFan;
    draw(el, shown, (cardEl, card) => {
      if (gone.includes(card)) {
        cardEl.classList.add('played-out');
        cardEl.setAttribute('aria-label', cardEl.getAttribute('aria-label') + L(' (played)', ' (שוחק)'));
        return;
      }
      if (!myTurn) return;
      if (!legal.includes(card)) { cardEl.classList.add('dim'); return; }
      cardEl.classList.add('playable');
      cardEl.tabIndex = 0;
      cardEl.setAttribute('role', 'button');
      if (card === hintCard) cardEl.classList.add('hint');
      cardEl.addEventListener('click', () => playCard(seat, card));
      cardEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playCard(seat, card); }
      });
    });
  }

  // The light and the tricks each side has taken. Green while every card you've played kept the
  // best result; red from your first mistake until the end of the hand (or until you go back to before it).
  function renderMeter() {
    const v = st.verdict;
    const light = st.lost ? 'bad' : v ? 'good' : '';
    const caption = st.lost
      ? (st.lost === 1 ? L('A mistake cost a trick', 'טעות עלתה בלקיחה') : L(`Mistakes cost ${st.lost} tricks`, `טעויות עלו ב־${st.lost} לקיחות`))
      : v ? L('Good play', 'מהלך טוב') : L('Your play', 'המהלך שלכם');
    $('meter').innerHTML = `
      <div class="pm-verdict"><span class="pm-light ${light}" aria-hidden="true">${light === 'bad' ? '✕' : light ? '✓' : ''}</span>${caption}</div>
      <div class="pm-score" aria-label="${L(`Tricks: North-South ${st.tricks[0]}, East-West ${st.tricks[1]}`, `לקיחות: צפון-דרום ${st.tricks[0]}, מזרח-מערב ${st.tricks[1]}`)}">
        <span>${L('N-S', 'צ-ד')}</span><span>${L('E-W', 'מ-מ')}</span><b>${st.tricks[0]}</b><b>${st.tricks[1]}</b>
      </div>`;
  }

  function renderCenter() {
    const center = $('trick');
    center.innerHTML = '';
    const winner = st.trick.length === 4 ? trickWinnerOf(st.trick, puzzle().trump) : null;
    ['north', 'east', 'south', 'west'].forEach((pos, seat) => {
      const slot = document.createElement('div');
      slot.className = 'slot ' + pos;
      const played = st.trick.find(t => t.seat === seat);
      if (played) {
        const cardEl = createCardEl(played.card);
        if (seat === winner) cardEl.classList.add('winner');
        slot.appendChild(cardEl);
        // The card that makes the contract: a gold glow (a burst the first time) and a note beside it.
        if (seat === winner && st.madeNow) {
          const delay = `-${Date.now() - st.madeAt}ms`;
          cardEl.classList.add('made-card', 'burst');
          cardEl.style.animationDelay = delay;
          slot.insertAdjacentHTML('beforeend', `<span class="set-callout" style="animation-delay: ${delay}">✨ ${madeText()}!</span>`);
        }
      }
      center.appendChild(slot);
    });
  }

  const madeText = () => (puzzle().contract ? L('Contract made', 'החוזה בוצע') : L('Target reached', 'הגעתם ליעד'));
  const madePill = () => `<span class="made-pill">✓ ${L(`Tricks: N-S ${st.tricks[0]}`, `לקיחות: צפון-דרום ${st.tricks[0]}`)} · <strong>${madeText()}</strong></span>`;

  function statusText() {
    const p = puzzle();
    const need = Math.max(0, st.target - st.tricks[0]);
    if (st.done) {
      return st.tricks[0] >= st.target
        ? L('Solved!', 'פתרתם!')
        : L(`You took ${st.tricks[0]} of the ${st.target} tricks you needed.`, `לקחתם ${st.tricks[0]} מתוך ${st.target} הלקיחות שהייתם צריכים.`);
    }
    if (st.error) return `<span class="warn">${st.error}</span>`;
    if (st.solving && !st.values) return st.dds
      ? L('Loading the double-dummy solver…', 'טוען את פותר הדאבל דאמי…')
      : L('Preparing the puzzle…', 'מכין את החידה…');
    let warn = '';
    if (st.possible < st.target) {
      warn = ` <span class="warn">${L('A mistake cost a trick (✕), so the target can no longer be reached. Press ↶ Back to before the mistake, or go back with the trick buttons under the table.', 'טעות עלתה בלקיחה (✕), וכבר אי אפשר להגיע ליעד. לחצו על ↶ חזרה לפני הטעות, או חזרו אחורה עם כפתורי הלקיחות שמתחת לשולחן.')}</span>`;
    } else if (st.possible < st.bestAtStart) {
      warn = ` <span class="warn">${L('A mistake cost a trick (✕), but you can still reach the target.', 'טעות עלתה בלקיחה (✕), אבל עדיין אפשר להגיע ליעד.')}</span>`;
    }
    // The warning stays during the pause after a trick too, so the line doesn't change height.
    if (st.busy && st.madeNow) return madePill();
    if (st.busy) return L(`${SEAT_NAMES[trickWinnerOf(st.trick, p.trump)]} wins the trick.`, `${SEAT_NAMES[trickWinnerOf(st.trick, p.trump)]} זוכה בלקיחה.`) + warn;
    if (!isHuman(st.turn)) return L(`${SEAT_NAMES[st.turn]} is thinking…`, `${SEAT_NAMES[st.turn]} חושב…`) + warn;
    const from = st.turn === 2 ? L('your hand (South)', 'מהיד שלכם (דרום)') : L('dummy (North)', 'מהדומם (צפון)');
    const still = st.made ? madePill() : L(`You still need ${need} trick${need === 1 ? '' : 's'}.`, need === 1 ? 'נדרשת לכם עוד לקיחה אחת.' : `נדרשות לכם עוד ${need} לקיחות.`);
    return L(`Play a card from <strong>${from}</strong>. `, `שחקו קלף <strong>${from}</strong>. `) + still + warn;
  }

  function render() {
    const t = topics[topic];
    const p = puzzle();
    $('title').textContent = L(`Puzzle ${index + 1} of ${t.puzzles.length}: ${p.title}`, `חידה ${index + 1} מתוך ${t.puzzles.length}: ${p.title}`);
    const strain = trumpText(p.trump);
    const n = cardsLeftAtStart();
    const contract = p.contract ? L(`Contract: ${bidHtml(p.contract)}. `, `החוזה: ${bidHtml(p.contract)}. `) : '';
    $('setup').innerHTML = L(
      `<strong>${contract}${strain[0].toUpperCase() + strain.slice(1)}. ${SEAT_NAMES[p.leader]} to lead. You need ${st.target} of the ${n === 13 ? '' : 'last '}${n} tricks.</strong> The defenders can see every card and will play perfectly. `,
      `<strong>${contract}${strain}. ${SEAT_NAMES[p.leader]} מוביל. אתם צריכים ${st.target} מתוך ${n} הלקיחות${n === 13 ? '' : ' האחרונות'}.</strong> המגינים רואים את כל הקלפים ומשחקים בצורה מושלמת. `) +
      colorSuits(p.idea);
    // The contract in the table's top-left corner.
    const box = $('contract');
    box.hidden = !p.contract;
    if (p.contract) {
      box.innerHTML = `<div class="tc-bid">${bidHtml(p.contract)}</div>` +
        `<div>${L('South declares', 'הכרוז: דרום')}</div>` +
        `<div>${L(`Need ${st.target} of ${n} tricks`, `צריך ${st.target} מתוך ${n} לקיחות`)}</div>`;
    }
    $('prev').disabled = index === 0;
    $('next').disabled = index === t.puzzles.length - 1;
    $('hint').disabled = st.done || !!st.error;
    $('hint').setAttribute('aria-pressed', hintOn);
    const last = st.history.length - 1;
    $('to-start').disabled = st.solving || (st.at === 0 && !st.trick.length);
    $('trick-prev').disabled = st.solving || prevTrick() < 0;
    $('trick-next').disabled = st.solving || st.at >= last;
    $('to-end').disabled = st.solving || st.at >= last;
    const played = st.at + (st.trick.length === 4 ? 1 : 0); // tricks done, the one in the pause included
    // Icons only in the table; the tooltip (and the screen-reader label) names each button.
    [['to-start', L('Back to the start', 'חזרה להתחלה')], ['trick-prev', L('Previous trick', 'הלקיחה הקודמת')],
      ['trick-next', L('Next trick', 'הלקיחה הבאה')], ['to-end', L('To the last trick you played', 'ללקיחה האחרונה ששיחקתם')]]
      .forEach(([id, text]) => { $(id).title = text; $(id).setAttribute('aria-label', text); });
    const trickNo = Math.min(played + 1, n);
    $('trick-at').textContent = st.done ? `${n} / ${n}` : `${trickNo} / ${n}`;
    $('trick-at').title = st.done ? L(`All ${n} tricks played`, `כל ${n} הלקיחות שוחקו`) : L(`Trick ${trickNo} of ${n}`, `לקיחה ${trickNo} מתוך ${n}`);
    $('undo').hidden = !(st.lost && st.greenPoint);
    $('undo').disabled = st.solving;
    $('status').innerHTML = statusText();

    $('slots').innerHTML = trickSlotsHtml(st.tricks[0], st.possible, st.bestAtStart, n);
    $('slots').setAttribute('aria-label', L(
      `${st.tricks[0]} won, ${st.possible - st.tricks[0]} still possible, ${st.bestAtStart - st.possible} lost through a mistake`,
      `${st.tricks[0]} נלקחו, ${st.possible - st.tricks[0]} עדיין אפשריות, ${st.bestAtStart - st.possible} אבדו בגלל טעות`));
    $('need').textContent = L(`need ${st.target} of ${n}`, `נדרשות ${st.target} מתוך ${n}`);
    $('legend').innerHTML = TRICK_SLOTS_LEGEND;

    const fb = $('feedback');
    if (st.done) {
      const ok = st.tricks[0] >= st.target;
      fb.className = 'feedback ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<strong>${ok ? L('Solved!', 'פתרתם!') : L('Not this time.', 'לא הפעם.')}</strong>${colorSuits(p.solution)}`;
    } else if (st.showSolution) {
      fb.className = 'feedback';
      fb.innerHTML = `<strong>${L('Solution', 'הפתרון')}</strong>${colorSuits(p.solution)}`;
    } else {
      fb.className = 'feedback';
      fb.innerHTML = '';
    }

    $('seat-0').parentElement.classList.toggle('long-hands', longHands());
    renderMeter();
    // The icon buttons in the table: the tooltip and the screen-reader label say what a press does.
    const tool = (id, text) => { $(id).title = text; $(id).setAttribute('aria-label', text); };
    tool('hint', hintOn ? L('Hint is on: press to turn it off', 'הרמז פועל: לחצו כדי לכבות אותו')
      : L('Hint: mark a good card to play each time', 'רמז: סימון קלף טוב לשחק בכל תור'));
    tool('hide', defendersHidden() ? L("Show the defenders' cards", 'הצגת הקלפים של המגינים') : L("Hide the defenders' cards", 'הסתרת הקלפים של המגינים'));
    $('hide').classList.toggle('shut', defendersHidden());
    $('played').hidden = st.done;
    // Show solution / Hide solution; once the hand is over the solution is shown anyway.
    $('solution').hidden = st.done;
    tool('solution', st.showSolution ? L('Hide solution', 'הסתרת הפתרון') : L('Show solution', 'הצגת הפתרון'));
    $('solution').setAttribute('aria-pressed', st.showSolution);
    tool('played', showPlayed ? L('Hide played cards', 'הסתרת הקלפים ששוחקו') : L('Show played cards', 'הצגת הקלפים ששוחקו'));
    $('played').setAttribute('aria-pressed', showPlayed);
    [0, 1, 2, 3].forEach(renderSeat);
    renderCenter();
    // During a puzzle these only grow, never shrink, so the table doesn't jump up and down as
    // the status text changes and the hands get shorter.
    [$('status'), ...[0, 1, 2, 3].map(s => $('seat-' + s))].forEach(keepHeight);
  }

  function keepHeight(el) {
    const h = el.offsetHeight;
    if (h > (el._kept || 0)) {
      el._kept = h;
      el.style.minHeight = h + 'px';
    }
  }
  // Called when the layout may legitimately get smaller: a new puzzle, the defenders' cards
  // hidden or shown, or a different window size.
  function releaseHeights() {
    [$('status'), ...[0, 1, 2, 3].map(s => $('seat-' + s))].forEach(el => { el._kept = 0; el.style.minHeight = ''; });
  }

  function cardsLeftAtStart() {
    return parseHand(puzzle().hands[0]).length;
  }
  const longHands = () => cardsLeftAtStart() > SMALL_ENDING;

  // Show a topic's explanation; its practice hands open with the "Practice hands" button.
  function showTopic(key) {
    clearTimeout(timer);
    topic = key;
    index = 0;
    Saved.set(prefix + '-topic', key);
    document.querySelectorAll(`#${prefix}-topic button`).forEach(b => {
      b.classList.toggle('active', b.dataset.topic === topic);
      b.setAttribute('aria-pressed', b.dataset.topic === topic);
    });
    const t = topics[topic];
    $('topic-title').textContent = t.label;
    $('intro').innerHTML = colorSuits(t.intro);
    Glossary.hide();
    Glossary.mark($('intro'));
    const n = t.puzzles.length;
    $('practice').hidden = !n;
    $('practice').textContent = L(`Practice hands (${n}) →`, `ידיים לתרגול (${n}) ←`);
    $('practice-none').hidden = !!n;
    $('practice-none').textContent = L('No practice hands for this technique yet.', 'עדיין אין ידיים לתרגול בטכניקה הזאת.');
    $('puzzle').hidden = true;
  }

  function init() {
    $('topic').innerHTML = groups.map(g => `
      <div class="topic-group">
        <span class="topic-group-label">${g.label}</span>
        <div class="segmented" role="group" aria-label="${g.label}">
          ${g.topics.map(k => `<button type="button" data-topic="${k}">${levelDot(topics[k].level)}${topics[k].label}</button>`).join('')}
        </div>
      </div>`).join('') + (Object.values(topics).some(t => t.level) ? levelLegend() : '');
    document.querySelectorAll(`#${prefix}-topic button`).forEach(b =>
      b.addEventListener('click', () => showTopic(b.dataset.topic)));
    $('practice').addEventListener('click', () => {
      $('puzzle').hidden = false;
      start();
      $('puzzle').scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
    $('prev').addEventListener('click', () => { index--; start(); });
    $('next').addEventListener('click', () => { index++; start(); });
    $('to-start').addEventListener('click', () => goTo(0));
    $('trick-prev').addEventListener('click', () => goTo(prevTrick()));
    $('trick-next').addEventListener('click', () => goTo(st.at + 1));
    $('to-end').addEventListener('click', () => goTo(st.history.length - 1));
    // Back to the last position where the light was green: just before your first mistake.
    $('undo').addEventListener('click', () => {
      const g = st.greenPoint;
      if (!g || !st.lost || st.solving) return; // wait for the solver, or its answer would land on the old position
      clearTimeout(timer);
      Object.assign(st, {
        hands: [...g.hands], trick: [...g.trick], turn: g.turn, tricks: [...g.tricks], verdict: g.verdict,
        values: g.values, possible: g.possible, lost: 0, busy: false, done: false, showAll: false, solving: false,
      });
      st.made = st.tricks[0] >= st.target;
      st.madeNow = false;
      st.at = st.tricks[0] + st.tricks[1];
      st.history.length = st.at + 1;
      render();
      schedule();
    });
    $('solution').addEventListener('click', () => { st.showSolution = !st.showSolution; render(); });
    $('hide').addEventListener('click', () => {
      if (!defendersHidden()) {
        hideDefenders = true;
        st.showAll = false;
      } else if (st.done) {
        st.showAll = true; // just this finished hand; the setting stays for the next one
      } else {
        hideDefenders = false;
      }
      Saved.set(prefix + '-hide', hideDefenders ? '1' : '0');
      releaseHeights();
      render();
    });
    $('played').addEventListener('click', () => {
      showPlayed = !showPlayed;
      Saved.set(prefix + '-played', showPlayed ? '1' : '0');
      releaseHeights();
      render();
    });
    $('hint').addEventListener('click', () => {
      if (st.done || st.error) return;
      hintOn = !hintOn;
      render();
    });
    let width = innerWidth;
    addEventListener('resize', () => {
      if (innerWidth === width || !st) return; // phones fire resize on scroll (the address bar)
      width = innerWidth;
      releaseHeights();
      render();
    });
    const saved = Saved.get(prefix + '-topic');
    showTopic(saved in topics ? saved : topic);
  }

  // Open a topic with its practice hands showing (from a lesson part's "Practice hands" button).
  function open(key) {
    if (!(key in topics)) return;
    showTopic(key);
    if (!topics[key].puzzles.length) return;
    $('puzzle').hidden = false;
    start();
  }

  return { init, open };
}

