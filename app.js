// Pace: today's date, tab switching and the opening.
// ---- App --------------------------------------------------------------------
const App = {
  tab: null, leave: null, day: null,
  cover(on) { document.getElementById('tabs').classList.toggle('off', !!on); },
  today() {
    if (TEST) return TEST;
    const d = new Date(), two = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  },
  show(tab, props) {
    if (this.leave) this.leave();
    this.cover(false); if (!(props && props.log)) Tabs.select(tab); // logging from Plan keeps Plan selected
    this.tab = tab; this.day = this.today();
    this.leave = mount({ Home: HomeScreen, Plan: PlanScreen, Progress: ProgressScreen }[tab], document.getElementById('screen'), props);
  }
};
// ---- Tab bar: tap, or slide the oval with a finger. The screen changes when the finger lets go.
const Tabs = (() => {
  const bar = document.getElementById('bar'), lens = document.getElementById('lens'), all = [...bar.querySelectorAll('button')], STEP = 205 / 3;
  let at = 0, hold = null;
  const put = (x) => { lens.style.translate = x + 'px 0'; };
  const clamp = (x) => Math.max(0, Math.min(STEP * 2, x)), near = (x) => Math.round(clamp(x) / STEP);
  const mark = (i) => all.forEach((b, n) => b.classList.toggle('near', n === i));
  function select(tab) {
    at = all.findIndex((b) => b.dataset.tab === tab); put(at * STEP); mark(at);
    all.forEach((b, n) => (n === at ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  }
  function go(i) {
    const tab = all[i].dataset.tab;
    if (tab === App.tab) { put(at * STEP); mark(at); return; }
    put(i * STEP); mark(i); requestAnimationFrame(() => App.show(tab)); // the oval starts moving first, then the screen changes
  }
  const spot = (e) => { const r = bar.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 215 - 5; }; // finger position inside the bar
  bar.addEventListener('pointerdown', (e) => {
    if (hold || e.button) return;
    const x = spot(e), on = Math.max(0, Math.min(2, Math.floor(x / STEP)));
    // on the oval: it keeps its place under the finger. Elsewhere: it comes to the finger once it slides.
    hold = { id: e.pointerId, x0: x, on, grip: on === at ? x - at * STEP : STEP / 2, moved: false, x: at * STEP, v: 0, t: e.timeStamp };
    bar.setPointerCapture(e.pointerId); bar.classList.add('held');
  });
  bar.addEventListener('pointermove', (e) => {
    if (!hold || e.pointerId !== hold.id) return;
    const x = spot(e); if (!hold.moved && Math.abs(x - hold.x0) < 4) return;
    hold.moved = true; bar.classList.add('sliding');
    const to = clamp(x - hold.grip), dt = Math.max(1, e.timeStamp - hold.t);
    hold.v = hold.v * 0.6 + (to - hold.x) / dt * 0.4; hold.x = to; hold.t = e.timeStamp;
    put(to); mark(near(to));
  });
  const end = (e, keep) => {
    if (!hold || e.pointerId !== hold.id) return;
    const h = hold; hold = null; bar.classList.remove('held', 'sliding');
    if (!keep) { put(at * STEP); mark(at); return; }
    const v = e.timeStamp - h.t > 80 ? 0 : h.v; // a quick flick carries a little further
    go(h.moved ? near(h.x + Math.max(-25, Math.min(25, v * 60))) : h.on);
  };
  bar.addEventListener('pointerup', (e) => end(e, true));
  bar.addEventListener('pointercancel', (e) => end(e, false));
  bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && e.detail === 0) go(all.indexOf(b)); }); // keyboard and VoiceOver
  return { select };
})();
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
