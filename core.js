// Pace: saved runs and the small template runtime.

// ---- Saved runs -------------------------------------------------------------
// Kept on this phone under one name. NEVER rename this key: an update that does would look like lost runs.
const TEST = new URLSearchParams(location.search).get('date'); // ?date=2027-04-24 previews a day, with its own separate runs
const Store = {
  key: TEST ? 'pace-preview-runs' : 'pace-runs-v1',
  kept: null, rev: 0, // rev goes up with every change, so a tab knows if it is out of date
  all() {
    if (!this.kept) { try { this.kept = JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { this.kept = {}; } }
    return this.kept;
  },
  set(date, run) { // run: [tenths of a mile, seconds], or null to remove it
    const next = { ...this.all() };
    if (run) next[date] = run; else delete next[date];
    this.kept = next; this.rev++;
    try { localStorage.setItem(this.key, JSON.stringify(next)); }
    catch (e) { alert('This run could not be saved on your phone. Please check that you have free storage and are not in a private tab.'); }
  }
};

// ---- Templates --------------------------------------------------------------
class Screen {
  constructor(props) { this.props = props || {}; }
  setState(change, then) {
    this.state = { ...this.state, ...(typeof change === 'function' ? change(this.state) : change) };
    if (this.draw) this.draw();
    if (then) then();
  }
}
const HOLE = /\{\{\s*([\w.]+)\s*\}\}/g, ONE = /^\{\{\s*([\w.]+)\s*\}\}$/;
const look = (scope, path) => path.split('.').reduce((v, k) => (v == null ? v : v[k]), scope);
const fill = (text, scope) => text.replace(HOLE, (_, p) => { const v = look(scope, p); return v == null || v === false || v === true ? '' : v; });

function build(node, scope, mounted) { // returns { nodes, update(scope), drop() }
  if (node.nodeType === 3) {
    const src = node.data, el = document.createTextNode(fill(src, scope));
    return { nodes: [el], update(s) { const t = fill(src, s); if (t !== el.data) el.data = t; }, drop() {} };
  }
  if (node.nodeType !== 1) return null;
  const tag = node.localName;
  if (tag === 'sc-if' || tag === 'sc-for') {
    const end = document.createComment(''), rows = [], each = tag === 'sc-for', as = node.getAttribute('as');
    const path = node.getAttribute(each ? 'list' : 'value').match(ONE)[1];
    const list = (s) => { const v = look(s, path); return each ? (v || []).map((x) => { const o = Object.create(s); o[as] = x; return o; }) : v ? [s] : []; };
    const make = (s) => group(node.childNodes, s, mounted);
    list(scope).forEach((s) => rows.push(make(s)));
    return {
      get nodes() { return [...rows.flatMap((r) => r.nodes), end]; },
      update(s) {
        const now = list(s);
        while (rows.length > now.length) { const r = rows.pop(); r.nodes.forEach((n) => n.remove()); r.drop(); }
        now.forEach((x, i) => { if (rows[i]) rows[i].update(x); else { const r = make(x); end.before(...r.nodes); rows.push(r); } });
      },
      drop() { rows.forEach((r) => r.drop()); }
    };
  }
  const el = document.createElementNS(node.namespaceURI, tag === 'lineargradient' ? 'linearGradient' : node.localName), live = [];
  let ref = null, now = scope;
  for (const { name, value } of node.attributes) {
    const one = value.match(ONE);
    if (name === 'ref') { ref = one[1]; continue; }
    if (name.startsWith('on')) { el.addEventListener(name.slice(2), (e) => { const f = look(now, one[1]); if (f) f(e); }); continue; }
    if (!value.includes('{{')) { el.setAttribute(name, value); continue; }
    let was;
    const put = (s) => {
      let v = one ? look(s, one[1]) : fill(value, s);
      if (typeof v === 'boolean' && !name.startsWith('aria-')) v = v ? '' : null;
      if (v === was) return; was = v;
      if (v == null) el.removeAttribute(name); else el.setAttribute(name, v);
    };
    put(scope); live.push(put);
  }
  const kids = group(node.childNodes, scope, mounted); el.append(...kids.nodes);
  if (ref) mounted.push(() => look(now, ref)(el));
  return { nodes: [el], update(s) { now = s; live.forEach((f) => f(s)); kids.update(s); }, drop() { kids.drop(); if (ref) look(now, ref)(null); } };
}
function group(list, scope, mounted) {
  const parts = [...list].map((n) => build(n, scope, mounted)).filter(Boolean);
  return { get nodes() { return parts.flatMap((p) => p.nodes); }, update(s) { parts.forEach((p) => p.update(s)); }, drop() { parts.forEach((p) => p.drop()); } };
}
function mount(Kind, host, props) {
  const t = Kind.parsed || (Kind.parsed = Object.assign(document.createElement('template'), { innerHTML: Kind.template }));
  const screen = new Kind(props), mounted = [], view = group(t.content.childNodes, screen.renderVals(), mounted);
  host.replaceChildren(...view.nodes);
  const settle = () => { while (mounted.length) mounted.shift()(); };
  settle();
  let busy = false, again = false;
  screen.draw = () => {
    if (busy) { again = true; return; }
    busy = true;
    do { again = false; view.update(screen.renderVals()); settle(); } while (again);
    busy = false;
    if (screen.componentDidUpdate) screen.componentDidUpdate();
  };
  if (screen.componentDidMount) screen.componentDidMount();
  let seen = Store.rev;
  return { props, screen, draw: () => { if (seen !== Store.rev) { seen = Store.rev; screen.draw(); } }, leave: () => { screen.draw = null; if (screen.componentWillUnmount) screen.componentWillUnmount(); view.drop(); host.replaceChildren(); } };
}
