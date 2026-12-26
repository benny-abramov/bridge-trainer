// Tab navigation and app start-up.

const TABS = ['learn', 'hcp', 'opening', 'responding', 'rebid', 'rrebid', 'overcalls', 'conventions', 'declarer', 'defense', 'play', 'analyzer', 'dealer'];

// `fromLesson` is the lesson whose "Practice" button opened the tab, if any.
function showTab(name, fromLesson) {
  if (name === 'advanced') name = 'declarer'; // the old Advanced tab is now part of Declarer Play
  if (!TABS.includes(name)) name = 'learn';
  document.querySelectorAll('.tabs [data-tab]').forEach(btn => {
    const active = btn.dataset.tab === name;
    btn.classList.toggle('active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
  // The Practice and Tools menu buttons are highlighted, and name the page, while one of their pages is open.
  for (const [menu, label] of [['practice', L('Practice', 'תרגול')], ['tools', L('Tools', 'כלים')]]) {
    const item = document.querySelector(`.${menu}-menu [data-tab="${name}"]`);
    document.querySelector(`.${menu}-menu .menu-button`).classList.toggle('active', !!item);
    document.getElementById(`${menu}-label`).innerHTML = item
      ? `<span class="practice-prefix">${label}: </span>${item.textContent}` : label;
  }
  TABS.forEach(t => (document.getElementById('tab-' + t).hidden = t !== name));
  if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
  Saved.set('tab', name);
  Learn.showReturnBar(name, fromLesson);
}

document.addEventListener('click', e => {
  const target = e.target.closest('[data-tab], [data-goto]');
  if (!target) return;
  const tab = target.dataset.tab || target.dataset.goto;
  showTab(tab, target.dataset.lesson === undefined ? undefined : Number(target.dataset.lesson));
  if (target.dataset.topic && tab === 'declarer') DeclarerPlay.open(target.dataset.topic); // a lesson part's practice hands
  if (target.dataset.topic && tab === 'defense') LeadTrainer.open(target.dataset.topic);
});
// The Declarer Play tab's "Read the lesson": the lesson part that explains the technique.
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-lesson-part]');
  if (btn) Learn.openPart(btn.dataset.lessonPart);
});
window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

// The top bar's height, for things that stick just under it (the lesson's part bar).
new ResizeObserver(([e]) => document.documentElement.style.setProperty('--topbar-h', e.target.offsetHeight + 'px'))
  .observe(document.querySelector('.topbar'));

Sound.init();
Learn.init();
HcpTrainer.init();
OpeningTrainer.init();
RespondingTrainer.init();
RebidTrainer.init();
ResponderRebidTrainer.init();
OvercallTrainer.init();
initConventions();
Play.init();
LeadTrainer.init();
DeclarerPlay.init();
Analyzer.init();
HandDealer.init();
UpdateCheck.init();
showTab(location.hash.slice(1) || Saved.get('tab')); // the address wins, else where you were last
