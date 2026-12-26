// Pace: today's date, tab switching and the opening.
// ---- App --------------------------------------------------------------------
const App = {
  tab: null, leave: null, day: null,
  today() {
    if (TEST) return TEST;
    const d = new Date(), two = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  },
  show(tab, props) {
    if (this.leave) this.leave();
    this.tab = tab; this.day = this.today();
    this.leave = mount({ Home: HomeScreen, Plan: PlanScreen, Progress: ProgressScreen }[tab], document.getElementById('screen'), props);
  }
};
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); const tab = a.getAttribute('href').slice(1); if (tab !== App.tab) App.show(tab);
});
App.show('Home');

// play the opening once the photo and font are in, but never wait long
const ready = Promise.all([document.fonts ? document.fonts.load('500 18px Figtree') : 0, ...[...document.querySelectorAll('#app img')].map((i) => (i.decode ? i.decode() : 0))]).catch(() => {});
Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]).then(() => Opening.play());

// it's an app, so no pinch or double tap zoom
for (const e of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick']) document.addEventListener(e, (x) => x.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

// coming back to the app: a new day refreshes it, and after half an hour away the opening plays again
let left = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { left = Date.now(); return; }
  const away = left ? Date.now() - left : 0, newDay = App.day !== App.today();
  if (newDay || away > 18e5) { App.show('Home'); Opening.play(); }
});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
