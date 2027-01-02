// Beginner lessons, in English and Hebrew. Each lesson is a title plus an HTML body; `tryIt` links to a practice tab.

const S = suitHtml('S'), H = suitHtml('H'), D = suitHtml('D'), C = suitHtml('C');

// How the defenders' cards in a suit split, by how many the two of you hold (a priori odds), for
// lesson 14's overview. `head` is the four column headings.
const SPLIT_ODDS = [[7, [['4-2', '48%'], ['3-3', '36%'], ['5-1', '15%'], ['6-0', '1.5%']]],
  [8, [['3-2', '68%'], ['4-1', '28%'], ['5-0', '4%']]], [9, [['3-1', '50%'], ['2-2', '41%'], ['4-0', '10%']]],
  [10, [['2-1', '78%'], ['3-0', '22%']]], [11, [['1-1', '52%'], ['2-0', '48%']]]];
const splitTable = head => `<table class="tbl split-odds"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${SPLIT_ODDS.map(([ours, rows]) =>
  rows.map(([split, pct], i) => `<tr${i ? '' : ' class="group"'}>${i ? '' : `<td rowspan="${rows.length}">${ours}</td><td rowspan="${rows.length}">${13 - ours}</td>`}<td><bdi dir="ltr">${split}</bdi></td><td>${pct}</td></tr>`).join('')).join('')}</table>`;
const B = bidHtml;

// The "Show the distribution probabilities" button and its table of exact split odds, used in
// Drawing trumps and in Finesse or drop.
const ODDS_ROWS = `<tr><td rowspan="4">7</td><td rowspan="4">6</td><td>3-3</td><td>35.5%</td></tr><tr><td><strong>4-2</strong></td><td><strong>48.4%</strong></td></tr><tr><td>5-1</td><td>14.5%</td></tr><tr><td>6-0</td><td>1.5%</td></tr><tr><td rowspan="3">8</td><td rowspan="3">5</td><td><strong>3-2</strong></td><td><strong>67.8%</strong></td></tr><tr><td>4-1</td><td>28.3%</td></tr><tr><td>5-0</td><td>3.9%</td></tr><tr><td rowspan="3">9</td><td rowspan="3">4</td><td>2-2</td><td>40.7%</td></tr><tr><td><strong>3-1</strong></td><td><strong>49.7%</strong></td></tr><tr><td>4-0</td><td>9.6%</td></tr><tr><td rowspan="2">10</td><td rowspan="2">3</td><td><strong>2-1</strong></td><td><strong>78.0%</strong></td></tr><tr><td>3-0</td><td>22.0%</td></tr><tr><td rowspan="2">11</td><td rowspan="2">2</td><td><strong>1-1</strong></td><td><strong>52.0%</strong></td></tr><tr><td>2-0</td><td>48.0%</td></tr><tr><td>12</td><td>1</td><td>1-0</td><td>100%</td></tr>`;
const oddsDetails = he => he ? `<details class="why-more">
  <summary class="btn secondary">💡 הצגת הסתברויות החלוקה</summary>
  <div class="why-body">
    <table class="tbl odds-table"><tr><th>יש לכם</th><th>למגינים יש</th><th>חלוקה</th><th>סיכוי</th></tr>${ODDS_ROWS}</table>
    <p>הסיכויים הם לפני שמשחקים קלף כלשהו. כל חלוקה לא שווה כוללת את שני הכיוונים: 4-1 פירושו שכל אחד מהמגינים יכול להחזיק את הארבעה.</p>
  </div>
</details>` : `<details class="why-more">
  <summary class="btn secondary">💡 Show the distribution probabilities</summary>
  <div class="why-body">
    <table class="tbl odds-table"><tr><th>You hold</th><th>Defenders hold</th><th>Split</th><th>Chance</th></tr>${ODDS_ROWS}</table>
    <p>The chances are before any card is played. Each uneven split counts both ways: 4-1 means either defender may hold the four.</p>
  </div>
</details>`;

// The level of each declarer play technique and defense topic: shown as a colored dot on the lesson's
// part buttons (lessons 14, 15 and 17) and on the topic buttons in the Declarer Play tab. Keyed by the part's
// data-key, which is also the Declarer Play section key.
const LEVELS = {
  basic: L('Basic', 'בסיסי'),
  intermediate: L('Intermediate', 'ביניים'),
  tournament: L('Tournament', 'שחקני תחרויות'),
  expert: L('Expert', 'מומחים'),
};
const PART_LEVELS = {
  develop: 'basic', finesse: 'basic', entries: 'basic', holdup: 'basic', duck: 'intermediate',
  draw: 'basic', ruff: 'basic', eightnine: 'intermediate', discard: 'intermediate', crossruff: 'intermediate',
  safety: 'intermediate', reversal: 'tournament', danger: 'tournament', trumps: 'intermediate',
  timing: 'tournament', entryplays: 'basic', loseronloser: 'tournament', restricted: 'tournament', squeeze: 'expert', endplay: 'expert',
  // Defense (lesson 15)
  'lead-nt': 'basic', 'lead-suit': 'basic', 'lead-auction': 'intermediate', 'lead-card': 'basic',
  second: 'basic', third: 'basic', cover: 'intermediate', 'def-holdup': 'intermediate', unblock: 'intermediate',
  signals: 'basic', attitude: 'basic', count: 'intermediate', preference: 'intermediate', discards: 'intermediate',
  'count-hcp': 'tournament', 'count-tricks': 'tournament', 'def-trumps': 'tournament',
};
const levelDot = level => (level ? `<span class="level-dot ${level}" role="img" aria-label="${LEVELS[level]}" title="${LEVELS[level]}"></span>` : '');
const levelLegend = () => `<div class="level-legend">${Object.keys(LEVELS).map(k => `<span>${levelDot(k)}${LEVELS[k]}</span>`).join('')}</div>`;
const cardText = (rank, suit) => ltr(rank + suit);

// The strain ranking in the auction lesson: a rising ladder of five tiles. Pointing at (or tapping)
// a tile highlights it and explains it in the caption below.
const STRAIN_NOTES = {
  C: L('Clubs: rank 1, the lowest strain. A minor suit.', 'קלאב: דרגה 1, סוג ההכרזה הנמוך ביותר. סדרת מיינור.'),
  D: L('Diamonds: rank 2. A minor suit.', 'דיאמונד: דרגה 2. סדרת מיינור.'),
  H: L('Hearts: rank 3. A major suit.', 'הארט: דרגה 3. סדרת מייגור.'),
  S: L('Spades: rank 4, the highest suit. A major suit.', 'ספייד: דרגה 4, הסדרה הגבוהה ביותר. סדרת מייגור.'),
  N: L(`No trump: rank 5, above every suit, so ${bidHtml('1N')} outbids ${bidHtml('1S')}.`, `ללא שליט: דרגה 5, מעל כל הסדרות, ולכן ${bidHtml('1N')} גבוהה מ-${bidHtml('1S')}.`),
};
const STRAIN_HINT = L('Point at a strain, or tap it, to see where it ranks.', 'העבירו את העכבר מעל סוג הכרזה, או הקישו עליו, כדי לראות את הדרגה שלו.');

function strainLadder() {
  const steps = ['C', 'D', 'H', 'S', 'N'].map((k, i) => `
    <div class="step" style="--i:${i}" tabindex="0" role="listitem" data-strain="${k}" aria-label="${STRAIN_NOTES[k].replace(/<[^>]*>/g, '')}">
      <div class="step-name">${k === 'N' ? L('No trump', 'ללא שליט') : SUIT_NAME[k][0].toUpperCase() + SUIT_NAME[k].slice(1)}</div>
      <div class="step-tile">${k === 'N' ? '<span class="nt">NT</span>' : suitHtml(k)}<small>${L('Rank', 'דרגה')} ${i + 1}</small></div>
    </div>`).join('');
  return `
    <div class="ladder" role="list" aria-label="${L('Strains from lowest to highest', 'סוגי ההכרזה מהנמוך לגבוה')}">
      <svg class="ladder-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="10" y1="72" x2="90" y2="22" vector-effect="non-scaling-stroke"/></svg>
      ${steps}
      <span class="ladder-end low">${L('Lowest', 'הנמוך ביותר')}</span>
      <span class="ladder-end high">${L('Highest', 'הגבוה ביותר')}</span>
    </div>
    <p class="ladder-caption muted" aria-live="polite">${STRAIN_HINT}</p>`;
}

// Every contract, grouped as part-scores, games, small slams and grand slams (scoring lesson).
function contractChart() {
  const bids = [];
  for (let level = 1; level <= 7; level++) for (const strain of 'CDHSN') bids.push(level + strain);
  const isGame = b => b[1] === 'N' ? b[0] >= 3 : 'HS'.includes(b[1]) ? b[0] >= 4 : b[0] >= 5;
  const groups = [
    { kind: 'part', title: L('Part-scores', 'חוזים חלקיים'), note: L('fewer than 100 trick points', 'פחות מ-100 נקודות לקיחה'), bids: bids.filter(b => b[0] <= 5 && !isGame(b)) },
    { kind: 'game', title: L('Games', 'משחקים מלאים'), note: L('100 or more trick points', '100 נקודות לקיחה ומעלה'), bids: bids.filter(b => b[0] <= 5 && isGame(b)) },
    { kind: 'smallslam', title: L('Small slams', 'סלאם קטן'), note: L('12 tricks', '12 לקיחות'), bids: bids.filter(b => b[0] === '6') },
    { kind: 'grand', title: L('Grand slams', 'סלאם גדול'), note: L('all 13 tricks', 'כל 13 הלקיחות'), bids: bids.filter(b => b[0] === '7') },
  ];
  return `
    <div class="contract-chart">
      ${groups.map(g => `
        <div class="contract-group ${g.kind}">
          <div class="contract-group-title"><strong>${g.title}</strong> <span>${g.note}</span></div>
          <div class="contract-tiles">${g.bids.map(b => `<span class="contract-tile">${bidHtml(b)}</span>`).join('')}</div>
        </div>`).join('')}
    </div>`;
}

// The "Why use ..." boxes for Stayman and transfers, shown in the Conventions lesson and in the
// responding lesson's row for partner's 1NT.
const WHY_STAYMAN = L(`
  <details class="why-more">
    <summary class="btn secondary">💡 Why use Stayman?</summary>
    <div class="why-body">
      <p><strong>A major fit plays better than no-trump.</strong> With eight trumps between you, the opponents can't run a long suit against you,
      and you can ruff their winners. 4${H} or 4${S} often makes when 3NT fails.</p>
      <p><strong>A balanced 1NT can hide a 4-card major.</strong> Opener doesn't show it, and you can't bid your own major naturally:
      2${D} and 2${H} are transfers. Stayman asks the question directly.</p>
      <p><strong>No fit? You are still fine.</strong> After 2${D} (or the other major), bid 2NT to invite with 8–9 HCP, or 3NT with 10+.
      That is why Stayman needs about 8 HCP: you must be safe to bid again.</p>
    </div>
  </details>`, `
  <details class="why-more">
    <summary class="btn secondary">💡 למה להשתמש בסטיימן?</summary>
    <div class="why-body">
      <p><strong>התאמה במייגור משחקת טוב יותר מללא שליט.</strong> עם שמונה שליטים ביחד, היריבים לא יכולים להריץ נגדכם סדרה ארוכה,
      ואתם יכולים לחתוך את הקלפים הזוכים שלהם. ${B('4H')} או ${B('4S')} מצליחים לעתים קרובות כש-3NT נכשל.</p>
      <p><strong>יד 1NT מאוזנת יכולה להסתיר מייגור של 4.</strong> הפותח לא מראה אותו, ואתם לא יכולים להכריז את המייגור שלכם באופן טבעי:
      ${B('2D')} ו-${B('2H')} הם טרנספר. סטיימן שואל את השאלה ישירות.</p>
      <p><strong>אין התאמה? עדיין בסדר.</strong> אחרי ${B('2D')} (או המייגור האחר), הכריזו 2NT כדי להזמין עם 8-9 נק', או 3NT עם 10 ומעלה.
      לכן סטיימן דורש בערך 8 נק': צריך להיות בטוח להכריז שוב.</p>
    </div>
  </details>`);
const WHY_TRANSFERS = L(`
  <details class="why-more">
    <summary class="btn secondary">💡 Why use transfers?</summary>
    <div class="why-body">
      <p><strong>The strong hand is hidden.</strong> Partner bids your major first, so the 1NT opener becomes declarer. Their strong hand stays face-down,
      and the opening lead comes <em>into</em> their honors (like A-Q) instead of through them.</p>
      <p><strong>You get a second bid.</strong> Partner's answer is automatic, so you can bid again and show your strength and suit lengths:</p>
      <p class="why-heading"><strong>Hand types</strong></p>
      <ul>
        <li><strong>Weak (0–7 HCP):</strong> transfer, then pass. You play in your long suit at the 2-level, safer than 1NT.</li>
        <li><strong>Invitational (8–9 HCP):</strong> transfer, then invite game. For example, with hearts, after <span class="nowrap">1NT – 2${D} – 2${H}</span>:
          <table class="tbl">
            <tr><th>Your hand</th><th>Bid</th><th>Then partner</th></tr>
            <tr><td>5 hearts</td><td>2NT</td><td>With a minimum: passes, or 3${H} with 3+ hearts. With a maximum: 3NT, or 4${H} with 3+ hearts</td></tr>
            <tr><td>6+ hearts</td><td>3${H}</td><td>Passes with a minimum, bids 4${H} with a maximum</td></tr>
          </table></li>
        <li><strong>Game (10+ HCP):</strong> transfer, then make sure you reach game. For example, with hearts, after <span class="nowrap">1NT – 2${D} – 2${H}</span>:
          <table class="tbl">
            <tr><th>Your hand</th><th>Bid</th><th>Then partner</th></tr>
            <tr><td>5 hearts, balanced</td><td>3NT</td><td>Chooses: 4${H} with 3+ hearts, otherwise passes 3NT</td></tr>
            <tr><td>6+ hearts</td><td>4${H}</td><td>Passes: game is bid</td></tr>
            <tr><td>5 hearts and a second suit of 4+ cards</td><td>The second suit, such as 3${C}</td><td>Must bid again (it's forcing) and chooses the contract</td></tr>
          </table></li>
      </ul>
      <p><strong>4-level transfers</strong> (<strong>Texas transfers</strong>, 4${D} and 4${H}) are for a 6+ card major, game values and no interest in slam. With slam interest, start with
      a 2-level transfer and bid again after it.</p>
    </div>
  </details>`, `
  <details class="why-more">
    <summary class="btn secondary">💡 למה להשתמש בטרנספר?</summary>
    <div class="why-body">
      <p><strong>היד החזקה מוסתרת.</strong> השותף מכריז ראשון את סדרת המייגור שלכם, ולכן פותח ה-1NT הופך לכרוז. היד החזקה שלו נשארת סגורה,
      וההובלה הראשונה מגיעה <em>אל</em> ההונורים שלו (כמו A-Q) במקום לעבור דרכם.</p>
      <p><strong>מקבלים הכרזה שנייה.</strong> התשובה של השותף אוטומטית, ולכן אפשר להכריז שוב ולהראות את הכוח ואת אורכי הסדרות:</p>
      <p class="why-heading"><strong>סוגי ידיים</strong></p>
      <ul>
        <li><strong>חלשה (0-7 נק'):</strong> טרנספר ואחר כך פאס. משחקים בסדרה הארוכה שלכם ברמת 2, בטוח יותר מ-1NT.</li>
        <li><strong>מזמינה (8-9 נק'):</strong> טרנספר ואחר כך הזמנה למשחק מלא. לדוגמה, עם הארט, אחרי <bdi dir="ltr" class="nowrap">1NT – ${B('2D')} – ${B('2H')}</bdi>:
          <table class="tbl">
            <tr><th>היד שלכם</th><th>הכרזה</th><th>ואז השותף</th></tr>
            <tr><td>5 הארט</td><td>2NT</td><td>עם מינימום: פאס, או ${B('3H')} עם 3 הארט ומעלה. עם מקסימום: 3NT, או ${B('4H')} עם 3 הארט ומעלה</td></tr>
            <tr><td>6 הארט ומעלה</td><td>${B('3H')}</td><td>מכריז פאס עם מינימום, ${B('4H')} עם מקסימום</td></tr>
          </table></li>
        <li><strong>משחק מלא (10 נק' ומעלה):</strong> טרנספר ואחר כך דאגו להגיע למשחק מלא. לדוגמה, עם הארט, אחרי <bdi dir="ltr" class="nowrap">1NT – ${B('2D')} – ${B('2H')}</bdi>:
          <table class="tbl">
            <tr><th>היד שלכם</th><th>הכרזה</th><th>ואז השותף</th></tr>
            <tr><td>5 הארט, יד מאוזנת</td><td>3NT</td><td>בוחר: ${B('4H')} עם 3 הארט ומעלה, ואחרת פאס על 3NT</td></tr>
            <tr><td>6 הארט ומעלה</td><td>${B('4H')}</td><td>מכריז פאס: המשחק המלא הוכרז</td></tr>
            <tr><td>5 הארט וסדרה שנייה של 4 קלפים ומעלה</td><td>הסדרה השנייה, כמו ${B('3C')}</td><td>חייב להכריז שוב (ההכרזה מחייבת) ובוחר את החוזה</td></tr>
          </table></li>
      </ul>
      <p><strong>טרנספר ברמת 4</strong> (<strong>טרנספר טקסס</strong>, ${B('4D')} ו-${B('4H')}) מתאים למייגור של 6 קלפים ומעלה, כוח למשחק מלא ובלי עניין בסלאם. עם עניין בסלאם, התחילו
      בטרנספר ברמת 2 והכריזו שוב אחריו.</p>
    </div>
  </details>`);

const LESSONS_EN = [
  {
    title: 'What is bridge?',
    body: `
      <p>Bridge is a card game for <strong>four players in two partnerships</strong>.
      Players are named after compass points: <strong>North and South</strong> are partners against
      <strong>East and West</strong>. Partners sit opposite each other.</p>
      <div class="compass" aria-hidden="true">
        <div class="compass-table"><div class="compass-felt">
          <span class="line ns"></span><span class="line ew"></span>
          <span class="mark tl">♠</span><span class="mark tr">♥</span><span class="mark bl">♦</span><span class="mark br">♣</span>
          <span class="mid">Bridge<br>table</span>
        </div></div>
        <span class="seat n">North</span><span class="seat w">West</span><span class="seat e">East</span><span class="seat s">South</span>
      </div>
      <p>Bridge uses a standard deck of <strong>52 cards</strong>: four suits of 13 cards each, ranked from the ace (highest) down to the 2.</p>
      <div class="deck-figure" role="img" aria-label="The 52 cards: spades, hearts, diamonds and clubs, each from the ace down to the 2"></div>
      <p>A standard 52-card deck is dealt out completely, so everyone holds <strong>13 cards</strong>.
      Press the button to watch a deal: the dealer gives out one card at a time, clockwise.</p>
      <div class="deal-demo"></div>
      <p>Each deal has two phases:</p>
      <ol>
        <li><strong>The auction</strong> — both sides bid to decide how many tricks one partnership promises to win, and which suit (if any) will be trumps.</li>
        <li><strong>The play</strong> — the 13 tricks are played out to see whether that promise is kept.</li>
      </ol>
      <p><strong>What is a trick?</strong> A trick is four cards, one from each player in clockwise order. Everyone must play the suit that was led if they can,
      and the highest card of that suit wins the trick for its partnership. Each deal has <strong>13 tricks</strong>.</p>
      <p><strong>What is a trump?</strong> The auction may choose one suit as <strong>trumps</strong>. A trump beats any card of the other suits:
      if you have no cards in the suit led, you may play a trump and win the trick (unless someone plays a higher trump).
      A contract can also be in <strong>no-trump</strong>, where the highest card of the suit led always wins.</p>
      <p>You always work with your partner: your goal is to win tricks <em>as a team</em>.</p>`,
  },
  {
    title: 'Tricks',
    body: `
      <p>A <strong>trick</strong> is one card from each player, played in clockwise order.</p>
      <ul>
        <li>The first player <strong>leads</strong> any card they like.</li>
        <li>Everyone else <strong>must follow suit</strong> — play a card of the suit that was led — if they can.</li>
        <li>If you can't follow suit, you may play any card.</li>
        <li>The <strong>highest card of the suit led</strong> wins the trick (Ace is high, 2 is low) — unless a trump is played.</li>
        <li>Whoever wins the trick leads to the next one.</li>
      </ul>
      <div class="example">
        <div class="example-title">Example — West leads the 5${H}</div>
        <div class="trick-picture" data-trick="W:H5 N:HQ E:HK S:C2" data-lead="W"></div>
        <p class="small">South has no hearts and discards a club. East's King is the highest heart, so East wins.</p>
      </div>
      <div class="trick-demo" data-lesson="tricks"></div>`,
  },
  {
    title: 'Trumps and no-trump',
    body: `
      <p>The auction may name one suit as <strong>trumps</strong>. A trump beats every card of the other suits.</p>
      <ul>
        <li>If you can't follow suit, you may play a trump (<strong>ruff</strong>) to win the trick.</li>
        <li>If more than one trump is played to a trick, the highest trump wins.</li>
        <li>You must still follow suit if you can — you can't ruff while holding a card of the suit led.</li>
      </ul>
      <p>A contract in <strong>no-trump (NT)</strong> has no trump suit: the highest card of the suit led always wins.</p>
      <div class="example">
        <div class="example-title">Example — spades are trumps, North leads the A${D}</div>
        <div class="trick-picture" data-trick="N:DA E:S3 S:D4 W:D7" data-lead="N" data-trump="S"></div>
        <p class="small">East has no diamonds and ruffs with a small trump, beating the Ace.</p>
      </div>
      <div class="trick-demo" data-lesson="trumps"></div>`,
  },
  {
    title: 'The auction',
    body: `
      <p>Starting with the dealer, players take turns making a <strong>call</strong>: a bid, Pass, Double or Redouble.</p>
      <p>A <strong>bid</strong> has a <em>level</em> (1–7) and a <em>strain</em> (a suit or NT).
      The level is the number of tricks <strong>over six</strong> you promise to take:
      bidding 1${H} promises 7 tricks with hearts as trumps; 4${S} promises 10 tricks with spades as trumps.</p>
      <p>Strains rank from low to high:</p>
      ${strainLadder()}
      <p>Every bid must be <strong>higher</strong> than the one before it — either a higher level, or the same level in a higher strain.
      After 1${H}, you could bid 1${S} or 1NT, but to show diamonds you'd need at least 2${D}.</p>
      <ul>
        <li>The auction ends when a bid is followed by <strong>three passes</strong>. The last bid becomes the <strong>contract</strong>.</li>
        <li>The <strong>declarer</strong> is whichever player of the winning side first named the contract's strain.</li>
        <li><strong>Double</strong> raises the stakes of the opponents' last bid; <strong>Redouble</strong> raises them again.</li>
      </ul>
      <p>Here is a whole auction:</p>
      <div class="auction-picture"></div>
      <div class="auction-demo"></div>`,
  },
  {
    title: 'Scoring basics',
    body: `
      <p>If declarer takes at least the promised number of tricks, the contract is <strong>made</strong> and declarer's side scores points based on the contract level, suit, and any overtricks.</p>
      <p>If declarer fails to take the promised number of tricks, the contract is <strong>defeated</strong> (or "goes down") and the defenders' side scores undertrick penalties for each trick declarer fell short: <strong>50 per undertrick</strong> (100 when vulnerable).</p>
      <p>A made contract scores these points for each trick bid:</p>
      <table class="tbl">
        <tr><th>Strain</th><th>Points per trick bid (over six)</th></tr>
        <tr><td>${C} ${D} minors</td><td>20</td></tr>
        <tr><td>${H} ${S} majors</td><td>30</td></tr>
        <tr><td>NT</td><td>40 for the first, 30 for each after</td></tr>
      </table>
      <p>Each side is either <strong>vulnerable</strong> or <strong>not vulnerable</strong>, and the two sides can differ. Being vulnerable raises the stakes: bigger bonuses when you make a game or slam, bigger penalties when you go down. In tournament bridge every deal is scored on its own, and the vulnerability is set in advance by the <strong>board number</strong>, in a rotating cycle: nobody vulnerable, North-South, East-West, both, and so on.</p>
      <ul>
        <li>A contract worth <strong>100+</strong> trick points is a <strong>game</strong>: 3NT, 4${H}/4${S} or 5${C}/5${D}. It earns a bonus of 300 (500 when vulnerable).</li>
        <li>Smaller contracts are <strong>part-scores</strong> and earn a 50 bonus.</li>
        <li>A <strong>small slam</strong> (6-level) adds 500; a <strong>grand slam</strong> (7-level) adds 1000 (more when vulnerable).</li>
        <li><strong>Overtricks</strong> score the per-trick value.</li>
      </ul>
      <table class="tbl">
        <tr><th>Contract made</th><th>Bonus, not vulnerable</th><th>Bonus, vulnerable</th></tr>
        <tr><td>Part-score</td><td>50</td><td>50</td></tr>
        <tr><td>Game</td><td>300</td><td>500</td></tr>
        <tr><td>Small slam (6-level, 12 tricks)</td><td>500</td><td>750</td></tr>
        <tr><td>Grand slam (7-level, 13 tricks)</td><td>1,000</td><td>1,500</td></tr>
      </table>
      <p class="small muted">A slam is also a game, so it scores the game bonus too: a small slam not vulnerable earns 300 + 500.</p>
      <p>Here is every contract, grouped by what it scores:</p>
      ${contractChart()}
      <div class="score-demo"></div>
      <p>Play a Hand rotates the vulnerability with each new deal and shows it in the bidding box: a vulnerable side's names are red.</p>`,
    tryIt: 'play',
  },
  {
    title: 'Declarer, dummy and defenders',
    body: `
      <p>Once the contract is set:</p>
      <ol>
        <li>The player on the <strong>declarer's left</strong> makes the <strong>opening lead</strong>.</li>
        <li>The declarer's partner then lays their whole hand face up on the table. This hand is called <strong>dummy</strong>.</li>
        <li>The declarer plays <strong>both</strong> their own cards and dummy's. Dummy's owner just watches.</li>
        <li>The other two players are the <strong>defenders</strong>. They try to win enough tricks to defeat the contract.</li>
      </ol>
      <p>For example, South is the declarer in 4${S}. West, on South's left, makes the opening lead, and then North puts dummy on the table:</p>
      <div class="roles-demo"></div>
      <p>In this app's <em>Play a Hand</em> tab you can declare as South, also playing North's (dummy's) cards against computer defenders,
      or defend as West against a computer declarer.</p>`,
    tryIt: 'play',
  },
  {
    title: 'Counting your points',
    body: `
      <p>To judge how strong a hand is, count <strong>high-card points (HCP)</strong>:</p>
      <table class="tbl">
        <tr><th>Ace</th><th>King</th><th>Queen</th><th>Jack</th></tr>
        <tr><td>4</td><td>3</td><td>2</td><td>1</td></tr>
      </table>
      <p>There are 40 HCP in the deck, so an average hand has 10.</p>
      <p>Useful targets for the <strong>combined</strong> points of you and partner:</p>
      <table class="tbl">
        <tr><th>Combined HCP</th><th>You can usually make</th></tr>
        <tr><td>Less than 25</td><td>Part score</td></tr>
        <tr><td>25–26</td><td>Game: 3NT, 4${H} or 4${S}</td></tr>
        <tr><td>28–29</td><td>Game in a minor: 5${C} or 5${D}</td></tr>
        <tr><td>33</td><td>Small slam (12 tricks)</td></tr>
        <tr><td>37</td><td>Grand slam (all 13 tricks)</td></tr>
      </table>
      <p>A hand's <strong>shape</strong> matters too. <strong>Balanced</strong> hands have no void, no singleton and at most one doubleton:
      4-3-3-3, 4-4-3-2 or 5-3-3-2. These hands suit no-trump.</p>
      <p>A hand with a void, a singleton or two doubletons is <strong>unbalanced</strong>. Some examples:</p>
      <div class="shape-examples"></div>`,
    tryIt: 'hcp',
  },
  {
    title: 'Opening the bidding',
    body: `
      <p>The first bid is the <strong>opening bid</strong>. This app teaches a simplified <em>Standard American</em> system. Open your <strong>longest suit</strong>, but a major (${H} or ${S}) needs at least <strong>5 cards</strong>.</p>
      <p>Because a major needs 5 cards, you will often hold a hand whose longest suit is a 4-card major (which you cannot open), or a balanced hand. Then you open a <strong>minor</strong> (${C} or ${D}), even if it is only 3 cards long.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 The goals of the bidding</summary>
        <div class="why-body">
          <p><strong>Exchange information.</strong> You and partner can't see each other's cards, so each bid tells partner something about your hand.
          Together you find out the combined strength of your two hands, and use it to choose the final contract.</p>
          <p><strong>Decide between game and a part score.</strong> Bidding and making a game earns a much bigger bonus, so try to bid game when you have the strength for it.
          Otherwise settle for a part score, and stop at the lowest level you can: every part score earns the same bonus, so bidding higher only adds risk.</p>
          <p><strong>Choose trumps or no-trump.</strong> To play in a trump suit, your side should hold most of the trumps, more than the opponents.
          You always have at least one suit with 7 cards between you, but you usually want at least an <strong>8-card fit</strong> before choosing it as trumps.</p>
          <p>That is why a major opening needs 5 cards: if partner has 3 cards in it, you already know about an 8-card fit early in the bidding.</p>
        </div>
      </details>
      <p>Tap a hand type to see an example:</p>
      <table class="tbl">
        <tr><th>Your hand</th><th>Open</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pass">Fewer than 12 HCP (and no long suit)</button></td><td>Pass</td></tr>
        <tr class="tbl-section"><th colspan="2">Constructive openings: 12+ HCP, describing your hand</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="nt1">15–17 HCP, balanced (even with a 5-card major)</button></td><td>1NT <button class="btn secondary balanced-btn" type="button" data-balanced>All balanced ranges</button></td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="nt2">20–22 HCP, balanced</button></td><td>2NT</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="major">12–22 HCP with a 5+ card major</button></td><td>1${H} or 1${S} (longer major; spades with 5${S}-5${H})</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="minor">12–22 HCP, no 5-card major</button></td><td>1${C} or 1${D} (longer minor; 1${C} with 3${C}-3${D}, 1${D} with 4${D}-4${C})</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="c2">23+ HCP, any shape</button></td><td>2${C} (strong and artificial) <button class="btn secondary balanced-btn" type="button" data-strong2c>How it works</button></td></tr>
        <tr class="tbl-section obstructive"><th colspan="2">Obstructive openings: 5–10 HCP and a long suit, blocking the opponents</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="weak2">5–10 HCP with a good 6-card ${D}, ${H} or ${S} suit</button></td><td>Weak two: 2${D}, 2${H} or 2${S}</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pre3">5–10 HCP with a good 7-card suit</button></td><td>Preempt at the 3-level</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pre4">5–10 HCP with a good 8-card suit</button></td><td>Preempt at the 4-level</td></tr>
      </table>
      <p>A <strong>good suit</strong> for a weak two or a preempt has two of the top four honors (A, K, Q, J). With a weaker suit, pass.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 Why open with a preempt?</summary>
        <div class="why-body">
          <p><strong>It takes away the opponents' bidding room.</strong> With so few high cards, the opponents probably hold most of the strength.
          After your 2${S}, 3${H} or 4${S} they must start at a high level, with less room to find their best fit and level, so they often guess wrong.</p>
          <p><strong>It describes your hand in one bid.</strong> Partner knows you have a weak hand and a long, good suit, so partner can judge the
          right contract, raise you to block the opponents further, or pass.</p>
          <p><strong>The risk is small.</strong> A long suit takes tricks even with few high cards. Even if you go down, it often costs less than the game the
          opponents could have made.</p>
          <p><strong>It helps partner on defense.</strong> If the opponents win the auction, partner knows a good suit to lead.</p>
          <p><strong>The longer the suit, the higher you go:</strong> six cards open at the 2-level, seven at the 3-level, eight at the 4-level.
          Be more careful when vulnerable, because going down costs more.</p>
        </div>
      </details>
      <p><strong>Rule of 20:</strong> with 10–11 HCP, add your HCP to the number of cards in your two longest suits.
      If the total is 20 or more, open at the 1-level anyway.</p>`,
    tryIt: 'opening',
  },
  {
    title: 'Responding to partner',
    body: `
      <p>When partner opens one of a suit, these simple guidelines get you started:</p>
      <ul>
        <li><button class="finesse-link" type="button" data-response="pass">0–5 HCP</button>: pass.</li>
        <li><strong>6+ HCP:</strong> respond. Partner may still pass, so with more strength you keep bidding.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 When to continue bidding</summary>
        <div class="why-body">
          <p>Every bid tells partner whether they may pass. There are three kinds:</p>
          <ul>
            <li><strong>Forcing</strong>: partner must bid again. The hand has no upper limit yet, so game is still possible.</li>
            <li><strong>Limit bid</strong>: shows a narrow range of points. Partner adds them up and decides: pass when game is out of reach, invite, or bid game.</li>
            <li><strong>Signoff</strong>: "stop here". Partner passes.</li>
          </ul>
          <p>Your response to partner's opening:</p>
          <table class="tbl">
            <tr><th>Your response</th><th>Kind</th><th>Can opener pass?</th></tr>
            <tr><td>New suit at the 1-level (1${D} – 1${S})</td><td>Forcing: 6+ HCP, no upper limit</td><td>No</td></tr>
            <tr><td>New suit at the 2-level (1${S} – 2${C})</td><td>Forcing: 11+ HCP</td><td>No</td></tr>
            <tr><td>2NT over a major (Jacoby)</td><td>Forcing to game</td><td>No</td></tr>
            <tr><td>1NT, or a simple raise (1${H} – 2${H})</td><td>Limit: 6–10</td><td>Yes, with a minimum</td></tr>
            <tr><td>2NT over a minor, or a limit raise (1${H} – 3${H})</td><td>Limit: 11–12, invites game</td><td>Yes, with a minimum</td></tr>
            <tr><td>3NT, or 4 of partner's major</td><td>Signoff: game is already bid</td><td>Yes, and usually does</td></tr>
          </table>
          <p><strong>Why a new suit is forcing:</strong> 1${S} could be 6 HCP or 18. Opener can't tell whether you have game, so opener must bid again to let you show more.
          This is why with 13+ points you can bid a new suit first, without jumping: partner won't pass, and you raise to game on your next turn.</p>
          <p><strong>Why a limit bid lets opener decide:</strong> after 1NT or a raise, opener knows your strength to within a few points and adds it to their own.
          With no chance of 25 combined, opener passes or stops in the best suit at the lowest level.</p>
        </div>
      </details>
      <p>With 6+ HCP, choose the <strong>first</strong> of these that fits your hand. Tap a hand type to see an example:</p>
      <table class="tbl">
        <tr><th>Your hand</th><th>Respond</th></tr>
        <tr><td><button class="finesse-link" type="button" data-response="mraise">3+ cards in partner's major</button></td><td>Raise partner's major: see <button class="finesse-link" type="button" data-jump="support-major"><em>Supporting partner's major</em></button> below. A major opening promises 5+ cards, so 3 cards are enough for an 8-card fit.</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="new1">A 4+ card suit you can bid at the 1-level</button></td><td>Bid it (majors before diamonds; hearts first with 4-4 in the majors)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="minraise">Support for partner's minor (4+ ${D} or 5+ ${C})</button></td><td>Raise: 2 of the minor with 6–10 support points, 3 with 11–12 and five cards (with only four, 2NT)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt1">6–10 HCP, none of the above</button></td><td>1NT</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="two">11+ HCP, a 4+ card lower-ranking suit (5+ for ${H})</button></td><td>New suit at the 2-level</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt2">11–12 HCP, none of the above</button></td><td>2NT, inviting game</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt3">13–15 HCP, none of the above</button></td><td>3NT, bidding game</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="ntopen">Partner opened 1NT (15–17)</button></td><td class="nt-respond">
          <p><strong>Basic responses:</strong> 0–7 HCP: pass. 8–9: 2NT, inviting game. 10–15: 3NT.</p>
          <p><strong>Convention:</strong> with 8+ HCP and a 4-card major, bid 2${C} (<em>Stayman</em>), asking partner to bid a 4-card major.</p>
          ${WHY_STAYMAN}
          <p><strong>Advanced convention:</strong> with a 5+ card major and any strength, bid the suit below it, a <em>transfer</em>: 2${D} with hearts, 2${H} with spades. Partner must bid your suit.</p>
          ${WHY_TRANSFERS}
          <p>When more than one fits, a transfer comes first, then Stayman.</p></td></tr>
      </table>
      <h3 id="support-major">${S}${H} Supporting partner's major</h3>
      <table class="tbl support-table">
        <tr><th>Bid</th><th>Strength</th><th>Hand</th></tr>
        <tr><td>2${S} / 2${H}</td><td>6–10 support points</td><td><ul><li><strong>Simple raise</strong></li><li>3+ trumps</li></ul></td></tr>
        <tr><td>3${S} / 3${H}</td><td>11–12 support points</td><td><ul><li><strong>Limit raise</strong>: invites game</li><li>3+ trumps</li></ul></td></tr>
        <tr><td>4${S} / 4${H}</td><td>Fewer than 10 HCP</td><td><ul><li><strong>Preemptive raise</strong></li><li>5+ trumps</li><li>A singleton or a void</li></ul></td></tr>
        <tr><td>New suit</td><td>13+ points</td><td><ul><li><strong>Delayed game raise</strong></li><li>3 trumps</li><li>Bid a new suit first, then jump to game on your next turn</li></ul></td></tr>
        <tr><td>2NT</td><td>13+ points</td><td><ul><li><strong>Jacoby 2NT</strong> (see Conventions)</li><li>4+ trumps</li><li>Forcing to game</li></ul></td></tr>
      </table>
      <p><strong>Support points.</strong> When you have support for partner's suit, your short suits help too: as dummy you can ruff declarer's losers in them. So add <strong>1 point for a doubleton, 2 for a singleton and 3 for a void</strong> to your HCP. For example, after partner's 1${S}, a hand with 4 spades, 8 HCP and a singleton has 10 support points: raise to 2${S}. The same goes for any hand that raises partner, including opener raising responder's suit. Only the hand with the shorter trumps counts its short suits. The hand with the longer trumps, the one partner raised, counts <strong>length points</strong> instead: 1 for each card beyond four in any suit, trumps or a long side suit (1 for five, 2 for six, and so on).</p>
      <p>The aim of the auction is to find an <strong>8-card fit</strong> (or settle in no-trump) and the right level for your combined strength.
      With 13+ HCP you have enough for game opposite an opening bid. Those hands use more advanced bids, so the drill doesn't include them.</p>`,
    tryIt: 'responding',
  },
  {
    title: "Opener's second bid",
    body: `
      <p>Your opening bid covers a wide range (12–22 HCP). Your second bid, the <strong>rebid</strong>, tells partner which part of that range you hold:</p>
      <table class="tbl">
        <tr><th>Minimum</th><th>Medium</th><th>Maximum</th></tr>
        <tr><td>12–14 HCP</td><td>15–17 HCP</td><td>18–22 HCP</td></tr>
      </table>
      <details class="why-more">
        <summary class="btn secondary">💡 When to continue bidding</summary>
        <div class="why-body">
          <p>Every bid tells partner whether they may pass. There are three kinds:</p>
          <ul>
            <li><strong>Forcing</strong>: partner must bid again. The hand has no upper limit yet, so game is still possible.</li>
            <li><strong>Limit bid</strong>: shows a narrow range of points. Partner adds them up and decides: pass when game is out of reach, invite, or bid game.</li>
            <li><strong>Signoff</strong>: "stop here". Partner passes.</li>
          </ul>
          <p>So first look at partner's response: is it forcing, or did partner limit their hand?</p>
          <p><strong>Partner bid a new suit: you must bid again.</strong> Partner's hand is unlimited (1${D} – 1${S} can hold 6 HCP or 18), so game may be on even when you have a minimum.
          Never pass. Your rebid tells partner which part of your range you hold, and partner decides.</p>
          <p><strong>Partner made a limit bid</strong> (a raise, 1NT or 2NT): partner's strength is known to within a few points, so <strong>you</strong> decide. Add your points to partner's range:</p>
          <table class="tbl">
            <tr><th>Combined points</th><th>What to do</th></tr>
            <tr><td>Below 25 even if partner has the maximum</td><td><strong>Sign off</strong>: pass, or move to a better suit at the lowest level</td></tr>
            <tr><td>25 only if partner is at the top of the range</td><td><strong>Invite</strong>: raise once more, or bid 2NT</td></tr>
            <tr><td>25+ even if partner has the minimum</td><td><strong>Bid game</strong></td></tr>
          </table>
          <p>For example, after 1${H} – 2${H} (6–10): with 13 HCP you have at most 23 together, so pass. With 16 you have 22–26, so invite with 3${H}. With 19 you have at least 25, so bid 4${H}.</p>
          <p><strong>Your own rebid can be forcing too.</strong> A jump shift (18+) is forcing to game, and a reverse (16+) is forcing for one round.
          A 1NT rebid, rebidding your suit or a new lower suit at the 2-level are not forcing, so partner may pass them.</p>
        </div>
      </details>
      <p><strong>When partner raises your suit</strong>, you already have a fit. Only the level is left to decide:</p>
      <table class="tbl">
        <tr><th>Partner's bid</th><th>Minimum</th><th>Medium</th><th>Maximum</th></tr>
        <tr><td>Simple raise (6–10)</td><td>Pass</td><td>Raise again to invite</td><td>Bid game</td></tr>
        <tr><td>Limit raise (11–12)</td><td>Pass with 12–13, bid game with 14</td><td>Bid game</td><td>Bid game</td></tr>
      </table>
      <p>Game in a major is 4${H}/4${S}. With a minor-suit fit, 3NT is usually easier than 5${C}/5${D}.</p>
      <p><strong>When partner bids a new suit at the 1-level</strong>, you must bid again. Choose the first of these that fits:</p>
      <ol>
        <li>4-card support for partner's major: raise to 2 (minimum), 3 (medium) or 4 (maximum).</li>
        <li>A 4-card major you can still bid at the 1-level: bid it. For example, 1${D} – 1${H} – <strong>1${S}</strong>.</li>
        <li>Balanced: 1NT with 12–14, jump to 2NT with 18–19.</li>
        <li>Otherwise use the unbalanced-hand rules below.</li>
      </ol>
      <p><strong>When partner responds 1NT</strong> (6–10, no fit, not forcing): with a balanced minimum, pass. With balanced 18–19, raise to 2NT. Otherwise use the unbalanced-hand rules, but don't rebid a 5-card suit: rebidding promises six. With a minimum, a 5-card suit and no lower second suit (a higher one would be a reverse), pass 1NT.</p>
      <p><strong>When partner bids a new suit at the 2-level</strong> (a <em>two over one</em>, such as 1${S} – 2${C}), partner has 11+ HCP and you must bid again. Raise partner's hearts with 3 (or a minor with 4, if unbalanced). With a balanced hand, <strong>2NT shows 12–14</strong> and <strong>3NT shows 18–19</strong>. Otherwise use the unbalanced-hand rules; a new suit that needs the 3-level shows 15+.</p>
      <p><strong>Unbalanced hands:</strong></p>
      <ul>
        <li>With a <strong>6-card suit</strong>, rebid it: at the 2-level with a minimum (12–15), or jump to the 3-level with 16–17. Count 1 extra point for each card beyond four. With 18+, bid game in a major, or 3NT, or jump in a second suit.</li>
        <li>With a <strong>lower-ranking second suit</strong> (4+ cards), bid it at the 2-level. This shows 5+ cards in your first suit and 4+ in the second. With 5-5 in the two suits, bid the second suit again at your next turn to show the fifth card. With 18+, jump in it instead: a <em>jump shift</em>, forcing to game.</li>
        <li>Bidding a <strong>higher-ranking second suit</strong> at the 2-level, as in 1${D} – 1${S} – 2${H}, is a <em>reverse</em>. It needs 16+ HCP.</li>
        <li>With none of these, rebid your own suit at the 2-level.</li>
      </ul>
      <p>The drill covers these five responses: a simple raise, a limit raise, a new suit at the 1-level, 1NT and a new suit at the 2-level.</p>`,
    tryIt: 'rebid',
  },
  {
    title: "Responder's second bid",
    body: `
      <p>After partner's rebid, you usually know enough to place the contract, or at least to say how strong you are:</p>
      <table class="tbl">
        <tr><th>Minimum</th><th>Invitational</th><th>Game values</th></tr>
        <tr><td>6–10 HCP</td><td>11–12 HCP</td><td>13+ HCP</td></tr>
      </table>
      <p>Add your points to what partner's rebid showed. With <strong>25+</strong> combined, bid game. If game depends on whether partner is at the top of their range, invite. If not, stop.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 When to continue bidding</summary>
        <div class="why-body">
          <p>Every bid tells partner whether they may pass. There are three kinds:</p>
          <ul>
            <li><strong>Forcing</strong>: partner must bid again. The hand has no upper limit yet, so game is still possible.</li>
            <li><strong>Limit bid</strong>: shows a narrow range of points. Partner adds them up and decides: pass when game is out of reach, invite, or bid game.</li>
            <li><strong>Signoff</strong>: "stop here". Partner passes.</li>
          </ul>
          <p>Opener's rebid has usually limited opener's hand: a 1NT rebid shows 12–14, rebidding the suit or a simple raise shows a minimum, and 2NT shows 18–19.
          Now you know the strength of both hands, so <strong>you</strong> place the contract:</p>
          <table class="tbl">
            <tr><th>Combined points</th><th>What to do</th></tr>
            <tr><td>Game is out of reach</td><td><strong>Sign off</strong> at the lowest level: pass, give preference to opener's first suit, or bid your own 6-card suit at the 2-level. Opener usually passes.</td></tr>
            <tr><td>Game depends on opener's extras</td><td><strong>Invite</strong>: 2NT, or raise to the 3-level. Opener passes with a minimum and bids game with a maximum.</td></tr>
            <tr><td>25+ HCP</td><td><strong>Bid game</strong> yourself.</td></tr>
          </table>
          <p><strong>Preference is a signoff.</strong> 1${S} – 1NT – 2${H} – 2${S} only says which suit you prefer. It shows no extra strength, and opener usually passes.</p>
          <p><strong>When opener's rebid is forcing, you must not pass</strong>, even with only 6 HCP:</p>
          <ul>
            <li>A <em>reverse</em> (1${D} – 1${S} – 2${H}, 16+): forcing for one round. With a minimum, rebid a 5-card suit or give preference.</li>
            <li>A <em>jump shift</em> (1${H} – 1${S} – 3${C}, 18+): forcing to game. Keep bidding until you reach game.</li>
          </ul>
          <p>Opener's new lower suit without a jump (1${H} – 1${S} – 2${C}) is not forcing: pass when that suit makes a longer fit, otherwise give preference.</p>
        </div>
      </details>
      <p><strong>When partner invites game</strong> (for example 1${H} – 2${H} – 3${H}, or 1${C} – 1${S} – 3${S}):</p>
      <ul>
        <li>Accept with the top of your range (9–10 after a 6–10 response) by bidding game.</li>
        <li>Decline with the bottom of your range (6–8 HCP) by passing.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 Examples</summary>
        <div class="why-body">
          <p>Partner's invitation asks you a question: "Do you have a minimum or more?" With a minimum, pass. With more than a minimum, accept and bid game.</p>
          <table class="tbl">
            <tr><th>Auction</th><th>Partner shows</th><th>Your hand</th><th>You bid</th></tr>
            <tr><td rowspan="2" class="nowrap">1${H} – 2${H} – 3${H}</td><td rowspan="2">A medium opening (15–17 HCP), inviting game</td><td>6–8 HCP (a minimum)</td><td>Pass</td></tr>
            <tr><td>9+ HCP</td><td>4${H}</td></tr>
            <tr><td rowspan="2" class="nowrap">1${C} – 1${S} – 3${S}</td><td rowspan="2">4-card spade support and a medium opening (15–17 HCP), inviting game</td><td>6–8 HCP (a minimum)</td><td>Pass</td></tr>
            <tr><td>9+ HCP</td><td>4${S}</td></tr>
          </table>
        </div>
      </details>
      <p><strong>When partner shows a minimum</strong> (a 1NT rebid, a simple raise, or rebidding their suit at the 2-level):</p>
      <ul>
        <li>With 6–10, pass, or sign off at the 2-level in your own 6-card suit.</li>
        <li>After a 1NT rebid, with 6–10 and an unbalanced hand with a lower-ranking second suit (5-4 or longer), bid it at the 2-level, as in 1${D} – 1${S} – 1NT – <strong>2${C}</strong>. It isn't forcing: partner passes or goes back to your first suit.</li>
        <li>With 11–12, invite: raise to the 3-level with a fit, or bid 2NT.</li>
        <li>With 13+, bid game: in your 8-card fit if you have one, otherwise 3NT.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 Examples</summary>
        <div class="why-body">
          <p>Partner has shown a minimum (12–14 HCP). Add your points: with 6–10 game is out of reach, so stop low; with 11–12, invite; with 13+, bid game.</p>
          <table class="tbl">
            <tr><th>Auction</th><th>Partner shows</th><th>Your hand</th><th>You bid</th></tr>
            <tr><td rowspan="8" class="nowrap">1${C} – 1${S} – 1NT</td><td rowspan="8">A balanced minimum (12–14 HCP)</td><td>6–10 HCP</td><td>Pass</td></tr>
            <tr><td>11–12 HCP</td><td>2NT, inviting game</td></tr>
            <tr><td>13+ HCP</td><td>3NT</td></tr>
            <tr><td>6–10 HCP and 6 spades</td><td>2${S}</td></tr>
            <tr><td>11–12 HCP and 6 spades</td><td>3${S}, inviting game</td></tr>
            <tr><td>13+ HCP and 6 spades</td><td>4${S}</td></tr>
            <tr><td>6–10 HCP, a second suit: 5 spades and 4 hearts</td><td>2${H}</td></tr>
            <tr><td>11–12 HCP, a second suit: 5 spades and 4 hearts</td><td>3${H}</td></tr>
            <tr><td rowspan="3" class="nowrap">1${C} – 1${S} – 2${S}</td><td rowspan="3">4-card spade support and a minimum (12–14 HCP)</td><td>6–10 HCP</td><td>Pass</td></tr>
            <tr><td>11–12 HCP</td><td>3${S}, inviting game</td></tr>
            <tr><td>13+ HCP</td><td>4${S}</td></tr>
          </table>
        </div>
      </details>
      <p><strong>When partner shows a second suit:</strong></p>
      <ul>
        <li>With 4 cards in a newly shown major, raise it: to 2 with a minimum, to 3 to invite.</li>
        <li>Otherwise give <strong>preference</strong> by comparing the fits, not just your own lengths. A major opening has five cards and the second suit four, so with equal fits go back to the first suit at the cheapest level: with 2${S} and 3${H}, 1${S} – 1NT – 2${H} – <strong>2${S}</strong> (5-2 and 4-3 are both 7-card fits). Pass only when the second suit makes the longer fit.</li>
        <li>After your 1NT response, partner's new suit can still hold up to 17, so with 8–10 keep the auction going: raise to 3 with 4-card support, otherwise bid 2NT to invite.</li>
        <li>Preference shows no extra strength. With 11–12, raise or bid 2NT to invite instead.</li>
        <li>With 13+, bid game: 4 of a major with an 8-card fit, otherwise 3NT.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 Examples</summary>
        <div class="why-body">
          <p>A second suit without a jump can still be as strong as 17 HCP, so pass it only with 6–7 HCP. With more, keep bidding: raise, give preference, or invite.</p>
          <table class="tbl">
            <tr><th>Auction</th><th>Partner shows</th><th>Your hand</th><th>You bid</th></tr>
            <tr><td rowspan="3" class="nowrap">1${C} – 1${H} – 1${S}</td><td rowspan="3">4 spades and 3+ clubs (opened the better minor)</td><td>6–10 HCP and 4 spades</td><td>2${S}</td></tr>
            <tr><td>11–12 HCP and 4 spades</td><td>3${S}, inviting game</td></tr>
            <tr><td>13+ HCP and 4 spades</td><td>4${S}</td></tr>
            <tr><td rowspan="6" class="nowrap">1${D} – 1${H} – 2${C}</td><td rowspan="6">5+ diamonds and 4 clubs, up to 17 HCP</td><td>6–7 HCP and 4 clubs</td><td>Pass</td></tr>
            <tr><td>8–9 HCP and 4 clubs</td><td>3${C}</td></tr>
            <tr><td>6–10 HCP, preference for diamonds (prefer diamonds even with 2 diamonds and 3 clubs)</td><td>2${D}</td></tr>
            <tr><td>11–12 HCP and 3+ diamonds</td><td>3${D}, inviting game</td></tr>
            <tr><td>11–12 HCP</td><td>2NT, inviting game</td></tr>
            <tr><td>13+ HCP</td><td>3NT</td></tr>
          </table>
        </div>
      </details>
      <p><strong>When partner shows a big hand</strong> (a 2NT rebid with 18–19, or a jump shift with 18+), bid game: 3NT, or 4 of a major when you have a fit.
      A <strong>reverse</strong> (16+) is forcing for one round: with a minimum, rebid a 5-card suit or give preference.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 Examples</summary>
        <div class="why-body">
          <p>Partner's big hand means game is close even when you have a minimum. Pass a 2NT rebid (18–19 HCP) only with an absolute minimum; a jump shift is forcing to game, and a reverse is forcing for one round.</p>
          <table class="tbl">
            <tr><th>Auction</th><th>Partner shows</th><th>Your hand</th><th>You bid</th></tr>
            <tr><td rowspan="2" class="nowrap">1${S} – 1NT – 2NT</td><td rowspan="2">18–19 HCP and a balanced hand, like a jump rebid of 2NT</td><td>6 HCP, an absolute minimum</td><td>Pass</td></tr>
            <tr><td>7+ HCP</td><td>Keep bidding: 3NT, or show your minor suit</td></tr>
            <tr><td rowspan="2" class="nowrap">1${S} – 1NT – 3${H}</td><td rowspan="2">A jump shift: 18+ HCP with 5+ spades and 4 hearts, forcing to game</td><td>6+ HCP and 4 hearts</td><td>4${H}</td></tr>
            <tr><td>6+ HCP and fewer than 4 hearts</td><td>3NT</td></tr>
            <tr><td rowspan="4" class="nowrap">1${D} – 1${S} – 2${H}</td><td rowspan="4">A reverse: 16+ HCP with 5+ diamonds and 4 hearts, forcing for one round</td><td>6+ HCP and 5+ spades</td><td>2${S}</td></tr>
            <tr><td>6–7 HCP, no support for diamonds or hearts</td><td>2NT</td></tr>
            <tr><td>6+ HCP and 3+ diamonds</td><td>3${D}</td></tr>
            <tr><td>8+ HCP, no support for hearts or diamonds</td><td>3NT</td></tr>
          </table>
        </div>
      </details>
      <p>The drill uses hands of 6–12 HCP. Hands with 13+ often need further bidding tools, so they aren't included.</p>
      <h3>Fourth suit forcing</h3>
      <p>When three suits have been bid, as in 1${D} – 1${H} – 1${S}, a bid in the fourth suit (here 2${C}) is <strong>fourth suit forcing</strong>.
      It is <em>artificial</em>: it says nothing about clubs. It says "I have 13+ points, so we are going to game, but I don't know where yet", and it is forcing to game.</p>
      <p>Use it when you have game values but don't know the final strain: no 8-card fit has been found, and you can't bid 3NT yourself because you have no stopper in the fourth suit.
      Opener then describes the hand further:</p>
      <ul>
        <li>With a stopper in the fourth suit, opener bids no-trump.</li>
        <li>With 3-card support for your major, opener raises it.</li>
        <li>Otherwise opener rebids a long suit.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 Examples</summary>
        <div class="why-body">
          <p><strong>1.</strong> 1${D} – 1${H} – 1${S} – ? You hold ${S}K4 ${H}AQJ63 ${D}K52 ${C}762: 13 HCP, so you want game. There's no spade fit, partner may have only four hearts,
          and you can't bid 3NT with no club stopper. Bid <strong>2${C}</strong>, fourth suit forcing. Opener's answers:</p>
          <table class="tbl">
            <tr><th>Opener bids</th><th>Meaning</th><th>Then you bid</th></tr>
            <tr><td>2${H}</td><td>3-card heart support</td><td>4${H}</td></tr>
            <tr><td>2NT</td><td>A club stopper</td><td>3NT</td></tr>
            <tr><td>2${D} or 3${D}</td><td>Long diamonds, no club stopper, no heart support</td><td>Keep looking: 3${D} or 3${H}, and partner bids 3NT with a club stopper</td></tr>
          </table>
          <p><strong>2.</strong> 1${C} – 1${H} – 1${S} – ? You hold ${S}A3 ${H}KQJ65 ${D}764 ${C}K82: 13 HCP, no stopper in diamonds. Bid <strong>2${D}</strong>, fourth suit forcing.
          Partner bids 2NT with a diamond stopper (you raise to 3NT) or 2${H} with three hearts (you bid 4${H}).</p>
          <p><strong>3.</strong> 1${D} – 1${S} – 2${C} – ? You hold ${S}AQ752 ${H}843 ${D}A4 ${C}K93: 13 HCP, and hearts are unguarded. Bid <strong>2${H}</strong>, fourth suit forcing,
          to ask partner about a heart stopper or three spades.</p>
          <p>With a stopper of your own in the fourth suit, you don't need the convention: just bid 3NT (or 2NT with 11–12, to invite).</p>
        </div>
      </details>`,
    tryIt: 'rrebid',
  },
  {
    title: 'Overcalls and takeout doubles',
    body: `
      <p>When an opponent opens the bidding, your side can still compete. Bidding after the opponents have opened is called <strong>overcalling</strong>.
      An overcall can win the contract, push the opponents too high, or tell partner which suit to lead.</p>
      <p>When the opponent on your right opens one of a suit, find the row that fits your hand. Tap a row to see examples:</p>
      <table class="tbl">
        <tr><th>Your hand</th><th>Action</th></tr>
        <tr class="tbl-section"><th colspan="2">Constructive overcalls: 8+ HCP, competing for the contract</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="o1">8–16 HCP and a good 5+ card suit you can bid at the 1-level</button></td><td>1-level overcall</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="o2">11–16 HCP and a good 5+ card suit at the 2-level</button></td><td>2-level overcall</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="tox">12+ HCP, short in their suit, 3+ cards in every other suit</button></td><td><strong>Takeout double</strong>
          <details class="why-more">
            <summary class="btn secondary">💡 Responding to a takeout double</summary>
            <div class="why-body">
              <p>The examples use the auction 1${H} (opener) – Double (partner) – Pass – ? You are partner of the doubler.</p>
              <p><strong>You must bid, even with 0 points.</strong> If you pass, partner's double becomes a penalty double, and the opponents play 1${H} doubled.
              They have most of the strength and the trumps, so they will usually make it, often with overtricks, and score a lot. Bid your best suit: prefer an unbid major, then your longest suit.</p>
              <p><strong>Pass only with a very good holding in opener's suit</strong>, such as five or more hearts with strong honors (K-Q-J-10-x). Then you expect to defeat 1${H} doubled: a <em>penalty pass</em>.</p>
              <table class="tbl">
                <tr><th>Your hand</th><th>Bid</th><th>Example</th></tr>
                <tr><td>0–8 points</td><td>The cheapest bid in your best suit</td><td>1${S}, 2${C}, 2${D}</td></tr>
                <tr><td>9–11 points</td><td>A jump in your best suit, inviting game</td><td>2${S}, 3${C}, 3${D}</td></tr>
                <tr><td>12+ points and a 5+ card major</td><td>Jump to game in the major</td><td>4${S}</td></tr>
                <tr><td>6–10, balanced, a stopper in opener's suit, no 4-card unbid major</td><td>1NT</td><td>1NT</td></tr>
                <tr><td>11–12, balanced, a stopper in opener's suit</td><td>2NT, inviting game</td><td>2NT</td></tr>
                <tr><td>13–16, balanced, a stopper in opener's suit</td><td>3NT</td><td>3NT</td></tr>
                <tr><td>12+ points, not sure of the best suit</td><td><em>Cue bid</em> opener's suit: forcing, asks partner to describe the hand further</td><td>2${H}</td></tr>
                <tr><td>Long, strong cards in opener's suit</td><td>Pass (penalty)</td><td>Pass</td></tr>
              </table>
              <p><strong>When opener's partner bids</strong> (1${H} – Double – 2${H} – ?), you are no longer forced: partner gets another turn. Any bid you make now is a <em>free bid</em> and promises some values:</p>
              <table class="tbl">
                <tr><th>Your hand</th><th>Bid</th></tr>
                <tr><td>0–5 points</td><td>Pass</td></tr>
                <tr><td>6–8 points</td><td>The cheapest bid in your best suit (a free bid)</td></tr>
                <tr><td>9–11 points</td><td>A jump in your best suit, inviting game</td></tr>
                <tr><td>12+ points</td><td>A cue bid of their suit, or game</td></tr>
              </table>
            </div>
          </details></td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="nt">15–18 HCP, balanced, with a stopper in their suit</button></td><td>1NT
          <details class="why-more">
            <summary class="btn secondary">💡 Responding to a 1NT overcall</summary>
            <div class="why-body">
              <p>Partner's 1NT overcall shows 15–18 HCP and a balanced hand with a stopper in opener's suit: almost the same hand as a 1NT opening.
              So respond <strong>just as you would to a 1NT opening</strong>:</p>
              <ul>
                <li><strong>Basic responses:</strong> 0–7 HCP: pass. 8–9: 2NT, inviting game. 10–15: 3NT.</li>
                <li><strong>Stayman (2${C}):</strong> with 8+ HCP and a 4-card major.</li>
                <li><strong>Transfers (2${D}, 2${H}):</strong> with a 5+ card major, any strength.</li>
              </ul>
              <p>For more, see the <em>Partner opened 1NT</em> row in <em>Responding to partner</em>, and <em>Over partner's 1NT</em> in <em>Conventions</em>.</p>
            </div>
          </details></td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="strongx">17+ HCP, too strong to overcall</button></td><td>Double, then bid your suit or no-trump (<strong>big double</strong>) <button class="btn secondary balanced-btn" type="button" data-overcall-balanced>All balanced ranges</button></td></tr>
        <tr class="tbl-section obstructive"><th colspan="2">Obstructive overcalls: 6–10 HCP and a long suit, blocking the opponents</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="wjo">6–10 HCP and a good 6-card suit (two of A, K, Q, J)</button></td><td><strong>Weak jump overcall</strong> at the 2-level: one level higher than needed (1${H} – 2${S}). A jump to the 3-level needs seven cards.</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pre">6–10 HCP and a good 7-card suit (two of A, K, Q, J)</button></td><td><strong>Preempt</strong> at the 3-level (1${C} – 3${H})</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pre4">6–10 HCP and a good 8-card suit (two of A, K, Q, J)</button></td><td><strong>Preempt</strong> at the 4-level (1${C} – 4${H})</td></tr>
        <tr><td colspan="2">
          <details class="why-more">
            <summary class="btn secondary">💡 Why overcall with a preempt?</summary>
            <div class="why-body">
              <p><strong>It takes away the opponents' bidding room.</strong> The opener has shown strength, so the opponents may well have a game. After 1${H} – 3${S},
              opener's partner has to start at the 3- or 4-level, with less room to find their best fit and level, so they often guess wrong.</p>
              <p><strong>It describes your hand in one bid.</strong> Partner knows you have a weak hand and a long, good suit, so partner can raise you to block
              the opponents further, or pass.</p>
              <p>These hands usually take many tricks on offense but very few on defense, because the opponents are usually short in your long suit.
              So partner may often find a <strong>sacrifice</strong> against the opponents' game: a contract that goes down, but costs less than their game.</p>
              <p><strong>The risk is small.</strong> A long suit takes tricks even with few high cards. Even if you go down, it often costs less than the contract
              the opponents could have made.</p>
              <p><strong>It helps partner on defense.</strong> If the opponents win the auction, partner knows a good suit to lead.</p>
              <p><strong>The longer the suit, the higher you jump:</strong> six cards at the 2-level (a weak jump overcall), seven at the 3-level, eight at the 4-level.
              Be more careful when vulnerable, because going down costs more.</p>
            </div>
          </details></td></tr>
        <tr class="tbl-section neutral"><th colspan="2">Otherwise</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pass">Anything else</button></td><td>Pass</td></tr>
      </table>
      <ul>
        <li>When more than one row fits, a weak hand (6–10 HCP) with a 6-, 7- or 8-card suit makes the jump, not a simple overcall. A balanced 15–18 with a stopper prefers 1NT.</li>
        <li>A <strong>good suit</strong> has at least two of the top honors (A, K, Q, J, 10). With fewer than 12 HCP, only overcall with a good suit, because partner will usually lead it.</li>
        <li>A <strong>stopper</strong> is a holding that will win a trick in their suit: A, K-x, Q-x-x or J-x-x-x.</li>
        <li>A <strong>takeout double</strong> doesn't mean "I think they'll go down". It asks partner to choose a trump suit, so partner must bid even with a weak hand.</li>
      </ul>
      <p><strong>When partner overcalls</strong>, raise with 3+ card support, just as you would after an opening bid.</p>`,
    tryIt: 'overcalls',
  },
  {
    title: 'Conventions',
    body: `
      <p>A <strong>convention</strong> is a bid with an agreed meaning that's different from its natural meaning. For example, 2${C} over partner's 1NT says nothing about clubs.
      Both partners must know the convention. In tournaments, opponents are told about conventional bids (an <em>alert</em>).
      These are the most common conventions in the <strong>Standard American Yellow Card (SAYC)</strong> system.</p>

      <h3>Over partner's 1NT</h3>
      <ul>
        <li><strong>Stayman (2${C})</strong>: with 8+ HCP and a 4-card major, ask partner for a 4-card major. Partner bids 2${H} or 2${S} with one, or 2${D} with neither.
          ${WHY_STAYMAN}</li>
        <li><strong>Puppet Stayman (3${C})</strong>: with game values and a 3- or 4-card major, ask partner for a 4- or 5-card major. Partner bids 3${H} or 3${S} with five cards, 3${D} with a 4-card major, or 3NT with neither.
          After 3${D}, bid the major you <em>don't</em> have (3${H} shows four spades, 3${S} shows four hearts), so the strong hand plays the contract.
          <details class="why-more">
            <summary class="btn secondary">💡 Why use Puppet Stayman?</summary>
            <div class="why-body">
              <p><strong>Balanced hands can have a 5-card major.</strong> A 5-3-3-2 hand opens 1NT or 2NT, and ordinary Stayman only finds 4-card majors.
              With three cards in partner's 5-card major, you would miss an 8-card fit.</p>
              <p><strong>It finds both kinds of fit.</strong> 3${H} or 3${S} shows five cards (a 5-3 fit), and 3${D} lets you look for a 4-4 fit.</p>
              <p><strong>The strong hand stays hidden.</strong> By bidding the major you don't have, you let opener bid the fitting major first, so
              opener declares, just as with transfers.</p>
              <p>Many pairs use it mainly over a <strong>2NT</strong> opening, where a 5-card major in the strong hand is common.</p>
            </div>
          </details></li>
        <li><strong>Jacoby transfers (2${D}, 2${H}, 4${D}, 4${H})</strong>: with 5+ cards in a major, bid the suit just below it. Partner must bid your major. Use them with any strength.
          With a 6+ card major and enough for game, transfer at the 4-level (<strong>Texas transfers</strong>): <strong>4${D}</strong> asks partner to bid 4${H}, and <strong>4${H}</strong> asks for 4${S}.
          ${WHY_TRANSFERS}</li>
      </ul>

      <h3>Over partner's 2NT</h3>
      <p>A 2NT opening shows 20–22 HCP, balanced, so 4–5 HCP opposite are enough for game. The conventions work one level higher:</p>
      <ul>
        <li><strong>Stayman (3${C})</strong>: with 4+ HCP and a 4-card major, ask for partner's 4-card major: 3${H}, 3${S}, or 3${D} with neither. Many pairs play 3${C} as <strong>Puppet Stayman</strong>, which also finds a 5-card major.</li>
        <li><strong>Jacoby transfers (3${D}, 3${H}, 4${D}, 4${H})</strong>: with 5+ cards in a major, bid 3${D} or 3${H} and partner bids 3${H} or 3${S}. With five, then bid 3NT and let partner choose; with six, raise to game.
          With a 6+ card major you can also transfer at the 4-level (<strong>Texas transfers</strong>): <strong>4${D}</strong> asks partner to bid 4${H}, and <strong>4${H}</strong> asks for 4${S}.</li>
        <li><strong>3NT</strong>: to play, with 4–10 HCP and no major to show. <strong>4${C}</strong> is Gerber, asking for aces.</li>
      </ul>

      <h3>Jacoby 2NT</h3>
      <p>Over partner's 1${H} or 1${S}, a 2NT response shows <strong>4+ card support and 13+ HCP</strong>, forcing to game. Opener then describes their hand:</p>
      <table class="tbl">
        <tr><th>Opener rebids</th><th>Meaning</th></tr>
        <tr><td>New suit at the 3-level</td><td>A singleton or void in that suit</td></tr>
        <tr><td>3 of the major</td><td>18+ HCP, no shortness</td></tr>
        <tr><td>3NT</td><td>15–17 HCP, no shortness</td></tr>
        <tr><td>New suit at the 4-level</td><td>A good second 5-card suit</td></tr>
        <tr><td>4 of the major</td><td>Minimum, no shortness</td></tr>
      </table>

      <p><strong>Blackwood</strong> and <strong>Gerber</strong> (asking for aces) are in the Slam bidding lesson, with the other slam tools.</p>

      <h3>Competitive bidding</h3>
      <ul>
        <li><strong>Negative double</strong>: partner opens, the opponent on your right overcalls, and you double. It isn't for penalty: it shows the unbid suits, especially an unbid major (exactly four, or five with too few points to bid it at the 2-level). SAYC plays it through 2${S}.</li>
        <li><strong>Michaels cuebid</strong>: bidding the opponent's suit (1${C} – 2${C}) shows a 5-5 two-suiter. Over a minor it shows both majors. Over a major it shows the other major and a minor.</li>
        <li><strong>Unusual 2NT</strong>: a jump to 2NT over their opening shows 5-5 in the two <em>lowest</em> unbid suits (the minors over a major).</li>
      </ul>

      <h3>Also part of SAYC</h3>
      <ul>
        <li><strong>Weak two-bids</strong> (2${D}, 2${H}, 2${S}): see the Opening Bids lesson. A 2NT response asks opener for a "feature": an ace or king outside the long suit.</li>
        <li><strong>Fourth suit forcing</strong>: when three suits have been bid, responder's bid of the fourth suit is artificial and forces opener to keep bidding.</li>
      </ul>`,
    tryIt: 'conventions',
  },
  {
    title: 'Declarer play',
    parts: true, // shown one part at a time (see splitParts)
    body: `
      <p>As declarer you play both your own hand and dummy. Before you play to the first trick, make a plan:</p>
      <ol>
        <li><strong>Count your sure tricks</strong>: winners you can take without giving up the lead.</li>
        <li><strong>Compare with the target</strong>: how many more tricks do you need?</li>
        <li><strong>Choose how to find them</strong>, using the techniques below.</li>
      </ol>
      <p><strong>Keep track of the defenders' cards.</strong> In each suit that matters, know how many cards the defenders hold, and count them as they follow: once a defender shows out, you know exactly how the suit was split.
      Until then, the odds guide your plan. An <strong>odd</strong> number of missing cards usually splits as evenly as it can (five: 3-2), but an <strong>even</strong> number usually doesn't (six: 4-2 is more likely than 3-3).</p>
      <details class="why-more">
        <summary class="btn secondary">📊 How the defenders' cards split</summary>
        <div class="why-body">
          ${splitTable(['You hold', 'They hold', 'Split', 'Chance'])}
          <p>Either defender can have the longer part: 4-2 means four with West and two with East, or the other way round. The odds are before any card is played; every card you see changes them.</p>
        </div>
      </details>
      <div class="plan-example"></div>
      <h3 data-key="develop">Developing suits</h3>
      <ul>
        <li><strong>Promotion:</strong> with K-Q-J, give up one trick to the ace and the other two cards become winners.</li>
        <li><strong>Length:</strong> once the defenders run out of a suit, your small cards in it win too.</li>
        <li><strong>Develop your suit first</strong>, while you still have stoppers in the defenders' suits: if you cash a stopper too early, the defenders can run their suit when they win the trick you have to give up. And keep an entry to the long hand (sometimes by ducking a round).</li>
      </ul>
      <p>Some examples (the defenders hold the missing high cards):</p>
      <table class="tbl suit-examples">
        <tr><th>One hand</th><th>Other hand</th><th>Tricks</th><th>How</th></tr>
        <tr class="group"><td colspan="4">Short suits: promotion</td></tr>
        <tr><td class="holding">K-Q-J</td><td class="holding">7-5-2</td><td>2</td><td>Play the K to drive out the A: the Q and J become sure tricks.</td></tr>
        <tr><td class="holding">Q-J-10</td><td class="holding">7-5-2</td><td>1</td><td>Play the Q, then the J, to drive out the A and the K: the 10 becomes a sure trick.</td></tr>
        <tr><td class="holding">J-10-9-8</td><td class="holding">6-4-3-2</td><td>1</td><td>Play the J, 10 and 9 to drive out the A, K and Q: the 8 becomes a sure trick.</td></tr>
        <tr class="group"><td colspan="4">Long suits: promotion and length</td></tr>
        <tr><td class="holding">Q-J-10-3-2</td><td class="holding">K-5-4</td><td>4</td><td>Play the honors to drive out the A. Once the defenders' five cards are gone (they split 3-2), every card left is a winner, even the 3 and the 2.</td></tr>
        <tr><td class="holding">Q-J-4-3-2</td><td class="holding">10-7-6-5</td><td>3</td><td>Play the Q and the J to drive out the A and the K. If the defenders' four cards split 2-2 or 3-1, all your remaining cards are winners, even the small ones.</td></tr>
      </table>
      <p>You can also develop a long suit by <strong>ruffing</strong>: in a trump contract, ruff the suit until the defenders have none left, and the small cards that remain are winners.</p>
      <div class="deal-example" data-deal="ruff-develop"></div>
      <p class="part-practice" data-topic="develop"></p>
      <h3 data-key="finesse">Finesses</h3>
      <p>A finesse wins a trick with a card that isn't the highest. The rule is: <strong>lead from the opposite hand toward the card you hope will win</strong>.</p>
      <p><strong>Start from the right hand.</strong> If you are already on lead in the hand opposite your honor, lead toward the honor and take the finesse.
      If not, first cross to that hand with an <strong>entry</strong>, a winner in another suit, and then lead toward the honor.</p>
      <p>Tap a kind to see where the missing cards can be.</p>
      <table class="tbl">
        <tr><th>Kind</th><th>Holding (dummy / you)</th><th>How</th><th>Works when</th></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="simple">Simple finesse</button></td><td>A-Q / x-x</td><td>Lead toward A-Q and play the queen</td><td>The king is with the player on your left (before dummy)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="toward">Leading toward an honor</button></td><td>K-x / x-x</td><td>Lead toward the honor</td><td>The ace is with the player before the king</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="honor">Leading an honor</button></td><td>A-x-x / Q-J-10</td><td>Lead the queen; if it isn't covered, play low from dummy</td><td>The king is with the player before dummy</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="queen">Finesse against the queen</button></td><td>A-K-J / x-x-x</td><td>Lead toward dummy and play the jack</td><td>The queen is with the player before dummy</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="repeat">Repeating finesse</button></td><td>A-Q-J / x-x-x</td><td>Lead toward dummy and play the jack; come back to your hand and lead toward the queen</td><td>The king is with the player before dummy (you need an entry to your hand for each finesse)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="kj">Leading toward K-J</button></td><td>K-J-x / x-x-x</td><td>Lead low toward dummy and play the jack. If it loses to the queen, lead toward the king later: it wins when West has the ace</td><td>One trick if the player before dummy has the ace or the queen; two if they have both</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="double">Double finesse</button></td><td>A-Q-10 / x-x-x</td><td>Finesse the 10 first, then the queen</td><td>The king and jack are both with the player before dummy (or the jack alone is)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="twoway">Two-way finesse</button></td><td>A-J-x / K-10-x</td><td>You can finesse against the queen in either direction: cash the king and finesse the jack, or cash the ace and finesse the 10</td><td>You guess where the queen is: it is with the player before the card you finesse with</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="ruffing">Ruffing finesse</button></td><td>K-Q-J / void</td><td>Lead the king; ruff if covered, otherwise throw a loser</td><td>The ace is with the player after dummy</td></tr>
      </table>
      <p>A finesse is a roughly 50% chance in real play. In the practice hands you can see every card, so the job is to take the finesse the right way, and to keep the entries you need to repeat it.</p>
      <p><strong>Repeating a finesse.</strong> When the finesse has to be taken more than once, lead from the opposite hand <em>every</em> time, so you need an entry back for each one.</p>
      <div class="deal-example" data-deal="finesse"></div>
      <p class="part-practice" data-topic="finesse"></p>
      <h3 data-key="entries">Managing entries</h3>
      <p><strong>Entries</strong> to the right hand are what let you carry out your plan, so plan them from the first trick.</p>
      <div class="deal-example" data-deal="entries"></div>
      <details class="why-more">
        <summary class="btn secondary">💡 Why entries matter, and how to manage them</summary>
        <div class="why-body">
          <p>Before you play a card at trick one, count your winners or losers and ask: <strong>do I have the entries to carry out my plan?</strong> You mainly need entries to:</p>
          <ul>
            <li><strong>Take finesses.</strong> You usually need to be in a particular hand to lead toward a high card in the other hand. If the finesse works, you often need another entry to go back and repeat it.</li>
            <li><strong>Cash established suits.</strong> A long, strong suit in dummy is useless if, once the opponents' high cards are gone, you have no winner in dummy to reach it.</li>
            <li><strong>Ruff losers.</strong> In a trump contract you often need to cross back and forth to ruff your losers in dummy.</li>
          </ul>
          <table class="tbl">
            <tr><th>Technique</th><th>How it works</th><th>Why you do it</th></tr>
            <tr><td>Unblocking</td><td>Play the high cards from the short side of a suit first.</td><td>So you don't get stuck in the wrong hand and block your own long suit.</td></tr>
            <tr><td>Overtaking</td><td>Win a trick already won by your other hand, with a slightly higher card.</td><td>It uses up a high card on purpose to move the lead into the hand you need.</td></tr>
            <tr><td>Ducking</td><td>Lose an early trick in a suit even though you hold winners.</td><td>It keeps a low card that links the two hands, so you can cross later.</td></tr>
            <tr><td>Creating entries</td><td>Drive out an opponent's high card to promote a lower card.</td><td>It turns an ordinary card (like a jack or an 8) into an entry later in the hand.</td></tr>
          </table>
        </div>
      </details>
      <h3 data-key="holdup">Hold up</h3>
      <p>When the defenders lead their long suit against no-trump, <strong>hold up</strong> your stopper: refuse to win the trick until the second or third round.</p>
      <ul>
        <li>The aim is to <strong>exhaust one defender</strong> of the suit. If that defender gets the lead later, they have no card of the suit left to lead to partner's winners.</li>
        <li>Count: if the defenders have eight cards in the suit and the leader has five, holding up twice leaves the other defender with none.</li>
        <li>Hold up when the defender who can get the lead is the one you're exhausting, and when you can afford to give up those tricks.</li>
      </ul>
      <div class="deal-example" data-deal="holdup"></div>
      <p class="part-practice" data-topic="holdup"></p>
      <h3 data-key="draw">Drawing trumps</h3>
      <ul>
        <li>In a trump contract the defenders' trumps are a danger: they can <strong>ruff your winners</strong>. <em>Drawing trumps</em> means leading trumps until the defenders have none left, so your winners in the other suits are safe.</li>
        <li><strong>Count the defenders' trumps.</strong> With eight trumps between your hand and dummy, they hold five. Watch them follow, and stop once they're all gone: don't waste trumps you may need later.
          How the missing cards split between the two defenders is a matter of chance, and the odds depend on how many cards are missing.
          With five missing, a 3-2 split is the most likely (68%), but 4-1 happens 28% of the time. An odd number of missing cards usually splits as evenly as it can;
          an even number usually doesn't: with four missing, 3-1 is likelier than 2-2, and with six missing, 4-2 is likelier than 3-3. With two missing, 1-1 and 2-0 are close to even.
          ${oddsDetails(false)}</li>
        <li><strong>Draw trumps early</strong>, before cashing winners in the side suits, unless you need dummy's trumps for ruffing (see <em>Ruffing in dummy</em>) or must first get rid of a fast loser.</li>
        <li>You don't have to draw a defender's top trump: leave it, and let them take it when they like.</li>
      </ul>
      <div class="deal-example" data-deal="draw-trumps"></div>
      <p class="part-practice" data-topic="draw"></p>
      <h3 data-key="ruff">Ruffing in dummy</h3>
      <p>In a trump contract, count your <strong>losers</strong> from the hand with more trumps (usually yours). Then look for ways to get rid of them:</p>
      <ul>
        <li><strong>Ruff in the hand with fewer trumps</strong> (usually dummy). Each ruff there is an <em>extra</em> trick; ruffing in your own long trump hand gains nothing, because those trumps were winners anyway.</li>
        <li><strong>Ruff before you draw trumps</strong>, or dummy's trumps disappear. Draw trumps once the ruffs are done, so the defenders can't ruff your winners.</li>
        <li><strong>Ruff high</strong> when a defender might overruff, and plan your <strong>entries</strong> so you can come back to your hand for each ruff.</li>
        <li>You can also <strong>discard</strong> losers on dummy's extra winners.</li>
      </ul>
      <p>With a <strong>4-4 fit</strong>, dummy still has a trump after three rounds, so you can draw trumps first and then ruff:</p>
      <div class="deal-example" data-deal="ruff-44"></div>
      <p>With a <strong>5-3 fit</strong>, three rounds of trumps take all of dummy's trumps. Ruff first:</p>
      <div class="deal-example" data-deal="ruff-53"></div>
      <p class="part-practice" data-topic="ruff"></p>
      <h3 data-key="eightnine">Finesse or drop</h3>
      <p>When you are missing the <strong>queen</strong> of a suit and have the ace, king and jack, you can either <strong>finesse</strong> for the queen or play the ace and king and hope it <strong>drops</strong>. The old rule <em>eight ever, nine never</em> tells you which: count your cards in the suit, dummy's and yours together.</p>
      <ul>
        <li><strong>Eight ever:</strong> with <strong>8 cards</strong> the defenders have 5, and the queen is usually guarded. <strong>Finesse.</strong></li>
        <li><strong>Nine never:</strong> with <strong>9 cards</strong> the defenders have 4, which split 2-2 or 3-1 most of the time. <strong>Don't finesse:</strong> play the ace and king.</li>
      </ul>
      <table class="tbl">
        <tr><th>Cards</th><th>Holding (dummy / you)</th><th>Play</th><th>Chance</th></tr>
        <tr><td>8</td><td>A-K-J-x-x / x-x-x</td><td>Cash the ace, then lead toward dummy and finesse the jack</td><td>Finesse about 53%; drop about 35%</td></tr>
        <tr><td>9</td><td>A-K-J-x-x / x-x-x-x</td><td>Cash the ace and king, and the queen falls when the suit splits 2-2 or the queen is singleton</td><td>Drop about 58%; finesse about 56%</td></tr>
      </table>
      <p>In both cases <strong>cash one top honor first</strong>: it catches a singleton queen, and if a defender shows out you know where the queen is and can finesse for sure.</p>
      <p>With nine cards the two lines are close, so the rule is only the starting point. <strong>Clues come first</strong>: if a defender opened or overcalled and should hold the queen, or the other defender has shown long cards in the suit, play for the queen where the clues say.</p>
      <p><strong>Missing the king.</strong> With the ace and queen but not the king, the same idea holds with more cards: <strong>finesse</strong> with 10 cards or fewer, and with <strong>11 cards</strong> play the ace and hope the king drops.</p>
      <table class="tbl">
        <tr><th>Cards</th><th>Holding (dummy / you)</th><th>Play</th><th>Chance</th></tr>
        <tr><td>10</td><td>A-Q-J-10-x / x-x-x-x-x</td><td>Lead toward dummy and finesse the queen</td><td>Finesse about 50%; drop about 26%</td></tr>
        <tr><td>11</td><td>A-Q-J-10-x-x / x-x-x-x-x</td><td>Cash the ace: the king falls when the suit splits 1-1</td><td>Drop about 52%; finesse about 50%</td></tr>
      </table>
      ${oddsDetails(false)}
      <h3 data-key="duck">Ducking</h3>
      <p><strong>Ducking</strong> means playing low on purpose and giving up a trick, to gain something later.</p>
      <ul>
        <li><strong>Keep your communications.</strong> With a long suit in a hand with no other entry (A-K-x-x-x opposite x-x-x), duck the first round while the short hand still has a card to lead to the long one.</li>
        <li><strong>Cut the defenders' link.</strong> Ducking can leave one defender with no cards in a suit, so they can't reach their partner's winners (as in the hold-up).</li>
        <li><strong>Lose the trick you have to lose early</strong>, while you still control the other suits.</li>
      </ul>
      <div class="deal-example" data-deal="duck"></div>
      <p class="part-practice" data-topic="duck"></p>
      <h3 data-key="discard">Discarding losers</h3>
      <p>Sometimes dummy can't ruff your loser yet, because it has as many cards in the suit as you do. First make dummy short: <strong>discard</strong> one of dummy's cards in that suit on a winner in another suit. Then dummy can ruff.</p>
      <ul>
        <li>Look for a suit where you have <strong>more winners than dummy has cards</strong>. On each extra winner, dummy throws a loser.</li>
        <li>Do it <strong>before you draw trumps</strong>: dummy needs its trumps for the ruff.</li>
        <li>Then give up the loser you can't avoid, ruff the last card in dummy, and <strong>draw trumps afterwards</strong>.</li>
      </ul>
      <div class="deal-example" data-deal="discard-ruff"></div>
      <p class="part-practice" data-topic="discard"></p>
      <h3 data-key="crossruff">Cross ruff</h3>
      <p>In a <strong>cross ruff</strong> you ruff back and forth: one suit in dummy, another in your hand. Each trump scores a trick on its own, so you can make many more trump tricks than by drawing trumps.</p>
      <ul>
        <li>It works when each hand is short in a different suit, and both hands have trumps.</li>
        <li><strong>Don't draw trumps</strong>: you need every trump for ruffing.</li>
        <li><strong>Cash your side-suit winners first</strong>, before the defenders can discard that suit and ruff it later.</li>
        <li><strong>Ruff high</strong> when a defender might overruff.</li>
      </ul>
      <div class="deal-example" data-deal="crossruff"></div>
      <p class="part-practice" data-topic="crossruff"></p>
      <p class="lesson-outro">Each technique has its own practice hands in the Declarer Play tab. Safety plays, squeezes and endplays are in the Advanced techniques lesson.</p>`,
    tryIt: 'declarer',
  },
  {
    title: 'Defense',
    parts: true, // shown one part at a time, like Declarer play
    body: `
      <p>When the other side wins the auction, you and partner are the <strong>defenders</strong>. You need the tricks declarer can't afford to lose:
      against ${B('4S')} declarer needs 10, so you need <strong>4</strong>; against ${B('3N')} you need <strong>5</strong>.</p>
      <p><strong>Choose which suit to lead.</strong> The opening lead is made before dummy comes down, so use your hand and the auction. Consider:</p>
      <ul>
        <li><strong>A suit partner bid:</strong> partner has length and strength there.</li>
        <li><strong>Your best suit:</strong> a long suit against no-trump, or a strong sequence such as K-Q-J against a suit contract.</li>
        <li><strong>A suit the opponents didn't bid:</strong> the suits they bid are where their length and strength are.</li>
        <li><strong>A short suit</strong> against a suit contract, hoping to ruff later.</li>
        <li><strong>A trump</strong>, when dummy is likely to ruff declarer's losers.</li>
      </ul>
      <p><strong>Then choose the card.</strong> The card tells partner what you hold: the top of touching honors (K from K-Q), fourth best from a suit with an honor, and a high card from small cards only.</p>
      <p><strong>Make a plan when dummy comes down</strong>, just as declarer does:</p>
      <ol>
        <li><strong>How many tricks do we need?</strong></li>
        <li><strong>Where can they come from?</strong> Count your sure winners, then look for the rest: a long suit to set up, a ruff, an honor sitting over one of declarer's.</li>
        <li><strong>Attack or wait?</strong> If dummy has a long suit that will take care of declarer's losers, take your tricks now. If dummy has nothing to offer, defend safely and avoid taking risks by opening new suits.</li>
      </ol>
      <p><strong>Count the points.</strong> The deck has 40 HCP. Add yours and dummy's, take away what the auction showed for declarer, and you know about how many partner has.
      And count declarer's hand as the cards are played, the way declarer counts yours.</p>
      <p>Declarer sees both of the partnership's hands; you see only yours and dummy. <strong>Signals</strong> are how you and partner tell each other what you hold.</p>
      <div class="deal-example" data-deal="def-overview"></div>
      <h3 data-key="lead-nt">Leading against no-trump</h3>
      <p>The player on declarer's left leads before dummy is shown, so it's the one card you choose without seeing dummy. Pick the suit first, then the card.</p>
      <p><strong>Against no-trump</strong>, set up your long suit, even if you have to give up a trick or two first: once its high cards are gone, your small cards win. The longest suit with a sequence comes first:</p>
      <table class="tbl">
        <tr><th>Holding</th><th>Lead</th></tr>
        <tr><td>Three touching honors: <span class="holding"><strong>A</strong>-K-Q</span>, <span class="holding"><strong>K</strong>-Q-J</span>, <span class="holding"><strong>Q</strong>-J-10</span>, <span class="holding"><strong>J</strong>-10-9</span></td><td>The top one</td></tr>
        <tr><td>Broken sequence ("2½" honors): <span class="holding"><strong>K</strong>-Q-10</span>, <span class="holding"><strong>Q</strong>-J-9</span>, <span class="holding"><strong>J</strong>-10-8</span></td><td>The top one</td></tr>
        <tr><td>Interior sequence: <span class="holding">A-<strong>J</strong>-10</span>, <span class="holding">K-<strong>J</strong>-10</span></td><td>The <strong>J</strong></td></tr>
        <tr><td>Interior sequence: <span class="holding">K-<strong>10</strong>-9</span>, <span class="holding">Q-<strong>10</strong>-9</span></td><td>The <strong>10</strong></td></tr>
        <tr><td>No sequence: your longest, strongest suit, <span class="holding">K-J-7-<strong>4</strong>-2</span></td><td>Fourth best: <strong>4</strong></td></tr>
      </table>
      <div class="lead-quiz"></div>
      <p>Keep an <strong>entry</strong> (an ace or king in another suit) so you can get back to the long suit once it is set up.</p>
      <div class="deal-example" data-deal="def-lead-nt"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-nt"></p>
      <h3 data-key="lead-suit">Leading against a suit contract</h3>
      <p><strong>Against a suit contract</strong>, length matters less, because declarer can ruff your long suit. Take your tricks quickly and look for ruffs. In order of preference:</p>
      <table class="tbl">
        <tr><th>Holding</th><th>Lead</th></tr>
        <tr><td><strong>A</strong>-K-x</td><td>The <strong>A</strong>: it wins the trick, and you see dummy and get an attitude signal from partner before you decide what to do next</td></tr>
        <tr><td>A small singleton (with trumps to ruff)</td><td>The singleton</td></tr>
        <tr><td>Touching honors: <span class="holding"><strong>K</strong>-Q-x</span>, <span class="holding"><strong>Q</strong>-J-x</span>, <span class="holding"><strong>J</strong>-10-x</span></td><td>The top one</td></tr>
        <tr><td>A small doubleton: <span class="holding"><strong>7</strong>-3</span></td><td>The top: <strong>7</strong></td></tr>
        <tr><td>An honor and 3+ cards: <span class="holding">K-9-6-<strong>3</strong></span></td><td>Fourth best: <strong>3</strong> (low from <span class="holding">K-9-<strong>3</strong></span>)</td></tr>
        <tr><td>Three small cards: <span class="holding"><strong>8</strong>-6-2</span></td><td>The top, "top of nothing": <strong>8</strong></td></tr>
        <tr><td>Four or more small cards: <span class="holding">9-<strong>7</strong>-5-2</span></td><td>Second highest: <strong>7</strong></td></tr>
      </table>
      <div class="lead-quiz" data-quiz="suit"></div>
      <p><strong>Avoid</strong> leading low from a suit headed by the ace against a suit contract, because declarer may win a cheap king and then ruff your ace. Also avoid leading from a doubleton honor such as K-x.
      When every lead looks dangerous, a small trump is often safe.</p>
      <div class="deal-example" data-deal="def-lead-suit"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-suit"></p>
      <h3 data-key="lead-card">Which card to lead</h3>
      <p>Once you have chosen the suit, the card you lead from it is a message to partner. Partner can't see your hand, but knows the rules, and works out what you hold from the card you led.
      Follow the same rules every time, so the message is clear.</p>
      <ul>
        <li><strong>An honor promises the card below it.</strong> Lead the top of touching honors: the K from <span class="holding"><strong>K</strong>-Q-x</span>, the Q from <span class="holding"><strong>Q</strong>-J-x</span>. So a K lead shows the Q and a Q lead denies the K. (Leading the A from <span class="holding"><strong>A</strong>-K</span> against a suit contract shows the K.)</li>
        <li><strong>A low card shows an honor.</strong> From a suit with an honor and no sequence, lead the <strong>fourth best</strong>: the 4 from <span class="holding">K-J-7-<strong>4</strong>-2</span>. Partner can use the Rule of 11 (see <em>Third hand high</em>).</li>
        <li><strong>A high spot card denies an honor.</strong> From small cards only, lead the top of three (<span class="holding"><strong>8</strong>-6-2</span>: "top of nothing") or the second highest of four or more (<span class="holding">9-<strong>7</strong>-5-2</span>). Partner shouldn't hope that you hold anything there.</li>
        <li><strong>From a doubleton, lead the top</strong>: the 7 from <span class="holding"><strong>7</strong>-3</span>, then the 3. When partner sees a higher card followed by a lower one, partner knows you have no more.</li>
      </ul>
      <p><strong>Partner's suit:</strong> lead the top of a doubleton or of touching honors. From three cards with one honor, such as <span class="holding">K-7-<strong>3</strong></span>, lead <strong>low</strong>, keeping the honor to capture declarer's card. From three small cards, lead the top. Against a suit contract, with the ace, lead the ace: <span class="holding"><strong>A</strong>-6-3</span>.</p>
      <table class="tbl">
        <tr><th>Holding</th><th>Lead</th><th>What partner learns</th></tr>
        <tr><td><span class="holding"><strong>K</strong>-Q-J-5</span>, <span class="holding"><strong>Q</strong>-J-10-2</span></td><td>The top</td><td>The next card down, and no higher one</td></tr>
        <tr><td><span class="holding">K-J-7-<strong>4</strong>-2</span>, <span class="holding">Q-9-6-<strong>3</strong></span></td><td>Fourth best</td><td>An honor in the suit; how many cards with the Rule of 11</td></tr>
        <tr><td><span class="holding"><strong>8</strong>-6-2</span>, <span class="holding">9-<strong>7</strong>-5-2</span></td><td>A high spot card</td><td>No honor</td></tr>
        <tr><td><span class="holding"><strong>7</strong>-3</span></td><td>The top, then the low one</td><td>A doubleton: you can ruff the third round</td></tr>
      </table>
      <p>Two leads to avoid: against a suit contract, <strong>don't lead low from an ace</strong> (declarer may win the K and later ruff your A), and an ace without the K is usually a poor lead unless partner bid the suit. Against no-trump, leading low from an ace is fine.</p>
      <p class="part-practice" data-tab="defense" data-topic="lead-card"></p>
      <h3 data-key="second">Second hand low</h3>
      <p>When declarer leads a small card toward dummy (or dummy toward declarer), and you are the <strong>second</strong> to play, usually play <strong>low</strong>: save your high cards for capturing declarer's honors,
      and let partner, who plays last, take care of the trick. <button class="finesse-link" type="button" data-finesse="second">Tap for the layouts</button>.</p>
      <div class="deal-example" data-deal="def-second"></div>
      <h3 data-key="third">Third hand high</h3>
      <p>When partner leads and dummy plays low, you play <strong>third</strong>: play your <strong>highest</strong> card (or the cheaper of touching cards, the Q from Q-J) to win the trick or push out declarer's. <button class="finesse-link" type="button" data-finesse="third">Tap for the layouts</button>.</p>
      <div class="lead-quiz" data-quiz="third"></div>
      <p><strong>The Rule of 11:</strong> when partner leads fourth best, take the card's number away from 11. The answer is how many higher cards are in the other three hands. Take away the ones you see in dummy and in your hand, and you know how many declarer has.</p>
      <p>When you win a trick, <button class="finesse-link" type="button" data-finesse="return">return partner's suit</button> unless you have something clearly better.</p>
      <div class="deal-example" data-deal="def-third"></div>
      <h3 data-key="signals">Signals: overview</h3>
      <p>Declarer sees dummy, so declarer knows exactly what the two hands hold together. Defenders can't see each other's hands. Each of you sees only your own hand and dummy,
      so you have to tell each other what you hold. The cards you play are how you do it: when a card doesn't matter for winning the trick, its size is a message to partner.</p>
      <p>There are three main kinds of signal:</p>
      <ol>
        <li><strong>Attitude (encourage or discourage)</strong>, when <strong>partner leads</strong> a suit: do you want it continued?</li>
        <li><strong>Count</strong>, when <strong>declarer leads</strong> a suit: how many cards do you hold in it?</li>
        <li><strong>Discards</strong>, when you <strong>can't follow suit</strong>: which suit do you want, and which don't you?</li>
      </ol>
      <p><strong>The common methods</strong> (the ones used in this course):</p>
      <ol>
        <li><strong>Attitude:</strong> a high card encourages, a low card discourages.</li>
        <li><strong>Count:</strong> a low card from an odd number of cards; high then low from an even number. The same goes when you lead a suit: from a doubleton, lead the higher card, then play the lower one.</li>
        <li><strong>Discards:</strong> a high card shows interest in the suit, a low card shows no interest.</li>
      </ol>
      <p><strong>Suit preference</strong> is a signal about another suit: a high card asks for the higher-ranking of the other suits, a low card for the lower-ranking. You use it:</p>
      <ul>
        <li>in a <strong>discard</strong>, when a low card in one suit also points to the suit you want;</li>
        <li>when you <strong>give partner a ruff</strong>: the card you lead tells partner which suit to return to get you back in;</li>
        <li>when you <strong>follow suit to declarer's trumps</strong>: your small trumps can't win anything, so their order can show which suit you like.</li>
      </ul>
      <p><strong>Other methods</strong> exist, and some partnerships agree on them instead. A well-known one is <strong>Italian (odd-even) discards</strong>:</p>
      <ul>
        <li>An <strong>odd</strong> spot card (9, 7, 5, 3) <strong>encourages</strong> that suit.</li>
        <li>A <strong>high even</strong> spot card (8, 6) discourages that suit, and is a suit-preference signal for the <strong>higher</strong> side suit.</li>
        <li>A <strong>low even</strong> spot card (4, 2) discourages that suit, and is a suit-preference signal for the <strong>lower</strong> side suit.</li>
      </ul>
      <p>Signals tell the truth, so partner can rely on them, but declarer sees them too. When a signal would help declarer more than partner, just play your cards.</p>
      <h3 data-key="attitude">Attitude signals</h3>
      <p>When partner leads a suit and you can't win the trick, the card you play tells partner whether you like it. <strong>A high spot card encourages</strong> (continue the suit); <strong>a low one discourages</strong> (switch).</p>
      <p>With touching honors, play the top of them when you can't win: the K from K-Q tells partner you have the queen too.</p>
      <p>Partner leads an honor, dummy plays low, and you play to the trick:</p>
      <table class="tbl att-tbl">
        <tr><th>Partner leads</th><th>You hold</th><th>Play</th><th>Why</th></tr>
        <tr><td rowspan="3"><strong>A</strong><br><small>from A-K, against a suit contract</small></td><td><span class="holding">Q-8-3</span></td><td><strong>8</strong></td><td>Encourage: you hold the Q</td></tr>
        <tr><td><span class="holding">9-6-2</span></td><td><strong>2</strong></td><td>Discourage: no honor to help</td></tr>
        <tr><td><span class="holding">7-3</span></td><td><strong>7</strong>, then 3</td><td>High-low shows a doubleton: partner can give you a ruff on the third round</td></tr>
        <tr><td rowspan="3"><strong>K</strong><br><small>from K-Q</small></td><td><span class="holding">A-6-2</span></td><td><strong>A</strong> or <strong>6</strong></td><td>Overtake with the A if you want a switch, or encourage with the 6</td></tr>
        <tr><td><span class="holding">J-7-3</span></td><td><strong>7</strong></td><td>Encourage: your J completes partner's K-Q-J</td></tr>
        <tr><td><span class="holding">8-5-2</span></td><td><strong>2</strong></td><td>Discourage: you have neither the A nor the J</td></tr>
        <tr><td rowspan="3"><strong>Q</strong><br><small>from Q-J</small></td><td><span class="holding">A-8-3</span></td><td><strong>A</strong> or <strong>8</strong></td><td>Overtake with the A so you don't block the suit, or encourage with the 8</td></tr>
        <tr><td><span class="holding">K-5-2</span></td><td><strong>5</strong></td><td>Encourage; unblock the K only from K-x</td></tr>
        <tr><td><span class="holding">10-7-4</span></td><td><strong>7</strong></td><td>Encourage: your 10 fills in Q-J-10</td></tr>
        <tr><td rowspan="3"><strong>J</strong><br><small>from J-10</small></td><td><span class="holding">A-7-3</span></td><td><strong>7</strong> or <strong>A</strong></td><td>The 7 encourages when dummy plays low; play the A (third hand high) if dummy plays an honor</td></tr>
        <tr><td><span class="holding">K-6-2</span></td><td><strong>6</strong> or <strong>K</strong></td><td>The 6 encourages when dummy plays low; play the K if dummy plays the Q</td></tr>
        <tr><td><span class="holding">9-6-2</span></td><td><strong>2</strong></td><td>Discourage: the 9 alone isn't a reason to continue</td></tr>
      </table>
      <div class="lead-quiz" data-quiz="attitude"></div>
      <div class="deal-example" data-deal="def-attitude"></div>
      <h3 data-key="lead-auction">Listening to the auction</h3>
      <p>The auction tells you a lot about the hands you can't see. Use it before you choose the lead:</p>
      <ul>
        <li><strong>Partner bid a suit?</strong> Lead it, usually even ahead of your own suit: partner has length and strength there.</li>
        <li><strong>The opponents bid three suits?</strong> The fourth, unbid suit is often the best lead.</li>
        <li><strong>${B('1N')} – ${B('3N')}?</strong> Nobody showed a long suit: lead your own long suit.</li>
        <li><strong>Declarer bid two suits and dummy supported the second?</strong> Dummy is probably short in declarer's first suit, ready to ruff losers there: lead a trump to cut down the ruffs.</li>
        <li><strong>Don't lead declarer's second suit</strong>: declarer wants to set it up.</li>
        <li><strong>Partner doubled an artificial bid</strong> (such as Stayman or a transfer)? That double asks you to lead the suit.</li>
      </ul>
      <div class="deal-example" data-deal="def-lead-auction"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-auction"></p>
      <h3 data-key="cover">Covering an honor</h3>
      <p>If declarer leads an honor (say the queen) and you hold a higher one, <strong>cover it</strong>: declarer has to spend a second honor to win the trick, and that can promote a lower card of yours or partner's. <button class="finesse-link" type="button" data-finesse="cover">Tap for the layouts</button>.</p>
      <p>Don't cover when declarer leads from <strong>touching honors</strong> (Q-J-10): you can't promote anything yet. Cover the last of them instead.</p>
      <div class="deal-example" data-deal="def-cover"></div>
      <h3 data-key="def-holdup">Holding up as a defender</h3>
      <p>Defenders can hold up too. When dummy has a long suit and <strong>no other entry</strong>, don't take your ace at once: wait until declarer has no card of the suit left to reach dummy with.
      Then dummy's winners are stranded.</p>
      <div class="deal-example" data-deal="def-holdup"></div>
      <h3 data-key="unblock">Unblocking</h3>
      <p>When partner leads a long suit and you have a <strong>short honor</strong> in it (A-x, K-x), it can block the suit: you win a trick in it and have none left to lead back.
      <strong>Unblock</strong>: play the honor early, even overtaking partner's card, and return the suit while partner can still run it.</p>
      <div class="deal-example" data-deal="def-unblock"></div>
      <h3 data-key="count">Count signals</h3>
      <p>When declarer plays a suit, you can tell partner how many cards you hold in it: <strong>high then low shows an even number</strong> (two or four), <strong>low then high an odd number</strong> (three).</p>
      <p>The main use: dummy has a long suit and no other entry, and partner has to choose when to take the ace. Your count tells partner how many cards declarer started with.</p>
      <p><strong>Declarer leads the suit</strong> and you are not trying to win the trick: play your <strong>count card</strong>. Partner adds your cards, dummy's and their own, and works out how many declarer holds.</p>
      <table class="tbl">
        <tr><th>You hold</th><th>Cards</th><th>Play</th><th>Why</th></tr>
        <tr><td><span class="holding">7-3</span></td><td>2 (even)</td><td><strong>7</strong>, then 3</td><td>High-low: an even number</td></tr>
        <tr><td><span class="holding">8-2</span></td><td>2 (even)</td><td><strong>8</strong>, then 2</td><td>High-low: an even number</td></tr>
        <tr><td><span class="holding">9-6-2</span></td><td>3 (odd)</td><td><strong>2</strong></td><td>Your lowest: an odd number</td></tr>
        <tr><td><span class="holding">8-5-3</span></td><td>3 (odd)</td><td><strong>3</strong></td><td>Your lowest: an odd number</td></tr>
        <tr><td><span class="holding">9-7-4-2</span></td><td>4 (even)</td><td><strong>7</strong> (or 9)</td><td>A high card: an even number. From four, the second highest keeps your top card</td></tr>
        <tr><td><span class="holding">8-6-5-3</span></td><td>4 (even)</td><td><strong>6</strong> (or 8)</td><td>A high card: an even number</td></tr>
        <tr><td><span class="holding">9-7-5-3-2</span></td><td>5 (odd)</td><td><strong>2</strong></td><td>Your lowest: an odd number</td></tr>
        <tr><td><span class="holding">10-8-6-4-3</span></td><td>5 (odd)</td><td><strong>3</strong></td><td>Your lowest: an odd number</td></tr>
      </table>
      <div class="lead-quiz" data-quiz="count"></div>
      <div class="deal-example" data-deal="def-count"></div>
      <h3 data-key="preference">Suit-preference signals</h3>
      <p>Sometimes the card you play is clearly not about the suit itself: for example, when you lead a card for partner to ruff. Then its size points to one of the other two suits (not trumps):
      <strong>a high card asks for the higher suit, a low card for the lower one</strong>.</p>
      <div class="deal-example" data-deal="def-preference"></div>
      <h3 data-key="discards">Discards</h3>
      <p>When you can't follow suit, your discard is a signal too: throw a high card in a suit you like, or low cards from suits you don't need.</p>
      <p>But first, <strong>keep the cards that matter</strong>: as many cards as dummy (or declarer) has in a long suit, and your guards on declarer's honors. Throwing one of them can give declarer the trick that makes the contract.</p>
      <div class="deal-example" data-deal="def-discards"></div>
      <h3 data-key="count-hcp">Counting declarer's points</h3>
      <p>The auction gives declarer a range: a ${B('1N')} opener has 15–17, a player who passed at first has at most 11. As declarer plays honors, add them up.
      When declarer has shown almost everything the auction allows, the missing honors must be with partner, and you can play for them.</p>
      <div class="deal-example" data-deal="def-count-hcp"></div>
      <h3 data-key="count-tricks">Active or passive defense</h3>
      <p>Count the tricks your side can take, and where declarer's will come from.</p>
      <ul>
        <li><strong>Attack</strong> when dummy has a long suit or ruffs that will take care of declarer's losers: take or set up your tricks now.</li>
        <li><strong>Wait</strong> when dummy is flat and declarer has no way to get rid of losers: don't lead away from honors or open new suits. Exit safely (often with a trump) and let declarer lead those suits.</li>
      </ul>
      <div class="deal-example" data-deal="def-count-tricks"></div>
      <h3 data-key="def-trumps">Defending against trump contracts</h3>
      <ul>
        <li><strong>Ruffs:</strong> lead a singleton, or give partner a ruff, before declarer draws trumps.</li>
        <li><strong>Trump promotion (uppercut):</strong> ruff with a high trump, even when declarer can overruff, to promote partner's trump.</li>
        <li><strong>Force declarer:</strong> with four or more trumps, keep leading your long suit so declarer has to ruff and runs out of trumps.</li>
        <li><strong>Don't give a ruff and discard</strong>: leading a suit both declarer and dummy are out of lets declarer ruff in one hand and throw a loser from the other.</li>
      </ul>
      <div class="deal-example" data-deal="def-trumps"></div>
`,
  },
  {
    title: 'Slam bidding',
    parts: true, // shown one part at a time, like Declarer play
    body: `
      <p>A <strong>slam</strong> is a contract for 12 tricks (a <strong>small slam</strong>, at the 6-level) or all 13 (a <strong>grand slam</strong>, at the 7-level).
      The bonuses are big, but so is the loss when it fails. Before learning any conventions, know when a slam is possible.</p>
      <h4>When to look for slam</h4>
      <ul>
        <li><strong>Points:</strong> about <strong>33+ HCP</strong> between you for a small slam and <strong>37+</strong> for a grand slam, when both hands are balanced and you play in no-trump.</li>
        <li><strong>A trump fit:</strong> with a good fit (especially 9+ cards) or a long side suit to set up, slam often needs only <strong>29–31 HCP</strong>.
        Short suits let you ruff losers, and the long suit gives extra tricks.</li>
        <li><strong>Re-evaluate your hand</strong> as the auction goes. <em>Upgrade</em> it for voids and singletons once you have a fit, for aces and kings (controls), and for honors in partner's suits.
        <em>Downgrade</em> it for wasted honors, such as K-Q opposite partner's known singleton.</li>
        <li><strong>Every side suit is controlled</strong>, at least on the second round: an ace or a void wins the first round, a king or a singleton stops the second. Otherwise the opponents can take two quick tricks.</li>
        <li><strong>No more than one ace is missing</strong> for a small slam (none for a grand slam).</li>
      </ul>
      <h4>Common pitfalls</h4>
      <ul>
        <li><strong>Counting points only:</strong> honors opposite partner's shortness take no tricks.</li>
        <li><strong>Asking for aces with an uncontrolled suit:</strong> the answer tells you <em>how many</em> aces partner has, not <em>which</em>. With two quick losers in a suit nobody has shown, cue-bid first.</li>
        <li><strong>Asking for aces with a void:</strong> you won't know whether partner's ace is the one you need.</li>
        <li><strong>Going past your safe level:</strong> make sure every answer still leaves you a contract you can make.</li>
      </ul>
      <h4>Checklist at the table</h4>
      <ol>
        <li>Do we have enough combined points, or tricks?</li>
        <li>Do we have a safe trump fit (or balanced hands for no-trump)?</li>
        <li>Are all the side suits controlled?</li>
        <li>Do we have enough key cards?</li>
      </ol>
      <h4>The slam tools</h4>
      <ul>
        <li><strong>Quantitative 4NT:</strong> an invitation to 6NT with balanced hands.</li>
        <li><strong>Blackwood:</strong> asking for aces (and with Key Card, the trump king and queen).</li>
        <li><strong>Cue bid:</strong> showing control of a side suit.</li>
        <li><strong>Splinter:</strong> showing a singleton or void in a side suit.</li>
      </ul>
      <div class="bid-example" data-bid="slam-overview"></div>
      <h3 data-key="slam-quant">Quantitative 4NT</h3>
      <p>When partner's last bid was no-trump and no trump suit has been agreed, <strong>4NT is not Blackwood</strong>. It's natural: it invites <strong>6NT</strong>.
      Partner passes with a minimum and bids 6NT with a maximum. You need about 33 HCP between you.</p>
      <table class="tbl">
        <tr><th>Your HCP, balanced</th><th>Over 1NT (15–17)</th><th>Over 2NT (20–22)</th></tr>
        <tr><td>Invite 6NT</td><td>16–17: <strong>4NT</strong></td><td>11–12: <strong>4NT</strong></td></tr>
        <tr><td>Small slam</td><td>18–19: <strong>6NT</strong></td><td>13–14: <strong>6NT</strong></td></tr>
        <tr><td>Invite 7NT (forces 6NT)</td><td>20–21: <strong>5NT</strong></td><td>15–16: <strong>5NT</strong></td></tr>
        <tr><td>Grand slam</td><td>22+: <strong>7NT</strong></td><td>17+: <strong>7NT</strong></td></tr>
      </table>
      <p>The same applies later in the auction: after <bdi dir="ltr" class="nowrap">${B('1D')} – ${B('1S')} – 2NT</bdi>, a raise to 4NT invites 6NT.</p>
      <h4>Gerber: asking for aces over no-trump</h4>
      <p>Over partner's 1NT or 2NT, a jump to <strong>${B('4C')}</strong> (<strong>Gerber</strong>) asks for aces, because 4NT is quantitative there. Partner answers in steps:</p>
      <table class="tbl">
        <tr><th>Aces</th><th>Answer to Gerber (${B('4C')})</th></tr>
        <tr><td>0 or 4</td><td>${B('4D')}</td></tr>
        <tr><td>1</td><td>${B('4H')}</td></tr>
        <tr><td>2</td><td>${B('4S')}</td></tr>
        <tr><td>3</td><td>4NT</td></tr>
      </table>
      <p>Then ${B('5C')} asks for kings in the same way.</p>
      <div class="bid-example" data-bid="slam-quant"></div>
      <h3 data-key="slam-cue">Cue bids</h3>
      <p>Once a trump suit is agreed and the auction is forcing to game, a bid in a new suit at the 4-level (or 5-level) is not a suit you want to play.
      It's a <strong>cue bid</strong> (a <em>control bid</em>): it shows <strong>control of that suit</strong> and interest in slam.</p>
      <ul>
        <li><strong>First-round control</strong> (an ace or a void) is shown first. Later in the auction, a cue bid can show second-round control (a king or a singleton).</li>
        <li><strong>Cheapest first:</strong> show your controls in order. <strong>Skipping a suit denies control</strong> of it.</li>
        <li><strong>Bidding the trump suit</strong> at the cheapest level says "I have nothing more to show": a signoff, unless partner goes on.</li>
      </ul>
      <p>Cue bids answer the question Blackwood can't: <strong>is every suit covered?</strong> If neither of you controls a suit, the opponents can take two tricks there, however many aces you have.</p>
      <table class="tbl">
        <tr><th>Bid</th><th>Meaning</th></tr>
        <tr><td>${B('1S')}</td><td>Opener</td></tr>
        <tr><td>2NT</td><td>Jacoby 2NT: 4+ spades, 13+ HCP, game forcing</td></tr>
        <tr><td>${B('3S')}</td><td>18+ HCP, no shortness: slam interest</td></tr>
        <tr><td>${B('4C')}</td><td>Cue bid: control of clubs</td></tr>
        <tr><td>${B('4H')}</td><td>Cue bid: control of hearts. Skipping ${B('4D')} <strong>denies</strong> control of diamonds</td></tr>
        <tr><td>4NT</td><td>Responder has diamond control, so every suit is covered: now ask for key cards</td></tr>
      </table>
      <p>If responder had no diamond control either, they would sign off in ${B('4S')}: two diamond losers could beat any slam.</p>
      <div class="bid-example" data-bid="slam-cue"></div>
      <h3 data-key="slam-rkcb">Roman Key Card Blackwood</h3>
      <p><strong>Blackwood</strong> is 4NT once a trump suit is agreed. In its simple form it asks how many <strong>aces</strong> partner has:</p>
      <table class="tbl">
        <tr><th>Aces</th><th>Answer to Blackwood (4NT)</th></tr>
        <tr><td>0 or 4</td><td>${B('5C')}</td></tr>
        <tr><td>1</td><td>${B('5D')}</td></tr>
        <tr><td>2</td><td>${B('5H')}</td></tr>
        <tr><td>3</td><td>${B('5S')}</td></tr>
      </table>
      <p><strong>Roman Key Card Blackwood</strong> (RKCB) does better. It counts <strong>five key cards</strong>: the four aces and the <strong>king of trumps</strong>, and also tells you about the <strong>queen of trumps</strong>.
      This course uses the common <strong>1430</strong> answers:</p>
      <table class="tbl">
        <tr><th>Answer to 4NT</th><th>Key cards</th></tr>
        <tr><td>${B('5C')}</td><td>1 or 4</td></tr>
        <tr><td>${B('5D')}</td><td>0 or 3</td></tr>
        <tr><td>${B('5H')}</td><td>2, without the trump queen</td></tr>
        <tr><td>${B('5S')}</td><td>2, with the trump queen</td></tr>
      </table>
      <p>The auction so far almost always tells you which of the two numbers partner has (1 or 4, 0 or 3).</p>
      <ul>
        <li><strong>Asking for the trump queen:</strong> after ${B('5C')} or ${B('5D')}, the next suit up (not the trump suit) asks for it. Without the queen, partner bids the trump suit at the cheapest level; with it, partner bids higher.
        With 10+ trumps between you, treat the queen as held: the suit will usually run anyway.</li>
        <li><strong>Then decide:</strong> two key cards missing, sign off at the 5-level. One missing, bid the small slam. None missing, with the trump queen, think about a grand slam (see Grand slam tools).</li>
        <li><strong>Don't use it</strong> with a void, or with two quick losers in a suit nobody has shown: cue-bid instead.</li>
      </ul>
      <p>For example, after <bdi dir="ltr" class="nowrap">${B('1H')} – ${B('3H')} – 4NT – ${B('5H')}</bdi>, partner has 2 key cards and not the ${H}Q. If you hold two key cards and the ${H}Q yourself, one key card is missing: bid ${B('6H')}.</p>
      <div class="bid-example" data-bid="slam-rkcb"></div>
      <h3 data-key="slam-splinter">Splinters</h3>
      <p>A <strong>splinter</strong> is an unusual <strong>double jump in a new suit</strong>. It shows:</p>
      <ul>
        <li><strong>4+ card support</strong> for partner's suit;</li>
        <li><strong>game-forcing values</strong> (about 10–14 HCP as responder);</li>
        <li>a <strong>singleton or void</strong> in the suit you bid.</li>
      </ul>
      <p>Over ${B('1S')}, ${B('4C')} and ${B('4D')} are splinters (and for many pairs ${B('4H')}). Over ${B('1H')}, ${B('3S')}, ${B('4C')} and ${B('4D')} are.
      Opener can splinter too: after <bdi dir="ltr" class="nowrap">${B('1D')} – ${B('1S')}</bdi>, a jump to ${B('4C')} shows four spades and a short club, with about 15–19 HCP.</p>
      <p>Partner then looks at their cards in the short suit. <strong>Honors there are wasted</strong>; small cards and the ace are good, because they can be ruffed or win the first round.</p>
      <table class="tbl">
        <tr><th>Opener, after ${B('1S')} – ${B('4D')}</th><th>Diamonds</th><th>Decision</th></tr>
        <tr><td>${S}A Q 8 6 4<br>${H}K J 3<br>${D}7 5 2<br>${C}A 4</td><td>Small: no points wasted</td><td>Look for slam: cue-bid or ask for key cards</td></tr>
        <tr><td>${S}A Q 8 6 4<br>${H}7 5 2<br>${D}K J 3<br>${C}A 4</td><td>K-J wasted opposite the singleton</td><td>Sign off in ${B('4S')}</td></tr>
      </table>
      <p>The two hands have the same 14 HCP, but only the first one fits well with partner's hand.</p>
      <div class="bid-example" data-bid="slam-splinter"></div>
      <h3 data-key="slam-grand">Grand slam tools</h3>
      <p>A grand slam needs <strong>13 tricks</strong>: all five key cards and the trump queen, and no loser anywhere. A small slam that makes scores far more than a grand slam that goes down, so bid seven only when you can count thirteen tricks.</p>
      <ul>
        <li><strong>5NT asks for kings.</strong> After Blackwood, 5NT promises that your side has all the key cards (and the trump queen) and asks for kings outside the trump suit:
        ${B('6C')} = 0, ${B('6D')} = 1, ${B('6H')} = 2, ${B('6S')} = 3. Partner can also bid the grand slam directly with enough tricks.</li>
        <li><strong>The Grand Slam Force:</strong> a jump to <strong>5NT</strong> without a 4NT bid first asks only about the trumps: partner bids <strong>7</strong> of the trump suit with two of the top three trump honors (A, K, Q), and <strong>6</strong> otherwise.</li>
        <li><strong>7NT or seven of a suit?</strong> With a long suit of your own that runs, and every suit controlled, 7NT scores more and avoids a ruff. Otherwise play in the trump fit.</li>
      </ul>
      <div class="bid-example" data-bid="slam-grand"></div>`,
  },
  {
    title: 'Advanced techniques',
    parts: true,
    body: `
      <p>Once the basics feel comfortable, these techniques win tricks in harder hands. The last two, squeezes and endplays, win tricks that look impossible.</p>
      <h3 data-key="entryplays">Creating entries</h3>
      <p>A long suit in dummy is worth nothing if you can't reach it. When dummy is short of entries, you can <strong>create</strong> them.</p>
      <ul>
        <li><strong>Overtake</strong>: with K-Q opposite A-J-10-9-x-x, cash the king, then overtake the queen with the ace. Dummy wins the second round and runs the suit.</li>
        <li><strong>Win the first trick in the right hand</strong>: if you can win in either hand, win in your hand and keep dummy's high card as an entry for later.</li>
        <li><strong>Jettison</strong>: throw a blocking high card from your hand on a winner in another suit, so it no longer blocks dummy's suit.</li>
        <li><strong>Finesse for an entry</strong>: sometimes a finesse is worth taking not for the trick it wins, but because it gets you to the hand you need.</li>
      </ul>
      <div class="deal-example" data-deal="entryplays"></div>
      <p class="part-practice" data-topic="entryplays"></p>
      <h3 data-key="safety">Safety plays</h3>
      <p>A <strong>safety play</strong> gives up the chance of an extra trick to protect the contract against a bad split.</p>
      <ul>
        <li>First count how many tricks you <strong>need</strong> from the suit, not how many you could take.</li>
        <li>Then ask what could go wrong: a singleton honor, or a 4-1 or 5-0 split. Choose the order of play that still gives you the tricks you need.</li>
        <li>A typical example: with A-K-J-10-x opposite x-x-x, cash the ace before finessing. It costs nothing, and it wins when the queen is singleton.</li>
      </ul>
      <p>In the practice hands you can see every card, so the safe line is also the one that works.</p>
      <div class="deal-example" data-deal="safety"></div>
      <p class="part-practice" data-topic="safety"></p>
      <h3 data-key="trumps">Trump control</h3>
      <p>Your trumps stop the defenders from cashing their long suit. <strong>Trump control</strong> means keeping a trump for that job. You can lose it when a defender has <strong>more trumps than you expected</strong> (a 4-1 split), or when the defenders keep leading their long suit to make you ruff (a <em>force</em>), until one of them has more trumps than you.</p>
      <ul>
        <li>When trumps split badly, <strong>stop drawing trumps</strong> once only the defenders' highest trump, the <em>master trump</em>, is left. It takes a trick anyway, and drawing it would use up one of your own trumps too.</li>
        <li>Develop your tricks in a side suit while you still have a trump to ruff their suit. Once the side suit is established, run it to force the defender to ruff with their master trump: the side suit is your <em>trump reserve</em>.</li>
        <li>When you can, ruff the defenders' suit in the hand with fewer trumps, and keep the long trump hand intact.</li>
        <li>Sometimes it's better not to ruff at all: discard a loser instead, and keep your trump length.</li>
      </ul>
      <div class="deal-example" data-deal="trumps"></div>
      <p class="part-practice" data-topic="trumps"></p>
      <h3 data-key="reversal">Dummy reversal</h3>
      <p>Usually you ruff in dummy, the hand with fewer trumps. Ruffs in the long trump hand don't add tricks, because those trumps would win anyway. A <strong>dummy reversal</strong> turns this around: you ruff several times in <em>your</em> hand, until it has fewer trumps than dummy, and then draw trumps with <strong>dummy's</strong> trumps.</p>
      <ul>
        <li>Look for it when dummy has no short suit to ruff in, but <strong>you</strong> are short in a suit where dummy is long.</li>
        <li>Dummy's trumps must be <strong>strong enough to draw the defenders' trumps</strong>, such as K-Q-J.</li>
        <li>Count your entries to dummy: you lead the suit from dummy each time you ruff. Dummy's trumps are often the entries.</li>
        <li>Count your trump tricks: with five trumps in your hand and three in dummy, three ruffs in your hand plus dummy's three trumps make <strong>six</strong> trump tricks instead of five.</li>
      </ul>
      <div class="deal-example" data-deal="reversal"></div>
      <p class="part-practice" data-topic="reversal"></p>
      <h3 data-key="danger">The danger hand</h3>
      <p>Often only one defender can hurt you: the one who can cash winners, or lead through your honor. That defender is the <strong>danger hand</strong>, and the other is the <strong>safe hand</strong>. Plan the play so that, if you must lose the lead, you lose it to the safe hand. This is called an <em>avoidance play</em>.</p>
      <ul>
        <li>In no-trump, after a hold up, the defender who still has cards in the long suit is the danger hand.</li>
        <li>If you can finesse either way, choose the finesse that, if it loses, <strong>loses to the safe hand</strong>.</li>
        <li>If you must give up a trick in a suit, give it to the safe hand: finesse into it, or duck when it has to win the trick.</li>
        <li>Lead toward an honor such as K-x, so the danger hand can't lead through it.</li>
      </ul>
      <div class="deal-example" data-deal="danger"></div>
      <p class="part-practice" data-topic="danger"></p>
      <h3 data-key="timing">Timing</h3>
      <p>In no-trump, declarer and the defenders often <strong>race</strong> to set up their long suits. <strong>Timing</strong> is choosing the order of your plays so that you win the race.</p>
      <ul>
        <li>Count your stoppers in the defenders' long suit: each time they get in, they can knock one out.</li>
        <li>When you must give up the lead twice, <strong>first knock out the entry of the defender with the long suit</strong>, while you still have a stopper. The long suit gets set up, but that defender can't get in to cash it.</li>
        <li>When the other defender gets in later, they have no cards left in the long suit to lead.</li>
        <li><strong>Use the bidding to find the entries.</strong> If a defender bid a suit in which you hold every high card except the ace, that defender has the ace.</li>
        <li>Before you play to the first trick, count how many times you must give up the lead, and how many times the defenders need it.</li>
      </ul>
      <div class="deal-example" data-deal="timing"></div>
      <p class="part-practice" data-topic="timing"></p>
      <h3 data-key="loseronloser">Loser on loser</h3>
      <p>Sometimes the best answer to a defender's winner is <strong>not to ruff it</strong>. Instead, throw a loser from another suit on it: you lose a trick you were going to lose anyway, and you get rid of a loser. This is called <strong>loser on loser</strong>.</p>
      <ul>
        <li>Don't ruff in dummy when the next defender can <strong>overruff</strong>: the defenders win the trick anyway, and dummy's trump is wasted.</li>
        <li>Throw a loser you can take care of later, for example from x-x-x opposite A-K-x: once dummy has only two cards in the suit, it can ruff your third one.</li>
        <li>Loser on loser also keeps your trump length when a defender is trying to shorten you, and it can keep the danger hand off lead.</li>
      </ul>
      <div class="deal-example" data-deal="loseronloser"></div>
      <p class="part-practice" data-topic="loseronloser"></p>
      <h3 data-key="restricted">Restricted choice</h3>
      <p>When a defender plays an honor that could have been one of two equal cards, such as the Q from Q-J, assume the defender <strong>had no choice</strong>: the honor was a <strong>singleton</strong>. This is the <strong>principle of restricted choice</strong>.</p>
      <p><strong>Example:</strong> dummy has <span class="holding">A-K-10-9-5</span> and you have <span class="holding">4-3-2</span>; the defenders have the Q, J, 8, 7 and 6. You lead to the ace, and East drops the <strong>queen</strong>. Next you lead toward dummy again, and West plays low. Do you play the king, hoping East started with Q-J, or finesse the 10, hoping the queen was a singleton?</p>
      <table class="tbl">
        <tr><th>East started with</th><th>What East plays under the ace</th><th>The winning play</th></tr>
        <tr><td><span class="holding">Q</span> (singleton)</td><td>The Q, always: there is no choice</td><td><strong>Finesse the 10</strong></td></tr>
        <tr><td><span class="holding">Q-J</span></td><td>The Q or the J, each half the time</td><td>Play the king</td></tr>
      </table>
      <p>A singleton Q and Q-J are about equally likely before the play. But with Q-J, East plays the J half the time, so once the Q appears, the singleton is the better bet: about <strong>62% against 38%</strong>. <strong>Finesse.</strong></p>
      <p>The same goes for any two equal cards (K-Q, Q-J, J-10): when a defender plays one of them, play that defender for a singleton, not for the other card too.</p>
      <div class="deal-example" data-deal="restricted"></div>
      <h3 data-key="squeeze">Squeeze</h3>
      <p>A <strong>squeeze</strong> wins a trick from nothing. You cash a winner, and a defender who is guarding two suits has to discard. Whichever guard they throw away, one of your cards becomes a winner.</p>
      <p>A squeeze needs four things:</p>
      <ul>
        <li><strong>Two threats.</strong> A <em>threat</em> is a card that would win if its suit's guard disappeared: your ♥J when the defender holds ♥K-Q, or your ♦Q when the defender holds the ♦K.</li>
        <li><strong>One defender guarding both threats.</strong> That defender is the <em>victim</em>.</li>
        <li><strong>The count.</strong> You must be able to win all the remaining tricks but one before the squeeze starts. If you have two losers, give one up first (<em>rectifying the count</em>), so the victim has no spare card to throw.</li>
        <li><strong>Entries.</strong> After the victim discards, you must still be able to reach the threat that has become a winner. Usually one threat comes with its own winner, such as ♥A-J.</li>
      </ul>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="simple">Example</button></p>
      <p>The last winner you cash is the <strong>squeeze card</strong>. A <em>positional</em> squeeze only works against the defender who discards <em>before</em> the hand holding the threats. An <em>automatic</em> squeeze works against either defender, because the hand opposite the squeeze card has a spare card to throw.</p>
      <p>The rule of thumb is: <strong>cash your winners in the other suits first and keep the threats</strong>. Then watch what the victim throws.</p>
      <div class="deal-example" data-deal="squeeze"></div>
      <h4>Double squeeze</h4>
      <p>In a <strong>double squeeze</strong>, one card squeezes both defenders. Each defender guards one threat alone (West a threat in North, East a threat in South), and <em>both</em> guard a third suit.
      When you cash the squeeze card, each defender must keep their own guard, so both throw a card in the shared suit, and your last card in it wins.</p>
      <p>It needs three threats: one against each defender, and a shared threat that comes with its own winner and entry, such as ♠A-9 opposite a small spade.
      West, who plays before North, is squeezed first. North then throws the threat it no longer needs, and East, who plays after North, is squeezed next.</p>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="double">Example</button></p>
      <h4>Triple squeeze</h4>
      <p>In a <strong>triple squeeze</strong>, one defender guards <em>three</em> suits. The squeeze card forces them to give up one guard. Cash that suit, and its last winner squeezes them again in the two suits left.
      So a triple squeeze can win <strong>two</strong> extra tricks.</p>
      <p>It needs a threat in each of the three suits, and enough entries to cash whichever suit the defender gives up and still reach the last threat. Typical threats are A-J opposite a small card when the defender holds K-Q.</p>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="triple">Example</button></p>
      <h4>Trump squeeze</h4>
      <p>In a suit contract, a guard that would be safe in no-trump can fail, because you can <strong>ruff</strong> it out. In a <strong>trump squeeze</strong>, one of the two threats is such a suit: you need to ruff it once or twice to set up a winner.</p>
      <p>The squeeze card is often a trump. The defender must keep every card in the long suit, or you ruff it out, and must also keep their guard in the other suit. Keep a trump to ruff with, and an entry to reach the established card.</p>
      <div class="deal-example" data-deal="trumpsqueeze"></div>
      <p class="part-practice" data-topic="squeeze"></p>
      <h3 data-key="endplay">Elimination and endplays</h3>
      <p>An <strong>endplay</strong> (or <em>throw-in</em>) puts a defender on lead when every card they can lead helps you. It's the answer when a finesse is likely to lose.</p>
      <p>The usual pattern is <strong>strip and throw in</strong>:</p>
      <ol>
        <li><strong>Strip:</strong> cash or ruff out the side suits, so the defender has no safe card to lead.</li>
        <li><strong>Throw in:</strong> give the defender a trick they're forced to win.</li>
        <li><strong>Collect:</strong> now they must lead into your tenace (such as A-Q, which is worth two tricks if the suit is led <em>to</em> it), or give you a <em>ruff-sluff</em>.</li>
      </ol>
      <p>A <strong>ruff-sluff</strong> happens when a defender leads a suit that both of your hands are void in. You ruff in one hand and throw a loser from the other (the "sluff"). That's why, in a trump contract, you keep a trump in <em>both</em> hands for the endplay.</p>
      <p>Do it in the right order. If you cash your last winner in a side suit too early, the defender may get rid of the card you planned to throw them in with (<em>unblocking</em>), or keep a safe card to lead.</p>
      <div class="deal-example" data-deal="endplay"></div>
      <p class="part-practice" data-topic="endplay"></p>
      <p class="lesson-outro">Each technique has its own practice hands in the Declarer Play tab, played against perfect defense.</p>`,
    tryIt: 'declarer',
  },
  {
    title: 'Glossary',
    glossary: true,
    body: `
      <p>The bridge words used in these lessons. In the lessons, tap an underlined word to see its meaning.</p>
      <div class="glossary-page"></div>`,
  },
];

const LESSONS_HE = [
  {
    title: 'מהו ברידג\'?',
    body: `
      <p>ברידג' הוא משחק קלפים ל<strong>ארבעה שחקנים בשני זוגות</strong>.
      השחקנים נקראים על שם כיווני המצפן: <strong>צפון ודרום</strong> הם שותפים מול <strong>מזרח ומערב</strong>. השותפים יושבים זה מול זה.</p>
      <div class="compass" aria-hidden="true">
        <div class="compass-table"><div class="compass-felt">
          <span class="line ns"></span><span class="line ew"></span>
          <span class="mark tl">♠</span><span class="mark tr">♥</span><span class="mark bl">♦</span><span class="mark br">♣</span>
          <span class="mid">שולחן<br>ברידג'</span>
        </div></div>
        <span class="seat n">צפון</span><span class="seat w">מערב</span><span class="seat e">מזרח</span><span class="seat s">דרום</span>
      </div>
      <p>בברידג' משחקים עם חפיסה רגילה של <strong>52 קלפים</strong>: ארבע סדרות של 13 קלפים כל אחת, מהאס (הגבוה ביותר) ועד ה-2.</p>
      <div class="deck-figure" role="img" aria-label="52 הקלפים: ספייד, הארט, דיאמונד וקלאב, כל סדרה מהאס ועד ה-2"></div>
      <p>חפיסה רגילה של 52 קלפים מחולקת כולה, כך שלכל שחקן יש <strong>13 קלפים</strong>. לחצו על הכפתור כדי לראות חלוקה: המחלק נותן קלף אחד בכל פעם, לפי כיוון השעון.</p>
      <div class="deal-demo"></div>
      <p>לכל חלוקה שני שלבים:</p>
      <ol>
        <li><strong>המכרז</strong>: שני הצדדים מכריזים כדי לקבוע כמה לקיחות זוג אחד מתחייב לקחת, ואיזו סדרה (אם בכלל) תהיה השליט.</li>
        <li><strong>המשחק</strong>: משחקים את 13 הלקיחות כדי לראות אם ההתחייבות מתקיימת.</li>
      </ol>
      <p><strong>מהי לקיחה?</strong> לקיחה היא ארבעה קלפים, אחד מכל שחקן, בסדר עם כיוון השעון. כל אחד חייב לשחק בסדרה שהובלה אם יש לו קלף בה,
      והקלף הגבוה ביותר בסדרה הזו זוכה בלקיחה עבור הזוג שלו. בכל חלוקה יש <strong>13 לקיחות</strong>.</p>
      <p><strong>מהו שליט?</strong> במכרז אפשר לבחור סדרה אחת כ<strong>שליט</strong>. קלף שליט גובר על כל קלף מהסדרות האחרות:
      אם אין לכם קלפים בסדרה שהובלה, אפשר לשחק שליט ולזכות בלקיחה (אלא אם מישהו משחק שליט גבוה יותר).
      חוזה יכול להיות גם <strong>ללא שליט</strong>, ואז הקלף הגבוה ביותר בסדרה שהובלה תמיד זוכה.</p>
      <p>תמיד משחקים יחד עם השותף: המטרה היא לזכות בלקיחות <em>כצוות</em>.</p>`,
  },
  {
    title: 'לקיחות',
    body: `
      <p><strong>לקיחה</strong> היא קלף אחד מכל שחקן, לפי כיוון השעון.</p>
      <ul>
        <li>השחקן הראשון <strong>מוביל</strong> כל קלף שהוא רוצה.</li>
        <li>כל השאר <strong>חייבים לשרת</strong>, כלומר לשחק קלף מהסדרה שהובלה, אם יש להם.</li>
        <li>מי שאין לו קלף בסדרה שהובלה רשאי לשחק כל קלף.</li>
        <li><strong>הקלף הגבוה ביותר בסדרה שהובלה</strong> זוכה בלקיחה (האס הכי גבוה, ה-2 הכי נמוך), אלא אם שוחק שליט.</li>
        <li>מי שזכה בלקיחה מוביל ללקיחה הבאה.</li>
      </ul>
      <div class="example">
        <div class="example-title">דוגמה: מערב מוביל ${cardText(5, H)}</div>
        <div class="trick-picture" data-trick="W:H5 N:HQ E:HK S:C2" data-lead="W"></div>
        <p class="small">לדרום אין הארט, והוא משליך קלאב. המלך של מזרח הוא ההארט הגבוה ביותר, ולכן מזרח זוכה.</p>
      </div>
      <div class="trick-demo" data-lesson="tricks"></div>`,
  },
  {
    title: 'שליט וללא שליט',
    body: `
      <p>המכרז יכול לקבוע סדרה אחת כ<strong>שליט</strong>. קלף שליט גובר על כל קלף מהסדרות האחרות.</p>
      <ul>
        <li>מי שאין לו קלף בסדרה שהובלה רשאי לשחק שליט (<strong>לחתוך</strong>) ולזכות בלקיחה.</li>
        <li>אם שוחק יותר משליט אחד בלקיחה, השליט הגבוה זוכה.</li>
        <li>עדיין חובה לשרת אם אפשר: אי אפשר לחתוך כשיש בידכם קלף מהסדרה שהובלה.</li>
      </ul>
      <p>בחוזה <strong>ללא שליט (NT)</strong> אין סדרת שליט: הקלף הגבוה בסדרה שהובלה זוכה תמיד.</p>
      <div class="example">
        <div class="example-title">דוגמה: ספייד הוא השליט, צפון מוביל ${cardText('A', D)}</div>
        <div class="trick-picture" data-trick="N:DA E:S3 S:D4 W:D7" data-lead="N" data-trump="S"></div>
        <p class="small">למזרח אין דיאמונד, והוא חותך בשליט קטן שגובר על האס.</p>
      </div>
      <div class="trick-demo" data-lesson="trumps"></div>`,
  },
  {
    title: 'המכרז',
    body: `
      <p>החל מהמחלק, השחקנים מכריזים לפי התור: <strong>הכרזה</strong>, פאס, דאבל או רידאבל.</p>
      <p>להכרזה יש <em>רמה</em> (1-7) ו<em>סוג הכרזה</em> (סדרה או NT).
      הרמה היא מספר הלקיחות <strong>מעבר לשש</strong> שאתם מתחייבים לקחת:
      ${B('1H')} מתחייבת ל-7 לקיחות עם הארט כשליט, ו-${B('4S')} מתחייבת ל-10 לקיחות עם ספייד כשליט.</p>
      <p>סדר סוגי ההכרזה, מהנמוך לגבוה:</p>
      ${strainLadder()}
      <p>כל הכרזה חייבת להיות <strong>גבוהה</strong> מקודמתה: ברמה גבוהה יותר, או באותה רמה בסוג הכרזה גבוה יותר.
      אחרי ${B('1H')} אפשר להכריז ${B('1S')} או 1NT, אבל כדי להראות דיאמונד צריך לפחות ${B('2D')}.</p>
      <ul>
        <li>המכרז מסתיים כשאחרי הכרזה באים <strong>שלושה פאסים</strong>. ההכרזה האחרונה היא <strong>החוזה</strong>.</li>
        <li><strong>הכרוז</strong> הוא השחקן מהצד הזוכה שהיה הראשון להכריז את סוג ההכרזה של החוזה.</li>
        <li><strong>דאבל</strong> מעלה את הסיכון בהכרזה האחרונה של היריבים; <strong>רידאבל</strong> מעלה אותו שוב.</li>
      </ul>
      <p>כך נראה מכרז שלם:</p>
      <div class="auction-picture"></div>
      <div class="auction-demo"></div>`,
  },
  {
    title: 'יסודות הניקוד',
    body: `
      <p>אם הכרוז לוקח לפחות את מספר הלקיחות שהתחייב אליו, החוזה <strong>בוצע</strong> והצד של הכרוז מקבל נקודות לפי רמת החוזה, הסדרה והלקיחות העודפות.</p>
      <p>אם הכרוז לא לוקח את מספר הלקיחות שהתחייב אליו, החוזה <strong>הופל</strong> (הכרוז "נופל") והצד של המגינים מקבל נקודות קנס על כל לקיחה חסרה: <strong>50 על כל לקיחה חסרה</strong> (100 כשפגיעים).</p>
      <p>חוזה שבוצע מקבל את הנקודות האלה על כל לקיחה מוכרזת:</p>
      <table class="tbl">
        <tr><th>סוג הכרזה</th><th>נקודות לכל לקיחה מוכרזת (מעבר לשש)</th></tr>
        <tr><td>${C} ${D} סדרות מיינור</td><td>20</td></tr>
        <tr><td>${H} ${S} סדרות מייגור</td><td>30</td></tr>
        <tr><td>NT</td><td>40 לראשונה, 30 לכל אחת אחריה</td></tr>
      </table>
      <p>כל צד הוא <strong>פגיע</strong> או <strong>לא פגיע</strong>, ושני הצדדים יכולים להיות במצב שונה. פגיעות מעלה את הסיכון: בונוסים גדולים יותר כשמבצעים משחק מלא או סלאם, וקנסות גדולים יותר כשנופלים. בברידג' תחרותי כל חלוקה מנוקדת בנפרד, והפגיעות נקבעת מראש לפי <strong>מספר הבורד</strong>, במחזוריות קבועה: אף צד לא פגיע, צפון-דרום, מזרח-מערב, שני הצדדים, וחוזר חלילה.</p>
      <ul>
        <li>חוזה ששווה <strong>100 נקודות לקיחה ומעלה</strong> הוא <strong>משחק מלא</strong>: 3NT, ${B('4H')} או ${B('4S')}, ${B('5C')} או ${B('5D')}. הוא מזכה בבונוס של 300 (500 כשפגיעים).</li>
        <li>חוזים קטנים יותר הם <strong>חוזים חלקיים</strong> ומזכים בבונוס של 50.</li>
        <li><strong>סלאם קטן</strong> (רמת 6) מוסיף 500, ו<strong>סלאם גדול</strong> (רמת 7) מוסיף 1000 (יותר כשפגיעים).</li>
        <li><strong>לקיחות עודפות</strong> מקבלות את ערך הלקיחה.</li>
      </ul>
      <table class="tbl">
        <tr><th>חוזה שבוצע</th><th>בונוס, לא פגיעים</th><th>בונוס, פגיעים</th></tr>
        <tr><td>חוזה חלקי</td><td>50</td><td>50</td></tr>
        <tr><td>משחק מלא</td><td>300</td><td>500</td></tr>
        <tr><td>סלאם קטן (רמה 6, 12 לקיחות)</td><td>500</td><td>750</td></tr>
        <tr><td>סלאם גדול (רמה 7, 13 לקיחות)</td><td>1,000</td><td>1,500</td></tr>
      </table>
      <p class="small muted">סלאם הוא גם משחק מלא, ולכן הוא מקבל גם את בונוס המשחק המלא: סלאם קטן כשלא פגיעים מזכה ב-300 + 500.</p>
      <p>הנה כל החוזים, לפי סוג הניקוד שלהם:</p>
      ${contractChart()}
      <div class="score-demo"></div>
      <p>בלשונית "שחקו יד" הפגיעות מתחלפת בכל חלוקה חדשה ומוצגת בתיבת ההכרזות: השמות של צד פגיע מסומנים באדום.</p>`,
    tryIt: 'play',
  },
  {
    title: 'כרוז, דומם ומגינים',
    body: `
      <p>כשהחוזה נקבע:</p>
      <ol>
        <li>השחקן <strong>משמאל לכרוז</strong> מבצע את <strong>הובלת הפתיחה</strong>.</li>
        <li>השותף של הכרוז פורש את כל היד שלו גלויה על השולחן. יד זו נקראת <strong>הדומם</strong>.</li>
        <li>הכרוז משחק <strong>גם</strong> את הקלפים שלו וגם את קלפי הדומם. בעל הדומם רק צופה.</li>
        <li>שני השחקנים האחרים הם <strong>המגינים</strong>. הם מנסים לזכות במספיק לקיחות כדי להפיל את החוזה.</li>
      </ol>
      <p>לדוגמה, דרום הוא הכרוז ב-${B('4S')}. מערב, משמאל לדרום, מבצע את הובלת הפתיחה, ואז צפון פורש את הדומם על השולחן:</p>
      <div class="roles-demo"></div>
      <p>בלשונית <em>שחקו יד</em> אפשר לשחק ככרוז בדרום (ולשחק גם את קלפי הדומם בצפון) מול מגינים ממוחשבים,
      או להגן במערב מול כרוז ממוחשב.</p>`,
    tryIt: 'play',
  },
  {
    title: 'ספירת נקודות',
    body: `
      <p>כדי להעריך את כוח היד, סופרים <strong>נקודות גבוהות</strong> (נק'):</p>
      <table class="tbl">
        <tr><th>אס</th><th>מלך</th><th>מלכה</th><th>נסיך</th></tr>
        <tr><td>4</td><td>3</td><td>2</td><td>1</td></tr>
      </table>
      <p>בחפיסה יש 40 נקודות, כך שביד ממוצעת יש 10.</p>
      <p>יעדים שימושיים לנקודות <strong>המשותפות</strong> שלכם ושל השותף:</p>
      <table class="tbl">
        <tr><th>נקודות משותפות</th><th>בדרך כלל אפשר לבצע</th></tr>
        <tr><td>פחות מ-25</td><td>חוזה חלקי</td></tr>
        <tr><td>25-26</td><td>משחק מלא: 3NT, ${B('4H')} או ${B('4S')}</td></tr>
        <tr><td>28-29</td><td>משחק מלא בסדרת מיינור: ${B('5C')} או ${B('5D')}</td></tr>
        <tr><td>33</td><td>סלאם קטן (12 לקיחות)</td></tr>
        <tr><td>37</td><td>סלאם גדול (כל 13 הלקיחות)</td></tr>
      </table>
      <p>גם <strong>מבנה</strong> היד חשוב. ליד <strong>מאוזנת</strong> אין חוסר, אין סינגלטון, ויש לכל היותר דאבלטון אחד:
      4-3-3-3, 4-4-3-2 או 5-3-3-2. ידיים כאלה מתאימות למשחק ללא שליט.</p>
      <p>יד עם חוסר, סינגלטון או שני דאבלטונים היא <strong>לא מאוזנת</strong>. כמה דוגמאות:</p>
      <div class="shape-examples"></div>`,
    tryIt: 'hcp',
  },
  {
    title: 'פתיחת המכרז',
    body: `
      <p>ההכרזה הראשונה היא <strong>הכרזת הפתיחה</strong>. האפליקציה מלמדת גרסה פשוטה של <em>השיטה האמריקאית הסטנדרטית</em>. פתחו ב<strong>סדרה הארוכה ביותר</strong> שלכם, אבל סדרת מייגור (${H} או ${S}) דורשת לפחות <strong>5 קלפים</strong>.</p>
      <p>מכיוון שמייגור דורש 5 קלפים, לעתים קרובות תחזיקו יד שהסדרה הארוכה ביותר בה היא מייגור של 4 קלפים (שבו אי אפשר לפתוח), או יד מאוזנת. אז פותחים ב<strong>מיינור</strong> (${C} או ${D}), גם אם יש בו רק 3 קלפים.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 המטרות של המכרז</summary>
        <div class="why-body">
          <p><strong>להעביר מידע.</strong> אתם והשותף לא רואים את הקלפים זה של זה, ולכן כל הכרזה מספרת לשותף משהו על היד שלכם.
          יחד אתם מגלים את הכוח המשותף של שתי הידיים, ובעזרתו בוחרים את החוזה הסופי.</p>
          <p><strong>להחליט בין משחק מלא לחוזה חלקי.</strong> הכרזה וביצוע של משחק מלא מזכים בבונוס גדול בהרבה, ולכן נסו להכריז משחק מלא כשיש לכם מספיק כוח.
          אחרת הסתפקו בחוזה חלקי, ועצרו ברמה הנמוכה ביותר שאפשר: כל חוזה חלקי מזכה באותו בונוס, ולכן הכרזה גבוהה יותר רק מוסיפה סיכון.</p>
          <p><strong>לבחור בין שליט לבין ללא שליט.</strong> כדי לשחק עם סדרת שליט, לצד שלכם צריכים להיות רוב קלפי השליט, יותר מאשר ליריבים.
          תמיד יש לכם לפחות סדרה אחת עם 7 קלפים ביחד, אבל בדרך כלל רוצים <strong>התאמה של 8 קלפים לפחות</strong> לפני שבוחרים בה כשליט.</p>
          <p>לכן פתיחה בסדרת מייגור דורשת 5 קלפים: אם לשותף יש בה 3 קלפים, כבר בתחילת המכרז ידוע שיש התאמה של 8 קלפים.</p>
        </div>
      </details>
      <p>לחצו על סוג יד כדי לראות דוגמה:</p>
      <table class="tbl">
        <tr><th>היד שלכם</th><th>פתיחה</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pass">פחות מ-12 נק' (ואין סדרה ארוכה)</button></td><td>פאס</td></tr>
        <tr class="tbl-section"><th colspan="2">פתיחות בונות: 12 נק' ומעלה, מתארות את היד</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="nt1">15-17 נק', מאוזנת (גם עם סדרת מייגור של 5 קלפים)</button></td><td>1NT <button class="btn secondary balanced-btn" type="button" data-balanced>כל הטווחים של יד מאוזנת</button></td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="nt2">20-22 נק', מאוזנת</button></td><td>2NT</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="major">12-22 נק' עם סדרת מייגור של 5 קלפים ומעלה</button></td><td>${B('1H')} או ${B('1S')} (סדרת המייגור הארוכה יותר; ספייד עם ${ltr(`5${S}-5${H}`)})</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="minor">12-22 נק', בלי סדרת מייגור של 5</button></td><td>${B('1C')} או ${B('1D')} (סדרת המיינור הארוכה יותר; ${B('1C')} עם ${ltr(`3${C}-3${D}`)}, ${B('1D')} עם ${ltr(`4${D}-4${C}`)})</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="c2">23 נק' ומעלה, כל חלוקה</button></td><td>${B('2C')} (חזקה ומלאכותית) <button class="btn secondary balanced-btn" type="button" data-strong2c>איך זה עובד</button></td></tr>
        <tr class="tbl-section obstructive"><th colspan="2">פתיחות חוסמות: 5-10 נק' וסדרה ארוכה, לוקחות ליריבים את מרחב ההכרזה</th></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="weak2">5-10 נק' עם סדרה טובה של 6 קלפים ב-${D}, ${H} או ${S}</button></td><td>הכרזת שתיים חלשה: ${B('2D')}, ${B('2H')} או ${B('2S')}</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pre3">5-10 נק' עם סדרה טובה של 7 קלפים</button></td><td>הכרזת חסימה ברמת 3</td></tr>
        <tr><td><button class="finesse-link" type="button" data-opening="pre4">5-10 נק' עם סדרה טובה של 8 קלפים</button></td><td>הכרזת חסימה ברמת 4</td></tr>
      </table>
      <p><strong>סדרה טובה</strong> להכרזת שתיים חלשה או להכרזת חסימה כוללת שניים מארבעת ההונורים העליונים (A, K, Q, J). עם סדרה חלשה יותר, פאס.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 למה לפתוח בהכרזת חסימה?</summary>
        <div class="why-body">
          <p><strong>היא לוקחת ליריבים את מרחב ההכרזה.</strong> עם כל כך מעט קלפים גבוהים, כנראה שרוב הכוח אצל היריבים.
          אחרי ${B('2S')}, ${B('3H')} או ${B('4S')} שלכם הם חייבים להתחיל ברמה גבוהה, עם פחות מקום למצוא את ההתאמה והרמה הנכונות, ולכן הם טועים לעתים קרובות.</p>
          <p><strong>היא מתארת את היד בהכרזה אחת.</strong> השותף יודע שיש לכם יד חלשה וסדרה ארוכה וטובה, ולכן הוא יכול להעריך את החוזה הנכון,
          לתמוך בכם כדי לחסום עוד יותר, או לעבור.</p>
          <p><strong>הסיכון קטן.</strong> סדרה ארוכה לוקחת לקיחות גם עם מעט קלפים גבוהים. גם אם נופלים, זה עולה לעתים קרובות פחות מהמשחק המלא
          שהיריבים יכלו לבצע.</p>
          <p><strong>היא עוזרת לשותף בהגנה.</strong> אם היריבים זוכים במכרז, השותף יודע איזו סדרה טובה להוביל.</p>
          <p><strong>ככל שהסדרה ארוכה יותר, עולים גבוה יותר:</strong> שישה קלפים פותחים ברמת 2, שבעה ברמת 3, שמונה ברמת 4.
          היו זהירים יותר כשאתם פגיעים, כי נפילה עולה יותר.</p>
        </div>
      </details>
      <p><strong>סדרות המייגור</strong> הן הארט וספייד; <strong>סדרות המיינור</strong> הן קלאב ודיאמונד.</p>
      <p><strong>חוק ה-20:</strong> עם 10-11 נק', חברו את הנקודות למספר הקלפים בשתי הסדרות הארוכות שלכם.
      אם הסכום 20 או יותר, פתחו בכל זאת ברמת 1.</p>`,
    tryIt: 'opening',
  },
  {
    title: 'תשובה לשותף',
    body: `
      <p>כשהשותף פותח באחת בסדרה, ההנחיות הפשוטות האלה יעזרו לכם להתחיל:</p>
      <ul>
        <li><button class="finesse-link" type="button" data-response="pass">0-5 נק'</button>: פאס.</li>
        <li><strong>6 נק' ומעלה:</strong> השיבו. השותף עדיין עשוי להכריז פאס, ולכן עם יותר כוח ממשיכים להכריז.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 מתי להמשיך להכריז</summary>
        <div class="why-body">
          <p>כל הכרזה אומרת לשותף אם מותר לו להכריז פאס. יש שלושה סוגים:</p>
          <ul>
            <li><strong>מחייבת</strong>: השותף חייב להכריז שוב. ליד עדיין אין גבול עליון, ולכן משחק מלא עדיין אפשרי.</li>
            <li><strong>הכרזה מוגבלת</strong>: מראה טווח צר של נקודות. השותף מחבר ומחליט: פאס כשמשחק מלא לא בהישג יד, הזמנה, או משחק מלא.</li>
            <li><strong>הכרזת עצירה</strong>: "עוצרים כאן". השותף מכריז פאס.</li>
          </ul>
          <p>התשובה שלכם לפתיחה של השותף:</p>
          <table class="tbl">
            <tr><th>התשובה שלכם</th><th>סוג</th><th>מותר לפותח פאס?</th></tr>
            <tr><td>סדרה חדשה ברמת 1 (<bdi dir="ltr">${B('1D')} – ${B('1S')}</bdi>)</td><td>מחייבת: 6 נק' ומעלה, בלי גבול עליון</td><td>לא</td></tr>
            <tr><td>סדרה חדשה ברמת 2 (<bdi dir="ltr">${B('1S')} – ${B('2C')}</bdi>)</td><td>מחייבת: 11 נק' ומעלה</td><td>לא</td></tr>
            <tr><td>2NT אחרי פתיחה בסדרת מייגור (ג'ייקובי)</td><td>מחייבת עד משחק מלא</td><td>לא</td></tr>
            <tr><td>1NT, או תמיכה פשוטה (<bdi dir="ltr">${B('1H')} – ${B('2H')}</bdi>)</td><td>מוגבלת: 6-10</td><td>כן, עם מינימום</td></tr>
            <tr><td>2NT אחרי פתיחה בסדרת מיינור, או תמיכה בקפיצה (<bdi dir="ltr">${B('1H')} – ${B('3H')}</bdi>)</td><td>מוגבלת: 11-12, הזמנה למשחק מלא</td><td>כן, עם מינימום</td></tr>
            <tr><td>3NT, או 4 בסדרת המייגור של השותף</td><td>עצירה: המשחק המלא כבר הוכרז</td><td>כן, ובדרך כלל מכריז פאס</td></tr>
          </table>
          <p><strong>למה סדרה חדשה מחייבת:</strong> ${B('1S')} יכול להיות 6 נק' או 18. הפותח לא יודע אם יש לכם משחק מלא, ולכן הוא חייב להכריז שוב כדי לתת לכם להראות עוד.
          בגלל זה עם 13 נקודות ומעלה אפשר להכריז קודם סדרה חדשה בלי לקפוץ: השותף לא יכריז פאס, ובתור הבא תקפצו למשחק מלא.</p>
          <p><strong>למה אחרי הכרזה מוגבלת הפותח מחליט:</strong> אחרי 1NT או תמיכה, הפותח יודע את הכוח שלכם בטווח של כמה נקודות, ומחבר אותו לנקודות שלו.
          אם אין סיכוי ל-25 במשותף, הוא מכריז פאס או עוצר בסדרה הטובה ביותר ברמה הנמוכה ביותר.</p>
        </div>
      </details>
      <p>עם 6 נק' ומעלה, בחרו את <strong>הראשונה</strong> מבין האפשרויות הבאות שמתאימה ליד. לחצו על סוג יד כדי לראות דוגמה:</p>
      <table class="tbl">
        <tr><th>היד שלכם</th><th>תשובה</th></tr>
        <tr><td><button class="finesse-link" type="button" data-response="mraise">3 קלפים ומעלה בסדרת המייגור של השותף</button></td><td>תמכו בסדרת המייגור של השותף: ראו <button class="finesse-link" type="button" data-jump="support-major"><em>תמיכה בסדרת המייגור של השותף</em></button> בהמשך. פתיחה בסדרת מייגור מבטיחה 5 קלפים ומעלה, ולכן 3 קלפים מספיקים להתאמה של 8 קלפים.</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="new1">סדרה של 4 קלפים ומעלה שאפשר להכריז ברמת 1</button></td><td>הכריזו אותה (סדרות מייגור לפני דיאמונד; הארט קודם עם 4-4 בסדרות המייגור)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="minraise">תמיכה בסדרת המיינור של השותף (4 ומעלה ב-${D} או 5 ומעלה ב-${C})</button></td><td>תמיכה: ל-2 עם 6-10 נקודות תמיכה, ל-3 עם 11-12 וחמישה קלפים (עם ארבעה בלבד, 2NT)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt1">6-10 נק', אף אחד מאלה</button></td><td>1NT</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="two">11 נק' ומעלה, סדרה נמוכה יותר של 4 קלפים ומעלה (5 ומעלה ב-${H})</button></td><td>סדרה חדשה ברמת 2</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt2">11-12 נק', אף אחד מאלה</button></td><td>2NT, הזמנה למשחק מלא</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="nt3">13-15 נק', אף אחד מאלה</button></td><td>3NT, הכרזת משחק מלא</td></tr>
        <tr><td><button class="finesse-link" type="button" data-response="ntopen">השותף פתח 1NT (15-17)</button></td><td class="nt-respond">
          <p><strong>תשובות בסיסיות:</strong> 0-7 נק': פאס. 8-9: 2NT, הזמנה למשחק מלא. 10-15: 3NT.</p>
          <p><strong>מוסכמה:</strong> עם 8 נק' ומעלה וסדרת מייגור של 4 קלפים, הכריזו ${B('2C')} (<em>סטיימן</em>), כדי לבקש מהשותף להכריז סדרת מייגור של 4 קלפים.</p>
          ${WHY_STAYMAN}
          <p><strong>מוסכמה מתקדמת:</strong> עם סדרת מייגור של 5 קלפים ומעלה, בכל כוח, הכריזו את הסדרה שמתחתיה, <em>טרנספר</em>: ${B('2D')} עם הארט, ${B('2H')} עם ספייד. השותף חייב להכריז את הסדרה שלכם.</p>
          ${WHY_TRANSFERS}
          <p>כשמתאימה יותר מאפשרות אחת, טרנספר קודם, ואחריו סטיימן.</p></td></tr>
      </table>
      <h3 id="support-major">${S}${H} תמיכה בסדרת המייגור של השותף</h3>
      <table class="tbl support-table">
        <tr><th>הכרזה</th><th>כוח</th><th>היד</th></tr>
        <tr><td>${B('2S')} / ${B('2H')}</td><td>6-10 נקודות תמיכה</td><td><ul><li><strong>תמיכה פשוטה</strong></li><li>3 שליטים ומעלה</li></ul></td></tr>
        <tr><td>${B('3S')} / ${B('3H')}</td><td>11-12 נקודות תמיכה</td><td><ul><li><strong>תמיכה בקפיצה</strong>: הזמנה למשחק מלא</li><li>3 שליטים ומעלה</li></ul></td></tr>
        <tr><td>${B('4S')} / ${B('4H')}</td><td>פחות מ-10 נק'</td><td><ul><li><strong>הכרזת חסימה</strong></li><li>5 שליטים ומעלה</li><li>סינגלטון או חוסר</li></ul></td></tr>
        <tr><td>סדרה חדשה</td><td>13 נקודות ומעלה</td><td><ul><li><strong>תמיכה מאוחרת למשחק מלא</strong></li><li>3 שליטים</li><li>הכריזו קודם סדרה חדשה, ובתור הבא קפצו למשחק מלא</li></ul></td></tr>
        <tr><td>2NT</td><td>13 נקודות ומעלה</td><td><ul><li><strong>ג'ייקובי 2NT</strong> (ראו מוסכמות)</li><li>4 שליטים ומעלה</li><li>מחייב עד משחק מלא</li></ul></td></tr>
      </table>
      <p><strong>נקודות תמיכה.</strong> כשיש לכם תמיכה בסדרה של השותף, גם הסדרות הקצרות שלכם עוזרות: כדומם אפשר לחתוך בהן את המפסידים של הכרוז. לכן הוסיפו לנקודות <strong>נקודה אחת על דאבלטון, 2 על סינגלטון ו-3 על חוסר</strong>. לדוגמה, אחרי 1${S} של השותף, יד עם 4 ספייד, 8 נק' וסינגלטון שווה 10 נקודות תמיכה: תמכו ב-2${S}. כך גם בכל יד שתומכת בשותף, כולל הפותח שתומך בסדרה של המשיב. רק היד עם השליטים הקצרים יותר סופרת את הסדרות הקצרות שלה. היד עם השליטים הארוכים יותר, זו שהשותף תמך בה, סופרת במקום זאת <strong>נקודות אורך</strong>: נקודה על כל קלף מעבר לארבעה בכל סדרה, בשליט או בסדרה צדדית ארוכה (1 על חמישה, 2 על שישה וכן הלאה).</p>
      <p>מטרת המכרז היא למצוא <strong>התאמה של 8 קלפים</strong> (או להתייצב בללא שליט) ואת הרמה הנכונה לכוח המשותף.
      עם 13 נק' ומעלה יש לכם מספיק למשחק מלא מול הכרזת פתיחה. ידיים כאלה משתמשות בהכרזות מתקדמות יותר, ולכן הן לא כלולות בתרגול.</p>`,
    tryIt: 'responding',
  },
  {
    title: 'ההכרזה השנייה של הפותח',
    body: `
      <p>הכרזת הפתיחה מכסה טווח רחב (12-22 נק'). ההכרזה השנייה, <strong>ההכרזה החוזרת</strong>, מספרת לשותף באיזה חלק של הטווח אתם נמצאים:</p>
      <table class="tbl">
        <tr><th>מינימום</th><th>בינוני</th><th>מקסימום</th></tr>
        <tr><td>12-14 נק'</td><td>15-17 נק'</td><td>18-22 נק'</td></tr>
      </table>
      <details class="why-more">
        <summary class="btn secondary">💡 מתי להמשיך להכריז</summary>
        <div class="why-body">
          <p>כל הכרזה אומרת לשותף אם מותר לו להכריז פאס. יש שלושה סוגים:</p>
          <ul>
            <li><strong>מחייבת</strong>: השותף חייב להכריז שוב. ליד עדיין אין גבול עליון, ולכן משחק מלא עדיין אפשרי.</li>
            <li><strong>הכרזה מוגבלת</strong>: מראה טווח צר של נקודות. השותף מחבר ומחליט: פאס כשמשחק מלא לא בהישג יד, הזמנה, או משחק מלא.</li>
            <li><strong>הכרזת עצירה</strong>: "עוצרים כאן". השותף מכריז פאס.</li>
          </ul>
          <p>לכן קודם הסתכלו על התשובה של השותף: האם היא מחייבת, או שהשותף הגביל את היד שלו?</p>
          <p><strong>השותף הכריז סדרה חדשה: חובה להכריז שוב.</strong> היד של השותף לא מוגבלת (ב-<bdi dir="ltr">${B('1D')} – ${B('1S')}</bdi> יכולות להיות 6 נק' או 18), ולכן ייתכן משחק מלא גם כשיש לכם מינימום.
          אל תכריזו פאס. ההכרזה החוזרת שלכם מספרת לשותף באיזה חלק של הטווח אתם, והשותף מחליט.</p>
          <p><strong>השותף הכריז הכרזה מוגבלת</strong> (תמיכה, 1NT או 2NT): הכוח של השותף ידוע בטווח של כמה נקודות, ולכן <strong>אתם</strong> מחליטים. חברו את הנקודות שלכם לטווח של השותף:</p>
          <table class="tbl">
            <tr><th>נקודות משותפות</th><th>מה עושים</th></tr>
            <tr><td>פחות מ-25 גם אם לשותף יש מקסימום</td><td><strong>עצירה</strong>: פאס, או מעבר לסדרה טובה יותר ברמה הנמוכה ביותר</td></tr>
            <tr><td>25 רק אם השותף בראש הטווח</td><td><strong>הזמנה</strong>: תמיכה נוספת, או 2NT</td></tr>
            <tr><td>25 ומעלה גם אם לשותף יש מינימום</td><td><strong>משחק מלא</strong></td></tr>
          </table>
          <p>לדוגמה, אחרי <bdi dir="ltr">${B('1H')} – ${B('2H')}</bdi> (6-10): עם 13 נק' יש לכם יחד 23 לכל היותר, ולכן פאס. עם 16 יש לכם 22-26, ולכן הזמינו ב-${B('3H')}. עם 19 יש לכם לפחות 25, ולכן הכריזו ${B('4H')}.</p>
          <p><strong>גם ההכרזה החוזרת שלכם יכולה להיות מחייבת.</strong> קפיצה בסדרה חדשה (18 ומעלה) מחייבת עד משחק מלא, וריברס (16 ומעלה) מחייב לסיבוב אחד.
          הכרזה חוזרת של 1NT, חזרה על הסדרה שלכם או סדרה חדשה נמוכה יותר ברמת 2 לא מחייבות, והשותף רשאי להכריז עליהן פאס.</p>
        </div>
      </details>
      <p><strong>כשהשותף תומך בסדרה שלכם</strong>, כבר יש התאמה. נשאר להחליט רק על הרמה:</p>
      <table class="tbl">
        <tr><th>ההכרזה של השותף</th><th>מינימום</th><th>בינוני</th><th>מקסימום</th></tr>
        <tr><td>תמיכה פשוטה (6-10)</td><td>פאס</td><td>תמיכה נוספת כהזמנה</td><td>משחק מלא</td></tr>
        <tr><td>תמיכה בקפיצה (11-12)</td><td>פאס עם 12-13, משחק מלא עם 14</td><td>משחק מלא</td><td>משחק מלא</td></tr>
      </table>
      <p>משחק מלא בסדרת מייגור הוא ${B('4H')} או ${B('4S')}. עם התאמה בסדרת מיינור, 3NT בדרך כלל קל יותר מ-${B('5C')} או ${B('5D')}.</p>
      <p><strong>כשהשותף מכריז סדרה חדשה ברמת 1</strong>, חובה להכריז שוב. בחרו את הראשונה שמתאימה:</p>
      <ol>
        <li>תמיכה של 4 קלפים בסדרת המייגור של השותף: תמיכה ברמת 2 (מינימום), 3 (בינוני) או 4 (מקסימום).</li>
        <li>סדרת מייגור של 4 קלפים שעדיין אפשר להכריז ברמת 1: הכריזו אותה. למשל <bdi dir="ltr">${B('1D')} – ${B('1H')} – <strong>${B('1S')}</strong></bdi>.</li>
        <li>מאוזנת: 1NT עם 12-14, קפיצה ל-2NT עם 18-19.</li>
        <li>אחרת, השתמשו בכללים לידיים לא מאוזנות שלמטה.</li>
      </ol>
      <p><strong>כשהשותף משיב 1NT</strong> (6-10, בלי התאמה, לא מחייב): עם מינימום מאוזן, פאס. עם 18-19 מאוזן, הכריזו 2NT. אחרת, השתמשו בכללים לידיים לא מאוזנות, אבל אל תחזרו על סדרה של 5 קלפים: חזרה מבטיחה שישה. עם מינימום, סדרה של 5 ובלי סדרה שנייה נמוכה יותר (סדרה גבוהה יותר תהיה ריברס), הכריזו פאס על 1NT.</p>
      <p><strong>כשהשותף מכריז סדרה חדשה ברמת 2</strong> (<em>שתיים על אחת</em>, כמו <bdi dir="ltr">${B('1S')} – ${B('2C')}</bdi>), לשותף יש 11 נק' ומעלה וחובה להכריז שוב. תמכו בהארט של השותף עם 3 (או בסדרת מיינור עם 4, ביד לא מאוזנת). ביד מאוזנת, <strong>2NT מראה 12-14</strong> ו-<strong>3NT מראה 18-19</strong>. אחרת, השתמשו בכללים לידיים לא מאוזנות; סדרה חדשה שדורשת את רמת 3 מראה 15 ומעלה.</p>
      <p><strong>ידיים לא מאוזנות:</strong></p>
      <ul>
        <li>עם <strong>סדרה של 6 קלפים</strong>, הכריזו אותה שוב: ברמת 2 עם מינימום (12-15), או בקפיצה לרמת 3 עם 16-17. ספרו נקודה נוספת על כל קלף מעבר לארבעה. עם 18 ומעלה, הכריזו משחק מלא בסדרת מייגור, או 3NT, או קפיצה בסדרה שנייה.</li>
        <li>עם <strong>סדרה שנייה נמוכה יותר</strong> (4 קלפים ומעלה), הכריזו אותה ברמת 2. זה מראה 5 קלפים ומעלה בסדרה הראשונה ו-4 ומעלה בשנייה. עם 5-5 בשתי הסדרות, הכריזו שוב את הסדרה השנייה בתור הבא שלכם כדי להראות את הקלף החמישי. עם 18 ומעלה, קפצו בה: <em>קפיצה בסדרה חדשה</em> (ג'אמפ שיפט), שמחייבת עד משחק מלא.</li>
        <li>הכרזה של <strong>סדרה שנייה גבוהה יותר</strong> ברמת 2, כמו <bdi dir="ltr">${B('1D')} – ${B('1S')} – ${B('2H')}</bdi>, נקראת <em>ריברס</em>. היא דורשת 16 נק' ומעלה.</li>
        <li>אם אף אחד מאלה לא מתאים, הכריזו שוב את הסדרה שלכם ברמת 2.</li>
      </ul>
      <p>התרגול מכסה חמש תשובות: תמיכה פשוטה, תמיכה בקפיצה, סדרה חדשה ברמת 1, 1NT וסדרה חדשה ברמת 2.</p>`,
    tryIt: 'rebid',
  },
  {
    title: 'ההכרזה השנייה של המשיב',
    body: `
      <p>אחרי ההכרזה החוזרת של השותף, בדרך כלל אתם יודעים מספיק כדי לקבוע את החוזה, או לפחות לומר כמה אתם חזקים:</p>
      <table class="tbl">
        <tr><th>מינימום</th><th>הזמנה</th><th>ערכי משחק מלא</th></tr>
        <tr><td>6-10 נק'</td><td>11-12 נק'</td><td>13 נק' ומעלה</td></tr>
      </table>
      <p>חברו את הנקודות שלכם למה שהשותף הראה. עם <strong>25 ומעלה</strong> במשותף, הכריזו משחק מלא. אם המשחק המלא תלוי בכך שהשותף בראש הטווח שלו, הזמינו. אחרת, עצרו.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 מתי להמשיך להכריז</summary>
        <div class="why-body">
          <p>כל הכרזה אומרת לשותף אם מותר לו להכריז פאס. יש שלושה סוגים:</p>
          <ul>
            <li><strong>מחייבת</strong>: השותף חייב להכריז שוב. ליד עדיין אין גבול עליון, ולכן משחק מלא עדיין אפשרי.</li>
            <li><strong>הכרזה מוגבלת</strong>: מראה טווח צר של נקודות. השותף מחבר ומחליט: פאס כשמשחק מלא לא בהישג יד, הזמנה, או משחק מלא.</li>
            <li><strong>הכרזת עצירה</strong>: "עוצרים כאן". השותף מכריז פאס.</li>
          </ul>
          <p>ההכרזה החוזרת של הפותח בדרך כלל הגבילה את היד שלו: 1NT מראה 12-14, חזרה על הסדרה או תמיכה פשוטה מראות מינימום, ו-2NT מראה 18-19.
          עכשיו אתם יודעים את הכוח של שתי הידיים, ולכן <strong>אתם</strong> קובעים את החוזה:</p>
          <table class="tbl">
            <tr><th>נקודות משותפות</th><th>מה עושים</th></tr>
            <tr><td>משחק מלא לא בהישג יד</td><td><strong>עצירה</strong> ברמה הנמוכה ביותר: פאס, העדפה לסדרה הראשונה של הפותח, או הסדרה שלכם של 6 קלפים ברמת 2. הפותח בדרך כלל מכריז פאס.</td></tr>
            <tr><td>משחק מלא תלוי בתוספת של הפותח</td><td><strong>הזמנה</strong>: 2NT, או תמיכה ברמת 3. הפותח מכריז פאס עם מינימום ומשחק מלא עם מקסימום.</td></tr>
            <tr><td>25 נק' ומעלה</td><td><strong>משחק מלא</strong>: הכריזו אותו בעצמכם.</td></tr>
          </table>
          <p><strong>העדפה היא הכרזת עצירה.</strong> <bdi dir="ltr">${B('1S')} – 1NT – ${B('2H')} – ${B('2S')}</bdi> רק אומר איזו סדרה אתם מעדיפים. היא לא מראה כוח נוסף, והפותח בדרך כלל מכריז פאס.</p>
          <p><strong>כשההכרזה החוזרת של הפותח מחייבת, אסור לכם להכריז פאס</strong>, גם עם 6 נק' בלבד:</p>
          <ul>
            <li><em>ריברס</em> (<bdi dir="ltr">${B('1D')} – ${B('1S')} – ${B('2H')}</bdi>, 16 ומעלה): מחייב לסיבוב אחד. עם מינימום, חזרו על סדרה של 5 קלפים או תנו העדפה.</li>
            <li><em>קפיצה בסדרה חדשה</em> (<bdi dir="ltr">${B('1H')} – ${B('1S')} – ${B('3C')}</bdi>, 18 ומעלה): מחייבת עד משחק מלא. המשיכו להכריז עד שמגיעים למשחק מלא.</li>
          </ul>
          <p>סדרה חדשה נמוכה יותר של הפותח בלי קפיצה (<bdi dir="ltr">${B('1H')} – ${B('1S')} – ${B('2C')}</bdi>) לא מחייבת: הכריזו פאס כשהסדרה הזו יוצרת התאמה ארוכה יותר, ואחרת תנו העדפה.</p>
        </div>
      </details>
      <p><strong>כשהשותף מזמין למשחק מלא</strong> (למשל <bdi dir="ltr">${B('1H')} – ${B('2H')} – ${B('3H')}</bdi>, או <bdi dir="ltr">${B('1C')} – ${B('1S')} – ${B('3S')}</bdi>):</p>
      <ul>
        <li>קבלו את ההזמנה עם ראש הטווח שלכם (9-10 אחרי תשובה של 6-10) בהכרזת משחק מלא.</li>
        <li>דחו אותה עם תחתית הטווח (6-8 נק') בפאס.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 דוגמאות</summary>
        <div class="why-body">
          <p>ההזמנה של השותף שואלת אתכם שאלה: "יש לך מינימום או יותר?" עם מינימום, הכריזו פאס. עם יותר ממינימום, קבלו את ההזמנה והכריזו משחק מלא.</p>
          <table class="tbl">
            <tr><th>המכרז</th><th>השותף מראה</th><th>היד שלכם</th><th>אתם מכריזים</th></tr>
            <tr><td rowspan="2" class="nowrap"><bdi dir="ltr">${B('1H')} – ${B('2H')} – ${B('3H')}</bdi></td><td rowspan="2">פתיחה בינונית (15-17 נק'), הזמנה למשחק מלא</td><td>6-8 נק' (מינימום)</td><td>פאס</td></tr>
            <tr><td>9 נק' ומעלה</td><td>${B('4H')}</td></tr>
            <tr><td rowspan="2" class="nowrap"><bdi dir="ltr">${B('1C')} – ${B('1S')} – ${B('3S')}</bdi></td><td rowspan="2">תמיכה של 4 קלפים בספייד ופתיחה בינונית (15-17 נק'), הזמנה למשחק מלא</td><td>6-8 נק' (מינימום)</td><td>פאס</td></tr>
            <tr><td>9 נק' ומעלה</td><td>${B('4S')}</td></tr>
          </table>
        </div>
      </details>
      <p><strong>כשהשותף מראה מינימום</strong> (הכרזה חוזרת של 1NT, תמיכה פשוטה, או חזרה על הסדרה שלו ברמת 2):</p>
      <ul>
        <li>עם 6-10, פאס, או עצירה ברמת 2 בסדרה של 6 קלפים משלכם.</li>
        <li>אחרי הכרזה חוזרת של 1NT, עם 6-10 ויד לא מאוזנת עם סדרה שנייה נמוכה יותר (5-4 ומעלה), הכריזו אותה ברמת 2, כמו <bdi dir="ltr">${B('1D')} – ${B('1S')} – 1NT – <strong>${B('2C')}</strong></bdi>. ההכרזה לא מחייבת: השותף מכריז פאס או חוזר לסדרה הראשונה שלכם.</li>
        <li>עם 11-12, הזמינו: תמיכה ברמת 3 עם התאמה, או 2NT.</li>
        <li>עם 13 ומעלה, הכריזו משחק מלא: בסדרה שבה יש לכם התאמה של 8 קלפים, אם יש, ואחרת 3NT.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 דוגמאות</summary>
        <div class="why-body">
          <p>השותף הראה מינימום (12-14 נק'). חברו את הנקודות שלכם: עם 6-10 משחק מלא לא בהישג יד, ולכן עצרו נמוך; עם 11-12, הזמינו; עם 13 ומעלה, הכריזו משחק מלא.</p>
          <table class="tbl">
            <tr><th>המכרז</th><th>השותף מראה</th><th>היד שלכם</th><th>אתם מכריזים</th></tr>
            <tr><td rowspan="8" class="nowrap"><bdi dir="ltr">${B('1C')} – ${B('1S')} – 1NT</bdi></td><td rowspan="8">מינימום מאוזן (12-14 נק')</td><td>6-10 נק'</td><td>פאס</td></tr>
            <tr><td>11-12 נק'</td><td>2NT, הזמנה למשחק מלא</td></tr>
            <tr><td>13 נק' ומעלה</td><td>3NT</td></tr>
            <tr><td>6-10 נק' ו-6 ספייד</td><td>${B('2S')}</td></tr>
            <tr><td>11-12 נק' ו-6 ספייד</td><td>${B('3S')}, הזמנה למשחק מלא</td></tr>
            <tr><td>13 נק' ומעלה ו-6 ספייד</td><td>${B('4S')}</td></tr>
            <tr><td>6-10 נק', סדרה שנייה: 5 ספייד ו-4 הארט</td><td>${B('2H')}</td></tr>
            <tr><td>11-12 נק', סדרה שנייה: 5 ספייד ו-4 הארט</td><td>${B('3H')}</td></tr>
            <tr><td rowspan="3" class="nowrap"><bdi dir="ltr">${B('1C')} – ${B('1S')} – ${B('2S')}</bdi></td><td rowspan="3">תמיכה של 4 קלפים בספייד ומינימום (12-14 נק')</td><td>6-10 נק'</td><td>פאס</td></tr>
            <tr><td>11-12 נק'</td><td>${B('3S')}, הזמנה למשחק מלא</td></tr>
            <tr><td>13 נק' ומעלה</td><td>${B('4S')}</td></tr>
          </table>
        </div>
      </details>
      <p><strong>כשהשותף מראה סדרה שנייה:</strong></p>
      <ul>
        <li>עם 4 קלפים בסדרת מייגור שהשותף הראה זה עתה, תמכו בה: ברמת 2 עם מינימום, ברמת 3 כהזמנה.</li>
        <li>אחרת, תנו <strong>העדפה</strong> לפי ההתאמות ולא רק לפי האורכים שלכם. בפתיחה בסדרת מייגור יש חמישה קלפים ובסדרה השנייה ארבעה, ולכן עם התאמות שוות חזרו לסדרה הראשונה ברמה הזולה ביותר: עם ${ltr(`2${S}`)} ו-${ltr(`3${H}`)}, <bdi dir="ltr">${B('1S')} – 1NT – ${B('2H')} – <strong>${B('2S')}</strong></bdi> (גם 5-2 וגם 4-3 הן התאמות של 7 קלפים). הכריזו פאס רק כשהסדרה השנייה יוצרת התאמה ארוכה יותר.</li>
        <li>אחרי תשובה של 1NT, הסדרה החדשה של השותף יכולה להיות עם עד 17 נק', ולכן עם 8-10 המשיכו את המכרז: תמכו ברמת 3 עם 4 קלפים, ואחרת הכריזו 2NT כהזמנה.</li>
        <li>העדפה לא מראה כוח נוסף. עם 11-12, תמכו או הכריזו 2NT כדי להזמין.</li>
        <li>עם 13 ומעלה, הכריזו משחק מלא: 4 בסדרת מייגור עם התאמה של 8 קלפים, ואחרת 3NT.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 דוגמאות</summary>
        <div class="why-body">
          <p>סדרה שנייה בלי קפיצה יכולה להיות עם עד 17 נק', ולכן הכריזו עליה פאס רק עם 6-7 נק'. עם יותר, המשיכו להכריז: תמכו, תנו העדפה, או הזמינו.</p>
          <table class="tbl">
            <tr><th>המכרז</th><th>השותף מראה</th><th>היד שלכם</th><th>אתם מכריזים</th></tr>
            <tr><td rowspan="3" class="nowrap"><bdi dir="ltr">${B('1C')} – ${B('1H')} – ${B('1S')}</bdi></td><td rowspan="3">4 ספייד ו-3 קלאב ומעלה (פתח בסדרת המיינור הטובה יותר)</td><td>6-10 נק' ו-4 ספייד</td><td>${B('2S')}</td></tr>
            <tr><td>11-12 נק' ו-4 ספייד</td><td>${B('3S')}, הזמנה למשחק מלא</td></tr>
            <tr><td>13 נק' ומעלה ו-4 ספייד</td><td>${B('4S')}</td></tr>
            <tr><td rowspan="6" class="nowrap"><bdi dir="ltr">${B('1D')} – ${B('1H')} – ${B('2C')}</bdi></td><td rowspan="6">5 דיאמונד ומעלה ו-4 קלאב, עד 17 נק'</td><td>6-7 נק' ו-4 קלאב</td><td>פאס</td></tr>
            <tr><td>8-9 נק' ו-4 קלאב</td><td>${B('3C')}</td></tr>
            <tr><td>6-10 נק', העדפה לדיאמונד (העדיפו דיאמונד גם עם 2 דיאמונד ו-3 קלאב)</td><td>${B('2D')}</td></tr>
            <tr><td>11-12 נק' ו-3 דיאמונד ומעלה</td><td>${B('3D')}, הזמנה למשחק מלא</td></tr>
            <tr><td>11-12 נק'</td><td>2NT, הזמנה למשחק מלא</td></tr>
            <tr><td>13 נק' ומעלה</td><td>3NT</td></tr>
          </table>
        </div>
      </details>
      <p><strong>כשהשותף מראה יד גדולה</strong> (הכרזה חוזרת של 2NT עם 18-19, או קפיצה בסדרה חדשה עם 18 ומעלה), הכריזו משחק מלא: 3NT, או 4 בסדרת מייגור כשיש התאמה.
      <strong>ריברס</strong> (16 ומעלה) מחייב לסיבוב אחד: עם מינימום, חזרו על סדרה של 5 קלפים או תנו העדפה.</p>
      <details class="why-more">
        <summary class="btn secondary">💡 דוגמאות</summary>
        <div class="why-body">
          <p>היד הגדולה של השותף פירושה שמשחק מלא קרוב גם כשיש לכם מינימום. על הכרזה חוזרת של 2NT (18-19 נק') הכריזו פאס רק עם מינימום מוחלט; קפיצה בסדרה חדשה מחייבת עד משחק מלא, וריברס מחייב לסיבוב אחד.</p>
          <table class="tbl">
            <tr><th>המכרז</th><th>השותף מראה</th><th>היד שלכם</th><th>אתם מכריזים</th></tr>
            <tr><td rowspan="2" class="nowrap"><bdi dir="ltr">${B('1S')} – 1NT – 2NT</bdi></td><td rowspan="2">18-19 נק' ויד מאוזנת, כמו קפיצה ל-2NT בהכרזה החוזרת</td><td>6 נק', מינימום מוחלט</td><td>פאס</td></tr>
            <tr><td>7 נק' ומעלה</td><td>המשיכו להכריז: 3NT, או הראו את סדרת המיינור שלכם</td></tr>
            <tr><td rowspan="2" class="nowrap"><bdi dir="ltr">${B('1S')} – 1NT – ${B('3H')}</bdi></td><td rowspan="2">קפיצה בסדרה חדשה: 18 נק' ומעלה עם 5 ספייד ומעלה ו-4 הארט, מחייבת עד משחק מלא</td><td>6 נק' ומעלה ו-4 הארט</td><td>${B('4H')}</td></tr>
            <tr><td>6 נק' ומעלה ופחות מ-4 הארט</td><td>3NT</td></tr>
            <tr><td rowspan="4" class="nowrap"><bdi dir="ltr">${B('1D')} – ${B('1S')} – ${B('2H')}</bdi></td><td rowspan="4">ריברס: 16 נק' ומעלה עם 5 דיאמונד ומעלה ו-4 הארט, מחייב לסיבוב אחד</td><td>6 נק' ומעלה ו-5 ספייד ומעלה</td><td>${B('2S')}</td></tr>
            <tr><td>6-7 נק', בלי תמיכה בדיאמונד או בהארט</td><td>2NT</td></tr>
            <tr><td>6 נק' ומעלה ו-3 דיאמונד ומעלה</td><td>${B('3D')}</td></tr>
            <tr><td>8 נק' ומעלה, בלי תמיכה בהארט או בדיאמונד</td><td>3NT</td></tr>
          </table>
        </div>
      </details>
      <p>התרגול משתמש בידיים של 6-12 נק'. ידיים של 13 ומעלה דורשות לעיתים קרובות כלי הכרזה נוספים, ולכן הן לא כלולות.</p>
      <h3>סדרה רביעית מחייבת</h3>
      <p>אחרי שהוכרזו שלוש סדרות, כמו <bdi dir="ltr">${B('1D')} – ${B('1H')} – ${B('1S')}</bdi>, הכרזה בסדרה הרביעית (כאן ${B('2C')}) היא <strong>סדרה רביעית מחייבת</strong>.
      היא <em>מלאכותית</em>: היא לא אומרת כלום על הקלאב. היא אומרת "יש לי 13 נקודות ומעלה, ולכן אנחנו הולכים למשחק מלא, אבל אני עוד לא יודע איפה", והיא מחייבת עד משחק מלא.</p>
      <p>השתמשו בה כשיש לכם כוח למשחק מלא אבל אתם לא יודעים מה יהיה סוג ההכרזה הסופי: לא נמצאה התאמה של 8 קלפים, ואתם לא יכולים להכריז 3NT בעצמכם כי אין לכם עוצר בסדרה הרביעית.
      הפותח מתאר אז את היד שלו:</p>
      <ul>
        <li>עם עוצר בסדרה הרביעית, הפותח מכריז ללא שליט.</li>
        <li>עם תמיכה של 3 קלפים בסדרת המייגור שלכם, הפותח תומך בה.</li>
        <li>אחרת הפותח חוזר על סדרה ארוכה.</li>
      </ul>
      <details class="why-more">
        <summary class="btn secondary">💡 דוגמאות</summary>
        <div class="why-body">
          <p><strong>1.</strong> <bdi dir="ltr">${B('1D')} – ${B('1H')} – ${B('1S')} – ?</bdi> יש לכם <bdi dir="ltr">${S}K4 ${H}AQJ63 ${D}K52 ${C}762</bdi>: 13 נק', ולכן אתם רוצים משחק מלא. אין התאמה בספייד, לשותף אולי רק ארבעה הארט,
          ואי אפשר להכריז 3NT בלי עוצר בקלאב. הכריזו <strong>${B('2C')}</strong>, סדרה רביעית מחייבת. התשובות של הפותח:</p>
          <table class="tbl">
            <tr><th>הפותח מכריז</th><th>משמעות</th><th>ואז אתם מכריזים</th></tr>
            <tr><td>${B('2H')}</td><td>תמיכה של 3 קלפים בהארט</td><td>${B('4H')}</td></tr>
            <tr><td>2NT</td><td>עוצר בקלאב</td><td>3NT</td></tr>
            <tr><td>${B('2D')} או ${B('3D')}</td><td>דיאמונד ארוך, בלי עוצר בקלאב ובלי תמיכה בהארט</td><td>ממשיכים לחפש: ${B('3D')} או ${B('3H')}, והשותף מכריז 3NT עם עוצר בקלאב</td></tr>
          </table>
          <p><strong>2.</strong> <bdi dir="ltr">${B('1C')} – ${B('1H')} – ${B('1S')} – ?</bdi> יש לכם <bdi dir="ltr">${S}A3 ${H}KQJ65 ${D}764 ${C}K82</bdi>: 13 נק', בלי עוצר בדיאמונד. הכריזו <strong>${B('2D')}</strong>, סדרה רביעית מחייבת.
          השותף מכריז 2NT עם עוצר בדיאמונד (ואתם עולים ל-3NT), או ${B('2H')} עם שלושה הארט (ואתם מכריזים ${B('4H')}).</p>
          <p><strong>3.</strong> <bdi dir="ltr">${B('1D')} – ${B('1S')} – ${B('2C')} – ?</bdi> יש לכם <bdi dir="ltr">${S}AQ752 ${H}843 ${D}A4 ${C}K93</bdi>: 13 נק', וההארט לא שמור. הכריזו <strong>${B('2H')}</strong>, סדרה רביעית מחייבת,
          כדי לשאול את השותף על עוצר בהארט או על שלושה ספייד.</p>
          <p>עם עוצר משלכם בסדרה הרביעית לא צריך את המוסכמה: פשוט הכריזו 3NT (או 2NT עם 11-12, כהזמנה).</p>
        </div>
      </details>`,
    tryIt: 'rrebid',
  },
  {
    title: 'הכרזות התערבות וכפל הוצאה',
    body: `
      <p>כשיריב פותח, הצד שלכם עדיין יכול להתחרות. הכרזה אחרי שהיריבים פתחו נקראת <strong>הכרזת התערבות</strong>.
      היא יכולה לזכות בחוזה, לדחוף את היריבים גבוה מדי, או לומר לשותף באיזו סדרה להוביל.</p>
      <p>כשהיריב מימינכם פותח באחת בסדרה, מצאו את השורה שמתאימה ליד שלכם. לחצו על שורה כדי לראות דוגמאות:</p>
      <table class="tbl">
        <tr><th>היד שלכם</th><th>פעולה</th></tr>
        <tr class="tbl-section"><th colspan="2">הכרזות התערבות בונות: 8 נק' ומעלה, מתחרות על החוזה</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="o1">8-16 נק' וסדרה טובה של 5 קלפים ומעלה שאפשר להכריז ברמת 1</button></td><td>התערבות ברמת 1</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="o2">11-16 נק' וסדרה טובה של 5 קלפים ומעלה ברמת 2</button></td><td>התערבות ברמת 2</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="tox">12 נק' ומעלה, קצר בסדרה שלהם, 3 קלפים ומעלה בכל סדרה אחרת</button></td><td><strong>כפל הוצאה</strong>
          <details class="why-more">
            <summary class="btn secondary">💡 תשובה לכפל הוצאה</summary>
            <div class="why-body">
              <p>הדוגמאות משתמשות במכרז <bdi dir="ltr">${B('1H')} – <bdi>דאבל</bdi> – <bdi>פאס</bdi> – ?</bdi> (הפותח, השותף שלכם, השותף של הפותח). אתם השותף של המכפיל.</p>
              <p><strong>חובה להכריז, גם עם 0 נקודות.</strong> אם תכריזו פאס, הכפל של השותף הופך לכפל עונשין, והיריבים משחקים ${B('1H')} מוכפל.
              לרוב הכוח והשליטים אצלם, ולכן בדרך כלל הם יבצעו את החוזה, לעתים קרובות עם לקיחות עודפות, ויקבלו הרבה נקודות. הכריזו את הסדרה הטובה ביותר שלכם: עדיפות לסדרת מייגור שלא הוכרזה, ואחר כך לסדרה הארוכה ביותר.</p>
              <p><strong>פאס רק עם קלפים טובים מאוד בסדרה של הפותח</strong>, כמו חמישה הארט ומעלה עם הונורים חזקים (K-Q-J-10-x). אז אתם מצפים להפיל את ${B('1H')} המוכפל: <em>פאס עונשין</em>.</p>
              <table class="tbl">
                <tr><th>היד שלכם</th><th>הכרזה</th><th>דוגמה</th></tr>
                <tr><td>0-8 נקודות</td><td>ההכרזה הזולה ביותר בסדרה הטובה ביותר שלכם</td><td>${B('1S')}, ${B('2C')}, ${B('2D')}</td></tr>
                <tr><td>9-11 נקודות</td><td>קפיצה בסדרה הטובה ביותר שלכם, הזמנה למשחק מלא</td><td>${B('2S')}, ${B('3C')}, ${B('3D')}</td></tr>
                <tr><td>12 נקודות ומעלה וסדרת מייגור של 5 קלפים ומעלה</td><td>קפיצה למשחק מלא בסדרת המייגור</td><td>${B('4S')}</td></tr>
                <tr><td>6-10, מאוזנת, עוצר בסדרה של הפותח, בלי סדרת מייגור של 4 שלא הוכרזה</td><td>1NT</td><td>1NT</td></tr>
                <tr><td>11-12, מאוזנת, עוצר בסדרה של הפותח</td><td>2NT, הזמנה למשחק מלא</td><td>2NT</td></tr>
                <tr><td>13-16, מאוזנת, עוצר בסדרה של הפותח</td><td>3NT</td><td>3NT</td></tr>
                <tr><td>12 נקודות ומעלה, בלי ודאות לגבי הסדרה הטובה ביותר</td><td><em>קיו-ביד</em> בסדרה של הפותח: מחייב, ומבקש מהשותף לתאר את היד שלו</td><td>${B('2H')}</td></tr>
                <tr><td>קלפים ארוכים וחזקים בסדרה של הפותח</td><td>פאס (עונשין)</td><td>פאס</td></tr>
              </table>
              <p><strong>כשהשותף של הפותח מכריז</strong> (<bdi dir="ltr">${B('1H')} – <bdi>דאבל</bdi> – ${B('2H')} – ?</bdi>), אתם כבר לא חייבים להכריז: לשותף יש עוד תור. כל הכרזה שלכם עכשיו היא <em>הכרזה חופשית</em> ומבטיחה קצת כוח:</p>
              <table class="tbl">
                <tr><th>היד שלכם</th><th>הכרזה</th></tr>
                <tr><td>0-5 נקודות</td><td>פאס</td></tr>
                <tr><td>6-8 נקודות</td><td>ההכרזה הזולה ביותר בסדרה הטובה ביותר שלכם (הכרזה חופשית)</td></tr>
                <tr><td>9-11 נקודות</td><td>קפיצה בסדרה הטובה ביותר שלכם, הזמנה למשחק מלא</td></tr>
                <tr><td>12 נקודות ומעלה</td><td>קיו-ביד בסדרה שלהם, או משחק מלא</td></tr>
              </table>
            </div>
          </details></td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="nt">15-18 נק', מאוזנת, עם עוצר בסדרה שלהם</button></td><td>1NT
          <details class="why-more">
            <summary class="btn secondary">💡 תשובה להכרזת התערבות של 1NT</summary>
            <div class="why-body">
              <p>הכרזת התערבות של 1NT מראה 15-18 נק' ויד מאוזנת עם עוצר בסדרה של הפותח: כמעט אותה יד כמו פתיחה ב-1NT.
              לכן השיבו <strong>בדיוק כמו לפתיחה ב-1NT</strong>:</p>
              <ul>
                <li><strong>תשובות בסיסיות:</strong> 0-7 נק': פאס. 8-9: 2NT, הזמנה למשחק מלא. 10-15: 3NT.</li>
                <li><strong>סטיימן (${B('2C')}):</strong> עם 8 נק' ומעלה וסדרת מייגור של 4 קלפים.</li>
                <li><strong>טרנספר (${B('2D')}, ${B('2H')}):</strong> עם סדרת מייגור של 5 קלפים ומעלה, בכל כוח.</li>
              </ul>
              <p>להרחבה, ראו את השורה <em>השותף פתח 1NT</em> ב<em>תשובה לשותף</em>, ואת <em>מעל 1NT של השותף</em> ב<em>מוסכמות</em>.</p>
            </div>
          </details></td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="strongx">17 נק' ומעלה, חזקה מדי להתערבות</button></td><td>דאבל, ואחר כך הכריזו את הסדרה שלכם או ללא שליט (<strong>דאבל גדול</strong>) <button class="btn secondary balanced-btn" type="button" data-overcall-balanced>כל הטווחים של יד מאוזנת</button></td></tr>
        <tr class="tbl-section obstructive"><th colspan="2">הכרזות התערבות חוסמות: 6-10 נק' וסדרה ארוכה, לוקחות ליריבים את מרחב ההכרזה</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="wjo">6-10 נק' וסדרה טובה של 6 קלפים (שניים מ-A, K, Q, J)</button></td><td><strong>קפיצת התערבות חלשה</strong> ברמה 2: רמה אחת מעל הנדרש (<bdi dir="ltr">${B('1H')} – ${B('2S')}</bdi>). קפיצה לרמה 3 דורשת שבעה קלפים.</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pre">6-10 נק' וסדרה טובה של 7 קלפים (שניים מ-A, K, Q, J)</button></td><td><strong>הכרזת חסימה</strong> ברמה 3 (<bdi dir="ltr">${B('1C')} – ${B('3H')}</bdi>)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pre4">6-10 נק' וסדרה טובה של 8 קלפים (שניים מ-A, K, Q, J)</button></td><td><strong>הכרזת חסימה</strong> ברמה 4 (<bdi dir="ltr">${B('1C')} – ${B('4H')}</bdi>)</td></tr>
        <tr><td colspan="2">
          <details class="why-more">
            <summary class="btn secondary">💡 למה להתערב בהכרזת חסימה?</summary>
            <div class="why-body">
              <p><strong>היא לוקחת ליריבים את מרחב ההכרזה.</strong> הפותח הראה כוח, ולכן ייתכן מאוד שליריבים יש משחק מלא. אחרי <bdi dir="ltr">${B('1H')} – ${B('3S')}</bdi>,
              השותף של הפותח חייב להתחיל ברמה 3 או 4, עם פחות מקום למצוא את ההתאמה והרמה הנכונות, ולכן הם טועים לעתים קרובות.</p>
              <p><strong>היא מתארת את היד בהכרזה אחת.</strong> השותף יודע שיש לכם יד חלשה וסדרה ארוכה וטובה, ולכן הוא יכול לתמוך בכם כדי לחסום עוד יותר,
              או לעבור.</p>
              <p>ידיים כאלה לוקחות בדרך כלל הרבה לקיחות בהתקפה אבל מעט מאוד בהגנה, כי ליריבים בדרך כלל יש מעט קלפים בסדרה הארוכה שלכם.
              לכן לעתים קרובות השותף יכול למצוא <strong>הקרבה</strong> מול המשחק המלא של היריבים: חוזה שנופל, אבל עולה פחות מהמשחק המלא שלהם.</p>
              <p><strong>הסיכון קטן.</strong> סדרה ארוכה לוקחת לקיחות גם עם מעט קלפים גבוהים. גם אם נופלים, זה עולה לעתים קרובות פחות מהחוזה
              שהיריבים יכלו לבצע.</p>
              <p><strong>היא עוזרת לשותף בהגנה.</strong> אם היריבים זוכים במכרז, השותף יודע איזו סדרה טובה להוביל.</p>
              <p><strong>ככל שהסדרה ארוכה יותר, קופצים גבוה יותר:</strong> שישה קלפים ברמת 2 (קפיצת התערבות חלשה), שבעה ברמת 3, שמונה ברמת 4.
              היו זהירים יותר כשאתם פגיעים, כי נפילה עולה יותר.</p>
            </div>
          </details></td></tr>
        <tr class="tbl-section neutral"><th colspan="2">אחרת</th></tr>
        <tr><td><button class="finesse-link" type="button" data-overcall="pass">כל דבר אחר</button></td><td>פאס</td></tr>
      </table>
      <ul>
        <li>כשיותר משורה אחת מתאימה, יד חלשה (6-10 נק') עם סדרה של 6, 7 או 8 קלפים קופצת, ולא מתערבת התערבות פשוטה. יד מאוזנת של 15-18 עם עוצר מעדיפה 1NT.</li>
        <li><strong>סדרה טובה</strong> כוללת לפחות שניים מהקלפים הגבוהים (A, K, Q, J, 10). עם פחות מ-12 נק', התערבו רק עם סדרה טובה, כי בדרך כלל השותף יוביל אותה.</li>
        <li><strong>עוצר</strong> הוא החזקה שתזכה בלקיחה בסדרה שלהם: A, K-x, Q-x-x או J-x-x-x.</li>
        <li><strong>כפל הוצאה</strong> לא אומר "אני חושב שהם ייפלו". הוא מבקש מהשותף לבחור סדרת שליט, ולכן השותף חייב להכריז גם עם יד חלשה.</li>
      </ul>
      <p><strong>כשהשותף מתערב</strong>, תמכו בסדרה שלו עם 3 קלפים ומעלה, בדיוק כמו אחרי הכרזת פתיחה.</p>`,
    tryIt: 'overcalls',
  },
  {
    title: 'מוסכמות',
    body: `
      <p><strong>מוסכמה</strong> היא הכרזה עם משמעות מוסכמת ששונה מהמשמעות הטבעית שלה. למשל, ${B('2C')} מעל 1NT של השותף לא אומרת דבר על קלאב.
      שני השותפים חייבים להכיר את המוסכמה. בתחרויות מודיעים ליריבים על הכרזות מוסכמות (<em>התראה</em>).
      אלה המוסכמות הנפוצות ביותר בשיטת <strong>Standard American Yellow Card (SAYC)</strong>.</p>

      <h3>מעל 1NT של השותף</h3>
      <ul>
        <li><strong>סטיימן (${B('2C')})</strong>: עם 8 נק' ומעלה וסדרת מייגור של 4 קלפים, שאלו את השותף אם יש לו סדרת מייגור של 4. השותף מכריז ${B('2H')} או ${B('2S')} עם סדרה כזו, או ${B('2D')} בלי.
          ${WHY_STAYMAN}</li>
        <li><strong>פאפט סטיימן (${B('3C')})</strong>: עם כוח למשחק מלא וסדרת מייגור של 3 או 4 קלפים, שאלו את השותף אם יש לו סדרת מייגור של 4 או 5. השותף מכריז ${B('3H')} או ${B('3S')} עם חמישה קלפים, ${B('3D')} עם מייגור של 4, או 3NT בלי.
          אחרי ${B('3D')}, הכריזו את המייגור <em>שאין</em> לכם (${B('3H')} מראה ארבעה ספייד, ${B('3S')} מראה ארבעה הארט), כדי שהיד החזקה תשחק את החוזה.
          <details class="why-more">
            <summary class="btn secondary">💡 למה להשתמש בפאפט סטיימן?</summary>
            <div class="why-body">
              <p><strong>יד מאוזנת יכולה להכיל מייגור של 5.</strong> יד 5-3-3-2 פותחת 1NT או 2NT, וסטיימן רגיל מוצא רק מייגור של 4.
              עם שלושה קלפים במייגור של 5 אצל השותף, הייתם מפספסים התאמה של 8 קלפים.</p>
              <p><strong>הוא מוצא את שני סוגי ההתאמה.</strong> ${B('3H')} או ${B('3S')} מראה חמישה קלפים (התאמה 5-3), ו-${B('3D')} מאפשר לחפש התאמה 4-4.</p>
              <p><strong>היד החזקה נשארת מוסתרת.</strong> כשאתם מכריזים את המייגור שאין לכם, הפותח מכריז ראשון את המייגור המתאים,
              ולכן הוא הכרוז, בדיוק כמו בטרנספר.</p>
              <p>זוגות רבים משתמשים בו בעיקר מעל פתיחה של <strong>2NT</strong>, שבה מייגור של 5 ביד החזקה נפוץ.</p>
            </div>
          </details></li>
        <li><strong>טרנספר ג'ייקובי (${B('2D')}, ${B('2H')}, ${B('4D')}, ${B('4H')})</strong>: עם 5 קלפים ומעלה בסדרת מייגור, הכריזו את הסדרה שמתחתיה. השותף חייב להכריז את הסדרה שלכם. משתמשים בו עם כל כוח.
          עם מייגור של 6 קלפים ומעלה וכוח למשחק מלא, הכריזו טרנספר ברמת 4 (<strong>טרנספר טקסס</strong>): <strong>${B('4D')}</strong> מבקש מהשותף להכריז ${B('4H')}, ו-<strong>${B('4H')}</strong> מבקש ${B('4S')}.
          ${WHY_TRANSFERS}</li>
      </ul>

      <h3>מעל 2NT של השותף</h3>
      <p>פתיחה של 2NT מראה 20-22 נק', יד מאוזנת, ולכן 4-5 נק' מולה מספיקות למשחק מלא. המוסכמות עובדות רמה אחת גבוה יותר:</p>
      <ul>
        <li><strong>סטיימן (${B('3C')})</strong>: עם 4 נק' ומעלה וסדרת מייגור של 4 קלפים, שאלו על סדרת מייגור של 4 אצל השותף: ${B('3H')}, ${B('3S')}, או ${B('3D')} בלי. זוגות רבים משחקים את ${B('3C')} כ<strong>פאפט סטיימן</strong>, שמוצא גם סדרת מייגור של 5.</li>
        <li><strong>טרנספר ג'ייקובי (${B('3D')}, ${B('3H')}, ${B('4D')}, ${B('4H')})</strong>: עם 5 קלפים ומעלה בסדרת מייגור, הכריזו ${B('3D')} או ${B('3H')} והשותף מכריז ${B('3H')} או ${B('3S')}. עם חמישה, הכריזו אחר כך 3NT ותנו לשותף לבחור; עם שישה, העלו למשחק מלא.
          עם מייגור של 6 קלפים ומעלה אפשר גם טרנספר ברמת 4 (<strong>טרנספר טקסס</strong>): <strong>${B('4D')}</strong> מבקש מהשותף להכריז ${B('4H')}, ו-<strong>${B('4H')}</strong> מבקש ${B('4S')}.</li>
        <li><strong>3NT</strong>: לשחק, עם 4-10 נק' ובלי מייגור להראות. <strong>${B('4C')}</strong> הוא גרבר, ששואל על אסים.</li>
      </ul>

      <h3>ג'ייקובי 2NT</h3>
      <p>מעל ${B('1H')} או ${B('1S')} של השותף, תשובה של 2NT מראה <strong>תמיכה של 4 קלפים ומעלה ו-13 נק' ומעלה</strong>, ומחייבת עד משחק מלא. הפותח מתאר אז את היד שלו:</p>
      <table class="tbl">
        <tr><th>ההכרזה החוזרת של הפותח</th><th>משמעות</th></tr>
        <tr><td>סדרה חדשה ברמת 3</td><td>סינגלטון או חוסר בסדרה זו</td></tr>
        <tr><td>3 בסדרת המייגור</td><td>18 נק' ומעלה, בלי קוצר</td></tr>
        <tr><td>3NT</td><td>15-17 נק', בלי קוצר</td></tr>
        <tr><td>סדרה חדשה ברמת 4</td><td>סדרה שנייה טובה של 5 קלפים</td></tr>
        <tr><td>4 בסדרת המייגור</td><td>מינימום, בלי קוצר</td></tr>
      </table>

      <p><strong>בלאקווד</strong> ו<strong>גרבר</strong> (שאלה על אסים) נמצאים בשיעור "הכרזת סלאם", עם שאר הכלים לסלאם.</p>

      <h3>הכרזה תחרותית</h3>
      <ul>
        <li><strong>כפל שלילי</strong>: השותף פותח, היריב מימינכם מתערב, ואתם מכריזים דאבל. זה לא דאבל עונשין: הוא מראה את הסדרות שלא הוכרזו, במיוחד סדרת מייגור שלא הוכרזה (בדיוק ארבעה קלפים, או חמישה עם מעט מדי נקודות כדי להכריז אותה ברמת 2). ב-SAYC משחקים אותו עד ${B('2S')}.</li>
        <li><strong>קיו-ביד מייקלס</strong>: הכרזת הסדרה של היריב (<bdi dir="ltr">${B('1C')} – ${B('2C')}</bdi>) מראה יד דו-סדרתית 5-5. מעל סדרת מיינור היא מראה את שתי סדרות המייגור. מעל סדרת מייגור היא מראה את סדרת המייגור האחרת וסדרת מיינור.</li>
        <li><strong>2NT מלאכותי</strong>: קפיצה ל-2NT מעל הפתיחה שלהם מראה 5-5 בשתי הסדרות <em>הנמוכות ביותר</em> שלא הוכרזו (סדרות המיינור, מעל פתיחה בסדרת מייגור).</li>
      </ul>

      <h3>עוד חלקים של SAYC</h3>
      <ul>
        <li><strong>הכרזת שתיים חלשה</strong> (${B('2D')}, ${B('2H')}, ${B('2S')}): ראו את שיעור פתיחת המכרז. תשובה של 2NT שואלת את הפותח על "פיצ'ר": אס או מלך מחוץ לסדרה הארוכה.</li>
        <li><strong>סדרה רביעית מחייבת</strong>: אחרי שהוכרזו שלוש סדרות, הכרזת הסדרה הרביעית על ידי המשיב היא מלאכותית ומחייבת את הפותח להמשיך להכריז.</li>
      </ul>`,
    tryIt: 'conventions',
  },
  {
    title: 'משחק הכרוז',
    parts: true,
    body: `
      <p>ככרוז אתם משחקים גם את היד שלכם וגם את הדומם. לפני שאתם משחקים ללקיחה הראשונה, תכננו:</p>
      <ol>
        <li><strong>ספרו את הלקיחות הבטוחות</strong>: זוכים שאפשר לקחת בלי למסור את ההובלה.</li>
        <li><strong>השוו ליעד</strong>: כמה לקיחות עוד חסרות?</li>
        <li><strong>בחרו איך להשיג אותן</strong>, בעזרת הטכניקות שלמטה.</li>
      </ol>
      <p><strong>עקבו אחרי הקלפים של המגינים.</strong> בכל סדרה חשובה, דעו כמה קלפים יש למגינים, וספרו אותם כשהם משרתים: ברגע שאחד המגינים לא משרת, אתם יודעים בדיוק איך הסדרה חולקה.
      עד אז, הסיכויים מנחים את התוכנית. מספר <strong>אי-זוגי</strong> של קלפים חסרים מתחלק בדרך כלל הכי שווה שאפשר (חמישה: <bdi dir="ltr">3-2</bdi>), אבל מספר <strong>זוגי</strong> בדרך כלל לא (שישה: <bdi dir="ltr">4-2</bdi> סביר יותר מ-<bdi dir="ltr">3-3</bdi>).</p>
      <details class="why-more">
        <summary class="btn secondary">📊 איך מתחלקים הקלפים של המגינים</summary>
        <div class="why-body">
          ${splitTable(['אצלכם', 'אצלם', 'חלוקה', 'סיכוי'])}
          <p>כל אחד מהמגינים יכול להחזיק את החלק הארוך: <bdi dir="ltr">4-2</bdi> פירושו ארבעה אצל מערב ושניים אצל מזרח, או להפך. הסיכויים הם לפני שמשחקים קלף; כל קלף שאתם רואים משנה אותם.</p>
        </div>
      </details>
      <div class="plan-example"></div>
      <h3 data-key="develop">פיתוח סדרות</h3>
      <ul>
        <li><strong>קידום:</strong> עם K-Q-J, מוסרים לקיחה אחת לאס, ושני הקלפים האחרים הופכים לזוכים.</li>
        <li><strong>אורך:</strong> אחרי שלמגינים נגמרים הקלפים בסדרה, גם הקלפים הקטנים שלכם בה זוכים.</li>
        <li><strong>פתחו קודם את הסדרה שלכם</strong>, כל עוד יש לכם עוצרים בסדרות של המגינים: אם תממשו עוצר מוקדם מדי, המגינים יוכלו להריץ את הסדרה שלהם כשהם יזכו בלקיחה שאתם חייבים למסור. ושמרו כניסה ליד הארוכה (לפעמים בוויתור על סיבוב).</li>
      </ul>
      <p>כמה דוגמאות (הקלפים הגבוהים החסרים אצל המגינים):</p>
      <table class="tbl suit-examples">
        <tr><th>יד אחת</th><th>היד השנייה</th><th>לקיחות</th><th>איך</th></tr>
        <tr class="group"><td colspan="4">סדרות קצרות: קידום</td></tr>
        <tr><td class="holding">K-Q-J</td><td class="holding">7-5-2</td><td>2</td><td>שחקו את ה-K כדי להוציא את ה-A: ה-Q וה-J הופכים ללקיחות בטוחות.</td></tr>
        <tr><td class="holding">Q-J-10</td><td class="holding">7-5-2</td><td>1</td><td>שחקו את ה-Q ואחריו את ה-J כדי להוציא את ה-A וה-K: ה-10 הופך ללקיחה בטוחה.</td></tr>
        <tr><td class="holding">J-10-9-8</td><td class="holding">6-4-3-2</td><td>1</td><td>שחקו את ה-J, ה-10 וה-9 כדי להוציא את ה-A, ה-K וה-Q: ה-8 הופך ללקיחה בטוחה.</td></tr>
        <tr class="group"><td colspan="4">סדרות ארוכות: קידום ואורך</td></tr>
        <tr><td class="holding">Q-J-10-3-2</td><td class="holding">K-5-4</td><td>4</td><td>שחקו את ההונורים כדי להוציא את ה-A. אחרי שחמשת הקלפים של המגינים יוצאים (הם מתחלקים 3-2), כל קלף שנשאר זוכה, גם ה-3 וה-2.</td></tr>
        <tr><td class="holding">Q-J-4-3-2</td><td class="holding">10-7-6-5</td><td>3</td><td>שחקו את ה-Q וה-J כדי להוציא את ה-A וה-K. אם ארבעת הקלפים של המגינים מתחלקים 2-2 או 3-1, כל הקלפים שנשארו לכם זוכים, גם הקטנים.</td></tr>
      </table>
      <p>אפשר לפתח סדרה ארוכה גם ב<strong>חיתוך</strong>: בחוזה שליט, חתכו את הסדרה עד שלמגינים לא יישאר בה אף קלף, והקלפים הקטנים שנשארים זוכים.</p>
      <div class="deal-example" data-deal="ruff-develop"></div>
      <p class="part-practice" data-topic="develop"></p>
      <h3 data-key="finesse">עקיפות</h3>
      <p>עקיפה זוכה בלקיחה עם קלף שאינו הגבוה ביותר. הכלל: <strong>הובילו מהיד שממול לעבר הקלף שאתם מקווים שיזכה</strong>.</p>
      <p><strong>התחילו מהיד הנכונה.</strong> אם אתם כבר בהובלה ביד שממול ההונור שלכם, הובילו לעבר ההונור ובצעו את העקיפה.
      אם לא, עברו קודם ליד הזו עם <strong>כניסה</strong>, קלף זוכה בסדרה אחרת, ורק אז הובילו לעבר ההונור.</p>
      <p>לחצו על סוג כדי לראות היכן יכולים להיות הקלפים החסרים.</p>
      <table class="tbl">
        <tr><th>סוג</th><th>החזקה (דומם / אתם)</th><th>איך</th><th>עובדת כאשר</th></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="simple">עקיפה פשוטה</button></td><td>A-Q / x-x</td><td>הובילו לעבר A-Q ושחקו את המלכה</td><td>המלך אצל השחקן משמאלכם (לפני הדומם)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="toward">הובלה לעבר הונור</button></td><td>K-x / x-x</td><td>הובילו לעבר ההונור</td><td>האס אצל השחקן שלפני המלך</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="honor">הובלת הונור</button></td><td>A-x-x / Q-J-10</td><td>הובילו את המלכה; אם לא מכסים אותה, שחקו נמוך מהדומם</td><td>המלך אצל השחקן שלפני הדומם</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="queen">עקיפה נגד המלכה</button></td><td>A-K-J / x-x-x</td><td>הובילו לעבר הדומם ושחקו את הנסיך</td><td>המלכה אצל השחקן שלפני הדומם</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="repeat">עקיפה חוזרת</button></td><td>A-Q-J / x-x-x</td><td>הובילו לעבר הדומם ושחקו את הנסיך; חזרו לידכם והובילו לעבר המלכה</td><td>המלך אצל השחקן שלפני הדומם (צריך כניסה לידכם לכל עקיפה)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="kj">הובלה לעבר K-J</button></td><td>K-J-x / x-x-x</td><td>הובילו נמוך לעבר הדומם ושחקו את הנסיך. אם הוא מפסיד למלכה, הובילו מאוחר יותר לעבר המלך: הוא זוכה כשהאס אצל מערב</td><td>לקיחה אחת אם לשחקן שלפני הדומם יש את האס או את המלכה; שתיים אם יש לו את שניהם</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="double">עקיפה כפולה</button></td><td>A-Q-10 / x-x-x</td><td>עקפו קודם עם ה-10, אחר כך עם המלכה</td><td>המלך והנסיך שניהם אצל השחקן שלפני הדומם (או רק הנסיך)</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="twoway">עקיפה דו-כיוונית</button></td><td>A-J-x / K-10-x</td><td>אפשר לעקוף נגד המלכה לשני הכיוונים: ממשו את המלך ועקפו עם הנסיך, או ממשו את האס ועקפו עם ה-10</td><td>ניחשתם נכון איפה המלכה: היא אצל השחקן שלפני הקלף שאתם עוקפים איתו</td></tr>
        <tr><td><button class="finesse-link" type="button" data-finesse="ruffing">עקיפת חיתוך</button></td><td>K-Q-J / חוסר</td><td>הובילו את המלך; חתכו אם מכסים אותו, אחרת השליכו מפסיד</td><td>האס אצל השחקן שאחרי הדומם</td></tr>
      </table>
      <p>במשחק אמיתי לעקיפה יש סיכוי של בערך 50%. בידיים לתרגול רואים את כל הקלפים, כך שהמשימה היא לבצע את העקיפה בדרך הנכונה, ולשמור את הכניסות שצריך כדי לחזור עליה.</p>
      <p><strong>חזרה על עקיפה.</strong> כשצריך לעקוף יותר מפעם אחת, הובילו מהיד שממול <em>בכל</em> פעם, ולכן צריך כניסה חזרה לכל עקיפה.</p>
      <div class="deal-example" data-deal="finesse"></div>
      <p class="part-practice" data-topic="finesse"></p>
      <h3 data-key="entries">ניהול כניסות</h3>
      <p><strong>כניסות</strong> ליד הנכונה הן מה שמאפשר לכם לבצע את התוכנית, ולכן תכננו אותן כבר מהלקיחה הראשונה.</p>
      <div class="deal-example" data-deal="entries"></div>
      <details class="why-more">
        <summary class="btn secondary">💡 למה כניסות חשובות, ואיך לנהל אותן</summary>
        <div class="why-body">
          <p>לפני שאתם משחקים קלף בלקיחה הראשונה, ספרו את הזוכים או המפסידים ושאלו: <strong>האם יש לי את הכניסות כדי לבצע את התוכנית?</strong> צריך כניסות בעיקר כדי:</p>
          <ul>
            <li><strong>לבצע עקיפות.</strong> בדרך כלל צריך להיות ביד מסוימת כדי להוביל לעבר קלף גבוה ביד השנייה. אם העקיפה מצליחה, לעתים קרובות צריך עוד כניסה כדי לחזור ולבצע אותה שוב.</li>
            <li><strong>לממש סדרות מבוססות.</strong> סדרה ארוכה וחזקה בדומם לא שווה כלום אם, אחרי שהקלפים הגבוהים של היריבים יצאו, אין לכם זוכה בדומם כדי להגיע אליה.</li>
            <li><strong>לחתוך מפסידים.</strong> בחוזה בשליט צריך לעתים קרובות לעבור הלוך ושוב בין הידיים כדי לחתוך את המפסידים בדומם.</li>
          </ul>
          <table class="tbl">
            <tr><th>טכניקה</th><th>איך זה עובד</th><th>למה עושים את זה</th></tr>
            <tr><td>שחרור חסימה</td><td>משחקים קודם את הקלפים הגבוהים מהצד הקצר של הסדרה.</td><td>כדי לא להיתקע ביד הלא נכונה ולחסום את הסדרה הארוכה שלכם.</td></tr>
            <tr><td>זכייה מעל</td><td>זוכים בלקיחה שהיד השנייה שלכם כבר זוכה בה, עם קלף קצת יותר גבוה.</td><td>מבזבזים קלף גבוה בכוונה כדי להעביר את ההובלה ליד שצריך.</td></tr>
            <tr><td>ויתור (דאק)</td><td>מפסידים לקיחה מוקדמת בסדרה, למרות שיש לכם זוכים.</td><td>כך נשאר קלף נמוך שמחבר בין הידיים, כדי שאפשר יהיה לעבור מאוחר יותר.</td></tr>
            <tr><td>יצירת כניסות</td><td>מוציאים קלף גבוה של היריבים כדי לקדם קלף נמוך יותר.</td><td>הופכים קלף רגיל (כמו נסיך או 8) לכניסה בהמשך המשחק.</td></tr>
          </table>
        </div>
      </details>
      <h3 data-key="holdup">השהיה (הולד-אפ)</h3>
      <p>כשהמגינים מובילים את הסדרה הארוכה שלהם נגד ללא שליט, <strong>השהו</strong> את העוצר שלכם (הולד-אפ): סרבו לזכות בלקיחה עד הסיבוב השני או השלישי.</p>
      <ul>
        <li>המטרה היא <strong>לרוקן מגן אחד</strong> מהסדרה. אם המגן הזה יקבל אחר כך את ההובלה, לא יישאר לו קלף בסדרה כדי להוביל לזוכים של השותף.</li>
        <li>ספרו: אם למגינים יש שמונה קלפים בסדרה ולמוביל יש חמישה, השהיה פעמיים משאירה את המגן השני בלי קלפים בסדרה.</li>
        <li>השהו כשהמגן שיכול לקבל את ההובלה הוא זה שאתם מרוקנים, וכשאתם יכולים להרשות לעצמכם למסור את הלקיחות האלה.</li>
      </ul>
      <div class="deal-example" data-deal="holdup"></div>
      <p class="part-practice" data-topic="holdup"></p>
      <h3 data-key="draw">הוצאת שליטים</h3>
      <ul>
        <li>בחוזה שליט, השליטים של המגינים מסוכנים: הם יכולים <strong>לחתוך את הזוכים שלכם</strong>. <em>הוצאת שליטים</em> פירושה להוביל שליטים עד שלמגינים לא נשאר אף שליט, וכך הזוכים שלכם בסדרות האחרות בטוחים.</li>
        <li><strong>ספרו את השליטים של המגינים.</strong> עם שמונה שליטים ביד שלכם ובדומם, למגינים יש חמישה. עקבו אחריהם כשהם משרתים, ועצרו כשכולם יצאו: אל תבזבזו שליטים שאולי תצטרכו בהמשך.
          איך הקלפים החסרים מתחלקים בין שני המגינים תלוי במזל, והסיכויים תלויים במספר הקלפים החסרים.
          כשחסרים חמישה, חלוקה של 3-2 היא הסבירה ביותר (68%), אבל 4-1 קורית ב-28% מהמקרים. מספר אי-זוגי של קלפים חסרים מתחלק בדרך כלל באופן הכי שווה שאפשר;
          מספר זוגי בדרך כלל לא: כשחסרים ארבעה, 3-1 סבירה יותר מ-2-2, וכשחסרים שישה, 4-2 סבירה יותר מ-3-3. כשחסרים שניים, 1-1 ו-2-0 קרובות לסיכוי שווה.
          ${oddsDetails(true)}</li>
        <li><strong>הוציאו שליטים מוקדם</strong>, לפני שאתם לוקחים זוכים בסדרות הצד, אלא אם אתם צריכים את השליטים של הדומם לחיתוך (ראו <em>חיתוך בדומם</em>) או שקודם צריך להיפטר ממפסיד מהיר.</li>
        <li>לא חייבים להוציא את השליט הגבוה של מגן: השאירו אותו, ותנו לו לקחת אותו מתי שירצה.</li>
      </ul>
      <div class="deal-example" data-deal="draw-trumps"></div>
      <p class="part-practice" data-topic="draw"></p>
      <h3 data-key="ruff">חיתוך בדומם</h3>
      <p>בחוזה בשליט, ספרו את <strong>המפסידים</strong> מנקודת המבט של היד עם יותר שליטים (בדרך כלל היד שלכם). אחר כך חפשו דרכים להיפטר מהם:</p>
      <ul>
        <li><strong>חתכו ביד עם פחות שליטים</strong> (בדרך כלל הדומם). כל חיתוך שם הוא לקיחה <em>נוספת</em>; חיתוך ביד הארוכה שלכם לא מרוויח כלום, כי השליטים האלה היו זוכים בכל מקרה.</li>
        <li><strong>חתכו לפני שאתם מוציאים שליטים</strong>, אחרת השליטים של הדומם ייעלמו. הוציאו שליטים אחרי שסיימתם לחתוך, כדי שהמגינים לא יוכלו לחתוך את הזוכים שלכם.</li>
        <li><strong>חתכו גבוה</strong> כשמגן עלול לחתוך מעליכם, ותכננו את <strong>הכניסות</strong> כדי שתוכלו לחזור ליד שלכם לכל חיתוך.</li>
        <li>אפשר גם <strong>להשליך</strong> מפסידים על זוכים עודפים בדומם.</li>
      </ul>
      <p>ב<strong>התאמה 4-4</strong>, לדומם עוד נשאר שליט אחרי שלושה סיבובים, ולכן אפשר להוציא שליטים קודם ואז לחתוך:</p>
      <div class="deal-example" data-deal="ruff-44"></div>
      <p>ב<strong>התאמה 5-3</strong>, שלושה סיבובי שליטים לוקחים את כל השליטים של הדומם. חתכו קודם:</p>
      <div class="deal-example" data-deal="ruff-53"></div>
      <p class="part-practice" data-topic="ruff"></p>
      <h3 data-key="eightnine">עקיפה או הפלה</h3>
      <p>כשחסרה לכם <strong>המלכה</strong> בסדרה ויש לכם את האס, המלך והנסיך, אפשר <strong>לעקוף</strong> נגד המלכה, או לשחק את האס והמלך ולקוות שהיא <strong>תיפול</strong>. הכלל הוותיק "שמונה תמיד, תשע אף פעם" (באנגלית: Eight ever, nine never) אומר מה לבחור: ספרו את הקלפים שלכם בסדרה, של הדומם ושלכם יחד.</p>
      <ul>
        <li><strong>שמונה תמיד:</strong> עם <strong>8 קלפים</strong> למגינים יש 5, והמלכה בדרך כלל מוגנת. <strong>עקפו.</strong></li>
        <li><strong>תשע אף פעם:</strong> עם <strong>9 קלפים</strong> למגינים יש 4, ורוב הזמן הם מתחלקים 2-2 או 3-1. <strong>אל תעקפו:</strong> שחקו את האס והמלך.</li>
      </ul>
      <table class="tbl">
        <tr><th>קלפים</th><th>החזקה (דומם / אתם)</th><th>משחק</th><th>סיכוי</th></tr>
        <tr><td>8</td><td>A-K-J-x-x / x-x-x</td><td>ממשו את האס, ואז הובילו לעבר הדומם ועקפו עם הנסיך</td><td>עקיפה בערך 53%; הפלה בערך 35%</td></tr>
        <tr><td>9</td><td>A-K-J-x-x / x-x-x-x</td><td>ממשו את האס והמלך, והמלכה נופלת כשהסדרה מתחלקת 2-2 או כשהמלכה סינגלטון</td><td>הפלה בערך 58%; עקיפה בערך 56%</td></tr>
      </table>
      <p>בשני המקרים <strong>ממשו קודם הונור גבוה אחד</strong>: הוא תופס מלכה סינגלטון, ואם אחד המגינים לא משרת בסדרה, אתם יודעים איפה המלכה ויכולים לעקוף בבטחה.</p>
      <p>עם תשעה קלפים שתי הדרכים קרובות, ולכן הכלל הוא רק נקודת התחלה. <strong>רמזים קודמים לכלל</strong>: אם אחד המגינים פתח או הכריז אוברקול וסביר שהמלכה אצלו, או שהמגן השני הראה קלפים ארוכים בסדרה, שחקו על המלכה איפה שהרמזים אומרים.</p>
      <p><strong>כשחסר המלך.</strong> עם האס והמלכה אבל בלי המלך, אותו רעיון עובד עם יותר קלפים: <strong>עקפו</strong> עם 10 קלפים או פחות, ועם <strong>11 קלפים</strong> שחקו את האס וקוו שהמלך ייפול.</p>
      <table class="tbl">
        <tr><th>קלפים</th><th>החזקה (דומם / אתם)</th><th>משחק</th><th>סיכוי</th></tr>
        <tr><td>10</td><td>A-Q-J-10-x / x-x-x-x-x</td><td>הובילו לעבר הדומם ועקפו עם המלכה</td><td>עקיפה בערך 50%; הפלה בערך 26%</td></tr>
        <tr><td>11</td><td>A-Q-J-10-x-x / x-x-x-x-x</td><td>ממשו את האס: המלך נופל כשהסדרה מתחלקת 1-1</td><td>הפלה בערך 52%; עקיפה בערך 50%</td></tr>
      </table>
      ${oddsDetails(true)}
      <h3 data-key="duck">ויתור (דאק)</h3>
      <p><strong>ויתור</strong> (דאק) פירושו לשחק נמוך בכוונה ולמסור לקיחה, כדי להרוויח משהו בהמשך.</p>
      <ul>
        <li><strong>שמירה על הקשר.</strong> עם סדרה ארוכה ביד שאין לה כניסה אחרת (A-K-x-x-x מול x-x-x), ותרו על הסיבוב הראשון כל עוד ליד הקצרה יש קלף להוביל אל היד הארוכה.</li>
        <li><strong>ניתוק הקשר של המגינים.</strong> ויתור יכול להשאיר מגן אחד בלי קלפים בסדרה, כך שהוא לא יוכל להגיע לזוכים של השותף (כמו בהשהיה).</li>
        <li><strong>מסרו מוקדם את הלקיחה שאתם חייבים למסור</strong>, כל עוד אתם שולטים בסדרות האחרות.</li>
      </ul>
      <div class="deal-example" data-deal="duck"></div>
      <p class="part-practice" data-topic="duck"></p>
      <h3 data-key="discard">השלכת מפסידים</h3>
      <p>לפעמים הדומם עוד לא יכול לחתוך את המפסיד שלכם, כי יש לו באותה סדרה אותו מספר קלפים כמו לכם. קודם קצרו את הדומם: <strong>השליכו</strong> את אחד הקלפים שלו בסדרה הזאת על זוכה בסדרה אחרת. אחר כך הדומם יכול לחתוך.</p>
      <ul>
        <li>חפשו סדרה שבה יש לכם <strong>יותר זוכים ממספר הקלפים של הדומם</strong> בה. על כל זוכה עודף, הדומם משליך מפסיד.</li>
        <li>עשו זאת <strong>לפני שאתם מוציאים שליטים</strong>: הדומם צריך את השליטים שלו לחיתוך.</li>
        <li>אחר כך מסרו את המפסיד שאי אפשר להימנע ממנו, חתכו את הקלף האחרון בדומם, ו<strong>הוציאו שליטים אחר כך</strong>.</li>
      </ul>
      <div class="deal-example" data-deal="discard-ruff"></div>
      <p class="part-practice" data-topic="discard"></p>
      <h3 data-key="crossruff">חיתוך צולב</h3>
      <p>ב<strong>חיתוך צולב</strong> חותכים הלוך ושוב: סדרה אחת בדומם וסדרה אחרת ביד שלכם. כל שליט זוכה בלקיחה בנפרד, כך שאפשר לעשות הרבה יותר לקיחות בשליט מאשר בהוצאת שליטים.</p>
      <ul>
        <li>זה עובד כשכל יד קצרה בסדרה אחרת, ולשתי הידיים יש שליטים.</li>
        <li><strong>אל תוציאו שליטים</strong>: אתם צריכים כל שליט לחיתוך.</li>
        <li><strong>ממשו קודם את הזוכים בסדרות הצדדיות</strong>, לפני שהמגינים יוכלו להשליך את הסדרה הזאת ולחתוך אותה אחר כך.</li>
        <li><strong>חתכו גבוה</strong> כשמגן עלול לחתוך מעליכם.</li>
      </ul>
      <div class="deal-example" data-deal="crossruff"></div>
      <p class="part-practice" data-topic="crossruff"></p>
      <p class="lesson-outro">לכל טכניקה יש ידיים משלה לתרגול בלשונית "משחק הכרוז". משחקי ביטחון, לחץ ומשחקי סיום נמצאים בשיעור "טכניקות מתקדמות".</p>`,
    tryIt: 'declarer',
  },
  {
    title: 'הגנה',
    parts: true,
    body: `
      <p>כשהצד השני זוכה במכרז, אתם והשותף הם <strong>המגינים</strong>. אתם צריכים את הלקיחות שהכרוז לא יכול להרשות לעצמו להפסיד:
      נגד ${B('4S')} הכרוז צריך 10, ולכן אתם צריכים <strong>4</strong>; נגד ${B('3N')} אתם צריכים <strong>5</strong>.</p>
      <p><strong>בחרו איזו סדרה להוביל.</strong> הובלת הפתיחה נעשית לפני שהדומם נחשף, ולכן השתמשו ביד שלכם ובמכרז. שקלו:</p>
      <ul>
        <li><strong>סדרה שהשותף הכריז:</strong> לשותף יש בה אורך וכוח.</li>
        <li><strong>הסדרה הטובה ביותר שלכם:</strong> סדרה ארוכה נגד ללא שליט, או רצף חזק כמו K-Q-J נגד חוזה בשליט.</li>
        <li><strong>סדרה שהיריבים לא הכריזו:</strong> בסדרות שהם הכריזו נמצאים האורך והכוח שלהם.</li>
        <li><strong>סדרה קצרה</strong> נגד חוזה בשליט, בתקווה לחתוך אחר כך.</li>
        <li><strong>שליט</strong>, כשהדומם צפוי לחתוך את המפסידים של הכרוז.</li>
      </ul>
      <p><strong>אחר כך בחרו את הקלף.</strong> הקלף מספר לשותף מה יש לכם: העליון מבין הונורים צמודים (K מתוך K-Q), הרביעי מלמעלה מסדרה עם הונור, וקלף גבוה מסדרה של קלפים קטנים בלבד.</p>
      <p><strong>תכננו כשהדומם נחשף</strong>, בדיוק כמו הכרוז:</p>
      <ol>
        <li><strong>כמה לקיחות אנחנו צריכים?</strong></li>
        <li><strong>מאיפה הן יבואו?</strong> ספרו את הזוכים הבטוחים שלכם, ואז חפשו את השאר: סדרה ארוכה לפתח, חיתוך, הונור שיושב מעל הונור של הכרוז.</li>
        <li><strong>לתקוף או לחכות?</strong> אם לדומם יש סדרה ארוכה שאפשר להשליך עליה את המפסידים של הכרוז, קחו את הלקיחות שלכם עכשיו. אם לדומם אין מה להציע, הגנו בזהירות והימנעו מסיכונים של פתיחת סדרות חדשות.</li>
      </ol>
      <p><strong>ספרו נקודות.</strong> בחפיסה יש 40 נק'. חברו את שלכם ושל הדומם, הורידו את מה שהמכרז הראה אצל הכרוז, ותדעו בערך כמה יש לשותף.
      וספרו את היד של הכרוז כשהקלפים משוחקים, כמו שהכרוז סופר את שלכם.</p>
      <p>הכרוז רואה את שתי הידיים של הצד שלו; אתם רואים רק את שלכם ואת הדומם. <strong>איתותים</strong> הם הדרך שבה אתם והשותף מספרים זה לזה מה יש לכם.</p>
      <div class="deal-example" data-deal="def-overview"></div>
      <h3 data-key="lead-nt">הובלה נגד ללא שליט</h3>
      <p>השחקן משמאל לכרוז מוביל לפני שהדומם נחשף, כך שזה הקלף היחיד שבוחרים בלי לראות את הדומם. בחרו קודם את הסדרה, ואז את הקלף.</p>
      <p><strong>נגד ללא שליט</strong>, פתחו את הסדרה הארוכה שלכם, גם אם צריך למסור קודם לקיחה או שתיים: כשהקלפים הגבוהים בה יוצאים, הקלפים הקטנים שלכם זוכים. הסדרה הארוכה ביותר עם רצף קודמת:</p>
      <table class="tbl">
        <tr><th>החזקה</th><th>הובלה</th></tr>
        <tr><td>שלושה הונורים צמודים: <bdi dir="ltr" class="holding"><strong>A</strong>-K-Q</bdi>, <bdi dir="ltr" class="holding"><strong>K</strong>-Q-J</bdi>, <bdi dir="ltr" class="holding"><strong>Q</strong>-J-10</bdi>, <bdi dir="ltr" class="holding"><strong>J</strong>-10-9</bdi></td><td>העליון</td></tr>
        <tr><td>רצף שבור ("<bdi dir="ltr">2½</bdi>" הונורים): <bdi dir="ltr" class="holding"><strong>K</strong>-Q-10</bdi>, <bdi dir="ltr" class="holding"><strong>Q</strong>-J-9</bdi>, <bdi dir="ltr" class="holding"><strong>J</strong>-10-8</bdi></td><td>העליון</td></tr>
        <tr><td>רצף פנימי: <bdi dir="ltr" class="holding">A-<strong>J</strong>-10</bdi>, <bdi dir="ltr" class="holding">K-<strong>J</strong>-10</bdi></td><td>ה-<strong>J</strong></td></tr>
        <tr><td>רצף פנימי: <bdi dir="ltr" class="holding">K-<strong>10</strong>-9</bdi>, <bdi dir="ltr" class="holding">Q-<strong>10</strong>-9</bdi></td><td>ה-<strong>10</strong></td></tr>
        <tr><td>בלי רצף: הסדרה הארוכה והחזקה ביותר, <bdi dir="ltr" class="holding">K-J-7-<strong>4</strong>-2</bdi></td><td>הרביעי מלמעלה: <strong>4</strong></td></tr>
      </table>
      <div class="lead-quiz"></div>
      <p>שמרו <strong>כניסה</strong> (אס או מלך בסדרה אחרת) כדי לחזור לסדרה הארוכה כשהיא מפותחת.</p>
      <div class="deal-example" data-deal="def-lead-nt"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-nt"></p>
      <h3 data-key="lead-suit">הובלה נגד חוזה בשליט</h3>
      <p><strong>נגד חוזה בשליט</strong> האורך חשוב פחות, כי הכרוז יכול לחתוך את הסדרה הארוכה שלכם. קחו את הלקיחות שלכם מהר וחפשו חיתוכים. לפי סדר עדיפות:</p>
      <table class="tbl">
        <tr><th>החזקה</th><th>הובלה</th></tr>
        <tr><td><bdi dir="ltr" class="holding"><strong>A</strong>-K-x</bdi></td><td>ה-<strong>A</strong>: הוא זוכה בלקיחה, ואתם רואים את הדומם ומקבלים מהשותף איתות רוצה / לא רוצה לפני שאתם מחליטים מה לעשות הלאה</td></tr>
        <tr><td>סינגלטון קטן (עם שליטים לחיתוך)</td><td>הסינגלטון</td></tr>
        <tr><td>הונורים צמודים: <bdi dir="ltr" class="holding"><strong>K</strong>-Q-x</bdi>, <bdi dir="ltr" class="holding"><strong>Q</strong>-J-x</bdi>, <bdi dir="ltr" class="holding"><strong>J</strong>-10-x</bdi></td><td>העליון</td></tr>
        <tr><td>דאבלטון קטן: <bdi dir="ltr" class="holding"><strong>7</strong>-3</bdi></td><td>העליון: <strong>7</strong></td></tr>
        <tr><td>הונור ו-3 קלפים ומעלה: <bdi dir="ltr" class="holding">K-9-6-<strong>3</strong></bdi></td><td>הרביעי מלמעלה: <strong>3</strong> (הנמוך מתוך <bdi dir="ltr" class="holding">K-9-<strong>3</strong></bdi>)</td></tr>
        <tr><td>שלושה קלפים קטנים: <bdi dir="ltr" class="holding"><strong>8</strong>-6-2</bdi></td><td>העליון, "עליון מכלום": <strong>8</strong></td></tr>
        <tr><td>ארבעה קלפים קטנים ומעלה: <bdi dir="ltr" class="holding">9-<strong>7</strong>-5-2</bdi></td><td>השני מלמעלה: <strong>7</strong></td></tr>
      </table>
      <div class="lead-quiz" data-quiz="suit"></div>
      <p><strong>הימנעו</strong> מהובלה נמוכה מסדרה שבראשה אס נגד חוזה בשליט: הכרוז עשוי לזכות במלך בזול ואחר כך לחתוך את האס שלכם. הימנעו גם מהובלה מדאבלטון עם הונור, כמו K-x.
      כשכל הובלה נראית מסוכנת, שליט קטן הוא לעיתים קרובות הובלה בטוחה.</p>
      <div class="deal-example" data-deal="def-lead-suit"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-suit"></p>
      <h3 data-key="lead-card">איזה קלף להוביל</h3>
      <p>אחרי שבחרתם את הסדרה, הקלף שאתם מובילים ממנה הוא הודעה לשותף. השותף לא רואה את היד שלכם, אבל הוא מכיר את הכללים, ומבין מהקלף שהובלתם מה יש לכם.
      הקפידו על אותם כללים בכל פעם, כדי שההודעה תהיה ברורה.</p>
      <ul>
        <li><strong>הונור מבטיח את הקלף שמתחתיו.</strong> הובילו את העליון מבין הונורים צמודים: את ה-K מתוך <bdi dir="ltr" class="holding"><strong>K</strong>-Q-x</bdi>, את ה-Q מתוך <bdi dir="ltr" class="holding"><strong>Q</strong>-J-x</bdi>. לכן הובלת K מראה את ה-Q, והובלת Q שוללת את ה-K. (הובלת ה-A מתוך <bdi dir="ltr" class="holding"><strong>A</strong>-K</bdi> נגד חוזה בשליט מראה את ה-K.)</li>
        <li><strong>קלף נמוך מראה הונור.</strong> מסדרה עם הונור ובלי רצף, הובילו את <strong>הרביעי מלמעלה</strong>: את ה-4 מתוך <bdi dir="ltr" class="holding">K-J-7-<strong>4</strong>-2</bdi>. השותף יכול להשתמש בכלל ה-11 (ראו <em>יד שלישית גבוה</em>).</li>
        <li><strong>קלף ביניים גבוה שולל הונור.</strong> מקלפים קטנים בלבד, הובילו את העליון מתוך שלושה (<bdi dir="ltr" class="holding"><strong>8</strong>-6-2</bdi>: "עליון מכלום") או את השני מלמעלה מתוך ארבעה ומעלה (<bdi dir="ltr" class="holding">9-<strong>7</strong>-5-2</bdi>). השותף לא צריך לקוות שיש לכם משהו בסדרה.</li>
        <li><strong>מדאבלטון, הובילו את העליון</strong>: את ה-7 מתוך <bdi dir="ltr" class="holding"><strong>7</strong>-3</bdi>, ואחר כך את ה-3. כשהשותף רואה קלף גבוה ואחריו נמוך, הוא יודע שלא נשארו לכם קלפים בסדרה.</li>
      </ul>
      <p><strong>הסדרה של השותף:</strong> הובילו את העליון מדאבלטון או מהונורים צמודים. משלושה קלפים עם הונור אחד, כמו <bdi dir="ltr" class="holding">K-7-<strong>3</strong></bdi>, הובילו <strong>נמוך</strong>, ושמרו את ההונור כדי ללכוד את הקלף של הכרוז. משלושה קלפים קטנים, הובילו את העליון. נגד חוזה בשליט, כשיש לכם את האס, הובילו את האס: <bdi dir="ltr" class="holding"><strong>A</strong>-6-3</bdi>.</p>
      <table class="tbl">
        <tr><th>החזקה</th><th>הובלה</th><th>מה השותף לומד</th></tr>
        <tr><td><bdi dir="ltr" class="holding"><strong>K</strong>-Q-J-5</bdi>, <bdi dir="ltr" class="holding"><strong>Q</strong>-J-10-2</bdi></td><td>העליון</td><td>את הקלף שמתחתיו, ושאין לכם קלף גבוה יותר</td></tr>
        <tr><td><bdi dir="ltr" class="holding">K-J-7-<strong>4</strong>-2</bdi>, <bdi dir="ltr" class="holding">Q-9-6-<strong>3</strong></bdi></td><td>הרביעי מלמעלה</td><td>שיש לכם הונור בסדרה; כמה קלפים, בעזרת כלל ה-11</td></tr>
        <tr><td><bdi dir="ltr" class="holding"><strong>8</strong>-6-2</bdi>, <bdi dir="ltr" class="holding">9-<strong>7</strong>-5-2</bdi></td><td>קלף ביניים גבוה</td><td>שאין לכם הונור</td></tr>
        <tr><td><bdi dir="ltr" class="holding"><strong>7</strong>-3</bdi></td><td>העליון, ואחר כך הנמוך</td><td>דאבלטון: תוכלו לחתוך בסיבוב השלישי</td></tr>
      </table>
      <p>שתי הובלות שכדאי להימנע מהן: נגד חוזה בשליט, <strong>אל תובילו נמוך מסדרה עם אס</strong> (הכרוז עשוי לזכות ב-K ואחר כך לחתוך את ה-A שלכם), ואס בלי ה-K הוא בדרך כלל הובלה גרועה, אלא אם השותף הכריז את הסדרה. נגד ללא שליט, הובלה נמוכה מסדרה עם אס היא בסדר.</p>
      <p class="part-practice" data-tab="defense" data-topic="lead-card"></p>
      <h3 data-key="second">יד שנייה נמוך</h3>
      <p>כשהכרוז מוביל קלף קטן לעבר הדומם (או הדומם לעבר הכרוז), ואתם <strong>השניים</strong> לשחק, בדרך כלל שחקו <strong>נמוך</strong>: שמרו את הקלפים הגבוהים כדי ללכוד את ההונורים של הכרוז,
      ותנו לשותף, שמשחק אחרון, לטפל בלקיחה. <button class="finesse-link" type="button" data-finesse="second">לחצו לראות את החלוקות</button>.</p>
      <div class="deal-example" data-deal="def-second"></div>
      <h3 data-key="third">יד שלישית גבוה</h3>
      <p>כשהשותף מוביל והדומם משחק נמוך, אתם משחקים <strong>שלישיים</strong>: שחקו את הקלף <strong>הגבוה</strong> שלכם (או הזול מבין קלפים צמודים, ה-Q מתוך Q-J) כדי לזכות בלקיחה או להוציא את הקלף של הכרוז. <button class="finesse-link" type="button" data-finesse="third">לחצו לראות את החלוקות</button>.</p>
      <div class="lead-quiz" data-quiz="third"></div>
      <p><strong>כלל ה-11:</strong> כשהשותף מוביל את הרביעי מלמעלה, הורידו את המספר של הקלף מ-11. התוצאה היא כמה קלפים גבוהים ממנו יש בשלוש הידיים האחרות. הורידו את אלה שאתם רואים בדומם וביד שלכם, ותדעו כמה יש לכרוז.</p>
      <p>כשאתם זוכים בלקיחה, <button class="finesse-link" type="button" data-finesse="return">החזירו את הסדרה של השותף</button>, אלא אם יש לכם משהו טוב יותר בבירור.</p>
      <div class="deal-example" data-deal="def-third"></div>
      <h3 data-key="signals">איתותים: סקירה</h3>
      <p>הכרוז רואה את הדומם, ולכן הוא יודע בדיוק מה יש לשתי הידיים יחד. המגינים לא רואים זה את היד של זה. כל אחד מכם רואה רק את היד שלו ואת הדומם,
      ולכן אתם צריכים לספר זה לזה מה יש לכם. הקלפים שאתם משחקים הם הדרך: כשקלף לא משנה לזכייה בלקיחה, הגודל שלו הוא הודעה לשותף.</p>
      <p>יש שלושה סוגים עיקריים של איתות:</p>
      <ol>
        <li><strong>רוצה / לא רוצה</strong>, כש<strong>השותף מוביל</strong> סדרה: האם אתם רוצים שימשיך בה?</li>
        <li><strong>ספירה</strong>, כש<strong>הכרוז מוביל</strong> סדרה: כמה קלפים יש לכם בה?</li>
        <li><strong>השלכות</strong>, כש<strong>אין לכם קלף בסדרה</strong>: איזו סדרה אתם רוצים, ואיזו לא?</li>
      </ol>
      <p><strong>השיטות הנפוצות</strong> (אלה שבהן משתמשים בקורס הזה):</p>
      <ol>
        <li><strong>רוצה / לא רוצה:</strong> קלף גבוה אומר "רוצה", קלף נמוך אומר "לא רוצה".</li>
        <li><strong>ספירה:</strong> קלף נמוך ממספר אי-זוגי של קלפים; גבוה ואחר כך נמוך ממספר זוגי. כך גם כשאתם מובילים סדרה: מדאבלטון הובילו את הקלף הגבוה, ואחר כך שחקו את הנמוך.</li>
        <li><strong>השלכות:</strong> קלף גבוה מראה עניין בסדרה, קלף נמוך מראה שאין עניין.</li>
      </ol>
      <p><strong>העדפת סדרה</strong> היא איתות על סדרה אחרת: קלף גבוה מבקש את הגבוהה מבין הסדרות האחרות, קלף נמוך את הנמוכה. משתמשים בו:</p>
      <ul>
        <li>ב<strong>השלכה</strong>, כשקלף נמוך בסדרה אחת מצביע גם על הסדרה שאתם רוצים;</li>
        <li>כש<strong>נותנים לשותף חיתוך</strong>: הקלף שאתם מובילים אומר לשותף איזו סדרה להחזיר כדי להגיע אליכם שוב;</li>
        <li>כש<strong>משרתים לשליטים של הכרוז</strong>: השליטים הקטנים שלכם לא יכולים לזכות בכלום, ולכן הסדר שבו אתם משחקים אותם יכול להראות איזו סדרה אתם רוצים.</li>
      </ul>
      <p><strong>יש גם שיטות אחרות</strong>, ויש זוגות שמסכמים עליהן במקום. אחת המוכרות היא <strong>השלכות איטלקיות (זוגי / אי-זוגי)</strong>:</p>
      <ul>
        <li>קלף <strong>אי-זוגי</strong> (9, 7, 5, 3) אומר <strong>"רוצה"</strong> בסדרה הזאת.</li>
        <li>קלף <strong>זוגי גבוה</strong> (8, 6) אומר "לא רוצה" בסדרה הזאת, והוא איתות העדפה לסדרה הצדדית <strong>הגבוהה</strong>.</li>
        <li>קלף <strong>זוגי נמוך</strong> (4, 2) אומר "לא רוצה" בסדרה הזאת, והוא איתות העדפה לסדרה הצדדית <strong>הנמוכה</strong>.</li>
      </ul>
      <p>איתותים אומרים את האמת, כדי שהשותף יוכל לסמוך עליהם, אבל גם הכרוז רואה אותם. כשאיתות יעזור לכרוז יותר מאשר לשותף, פשוט שחקו את הקלפים שלכם.</p>
      <h3 data-key="attitude">איתות רוצה / לא רוצה</h3>
      <p>כשהשותף מוביל סדרה ואתם לא יכולים לזכות בלקיחה, הקלף שאתם משחקים אומר לשותף אם אתם אוהבים אותה. <strong>קלף גבוה אומר "רוצה"</strong> (המשיכו בסדרה); <strong>קלף נמוך אומר "לא רוצה"</strong> (עברו לסדרה אחרת).</p>
      <p>עם הונורים צמודים, שחקו את העליון שבהם כשאתם לא יכולים לזכות: ה-K מתוך K-Q אומר לשותף שיש לכם גם את המלכה.</p>
      <p>השותף מוביל הונור, הדומם משחק נמוך, ואתם משחקים ללקיחה:</p>
      <table class="tbl att-tbl">
        <tr><th>השותף מוביל</th><th>אצלכם</th><th>שחקו</th><th>למה</th></tr>
        <tr><td rowspan="3"><strong>A</strong><br><small>מ-<bdi dir="ltr">A-K</bdi>, נגד חוזה בשליט</small></td><td><bdi dir="ltr" class="holding">Q-8-3</bdi></td><td><strong>8</strong></td><td>רוצה: יש לכם את ה-Q</td></tr>
        <tr><td><bdi dir="ltr" class="holding">9-6-2</bdi></td><td><strong>2</strong></td><td>לא רוצה: אין לכם הונור שעוזר</td></tr>
        <tr><td><bdi dir="ltr" class="holding">7-3</bdi></td><td><strong>7</strong>, ואחריו 3</td><td>גבוה-נמוך מראה דאבלטון: השותף יכול לתת לכם חיתוך בסיבוב השלישי</td></tr>
        <tr><td rowspan="3"><strong>K</strong><br><small>מ-<bdi dir="ltr">K-Q</bdi></small></td><td><bdi dir="ltr" class="holding">A-6-2</bdi></td><td><strong>A</strong> או <strong>6</strong></td><td>עקפו עם ה-A אם אתם רוצים מעבר לסדרה אחרת, או אמרו רוצה עם ה-6</td></tr>
        <tr><td><bdi dir="ltr" class="holding">J-7-3</bdi></td><td><strong>7</strong></td><td>רוצה: ה-J שלכם משלים את ה-K-Q-J של השותף</td></tr>
        <tr><td><bdi dir="ltr" class="holding">8-5-2</bdi></td><td><strong>2</strong></td><td>לא רוצה: אין לכם לא A ולא J</td></tr>
        <tr><td rowspan="3"><strong>Q</strong><br><small>מ-<bdi dir="ltr">Q-J</bdi></small></td><td><bdi dir="ltr" class="holding">A-8-3</bdi></td><td><strong>A</strong> או <strong>8</strong></td><td>עקפו עם ה-A כדי לא לחסום את הסדרה, או אמרו רוצה עם ה-8</td></tr>
        <tr><td><bdi dir="ltr" class="holding">K-5-2</bdi></td><td><strong>5</strong></td><td>רוצה; את ה-K משחררים רק מ-K-x</td></tr>
        <tr><td><bdi dir="ltr" class="holding">10-7-4</bdi></td><td><strong>7</strong></td><td>רוצה: ה-10 שלכם משלים את Q-J-10</td></tr>
        <tr><td rowspan="3"><strong>J</strong><br><small>מ-<bdi dir="ltr">J-10</bdi></small></td><td><bdi dir="ltr" class="holding">A-7-3</bdi></td><td><strong>7</strong> או <strong>A</strong></td><td>ה-7 אומר רוצה כשהדומם משחק נמוך; שחקו את ה-A (שלישי גבוה) אם הדומם משחק הונור</td></tr>
        <tr><td><bdi dir="ltr" class="holding">K-6-2</bdi></td><td><strong>6</strong> או <strong>K</strong></td><td>ה-6 אומר רוצה כשהדומם משחק נמוך; שחקו את ה-K אם הדומם משחק את ה-Q</td></tr>
        <tr><td><bdi dir="ltr" class="holding">9-6-2</bdi></td><td><strong>2</strong></td><td>לא רוצה: ה-9 לבד אינו סיבה להמשיך</td></tr>
      </table>
      <div class="lead-quiz" data-quiz="attitude"></div>
      <div class="deal-example" data-deal="def-attitude"></div>
      <h3 data-key="lead-auction">הקשבה למכרז</h3>
      <p>המכרז מספר הרבה על הידיים שאתם לא רואים. השתמשו בו לפני שאתם בוחרים הובלה:</p>
      <ul>
        <li><strong>השותף הכריז סדרה?</strong> הובילו אותה, בדרך כלל אפילו לפני הסדרה שלכם: לשותף יש בה אורך וכוח.</li>
        <li><strong>היריבים הכריזו שלוש סדרות?</strong> הסדרה הרביעית, שלא הוכרזה, היא לעיתים קרובות ההובלה הטובה ביותר.</li>
        <li><strong>${B('1N')} – ${B('3N')}?</strong> אף אחד לא הראה סדרה ארוכה: הובילו את הסדרה הארוכה שלכם.</li>
        <li><strong>הכרוז הכריז שתי סדרות והדומם תמך בשנייה?</strong> לדומם כנראה מעט קלפים בסדרה הראשונה של הכרוז, והוא מוכן לחתוך בה מפסידים: הובילו שליט כדי לצמצם את החיתוכים.</li>
        <li><strong>אל תובילו את הסדרה השנייה של הכרוז</strong>: הכרוז רוצה לפתח אותה.</li>
        <li><strong>השותף הכפיל הכרזה מלאכותית</strong> (כמו סטיימן או טרנספר)? הכפל הזה מבקש שתובילו את הסדרה.</li>
      </ul>
      <div class="deal-example" data-deal="def-lead-auction"></div>
      <p class="part-practice" data-tab="defense" data-topic="lead-auction"></p>
      <h3 data-key="cover">כיסוי הונור בהונור</h3>
      <p>אם הכרוז מוביל הונור (נניח מלכה) ויש לכם הונור גבוה ממנו, <strong>כסו אותו</strong>: הכרוז צריך להוציא הונור שני כדי לזכות בלקיחה, וזה עשוי לקדם קלף נמוך יותר שלכם או של השותף. <button class="finesse-link" type="button" data-finesse="cover">לחצו לראות את החלוקות</button>.</p>
      <p>אל תכסו כשהכרוז מוביל מתוך <strong>הונורים צמודים</strong> (Q-J-10): עדיין אין מה לקדם. כסו את האחרון שבהם.</p>
      <div class="deal-example" data-deal="def-cover"></div>
      <h3 data-key="def-holdup">השהיה של המגינים</h3>
      <p>גם המגינים יכולים להשהות. כשלדומם יש סדרה ארוכה ו<strong>אין לו כניסה אחרת</strong>, אל תיקחו את האס מיד: חכו עד שלכרוז לא נשאר קלף בסדרה כדי להגיע לדומם.
      אז הזוכים של הדומם תקועים.</p>
      <div class="deal-example" data-deal="def-holdup"></div>
      <h3 data-key="unblock">שחרור חסימה</h3>
      <p>כשהשותף מוביל סדרה ארוכה ויש לכם בה <strong>הונור קצר</strong> (A-x, K-x), הוא עלול לחסום את הסדרה: אתם זוכים בה בלקיחה ולא נשאר לכם קלף להחזיר.
      <strong>שחררו את החסימה</strong>: שחקו את ההונור מוקדם, אפילו מעל הקלף של השותף, והחזירו את הסדרה כל עוד השותף יכול להריץ אותה.</p>
      <div class="deal-example" data-deal="def-unblock"></div>
      <h3 data-key="count">איתות ספירה</h3>
      <p>כשהכרוז משחק סדרה, אפשר לספר לשותף כמה קלפים יש לכם בה: <strong>גבוה ואחר כך נמוך מראה מספר זוגי</strong> (שניים או ארבעה), <strong>נמוך ואחר כך גבוה מספר אי-זוגי</strong> (שלושה).</p>
      <p>השימוש העיקרי: לדומם יש סדרה ארוכה בלי כניסה אחרת, והשותף צריך לבחור מתי לקחת את האס. הספירה שלכם אומרת לשותף כמה קלפים היו לכרוז.</p>
      <p><strong>הכרוז מוביל את הסדרה</strong> ואתם לא מנסים לזכות בלקיחה: שחקו את <strong>קלף הספירה</strong> שלכם. השותף מחבר את הקלפים שלכם, של הדומם ושלו, ומחשב כמה קלפים יש לכרוז.</p>
      <table class="tbl">
        <tr><th>אצלכם</th><th>קלפים</th><th>שחקו</th><th>למה</th></tr>
        <tr><td><bdi dir="ltr" class="holding">7-3</bdi></td><td>2 (זוגי)</td><td><strong>7</strong>, ואחריו 3</td><td>גבוה-נמוך: מספר זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">8-2</bdi></td><td>2 (זוגי)</td><td><strong>8</strong>, ואחריו 2</td><td>גבוה-נמוך: מספר זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">9-6-2</bdi></td><td>3 (אי-זוגי)</td><td><strong>2</strong></td><td>הנמוך ביותר: מספר אי-זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">8-5-3</bdi></td><td>3 (אי-זוגי)</td><td><strong>3</strong></td><td>הנמוך ביותר: מספר אי-זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">9-7-4-2</bdi></td><td>4 (זוגי)</td><td><strong>7</strong> (או 9)</td><td>קלף גבוה: מספר זוגי. מארבעה, השני מלמעלה שומר על הקלף העליון</td></tr>
        <tr><td><bdi dir="ltr" class="holding">8-6-5-3</bdi></td><td>4 (זוגי)</td><td><strong>6</strong> (או 8)</td><td>קלף גבוה: מספר זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">9-7-5-3-2</bdi></td><td>5 (אי-זוגי)</td><td><strong>2</strong></td><td>הנמוך ביותר: מספר אי-זוגי</td></tr>
        <tr><td><bdi dir="ltr" class="holding">10-8-6-4-3</bdi></td><td>5 (אי-זוגי)</td><td><strong>3</strong></td><td>הנמוך ביותר: מספר אי-זוגי</td></tr>
      </table>
      <div class="lead-quiz" data-quiz="count"></div>
      <div class="deal-example" data-deal="def-count"></div>
      <h3 data-key="preference">איתות העדפת סדרה</h3>
      <p>לפעמים ברור שהקלף שאתם משחקים לא קשור לסדרה עצמה: למשל, כשאתם מובילים קלף שהשותף יחתוך. אז הגודל שלו מצביע על אחת משתי הסדרות האחרות (לא השליט):
      <strong>קלף גבוה מבקש את הסדרה הגבוהה, קלף נמוך את הנמוכה</strong>.</p>
      <div class="deal-example" data-deal="def-preference"></div>
      <h3 data-key="discards">השלכות</h3>
      <p>כשאין לכם קלף בסדרה, גם ההשלכה היא איתות: השליכו קלף גבוה בסדרה שאתם אוהבים, או קלפים נמוכים מסדרות שאתם לא צריכים.</p>
      <p>אבל קודם כול, <strong>שמרו את הקלפים החשובים</strong>: כמה קלפים כמו שיש לדומם (או לכרוז) בסדרה ארוכה, ואת השומרים על ההונורים של הכרוז. השלכה של אחד מהם עלולה לתת לכרוז את הלקיחה שמבצעת את החוזה.</p>
      <div class="deal-example" data-deal="def-discards"></div>
      <h3 data-key="count-hcp">ספירת הנקודות של הכרוז</h3>
      <p>המכרז נותן לכרוז טווח: פותח ${B('1N')} מחזיק 15-17 נק', ושחקן שעבר בהתחלה מחזיק לכל היותר 11. כשהכרוז משחק הונורים, חברו אותם.
      כשהכרוז כבר הראה כמעט את כל מה שהמכרז מאפשר, ההונורים החסרים חייבים להיות אצל השותף, ואפשר לשחק בהתאם.</p>
      <div class="deal-example" data-deal="def-count-hcp"></div>
      <h3 data-key="count-tricks">הגנה פעילה או סבילה</h3>
      <p>ספרו את הלקיחות שהצד שלכם יכול לקחת, ומאיפה יבואו הלקיחות של הכרוז.</p>
      <ul>
        <li><strong>תקפו</strong> כשלדומם יש סדרה ארוכה או חיתוכים שיטפלו במפסידים של הכרוז: קחו או פתחו את הלקיחות שלכם עכשיו.</li>
        <li><strong>חכו</strong> כשהדומם מאוזן ולכרוז אין דרך להיפטר ממפסידים: אל תובילו מתחת להונורים ואל תפתחו סדרות חדשות. צאו בבטחה (לעיתים קרובות בשליט) ותנו לכרוז להוביל את הסדרות האלה.</li>
      </ul>
      <div class="deal-example" data-deal="def-count-tricks"></div>
      <h3 data-key="def-trumps">הגנה נגד חוזה בשליט</h3>
      <ul>
        <li><strong>חיתוכים:</strong> הובילו סינגלטון, או תנו לשותף חיתוך, לפני שהכרוז מוציא שליטים.</li>
        <li><strong>קידום שליט:</strong> חתכו בשליט גבוה, גם כשהכרוז יכול לחתוך מעליכם, כדי לקדם את השליט של השותף.</li>
        <li><strong>הכריחו את הכרוז לחתוך:</strong> עם ארבעה שליטים ומעלה, המשיכו להוביל את הסדרה הארוכה שלכם כך שהכרוז יצטרך לחתוך ושליטיו ייגמרו.</li>
        <li><strong>אל תתנו חיתוך והשלכה</strong>: הובלה של סדרה שאין לכרוז ולדומם מאפשרת לכרוז לחתוך ביד אחת ולהשליך מפסיד מהשנייה.</li>
      </ul>
      <div class="deal-example" data-deal="def-trumps"></div>
`,
  },
  {
    title: 'הכרזת סלאם',
    parts: true,
    body: `
      <p><strong>סלאם</strong> הוא חוזה ל-12 לקיחות (<strong>סלאם קטן</strong>, ברמה 6) או לכל 13 (<strong>סלאם גדול</strong>, ברמה 7).
      הבונוסים גדולים, אבל גם ההפסד כשהוא נכשל. לפני שלומדים מוסכמות, צריך לדעת מתי סלאם אפשרי.</p>
      <h4>מתי לחפש סלאם</h4>
      <ul>
        <li><strong>נקודות:</strong> בערך <strong>33 נק' ומעלה</strong> ביחד לסלאם קטן ו-<strong>37 ומעלה</strong> לסלאם גדול, כששתי הידיים מאוזנות ומשחקים ללא שליט.</li>
        <li><strong>התאמה בשליט:</strong> עם התאמה טובה (במיוחד 9 קלפים ומעלה) או סדרה צדדית ארוכה לפתח, סלאם צריך לעיתים קרובות רק <strong>29-31 נק'</strong>.
        סדרות קצרות מאפשרות לחתוך מפסידים, והסדרה הארוכה נותנת לקיחות נוספות.</li>
        <li><strong>העריכו מחדש את היד</strong> במהלך המכרז. <em>שדרגו</em> אותה בגלל חוסרים וסינגלטונים כשיש התאמה, בגלל אסים ומלכים (קונטרולים), ובגלל הונורים בסדרות של השותף.
        <em>הורידו</em> את הערכתה בגלל הונורים מבוזבזים, כמו K-Q מול סינגלטון ידוע של השותף.</li>
        <li><strong>בכל סדרה צדדית יש קונטרול</strong>, לפחות בסיבוב השני: אס או חוסר זוכים בסיבוב הראשון, מלך או סינגלטון עוצרים את השני. אחרת היריבים יכולים לקחת שתי לקיחות מהירות.</li>
        <li><strong>חסר לכל היותר אס אחד</strong> לסלאם קטן (אף אחד לסלאם גדול).</li>
      </ul>
      <h4>טעויות נפוצות</h4>
      <ul>
        <li><strong>לספור רק נקודות:</strong> הונורים מול קוצר של השותף לא לוקחים לקיחות.</li>
        <li><strong>לשאול על אסים כשיש סדרה בלי קונטרול:</strong> התשובה אומרת <em>כמה</em> אסים יש לשותף, לא <em>אילו</em>. עם שני מפסידים מהירים בסדרה שאף אחד לא הראה, הכריזו קודם קיו-ביד.</li>
        <li><strong>לשאול על אסים עם חוסר:</strong> לא תדעו אם האס של השותף הוא האס שאתם צריכים.</li>
        <li><strong>לעבור את הרמה הבטוחה:</strong> ודאו שכל תשובה עדיין משאירה לכם חוזה שאפשר לבצע.</li>
      </ul>
      <h4>רשימת בדיקה ליד השולחן</h4>
      <ol>
        <li>יש לנו מספיק נקודות, או לקיחות, ביחד?</li>
        <li>יש לנו התאמה בטוחה בשליט (או ידיים מאוזנות למשחק בללא שליט)?</li>
        <li>יש קונטרול בכל הסדרות הצדדיות?</li>
        <li>יש לנו מספיק קלפי מפתח?</li>
      </ol>
      <h4>הכלים לסלאם</h4>
      <ul>
        <li><strong>4NT כמותי:</strong> הזמנה ל-6NT עם ידיים מאוזנות.</li>
        <li><strong>בלאקווד:</strong> שאלה על אסים (ובגרסת קלפי המפתח, גם על המלך והמלכה בשליט).</li>
        <li><strong>קיו-ביד:</strong> מראה קונטרול בסדרה צדדית.</li>
        <li><strong>ספלינטר:</strong> מראה סינגלטון או חוסר בסדרה צדדית.</li>
      </ul>
      <div class="bid-example" data-bid="slam-overview"></div>
      <h3 data-key="slam-quant">4NT כמותי</h3>
      <p>כשההכרזה האחרונה של השותף הייתה ללא שליט ולא סוכם על שליט, <strong>4NT אינו בלאקווד</strong>. הוא טבעי: הוא מזמין ל-<strong>6NT</strong>.
      השותף עובר עם מינימום ומכריז 6NT עם מקסימום. צריך בערך 33 נק' ביחד.</p>
      <table class="tbl">
        <tr><th>הנקודות שלכם, יד מאוזנת</th><th>מול 1NT (15-17)</th><th>מול 2NT (20-22)</th></tr>
        <tr><td>הזמנה ל-6NT</td><td>16-17: <strong>4NT</strong></td><td>11-12: <strong>4NT</strong></td></tr>
        <tr><td>סלאם קטן</td><td>18-19: <strong>6NT</strong></td><td>13-14: <strong>6NT</strong></td></tr>
        <tr><td>הזמנה ל-7NT (מחייב 6NT)</td><td>20-21: <strong>5NT</strong></td><td>15-16: <strong>5NT</strong></td></tr>
        <tr><td>סלאם גדול</td><td>22 ומעלה: <strong>7NT</strong></td><td>17 ומעלה: <strong>7NT</strong></td></tr>
      </table>
      <p>כך גם בהמשך המכרז: אחרי <bdi dir="ltr" class="nowrap">${B('1D')} – ${B('1S')} – 2NT</bdi>, העלאה ל-4NT מזמינה ל-6NT.</p>
      <h4>גרבר: שאלה על אסים מול ללא שליט</h4>
      <p>מול 1NT או 2NT של השותף, קפיצה ל-<strong>${B('4C')}</strong> (<strong>גרבר</strong>) שואלת על אסים, כי שם 4NT הוא כמותי. השותף עונה במדרגות:</p>
      <table class="tbl">
        <tr><th>אסים</th><th>תשובה לגרבר (${B('4C')})</th></tr>
        <tr><td>0 או 4</td><td>${B('4D')}</td></tr>
        <tr><td>1</td><td>${B('4H')}</td></tr>
        <tr><td>2</td><td>${B('4S')}</td></tr>
        <tr><td>3</td><td>4NT</td></tr>
      </table>
      <p>אחר כך ${B('5C')} שואל על מלכים באותה דרך.</p>
      <div class="bid-example" data-bid="slam-quant"></div>
      <h3 data-key="slam-cue">קיו-בידים</h3>
      <p>אחרי שסוכם על שליט והמכרז מחייב למשחק מלא, הכרזה בסדרה חדשה ברמה 4 (או 5) אינה סדרה שרוצים לשחק בה.
      זהו <strong>קיו-ביד</strong> (<em>הכרזת קונטרול</em>): הוא מראה <strong>קונטרול בסדרה</strong> ועניין בסלאם.</p>
      <ul>
        <li><strong>קונטרול בסיבוב הראשון</strong> (אס או חוסר) מראים קודם. בהמשך המכרז, קיו-ביד יכול להראות קונטרול בסיבוב השני (מלך או סינגלטון).</li>
        <li><strong>הזולה קודם:</strong> הראו את הקונטרולים לפי הסדר. <strong>דילוג על סדרה שולל קונטרול</strong> בה.</li>
        <li><strong>הכרזת השליט</strong> ברמה הזולה ביותר אומרת "אין לי עוד מה להראות": הכרזת עצירה, אלא אם השותף ממשיך.</li>
      </ul>
      <p>קיו-בידים עונים על השאלה שבלאקווד לא עונה עליה: <strong>האם כל סדרה מכוסה?</strong> אם לאף אחד מכם אין קונטרול בסדרה, היריבים יכולים לקחת בה שתי לקיחות, לא משנה כמה אסים יש לכם.</p>
      <table class="tbl">
        <tr><th>הכרזה</th><th>משמעות</th></tr>
        <tr><td>${B('1S')}</td><td>הפותח</td></tr>
        <tr><td>2NT</td><td>ג'קובי 2NT: 4 ספייד ומעלה, 13 נק' ומעלה, מחייב למשחק מלא</td></tr>
        <tr><td>${B('3S')}</td><td>18 נק' ומעלה, בלי קוצר: עניין בסלאם</td></tr>
        <tr><td>${B('4C')}</td><td>קיו-ביד: קונטרול בקלאב</td></tr>
        <tr><td>${B('4H')}</td><td>קיו-ביד: קונטרול בהארט. הדילוג על ${B('4D')} <strong>שולל</strong> קונטרול בדיאמונד</td></tr>
        <tr><td>4NT</td><td>למשיב יש קונטרול בדיאמונד, כך שכל סדרה מכוסה: עכשיו שואלים על קלפי מפתח</td></tr>
      </table>
      <p>אילו גם למשיב לא היה קונטרול בדיאמונד, הוא היה עוצר ב-${B('4S')}: שני מפסידים בדיאמונד יכולים להפיל כל סלאם.</p>
      <div class="bid-example" data-bid="slam-cue"></div>
      <h3 data-key="slam-rkcb">בלאקווד קלפי מפתח (Roman Key Card)</h3>
      <p><strong>בלאקווד</strong> הוא 4NT אחרי שסוכם על שליט. בגרסה הפשוטה הוא שואל כמה <strong>אסים</strong> יש לשותף:</p>
      <table class="tbl">
        <tr><th>אסים</th><th>תשובה לבלאקווד (4NT)</th></tr>
        <tr><td>0 או 4</td><td>${B('5C')}</td></tr>
        <tr><td>1</td><td>${B('5D')}</td></tr>
        <tr><td>2</td><td>${B('5H')}</td></tr>
        <tr><td>3</td><td>${B('5S')}</td></tr>
      </table>
      <p><strong>בלאקווד קלפי מפתח</strong> (RKCB) טוב יותר. הוא סופר <strong>חמישה קלפי מפתח</strong>: ארבעת האסים ו<strong>מלך השליט</strong>, וגם מספר על <strong>מלכת השליט</strong>.
      בקורס הזה משתמשים בתשובות הנפוצות <strong>1430</strong>:</p>
      <table class="tbl">
        <tr><th>תשובה ל-4NT</th><th>קלפי מפתח</th></tr>
        <tr><td>${B('5C')}</td><td>1 או 4</td></tr>
        <tr><td>${B('5D')}</td><td>0 או 3</td></tr>
        <tr><td>${B('5H')}</td><td>2, בלי מלכת השליט</td></tr>
        <tr><td>${B('5S')}</td><td>2, עם מלכת השליט</td></tr>
      </table>
      <p>המכרז עד כה כמעט תמיד מגלה איזה משני המספרים יש לשותף (1 או 4, 0 או 3).</p>
      <ul>
        <li><strong>שאלה על מלכת השליט:</strong> אחרי ${B('5C')} או ${B('5D')}, הסדרה הבאה (לא השליט) שואלת עליה. בלי המלכה, השותף מכריז את השליט ברמה הזולה ביותר; עם המלכה, הוא מכריז גבוה יותר.
        עם 10 שליטים ומעלה ביחד, התייחסו למלכה כאילו היא אצלכם: הסדרה בדרך כלל תרוץ בכל מקרה.</li>
        <li><strong>אחר כך החליטו:</strong> חסרים שני קלפי מפתח, עצרו ברמה 5. חסר אחד, הכריזו סלאם קטן. לא חסר אף אחד, ויש לכם את מלכת השליט, שקלו סלאם גדול (ראו כלים לסלאם גדול).</li>
        <li><strong>אל תשתמשו בו</strong> עם חוסר, או עם שני מפסידים מהירים בסדרה שאף אחד לא הראה: הכריזו קיו-ביד במקום.</li>
      </ul>
      <p>לדוגמה, אחרי <bdi dir="ltr" class="nowrap">${B('1H')} – ${B('3H')} – 4NT – ${B('5H')}</bdi>, לשותף יש 2 קלפי מפתח ואין לו את ה-${H}Q. אם יש לכם שני קלפי מפתח ואת ה-${H}Q, חסר קלף מפתח אחד: הכריזו ${B('6H')}.</p>
      <div class="bid-example" data-bid="slam-rkcb"></div>
      <h3 data-key="slam-splinter">ספלינטר</h3>
      <p><strong>ספלינטר</strong> הוא <strong>קפיצה כפולה בסדרה חדשה</strong>, הכרזה לא רגילה. הוא מראה:</p>
      <ul>
        <li><strong>4 קלפים ומעלה בתמיכה</strong> בסדרה של השותף;</li>
        <li><strong>כוח למשחק מלא</strong> (בערך 10-14 נק' אצל המשיב);</li>
        <li><strong>סינגלטון או חוסר</strong> בסדרה שהכרזתם.</li>
      </ul>
      <p>מול ${B('1S')}, ${B('4C')} ו-${B('4D')} הם ספלינטר (ואצל זוגות רבים גם ${B('4H')}). מול ${B('1H')}, ${B('3S')}, ${B('4C')} ו-${B('4D')} הם ספלינטר.
      גם הפותח יכול להכריז ספלינטר: אחרי <bdi dir="ltr" class="nowrap">${B('1D')} – ${B('1S')}</bdi>, קפיצה ל-${B('4C')} מראה ארבעה ספייד וקלאב קצר, עם בערך 15-19 נק'.</p>
      <p>השותף מסתכל אז על הקלפים שלו בסדרה הקצרה. <strong>הונורים שם מבוזבזים</strong>; קלפים קטנים והאס טובים, כי אפשר לחתוך אותם או לזכות בסיבוב הראשון.</p>
      <table class="tbl">
        <tr><th>הפותח, אחרי <bdi dir="ltr" class="nowrap">${B('1S')} – ${B('4D')}</bdi></th><th>דיאמונד</th><th>החלטה</th></tr>
        <tr><td><bdi dir="ltr">${S}A Q 8 6 4<br>${H}K J 3<br>${D}7 5 2<br>${C}A 4</bdi></td><td>קטנים: אין נקודות מבוזבזות</td><td>חפשו סלאם: קיו-ביד או שאלה על קלפי מפתח</td></tr>
        <tr><td><bdi dir="ltr">${S}A Q 8 6 4<br>${H}7 5 2<br>${D}K J 3<br>${C}A 4</bdi></td><td>K-J מבוזבזים מול הסינגלטון</td><td>עצרו ב-${B('4S')}</td></tr>
      </table>
      <p>לשתי הידיים אותן 14 נק', אבל רק הראשונה מתאימה היטב ליד של השותף.</p>
      <div class="bid-example" data-bid="slam-splinter"></div>
      <h3 data-key="slam-grand">כלים לסלאם גדול</h3>
      <p>סלאם גדול צריך <strong>13 לקיחות</strong>: את כל חמשת קלפי המפתח ואת מלכת השליט, ואף מפסיד. סלאם קטן שמתבצע שווה הרבה יותר מסלאם גדול שנופל, ולכן הכריזו שבע רק כשאפשר לספור שלוש עשרה לקיחות.</p>
      <ul>
        <li><strong>5NT שואל על מלכים.</strong> אחרי בלאקווד, 5NT מבטיח שלצד שלכם יש את כל קלפי המפתח (ואת מלכת השליט) ושואל על מלכים מחוץ לשליט:
        ${B('6C')} = 0, ${B('6D')} = 1, ${B('6H')} = 2, ${B('6S')} = 3. השותף יכול גם להכריז ישר סלאם גדול כשיש מספיק לקיחות.</li>
        <li><strong>כפייה לסלאם גדול (Grand Slam Force):</strong> קפיצה ל-<strong>5NT</strong> בלי 4NT לפניה שואלת רק על השליטים: השותף מכריז <strong>7</strong> בשליט עם שניים משלושת ההונורים העליונים (A, K, Q), ו-<strong>6</strong> אחרת.</li>
        <li><strong>7NT או שבע בסדרה?</strong> עם סדרה ארוכה שרצה, וקונטרול בכל הסדרות, 7NT שווה יותר ומונע חיתוך. אחרת שחקו בהתאמה בשליט.</li>
      </ul>
      <div class="bid-example" data-bid="slam-grand"></div>`,
  },
  {
    title: 'טכניקות מתקדמות',
    parts: true,
    body: `
      <p>כשהיסודות כבר נוחים, הטכניקות האלה זוכות בלקיחות בידיים קשות יותר. שתי האחרונות, לחץ ומשחקי סיום, זוכות בלקיחות שנראות בלתי אפשריות.</p>
      <h3 data-key="entryplays">יצירת כניסות</h3>
      <p>סדרה ארוכה בדומם לא שווה כלום אם אי אפשר להגיע אליה. כשחסרות לדומם כניסות, אפשר <strong>ליצור</strong> אותן.</p>
      <ul>
        <li><strong>עלייה על הקלף שלכם</strong>: עם K-Q מול A-J-10-9-x-x, ממשו את המלך, ואז עלו על המלכה עם האס. הדומם זוכה בסיבוב השני ומריץ את הסדרה.</li>
        <li><strong>זכו בלקיחה הראשונה ביד הנכונה</strong>: אם אפשר לזכות בשתי הידיים, זכו ביד שלכם ושמרו את הקלף הגבוה של הדומם ככניסה למאוחר יותר.</li>
        <li><strong>השלכת קלף חוסם</strong>: השליכו קלף גבוה שחוסם מהיד שלכם על זוכה בסדרה אחרת, כך שהוא כבר לא חוסם את הסדרה של הדומם.</li>
        <li><strong>עקיפה בשביל כניסה</strong>: לפעמים כדאי לעקוף לא בשביל הלקיחה שהעקיפה זוכה בה, אלא כי היא מביאה אתכם ליד שאתם צריכים.</li>
      </ul>
      <div class="deal-example" data-deal="entryplays"></div>
      <p class="part-practice" data-topic="entryplays"></p>
      <h3 data-key="safety">משחקי ביטחון</h3>
      <p><strong>משחק ביטחון</strong> מוותר על סיכוי ללקיחה נוספת כדי להגן על החוזה מפני חלוקה רעה.</p>
      <ul>
        <li>ספרו קודם כמה לקיחות אתם <strong>צריכים</strong> מהסדרה, ולא כמה אפשר לקחת.</li>
        <li>אחר כך שאלו מה עלול להשתבש: הונור בודד, או חלוקה של 4-1 או 5-0. בחרו סדר משחק שעדיין נותן לכם את הלקיחות שאתם צריכים.</li>
        <li>דוגמה טיפוסית: עם A-K-J-10-x מול x-x-x, ממשו את האס לפני העקיפה. זה לא עולה כלום, וזה זוכה כשהמלכה בודדת.</li>
      </ul>
      <p>בידיים לתרגול רואים את כל הקלפים, כך שהדרך הבטוחה היא גם הדרך שעובדת.</p>
      <div class="deal-example" data-deal="safety"></div>
      <p class="part-practice" data-topic="safety"></p>
      <h3 data-key="trumps">שליטה בשליטים</h3>
      <p>השליטים שלכם מונעים מהמגינים לממש את הסדרה הארוכה שלהם. <strong>שליטה בשליטים</strong> פירושה לשמור שליט לתפקיד הזה. אפשר לאבד אותה כשלמגן יש <strong>יותר שליטים ממה שציפיתם</strong> (חלוקה 4-1), או כשהמגינים ממשיכים להוביל את הסדרה הארוכה שלהם כדי לאלץ אתכם לחתוך, עד שלאחד מהם יש יותר שליטים מאשר לכם.</p>
      <ul>
        <li>כשהשליטים מתחלקים רע, <strong>הפסיקו להוציא שליטים</strong> כשלמגינים נשאר רק <em>השליט הגבוה</em>, הגבוה מכל השליטים שנשארו. הוא ייקח לקיחה בכל מקרה, וכדי להוציא אותו תצטרכו להשתמש גם באחד מהשליטים שלכם.</li>
        <li>פתחו את הלקיחות שלכם בסדרה צדדית כל עוד יש לכם שליט לחתוך את הסדרה שלהם. אחרי שהסדרה הצדדית מבוססת, הריצו אותה כדי לאלץ את המגן לחתוך עם השליט הגבוה שלו: הסדרה הצדדית משמשת לכם <em>רזרבת שליטים</em>.</li>
        <li>כשאפשר, חתכו את הסדרה של המגינים ביד עם פחות שליטים, ושמרו על היד הארוכה בשליט.</li>
        <li>לפעמים עדיף לא לחתוך בכלל: השליכו מפסיד במקום, ושמרו על אורך השליטים שלכם.</li>
      </ul>
      <div class="deal-example" data-deal="trumps"></div>
      <p class="part-practice" data-topic="trumps"></p>
      <h3 data-key="reversal">היפוך דומם</h3>
      <p>בדרך כלל חותכים בדומם, ביד עם פחות שליטים. חיתוך ביד הארוכה בשליט לא מוסיף לקיחות, כי השליטים האלה היו זוכים בכל מקרה. <strong>היפוך דומם</strong> הופך את זה: חותכים כמה פעמים ביד <em>שלכם</em>, עד שנשארים בה פחות שליטים מאשר בדומם, ואז מוציאים שליטים עם השליטים של <strong>הדומם</strong>.</p>
      <ul>
        <li>חפשו את זה כשלדומם אין סדרה קצרה לחתוך בה, אבל ל<strong>כם</strong> יש סדרה קצרה שבה הדומם ארוך.</li>
        <li>השליטים של הדומם צריכים להיות <strong>חזקים מספיק כדי להוציא את השליטים של המגינים</strong>, כמו K-Q-J.</li>
        <li>ספרו את הכניסות לדומם: בכל חיתוך מובילים את הסדרה מהדומם. השליטים של הדומם הם לעתים קרובות הכניסות.</li>
        <li>ספרו את הלקיחות בשליט: עם חמישה שליטים ביד שלכם ושלושה בדומם, שלושה חיתוכים ביד שלכם ועוד שלושת השליטים של הדומם הם <strong>שש</strong> לקיחות בשליט במקום חמש.</li>
      </ul>
      <div class="deal-example" data-deal="reversal"></div>
      <p class="part-practice" data-topic="reversal"></p>
      <h3 data-key="danger">היד המסוכנת</h3>
      <p>לעתים קרובות רק מגן אחד יכול להזיק לכם: זה שיכול לממש זוכים, או להוביל דרך ההונור שלכם. המגן הזה הוא <strong>היד המסוכנת</strong>, והשני הוא <strong>היד הבטוחה</strong>. תכננו את המשחק כך שאם אתם חייבים למסור את ההובלה, תמסרו אותה ליד הבטוחה. זה נקרא <em>משחק הימנעות</em>.</p>
      <ul>
        <li>בללא שליט, אחרי השהיה, המגן שעוד נשארו לו קלפים בסדרה הארוכה הוא היד המסוכנת.</li>
        <li>אם אפשר לעקוף לשני הכיוונים, בחרו בעקיפה שאם היא מפסידה, היא <strong>מפסידה ליד הבטוחה</strong>.</li>
        <li>אם אתם חייבים למסור לקיחה בסדרה, מסרו אותה ליד הבטוחה: עקפו לכיוונה, או ותרו כשהיא חייבת לזכות בלקיחה.</li>
        <li>הובילו לעבר הונור כמו K-x, כדי שהיד המסוכנת לא תוכל להוביל דרכו.</li>
      </ul>
      <div class="deal-example" data-deal="danger"></div>
      <p class="part-practice" data-topic="danger"></p>
      <h3 data-key="timing">תזמון</h3>
      <p>בללא שליט, הכרוז והמגינים מתחרים לעתים קרובות מי יפתח קודם את הסדרה הארוכה שלו. <strong>תזמון</strong> הוא בחירת סדר המשחק כך שתנצחו במרוץ.</p>
      <ul>
        <li>ספרו את העוצרים שלכם בסדרה הארוכה של המגינים: בכל פעם שהם מקבלים את ההובלה, הם יכולים להוציא אחד מהם.</li>
        <li>כשאתם חייבים למסור את ההובלה פעמיים, <strong>הוציאו קודם את הכניסה של המגן עם הסדרה הארוכה</strong>, כל עוד יש לכם עוצר. הסדרה הארוכה נפתחת, אבל למגן הזה אין איך לקבל את ההובלה ולממש אותה.</li>
        <li>כשהמגן השני מקבל את ההובלה מאוחר יותר, לא נשארו לו קלפים בסדרה הארוכה להוביל.</li>
        <li><strong>היעזרו במכרז כדי למצוא את הכניסות.</strong> אם מגן הכריז סדרה שבה כל הקלפים הגבוהים אצלכם חוץ מהאס, האס אצל המגן הזה.</li>
        <li>לפני שאתם משחקים ללקיחה הראשונה, ספרו כמה פעמים אתם חייבים למסור את ההובלה, וכמה פעמים המגינים צריכים אותה.</li>
      </ul>
      <div class="deal-example" data-deal="timing"></div>
      <p class="part-practice" data-topic="timing"></p>
      <h3 data-key="loseronloser">מפסיד על מפסיד</h3>
      <p>לפעמים התשובה הטובה ביותר לזוכה של מגן היא <strong>לא לחתוך אותו</strong>. במקום זה, השליכו עליו מפסיד מסדרה אחרת: אתם מפסידים לקיחה שהייתם מפסידים בכל מקרה, ונפטרים ממפסיד. זה נקרא <strong>מפסיד על מפסיד</strong>.</p>
      <ul>
        <li>אל תחתכו בדומם כשהמגן הבא יכול <strong>לחתוך מעל</strong>: המגינים זוכים בלקיחה בכל מקרה, והשליט של הדומם מתבזבז.</li>
        <li>השליכו מפסיד שתוכלו לטפל בו אחר כך, למשל מ-x-x-x מול A-K-x: כשלדומם נשארים רק שני קלפים בסדרה, הוא יכול לחתוך את הקלף השלישי שלכם.</li>
        <li>מפסיד על מפסיד גם שומר על אורך השליטים שלכם כשמגן מנסה לקצר אתכם, ויכול להרחיק את היד המסוכנת מההובלה.</li>
      </ul>
      <div class="deal-example" data-deal="loseronloser"></div>
      <p class="part-practice" data-topic="loseronloser"></p>
      <h3 data-key="restricted">בחירה מוגבלת</h3>
      <p>כשמגן משחק הונור שהיה יכול להיות אחד משני קלפים שווים, כמו ה-Q מתוך <bdi dir="ltr">Q-J</bdi>, הניחו שלמגן <strong>לא הייתה ברירה</strong>: ההונור היה <strong>סינגלטון</strong>. זה <strong>עקרון הבחירה המוגבלת</strong>.</p>
      <p><strong>דוגמה:</strong> לדומם יש <bdi dir="ltr" class="holding">A-K-10-9-5</bdi> ולכם <bdi dir="ltr" class="holding">4-3-2</bdi>; אצל המגינים ה-Q, ה-J, ה-8, ה-7 וה-6. אתם מובילים לאס, ומזרח משחק את <strong>המלכה</strong>. אחר כך אתם מובילים שוב לכיוון הדומם, ומערב משחק נמוך. האם לשחק את המלך, בתקווה שלמזרח היו <bdi dir="ltr">Q-J</bdi>, או לעקוף עם ה-10, בתקווה שהמלכה הייתה סינגלטון?</p>
      <table class="tbl">
        <tr><th>למזרח היו</th><th>מה מזרח משחק מתחת לאס</th><th>המשחק הנכון</th></tr>
        <tr><td><bdi dir="ltr" class="holding">Q</bdi> (סינגלטון)</td><td>את ה-Q, תמיד: אין לו ברירה</td><td><strong>עקיפה עם ה-10</strong></td></tr>
        <tr><td><bdi dir="ltr" class="holding">Q-J</bdi></td><td>את ה-Q או את ה-J, כל אחד בחצי מהפעמים</td><td>לשחק את המלך</td></tr>
      </table>
      <p>סינגלטון Q ו-<bdi dir="ltr">Q-J</bdi> סבירים בערך באותה מידה לפני המשחק. אבל עם <bdi dir="ltr">Q-J</bdi> מזרח משחק את ה-J בחצי מהפעמים, ולכן כשה-Q מופיעה, הסינגלטון הוא ההימור הטוב יותר: בערך <strong>62% מול 38%</strong>. <strong>עקפו.</strong></p>
      <p>כך גם עם כל שני קלפים שווים (<bdi dir="ltr">K-Q</bdi>, <bdi dir="ltr">Q-J</bdi>, <bdi dir="ltr">J-10</bdi>): כשמגן משחק אחד מהם, שחקו כאילו יש לו סינגלטון, ולא גם את הקלף השני.</p>
      <div class="deal-example" data-deal="restricted"></div>
      <h3 data-key="squeeze">לחץ</h3>
      <p><strong>לחץ</strong> (סקוויז) מייצר לקיחה יש מאין. אתם מממשים זוכה, ומגן ששומר על שתי סדרות נאלץ להשליך. על איזו שמירה שלא יוותר, אחד הקלפים שלכם הופך לזוכה.</p>
      <p>לחץ צריך ארבעה דברים:</p>
      <ul>
        <li><strong>שני איומים.</strong> <em>איום</em> הוא קלף שהיה זוכה אילו השמירה בסדרה שלו הייתה נעלמת: ה-♥J שלכם כשלמגן יש ♥K-Q, או ה-♦Q שלכם כשלמגן יש את ה-♦K.</li>
        <li><strong>מגן אחד ששומר על שני האיומים.</strong> המגן הזה הוא <em>הקורבן</em>.</li>
        <li><strong>הספירה.</strong> לפני שהלחץ מתחיל, אתם צריכים להיות מסוגלים לזכות בכל הלקיחות שנשארו פרט לאחת. אם יש לכם שני מפסידים, מסרו אחד קודם (<em>תיקון הספירה</em>), כדי שלקורבן לא יהיה קלף מיותר להשליך.</li>
        <li><strong>כניסות.</strong> אחרי שהקורבן משליך, אתם עדיין צריכים להגיע לאיום שהפך לזוכה. בדרך כלל לאחד האיומים יש זוכה משלו, כמו ♥A-J.</li>
      </ul>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="simple">דוגמה</button></p>
      <p>הזוכה האחרון שאתם מממשים הוא <strong>קלף הלחץ</strong>. לחץ <em>מבוסס מיקום</em> עובד רק נגד המגן שמשליך <em>לפני</em> היד שמחזיקה את האיומים. לחץ <em>אוטומטי</em> עובד נגד כל אחד מהמגינים, כי ליד שמול קלף הלחץ יש קלף מיותר להשליך.</p>
      <p>כלל האצבע: <strong>ממשו קודם את הזוכים בסדרות האחרות, ושמרו את האיומים</strong>. אחר כך הסתכלו מה הקורבן משליך.</p>
      <div class="deal-example" data-deal="squeeze"></div>
      <h4>לחץ כפול</h4>
      <p>ב<strong>לחץ כפול</strong> קלף אחד לוחץ את שני המגינים. כל מגן שומר לבדו על איום אחד (מערב על איום בצפון, מזרח על איום בדרום), ו<em>שניהם</em> שומרים על סדרה שלישית.
      כשאתם מממשים את קלף הלחץ, כל מגן חייב לשמור את השמירה שלו, ולכן שניהם משליכים קלף בסדרה המשותפת, והקלף האחרון שלכם בה זוכה.</p>
      <p>צריך שלושה איומים: אחד נגד כל מגן, ואיום משותף שיש לו זוכה וכניסה משלו, כמו ♠A-9 מול ספייד קטן.
      מערב, שמשחק לפני צפון, נלחץ ראשון. צפון משליך אז את האיום שכבר לא צריך, ומזרח, שמשחק אחרי צפון, נלחץ אחריו.</p>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="double">דוגמה</button></p>
      <h4>לחץ משולש</h4>
      <p>ב<strong>לחץ משולש</strong> מגן אחד שומר על <em>שלוש</em> סדרות. קלף הלחץ מאלץ אותו לוותר על שמירה אחת. ממשו את הסדרה הזו, והזוכה האחרון בה לוחץ אותו שוב בשתי הסדרות שנשארו.
      כך לחץ משולש יכול לזכות ב<strong>שתי</strong> לקיחות נוספות.</p>
      <p>צריך איום בכל אחת משלוש הסדרות, ומספיק כניסות כדי לממש את הסדרה שהמגן ויתר עליה ועדיין להגיע לאיום האחרון. איומים טיפוסיים הם A-J מול קלף קטן כשלמגן יש K-Q.</p>
      <p><button class="btn secondary" type="button" data-squeeze-diagram="triple">דוגמה</button></p>
      <h4>לחץ שליט</h4>
      <p>בחוזה שליט, שמירה שהייתה בטוחה בלי שליט יכולה להיכשל, כי אתם יכולים <strong>לחתוך</strong> אותה החוצה. ב<strong>לחץ שליט</strong> אחד משני האיומים הוא סדרה כזו: צריך לחתוך בה פעם או פעמיים כדי לפתח זוכה.</p>
      <p>קלף הלחץ הוא לרוב שליט. המגן חייב לשמור את כל הקלפים בסדרה הארוכה, אחרת תחתכו אותה החוצה, וגם את השמירה שלו בסדרה השנייה. שמרו שליט לחיתוך, וכניסה כדי להגיע לקלף שפיתחתם.</p>
      <div class="deal-example" data-deal="trumpsqueeze"></div>
      <p class="part-practice" data-topic="squeeze"></p>
      <h3 data-key="endplay">ניקוי ומשחקי סיום</h3>
      <p><strong>משחק סיום</strong> (אנדפליי, או <em>הכנסה</em>) מכניס מגן להובלה כשכל קלף שהוא יכול להוביל עוזר לכם. זה הפתרון כשעקיפה צפויה להיכשל.</p>
      <p>הדפוס הנפוץ הוא <strong>ניקוי והכנסה</strong>:</p>
      <ol>
        <li><strong>ניקוי:</strong> ממשו או חתכו את הסדרות הצדדיות, כך שלמגן לא יישאר קלף בטוח להוביל.</li>
        <li><strong>הכנסה:</strong> תנו למגן לקיחה שהוא חייב לזכות בה.</li>
        <li><strong>איסוף:</strong> עכשיו הוא חייב להוביל לתוך המזלג שלכם (כמו A-Q, ששווה שתי לקיחות כשמובילים <em>אליו</em>), או לתת לכם <em>חיתוך והשלכה</em>.</li>
      </ol>
      <p><strong>חיתוך והשלכה</strong> קורה כשמגן מוביל סדרה ששתי הידיים שלכם ריקות בה. חותכים ביד אחת ומשליכים מפסיד מהיד השנייה. לכן, בחוזה בשליט, שומרים שליט <em>בשתי</em> הידיים לקראת משחק הסיום.</p>
      <p>הסדר חשוב. אם תממשו מוקדם מדי את הזוכה האחרון בסדרה צדדית, המגן עלול להיפטר מהקלף שתכננתם להכניס אותו איתו (<em>השלכת קלף גובה</em>), או לשמור קלף בטוח להוביל.</p>
      <div class="deal-example" data-deal="endplay"></div>
      <p class="part-practice" data-topic="endplay"></p>
      <p class="lesson-outro">לכל טכניקה יש ידיים משלה לתרגול בלשונית "משחק הכרוז", מול הגנה מושלמת.</p>`,
    tryIt: 'declarer',
  },
  {
    title: 'מילון מונחים',
    glossary: true,
    body: `
      <p>מונחי הברידג' שמופיעים בשיעורים. בשיעורים, הקישו על מילה עם קו תחתון כדי לראות את פירושה.</p>
      <div class="glossary-page"></div>`,
  },
];

const LESSONS = L(LESSONS_EN, LESSONS_HE);

// The "watch a deal" example in the first lesson: deals a shuffled deck one card at a time,
// clockwise from the dealer's left, and shows all four hands.
const DealDemo = (() => {
  let timer = null, dealer = 3;

  function mount(box) {
    clearTimeout(timer);
    box.innerHTML = `<p><button class="btn" type="button">${L('Deal a hand', 'חלקו יד')}</button></p>`;
    box.querySelector('button').addEventListener('click', () => deal(box, true));
  }

  // The first deal is animated so you can watch it; "Next hand" shows the new hands at once.
  function deal(box, animate) {
    clearTimeout(timer);
    dealer = (dealer + 1) % 4;
    box.innerHTML = `
      <div class="table puzzle-table deal-table">
        ${[0, 3, 1, 2].map(s => `<div class="seat ${['north', 'east', 'south', 'west'][s]}" data-seat="${s}"></div>`).join('')}
        <div class="deal-center"></div>
      </div>
      <p><button class="btn" type="button" disabled>${L('Next hand →', 'היד הבאה ←')}</button></p>`;
    const next = box.querySelector('button');
    next.addEventListener('click', () => deal(box, false));
    box.querySelector('.deal-table').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const center = box.querySelector('.deal-center');
    const seats = [0, 1, 2, 3].map(s => box.querySelector(`[data-seat="${s}"]`));
    const deck = shuffle(makeDeck());
    const hands = [[], [], [], []];
    const show = seat => {
      const el = seats[seat];
      el.innerHTML = `<div class="seat-label"><strong>${SEAT_NAMES[seat]}</strong>${seat === dealer ? ` <span>${L('(dealer)', '(מחלק)')}</span>` : ''}</div>`;
      if (hands[seat].length) renderSuitRows(el, sortHand(hands[seat]));
      el.insertAdjacentHTML('beforeend', `<div class="muted">${L(`${hands[seat].length} cards`, `${hands[seat].length} קלפים`)}</div>`);
    };
    center.innerHTML = L(
      `${SEAT_NAMES[dealer]} deals, starting with the player on the left.`,
      `${SEAT_NAMES[dealer]} מחלק, החל מהשחקן משמאלו.`);
    [0, 1, 2, 3].forEach(show);
    const finish = () => {
      center.innerHTML = L(
        `All 52 cards are dealt: 13 each. Every deal is different; the dealer moves one seat clockwise for the next hand.`,
        `כל 52 הקלפים חולקו: 13 לכל שחקן. כל חלוקה שונה, ובחלוקה הבאה המחלק עובר מקום אחד בכיוון השעון.`);
      next.disabled = false;
      next.focus({ preventScroll: true });
    };
    if (!animate || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      deck.forEach((card, i) => hands[(dealer + 1 + i) % 4].push(card));
      [0, 1, 2, 3].forEach(show);
      finish();
      return;
    }
    let i = 0;
    const step = () => {
      if (!box.isConnected) return;
      const seat = (dealer + 1 + i) % 4;
      hands[seat].push(deck[i++]);
      show(seat);
      if (i < 52) timer = setTimeout(step, 15);
      else finish();
    };
    timer = setTimeout(step, 150);
  }

  return { mount };
})();

// Duplicate scoring of one contract, as rows of [what, how, points]; points are negative when the
// contract goes down. `ex` is a scoring example: contract like '4H', doubled 0/1/2, vulnerable, result.
function scoreRows(ex) {
  const level = Number(ex.contract[0]), strain = ex.contract[1];
  const { doubled, vulnerable: vul, result } = ex;
  const mult = [1, 2, 4][doubled];
  const dblWord = [L('', ''), L('doubled', 'דאבל'), L('redoubled', 'רידאבל')][doubled];
  const rows = [];
  if (result >= 0) {
    const per = 'CD'.includes(strain) ? 20 : 30;
    const base = strain === 'N' ? 40 + (level - 1) * 30 : level * per;
    let how = strain === 'N' ? (level > 1 ? `40 + ${level - 1} × 30` : '40') : `${level} × ${per}`;
    if (mult > 1) how = how.includes(' ') ? `(${how}) × ${mult}` : `${how} × ${mult}`;
    const trickScore = base * mult;
    rows.push([L(`Tricks bid (${bidHtml(ex.contract)})`, `לקיחות החוזה (${bidHtml(ex.contract)})`), how, trickScore]);
    if (trickScore >= 100) {
      rows.push([vul ? L('Game bonus, vulnerable', 'בונוס משחק מלא, פגיעים') : L('Game bonus, not vulnerable', 'בונוס משחק מלא, לא פגיעים'), '', vul ? 500 : 300]);
    } else {
      rows.push([L('Part-score bonus', 'בונוס חוזה חלקי'), '', 50]);
    }
    if (level === 6) rows.push([L('Small slam bonus', 'בונוס סלאם קטן'), '', vul ? 750 : 500]);
    if (level === 7) rows.push([L('Grand slam bonus', 'בונוס סלאם גדול'), '', vul ? 1500 : 1000]);
    if (doubled) rows.push([L(`For making a ${dblWord} contract`, `על ביצוע חוזה ב${dblWord}`), '', 50 * doubled]);
    if (result > 0) {
      const each = doubled ? (vul ? 200 : 100) * doubled : 'CD'.includes(strain) ? 20 : 30;
      const what = result === 1 ? L('Overtrick', 'לקיחה עודפת') : L('Overtricks', 'לקיחות עודפות');
      rows.push([doubled ? `${what} (${dblWord})` : what, `${result} × ${each}`, result * each]);
    }
  } else {
    const down = -result;
    if (!doubled) {
      const each = vul ? 100 : 50;
      rows.push([down === 1 ? L('Undertrick', 'לקיחה חסרה') : L('Undertricks', 'לקיחות חסרות'), `${down} × ${each}`, -down * each]);
    } else {
      // Doubled: 100 / 200 / 200 / 300... not vulnerable, 200 / 300 / 300... vulnerable; redoubled is twice that.
      const first = (vul ? 200 : 100) * mult / 2;
      const second = (vul ? 300 : 200) * mult / 2;
      const later = 300 * mult / 2;
      rows.push([L(`1st undertrick (${dblWord})`, `לקיחה חסרה ראשונה (${dblWord})`), '', -first]);
      const mid = vul ? down - 1 : Math.min(down - 1, 2);
      if (mid > 0) rows.push([vul ? L('Each further undertrick', 'כל לקיחה חסרה נוספת') : L('2nd and 3rd undertricks', 'לקיחות חסרות שנייה ושלישית'), `${mid} × ${second}`, -mid * second]);
      const rest = vul ? 0 : Math.max(down - 3, 0);
      if (rest > 0) rows.push([L('4th undertrick and on', 'לקיחה חסרה רביעית ואילך'), `${rest} × ${later}`, -rest * later]);
    }
  }
  return rows;
}

// The "Examples" in the scoring lesson: one contract at a time, with its score added up.
const ScoreDemo = (() => {
  const examples = () => (typeof PRACTICE !== 'undefined' && PRACTICE.scoringExamples) || [];
  const text = t => (t ? L(t.en || t.he, t.he || t.en) : '');
  const num = n => ltr(n < 0 ? `−${-n}` : `+${n}`);

  function mount(box) {
    if (!examples().length) { box.innerHTML = ''; return; }
    box.innerHTML = `<p><button class="btn" type="button">${L('Examples', 'דוגמאות')}</button></p>`;
    box.querySelector('button').addEventListener('click', () => render(box, 0));
  }

  function describe(ex) {
    const level = Number(ex.contract[0]);
    const tricks = 6 + level + ex.result;
    const dbl = [L('', ''), L(' doubled', ', דאבל'), L(' redoubled', ', רידאבל')][ex.doubled];
    const vul = ex.vulnerable ? L('vulnerable', 'פגיעים') : L('not vulnerable', 'לא פגיעים');
    let res;
    if (ex.result === 0) res = L(`made exactly (${tricks} tricks)`, `בוצע בדיוק (${tricks} לקיחות)`);
    else if (ex.result > 0) res = L(`made with ${ex.result} overtrick${ex.result > 1 ? 's' : ''} (${tricks} tricks)`,
      ex.result === 1 ? `בוצע עם לקיחה עודפת אחת (${tricks} לקיחות)` : `בוצע עם ${ex.result} לקיחות עודפות (${tricks} לקיחות)`);
    else res = L(`down ${-ex.result} (${tricks} tricks)`, `נפל ב-${-ex.result} (${tricks} לקיחות)`);
    return `<strong>${bidHtml(ex.contract)}${dbl}</strong>, ${vul}: ${res}`;
  }

  function render(box, i) {
    const list = examples();
    const ex = list[i];
    const rows = scoreRows(ex);
    const total = rows.reduce((t, r) => t + r[2], 0);
    const made = total > 0;
    box.innerHTML = `
      <div class="auction-demo-head">
        <span class="practice-count">${L(`Example ${i + 1} of ${list.length}`, `דוגמה ${i + 1} מתוך ${list.length}`)}</span>
        ${ex.note ? `<span>${text(ex.note)}</span>` : ''}
      </div>
      <div class="score-card ${made ? 'made' : 'down'}">
        <div class="score-title">${describe(ex)}</div>
        <table class="score-table">
          ${rows.map(([what, how, pts]) => `<tr><td>${what}</td><td class="how">${how ? ltr(how) : ''}</td><td class="pts">${num(pts)}</td></tr>`).join('')}
          <tr class="total"><td colspan="2">${made ? L("Total for declarer's side", 'סה"כ לצד הכרוז') : L("Total: declarer's side loses", 'סה"כ: צד הכרוז מפסיד')}</td><td class="pts">${num(total)}</td></tr>
        </table>
        ${made ? '' : `<div class="small">${L(`The defenders score ${-total}.`, `המגינים מקבלים ${-total}.`)}</div>`}
      </div>
      ${ex.why ? `<p>${text(ex.why)}</p>` : ''}
      <div class="drill-nav">
        <button class="btn secondary" type="button" data-act="prev" ${i === 0 ? 'disabled' : ''}>${L('← Previous example', '→ הדוגמה הקודמת')}</button>
        <button class="btn" type="button" data-act="next" ${i === list.length - 1 ? 'disabled' : ''}>${L('Next example →', 'הדוגמה הבאה ←')}</button>
      </div>`;
    box.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', () => {
      const which = btn.dataset.act;
      render(box, which === 'next' ? i + 1 : i - 1);
      const again = box.querySelector(`[data-act="${which}"]`);
      (again.disabled ? box.querySelector('[data-act]:not(:disabled)') : again).focus({ preventScroll: true });
    }));
  }

  return { mount };
})();

// The picture in "Declarer, dummy and defenders": a whole deal with South declaring 4♠, each
// seat framed and labeled by its role, and West's opening lead in the middle of the table.
const RolesDemo = (() => {
  const DEAL = {
    n: 'S:QT62 H:A85 D:K74 C:J92',
    e: 'S:853 H:642 D:T953 C:AT5',
    s: 'S:AKJ94 H:K7 D:A82 C:Q63',
    w: 'S:7 H:QJT93 D:QJ6 C:K874',
  };
  const LEAD = { suit: 'H', rank: 'Q' };

  function seat(area, name, role, cls, cards, rows) {
    const box = document.createElement('div');
    box.className = `roles-seat ${area} ${cls}`;
    box.innerHTML = `<div class="roles-label"><strong>${name}</strong> <span class="role-badge">${role}</span></div>`;
    (rows ? renderSuitRows : renderFan)(box, sortForTrump(cards, 'S'));
    return box;
  }

  function mount(box) {
    box.innerHTML = '';
    const table = document.createElement('div');
    table.className = 'roles-table';
    const west = parseHand(DEAL.w).filter(c => !(c.suit === LEAD.suit && c.rank === LEAD.rank));
    const center = document.createElement('div');
    center.className = 'roles-center';
    center.innerHTML = `<div class="roles-contract">${bidHtml('4S')} ${L('by South', 'של דרום')}</div>`;
    const lead = createCardEl({ ...LEAD, value: 12 });
    lead.classList.add('led');
    center.appendChild(lead);
    center.insertAdjacentHTML('beforeend', `<div class="roles-note">${L("West's opening lead", 'הובלת הפתיחה של מערב')}</div>`);
    table.append(
      seat('n', L('North', 'צפון'), L('Dummy: face up on the table, played by declarer', 'דומם: גלוי על השולחן, הכרוז משחק בו'), 'dummy', parseHand(DEAL.n)),
      seat('w', L('West', 'מערב'), L("Defender: on declarer's left, makes the opening lead", 'מגן: משמאל לכרוז, מבצע את הובלת הפתיחה'), 'defender leader', west, true),
      center,
      seat('e', L('East', 'מזרח'), L("Defender: West's partner", 'מגן: השותף של מערב'), 'defender', parseHand(DEAL.e), true),
      seat('s', L('South', 'דרום'), L("Declarer: plays both South's and North's cards", 'כרוז: משחק גם את הקלפים של דרום וגם של צפון'), 'declarer', parseHand(DEAL.s)));
    box.appendChild(table);
  }

  return { mount };
})();

// A small bidding box for the example windows: West, North, East, South, the dealer underlined,
// the calls so far, and a dashed "?" where you (South) are to call.
function askBox(dealer, calls) {
  const cols = [3, 0, 1, 2];
  const cells = Array(cols.indexOf(dealer)).fill('<td></td>');
  calls.forEach(c => cells.push(`<td>${bidHtml(c)}</td>`));
  cells.push('<td class="ask">?</td>');
  while (cells.length % 4) cells.push('<td></td>');
  const rows = [];
  for (let i = 0; i < cells.length; i += 4) rows.push(`<tr>${cells.slice(i, i + 4).join('')}</tr>`);
  const name = s => (s === 2 ? L('South (you)', 'דרום (אתם)') : SEAT_NAMES[s]);
  return `<table class="bid-box ap-box ask-box"><tr>${cols.map(s => `<th class="${s === dealer ? 'dealer' : ''}">${name(s)}</th>`).join('')}</tr>${rows.join('')}</table>`;
}

// The 1NT row of "Opening the bidding": a window with every range of a balanced hand, showing
// which ranges open in no-trump and which open a suit and show the range with the rebid.
const BalancedRanges = (() => {
  let dialog;

  function show() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog balanced-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    const B = bidHtml;
    const rows = L([
      ['12–14', `1 of a suit`, `${B('1N')} (or ${B('2N')} after partner's new suit at the 2-level)`],
      ['15–17', B('1N'), '—'],
      ['18–19', `1 of a suit`, `Jump to ${B('2N')} (or ${B('3N')} after partner's new suit at the 2-level)`],
      ['20–22', B('2N'), '—'],
      ['23–24', B('2C'), `${B('2N')} after partner's ${B('2D')}`],
      ['25–27', B('2C'), `${B('3N')} after partner's ${B('2D')}`],
    ], [
      ['12-14', 'אחת בסדרה', `${B('1N')} (או ${B('2N')} אחרי סדרה חדשה של השותף ברמת 2)`],
      ['15-17', B('1N'), '—'],
      ['18-19', 'אחת בסדרה', `קפיצה ל-${B('2N')} (או ${B('3N')} אחרי סדרה חדשה של השותף ברמת 2)`],
      ['20-22', B('2N'), '—'],
      ['23-24', B('2C'), `${B('2N')} אחרי ${B('2D')} של השותף`],
      ['25-27', B('2C'), `${B('3N')} אחרי ${B('2D')} של השותף`],
    ]);
    dialog.innerHTML = `
      <h3>${L('Balanced hands: every range', 'ידיים מאוזנות: כל הטווחים')}</h3>
      <p class="balanced-intro">${L(
        'A balanced hand bids no-trump. Three ranges open in no-trump. The ranges between them open a suit and show their strength with the no-trump rebid.',
        'יד מאוזנת מכריזה ללא שליט. שלושה טווחים פותחים בללא שליט. הטווחים שביניהם פותחים בסדרה ומראים את הכוח שלהם בהכרזה החוזרת בללא שליט.')}</p>
      <table class="tbl balanced-table">
        <tr><th>${L('HCP', "נק'")}</th><th>${L('Open', 'פתיחה')}</th><th>${L('Rebid', 'הכרזה חוזרת')}</th></tr>
        ${rows.map(([pts, open, rebid]) => `<tr class="${rebid === '—' ? 'nt-open' : ''}"><td>${pts}</td><td>${open}</td><td>${rebid}</td></tr>`).join('')}
      </table>
      <p class="balanced-intro">${L(
        `When you open a suit, choose it as usual: a 5-card major, otherwise your longer minor. If partner shows a fit for your major, or a major you also hold four of, support it instead of bidding no-trump.`,
        `כשפותחים בסדרה, בוחרים אותה כרגיל: מייגור של 5, אחרת המיינור הארוך יותר. אם השותף מראה התאמה למייגור שלכם, או מכריז מייגור שגם לכם יש בו ארבעה קלפים, תמכו בו במקום להכריז ללא שליט.`)}</p>`;
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    dialog.appendChild(close);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// The big-double row of "Overcalls": the balanced ranges after an opponent opens.
const OvercallBalanced = (() => {
  let dialog;

  function show() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog balanced-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    const B = bidHtml;
    const rows = L([
      ['15–18', B('1N'), '—'],
      ['19–21', 'Double', `${B('1N')} or ${B('2N')}: no-trump at the lowest level`],
      ['22–24', 'Double', `A jump in no-trump (${B('1H')} – X – ${B('1S')} – ${B('2N')})`],
    ], [
      ['15-18', B('1N'), '—'],
      ['19-21', 'דאבל', `${B('1N')} או ${B('2N')}: ללא שליט ברמה הנמוכה ביותר`],
      ['22-24', 'דאבל', `קפיצה בללא שליט (${B('1H')} – דאבל – ${B('1S')} – ${B('2N')})`],
    ]);
    dialog.innerHTML = `
      <h3>${L('Balanced hands after an opponent opens', 'ידיים מאוזנות אחרי פתיחה של היריבים')}</h3>
      <p class="balanced-intro">${L(
        'With a balanced hand and a stopper in their suit, 15–18 HCP overcalls 1NT. A stronger hand doubles first (a big double) and then bids no-trump; how high it bids shows its strength.',
        'עם יד מאוזנת ועוצר בסדרה שלהם, 15-18 נק\' מתערבים ב-1NT. יד חזקה יותר מכריזה קודם דאבל (דאבל גדול) ואחר כך ללא שליט; הגובה של ההכרזה מראה את הכוח.')}</p>
      <table class="tbl balanced-table">
        <tr><th>${L('HCP', "נק'")}</th><th>${L('First bid', 'הכרזה ראשונה')}</th><th>${L('Next bid', 'ההכרזה הבאה')}</th></tr>
        ${rows.map(([pts, first, next]) => `<tr class="${next === '—' ? 'nt-open' : ''}"><td>${pts}</td><td>${first}</td><td>${next}</td></tr>`).join('')}
      </table>`;
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    dialog.appendChild(close);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// The 2C row of "Opening the bidding": a window explaining the strong 2C opening and partner's responses.
const Strong2C = (() => {
  let dialog;

  function show() {
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog balanced-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    dialog.innerHTML = `
      <h3>${L(`Strong ${B('2C')}`, `${B('2C')} חזקה`)}</h3>
      <p class="balanced-intro">${L(
        `${B('2C')} shows 23+ HCP (or a hand with nine tricks) and is forcing. Responder bids <strong>${B('2D')}</strong> (artificial, "waiting") with most hands.
        With 8+ HCP and a good 5-card suit (two of the top three honors), make a positive response in it (${B('2H')}, ${B('2S')}, ${B('3C')}, ${B('3D')}). With 8+ balanced, bid ${B('2N')}.`,
        `${B('2C')} מראה 23 נק' ומעלה (או יד עם תשע לקיחות) ומחייבת. המשיב מכריז <strong>${B('2D')}</strong> (מלאכותית, "המתנה") עם רוב הידיים.
        עם 8 נק' ומעלה וסדרה טובה של 5 קלפים (שניים משלושת הקלפים הגבוהים), תנו תשובה חיובית בסדרה (${B('2H')}, ${B('2S')}, ${B('3C')}, ${B('3D')}). עם 8 ומעלה ויד מאוזנת, הכריזו ${B('2N')}.`)}</p>`;
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    dialog.appendChild(close);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// The "Opening the bidding" table: tap a hand type to deal random examples of it, with the
// opening bid and the app's explanation.
const OpeningExamples = (() => {
  const isMinor = b => b === '1C' || b === '1D';
  const hasFiveMajor = hand => { const len = suitLengths(hand); return len.H >= 5 || len.S >= 5; };
  // Which opening each row of the table describes.
  const ROWS = {
    pass: b => b === 'P',
    major: b => b === '1H' || b === '1S',
    minor: (b, hand) => isMinor(b) && !hasFiveMajor(hand),
    nt1: b => b === '1N',
    nt2: b => b === '2N',
    c2: b => b === '2C',
    weak2: b => b === '2D' || b === '2H' || b === '2S',
    pre3: b => /^3[CDHS]$/.test(b),
    pre4: b => /^4[CDHS]$/.test(b),
  };
  let dialog, key, title;

  function find() {
    for (let i = 0; i < 20000; i++) {
      for (const hand of dealHands()) {
        const r = openingBid(hand);
        if (ROWS[key](r.bid, hand)) return { hand, r };
      }
    }
    return null;
  }

  function render() {
    const found = find();
    dialog.innerHTML = `<h3>${title}</h3>`;
    if (!found) {
      dialog.insertAdjacentHTML('beforeend', `<p>${L('No example found this time. Try again.', 'לא נמצאה דוגמה הפעם. נסו שוב.')}</p>`);
    } else {
      const { hand, r } = found;
      dialog.insertAdjacentHTML('beforeend', `<p class="fin-setup">${L('You are South and the dealer, so you call first. What do you open?', 'אתם בדרום והמחלקים, ולכן אתם מכריזים ראשונים. במה תפתחו?')}</p>${askBox(2, [])}`);
      const felt = document.createElement('div');
      felt.className = 'shape-felt opening-felt';
      renderFan(felt, hand);
      const lens = Object.values(suitLengths(hand)).sort((a, b) => b - a).join('-');
      const info = document.createElement('p');
      info.className = 'opening-info';
      info.innerHTML = `${L(`${hcp(hand)} HCP`, `${hcp(hand)} נק'`)} · ${ltr(lens)} · ${L('Open', 'פתחו')}: <strong>${bidHtml(r.bid)}</strong>`;
      const why = document.createElement('p');
      why.className = 'example-why';
      why.innerHTML = r.why;
      felt.prepend(why, info); // the explanation on the felt, above the hand
      dialog.append(felt);
    }
    const buttons = document.createElement('div');
    buttons.className = 'opening-buttons';
    const next = document.createElement('button');
    next.className = 'btn';
    next.type = 'button';
    next.textContent = L('Next hand', 'יד הבאה');
    next.addEventListener('click', render);
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    buttons.append(next, close);
    dialog.appendChild(buttons);
  }

  function show(k, label) {
    if (!ROWS[k]) return;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog opening-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    key = k;
    title = label;
    render();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// A finished trick drawn on a small table, each card labeled by what it did: the lead, the
// winner (a ruff when it's a trump) and any discard. Used for the examples in Tricks and Trumps.
const TrickPicture = (() => {
  const SEATS = { N: 0, E: 1, S: 2, W: 3 };
  const AREA = ['n', 'e', 's', 'w'];

  // The seat that wins: the highest trump if any was played, otherwise the highest card of the suit led.
  function winnerOf(plays, lead, trump) {
    let win = lead;
    for (let i = 1; i < 4; i++) {
      const seat = (lead + i) % 4, c = plays[seat], b = plays[win];
      if ((c.suit === b.suit && c.value > b.value) || (c.suit === trump && b.suit !== trump)) win = seat;
    }
    return win;
  }

  // A random legal trick: a random leader leads a random card; the others follow suit when they can,
  // and otherwise discard, or sometimes ruff when there's a trump suit.
  function dealTrick(trump) {
    const hands = dealHands();
    const lead = Math.floor(Math.random() * 4);
    const pick = cards => cards[Math.floor(Math.random() * cards.length)];
    const plays = {};
    plays[lead] = pick(hands[lead]);
    const led = plays[lead].suit;
    for (let i = 1; i < 4; i++) {
      const seat = (lead + i) % 4, hand = hands[seat];
      const follow = hand.filter(c => c.suit === led);
      const trumps = trump ? hand.filter(c => c.suit === trump) : [];
      plays[seat] = follow.length ? pick(follow) : trumps.length && Math.random() < 0.6 ? pick(trumps) : pick(hand);
    }
    return { plays, lead };
  }

  // Discards are what the lesson is about, so most random tricks have one, and often a discard that
  // is higher than the winning card (an ace of another suit that still doesn't win).
  function randomTrick(trump) {
    const wantDiscard = Math.random() < 2 / 3, wantHigh = wantDiscard && Math.random() < 0.5;
    let t = dealTrick(trump);
    for (let tries = 0; tries < 3000; tries++) {
      const led = t.plays[t.lead].suit, win = t.plays[winnerOf(t.plays, t.lead, trump)];
      const discards = Object.values(t.plays).filter(c => c.suit !== led && c.suit !== trump);
      if (!wantDiscard || (discards.length && (!wantHigh || discards.some(c => c.value > win.value)))) break;
      t = dealTrick(trump);
    }
    return t;
  }

  // Who won and why, plus any discards and ruffs.
  function explain(plays, lead, trump, win) {
    const led = plays[lead].suit;
    const name = seat => SEAT_NAMES[seat];
    const card = seat => cardHtml(plays[seat]);
    const ledName = SUIT_NAME[led];
    const notes = [];
    for (let i = 1; i < 4; i++) {
      const seat = (lead + i) % 4, c = plays[seat];
      if (c.suit === led || seat === win) continue;
      notes.push(c.suit === trump
        ? L(`${name(seat)} has no ${ledName} and ruffs with ${card(seat)}, but it isn't the highest trump.`, `ל${name(seat)} אין ${ledName}, והוא חותך עם ${card(seat)}, אבל זה לא השליט הגבוה ביותר.`)
        : c.value > plays[win].value
          ? L(`${name(seat)} has no ${ledName} and discards ${card(seat)}. It's higher than ${card(win)}, but it isn't a ${ledName.replace(/s$/, '')}, the suit led, so it can't win the trick.`,
            `ל${name(seat)} אין ${ledName}, והוא משליך ${card(seat)}. הקלף הזה גבוה מ-${card(win)}, אבל הוא לא ${ledName}, הסדרה שהובלה, ולכן הוא לא יכול לזכות בלקיחה.`)
          : L(`${name(seat)} has no ${ledName} and discards ${card(seat)}.`, `ל${name(seat)} אין ${ledName}, והוא משליך ${card(seat)}.`));
    }
    const trumpsPlayed = [0, 1, 2, 3].filter(seat => plays[seat].suit === trump && trump !== led).length;
    const main = plays[win].suit !== led
      ? (trumpsPlayed > 1
        ? L(`${name(win)} wins with ${card(win)}: more than one trump was played, and the highest trump wins.`, `${name(win)} זוכה עם ${card(win)}: שוחק יותר משליט אחד, והשליט הגבוה ביותר זוכה.`)
        : L(`${name(win)} has no ${ledName} and ruffs with ${card(win)}: a trump beats every card of the other suits, so ${name(win)} wins.`, `ל${name(win)} אין ${ledName}, והוא חותך עם ${card(win)}: שליט גובר על כל קלף מהסדרות האחרות, ולכן ${name(win)} זוכה.`))
      : L(`${name(win)} wins: ${card(win)} is the highest card in the suit led, ${ledName}.`, `${name(win)} זוכה: ${card(win)} הוא הקלף הגבוה ביותר בסדרה שהובלה.`);
    return [main, ...notes].join(' ');
  }

  function mount(box) {
    const plays = Object.fromEntries(box.dataset.trick.split(' ').map(t => [SEATS[t[0]], { suit: t[2], rank: t[3], value: RANKS.indexOf(t[3]) + 2 }]));
    render(box, plays, SEATS[box.dataset.lead], box.dataset.trump || null, null);
  }

  function render(box, plays, lead, trump, why) {
    const led = plays[lead].suit;
    const win = winnerOf(plays, lead, trump);
    const table = document.createElement('div');
    table.className = 'trick-picture-table';
    for (let seat = 0; seat < 4; seat++) {
      const c = plays[seat];
      const role = seat === win
        ? (c.suit !== led ? L('Winner ✓ (ruff)', 'זוכה ✓ (חיתוך)') : L('Winner ✓', 'זוכה ✓'))
        : seat === lead ? L('Leader', 'מוביל')
        : c.suit === led ? ''
        : c.suit === trump ? L('Ruff', 'חיתוך') : L('Discard', 'השלכה');
      const spot = document.createElement('div');
      spot.className = `tp-seat ${AREA[seat]}${seat === win ? ' winner' : ''}${seat === lead ? ' leader' : ''}`;
      spot.innerHTML = `<div class="tp-label"><strong>${SEAT_NAMES[seat]}</strong>${role ? `<span class="tp-role">${role}</span>` : ''}</div>`;
      const card = createCardEl(c);
      if (seat === win) card.classList.add('winner');
      if (seat === lead && seat !== win) card.classList.add('led');
      card.insertAdjacentHTML('beforeend', `<span class="tp-num" aria-hidden="true">${(seat - lead + 4) % 4 + 1}</span>`);
      card.dataset.seat = seat;
      spot.appendChild(card);
      table.appendChild(spot);
    }
    box.innerHTML = '';
    box.appendChild(table);
    if (why) box.insertAdjacentHTML('beforeend', `<p class="tp-why">${why}</p>`);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn tp-random';
    button.textContent = '🎲 ' + L('Random trick', 'לקיחה אקראית');
    button.addEventListener('click', () => {
      // The lesson's own explanation fits only the first trick.
      const own = box.parentElement && box.parentElement.querySelector(':scope > p.small');
      if (own) own.hidden = true;
      const title = box.parentElement && box.parentElement.querySelector(':scope > .example-title');
      if (title) title.innerHTML = L('Random trick', 'לקיחה אקראית') + (trump ? ` — ${trumpText(trump)}` : '');
      const t = randomTrick(trump);
      Sound.cardPlayed();
      render(box, t.plays, t.lead, trump, explain(t.plays, t.lead, trump, winnerOf(t.plays, t.lead, trump)));
    });
    box.appendChild(button);
    // Curved arrows from card to card in the order of play, redrawn whenever the size changes.
    const draw = () => drawArrows(table, lead);
    requestAnimationFrame(draw);
    if (window.ResizeObserver) new ResizeObserver(draw).observe(table);
  }

  function drawArrows(table, lead) {
    table.querySelector('.tp-arrows')?.remove();
    const box = table.getBoundingClientRect();
    if (!box.width) return;
    const at = seat => {
      const r = table.querySelector(`.card[data-seat="${seat}"]`).getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height };
    };
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'tp-arrows');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = `<defs><marker id="tp-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="rgba(255,255,255,.85)"/></marker></defs>`;
    for (let i = 0; i < 3; i++) {
      const fromSeat = (lead + i) % 4, toSeat = (lead + i + 1) % 4;
      const a = at(fromSeat), b = at(toSeat);
      // Bend around the table's corner: the side seat (West/East) gives x, North/South gives y.
      const side = fromSeat % 2 ? a : b, end = fromSeat % 2 ? b : a;
      const c = { x: side.x + (end.x - side.x) * 0.15, y: end.y + (side.y - end.y) * 0.15 };
      const pull = (p, q, d) => { const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1; d = Math.min(d, len * 0.6); return { x: p.x + dx / len * d, y: p.y + dy / len * d }; }; // never past the bend, or the head turns around
      const start = pull(a, c, Math.max(a.w, a.h) * 0.62);
      const stop = pull(b, c, Math.max(b.w, b.h) * 0.66);
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', `M${start.x},${start.y} Q${c.x},${c.y} ${stop.x},${stop.y}`);
      path.setAttribute('marker-end', 'url(#tp-head)');
      svg.appendChild(path);
    }
    table.appendChild(svg);
  }

  return { mount };
})();

// The whole auction shown in "The auction" lesson: a bidding box with the dealer underlined, the
// final contract highlighted, the closing passes outlined, and numbered notes beside it.
const AuctionPicture = (() => {
  const COLUMNS = [3, 0, 1, 2]; // West, North, East, South
  const EXAMPLE = { dealer: 2, declarer: 2, calls: ['1H', '1S', '2H', 'P', '4H', 'P', 'P', 'P'] };
  const side = seat => (seat % 2 ? L('East-West', 'מזרח-מערב') : L('North-South', 'צפון-דרום'));

  // A random auction from the app's own bidding rules (the ones Play a Hand uses). They always deal
  // South, so the seats are turned round to give a random dealer.
  function randomAuction() {
    // Doubles and redoubles are rare in real deals, so some clicks look for an auction that has one.
    const roll = Math.random();
    const want = roll < 0.1 ? 'XX' : roll < 0.25 ? 'X' : null;
    for (let tries = 0; tries < 4000; tries++) {
      const a = bidAuction(dealHands(), { anyDeclarer: true });
      if (!a) continue;
      if (want && tries < 3999 && !a.calls.some(c => c.call === want)) continue;
      const turn = Math.floor(Math.random() * 4);
      const seat = x => (x + turn) % 4;
      return { dealer: seat(a.dealer), declarer: seat(a.declarer), calls: a.calls.map(c => c.call) };
    }
    return EXAMPLE;
  }

  function notesFor({ dealer, declarer, calls }) {
    const final = calls.reduce((j, c, i) => (/^\d/.test(c) ? i : j), -1);
    const contract = calls[final];
    const strain = contract[1];
    const bids = calls.filter(c => /^\d/.test(c)).map(bidHtml).join(', ');
    const single = calls.filter(c => /^\d/.test(c)).length === 1;
    const doubles = calls.includes('X') || calls.includes('XX');
    const after = calls.slice(final + 1);
    const level = after.includes('XX') ? L(' redoubled', ' ברידאבל') : after.includes('X') ? L(' doubled', ' בדאבל') : '';
    const tricks = Number(contract[0]) + 6;
    const what = strain === 'N' ? L('in no-trump', 'בללא שליט') : L(`with ${SUIT_NAME[strain]} as trumps`, `עם ${SUIT_NAME[strain]} כשליט`);
    const strainName = strain === 'N' ? L('no-trump', 'ללא שליט') : SUIT_NAME[strain];
    const D = SEAT_NAMES[dealer], C = SEAT_NAMES[declarer];
    return L([
      `${D} is the <strong>dealer</strong> (underlined), so ${D} calls first and opens ${bidHtml(calls[0])}.`,
      single ? `${bidHtml(contract)} is the only bid: everyone else passes. A pass is always allowed.`
        : `Every bid is higher than the one before: ${bids}. A pass is always allowed${doubles ? ', and a double or redouble (Dbl, Rdbl) is not a bid' : ''}.`,
      `${bidHtml(contract)} is the last bid, so it becomes the <strong>contract</strong>${level}: ${side(declarer)} must take ${tricks} tricks ${what}.`,
      `<strong>Three passes</strong> in a row end the auction. ${C} is the <strong>declarer</strong>: the first of ${side(declarer)} to bid ${strainName}.`,
    ], [
      `${D} הוא <strong>המחלק</strong> (מסומן בקו), ולכן ${D} מכריז ראשון ופותח ${bidHtml(calls[0])}.`,
      single ? `${bidHtml(contract)} היא ההכרזה היחידה: כל השאר מכריזים פאס. פאס מותר תמיד.`
        : `כל הכרזה גבוהה מקודמתה: ${bids}. פאס מותר תמיד${doubles ? ', ודאבל או רידאבל אינם הכרזות' : ''}.`,
      `${bidHtml(contract)} היא ההכרזה האחרונה, ולכן היא <strong>החוזה</strong>${level}: ${side(declarer)} צריכים לקחת ${tricks} לקיחות ${what}.`,
      `<strong>שלושה פאסים</strong> ברצף מסיימים את המכרז. ${C} הוא <strong>הכרוז</strong>: הראשון מ${side(declarer)} שהכריז ${strainName}.`,
    ]);
  }

  function render(box, auction) {
    const { dealer, calls } = auction;
    const final = calls.reduce((j, c, i) => (/^\d/.test(c) ? i : j), -1);
    const cells = Array(COLUMNS.indexOf(dealer)).fill('<td></td>');
    calls.forEach((c, i) => {
      const cls = i === final ? 'final' : i > final && c === 'P' ? 'closing' : '';
      const mark = i === 0 ? 1 : i === final ? 3 : i === calls.length - 1 ? 4 : null;
      cells.push(`<td class="${cls}">${bidHtml(c)}${mark ? `<span class="ap-num">${mark}</span>` : ''}</td>`);
    });
    while (cells.length % 4) cells.push('<td></td>');
    const rows = [];
    for (let i = 0; i < cells.length; i += 4) rows.push(`<tr>${cells.slice(i, i + 4).join('')}</tr>`);
    box.innerHTML = `
      <div class="ap-wrap">
        <table class="bid-box ap-box">
          <tr>${COLUMNS.map(s => `<th class="${s === dealer ? 'dealer' : ''}">${SEAT_NAMES[s]}</th>`).join('')}</tr>
          ${rows.join('')}
        </table>
        <ol class="ap-notes">${notesFor(auction).map(n => `<li>${n}</li>`).join('')}</ol>
      </div>
      <button class="btn ap-random" type="button">🎲 ${L('Random auction', 'מכרז אקראי')}</button>`;
    box.querySelector('.ap-random').addEventListener('click', () => render(box, randomAuction()));
  }

  const mount = box => render(box, EXAMPLE);

  return { mount };
})();

// The Overcalls lesson table: tap a row to deal random examples. East (on your right) opens one of a
// suit and you hold a hand that fits the row, with the app's answer and explanation.
const OvercallExamples = (() => {
  const rank = z => SUITS.indexOf(z); // lower index = higher-ranking
  // Which action each row describes, from the bid and the opening suit.
  const ROWS = {
    o1: (b) => /^1[CDHS]$/.test(b),
    o2: (b, open) => /^2[CDHS]$/.test(b) && rank(b[1]) > rank(open), // a lower suit: the cheapest level
    tox: (b, open, hand) => b === 'X' && hcp(hand) < 17,
    nt: b => b === '1N',
    strongx: (b, open, hand) => b === 'X' && hcp(hand) >= 17,
    // A jump, as it could have been bid at the 1-level. Not with a second 5-card suit: a 5-5 or 6-5
    // hand is one for Michaels or the Unusual 2NT, which this lesson doesn't cover.
    wjo: (b, open, hand) => /^2[CDHS]$/.test(b) && rank(b[1]) < rank(open)
      && Object.values(suitLengths(hand)).filter(n => n >= 5).length < 2,
    pre: b => /^3[CDHS]$/.test(b),
    pre4: b => /^4[CDHS]$/.test(b),
    pass: b => b === 'P',
  };
  let dialog, key, title;

  function find() {
    for (let i = 0; i < 30000; i++) {
      const hands = dealHands();
      const open = openingBid(hands[1]).bid;
      if (!/^1[CDHS]$/.test(open)) continue;
      const r = overcallBid(hands[2], open[1]);
      if (ROWS[key](r.bid, open[1], hands[2])) return { hand: hands[2], open, r };
    }
    return null;
  }

  function render() {
    const found = find();
    dialog.innerHTML = `<h3>${title}</h3>`;
    if (!found) {
      dialog.insertAdjacentHTML('beforeend', `<p>${L('No example found this time. Try again.', 'לא נמצאה דוגמה הפעם. נסו שוב.')}</p>`);
    } else {
      const { hand, open, r } = found;
      dialog.insertAdjacentHTML('beforeend', `<p class="fin-setup">${L(`East, on your right, opens <strong>${bidHtml(open)}</strong>. You are South. What do you do?`, `מזרח, מימינכם, פותח <strong>${bidHtml(open)}</strong>. אתם בדרום. מה תעשו?`)}</p>${askBox(1, [open])}`);
      const felt = document.createElement('div');
      felt.className = 'shape-felt opening-felt';
      renderFan(felt, hand);
      const lens = Object.values(suitLengths(hand)).sort((a, b) => b - a).join('-');
      const info = document.createElement('p');
      info.className = 'opening-info';
      info.innerHTML = `${L(`${hcp(hand)} HCP`, `${hcp(hand)} נק'`)} · ${ltr(lens)} · ${L('Bid', 'הכרזה')}: <strong>${bidHtml(r.bid)}</strong>`;
      const why = document.createElement('p');
      why.className = 'example-why';
      why.innerHTML = r.why;
      felt.prepend(why, info); // the explanation on the felt, above the hand
      dialog.append(felt);
    }
    const buttons = document.createElement('div');
    buttons.className = 'opening-buttons';
    const next = document.createElement('button');
    next.className = 'btn';
    next.type = 'button';
    next.textContent = L('Next hand', 'יד הבאה');
    next.addEventListener('click', render);
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    buttons.append(next, close);
    dialog.appendChild(buttons);
  }

  function show(k, label) {
    if (!ROWS[k]) return;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog opening-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    key = k;
    title = label;
    render();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// The "Responding to partner" table: tap a hand type to deal random examples. North opens one of a
// suit, East passes, and you (South) hold a hand that fits the row, with the app's answer.
const ResponseExamples = (() => {
  const rank = z => SUITS.indexOf(z); // lower index = higher-ranking
  const isMajor = z => z === 'H' || z === 'S';
  // Which response each row describes, from the bid and partner's suit.
  const ROWS = {
    pass: b => b === 'P',
    mraise: (b, open) => isMajor(open) && ['2', '3', '4'].some(l => b === l + open),
    new1: (b, open) => /^1[DHS]$/.test(b) && b[1] !== open,
    minraise: (b, open) => !isMajor(open) && (b === '2' + open || b === '3' + open),
    nt1: b => b === '1N',
    two: (b, open) => /^2[CDH]$/.test(b) && rank(b[1]) > rank(open), // a lower suit: the cheapest level
    nt2: b => b === '2N',
    nt3: b => b === '3N',
    ntopen: () => true, // partner opened 1NT: any answer
  };
  let dialog, key, title;

  function find() {
    for (let i = 0; i < 30000; i++) {
      const hands = dealHands();
      const open = openingBid(hands[0]).bid;
      if (key === 'ntopen') {
        if (open !== '1N' || hcp(hands[2]) > 15) continue;
        return { hand: hands[2], open, r: respondTo1NT(hands[2]) };
      }
      if (!/^1[CDHS]$/.test(open) || hcp(hands[2]) > 15) continue;
      const r = responseBid(hands[2], open[1]);
      if (ROWS[key](r.bid, open[1])) return { hand: hands[2], open, r };
    }
    return null;
  }

  function render() {
    const found = find();
    dialog.innerHTML = `<h3>${title}</h3>`;
    if (!found) {
      dialog.insertAdjacentHTML('beforeend', `<p>${L('No example found this time. Try again.', 'לא נמצאה דוגמה הפעם. נסו שוב.')}</p>`);
    } else {
      const { hand, open, r } = found;
      dialog.insertAdjacentHTML('beforeend', `<p class="fin-setup">${L(`Partner (North) opens <strong>${bidHtml(open)}</strong> and East passes. What do you respond?`, `השותף (צפון) פותח <strong>${bidHtml(open)}</strong> ומזרח עובר. מה תשיבו?`)}</p>${askBox(0, [open, 'P'])}`);
      const felt = document.createElement('div');
      felt.className = 'shape-felt opening-felt';
      renderFan(felt, hand);
      const lens = Object.values(suitLengths(hand)).sort((a, b) => b - a).join('-');
      const info = document.createElement('p');
      info.className = 'opening-info';
      info.innerHTML = `${L(`${hcp(hand)} HCP`, `${hcp(hand)} נק'`)} · ${ltr(lens)} · ${L('Respond', 'תשובה')}: <strong>${bidHtml(r.bid)}</strong>`;
      const why = document.createElement('p');
      why.className = 'example-why';
      why.innerHTML = r.why;
      felt.prepend(why, info); // the explanation on the felt, above the hand
      dialog.append(felt);
    }
    const buttons = document.createElement('div');
    buttons.className = 'opening-buttons';
    const next = document.createElement('button');
    next.className = 'btn';
    next.type = 'button';
    next.textContent = L('Next hand', 'יד הבאה');
    next.addEventListener('click', render);
    const close = document.createElement('button');
    close.className = 'btn secondary';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    buttons.append(next, close);
    dialog.appendChild(buttons);
  }

  function show(k, label) {
    if (!ROWS[k]) return;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog opening-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    key = k;
    title = label;
    render();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  return { show };
})();

// The balanced and unbalanced hands in the point-counting lesson. Each caption's shape, points and
// reason are worked out from the cards.
const ShapeExamples = (() => {
  const BALANCED = ['S:KQ74 H:A85 D:J62 C:K93', 'S:AJ62 H:KQ85 D:973 C:Q4', 'S:K8 H:AQJ74 D:K63 C:Q52'];
  const UNBALANCED = ['S:AKJ83 H:7 D:KQ94 C:852', 'H:KJ9643 D:AQ75 C:K82', 'S:Q7 H:A5 D:KJT63 C:AJ82'];

  function reason(lens) {
    if (lens.includes(0)) return L('a void', 'חוסר');
    if (lens.includes(1)) return L('a singleton', 'סינגלטון');
    return L('two doubletons', 'שני דאבלטונים');
  }

  function figure(spec) {
    const hand = parseHand(spec);
    const lens = Object.values(suitLengths(hand));
    const shape = lens.slice().sort((a, b) => b - a).join('-');
    const fig = document.createElement('figure');
    fig.className = 'shape-hand';
    const felt = document.createElement('div');
    felt.className = 'shape-felt';
    renderFan(felt, hand);
    const cap = document.createElement('figcaption');
    cap.innerHTML = `<strong>${ltr(shape)}</strong> · ${L(`${hcp(hand)} HCP`, `${hcp(hand)} נק'`)}` +
      (isBalanced(hand) ? '' : ` · ${reason(lens)}`);
    fig.append(felt, cap);
    return fig;
  }

  function group(title, specs) {
    const box = document.createElement('div');
    box.className = 'example';
    box.innerHTML = `<div class="example-title">${title}</div>`;
    const grid = document.createElement('div');
    grid.className = 'shape-grid';
    specs.forEach(spec => grid.appendChild(figure(spec)));
    box.appendChild(grid);
    return box;
  }

  function mount(box) {
    box.innerHTML = '';
    box.append(group(L('Balanced', 'מאוזנות'), BALANCED), group(L('Unbalanced', 'לא מאוזנות'), UNBALANCED));
  }

  return { mount };
})();

// The pop-up behind each kind in the lesson's Finesses table: every way the missing honors can lie
// between West and East, with the tricks it gives and the chance of the best result. The Defense
// lesson's "During the play" tips use the same pop-up to compare the right and wrong play.
const FinesseLayouts = (() => {
  // Holdings use 'x' for a small card; '' is a void. Each case gives the defenders' honors and the
  // tricks the suit makes when you play it the recommended way. `trump` names the trump suit when
  // the play needs one; South then also shows a small trump next to the void.
  // Defense kinds (`defense: true`) instead give all four `hands`, with you as West (or as `you`:
  // 'e'), a `setup` line, and cases counting declarer's tricks, so fewer is better.
  // `lead: [seat, index]` raises the card that is led: the index-th card of that seat's holding.
  const KINDS = {
    simple: {
      title: ['Simple finesse: A-Q', 'עקיפה פשוטה: A-Q'], north: 'AQ', south: 'xx', lead: ['s', 1],
      cases: [
        { w: 'K', e: '', tricks: 2, title: ['King with West (on your left)', 'המלך אצל מערב (משמאלכם)'],
          text: ['Lead low toward the queen. If West plays low, the queen wins; if West plays the king, the ace takes it and the queen is high.',
            'הובילו נמוך לעבר המלכה. אם מערב משחק נמוך, המלכה זוכה; אם מערב משחק את המלך, האס לוקח אותו והמלכה גבוהה.'] },
        { w: '', e: 'K', tricks: 1, title: ['King with East (on your right)', 'המלך אצל מזרח (מימינכם)'],
          text: ['East plays after dummy, so the queen loses to the king. Only the ace wins.',
            'מזרח משחק אחרי הדומם, ולכן המלכה מפסידה למלך. רק האס זוכה.'] },
      ],
      chance: ['Two tricks whenever West has the king: about 50%.', 'שתי לקיחות בכל פעם שהמלך אצל מערב: בערך 50%.'],
    },
    toward: {
      title: ['Leading toward an honor: K-x', 'הובלה לעבר הונור: K-x'], north: 'Kx', south: 'xx', lead: ['s', 1],
      cases: [
        { w: 'A', e: '', tricks: 1, title: ['Ace with West (on your left)', 'האס אצל מערב (משמאלכם)'],
          text: ['Lead low toward the king. If West plays low, the king wins; if West takes the ace, the king is high later.',
            'הובילו נמוך לעבר המלך. אם מערב משחק נמוך, המלך זוכה; אם מערב לוקח עם האס, המלך גבוה בהמשך.'] },
        { w: '', e: 'A', tricks: 0, title: ['Ace with East (on your right)', 'האס אצל מזרח (מימינכם)'],
          text: ["East plays after the king, so East's ace takes it however you play.",
            'מזרח משחק אחרי המלך, ולכן האס של מזרח לוקח אותו איך שלא תשחקו.'] },
      ],
      chance: ['One trick whenever the ace is with the player before the king: about 50%. Leading the king itself never wins a trick. With the king in your hand, lead from dummy: then the ace has to be on your right.',
        'לקיחה אחת בכל פעם שהאס אצל השחקן שלפני המלך: בערך 50%. הובלת המלך עצמו אף פעם לא זוכה. כשהמלך בידכם, הובילו מהדומם: אז האס צריך להיות מימינכם.'],
    },
    honor: {
      title: ['Leading an honor: A-x-x / Q-J-10', 'הובלת הונור: A-x-x / Q-J-10'], north: 'Axx', south: 'QJT', lead: ['s', 0],
      cases: [
        { w: 'K', e: '', tricks: 3, title: ['King with West (on your left)', 'המלך אצל מערב (משמאלכם)'],
          text: ['Lead the queen. If West plays low, play low from dummy and the queen wins; then lead the jack the same way. If West covers with the king, win with the ace: the jack and 10 are high.',
            'הובילו את המלכה. אם מערב משחק נמוך, שחקו נמוך מהדומם והמלכה זוכה; אחר כך הובילו את הנסיך באותה דרך. אם מערב מכסה עם המלך, זכו עם האס: הנסיך וה-10 גבוהים.'] },
        { w: '', e: 'K', tricks: 2, title: ['King with East (on your right)', 'המלך אצל מזרח (מימינכם)'],
          text: ["East plays after dummy, so the queen loses to the king. The ace and jack still win.",
            'מזרח משחק אחרי הדומם, ולכן המלכה מפסידה למלך. האס והנסיך עדיין זוכים.'] },
      ],
      chance: ['Three tricks whenever West has the king: about 50%. Lead an honor only when you also hold the cards just below it (here the J-10): then covering it gains the defenders nothing.',
        'שלוש לקיחות בכל פעם שהמלך אצל מערב: בערך 50%. הובילו הונור רק כשיש לכם גם את הקלפים שמתחתיו (כאן J-10): אז כיסוי לא מרוויח למגינים דבר.'],
    },
    queen: {
      title: ['Finesse against the queen: A-K-J', 'עקיפה נגד המלכה: A-K-J'], north: 'AKJ', south: 'xxx', lead: ['s', 2],
      cases: [
        { w: 'Q', e: '', tricks: 3, title: ['Queen with West (on your left)', 'המלכה אצל מערב (משמאלכם)'],
          text: ['Lead low toward dummy. If West plays low, the jack wins; if West plays the queen, win and the jack is high.',
            'הובילו נמוך לעבר הדומם. אם מערב משחק נמוך, הנסיך זוכה; אם מערב משחק את המלכה, זכו והנסיך גבוה.'] },
        { w: '', e: 'Q', tricks: 2, title: ['Queen with East (on your right)', 'המלכה אצל מזרח (מימינכם)'],
          text: ['The jack loses to the queen. The ace and king still win.', 'הנסיך מפסיד למלכה. האס והמלך עדיין זוכים.'] },
      ],
      chance: ['Three tricks whenever West has the queen: about 50%.', 'שלוש לקיחות בכל פעם שהמלכה אצל מערב: בערך 50%.'],
    },
    repeat: {
      title: ['Repeating finesse: A-Q-J', 'עקיפה חוזרת: A-Q-J'], north: 'AQJ', south: 'xxx', lead: ['s', 2],
      cases: [
        { w: 'K', e: '', tricks: 3, title: ['King with West (on your left)', 'המלך אצל מערב (משמאלכם)'],
          text: ['Lead low and play the jack: it wins. Come back to your hand with an entry in another suit, lead low again and play the queen: it wins too. The king falls under the ace.',
            'הובילו נמוך ושחקו את הנסיך: הוא זוכה. חזרו לידכם עם כניסה בסדרה אחרת, הובילו שוב נמוך ושחקו את המלכה: גם היא זוכה. המלך נופל תחת האס.'] },
        { w: '', e: 'K', tricks: 2, title: ['King with East (on your right)', 'המלך אצל מזרח (מימינכם)'],
          text: ["The jack loses to East's king. The ace and queen still win.", 'הנסיך מפסיד למלך של מזרח. האס והמלכה עדיין זוכים.'] },
      ],
      chance: ['Three tricks whenever West has the king: about 50%. Lead from your hand both times: if you cash the ace after one finesse, the king stays protected and wins.',
        'שלוש לקיחות בכל פעם שהמלך אצל מערב: בערך 50%. הובילו מהיד שלכם בשתי הפעמים: אם תממשו את האס אחרי עקיפה אחת, המלך נשאר מוגן וזוכה.'],
    },
    kj: {
      title: ['Leading toward K-J', 'הובלה לעבר K-J'], north: 'KJx', south: 'xxx', lead: ['s', 2],
      cases: [
        { w: 'AQ', e: '', tricks: 2, title: ['Ace and queen with West', 'האס והמלכה אצל מערב'],
          text: ['Lead low and play the jack: it wins. Lead low again and the king wins too.',
            'הובילו נמוך ושחקו את הנסיך: הוא זוכה. הובילו שוב נמוך וגם המלך זוכה.'] },
        { w: 'A', e: 'Q', tricks: 1, title: ['Ace with West, queen with East', 'האס אצל מערב, המלכה אצל מזרח'],
          text: ["The jack loses to East's queen. Later lead toward the king: West's ace can't stop it.",
            'הנסיך מפסיד למלכה של מזרח. בהמשך הובילו לעבר המלך: האס של מערב לא יכול לעצור אותו.'] },
        { w: 'Q', e: 'A', tricks: 1, title: ['Queen with West, ace with East', 'המלכה אצל מערב, האס אצל מזרח'],
          text: ["East wins the jack with the ace. Later lead toward the king: West's queen is below it.",
            'מזרח זוכה בנסיך עם האס. בהמשך הובילו לעבר המלך: המלכה של מערב נמוכה ממנו.'] },
        { w: '', e: 'AQ', tricks: 0, title: ['Ace and queen with East', 'האס והמלכה אצל מזרח'],
          text: ['East sits over both honors: the jack loses to the queen and the king to the ace.',
            'מזרח יושב מעל שני ההונורים: הנסיך מפסיד למלכה והמלך לאס.'] },
      ],
      chance: ['Two tricks about 25% of the time, at least one about 75%.', 'שתי לקיחות בערך ב-25% מהמקרים, לפחות אחת בערך ב-75%.'],
    },
    double: {
      title: ['Double finesse: A-Q-10', 'עקיפה כפולה: A-Q-10'], north: 'AQT', south: 'xxx', lead: ['s', 2],
      cases: [
        { w: 'KJ', e: '', tricks: 3, title: ['King and jack with West', 'המלך והנסיך אצל מערב'],
          text: ['Lead low and play the 10: it wins. Lead low again and play the queen: it wins too.',
            'הובילו נמוך ושחקו את ה-10: הוא זוכה. הובילו שוב נמוך ושחקו את המלכה: גם היא זוכה.'] },
        { w: 'K', e: 'J', tricks: 2, title: ['King with West, jack with East', 'המלך אצל מערב, הנסיך אצל מזרח'],
          text: ["The 10 loses to East's jack. Later the queen finesse wins.", 'ה-10 מפסיד לנסיך של מזרח. בהמשך העקיפה עם המלכה מצליחה.'] },
        { w: 'J', e: 'K', tricks: 2, title: ['Jack with West, king with East', 'הנסיך אצל מערב, המלך אצל מזרח'],
          text: ["The 10 loses to East's king, but then the ace and queen are both winners.", 'ה-10 מפסיד למלך של מזרח, אבל אז האס והמלכה שניהם זוכים.'] },
        { w: '', e: 'KJ', tricks: 1, title: ['King and jack with East', 'המלך והנסיך אצל מזרח'],
          text: ['The 10 loses to the jack and the queen to the king. Only the ace wins.', 'ה-10 מפסיד לנסיך והמלכה למלך. רק האס זוכה.'] },
      ],
      chance: ['Three tricks about 25% of the time, at least two about 75%.', 'שלוש לקיחות בערך ב-25% מהמקרים, לפחות שתיים בערך ב-75%.'],
    },
    twoway: {
      title: ['Two-way finesse: A-J-x / K-10-x', 'עקיפה דו-כיוונית: A-J-x / K-10-x'], north: 'AJx', south: 'KTx',
      cases: [
        { w: 'Q', e: '', tricks: 3, title: ['Queen with West (on your left)', 'המלכה אצל מערב (משמאלכם)'],
          text: ['Cash the king, then lead low toward dummy and play the jack: it wins, and the ace takes the queen. Finessing the other way (ace, then the 10) loses to the queen: two tricks.',
            'ממשו את המלך, אחר כך הובילו נמוך לעבר הדומם ושחקו את הנסיך: הוא זוכה, והאס תופס את המלכה. עקיפה לכיוון השני (האס, ואז ה-10) מפסידה למלכה: שתי לקיחות.'] },
        { w: '', e: 'Q', tricks: 3, title: ['Queen with East (on your right)', 'המלכה אצל מזרח (מימינכם)'],
          text: ['Cash the ace, then lead low from dummy toward your hand and play the 10: it wins, and the king takes the queen. Finessing the jack instead loses to the queen: two tricks.',
            'ממשו את האס, אחר כך הובילו נמוך מהדומם לעבר היד שלכם ושחקו את ה-10: הוא זוכה, והמלך תופס את המלכה. עקיפה עם הנסיך במקום מפסידה למלכה: שתי לקיחות.'] },
      ],
      chance: ['Whichever defender has the queen, you can finesse against it, but you have to choose the direction first: about 50%. Use clues from the bidding and the play: the defender who has shown more cards or more points is more likely to hold the queen.',
        'לא משנה לאיזה מגן יש את המלכה, אפשר לעקוף נגדה, אבל צריך לבחור את הכיוון מראש: בערך 50%. היעזרו ברמזים מההכרזה ומהמשחק: המגן שהראה יותר קלפים או יותר נקודות הוא בעל הסיכוי הגבוה יותר להחזיק את המלכה.'],
    },
    ruffing: {
      title: ['Ruffing finesse: K-Q-J / void', 'עקיפת חיתוך: K-Q-J / חוסר'], north: 'KQJ', south: '', trump: 'H', lead: ['n', 0],
      cases: [
        { w: '', e: 'A', tricks: 3, title: ['Ace with East (on your right)', 'האס אצל מזרח (מימינכם)'],
          text: ['Lead the king from dummy. If East covers with the ace, ruff it with a heart (trump) and the queen and jack are high; if East plays low, throw a loser and the king wins.',
            'הובילו את המלך מהדומם. אם מזרח מכסה עם האס, חתכו עם הארט (שליט) והמלכה והנסיך גבוהים; אם מזרח משחק נמוך, השליכו מפסיד והמלך זוכה.'] },
        { w: 'A', e: '', tricks: 2, title: ['Ace with West (on your left)', 'האס אצל מערב (משמאלכם)'],
          text: ['West wins the king with the ace. You threw a loser on it, so the lost trick costs nothing extra, and the queen and jack are now high.',
            'מערב זוכה במלך עם האס. השלכתם עליו מפסיד, כך שהלקיחה שהפסדתם לא עולה לכם יותר, והמלכה והנסיך גבוהים עכשיו.'] },
      ],
      chance: ['Works whenever East has the ace: about 50%. Here the ace must be on your right, the opposite of a simple finesse.',
        'מצליח בכל פעם שהאס אצל מזרח: בערך 50%. כאן האס צריך להיות מימינכם, הפוך מעקיפה פשוטה.'],
    },
    second: {
      title: ['Second hand low', 'יד שנייה נמוך'], defense: true,
      setup: ["Declarer (South) leads a small card toward dummy's queen. You are West, the second hand to play.",
        'הכרוז (דרום) מוביל קלף קטן לעבר המלכה של הדומם. אתם במערב, היד השנייה לשחק.'],
      hands: { n: 'Qxx', w: 'Axx', e: 'JTx', s: 'Kxx' }, lead: ['s', 2],
      cases: [
        { tricks: 1, play: ['w', 2], title: ['You play low', 'אתם משחקים נמוך'],
          text: ["Dummy's queen wins. When declarer later plays the king, you play after it and your ace captures it, and then partner's jack is the highest card left. You win two tricks; declarer makes only the queen.",
            'המלכה של הדומם זוכה. כשהכרוז ישחק אחר כך את המלך, אתם משחקים אחריו והאס שלכם תופס אותו, ואז הנסיך של השותף הוא הקלף הגבוה שנשאר. אתם זוכים בשתי לקיחות; הכרוז לוקח רק את המלכה.'] },
        { tricks: 2, play: ['w', 0], title: ['You play the ace', 'אתם משחקים את האס'],
          text: ["Your ace captures only small cards. Declarer's king and queen are both left as winners, and partner's jack and 10 fall under them: you win only one trick.",
            'האס שלכם תופס רק קלפים קטנים. המלך והמלכה של הכרוז נשארים שניהם זוכים, והנסיך וה-10 של השותף נופלים תחתיהם: אתם זוכים רק בלקיחה אחת.'] },
      ],
      chance: ["Save your ace for one of declarer's honors. Played second, it usually captures only small cards.",
        'שמרו את האס לאחד ההונורים של הכרוז. כשמשחקים אותו כיד שנייה, הוא בדרך כלל תופס רק קלפים קטנים.'],
    },
    third: {
      title: ['Third hand high', 'יד שלישית גבוה'], defense: true,
      setup: ['Partner (West) leads low from Q-10-x and dummy plays low. You are East, the third hand; declarer (South) plays after you.',
        'השותף (מערב) מוביל נמוך מתוך Q-10-x והדומם משחק נמוך. אתם במזרח, היד השלישית; הכרוז (דרום) משחק אחריכם.'],
      hands: { n: 'xxx', w: 'QTx', e: 'Kxx', s: 'AJx' }, you: 'e', lead: ['w', 2],
      cases: [
        { tricks: 1, play: ['e', 0], title: ['You play the king', 'אתם משחקים את המלך'],
          text: ["Declarer has to spend the ace on your king. Partner's Q-10 are now higher than declarer's jack, so declarer makes only the ace.",
            'הכרוז חייב להוציא את האס על המלך שלכם. ה-Q-10 של השותף גבוהים עכשיו מהנסיך של הכרוז, ולכן הכרוז לוקח רק את האס.'] },
        { tricks: 2, play: ['e', 2], title: ['You play low', 'אתם משחקים נמוך'],
          text: ['Declarer wins cheaply with the jack and still has the ace: two tricks.',
            'הכרוז זוכה בזול עם הנסיך, והאס עדיין אצלו: שתי לקיחות.'] },
      ],
      chance: ["When partner leads, play your highest card so declarer can't win cheaply. With touching cards such as K-Q, play the cheaper one, the queen.",
        'כשהשותף מוביל, שחקו את הקלף הגבוה שלכם כדי שהכרוז לא יזכה בזול. עם קלפים צמודים כמו K-Q, שחקו את הזול מביניהם, המלכה.'],
    },
    cover: {
      title: ['Cover an honor with an honor', 'כסו הונור בהונור'], defense: true,
      setup: ['Declarer (South) leads the queen. You are West with the king, and dummy, playing after you, has the ace.',
        'הכרוז (דרום) מוביל את המלכה. אתם במערב עם המלך, ולדומם, שמשחק אחריכם, יש את האס.'],
      hands: { n: 'Axx', w: 'Kxx', e: 'JTx', s: 'Qxx' }, lead: ['s', 0],
      cases: [
        { tricks: 1, play: ['w', 0], title: ['You cover with the king', 'אתם מכסים עם המלך'],
          text: ["Dummy's ace has to take two honors, the queen and your king, in one trick. Partner's jack and 10 become the highest cards, so declarer makes only the ace.",
            'האס של הדומם צריך לתפוס שני הונורים, המלכה והמלך שלכם, בלקיחה אחת. הנסיך וה-10 של השותף הופכים לקלפים הגבוהים, ולכן הכרוז לוקח רק את האס.'] },
        { tricks: 2, play: ['w', 2], title: ['You play low', 'אתם משחקים נמוך'],
          text: ["The queen wins and declarer still has the ace: two tricks. Your king wins only the last round, and partner's jack and 10 are wasted.",
            'המלכה זוכה, והאס עדיין אצל הכרוז: שתי לקיחות. המלך שלכם זוכה רק בסיבוב האחרון, והנסיך וה-10 של השותף מתבזבזים.'] },
      ],
      chance: ["Cover when it can promote a card for your side, like partner's J-10 here. When declarer leads from a sequence such as Q-J-10, wait and cover the last honor.",
        'כסו כשזה יכול לקדם קלף לצד שלכם, כמו ה-J-10 של השותף כאן. כשהכרוז מוביל מתוך רצף כמו Q-J-10, חכו וכסו את ההונור האחרון.'],
    },
    return: {
      title: ["Return partner's suit", 'החזירו את הסדרה של השותף'], defense: true,
      setup: ['Partner (West) leads the fourth-best card, the 5, from K-Q-7-5-2. You are East: you win the trick with the ace, and now it is your lead.',
        'השותף (מערב) מוביל את הרביעי מלמעלה, ה-5, מתוך K-Q-7-5-2. אתם במזרח: אתם זוכים בלקיחה עם האס, ועכשיו ההובלה שלכם.'],
      hands: { n: { S: 'xxx', H: 'xx' }, w: 'KQ752', e: { S: 'Ax', H: 'xxx' }, s: { S: 'Jxx', H: 'AK' } }, you: 'e', lead: ['w', 3],
      cases: [
        { tricks: 0, play: ['e', [0, 1]], title: ["You return partner's suit", 'אתם מחזירים את הסדרה של השותף'],
          text: ["Your small spade comes through declarer's jack to partner's K-Q, and partner takes the rest of the suit. Switching to hearts would only help declarer, whose A-K win those tricks. Partner may have no other way to get the lead, so your return is what lets the long suit run.",
            'הספייד הקטן שלכם עובר דרך הנסיך של הכרוז אל ה-K-Q של השותף, והשותף לוקח את שאר הסדרה. מעבר להארט רק יעזור לכרוז, שה-A-K שלו זוכים בלקיחות האלה. ייתכן שלשותף אין דרך אחרת לקבל את ההובלה, ולכן ההחזרה שלכם היא מה שמאפשר לסדרה הארוכה לרוץ.'] },
      ],
      chance: ['Partner usually leads a long suit to set it up. Return it when you win a trick, unless you have a clearly better plan.',
        'השותף בדרך כלל מוביל סדרה ארוכה כדי לפתח אותה. החזירו אותה כשאתם זוכים בלקיחה, אלא אם יש לכם תוכנית טובה יותר בבירור.'],
    },
  };

  // The "Play" button plays each case out, one round of the suit at a time, in the order of
  // `cases`. A round lists the cards in the order played, as seat:card; the first card is the lead.
  // A card is a rank plus an optional suit (spades if left out), so xH is a small heart and x the
  // lowest small card left; '-' is a discard from a suit that isn't shown. A round's leader is
  // whoever needs the lead (entries in other suits are assumed); =seat overrides the winner.
  const ROUNDS = {
    simple: [
      ['S:x W:x N:Q E:x', 'N:A E:x S:x W:K'],
      ['S:x W:x N:Q E:K', 'E:x S:x W:x N:A'],
    ],
    toward: [
      ['S:x W:x N:K E:x', 'N:x E:x S:x W:A'],
      ['S:x W:x N:K E:A', 'E:x S:x W:x N:x'],
    ],
    honor: [
      ['S:Q W:x N:x E:x', 'S:J W:x N:x E:x', 'S:T W:K N:A E:x'],
      ['S:Q W:x N:x E:K', 'E:x S:J W:x N:x', 'S:T W:x N:A E:x'],
    ],
    queen: [
      ['S:x W:x N:J E:x', 'N:A E:x S:x W:x', 'N:K E:x S:x W:Q'],
      ['S:x W:x N:J E:Q', 'E:x S:x W:x N:A', 'N:K E:x S:x W:x'],
    ],
    repeat: [
      ['S:x W:x N:J E:x', 'S:x W:x N:Q E:x', 'N:A E:x S:x W:K'],
      ['S:x W:x N:J E:K', 'E:x S:x W:x N:Q', 'N:A E:x S:x W:x'],
    ],
    kj: [
      ['S:x W:x N:J E:x', 'S:x W:Q N:K E:x', 'N:x E:x S:x W:A'],
      ['S:x W:x N:J E:Q', 'S:x W:x N:K E:x', 'N:x E:x S:x W:A'],
      ['S:x W:x N:J E:A', 'S:x W:x N:K E:x', 'N:x E:x S:x W:Q'],
      ['S:x W:x N:J E:Q', 'S:x W:x N:K E:A', 'E:x S:x W:x N:x'],
    ],
    double: [
      ['S:x W:x N:T E:x', 'S:x W:J N:Q E:x', 'N:A E:x S:x W:K'],
      ['S:x W:x N:T E:J', 'S:x W:x N:Q E:x', 'N:A E:x S:x W:K'],
      ['S:x W:x N:T E:K', 'S:x W:x N:Q E:x', 'N:A E:x S:x W:J'],
      ['S:x W:x N:T E:J', 'S:x W:x N:Q E:K', 'N:A E:x S:x W:x'],
    ],
    twoway: [
      ['S:K W:x N:x E:x', 'S:x W:x N:J E:x', 'N:A E:x S:x W:Q'],
      ['N:A E:x S:x W:x', 'N:x E:x S:T W:x', 'S:K W:x N:x E:Q'],
    ],
    ruffing: [
      ['N:K E:A S:xH W:x', 'N:Q E:x S:- W:x', 'N:J E:x S:- W:x'],
      ['N:K E:x S:- W:A', 'N:Q E:x S:- W:x', 'N:J E:x S:- W:x'],
    ],
    second: [
      ['S:x W:x N:Q E:x', 'S:K W:A N:x E:T', 'W:x N:x E:J S:x'],
      ['S:x W:A N:x E:x', 'W:x N:Q E:T S:x', 'N:x E:J S:K W:x'],
    ],
    third: [
      ['W:x N:x E:K S:A', 'E:x S:J W:Q N:x', 'W:T N:x E:x S:x'],
      ['W:x N:x E:x S:J', 'S:A W:T N:x E:x', 'S:x W:Q N:x E:K'],
    ],
    cover: [
      ['S:Q W:K N:A E:x', 'N:x E:J S:x W:x', 'E:T S:x W:x N:x'],
      ['S:Q W:x N:x E:x', 'S:x W:x N:A E:T', 'N:x E:J S:x W:K'],
    ],
    return: [
      ['W:5 N:x E:A S:x', 'E:x S:J W:Q N:x', 'W:K N:x E:xH S:x', 'W:7 N:xH E:xH S:KH', 'W:2 N:xH E:xH S:AH'],
    ],
  };
  const SEAT = { n: 0, e: 1, s: 2, w: 3 };
  const ORDER = '23456789TJQKA';
  const SPOT_ORDER = ['w', 'n', 's', 'e'];

  const t = pair => L(pair[0], pair[1]);
  let dialog;

  // `ranks` is a spade holding, or an object such as { S: 'Jxx', H: 'AK' } for a hand with more
  // than one suit. `led` is the index of the card led from this hand, or -1.
  // The layouts write small cards as x. Each x gets a real spot card: the lowest ranks not already
  // in that suit, dealt highest first to West, North, South and East in turn, so the defenders'
  // small cards beat declarer's. `hands` maps each seat to a holding such as { S: 'AQx' }; the
  // result has the same shape, each card marked `small` when it was an x.
  function spots(hands) {
    const out = Object.fromEntries(Object.keys(hands).map(seat => [seat, []]));
    const suits = [...new Set(Object.values(hands).flatMap(h => Object.keys(h)))];
    for (const suit of suits) {
      const held = Object.fromEntries(Object.keys(hands).map(seat => [seat, [...(hands[seat][suit] || '')]]));
      const used = Object.values(held).flat();
      const pool = [...'23456789T'].filter(r => !used.includes(r)).slice(0, used.filter(r => r === 'x').length).reverse();
      const cards = Object.fromEntries(Object.entries(held).map(([seat, rs]) => [seat, rs.map(rank => ({ suit, rank, small: rank === 'x' }))]));
      while (pool.length) {
        for (const seat of SPOT_ORDER) {
          const next = (cards[seat] || []).find(c => c.rank === 'x');
          if (next && pool.length) next.rank = pool.shift();
        }
      }
      Object.entries(cards).forEach(([seat, cs]) => out[seat].push(...cs));
    }
    return out;
  }

  // `cards` is the hand's cards in order. With no spades, the hand shows "void" and any other
  // cards it holds (a trump to ruff with). `led` is the index of the card led from this hand, or -1.
  function hand(cls, label, cards, led = -1, pick = null) {
    const box = document.createElement('div');
    box.className = 'fin-hand ' + cls;
    box.innerHTML = `<span class="fin-label" dir="auto">${label}</span>`;
    if (!cards.some(c => c.suit === 'S')) {
      const row = document.createElement('div');
      row.className = 'fin-row';
      row.innerHTML = `<span class="fin-void">${ltr(suitHtml('S'))}&nbsp;${L('void', 'חוסר')}</span>`;
      if (cards.length) renderFan(row, cards);
      box.appendChild(row);
    } else {
      const fan = renderFan(box, cards);
      if (led >= 0) fan.children[led].classList.add('led');
      if (pick) [].concat(pick.index).forEach(i => fan.children[i].classList.add('pick', pick.tone)); // the cards you play: green right, red wrong
    }
    return box;
  }

  function caseBox(c, best, worst) {
    const tone = c.tricks === best ? 'good' : c.tricks === worst ? 'bad' : 'part';
    const mark = { good: '✅', bad: '❌', part: '🟡' }[tone];
    const box = document.createElement('div');
    box.className = 'fin-case ' + tone;
    const k = KINDS[dialog.dataset.kind];
    const count = c.tricks === 1 ? L('1 trick', 'לקיחה אחת') : c.tricks === 0 ? L('no tricks', 'אין לקיחות') : L(`${c.tricks} tricks`, `${c.tricks} לקיחות`);
    const tricks = !k.defense ? count
      : c.tricks === 0 ? L('declarer makes no tricks', 'הכרוז לא לוקח אף לקיחה') : L(`declarer makes ${count}`, `הכרוז לוקח ${count}`);
    box.innerHTML = `<div class="fin-head">${mark} ${t(c.title)}: ${tricks}</div>`;
    const table = document.createElement('div');
    table.className = 'fin-table';
    const led = seat => (k.lead && k.lead[0] === seat ? k.lead[1] : -1);
    const pick = seat => (c.play && c.play[0] === seat ? { index: c.play[1], tone: tone === 'good' ? 'right' : 'wrong' } : null);
    const you = k.you || 'w';
    const labels = k.defense
      ? { n: L('North (dummy)', 'צפון (דומם)'), s: L('South (declarer)', 'דרום (הכרוז)'),
        w: you === 'w' ? L('West (you)', 'מערב (אתם)') : L('West (partner)', 'מערב (השותף)'),
        e: you === 'e' ? L('East (you)', 'מזרח (אתם)') : L('East (partner)', 'מזרח (השותף)') }
      : { n: L('North (dummy)', 'צפון (דומם)'), w: L('West', 'מערב'), e: L('East', 'מזרח'), s: L('South (you)', 'דרום (אתם)') };
    // The defenders' honors, filled out with small cards to the length of your longer hand; a void
    // South holds a small trump when the play needs one.
    const len = k.defense ? 0 : Math.max(k.north.length, k.south.length);
    const defender = honors => (honors + 'x'.repeat(len)).slice(0, len);
    const holding = h => (typeof h === 'string' ? { S: h } : h);
    const cards = spots(k.defense
      ? Object.fromEntries(Object.entries(k.hands).map(([seat, h]) => [seat, holding(h)]))
      : { n: { S: k.north }, e: { S: defender(c.e) }, w: { S: defender(c.w) },
        s: k.south ? { S: k.south } : k.trump ? { [k.trump]: 'x' } : {} });
    for (const seat of ['n', 'w', 'e', 's']) {
      table.appendChild(hand(seat, labels[seat], cards[seat], led(seat), pick(seat)));
    }
    const text = document.createElement('p');
    text.innerHTML = t(c.text);
    box.append(table, text);
    const rounds = (ROUNDS[dialog.dataset.kind] || [])[k.cases.indexOf(c)];
    if (rounds) {
      // Room for the trick from the start, so the table doesn't grow when Play starts.
      table.appendChild(Object.assign(document.createElement('div'), { className: 'fin-trick' }));
      box.append(player(table, labels, cards, rounds, k));
    }
    return box;
  }

  // The "Play" button: plays the case's rounds a card at a time in the middle of the table. After
  // each trick its cards go back to their hands, dimmed: ringed in green for the partnership that
  // won the trick and in red for the other one. The list says whether your side won it.
  function player(table, labels, start, rounds, k) {
    const wrap = document.createElement('div');
    wrap.className = 'fin-play';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn secondary';
    btn.textContent = L('▶ Play', '▶ שחקו');
    const list = document.createElement('ol');
    list.className = 'fin-rounds';
    const sum = document.createElement('p');
    sum.className = 'fin-sum';
    wrap.append(btn, list, sum);

    const parse = round => {
      let force = null;
      const plays = [];
      for (const tok of round.split(' ')) {
        if (tok[0] === '=') { force = tok[1].toLowerCase(); continue; }
        const [seat, spec] = tok.split(':');
        plays.push({ seat: seat.toLowerCase(), spec: spec === '-' ? null : { rank: spec[0], suit: spec[1] || 'S' } });
      }
      return { plays, force };
    };
    // The card a seat plays: the named card, or for x its lowest small card left in the suit.
    const take = (hand, spec) => {
      const left = hand.filter(c => !c.played && c.suit === spec.suit);
      if (spec.rank !== 'x') return left.find(c => c.rank === spec.rank);
      return left.filter(c => c.small).sort((a, b) => ORDER.indexOf(a.rank) - ORDER.indexOf(b.rank))[0];
    };
    // The highest trump if one was played, otherwise the highest card of the suit led.
    const winner = (plays, force) => {
      if (force) return plays.find(p => p.seat === force);
      const real = plays.filter(p => p.card);
      const suit = k.trump && real.some(p => p.card.suit === k.trump) ? k.trump : real[0].card.suit;
      return real.filter(p => p.card.suit === suit)
        .reduce((best, p) => (ORDER.indexOf(p.card.rank) > ORDER.indexOf(best.card.rank) ? p : best));
    };

    btn.addEventListener('click', () => {
      btn.disabled = true;
      list.innerHTML = '';
      sum.textContent = '';
      const hands = Object.fromEntries(Object.entries(start).map(([seat, cs]) => [seat, cs.map(c => ({ ...c }))]));
      const trick = document.createElement('div');
      trick.className = 'fin-trick';
      const draw = () => {
        table.innerHTML = '';
        for (const seat of ['n', 'w', 'e', 's']) {
          // A card in the trick leaves a hidden gap in its hand, so the other cards stay where they are.
          const shown = hands[seat];
          const box = hand(seat, labels[seat], shown);
          box.querySelectorAll('.card').forEach((el, i) => {
            if (shown[i].inTrick) el.classList.add('in-trick');
            else if (shown[i].played) el.classList.add('played', shown[i].won ? 'won' : 'lost');
          });
          table.appendChild(box);
        }
        table.appendChild(trick);
      };
      let r = 0, ours = 0;
      const nextRound = () => {
        if (r === rounds.length) {
          const theirs = rounds.length - ours;
          sum.innerHTML = k.defense
            ? L(`Declarer took <strong>${theirs}</strong>, your side <strong>${ours}</strong>.`, `הכרוז לקח <strong>${theirs}</strong>, הצד שלכם <strong>${ours}</strong>.`)
            : L(`You took <strong>${ours}</strong>, the defenders <strong>${theirs}</strong>.`, `לקחתם <strong>${ours}</strong>, המגינים <strong>${theirs}</strong>.`);
          btn.disabled = false;
          btn.textContent = L('↻ Play again', '↻ שחקו שוב');
          return;
        }
        const { plays, force } = parse(rounds[r]);
        trick.innerHTML = '';
        let i = 0;
        const step = () => {
          if (i < plays.length) {
            const play = plays[i++];
            if (play.spec) {
              play.card = take(hands[play.seat], play.spec);
              play.card.inTrick = true;
            }
            draw();
            const slot = document.createElement('div');
            slot.className = 'fin-slot ' + play.seat;
            play.el = createCardEl(play.card || {}, { faceDown: !play.card });
            slot.appendChild(play.el);
            trick.appendChild(slot);
            setTimeout(step, 600);
            return;
          }
          const win = winner(plays, force);
          const good = (win.seat === 'n' || win.seat === 's') !== !!k.defense;
          if (good) ours++;
          const side = seat => (seat === 'n' || seat === 's');
          plays.forEach(p => p.el.classList.add(side(p.seat) === side(win.seat) ? 'won' : 'lost'));
          const lead = SEAT_NAMES[SEAT[plays[0].seat]], by = SEAT_NAMES[SEAT[win.seat]];
          const li = document.createElement('li');
          li.innerHTML = `${good ? '✅' : '❌'} ` + L(`${lead} leads; ${by} wins with ${cardHtml(win.card)}.`,
            `${lead} מוביל; ${by} זוכה עם ${cardHtml(win.card)}.`);
          list.appendChild(li);
          r++;
          setTimeout(() => {
            plays.filter(p => p.card).forEach(p => Object.assign(p.card, { inTrick: false, played: true, won: side(p.seat) === side(win.seat) }));
            trick.innerHTML = '';
            draw();
            setTimeout(nextRound, 300);
          }, 1200);
        };
        step();
      };
      draw();
      nextRound();
    });
    return wrap;
  }

  function show(kind) {
    const k = KINDS[kind];
    if (!k) return;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
    }
    dialog.dataset.kind = kind;
    const tricks = k.cases.map(c => c.tricks);
    const [best, worst] = k.defense ? [Math.min(...tricks), Math.max(...tricks)] : [Math.max(...tricks), Math.min(...tricks)];
    dialog.innerHTML = `<h3>${t(k.title)}</h3>` +
      (k.trump ? `<p class="fin-trump">${suitHtml(k.trump)} ${trumpText(k.trump)}</p>` : '') +
      (k.setup ? `<p class="fin-setup">${t(k.setup)}</p>` : '') +
      (k.lead ? `<p class="fin-legend">${k.defense
        ? L('The raised, outlined card is the one led. The card set apart with a colored frame is the one you play: green for the right play, red for the wrong one.',
          'הקלף המורם והמסומן הוא הקלף שמובילים. הקלף המופרד עם המסגרת הצבעונית הוא הקלף שאתם משחקים: בירוק המשחק הנכון, באדום המשחק השגוי.')
        : L('The raised, outlined card is the one led.', 'הקלף המורם והמסומן הוא הקלף שמובילים.')}</p>` : '');
    const grid = document.createElement('div');
    grid.className = 'fin-cases' + (k.cases.length === 1 ? ' single' : '');
    k.cases.forEach(c => grid.appendChild(caseBox(c, best, worst)));
    const chance = document.createElement('p');
    chance.className = 'fin-chance';
    chance.innerHTML = t(k.chance);
    const close = document.createElement('button');
    close.className = 'btn';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    dialog.append(grid, chance, close);
    dialog.showModal();
    dialog.scrollTop = 0; // start at the top on a phone, not at the focused Close button
  }

  return { show };
})();

// The "Example" in the Tricks and Trumps lessons: one trick from practice/trick-examples.txt,
// played a card at a time, then the winner and the explanation.
const TrickDemo = (() => {
  const examples = lesson => ((typeof PRACTICE !== 'undefined' && PRACTICE.trickExamples) || []).filter(e => e.lesson === lesson);
  const text = t => (t ? L(t.en || t.he, t.he || t.en) : '');
  const toCard = code => ({ suit: code[0], rank: code[1], value: RANKS.indexOf(code[1]) + 2 });

  function mount(box) {
    const list = examples(box.dataset.lesson);
    if (!list.length) { box.innerHTML = ''; return; }
    box.innerHTML = `<p><button class="btn" type="button">${list.length > 1 ? L('Examples', 'דוגמאות') : L('Example', 'דוגמה')}</button></p>`;
    box.querySelector('button').addEventListener('click', () => render(box, list, 0, 0));
  }

  // The seat that wins: the highest trump if any was played, otherwise the highest card of the suit led.
  function winnerOf(ex) {
    const cards = ex.cards.map(toCard);
    const led = cards[ex.leader].suit;
    const beats = (a, b) => (a.suit === b.suit ? a.value > b.value : a.suit === ex.trump);
    let best = ex.leader;
    for (let i = 1; i < 4; i++) {
      const seat = (ex.leader + i) % 4;
      if (beats(cards[seat], cards[best])) best = seat;
    }
    return { seat: best, card: cards[best], ruffed: cards[best].suit !== led };
  }

  function render(box, list, ex, step) {
    const deal = list[ex];
    const done = step === 4;
    const played = seat => (seat - deal.leader + 4) % 4 < step;
    const toPlay = (deal.leader + step) % 4;
    const win = done ? winnerOf(deal) : null;
    const trumpLine = deal.trump === 'N'
      ? `<strong>${L('No trump', 'ללא שליט')}</strong>`
      : `${L('Trumps:', 'שליט:')} <strong>${suitHtml(deal.trump)} ${SUIT_NAME[deal.trump]}</strong>`;
    let result = '';
    if (done) {
      const line = L(`<strong>${SEAT_NAMES[win.seat]} wins the trick with ${cardHtml(win.card)}.</strong>`,
        `<strong>${SEAT_NAMES[win.seat]} זוכה בלקיחה עם ${cardHtml(win.card)}.</strong>`);
      result = `<div class="feedback good">${line}${deal.why ? `<div>${text(deal.why)}</div>` : ''}</div>`;
    }
    box.innerHTML = `
      <div class="auction-demo-head">
        ${list.length > 1 ? `<span class="practice-count">${L(`Example ${ex + 1} of ${list.length}`, `דוגמה ${ex + 1} מתוך ${list.length}`)}</span>` : ''}
        ${deal.note ? `<span>${text(deal.note)}</span>` : ''}
      </div>
      <div class="table trick-demo-table">
        ${[0, 3, 1, 2].map(s => `<div class="seat ${['north', 'east', 'south', 'west'][s]}${!done && s === toPlay ? ' to-play' : ''}${done && s === win.seat ? ' trick-winner' : ''}" data-seat="${s}">
          <div class="seat-label"><strong>${SEAT_NAMES[s]}</strong>${s === deal.leader ? ` <span>${L('(leads)', '(מוביל)')}</span>` : ''}</div>
        </div>`).join('')}
        <div class="trick-center">${trumpLine}</div>
      </div>
      <div class="drill-nav">
        <button class="btn secondary" type="button" data-act="back" ${step === 0 ? 'disabled' : ''}>${L('← Back', '→ אחורה')}</button>
        <button class="btn" type="button" data-act="next" ${done ? 'disabled' : ''}>${L('Next card →', 'הקלף הבא ←')}</button>
        ${list.length > 1 ? `<span class="drill-nav-gap"></span>
        <button class="btn secondary" type="button" data-act="prev-ex" ${ex === 0 ? 'disabled' : ''}>${L('← Previous example', '→ הדוגמה הקודמת')}</button>
        <button class="btn secondary" type="button" data-act="next-ex" ${ex === list.length - 1 ? 'disabled' : ''}>${L('Next example →', 'הדוגמה הבאה ←')}</button>` : ''}
      </div>
      <div aria-live="polite">${result}</div>`;
    for (let seat = 0; seat < 4; seat++) {
      const el = box.querySelector(`[data-seat="${seat}"]`);
      if (played(seat)) {
        const card = createCardEl(toCard(deal.cards[seat]));
        if (done && seat === win.seat) card.classList.add('winner');
        el.appendChild(card);
      } else {
        el.insertAdjacentHTML('beforeend', '<div class="card-slot" aria-hidden="true"></div>');
      }
    }
    const moves = {
      back: () => render(box, list, ex, step - 1),
      next: () => { Sound.cardPlayed(); render(box, list, ex, step + 1); },
      'prev-ex': () => render(box, list, ex - 1, 0),
      'next-ex': () => render(box, list, ex + 1, 0),
    };
    box.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', () => {
      const which = btn.dataset.act;
      moves[which]();
      const again = box.querySelector(`[data-act="${which}"]`);
      (again && !again.disabled ? again : box.querySelector('[data-act="next"]:not(:disabled)') || box.querySelector('[data-act="back"]')).focus({ preventScroll: true });
    }));
  }

  return { mount };
})();

// The "Examples" in the auction lesson: a full deal from practice/auction-examples.txt, with the
// auction revealed one call at a time.
const AuctionDemo = (() => {
  const examples = () => (typeof PRACTICE !== 'undefined' && PRACTICE.auctionExamples) || [];
  const text = t => (t ? L(t.en || t.he, t.he || t.en) : '');
  const COLUMNS = [3, 0, 1, 2]; // the auction box lists West, North, East, South
  let ex = 0, step = 0;

  function mount(box) {
    if (!examples().length) { box.innerHTML = ''; return; }
    box.innerHTML = `<p><button class="btn" type="button">${L('Examples', 'דוגמאות')}</button></p>`;
    box.querySelector('button').addEventListener('click', () => { ex = 0; step = 0; render(box); });
  }

  // The final contract, e.g. "4♥ by South, doubled", or null when all four players passed.
  function contract(deal) {
    const calls = deal.auction;
    const seat = i => (deal.dealer + i) % 4;
    const last = calls.reduce((j, c, i) => (/^\d/.test(c) ? i : j), -1);
    if (last < 0) return null;
    const bid = calls[last];
    const side = seat(last) % 2;
    const declarer = seat(calls.findIndex((c, i) => /^\d/.test(c) && c[1] === bid[1] && seat(i) % 2 === side));
    const after = calls.slice(last + 1);
    const dbl = after.includes('XX') ? L(' redoubled', ', ברידאבל') : after.includes('X') ? L(' doubled', ', בדאבל') : '';
    return { bid, declarer, dbl };
  }

  function auctionBox(deal) {
    const first = COLUMNS.indexOf(deal.dealer);
    const cells = Array(first).fill('<td></td>');
    deal.auction.slice(0, step).forEach((c, i) => {
      cells.push(`<td class="${i === step - 1 ? 'latest' : ''}">${bidHtml(c)}</td>`);
    });
    if (step < deal.auction.length) cells.push('<td class="ask">?</td>');
    // As many rows as the whole auction needs, from the first call on, so the table doesn't grow as it goes.
    const full = Math.ceil((first + deal.auction.length) / 4) * 4;
    while (cells.length < full || cells.length % 4) cells.push('<td></td>');
    const rows = [];
    for (let i = 0; i < cells.length; i += 4) rows.push(`<tr>${cells.slice(i, i + 4).join('')}</tr>`);
    return `
      <table class="bid-box">
        <tr>${COLUMNS.map(s => `<th class="${s === deal.dealer ? 'dealer' : ''}">${SEAT_NAMES[s]}</th>`).join('')}</tr>
        ${rows.join('')}
      </table>`;
  }

  function render(box) {
    const list = examples();
    const deal = list[ex];
    const done = step === deal.auction.length;
    const toBid = (deal.dealer + step) % 4;
    let result = '';
    if (done) {
      const c = contract(deal);
      const line = c
        ? L(`<strong>Final contract: ${bidHtml(c.bid)}${c.dbl} by ${SEAT_NAMES[c.declarer]}.</strong>`,
          `<strong>החוזה הסופי: ${bidHtml(c.bid)}${c.dbl}. הכרוז: ${SEAT_NAMES[c.declarer]}.</strong>`)
        : L('<strong>All four players passed: the cards are thrown in and dealt again.</strong>',
          '<strong>כל ארבעת השחקנים אמרו פאס: הקלפים נאספים ומחולקים מחדש.</strong>');
      result = `<div class="feedback good">${line}${deal.why ? `<div>${text(deal.why)}</div>` : ''}</div>`;
    }
    box.innerHTML = `
      <div class="auction-demo-head">
        <span class="practice-count">${L(`Example ${ex + 1} of ${list.length}`, `דוגמה ${ex + 1} מתוך ${list.length}`)}</span>
        ${deal.note ? `<span>${text(deal.note)}</span>` : ''}
      </div>
      <div class="table puzzle-table deal-table auction-demo-table">
        ${[0, 3, 1, 2].map(s => `<div class="seat ${['north', 'east', 'south', 'west'][s]}${!done && s === toBid ? ' to-play' : ''}" data-seat="${s}"></div>`).join('')}
        <div class="deal-center">${auctionBox(deal)}</div>
        <div class="trick-nav" role="group" aria-label="${L('Bids', 'הכרזות')}">
          <button class="tool" type="button" data-act="back" title="${L('Back one bid', 'הכרזה אחת אחורה')}" ${step === 0 ? 'disabled' : ''}><svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 5v14L6 12z"/></svg><span>${L('Back', 'אחורה')}</span></button>
          <button class="tool" type="button" data-act="next" title="${L('Show the next bid', 'הצגת ההכרזה הבאה')}" ${done ? 'disabled' : ''}><svg class="solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l11-7z"/></svg><span>${L('Next bid', 'ההכרזה הבאה')}</span></button>
        </div>
        ${list.length > 1 ? `<div class="table-tools" role="group" aria-label="${L('Examples', 'דוגמאות')}">
          <button class="tool nav-tool" type="button" data-act="prev-ex" title="${L('Previous example', 'הדוגמה הקודמת')}" aria-label="${L('Previous example', 'הדוגמה הקודמת')}" ${ex === 0 ? 'disabled' : ''}><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <span class="tn-at" title="${L(`Example ${ex + 1} of ${list.length}`, `דוגמה ${ex + 1} מתוך ${list.length}`)}">${L('Example', 'דוגמה')}<br>${ex + 1} / ${list.length}</span>
          <button class="tool nav-tool" type="button" data-act="next-ex" title="${L('Next example', 'הדוגמה הבאה')}" aria-label="${L('Next example', 'הדוגמה הבאה')}" ${ex === list.length - 1 ? 'disabled' : ''}><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>` : ''}
      </div>
      <div aria-live="polite">${result}</div>`;
    deal.hands.forEach((spec, s) => {
      const el = box.querySelector(`[data-seat="${s}"]`);
      el.innerHTML = `<div class="seat-label"><strong>${SEAT_NAMES[s]}</strong>${s === deal.dealer ? ` <span>${L('(dealer)', '(מחלק)')}</span>` : ''}</div>`;
      renderSuitRows(el, parseHand(spec));
    });
    const act = {
      back: () => { step--; },
      next: () => { step++; },
      'prev-ex': () => { ex--; step = 0; },
      'next-ex': () => { ex++; step = 0; },
    };
    box.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', () => {
      const which = btn.dataset.act;
      act[which]();
      render(box);
      const again = box.querySelector(`[data-act="${which}"]`);
      (again && !again.disabled ? again : box.querySelector('[data-act="next"]:not(:disabled)') || box.querySelector('[data-act="back"]')).focus({ preventScroll: true });
    }));
  }

  return { mount };
})();

// An example hand's auction, drawn like Play a Hand's (West, North, East, South columns), with the
// final bid highlighted. `dealer` is a seat (0 North, 1 East, 2 South, 3 West); calls like '1S', 'P'.
// `alerts` (optional) lists the alerted calls: [{ call: index in `calls`, en, he }]. An alerted call
// gets a "!" mark, and hovering over it, or tapping it, shows its explanation.
let alertIds = 0;
// A tap opens an alerted call's explanation (phones don't focus a tapped button); a tap anywhere else closes it.
document.addEventListener('click', e => {
  const cell = e.target.closest('.alert-call')?.parentElement;
  document.querySelectorAll('td.alerted.open').forEach(td => { if (td !== cell) td.classList.remove('open'); });
  if (cell) cell.classList.toggle('open');
});
function exampleAuction(dealer, calls, alerts = []) {
  const cols = [3, 0, 1, 2];
  const final = calls.reduce((j, c, i) => (/^\d/.test(c) ? i : j), -1);
  const cells = Array(cols.indexOf(dealer)).fill('<td></td>');
  calls.forEach((c, i) => {
    const alert = alerts.find(a => a.call === i);
    const cls = [i === final ? 'final' : '', alert ? 'alerted' : ''].filter(Boolean).join(' ');
    const id = alert && `alert-${++alertIds}`;
    const body = alert
      ? `<button type="button" class="alert-call" aria-describedby="${id}">${bidHtml(c)}<span class="alert-mark" aria-hidden="true">!</span></button><span class="alert-tip" role="tooltip" id="${id}"><strong>${L('Alert', 'התראה')}:</strong> ${colorSuits(L(alert.en, alert.he))}</span>`
      : bidHtml(c);
    cells.push(`<td${cls ? ` class="${cls}"` : ''}>${body}</td>`);
  });
  while (cells.length % 4) cells.push('<td></td>');
  const rows = [];
  for (let i = 0; i < cells.length; i += 4) rows.push(`<tr>${cells.slice(i, i + 4).join('')}</tr>`);
  return `<div class="ex-auction"><table class="bid-box" aria-label="${L('The auction', 'המכרז')}">
    <tr>${cols.map(seat => `<th${seat === dealer ? ' class="dealer"' : ''}>${SEAT_NAMES[seat]}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
}

// The practice under the table of leads against no-trump: one holding per row of the table, and you
// click the card you'd lead from each. Every answer shows right or wrong at once; the rows come in
// a new order each time.
const LeadQuiz = (() => {
  const why = {
    touching: () => L('the top of three touching honors', 'העליון מבין שלושה הונורים צמודים'),
    broken: () => L('the top of a broken sequence', 'העליון ברצף השבור'),
    interior: () => L('the top of the interior sequence', 'העליון ברצף הפנימי'),
    fourth: () => L('fourth best from your longest suit', 'הרביעי מלמעלה בסדרה הארוכה שלכם'),
    ak: () => L('the A from A-K', 'ה-A מתוך A-K'),
    honors: () => L('the top of touching honors', 'העליון מבין הונורים צמודים'),
    doubleton: () => L('the top of a doubleton', 'העליון מדאבלטון'),
    honor4: () => L('fourth best from a suit with an honor', 'הרביעי מלמעלה מסדרה עם הונור'),
    honor3: () => L('low from three cards with an honor', 'נמוך משלושה קלפים עם הונור'),
    nothing3: () => L('the top of three small cards, "top of nothing"', 'העליון משלושה קטנים, "העליון מכלום"'),
    nothing4: () => L('the second highest from four small cards', 'השני מלמעלה מארבעה קטנים'),
    even2: () => L('high-low shows an even number: the higher card first', 'גבוה-נמוך מראה מספר זוגי: קודם הקלף הגבוה'),
    even4: () => L('a high card shows an even number; from four, the second highest keeps your top card (the highest shows even too)', 'קלף גבוה מראה מספר זוגי; מארבעה, השני מלמעלה שומר על הקלף העליון (גם העליון מראה זוגי)'),
    odd: () => L('your lowest card shows an odd number', 'הקלף הנמוך ביותר שלכם מראה מספר אי-זוגי'),
  };
  // Each holding in a table, with a small card (x) after the honors, and the card to lead. No
  // trumps against the suit contract, so a holding is never in spades there.
  const SETS = {
    nt: { contract: '3N', suits: SUITS, holdings: [
      ['AKQx', 'A', 'touching'], ['KQJx', 'K', 'touching'], ['QJTx', 'Q', 'touching'], ['JT9x', 'J', 'touching'],
      ['KQTx', 'K', 'broken'], ['QJ9x', 'Q', 'broken'], ['JT8x', 'J', 'broken'],
      ['AJTx', 'J', 'interior'], ['KJTx', 'J', 'interior'], ['KT9x', 'T', 'interior'], ['QT9x', 'T', 'interior'],
      ['KJ742', '4', 'fourth'],
    ] },
    suit: { contract: '4S', suits: ['H', 'D', 'C'], holdings: [
      ['AKx', 'A', 'ak'], ['KQx', 'K', 'honors'], ['QJx', 'Q', 'honors'], ['JTx', 'J', 'honors'],
      ['73', '7', 'doubleton'], ['K963', '3', 'honor4'], ['K93', '3', 'honor3'],
      ['862', '8', 'nothing3'], ['9752', '7', 'nothing4'],
    ] },
    // The table in Third hand high: partner leads the 4, dummy plays, and you play third.
    third: { third: true, suits: SUITS, holdings: [
      ['KJ5', 'K', () => L('third hand high: your K forces out declarer\'s A', 'יד שלישית גבוה: ה-K מוציא את ה-A של הכרוז'), '4', '763', '3'],
      ['QJ5', 'J', () => L('the cheaper of touching honors: the J does the work of the Q', 'הזול מבין הונורים צמודים: ה-J עושה את העבודה של ה-Q'), '4', '763', '3'],
      ['QT5', 'T', () => L('play cheaply: with dummy\'s J still there, your 10 is as good as the Q', 'שחקו בזול: כשה-J בדומם, ה-10 שלכם שווה ל-Q'), '4', 'J83', '3'],
      ['KJ5', 'J', () => L('play cheaply: your K stays over dummy\'s Q', 'שחקו בזול: ה-K שלכם נשאר מעל ה-Q של הדומם'), '4', 'Q83', '3'],
      ['AJ5', 'J', () => L('finesse against dummy\'s Q: your A stays over it', 'עקיפה נגד ה-Q של הדומם: ה-A שלכם נשאר מעליה'), '4', 'Q83', '3'],
      ['AJ5', 'A', () => L('dummy played the K: cover it with the A to win the trick', 'הדומם שיחק את ה-K: כסו אותו ב-A כדי לזכות בלקיחה'), '4', 'K83', 'K'],
      ['AK5', 'K', () => L('the cheaper of touching honors: the K from A-K', 'הזול מבין הונורים צמודים: ה-K מתוך <bdi dir="ltr">A-K</bdi>'), '4', '763', '3'],
      ['KQ5', 'Q', () => L('the cheaper of touching honors: the Q from K-Q', 'הזול מבין הונורים צמודים: ה-Q מתוך <bdi dir="ltr">K-Q</bdi>'), '4', '763', '3'],
      ['952', '9', () => L('third hand high even with small cards: the 9 can push out a high card', 'יד שלישית גבוה גם עם קלפים קטנים: ה-9 יכול להוציא קלף גבוה'), '4', '763', '3'],
      ['K85', 'K', () => L('cover an honor with an honor: your K beats dummy\'s Q', 'כסו הונור בהונור: ה-K שלכם מנצח את ה-Q של הדומם'), '4', 'Q72', 'Q'],
    ] },
    // The table in Count signals: declarer leads the suit, and you show how many cards you hold.
    count: { count: true, suits: SUITS, holdings: [
      ['73', '7', 'even2'], ['82', '8', 'even2'],
      ['962', '2', 'odd'], ['853', '3', 'odd'],
      ['9742', '97', 'even4'], ['8653', '86', 'even4'],
      ['97532', '2', 'odd'], ['T8643', '3', 'odd'],
    ] },
    // The table in Attitude signals: your cards when partner leads an honor and dummy plays low.
    attitude: { signal: true, suits: SUITS, holdings: [
      ['Q83', '8', () => L('encourage with a high card: you hold the Q', 'רוצה, עם קלף גבוה: יש לכם את ה-Q'), 'A'],
      ['962', '2', () => L('discourage with your lowest card: you have no honor to help', 'לא רוצה, עם הקלף הנמוך ביותר: אין לכם הונור שעוזר'), 'A'],
      ['73', '7', () => L('high-low shows a doubleton: partner can give you a ruff on the third round', 'גבוה-נמוך מראה דאבלטון: השותף יכול לתת לכם חיתוך בסיבוב השלישי'), 'A'],
      ['A62', 'A6', () => L('overtake with the A if you want a switch, or encourage with the 6', 'עקפו עם ה-A אם אתם רוצים מעבר לסדרה אחרת, או אמרו רוצה עם ה-6'), 'K'],
      ['J73', '7', () => L("encourage: your J completes partner's K-Q-J", 'רוצה: ה-J שלכם משלים את ה-K-Q-J של השותף'), 'K'],
      ['852', '2', () => L('discourage: you have neither the A nor the J', 'לא רוצה: אין לכם לא A ולא J'), 'K'],
      ['A83', 'A8', () => L("overtake with the A so you don't block the suit, or encourage with the 8", 'עקפו עם ה-A כדי לא לחסום את הסדרה, או אמרו רוצה עם ה-8'), 'Q'],
      ['K52', '5', () => L('encourage with the 5: unblock the K only from K-x', 'רוצה עם ה-5: את ה-K משחררים רק מ-K-x'), 'Q'],
      ['T74', '7', () => L('encourage: your 10 fills in Q-J-10', 'רוצה: ה-10 שלכם משלים את Q-J-10'), 'Q'],
      ['A73', '7A', () => L('the 7 encourages when dummy plays low; play the A (third hand high) if dummy plays an honor', 'ה-7 אומר רוצה כשהדומם משחק נמוך; שחקו את ה-A (שלישי גבוה) אם הדומם משחק הונור'), 'J'],
      ['K62', '6K', () => L('the 6 encourages when dummy plays low; play the K if dummy plays the Q', 'ה-6 אומר רוצה כשהדומם משחק נמוך; שחקו את ה-K אם הדומם משחק את ה-Q'), 'J'],
      ['962', '2', () => L("discourage: the 9 alone isn't a reason to continue", 'לא רוצה: ה-9 לבד אינו סיבה להמשיך'), 'J'],
    ] },
  };
  const label = r => (r === 'T' ? '10' : r);

  function mount(box) {
    const set = SETS[box.dataset.quiz] || SETS.nt;
    const order = set.holdings.map((h, i) => ({ h, suit: set.suits[i % set.suits.length], key: Math.random() })).sort((a, b) => a.key - b.key);
    const picks = order.map(() => null);
    // A row: [your cards, the right card(s), the reason, and for a signal, partner's lead].
    const reason = kind => (typeof kind === 'function' ? kind() : why[kind]());
    const ok = (i, pick) => order[i].h[1].includes(pick);
    const render = () => {
      const right = picks.filter((p, i) => p !== null && ok(i, p)).length;
      const done = picks.every(p => p !== null);
      const verb = set.signal || set.count || set.third ? L('play', 'שחקו') : L('lead', 'הובילו');
      box.innerHTML = `
        <p class="lq-title">${set.third
          ? `<strong>${L('Practice: partner leads low and dummy plays. Which card do you play third?', 'תרגול: השותף מוביל נמוך והדומם משחק. איזה קלף אתם משחקים שלישיים?')}</strong>
            ${L('Click your card in each row.', 'לחצו על הקלף שלכם בכל שורה.')}`
          : set.count
          ? `<strong>${L('Practice: declarer leads a suit, and partner needs your count. Which card do you play?', 'תרגול: הכרוז מוביל סדרה, והשותף צריך את הספירה שלכם. איזה קלף אתם משחקים?')}</strong>
            ${L('Click your card in each row.', 'לחצו על הקלף שלכם בכל שורה.')}`
          : set.signal
          ? `<strong>${L('Practice: partner leads an honor and dummy plays low. Which card do you play?', 'תרגול: השותף מוביל הונור והדומם משחק נמוך. איזה קלף אתם משחקים?')}</strong>
            ${L('Click your card in each row.', 'לחצו על הקלף שלכם בכל שורה.')}`
          : `<strong>${L(`Practice: which card do you lead against ${bidHtml(set.contract)}?`, `תרגול: נגד ${bidHtml(set.contract)}, איזה קלף מובילים?`)}</strong>
            ${L('Click the card you would lead from each holding.', 'לחצו על הקלף שהייתם מובילים מכל החזקה.')}`}</p>
        <ol class="lq-rows">${order.map(({ h: [cards, answer, kind, led, dummy, plays], suit }, i) => {
          const pick = picks[i];
          const buttons = [...cards].map(r => {
            const cls = pick === null ? '' : answer.includes(r) ? ' lead' : r === pick ? ' wrong' : '';
            return `<button type="button" class="lq-card${cls}" data-row="${i}" data-rank="${r}" ${pick === null ? '' : 'disabled'}>${label(r)}</button>`;
          }).join('');
          const cardsRight = [...answer].map(label).join(L(' or ', ' או '));
          const result = pick === null ? ''
            : ok(i, pick) ? `<span class="lq-result good">✓ ${L('Success', 'הצלחה')}: ${reason(kind)}</span>`
              : `<span class="lq-result bad">✗ ${L('Fail', 'כישלון')}: ${L(`${verb} the ${cardsRight}: ${reason(kind)}`, `${verb} את ה-${cardsRight}: ${reason(kind)}`)}</span>`;
          const lead = set.third ? `<span class="lq-led">${L('Partner leads', 'השותף מוביל')} <bdi dir="ltr">${suitHtml(suit)}${label(led)}</bdi>, ${L('dummy plays', 'הדומם משחק')} <bdi dir="ltr" class="lq-dummy">${[...dummy].map(r => `<span${r === plays ? ' class="played"' : ''}>${label(r)}</span>`).join('')}</bdi>, ${L('you hold', 'אצלכם')}</span>`
            : set.count ? `<span class="lq-led">${L('Declarer leads', 'הכרוז מוביל')} <bdi dir="ltr">${suitHtml(suit)}</bdi>, ${L('you hold', 'אצלכם')}</span>` : led ? `<span class="lq-led">${L('Partner leads', 'השותף מוביל')} <bdi dir="ltr">${suitHtml(suit)}${label(led)}</bdi>, ${L('you hold', 'אצלכם')}</span>` : '';
          return `<li>${lead}<span class="lq-hand">${suitHtml(suit)}<bdi dir="ltr">${buttons}</bdi></span>${result}</li>`;
        }).join('')}</ol>
        ${done ? `<p class="lq-score"><strong>${L(`${right} of ${order.length} right.`, `${right} מתוך ${order.length} נכונות.`)}</strong> <button type="button" class="btn secondary lq-again">${L('Try again', 'נסו שוב')}</button></p>` : ''}`;
      box.querySelectorAll('.lq-card:not([disabled])').forEach(b => b.addEventListener('click', () => {
        const i = Number(b.dataset.row);
        picks[i] = b.dataset.rank;
        (ok(i, picks[i]) ? Sound.correct : Sound.wrong)();
        render();
      }));
      box.querySelector('.lq-again')?.addEventListener('click', () => mount(box));
    };
    render();
  }
  return { mount };
})();

// Lesson 14's planning example (3NT): the sure tricks and the potential tricks in ♦K-Q-J, and a
// button that leads the ♦K so the defenders' ♦A takes it and the ♦Q-J become sure tricks.
const PlanExample = (() => {
  // Per suit: North's and South's cards, and which of them are sure (s) or potential (p) tricks.
  const ROWS = [
    { suit: 'S', north: '6532', south: 'AK4', sure: { south: 'AK' } },
    { suit: 'H', north: 'A64', south: 'K752', sure: { north: 'A', south: 'K' } },
    { suit: 'D', north: 'KQJ', south: '873', potential: { north: 'KQJ' } },
    { suit: 'C', north: 'Q62', south: 'AK5', sure: { north: 'Q', south: 'AK' } },
  ];

  function cards(row, side, after) {
    return `<bdi dir="ltr">${[...row[side]].map(r => {
      let cls = (row.sure?.[side] || '').includes(r) ? 'sure' : (row.potential?.[side] || '').includes(r) ? 'potential' : '';
      if (after && cls === 'potential') cls = r === 'K' ? 'lost' : 'sure'; // the ♦K is lost to the ♦A
      return cls ? `<span class="pe-card ${cls}">${r}</span>` : `<span class="pe-small">${r}</span>`;
    }).join('')}</bdi>`;
  }

  function render(box, after) {
    // A hand as in a bridge diagram: the seat, then one line per suit with its symbol.
    const hand = (side, name) => `<div class="pe-hand"><div class="pe-seat">${name}</div>${ROWS.map(r =>
      `<div class="pe-line${r.potential ? ' pe-key' : ''}">${suitHtml(r.suit)} ${cards(r, side, after)}</div>`).join('')}</div>`;
    const sureOf = row => (row.sure?.north || '').length + (row.sure?.south || '').length + (after && row.potential ? 2 : 0);
    const potOf = row => (!after && row.potential ? 2 : 0); // K-Q-J: the ace takes one, two are left
    const sure = ROWS.reduce((n, r) => n + sureOf(r), 0), pot = ROWS.reduce((n, r) => n + potOf(r), 0);
    const dK = colorSuits('♦K'), dA = colorSuits('♦A'), dQJ = colorSuits('♦Q-J'), dKQJ = colorSuits('♦K-Q-J');
    box.innerHTML = `
      <p class="pe-title"><strong>${L('Example', 'דוגמה')}:</strong> ${L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>.`, `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>.`)}</p>
      <p class="pe-legend"><span class="pe-card sure">A</span> ${L('sure trick', 'לקיחה בטוחה')} <span class="pe-card potential">K</span> ${L('potential trick', 'לקיחה פוטנציאלית')}${after ? ` <span class="pe-card lost">K</span> ${L('lost to the ace', 'הפסיד לאס')}` : ''}</p>
      <div class="pe-layout">
        ${exampleAuction(2, ['1N', 'P', '3N', 'P', 'P', 'P'])}${bidToggle(box)}
        <div class="pe-diagram">
          ${hand('north', L('North (dummy)', 'צפון (דומם)'))}
          ${hand('south', L('South (you)', 'דרום (אתם)'))}
        </div>
        <table class="tbl pe-table">
          <tr><th></th><th>${L('Sure', 'בטוחות')}</th><th>${L('Potential', 'פוטנציאל')}</th></tr>
          ${ROWS.map(r => `<tr${r.potential ? ' class="pe-key"' : ''}><td>${suitHtml(r.suit)}</td><td class="pe-num">${sureOf(r)}</td><td class="pe-num">${potOf(r) || '–'}</td></tr>`).join('')}
          <tr class="total"><td>${L('Total', 'סה"כ')}</td><td class="pe-num">${sure}</td><td class="pe-num">${pot || '–'}</td></tr>
        </table>
      </div>
      <ol class="pe-steps">
        <li><strong>${L('Count your sure tricks', 'ספרו את הלקיחות הבטוחות')}:</strong> ${L(
          `${colorSuits('♠A-K')}, ${colorSuits('♥A-K')} and ${colorSuits('♣A-K-Q')}: ${ltr('2 + 2 + 3 = <strong>7</strong>')}.`,
          `${colorSuits('♠A-K')}, ${colorSuits('♥A-K')} ו-${colorSuits('♣A-K-Q')}: ${ltr('2 + 2 + 3 = <strong>7</strong>')}.`)}</li>
        <li><strong>${L('Compare with the target', 'השוו ליעד')}:</strong> ${L('you need 9, so you need <strong>2 more</strong>.', 'אתם צריכים 9, ולכן חסרות <strong>עוד 2</strong>.')}</li>
        <li><strong>${L('Choose how to find them', 'בחרו איך להשיג אותן')}:</strong> ${L(
          `the ${dKQJ} are <strong>potential tricks</strong>: not winners yet, because the defenders have the ${dA}. Lead the ${dK} to <strong>force out the ace</strong>. The ${dA} takes one trick, and then the ${dQJ} are the highest diamonds left: two <strong>sure tricks</strong>.`,
          `ה-${dKQJ} הן <strong>לקיחות פוטנציאליות</strong>: עדיין לא זוכות, כי ה-${dA} אצל המגינים. הובילו את ה-${dK} כדי <strong>להוציא את האס</strong>. ה-${dA} לוקח לקיחה אחת, ואז ה-${dQJ} הם הדיאמונדים הגבוהים שנשארו: שתי <strong>לקיחות בטוחות</strong>.`)}</li>
      </ol>
      <p class="pe-action"><button class="btn${after ? ' secondary' : ''} pe-play" type="button">${after ? L('↺ Back to the start', '↺ חזרה להתחלה') : L(`Lead the ${dK}`, `הובילו את ה-${dK}`)}</button></p>
      ${after ? `<p class="pe-result">${L(
        `The defenders won the ${dA}. Now the ${dQJ} are winners: <strong>${ltr('7 + 2 = 9')} sure tricks</strong>, enough for ${bidHtml('3N')}. Do this early, as soon as you win the first trick, while your aces and kings still stop the defenders' suits.`,
        `המגינים זכו ב-${dA}. עכשיו ה-${dQJ} זוכים: <strong>${ltr('7 + 2 = 9')} לקיחות בטוחות</strong>, מספיק ל-${bidHtml('3N')}. עשו את זה מוקדם, מיד כשאתם זוכים בלקיחה הראשונה, כל עוד האסים והמלכים שלכם עוצרים את הסדרות של המגינים.`)}</p>` : ''}`;
    wireBidToggle(box);
    box.querySelector('.pe-play').addEventListener('click', () => {
      const top = box.querySelector('.pe-steps').scrollTop;
      render(box, !after);
      afterStep(box, top, '.pe-steps', fitPlan);
    });
  }
  // On a phone the steps scroll on their own, with room kept for the result that the button shows.
  const fitPlan = box => fitScroll(box, box.querySelector('.pe-steps'), '--steps-max', line => (box.querySelector('.pe-result') ? 0 : line * 6 + 24));

  return { mount: box => { watchFit(box, fitPlan); render(box, false); } };
})();

// A four-hand example deal in a lesson, played step by step (see DEAL_EXAMPLES). Each step plays
// some cards (keys like 'WS6': West's ♠6) and explains them; an optional "what if" shows a
// wrong line. Cards are marked by `mark(seat, suit, rank, step)` and crossed out once played.
function dealExample(cfg) {
  const rank = r => (r === 'T' ? '10' : r);
  // A phone shows a seat's letter beside the hand instead of its name above it.
  const seatLabel = seat => `<div class="pe-seat"><span class="seat-name">${cfg.names[seat]}</span><span class="seat-letter">${{ N: L('N', 'צ'), E: L('E', 'מז'), S: L('S', 'ד'), W: L('W', 'מע') }[seat]}</span></div>`;
  if (cfg.tricks) return box => { watchFit(box); renderCards(box, 0, null); };

  // Card by card: `cfg.tricks` lists each trick's four cards in play order, with a note. An
  // optional `cfg.alt` ({button, tricks}) plays a wrong line instead, from the start.
  function renderCards(box, n, alt) {
    const tricks = alt ? alt.tricks : cfg.tricks;
    const order = tricks.flatMap(t => t.cards);
    const played = new Set(order.slice(0, n));
    const trump = cfg.contract[1] === 'N' ? null : cfg.contract[1];
    const value = k => RANKS.indexOf(k[2]);
    const winner = cards => cards.reduce((w, k) => {
      const better = k[1] === w[1] ? value(k) > value(w) : k[1] === trump;
      return better ? k : w;
    });
    const done = Math.floor(n / 4);
    const won = { ns: 0, ew: 0 };
    tricks.slice(0, done).forEach(t => { won['NS'.includes(winner(t.cards)[0]) ? 'ns' : 'ew']++; });
    const t = n ? Math.floor((n - 1) / 4) : -1; // the trick on the table
    const onTable = t >= 0 ? tricks[t].cards.slice(0, n - t * 4) : [];
    const win = onTable.length === 4 ? winner(onTable) : null;
    const left = (cfg.count.seats || ['W', 'E']).reduce((c, seat) => c + [...cfg.hands[seat][cfg.count.suit]].filter(r => !played.has(seat + cfg.count.suit + r)).length, 0);
    const ctx = { left, played, n };
    const cls = (seat, suit, r) => {
      const k = seat + suit + r;
      if (onTable.includes(k)) return 'played on-table' + (k === win ? ' trick-win' : ''); // highlighted in the hand on a phone
      return played.has(k) ? 'played' : cfg.mark(seat, suit, r, ctx) || '';
    };
    const hand = seat => `<div class="pe-hand te-${seat}">${seatLabel(seat)}${SUITS.map(z =>
      `<div class="pe-line">${suitHtml(z)} <bdi dir="ltr">${[...cfg.hands[seat][z]].map(r => {
        const c = cls(seat, z, r);
        return c ? `<span class="pe-card ${c}">${rank(r)}</span>` : `<span class="pe-small">${rank(r)}</span>`;
      }).join('') || '–'}</bdi></div>`).join('')}</div>`;
    const slot = seat => {
      const k = onTable.find(x => x[0] === seat);
      return `<span class="tr-slot tr-${seat}${k && k === win ? ' win' : ''}">${k ? ltr(rank(k[2]) + suitHtml(k[1])) : ''}</span>`;
    };
    const note = t >= 0 ? `<strong>${L(`Trick ${t + 1}`, `לקיחה ${t + 1}`)}:</strong> ${tricks[t].note}` : (alt || cfg).startNote;
    const bad = alt && n === order.length && !alt.good; // a wrong line ends in red
    // The contract with declarer, and each side's tricks below it.
    const scoreBox = `<div class="score-box" role="img" aria-label="${L(`${cfg.contract} by South. Tricks: North-South ${won.ns}, East-West ${won.ew}`, `${cfg.contract}, הכרוז: דרום. לקיחות: צפון-דרום ${won.ns}, מזרח-מערב ${won.ew}`)}">
      <div class="sb-contract">${bidHtml(cfg.contract)}<small>${L('South', 'דרום')}</small></div>
      <div class="sb-side"><small>${L('N-S', 'צ-ד')}</small><b>${won.ns}</b></div>
      <div class="sb-side"><small>${L('E-W', 'מז-מע')}</small><b>${won.ew}</b></div>
    </div>`;
    const counter = `${cfg.count.label}: <strong>${left}</strong>`;
    box.innerHTML = `
      <p class="pe-title"><strong>${L('Example', 'דוגמה')}:</strong> ${cfg.intro}</p>
      <p class="pe-legend">${cfg.legend.map(([c, r, text]) => `<span class="pe-leg"><span class="pe-card ${c}">${r}</span> ${text}</span>`).join(' ')}</p>
      <div class="te-table">
        ${exampleAuction(cfg.dealer, cfg.auction)}${bidToggle(box)}
        ${hand('N')}${hand('W')}
        <div class="te-center tr-center">
          ${scoreBox}
          <div class="tr-trick">${['N', 'W', 'E', 'S'].map(slot).join('')}</div>
          <span>${counter}</span>
        </div>
        ${hand('E')}${hand('S')}
        <div class="te-tally">${scoreBox} <span>${counter}</span></div>
        <div class="pe-action">
          ${n < order.length ? `<button class="btn te-card" type="button">${L('Next card', 'הקלף הבא')} ${L('▶', '◀')}</button>` : ''}
          ${!alt && n === 0 && cfg.alt ? `<button class="btn secondary te-alt" type="button">${cfg.alt.button}</button>` : ''}
          ${n > 0 || alt ? `<button class="btn secondary te-reset" type="button">${L('↺ Start again', '↺ מההתחלה')}</button>` : ''}
        </div>
      </div>
      <p class="pe-result${bad ? ' bad' : ''}">${note}</p>`;
    wireBidToggle(box);
    box.querySelector('.te-card')?.addEventListener('click', () => {
      Sound.cardPlayed();
      const top = box.querySelector('.pe-title').scrollTop;
      renderCards(box, n + 1, alt);
      afterStep(box, top);
      if (n + 1 === order.length) setTimeout(() => (alt && !alt.good ? Sound.wrong() : Sound.correct()), 150); // after the card's own sound
    });
    box.querySelector('.te-alt')?.addEventListener('click', () => { renderCards(box, 0, cfg.alt); afterStep(box, 0); });
    box.querySelector('.te-reset')?.addEventListener('click', () => { renderCards(box, 0, null); afterStep(box, 0); });
  }

  function render(box, step, alt) {
    const played = new Set(alt ? alt.play : cfg.steps.slice(0, step + 1).flatMap(x => x.play || []));
    const cls = (seat, suit, r) => {
      const k = seat + suit + r;
      if (alt?.special?.[k]) return alt.special[k];
      if (played.has(k)) return 'played';
      return cfg.mark(seat, suit, r, step) || '';
    };
    const hand = seat => `<div class="pe-hand te-${seat}">${seatLabel(seat)}${SUITS.map(z =>
      `<div class="pe-line">${suitHtml(z)} <bdi dir="ltr">${[...cfg.hands[seat][z]].map(r => {
        const c = cls(seat, z, r);
        return c ? `<span class="pe-card ${c}">${rank(r)}</span>` : `<span class="pe-small">${rank(r)}</span>`;
      }).join('') || '–'}</bdi></div>`).join('')}</div>`;
    // The counter in the middle: the defenders' cards left in one suit.
    const left = ['W', 'E'].reduce((n, seat) => n + [...cfg.hands[seat][cfg.count.suit]].filter(r => {
      const k = seat + cfg.count.suit + r;
      return !played.has(k) && !alt?.special?.[k];
    }).length, 0);
    const next = cfg.steps[step + 1];
    box.innerHTML = `
      <p class="pe-title"><strong>${L('Example', 'דוגמה')}:</strong> ${cfg.intro}</p>
      <p class="pe-legend">${cfg.legend.map(([c, r, text]) => `<span class="pe-leg"><span class="pe-card ${c}">${r}</span> ${text}</span>`).join(' ')}</p>
      <div class="te-table">
        ${exampleAuction(cfg.dealer, cfg.auction)}${bidToggle(box)}
        ${hand('N')}${hand('W')}
        <div class="te-center">${bidHtml(cfg.contract)}<span>${cfg.count.label}: <strong>${left}</strong></span></div>
        ${hand('E')}${hand('S')}
        <p class="te-tally">${bidHtml(cfg.contract)} <span>${cfg.count.label}: <strong>${left}</strong></span></p>
        <div class="pe-action">
          ${!alt && next ? `<button class="btn te-next" type="button">${next.button}</button>` : ''}
          ${!alt && step === 0 && cfg.alt ? `<button class="btn secondary te-alt" type="button">${cfg.alt.button}</button>` : ''}
          ${alt || step > 0 ? `<button class="btn secondary te-reset" type="button">${L('↺ Back to the start', '↺ חזרה להתחלה')}</button>` : ''}
        </div>
      </div>
      <p class="pe-result${alt ? ' bad' : ''}">${alt ? alt.note : cfg.steps[step].note}</p>`;
    wireBidToggle(box);
    box.querySelector('.te-next')?.addEventListener('click', () => { Sound.cardPlayed(); const top = box.querySelector('.pe-title').scrollTop; render(box, step + 1, null); afterStep(box, top); });
    box.querySelector('.te-alt')?.addEventListener('click', () => { render(box, 0, cfg.alt); afterStep(box, 0); });
    box.querySelector('.te-reset')?.addEventListener('click', () => { render(box, 0, null); afterStep(box, 0); });
  }
  return box => { watchFit(box); render(box, 0, null); };
}

// On a phone, a long text in an example (the deal's "Example:" text, the plan's steps) becomes a box
// that scrolls on its own, as tall as the screen allows with the rest of the example under or over
// it, so the text and the hands are seen together. `extra()` is room kept for something that comes
// later (a trick's note, the plan's result). Sized once per screen size, so nothing moves on a click.
const PHONE = window.matchMedia('(max-width: 620px)');
function fitScroll(box, el, prop, extra) {
  if (!el) return;
  if (!PHONE.matches || !box.offsetParent) { box.style.removeProperty(prop); return; }
  const key = `${innerWidth}x${innerHeight}`;
  if (box.dataset.fit !== key) {
    const bar = document.querySelector('.part-bar')?.offsetHeight || 0;
    const line = parseFloat(getComputedStyle(el).lineHeight) || 24;
    const rest = box.offsetHeight - el.offsetHeight + extra(line);
    box.style.setProperty(prop, Math.max(line * 3, innerHeight - bar - rest - 12) + 'px');
    box.dataset.fit = key;
  }
  const fade = () => el.classList.toggle('more', el.scrollHeight - el.scrollTop - el.clientHeight > 2);
  fade();
  el.addEventListener('scroll', fade, { passive: true });
}
const NOTE_LINES = 4; // the room kept for a trick's note (a longer one runs below)
function fitIntro(box) {
  const note = box.querySelector('.pe-result');
  fitScroll(box, box.querySelector('.pe-title'), '--intro-max', line => line * NOTE_LINES + 24 - (note?.offsetHeight || 0));
}
function watchFit(box, fit = fitIntro) {
  new ResizeObserver(() => { if (box.offsetParent && box.dataset.fit !== `${innerWidth}x${innerHeight}`) fit(box); }).observe(box);
}
// After a click: keep the scroll box's place, and line the example up under the part bar.
function afterStep(box, top, sel = '.pe-title', fit = fitIntro) {
  const el = box.querySelector(sel);
  if (el) el.scrollTop = top;
  fit(box);
  if (!PHONE.matches) return;
  const bar = document.querySelector('.part-bar')?.offsetHeight || 0;
  const off = box.getBoundingClientRect().top - bar - 6;
  if (Math.abs(off) > 2) window.scrollBy(0, off);
  // A note too long for a small screen: scroll it into view, but keep the top of the hands in sight.
  const note = box.querySelector('.pe-result'), hands = box.querySelector('.te-table, .pe-layout');
  const over = note ? note.getBoundingClientRect().bottom + 6 - innerHeight : 0;
  if (over > 0 && hands) window.scrollBy(0, Math.min(over, hands.getBoundingClientRect().top - bar - 6));
}
// A phone hides an example's auction until this button is pressed (the box keeps the choice).
function bidToggle(box) {
  return `<button class="te-bid" type="button" aria-expanded="${box.classList.contains('show-bid')}">${L('Bidding', 'הכרזה')} ${box.classList.contains('show-bid') ? '▴' : '▾'}</button>`;
}
function wireBidToggle(box) {
  box.querySelector('.te-bid').addEventListener('click', e => {
    const on = box.classList.toggle('show-bid');
    e.currentTarget.setAttribute('aria-expanded', on);
    e.currentTarget.textContent = `${L('Bidding', 'הכרזה')} ${on ? '▴' : '▾'}`;
  });
}

const SEAT_LABELS = () => ({ N: L('North (dummy)', 'צפון (דומם)'), W: L('West', 'מערב'), E: L('East', 'מזרח'), S: L('South (you)', 'דרום (אתם)') });

// The Defense examples' text: suit symbols colored, and {{4S}} replaced by the bid.
function defText(t) {
  return t.split(/\{\{(\w+)\}\}/).map((part, i) => (i % 2 ? bidHtml(part) : colorSuits(part))).join('');
}

// A bidding example: the four hands, and the auction one call at a time with a note on each of
// North-South's calls (the opponents' passes come with the next one). `calls` lists the auction;
// a call with a note is [call, en, he], a pass with none is just 'P'. `result` is shown at the end.
function bidExample(cfg) {
  const rank = r => (r === 'T' ? '10' : r);
  const SEAT = { N: 0, E: 1, S: 2, W: 3 };
  const calls = cfg.calls.map(c => (Array.isArray(c) ? { call: c[0], note: defText(L(c[1], c[2])) } : { call: c }));
  const noted = calls.map((c, i) => (c.note ? i : -1)).filter(i => i >= 0);
  const seatOf = i => (cfg.dealer + i) % 4;
  const seatLabel = seat => `<div class="pe-seat"><span class="seat-name">${SEAT_NAMES[SEAT[seat]]}</span><span class="seat-letter">${{ N: L('N', 'צ'), E: L('E', 'מז'), S: L('S', 'ד'), W: L('W', 'מע') }[seat]}</span></div>`;
  const hand = seat => `<div class="pe-hand te-${seat}">${seatLabel(seat)}${SUITS.map(z =>
    `<div class="pe-line">${suitHtml(z)} <bdi dir="ltr">${[...cfg.hands[seat][z]].map(r => {
      const c = cfg.marks?.[seat + z + r];
      return c ? `<span class="pe-card ${c}">${rank(r)}</span>` : `<span class="pe-small">${rank(r)}</span>`;
    }).join('') || '–'}</bdi></div>`).join('')}</div>`;

  function render(box, step) {
    const last = step === noted.length;
    const shown = step === 0 ? 0 : last ? calls.length : noted[step - 1] + 1;
    const latest = step ? noted[step - 1] : -1;
    const center = latest < 0 ? `<span>${L('The auction', 'המכרז')}</span>`
      : `<span class="tr-contract">${bidHtml(calls[latest].call)}</span><span>${SEAT_NAMES[seatOf(latest)]}</span>`;
    const note = step ? `<strong>${SEAT_NAMES[seatOf(latest)]}, ${bidHtml(calls[latest].call)}:</strong> ${calls[latest].note}${last ? `<br>${cfg.result}` : ''}` : cfg.startNote;
    box.innerHTML = `
      <p class="pe-title"><strong>${L('Example', 'דוגמה')}:</strong> ${cfg.intro}</p>
      ${cfg.legend?.length ? `<p class="pe-legend">${cfg.legend.map(([c, r, text]) => `<span class="pe-leg"><span class="pe-card ${c}">${r}</span> ${text}</span>`).join(' ')}</p>` : ''}
      <div class="te-table">
        ${exampleAuction(cfg.dealer, calls.slice(0, shown).map(c => c.call))}
        ${hand('N')}${hand('W')}
        <div class="te-center tr-center">${center}</div>
        ${hand('E')}${hand('S')}
        <div class="pe-action">
          ${!last ? `<button class="btn te-next" type="button">${L('Next bid', 'ההכרזה הבאה')} ${L('▶', '◀')}</button>` : ''}
          ${step > 0 ? `<button class="btn secondary te-reset" type="button">${L('↺ Start again', '↺ מההתחלה')}</button>` : ''}
        </div>
      </div>
      <p class="pe-result">${note}</p>`;
    box.querySelector('.te-next')?.addEventListener('click', () => {
      const top = box.querySelector('.pe-title').scrollTop;
      render(box, step + 1);
      afterStep(box, top);
      if (step + 1 === noted.length) setTimeout(() => Sound.correct(), 150);
    });
    box.querySelector('.te-reset')?.addEventListener('click', () => { render(box, 0); afterStep(box, 0); });
  }
  return box => { box.classList.add('deal-example'); watchFit(box); render(box, 0); };
}

const handsOf = (n, e, s, w) => Object.fromEntries([['N', n], ['E', e], ['S', s], ['W', w]].map(([seat, h]) => {
  const [S, H, D, C] = h.split('.');
  return [seat, { S, H, D, C }];
}));

// The Slam bidding lesson's examples. Every final contract is checked with the double-dummy solver:
// the small slams take exactly 12 tricks and the grand slam 13.
const BID_EXAMPLES = {
  'slam-overview': () => ({
    hands: handsOf('Q4.AKJ75.KQ62.73', '952.T4.983.KT965', 'K863.Q962.A75.A4', 'AJT7.83.JT4.QJ82'),
    dealer: 0,
    marks: { NHA: 'sure', NHK: 'sure', SDA: 'sure', SCA: 'sure', SHQ: 'potential', SSK: 'potential' },
    legend: [['sure', 'A', L('key card', 'קלף מפתח')], ['potential', 'K', L('the ♥Q, and the second-round control in spades', 'ה-♥Q, והקונטרול בסיבוב השני בספייד')]],
    intro: defText(L(`North and South have only 28 HCP, but a 9-card heart fit and controls in every suit. Follow the checklist.`, `לצפון ולדרום יש רק 28 נק', אבל התאמה של 9 קלפים בהארט וקונטרול בכל סדרה. עקבו אחרי רשימת הבדיקה.`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1H', `15 HCP and five hearts.`, `15 נק' וחמישה הארט.`],
      'P',
      ['2N', `Jacoby 2NT: four hearts and 13+ HCP. <strong>A safe trump fit</strong>, 9 cards: slam may need only about 30 points.`, `ג'קובי 2NT: ארבעה הארט ו-13 נק' ומעלה. <strong>התאמה בטוחה בשליט</strong>, 9 קלפים: ייתכן שסלאם צריך רק כ-30 נקודות.`],
      'P',
      ['3N', `15–17 HCP, no shortness. Together 28–30 HCP, and South's points are all aces and kings: worth asking.`, `15-17 נק', בלי קוצר. ביחד 28-30 נק', וכל הנקודות של דרום הן אסים ומלכים: כדאי לשאול.`],
      'P',
      ['4N', `Key Card Blackwood: <strong>enough key cards?</strong>`, `בלאקווד קלפי מפתח: <strong>יש מספיק קלפי מפתח?</strong>`],
      'P',
      ['5H', `Two key cards (the ♥A-K), without the ♥Q.`, `שני קלפי מפתח (♥A-K), בלי ה-♥Q.`],
      'P',
      ['6H', `South has the ♦A, ♣A and ♥Q: only the ♠A is missing, and South's ♠K <strong>controls the second round</strong> of spades. Every box is ticked: {{6H}}.`, `לדרום יש ♦A, ♣A ו-♥Q: חסר רק ה-♠A, וה-♠K של דרום הוא <strong>קונטרול בסיבוב השני</strong> בספייד. כל הסעיפים מתקיימים: {{6H}}.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`North makes <strong>12 tricks</strong>: the only loser is the ♠A. Five hearts, four diamonds, the ♠K, the ♣A and a club ruff.`, `צפון מבצע <strong>12 לקיחות</strong>: המפסיד היחיד הוא ה-♠A. חמישה הארט, ארבעה דיאמונד, ה-♠K, ה-♣A וחיתוך בקלאב.`)),
  }),
  'slam-quant': () => ({
    hands: handsOf('A74.K82.AQ5.KT42', 'T3.9763.873.9865', 'KQ5.AQ4.KJ62.Q73', 'J9862.JT5.T94.AJ'),
    dealer: 2,
    intro: defText(L(`Two balanced hands with 33 HCP between them: a no-trump slam.`, `שתי ידיים מאוזנות עם 33 נק' ביחד: סלאם בללא שליט.`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1N', `15–17 HCP, balanced. South has 17, the top of the range.`, `15-17 נק', יד מאוזנת. לדרום יש 17, ראש הטווח.`],
      'P',
      ['4N', `North has 16, balanced: 31–33 together. No trump suit has been agreed, so 4NT is <strong>quantitative</strong>: "bid 6NT with a maximum".`, `לצפון יש 16, יד מאוזנת: 31-33 ביחד. לא סוכם על שליט, ולכן 4NT הוא <strong>כמותי</strong>: "הכריזו 6NT עם מקסימום".`],
      'P',
      ['6N', `17, a maximum: 33 together. With 15 South would pass, and with 16 could go either way.`, `17, מקסימום: 33 ביחד. עם 15 דרום היה עובר, ועם 16 יכול היה לבחור כל אחת מהאפשרויות.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`South makes <strong>12 tricks</strong> in 6NT, losing only the ♣A.`, `דרום מבצע <strong>12 לקיחות</strong> ב-6NT, ומפסיד רק את ה-♣A.`)),
  }),
  'slam-cue': () => ({
    hands: handsOf('AKJ65.AQ4.752.KQ', 'T3.JT983.J4.T984', 'Q874.K6.A83.A765', '92.752.KQT96.J32'),
    dealer: 0,
    marks: { SCA: 'sure', NHA: 'sure', SDA: 'sure', ND7: 'danger', ND5: 'danger', ND2: 'danger' },
    legend: [['sure', 'A', L('control shown by a cue bid', 'קונטרול שהוצג בקיו-ביד')], ['danger', '7', L("North's diamonds: no control", 'הדיאמונד של צפון: אין קונטרול')]],
    intro: defText(L(`North and South have a spade fit and slam values. The question is whether every suit is covered.`, `לצפון ולדרום יש התאמה בספייד וכוח לסלאם. השאלה היא אם כל סדרה מכוסה.`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1S', `19 HCP and five spades.`, `19 נק' וחמישה ספייד.`],
      'P',
      ['2N', `Jacoby 2NT: four spades and 13+ HCP, forcing to game.`, `ג'קובי 2NT: ארבעה ספייד ו-13 נק' ומעלה, מחייב למשחק מלא.`],
      'P',
      ['3S', `18+ HCP and no shortness: North is interested in slam.`, `18 נק' ומעלה ובלי קוצר: לצפון יש עניין בסלאם.`],
      'P',
      ['4C', `A <strong>cue bid</strong>: control of clubs, here the ♣A.`, `<strong>קיו-ביד</strong>: קונטרול בקלאב, כאן ה-♣A.`],
      'P',
      ['4H', `A cue bid in hearts, the ♥A. North <strong>skipped {{4D}}</strong>: no diamond control.`, `קיו-ביד בהארט, ה-♥A. צפון <strong>דילג על {{4D}}</strong>: אין לו קונטרול בדיאמונד.`],
      'P',
      ['4N', `South has the ♦A, so every suit is covered. Now ask for key cards. Without the ♦A, South would sign off in {{4S}}.`, `לדרום יש ♦A, כך שכל סדרה מכוסה. עכשיו שואלים על קלפי מפתח. בלי ה-♦A, דרום היה עוצר ב-{{4S}}.`],
      'P',
      ['5D', `0 or 3 key cards: with 19 HCP, three (the ♠A, ♠K and ♥A).`, `0 או 3 קלפי מפתח: עם 19 נק', שלושה (♠A, ♠K ו-♥A).`],
      'P',
      ['6S', `All five key cards and the ♠Q are there, but South can't count 13 tricks: North has no diamond control beyond South's ♦A, so a diamond can be lost. {{6S}}.`, `כל חמשת קלפי המפתח וה-♠Q נמצאים, אבל דרום לא יכול לספור 13 לקיחות: לצפון אין קונטרול בדיאמונד מעבר ל-♦A של דרום, ולכן אפשר להפסיד דיאמונד. {{6S}}.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`North makes <strong>12 tricks</strong>; the defenders take one diamond trick, so a grand slam would fail.`, `צפון מבצע <strong>12 לקיחות</strong>; המגינים לוקחים לקיחה אחת בדיאמונד, ולכן סלאם גדול היה נכשל.`)),
  }),
  'slam-rkcb': () => ({
    hands: handsOf('J4.A863.J52.AJ62', 'T6.52.A964.Q8753', 'AK52.KQJ74.KQ3.4', 'Q9873.T9.T87.KT9'),
    dealer: 2,
    marks: { SSA: 'sure', SHK: 'sure', NHA: 'sure', NCA: 'sure', SHQ: 'potential' },
    legend: [['sure', 'A', L('key card', 'קלף מפתח')], ['potential', 'Q', L('the trump queen', 'מלכת השליט')]],
    intro: defText(L(`South opens a strong hand and partner raises: is a key card missing?`, `דרום פותח עם יד חזקה והשותף מעלה: חסר קלף מפתח?`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1H', `18 HCP and five hearts.`, `18 נק' וחמישה הארט.`],
      'P',
      ['3H', `A limit raise: four hearts and 10–12 support points.`, `העלאה מוגבלת: ארבעה הארט ו-10-12 נקודות תמיכה.`],
      'P',
      ['4N', `Hearts are agreed, so 4NT is <strong>Key Card Blackwood</strong>. South has two key cards (the ♠A and ♥K) and the ♥Q.`, `הוסכם על הארט, ולכן 4NT הוא <strong>בלאקווד קלפי מפתח</strong>. לדרום יש שני קלפי מפתח (♠A ו-♥K) ואת ה-♥Q.`],
      'P',
      ['5H', `Two key cards, without the ♥Q: the ♥A and ♣A.`, `שני קלפי מפתח, בלי ה-♥Q: ♥A ו-♣A.`],
      'P',
      ['6H', `Four key cards and the ♥Q between you: <strong>one key card is missing</strong> (the ♦A). Bid the small slam.`, `ארבעה קלפי מפתח וה-♥Q ביחד: <strong>חסר קלף מפתח אחד</strong> (♦A). הכריזו סלאם קטן.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`South makes <strong>12 tricks</strong>, losing only the ♦A.`, `דרום מבצע <strong>12 לקיחות</strong>, ומפסיד רק את ה-♦A.`)),
  }),
  'slam-splinter': () => ({
    hands: handsOf('AQ864.KJ3.752.A4', '9.T62.AQ983.8765', 'KJ75.A54.6.KQ932', 'T32.Q987.KJT4.JT'),
    dealer: 0,
    marks: { SD6: 'danger', ND7: 'potential', ND5: 'potential', ND2: 'potential' },
    legend: [['danger', '6', L("South's singleton", 'הסינגלטון של דרום')], ['potential', '7', L("North's diamonds: nothing wasted", 'הדיאמונד של צפון: שום דבר לא מבוזבז')]],
    intro: defText(L(`North has the first opener hand from the splinter table: small diamonds opposite partner's singleton.`, `לצפון יש את יד הפותח הראשונה מטבלת הספלינטר: דיאמונד קטנים מול הסינגלטון של השותף.`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1S', `14 HCP and five spades.`, `14 נק' וחמישה ספייד.`],
      'P',
      ['4D', `A <strong>splinter</strong>: four spades, values for game, and a singleton or void in diamonds.`, `<strong>ספלינטר</strong>: ארבעה ספייד, כוח למשחק מלא, וסינגלטון או חוסר בדיאמונד.`],
      'P',
      ['4N', `North has <strong>no honors in diamonds</strong>: all 14 points are working. With ♦K-J-3 instead, North would sign off in {{4S}}. Now Key Card Blackwood.`, `לצפון <strong>אין הונורים בדיאמונד</strong>: כל 14 הנקודות עובדות. עם ♦K-J-3 במקום, צפון היה עוצר ב-{{4S}}. עכשיו בלאקווד קלפי מפתח.`],
      'P',
      ['5H', `Two key cards (the ♠K and ♥A), without the ♠Q.`, `שני קלפי מפתח (♠K ו-♥A), בלי ה-♠Q.`],
      'P',
      ['6S', `North has the ♠A, ♣A and ♠Q: only the ♦A is missing. {{6S}}.`, `לצפון יש ♠A, ♣A ו-♠Q: חסר רק ה-♦A. {{6S}}.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`North makes <strong>12 tricks</strong> with 27 HCP: the diamond losers are ruffed in dummy, and only the ♦A is lost.`, `צפון מבצע <strong>12 לקיחות</strong> עם 27 נק': המפסידים בדיאמונד נחתכים בדומם, ומפסידים רק ל-♦A.`)),
  }),
  'slam-grand': () => ({
    hands: handsOf('Q954.Q63.AQ2.AK4', '8.T42.T853.J7652', 'AKJ76.AK5.KJ4.83', 'T32.J987.976.QT9'),
    dealer: 2,
    marks: { SSA: 'sure', SSK: 'sure', SHA: 'sure', NDA: 'sure', NCA: 'sure', NSQ: 'potential', SHK: 'entry', SDK: 'entry' },
    legend: [['sure', 'A', L('key card', 'קלף מפתח')], ['potential', 'Q', L('the trump queen', 'מלכת השליט')], ['entry', 'K', L('side kings', 'מלכים צדדיים')]],
    intro: defText(L(`North and South have 36 HCP and a spade fit. Can they count 13 tricks?`, `לצפון ולדרום יש 36 נק' והתאמה בספייד. האם אפשר לספור 13 לקיחות?`)),
    startNote: L(`Press <strong>Next bid</strong> to follow the auction.`, `לחצו על <strong>ההכרזה הבאה</strong> כדי לעקוב אחרי המכרז.`),
    calls: [
      ['1S', `19 HCP and five spades: too strong for 1NT, not balanced 20–22 for 2NT.`, `19 נק' וחמישה ספייד: חזק מדי ל-1NT, ולא 20-22 מאוזנת ל-2NT.`],
      'P',
      ['2N', `Jacoby 2NT: four spades and 13+ HCP.`, `ג'קובי 2NT: ארבעה ספייד ו-13 נק' ומעלה.`],
      'P',
      ['3S', `18+ HCP, no shortness.`, `18 נק' ומעלה, בלי קוצר.`],
      'P',
      ['4N', `Key Card Blackwood. North has the ♦A, ♣A and ♠Q.`, `בלאקווד קלפי מפתח. לצפון יש ♦A, ♣A ו-♠Q.`],
      'P',
      ['5D', `0 or 3 key cards: here three (the ♠A, ♠K and ♥A).`, `0 או 3 קלפי מפתח: כאן שלושה (♠A, ♠K ו-♥A).`],
      'P',
      ['5N', `All five key cards and the ♠Q are there. <strong>5NT asks for kings</strong> outside the trump suit.`, `כל חמשת קלפי המפתח וה-♠Q נמצאים. <strong>5NT שואל על מלכים</strong> מחוץ לשליט.`],
      'P',
      ['6H', `Two side kings: the ♥K and ♦K.`, `שני מלכים צדדיים: ♥K ו-♦K.`],
      'P',
      ['7N', `North counts: five spades, three hearts, four diamonds and two clubs, <strong>14 tricks</strong> on top. No ruff is needed, so {{7N}} scores more than {{7S}}.`, `צפון סופר: חמישה ספייד, שלושה הארט, ארבעה דיאמונד ושני קלאב, <strong>14 לקיחות</strong> בטוחות. אין צורך בחיתוך, ולכן {{7N}} שווה יותר מ-{{7S}}.`],
      'P', 'P', 'P',
    ],
    result: defText(L(`North makes all <strong>13 tricks</strong> in 7NT.`, `צפון מבצע את כל <strong>13 הלקיחות</strong> ב-7NT.`)),
  }),
};

// The example deals, by the class of their placeholder in a lesson (<div class="deal-example ..."></div>).
const DEAL_EXAMPLES = {
  // Defense: overview: cash out (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-overview': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WDJ": "potential", "NCA": "danger", "NCK": "danger", "NCQ": "danger", "NCJ": "danger", "NC2": "danger"};
    return {
      hands: { N: { S: 'QT4', H: '863', D: 'K5', C: 'AKQJ2' }, W: { S: '73', H: 'AKQT', D: 'JT96', C: '985' }, E: { S: '86', H: 'J952', D: 'AQ32', C: 'T74' }, S: { S: 'AKJ952', H: '74', D: '874', C: '63' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 0, auction: ["1C", "P", "1S", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["N"], suit: 'C', label: L(`Dummy's clubs left`, `קלאבים שנשארו לדומם`) },
      intro: s(L(`You are West, defending {{4S}}: declarer needs 10 tricks, so you need <strong>4</strong>. You lead the ♥A from ♥A-K-Q-10. Dummy has five clubs, ready to take care of declarer's losers.`, `אתם במערב, מגינים נגד {{4S}}: הכרוז צריך 10 לקיחות, ולכן אתם צריכים <strong>4</strong>. אתם מובילים את ה-♥A מתוך ♥A-K-Q-10. לדומם יש חמישה קלאבים, שאפשר להשליך עליהם את המפסידים של הכרוז.`)),
      legend: [['potential', 'J', L(`your switch`, `המעבר שלכם`)], ['danger', 'A', L(`dummy's long suit`, `הסדרה הארוכה של הדומם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you play a third heart.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם משחקים הארט שלישי.`)),
      tricks: [
        T(["WHA", "NH3", "EH2", "SH4"], `You lead the ♥A: it wins.`, `אתם מובילים את ה-♥A: הוא זוכה.`),
        T(["WHK", "NH6", "EH5", "SH7"], `The ♥K wins too. <strong>Count:</strong> two tricks, so you need two more. Once trumps are drawn, declarer will throw losers on dummy's clubs, so the tricks must come now, and only diamonds can give them.`, `גם ה-♥K זוכה. <strong>ספרו:</strong> שתי לקיחות, ולכן חסרות עוד שתיים. אחרי הוצאת השליטים הכרוז ישליך מפסידים על הקלאבים של הדומם, ולכן הלקיחות צריכות לבוא עכשיו, ורק דיאמונד יכול לתת אותן.`),
        T(["WDJ", "NDK", "EDA", "SD4"], `Switch to the ♦J, through dummy's ♦K. Partner wins the ♦A...`, `עברו ל-♦J, דרך ה-♦K של הדומם. השותף זוכה ב-♦A...`),
        T(["EDQ", "SD7", "WD6", "ND5"], `...and cashes the ♦Q: four tricks, <strong>down one</strong>. Declarer takes the rest.`, `...ומממש את ה-♦Q: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>. הכרוז לוקח את השאר.`),
      ],
      alt: {
        button: s(L(`What if you play a third heart?`, `ומה אם משחקים הארט שלישי?`)),
        startNote: s(L(`This time you continue hearts. Press <strong>Next card</strong>.`, `הפעם אתם ממשיכים בהארט. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHA", "NH3", "EH2", "SH4"], `You lead the ♥A: it wins.`, `אתם מובילים את ה-♥A: הוא זוכה.`),
          T(["WHK", "NH6", "EH5", "SH7"], `The ♥K wins too.`, `גם ה-♥K זוכה.`),
          T(["WHQ", "NH8", "EH9", "SS2"], `You lead a third heart, and declarer ruffs.`, `אתם מובילים הארט שלישי, והכרוז חותך.`),
          T(["SSA", "WS3", "NS4", "ES6"], `Declarer draws trumps: the ♠A...`, `הכרוז מוציא שליטים: ה-♠A...`),
          T(["SSK", "WS7", "NST", "ES8"], `...and the ♠K. The defenders have none left.`, `...וה-♠K. למגינים לא נשארו שליטים.`),
          T(["SC3", "WC5", "NCA", "EC4"], `Now the clubs: the ♣A...`, `עכשיו הקלאבים: ה-♣A...`),
          T(["NCK", "EC7", "SC6", "WC8"], `...the ♣K...`, `...ה-♣K...`),
          T(["NCQ", "ECT", "SD4", "WC9"], `...and on the ♣Q declarer throws a diamond. The ♣J and ♣2 take care of the other two: <strong>eleven tricks</strong>. Switch to diamonds while partner's ♦A-Q can still win.`, `...ועל ה-♣Q הכרוז משליך דיאמונד. ה-♣J וה-♣2 מטפלים בשניים האחרים: <strong>אחת עשרה לקיחות</strong>. עברו לדיאמונד כל עוד ה-♦A-Q של השותף עדיין יכולים לזכות.`),
        ],
      },
    };
  },
  // Defense: lead-nt: lead your long suit (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-lead-nt': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WHK": "potential", "WHQ": "potential", "WHJ": "potential", "WHT": "potential", "WH9": "potential", "WDA": "entry"};
    return {
      hands: { N: { S: 'K74', H: 'A76', D: 'KQJT5', C: '83' }, W: { S: '963', H: 'KQJT9', D: 'A73', C: '96' }, E: { S: 'QT8', H: '852', D: '864', C: 'JT74' }, S: { S: 'AJ52', H: '43', D: '92', C: 'AKQ52' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1C", "P", "1D", "P", "1S", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["W"], suit: 'H', label: L(`Your hearts left`, `ההארט שנשארו לכם`) },
      intro: s(L(`You are West, on lead against {{3N}}: declarer needs 9 tricks, so you need <strong>5</strong>. You hold ♥K-Q-J-10-9, in the suit nobody bid, and the ♦A.`, `אתם במערב, מובילים נגד {{3N}}: הכרוז צריך 9 לקיחות, ולכן אתם צריכים <strong>5</strong>. יש לכם ♥K-Q-J-10-9, בסדרה שאף אחד לא הכריז, ואת ה-♦A.`)),
      legend: [['potential', 'K', L(`your long suit`, `הסדרה הארוכה שלכם`)], ['entry', 'A', L(`your entry`, `הכניסה שלכם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to lead your long suit, or see what happens if you lead a spade.`, `לחצו על <strong>הקלף הבא</strong> כדי להוביל את הסדרה הארוכה שלכם, או ראו מה קורה אם מובילים ספייד.`)),
      tricks: [
        T(["WHK", "NH6", "EH2", "SH3"], `You lead the ♥K, the top of your sequence. Declarer <strong>holds up</strong>: dummy plays low, and your ♥K wins.`, `אתם מובילים את ה-♥K, העליון ברצף שלכם. הכרוז <strong>משהה</strong>: הדומם משחק נמוך, וה-♥K שלכם זוכה.`),
        T(["WHQ", "NH7", "EH5", "SH4"], `Continue with the ♥Q. Declarer holds up again.`, `המשיכו עם ה-♥Q. הכרוז משהה שוב.`),
        T(["WHJ", "NHA", "EH8", "SS2"], `The ♥J. Dummy wins the ♥A, and declarer, out of hearts, throws a spade. Your ♥10-9 are now winners, and you still have the ♦A to get back in.`, `ה-♥J. הדומם זוכה ב-♥A, והכרוז, שאין לו הארט, משליך ספייד. ה-♥10-9 שלכם זוכים עכשיו, ועדיין יש לכם את ה-♦A כדי לחזור להובלה.`),
        T(["NDK", "ED4", "SD2", "WDA"], `Declarer needs the diamonds, and dummy leads the ♦K. You play last to this trick, so <strong>take the ♦A at once</strong>: your hearts are ready to run.`, `הכרוז צריך את הדיאמונדים, והדומם מוביל את ה-♦K. אתם משחקים אחרונים בלקיחה הזאת, ולכן <strong>קחו מיד את ה-♦A</strong>: ההארט שלכם מוכנים לרוץ.`),
        T(["WHT", "ND5", "ED6", "SS5"], `Cash the ♥10...`, `ממשו את ה-♥10...`),
        T(["WH9", "NDT", "ED8", "SC2"], `...and the ♥9: five tricks, <strong>down one</strong>. The ♦A was the entry that brought you back to your long suit.`, `...ואת ה-♥9: חמש לקיחות, <strong>נפילה של לקיחה אחת</strong>. ה-♦A היה הכניסה שהחזירה אתכם לסדרה הארוכה.`),
      ],
      alt: {
        button: s(L(`What if you lead a spade?`, `ומה אם מובילים ספייד?`)),
        startNote: s(L(`This time you lead the ♠9, top of nothing. Press <strong>Next card</strong>.`, `הפעם אתם מובילים את ה-♠9, העליון מכלום. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WS9", "NSK", "ES8", "SS2"], `You lead the ♠9. Dummy wins the ♠K.`, `אתם מובילים את ה-♠9. הדומם זוכה ב-♠K.`),
          T(["NDK", "ED4", "SD2", "WDA"], `Declarer knocks out your ♦A at once.`, `הכרוז מוציא מיד את ה-♦A שלכם.`),
          T(["WHK", "NHA", "EH2", "SH3"], `Now you lead the ♥K, but it's too late: dummy wins the ♥A, you have no entry left, and declarer takes all the rest, <strong>twelve tricks</strong>. Against no-trump, set up your long suit from the first trick, while you still have an entry.`, `עכשיו אתם מובילים את ה-♥K, אבל מאוחר מדי: הדומם זוכה ב-♥A, לא נשארה לכם כניסה, והכרוז לוקח את כל השאר, <strong>שתים עשרה לקיחות</strong>. נגד ללא שליט, פתחו את הסדרה הארוכה שלכם מהלקיחה הראשונה, כל עוד יש לכם כניסה.`),
        ],
      },
    };
  },
  // Defense: lead-suit: singleton (4H). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-lead-suit': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WC2": "potential"};
    return {
      hands: { N: { S: 'JT9', H: 'Q964', D: 'J43', C: 'KQ5' }, W: { S: 'AK7652', H: '83', D: 'T986', C: '2' }, E: { S: '43', H: '72', D: '752', C: 'AJT973' }, S: { S: 'Q8', H: 'AKJT5', D: 'AKQ', C: '864' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1H", "P", "2H", "P", "4H", "P", "P", "P"], contract: '4H',
      count: { seats: ["W"], suit: 'H', label: L(`Your trumps left`, `השליטים שנשארו לכם`) },
      intro: s(L(`You are West, on lead against {{4H}}: you need <strong>4</strong> tricks. You have a singleton ♣2, two small trumps, and the ♠A-K.`, `אתם במערב, מובילים נגד {{4H}}: אתם צריכים <strong>4</strong> לקיחות. יש לכם ♣2 בודד, שני שליטים קטנים ו-♠A-K.`)),
      legend: [['potential', '2', L(`your singleton`, `הסינגלטון שלכם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to lead the singleton, or see what happens if you lead a diamond.`, `לחצו על <strong>הקלף הבא</strong> כדי להוביל את הסינגלטון, או ראו מה קורה אם מובילים דיאמונד.`)),
      tricks: [
        T(["WC2", "NCQ", "ECA", "SC4"], `You lead your singleton ♣2. Partner wins the ♣A.`, `אתם מובילים את ה-♣2 הבודד. השותף זוכה ב-♣A.`),
        T(["ECT", "SC6", "WH3", "NC5"], `Partner returns a club and you <strong>ruff</strong> it.`, `השותף מחזיר קלאב ואתם <strong>חותכים</strong>.`),
        T(["WSA", "NS9", "ES3", "SS8"], `Cash the ♠A...`, `ממשו את ה-♠A...`),
        T(["WSK", "NST", "ES4", "SSQ"], `...and the ♠K: four tricks, <strong>down one</strong>.`, `...ואת ה-♠K: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you lead a diamond?`, `ומה אם מובילים דיאמונד?`)),
        startNote: s(L(`This time you lead the ♦10. Press <strong>Next card</strong>.`, `הפעם אתם מובילים את ה-♦10. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WDT", "NDJ", "ED2", "SDA"], `You lead the ♦10. Declarer wins the ♦A.`, `אתם מובילים את ה-♦10. הכרוז זוכה ב-♦A.`),
          T(["SHA", "WH3", "NH4", "EH2"], `Declarer draws trumps: the ♥A...`, `הכרוז מוציא שליטים: ה-♥A...`),
          T(["SHK", "WH8", "NH6", "EH7"], `...and the ♥K. You have no trumps left, so the club ruff is gone: just the ♠A-K and partner's ♣A. Declarer makes <strong>ten tricks</strong>.`, `...וה-♥K. לא נשארו לכם שליטים, ולכן החיתוך בקלאב אבד: רק ה-♠A-K וה-♣A של השותף. הכרוז עושה <strong>עשר לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: lead-auction: partner's overcall (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-lead-auction': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WS8": "potential", "ESA": "sure", "ESK": "sure", "ESQ": "sure", "EST": "sure"};
    return {
      hands: { N: { S: '752', H: 'A4', D: 'AKQJ3', C: '864' }, W: { S: '84', H: 'QJT72', D: '986', C: 'J93' }, E: { S: 'AKQT6', H: '95', D: 'T42', C: 'QT5' }, S: { S: 'J93', H: 'K863', D: '75', C: 'AK72' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 0, auction: ["1D", "1S", "2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["E"], suit: 'S', label: L(`Partner's spades left`, `הספיידים שנשארו לשותף`) },
      intro: s(L(`You are West, on lead against {{3N}}: you need <strong>5</strong> tricks. Partner overcalled {{1S}}. Your own hearts, ♥Q-J-10-7-2, look tempting.`, `אתם במערב, מובילים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. השותף התערב ב-{{1S}}. ההארט שלכם, ♥Q-J-10-7-2, נראים מפתים.`)),
      legend: [['potential', '8', L(`your lead`, `ההובלה שלכם`)], ['sure', 'A', L(`partner's suit`, `הסדרה של השותף`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to lead partner's suit, or see what happens if you lead your own.`, `לחצו על <strong>הקלף הבא</strong> כדי להוביל את הסדרה של השותף, או ראו מה קורה אם מובילים את שלכם.`)),
      tricks: [
        T(["WS8", "NS2", "ESQ", "SS3"], `Partner bid spades, so you lead one: the ♠8, the top of your doubleton. Partner wins the ♠Q.`, `השותף הכריז ספייד, ולכן אתם מובילים ספייד: ה-♠8, העליון מהדאבלטון שלכם. השותף זוכה ב-♠Q.`),
        T(["ESA", "SS9", "WS4", "NS5"], `Partner cashes the ♠A...`, `השותף מממש את ה-♠A...`),
        T(["ESK", "SSJ", "WH2", "NS7"], `...the ♠K, and declarer's ♠J falls...`, `...את ה-♠K, וה-♠J של הכרוז נופל...`),
        T(["EST", "SC2", "WC3", "ND3"], `...the ♠10...`, `...את ה-♠10...`),
        T(["ES6", "SH3", "WD6", "NC4"], `...and the ♠6: five tricks, <strong>down one</strong>.`, `...ואת ה-♠6: חמש לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you lead your own hearts?`, `ומה אם מובילים את ההארט שלכם?`)),
        startNote: s(L(`This time you lead the ♥Q. Press <strong>Next card</strong>.`, `הפעם אתם מובילים את ה-♥Q. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHQ", "NHA", "EH5", "SH3"], `You lead the ♥Q. Dummy wins the ♥A.`, `אתם מובילים את ה-♥Q. הדומם זוכה ב-♥A.`),
          T(["NDA", "ED2", "SD5", "WD6"], `Declarer runs the diamonds: the ♦A...`, `הכרוז מריץ את הדיאמונדים: ה-♦A...`),
          T(["NDK", "ED4", "SD7", "WD8"], `...the ♦K...`, `...ה-♦K...`),
          T(["NDQ", "EDT", "SC2", "WD9"], `...the ♦Q...`, `...ה-♦Q...`),
          T(["NDJ", "EC5", "SS3", "WH2"], `...the ♦J...`, `...ה-♦J...`),
          T(["ND3", "ES6", "SH6", "WS4"], `...and the ♦3. With the ♥K and ♣A-K still to cash, declarer has <strong>nine tricks</strong> before you ever lead a spade.`, `...וה-♦3. עם ה-♥K וה-♣A-K שעוד נשארו, לכרוז יש <strong>תשע לקיחות</strong> לפני שאתם בכלל מובילים ספייד.`),
        ],
      },
    };
  },
  // Defense: second hand low (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-second': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WDA": "potential"};
    return {
      hands: { N: { S: 'T43', H: 'T975', D: 'Q62', C: 'KQJ' }, W: { S: '87', H: 'A864', D: 'A95', C: '8765' }, E: { S: '962', H: 'J32', D: 'JT84', C: 'AT3' }, S: { S: 'AKQJ5', H: 'KQ', D: 'K73', C: '942' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1S", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W", "E"], suit: 'D', label: L(`Your side's diamonds left`, `הדיאמונדים שנשארו לצד שלכם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks. You have the ♥A and partner the ♣A, so you need two diamond tricks. You hold the ♦A-9-5.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. יש לכם את ה-♥A ולשותף את ה-♣A, ולכן אתם צריכים שתי לקיחות בדיאמונד. יש לכם ♦A-9-5.`)),
      legend: [['potential', 'A', L(`your ace: wait with it`, `האס שלכם: חכו איתו`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you take the ♦A at once.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם לוקחים מיד את ה-♦A.`)),
      tricks: [
        T(["WS8", "NS3", "ES2", "SSJ"], `You lead a trump, and declarer wins the ♠J.`, `אתם מובילים שליט, והכרוז זוכה ב-♠J.`),
        T(["SSA", "WS7", "NS4", "ES6"], `Declarer draws trumps: the ♠A...`, `הכרוז מוציא שליטים: ה-♠A...`),
        T(["SSK", "WC5", "NST", "ES9"], `...and the ♠K. You have no trumps left and throw a club.`, `...וה-♠K. לא נשארו לכם שליטים ואתם משליכים קלאב.`),
        T(["SD3", "WD5", "NDQ", "ED4"], `Now declarer leads a low diamond toward dummy's ♦Q. <strong>Second hand low</strong>: play the ♦5. The ♦Q wins.`, `עכשיו הכרוז מוביל דיאמונד נמוך לעבר ה-♦Q של הדומם. <strong>יד שנייה נמוך</strong>: שחקו את ה-♦5. ה-♦Q זוכה.`),
        T(["ND2", "ED8", "SDK", "WDA"], `Later declarer leads a diamond toward the ♦K. This time you play after it: your ♦A captures the king.`, `בהמשך הכרוז מוביל דיאמונד לעבר ה-♦K. הפעם אתם משחקים אחריו: ה-♦A שלכם תופס את המלך.`),
        T(["WD9", "ND6", "EDT", "SD7"], `Partner's ♦10 wins the third round. With the ♥A and ♣A still to come, that's four tricks, <strong>down one</strong>.`, `ה-♦10 של השותף זוכה בסיבוב השלישי. עם ה-♥A וה-♣A שעוד יבואו, אלה ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you take the ♦A?`, `ומה אם לוקחים את ה-♦A?`)),
        startNote: s(L(`This time you take the ♦A as soon as declarer leads a diamond. Press <strong>Next card</strong>.`, `הפעם אתם לוקחים את ה-♦A ברגע שהכרוז מוביל דיאמונד. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WS8", "NS3", "ES2", "SSJ"], `You lead a trump, and declarer wins the ♠J.`, `אתם מובילים שליט, והכרוז זוכה ב-♠J.`),
          T(["SSA", "WS7", "NS4", "ES6"], `Declarer draws trumps: the ♠A...`, `הכרוז מוציא שליטים: ה-♠A...`),
          T(["SSK", "WC5", "NST", "ES9"], `...and the ♠K. You have no trumps left and throw a club.`, `...וה-♠K. לא נשארו לכם שליטים ואתם משליכים קלאב.`),
          T(["SD3", "WDA", "ND2", "ED4"], `You take the ♦A at once. It captures only small cards: declarer's ♦K and dummy's ♦Q are both winners now, and partner's ♦J-10 never win. Three tricks for you, and declarer makes {{4S}}.`, `אתם לוקחים מיד את ה-♦A. הוא תופס רק קלפים קטנים: ה-♦K של הכרוז וה-♦Q של הדומם זוכים עכשיו שניהם, וה-♦J-10 של השותף לא יזכו. שלוש לקיחות לכם, והכרוז מבצע {{4S}}.`),
        ],
      },
    };
  },
  // Defense: third hand high (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-third': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"ESK": "potential", "EDA": "entry"};
    return {
      hands: { N: { S: '853', H: 'K74', D: 'KQJT9', C: '73' }, W: { S: 'QT762', H: 'JT9', D: '87', C: 'JT9' }, E: { S: 'K94', H: '653', D: 'A32', C: 'Q864' }, S: { S: 'AJ', H: 'AQ82', D: '654', C: 'AK52' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), E: L('East (you)', 'מזרח (אתם)'), W: L('West (partner)', 'מערב (השותף)') },
      dealer: 2, auction: ["1C", "P", "1D", "P", "2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["W", "E"], suit: 'S', label: L(`Your side's spades left`, `הספיידים שנשארו לצד שלכם`) },
      intro: s(L(`You are East, defending {{3N}}: you need <strong>5</strong> tricks. Partner leads the ♠6, fourth best. <strong>Rule of 11:</strong> ${ltr('11 − 6 = 5')} cards higher than the 6 are in the other three hands. You can see three (dummy's 8 and your K-9), so declarer has two.`, `אתם במזרח, מגינים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. השותף מוביל את ה-♠6, הרביעי מלמעלה. <strong>כלל ה-11:</strong> ${ltr('11 − 6 = 5')} קלפים גבוהים מה-6 נמצאים בשלוש הידיים האחרות. אתם רואים שלושה (ה-8 של הדומם וה-K-9 שלכם), ולכן לכרוז יש שניים.`)),
      legend: [['potential', 'K', L(`third hand high`, `יד שלישית גבוה`)], ['entry', 'A', L(`your entry`, `הכניסה שלכם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you play the ♠9.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם משחקים את ה-♠9.`)),
      tricks: [
        T(["WS6", "NS3", "ESK", "SSA"], `Dummy plays low. <strong>Third hand high</strong>: you play the ♠K, and declarer has to win the ♠A.`, `הדומם משחק נמוך. <strong>יד שלישית גבוה</strong>: אתם משחקים את ה-♠K, והכרוז חייב לזכות ב-♠A.`),
        T(["SD4", "WD7", "NDK", "EDA"], `Declarer leads a diamond to set up the suit, and you win the ♦A.`, `הכרוז מוביל דיאמונד כדי לפתח את הסדרה, ואתם זוכים ב-♦A.`),
        T(["ES9", "SSJ", "WSQ", "NS5"], `Return your ♠9 <strong>through</strong> declarer's ♠J: partner's ♠Q wins.`, `החזירו את ה-♠9 <strong>דרך</strong> ה-♠J של הכרוז: ה-♠Q של השותף זוכה.`),
        T(["WST", "NS8", "ES4", "SH2"], `Partner's spades are all winners now: the ♠10...`, `כל הספיידים של השותף זוכים עכשיו: ה-♠10...`),
        T(["WS7", "NC3", "ED2", "SC2"], `...the ♠7...`, `...ה-♠7...`),
        T(["WS2", "NH4", "EH3", "SC5"], `...and the ♠2: five tricks, <strong>down one</strong>.`, `...וה-♠2: חמש לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you play the ♠9?`, `ומה אם משחקים את ה-♠9?`)),
        startNote: s(L(`This time you keep the ♠K and play the ♠9. Press <strong>Next card</strong>.`, `הפעם אתם שומרים את ה-♠K ומשחקים את ה-♠9. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WS6", "NS3", "ES9", "SSJ"], `You play the ♠9, and declarer wins cheaply with the ♠J.`, `אתם משחקים את ה-♠9, והכרוז זוכה בזול עם ה-♠J.`),
          T(["SD4", "WD7", "NDK", "EDA"], `You win the ♦A...`, `אתם זוכים ב-♦A...`),
          T(["ES4", "SSA", "WS2", "NS5"], `...and return a spade, but declarer still has the ♠A, a second stopper. Declarer takes the rest: <strong>twelve tricks</strong>.`, `...ומחזירים ספייד, אבל לכרוז עדיין יש את ה-♠A, עוצר שני. הכרוז לוקח את השאר: <strong>שתים עשרה לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: cover an honor with an honor (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-cover': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WDK": "potential"};
    return {
      hands: { N: { S: 'T43', H: 'T975', D: 'A64', C: 'KQ9' }, W: { S: '87', H: 'A864', D: 'K72', C: '8765' }, E: { S: '962', H: 'J32', D: 'JT95', C: 'AT3' }, S: { S: 'AKQJ5', H: 'KQ', D: 'Q83', C: 'J42' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1S", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W", "E"], suit: 'D', label: L(`Your side's diamonds left`, `הדיאמונדים שנשארו לצד שלכם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks: the ♥A, partner's ♣A, and two diamonds. You hold the ♦K-7-2; dummy has the ♦A-6-4.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות: ה-♥A, ה-♣A של השותף ושתיים בדיאמונד. יש לכם ♦K-7-2; לדומם יש ♦A-6-4.`)),
      legend: [['potential', 'K', L(`cover the queen`, `כסו את המלכה`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you play low.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם משחקים נמוך.`)),
      tricks: [
        T(["WS8", "NS3", "ES2", "SSJ"], `You lead a trump, and declarer wins.`, `אתם מובילים שליט, והכרוז זוכה.`),
        T(["SDQ", "WDK", "NDA", "ED5"], `Declarer leads the ♦Q. <strong>Cover an honor with an honor</strong>: play the ♦K. Dummy's ♦A has to take it.`, `הכרוז מוביל את ה-♦Q. <strong>כסו הונור בהונור</strong>: שחקו את ה-♦K. ה-♦A של הדומם חייב לקחת אותו.`),
        T(["ND4", "ED9", "SD8", "WD7"], `With the ace, king and queen gone, partner's ♦J-10-9 are the highest diamonds: the ♦9 wins...`, `כשהאס, המלך והמלכה יצאו, ה-♦J-10-9 של השותף הם הדיאמונדים הגבוהים: ה-♦9 זוכה...`),
        T(["EDJ", "SD3", "WD2", "ND6"], `...and so does the ♦J. With the ♥A and ♣A, four tricks, <strong>down one</strong>.`, `...וגם ה-♦J. עם ה-♥A וה-♣A, ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you play low?`, `ומה אם משחקים נמוך?`)),
        startNote: s(L(`This time you play low on the ♦Q. Press <strong>Next card</strong>.`, `הפעם אתם משחקים נמוך על ה-♦Q. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WS8", "NS3", "ES2", "SSJ"], `You lead a trump, and declarer wins.`, `אתם מובילים שליט, והכרוז זוכה.`),
          T(["SDQ", "WD2", "ND4", "ED5"], `You play low, and the ♦Q wins. Dummy's ♦A is still there, so your side makes only one diamond trick. With the ♥A and ♣A that's three: declarer makes {{4S}}.`, `אתם משחקים נמוך, וה-♦Q זוכה. ה-♦A של הדומם עדיין שם, ולכן הצד שלכם לוקח רק לקיחה אחת בדיאמונד. עם ה-♥A וה-♣A אלה שלוש: הכרוז מבצע {{4S}}.`),
        ],
      },
    };
  },
  // Defense: def-holdup: East holds up the ace (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-holdup': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"EDA": "potential", "NDK": "danger", "NDQ": "danger", "NDJ": "danger", "NDT": "danger", "ND9": "danger"};
    return {
      hands: { N: { S: '752', H: '863', D: 'KQJT9', C: '42' }, W: { S: 'QJT9', H: 'QJT9', D: '874', C: '83' }, E: { S: '863', H: '742', D: 'A52', C: 'QJT9' }, S: { S: 'AK4', H: 'AK5', D: '63', C: 'AK765' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), E: L('East (you)', 'מזרח (אתם)'), W: L('West (partner)', 'מערב (השותף)') },
      dealer: 2, auction: ["2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["S"], suit: 'D', label: L(`Declarer's diamonds left`, `הדיאמונדים שנשארו לכרוז`) },
      intro: s(L(`You are East, defending {{3N}}: you need <strong>5</strong> tricks. Dummy has ♦K-Q-J-10-9 and <strong>no other entry</strong>. You hold the ♦A-5-2.`, `אתם במזרח, מגינים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. לדומם יש ♦K-Q-J-10-9 ו<strong>אין לו כניסה אחרת</strong>. יש לכם ♦A-5-2.`)),
      legend: [['potential', 'A', L(`hold it up`, `השהו אותו`)], ['danger', 'K', L(`dummy's long suit`, `הסדרה הארוכה של הדומם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you take the first diamond.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם לוקחים את הדיאמונד הראשון.`)),
      tricks: [
        T(["WHQ", "NH3", "EH2", "SHA"], `Partner leads the ♥Q. Declarer wins the ♥A.`, `השותף מוביל את ה-♥Q. הכרוז זוכה ב-♥A.`),
        T(["SD6", "WD4", "NDK", "ED2"], `Declarer leads a diamond to dummy's ♦K. <strong>Hold up</strong> your ♦A: play low.`, `הכרוז מוביל דיאמונד ל-♦K של הדומם. <strong>השהו</strong> את ה-♦A: שחקו נמוך.`),
        T(["NDQ", "EDA", "SD3", "WD7"], `Dummy continues with the ♦Q, and declarer's last diamond falls. Now take the ♦A: dummy's ♦J-10-9 can never be reached. Declarer is stuck with eight tricks: <strong>down one</strong>.`, `הדומם ממשיך עם ה-♦Q, והדיאמונד האחרון של הכרוז נופל. עכשיו קחו את ה-♦A: אי אפשר להגיע יותר ל-♦J-10-9 של הדומם. הכרוז נשאר עם שמונה לקיחות: <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you take the first diamond?`, `ומה אם לוקחים את הדיאמונד הראשון?`)),
        startNote: s(L(`This time you win the first diamond. Press <strong>Next card</strong>.`, `הפעם אתם זוכים בדיאמונד הראשון. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHQ", "NH3", "EH2", "SHA"], `Partner leads the ♥Q. Declarer wins the ♥A.`, `השותף מוביל את ה-♥Q. הכרוז זוכה ב-♥A.`),
          T(["SD6", "WD4", "NDK", "EDA"], `You take the ♦A at once.`, `אתם לוקחים מיד את ה-♦A.`),
          T(["ED2", "SD3", "WD7", "ND9"], `Declarer still has a diamond, and it reaches dummy...`, `לכרוז עדיין יש דיאמונד, והוא מגיע לדומם...`),
          T(["NDQ", "ED5", "SS4", "WD8"], `...so dummy's diamonds run: the ♦Q...`, `...ולכן הדיאמונדים של הדומם רצים: ה-♦Q...`),
          T(["NDJ", "ES3", "SC5", "WC3"], `...the ♦J...`, `...ה-♦J...`),
          T(["NDT", "EH4", "SH5", "WC8"], `...and the ♦10. With the ♠A-K, ♥K and ♣A-K, declarer has <strong>ten tricks</strong>.`, `...וה-♦10. עם ה-♠A-K, ה-♥K וה-♣A-K, לכרוז יש <strong>עשר לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: unblock: overtake to unblock (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-unblock': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"EHA": "potential"};
    return {
      hands: { N: { S: 'KJ52', H: '972', D: '643', C: 'AK5' }, W: { S: '84', H: 'KQJT6', D: '752', C: '976' }, E: { S: 'T963', H: 'A4', D: 'JT98', C: 'T84' }, S: { S: 'AQ7', H: '853', D: 'AKQ', C: 'QJ32' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), E: L('East (you)', 'מזרח (אתם)'), W: L('West (partner)', 'מערב (השותף)') },
      dealer: 2, auction: ["1C", "P", "1S", "P", "2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["W", "E"], suit: 'H', label: L(`Your side's hearts left`, `ההארט שנשארו לצד שלכם`) },
      intro: s(L(`You are East, defending {{3N}}: you need <strong>5</strong> tricks. Partner leads the ♥K, from a long suit. You hold the ♥A-4, and partner has no other entry.`, `אתם במזרח, מגינים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. השותף מוביל את ה-♥K, מסדרה ארוכה. יש לכם ♥A-4, ולשותף אין כניסה אחרת.`)),
      legend: [['potential', 'A', L(`overtake`, `עלו מעל`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you play low.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם משחקים נמוך.`)),
      tricks: [
        T(["WHK", "NH2", "EHA", "SH3"], `<strong>Unblock</strong>: overtake partner's ♥K with your ♥A...`, `<strong>שחררו את החסימה</strong>: עלו על ה-♥K של השותף עם ה-♥A שלכם...`),
        T(["EH4", "SH5", "WHT", "NH7"], `...and return the ♥4. Partner wins...`, `...והחזירו את ה-♥4. השותף זוכה...`),
        T(["WHQ", "NH9", "ES3", "SH8"], `...and runs the hearts: the ♥Q...`, `...ומריץ את ההארט: ה-♥Q...`),
        T(["WHJ", "NS2", "EC4", "SC2"], `...the ♥J...`, `...ה-♥J...`),
        T(["WH6", "ND3", "ES6", "SC3"], `...and the ♥6: five tricks, <strong>down one</strong>.`, `...וה-♥6: חמש לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you play low?`, `ומה אם משחקים נמוך?`)),
        startNote: s(L(`This time you play the ♥4 under partner's king. Press <strong>Next card</strong>.`, `הפעם אתם משחקים את ה-♥4 מתחת למלך של השותף. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHK", "NH2", "EH4", "SH3"], `You play the ♥4, and partner's ♥K wins.`, `אתם משחקים את ה-♥4, וה-♥K של השותף זוכה.`),
          T(["WHQ", "NH7", "EHA", "SH5"], `Partner continues with the ♥Q, and your bare ♥A has to win it. You have no heart to return, and partner's ♥J-10-6 are stranded. Declarer takes the rest: <strong>eleven tricks</strong>.`, `השותף ממשיך עם ה-♥Q, וה-♥A הבודד שלכם חייב לזכות בה. אין לכם הארט להחזיר, וה-♥J-10-6 של השותף תקועים. הכרוז לוקח את השאר: <strong>אחת עשרה לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: attitude: continue the encouraged suit (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-attitude': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"EH9": "potential", "NDA": "danger", "NDK": "danger", "NDQ": "danger", "NDJ": "danger"};
    return {
      hands: { N: { S: 'K84', H: '865', D: 'AKQJ2', C: '73' }, W: { S: '76', H: 'AK74', D: 'T987', C: '985' }, E: { S: '532', H: 'Q92', D: '543', C: 'AT62' }, S: { S: 'AQJT9', H: 'JT3', D: '6', C: 'KQJ4' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1S", "P", "2D", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W", "E"], suit: 'H', label: L(`Your side's hearts left`, `ההארט שנשארו לצד שלכם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks. You lead the ♥A from ♥A-K-7-4. Dummy's diamonds are ready to take declarer's losers.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. אתם מובילים את ה-♥A מתוך ♥A-K-7-4. על הדיאמונדים של הדומם אפשר להשליך את המפסידים של הכרוז.`)),
      legend: [['potential', '9', L(`partner's signal`, `האיתות של השותף`)], ['danger', 'A', L(`dummy's long suit`, `הסדרה הארוכה של הדומם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to follow partner's signal, or see what happens if you switch to a trump.`, `לחצו על <strong>הקלף הבא</strong> כדי לפעול לפי האיתות של השותף, או ראו מה קורה אם עוברים לשליט.`)),
      tricks: [
        T(["WHA", "NH5", "EH9", "SH3"], `You lead the ♥A. Partner plays the ♥9: a high card <strong>encourages</strong>, so partner likes hearts.`, `אתם מובילים את ה-♥A. השותף משחק את ה-♥9: קלף גבוה <strong>מעודד</strong>, ולכן השותף אוהב הארט.`),
        T(["WHK", "NH6", "EH2", "SHT"], `Continue with the ♥K...`, `המשיכו עם ה-♥K...`),
        T(["WH4", "NH8", "EHQ", "SHJ"], `...and a third heart to partner's ♥Q.`, `...והארט שלישי ל-♥Q של השותף.`),
        T(["ECA", "SC4", "WC5", "NC3"], `Partner cashes the ♣A: four tricks, <strong>down one</strong>.`, `השותף מממש את ה-♣A: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you switch to a trump?`, `ומה אם עוברים לשליט?`)),
        startNote: s(L(`This time you ignore the signal and switch to a trump. Press <strong>Next card</strong>.`, `הפעם אתם מתעלמים מהאיתות ועוברים לשליט. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHA", "NH5", "EH9", "SH3"], `You lead the ♥A, and partner encourages with the ♥9.`, `אתם מובילים את ה-♥A, והשותף מעודד עם ה-♥9.`),
          T(["WS7", "NS8", "ES2", "SS9"], `You switch to a trump. Declarer wins.`, `אתם עוברים לשליט. הכרוז זוכה.`),
          T(["SSA", "WS6", "NS4", "ES3"], `Declarer draws another round of trumps.`, `הכרוז מוציא עוד סיבוב שליטים.`),
          T(["SD6", "WD7", "NDJ", "ED3"], `A diamond to dummy...`, `דיאמונד לדומם...`),
          T(["NDA", "ED4", "SC4", "WD8"], `...and declarer throws losers on the diamonds: a club on the ♦A...`, `...והכרוז משליך מפסידים על הדיאמונדים: קלאב על ה-♦A...`),
          T(["NDK", "ED5", "SHT", "WD9"], `...and a heart on the ♦K. Your heart tricks are gone: declarer makes <strong>eleven tricks</strong>.`, `...והארט על ה-♦K. הלקיחות שלכם בהארט אבדו: הכרוז עושה <strong>אחת עשרה לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: count: take the ace at the right time (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-count': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"ED5": "potential", "ED2": "potential", "WDA": "entry"};
    return {
      hands: { N: { S: '752', H: '863', D: 'KQJT9', C: '42' }, W: { S: 'QJT9', H: 'QJT9', D: 'A87', C: '83' }, E: { S: '863', H: '742', D: '52', C: 'QJT95' }, S: { S: 'AK4', H: 'AK5', D: '643', C: 'AK76' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["S"], suit: 'D', label: L(`Declarer's diamonds left`, `הדיאמונדים שנשארו לכרוז`) },
      intro: s(L(`You are West, defending {{3N}}: you need <strong>5</strong> tricks. Dummy has ♦K-Q-J-10-9 and no other entry. You hold the ♦A-8-7: take the ace when declarer has no diamond left. Partner's <strong>count signal</strong> tells you when.`, `אתם במערב, מגינים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. לדומם יש ♦K-Q-J-10-9 ואין לו כניסה אחרת. יש לכם ♦A-8-7: קחו את האס כשלכרוז לא נשאר דיאמונד. <strong>איתות הספירה</strong> של השותף אומר לכם מתי.`)),
      legend: [['potential', '5', L(`partner's count signal`, `איתות הספירה של השותף`)], ['entry', 'A', L(`your ace`, `האס שלכם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you take the ♦A on the second round.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם לוקחים את ה-♦A בסיבוב השני.`)),
      tricks: [
        T(["WSQ", "NS2", "ES3", "SSA"], `You lead the ♠Q. Declarer wins the ♠A.`, `אתם מובילים את ה-♠Q. הכרוז זוכה ב-♠A.`),
        T(["SD3", "WD7", "ND9", "ED5"], `Declarer leads a diamond. You duck, and partner plays the ♦5: the start of a high-low, which shows an <strong>even</strong> number.`, `הכרוז מוביל דיאמונד. אתם מוותרים, והשותף משחק את ה-♦5: תחילת גבוה-נמוך, שמראה מספר <strong>זוגי</strong>.`),
        T(["NH3", "EH2", "SHA", "WHJ"], `Declarer comes back to hand with the ♥A...`, `הכרוז חוזר ליד שלו עם ה-♥A...`),
        T(["SD4", "WD8", "NDT", "ED2"], `...and leads another diamond. Partner's ♦2 completes the high-low: two diamonds, so declarer started with three. Duck again.`, `...ומוביל עוד דיאמונד. ה-♦2 של השותף משלים את הגבוה-נמוך: שני דיאמונדים, ולכן לכרוז היו שלושה. ותרו שוב.`),
        T(["NDJ", "EH4", "SD6", "WDA"], `Take the ♦A on the third round: declarer has no diamond left, and dummy's ♦K-Q are cut off. Declarer is held to eight tricks: <strong>down one</strong>.`, `קחו את ה-♦A בסיבוב השלישי: לכרוז לא נשאר דיאמונד, וה-♦K-Q של הדומם מנותקים. הכרוז נשאר עם שמונה לקיחות: <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you take the ♦A on the second round?`, `ומה אם לוקחים את ה-♦A בסיבוב השני?`)),
        startNote: s(L(`This time you take the ♦A on the second diamond. Press <strong>Next card</strong>.`, `הפעם אתם לוקחים את ה-♦A בדיאמונד השני. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WSQ", "NS2", "ES3", "SSA"], `You lead the ♠Q. Declarer wins the ♠A.`, `אתם מובילים את ה-♠Q. הכרוז זוכה ב-♠A.`),
          T(["SD3", "WD7", "ND9", "ED5"], `Declarer leads a diamond. You duck, and partner plays the ♦5.`, `הכרוז מוביל דיאמונד. אתם מוותרים, והשותף משחק את ה-♦5.`),
          T(["NH3", "EH2", "SHA", "WHJ"], `Declarer comes back to hand with the ♥A.`, `הכרוז חוזר ליד שלו עם ה-♥A.`),
          T(["SD4", "WDA", "NDT", "ED2"], `You take the ♦A on the second round, but declarer still has the ♦6 to reach dummy: <strong>ten tricks</strong>. Partner's ♦5, then ♦2, said two diamonds, so declarer had three.`, `אתם לוקחים את ה-♦A בסיבוב השני, אבל לכרוז עדיין יש את ה-♦6 כדי להגיע לדומם: <strong>עשר לקיחות</strong>. ה-♦5 ואחריו ה-♦2 של השותף אמרו שני דיאמונדים, ולכן לכרוז היו שלושה.`),
        ],
      },
    };
  },
  // Defense: suit preference: return the suit partner asks for (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-preference': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"ECJ": "potential", "EHA": "entry"};
    return {
      hands: { N: { S: 'T94', H: 'QJT', D: 'KQJT', C: 'K63' }, W: { S: '762', H: '865432', D: '987', C: '2' }, E: { S: '83', H: 'A7', D: '532', C: 'AQJT98' }, S: { S: 'AKQJ5', H: 'K9', D: 'A64', C: '754' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 1, auction: ["1C", "1S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W"], suit: 'S', label: L(`Your trumps left`, `השליטים שנשארו לכם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks. Partner opened {{1C}}, and you lead your singleton ♣2.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. השותף פתח {{1C}}, ואתם מובילים את ה-♣2 הבודד.`)),
      legend: [['potential', 'J', L(`partner's suit-preference signal`, `איתות העדפת הסדרה של השותף`)], ['entry', 'A', L(`partner's entry`, `הכניסה של השותף`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to follow partner's signal, or see what happens if you return a diamond.`, `לחצו על <strong>הקלף הבא</strong> כדי לפעול לפי האיתות של השותף, או ראו מה קורה אם מחזירים דיאמונד.`)),
      tricks: [
        T(["WC2", "NC3", "EC8", "SC4"], `You lead the ♣2. Partner wins the ♣8.`, `אתם מובילים את ה-♣2. השותף זוכה ב-♣8.`),
        T(["ECJ", "SC5", "WS2", "NC6"], `Partner returns the ♣J and you ruff. The size of the card is a <strong>suit-preference signal</strong>: a high card asks for the higher of the other two suits (spades are trumps), hearts.`, `השותף מחזיר את ה-♣J ואתם חותכים. גודל הקלף הוא <strong>איתות העדפת סדרה</strong>: קלף גבוה מבקש את הגבוהה מבין שתי הסדרות האחרות (ספייד הוא השליט), הארט.`),
        T(["WH2", "NHT", "EHA", "SH9"], `So you lead a heart, and partner wins the ♥A...`, `לכן אתם מובילים הארט, והשותף זוכה ב-♥A...`),
        T(["ECQ", "SC7", "WS6", "NCK"], `...and gives you a second ruff: four tricks, <strong>down one</strong>.`, `...ונותן לכם חיתוך שני: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you return a diamond?`, `ומה אם מחזירים דיאמונד?`)),
        startNote: s(L(`This time you return a diamond after the first ruff. Press <strong>Next card</strong>.`, `הפעם אתם מחזירים דיאמונד אחרי החיתוך הראשון. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WC2", "NC3", "EC8", "SC4"], `You lead the ♣2. Partner wins the ♣8.`, `אתם מובילים את ה-♣2. השותף זוכה ב-♣8.`),
          T(["ECJ", "SC5", "WS2", "NC6"], `Partner returns the ♣J and you ruff.`, `השותף מחזיר את ה-♣J ואתם חותכים.`),
          T(["WD9", "NDT", "ED2", "SD4"], `You lead a diamond. Dummy wins.`, `אתם מובילים דיאמונד. הדומם זוכה.`),
          T(["NS4", "ES8", "SSJ", "WS6"], `Declarer draws trumps...`, `הכרוז מוציא שליטים...`),
          T(["SSA", "WS7", "NS9", "ES3"], `...and you have none left for a second ruff. Declarer makes <strong>ten tricks</strong>.`, `...ולא נשארו לכם שליטים לחיתוך שני. הכרוז עושה <strong>עשר לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: discards: partner's signals point to the switch (3NT). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-discards': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WCA": "potential", "ES5": "danger", "EH2": "danger", "EH3": "danger"};
    const pre = [
      T(["WSQ", "NS2", "ES5", "SSA"], `You lead the ♠Q from ♠Q-J-10. Partner plays the ♠5, a low card: <strong>discouraging</strong>. Declarer wins the ♠A.`, `אתם מובילים את ה-♠Q מתוך ♠Q-J-10. השותף משחק את ה-♠5, קלף נמוך: <strong>לא רוצה</strong>. הכרוז זוכה ב-♠A.`),
      T(["SCK", "WC7", "NC3", "EC2"], `Declarer needs the clubs and leads the ♣K. <strong>Hold up</strong> your ♣A: play low and watch partner's cards.`, `הכרוז צריך את הקלאבים ומוביל את ה-♣K. <strong>השהו</strong> את ה-♣A: שחקו נמוך ושימו לב לקלפים של השותף.`),
      T(["SCQ", "WC8", "NC4", "EH2"], `The ♣Q: hold up again. Partner has no more clubs and <strong>discards the ♥2</strong>: a low card says "I don't want hearts".`, `ה-♣Q: השהו שוב. לשותף אין יותר קלאב והוא <strong>משליך את ה-♥2</strong>: קלף נמוך אומר "לא רוצה הארט".`),
      T(["SCT", "WCA", "NC5", "EH3"], `Now take the ♣A. Time to switch, and you hold ♥10-9-8 and ♦10-9-8: which suit? Partner said no to spades (the ♠5) and no to hearts (the ♥2), so it must be <strong>diamonds</strong>.`, `עכשיו קחו את ה-♣A. הגיע הזמן לעבור לסדרה אחרת, ויש לכם ♥10-9-8 ו-♦10-9-8: איזו? השותף אמר לא רוצה ספייד (ה-♠5) ולא רוצה הארט (ה-♥2), ולכן זה חייב להיות <strong>דיאמונד</strong>.`),
    ];
    return {
      hands: { N: { S: '732', H: 'K65', D: 'K54', C: 'J543' }, W: { S: 'QJT', H: 'T98', D: 'T98', C: 'A987' }, E: { S: '9865', H: 'J32', D: 'AQJ76', C: '2' }, S: { S: 'AK4', H: 'AQ74', D: '32', C: 'KQT6' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1C", "P", "1N", "P", "2N", "P", "3N", "P", "P", "P"], contract: '3N',
      count: { seats: ["W"], suit: 'C', label: L(`Your clubs left`, `הקלאבים שנשארו לכם`) },
      intro: s(L(`You are West, defending {{3N}}: you need <strong>5</strong> tricks. You have the ♣A, and the same ♥10-9-8 and ♦10-9-8 in both red suits. When you get in, which one do you switch to? Watch partner's signals.`, `אתם במערב, מגינים נגד {{3N}}: אתם צריכים <strong>5</strong> לקיחות. יש לכם את ה-♣A, ואותם ♥10-9-8 ו-♦10-9-8 בשתי הסדרות האדומות. כשתזכו בלקיחה, לאיזו מהן תעברו? שימו לב לאיתותים של השותף.`)),
      legend: [['potential', 'A', L(`your ♣A: wait with it`, `ה-♣A שלכם: חכו איתו`)], ['danger', '2', L(`partner's signals`, `האיתותים של השותף`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to read partner's signals, or see what happens if you switch to a heart.`, `לחצו על <strong>הקלף הבא</strong> כדי לקרוא את האיתותים של השותף, או ראו מה קורה אם עוברים להארט.`)),
      tricks: [
        ...pre,
        T(["WDT", "ND4", "ED6", "SD2"], `Lead the ♦10 through dummy's ♦K. Partner plays low and lets it win, so that you can lead diamonds through dummy again.`, `הובילו את ה-♦10 דרך ה-♦K של הדומם. השותף משחק נמוך ונותן לו לזכות, כדי שתוכלו להוביל שוב דיאמונד דרך הדומם.`),
        T(["WD9", "ND5", "EDJ", "SD3"], `The ♦9: partner's ♦J wins...`, `ה-♦9: ה-♦J של השותף זוכה...`),
        T(["EDA", "SS4", "WD8", "NDK"], `...the ♦A brings down dummy's ♦K...`, `...ה-♦A מפיל את ה-♦K של הדומם...`),
        T(["EDQ", "SC6", "WC9", "NS3"], `...the ♦Q...`, `...ה-♦Q...`),
        T(["ED7", "SH4", "WST", "NH5"], `...and the ♦7: six tricks, <strong>down three</strong>.`, `...וה-♦7: שש לקיחות, <strong>נפילה של שלוש לקיחות</strong>.`),
      ],
      alt: {
        button: s(L(`What if you switch to a heart?`, `ומה אם עוברים להארט?`)),
        startNote: s(L(`This time you switch to a heart after taking the ♣A. Press <strong>Next card</strong>.`, `הפעם אתם עוברים להארט אחרי שאתם לוקחים את ה-♣A. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          ...pre,
          T(["WHT", "NH5", "EHJ", "SHA"], `You switch to the ♥10, the suit partner said no to. Declarer wins the ♥A.`, `אתם עוברים ל-♥10, הסדרה שהשותף אמר עליה לא רוצה. הכרוז זוכה ב-♥A.`),
          T(["SSK", "WSJ", "NS3", "ES6"], `The ♠K...`, `ה-♠K...`),
          T(["SH4", "WH8", "NHK", "ES8"], `...the ♥K...`, `...ה-♥K...`),
          T(["NH6", "ES9", "SHQ", "WH9"], `...the ♥Q...`, `...ה-♥Q...`),
          T(["SH7", "WD8", "NS7", "ED6"], `...the ♥7, the fourth heart...`, `...ה-♥7, ההארט הרביעי...`),
          T(["SC6", "WC9", "NCJ", "EDJ"], `...and dummy's ♣J: <strong>nine tricks</strong>, {{3N}} made. Partner's ♦A-Q-J never won a trick. Partner said no to spades and no to hearts: that means diamonds.`, `...וה-♣J של הדומם: <strong>תשע לקיחות</strong>, {{3N}} בוצע. ה-♦A-Q-J של השותף לא זכו בלקיחה. השותף אמר לא רוצה ספייד ולא רוצה הארט: זה אומר דיאמונד.`),
        ],
      },
    };
  },
  // Defense: count-hcp: place the missing ace (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-count-hcp': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WCT": "potential", "NDK": "danger", "NDQ": "danger", "NDJ": "danger", "NDT": "danger", "ND9": "danger"};
    return {
      hands: { N: { S: 'KJ3', H: '754', D: 'KQJT9', C: 'K6' }, W: { S: '65', H: 'KQJ3', D: 'A87', C: 'T953' }, E: { S: '42', H: 'T982', D: '654', C: 'AQJ2' }, S: { S: 'AQT987', H: 'A6', D: '32', C: '874' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["P", "P", "1D", "P", "1S", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["N"], suit: 'D', label: L(`Dummy's diamonds left`, `הדיאמונדים שנשארו לדומם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks. Declarer <strong>passed as dealer</strong>, so has at most 11 HCP. Count the points declarer shows.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. הכרוז <strong>עבר כמחלק</strong>, ולכן יש לו לכל היותר 11 נק'. ספרו את הנקודות שהכרוז מראה.`)),
      legend: [['potential', '10', L(`the switch`, `המעבר`)], ['danger', 'K', L(`dummy's long suit`, `הסדרה הארוכה של הדומם`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you exit with a diamond.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם יוצאים בדיאמונד.`)),
      tricks: [
        T(["WHK", "NH4", "EH2", "SHA"], `You lead the ♥K. Declarer wins the ♥A: <strong>4 HCP</strong>.`, `אתם מובילים את ה-♥K. הכרוז זוכה ב-♥A: <strong>4 נק'</strong>.`),
        T(["SSA", "WS5", "NS3", "ES2"], `Declarer draws trumps: the ♠A...`, `הכרוז מוציא שליטים: ה-♠A...`),
        T(["SSQ", "WS6", "NSJ", "ES4"], `...and the ♠Q. Declarer has shown <strong>10 HCP</strong>, and has at most 11, so can't also hold the ♣A: partner has it.`, `...וה-♠Q. הכרוז הראה <strong>10 נק'</strong>, ויש לו לכל היותר 11, ולכן אין לו גם את ה-♣A: הוא אצל השותף.`),
        T(["SD2", "WDA", "ND9", "ED4"], `Declarer leads a diamond, and you win the ♦A. Dummy's diamonds are all winners now: take your tricks.`, `הכרוז מוביל דיאמונד, ואתם זוכים ב-♦A. כל הדיאמונדים של הדומם זוכים עכשיו: קחו את הלקיחות שלכם.`),
        T(["WHQ", "NH5", "EH8", "SH6"], `Cash the ♥Q...`, `ממשו את ה-♥Q...`),
        T(["WCT", "NCK", "ECA", "SC4"], `...and switch to the ♣10, through dummy's ♣K. Partner wins the ♣A...`, `...ועברו ל-♣10, דרך ה-♣K של הדומם. השותף זוכה ב-♣A...`),
        T(["ECQ", "SC7", "WC3", "NC6"], `...and the ♣Q: four tricks, <strong>down one</strong>.`, `...וב-♣Q: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you exit with a diamond?`, `ומה אם יוצאים בדיאמונד?`)),
        startNote: s(L(`This time you play a diamond after winning the ♦A. Press <strong>Next card</strong>.`, `הפעם אתם משחקים דיאמונד אחרי שזכיתם ב-♦A. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHK", "NH4", "EH2", "SHA"], `You lead the ♥K. Declarer wins the ♥A.`, `אתם מובילים את ה-♥K. הכרוז זוכה ב-♥A.`),
          T(["SSA", "WS5", "NS3", "ES2"], `Declarer draws trumps: the ♠A...`, `הכרוז מוציא שליטים: ה-♠A...`),
          T(["SSQ", "WS6", "NSJ", "ES4"], `...and the ♠Q.`, `...וה-♠Q.`),
          T(["SD2", "WDA", "ND9", "ED4"], `Declarer leads a diamond, and you win the ♦A.`, `הכרוז מוביל דיאמונד, ואתם זוכים ב-♦A.`),
          T(["WD8", "NDT", "ED5", "SD3"], `You exit with a diamond. Dummy wins.`, `אתם יוצאים בדיאמונד. הדומם זוכה.`),
          T(["NDK", "ED6", "SC4", "WD7"], `Declarer throws a club on each diamond: <strong>eleven tricks</strong>.`, `הכרוז משליך קלאב על כל דיאמונד: <strong>אחת עשרה לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: count-tricks: defend passively (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-count-tricks': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"WCK": "potential", "ECJ": "potential"};
    return {
      hands: { N: { S: 'Q84', H: 'J53', D: 'Q654', C: '765' }, W: { S: '765', H: 'AK84', D: '72', C: 'K982' }, E: { S: '32', H: 'QT92', D: 'JT98', C: 'JT3' }, S: { S: 'AKJT9', H: '76', D: 'AK3', C: 'AQ4' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), W: L('West (you)', 'מערב (אתם)'), E: L('East (partner)', 'מזרח (השותף)') },
      dealer: 2, auction: ["1S", "P", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W", "E"], suit: 'C', label: L(`Your side's clubs left`, `הקלאבים שנשארו לצד שלכם`) },
      intro: s(L(`You are West, defending {{4S}}: you need <strong>4</strong> tricks. You cash the ♥A-K. Dummy is flat, with no long suit and no ruffs, so declarer can't get rid of losers: <strong>wait</strong> for your club tricks.`, `אתם במערב, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. אתם מממשים את ה-♥A-K. הדומם מאוזן, בלי סדרה ארוכה ובלי חיתוכים, ולכן הכרוז לא יכול להיפטר ממפסידים: <strong>חכו</strong> ללקיחות שלכם בקלאב.`)),
      legend: [['potential', 'K', L(`wait for these`, `חכו לאלה`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend passively, or see what happens if you lead a club.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן באופן סביל, או ראו מה קורה אם מובילים קלאב.`)),
      tricks: [
        T(["WHA", "NH3", "EH2", "SH6"], `You lead the ♥A...`, `אתם מובילים את ה-♥A...`),
        T(["WHK", "NH5", "EH9", "SH7"], `...and cash the ♥K. Now <strong>defend passively</strong>: give nothing away.`, `...ומממשים את ה-♥K. עכשיו <strong>הגנו באופן סביל</strong>: אל תתנו כלום.`),
        T(["WS5", "NS8", "ES2", "SS9"], `Exit with a trump. Declarer wins.`, `צאו בשליט. הכרוז זוכה.`),
        T(["SSA", "WS6", "NS4", "ES3"], `Declarer draws trumps.`, `הכרוז מוציא שליטים.`),
        T(["SDA", "WD2", "ND4", "ED8"], `The ♦A...`, `ה-♦A...`),
        T(["SCA", "WC2", "NC5", "EC3"], `...the ♣A...`, `...ה-♣A...`),
        T(["SDK", "WD7", "ND5", "ED9"], `...the ♦K...`, `...ה-♦K...`),
        T(["SSK", "WS7", "NSQ", "EHT"], `Declarer runs the trumps...`, `הכרוז מריץ את השליטים...`),
        T(["SSJ", "WH4", "ND6", "ECT"], `...one after another...`, `...אחד אחרי השני...`),
        T(["SST", "WC8", "NC6", "EDT"], `...but you and partner keep your clubs.`, `...אבל אתם והשותף שומרים את הקלאבים.`),
        T(["SD3", "WH8", "NDQ", "EDJ"], `The ♦Q.`, `ה-♦Q.`),
        T(["NC7", "ECJ", "SCQ", "WCK"], `At last declarer has to play clubs alone: dummy's ♣7 toward the ♣Q. Your ♣K takes it...`, `לבסוף הכרוז חייב לשחק קלאב בעצמו: ה-♣7 של הדומם לעבר ה-♣Q. ה-♣K שלכם לוקח אותה...`),
        T(["WC9", "NHJ", "EHQ", "SC4"], `...and your ♣9 wins the last trick: four tricks, <strong>down one</strong>.`, `...וה-♣9 שלכם זוכה בלקיחה האחרונה: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>.`),
      ],
      alt: {
        button: s(L(`What if you lead a club?`, `ומה אם מובילים קלאב?`)),
        startNote: s(L(`This time you switch to a club after the ♥A-K. Press <strong>Next card</strong>.`, `הפעם אתם עוברים לקלאב אחרי ה-♥A-K. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHA", "NH3", "EH2", "SH6"], `You lead the ♥A...`, `אתם מובילים את ה-♥A...`),
          T(["WHK", "NH5", "EH9", "SH7"], `...and cash the ♥K.`, `...ומממשים את ה-♥K.`),
          T(["WC2", "NC5", "ECT", "SCQ"], `You lead a club from your ♣K. Declarer's ♣Q wins cheaply, and declarer loses only one more club: <strong>ten tricks</strong>.`, `אתם מובילים קלאב מתוך ה-♣K. ה-♣Q של הכרוז זוכה בזול, והכרוז מפסיד רק עוד קלאב אחד: <strong>עשר לקיחות</strong>.`),
        ],
      },
    };
  },
  // Defense: def-trumps: uppercut (4S). Checked with tools/check_defense_deals.py (lines played with the solver).
  'def-trumps': () => {
    const s = defText;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const marks = {"ESJ": "potential", "WSQ": "entry"};
    return {
      hands: { N: { S: '763', H: 'JT9', D: '7654', C: 'QJ4' }, W: { S: 'Q5', H: 'AKQ862', D: 'A98', C: '98' }, E: { S: 'J4', H: '74', D: 'T32', C: 'T76532' }, S: { S: 'AKT982', H: '53', D: 'KQJ', C: 'AK' } },
      names: { N: L('North (dummy)', 'צפון (דומם)'), S: L('South (declarer)', 'דרום (הכרוז)'), E: L('East (you)', 'מזרח (אתם)'), W: L('West (partner)', 'מערב (השותף)') },
      dealer: 2, auction: ["1S", "2H", "2S", "P", "4S", "P", "P", "P"], contract: '4S',
      count: { seats: ["W"], suit: 'S', label: L(`Partner's trumps left`, `השליטים שנשארו לשותף`) },
      intro: s(L(`You are East, defending {{4S}}: you need <strong>4</strong> tricks. Partner overcalled {{2H}} and leads the ♥A. You have a doubleton heart and the ♠J-4. Declarer's six spades, ♠A-K-10-9-8-2, would drop partner's ♠Q-5 and your ♠J-4 together.`, `אתם במזרח, מגינים נגד {{4S}}: אתם צריכים <strong>4</strong> לקיחות. השותף התערב ב-{{2H}} ומוביל את ה-♥A. יש לכם דאבלטון בהארט ו-♠J-4. ששת הספיידים של הכרוז, ♠A-K-10-9-8-2, יפילו יחד את ה-♠Q-5 של השותף ואת ה-♠J-4 שלכם.`)),
      legend: [['potential', 'J', L(`ruff high`, `חתכו גבוה`)], ['entry', 'Q', L(`partner's trump`, `השליט של השותף`)]],
      mark: (seat, suit, r) => marks[seat + suit + r],
      startNote: s(L(`Press <strong>Next card</strong> to defend the right way, or see what happens if you ruff low.`, `לחצו על <strong>הקלף הבא</strong> כדי להגן נכון, או ראו מה קורה אם חותכים נמוך.`)),
      tricks: [
        T(["WHA", "NH9", "EH7", "SH3"], `Partner leads the ♥A. You play the ♥7: the start of a high-low with a doubleton.`, `השותף מוביל את ה-♥A. אתם משחקים את ה-♥7: תחילת גבוה-נמוך עם דאבלטון.`),
        T(["WHK", "NHT", "EH4", "SH5"], `The ♥K, and your ♥4 completes the high-low.`, `ה-♥K, וה-♥4 שלכם משלים את הגבוה-נמוך.`),
        T(["WHQ", "NHJ", "ESJ", "SSK"], `Partner leads a third heart. <strong>Ruff high</strong> with the ♠J: declarer has to overruff with the ♠K.`, `השותף מוביל הארט שלישי. <strong>חתכו גבוה</strong> עם ה-♠J: הכרוז חייב לחתוך מעליכם עם ה-♠K.`),
        T(["SSA", "WS5", "NS3", "ES4"], `Declarer cashes the ♠A, but partner's ♠Q is now higher than declarer's other trumps, the ♠10-9-8-2.`, `הכרוז מממש את ה-♠A, אבל ה-♠Q של השותף גבוה עכשיו מהשליטים האחרים של הכרוז, ♠10-9-8-2.`),
        T(["SDK", "WDA", "ND4", "ED2"], `Declarer leads the ♦K, and partner wins the ♦A...`, `הכרוז מוביל את ה-♦K, והשותף זוכה ב-♦A...`),
        T(["WSQ", "NS6", "EC2", "SS2"], `...and cashes the ♠Q: four tricks, <strong>down one</strong>. Your ♠J <strong>promoted</strong> partner's ♠Q.`, `...ומממש את ה-♠Q: ארבע לקיחות, <strong>נפילה של לקיחה אחת</strong>. ה-♠J שלכם <strong>קידם</strong> את ה-♠Q של השותף.`),
      ],
      alt: {
        button: s(L(`What if you ruff low?`, `ומה אם חותכים נמוך?`)),
        startNote: s(L(`This time you ruff the third heart with the ♠2. Press <strong>Next card</strong>.`, `הפעם אתם חותכים את ההארט השלישי עם ה-♠2. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(["WHA", "NH9", "EH7", "SH3"], `Partner leads the ♥A. You play the ♥7.`, `השותף מוביל את ה-♥A. אתם משחקים את ה-♥7.`),
          T(["WHK", "NHT", "EH4", "SH5"], `The ♥K, and your ♥4.`, `ה-♥K, וה-♥4 שלכם.`),
          T(["WHQ", "NHJ", "ES4", "SS8"], `You ruff the third heart with the ♠4, and declarer overruffs cheaply with the ♠8.`, `אתם חותכים את ההארט השלישי עם ה-♠4, והכרוז חותך מעליכם בזול עם ה-♠8.`),
          T(["SSA", "WS5", "NS3", "ESJ"], `Declarer still has the ♠A-K: the ♠A takes your ♠J...`, `לכרוז עדיין יש את ה-♠A-K: ה-♠A לוקח את ה-♠J שלכם...`),
          T(["SSK", "WSQ", "NS6", "EC2"], `...and the ♠K drops partner's ♠Q. Only the ♦A is left for you: declarer makes <strong>ten tricks</strong>.`, `...וה-♠K מפיל את ה-♠Q של השותף. נשאר לכם רק ה-♦A: הכרוז עושה <strong>עשר לקיחות</strong>.`),
        ],
      },
    };
  },
  // Simple squeeze with rectifying the count: 6NT, 11 sure tricks. Duck the opening ♠K (the ♠A still
  // stops spades), then the last club squeezes East in hearts and diamonds. Winning the ♠A at once
  // leaves East a spare spade: down one. Checked with the double-dummy solver, card by card.
  'squeeze': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    return {
      hands: {
        N: { S: '632', H: 'KQ54', D: '32', C: 'AQJ7' },
        W: { S: 'KQJT9', H: '76', D: '764', C: '653' },
        E: { S: '87', H: 'JT98', D: 'JT98', C: 'T98' },
        S: { S: 'A54', H: 'A32', D: 'AKQ5', C: 'K42' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['2N', 'P', '6N', 'P', 'P', 'P'], contract: '6N',
      count: { seats: ['E'], suit: 'D', label: L("East's diamonds left", 'הדיאמונדים שנשארו למזרח') },
      intro: s(L(`You are South, declarer in ${bidHtml('6N')}: you need <strong>12 tricks</strong>. Sure tricks: the ♠A, ♥A-K-Q, ♦A-K-Q and ♣A-K-Q-J: <strong>11</strong>. The 12th can come from a squeeze: dummy's ♥5 and your ♦5 are <strong>threats</strong>, and only East can guard both suits. West leads the ♠K.`,
        `אתם בדרום, הכרוז ב-${bidHtml('6N')}: אתם צריכים <strong>12 לקיחות</strong>. לקיחות בטוחות: ה-♠A, ♥A-K-Q, ♦A-K-Q ו-♣A-K-Q-J: <strong>11</strong>. הלקיחה ה-12 יכולה לבוא מלחץ: ה-♥5 של הדומם וה-♦5 שלכם הם <strong>איומים</strong>, ורק מזרח יכול לשמור על שתי הסדרות. מערב מוביל את ה-♠K.`)),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '5', L('threat', 'איום')], ['danger', 'J', L("East's guards", 'השמירות של מזרח')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'H' && r === 'A') || (suit === 'D' && 'AKQ'.includes(r)) || (suit === 'C' && r === 'K')))
          || (seat === 'N' && ((suit === 'H' && 'KQ'.includes(r)) || (suit === 'C' && 'AQJ'.includes(r))))) return 'sure';
        if ((seat === 'N' && suit === 'H' && r === '5') || (seat === 'S' && suit === 'D' && r === '5')) return 'potential';
        if (seat === 'E' && (suit === 'H' || suit === 'D')) return 'danger';
      },
      startNote: s(L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you win the first spade.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם זוכים בספייד הראשון.`)),
      tricks: [
        T(['WSK', 'NS2', 'ES7', 'SS4'], `West leads the ♠K. A squeeze only works when you can win <strong>all the remaining tricks but one</strong>. Now you have 11 winners and 13 tricks to play, so lose one first: <strong>duck</strong> the ♠K. That's <strong>rectifying the count</strong>, and it's safe now, while your ♠A still stops the spades.`,
          `מערב מוביל את ה-♠K. לחץ עובד רק כשאתם יכולים לזכות <strong>בכל הלקיחות שנשארו פרט לאחת</strong>. עכשיו יש לכם 11 זוכים ו-13 לקיחות לשחק, ולכן מסרו קודם לקיחה אחת: <strong>ותרו</strong> על ה-♠K. זה <strong>תיקון הספירה</strong>, והוא בטוח עכשיו, כל עוד ה-♠A שלכם עוצר את הספיידים.`),
        T(['WSQ', 'NS3', 'ES8', 'SSA'], `West continues with the ♠Q, and you win the ♠A. Now 11 tricks are left and you have 10 winners: all but one.`,
          `מערב ממשיך עם ה-♠Q, ואתם זוכים ב-♠A. עכשיו נשארו 11 לקיחות ויש לכם 10 זוכים: כולן פרט לאחת.`),
        T(['SCK', 'WC3', 'NC7', 'EC8'], `Cash your winners in the suit with no threat, clubs: the ♣K...`, `ממשו את הזוכים בסדרה שאין בה איום, קלאב: ה-♣K...`),
        T(['SC2', 'WC5', 'NCA', 'EC9'], `...the ♣A...`, `...ה-♣A...`),
        T(['NCQ', 'ECT', 'SC4', 'WC6'], `...the ♣Q...`, `...ה-♣Q...`),
        T(['NCJ', 'ED8', 'SS5', 'WS9'], `...and the ♣J, the <strong>squeeze card</strong>. East has only hearts and diamonds left, four of each, and must throw one of them: here a diamond. You throw your last spade.`,
          `...וה-♣J, <strong>קלף הלחץ</strong>. למזרח נשארו רק הארט ודיאמונד, ארבעה מכל אחד, והוא חייב להשליך אחד מהם: כאן דיאמונד. אתם משליכים את הספייד האחרון שלכם.`),
        T(['ND2', 'ED9', 'SDA', 'WD4'], `East no longer guards diamonds: the ♦A...`, `מזרח כבר לא שומר על הדיאמונד: ה-♦A...`),
        T(['SDK', 'WD6', 'ND3', 'EDT'], `...the ♦K...`, `...ה-♦K...`),
        T(['SDQ', 'WD7', 'NS6', 'EDJ'], `...the ♦Q, and East's last diamond falls...`, `...ה-♦Q, והדיאמונד האחרון של מזרח נופל...`),
        T(['SD5', 'WST', 'NH4', 'EH8'], `...so the ♦5 wins: the 12th trick.`, `...ולכן ה-♦5 זוכה: הלקיחה ה-12.`),
        T(['SHA', 'WH6', 'NH5', 'EH9'], `The ♥A...`, `ה-♥A...`),
        T(['SH2', 'WH7', 'NHK', 'EHT'], `...the ♥K...`, `...ה-♥K...`),
        T(['NHQ', 'EHJ', 'SH3', 'WSJ'], `...and the ♥Q: <strong>12 tricks</strong>, ${bidHtml('6N')} made. If East had thrown a heart instead, dummy's ♥5 would have won the 12th trick.`,
          `...וה-♥Q: <strong>12 לקיחות</strong>, ${bidHtml('6N')} בוצע. אילו מזרח היה משליך הארט, ה-♥5 של הדומם היה זוכה בלקיחה ה-12.`),
      ],
      alt: {
        button: L('What if you win the first spade?', 'ומה אם זוכים בספייד הראשון?'),
        startNote: s(L(`This time you win the first spade with the ♠A. Press <strong>Next card</strong>.`, `הפעם אתם זוכים בספייד הראשון עם ה-♠A. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          T(['WSK', 'NS2', 'ES7', 'SSA'], `You win the ♠A at once: 12 tricks to play and 11 winners.`, `אתם זוכים מיד ב-♠A: נשארו 12 לקיחות ו-11 זוכים.`),
          T(['SCK', 'WC3', 'NC7', 'EC8'], `The ♣K...`, `ה-♣K...`),
          T(['SC2', 'WC5', 'NCA', 'EC9'], `...the ♣A...`, `...ה-♣A...`),
          T(['NCQ', 'ECT', 'SC4', 'WC6'], `...the ♣Q...`, `...ה-♣Q...`),
          T(['NCJ', 'ES8', 'SS4', 'WS9'], `...and the ♣J. But East still has a <strong>spare card</strong>, the ♠8, and throws it. No squeeze.`,
            `...וה-♣J. אבל למזרח עדיין יש <strong>קלף מיותר</strong>, ה-♠8, והוא משליך אותו. אין לחץ.`),
          T(['ND2', 'ED8', 'SDA', 'WD4'], `The ♦A...`, `ה-♦A...`),
          T(['SDK', 'WD6', 'ND3', 'ED9'], `...the ♦K...`, `...ה-♦K...`),
          T(['SDQ', 'WD7', 'NS3', 'EDT'], `...and the ♦Q. East keeps the ♦J to guard your ♦5.`, `...וה-♦Q. מזרח שומר את ה-♦J מול ה-♦5 שלכם.`),
          T(['SH2', 'WH6', 'NHK', 'EH8'], `The ♥K...`, `ה-♥K...`),
          T(['NHQ', 'EH9', 'SH3', 'WH7'], `...the ♥Q...`, `...ה-♥Q...`),
          T(['NH4', 'EHT', 'SHA', 'WST'], `...and the ♥A. East keeps the ♥J to guard dummy's ♥5.`, `...וה-♥A. מזרח שומר את ה-♥J מול ה-♥5 של הדומם.`),
          T(['SD5', 'WSJ', 'NS6', 'EDJ'], `East wins the ♦J...`, `מזרח זוכה ב-♦J...`),
          T(['EHJ', 'SS5', 'WSQ', 'NH5'], `...and the ♥J: 11 tricks, <strong>down one</strong>. Duck the first spade, so that East has no spare card when you cash the squeeze card.`,
            `...וב-♥J: 11 לקיחות, <strong>נפילה של לקיחה אחת</strong>. ותרו על הספייד הראשון, כך שלמזרח לא יהיה קלף מיותר כשאתם מממשים את קלף הלחץ.`),
        ],
      },
    };
  },
  // Drawing trumps: 4♠ with a 5-3 fit and the defenders' trumps 3-2. Three rounds take all their
  // trumps; playing hearts first lets West ruff the third heart.
  'draw-trumps': () => {
    const s = colorSuits;
    return {
      hands: {
        N: { S: '873', H: 'AKQJ4', D: '952', C: '86' },
        W: { S: '96', H: '62', D: 'AKQ73', C: 'KQJT' },
        E: { S: 'T42', H: 'T985', D: 'JT', C: '5432' },
        S: { S: 'AKQJ5', H: '73', D: '864', C: 'A97' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2H', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { suit: 'S', label: L("Defenders' trumps left", 'שליטים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You have five trumps and dummy has five hearts; the defenders can take only their three top diamonds.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. יש לכם חמישה שליטים ולדומם חמישה הארט; המגינים יכולים לקחת רק את שלושת הדיאמונדים הגבוהים שלהם.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'K', L('a winner once trumps are drawn', 'זוכה אחרי הוצאת השליטים')], ['danger', '9', L("defenders' trump", 'שליט של המגינים')]],
      mark: (seat, suit, r, step) => {
        if (seat === 'S' && suit === 'S') return 'sure'; // your five trump tricks (dummy's trumps just follow)
        if (seat === 'N' && suit === 'H') return step === 3 ? 'sure' : 'potential';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
      },
      steps: [
        { note: L(`The defenders hold <strong>5 trumps</strong> (you and dummy have 8 of the 13). Each round of trumps takes one from each defender who still has one.`,
          `למגינים יש <strong>5 שליטים</strong> (לכם ולדומם יש 8 מתוך 13). כל סיבוב שליטים לוקח שליט אחד מכל מגן שעוד יש לו.`) },
        { play: ['SSA', 'WS6', 'NS3', 'ES2'], button: L('Draw trumps: round 1 of 3', 'הוצאת שליטים: סיבוב 1 מתוך 3'),
          note: L(`<strong>Round 1:</strong> ${s('♠A')}. West plays the ${s('♠6')} and East the ${s('♠2')}: the defenders have <strong>3 trumps</strong> left.`,
            `<strong>סיבוב 1:</strong> ${s('♠A')}. מערב משחק את ה-${s('♠6')} ומזרח את ה-${s('♠2')}: למגינים נשארו <strong>3 שליטים</strong>.`) },
        { play: ['SSK', 'WS9', 'NS7', 'ES4'], button: L('Draw trumps: round 2 of 3', 'הוצאת שליטים: סיבוב 2 מתוך 3'),
          note: L(`<strong>Round 2:</strong> ${s('♠K')}. West's ${s('♠9')} and East's ${s('♠4')} fall: <strong>1 trump</strong> left, East's ${s('♠10')}.`,
            `<strong>סיבוב 2:</strong> ${s('♠K')}. ה-${s('♠9')} של מערב וה-${s('♠4')} של מזרח נופלים: נשאר <strong>שליט אחד</strong>, ה-${s('♠10')} של מזרח.`) },
        { play: ['SSQ', 'WCT', 'NS8', 'EST'], button: L('Draw trumps: round 3 of 3', 'הוצאת שליטים: סיבוב 3 מתוך 3'),
          note: L(`<strong>Round 3:</strong> ${s('♠Q')}. West has no trumps left and discards a club; East's ${s('♠10')} falls. <strong>All 5 of the defenders' trumps are gone.</strong> Now run dummy's hearts: the ${s('♥A-K-Q-J-4')} are all winners, and nobody can ruff them. 5 trumps + 5 hearts = <strong>10 tricks</strong>.`,
            `<strong>סיבוב 3:</strong> ${s('♠Q')}. למערב לא נשארו שליטים והוא משליך קלאב; ה-${s('♠10')} של מזרח נופל. <strong>כל 5 השליטים של המגינים יצאו.</strong> עכשיו ממשו את ההארט של הדומם: ${s('♥A-K-Q-J-4')} כולם זוכים, ואף אחד לא יכול לחתוך אותם. ${ltr('5 + 5 = 10')}: 5 שליטים ו-5 הארט, <strong>10 לקיחות</strong>.`) },
      ],
      alt: {
        button: L('What if you play hearts first?', 'ומה אם משחקים הארט קודם?'),
        play: ['NHA', 'EH5', 'SH7', 'WH2', 'NHK', 'EH8', 'SH3', 'WH6', 'EH9', 'SC7'],
        special: { WS6: 'ruff', NHQ: 'lost' },
        note: L(`<strong>Hearts first, without drawing trumps:</strong> the ${s('♥A')} and ${s('♥K')} win, but West had only two hearts. On the ${s('♥Q')} West <strong>ruffs</strong> with the ${s('♠6')}, and your winner is lost. With their three diamonds that's four tricks for the defenders: <strong>down one</strong>. Draw trumps first, so the defenders have none left to ruff with.`,
          `<strong>הארט קודם, בלי להוציא שליטים:</strong> ה-${s('♥A')} וה-${s('♥K')} זוכים, אבל למערב היו רק שני הארט. על ה-${s('♥Q')} מערב <strong>חותך</strong> עם ה-${s('♠6')}, והזוכה שלכם אבד. עם שלושת הדיאמונדים שלהם, למגינים יש ארבע לקיחות: <strong>נפילה של לקיחה אחת</strong>. הוציאו שליטים קודם, כדי שלמגינים לא יישארו שליטים לחתוך בהם.`),
      },
    };
  },

  // Developing a long suit with a ruff: 4♥ with ♦A-K-4-3-2 opposite ♦6-5. After the ♦A-K and a
  // ruff in dummy, the defenders' diamonds (3-3) are gone and the ♦4-3 are winners. Played card
  // by card.
  'ruff-develop': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'Q4', H: 'AK53', D: '65', C: 'K8632' },
        W: { S: 'AK952', H: 'T4', D: 'T87', C: 'Q74' },
        E: { S: 'JT87', H: '76', D: 'QJ9', C: 'AJT9' },
        S: { S: '63', H: 'QJ982', D: 'AK432', C: '5' },
      },
      names: SEAT_LABELS(),
      dealer: 0, auction: ['1C', 'P', '1H', 'P', '2H', 'P', '4H', 'P', 'P', 'P'], contract: '4H',
      count: { suit: 'D', label: L("Defenders' diamonds left", 'דיאמונדים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('4H')}: you need <strong>10 tricks</strong>. Sure tricks: five trumps and the ${s('♦A-K')}: <strong>7</strong>. One more comes from ruffing a diamond in dummy, and two more from your long diamonds: the defenders hold six, and if they split 3-3, after three rounds your ${s('♦4-3')} are winners. To get back to them you can ruff a club.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4H')}: אתם צריכים <strong>10 לקיחות</strong>. לקיחות בטוחות: חמישה שליטים ו-${s('♦A-K')}: <strong>7</strong>. עוד אחת מחיתוך דיאמונד בדומם, ועוד שתיים מהדיאמונדים הארוכים שלכם: למגינים יש שישה, ואם הם מתחלקים 3-3, אחרי שלושה סיבובים ה-${s('♦4-3')} שלכם זוכים. כדי לחזור אליהם אפשר לחתוך קלאב.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '4', L("a winner once the defenders' diamonds are gone", 'זוכה אחרי שהדיאמונדים של המגינים נגמרים')], ['danger', 'Q', L("defenders' diamond", 'דיאמונד של המגינים')]],
      mark: (seat, suit, r, ctx) => {
        if (seat === 'S' && suit === 'H') return 'sure';
        if (seat === 'S' && suit === 'D') return 'AK'.includes(r) || ctx.left === 0 ? 'sure' : 'potential';
        if ((seat === 'W' || seat === 'E') && suit === 'D') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand one card at a time.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד קלף אחרי קלף.`),
      tricks: [
        T(['WSA', 'NS4', 'ES7', 'SS3'], `West leads the ${s('♠A')} and wins.`, `מערב מוביל את ה-${s('♠A')} וזוכה.`),
        T(['WSK', 'NSQ', 'ES8', 'SS6'], `West cashes the ${s('♠K')}, and dummy's ${s('♠Q')} falls.`, `מערב מממש את ה-${s('♠K')}, וה-${s('♠Q')} של הדומם נופלת.`),
        T(['WC4', 'NC2', 'ECJ', 'SC5'], `West switches to a club. East plays the ${s('♣J')}, which is enough: West has the ${s('♣Q')}, and you have only the ${s('♣5')}. That's three tricks for the defenders: you must win all the rest.`,
          `מערב עובר לקלאב. מזרח משחק את ה-${s('♣J')}, וזה מספיק: ה-${s('♣Q')} אצל מערב, ולכם יש רק את ה-${s('♣5')}. זו הלקיחה השלישית של המגינים: אתם חייבים לזכות בכל השאר.`),
        T(['EH6', 'SHQ', 'WH4', 'NH3'], `East returns a trump and you win the ${s('♥Q')}: you have the lead again, and this is the first round of trumps.`,
          `מזרח מחזיר שליט ואתם זוכים ב-${s('♥Q')}: ההובלה חזרה אליכם, וזה סיבוב השליטים הראשון.`),
        T(['SHJ', 'WHT', 'NH5', 'EH7'], `The ${s('♥J')} draws the defenders' last trumps: they were 2-2.`, `ה-${s('♥J')} מוציא את השליטים האחרונים של המגינים: הם התחלקו 2-2.`),
        T(['SDA', 'WD7', 'ND5', 'ED9'], `The ${s('♦A')}: diamond round 1.`, `ה-${s('♦A')}: סיבוב דיאמונד 1.`),
        T(['SDK', 'WD8', 'ND6', 'EDJ'], `The ${s('♦K')}: round 2. Dummy has no diamonds left.`, `ה-${s('♦K')}: סיבוב 2. לדומם לא נשארו דיאמונדים.`),
        T(['SD2', 'WDT', 'NHK', 'EDQ'], `Round 3: lead the ${s('♦2')} and <strong>ruff it in dummy</strong>. The defenders' last diamonds fall: they were 3-3, so your ${s('♦4-3')} are now winners.`,
          `סיבוב 3: הובילו את ה-${s('♦2')} ו<strong>חתכו אותו בדומם</strong>. הדיאמונדים האחרונים של המגינים נופלים: הם התחלקו 3-3, ולכן ה-${s('♦4-3')} שלכם זוכים עכשיו.`),
        T(['NC3', 'ECT', 'SH9', 'WC7'], `Back to your hand: dummy leads a club and you <strong>ruff</strong> it. This is your <strong>entry</strong> to the long diamonds.`,
          `חזרה ליד שלכם: הדומם מוביל קלאב ואתם <strong>חותכים</strong>. זו ה<strong>כניסה</strong> שלכם לדיאמונדים הארוכים.`),
        T(['SD4', 'WS2', 'NC6', 'EST'], `The ${s('♦4')} wins: nobody has a diamond left.`, `ה-${s('♦4')} זוכה: לאף אחד לא נשאר דיאמונד.`),
        T(['SD3', 'WS5', 'NC8', 'ESJ'], `So does the ${s('♦3')}.`, `וגם ה-${s('♦3')}.`),
        T(['SH8', 'WS9', 'NHA', 'EC9'], `A trump: dummy has to play its ${s('♥A')}.`, `שליט: הדומם חייב לשחק את ה-${s('♥A')}.`),
        T(['NCK', 'ECA', 'SH2', 'WCQ'], `<strong>10 tricks</strong>: ${bidHtml('4H')} made. Two of them came from small diamonds, set up by playing the ${s('♦A-K')} and ruffing the third round.`,
          `<strong>10 לקיחות</strong>: ${bidHtml('4H')} בוצע. שתיים מהן באו מדיאמונדים קטנים, שפותחו כשמשחקים את ${s('♦A-K')} וחותכים את הסיבוב השלישי.`),
      ],
    };
  },

  // Ruffing a loser in dummy, 4-4 fit: draw three rounds of trumps, dummy still has the ♠J to ruff
  // South's third heart.
  'ruff-44': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'J543', H: '76', D: 'A32', C: 'AK84' },
        W: { S: 'T76', H: 'JT98', D: 'KQJT', C: '63' },
        E: { S: '98', H: 'Q542', D: '975', C: 'QJT2' },
        S: { S: 'AKQ2', H: 'AK3', D: '864', C: '975' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1N', 'P', '2C', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { seats: ['N'], suit: 'S', label: L("Dummy's trumps left", 'שליטים שנשארו לדומם') },
      intro: L(`<strong>A 4-4 fit.</strong> You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. Sure tricks: four trumps, the ${s('♥A-K')}, the ${s('♦A')} and the ${s('♣A-K')}: <strong>9</strong>. The tenth: your ${s('♥3')} is a loser, but dummy has only two hearts. Ruff it in dummy.`,
        `<strong>התאמה 4-4.</strong> אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. לקיחות בטוחות: ארבעה שליטים, ${s('♥A-K')}, ה-${s('♦A')} ו-${s('♣A-K')}: <strong>9</strong>. העשירית: ה-${s('♥3')} שלכם מפסיד, אבל לדומם יש רק שני הארט. חתכו אותו בדומם.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '3', L('a loser to ruff in dummy', 'מפסיד לחיתוך בדומם')], ['danger', '9', L("defenders' trump", 'שליט של המגינים')], ['loser', '6', L("a loser you can't avoid", 'מפסיד שאי אפשר להימנע ממנו')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && suit === 'S') return 'sure';
        if (seat === 'S' && suit === 'H') return r === '3' ? 'potential' : 'sure';
        if (seat === 'N' && ((suit === 'D' && r === 'A') || (suit === 'C' && 'AK'.includes(r)))) return 'sure';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
        if (seat === 'S' && ((suit === 'D' && '64'.includes(r)) || (suit === 'C' && r === '5'))) return 'loser';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand one card at a time. Watch dummy's trumps in the middle.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד קלף אחרי קלף. שימו לב לשליטים של הדומם באמצע.`),
      tricks: [
        T(['WDK', 'NDA', 'ED5', 'SD8'], `West leads the ${s('♦K')} and dummy wins the ${s('♦A')}.`, `מערב מוביל את ה-${s('♦K')} והדומם זוכה ב-${s('♦A')}.`),
        T(['NS3', 'ES8', 'SSA', 'WS6'], `Draw trumps: round 1.`, `הוצאת שליטים: סיבוב 1.`),
        T(['SSK', 'WS7', 'NS4', 'ES9'], `Round 2: East's trumps are gone.`, `סיבוב 2: למזרח נגמרו השליטים.`),
        T(['SSQ', 'WST', 'NS5', 'EH2'], `Round 3 takes West's last trump. With a 4-4 fit, dummy still has <strong>one trump</strong>, the ${s('♠J')}: enough for the ruff.`,
          `סיבוב 3 לוקח את השליט האחרון של מערב. בהתאמה 4-4, לדומם עוד נשאר <strong>שליט אחד</strong>, ה-${s('♠J')}: מספיק לחיתוך.`),
        T(['SHA', 'WH8', 'NH6', 'EH4'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
        T(['SHK', 'WH9', 'NH7', 'EH5'], `The ${s('♥K')}. Dummy has no hearts left.`, `ה-${s('♥K')}. לדומם לא נשארו הארט.`),
        T(['SH3', 'WHT', 'NSJ', 'EHQ'], `Lead the ${s('♥3')} and <strong>ruff it in dummy</strong> with the ${s('♠J')}. Your loser became a winner: that's the tenth trick.`,
          `הובילו את ה-${s('♥3')} ו<strong>חתכו אותו בדומם</strong> עם ה-${s('♠J')}. המפסיד שלכם הפך לזוכה: זו הלקיחה העשירית.`),
        T(['NCA', 'EC2', 'SC9', 'WC3'], `The ${s('♣A')}.`, `ה-${s('♣A')}.`),
        T(['NCK', 'ECT', 'SC7', 'WC6'], `The ${s('♣K')}.`, `ה-${s('♣K')}.`),
        T(['ND3', 'ED7', 'SD6', 'WDQ'], `Now you give up the tricks you must lose: West wins the ${s('♦Q')}.`, `עכשיו אתם מוסרים את הלקיחות שאתם חייבים להפסיד: מערב זוכה ב-${s('♦Q')}.`),
        T(['WDJ', 'ND2', 'ED9', 'SD4'], `And the ${s('♦J')}.`, `וב-${s('♦J')}.`),
        T(['WDT', 'NC4', 'ECJ', 'SS2'], `You ruff the ${s('♦10')} with your last trump.`, `אתם חותכים את ה-${s('♦10')} עם השליט האחרון שלכם.`),
        T(['SC5', 'WHJ', 'NC8', 'ECQ'], `East wins the last club. <strong>10 tricks</strong>: ${bidHtml('4S')} made, thanks to the heart ruff in dummy.`,
          `מזרח זוכה בקלאב האחרון. <strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע, בזכות חיתוך ההארט בדומם.`),
      ],
    };
  },

  // Cross ruff: 6♠ with ♠K-J-8-7 opposite ♠A-Q-10-9, dummy void in hearts and South void in
  // diamonds. Cash the ♣A-K, then ruff hearts in dummy and diamonds in hand: eight trumps, eight
  // tricks. The "what if" starts ruffing first; the defenders throw their clubs and ruff the ♣A-K.
  'crossruff': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'AQT9', H: '', D: 'A8765', C: '7654' },
        W: { S: '65', H: 'KQJT', D: 'KQJT', C: 'QJ8' },
        E: { S: '432', H: '9872', D: '9432', C: 'T9' },
        S: { S: 'KJ87', H: 'A6543', D: '', C: 'AK32' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1H', 'P', '1S', 'P', '3S', 'P', '6S', 'P', 'P', 'P'], contract: '6S',
      count: { seats: ['N', 'S'], suit: 'S', label: L('Your trumps left', 'השליטים שנשארו לכם') },
      intro: L(`You are South, declarer in ${bidHtml('6S')}: you need <strong>12 tricks</strong>. Your side winners are the ${s('♥A')}, ${s('♦A')} and ${s('♣A-K')}: only <strong>4</strong>. If you draw trumps first, three rounds leave one trump in each hand for a single ruff: your trumps make just <strong>five</strong> tricks, 9 in all. But dummy has no hearts and you have no diamonds: ruff hearts in dummy and diamonds in your hand, and <strong>each of your eight trumps wins a trick on its own</strong>: 4&nbsp;+&nbsp;8&nbsp;=&nbsp;12. And before you start, <strong>cash the ${s('♣A-K')}</strong>.`,
        `אתם בדרום, הכרוז ב-${bidHtml('6S')}: אתם צריכים <strong>12 לקיחות</strong>. הזוכים שלכם בסדרות הצד הם ${s('♥A')}, ${s('♦A')} ו-${s('♣A-K')}: רק <strong>4</strong>. אם תוציאו שליטים קודם, שלושה סיבובים משאירים שליט אחד בכל יד לחיתוך אחד: השליטים שלכם יזכו רק ב<strong>חמש</strong> לקיחות, 9 בסך הכול. אבל לדומם אין הארט ולכם אין דיאמונד: חתכו הארט בדומם ודיאמונד ביד שלכם, ו<strong>כל אחד משמונת השליטים שלכם זוכה בלקיחה משלו</strong>: ${ltr('4&nbsp;+&nbsp;8&nbsp;=&nbsp;12')}. ולפני שמתחילים, <strong>ממשו את ${s('♣A-K')}</strong>.`),
      legend: [['sure', 'A', L('side winner', 'זוכה בסדרת צד')], ['potential', '5', L('a loser to ruff in the other hand', 'מפסיד לחיתוך ביד השנייה')], ['danger', '6', L("defenders' trump", 'שליט של המגינים')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && suit === 'H') || (seat === 'N' && suit === 'D')) return r === 'A' ? 'sure' : 'potential';
        if (seat === 'S' && suit === 'C' && 'AK'.includes(r)) return 'sure';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you start ruffing before cashing the clubs.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מתחילים לחתוך לפני שמממשים את הקלאבים.`),
      tricks: [
        T(['WDK', 'NDA', 'ED2', 'SC2'], `West leads the ${s('♦K')}. Dummy wins the ${s('♦A')}, and you throw a small club.`, `מערב מוביל את ה-${s('♦K')}. הדומם זוכה ב-${s('♦A')}, ואתם משליכים קלאב קטן.`),
        T(['NC4', 'EC9', 'SCA', 'WC8'], `<strong>Cash your side winners first.</strong> A club to the ${s('♣A')}...`, `<strong>ממשו קודם את הזוכים בסדרות הצד.</strong> קלאב ל-${s('♣A')}...`),
        T(['SCK', 'WCJ', 'NC5', 'ECT'], `...and the ${s('♣K')}, while both defenders still have clubs.`, `...וה-${s('♣K')}, כל עוד לשני המגינים יש קלאבים.`),
        T(['SHA', 'WHT', 'NC6', 'EH2'], `The ${s('♥A')}: the fourth side winner. Dummy has no hearts and throws a club.`, `ה-${s('♥A')}: הזוכה הרביעי בסדרות הצד. לדומם אין הארט והוא משליך קלאב.`),
        T(['SH3', 'WHJ', 'NS9', 'EH7'], `Now the cross ruff: a heart, <strong>ruffed in dummy</strong>.`, `עכשיו החיתוך הצולב: הארט, <strong>נחתך בדומם</strong>.`),
        T(['ND5', 'ED3', 'SS7', 'WDT'], `A diamond, <strong>ruffed in your hand</strong>.`, `דיאמונד, <strong>נחתך ביד שלכם</strong>.`),
        T(['SH4', 'WHQ', 'NST', 'EH8'], `A heart, ruffed in dummy.`, `הארט, נחתך בדומם.`),
        T(['ND6', 'ED4', 'SS8', 'WDJ'], `A diamond, ruffed in your hand.`, `דיאמונד, נחתך ביד שלכם.`),
        T(['SH5', 'WHK', 'NSQ', 'EH9'], `A heart, ruffed in dummy.`, `הארט, נחתך בדומם.`),
        T(['ND7', 'ED9', 'SSJ', 'WDQ'], `A diamond, ruffed in your hand. The defenders have no hearts or diamonds left.`, `דיאמונד, נחתך ביד שלכם. למגינים לא נשארו הארט ודיאמונד.`),
        T(['SH6', 'WS5', 'NSA', 'ES2'], `Your last heart. West ruffs with the ${s('♠5')}, but dummy <strong>ruffs higher</strong>: all your trumps are higher than theirs.`,
          `ההארט האחרון שלכם. מערב חותך עם ה-${s('♠5')}, אבל הדומם <strong>חותך גבוה יותר</strong>: כל השליטים שלכם גבוהים משלהם.`),
        T(['ND8', 'ES3', 'SSK', 'WS6'], `Dummy's last diamond: East ruffs, and you ruff higher with the ${s('♠K')}. That's <strong>12 tricks</strong>: four side winners and eight trumps, each winning on its own.`,
          `הדיאמונד האחרון של הדומם: מזרח חותך, ואתם חותכים גבוה יותר עם ה-${s('♠K')}. אלה <strong>12 לקיחות</strong>: ארבעה זוכים בסדרות הצד ושמונה שליטים, כל אחד זוכה בנפרד.`),
        T(['SC3', 'WCQ', 'NC7', 'ES4'], `The last trick goes to the defenders. ${bidHtml('6S')} made.`, `הלקיחה האחרונה הולכת למגינים. ${bidHtml('6S')} בוצע.`),
      ],
      alt: {
        button: L('What if you start ruffing first?', 'ומה אם מתחילים לחתוך קודם?'),
        startNote: L(`This time you start the cross ruff at once, and leave the ${s('♣A-K')} for the end. Press <strong>Next card</strong>.`, `הפעם אתם מתחילים מיד בחיתוך הצולב, ומשאירים את ${s('♣A-K')} לסוף. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WDK', 'NDA', 'ED2', 'SC2'], `Dummy wins the ${s('♦A')}.`, `הדומם זוכה ב-${s('♦A')}.`),
          T(['ND5', 'ED3', 'SS7', 'WDT'], `A diamond ruffed in your hand.`, `דיאמונד נחתך ביד שלכם.`),
          T(['SHA', 'WHT', 'NC4', 'EH2'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
          T(['SH3', 'WHJ', 'NS9', 'EH7'], `A heart ruffed in dummy.`, `הארט נחתך בדומם.`),
          T(['ND6', 'ED4', 'SS8', 'WDJ'], `A diamond ruffed in your hand.`, `דיאמונד נחתך ביד שלכם.`),
          T(['SH4', 'WHQ', 'NST', 'EH8'], `A heart ruffed in dummy.`, `הארט נחתך בדומם.`),
          T(['ND7', 'ED9', 'SSJ', 'WDQ'], `A diamond ruffed in your hand. East has no diamonds left.`, `דיאמונד נחתך ביד שלכם. למזרח לא נשארו דיאמונדים.`),
          T(['SH5', 'WHK', 'NSQ', 'EH9'], `A heart ruffed in dummy. East has no hearts left either.`, `הארט נחתך בדומם. גם הארט לא נשארו למזרח.`),
          T(['ND8', 'EC9', 'SSK', 'WC8'], `On the next diamond <strong>East throws a club</strong>, and so does West.`, `על הדיאמונד הבא <strong>מזרח משליך קלאב</strong>, וגם מערב.`),
          T(['SH6', 'WCJ', 'NSA', 'ECT'], `On your last heart, East throws the last club. Now <strong>East has no clubs, and still has trumps</strong>.`,
            `על ההארט האחרון שלכם, מזרח משליך את הקלאב האחרון. עכשיו <strong>למזרח אין קלאבים, ועדיין יש לו שליטים</strong>.`),
          T(['NC5', 'ES2', 'SC3', 'WCQ'], `Too late for the clubs: <strong>East ruffs</strong>.`, `מאוחר מדי לקלאבים: <strong>מזרח חותך</strong>.`),
          T(['ES3', 'SCA', 'WS5', 'NC6'], `East leads a trump, and you have no trumps left: you have to throw the ${s('♣A')}...`, `מזרח מוביל שליט, ולכם לא נשארו שליטים: אתם חייבים להשליך את ה-${s('♣A')}...`),
          T(['WS6', 'NC7', 'ES4', 'SCK'], `...and the ${s('♣K')} under West's last trump. Only 10 tricks: <strong>down two</strong>. Cash your side winners before the cross ruff, while the defenders still have to follow.`,
            `...וגם את ה-${s('♣K')} מתחת לשליט האחרון של מערב. רק 10 לקיחות: <strong>נפילה של שתי לקיחות</strong>. ממשו את הזוכים בסדרות הצד לפני החיתוך הצולב, כל עוד המגינים חייבים לשרת.`),
        ],
      },
    };
  },

  // Hold up: 3NT, West leads from ♠K-Q-J-10-9 and you hold ♠A-4-3 opposite ♠8-6-2. Win the third
  // spade; East, who takes the ♣A, has no spade left. The "what if" wins the first spade.
  'holdup': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '862', H: 'AQJ', D: 'K542', C: '952' },
        W: { S: 'KQJT9', H: 'T86', D: 'J87', C: '43' },
        E: { S: '75', H: '9743', D: 'QT9', C: 'A876' },
        S: { S: 'A43', H: 'K52', D: 'A63', C: 'KQJT' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1N', 'P', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { seats: ['E'], suit: 'S', label: L("East's spades left", 'ספיידים שנשארו למזרח') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. Sure tricks: the ${s('♠A')}, ${s('♥A-K-Q')} and ${s('♦A-K')}: <strong>6</strong>. Your clubs give three more once the ${s('♣A')} is gone, but you must lose the lead to it. West leads the ${s('♠K')} from a long suit: if East still has a spade to lead after winning the ${s('♣A')}, West's spades beat you.`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. לקיחות בטוחות: ה-${s('♠A')}, ${s('♥A-K-Q')} ו-${s('♦A-K')}: <strong>6</strong>. הקלאבים שלכם נותנים עוד שלוש אחרי שה-${s('♣A')} יוצא, אבל תצטרכו למסור לו את ההובלה. מערב מוביל את ה-${s('♠K')} מסדרה ארוכה: אם מזרח יוכל להוביל ספייד כשהוא זוכה ב-${s('♣A')}, הספיידים של מערב יפילו אתכם.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'K', L('a winner once the ♣A is gone', 'זוכה אחרי שה-♣A יוצא')], ['danger', 'Q', L("West's long spades", 'הספיידים הארוכים של מערב')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'H' && r === 'K') || (suit === 'D' && r === 'A')))
          || (seat === 'N' && ((suit === 'H' && 'AQ'.includes(r)) || (suit === 'D' && r === 'K')))) return 'sure';
        if (seat === 'S' && suit === 'C') return 'potential';
        if (seat === 'W' && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you win the first spade.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם זוכים בספייד הראשון.`),
      tricks: [
        T(['WSK', 'NS2', 'ES7', 'SS3'], `West leads the ${s('♠K')}. <strong>Hold up</strong>: play low and let it win.`, `מערב מוביל את ה-${s('♠K')}. <strong>השהו</strong>: שחקו נמוך ותנו לו לזכות.`),
        T(['WSQ', 'NS6', 'ES5', 'SS4'], `West continues with the ${s('♠Q')}. Hold up again: East's last spade falls.`, `מערב ממשיך עם ה-${s('♠Q')}. השהו שוב: הספייד האחרון של מזרח נופל.`),
        T(['WSJ', 'NS8', 'EH3', 'SSA'], `Win the third spade with the ${s('♠A')}. East has no spades left and throws a heart.`, `זכו בספייד השלישי עם ה-${s('♠A')}. למזרח לא נשארו ספיידים והוא משליך הארט.`),
        T(['SCK', 'WC3', 'NC2', 'ECA'], `Now develop the clubs: East wins the ${s('♣A')}...`, `עכשיו פתחו את הקלאבים: מזרח זוכה ב-${s('♣A')}...`),
        T(['EH4', 'SH2', 'WH6', 'NHQ'], `...but has <strong>no spade to lead</strong> to West's winners. East switches to a heart, and dummy wins the ${s('♥Q')}.`,
          `...אבל <strong>אין לו ספייד להוביל</strong> לזוכים של מערב. מזרח עובר להארט, והדומם זוכה ב-${s('♥Q')}.`),
        T(['NHA', 'EH9', 'SH5', 'WH8'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
        T(['NC5', 'EC6', 'SCQ', 'WC4'], `Back to your hand with a club: the ${s('♣Q')}...`, `חזרה ליד שלכם בקלאב: ה-${s('♣Q')}...`),
        T(['SCJ', 'WD7', 'NC9', 'EC7'], `...the ${s('♣J')}...`, `...ה-${s('♣J')}...`),
        T(['SCT', 'WD8', 'ND2', 'EC8'], `...and the ${s('♣10')}.`, `...וה-${s('♣10')}.`),
        T(['SHK', 'WHT', 'NHJ', 'EH7'], `The ${s('♥K')}.`, `ה-${s('♥K')}.`),
        T(['SDA', 'WDJ', 'ND4', 'ED9'], `The ${s('♦A')}...`, `ה-${s('♦A')}...`),
        T(['SD3', 'WS9', 'NDK', 'EDT'], `...and the ${s('♦K')}: <strong>9 tricks</strong>.`, `...וה-${s('♦K')}: <strong>9 לקיחות</strong>.`),
        T(['ND5', 'EDQ', 'SD6', 'WST'], `${bidHtml('3N')} made. West's last spade never won a trick: <strong>West never got the lead</strong>.`,
          `${bidHtml('3N')} בוצע. הספייד האחרון של מערב לא זכה בלקיחה: <strong>מערב לא קיבל את ההובלה</strong>.`),
      ],
      alt: {
        button: L('What if you win the first spade?', 'ומה אם זוכים בספייד הראשון?'),
        startNote: L(`This time you win the first spade with the ${s('♠A')}. Press <strong>Next card</strong>.`, `הפעם אתם זוכים בספייד הראשון עם ה-${s('♠A')}. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WSK', 'NS2', 'ES7', 'SSA'], `You win the ${s('♠A')} at once.`, `אתם זוכים מיד ב-${s('♠A')}.`),
          T(['SCK', 'WC3', 'NC2', 'ECA'], `East wins the ${s('♣A')}...`, `מזרח זוכה ב-${s('♣A')}...`),
          T(['ES5', 'SS3', 'WSQ', 'NS6'], `...and <strong>still has a spade</strong> to lead to West.`, `...ו<strong>עדיין יש לו ספייד</strong> להוביל למערב.`),
          T(['WSJ', 'NS8', 'EH3', 'SS4'], `West's spades are winners now...`, `הספיידים של מערב זוכים עכשיו...`),
          T(['WST', 'ND2', 'EH4', 'SH2'], `...one after another...`, `...אחד אחרי השני...`),
          T(['WS9', 'ND4', 'ED9', 'SD3'], `Four spades and the ${s('♣A')}: five tricks for the defenders, <strong>down one</strong>. Hold up the ${s('♠A')} until East has no spades left.`,
            `ארבעה ספיידים וה-${s('♣A')}: חמש לקיחות למגינים, <strong>נפילה של לקיחה אחת</strong>. השהו את ה-${s('♠A')} עד שלמזרח לא נשארים ספיידים.`),
        ],
      },
    };
  },

  // Ducking: 3NT with dummy's ♣A-K-6-4-2 opposite ♣7-5-3 and no other entry to dummy. Duck the
  // first club from both hands; then the ♣A-K and the 6-4 all win. The "what if" cashes the ♣A-K
  // first and strands the last two clubs.
  'duck': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'J94', H: '86', D: 'J96', C: 'AK642' },
        W: { S: 'K76', H: 'JT97', D: 'T85', C: 'QJ9' },
        E: { S: 'QT52', H: '532', D: 'KQ43', C: 'T8' },
        S: { S: 'A83', H: 'AKQ4', D: 'A72', C: '753' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1N', 'P', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { suit: 'C', label: L("Defenders' clubs left", 'קלאבים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. Sure tricks: the ${s('♠A')}, ${s('♥A-K-Q')}, ${s('♦A')} and dummy's ${s('♣A-K')}: <strong>7</strong>. Dummy's clubs can give two more: the defenders hold five, and if they split 3-2, after three rounds dummy's ${s('♣6-4')} are winners. But you must lose one club, and dummy has <strong>no other entry</strong>: lose it while you still have a club to lead to dummy.`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. לקיחות בטוחות: ה-${s('♠A')}, ${s('♥A-K-Q')}, ה-${s('♦A')} ו-${s('♣A-K')} של הדומם: <strong>7</strong>. הקלאבים של הדומם יכולים לתת עוד שתיים: למגינים יש חמישה, ואם הם מתחלקים 3-2, אחרי שלושה סיבובים ה-${s('♣6-4')} של הדומם זוכים. אבל אתם חייבים להפסיד קלאב אחד, ולדומם <strong>אין כניסה אחרת</strong>: הפסידו אותו כל עוד יש לכם קלאב להוביל לדומם.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '6', L("a winner once the defenders' clubs are gone", 'זוכה אחרי שהקלאבים של המגינים נגמרים')], ['danger', 'Q', L("defenders' club", 'קלאב של המגינים')]],
      mark: (seat, suit, r, ctx) => {
        if (seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'H' && r !== '4') || (suit === 'D' && r === 'A'))) return 'sure';
        if (seat === 'N' && suit === 'C') return 'AK'.includes(r) || ctx.left === 0 ? 'sure' : 'potential';
        if ((seat === 'W' || seat === 'E') && suit === 'C') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you cash the ${s('♣A-K')} first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מממשים קודם את ${s('♣A-K')}.`),
      tricks: [
        T(['WHJ', 'NH6', 'EH2', 'SHA'], `West leads the ${s('♥J')}, and you win the ${s('♥A')}.`, `מערב מוביל את ה-${s('♥J')}, ואתם זוכים ב-${s('♥A')}.`),
        T(['SC3', 'WC9', 'NC2', 'EC8'], `<strong>Duck a club</strong>: lead a small club, and play small from dummy too. West wins the ${s('♣9')}.`,
          `<strong>ותרו על קלאב</strong>: הובילו קלאב קטן, ושחקו קטן גם מהדומם. מערב זוכה ב-${s('♣9')}.`),
        T(['WHT', 'NH8', 'EH3', 'SHK'], `West leads another heart, and you win the ${s('♥K')}. You still have two clubs to lead to dummy.`,
          `מערב מוביל עוד הארט, ואתם זוכים ב-${s('♥K')}. עדיין יש לכם שני קלאבים להוביל לדומם.`),
        T(['SC5', 'WCJ', 'NCA', 'ECT'], `A club to the ${s('♣A')}...`, `קלאב ל-${s('♣A')}...`),
        T(['NCK', 'ES2', 'SC7', 'WCQ'], `...and the ${s('♣K')}: the defenders' last club falls. They split 3-2.`, `...וה-${s('♣K')}: הקלאב האחרון של המגינים נופל. הם התחלקו 3-2.`),
        T(['NC6', 'ES5', 'SD2', 'WD5'], `Dummy's ${s('♣6')} is a winner...`, `ה-${s('♣6')} של הדומם זוכה...`),
        T(['NC4', 'ED3', 'SD7', 'WD8'], `...and so is the ${s('♣4')}: four club tricks.`, `...וגם ה-${s('♣4')}: ארבע לקיחות קלאב.`),
        T(['NS4', 'EST', 'SSA', 'WS6'], `Back to your hand with the ${s('♠A')}.`, `חזרה ליד שלכם עם ה-${s('♠A')}.`),
        T(['SHQ', 'WH9', 'NS9', 'EH5'], `The ${s('♥Q')}...`, `ה-${s('♥Q')}...`),
        T(['SDA', 'WDT', 'ND6', 'ED4'], `...and the ${s('♦A')}: <strong>9 tricks</strong>.`, `...וה-${s('♦A')}: <strong>9 לקיחות</strong>.`),
        T(['SH4', 'WH7', 'ND9', 'EDQ'], `The rest go to the defenders.`, `את השאר לוקחים המגינים.`),
        T(['WSK', 'NSJ', 'ESQ', 'SS8'], `West's ${s('♠K')}.`, `ה-${s('♠K')} של מערב.`),
        T(['WS7', 'NDJ', 'EDK', 'SS3'], `${bidHtml('3N')} made: ducking the first club kept a club in your hand to reach dummy's winners.`,
          `${bidHtml('3N')} בוצע: הוויתור על הקלאב הראשון השאיר לכם קלאב ביד כדי להגיע לזוכים של הדומם.`),
      ],
      alt: {
        button: L('What if you cash the ♣A-K first?', 'ומה אם מממשים קודם את ♣A-K?'),
        startNote: L(`This time you cash dummy's ${s('♣A-K')} first. Press <strong>Next card</strong>.`, `הפעם אתם מממשים קודם את ${s('♣A-K')} של הדומם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WHJ', 'NH6', 'EH2', 'SHA'], `You win the ${s('♥A')}.`, `אתם זוכים ב-${s('♥A')}.`),
          T(['SC3', 'WC9', 'NCA', 'EC8'], `A club to the ${s('♣A')}...`, `קלאב ל-${s('♣A')}...`),
          T(['NCK', 'ECT', 'SC5', 'WCJ'], `...and the ${s('♣K')}.`, `...וה-${s('♣K')}.`),
          T(['NC2', 'ES2', 'SC7', 'WCQ'], `A third club: West wins the ${s('♣Q')}. Dummy's ${s('♣6-4')} are winners now...`, `קלאב שלישי: מערב זוכה ב-${s('♣Q')}. ה-${s('♣6-4')} של הדומם זוכים עכשיו...`),
          T(['WHT', 'NH8', 'EH3', 'SHK'], `...but you have no clubs left, and dummy has <strong>no other entry</strong>. You make only the ${s('♣A-K')}, ${s('♥A-K-Q')}, ${s('♠A')} and ${s('♦A')}: 7 tricks, <strong>down two</strong>. Duck the first club, while you still have clubs to lead to dummy.`,
            `...אבל לא נשארו לכם קלאבים, ולדומם <strong>אין כניסה אחרת</strong>. אתם עושים רק את ${s('♣A-K')}, ${s('♥A-K-Q')}, ה-${s('♠A')} וה-${s('♦A')}: 7 לקיחות, <strong>נפילה של שתי לקיחות</strong>. ותרו על הקלאב הראשון, כל עוד יש לכם קלאבים להוביל לדומם.`),
        ],
      },
    };
  },

  // Safety play: 4♠ with ♠A-Q-8-7-6 opposite ♠5-4-3-2 and two club losers, so four trump tricks
  // are enough. Cash the ♠A first (West's bare ♠K falls), then lead toward the Q. The "what if"
  // takes the finesse: the bare ♠K wins, and East's ♠J-10-9 take another trick.
  'safety': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '5432', H: 'KQ5', D: 'AQ4', C: '864' },
        W: { S: 'K', H: 'T98', D: 'T987', C: 'KQJ52' },
        E: { S: 'JT9', H: '7632', D: 'J63', C: 'AT9' },
        S: { S: 'AQ876', H: 'AJ4', D: 'K52', C: '73' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '3S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { suit: 'S', label: L("Defenders' trumps left", 'שליטים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You have two club losers, so you can afford only <strong>one trump loser</strong>: you need just <strong>four</strong> tricks from ${s('♠A-Q-8-7-6')} opposite ${s('♠5-4-3-2')}. The finesse (lead toward the ${s('♠Q')}) could make five, but if West has the ${s('♠K')} alone, it loses to the ${s('♠K')}, and East's ${s('♠J-10-9')} take another trick. The <strong>safety play</strong>: cash the ${s('♠A')} first, then lead toward the ${s('♠Q')}. You lose only one trump trick however the four missing trumps split, unless they are 4-0 (and then no play saves you).`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. יש לכם שני מפסידים בקלאב, ולכן אתם יכולים להרשות לעצמכם רק <strong>מפסיד אחד בשליט</strong>: אתם צריכים רק <strong>ארבע</strong> לקיחות מ-${s('♠A-Q-8-7-6')} מול ${s('♠5-4-3-2')}. העקיפה (הובלה לעבר ה-${s('♠Q')}) יכולה לתת חמש, אבל אם ה-${s('♠K')} בודד אצל מערב, ה-${s('♠Q')} מפסידה לו, וה-${s('♠J-10-9')} של מזרח לוקחים עוד לקיחה. <strong>משחק הביטחון</strong>: ממשו קודם את ה-${s('♠A')}, ואחר כך הובילו לעבר ה-${s('♠Q')}. כך אתם מפסידים רק לקיחת שליט אחת בכל חלוקה של ארבעת השליטים החסרים, חוץ מ-4-0 (ואז שום משחק לא מציל אתכם).`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['danger', 'K', L("defenders' trump", 'שליט של המגינים')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'H' && r === 'A') || (suit === 'D' && r === 'K'))) return 'sure';
        if (seat === 'N' && ((suit === 'H' && 'KQ'.includes(r)) || (suit === 'D' && r !== '4'))) return 'sure';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand with the safety play, or see what happens if you take the finesse.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד עם משחק הביטחון, או ראו מה קורה אם עוקפים.`),
      tricks: [
        T(['WCK', 'NC4', 'EC9', 'SC3'], `West leads the ${s('♣K')} and wins.`, `מערב מוביל את ה-${s('♣K')} וזוכה.`),
        T(['WCQ', 'NC6', 'ECT', 'SC7'], `West's ${s('♣Q')} wins too: that's your two club losers.`, `גם ה-${s('♣Q')} של מערב זוכה: אלה שני המפסידים שלכם בקלאב.`),
        T(['WCJ', 'NC8', 'ECA', 'SS6'], `On the third club East has to play the ${s('♣A')}, and you ruff. From now on you can lose only one trick.`,
          `על הקלאב השלישי מזרח חייב לשחק את ה-${s('♣A')}, ואתם חותכים. מעכשיו מותר לכם להפסיד רק לקיחה אחת.`),
        T(['SSA', 'WSK', 'NS2', 'ES9'], `<strong>The safety play: cash the ${s('♠A')} first.</strong> West's ${s('♠K')} was alone, and it falls.`,
          `<strong>משחק הביטחון: ממשו קודם את ה-${s('♠A')}.</strong> ה-${s('♠K')} של מערב היה בודד, והוא נופל.`),
        T(['SH4', 'WH8', 'NHQ', 'EH3'], `Cross to dummy with the ${s('♥Q')}...`, `עברו לדומם עם ה-${s('♥Q')}...`),
        T(['NS3', 'EST', 'SSQ', 'WC2'], `...and lead <strong>toward the ${s('♠Q')}</strong>. It wins.`, `...והובילו <strong>לעבר ה-${s('♠Q')}</strong>. היא זוכה.`),
        T(['SS8', 'WC5', 'NS4', 'ESJ'], `East's ${s('♠J')} is the only trump trick you lose.`, `ה-${s('♠J')} של מזרח היא לקיחת השליט היחידה שאתם מפסידים.`),
        T(['EH6', 'SHA', 'WH9', 'NH5'], `The rest are yours: the ${s('♥A')}...`, `השאר שלכם: ה-${s('♥A')}...`),
        T(['SHJ', 'WHT', 'NHK', 'EH7'], `...dummy's ${s('♥K')}...`, `...ה-${s('♥K')} של הדומם...`),
        T(['NDA', 'ED3', 'SD2', 'WD7'], `...the ${s('♦A')}...`, `...ה-${s('♦A')}...`),
        T(['NDQ', 'ED6', 'SD5', 'WD8'], `...the ${s('♦Q')}...`, `...ה-${s('♦Q')}...`),
        T(['ND4', 'EDJ', 'SDK', 'WD9'], `...the ${s('♦K')}...`, `...ה-${s('♦K')}...`),
        T(['SS7', 'WDT', 'NS5', 'EH2'], `...and a trump. <strong>10 tricks</strong>: ${bidHtml('4S')} made.`, `...ושליט. <strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע.`),
      ],
      alt: {
        button: L('What if you take the finesse?', 'ומה אם עוקפים?'),
        startNote: L(`This time you take the trump finesse. Press <strong>Next card</strong>.`, `הפעם אתם עוקפים בשליט. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WCK', 'NC4', 'EC9', 'SC3'], `West wins the ${s('♣K')}...`, `מערב זוכה ב-${s('♣K')}...`),
          T(['WCQ', 'NC6', 'ECT', 'SC7'], `...and the ${s('♣Q')}.`, `...וב-${s('♣Q')}.`),
          T(['WCJ', 'NC8', 'ECA', 'SS6'], `You ruff the third club.`, `אתם חותכים את הקלאב השלישי.`),
          T(['SH4', 'WH8', 'NHQ', 'EH3'], `Cross to dummy with the ${s('♥Q')}...`, `עברו לדומם עם ה-${s('♥Q')}...`),
          T(['NS2', 'ES9', 'SSQ', 'WSK'], `...and finesse the ${s('♠Q')}. West wins with the bare ${s('♠K')}.`, `...ועקפו עם ה-${s('♠Q')}. מערב זוכה עם ה-${s('♠K')} הבודד.`),
          T(['WH9', 'NH5', 'EH6', 'SHA'], `West exits with a heart.`, `מערב יוצא בהארט.`),
          T(['SSA', 'WC2', 'NS3', 'EST'], `The ${s('♠A')}: West has no trumps left...`, `ה-${s('♠A')}: למערב לא נשארו שליטים...`),
          T(['SS8', 'WC5', 'NS4', 'ESJ'], `...and East's ${s('♠J')} wins as well. Two clubs and two trumps: <strong>down one</strong>. You needed only four trump tricks, and the safety play makes sure of them.`,
            `...וגם ה-${s('♠J')} של מזרח זוכה. שני קלאבים ושני שליטים: <strong>נפילה של לקיחה אחת</strong>. הייתם צריכים רק ארבע לקיחות בשליט, ומשחק הביטחון מבטיח אותן.`),
        ],
      },
    };
  },

  // Elimination and endplay: 4♠ with ♠A-K-8-7-6-5 opposite ♠J-4-3-2 and West's ♠Q-10-9 (3-0).
  // West cashes the ♣A-K and you ruff the ♣J; after the ♠A-K and the ♥A-K-Q, a trump throws West in:
  // a diamond into your ♦A-Q, or the last heart, a ruff-sluff (the "what if").
  'reversal': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'KQJ', H: 'A432', D: '432', C: 'KQ3' },
        W: { S: 'T9', H: 'KQJT', D: 'QJT', C: 'JT98' },
        E: { S: '432', H: '9875', D: '9876', C: '76' },
        S: { S: 'A8765', H: '6', D: 'AK5', C: 'A542' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2C', 'P', '3C', 'P', '3S', 'P', '4N', 'P', '5S', 'P', '6S', 'P', 'P', 'P'], contract: '6S',
      count: { suit: 'S', label: L("Defenders' trumps left", 'שליטים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('6S')}: you need <strong>12 tricks</strong>. Count winners the usual way, from your hand: five trumps, the ${s('♥A')}, ${s('♦A-K')} and ${s('♣A-K-Q')}: <strong>11</strong>. Dummy can't ruff anything, because it has no short suit. But <em>you</em> have a singleton heart, and dummy has four. Ruff three hearts in your hand, and draw trumps with dummy's ${s('♠K-Q-J')}: that makes <strong>six</strong> trump tricks instead of five. This is a <strong>dummy reversal</strong>.`,
        `אתם בדרום, הכרוז ב-${bidHtml('6S')}: אתם צריכים <strong>12 לקיחות</strong>. ספרו זוכים כרגיל, מהיד שלכם: חמישה שליטים, ה-${s('♥A')}, ${s('♦A-K')} ו-${s('♣A-K-Q')}: <strong>11</strong>. הדומם לא יכול לחתוך כלום, כי אין לו סדרה קצרה. אבל ל<em>כם</em> יש הארט בודד, ולדומם ארבעה. חתכו שלושה הארט ביד שלכם, והוציאו שליטים עם ה-${s('♠K-Q-J')} של הדומם: כך יש <strong>שש</strong> לקיחות בשליט במקום חמש. זה <strong>היפוך דומם</strong>.`),
      legend: [['potential', '3', L('a heart to ruff in your hand', 'הארט לחיתוך ביד שלכם')], ['entry', 'K', L("dummy's trumps: entries, and they draw trumps", 'השליטים של הדומם: כניסות, והם גם מוציאים שליטים')], ['danger', 'T', L("defenders' trumps", 'שליטים של המגינים')]],
      mark: (seat, suit, r) => {
        if (seat === 'N' && suit === 'H' && r !== 'A') return 'potential';
        if (seat === 'N' && suit === 'S') return 'entry';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the dummy reversal, or see what happens if you draw trumps first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היפוך הדומם, או ראו מה קורה אם מוציאים שליטים קודם.`),
      tricks: [
        T(['WHK', 'NHA', 'EH5', 'SH6'], `West leads the ${s('♥K')}, and dummy's ${s('♥A')} wins.`, `מערב מוביל את ה-${s('♥K')}, וה-${s('♥A')} של הדומם זוכה.`),
        T(['NH2', 'EH7', 'SS8', 'WHT'], `<strong>Ruff a heart in your hand.</strong>`, `<strong>חתכו הארט ביד שלכם.</strong>`),
        T(['SS5', 'WS9', 'NSK', 'ES2'], `Lead a trump to dummy's ${s('♠K')}. Dummy's trumps are your entries.`, `הובילו שליט ל-${s('♠K')} של הדומם. השליטים של הדומם הם הכניסות שלכם.`),
        T(['NH3', 'EH8', 'SS7', 'WHJ'], `Ruff another heart.`, `חתכו עוד הארט.`),
        T(['SS6', 'WST', 'NSQ', 'ES3'], `A trump to the ${s('♠Q')}. West has no trumps left, and East has one.`, `שליט ל-${s('♠Q')}. למערב לא נשארו שליטים, ולמזרח נשאר אחד.`),
        T(['NH4', 'EH9', 'SSA', 'WHQ'], `Ruff dummy's last heart with the ${s('♠A')}. That's three ruffs in your hand, and you have no trumps left.`, `חתכו את ההארט האחרון של הדומם עם ה-${s('♠A')}. אלה שלושה חיתוכים ביד שלכם, ולא נשארו לכם שליטים.`),
        T(['SC2', 'WC8', 'NCK', 'EC6'], `A club to dummy's ${s('♣K')}...`, `קלאב ל-${s('♣K')} של הדומם...`),
        T(['NSJ', 'ES4', 'SC4', 'WC9'], `...and dummy's ${s('♠J')} draws East's last trump. You throw your fourth club on it.`, `...וה-${s('♠J')} של הדומם מוציא את השליט האחרון של מזרח. אתם משליכים עליו את הקלאב הרביעי שלכם.`),
        T(['NC3', 'EC7', 'SCA', 'WCT'], `Now cash the clubs: the ${s('♣A')}...`, `עכשיו ממשו את הקלאבים: ה-${s('♣A')}...`),
        T(['SC5', 'WCJ', 'NCQ', 'ED6'], `...and the ${s('♣Q')}...`, `...וה-${s('♣Q')}...`),
        T(['ND2', 'ED7', 'SDK', 'WDT'], `...then the diamonds: the ${s('♦K')}...`, `...ואחר כך הדיאמונד: ה-${s('♦K')}...`),
        T(['SDA', 'WDJ', 'ND3', 'ED8'], `...and the ${s('♦A')}.`, `...וה-${s('♦A')}.`),
        T(['SD5', 'WDQ', 'ND4', 'ED9'], `Only the last diamond is lost: <strong>12 tricks</strong>, ${bidHtml('6S')} made. Your hand ruffed three hearts, and dummy's three trumps drew the defenders' trumps: six trump tricks.`,
          `רק הדיאמונד האחרון הולך: <strong>12 לקיחות</strong>, ${bidHtml('6S')} בוצע. היד שלכם חתכה שלושה הארט, ושלושת השליטים של הדומם הוציאו את השליטים של המגינים: שש לקיחות בשליט.`),
      ],
      alt: {
        button: L('What if you draw trumps first?', 'ומה אם מוציאים שליטים קודם?'),
        startNote: L(`This time you draw trumps first. Press <strong>Next card</strong>.`, `הפעם אתם מוציאים שליטים קודם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WHK', 'NHA', 'EH5', 'SH6'], `Dummy's ${s('♥A')} wins.`, `ה-${s('♥A')} של הדומם זוכה.`),
          T(['NSK', 'ES2', 'SS5', 'WS9'], `You draw trumps: the ${s('♠K')}...`, `אתם מוציאים שליטים: ה-${s('♠K')}...`),
          T(['NSQ', 'ES3', 'SS6', 'WST'], `...the ${s('♠Q')}...`, `...ה-${s('♠Q')}...`),
          T(['NSJ', 'ES4', 'SS7', 'WDT'], `...and the ${s('♠J')}. Trumps are drawn, but dummy's trumps are gone, and so are your entries to dummy. Now you can take only five trump tricks (these three and your ${s('♠A-8')}), the ${s('♥A')}, ${s('♦A-K')} and ${s('♣A-K-Q')}: <strong>11 tricks, down one</strong>. You lose a diamond and a club.`,
            `...וה-${s('♠J')}. השליטים יצאו, אבל השליטים של הדומם נגמרו, ואיתם הכניסות שלכם לדומם. עכשיו אתם יכולים לקחת רק חמש לקיחות בשליט (שלוש אלה וה-${s('♠A-8')} שלכם), ה-${s('♥A')}, ${s('♦A-K')} ו-${s('♣A-K-Q')}: <strong>11 לקיחות, נפילה של לקיחה אחת</strong>. אתם מפסידים דיאמונד וקלאב.`),
        ],
      },
    };
  },
  'danger': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '94', H: 'A432', D: 'AKT95', C: '32' },
        W: { S: 'KQJT8', H: '98', D: 'Q87', C: '976' },
        E: { S: '652', H: 'QJT7', D: 'J2', C: 'QJT8' },
        S: { S: 'A73', H: 'K65', D: '643', C: 'AK54' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1C', 'P', '1D', 'P', '1N', 'P', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { seats: ['E'], suit: 'S', label: L("East's spades left", 'ספיידים שנשארו למזרח') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. You have the ${s('♠A')}, ${s('♥A-K')} and ${s('♣A-K')}: <strong>5</strong>. The diamonds can give four more, but you will probably lose one diamond trick on the way. West leads the ${s('♠K')} from a long suit. Hold up the ${s('♠A')} until the third round, and then East has no spades left. Now West is the <strong>danger hand</strong>: if West gets in, the spades beat you. East is the <strong>safe hand</strong>. So play the diamonds so that, if you lose a trick, you lose it to <strong>East</strong>.`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. יש לכם את ה-${s('♠A')}, ${s('♥A-K')} ו-${s('♣A-K')}: <strong>5</strong>. הדיאמונד יכולים לתת עוד ארבע, אבל כנראה תפסידו בדרך לקיחה אחת בדיאמונד. מערב מוביל את ה-${s('♠K')} מסדרה ארוכה. השהו את ה-${s('♠A')} עד הסיבוב השלישי, ואז למזרח לא נשארים ספיידים. עכשיו מערב הוא <strong>היד המסוכנת</strong>: אם מערב יקבל את ההובלה, הספיידים יפילו אתכם. מזרח הוא <strong>היד הבטוחה</strong>. לכן שחקו את הדיאמונד כך שאם תפסידו לקיחה, תפסידו אותה ל<strong>מזרח</strong>.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'K', L('diamond tricks', 'לקיחות בדיאמונד')], ['danger', 'Q', L("West's long spades", 'הספיידים הארוכים של מערב')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'H' && r === 'K') || (suit === 'C' && 'AK'.includes(r))))
          || (seat === 'N' && suit === 'H' && r === 'A')) return 'sure';
        if (seat === 'N' && suit === 'D') return 'potential';
        if (seat === 'W' && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you cash the ${s('♦A-K')} first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מממשים קודם את ה-${s('♦A-K')}.`),
      tricks: [
        T(['WSK', 'NS4', 'ES2', 'SS3'], `West leads the ${s('♠K')}. <strong>Hold up</strong>: play low.`, `מערב מוביל את ה-${s('♠K')}. <strong>השהו</strong>: שחקו נמוך.`),
        T(['WSQ', 'NS9', 'ES5', 'SS7'], `Hold up again.`, `השהו שוב.`),
        T(['WSJ', 'NC2', 'ES6', 'SSA'], `Win the third spade. East has no spades left.`, `זכו בספייד השלישי. למזרח לא נשארו ספיידים.`),
        T(['SD3', 'WD7', 'NDT', 'EDJ'], `Lead a diamond toward dummy and, when West plays low, <strong>finesse the ${s('♦10')}</strong>. East wins the ${s('♦J')}, but East is the safe hand: no spade to lead.`,
          `הובילו דיאמונד לעבר הדומם, וכשמערב משחק נמוך, <strong>עקפו עם ה-${s('♦10')}</strong>. מזרח זוכה ב-${s('♦J')}, אבל מזרח הוא היד הבטוחה: אין לו ספייד להוביל.`),
        T(['EHQ', 'SHK', 'WH8', 'NH2'], `East switches to a heart, and you win the ${s('♥K')}.`, `מזרח עובר להארט, ואתם זוכים ב-${s('♥K')}.`),
        T(['SD4', 'WD8', 'NDA', 'ED2'], `Now the diamonds: the ${s('♦A')}...`, `עכשיו הדיאמונד: ה-${s('♦A')}...`),
        T(['NDK', 'EC8', 'SD6', 'WDQ'], `...the ${s('♦K')}, and West's ${s('♦Q')} falls...`, `...ה-${s('♦K')}, וה-${s('♦Q')} של מערב נופלת...`),
        T(['ND9', 'EH7', 'SH5', 'WH9'], `...so dummy's last two diamonds are winners.`, `...ולכן שני הדיאמונד האחרונים של הדומם זוכים.`),
        T(['ND5', 'ECT', 'SH6', 'WS8'], `The ${s('♦5')}.`, `ה-${s('♦5')}.`),
        T(['NHA', 'EHT', 'SC4', 'WST'], `The ${s('♥A')}...`, `ה-${s('♥A')}...`),
        T(['NC3', 'ECJ', 'SCK', 'WC6'], `...your ${s('♣K')}...`, `...ה-${s('♣K')} שלכם...`),
        T(['SCA', 'WC7', 'NH3', 'ECQ'], `...and the ${s('♣A')}.`, `...וה-${s('♣A')}.`),
        T(['SC5', 'WC9', 'NH4', 'EHJ'], `The last trick goes to the defenders. <strong>9 tricks</strong>: ${bidHtml('3N')} made. You lost a diamond trick, but to the safe hand.`,
          `הלקיחה האחרונה הולכת למגינים. <strong>9 לקיחות</strong>: ${bidHtml('3N')} בוצע. הפסדתם לקיחה בדיאמונד, אבל ליד הבטוחה.`),
      ],
      alt: {
        button: L(`What if you cash the ♦A-K first?`, `ומה אם מממשים קודם את ה-♦A-K?`),
        startNote: L(`This time you cash the ${s('♦A-K')} and then give up a diamond. Press <strong>Next card</strong>.`, `הפעם אתם מממשים את ה-${s('♦A-K')} ואז מוסרים דיאמונד. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WSK', 'NS4', 'ES2', 'SS3'], `You hold up...`, `אתם משהים...`),
          T(['WSQ', 'NS9', 'ES5', 'SS7'], `...twice...`, `...פעמיים...`),
          T(['WSJ', 'NC2', 'ES6', 'SSA'], `...and win the third spade.`, `...וזוכים בספייד השלישי.`),
          T(['SD3', 'WD7', 'NDA', 'ED2'], `The ${s('♦A')}...`, `ה-${s('♦A')}...`),
          T(['NDK', 'EDJ', 'SD4', 'WD8'], `...and the ${s('♦K')}. East's ${s('♦J')} falls, but West still has the ${s('♦Q')}.`, `...וה-${s('♦K')}. ה-${s('♦J')} של מזרח נופל, אבל למערב עוד יש את ה-${s('♦Q')}.`),
          T(['ND5', 'EH7', 'SD6', 'WDQ'], `Another diamond, and West wins the ${s('♦Q')}: the danger hand is on lead.`, `עוד דיאמונד, ומערב זוכה ב-${s('♦Q')}: היד המסוכנת בהובלה.`),
          T(['WST', 'NC3', 'EC8', 'SC4'], `West cashes the ${s('♠10')}...`, `מערב מממש את ה-${s('♠10')}...`),
          T(['WS8', 'NH2', 'ECT', 'SH5'], `...and the ${s('♠8')}. Four spades and a diamond: <strong>down one</strong>. Losing the diamond to East was safe; losing it to West is not.`,
            `...ואת ה-${s('♠8')}. ארבעה ספיידים ודיאמונד: <strong>נפילה של לקיחה אחת</strong>. להפסיד את הדיאמונד למזרח היה בטוח; להפסיד אותו למערב לא.`),
        ],
      },
    };
  },
  'trumps': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '432', H: 'A765', D: '543', C: 'K54' },
        W: { S: 'JT98', H: 'KQJT9', D: 'A9', C: 'QJ' },
        E: { S: '7', H: '843', D: '8762', C: 'T9876' },
        S: { S: 'AKQ65', H: '2', D: 'KQJT', C: 'A32' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { suit: 'S', label: L("Defenders' trumps left", 'שליטים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You must lose the ${s('♦A')}. The plan is to draw trumps and knock out the ${s('♦A')}. But here West has four trumps and a long heart suit, and you have a singleton heart. If you use all your trumps to draw West's, West wins the ${s('♦A')} and cashes hearts, and you have no trump left to stop them. Keep <strong>trump control</strong>: when only West's master trump is left, <strong>stop drawing trumps</strong> and play diamonds. West can take the master trump whenever they like, but you keep a trump to ruff the hearts.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. אתם חייבים להפסיד את ה-${s('♦A')}. התוכנית היא להוציא שליטים ולהוציא את ה-${s('♦A')}. אבל כאן למערב יש ארבעה שליטים וסדרת הארט ארוכה, ולכם יש הארט בודד. אם תשתמשו בכל השליטים שלכם כדי להוציא את השליטים של מערב, מערב יזכה ב-${s('♦A')} ויממש הארט, ולא יישאר לכם שליט לעצור אותו. שמרו על <strong>שליטה בשליטים</strong>: כשלמערב נשאר רק השליט הגבוה, <strong>הפסיקו להוציא שליטים</strong> ושחקו דיאמונד. מערב יכול לקחת את השליט הגבוה מתי שירצה, אבל לכם נשאר שליט לחתוך את ההארט.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'K', L('a winner once the ♦A is gone', 'זוכה אחרי שה-♦A יוצא')], ['danger', 'J', L("West's trumps", 'השליטים של מערב')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && ((suit === 'S' && 'AKQ'.includes(r)) || (suit === 'C' && r === 'A')))
          || (seat === 'N' && ((suit === 'H' && r === 'A') || (suit === 'C' && r === 'K')))) return 'sure';
        if (seat === 'S' && suit === 'D') return 'potential';
        if (seat === 'W' && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you draw all the trumps.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מוציאים את כל השליטים.`),
      tricks: [
        T(['WHK', 'NHA', 'EH3', 'SH2'], `West leads the ${s('♥K')}, and dummy's ${s('♥A')} wins.`, `מערב מוביל את ה-${s('♥K')}, וה-${s('♥A')} של הדומם זוכה.`),
        T(['NS2', 'ES7', 'SSA', 'WS8'], `Draw trumps: the ${s('♠A')}...`, `הוציאו שליטים: ה-${s('♠A')}...`),
        T(['SSK', 'WS9', 'NS3', 'ED2'], `...the ${s('♠K')}, and East shows out: West started with four trumps.`, `...ה-${s('♠K')}, ולמזרח אין שליט: למערב היו ארבעה שליטים.`),
        T(['SSQ', 'WST', 'NS4', 'EC6'], `...and the ${s('♠Q')}. Now only West's ${s('♠J')} is left, and it is the master trump. <strong>Stop here.</strong>`, `...וה-${s('♠Q')}. עכשיו נשאר רק ה-${s('♠J')} של מערב, והוא השליט הגבוה. <strong>עצרו כאן.</strong>`),
        T(['SDT', 'WDA', 'ND3', 'ED6'], `Knock out the ${s('♦A')}.`, `הוציאו את ה-${s('♦A')}.`),
        T(['WHQ', 'NH5', 'EH4', 'SS5'], `West leads a heart to make you ruff. You ruff, and you still have a trump.`, `מערב מוביל הארט כדי לאלץ אתכם לחתוך. אתם חותכים, ועוד נשאר לכם שליט.`),
        T(['SDK', 'WD9', 'ND4', 'ED7'], `Your diamonds are winners now: the ${s('♦K')}...`, `עכשיו הדיאמונד שלכם זוכים: ה-${s('♦K')}...`),
        T(['SDQ', 'WSJ', 'ND5', 'ED8'], `...and West ruffs the ${s('♦Q')} with the master trump. That's the defenders' second trick.`, `...ומערב חותך את ה-${s('♦Q')} עם השליט הגבוה. זו הלקיחה השנייה של המגינים.`),
        T(['WHJ', 'NH6', 'EH8', 'SS6'], `Another heart: you ruff with your last trump.`, `עוד הארט: אתם חותכים עם השליט האחרון שלכם.`),
        T(['SDJ', 'WHT', 'NC5', 'EC7'], `The ${s('♦J')}...`, `ה-${s('♦J')}...`),
        T(['SCA', 'WCJ', 'NC4', 'EC8'], `...the ${s('♣A')}...`, `...ה-${s('♣A')}...`),
        T(['SC2', 'WCQ', 'NCK', 'EC9'], `...and dummy's ${s('♣K')}.`, `...וה-${s('♣K')} של הדומם.`),
        T(['NH7', 'ECT', 'SC3', 'WH9'], `West takes the last trick with a heart. <strong>10 tricks</strong>: ${bidHtml('4S')} made. You lost the ${s('♦A')}, the ${s('♠J')} and one heart.`,
          `מערב לוקח את הלקיחה האחרונה בהארט. <strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. הפסדתם את ה-${s('♦A')}, את ה-${s('♠J')} והארט אחד.`),
      ],
      alt: {
        button: L('What if you draw all the trumps?', 'ומה אם מוציאים את כל השליטים?'),
        startNote: L(`This time you draw West's last trump too. Press <strong>Next card</strong>.`, `הפעם אתם מוציאים גם את השליט האחרון של מערב. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WHK', 'NHA', 'EH3', 'SH2'], `Dummy's ${s('♥A')} wins.`, `ה-${s('♥A')} של הדומם זוכה.`),
          T(['NS2', 'ES7', 'SSA', 'WS8'], `The ${s('♠A')}...`, `ה-${s('♠A')}...`),
          T(['SSK', 'WS9', 'NS3', 'ED2'], `...the ${s('♠K')}...`, `...ה-${s('♠K')}...`),
          T(['SSQ', 'WST', 'NS4', 'EC6'], `...the ${s('♠Q')}...`, `...ה-${s('♠Q')}...`),
          T(['SS6', 'WSJ', 'ND3', 'EH4'], `...and you lead the ${s('♠6')} to draw West's last trump. West wins the ${s('♠J')}...`, `...ואתם מובילים את ה-${s('♠6')} כדי להוציא את השליט האחרון של מערב. מערב זוכה ב-${s('♠J')}...`),
          T(['WHQ', 'NH5', 'EH8', 'SS5'], `...and leads a heart. You ruff with your last trump.`, `...ומוביל הארט. אתם חותכים עם השליט האחרון שלכם.`),
          T(['SDT', 'WDA', 'ND4', 'ED6'], `Now you knock out the ${s('♦A')}...`, `עכשיו אתם מוציאים את ה-${s('♦A')}...`),
          T(['WHJ', 'NH6', 'ED7', 'SC2'], `...but West cashes the hearts, and you have no trump left.`, `...אבל מערב מממש את ההארט, ולא נשאר לכם שליט.`),
          T(['WHT', 'NH7', 'ED8', 'SC3'], `Another heart...`, `עוד הארט...`),
          T(['WH9', 'NC4', 'EC7', 'SDJ'], `...and another. <strong>Down two</strong>: you lost the ${s('♠J')}, the ${s('♦A')} and three hearts. Stop drawing trumps when only the master trump is left.`,
            `...ועוד אחד. <strong>נפילה של שתי לקיחות</strong>: הפסדתם את ה-${s('♠J')}, את ה-${s('♦A')} ושלושה הארט. הפסיקו להוציא שליטים כשנשאר רק השליט הגבוה.`),
        ],
      },
    };
  },
  'timing': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '65', H: '9764', D: 'KQJT5', C: '32' },
        W: { S: 'JT9872', H: '53', D: 'A987', C: '4' },
        E: { S: 'Q3', H: 'KQ82', D: '6', C: 'A98765' },
        S: { S: 'AK4', H: 'AJT', D: '432', C: 'KQJT' },
      },
      names: SEAT_LABELS(),
      dealer: 1, auction: ['1C', '1N', '2S', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { seats: ['E'], suit: 'S', label: L("East's spades left", 'ספיידים שנשארו למזרח') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. East opened ${bidHtml('1C')}, you overcalled ${bidHtml('1N')}, and West bid ${bidHtml('2S')}. West leads the ${s('♠J')}, and you have two spade stoppers. You need tricks from both minors, so you must give up the lead to the ${s('♦A')} and to the ${s('♣A')}. <strong>The bidding tells you where they are</strong>: you hold the ${s('♣K-Q-J-10')}, so East's clubs must be headed by the ${s('♣A')}. Then the ${s('♦A')}, if West has it, is the only entry to West's spades. Knock out the ${s('♦A')} <strong>first</strong>, while you still have a spade stopper. (If East has both aces, the order doesn't matter: East will have no spades left.)`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. מזרח פתח ${bidHtml('1C')}, אתם התערבתם ${bidHtml('1N')}, ומערב הכריז ${bidHtml('2S')}. מערב מוביל את ה-${s('♠J')}, ויש לכם שני עוצרים בספייד. אתם צריכים לקיחות משתי הסדרות המינוריות, ולכן אתם חייבים למסור את ההובלה ל-${s('♦A')} ול-${s('♣A')}. <strong>המכרז מגלה לכם איפה הם</strong>: ה-${s('♣K-Q-J-10')} אצלכם, ולכן הקלאבים של מזרח חייבים להיות בראשות ה-${s('♣A')}. אז ה-${s('♦A')}, אם הוא אצל מערב, הוא הכניסה היחידה לספיידים של מערב. הוציאו את ה-${s('♦A')} <strong>קודם</strong>, כל עוד יש לכם עוצר בספייד. (אם שני האסים אצל מזרח, הסדר לא משנה: לא יישארו לו ספיידים.)`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'K', L('a winner once the ace is gone', 'זוכה אחרי שהאס יוצא')], ['danger', 'J', L("West's long spades", 'הספיידים הארוכים של מערב')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && ((suit === 'S' && r !== '4') || (suit === 'H' && r === 'A'))) return 'sure';
        if ((seat === 'N' && suit === 'D' && r !== '5') || (seat === 'S' && suit === 'C')) return 'potential';
        if (seat === 'W' && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you knock out the ${s('♣A')} first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מוציאים קודם את ה-${s('♣A')}.`),
      tricks: [
        T(['WSJ', 'NS5', 'ESQ', 'SSA'], `West leads the ${s('♠J')}, East plays the ${s('♠Q')}, and you win the ${s('♠A')}. One spade stopper is left.`, `מערב מוביל את ה-${s('♠J')}, מזרח משחק את ה-${s('♠Q')}, ואתם זוכים ב-${s('♠A')}. נשאר לכם עוצר אחד בספייד.`),
        T(['SD2', 'WD7', 'NDK', 'ED6'], `<strong>Diamonds first.</strong> West ducks...`, `<strong>קודם דיאמונד.</strong> מערב מוותר...`),
        T(['NDQ', 'EH2', 'SD3', 'WD8'], `...and ducks again...`, `...ומוותר שוב...`),
        T(['NDJ', 'EC5', 'SD4', 'WDA'], `...and wins the third diamond with the ${s('♦A')}.`, `...וזוכה בדיאמונד השלישי עם ה-${s('♦A')}.`),
        T(['WS7', 'NS6', 'ES3', 'SSK'], `West leads another spade, and you win the ${s('♠K')}. West's spades are set up, but West has no entry left, and East has no spades.`, `מערב מוביל עוד ספייד, ואתם זוכים ב-${s('♠K')}. הספיידים של מערב פתוחים, אבל לא נשארה למערב כניסה, ולמזרח אין ספיידים.`),
        T(['SCT', 'WC4', 'NC2', 'ECA'], `Now knock out the ${s('♣A')}. East wins it, as the bidding told you.`, `עכשיו הוציאו את ה-${s('♣A')}. מזרח זוכה בו, כמו שהמכרז גילה לכם.`),
        T(['EHQ', 'SHA', 'WH3', 'NH4'], `East has no spade to lead, and switches to a heart. You win the ${s('♥A')}.`, `למזרח אין ספייד להוביל, והוא עובר להארט. אתם זוכים ב-${s('♥A')}.`),
        T(['SHT', 'WH5', 'NH6', 'EHK'], `Give up a heart to East's ${s('♥K')}...`, `מסרו הארט ל-${s('♥K')} של מזרח...`),
        T(['EH8', 'SHJ', 'WS2', 'NH7'], `...and your ${s('♥J')} is a winner.`, `...וה-${s('♥J')} שלכם זוכה.`),
        T(['SCJ', 'WS8', 'NC3', 'EC6'], `Cash the clubs...`, `ממשו את הקלאבים...`),
        T(['SCQ', 'WD9', 'ND5', 'EC7'], `...`, `...`),
        T(['SCK', 'WS9', 'NH9', 'EC8'], `...`, `...`),
        T(['SS4', 'WST', 'NDT', 'EC9'], `West takes one spade at the end. <strong>9 tricks</strong>: ${bidHtml('3N')} made. You gave West the lead while you still had a spade stopper, and East got in only when East had no spades left.`,
          `מערב לוקח ספייד אחד בסוף. <strong>9 לקיחות</strong>: ${bidHtml('3N')} בוצע. נתתם למערב את ההובלה כשעוד היה לכם עוצר בספייד, ומזרח קיבל את ההובלה רק כשלא נשארו לו ספיידים.`),
      ],
      alt: {
        button: L(`What if you knock out the ♣A first?`, `ומה אם מוציאים קודם את ה-♣A?`),
        startNote: L(`This time you play clubs first. Press <strong>Next card</strong>.`, `הפעם אתם משחקים קלאב קודם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WSJ', 'NS5', 'ESQ', 'SSA'], `You win the ${s('♠A')}.`, `אתם זוכים ב-${s('♠A')}.`),
          T(['SCK', 'WC4', 'NC2', 'ECA'], `You knock out the ${s('♣A')} first. East wins...`, `אתם מוציאים קודם את ה-${s('♣A')}. מזרח זוכה...`),
          T(['ES3', 'SSK', 'WS2', 'NS6'], `...and leads a spade: your last stopper is gone.`, `...ומוביל ספייד: העוצר האחרון שלכם הלך.`),
          T(['SD2', 'WDA', 'ND5', 'ED6'], `Now you lead a diamond, and West wins the ${s('♦A')}...`, `עכשיו אתם מובילים דיאמונד, ומערב זוכה ב-${s('♦A')}...`),
          T(['WS7', 'NH4', 'EH2', 'SS4'], `...and cashes the spades...`, `...ומממש את הספיידים...`),
          T(['WS8', 'NH6', 'EC5', 'SD3'], `...`, `...`),
          T(['WS9', 'NC3', 'EC6', 'SHT'], `...`, `...`),
          T(['WST', 'NH7', 'EH8', 'SCT'], `Four spades and two aces: <strong>down two</strong>. Knock out the entry of the defender with the long suit first.`, `ארבעה ספיידים ושני אסים: <strong>נפילה של שתי לקיחות</strong>. הוציאו קודם את הכניסה של המגן עם הסדרה הארוכה.`),
        ],
      },
    };
  },
  'entryplays': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '765', H: 'AJT965', D: '87', C: '65' },
        W: { S: 'QJT9', H: '874', D: 'QJ9', C: 'T92' },
        E: { S: '832', H: '32', D: 'T432', C: 'QJ87' },
        S: { S: 'AK4', H: 'KQ', D: 'AK65', C: 'AK43' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['2C', 'P', '2D', 'P', '3N', 'P', '6N', 'P', 'P', 'P'], contract: '6N',
      count: { seats: ['W', 'E'], suit: 'H', label: L("Defenders' hearts left", 'הארט שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('6N')}: you need <strong>12 tricks</strong>. Outside hearts you have six top tricks: the ${s('♠A-K')}, ${s('♦A-K')} and ${s('♣A-K')}. Dummy's hearts can give six more, but dummy has no other entry, and your ${s('♥K-Q')} block the suit: if you win both rounds in your hand, you can never reach dummy. Cash the ${s('♥K')}, then <strong>overtake the ${s('♥Q')} with dummy's ${s('♥A')}</strong>. Dummy is now on lead, and the hearts run.`,
        `אתם בדרום, הכרוז ב-${bidHtml('6N')}: אתם צריכים <strong>12 לקיחות</strong>. מחוץ להארט יש לכם שש לקיחות בטוחות: ה-${s('♠A-K')}, ה-${s('♦A-K')} וה-${s('♣A-K')}. ההארט של הדומם יכולים לתת עוד שש, אבל לדומם אין כניסה אחרת, וה-${s('♥K-Q')} שלכם חוסמים את הסדרה: אם תזכו בשני הסיבובים ביד שלכם, לא תוכלו להגיע לדומם אף פעם. ממשו את ה-${s('♥K')}, ואז <strong>עלו על ה-${s('♥Q')} עם ה-${s('♥A')} של הדומם</strong>. עכשיו הדומם בהובלה, וההארט רצים.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'J', L("dummy's long hearts", 'ההארט הארוכים של הדומם')], ['entry', 'A', L('the entry you create', 'הכניסה שאתם יוצרים')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && suit !== 'H' && 'AK'.includes(r)) return 'sure';
        if (seat === 'N' && suit === 'H') return r === 'A' ? 'entry' : 'potential';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if dummy doesn't overtake.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם הדומם לא עולה.`),
      tricks: [
        T(['WSQ', 'NS5', 'ES2', 'SSA'], `West leads the ${s('♠Q')}, and you win the ${s('♠A')}.`, `מערב מוביל את ה-${s('♠Q')}, ואתם זוכים ב-${s('♠A')}.`),
        T(['SHK', 'WH4', 'NH5', 'EH2'], `Cash the ${s('♥K')}.`, `ממשו את ה-${s('♥K')}.`),
        T(['SHQ', 'WH7', 'NHA', 'EH3'], `Now lead the ${s('♥Q')} and <strong>overtake it with dummy's ${s('♥A')}</strong>. It costs a high card, but dummy is now on lead.`, `עכשיו הובילו את ה-${s('♥Q')} ו<strong>עלו עליה עם ה-${s('♥A')} של הדומם</strong>. זה עולה קלף גבוה, אבל עכשיו הדומם בהובלה.`),
        T(['NHJ', 'ED2', 'SS4', 'WH8'], `The ${s('♥J')} draws West's last heart...`, `ה-${s('♥J')} מוציא את ההארט האחרון של מערב...`),
        T(['NHT', 'ED3', 'SD5', 'WC2'], `...and the rest of dummy's hearts are winners: the ${s('♥10')}...`, `...ושאר ההארט של הדומם זוכים: ה-${s('♥10')}...`),
        T(['NH9', 'ES3', 'SD6', 'WD9'], `...the ${s('♥9')}...`, `...ה-${s('♥9')}...`),
        T(['NH6', 'ED4', 'SC3', 'WS9'], `...and the ${s('♥6')}. Six heart tricks.`, `...וה-${s('♥6')}. שש לקיחות בהארט.`),
        T(['ND7', 'EDT', 'SDK', 'WDJ'], `Back to your hand...`, `חזרה ליד שלכם...`),
        T(['SDA', 'WDQ', 'ND8', 'EC7'], `...and cash your winners: the ${s('♦A')}...`, `...וממשו את הזוכים שלכם: ה-${s('♦A')}...`),
        T(['SSK', 'WST', 'NS6', 'ES8'], `...the ${s('♠K')}...`, `...ה-${s('♠K')}...`),
        T(['SCA', 'WC9', 'NC5', 'EC8'], `...the ${s('♣A')}...`, `...ה-${s('♣A')}...`),
        T(['SCK', 'WCT', 'NC6', 'ECJ'], `...and the ${s('♣K')}.`, `...וה-${s('♣K')}.`),
        T(['SC4', 'WSJ', 'NS7', 'ECQ'], `East takes the last trick. <strong>12 tricks</strong>: ${bidHtml('6N')} made. Overtaking the ${s('♥Q')} turned dummy's ${s('♥A')} into the entry dummy needed.`,
          `מזרח לוקח את הלקיחה האחרונה. <strong>12 לקיחות</strong>: ${bidHtml('6N')} בוצע. העלייה על ה-${s('♥Q')} הפכה את ה-${s('♥A')} של הדומם לכניסה שהדומם היה צריך.`),
      ],
      alt: {
        button: L(`What if dummy doesn't overtake?`, `ומה אם הדומם לא עולה?`),
        startNote: L(`This time you win both hearts in your hand. Press <strong>Next card</strong>.`, `הפעם אתם זוכים בשני ההארט ביד שלכם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WSQ', 'NS5', 'ES2', 'SSA'], `You win the ${s('♠A')}.`, `אתם זוכים ב-${s('♠A')}.`),
          T(['SHK', 'WH4', 'NH5', 'EH2'], `The ${s('♥K')}...`, `ה-${s('♥K')}...`),
          T(['SHQ', 'WH7', 'NH6', 'EH3'], `...and the ${s('♥Q')}, with dummy playing low. Dummy's ${s('♥A-J-10-9')} are winners, but you have no way to reach them: dummy has no other entry. Without them you can take at most <strong>nine tricks: down three</strong>.`,
            `...וה-${s('♥Q')}, והדומם משחק נמוך. ה-${s('♥A-J-10-9')} של הדומם זוכים, אבל אין לכם איך להגיע אליהם: לדומם אין כניסה אחרת. בלעדיהם תוכלו לקחת לכל היותר <strong>תשע לקיחות: נפילה של שלוש</strong>.`),
        ],
      },
    };
  },
  // Trump squeeze: 6♠ after West's weak jump to 3♥. Eleven top tricks; on the ♠9, with two trumps
  // left, East can't keep both the ♦K-8 and four clubs. A club discard lets you ruff the clubs out;
  // cashing the ♠2 as well leaves you no trump to ruff with: down one. Checked with the double-dummy solver.
  'trumpsqueeze': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const start = [
      T(['WHK', 'NH4', 'EH3', 'SH2'], `West leads the ♥K. You have one heart loser anyway, so <strong>duck</strong> it now. Losing your loser early leaves you, later, with all the remaining tricks but one: the count a squeeze needs.`,
        `מערב מוביל את ה-♥K. ממילא יש לכם מפסיד אחד בהארט, ולכן <strong>ותרו</strong> עליו עכשיו. כשמפסידים את המפסיד מוקדם, בהמשך תוכלו לזכות בכל הלקיחות שנשארו פרט לאחת: הספירה שלחץ צריך.`),
      T(['WHQ', 'NH5', 'EH7', 'SHA'], `West continues with the ♥Q, and you win the ♥A.`, `מערב ממשיך עם ה-♥Q, ואתם זוכים ב-♥A.`),
      T(['SSA', 'WD4', 'NS4', 'ES6'], `Draw trumps: the ♠A. West shows out...`, `משכו שליטים: ה-♠A. למערב אין ספייד...`),
      T(['SSK', 'WC2', 'NS5', 'ES7'], `...the ♠K...`, `...ה-♠K...`),
      T(['SSQ', 'WH8', 'NST', 'ES8'], `...and the ♠Q takes East's last trump.`, `...וה-♠Q לוקח את השליט האחרון של מזרח.`),
      T(['SSJ', 'WC7', 'NH6', 'ED5'], `Keep cashing trumps: the ♠J. Dummy throws its last heart...`, `המשיכו לממש שליטים: ה-♠J. הדומם משליך את ההארט האחרון שלו...`),
      T(['SS3', 'WH9', 'ND2', 'ED6'], `...and the ♠3, dummy throwing a diamond. East has thrown two small diamonds and now holds only the ♦K-8 and the ♣Q-J-10-9.`,
        `...וה-♠3, והדומם משליך דיאמונד. מזרח השליך שני דיאמונדים קטנים, ועכשיו נשארו לו רק ה-♦K-8 וה-♣Q-J-10-9.`),
    ];
    return {
      hands: {
        N: { S: 'T54', H: '654', D: 'A32', C: 'AK65' },
        W: { S: '', H: 'KQJT98', D: 'JT94', C: '872' },
        E: { S: '876', H: '73', D: 'K865', C: 'QJT9' },
        S: { S: 'AKQJ932', H: 'A2', D: 'Q7', C: '43' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', '3H', '4H', 'P', '4N', 'P', '5H', 'P', '6S', 'P', 'P', 'P'], contract: '6S',
      count: { seats: ['E'], suit: 'C', label: L("East's clubs left", 'הקלאבים שנשארו למזרח') },
      intro: s(L(`You are South, declarer in ${bidHtml('6S')} after West's weak jump to ${bidHtml('3H')}: you need <strong>12 tricks</strong>. Sure tricks: seven spades, the ♥A, the ♦A and the ♣A-K: <strong>11</strong>.
        East has the ♦K over your ♦Q, and four clubs against dummy's ♣A-K-6-5. With only two top clubs, even three of East's clubs would stop dummy's suit. But you have trumps: if East keeps only three clubs, you can <strong>ruff</strong> the third round and dummy's last club is good. That is a <strong>trump squeeze</strong>.`,
        `אתם בדרום, הכרוז ב-${bidHtml('6S')} אחרי קפיצה חלשה של מערב ל-${bidHtml('3H')}: אתם צריכים <strong>12 לקיחות</strong>. לקיחות בטוחות: שבעה ספיידים, ה-♥A, ה-♦A וה-♣A-K: <strong>11</strong>.
        למזרח יש את ה-♦K מעל ה-♦Q שלכם, וארבעה קלאבים מול ה-♣A-K-6-5 של הדומם. עם שני קלאבים גבוהים בלבד, גם שלושה קלאבים של מזרח היו עוצרים את הסדרה של הדומם. אבל יש לכם שליטים: אם למזרח יישארו רק שלושה קלאבים, תוכלו <strong>לחתוך</strong> את הסיבוב השלישי, והקלאב האחרון של הדומם יזכה. זה <strong>לחץ שליט</strong>.`)),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '6', L('threat', 'איום')], ['danger', 'K', L("East's guards", 'השמירות של מזרח')]],
      mark: (seat, suit, r) => {
        if ((seat === 'S' && (suit === 'S' || (suit === 'H' && r === 'A')))
          || (seat === 'N' && ((suit === 'D' && r === 'A') || (suit === 'C' && 'AK'.includes(r))))) return 'sure';
        if ((seat === 'N' && suit === 'C' && '65'.includes(r)) || (seat === 'S' && suit === 'D' && r === 'Q')) return 'potential';
        if (seat === 'E' && ((suit === 'D' && 'K8'.includes(r)) || suit === 'C')) return 'danger';
      },
      startNote: s(L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you cash every trump.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מממשים את כל השליטים.`)),
      tricks: [
        ...start,
        T(['SS9', 'WD9', 'ND3', 'EC9'], `Now the ♠9, the <strong>squeeze card</strong>. Keep the ♠2 to ruff with. Dummy throws its small diamond, keeping the ♦A as an entry. East has no spare card: throwing a diamond would leave the ♦K to fall under the ♦A, so East throws a club.`,
          `עכשיו ה-♠9, <strong>קלף הלחץ</strong>. שמרו את ה-♠2 לחיתוך. הדומם משליך את הדיאמונד הקטן שלו, ושומר את ה-♦A ככניסה. למזרח אין קלף מיותר: אם ישליך דיאמונד, ה-♦K ייפול מתחת ל-♦A, ולכן מזרח משליך קלאב.`),
        T(['SC3', 'WC8', 'NCK', 'ECT'], `East has only three clubs now. The ♣K...`, `למזרח נשארו רק שלושה קלאבים. ה-♣K...`),
        T(['NCA', 'ECJ', 'SC4', 'WDT'], `...the ♣A...`, `...ה-♣A...`),
        T(['NC5', 'ECQ', 'SS2', 'WHT'], `...and <strong>ruff</strong> the third club with the ♠2. East's last club, the ♣Q, falls.`, `...ו<strong>חתכו</strong> את הקלאב השלישי עם ה-♠2. הקלאב האחרון של מזרח, ה-♣Q, נופל.`),
        T(['SD7', 'WDJ', 'NDA', 'ED8'], `Cross to dummy with the ♦A...`, `עברו לדומם עם ה-♦A...`),
        T(['NC6', 'EDK', 'SDQ', 'WHJ'], `...and dummy's ♣6 is the 12th trick: ${bidHtml('6S')} made. If East had thrown a diamond instead, the ♦A would have dropped the ♦K, and a club ruff would have brought you back to your ♦Q.`,
          `...וה-♣6 של הדומם הוא הלקיחה ה-12: ${bidHtml('6S')} בוצע. אילו מזרח היה משליך דיאמונד, ה-♦A היה מפיל את ה-♦K, וחיתוך קלאב היה מחזיר אתכם ל-♦Q שלכם.`),
      ],
      alt: {
        button: L('What if you cash every trump?', 'ומה אם מממשים את כל השליטים?'),
        startNote: s(L(`This time you cash all seven trumps before touching the clubs. Press <strong>Next card</strong>.`, `הפעם אתם מממשים את כל שבעת השליטים לפני שנוגעים בקלאב. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          ...start,
          T(['SS9', 'WD9', 'ND3', 'EC9'], `The ♠9: East throws a club, as before...`, `ה-♠9: מזרח משליך קלאב, כמו קודם...`),
          T(['SS2', 'WC8', 'NC5', 'ED8'], `...but now you cash the ♠2 too. Dummy must throw a club, and East can safely throw the ♦8.`, `...אבל עכשיו אתם מממשים גם את ה-♠2. הדומם חייב להשליך קלאב, ומזרח יכול להשליך בבטחה את ה-♦8.`),
          T(['SD7', 'WDT', 'NDA', 'EDK'], `The ♦A drops the ♦K, but your ♦Q is in your hand and you have no way back to it.`, `ה-♦A מפיל את ה-♦K, אבל ה-♦Q שלכם ביד שלכם ואין לכם דרך לחזור אליה.`),
          T(['NCK', 'ECT', 'SC3', 'WDJ'], `The ♣K...`, `ה-♣K...`),
          T(['NCA', 'ECJ', 'SC4', 'WHT'], `...the ♣A...`, `...ה-♣A...`),
          T(['NC6', 'ECQ', 'SDQ', 'WHJ'], `...and East's ♣Q wins the last trick: 11 tricks, <strong>down one</strong>. Keep a trump: it is both the ruff that sets up the clubs and the way back to your hand.`,
            `...וה-♣Q של מזרח זוכה בלקיחה האחרונה: 11 לקיחות, <strong>נפילה של לקיחה אחת</strong>. שמרו שליט: הוא גם החיתוך שמפתח את הקלאב וגם הדרך חזרה לידכם.`),
        ],
      },
    };
  },
  // Restricted choice: 4♠ with nine trumps, A-8-7-5-2 opposite K-10-9-3. East drops the ♠J under
  // the ace; finesse the 9 through West's ♠Q-6 rather than play for Q-J. Checked with the
  // double-dummy solver: the finesse makes 10 tricks, the king (playing for the drop) 9.
  'restricted': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: s(L(en, he)) });
    const start = [
      T(['WCA', 'NC4', 'EC3', 'SC2'], `West leads the ♣A...`, `מערב מוביל את ה-♣A...`),
      T(['WCK', 'NC6', 'EC7', 'SC9'], `...and the ♣K. That is two losers already.`, `...ואת ה-♣K. אלה כבר שני מפסידים.`),
      T(['WC5', 'NC8', 'ECQ', 'SS2'], `West leads a third club, and you ruff with the ♠2.`, `מערב מוביל קלאב שלישי, ואתם חותכים עם ה-♠2.`),
      T(['SSA', 'WS4', 'NS3', 'ESJ'], `Now the trumps: the ♠A, and East drops the <strong>♠J</strong>. The ♠Q and two small trumps are still out. East may have started with Q-J, or with the J alone.`,
        `עכשיו השליטים: ה-♠A, ומזרח משחק את <strong>ה-♠J</strong>. ה-♠Q ושני שליטים קטנים עדיין בחוץ. למזרח היו אולי Q-J, או ה-J לבד.`),
    ];
    return {
      hands: {
        N: { S: 'KT93', H: '852', D: 'AKQ', C: '864' },
        W: { S: 'Q64', H: 'J974', D: 'T93', C: 'AK5' },
        E: { S: 'J', H: 'QT6', D: '8752', C: 'QJT73' },
        S: { S: 'A8752', H: 'AK3', D: 'J64', C: '92' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '3S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { seats: ['W'], suit: 'S', label: L("West's trumps left", 'שליטים שנשארו למערב') },
      intro: s(L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You have two club losers and a heart loser, so you can't lose a trump trick too. You have <strong>nine trumps</strong>, ♠A-8-7-5-2 opposite ♠K-10-9-3, missing the ♠Q-J-6-4.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. יש לכם שני מפסידים בקלאב ומפסיד בהארט, ולכן אסור לכם להפסיד גם לקיחת שליט. יש לכם <strong>תשעה שליטים</strong>, ♠A-8-7-5-2 מול ♠K-10-9-3, וחסרים ה-♠Q-J-6-4.`)),
      legend: [['sure', 'A', L('your top trumps', 'השליטים הגבוהים שלכם')], ['danger', 'Q', L("the defenders' trump honors", 'ההונורים בשליט של המגינים')]],
      mark: (seat, suit, r) => {
        if (suit !== 'S') return;
        if ((seat === 'S' && r === 'A') || (seat === 'N' && r === 'K')) return 'sure';
        if ((seat === 'W' && r === 'Q') || (seat === 'E' && r === 'J')) return 'danger';
      },
      startNote: s(L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you play for the drop.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם משחקים על נפילה.`)),
      tricks: [
        ...start,
        T(['SS5', 'WS6', 'NS9', 'ED2'], `<strong>Restricted choice</strong>: with Q-J, East could have played either card, but with the J alone East had no choice. So play East for a singleton: lead toward dummy, and when West plays low, <strong>finesse the ♠9</strong>. It wins, and East shows out: West started with ♠Q-6-4.`,
          `<strong>בחירה מוגבלת</strong>: עם Q-J מזרח היה יכול לשחק כל אחד מהשניים, אבל עם J לבד לא הייתה לו ברירה. לכן שחקו על סינגלטון אצל מזרח: הובילו לכיוון הדומם, וכשמערב משחק נמוך, <strong>עקפו עם ה-♠9</strong>. העקיפה מצליחה, ולמזרח אין ספייד: למערב היו ♠Q-6-4.`),
        T(['NSK', 'ECT', 'SS7', 'WSQ'], `The ♠K draws West's ♠Q.`, `ה-♠K מוציא את ה-♠Q של מערב.`),
        T(['NDA', 'ED5', 'SD4', 'WD3'], `Now the diamonds: the ♦A...`, `עכשיו הדיאמונד: ה-♦A...`),
        T(['NDK', 'ED7', 'SD6', 'WD9'], `...the ♦K...`, `...ה-♦K...`),
        T(['NDQ', 'ED8', 'SDJ', 'WDT'], `...and the ♦Q.`, `...וה-♦Q.`),
        T(['NH2', 'EH6', 'SHA', 'WH4'], `The ♥A...`, `ה-♥A...`),
        T(['SHK', 'WH7', 'NH5', 'EHT'], `...and the ♥K.`, `...וה-♥K.`),
        T(['SH3', 'WH9', 'NH8', 'EHQ'], `East wins the third heart, your last loser...`, `מזרח זוכה בהארט השלישי, המפסיד האחרון שלכם...`),
        T(['ECJ', 'SS8', 'WHJ', 'NST'], `...and the last trick is yours. <strong>10 tricks</strong>: ${bidHtml('4S')} made. You lost two clubs and a heart, and no trump.`,
          `...והלקיחה האחרונה שלכם. <strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. הפסדתם שני קלאבים והארט, ואף לא שליט אחד.`),
      ],
      alt: {
        button: L('What if you play for the drop?', 'ומה אם משחקים על נפילה?'),
        startNote: s(L(`This time you hope East started with ♠Q-J, and cash the king. Press <strong>Next card</strong>.`, `הפעם אתם מקווים שלמזרח היו ♠Q-J, ומממשים את המלך. לחצו על <strong>הקלף הבא</strong>.`)),
        tricks: [
          ...start,
          T(['SS5', 'WS6', 'NSK', 'ED2'], `You lead toward dummy and play the ♠K. East shows out...`, `אתם מובילים לכיוון הדומם ומשחקים את ה-♠K. למזרח אין ספייד...`),
          T(['NS9', 'ECT', 'SS7', 'WSQ'], `...so West's ♠Q wins a trick. With two clubs and a heart still to lose, you are <strong>down one</strong>. The singleton J is the more likely layout: about 62% against 38%.`,
            `...ולכן ה-♠Q של מערב זוכה בלקיחה. עם שני קלאבים והארט שעוד צריך להפסיד, זו <strong>נפילה של לקיחה אחת</strong>. סינגלטון J הוא החלוקה הסבירה יותר: בערך 62% מול 38%.`),
        ],
      },
    };
  },
  'loseronloser': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '5432', H: '98', D: '765', C: 'AK43' },
        W: { S: 'T', H: 'AKQJ54', D: 'QJ9', C: '986' },
        E: { S: '876', H: 'T2', D: 'T832', C: 'QJT5' },
        S: { S: 'AKQJ9', H: '763', D: 'AK4', C: '72' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', '2H', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { seats: ['N'], suit: 'D', label: L("Dummy's diamonds left", 'דיאמונד שנשארו לדומם') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. West overcalled ${bidHtml('2H')}, and you have three heart losers. You also have a diamond loser: dummy has three diamonds, like your ${s('♦A-K-4')}, so it can't ruff your ${s('♦4')} yet. West cashes the ${s('♥A-K')} and leads a third heart. If dummy ruffs, East, who is out of hearts, <strong>overruffs</strong>, and you still have the diamond loser. Instead, <strong>throw a diamond from dummy</strong>: you lose the heart trick you were going to lose anyway, and now dummy can ruff your ${s('♦4')}.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. מערב התערב ${bidHtml('2H')}, ויש לכם שלושה מפסידים בהארט. יש לכם גם מפסיד בדיאמונד: לדומם יש שלושה דיאמונד, כמו ה-${s('♦A-K-4')} שלכם, ולכן הוא עוד לא יכול לחתוך את ה-${s('♦4')}. מערב מממש את ה-${s('♥A-K')} ומוביל הארט שלישי. אם הדומם יחתוך, מזרח, שאין לו יותר הארט, <strong>יחתוך מעל</strong>, ומפסיד הדיאמונד יישאר. במקום זה, <strong>השליכו דיאמונד מהדומם</strong>: אתם מפסידים את לקיחת ההארט שהייתם מפסידים בכל מקרה, ועכשיו הדומם יכול לחתוך את ה-${s('♦4')} שלכם.`),
      legend: [['loser', '3', L('a heart loser', 'מפסיד בהארט')], ['potential', '4', L('a diamond to ruff in dummy', 'דיאמונד לחיתוך בדומם')], ['danger', '8', L("East's trumps", 'השליטים של מזרח')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && suit === 'H') return 'loser';
        if (seat === 'S' && suit === 'D' && r === '4') return 'potential';
        if (seat === 'E' && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if dummy ruffs the third heart.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם הדומם חותך את ההארט השלישי.`),
      tricks: [
        T(['WHA', 'NH8', 'EH2', 'SH3'], `West cashes the ${s('♥A')}...`, `מערב מממש את ה-${s('♥A')}...`),
        T(['WHK', 'NH9', 'EHT', 'SH6'], `...and the ${s('♥K')}. Now dummy and East are both out of hearts.`, `...ואת ה-${s('♥K')}. עכשיו גם לדומם וגם למזרח אין הארט.`),
        T(['WHQ', 'ND5', 'ED2', 'SH7'], `West leads the ${s('♥Q')}. If dummy ruffs, East overruffs. <strong>Loser on loser</strong>: dummy throws a diamond instead.`, `מערב מוביל את ה-${s('♥Q')}. אם הדומם יחתוך, מזרח יחתוך מעל. <strong>מפסיד על מפסיד</strong>: במקום זה הדומם משליך דיאמונד.`),
        T(['WC6', 'NCK', 'EC5', 'SC2'], `West switches to a club, and dummy's ${s('♣K')} wins.`, `מערב עובר לקלאב, וה-${s('♣K')} של הדומם זוכה.`),
        T(['NS2', 'ES6', 'SSJ', 'WST'], `Draw trumps: West's ${s('♠10')} falls...`, `הוציאו שליטים: ה-${s('♠10')} של מערב נופל...`),
        T(['SSQ', 'WC8', 'NS3', 'ES7'], `...and a second round. East still has the ${s('♠8')}, and dummy keeps two trumps.`, `...ועוד סיבוב. למזרח עוד נשאר ה-${s('♠8')}, ולדומם נשארים שני שליטים.`),
        T(['SDK', 'WD9', 'ND6', 'ED3'], `Now the diamonds: the ${s('♦K')}...`, `עכשיו הדיאמונד: ה-${s('♦K')}...`),
        T(['SDA', 'WDJ', 'ND7', 'ED8'], `...the ${s('♦A')}...`, `...ה-${s('♦A')}...`),
        T(['SD4', 'WDQ', 'NS4', 'EDT'], `...and <strong>ruff your ${s('♦4')} in dummy</strong>. East has to follow suit, so East can't overruff.`, `...ו<strong>חתכו את ה-${s('♦4')} שלכם בדומם</strong>. מזרח חייב לשרת, ולכן הוא לא יכול לחתוך מעל.`),
        T(['NCA', 'ECT', 'SC7', 'WC9'], `Dummy's ${s('♣A')}...`, `ה-${s('♣A')} של הדומם...`),
        T(['NC3', 'ECJ', 'SS9', 'WH4'], `...a club ruff in your hand...`, `...חיתוך קלאב ביד שלכם...`),
        T(['SSA', 'WH5', 'NS5', 'ES8'], `...and the ${s('♠A')} draws East's last trump.`, `...וה-${s('♠A')} מוציא את השליט האחרון של מזרח.`),
        T(['SSK', 'WHJ', 'NC4', 'ECQ'], `<strong>10 tricks</strong>: ${bidHtml('4S')} made. You lost three hearts and nothing else: dummy's diamond went on a heart that was a loser anyway.`,
          `<strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. הפסדתם שלושה הארט ולא יותר: הדיאמונד של הדומם הלך על הארט שהיה מפסיד בכל מקרה.`),
      ],
      alt: {
        button: L('What if dummy ruffs the third heart?', 'ומה אם הדומם חותך את ההארט השלישי?'),
        startNote: L(`This time dummy ruffs. Press <strong>Next card</strong>.`, `הפעם הדומם חותך. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WHA', 'NH8', 'EH2', 'SH3'], `West cashes the ${s('♥A')}...`, `מערב מממש את ה-${s('♥A')}...`),
          T(['WHK', 'NH9', 'EHT', 'SH6'], `...and the ${s('♥K')}.`, `...ואת ה-${s('♥K')}.`),
          T(['WHQ', 'NS2', 'ES6', 'SH7'], `Dummy ruffs the ${s('♥Q')} with the ${s('♠2')}, and East overruffs with the ${s('♠6')}.`, `הדומם חותך את ה-${s('♥Q')} עם ה-${s('♠2')}, ומזרח חותך מעל עם ה-${s('♠6')}.`),
          T(['ED2', 'SDK', 'WD9', 'ND5'], `East leads a diamond.`, `מזרח מוביל דיאמונד.`),
          T(['SSJ', 'WST', 'NS3', 'ES7'], `You draw trumps...`, `אתם מוציאים שליטים...`),
          T(['SDA', 'WDJ', 'ND6', 'ED3'], `...cash the ${s('♦A')}...`, `...מממשים את ה-${s('♦A')}...`),
          T(['SSQ', 'WH4', 'NS4', 'ES8'], `...and draw East's last trump.`, `...ומוציאים את השליט האחרון של מזרח.`),
          T(['SD4', 'WDQ', 'ND7', 'EDT'], `But dummy still has a diamond, so your ${s('♦4')} is a loser: three hearts and a diamond, <strong>down one</strong>. Dummy's ruff won nothing, because East overruffed.`,
            `אבל לדומם עוד יש דיאמונד, ולכן ה-${s('♦4')} שלכם מפסיד: שלושה הארט ודיאמונד, <strong>נפילה של לקיחה אחת</strong>. החיתוך של הדומם לא הרוויח כלום, כי מזרח חתך מעל.`),
        ],
      },
    };
  },
  'endplay': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    const start = [
      T(['WCA', 'NC2', 'EC3', 'SC5'], `West leads the ${s('♣A')}...`, `מערב מוביל את ה-${s('♣A')}...`),
      T(['WCK', 'NC6', 'EC4', 'SCQ'], `...and cashes the ${s('♣K')}, dropping your ${s('♣Q')}. You can lose only one more trick.`, `...ומממש את ה-${s('♣K')}, וה-${s('♣Q')} שלכם נופלת. מותר לכם להפסיד רק עוד לקיחה אחת.`),
      T(['WCJ', 'NC7', 'EC8', 'SS5'], `West's ${s('♣J')}: you ruff it. <strong>Both your hands are out of clubs.</strong>`, `ה-${s('♣J')} של מערב: אתם חותכים אותו. <strong>בשתי הידיים שלכם נגמרו הקלאבים.</strong>`),
      T(['SSA', 'WS9', 'NS2', 'EC9'], `The ${s('♠A')}: East shows out.`, `ה-${s('♠A')}: למזרח אין ספייד.`),
      T(['SSK', 'WST', 'NS3', 'ECT'], `The ${s('♠K')}: <strong>West still has the ${s('♠Q')}</strong>, a sure trump trick. Leave it there for now.`,
        `ה-${s('♠K')}: <strong>למערב עדיין יש את ה-${s('♠Q')}</strong>, לקיחת שליט בטוחה. השאירו אותה שם בינתיים.`),
      T(['SH2', 'WH6', 'NHA', 'EH5'], `<strong>Strip</strong> the hearts: a heart to dummy's ${s('♥A')}...`, `<strong>נקו</strong> את ההארט: הארט ל-${s('♥A')} של הדומם...`),
      T(['NHQ', 'EH8', 'SH4', 'WH7'], `...the ${s('♥Q')}...`, `...ה-${s('♥Q')}...`),
      T(['NH3', 'EHJ', 'SHK', 'WH9'], `...and your ${s('♥K')}. West still has a heart, but your hands have <strong>only trumps and diamonds</strong> left.`,
        `...וה-${s('♥K')} שלכם. למערב עוד נשאר הארט, אבל בידיים שלכם נשארו <strong>רק שליטים ודיאמונדים</strong>.`),
      T(['SS6', 'WSQ', 'NS4', 'ED3'], `<strong>Throw West in</strong> with a trump: West wins the ${s('♠Q')}, and now must lead a diamond or the last heart.`,
        `<strong>הכניסו את מערב</strong> בשליט: מערב זוכה ב-${s('♠Q')}, ועכשיו הוא חייב להוביל דיאמונד או את ההארט האחרון.`),
    ];
    return {
      hands: {
        N: { S: 'J432', H: 'AQ3', D: '854', C: '762' },
        W: { S: 'QT9', H: 'T976', D: 'K72', C: 'AKJ' },
        E: { S: '', H: 'J85', D: 'JT963', C: 'T9843' },
        S: { S: 'AK8765', H: 'K42', D: 'AQ', C: 'Q5' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { suit: 'S', label: L("Defenders' trumps left", 'שליטים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. West takes the first two with the ${s('♣A-K')}, and West's ${s('♠Q-10-9')} make a trump trick, so you can't also lose the ${s('♦K')}. The diamond finesse (lead from dummy toward your ${s('♦A-Q')}) would lose: West has the ${s('♦K')}, and plays after you. Instead, <strong>strip</strong> the clubs and hearts so that you have only trumps and diamonds left, then <strong>throw West in</strong> with the ${s('♠Q')}. West must then lead a diamond into your ${s('♦A-Q')}, or a heart, giving you a ruff-sluff.`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. מערב לוקח את שתי הראשונות עם ${s('♣A-K')}, וה-${s('♠Q-10-9')} של מערב עושים לקיחת שליט, ולכן אסור לכם להפסיד גם את ה-${s('♦K')}. עקיפה בדיאמונד (הובלה מהדומם לעבר ${s('♦A-Q')} שלכם) תיכשל: ה-${s('♦K')} אצל מערב, והוא משחק אחריכם. במקום זה, <strong>נקו</strong> את הקלאבים וההארט כך שיישארו לכם רק שליטים ודיאמונדים, ואז <strong>הכניסו את מערב</strong> עם ה-${s('♠Q')}. מערב יהיה חייב להוביל דיאמונד לתוך ${s('♦A-Q')} שלכם, או הארט, ולתת לכם חיתוך והשלכה.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', 'Q', L('wins if West has to lead a diamond', 'זוכה אם מערב חייב להוביל דיאמונד')], ['danger', 'K', L("West's ♠Q and ♦K", 'ה-♠Q וה-♦K של מערב')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && ((suit === 'S' && 'AK'.includes(r)) || (suit === 'H' && r === 'K') || (suit === 'D' && r === 'A'))) return 'sure';
        if (seat === 'S' && suit === 'D' && r === 'Q') return 'potential';
        if (seat === 'N' && suit === 'H' && 'AQ'.includes(r)) return 'sure';
        if (seat === 'W' && ((suit === 'S' && r === 'Q') || (suit === 'D' && r === 'K'))) return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand. The second button shows what happens if West leads the last heart after being thrown in.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד. הכפתור השני מראה מה קורה אם מערב מוביל את ההארט האחרון אחרי שהוכנס.`),
      tricks: [
        ...start,
        T(['WD2', 'ND4', 'ED6', 'SDQ'], `West leads a diamond, <strong>into your ${s('♦A-Q')}</strong>: the ${s('♦Q')} wins...`, `מערב מוביל דיאמונד, <strong>לתוך ${s('♦A-Q')} שלכם</strong>: ה-${s('♦Q')} זוכה...`),
        T(['SDA', 'WD7', 'ND5', 'ED9'], `...and so does the ${s('♦A')}.`, `...וגם ה-${s('♦A')}.`),
        T(['SS7', 'WHT', 'NSJ', 'EDT'], `A trump to dummy's ${s('♠J')}...`, `שליט ל-${s('♠J')} של הדומם...`),
        T(['ND8', 'EDJ', 'SS8', 'WDK'], `...and you ruff dummy's last diamond. <strong>10 tricks</strong>: ${bidHtml('4S')} made. The ${s('♦K')} never won a trick: West had to lead diamonds for you.`,
          `...ואתם חותכים את הדיאמונד האחרון של הדומם. <strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. ה-${s('♦K')} לא זכה בלקיחה: מערב נאלץ להוביל את הדיאמונדים בשבילכם.`),
      ],
      alt: {
        good: true,
        button: L('What if West leads the last heart?', 'ומה אם מערב מוביל את ההארט האחרון?'),
        startNote: L(`The same play to trick 9; then West leads the ${s('♥10')} instead of a diamond. Press <strong>Next card</strong>.`, `אותו משחק עד לקיחה 9; ואז מערב מוביל את ה-${s('♥10')} במקום דיאמונד. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          ...start,
          T(['WHT', 'NSJ', 'ED6', 'SDQ'], `West leads the ${s('♥10')}, and both your hands are out of hearts: a <strong>ruff-sluff</strong>. Dummy ruffs with the ${s('♠J')}, and you throw your ${s('♦Q')}.`,
            `מערב מוביל את ה-${s('♥10')}, ובשתי הידיים שלכם אין הארט: <strong>חיתוך והשלכה</strong>. הדומם חותך עם ה-${s('♠J')}, ואתם משליכים את ה-${s('♦Q')} שלכם.`),
          T(['ND4', 'ED9', 'SDA', 'WD2'], `Dummy leads a diamond to your ${s('♦A')}...`, `הדומם מוביל דיאמונד ל-${s('♦A')} שלכם...`),
          T(['SS7', 'WD7', 'ND5', 'EDT'], `...and your last two trumps take the rest...`, `...ושני השליטים האחרונים שלכם לוקחים את השאר...`),
          T(['SS8', 'WDK', 'ND8', 'EDJ'], `...so the ${s('♦K')} never wins. <strong>10 tricks</strong>: whatever West leads, you make the contract.`,
            `...ולכן ה-${s('♦K')} לא זוכה. <strong>10 לקיחות</strong>: מה שמערב לא יוביל, החוזה מבוצע.`),
        ],
      },
    };
  },

  // A repeated finesse: 3NT with dummy's ♦A-Q-J-4 opposite your ♦8-6-5-3 and West's ♦K-9-7.
  // Each diamond is led from your hand (the ♣A, then a heart finesse to the ♥Q, get you there); the ♦A then
  // drops the ♦K: 10 tricks. The "what if" cashes the ♦A after one finesse; only the heart finesse saves 9.
  'finesse': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    const t1 = T(['WCQ', 'NC5', 'EC2', 'SCA'], `West leads the ${s('♣Q')}, and you win with the ${s('♣A')} <strong>in your hand</strong>: the right place to lead a diamond from.`,
      `מערב מוביל את ה-${s('♣Q')}, ואתם זוכים עם ה-${s('♣A')} <strong>ביד שלכם</strong>: המקום הנכון להוביל ממנו דיאמונד.`);
    const t2 = T(['SD3', 'WD7', 'NDJ', 'ED2'], `<strong>First finesse:</strong> lead a low diamond toward dummy. West plays low, and dummy's ${s('♦J')} wins.`,
      `<strong>עקיפה ראשונה:</strong> הובילו דיאמונד נמוך לעבר הדומם. מערב משחק נמוך, וה-${s('♦J')} של הדומם זוכה.`);
    return {
      hands: {
        N: { S: 'K63', H: '842', D: 'AQJ4', C: '975' },
        W: { S: 'Q95', H: 'T7', D: 'K97', C: 'QJT84' },
        E: { S: 'JT82', H: 'KJ963', D: 'T2', C: '32' },
        S: { S: 'A74', H: 'AQ5', D: '8653', C: 'AK6' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1N', 'P', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { suit: 'D', label: L("Defenders' diamonds left", 'דיאמונדים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. Sure tricks: the ${s('♠A-K')}, ${s('♥A')}, ${s('♣A-K')} and ${s('♦A')}: <strong>6</strong>. Dummy's ${s('♦A-Q-J-4')} opposite your ${s('♦8-6-5-3')} must give all <strong>four</strong> tricks. West has the ${s('♦K-9-7')}, so the finesse works, but <strong>once is not enough</strong>: you must lead toward dummy twice, each time from your hand, and only then play the ${s('♦A')}, which drops the ${s('♦K')}. So you need <strong>two entries</strong> to your hand. One of them can be a second finesse: a heart from dummy toward your ${s('♥A-Q')} wins an <strong>overtrick</strong> when East has the ${s('♥K')}.`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. לקיחות בטוחות: ${s('♠A-K')}, ${s('♥A')}, ${s('♣A-K')} וה-${s('♦A')}: <strong>6</strong>. ה-${s('♦A-Q-J-4')} של הדומם מול ה-${s('♦8-6-5-3')} שלכם חייבים לתת את כל <strong>ארבע</strong> הלקיחות. למערב יש ${s('♦K-9-7')}, כך שהעקיפה מצליחה, אבל <strong>פעם אחת לא מספיקה</strong>: צריך להוביל לעבר הדומם פעמיים, בכל פעם מהיד שלכם, ורק אז לשחק את ה-${s('♦A')}, שמפיל את ה-${s('♦K')}. לכן אתם צריכים <strong>שתי כניסות</strong> ליד שלכם. אחת מהן יכולה להיות עקיפה נוספת: הארט מהדומם לעבר ה-${s('♥A-Q')} שלכם זוכה ב<strong>לקיחה עודפת</strong> כשה-${s('♥K')} אצל מזרח.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['entry', 'A', L('an entry to your hand', 'כניסה ליד שלכם')], ['potential', 'Q', L('wins if the finesse works', 'זוכה אם העקיפה מצליחה')], ['danger', 'K', L("West's ♦K", 'ה-♦K של מערב')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && ((suit === 'C' && r === 'A') || (suit === 'H' && r === 'A'))) return 'entry';
        if (seat === 'S' && ((suit === 'S' && r === 'A') || (suit === 'C' && r === 'K'))) return 'sure';
        if (seat === 'N' && ((suit === 'S' && r === 'K') || (suit === 'D' && r === 'A'))) return 'sure';
        if ((seat === 'N' && suit === 'D' && 'QJ'.includes(r)) || (seat === 'S' && suit === 'H' && r === 'Q')) return 'potential';
        if (seat === 'W' && suit === 'D' && r === 'K') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand with two diamond finesses, or see what happens if you cash the ${s('♦A')} after the first one.`,
        `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד עם שתי עקיפות בדיאמונד, או ראו מה קורה אם מממשים את ה-${s('♦A')} אחרי הראשונה.`),
      tricks: [
        t1, t2,
        T(['NH2', 'EH3', 'SHQ', 'WH7'], `You are in dummy, and the next diamond must come from your hand. Get there with <strong>another finesse</strong>: a heart toward your ${s('♥A-Q')}. East plays low, and your ${s('♥Q')} wins. It costs nothing: if West had the ${s('♥K')}, you would still get back to your hand later with the ${s('♣K')}, ${s('♠A')} or ${s('♥A')}.`,
          `אתם בדומם, והדיאמונד הבא חייב לבוא מהיד שלכם. הגיעו אליה עם <strong>עקיפה נוספת</strong>: הארט לעבר ה-${s('♥A-Q')} שלכם. מזרח משחק נמוך, וה-${s('♥Q')} שלכם זוכה. זה לא עולה כלום: אם ה-${s('♥K')} היה אצל מערב, עדיין הייתם חוזרים ליד שלכם בהמשך עם ה-${s('♣K')}, ה-${s('♠A')} או ה-${s('♥A')}.`),
        T(['SD5', 'WD9', 'NDQ', 'EDT'], `<strong>Second diamond finesse:</strong> another low diamond toward dummy. West plays low again, and the ${s('♦Q')} wins.`,
          `<strong>עקיפה שנייה בדיאמונד:</strong> עוד דיאמונד נמוך לעבר הדומם. מערב שוב משחק נמוך, וה-${s('♦Q')} זוכה.`),
        T(['NDA', 'EH6', 'SD6', 'WDK'], `Now the ${s('♦A')}: West's ${s('♦K')} is alone, and it falls.`, `עכשיו ה-${s('♦A')}: ה-${s('♦K')} של מערב בודד, והוא נופל.`),
        T(['ND4', 'EH9', 'SD8', 'WC4'], `The defenders have no diamonds left, so your ${s('♦8')} wins the fourth diamond trick.`, `למגינים לא נשארו דיאמונדים, ולכן ה-${s('♦8')} שלכם זוכה בלקיחת הדיאמונד הרביעית.`),
        T(['SS4', 'WS5', 'NSK', 'ES2'], `Cash the rest: the ${s('♠K')}...`, `ממשו את השאר: ה-${s('♠K')}...`),
        T(['NS3', 'ES8', 'SSA', 'WS9'], `...the ${s('♠A')}...`, `...ה-${s('♠A')}...`),
        T(['SCK', 'WC8', 'NC7', 'EC3'], `...the ${s('♣K')}...`, `...ה-${s('♣K')}...`),
        T(['SHA', 'WHT', 'NH8', 'EHJ'], `...and the ${s('♥A')}: <strong>10 tricks</strong>.`, `...וה-${s('♥A')}: <strong>10 לקיחות</strong>.`),
        T(['SH5', 'WCT', 'NH4', 'EHK'], `The defenders take the rest: East's ${s('♥K')}...`, `המגינים לוקחים את השאר: ה-${s('♥K')} של מזרח...`),
        T(['EST', 'SS7', 'WSQ', 'NS6'], `...West's ${s('♠Q')}...`, `...ה-${s('♠Q')} של מערב...`),
        T(['WCJ', 'NC9', 'ESJ', 'SC6'], `...and the ${s('♣J')}. <strong>10 tricks</strong>: ${bidHtml('3N')} with an overtrick. Leading toward dummy <strong>twice</strong> made the contract; the heart finesse added the extra trick.`,
          `...וה-${s('♣J')}. <strong>10 לקיחות</strong>: ${bidHtml('3N')} עם לקיחה עודפת. ההובלה לעבר הדומם <strong>פעמיים</strong> ביצעה את החוזה; העקיפה בהארט הוסיפה את הלקיחה העודפת.`),
      ],
      alt: {
        button: L('What if you cash the ♦A after one finesse?', 'ומה אם מממשים את ה-♦A אחרי עקיפה אחת?'),
        startNote: L(`This time you finesse once, then cash the ${s('♦A')}. Press <strong>Next card</strong>.`, `הפעם אתם עוקפים פעם אחת, ואז מממשים את ה-${s('♦A')}. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          t1, t2,
          T(['NDA', 'EDT', 'SD5', 'WD9'], `You are in dummy, so you cash the ${s('♦A')}. West plays low and keeps the ${s('♦K')}.`,
            `אתם בדומם, אז אתם מממשים את ה-${s('♦A')}. מערב משחק נמוך ושומר את ה-${s('♦K')}.`),
          T(['NDQ', 'EH3', 'SD6', 'WDK'], `The ${s('♦Q')}: West plays <strong>after</strong> dummy, and wins with the ${s('♦K')}. Now you have only 8 sure tricks.`,
            `ה-${s('♦Q')}: מערב משחק <strong>אחרי</strong> הדומם, וזוכה עם ה-${s('♦K')}. עכשיו יש לכם רק 8 לקיחות בטוחות.`),
          T(['WCJ', 'NC7', 'EC3', 'SCK'], `West leads the ${s('♣J')}, and you win the ${s('♣K')}.`, `מערב מוביל את ה-${s('♣J')}, ואתם זוכים עם ה-${s('♣K')}.`),
          T(['SD8', 'WH7', 'ND4', 'EH6'], `Your ${s('♦8')} is good now...`, `ה-${s('♦8')} שלכם זוכה עכשיו...`),
          T(['SS4', 'WS5', 'NSK', 'ES2'], `...and the ${s('♠K')} puts you in dummy...`, `...וה-${s('♠K')} מעביר אתכם לדומם...`),
          T(['NH2', 'EH9', 'SHQ', 'WHT'], `...for the heart finesse, your last hope. East has the ${s('♥K')}, so the ${s('♥Q')} wins.`,
            `...בשביל העקיפה בהארט, התקווה האחרונה שלכם. ה-${s('♥K')} אצל מזרח, ולכן ה-${s('♥Q')} זוכה.`),
          T(['SHA', 'WC4', 'NH4', 'EHJ'], `The ${s('♥A')}...`, `ה-${s('♥A')}...`),
          T(['SSA', 'WS9', 'NS3', 'ES8'], `...and the ${s('♠A')}: <strong>9 tricks</strong>.`, `...וה-${s('♠A')}: <strong>9 לקיחות</strong>.`),
          T(['SH5', 'WC8', 'NH8', 'EHK'], `The defenders take the rest: East's ${s('♥K')}...`, `המגינים לוקחים את השאר: ה-${s('♥K')} של מזרח...`),
          T(['EST', 'SS7', 'WSQ', 'NS6'], `...West's ${s('♠Q')}...`, `...ה-${s('♠Q')} של מערב...`),
          T(['WCT', 'NC9', 'ESJ', 'SC6'], `...and the ${s('♣10')}. <strong>9 tricks</strong>, one fewer, and only because the heart finesse worked: with the ${s('♥K')} in West's hand you would be <strong>down one</strong>. Leading toward dummy twice makes ${bidHtml('3N')} wherever the ${s('♥K')} is.`,
            `...וה-${s('♣10')}. <strong>9 לקיחות</strong>, אחת פחות, ורק כי העקיפה בהארט הצליחה: אם ה-${s('♥K')} היה אצל מערב, הייתם <strong>נופלים בלקיחה אחת</strong>. הובלה לעבר הדומם פעמיים מבצעת את ${bidHtml('3N')} בכל מקום שה-${s('♥K')} נמצא.`),
        ],
      },
    };
  },

  // Managing entries: 3NT with ♠K-x-x opposite dummy's ♠A-x-x and ♣K-Q-J-10-9 opposite ♣x-x. Win
  // the spade lead in hand, so the ♠A stays as dummy's entry once East takes the ♣A on round two.
  'entries': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: 'A83', H: '962', D: '75', C: 'KQJT9' },
        W: { S: 'QJT94', H: '87', D: 'K4', C: '8543' },
        E: { S: '65', H: 'QJT3', D: 'QT982', C: 'A6' },
        S: { S: 'K72', H: 'AK54', D: 'AJ63', C: '72' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1N', 'P', '3N', 'P', 'P', 'P'], contract: '3N',
      count: { suit: 'C', label: L("Defenders' clubs left", 'קלאבים שנשארו למגינים') },
      intro: L(`You are South, declarer in ${bidHtml('3N')}: you need <strong>9 tricks</strong>. Sure tricks: the ${s('♠A-K')}, ${s('♥A-K')} and ${s('♦A')}: <strong>5</strong>. Dummy's clubs give four more once the ${s('♣A')} is gone, but you have only two clubs. When the defenders take the ${s('♣A')}, you'll need a way back to dummy: an <strong>entry</strong>. West leads the ${s('♠Q')}.`,
        `אתם בדרום, הכרוז ב-${bidHtml('3N')}: אתם צריכים <strong>9 לקיחות</strong>. לקיחות בטוחות: ${s('♠A-K')}, ${s('♥A-K')} וה-${s('♦A')}: <strong>5</strong>. הקלאבים של הדומם נותנים עוד ארבע אחרי שה-${s('♣A')} יוצא, אבל לכם יש רק שני קלאבים. כשהמגינים לוקחים את ה-${s('♣A')}, תצטרכו דרך לחזור לדומם: <strong>כניסה</strong>. מערב מוביל את ה-${s('♠Q')}.`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['entry', 'A', L("dummy's entry", 'הכניסה לדומם')], ['potential', 'K', L('a winner once the ♣A is gone', 'זוכה אחרי שה-♣A יוצא')], ['danger', 'A', L("defenders' ♣A", 'ה-♣A של המגינים')]],
      mark: (seat, suit, r, ctx) => {
        if (seat === 'N' && suit === 'S' && r === 'A') return 'entry';
        if (seat === 'N' && suit === 'C') return ctx.played.has('ECA') ? 'sure' : 'potential';
        if (seat === 'S' && ((suit === 'S' && r === 'K') || (suit === 'H' && 'AK'.includes(r)) || (suit === 'D' && r === 'A'))) return 'sure';
        if (seat === 'E' && suit === 'C' && r === 'A') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you win the first trick in dummy.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם זוכים בלקיחה הראשונה בדומם.`),
      tricks: [
        T(['WSQ', 'NS3', 'ES5', 'SSK'], `<strong>Win in your hand</strong> with the ${s('♠K')}, and keep dummy's ${s('♠A')}: it's your entry to the clubs later.`,
          `<strong>זכו ביד שלכם</strong> עם ה-${s('♠K')}, ושמרו את ה-${s('♠A')} של הדומם: זו הכניסה שלכם לקלאבים בהמשך.`),
        T(['SC7', 'WC3', 'NCT', 'EC6'], `Lead a club. East <strong>holds up</strong> the ${s('♣A')}, hoping to cut you off from dummy.`,
          `הובילו קלאב. מזרח <strong>משהה</strong> את ה-${s('♣A')}, בתקווה לנתק אתכם מהדומם.`),
        T(['NCJ', 'ECA', 'SC2', 'WC4'], `Another club: East wins the ${s('♣A')} on the second round. You have no clubs left, but dummy's ${s('♣K-Q-9')} are now winners.`,
          `עוד קלאב: מזרח זוכה ב-${s('♣A')} בסיבוב השני. לכם לא נשארו קלאבים, אבל ה-${s('♣K-Q-9')} של הדומם זוכים עכשיו.`),
        T(['ES6', 'SS2', 'WS4', 'NSA'], `East returns a spade, and the ${s('♠A')} wins <strong>in dummy</strong>: you're back where the clubs are.`,
          `מזרח מחזיר ספייד, וה-${s('♠A')} זוכה <strong>בדומם</strong>: חזרתם לאן שהקלאבים נמצאים.`),
        T(['NCK', 'ED2', 'SD3', 'WC5'], `The ${s('♣K')}.`, `ה-${s('♣K')}.`),
        T(['NCQ', 'ED8', 'SD6', 'WC8'], `The ${s('♣Q')}.`, `ה-${s('♣Q')}.`),
        T(['NC9', 'EH3', 'SH4', 'WD4'], `And the ${s('♣9')}: four club tricks.`, `וה-${s('♣9')}: ארבע לקיחות קלאב.`),
        T(['NH2', 'EHT', 'SHA', 'WH7'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
        T(['SHK', 'WH8', 'NH6', 'EHJ'], `The ${s('♥K')}.`, `ה-${s('♥K')}.`),
        T(['SDA', 'WDK', 'ND5', 'ED9'], `The ${s('♦A')}: that's your <strong>ninth trick</strong>.`, `ה-${s('♦A')}: זו <strong>הלקיחה התשיעית</strong> שלכם.`),
        T(['SDJ', 'WS9', 'ND7', 'EDQ'], `The rest go to the defenders.`, `את השאר לוקחים המגינים.`),
        T(['EHQ', 'SH5', 'WST', 'NH9'], `East's ${s('♥Q')}.`, `ה-${s('♥Q')} של מזרח.`),
        T(['EDT', 'SS7', 'WSJ', 'NS8'], `<strong>9 tricks</strong>: ${bidHtml('3N')} made, because dummy's ${s('♠A')} was still there after the ${s('♣A')} was gone.`,
          `<strong>9 לקיחות</strong>: ${bidHtml('3N')} בוצע, כי ה-${s('♠A')} של הדומם עוד היה שם אחרי שה-${s('♣A')} יצא.`),
      ],
      alt: {
        button: L('What if you win the first trick in dummy?', 'ומה אם זוכים בלקיחה הראשונה בדומם?'),
        startNote: L(`This time you win the first trick with dummy's ${s('♠A')}. Press <strong>Next card</strong>.`, `הפעם אתם זוכים בלקיחה הראשונה עם ה-${s('♠A')} של הדומם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WSQ', 'NSA', 'ES5', 'SS2'], `You win with dummy's ${s('♠A')}: dummy's only entry is gone.`, `אתם זוכים עם ה-${s('♠A')} של הדומם: הכניסה היחידה לדומם הלכה.`),
          T(['NCK', 'EC6', 'SC2', 'WC3'], `Dummy leads the ${s('♣K')}. East holds up.`, `הדומם מוביל את ה-${s('♣K')}. מזרח משהה.`),
          T(['NCQ', 'ECA', 'SC7', 'WC4'], `East takes the ${s('♣A')} on the second round.`, `מזרח לוקח את ה-${s('♣A')} בסיבוב השני.`),
          T(['ES6', 'SSK', 'WS4', 'NS3'], `East returns a spade and you win the ${s('♠K')}, <strong>in your hand</strong>. Dummy's ${s('♣J-10-9')} are winners, but you have no clubs to lead to them and no way to reach dummy.`,
            `מזרח מחזיר ספייד ואתם זוכים ב-${s('♠K')}, <strong>ביד שלכם</strong>. ה-${s('♣J-10-9')} של הדומם זוכים, אבל אין לכם קלאב להוביל אליהם ואין דרך להגיע לדומם.`),
          T(['SHA', 'WH7', 'NH2', 'EH3'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
          T(['SHK', 'WH8', 'NH6', 'EHT'], `The ${s('♥K')}.`, `ה-${s('♥K')}.`),
          T(['SDA', 'WD4', 'ND5', 'ED2'], `The ${s('♦A')}. That's only six tricks.`, `ה-${s('♦A')}. זה רק שש לקיחות.`),
          T(['SD3', 'WDK', 'ND7', 'ED8'], `You have to give up the lead: West wins the ${s('♦K')}.`, `אתם חייבים למסור את ההובלה: מערב זוכה ב-${s('♦K')}.`),
          T(['WSJ', 'NS8', 'EHJ', 'SS7'], `West cashes the spades.`, `מערב מממש את הספיידים.`),
          T(['WST', 'NH9', 'ED9', 'SH4'], `The ${s('♠10')}.`, `ה-${s('♠10')}.`),
          T(['WS9', 'NC9', 'EDT', 'SH5'], `The ${s('♠9')}: five tricks for the defenders, <strong>down one</strong>. Dummy's clubs win the last two tricks, too late.`,
            `ה-${s('♠9')}: חמש לקיחות למגינים, <strong>נפילה של לקיחה אחת</strong>. הקלאבים של הדומם זוכים בשתי הלקיחות האחרונות, מאוחר מדי.`),
        ],
      },
    };
  },

  // Ruffing a loser in dummy, 5-3 fit: dummy has only three trumps, so the heart must be ruffed
  // before trumps are drawn. The "what if" draws trumps first and goes down one.
  'discard-ruff': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '876', H: '654', D: '32', C: 'AJ765' },
        W: { S: 'A54', H: 'KQ9', D: 'J987', C: '984' },
        E: { S: '32', H: 'JT87', D: 'T654', C: 'KQT' },
        S: { S: 'KQJT9', H: 'A32', D: 'AKQ', C: '32' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { seats: ['N'], suit: 'S', label: L("Dummy's trumps left", 'שליטים שנשארו לדומם') },
      intro: L(`You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You must lose the ${s('♠A')}, a club and two hearts. Dummy has three hearts, like you, so it can't ruff your third heart yet. But you have <strong>three diamond winners</strong> and dummy has only two diamonds: on the third one, dummy throws a heart. <strong>Discard first, then ruff, then draw trumps.</strong>`,
        `אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. אתם חייבים להפסיד את ה-${s('♠A')}, קלאב ושני הארט. לדומם יש שלושה הארט, כמו לכם, ולכן הוא עוד לא יכול לחתוך את ההארט השלישי שלכם. אבל יש לכם <strong>שלושה זוכים בדיאמונד</strong>, ולדומם רק שני דיאמונד: על השלישי הדומם משליך הארט. <strong>קודם משליכים, אחר כך חותכים, ורק אז מוציאים שליטים.</strong>`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '3', L('a loser to ruff in dummy', 'מפסיד לחיתוך בדומם')], ['danger', 'A', L("defenders' trump", 'שליט של המגינים')], ['loser', '2', L("a loser you can't avoid", 'מפסיד שאי אפשר להימנע ממנו')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && suit === 'H') return r === 'A' ? 'sure' : r === '3' ? 'potential' : 'loser';
        if (seat === 'S' && suit === 'D') return 'sure';
        if (seat === 'S' && suit === 'C' && r === '3') return 'loser';
        if (seat === 'N' && suit === 'C' && r === 'A') return 'sure';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you draw trumps first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מוציאים שליטים קודם.`),
      tricks: [
        T(['WHK', 'NH4', 'EH7', 'SHA'], `West leads the ${s('♥K')} and you win the ${s('♥A')}.`, `מערב מוביל את ה-${s('♥K')} ואתם זוכים ב-${s('♥A')}.`),
        T(['SDA', 'WD7', 'ND2', 'ED4'], `<strong>Don't touch trumps yet.</strong> Cash the ${s('♦A')}.`, `<strong>אל תיגעו עדיין בשליטים.</strong> ממשו את ה-${s('♦A')}.`),
        T(['SDK', 'WD8', 'ND3', 'ED5'], `The ${s('♦K')}. Dummy has no diamonds left.`, `ה-${s('♦K')}. לדומם לא נשארו דיאמונד.`),
        T(['SDQ', 'WD9', 'NH5', 'ED6'], `The ${s('♦Q')}, and <strong>dummy discards a heart</strong>. Now dummy has only two hearts.`, `ה-${s('♦Q')}, ו<strong>הדומם משליך הארט</strong>. עכשיו לדומם יש רק שני הארט.`),
        T(['SH2', 'WHQ', 'NH6', 'EH8'], `Give up a heart: West wins the ${s('♥Q')}. Dummy is now out of hearts.`, `מסרו הארט: מערב זוכה ב-${s('♥Q')}. עכשיו לדומם אין הארט.`),
        T(['WSA', 'NS6', 'ES2', 'SS9'], `West plays the ${s('♠A')} and another trump, to take dummy's trumps away.`, `מערב משחק את ה-${s('♠A')} ועוד שליט, כדי לקחת לדומם את השליטים.`),
        T(['WS5', 'NS7', 'ES3', 'SST'], `You win, and dummy still has the ${s('♠8')}.`, `אתם זוכים, ולדומם עוד נשאר ה-${s('♠8')}.`),
        T(['SH3', 'WH9', 'NS8', 'EHT'], `Lead your last heart and <strong>ruff it in dummy</strong>. The loser is gone.`, `הובילו את ההארט האחרון שלכם ו<strong>חתכו אותו בדומם</strong>. המפסיד נעלם.`),
        T(['NCA', 'ECT', 'SC2', 'WC4'], `Dummy's ${s('♣A')}.`, `ה-${s('♣A')} של הדומם.`),
        T(['NC5', 'ECQ', 'SC3', 'WC8'], `You lose a club, the defenders' third and last trick.`, `אתם מפסידים קלאב, הלקיחה השלישית והאחרונה של המגינים.`),
        T(['ECK', 'SSJ', 'WC9', 'NC6'], `You ruff East's club.`, `אתם חותכים את הקלאב של מזרח.`),
        T(['SSQ', 'WS4', 'NC7', 'EDT'], `<strong>Now</strong> draw trumps: West's last trump falls.`, `<strong>עכשיו</strong> מוציאים שליטים: השליט האחרון של מערב נופל.`),
        T(['SSK', 'WDJ', 'NCJ', 'EHJ'], `<strong>10 tricks</strong>: ${bidHtml('4S')} made. Dummy threw a heart on the diamonds, then ruffed a heart, and trumps were drawn last.`,
          `<strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. הדומם השליך הארט על הדיאמונד, אחר כך חתך הארט, והשליטים יצאו בסוף.`),
      ],
      alt: {
        button: L('What if you draw trumps first?', 'ומה אם מוציאים שליטים קודם?'),
        startNote: L(`This time you draw trumps first. Press <strong>Next card</strong>.`, `הפעם אתם מוציאים שליטים קודם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WHK', 'NH4', 'EH7', 'SHA'], `You win the ${s('♥A')}.`, `אתם זוכים ב-${s('♥A')}.`),
          T(['SSK', 'WSA', 'NS6', 'ES2'], `You start drawing trumps. West wins the ${s('♠A')}.`, `אתם מתחילים להוציא שליטים. מערב זוכה ב-${s('♠A')}.`),
          T(['WHQ', 'NH5', 'EH8', 'SH2'], `West cashes the ${s('♥Q')}.`, `מערב מממש את ה-${s('♥Q')}.`),
          T(['WH9', 'NH6', 'EHT', 'SH3'], `And leads another heart: East wins the ${s('♥10')}. Dummy still had three hearts, so it couldn't ruff. You still have a club to lose: <strong>down one</strong>. Throw dummy's heart on the diamonds and ruff before you draw trumps.`,
            `ומוביל עוד הארט: מזרח זוכה ב-${s('♥10')}. לדומם עוד היו שלושה הארט, ולכן הוא לא יכול היה לחתוך. ועוד נשאר לכם קלאב להפסיד: <strong>נפילה של לקיחה אחת</strong>. השליכו את ההארט של הדומם על הדיאמונד וחתכו לפני שמוציאים שליטים.`),
        ],
      },
    };
  },
  'ruff-53': () => {
    const s = colorSuits;
    const T = (cards, en, he) => ({ cards, note: L(en, he) });
    return {
      hands: {
        N: { S: '754', H: '76', D: 'A32', C: 'AK842' },
        W: { S: 'A98', H: 'JT98', D: 'KQJT', C: '63' },
        E: { S: 'T6', H: 'Q542', D: '975', C: 'QJT5' },
        S: { S: 'KQJ32', H: 'AK3', D: '864', C: '97' },
      },
      names: SEAT_LABELS(),
      dealer: 2, auction: ['1S', 'P', '2C', 'P', '2S', 'P', '4S', 'P', 'P', 'P'], contract: '4S',
      count: { seats: ['N'], suit: 'S', label: L("Dummy's trumps left", 'שליטים שנשארו לדומם') },
      intro: L(`<strong>A 5-3 fit.</strong> You are South, declarer in ${bidHtml('4S')}: you need <strong>10 tricks</strong>. You must lose the ${s('♠A')} and two diamonds, so you can't also lose the ${s('♥3')}: ruff it in dummy. But dummy has only <strong>three trumps</strong>, and the defenders have five: if you draw three rounds first, dummy has none left. <strong>Ruff first, then draw trumps.</strong>`,
        `<strong>התאמה 5-3.</strong> אתם בדרום, הכרוז ב-${bidHtml('4S')}: אתם צריכים <strong>10 לקיחות</strong>. אתם חייבים להפסיד את ה-${s('♠A')} ושני דיאמונדים, ולכן אסור להפסיד גם את ה-${s('♥3')}: חתכו אותו בדומם. אבל לדומם יש רק <strong>שלושה שליטים</strong>, ולמגינים חמישה: אם תוציאו קודם שלושה סיבובים, לדומם לא יישאר שליט. <strong>קודם חותכים, אחר כך מוציאים שליטים.</strong>`),
      legend: [['sure', 'A', L('sure trick', 'לקיחה בטוחה')], ['potential', '3', L('a loser to ruff in dummy', 'מפסיד לחיתוך בדומם')], ['danger', 'A', L("defenders' trump", 'שליט של המגינים')], ['loser', '6', L("a loser you can't avoid", 'מפסיד שאי אפשר להימנע ממנו')]],
      mark: (seat, suit, r) => {
        if (seat === 'S' && suit === 'H') return r === '3' ? 'potential' : 'sure';
        if (seat === 'N' && ((suit === 'D' && r === 'A') || (suit === 'C' && 'AK'.includes(r)))) return 'sure';
        if ((seat === 'W' || seat === 'E') && suit === 'S') return 'danger';
        if (seat === 'S' && suit === 'D' && '64'.includes(r)) return 'loser';
      },
      startNote: L(`Press <strong>Next card</strong> to play the hand the right way, or see what happens if you draw trumps first.`, `לחצו על <strong>הקלף הבא</strong> כדי לשחק את היד נכון, או ראו מה קורה אם מוציאים שליטים קודם.`),
      tricks: [
        T(['WDK', 'NDA', 'ED5', 'SD8'], `West leads the ${s('♦K')} and dummy wins the ${s('♦A')}.`, `מערב מוביל את ה-${s('♦K')} והדומם זוכה ב-${s('♦A')}.`),
        T(['NH6', 'EH2', 'SHA', 'WH8'], `<strong>Don't touch trumps yet.</strong> A heart to the ${s('♥A')}.`, `<strong>אל תיגעו עדיין בשליטים.</strong> הארט ל-${s('♥A')}.`),
        T(['SHK', 'WH9', 'NH7', 'EH4'], `The ${s('♥K')}. Dummy has no hearts left.`, `ה-${s('♥K')}. לדומם לא נשארו הארט.`),
        T(['SH3', 'WHT', 'NS4', 'EH5'], `Lead the ${s('♥3')} and <strong>ruff it in dummy</strong>. The loser is gone.`, `הובילו את ה-${s('♥3')} ו<strong>חתכו אותו בדומם</strong>. המפסיד נעלם.`),
        T(['NS5', 'ES6', 'SSK', 'WSA'], `<strong>Now</strong> draw trumps. West wins the ${s('♠A')}.`, `<strong>עכשיו</strong> מוציאים שליטים. מערב זוכה ב-${s('♠A')}.`),
        T(['WDQ', 'ND2', 'ED7', 'SD6'], `West cashes the ${s('♦Q')}.`, `מערב מממש את ה-${s('♦Q')}.`),
        T(['WDJ', 'ND3', 'ED9', 'SD4'], `And the ${s('♦J')}: that's three tricks for the defenders, and the last one.`, `וגם את ה-${s('♦J')}: שלוש לקיחות למגינים, וזו האחרונה.`),
        T(['WC3', 'NCA', 'EC5', 'SC7'], `West switches to a club; dummy wins the ${s('♣A')}.`, `מערב עובר לקלאב; הדומם זוכה ב-${s('♣A')}.`),
        T(['NS7', 'EST', 'SSQ', 'WS9'], `Back to drawing trumps: East's last trump falls.`, `חזרה להוצאת שליטים: השליט האחרון של מזרח נופל.`),
        T(['SC9', 'WC6', 'NCK', 'ECT'], `The ${s('♣K')}.`, `ה-${s('♣K')}.`),
        T(['NC8', 'ECJ', 'SS2', 'WHJ'], `You ruff a club.`, `אתם חותכים קלאב.`),
        T(['SSJ', 'WS8', 'NC2', 'EHQ'], `The ${s('♠J')} takes West's last trump.`, `ה-${s('♠J')} לוקח את השליט האחרון של מערב.`),
        T(['SS3', 'WDT', 'NC4', 'ECQ'], `<strong>10 tricks</strong>: ${bidHtml('4S')} made. The heart was ruffed while dummy still had trumps.`,
          `<strong>10 לקיחות</strong>: ${bidHtml('4S')} בוצע. ההארט נחתך כשלדומם עוד היו שליטים.`),
      ],
      alt: {
        button: L('What if you draw trumps first?', 'ומה אם מוציאים שליטים קודם?'),
        startNote: L(`This time you draw trumps first. Press <strong>Next card</strong>.`, `הפעם אתם מוציאים שליטים קודם. לחצו על <strong>הקלף הבא</strong>.`),
        tricks: [
          T(['WDK', 'NDA', 'ED5', 'SD8'], `Dummy wins the ${s('♦A')}.`, `הדומם זוכה ב-${s('♦A')}.`),
          T(['NS4', 'ES6', 'SSK', 'WSA'], `You start drawing trumps. West wins the ${s('♠A')} and returns a trump.`, `אתם מתחילים להוציא שליטים. מערב זוכה ב-${s('♠A')} ומחזיר שליט.`),
          T(['WS9', 'NS5', 'EST', 'SSQ'], `Round 2: dummy has one trump left.`, `סיבוב 2: לדומם נשאר שליט אחד.`),
          T(['SSJ', 'WS8', 'NS7', 'EC5'], `Round 3 takes the defenders' last trump, but <strong>also dummy's last trump</strong>.`, `סיבוב 3 לוקח את השליט האחרון של המגינים, אבל <strong>גם את השליט האחרון של הדומם</strong>.`),
          T(['SHA', 'WH8', 'NH6', 'EH2'], `The ${s('♥A')}.`, `ה-${s('♥A')}.`),
          T(['SHK', 'WH9', 'NH7', 'EH4'], `The ${s('♥K')}.`, `ה-${s('♥K')}.`),
          T(['SH3', 'WHT', 'NC2', 'EHQ'], `The ${s('♥3')}: dummy has no trump to ruff it with, and East wins the ${s('♥Q')}.`, `ה-${s('♥3')}: לדומם אין שליט לחתוך בו, ומזרח זוכה ב-${s('♥Q')}.`),
          T(['ED7', 'SD6', 'WDQ', 'ND2'], `East leads a diamond: West wins the ${s('♦Q')}.`, `מזרח מוביל דיאמונד: מערב זוכה ב-${s('♦Q')}.`),
          T(['WDJ', 'ND3', 'ED9', 'SD4'], `And the ${s('♦J')}: <strong>four tricks</strong> for the defenders, <strong>down one</strong>. With a 5-3 fit, ruff before you draw three rounds of trumps.`,
            `וגם ב-${s('♦J')}: <strong>ארבע לקיחות</strong> למגינים, <strong>נפילה של לקיחה אחת</strong>. בהתאמה 5-3, חתכו לפני שמוציאים שלושה סיבובי שליטים.`),
        ],
      },
    };
  },
};

const Learn = (() => {
  let index = Math.min(Math.max(Number(Saved.get('lesson')) || 0, 0), LESSONS.length - 1);

  function render() {
    Saved.set('lesson', index);
    // The lesson picker: the current lesson on a button that opens the list of all lessons.
    const menu = document.getElementById('lesson-menu');
    const name = (lesson, i) => `<bdi>${i + 1}.</bdi> ${lesson.title}`;
    menu.innerHTML = `
      <button class="menu-button" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${L('Choose a lesson', 'בחירת שיעור')}">
        <span>${name(LESSONS[index], index)}</span> <span class="caret" aria-hidden="true">▾</span>
      </button>
      <div class="menu-list" hidden>
        ${LESSONS.map((lesson, i) => `<button type="button" data-lesson-index="${i}" class="${i === index ? 'active' : ''}">${name(lesson, i)}</button>`).join('')}
      </div>`;
    menu.querySelectorAll('[data-lesson-index]').forEach(btn => btn.addEventListener('click', () => go(Number(btn.dataset.lessonIndex))));

    const lesson = LESSONS[index];
    const tryLabels = L(
      { hcp: 'Practice counting points', opening: 'Practice opening bids', responding: 'Practice responding', rebid: "Practice opener's rebids", rrebid: "Practice responder's rebids", overcalls: 'Practice overcalls', conventions: 'Practice conventions', defense: 'Practice opening leads', declarer: 'Practice declarer play', advanced: 'Practice advanced techniques', play: 'Play a hand' },
      { hcp: 'תרגול ספירת נקודות', opening: 'תרגול הכרזות פתיחה', responding: 'תרגול תשובות', rebid: 'תרגול הכרזה חוזרת של הפותח', rrebid: 'תרגול הכרזה חוזרת של המשיב', overcalls: 'תרגול הכרזות התערבות', conventions: 'תרגול מוסכמות', defense: 'תרגול הובלות פתיחה', declarer: 'תרגול משחק הכרוז', advanced: 'תרגול טכניקות מתקדמות', play: 'שחקו יד' });
    document.getElementById('lesson-body').innerHTML = `
      <div class="eyebrow">${lesson.glossary ? L('Reference', 'עזר') : L(`Lesson ${index + 1} of ${LESSONS.length - 1}`, `שיעור ${index + 1} מתוך ${LESSONS.length - 1}`)}</div>
      <h2>${lesson.title}</h2>
      ${lesson.body}
      ${lesson.tryIt ? `<p class="lesson-try"><button class="btn" data-goto="${lesson.tryIt}" data-lesson="${index}">${tryLabels[lesson.tryIt]} ${L('→', '←')}</button></p>` : ''}
      <div class="lesson-nav">
        <button class="btn secondary" id="lesson-prev" ${index === 0 ? 'disabled' : ''}>${L('← Previous', '→ הקודם')}</button>
        <button class="btn" id="lesson-next" ${index === LESSONS.length - 1 ? 'disabled' : ''}>${L('Next →', 'הבא ←')}</button>
      </div>`;
    // Each technique's part ends with a button to its practice hands in the Declarer Play tab.
    document.querySelectorAll('#lesson-body .part-practice').forEach(p => {
      if (p.dataset.tab === 'defense') { // the selected opening-lead hands in the Defense tab
        const n = typeof LeadTrainer !== 'undefined' ? LeadTrainer.count(p.dataset.topic) : 0;
        if (!n) return p.remove();
        const label = LeadTrainer.label(p.dataset.topic);
        p.innerHTML = `<button class="btn" type="button" data-goto="defense" data-topic="${p.dataset.topic}" data-lesson="${index}">${L(`Practice hands: ${label} (${n}) →`, `ידיים לתרגול: ${label} (${n}) ←`)}</button>`;
        return;
      }
      const t = typeof DECLARER_TOPICS !== 'undefined' && DECLARER_TOPICS[p.dataset.topic];
      if (!t || !t.puzzles.length) return p.remove();
      p.innerHTML = `<button class="btn" type="button" data-goto="declarer" data-topic="${p.dataset.topic}" data-lesson="${index}">${L(`Practice hands: ${t.label} (${t.puzzles.length}) →`, `ידיים לתרגול: ${t.label} (${t.puzzles.length}) ←`)}</button>`;
    });
    if (lesson.parts) splitParts();
    // Mark the glossary words before the pictures are added, so only the lesson's text is marked.
    Glossary.hide();
    if (lesson.glossary) document.querySelectorAll('#lesson-body .glossary-page').forEach(Glossary.mount);
    else Glossary.mark(document.getElementById('lesson-body'));
    document.querySelectorAll('#lesson-body .ladder').forEach(ladder => {
      const caption = ladder.nextElementSibling;
      ladder.querySelectorAll('.step').forEach(step => {
        const show = () => {
          caption.innerHTML = STRAIN_NOTES[step.dataset.strain];
          ladder.querySelectorAll('.step').forEach(x => x.classList.toggle('active', x === step));
          ladder.classList.add('has-active');
        };
        step.addEventListener('mouseenter', show);
        step.addEventListener('focus', show);
      });
      const reset = () => {
        if (ladder.contains(document.activeElement)) return;
        caption.innerHTML = STRAIN_HINT;
        ladder.classList.remove('has-active');
        ladder.querySelectorAll('.step').forEach(x => x.classList.remove('active'));
      };
      ladder.addEventListener('mouseleave', reset);
      ladder.addEventListener('focusout', () => setTimeout(reset));
    });
    document.querySelectorAll('#lesson-body .deck-figure').forEach(fig => {
      for (const suit of SUITS) {
        const row = document.createElement('div');
        row.className = 'deck-row';
        row.innerHTML = `<span class="deck-suit">${SUIT_NAME[suit][0].toUpperCase() + SUIT_NAME[suit].slice(1)}</span>`;
        renderFan(row, RANKS.slice().reverse().map(rank => ({ suit, rank, value: RANKS.indexOf(rank) + 2 })));
        fig.appendChild(row);
      }
    });
    document.querySelectorAll('#lesson-body .trick-demo').forEach(TrickDemo.mount);
    document.querySelectorAll('#lesson-body .score-demo').forEach(ScoreDemo.mount);
    document.querySelectorAll('#lesson-body .shape-examples').forEach(ShapeExamples.mount);
    document.querySelectorAll('#lesson-body .roles-demo').forEach(RolesDemo.mount);
    document.querySelectorAll('#lesson-body .auction-picture').forEach(AuctionPicture.mount);
    document.querySelectorAll('#lesson-body .trick-picture').forEach(TrickPicture.mount);
    document.querySelectorAll('#lesson-body .plan-example').forEach(PlanExample.mount);
    document.querySelectorAll('#lesson-body .lead-quiz').forEach(LeadQuiz.mount);
    document.querySelectorAll('#lesson-body .deal-example').forEach(box => dealExample(DEAL_EXAMPLES[box.dataset.deal]())(box));
    document.querySelectorAll('#lesson-body .bid-example').forEach(box => bidExample(BID_EXAMPLES[box.dataset.bid]())(box));
    document.querySelectorAll('#lesson-body [data-opening]').forEach(b => b.addEventListener('click', () => OpeningExamples.show(b.dataset.opening, b.innerHTML)));
    document.querySelectorAll('#lesson-body [data-overcall]').forEach(b => b.addEventListener('click', () => OvercallExamples.show(b.dataset.overcall, b.innerHTML)));
    document.querySelectorAll('#lesson-body [data-response]').forEach(b => b.addEventListener('click', () => ResponseExamples.show(b.dataset.response, b.innerHTML)));
    document.querySelectorAll('#lesson-body [data-balanced]').forEach(b => b.addEventListener('click', BalancedRanges.show));
    document.querySelectorAll('#lesson-body [data-overcall-balanced]').forEach(b => b.addEventListener('click', OvercallBalanced.show));
    document.querySelectorAll('#lesson-body [data-strong2c]').forEach(b => b.addEventListener('click', Strong2C.show));
    // A link to a heading further on in the same lesson.
    document.querySelectorAll('#lesson-body [data-jump]').forEach(b => b.addEventListener('click', () =>
      document.getElementById(b.dataset.jump)?.scrollIntoView({ block: 'start', behavior: 'smooth' })));
    document.querySelectorAll('#lesson-body [data-finesse]').forEach(b => b.addEventListener('click', () => FinesseLayouts.show(b.dataset.finesse)));
    const auctionDemo = document.querySelector('#lesson-body .auction-demo');
    if (auctionDemo) AuctionDemo.mount(auctionDemo);
    const demo = document.querySelector('#lesson-body .deal-demo');
    if (demo) DealDemo.mount(demo);
    document.getElementById('lesson-prev').addEventListener('click', () => go(index - 1));
    document.getElementById('lesson-next').addEventListener('click', () => go(index + 1));
  }

  // A lesson with `parts: true` is shown one part at a time: the text before the first <h3> is the
  // Overview, and each <h3> starts a part. A bar of buttons (pills) under the top bar picks the
  // part; it stays in view while you scroll. A paragraph with class "lesson-outro" is shown under
  // every part.
  function splitParts() {
    const body = document.getElementById('lesson-body');
    const h2 = body.querySelector('h2');
    const nodes = [];
    for (let n = h2.nextElementSibling; n && !n.matches('.lesson-try, .lesson-nav'); n = n.nextElementSibling) nodes.push(n);
    const outro = nodes.filter(n => n.classList.contains('lesson-outro'));
    const parts = [{ name: L('Overview', 'סקירה'), nodes: [] }];
    nodes.filter(n => !outro.includes(n)).forEach(n => {
      if (n.tagName === 'H3') parts.push({ name: n.textContent, level: PART_LEVELS[n.dataset.key], nodes: [] });
      parts[parts.length - 1].nodes.push(n);
    });
    // Lessons whose parts have levels: the Overview counts as basic, and a legend sits beside the heading.
    if (parts.some(p => p.level)) {
      parts[0].level = 'basic';
      const head = document.createElement('div');
      head.className = 'lesson-head';
      const eyebrow = body.querySelector('.eyebrow');
      eyebrow.before(head);
      head.append(eyebrow);
      head.insertAdjacentHTML('beforeend', levelLegend());
    }
    const key = 'lesson-part-' + index;
    let current = Math.min(Number(Saved.get(key)) || 0, parts.length - 1);

    const bar = document.createElement('nav');
    bar.className = 'part-bar';
    bar.setAttribute('aria-label', L('Parts of this lesson', 'חלקי השיעור'));
    // A chevron pointing left or right on the screen (an SVG, so right-to-left text can't mirror it).
    const chevron = right => `<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="${right ? 'M6 3l5 5-5 5' : 'M10 3L5 8l5 5'}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const rtl = document.documentElement.dir === 'rtl';
    bar.innerHTML = `
      <button class="part-arrow start" type="button" tabindex="-1" aria-hidden="true">${chevron(rtl)}</button>
      <div class="part-pills">${parts.map((p, i) => `<button class="part-pill" type="button" data-part="${i}">${levelDot(p.level)}${p.name}</button>`).join('')}</div>
      <button class="part-arrow end" type="button" tabindex="-1" aria-hidden="true">${chevron(!rtl)}</button>
      <span class="part-count" aria-hidden="true"></span>`;
    h2.after(bar);

    let at = bar;
    const sections = parts.map((p, i) => {
      const sec = document.createElement('section');
      sec.className = 'lesson-part';
      sec.append(...p.nodes);
      if (i === 0) { // the Overview ends with the list of the other parts
        const list = document.createElement('div');
        list.className = 'part-list';
        list.innerHTML = `<p><strong>${L('In this lesson:', 'בשיעור הזה:')}</strong></p>
          <ol>${parts.slice(1).map((q, j) => `<li><button class="part-link" type="button" data-part-go="${j + 1}">${levelDot(q.level)}${q.name}</button></li>`).join('')}</ol>`;
        sec.append(list);
      }
      if (i < parts.length - 1) {
        const next = document.createElement('p');
        next.className = 'part-next';
        next.innerHTML = `<button class="btn secondary" type="button" data-part-go="${i + 1}">${L(`Next: ${parts[i + 1].name} →`, `הבא: ${parts[i + 1].name} ←`)}</button>`;
        sec.append(next);
      }
      at.after(sec);
      at = sec;
      return sec;
    });
    at.after(...outro);

    const pills = bar.querySelector('.part-pills');
    // Arrows and faded edges show that more pills are hidden to the side (on a phone).
    const update = () => {
      const max = pills.scrollWidth - pills.clientWidth, pos = Math.abs(pills.scrollLeft);
      bar.classList.toggle('more-start', pos > 2);
      bar.classList.toggle('more-end', pos < max - 2);
    };
    const show = (i, scroll) => {
      current = i;
      Saved.set(key, i);
      sections.forEach((sec, j) => (sec.hidden = j !== i));
      bar.querySelectorAll('.part-pill').forEach((b, j) => {
        b.classList.toggle('active', j === i);
        if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      bar.querySelector('.part-count').textContent = `${i + 1}/${parts.length}`;
      const pill = bar.querySelectorAll('.part-pill')[i];
      const pr = pill.getBoundingClientRect(), br = pills.getBoundingClientRect();
      if (pr.left < br.left || pr.right > br.right) pills.scrollBy({ left: pr.left + pr.width / 2 - (br.left + br.width / 2) });
      // Back to the top of the part if you had scrolled past it.
      const gap = sections[i].getBoundingClientRect().top - bar.getBoundingClientRect().bottom;
      if (scroll && gap < 0) {
        window.scrollTo({ top: window.scrollY + sections[i].getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 8, behavior: 'smooth' });
      }
    };
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-part], [data-part-go]');
      if (b) show(Number(b.dataset.part ?? b.dataset.partGo), true);
    });
    bar.querySelectorAll('.part-arrow').forEach(arrow => arrow.addEventListener('click', () => {
      const dir = (arrow.classList.contains('end') ? 1 : -1) * (rtl ? -1 : 1);
      pills.scrollBy({ left: dir * pills.clientWidth * 0.7, behavior: 'smooth' });
    }));
    pills.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(pills);
    show(current, false);
    update();
  }

  // Open the lesson part whose heading has data-key="key" (the Declarer Play tab's "Read the lesson").
  function openPart(key) {
    const i = LESSONS.findIndex(lesson => lesson.body.includes(`<h3 data-key="${key}">`));
    if (i < 0) return;
    const body = LESSONS[i].body;
    Saved.set('lesson-part-' + i, body.slice(0, body.indexOf(`<h3 data-key="${key}">`)).split('<h3').length); // the Overview is part 0
    showTab('learn');
    go(i);
  }

  function go(i) {
    index = Math.max(0, Math.min(LESSONS.length - 1, i));
    render();
    document.getElementById('lesson-body').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  // A practice tab that a lesson links to shows a bar for getting back to the lessons: the lesson
  // you came from (or, if you opened the tab some other way, the first lesson that links to it),
  // or the one before or after it.
  const cameFrom = {};

  function showReturnBar(tab, from) {
    hideReturnBar();
    if (from !== undefined) cameFrom[tab] = from;
    from = cameFrom[tab] ?? LESSONS.findIndex(lesson => lesson.tryIt === tab);
    const panel = document.getElementById('tab-' + tab);
    if (!panel || from < 0) return;
    const bar = document.createElement('div');
    bar.className = 'lesson-return';
    bar.innerHTML = `
      <span class="muted small">${L(`Lesson ${from + 1}: ${LESSONS[from].title}`, `שיעור ${from + 1}: ${LESSONS[from].title}`)}</span>
      <span class="lesson-return-buttons">
        <button class="btn secondary" type="button" data-to="${from - 1}" ${from === 0 ? 'disabled' : ''}>${L('← Previous lesson', '→ השיעור הקודם')}</button>
        <button class="btn" type="button" data-to="${from}">${L('Back to the lesson', 'חזרה לשיעור')}</button>
        <button class="btn secondary" type="button" data-to="${from + 1}" ${from === LESSONS.length - 1 ? 'disabled' : ''}>${L('Next lesson →', 'השיעור הבא ←')}</button>
      </span>`;
    bar.addEventListener('click', e => {
      const btn = e.target.closest('[data-to]');
      if (!btn) return;
      hideReturnBar();
      showTab('learn');
      go(Number(btn.dataset.to));
    });
    panel.prepend(bar);
  }

  function hideReturnBar() {
    document.querySelectorAll('.lesson-return').forEach(bar => bar.remove());
  }

  return { init: render, showReturnBar, openPart, showGlossary: () => go(LESSONS.length - 1) };
})();
