// Made from the approved designs. Each screen is a template plus the logic behind it.
const HomeScreen = class Component extends Screen {
  static MAX = 309; // 30.9 miles
  // date: [tenths of a mile, workout, target pace, expected seconds]; any other day is rest
  static PLAN = {'2027-01-03': [40, 'Easy', '8:50–9:40', 2220], '2027-01-05': [40, 'Easy + strides', '8:50–9:40', 2220], '2027-01-07': [80, 'Long run', '8:45–9:30', 4380], '2027-01-08': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-10': [50, 'Easy', '8:50–9:40', 2760], '2027-01-12': [50, 'Tempo', '7:25–7:40', 2580], '2027-01-14': [100, 'Long run', '8:45–9:30', 5460], '2027-01-15': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-17': [50, 'Easy', '8:50–9:40', 2760], '2027-01-19': [50, 'Intervals', '6:50–7:05', 2550], '2027-01-21': [110, 'Long run', '8:45–9:30', 6030], '2027-01-22': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-24': [40, 'Easy', '8:50–9:40', 2220], '2027-01-26': [50, 'Tempo', '7:25–7:40', 2490], '2027-01-28': [90, 'Long run', '8:45–9:30', 4920], '2027-01-29': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-31': [60, 'Easy', '8:50–9:40', 3330], '2027-02-02': [60, 'Intervals', '6:50–7:05', 3000], '2027-02-04': [130, 'Long run', '8:45–9:30', 7110], '2027-02-05': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-07': [60, 'Easy', '8:50–9:40', 3330], '2027-02-09': [60, 'Marathon pace', '8:00', 3030], '2027-02-11': [140, 'Long run', '8:45–9:30', 7680], '2027-02-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-14': [70, 'Easy', '8:50–9:40', 3900], '2027-02-16': [70, 'Tempo', '7:25–7:40', 3420], '2027-02-18': [160, 'Long run', '8:45–9:30', 8760], '2027-02-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-21': [50, 'Easy', '8:50–9:40', 2760], '2027-02-23': [50, 'Easy + strides', '8:50–9:40', 2760], '2027-02-25': [140, 'Half marathon trial', '7:38', 6510], '2027-02-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-28': [60, 'Easy', '8:50–9:40', 3330], '2027-03-02': [70, 'Intervals', '6:50–7:05', 3450], '2027-03-04': [160, 'Long + marathon pace', '8:45–9:30', 8340], '2027-03-05': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-07': [80, 'Easy', '8:50–9:40', 4440], '2027-03-09': [80, 'Marathon pace', '8:00', 4080], '2027-03-11': [180, 'Long run', '8:45–9:30', 9840], '2027-03-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-14': [80, 'Easy', '8:50–9:40', 4440], '2027-03-16': [80, 'Tempo', '7:25–7:40', 3930], '2027-03-18': [200, 'Long run', '8:45–9:30', 10950], '2027-03-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-21': [60, 'Easy', '8:50–9:40', 3330], '2027-03-23': [70, 'Intervals', '6:50–7:05', 3480], '2027-03-25': [150, 'Long + marathon pace', '8:45–9:30', 7680], '2027-03-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-03-28': [80, 'Easy', '8:50–9:40', 4440], '2027-03-30': [80, 'Tempo', '7:25–7:40', 3930], '2027-04-01': [210, 'Long run', '8:45–9:30', 11490], '2027-04-02': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-04': [60, 'Easy', '8:50–9:40', 3330], '2027-04-06': [80, 'Marathon pace', '8:00', 3990], '2027-04-08': [180, 'Long + marathon pace', '8:45–9:30', 9180], '2027-04-09': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-11': [80, 'Easy', '8:50–9:40', 4440], '2027-04-13': [70, 'Marathon pace', '8:00', 3600], '2027-04-15': [120, 'Long run', '8:45–9:30', 6570], '2027-04-16': [30, 'Recovery', '9:15–10:00', 1740], '2027-04-18': [60, 'Easy', '8:50–9:40', 3330], '2027-04-20': [40, 'Marathon pace', '8:00', 2070], '2027-04-22': [20, 'Shakeout', '8:50–9:40', 1110], '2027-04-24': [262, 'Nashville Marathon', '8:00', 12600]};
  static RACE = '2027-04-24';
  static START = '2027-01-03';
  today = App.today();
  before = this.today < Component.START; // training hasn't started: show the first week
  now = this.before ? Component.START : this.today > Component.RACE ? Component.RACE : this.today; // after the race, stay on race day
  T = this.at(this.now).getUTCDay(); // weeks run Sunday to Saturday
  state = this.start();
  at(iso) { return new Date(iso + 'T00:00:00Z'); }
  iso(d) { return new Date(this.at(this.now).getTime() + (d - this.T) * 864e5).toISOString().slice(0, 10); }
  label(d) { return this.at(this.iso(d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }); }
  plan(d) {
    const p = this.props, e = Component.PLAN[this.iso(d)];
    if (d === this.T && p.miles) return { tenths: Math.round(Number(p.miles) * 10), secs: p.time.split(':').reduce((a, n) => a * 60 + Number(n), 0), workout: 'Long run', pace: p.pace };
    return e ? { tenths: e[0], secs: e[3], workout: e[1], pace: e[2] } : null;
  }
  start() {
    const p = this.props, done = p.completed ?? false, T = this.T, logs = {}, kept = Store.all();
    for (let d = 0; d <= T; d++) { const l = kept[this.iso(d)]; if (l) logs[d] = { tenths: l[0], secs: l[1] }; }
    const day = p.log ? Math.round((this.at(p.log) - this.at(this.iso(0))) / 864e5) : T, l = p.log && kept[p.log];
    if (l) logs[day] = { tenths: l[0], secs: l[1] };
    const from = logs[day] ?? this.plan(day) ?? { tenths: 0, secs: 0 };
    return { logs, day, fly: null, open: !!p.log, tenths: from.tenths, secs: from.secs };
  }
  back() { if (this.props.log) App.show('Plan', { day: this.props.log }); return !!this.props.log; }
  openDay(day) {
    const from = this.state.logs[day] ?? this.plan(day) ?? { tenths: 0, secs: 0 };
    clearTimeout(this.landing);
    this.setState({ day, open: true, fly: null, tenths: from.tenths, secs: from.secs }, () => this.place());
  }
  submit() {
    const { day, tenths, secs, logs } = this.state, away = day !== this.T;
    if (!tenths) { // a saved run set to 0 miles is taken away again
      const rest = { ...logs }; delete rest[day]; Store.set(this.iso(day), null); if (this.back()) return;
      this.setState({ open: false, logs: rest, verb: 'Complete', fly: null });
      return;
    }
    Store.set(this.iso(day), [tenths, secs]); if (this.back()) return;
    this.setState({ open: false, logs: { ...logs, [day]: { tenths, secs } }, verb: logs[day] ? 'Save' : 'Complete', fly: away ? day : null });
    if (away) this.landing = setTimeout(() => this.setState({ fly: null }), 560);
  }
  els = {};
  static ROW = 48;
  parts() {
    const { tenths, secs } = this.state;
    return { wm: Math.floor(tenths / 10), wt: tenths % 10, wh: Math.floor(secs / 3600), wn: Math.floor(secs / 60) % 60, ws: secs % 60 };
  }
  setPart(k, v) {
    const p = { ...this.parts(), [k]: v };
    this.setState({ tenths: p.wm * 10 + p.wt, secs: p.wh * 3600 + p.wn * 60 + p.ws });
  }
  place() {
    const p = this.parts();
    for (const k in this.els) if (this.els[k]) this.els[k].scrollTop = p[k] * Component.ROW;
  }
  componentDidMount() { this.place(); App.cover(this.state.open); }
  componentDidUpdate() { App.cover(this.state.open); } // the log card hides the tab bar
  componentWillUnmount() { this.stop(); clearTimeout(this.landing); }
  // one scroll wheel: swipe, scroll, drag with a mouse, tap a number or use the arrow keys
  wheel(k, count, pad) {
    const at = this.parts()[k], R = Component.ROW, last = count - 1;
    const go = (el, i) => el.scrollTo({ top: Math.max(0, Math.min(last, i)) * R, behavior: 'smooth' });
    return {
      items: Array.from({ length: count }, (_, i) => ({ label: pad ? String(i).padStart(2, '0') : String(i), on: i === at, dim: i === at ? 1 : 0.5 })),
      ref: (el) => { if (el && this.els[k] !== el) { this.els[k] = el; el.scrollTop = at * R; } else if (!el) this.els[k] = null; },
      scroll: (e) => {
        const i = Math.max(0, Math.min(last, Math.round(e.currentTarget.scrollTop / R)));
        if (i !== this.parts()[k]) this.setPart(k, i);
      },
      down: (e) => {
        this.drag = { k, y: e.clientY, top: e.currentTarget.scrollTop, moved: 0, mouse: e.pointerType === 'mouse' };
        if (this.drag.mouse) { e.currentTarget.setPointerCapture(e.pointerId); e.currentTarget.style.scrollSnapType = 'none'; }
      },
      move: (e) => {
        const d = this.drag; if (!d || d.k !== k) return;
        const dy = d.y - e.clientY; d.moved = Math.max(d.moved, Math.abs(dy));
        if (d.mouse) e.currentTarget.scrollTop = d.top + dy;
      },
      up: (e) => {
        const d = this.drag, el = e.currentTarget; this.drag = null; if (!d || d.k !== k) return;
        let i = Math.round(el.scrollTop / R);
        if (d.moved < 5 && e.type === 'pointerup') { const b = el.getBoundingClientRect(); i += Math.floor((e.clientY - b.top) / b.height * 3) - 1; go(el, i); }
        else if (d.mouse) go(el, i);
        if (d.mouse) setTimeout(() => { el.style.scrollSnapType = 'y mandatory'; }, 350);
      },
      key: (e) => {
        const n = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!n) return;
        e.preventDefault(); go(e.currentTarget, this.parts()[k] + n);
      }
    };
  }
  stop() { clearTimeout(this.timer); this.timer = null; }
  // plus and minus: tap for one step, hold to keep going and speed up
  stepper(key, dir, fast, max) {
    const bump = (n) => this.setState((s) => ({ [key]: Math.max(0, Math.min(max, s[key] + dir * n)) }));
    return {
      down: (e) => {
        if (e.button) return; this.stop(); bump(1); let n = 0;
        const run = () => { n++; bump(n > 12 ? fast : 1); this.timer = setTimeout(run, 90); };
        this.timer = setTimeout(run, 420);
      },
      up: () => this.stop(),
      click: (e) => { if (e.detail === 0) bump(1); }
    };
  }
  renderVals() {
    const accent = this.props.accent ?? '#ff9b57';
    const { logs, day, fly, open, tenths, secs } = this.state, T = this.T;
    const saved = logs[T], away = open && day !== T; // away: another day is open
    const editing = !!saved && open && !away, done = !!saved && !open, atCard = done || (!!saved && away);
    const flying = fly !== null;
    const two = (n) => String(n).padStart(2, '0');
    const clock = (t) => { const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return (h ? h + ':' + two(m) : m) + ':' + two(t % 60); };
    const valid = tenths > 0 && secs > 0, removing = open && !!logs[day] && !tenths, ok = valid || removing;
    const paceOf = (t, x) => clock(Math.round(x / (t / 10))) + '/mi';
    const pace = valid ? paceOf(tenths, secs) : '--:--';
    const mi = (t) => t % 10 ? (t / 10).toFixed(1) : String(t / 10);
    const ran = saved ?? { tenths, secs };
    const shownDay = open ? day : T, goal = this.plan(shownDay);
    const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const week = names.map((name, i) => {
      const log = i === fly ? null : logs[i], plan = this.plan(i), today = i === T && !this.before, later = i > T || this.before;
      const status = log ? 'completed' : !plan ? 'rest day' : today ? 'today' : later ? 'coming up' : 'not completed';
      const race = this.iso(i) === Component.RACE, miles = race ? 'Race' : log ? mi(log.tenths) : plan ? mi(plan.tenths) : 'Rest';
      return {
        letter: name[0], miles, today,
        glass: "linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13)), url('assets/glass-day.jpg') " + -(17 + 396 / 7 * i) + "px -727px / 424px 919px no-repeat", dot: !plan && !log, ringed: !!plan || !!log,
        check: !!log, cross: !log && !!plan && i < T, ring: log ? accent : today ? '#ffffff' : 'rgba(255,255,255,0.9)',
        fill: log ? accent : today ? 'rgba(255,255,255,0.3)' : 'transparent', weight: today ? 700 : 500,
        off: later, cursor: later ? 'default' : 'pointer', pick: () => this.openDay(i),
        aria: name + ' ' + this.label(i) + ', ' + (race ? 'Nashville Marathon, 26.2 miles, ' : miles === 'Rest' ? '' : miles + ' miles, ') + status + (later ? '' : '. Log or edit')
      };
    });
    const steps = this.props.entry === 'steps', wait = Math.round((this.at(Component.START) - this.at(this.today)) / 864e5), starts = wait === 1 ? 'Starts tomorrow' : 'Starts in ' + wait + ' days';
    return {
      raceDay: this.now === Component.RACE, counting: this.now !== Component.RACE, cheer: saved ? 'You did it, Jonah!' : this.today > Component.RACE ? 'How did it go, Jonah?' : 'Good luck, Jonah!',
      cardTitle: this.iso(shownDay) === Component.RACE ? 'Race Day' : this.before ? 'First Run' : 'Suggested Run',
      accent, done, isSteps: steps, isWheels: !steps,
      week, isRun: !!goal,
      weekTitle: this.before ? 'First Week' : 'This Week', todayDate: (this.before ? 'Starts ' : '') + this.label(T), daysLeft: Math.round((this.at(Component.RACE) - this.at(this.today)) / 864e5), workout: goal ? goal.workout : '',
      bigSize: (this.props.big ?? 88) + 'px',
      btnText: this.before ? starts : open ? (removing ? 'Remove Run' : logs[day] ? 'Save' : 'Complete') : this.plan(T) ? 'Complete' : 'Log Run', logDate: names[(day % 7 + 7) % 7].slice(0, 3) + ' ' + this.label(day),
      miles: goal ? mi(goal.tenths) : 'Rest', pace: goal ? goal.pace : '--:--', time: goal ? clock(goal.secs) : '--:--',
      logMiles: (tenths / 10).toFixed(1), logTime: clock(secs), logPace: pace,
      ranMiles: mi(ran.tenths), ranPace: ran.tenths && ran.secs ? paceOf(ran.tenths, ran.secs) : '\u2013', ranTime: clock(ran.secs),
      wm: this.wheel('wm', 31), wt: this.wheel('wt', 10), wh: this.wheel('wh', 10), wn: this.wheel('wn', 60, true), ws: this.wheel('ws', 60, true),
      mDown: this.stepper('tenths', -1, 5, Component.MAX), mUp: this.stepper('tenths', 1, 5, Component.MAX),
      tDown: this.stepper('secs', -1, 15, 35999), tUp: this.stepper('secs', 1, 15, 35999),
      cardFill: {
        fade: 'linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,0.24)), ' + accent,
        solid: accent
      }[this.props.cardStyle] ?? 'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), ' + accent,
      btnFill: 'linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), ' + accent,
      btnOn: open ? (ok ? 1 : 0.35) : 0,
      btnInk: open ? '#1f0f06' : '#ffffff',
      complete: () => { if (this.before) return; if (!open) this.openDay(T); else if (ok) this.submit(); },
      edit: () => this.openDay(T),
      close: () => this.back() || this.setState({ open: false }), // nothing is saved
      // the button in the log card grows into the Completed card
      doneOn: done ? 1 : 0, textOn: atCard ? 1 : 0, dSeen: atCard && away ? 0 : 1, textFade: open ? 'opacity 0.12s ease' : 'opacity 0.35s ease 0.2s', planOn: open || done ? 0 : 1,
      btnShown: done ? 'hidden' : 'visible', dShown: atCard ? 'visible' : 'hidden',
      btnLabel: this.before ? starts : open ? (removing ? 'Remove Run' : logs[day] ? 'Save' : 'Complete') : (this.state.verb ?? 'Complete'),
      // one shape travels between button and card; its label fades on the way
      btnSeen: done || flying ? 0 : 1, btnWait: editing ? 'opacity 0s linear 0.55s' : flying ? 'none' : 'opacity 0.3s ease',
      verbOn: atCard ? 0 : 1, verbFade: atCard ? 'opacity 0.12s ease' : 'opacity 0.2s ease 0.1s',
      dCorner: atCard ? 'superellipse(1.3)' : 'superellipse(1)', dHits: done ? 'auto' : 'none',
      dRim: atCard ? 'linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17))' : 'linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3))',
      dLeft: atCard ? '22px' : '38px', dTop: atCard ? 'calc(var(--lift, 0px) + 353px)' : 'calc(var(--lift, 0px) + 704px)', dWidth: atCard ? '380px' : '348px', dHeight: atCard ? '136px' : '60px', dRound: atCard ? '36px' : '30px',
      dMove: atCard || editing ? ['left', 'top', 'width', 'height', 'border-radius', 'corner-shape'].map((k) => k + ' 0.55s cubic-bezier(0.32, 0.72, 0, 1)').join(', ') + (editing ? ', visibility 0s linear 0.55s' : open ? ', opacity 0.12s ease' : ', opacity 0.35s ease 0.2s') : 'none',
      // logging another day: the button flies into that day's circle
      fShown: flying ? 'visible' : 'hidden', fLabel: flying ? 0 : 1, fCheck: flying ? 1 : 0,
      fLeft: flying ? 14 + 396 / 7 * (fly + 0.5) - 14 + 'px' : '38px', fTop: flying ? 'calc(100% - 165.5px)' : 'calc(var(--lift, 0px) + 704px)', fWidth: flying ? '28px' : '348px', fHeight: flying ? '28px' : '60px',
      fMove: flying ? ['left', 'top', 'width', 'height'].map((k) => k + ' 0.55s cubic-bezier(0.32, 0.72, 0, 1)').join(', ') : 'none',
      fText: flying ? 'opacity 0.12s ease' : 'none', fFade: flying ? 'opacity 0.5s ease' : 'none', fMark: flying ? 'opacity 0.2s ease 0.3s' : 'none',
      restFade: open ? '0.16s ease' : '0.35s ease 0.2s',
      cardH: open ? '664px' : done ? '229px' : '302px', veil: open ? 1 : 0, unveil: open ? 0 : 1,
      rise: open ? '0px' : '-24px', hits: open ? 'none' : 'auto', shown: open ? 'visible' : 'hidden'
    };
  }
};
HomeScreen.template = String.raw`<div style="position: relative; width: 424px; height: 100%; overflow: hidden; box-sizing: border-box; color: #ffffff; font-family: Figtree, system-ui, sans-serif; background: #1c1c1c">
<img src="assets/valley.jpg" alt="Misty valley with a stream and a turf-roofed hut" style="position: absolute; left: 0; top: 0; width: 424px; height: 100%; object-fit: cover">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.42), rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.62)); pointer-events: none"></div>
<div class="sky" aria-hidden="true"></div>
<section aria-label="Race countdown" style="position: absolute; left: 22px; top: calc(var(--lift, 0px) + 54px); width: 380px; height: 54px; box-sizing: border-box; padding: 0 28px; display: flex; align-items: center; justify-content: space-between; border-radius: 27px; corner-shape: superellipse(1.2);"><div aria-hidden="true" style="position: absolute; inset: 0; border-radius: 27px; corner-shape: superellipse(1.2); overflow: hidden; pointer-events: none; background: url('assets/glass-home.jpg') -21.7px -88px / 423.4px 844px no-repeat"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 27px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><sc-if value="{{ counting }}"><span style="position: relative; font-size: 18px; line-height: 26px; font-weight: 500">Days Until Race</span><span style="position: relative; font-size: 26px; line-height: 1; font-weight: 400; letter-spacing: -0.3px">{{ daysLeft }}</span></sc-if><sc-if value="{{ raceDay }}"><span style="position: relative; flex: 1; text-align: center; font-size: 18px; line-height: 26px; font-weight: 500">{{ cheer }}</span></sc-if></section>
<section aria-label="{{ cardTitle }}" style="position: absolute; left: 22px; top: calc(var(--lift, 0px) + 116px); width: 380px; height: {{ cardH }}; box-sizing: border-box; padding: 24px 16px 16px; border-radius: 40px; corner-shape: superellipse(1.3); overflow: hidden; transition: height 0.55s cubic-bezier(0.32, 0.72, 0, 1)"><div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 380px; height: 664px; background: url('assets/glass-log.jpg') -21.7px -150px / 423.4px 844px no-repeat; opacity: {{ veil }}; transition: opacity 0.4s ease"></div><div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 380px; height: 229px; background: url('assets/glass-done.jpg') -21.7px -150px / 423.4px 844px no-repeat; opacity: {{ doneOn }}; transition: opacity 0.4s ease"></div><div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 380px; height: 302px; background: url('assets/glass-home.jpg') -21.7px -150px / 423.4px 844px no-repeat; opacity: {{ planOn }}; transition: opacity 0.4s ease"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 40px; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: relative; display: flex; justify-content: space-between; padding: 0 12px; font-size: 18px; line-height: 26px; font-weight: 500"><h1 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">{{ cardTitle }}</h1><span style="position: relative"><span style="opacity: {{ unveil }}; transition: opacity 0.25s">{{ todayDate }}</span><span style="position: absolute; right: 0; top: 0; height: 26px; display: flex; align-items: center; opacity: {{ veil }}; visibility: {{ shown }}; transition: opacity 0.25s"><button type="button" aria-label="Close" onClick="{{ close }}" style="position: relative; width: 44px; height: 44px; margin: -9px -7px -9px 0; padding: 0; border: 0; background: none; color: #ffffff; display: flex; align-items: center; justify-content: center"><span style="width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,0.16); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6"></path></svg></span></button></span></span></div>
<div style="position: relative; display: flex; justify-content: space-between; align-items: center; margin-top: 21.3px; padding: 0 12px">
<div style="display: flex; flex-direction: column; gap: 10px"><div style="margin-left: -4px; display: flex; align-items: baseline; gap: 8px; line-height: 0.82; white-space: nowrap"><span style="font-size: {{ bigSize }}; font-weight: 300; letter-spacing: -0.05em">{{miles}}</span><sc-if value="{{ isRun }}"><span style="font-size: 18px; font-weight: 500">mi</span></sc-if></div><div style="max-width: 142px; min-height: 19px; font-size: 15px; line-height: 1.25; font-weight: 300">{{ workout }}</div></div>
<div style="display: flex; flex-direction: column; gap: 26px">
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Target pace</div><div style="font-size: 26px; line-height: 1.1; font-weight: 400; letter-spacing: -0.3px">{{pace}}</div></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Target time</div><div style="font-size: 26px; line-height: 1.1; font-weight: 400; letter-spacing: -0.3px">{{time}}</div></div>
</div>
</div>
<div style="position: absolute; left: 16px; right: 16px; top: 236px; opacity: {{ veil }}; visibility: {{ shown }}; transform: translateY({{ rise }}); transition: opacity 0.4s ease, transform 0.55s cubic-bezier(0.32, 0.72, 0, 1)">
<div style="display: flex; justify-content: space-between; margin: 0 12px 16px; font-size: 18px; line-height: 26px; font-weight: 500"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Log Run</h2><span>{{logDate}}</span></div>
<sc-if value="{{ isWheels }}"><div style="display: flex; flex-direction: column; gap: 8px">
<div style="position: relative; height: 204px; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); padding: 16px 12px 0; display: flex; justify-content: space-between"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><div style="width: 110px; display: flex; flex-direction: column; align-items: center; gap: 4px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Miles</div><div style="position: relative; width: 100%; height: 144px"><div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 48px; height: 48px; border-radius: 24px; corner-shape: superellipse(1.2); background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2))"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 24px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div></div><div style="position: relative; display: flex; align-items: center; justify-content: center"><div ref="{{ wm.ref }}" role="listbox" tabindex="0" aria-label="Miles" onScroll="{{ wm.scroll }}" onPointerDown="{{ wm.down }}" onPointerMove="{{ wm.move }}" onPointerUp="{{ wm.up }}" onPointerCancel="{{ wm.up }}" onKeyDown="{{ wm.key }}" class="wheel" style="width: 44px; height: 144px; box-sizing: border-box; padding: 48px 0; overflow-y: scroll; scroll-snap-type: y mandatory; overscroll-behavior: contain; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent); mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent)"><sc-for list="{{ wm.items }}" as="it"><div role="option" aria-selected="{{ it.on }}" style="height: 48px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 26px; font-weight: 400; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; opacity: {{ it.dim }}; transition: opacity 0.2s">{{ it.label }}</div></sc-for></div><span aria-hidden="true" style="font-size: 26px; line-height: 1; margin: 0 -1px">.</span><div ref="{{ wt.ref }}" role="listbox" tabindex="0" aria-label="Tenths of a mile" onScroll="{{ wt.scroll }}" onPointerDown="{{ wt.down }}" onPointerMove="{{ wt.move }}" onPointerUp="{{ wt.up }}" onPointerCancel="{{ wt.up }}" onKeyDown="{{ wt.key }}" class="wheel" style="width: 34px; height: 144px; box-sizing: border-box; padding: 48px 0; overflow-y: scroll; scroll-snap-type: y mandatory; overscroll-behavior: contain; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent); mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent)"><sc-for list="{{ wt.items }}" as="it"><div role="option" aria-selected="{{ it.on }}" style="height: 48px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 26px; font-weight: 400; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; opacity: {{ it.dim }}; transition: opacity 0.2s">{{ it.label }}</div></sc-for></div></div></div></div><div style="width: 168px; display: flex; flex-direction: column; align-items: center; gap: 4px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Time</div><div style="position: relative; width: 100%; height: 144px"><div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 48px; height: 48px; border-radius: 24px; corner-shape: superellipse(1.2); background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2))"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 24px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div></div><div style="position: relative; display: flex; align-items: center; justify-content: center"><div ref="{{ wh.ref }}" role="listbox" tabindex="0" aria-label="Hours" onScroll="{{ wh.scroll }}" onPointerDown="{{ wh.down }}" onPointerMove="{{ wh.move }}" onPointerUp="{{ wh.up }}" onPointerCancel="{{ wh.up }}" onKeyDown="{{ wh.key }}" class="wheel" style="width: 36px; height: 144px; box-sizing: border-box; padding: 48px 0; overflow-y: scroll; scroll-snap-type: y mandatory; overscroll-behavior: contain; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent); mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent)"><sc-for list="{{ wh.items }}" as="it"><div role="option" aria-selected="{{ it.on }}" style="height: 48px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 26px; font-weight: 400; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; opacity: {{ it.dim }}; transition: opacity 0.2s">{{ it.label }}</div></sc-for></div><span aria-hidden="true" style="font-size: 26px; line-height: 1; margin: 0 -1px">:</span><div ref="{{ wn.ref }}" role="listbox" tabindex="0" aria-label="Minutes" onScroll="{{ wn.scroll }}" onPointerDown="{{ wn.down }}" onPointerMove="{{ wn.move }}" onPointerUp="{{ wn.up }}" onPointerCancel="{{ wn.up }}" onKeyDown="{{ wn.key }}" class="wheel" style="width: 46px; height: 144px; box-sizing: border-box; padding: 48px 0; overflow-y: scroll; scroll-snap-type: y mandatory; overscroll-behavior: contain; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent); mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent)"><sc-for list="{{ wn.items }}" as="it"><div role="option" aria-selected="{{ it.on }}" style="height: 48px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 26px; font-weight: 400; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; opacity: {{ it.dim }}; transition: opacity 0.2s">{{ it.label }}</div></sc-for></div><span aria-hidden="true" style="font-size: 26px; line-height: 1; margin: 0 -1px">:</span><div ref="{{ ws.ref }}" role="listbox" tabindex="0" aria-label="Seconds" onScroll="{{ ws.scroll }}" onPointerDown="{{ ws.down }}" onPointerMove="{{ ws.move }}" onPointerUp="{{ ws.up }}" onPointerCancel="{{ ws.up }}" onKeyDown="{{ ws.key }}" class="wheel" style="width: 46px; height: 144px; box-sizing: border-box; padding: 48px 0; overflow-y: scroll; scroll-snap-type: y mandatory; overscroll-behavior: contain; cursor: grab; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent); mask-image: linear-gradient(180deg, transparent, #000 36%, #000 64%, transparent)"><sc-for list="{{ ws.items }}" as="it"><div role="option" aria-selected="{{ it.on }}" style="height: 48px; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; font-size: 26px; font-weight: 400; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; opacity: {{ it.dim }}; transition: opacity 0.2s">{{ it.label }}</div></sc-for></div></div></div></div></div>
<div style="position: relative; height: 64px; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); padding: 0 20px; display: flex; align-items: center; justify-content: space-between"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><span style="position: relative; font-size: 15px; font-weight: 300">Pace</span><span aria-live="polite" style="position: relative; font-size: 26px; line-height: 1.1; letter-spacing: -0.3px">{{logPace}}</span></div>
</div></sc-if><sc-if value="{{ isSteps }}"><div style="display: flex; flex-direction: column; gap: 8px">
<div style="position: relative; height: 96px; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); padding: 0 18px; display: flex; align-items: center; justify-content: space-between"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><button type="button" aria-label="Less miles" onPointerDown="{{ mDown.down }}" onPointerUp="{{ mDown.up }}" onPointerLeave="{{ mDown.up }}" onPointerCancel="{{ mDown.up }}" onClick="{{ mDown.click }}" style="position: relative; width: 56px; height: 56px; flex: none; padding: 0; border: 0; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2)); color: #ffffff; display: flex; align-items: center; justify-content: center; touch-action: manipulation; user-select: none; -webkit-user-select: none"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 12h12"></path></svg></button><div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Miles</div><div aria-live="polite" style="font-size: 32px; line-height: 1.1; letter-spacing: -0.6px; font-variant-numeric: tabular-nums">{{logMiles}}</div></div><button type="button" aria-label="More miles" onPointerDown="{{ mUp.down }}" onPointerUp="{{ mUp.up }}" onPointerLeave="{{ mUp.up }}" onPointerCancel="{{ mUp.up }}" onClick="{{ mUp.click }}" style="position: relative; width: 56px; height: 56px; flex: none; padding: 0; border: 0; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2)); color: #ffffff; display: flex; align-items: center; justify-content: center; touch-action: manipulation; user-select: none; -webkit-user-select: none"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 6v12M6 12h12"></path></svg></button></div>
<div style="position: relative; height: 96px; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); padding: 0 18px; display: flex; align-items: center; justify-content: space-between"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><button type="button" aria-label="Less time" onPointerDown="{{ tDown.down }}" onPointerUp="{{ tDown.up }}" onPointerLeave="{{ tDown.up }}" onPointerCancel="{{ tDown.up }}" onClick="{{ tDown.click }}" style="position: relative; width: 56px; height: 56px; flex: none; padding: 0; border: 0; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2)); color: #ffffff; display: flex; align-items: center; justify-content: center; touch-action: manipulation; user-select: none; -webkit-user-select: none"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 12h12"></path></svg></button><div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Time</div><div aria-live="polite" style="font-size: 32px; line-height: 1.1; letter-spacing: -0.6px; font-variant-numeric: tabular-nums">{{logTime}}</div></div><button type="button" aria-label="More time" onPointerDown="{{ tUp.down }}" onPointerUp="{{ tUp.up }}" onPointerLeave="{{ tUp.up }}" onPointerCancel="{{ tUp.up }}" onClick="{{ tUp.click }}" style="position: relative; width: 56px; height: 56px; flex: none; padding: 0; border: 0; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2)); color: #ffffff; display: flex; align-items: center; justify-content: center; touch-action: manipulation; user-select: none; -webkit-user-select: none"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 6v12M6 12h12"></path></svg></button></div>
<div style="position: relative; height: 64px; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); padding: 0 20px; display: flex; align-items: center; justify-content: space-between"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 28px; corner-shape: superellipse(1.2); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><span style="position: relative; font-size: 15px; font-weight: 300">Pace</span><span aria-live="polite" style="position: relative; font-size: 26px; line-height: 1.1; letter-spacing: -0.3px">{{logPace}}</span></div>
</div></sc-if>
</div>
<div style="position: absolute; left: 16px; right: 16px; bottom: 16px; visibility: {{ btnShown }}; opacity: {{ btnSeen }}; transition: {{ btnWait }}"><button type="button" onClick="{{ complete }}" style="position: relative; width: 100%; height: 60px; flex: none; padding: 0; border: 0; border-radius: 30px; background: linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.2)); color: {{btnInk}}; transition: color 0.4s ease; font-size: 17px; font-weight: 500"><span aria-hidden="true" style="position: absolute; inset: 0; border-radius: 30px; background: {{btnFill}}; opacity: {{btnOn}}; transition: opacity 0.4s ease"></span><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 30px; corner-shape: superellipse(1); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><span style="position: relative">{{ btnText }}</span></button></div>
</section>
<section aria-label="Completed run" style="position: absolute; left: {{ dLeft }}; top: {{ dTop }}; width: {{ dWidth }}; height: {{ dHeight }}; visibility: {{ dShown }}; opacity: {{ dSeen }}; border-radius: {{ dRound }}; corner-shape: {{ dCorner }}; pointer-events: {{ dHits }}; overflow: hidden; background: {{cardFill}}; color: #1f0f06; transition: {{ dMove }}"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: inherit; pointer-events: none; padding: 0.8px; background: {{ dRim }}; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 50%; top: 0; width: 380px; height: 136px; margin-left: -190px; box-sizing: border-box; padding: 20px 28px; display: flex; flex-direction: column; justify-content: space-between; opacity: {{ textOn }}; transition: {{ textFade }}">
<div style="position: relative; display: flex; justify-content: space-between; align-items: center"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Completed</h2><span aria-hidden="true" style="width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #1f0f06; color: #ffb27e"><svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.4l2.5 2.5 4.8-5.4"></path></svg></span></div>
<div style="position: relative; display: flex; justify-content: space-between"><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 400">Miles</div><div style="font-size: 26px; line-height: 1.1; font-weight: 400; letter-spacing: -0.3px; white-space: nowrap">{{ranMiles}}</div></div><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 400">Pace</div><div style="font-size: 26px; line-height: 1.1; font-weight: 400; letter-spacing: -0.3px; white-space: nowrap">{{ranPace}}</div></div><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 400">Time</div><div style="font-size: 26px; line-height: 1.1; font-weight: 400; letter-spacing: -0.3px; white-space: nowrap">{{ranTime}}</div></div></div>
</div>
<span aria-hidden="true" style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: 500; opacity: {{ verbOn }}; transition: {{ verbFade }}">{{ btnLabel }}</span>
<button type="button" aria-label="Edit completed run" onClick="{{ edit }}" style="position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; border-radius: inherit; background: none"></button>
</section>
<h2 style="opacity: {{ unveil }}; pointer-events: {{ hits }}; transition: opacity {{ restFade }}; position: absolute; left: 22px; top: calc(100% - 238px); margin: 0; font-size: 18px; line-height: 26px; font-weight: 500; text-shadow: 0 0 8px rgba(0,0,0,0.3)">{{ weekTitle }}</h2>
<section aria-label="This week in miles" style="opacity: {{ unveil }}; pointer-events: {{ hits }}; transition: opacity {{ restFade }}; position: absolute; left: 14px; right: 14px; top: calc(100% - 190px); display: flex; text-shadow: 0 0 8px rgba(0,0,0,0.4)">
<sc-for list="{{ week }}" as="it"><button type="button" aria-label="{{ it.aria }}" disabled="{{ it.off }}" onClick="{{ it.pick }}" style="position: relative; flex: 1; min-width: 0; margin: 0; padding: 0; border: 0; background: none; color: #ffffff; text-shadow: inherit; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 14px; line-height: 1.25; font-weight: {{ it.weight }}; cursor: {{ it.cursor }}"><sc-if value="{{ it.today }}"><div aria-hidden="true" style="position: absolute; left: 3px; right: 3px; top: -10px; bottom: -10px; border-radius: 15px; corner-shape: superellipse(1.3); background: {{ it.glass }}"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 15px; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div></div></sc-if><span style="position: relative">{{ it.letter }}</span><div style="position: relative; height: 30px; display: flex; align-items: center"><sc-if value="{{ it.dot }}"><div style="width: 5px; height: 5px; border-radius: 50%; background: rgba(255,255,255,0.75)"></div></sc-if><sc-if value="{{ it.ringed }}"><div style="box-sizing: border-box; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1.5px solid {{ it.ring }}; background: {{ it.fill }}"><sc-if value="{{ it.check }}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="#1f0f06" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.4l2.5 2.5 4.8-5.4"></path></svg></sc-if><sc-if value="{{ it.cross }}"><svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2l-6 6"></path></svg></sc-if></div></sc-if></div><span style="position: relative">{{ it.miles }}</span></button></sc-for>
</section>

<div aria-hidden="true" style="position: absolute; left: {{ fLeft }}; top: {{ fTop }}; width: {{ fWidth }}; height: {{ fHeight }}; visibility: {{ fShown }}; border-radius: 30px; overflow: hidden; pointer-events: none; background: {{accent}}; color: #1f0f06; display: flex; align-items: center; justify-content: center; transition: {{ fMove }}"><span style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)); opacity: {{ fLabel }}; transition: {{ fFade }}"></span><span style="position: absolute; font-size: 17px; font-weight: 500; opacity: {{ fLabel }}; transition: {{ fText }}">{{ btnLabel }}</span><svg aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="#1f0f06" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="position: absolute; opacity: {{ fCheck }}; transition: {{ fMark }}"><path d="M2.4 6.4l2.5 2.5 4.8-5.4"></path></svg></div>
</div>`;

const PlanScreen = class Component extends Screen {
  // date: [tenths of a mile, workout, target pace, expected seconds]; any other day is rest
  static PLAN = {'2027-01-03': [40, 'Easy', '8:50–9:40', 2220], '2027-01-05': [40, 'Easy + strides', '8:50–9:40', 2220], '2027-01-07': [80, 'Long run', '8:45–9:30', 4380], '2027-01-08': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-10': [50, 'Easy', '8:50–9:40', 2760], '2027-01-12': [50, 'Tempo', '7:25–7:40', 2580], '2027-01-14': [100, 'Long run', '8:45–9:30', 5460], '2027-01-15': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-17': [50, 'Easy', '8:50–9:40', 2760], '2027-01-19': [50, 'Intervals', '6:50–7:05', 2550], '2027-01-21': [110, 'Long run', '8:45–9:30', 6030], '2027-01-22': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-24': [40, 'Easy', '8:50–9:40', 2220], '2027-01-26': [50, 'Tempo', '7:25–7:40', 2490], '2027-01-28': [90, 'Long run', '8:45–9:30', 4920], '2027-01-29': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-31': [60, 'Easy', '8:50–9:40', 3330], '2027-02-02': [60, 'Intervals', '6:50–7:05', 3000], '2027-02-04': [130, 'Long run', '8:45–9:30', 7110], '2027-02-05': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-07': [60, 'Easy', '8:50–9:40', 3330], '2027-02-09': [60, 'Marathon pace', '8:00', 3030], '2027-02-11': [140, 'Long run', '8:45–9:30', 7680], '2027-02-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-14': [70, 'Easy', '8:50–9:40', 3900], '2027-02-16': [70, 'Tempo', '7:25–7:40', 3420], '2027-02-18': [160, 'Long run', '8:45–9:30', 8760], '2027-02-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-21': [50, 'Easy', '8:50–9:40', 2760], '2027-02-23': [50, 'Easy + strides', '8:50–9:40', 2760], '2027-02-25': [140, 'Half marathon trial', '7:38', 6510], '2027-02-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-28': [60, 'Easy', '8:50–9:40', 3330], '2027-03-02': [70, 'Intervals', '6:50–7:05', 3450], '2027-03-04': [160, 'Long + marathon pace', '8:45–9:30', 8340], '2027-03-05': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-07': [80, 'Easy', '8:50–9:40', 4440], '2027-03-09': [80, 'Marathon pace', '8:00', 4080], '2027-03-11': [180, 'Long run', '8:45–9:30', 9840], '2027-03-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-14': [80, 'Easy', '8:50–9:40', 4440], '2027-03-16': [80, 'Tempo', '7:25–7:40', 3930], '2027-03-18': [200, 'Long run', '8:45–9:30', 10950], '2027-03-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-21': [60, 'Easy', '8:50–9:40', 3330], '2027-03-23': [70, 'Intervals', '6:50–7:05', 3480], '2027-03-25': [150, 'Long + marathon pace', '8:45–9:30', 7680], '2027-03-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-03-28': [80, 'Easy', '8:50–9:40', 4440], '2027-03-30': [80, 'Tempo', '7:25–7:40', 3930], '2027-04-01': [210, 'Long run', '8:45–9:30', 11490], '2027-04-02': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-04': [60, 'Easy', '8:50–9:40', 3330], '2027-04-06': [80, 'Marathon pace', '8:00', 3990], '2027-04-08': [180, 'Long + marathon pace', '8:45–9:30', 9180], '2027-04-09': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-11': [80, 'Easy', '8:50–9:40', 4440], '2027-04-13': [70, 'Marathon pace', '8:00', 3600], '2027-04-15': [120, 'Long run', '8:45–9:30', 6570], '2027-04-16': [30, 'Recovery', '9:15–10:00', 1740], '2027-04-18': [60, 'Easy', '8:50–9:40', 3330], '2027-04-20': [40, 'Marathon pace', '8:00', 2070], '2027-04-22': [20, 'Shakeout', '8:50–9:40', 1110], '2027-04-24': [262, 'Nashville Marathon', '8:00', 12600]};
  static START = '2027-01-03';
  static RACE = '2027-04-24'; // has its own card; never counted as training miles
  now = App.today() > Component.RACE ? Component.RACE : App.today();
  here = Math.max(1, Math.min(16, Math.floor((this.at(this.now) - this.at(Component.START)) / 6048e5) + 1));
  from = this.props.day ? Math.floor((this.at(this.props.day) - this.at(Component.START)) / 6048e5) + 1 : this.here; // the week to open on
  state = { open: this.from, picks: this.props.day ? { [this.from]: this.props.day } : {} };
  at(iso) { return new Date(iso + 'T00:00:00Z'); }
  iso(n) { return new Date(this.at(Component.START).getTime() + n * 864e5).toISOString().slice(0, 10); }
  day(iso, opts) { return this.at(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...(opts ?? { month: 'short', day: 'numeric' }) }); }
  // the photo stays still behind the glass while the cards move over it
  glass() {
    const list = this.list; if (!list) return;
    // the top bar turns to glass as soon as a card slides under it
    for (const b of this.bar?.querySelectorAll('[data-bar]') ?? []) b.style.opacity = Math.min(1, list.scrollTop / 24);
    for (const g of list.querySelectorAll('[data-glass]')) g.style.backgroundPosition = '-22px ' + (list.scrollTop - g.parentElement.offsetTop) + 'px';
  }
  follow(ms) {
    cancelAnimationFrame(this.raf); const end = performance.now() + ms;
    const tick = () => { this.glass(); if (performance.now() < end) this.raf = requestAnimationFrame(tick); };
    tick();
  }
  componentDidMount() {
    const el = this.list?.querySelector('[data-week="' + this.from + '"]');
    if (el) this.list.scrollTop = el.offsetTop - parseFloat(getComputedStyle(this.list).paddingTop);
    this.glass();
  }
  componentDidUpdate() { this.glass(); }
  componentWillUnmount() { cancelAnimationFrame(this.raf); }
  toggle(n) {
    this.setState((s) => ({ open: s.open === n ? 0 : n }), () => this.follow(700));
  }
  week(n) {
    const accent = this.props.accent ?? '#ff9b57', { PLAN } = Component, LOGS = Store.all();
    const mi = (t) => t % 10 ? (t / 10).toFixed(1) : String(t / 10);
    const pace = (t, s) => { const p = Math.round(s / (t / 10)); return Math.floor(p / 60) + ':' + String(p % 60).padStart(2, '0') + '/mi'; };
    const open = this.state.open === n, past = n < this.here, current = n === this.here;
    const dates = Array.from({ length: 7 }, (_, i) => this.iso((n - 1) * 7 + i));
    const runs = dates.filter((d) => PLAN[d] && d !== Component.RACE);
    const total = runs.reduce((a, d) => a + PLAN[d][0], 0), longest = Math.max(...runs.map((d) => PLAN[d][0]));
    const ranOn = (d) => d <= this.now ? LOGS[d] : null;
    const ran = dates.reduce((a, d) => a + (d === Component.RACE ? 0 : ranOn(d)?.[0] ?? 0), 0), count = dates.filter((d) => d !== Component.RACE && ranOn(d)).length;
    const pick = this.state.picks[n] ?? (current ? (dates.includes(this.now) ? this.now : dates[0]) : runs.reduce((a, d) => PLAN[d][0] > PLAN[a][0] ? d : a, runs[0]));
    const plan = PLAN[pick], log = ranOn(pick), started = past || current;
    const span = this.day(dates[0]) + '\u2013' + (dates[0].slice(5, 7) === dates[6].slice(5, 7) ? this.day(dates[6], { day: 'numeric' }) : this.day(dates[6]));
    const note = past ? count + ' of ' + runs.length + ' runs' : current ? mi(Math.max(0, total - ran)) + ' mi to go' : '';
    const canLog = pick <= this.now, foot = canLog ? 68 : 0; // room for the log button
    const drop = note ? 24 : 0; // room for the note under the big number
    const title = 'Week ' + n;
    return {
      n, open, title, dates: span, note, hasNote: !!note, barTop: 130 + drop + 'px', daysTop: 152 + drop + 'px',
      big: mi(past ? ran : total), unit: past ? 'of ' + mi(total) + ' mi' : 'mi',
      aria: title + ', ' + span + ', ' + mi(total) + ' miles planned', barAria: started ? mi(ran) + ' of ' + mi(total) + ' miles done' : 'Not started',
      canLog, footTop: 16 + foot + 'px', logText: log ? 'Edit Run' : 'Log Run', log: () => App.show('Home', { log: pick }),
      fill: Math.min(100, started ? ran / total * 100 : 0) + '%',
      height: open ? 354 + drop + foot + 'px' : '80px', slim: '80px', tap: open ? '60px' : '100%', round: open ? '40px' : '32px',
      tint: 'linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))',
      shutOn: open ? 0 : 1, shutFade: open ? '0.12s ease' : '0.3s ease 0.15s', openOn: 1, toggle: () => this.toggle(n),
      pickName: plan ? plan[1] : 'Rest', pickDate: this.day(pick, { weekday: 'short' }) + ' ' + this.day(pick) + (log ? ' \u00b7 Done' : ''),
      pickRun: !!(plan || log), pickMiles: log ? mi(log[0]) : plan ? mi(plan[0]) : '--', pickPace: log ? pace(log[0], log[1]) : plan ? plan[2] : '--:--',
      days: dates.map((d) => {
        const p = PLAN[d], l = ranOn(d), today = d === this.now, on = d === pick;
        const miles = d === Component.RACE ? 'Race' : l ? mi(l[0]) : p ? mi(p[0]) : 'Rest';
        return {
          letter: this.day(d, { weekday: 'narrow' }), miles, on, weight: on ? 700 : 500, dot: !p && !l, ringed: !!(p || l), check: !!l, cross: !l && !!p && d < this.now,
          ring: l ? accent : today ? '#ffffff' : 'rgba(255,255,255,0.9)', fill: l ? accent : today ? 'rgba(255,255,255,0.3)' : 'transparent',
          pick: () => this.setState((s) => ({ picks: { ...s.picks, [n]: d } }), () => this.follow(700)),
          aria: this.day(d, { weekday: 'long' }) + ' ' + this.day(d) + ', ' + (d === Component.RACE ? 'Nashville Marathon, 26.2 miles' : p || l ? miles + ' miles' : 'rest day') + (l ? ', completed' : today ? ', today' : '')
        };
      })
    };
  }
  renderVals() {
    const race = Store.all()[Component.RACE], two = (n) => String(n).padStart(2, '0');
    return {
      finish: race ? Math.floor(race[1] / 3600) + ':' + two(Math.floor(race[1] / 60) % 60) + ':' + two(race[1] % 60) : '',
      accent: this.props.accent ?? '#ff9b57',
      weeks: Array.from({ length: 16 }, (_, i) => this.week(i + 1)),
      barRef: (el) => { this.bar = el; },
      listRef: (el) => { this.list = el; },
      onScroll: () => this.glass()
    };
  }
};
PlanScreen.template = String.raw`<div style="position: relative; width: 424px; height: 100%; overflow: hidden; box-sizing: border-box; color: #ffffff; font-family: Figtree, system-ui, sans-serif; background: #1c1c1c">
<img src="assets/valley.jpg" alt="Misty valley with a stream and a turf-roofed hut" style="position: absolute; left: 0; top: 0; width: 424px; height: 100%; object-fit: cover">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.42), rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.62)); pointer-events: none"></div>

<div style="position: absolute; inset: 0; -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 134px), rgba(0,0,0,0.42) calc(100% - 62px), transparent calc(100% - 10px)); mask-image: linear-gradient(180deg, #000 calc(100% - 134px), rgba(0,0,0,0.42) calc(100% - 62px), transparent calc(100% - 10px))">
<div ref="{{ listRef }}" onScroll="{{ onScroll }}" class="weeks" role="region" aria-label="Training weeks" tabindex="0" style="position: absolute; inset: 0; box-sizing: border-box; padding: calc(var(--lift, 0px) + 54px) 22px 170px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px">
<sc-for list="{{ weeks }}" as="w"><section aria-label="{{ w.title }}" data-week="{{ w.n }}" style="position: relative; flex: none; height: {{ w.height }}; border-radius: {{ w.round }}; corner-shape: superellipse(1.3); overflow: hidden; transition: height 0.5s cubic-bezier(0.32, 0.72, 0, 1), border-radius 0.5s cubic-bezier(0.32, 0.72, 0, 1)">
<div aria-hidden="true" data-glass="1" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') 0 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: {{ w.tint }}"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<button type="button" aria-expanded="{{ w.open }}" aria-label="{{ w.aria }}" onClick="{{ w.toggle }}" style="position: absolute; left: 0; right: 0; top: 0; height: {{ w.tap }}; padding: 0; border: 0; background: none"></button>
<div style="position: absolute; left: 28px; right: 28px; top: 0; height: {{ w.slim }}; display: flex; justify-content: space-between; align-items: center; opacity: {{ w.shutOn }}; transition: opacity {{ w.shutFade }}; pointer-events: none">
<div style="display: flex; flex-direction: column; gap: 2px"><div style="font-size: 18px; line-height: 26px; font-weight: 500">{{ w.title }}</div><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{ w.dates }}</div></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><div style="display: flex; align-items: baseline; gap: 5px; height: 26px; line-height: 26px"><span style="font-size: 26px; letter-spacing: -0.3px">{{ w.big }}</span><span style="font-size: 15px; font-weight: 500">{{ w.unit }}</span></div><sc-if value="{{ w.hasNote }}"><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{ w.note }}</div></sc-if></div>
</div>
<sc-if value="{{ w.open }}"><div style="position: absolute; left: 0; right: 0; top: 0; height: {{ w.height }}; opacity: {{ w.openOn }}; transition: opacity 0.3s ease 0.1s; pointer-events: none">
<div style="position: absolute; left: 28px; right: 28px; top: 24px; display: flex; justify-content: space-between; font-size: 18px; line-height: 26px; font-weight: 500"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">{{ w.title }}</h2><span>{{ w.dates }}</span></div>
<div style="position: absolute; left: 26px; right: 28px; top: 62px; display: flex; justify-content: space-between; align-items: baseline"><div style="display: flex; align-items: baseline; gap: 7px"><span style="font-size: 56px; line-height: 56px; font-weight: 300; letter-spacing: -0.045em">{{ w.big }}</span><span style="font-size: 18px; font-weight: 500">{{ w.unit }}</span></div></div><div style="position: absolute; left: 28px; top: 120px; font-size: 15px; line-height: 19px; font-weight: 300">{{ w.note }}</div>
<div role="img" aria-label="{{ w.barAria }}" style="position: absolute; left: 28px; right: 28px; top: {{ w.barTop }}; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.16); overflow: hidden"><div style="width: {{ w.fill }}; height: 100%; border-radius: 4px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), {{accent}}"></div></div>
<div style="position: absolute; left: 10px; right: 10px; top: {{ w.daysTop }}; display: flex; pointer-events: auto"><sc-for list="{{ w.days }}" as="it"><button type="button" aria-label="{{ it.aria }}" aria-pressed="{{ it.on }}" onClick="{{ it.pick }}" style="position: relative; flex: 1; min-width: 0; margin: 0; padding: 10px 0; border: 0; background: none; color: #ffffff; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 14px; line-height: 1.25; font-weight: {{ it.weight }}"><sc-if value="{{ it.on }}"><div aria-hidden="true" style="position: absolute; inset: 0 1px; border-radius: 15px; corner-shape: superellipse(1.3); background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 15px; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div></div></sc-if><span style="position: relative">{{ it.letter }}</span><div style="position: relative; height: 30px; display: flex; align-items: center"><sc-if value="{{ it.dot }}"><div style="width: 5px; height: 5px; border-radius: 50%; background: rgba(255,255,255,0.75)"></div></sc-if><sc-if value="{{ it.ringed }}"><div style="box-sizing: border-box; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1.5px solid {{ it.ring }}; background: {{ it.fill }}"><sc-if value="{{ it.check }}"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="#1f0f06" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.4 6.4l2.5 2.5 4.8-5.4"></path></svg></sc-if><sc-if value="{{ it.cross }}"><svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2l-6 6"></path></svg></sc-if></div></sc-if></div><span style="position: relative">{{ it.miles }}</span></button></sc-for></div>
<div aria-live="polite" style="position: absolute; left: 16px; right: 16px; bottom: {{ w.footTop }}; height: 72px; box-sizing: border-box; padding: 0 20px; border-radius: 26px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); display: flex; justify-content: space-between; align-items: center"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 26px; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><div style="position: relative; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; line-height: 26px; font-weight: 500">{{ w.pickName }}</span><span style="font-size: 15px; line-height: 19px; font-weight: 300">{{ w.pickDate }}</span></div><div style="position: relative; display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><div style="display: flex; align-items: baseline; gap: 5px; height: 26px; line-height: 26px"><span style="font-size: 26px; letter-spacing: -0.3px">{{ w.pickMiles }}</span><sc-if value="{{ w.pickRun }}"><span style="font-size: 15px; font-weight: 500">mi</span></sc-if></div><span style="font-size: 15px; line-height: 19px; font-weight: 300">{{ w.pickPace }}</span></div></div><sc-if value="{{ w.canLog }}"><button type="button" onClick="{{ w.log }}" style="position: absolute; left: 16px; right: 16px; bottom: 16px; height: 60px; border: 0; border-radius: 30px; background: linear-gradient(180deg, rgba(255,255,255,0.15), rgba(255,255,255,0.24)); color: #ffffff; font-size: 18px; font-weight: 500; pointer-events: auto"><span aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 30px; pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.3)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></span>{{ w.logText }}</button></sc-if>
</div></sc-if>
</section></sc-for>
<section aria-label="Race day" style="position: relative; flex: none; height: 96px; border-radius: 32px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="1" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') 0 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.32), rgba(255,255,255,0.2) 45%, rgba(255,255,255,0.28))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; inset: 0; padding: 0 28px; display: flex; justify-content: space-between; align-items: center"><div style="display: flex; flex-direction: column; gap: 2px"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Nashville Marathon</h2><div style="font-size: 15px; line-height: 19px; font-weight: 300">Sat, Apr 24</div></div><div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><div style="display: flex; align-items: baseline; gap: 5px; height: 26px; line-height: 26px"><span style="font-size: 26px; letter-spacing: -0.3px">26.2</span><span style="font-size: 15px; font-weight: 500">mi</span></div><sc-if value="{{ finish }}"><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{ finish }}</div></sc-if></div></div>
</section>
</div>
</div>
<header ref="{{ barRef }}" style="position: absolute; left: 0; right: 0; top: 0; height: calc(var(--lift, 0px) + 46px); pointer-events: none">
<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden"><div data-bar="1" style="position: absolute; inset: 0 0 -40px; opacity: 0; -webkit-backdrop-filter: blur(12px) brightness(0.94); backdrop-filter: blur(12px) brightness(0.94)"></div></div>
<div aria-hidden="true" data-bar="1" style="position: absolute; inset: 0; opacity: 0; background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.12))"></div>
<div aria-hidden="true" data-bar="1" style="position: absolute; left: 0; right: 0; bottom: 0; height: 0.8px; opacity: 0; background: linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.08))"></div>
<div class="sky" aria-hidden="true"></div>
</header>

</div>`;

const ProgressScreen = class Component extends Screen {
  // date: [tenths of a mile, workout, target pace, expected seconds]; any other day is rest
  static PLAN = {'2027-01-03': [40, 'Easy', '8:50–9:40', 2220], '2027-01-05': [40, 'Easy + strides', '8:50–9:40', 2220], '2027-01-07': [80, 'Long run', '8:45–9:30', 4380], '2027-01-08': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-10': [50, 'Easy', '8:50–9:40', 2760], '2027-01-12': [50, 'Tempo', '7:25–7:40', 2580], '2027-01-14': [100, 'Long run', '8:45–9:30', 5460], '2027-01-15': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-17': [50, 'Easy', '8:50–9:40', 2760], '2027-01-19': [50, 'Intervals', '6:50–7:05', 2550], '2027-01-21': [110, 'Long run', '8:45–9:30', 6030], '2027-01-22': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-24': [40, 'Easy', '8:50–9:40', 2220], '2027-01-26': [50, 'Tempo', '7:25–7:40', 2490], '2027-01-28': [90, 'Long run', '8:45–9:30', 4920], '2027-01-29': [30, 'Recovery', '9:15–10:00', 1740], '2027-01-31': [60, 'Easy', '8:50–9:40', 3330], '2027-02-02': [60, 'Intervals', '6:50–7:05', 3000], '2027-02-04': [130, 'Long run', '8:45–9:30', 7110], '2027-02-05': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-07': [60, 'Easy', '8:50–9:40', 3330], '2027-02-09': [60, 'Marathon pace', '8:00', 3030], '2027-02-11': [140, 'Long run', '8:45–9:30', 7680], '2027-02-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-14': [70, 'Easy', '8:50–9:40', 3900], '2027-02-16': [70, 'Tempo', '7:25–7:40', 3420], '2027-02-18': [160, 'Long run', '8:45–9:30', 8760], '2027-02-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-02-21': [50, 'Easy', '8:50–9:40', 2760], '2027-02-23': [50, 'Easy + strides', '8:50–9:40', 2760], '2027-02-25': [140, 'Half marathon trial', '7:38', 6510], '2027-02-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-02-28': [60, 'Easy', '8:50–9:40', 3330], '2027-03-02': [70, 'Intervals', '6:50–7:05', 3450], '2027-03-04': [160, 'Long + marathon pace', '8:45–9:30', 8340], '2027-03-05': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-07': [80, 'Easy', '8:50–9:40', 4440], '2027-03-09': [80, 'Marathon pace', '8:00', 4080], '2027-03-11': [180, 'Long run', '8:45–9:30', 9840], '2027-03-12': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-14': [80, 'Easy', '8:50–9:40', 4440], '2027-03-16': [80, 'Tempo', '7:25–7:40', 3930], '2027-03-18': [200, 'Long run', '8:45–9:30', 10950], '2027-03-19': [40, 'Recovery', '9:15–10:00', 2310], '2027-03-21': [60, 'Easy', '8:50–9:40', 3330], '2027-03-23': [70, 'Intervals', '6:50–7:05', 3480], '2027-03-25': [150, 'Long + marathon pace', '8:45–9:30', 7680], '2027-03-26': [30, 'Recovery', '9:15–10:00', 1740], '2027-03-28': [80, 'Easy', '8:50–9:40', 4440], '2027-03-30': [80, 'Tempo', '7:25–7:40', 3930], '2027-04-01': [210, 'Long run', '8:45–9:30', 11490], '2027-04-02': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-04': [60, 'Easy', '8:50–9:40', 3330], '2027-04-06': [80, 'Marathon pace', '8:00', 3990], '2027-04-08': [180, 'Long + marathon pace', '8:45–9:30', 9180], '2027-04-09': [40, 'Recovery', '9:15–10:00', 2310], '2027-04-11': [80, 'Easy', '8:50–9:40', 4440], '2027-04-13': [70, 'Marathon pace', '8:00', 3600], '2027-04-15': [120, 'Long run', '8:45–9:30', 6570], '2027-04-16': [30, 'Recovery', '9:15–10:00', 1740], '2027-04-18': [60, 'Easy', '8:50–9:40', 3330], '2027-04-20': [40, 'Marathon pace', '8:00', 2070], '2027-04-22': [20, 'Shakeout', '8:50–9:40', 1110], '2027-04-24': [262, 'Nashville Marathon', '8:00', 12600]};
  static START = '2027-01-03';
  static RACE = '2027-04-24'; // never counted as training miles
  static HALF = '2027-02-25'; // half marathon trial
  now = App.today() > Component.RACE ? Component.RACE : App.today();
  here = Math.max(1, Math.min(16, Math.floor((this.at(this.now) - this.at(Component.START)) / 6048e5) + 1));
  state = { pick: this.here };
  at(iso) { return new Date(iso + 'T00:00:00Z'); }
  iso(n) { return new Date(this.at(Component.START).getTime() + n * 864e5).toISOString().slice(0, 10); }
  day(iso, opts) { return this.at(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...(opts ?? { month: 'short', day: 'numeric' }) }); }
  // the photo stays still behind the glass while the cards move over it
  glass() {
    const list = this.list; if (!list) return;
    for (const b of this.bar?.querySelectorAll('[data-bar]') ?? []) b.style.opacity = Math.min(1, list.scrollTop / 24);
    const top = list.getBoundingClientRect(), k = top.height / list.offsetHeight || 1;
    for (const g of list.querySelectorAll('[data-glass]')) g.style.backgroundPosition = g.dataset.glass + 'px ' + (top.top - g.parentElement.getBoundingClientRect().top) / k + 'px';
  }
  componentDidMount() { if (this.props.bottom && this.list) this.list.scrollTop = 9999; this.glass(); }
  componentDidUpdate() { this.glass(); }
  // slide a finger sideways over the bars to move through the weeks; up and down still scrolls the page
  scrubDown = (e) => { this.from = { x: e.clientX, y: e.clientY, on: false }; };
  scrubEnd = () => { this.from = null; };
  scrubMove = (e) => {
    if (e.pointerType !== 'mouse') {
      const f = this.from; if (!f) return;
      const dx = Math.abs(e.clientX - f.x), dy = Math.abs(e.clientY - f.y);
      if (!f.on) { if (dx < 6 || dx < dy) return; f.on = true; }
    }
    const b = e.currentTarget.getBoundingClientRect();
    const pick = Math.max(1, Math.min(16, Math.floor((e.clientX - b.left) / b.width * 16) + 1));
    if (pick !== this.state.pick) this.setState({ pick });
  };
  logs() {
    return Object.fromEntries(Object.entries(Store.all()).filter(([d]) => d <= this.now && d >= Component.START));
  }
  // Predicted marathon, in seconds, from the training weeks finished so far.
  // Tanda (2011): race pace from average weekly distance and average pace over the last 8 weeks.
  predict(weeks, logs, finished) {
    const end = Math.min(finished, 14); // hold steady through the last two weeks, when he runs less on purpose
    if (end < 4) return null;
    const span = weeks.slice(Math.max(0, end - 8), end), days = span.flatMap((w) => w.days).filter((d) => logs[d]);
    const km = days.reduce((a, d) => a + logs[d][0], 0) * 0.1609344, secs = days.reduce((a, d) => a + logs[d][1], 0);
    if (days.length < 8 || !km) return null;
    const time = (17.1 + 140 * Math.exp(-0.0053 * km / span.length) + 0.55 * secs / km) * 42.195;
    // the half marathon trial gives it a nudge: double plus slowdown, plus 10 minutes because that usually comes out too fast
    const half = Component.HALF < weeks[end - 1].days[6] && logs[Component.HALF];
    if (!half || half[0] < 131) return time;
    return time * 0.75 + (half[1] / half[0] * 131.1 * 2.085 + 600) * 0.25;
  }
  renderVals() {
    const accent = this.props.accent ?? '#ff9b57', { PLAN } = Component, logs = this.logs();
    const mi = (t) => t % 10 ? (t / 10).toFixed(1) : String(t / 10);
    const clock = (s) => Math.floor(s / 60) + ':' + String(Math.round(s) % 60).padStart(2, '0');
    const weeks = Array.from({ length: 16 }, (_, i) => {
      const days = Array.from({ length: 7 }, (_, d) => this.iso(i * 7 + d));
      const sum = (o) => days.reduce((a, d) => a + (d === Component.RACE ? 0 : o[d]?.[0] ?? 0), 0), max = (o) => Math.max(0, ...days.map((d) => o[d]?.[0] ?? 0));
      return { n: i + 1, days, plan: sum(PLAN), ran: sum(logs), longPlan: max(PLAN), longRan: Math.max(0, ...days.map((d) => d === Component.RACE ? 0 : logs[d]?.[0] ?? 0)) };
    });
    const most = Math.max(...weeks.map((w) => Math.max(w.plan, w.ran))), H = 160;
    const total = weeks.reduce((a, w) => a + w.plan, 0), ran = weeks.reduce((a, w) => a + w.ran, 0), all = Object.keys(logs).filter((d) => d !== Component.RACE).map((d) => logs[d]);
    const span = (w) => this.day(w.days[0]) + '\u2013' + (w.days[0].slice(5, 7) === w.days[6].slice(5, 7) ? this.day(w.days[6], { day: 'numeric' }) : this.day(w.days[6]));
    const p = weeks[this.state.pick - 1], name = (n) => 'Week ' + n;
    const x = (n) => 4 + (n - 1) / 15 * 123, line = (pts) => pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('');
    const y = (t) => 60 - (t - 60) / 202 * 56, longs = weeks.filter((w) => w.longRan && (w.n < this.here || w.longRan >= w.longPlan * 0.8)).map((w) => [x(w.n), y(w.longRan)]);
    const paces = weeks.flatMap((w) => w.days.filter((d) => logs[d] && PLAN[d]?.[1] === 'Long run').map((d) => [w.n, logs[d][1] / (logs[d][0] / 10)]));
    const py = (s) => Math.max(4, Math.min(60, 4 + (s - 495) / 105 * 56)), pts = paces.map(([n, s]) => [x(n), py(s)]);
    const last = longs[longs.length - 1] ?? [-20, 0], tip = pts[pts.length - 1] ?? [-20, 0], pace = paces.length ? clock(paces[paces.length - 1][1]) : '--:--';
    const secs = all.reduce((a, l) => a + l[1], 0), longest = Math.max(0, ...weeks.map((w) => w.longRan)), started = p.n <= this.here;
    const next = Object.keys(PLAN).find((d) => d >= this.now && !logs[d] && /long/i.test(PLAN[d][1])), away = Math.round((this.at(next ?? '2027-04-24') - this.at(this.now)) / 864e5);
    const longDay = Object.keys(logs).filter((d) => d !== Component.RACE && logs[d][0] === longest).pop();
    const hm = (s) => { const m = Math.round(s / 60); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
    const guess = this.predict(weeks, logs, this.here - 1), before = this.predict(weeks, logs, Math.min(this.here - 1, 14) - 4);
    const gain = guess && before ? Math.round(before / 60) - Math.round(guess / 60) : 0;
    return {
      hasPred: !!guess, pred: guess ? hm(guess) : '--:--', goalTime: hm(PLAN[Component.RACE][3]),
      predNote: !guess ? (this.here <= 4 ? 'Ready after week 4' : 'Log more runs to see this') : !before ? 'Updates every week' : gain ? Math.abs(gain) + ' min ' + (gain > 0 ? 'faster' : 'slower') + ' than 4 weeks ago' : 'Same as 4 weeks ago',
      predAria: guess ? hm(guess).replace(':', ' hours ') + ' minutes, estimate' : 'Not ready yet',
      accent, where: this.now < Component.START ? 'Starts Jan 3' : 'Week ' + this.here + ' of 16',
      totalRan: mi(ran), totalPlan: Math.round(total / 10), totalFill: Math.min(100, ran / total * 100) + '%', totalAria: mi(ran) + ' of ' + mi(total) + ' miles run',
      bars: weeks.map((w) => ({
        wide: w.n === p.n ? '17px' : '12px', label: w.n % 2 ? '' : String(w.n), on: w.n === p.n, weight: w.n === p.n ? 700 : 400,
        plan: Math.max(w.plan, w.ran) / most * H + 'px', ran: w.ran ? w.ran / Math.max(w.plan, w.ran) * 100 + '%' : '0%',
        shade: w.n === p.n ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.22)',
        aria: name(w.n) + ', ' + span(w) + ', ' + mi(w.ran) + ' of ' + mi(w.plan) + ' miles',
        pick: () => this.setState({ pick: w.n })
      })),
      pickTitle: name(p.n), pickDates: span(p), pickBig: mi(started ? p.ran : p.plan), pickUnit: started ? 'of ' + mi(p.plan) + ' mi' : 'mi planned',
      longBig: mi(longest), longPlan: line(weeks.map((w) => [x(w.n), y(w.longPlan)])), longRan: longs.length > 1 ? line(longs) : 'M0 0', longX: last[0], longY: last[1], raceX: x(16), raceY: y(262),
      longAria: 'Longest run so far ' + mi(longest) + ' miles, building to 21 miles and then the 26.2 mile race',
      paceBig: pace, paceLine: pts.length > 1 ? line(pts) : 'M0 0', paceX: tip[0], paceY: tip[1], bandY: py(525), bandH: py(570) - py(525),
      paceAria: 'Latest long run pace ' + pace + ' per mile. The shaded band is the target, 8:45 to 9:30',
      runs: all.length, avg: all.length ? (ran / all.length / 10).toFixed(1) : '0', avgPace: ran ? clock(secs / (ran / 10)) : '--:--',
      charts: this.props.cards === 'charts', simple: this.props.cards !== 'charts',
      longFill: Math.min(100, longest / 262 * 100) + '%', longLeft: longDay ? this.day(longDay, { weekday: 'short', month: 'short', day: 'numeric' }) : 'No runs yet', longSimpleAria: mi(longest) + ' of 26.2 miles',
      nextTitle: next ? 'Next Long Run' : 'Race Day', nextBig: next ? mi(PLAN[next][0]) : '26.2', nextDay: this.day(next ?? '2027-04-24', { weekday: 'short', month: 'short', day: 'numeric' }), nextIn: away === 0 ? 'Today' : away === 1 ? 'Tomorrow' : 'In ' + away + ' days',
      scrubDown: this.scrubDown, scrubMove: this.scrubMove, scrubEnd: this.scrubEnd,
      barRef: (el) => { this.bar = el; }, listRef: (el) => { this.list = el; }, onScroll: () => this.glass()
    };
  }
};
ProgressScreen.template = String.raw`<div style="position: relative; width: 424px; height: 100%; overflow: hidden; box-sizing: border-box; color: #ffffff; font-family: Figtree, system-ui, sans-serif; background: #1c1c1c">
<img src="assets/valley.jpg" alt="Misty valley with a stream and a turf-roofed hut" style="position: absolute; left: 0; top: 0; width: 424px; height: 100%; object-fit: cover">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.42), rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.62)); pointer-events: none"></div>

<div style="position: absolute; inset: 0; -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 134px), rgba(0,0,0,0.42) calc(100% - 62px), transparent calc(100% - 10px)); mask-image: linear-gradient(180deg, #000 calc(100% - 134px), rgba(0,0,0,0.42) calc(100% - 62px), transparent calc(100% - 10px))">
<div ref="{{ listRef }}" onScroll="{{ onScroll }}" class="weeks" role="region" aria-label="Progress" tabindex="0" style="position: absolute; inset: 0; box-sizing: border-box; padding: calc(var(--lift, 0px) + 54px) 22px 170px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px">
<section aria-label="Total miles" style="position: relative; flex: none; width: 380px; height: 188px; border-radius: 40px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-22" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') -20px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 28px; right: 28px; top: 24px; display: flex; justify-content: space-between; font-size: 18px; line-height: 26px; font-weight: 500"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Total Miles</h2><span>{{where}}</span></div><div style="position: absolute; left: 24px; top: 62px"><div style="display: flex; align-items: baseline; gap: 8px; white-space: nowrap; line-height: 1"><span style="font-size: 88px; font-weight: 300; letter-spacing: -0.05em">{{totalRan}}</span><span style="font-size: 18px; font-weight: 500">of {{totalPlan}} mi</span></div></div><div role="img" aria-label="{{totalAria}}" style="position: absolute; left: 28px; right: 28px; bottom: 26px; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.16); overflow: hidden"><div style="width: {{totalFill}}; height: 100%; border-radius: 4px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), {{accent}}"></div></div>
</section>
<section aria-label="Totals so far" style="position: relative; flex: none; width: 380px; height: 96px; border-radius: 36px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-22" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') -20px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; inset: 0; padding: 0 28px; display: flex; justify-content: space-between; align-items: center"><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Runs</div><div style="font-size: 26px; line-height: 1.1; letter-spacing: -0.3px; white-space: nowrap">{{runs}}</div></div><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Avg Distance</div><div style="font-size: 26px; line-height: 1.1; letter-spacing: -0.3px; white-space: nowrap">{{avg}} mi</div></div><div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="font-size: 15px; line-height: 1.25; font-weight: 300">Avg Pace</div><div style="font-size: 26px; line-height: 1.1; letter-spacing: -0.3px; white-space: nowrap">{{avgPace}}</div></div></div>
</section>
<section aria-label="Miles per week" style="position: relative; flex: none; width: 380px; height: 358px; border-radius: 40px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-22" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') -20px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 28px; right: 28px; top: 24px; display: flex; justify-content: space-between; align-items: center"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Miles per Week</h2><div style="display: flex; gap: 14px; font-size: 15px; line-height: 19px; font-weight: 300"><span style="display: flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 8px; height: 8px; border-radius: 50%; background: {{accent}}"></span>Ran</span><span style="display: flex; align-items: center; gap: 6px"><span aria-hidden="true" style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4)"></span>Planned</span></div></div><div style="position: absolute; left: 22px; right: 22px; top: 144px"><div onPointerDown="{{ scrubDown }}" onPointerMove="{{ scrubMove }}" onPointerUp="{{ scrubEnd }}" onPointerCancel="{{ scrubEnd }}" style="display: flex; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none"><sc-for list="{{ bars }}" as="b"><button type="button" aria-label="{{ b.aria }}" aria-pressed="{{ b.on }}" onClick="{{ b.pick }}" style="position: relative; flex: 1; min-width: 0; height: 190px; margin: 0; padding: 0; border: 0; background: none; color: #ffffff"><span style="position: absolute; left: 50%; bottom: 26px; width: {{ b.wide }}; transform: translateX(-50%); height: {{ b.plan }}; border-radius: 9px; background: {{ b.shade }}; overflow: hidden; transition: background 0.2s, width 0.2s cubic-bezier(0.32, 0.72, 0, 1)"><span style="position: absolute; left: 0; right: 0; bottom: 0; height: {{ b.ran }}; border-radius: 9px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), {{accent}}"></span></span><span style="position: absolute; left: 50%; bottom: 0; width: 40px; margin-left: -20px; text-align: center; font-size: 13px; line-height: 18px; font-weight: {{ b.weight }}">{{ b.label }}</span></button></sc-for></div></div><div aria-live="polite" style="position: absolute; left: 16px; right: 16px; top: 62px; height: 72px; box-sizing: border-box; padding: 0 20px; border-radius: 26px; corner-shape: superellipse(1.2); background: rgba(255,255,255,0.07); display: flex; justify-content: space-between; align-items: center"><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: 26px; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.12)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div><div style="position: relative; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; line-height: 26px; font-weight: 500">{{pickTitle}}</span><span style="font-size: 15px; line-height: 19px; font-weight: 300">{{pickDates}}</span></div><div style="position: relative; display: flex; align-items: baseline; gap: 5px"><span style="font-size: 26px; letter-spacing: -0.3px">{{pickBig}}</span><span style="font-size: 15px; font-weight: 500">{{pickUnit}}</span></div></div>
</section>
<section aria-label="Predicted marathon time" style="position: relative; flex: none; width: 380px; height: 164px; border-radius: 40px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-22" style="position: absolute; left: 0; top: 0; width: 380px; height: 919px; background: url('assets/glass-list.jpg') -20px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 28px; right: 28px; top: 24px; display: flex; justify-content: space-between; font-size: 18px; line-height: 26px; font-weight: 500"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Predicted Marathon</h2><span>Goal {{goalTime}}</span></div><div style="position: absolute; left: 26px; top: 62px"><div role="text" aria-label="{{predAria}}" style="display: flex; align-items: baseline; gap: 8px; white-space: nowrap"><span style="font-size: 56px; line-height: 56px; font-weight: 300; letter-spacing: -0.045em">{{pred}}</span><sc-if value="{{ hasPred }}"><span style="font-size: 18px; font-weight: 500">estimate</span></sc-if></div></div><div style="position: absolute; left: 28px; top: 121px; font-size: 15px; line-height: 19px; font-weight: 300">{{predNote}}</div>
</section>
<sc-if value="{{ simple }}"><div style="flex: none; display: flex; gap: 8px"><section aria-label="Longest Run" style="position: relative; flex: none; width: 186px; height: 176px; border-radius: 36px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-22" style="position: absolute; left: 0; top: 0; width: 186px; height: 919px; background: url('assets/glass-list.jpg') -20px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 20px; right: 16px; top: 20px"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">Longest Run</h2><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{longLeft}}</div></div><div style="position: absolute; left: 18px; top: 74px"><div style="display: flex; align-items: baseline; gap: 8px; white-space: nowrap; line-height: 1"><span style="font-size: 40px; font-weight: 300; letter-spacing: -0.05em">{{longBig}}</span><span style="font-size: 15px; font-weight: 500">mi</span></div></div><div style="position: absolute; left: 20px; right: 20px; bottom: 20px"><div role="img" aria-label="{{longSimpleAria}}" style="display: flex; align-items: center; gap: 8px"><div style="flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.16); overflow: hidden"><div style="width: {{longFill}}; height: 100%; border-radius: 4px; background: linear-gradient(180deg, rgba(255,255,255,0.1), rgba(255,255,255,0.22)), {{accent}}"></div></div><span style="font-size: 15px; line-height: 19px; font-weight: 300">26.2</span></div></div>
</section><section aria-label="{{nextTitle}}" style="position: relative; flex: none; width: 186px; height: 176px; border-radius: 36px; corner-shape: superellipse(1.3); overflow: hidden">
<div aria-hidden="true" data-glass="-216" style="position: absolute; left: 0; top: 0; width: 186px; height: 919px; background: url('assets/glass-list.jpg') -199px 0 / 424px 919px no-repeat"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,0.17), rgba(255,255,255,0.09) 45%, rgba(255,255,255,0.13))"></div><div aria-hidden="true" style="position: absolute; inset: 0; box-sizing: border-box; border-radius: inherit; corner-shape: superellipse(1.3); pointer-events: none; padding: 0.8px; background: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.17)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)"></div>
<div style="position: absolute; left: 20px; right: 16px; top: 20px"><h2 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 500">{{nextTitle}}</h2><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{nextDay}}</div></div><div style="position: absolute; left: 18px; top: 74px"><div style="display: flex; align-items: baseline; gap: 8px; white-space: nowrap; line-height: 1"><span style="font-size: 40px; font-weight: 300; letter-spacing: -0.05em">{{nextBig}}</span><span style="font-size: 15px; font-weight: 500">mi</span></div></div><div style="position: absolute; left: 20px; right: 20px; bottom: 20px"><div style="font-size: 15px; line-height: 19px; font-weight: 300">{{nextIn}}</div></div>
</section></div></sc-if>
</div>
</div>
<header ref="{{ barRef }}" style="position: absolute; left: 0; right: 0; top: 0; height: calc(var(--lift, 0px) + 46px); pointer-events: none">
<div aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden"><div data-bar="1" style="position: absolute; inset: 0 0 -40px; opacity: 0; -webkit-backdrop-filter: blur(12px) brightness(0.94); backdrop-filter: blur(12px) brightness(0.94)"></div></div>
<div aria-hidden="true" data-bar="1" style="position: absolute; inset: 0; opacity: 0; background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.12))"></div>
<div aria-hidden="true" data-bar="1" style="position: absolute; left: 0; right: 0; bottom: 0; height: 0.8px; opacity: 0; background: linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.08))"></div>
<div class="sky" aria-hidden="true"></div>
</header>

</div>`;

