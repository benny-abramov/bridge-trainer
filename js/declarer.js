// Declarer play: seventeen techniques in four groups, each with a short reminder and practice hands.
// The hands come from practice/declarer-play.txt (via js/practice-data.js); the puzzle player and
// the perfect-defense solver are in js/advanced.js.

const DECLARER_GROUPS = [
  { label: L('Basic suit play', 'משחק בסדרה'), topics: ['develop', 'finesse', 'holdup', 'duck'] },
  { label: L('Trump contracts', 'חוזים בשליט'), topics: ['draw', 'ruff', 'discard', 'crossruff'] },
  { label: L('Advanced play', 'משחק מתקדם'), topics: ['safety', 'reversal', 'danger', 'trumps', 'timing', 'entryplays', 'loseronloser'] },
  { label: L('Expert play', 'משחק מומחים'), topics: ['squeeze', 'endplay'] },
];

// Each technique's name and a short reminder of the idea; the full explanation, with example deals,
// is in the lesson part with the same key (lessons 14 and 17), which the reminder links to.
const DECLARER_SECTIONS = {
  develop: {
    label: L('Developing suits', 'פיתוח סדרות'),
    summary: L(`<p>When your sure tricks aren't enough, <strong>develop</strong> more: drive out the defenders' high cards (<em>promotion</em>), or play a long suit until they run out (<em>length</em>). Start early, while you still have stoppers, and keep an entry to the long hand.</p>`,
      `<p>כשהלקיחות הבטוחות לא מספיקות, <strong>פתחו</strong> עוד: הוציאו את הקלפים הגבוהים של המגינים (<em>קידום</em>), או שחקו סדרה ארוכה עד שלהם נגמרים הקלפים (<em>אורך</em>). התחילו מוקדם, כל עוד יש לכם עוצרים, ושמרו כניסה ליד הארוכה.</p>`),
  },
  finesse: {
    label: L('Finesses', 'עקיפות'),
    summary: L(`<p>A <strong>finesse</strong> wins a trick with a card that isn't the highest. <strong>Lead from the opposite hand toward the card you hope will win</strong>, so the defender with the missing honor has to play first. Keep the entries you need to repeat it.</p>`,
      `<p><strong>עקיפה</strong> זוכה בלקיחה עם קלף שאינו הגבוה ביותר. <strong>הובילו מהיד שממול לעבר הקלף שאתם מקווים שיזכה</strong>, כך שהמגן שמחזיק את ההונור החסר חייב לשחק קודם. שמרו את הכניסות שצריך כדי לחזור עליה.</p>`),
  },
  draw: {
    label: L('Drawing trumps', 'הוצאת שליטים'),
    summary: L(`<p><strong>Draw trumps</strong> so the defenders can't ruff your winners: count their trumps and stop when they're all gone. Wait when you need dummy's trumps for ruffing.</p>`,
      `<p><strong>הוציאו שליטים</strong> כדי שהמגינים לא יוכלו לחתוך את הזוכים שלכם: ספרו את השליטים שלהם ועצרו כשכולם יצאו. חכו עם זה כשאתם צריכים את השליטים של הדומם לחיתוך.</p>`),
  },
  ruff: {
    label: L('Ruffing in dummy', 'חיתוך בדומם'),
    summary: L(`<p>Ruff your losers in the hand with <strong>fewer trumps</strong> (usually dummy): each ruff there is an extra trick. Ruff <strong>before</strong> drawing trumps, or dummy's trumps disappear.</p>`,
      `<p>חתכו את המפסידים ביד עם <strong>פחות שליטים</strong> (בדרך כלל הדומם): כל חיתוך שם הוא לקיחה נוספת. חתכו <strong>לפני</strong> שאתם מוציאים שליטים, אחרת השליטים של הדומם ייעלמו.</p>`),
  },
  discard: {
    label: L('Discarding losers', 'השלכת מפסידים'),
    summary: L(`<p>When dummy has as many cards in a suit as you, it can't ruff yet. First <strong>discard</strong> one of dummy's cards in that suit on an extra winner in your hand, then ruff. Do both <strong>before</strong> drawing trumps.</p>`,
      `<p>כשלדומם יש בסדרה אותו מספר קלפים כמו לכם, הוא עוד לא יכול לחתוך. קודם <strong>השליכו</strong> את אחד הקלפים שלו בסדרה הזאת על זוכה עודף ביד שלכם, ואז חתכו. עשו את שניהם <strong>לפני</strong> שאתם מוציאים שליטים.</p>`),
  },
  crossruff: {
    label: L('Cross ruff', 'חיתוך צולב'),
    summary: L(`<p>In a <strong>cross ruff</strong> you ruff one suit in dummy and another in your hand, back and forth, so each trump scores on its own. Cash your side winners first, don't draw trumps, and ruff high when a defender might overruff.</p>`,
      `<p>ב<strong>חיתוך צולב</strong> חותכים סדרה אחת בדומם וסדרה אחרת ביד שלכם, הלוך ושוב, כך שכל שליט זוכה בנפרד. ממשו קודם את הזוכים בסדרות הצדדיות, אל תוציאו שליטים, וחתכו גבוה כשמגן עלול לחתוך מעליכם.</p>`),
  },
  holdup: {
    label: L('Hold up', 'השהיה (הולד-אפ)'),
    summary: L(`<p>Against no-trump, <strong>hold up</strong> your stopper in the defenders' long suit until one defender has none left. Then, if that defender gets the lead, they can't reach partner's winners.</p>`,
      `<p>נגד ללא שליט, <strong>השהו</strong> את העוצר שלכם בסדרה הארוכה של המגינים עד שלמגן אחד לא נשאר בה קלף. אז, אם המגן הזה יקבל את ההובלה, הוא לא יוכל להגיע לזוכים של השותף.</p>`),
  },
  duck: {
    label: L('Ducking', 'ויתור (דאק)'),
    summary: L(`<p><strong>Ducking</strong> gives up a trick on purpose to gain later: to keep a link to your long suit, to cut the defenders' link, or to lose the trick you must lose while you still control the other suits.</p>`,
      `<p><strong>ויתור</strong> (דאק) מוסר לקיחה בכוונה כדי להרוויח בהמשך: כדי לשמור קשר לסדרה הארוכה שלכם, כדי לנתק את הקשר של המגינים, או כדי למסור את הלקיחה שאתם חייבים למסור כל עוד אתם שולטים בסדרות האחרות.</p>`),
  },
  safety: {
    label: L('Safety plays', 'משחקי ביטחון'),
    summary: L(`<p>A <strong>safety play</strong> gives up the chance of an extra trick to make sure of the tricks you <strong>need</strong>, even against a bad split.</p>`,
      `<p><strong>משחק ביטחון</strong> מוותר על סיכוי ללקיחה נוספת כדי להבטיח את הלקיחות שאתם <strong>צריכים</strong>, גם מול חלוקה רעה.</p>`),
  },
  reversal: {
    label: L('Dummy reversal', 'היפוך דומם'),
    summary: L(`<p>In a <strong>dummy reversal</strong> you ruff several times in your own hand, the long trump hand, and then draw trumps with dummy's. Look for it when you are short in a suit where dummy is long, and dummy's trumps are strong enough to draw the defenders'.</p>`,
      `<p>ב<strong>היפוך דומם</strong> חותכים כמה פעמים ביד שלכם, היד הארוכה בשליט, ואז מוציאים שליטים עם השליטים של הדומם. חפשו את זה כשאתם קצרים בסדרה שבה הדומם ארוך, והשליטים של הדומם חזקים מספיק כדי להוציא את השליטים של המגינים.</p>`),
  },
  danger: {
    label: L('The danger hand', 'היד המסוכנת'),
    summary: L(`<p>When only one defender can hurt you, that defender is the <strong>danger hand</strong>. If you must lose a trick, lose it to the other defender, the <strong>safe hand</strong>: choose which way to finesse, or which defender to give the trick to.</p>`,
      `<p>כשרק מגן אחד יכול להזיק לכם, המגן הזה הוא <strong>היד המסוכנת</strong>. אם אתם חייבים להפסיד לקיחה, הפסידו אותה למגן השני, <strong>היד הבטוחה</strong>: בחרו לאיזה כיוון לעקוף, או לאיזה מגן למסור את הלקיחה.</p>`),
  },
  trumps: {
    label: L('Trump control', 'שליטה בשליטים'),
    summary: L(`<p>Keep a trump to stop the defenders' long suit. When trumps split badly, <strong>stop drawing trumps</strong> once only the master trump is left, and knock out the defenders' side ace while you can still ruff.</p>`,
      `<p>שמרו שליט כדי לעצור את הסדרה הארוכה של המגינים. כשהשליטים מתחלקים רע, <strong>הפסיקו להוציא שליטים</strong> כשנשאר רק השליט הגבוה, והוציאו את האס הצדדי של המגינים כל עוד אתם יכולים לחתוך.</p>`),
  },
  timing: {
    label: L('Timing', 'תזמון'),
    summary: L(`<p>When you must give up the lead more than once, choose the order. <strong>Knock out the entry of the defender with the long suit first</strong>, while you still have a stopper in that suit.</p>`,
      `<p>כשאתם חייבים למסור את ההובלה יותר מפעם אחת, בחרו את הסדר. <strong>הוציאו קודם את הכניסה של המגן עם הסדרה הארוכה</strong>, כל עוד יש לכם עוצר בסדרה הזאת.</p>`),
  },
  entryplays: {
    label: L('Creating entries', 'יצירת כניסות'),
    summary: L(`<p>When dummy's long suit has no entry, <strong>create</strong> one: overtake an honor, win the first trick in your hand to keep dummy's high card, or throw away a blocking high card (a <em>jettison</em>).</p>`,
      `<p>כשלסדרה הארוכה של הדומם אין כניסה, <strong>צרו</strong> אחת: עלו על הונור, זכו בלקיחה הראשונה ביד שלכם כדי לשמור את הקלף הגבוה של הדומם, או השליכו קלף גבוה שחוסם.</p>`),
  },
  loseronloser: {
    label: L('Loser on loser', 'מפסיד על מפסיד'),
    summary: L(`<p>When a defender cashes a winner and ruffing it would be overruffed, or would cost a trump you need, <strong>throw a loser</strong> from another suit instead. You lose a trick you were going to lose anyway, and get rid of a loser.</p>`,
      `<p>כשמגן מממש זוכה, וחיתוך שלו ייחתך מעל או יעלה לכם שליט שאתם צריכים, <strong>השליכו מפסיד</strong> מסדרה אחרת במקום. אתם מפסידים לקיחה שהייתם מפסידים בכל מקרה, ונפטרים ממפסיד.</p>`),
  },
  squeeze: {
    label: L('Squeeze', 'לחץ'),
    summary: L(`<p>A <strong>squeeze</strong> wins a trick from nothing: cash your winners until a defender guarding two suits has to throw one of the guards. Keep your threats and watch the discards.</p>`,
      `<p><strong>לחץ</strong> (סקוויז) מייצר לקיחה יש מאין: ממשו זוכים עד שמגן ששומר על שתי סדרות נאלץ להשליך את אחת השמירות. שמרו את האיומים שלכם ועקבו אחרי ההשלכות.</p>`),
  },
  endplay: {
    label: L('Elimination and endplays', 'ניקוי ומשחקי סיום'),
    summary: L(`<p><strong>Strip and throw in</strong>: cash or ruff out the side suits, then give a defender a trick they must win. Now they have to lead into your tenace or give you a ruff-sluff.</p>`,
      `<p><strong>ניקוי והכנסה</strong>: ממשו או חתכו את הסדרות הצדדיות, ואז תנו למגן לקיחה שהוא חייב לזכות בה. עכשיו הוא חייב להוביל לתוך המזלג שלכם או לתת לכם חיתוך והשלכה.</p>`),
  },
};

// The practice hands for each section, in the form the puzzle player uses.
const DECLARER_TOPICS = (() => {
  const text = t => (t ? L(t.en || t.he, t.he || t.en) : '');
  const hands = (typeof PRACTICE !== 'undefined' && PRACTICE.declarerPlay) || [];
  const topics = {};
  for (const [key, s] of Object.entries(DECLARER_SECTIONS)) {
    topics[key] = {
      label: s.label,
      intro: `${s.summary}<p><button class="btn secondary" type="button" data-lesson-part="${key}">${L('📖 Read the lesson', '📖 לקריאת השיעור')}</button></p>`,
      puzzles: hands.filter(h => h.section === key).map((h, i) => ({
        title: text(h.title) || L(`Hand ${i + 1}`, `יד ${i + 1}`),
        contract: h.contract,
        trump: h.contract[1] === 'N' ? null : h.contract[1],
        leader: h.leader,
        target: h.need ?? null,
        hands: h.hands,
        idea: text(h.note),
        solution: text(h.why),
      })),
    };
  }
  return topics;
})();

const DeclarerPlay = makePuzzleSection('dp', DECLARER_TOPICS, DECLARER_GROUPS);

// The "Example" drawings in the Squeeze part of lesson 17: the ending laid out suit by suit, with the threats,
// the guards and the free suit labelled, and an arrow from each threat to the card that guards it.
const SqueezeDiagram = (() => {
  const sym = suitHtml;
  // `hands` gives each seat's holding by suit; `tags` labels a seat's suit (seat letter + suit);
  // `arrows` join a threat to its guard ('shared' for the suit both defenders guard).
  const DIAGRAMS = {
    simple: {
      title: ['The simple squeeze', 'הלחץ הפשוט'],
      hands: { n: { H: 'AJ', D: 'Q' }, e: { C: '987' }, s: { H: '3', C: 'A2' }, w: { H: 'KQ', D: 'K' } },
      tags: { nH: 'threat', nD: 'threat', wH: 'guard', wD: 'guard', sC: 'free' },
      arrows: [['nH', 'wH'], ['nD', 'wD']],
      text: [
        `<p>West alone guards both red suits: the ${sym('H')}K-Q stop your ${sym('H')}J, and the ${sym('D')}K stops your ${sym('D')}Q.
        Your clubs are the <strong>free suit</strong>: a winner you can cash at any moment, forcing West to discard. The ${sym('C')}A is the squeeze card.</p>
        <p>Lead the ${sym('C')}A. West has to discard before North and can't keep both guards: if West throws the ${sym('D')}K, your ${sym('D')}Q is high;
        if West throws a heart, your ${sym('H')}A drops the other honor and the ${sym('H')}J wins.</p>`,
        `<p>מערב לבדו שומר על שתי הסדרות האדומות: ה-${sym('H')}K-Q עוצרים את ה-${sym('H')}J שלכם, וה-${sym('D')}K עוצר את ה-${sym('D')}Q שלכם.
        הקלאב שלכם הוא <strong>הסדרה החופשית</strong>: זוכה שאפשר לממש בכל רגע, ומאלץ את מערב להשליך. ה-${sym('C')}A הוא קלף הלחץ.</p>
        <p>הובילו את ה-${sym('C')}A. מערב חייב להשליך לפני צפון ולא יכול לשמור את שתי השמירות: אם מערב משליך את ה-${sym('D')}K, ה-${sym('D')}Q שלכם גבוהה;
        אם מערב משליך הארט, ה-${sym('H')}A שלכם מפיל את ההונור השני וה-${sym('H')}J זוכה.</p>`,
      ],
    },
  };
  DIAGRAMS.double = {
    title: ['The double squeeze', 'הלחץ הכפול'],
    hands: { n: { S: 'A9', H: 'J' }, e: { S: 'JT', D: 'K' }, s: { S: '3', D: 'Q', C: 'A' }, w: { S: 'KQ', H: 'K' } },
    tags: { nS: 'shared', nH: 'threat', sD: 'threat', wS: 'guard', wH: 'guard', eS: 'guard', eD: 'guard', sC: 'free' },
    arrows: [['nH', 'wH'], ['sD', 'eD'], ['nS', 'wS', 'shared'], ['nS', 'eS', 'shared']],
    text: [
      `<p>Each defender guards one suit alone: West's ${sym('H')}K stops dummy's ${sym('H')}J, and East's ${sym('D')}K stops your ${sym('D')}Q.
      And <strong>both</strong> defenders guard spades against dummy's ${sym('S')}9: West with the ${sym('S')}K-Q, East with the ${sym('S')}J-10.</p>
      <p>Lead the ${sym('C')}A, the squeeze card. West must keep the ${sym('H')}K, so West throws a spade; North then throws the ${sym('H')}J, no longer needed.
      East must keep the ${sym('D')}K, so East throws a spade too. Now nobody guards spades: the ${sym('S')}3 to the ${sym('S')}A drops both honors, and the ${sym('S')}9 wins.</p>`,
      `<p>כל מגן שומר לבדו על סדרה אחת: ה-${sym('H')}K של מערב עוצר את ה-${sym('H')}J של הדומם, וה-${sym('D')}K של מזרח עוצר את ה-${sym('D')}Q שלכם.
      ו<strong>שניהם</strong> שומרים על הספייד מול ה-${sym('S')}9 של הדומם: מערב עם ה-${sym('S')}K-Q, מזרח עם ה-${sym('S')}J-10.</p>
      <p>הובילו את ה-${sym('C')}A, קלף הלחץ. מערב חייב לשמור את ה-${sym('H')}K, ולכן הוא משליך ספייד; צפון משליך אז את ה-${sym('H')}J, שכבר לא נחוץ.
      מזרח חייב לשמור את ה-${sym('D')}K, ולכן גם הוא משליך ספייד. עכשיו אף אחד לא שומר על הספייד: ה-${sym('S')}3 ל-${sym('S')}A מפיל את שני ההונורים, וה-${sym('S')}9 זוכה.</p>`,
    ],
  };
  DIAGRAMS.triple = {
    title: ['The triple squeeze', 'הלחץ המשולש'],
    hands: { n: { S: 'AJ', H: 'AJ', D: '95' }, e: { S: '62', H: '65', D: '72' }, s: { S: '3', H: '43', D: 'AJ', C: 'A' }, w: { S: 'KQ', H: 'KQ', D: 'KQ' } },
    tags: { nS: 'threat', nH: 'threat', sD: 'threat', wS: 'guard', wH: 'guard', wD: 'guard', sC: 'free' },
    arrows: [['nS', 'wS'], ['nH', 'wH'], ['sD', 'wD']],
    text: [
      `<p>West alone guards all three suits with K-Q: spades and hearts against dummy's jacks, and diamonds against your ${sym('D')}J. West has no spare card.</p>
      <p>Lead the ${sym('C')}A, the squeeze card. West must give up one guard. Cash that suit: for example, if West throws a spade, play the ${sym('S')}3 to the ${sym('S')}A, dropping the ${sym('S')}K, and cash the ${sym('S')}J.
      That last winner squeezes West again in the two suits left, so you take all six tricks.</p>`,
      `<p>מערב לבדו שומר על שלוש הסדרות עם K-Q: על הספייד וההארט מול הנסיכים של הדומם, ועל הדיאמונד מול ה-${sym('D')}J שלכם. אין למערב קלף מיותר.</p>
      <p>הובילו את ה-${sym('C')}A, קלף הלחץ. מערב חייב לוותר על שמירה אחת. ממשו את הסדרה הזו: לדוגמה, אם מערב משליך ספייד, שחקו את ה-${sym('S')}3 ל-${sym('S')}A, ה-${sym('S')}K נופל, וממשו את ה-${sym('S')}J.
      הזוכה האחרון הזה לוחץ את מערב שוב בשתי הסדרות שנשארו, ולכן אתם לוקחים את כל שש הלקיחות.</p>`,
    ],
  };
  DIAGRAMS.trump = {
    title: ['The trump squeeze', 'לחץ שליט'],
    hands: { n: { D: 'A3', C: 'AK65' }, e: { D: 'K8', C: 'QJT9' }, s: { S: '92', D: 'Q7', C: '43' }, w: { H: 'KQJT9', D: 'J' } },
    tags: { nC: 'threat', sD: 'threat', eC: 'guard', eD: 'guard', sS: 'trump' },
    arrows: [['nC', 'eC'], ['sD', 'eD']],
    text: [
      `<p>Spades are trumps. East alone guards both minors: the ${sym('C')}Q-J-10-9 against dummy's ${sym('C')}A-K-6-5, and the ${sym('D')}K against your ${sym('D')}Q.
      In no-trump East could spare a club, because dummy's clubs take only two tricks. But you have trumps: if East keeps only three clubs, you can ruff the third round and dummy's last club is good.
      That ruffing threat makes this a <strong>trump squeeze</strong>. The squeeze card is a trump.</p>
      <p>Lead the ${sym('S')}9 and throw a diamond from dummy. East discards after dummy and has no spare card.
      If East throws a club, cash the ${sym('C')}K and ${sym('C')}A, ruff a club with the ${sym('S')}2, and cross to the ${sym('D')}A to cash the ${sym('C')}6.
      If East throws a diamond, the ${sym('D')}A drops the ${sym('D')}K; then cash the clubs, ruff the third round back to hand, and win the ${sym('D')}Q. Either way you take all six tricks.</p>`,
      `<p>ספייד הוא השליט. מזרח לבדו שומר על שתי הסדרות הנמוכות: ה-${sym('C')}Q-J-10-9 מול ה-${sym('C')}A-K-6-5 של הדומם, וה-${sym('D')}K מול ה-${sym('D')}Q שלכם.
      בלי שליט מזרח יכול לוותר על קלאב, כי הקלאב של הדומם לוקח רק שתי לקיחות. אבל יש לכם שליטים: אם למזרח נשארים רק שלושה קלאבים, תוכלו לחתוך את הסיבוב השלישי, והקלאב האחרון של הדומם יזכה.
      האיום הזה, בחיתוך, הופך את זה ל<strong>לחץ שליט</strong>. קלף הלחץ הוא שליט.</p>
      <p>הובילו את ה-${sym('S')}9 והשליכו דיאמונד מהדומם. מזרח משליך אחרי הדומם ואין לו קלף מיותר.
      אם מזרח משליך קלאב, ממשו את ה-${sym('C')}K ואת ה-${sym('C')}A, חתכו קלאב עם ה-${sym('S')}2, ועברו ל-${sym('D')}A כדי לממש את ה-${sym('C')}6.
      אם מזרח משליך דיאמונד, ה-${sym('D')}A מפיל את ה-${sym('D')}K; אחר כך ממשו את הקלאב, חתכו את הסיבוב השלישי בחזרה לידכם, וזכו ב-${sym('D')}Q. בכל מקרה אתם לוקחים את כל שש הלקיחות.</p>`,
    ],
  };
  const TAG = { threat: ['Threat', 'איום'], guard: ['Guard', 'שמירה'], free: ['Free suit', 'סדרה חופשית'], shared: ['Threat vs both', 'איום על שניהם'], trump: ['Trumps', 'שליטים'] };
  const LABEL = { n: ['North (dummy)', 'צפון (דומם)'], e: ['East', 'מזרח'], s: ['South (you)', 'דרום (אתם)'], w: ['West', 'מערב'] };
  let dialog, current;

  function handHtml(d, seat) {
    const rows = SUITS.map(suit => {
      const ranks = (d.hands[seat][suit] || '').split('').map(rankLabel).join(' ');
      const tag = d.tags[seat + suit];
      return `<div class="sq-row" data-row="${seat}${suit}"><span class="sq-suit">${sym(suit)}</span>`
        + `<span class="sq-ranks">${ranks}</span>${tag ? `<span class="sq-tag ${tag}">${L(...TAG[tag])}</span>` : ''}</div>`;
    }).join('');
    return `<div class="sq-hand ${seat}"><div class="sq-label">${L(...LABEL[seat])}</div>${rows}</div>`;
  }

  // Curved arrows from the threat's cards to the guard's label, redrawn whenever the size changes.
  function drawArrows() {
    const box = dialog.querySelector('.sq-diagram');
    const svg = box.querySelector('svg');
    const base = box.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
    svg.querySelectorAll('path.sq-arrow').forEach(p => p.remove());
    // A row's left edge is its suit symbol; its right edge is its label, or its cards.
    const edges = key => {
      const row = box.querySelector(`[data-row="${key}"]`);
      const left = row.querySelector('.sq-suit').getBoundingClientRect();
      const right = (row.querySelector('.sq-tag') || row.querySelector('.sq-ranks')).getBoundingClientRect();
      return { left: left.left - base.left - 6, right: right.right - base.left + 6, y: left.top + left.height / 2 - base.top };
    };
    for (const [from, to, kind] of current.arrows) {
      const a = edges(from), b = edges(to);
      let d;
      if (b.left > a.right || b.right < a.left) {
        // Side by side: leave from the side facing the target and arrive at the side facing the source.
        const rightward = b.left > a.right;
        const x1 = rightward ? a.right : a.left, x2 = rightward ? b.left : b.right;
        d = `M${x1},${a.y} Q${x2 + (x1 - x2) * 0.15},${a.y} ${x2},${b.y}`;
      } else {
        // One above the other (North and South span the width on a phone): leave from the suit symbol
        // and come into the guard from the table's side.
        const toWest = (b.left + b.right) / 2 < base.width / 2;
        const x1 = a.left, x2 = toWest ? b.right : b.left;
        d = `M${x1},${a.y} C${x1},${(a.y + b.y) / 2} ${x2 + (toWest ? 40 : -40)},${b.y} ${x2},${b.y}`;
      }
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'sq-arrow' + (kind ? ' ' + kind : ''));
      path.setAttribute('d', d);
      path.setAttribute('marker-end', `url(#sq-head${kind ? '-' + kind : ''})`);
      svg.appendChild(path);
    }
  }

  function show(key) {
    current = DIAGRAMS[key];
    if (!current) return;
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.className = 'finesse-dialog sq-dialog';
      dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); // the backdrop
      document.body.appendChild(dialog);
      window.addEventListener('resize', () => { if (dialog.open) drawArrows(); });
    }
    dialog.innerHTML = `<h3>${L(...current.title)}</h3>
      <div class="sq-diagram">
        ${['n', 'w', 'e', 's'].map(seat => handHtml(current, seat)).join('')}
        <div class="sq-table" aria-hidden="true"></div>
        <svg class="sq-arrows" aria-hidden="true"><defs>
          <marker id="sq-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>
          <marker id="sq-head-shared" class="shared" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker>
        </defs></svg>
      </div>
      <div class="sq-text">${L(...current.text)}</div>`;
    const close = document.createElement('button');
    close.className = 'btn';
    close.type = 'button';
    close.textContent = L('Close', 'סגירה');
    close.addEventListener('click', () => dialog.close());
    dialog.appendChild(close);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    requestAnimationFrame(drawArrows);
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-squeeze-diagram]');
    if (btn) show(btn.dataset.squeezeDiagram);
  });

  return { show };
})();
