(() => {
const F = PitFeed, L = F.track.length, $ = id => document.getElementById(id), RACE = F.race.minutes * 60, END = F.duration;
const CLIFF = 72, BEST = { soft: 84, medium: 91, hard: 98, wet: 62 }, CLASS = { hypercar: 'Hypercar', gt3: 'GT3' };
const byId = Object.fromEntries(F.race.cars.map(c => [c.id, c])), byName = Object.fromEntries(F.race.cars.map(c => [c.name, c]));
let me = 5, S = null, A = null;
const css = getComputedStyle(document.documentElement), V = n => css.getPropertyValue('--' + n).trim();
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- words ---------- */
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, cap = t => t[0].toUpperCase() + t.slice(1), r0 = Math.round;
const mmss = t => { t = Math.max(0, Math.floor(t)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
const lapT = t => t == null ? '' : `${Math.floor((t + .05) / 60)}:${((t + .05) % 60).toFixed(2).slice(0, -1).padStart(4, '0')}`;
const sec = t => t >= 99.5 ? mmss(t) : t.toFixed(1), n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('.0', '');
const lapsW = n => `${n} ${+n === 1 ? 'lap' : 'laps'}`;
const set = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const html = (el, t) => { if (el._h !== t) { el._h = t; el.innerHTML = t; } };

/* ---------- history, drawn only up to the current moment ---------- */
const STEP = 10, hist = [];
for (let t = 0; t <= END; t += STEP) { const s = F.at(t); hist.push({ t, flag: s.flag, rain: mean(s.weather.rain), cars: Object.fromEntries(s.cars.map(c => [c.id, { fuel: c.fuel, kind: c.tyre.kind, laps: c.tyre.laps, pos: c.classPosition, pit: c.status === 'pit' }])) }); }

/* ---------- estimates ---------- */
const scSpans = s => { const o = []; for (const e of s.events) { if (e.type === 'caution') o.push([e.time, Infinity]); if (e.type === 'green' && o.length) o.at(-1)[1] = e.time; } return o; };
// last lap without a stop, an out-lap or the safety car
function pace(c, spans) {
  const clean = c.laps.filter((l, i) => !l.pit && !(c.laps[i - 1] && c.laps[i - 1].pit) && !spans.some(([a, b]) => l.end > a && l.end - l.time < b));
  return (clean.at(-1) || c.laps.at(-1) || {}).time || null;
}
function finish(s, c, spans) {
  const lead = s.cars[0], pl = pace(lead, spans), pc = pace(c, spans); if (!pl || !pc) return null;
  const flagEvent = s.events.find(e => e.type === 'flag');
  let flag = flagEvent ? flagEvent.time : s.time + (L - lead.at) / L * pl; if (!flagEvent) while (flag < RACE) flag += pl;
  let t = s.time + (L - c.at) / L * pc, laps = (L - c.at) / L; while (t < flag - .01) { t += pc; laps++; }
  return { t, laps, pc };
}
// what earlier stops show about lane time and work rates
const laneCache = new Map();
function laneTime(e) {
  if (laneCache.has(e)) return laneCache.get(e);
  const pit = t => F.at(t).cars.find(c => c.id === e.car).status === 'pit'; let a = e.time, b = e.time;
  while (a > 0 && pit(a - 1)) a--; while (b < END && pit(b + 1)) b++;
  const v = { lane: b - a + 1 - +/Stops (\d+)/.exec(e.text)[1], done: b + 1 }; laneCache.set(e, v); return v;
}
const med = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : null;
function learned(s) {
  const lanes = [], tyre = [], rate = [];
  for (const e of s.events) {
    if (e.type !== 'pit') continue; const l = laneTime(e); if (l.done <= s.time) lanes.push(l.lane);
    const pen = +(/(\d+) s penalty/.exec(e.text) || [0, 0])[1], t = +/Stops (\d+)/.exec(e.text)[1] - pen, litres = +(/(\d+) L/.exec(e.text) || [0, 0])[1], ty = /tyres/.test(e.text), rep = /repairs/.test(e.text);
    if (ty && !litres && !rep) tyre.push(t); if (litres && !ty && !rep) rate.push(litres / t);
  }
  return { lane: med(lanes), tyre: med(tyre), rate: med(rate), n: lanes.length };
}
const passCache = {};
function passTime(c) { // seconds this car last took to drive past the pits on track
  const lap = Math.floor((c.distance - F.track.pit.exit) / L); if (lap < 1) return null; const key = c.id + '/' + lap; if (key in passCache) return passCache[key];
  const D = t => F.at(t).cars.find(x => x.id === c.id).distance, find = d => { let a = 0, b = S.time; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; D(m) < d ? a = m : b = m; } return b; };
  const v = find(lap * L + F.track.pit.exit) - find(lap * L - L + F.track.pit.entry); return passCache[key] = v > 40 ? null : v; // over 40 s: it stopped that time
}
const lastPass = {};

function assess(s) {
  const c = s.cars.find(x => x.id === me), spans = scSpans(s), fin = finish(s, c, spans), w = s.weather, wet = mean(w.wet), slick = c.tyre.kind !== 'wet', issued = Math.floor(s.time / 300) * 300, end = fin ? fin.t : RACE + 120;
  const pts = w.forecast.map(p => ({ ...p, t: issued + p.minutes * 60 })), raining = Math.max(...w.rain) > 0;
  const nextRain = !raining && pts.find(p => p.t > s.time && p.chance >= 50 && p.mm > 0), dry = raining && pts.find(p => p.t > s.time && (p.chance < 50 || p.mm === 0));
  const rainIn = nextRain && nextRain.t < end ? (nextRain.t - s.time) / 60 : null;
  const maxWear = Math.max(...c.tyre.wear), rate = c.tyre.laps ? maxWear / c.tyre.laps : null, tyreLaps = rate ? Math.max(0, (CLIFF - maxWear) / rate) : null;
  const margin = fin && c.fuelLaps != null ? c.fuelLaps - fin.laps : null;
  const wrong = slick && wet > 30 ? 'wets' : !slick && wet < 10 ? 'slicks' : null, unsure = wet >= 10 && wet <= 30;
  const lastPit = [...s.events].reverse().find(e => e.car === me && e.type === 'pit');
  const stopSay = [...s.events].reverse().find(e => e.car === me && e.type === 'say' && /going to|Cheap stop|Tyres are finished|Repairing/.test(e.text));
  const called = stopSay && (!lastPit || stopSay.time > lastPit.time) ? stopSay : null;
  // cost of stopping now
  const k = learned(s), sc = s.flag === 'safety';
  const newTyres = wrong || (slick && raining && dry && wet > 15 ? 'wets' : null) || (tyreLaps != null && fin && tyreLaps < fin.laps ? 'tyres' : null);
  const litres = margin != null && margin < 0 ? Math.ceil(-margin * c.fuelPerLap) : 0, plain = !newTyres && !litres, fitTyres = newTyres || plain;
  let cost = null; const pt = passTime(c) || lastPass[c.id]; if (pt) lastPass[c.id] = pt;
  if (k.lane && pt) {
    const run = s.cars.filter(x => x.status === 'racing' && x.speed > 30), slow = sc && fin ? Math.max(1, L / fin.pc * 3.6 / mean(run.map(x => x.speed))) : 1, known = (!fitTyres || k.tyre) && (!litres || k.rate);
    cost = { s: k.lane - pt * slow + c.penalty + (fitTyres && k.tyre || 0) + (litres && k.rate ? litres / k.rate : 0), known, n: k.n, work: [fitTyres && (newTyres && newTyres !== 'tyres' ? newTyres : 'tyres'), litres && `${litres} L`, c.penalty && `the ${c.penalty} s penalty`].filter(Boolean), litres, fitTyres };
  }
  // verdict on stopping
  let v = 'stay', head = 'Stay out', why = '';
  const rl = fin && fin.pc, pair = rainIn != null && c.fuelLaps * rl / 60 > rainIn + 1, by = c.lap + Math.max(0, Math.floor((c.fuelLaps || 0) - (L - c.at) / L)), rainAt = nextRain && `about ${mmss(nextRain.t)} (${nextRain.chance} %)`;
  if (c.status === 'finished') { v = 'none'; }
  else if (c.status === 'out') { v = 'none'; head = 'Out of the race'; }
  else if (c.status === 'pit') { v = 'none'; head = 'In the pits'; const e = lastPit && s.time - lastPit.time < 130 ? lastPit : null; why = e ? e.text + '.' : called ? `Called in: ${called.text.toLowerCase()}.` : 'Driving down the pit lane.'; }
  else if (!fin) { v = 'wait'; why = 'Fuel, tyre and stop estimates start once the first lap gives a pace.'; if (rainIn != null) why += ` Rain likely ${rainAt}.`; }
  else if (fin.laps < 1 && !(margin < 0)) { head = 'Stay out to the flag'; why = 'Last lap: a stop now costs more than it can win back.'; if (c.penalty) why += ` ${c.penalty} s of penalties are still unserved.`; }
  else if (wrong === 'wets') { v = 'stop'; head = 'Stop for wets'; why = `${r0(wet)} % water on ${c.tyre.kind} tyres is too much` + (dry && dry.t < end ? `, and the rain should last until about ${mmss(dry.t)}.` : ', and the rain should last to the finish.'); if (litres) why += ` Take about ${litres} L as well.`; }
  else if (margin < 0 && c.fuelLaps < 1.2) { v = 'stop'; head = 'Stop for fuel now'; why = `${lapsW(n1(c.fuelLaps))} left in the tank and about ${n1(fin.laps)} to go.`; }
  else if (wrong === 'slicks') { v = 'soon'; head = 'Think about slicks'; why = `Only ${r0(wet)} % water left; wets overheat on a drying track.`; }
  else if (!sc && tyreLaps != null && tyreLaps < 1) { v = 'stop'; head = 'Stop for tyres'; why = `The worst tyre is at ${maxWear} % wear and grip falls away at ${CLIFF} %.`; }
  else if (slick && raining && unsure) { v = 'soon'; head = 'Wets are close'; why = `${r0(wet)} % water and still raining. Too early loses time on a damp track, too late loses grip.`; }
  else if (sc && (margin < -1 || (tyreLaps != null && tyreLaps < fin.laps))) {
    v = rainIn != null && slick && !(tyreLaps != null && tyreLaps * rl / 60 < rainIn) ? 'soon' : 'stop'; head = 'Stop under the safety car?'; why = `A stop is cheaper now` + (margin < -1 ? ` and the car needs about ${litres} L anyway.` : ' and these tyres will not last.');
    if (v === 'soon') why += ` But rain is likely ${rainAt}, which means another stop for wets.`; else head = 'Stop under the safety car';
  }
  else if (margin < -.15) {
    if (pair && slick) { head = 'Stay out until the rain'; why = `It needs about ${litres} L to finish. Rain is likely ${rainAt}, so one stop can do fuel and wets.`; }
    else if (raining && slick) { head = 'Stay out until the track is wet'; why = `It needs about ${litres} L to finish. Rain has started, so one stop can do fuel and wets.`; }
    else { head = `Stop by the end of lap ${by}`; why = `The tank is about ${lapsW(n1(-margin))} short of the finish. ${litres} L would cover it.`; }
  }
  else if (rainIn != null && slick) { head = 'Stay out until the rain'; why = `Fuel and tyres are fine. Rain is likely ${rainAt}, so a stop now would mean two.`; }
  else if (slick && raining) { why = `Rain has started but the track is ${wet < 1 ? 'still dry' : `only ${r0(wet)} % wet`}. Slicks still work.`; }
  else { why = margin < .5 ? 'Fuel only just reaches the finish, so saving matters more than stopping.' : `Fuel and tyres reach the finish${!slick && dry && dry.t < end ? `. The rain should ease about ${mmss(dry.t)}, but the track stays wet long after` : ''}.`; }
  if (v === 'stay' && fin && fin.laps >= 1 && c.damage >= 15) { v = 'soon'; head = 'Stop to repair?'; why = `Body damage is ${c.damage} %. ` + why; }
  if (c.penalty && fin && fin.laps >= 1 && v !== 'none') why += ` ${c.penalty} s of penalties are still to be served.`;
  let badge = '', bv = '', tail = '';
  if (v === 'stop') { bv = called ? 'good' : 'bad'; badge = called ? 'Looks right' : 'Looks wrong'; tail = called ? 'It is coming in.' : 'It is staying out.'; }
  if (v === 'soon') { bv = 'close'; badge = 'Close call'; tail = called ? 'It is coming in.' : 'It is staying out.'; }
  if (v === 'stay') { bv = called ? 'bad' : 'good'; badge = called ? 'Looks wrong' : 'Looks right'; tail = called ? `But it is coming in: ${called.text.toLowerCase()}.` : ''; }
  if (called && v !== 'none' && v !== 'wait') head = v === 'stop' ? 'Coming in' : head;
  return { c, s, fin, wet, raining, nextRain, dry, issued, pts, maxWear, tyreLaps, margin, cost, v, head, why: [why, tail].filter(Boolean).join(' '), badge, bv, called, lastPit, litres, k, end, slick, sc };
}

/* ---------- why the car does what it does ---------- */
let past = null;
function explain(a) {
  const { c, s } = a, m = /^(Covering|Attacking) (.+)$/.exec(c.says || '');
  if (c.status === 'finished' || c.status === 'out') return '';
  if (m) {
    const o = s.cars.find(x => x.name === m[2]); if (!o) return ''; const g = (x, y) => x.gapClassLeader - y.gapClassLeader, now = Math.abs(g(o, c));
    let t = `${o.name} is ${sec(now)} s ${o.classPosition > c.classPosition ? 'behind' : 'ahead'}`;
    if (past && s.time > 90) { const p = c2 => past.cars.find(x => x.id === c2.id), d = now - Math.abs(g(p(o), p(c))); t += Math.abs(d) < .15 ? ', steady over the last minute' : `, ${sec(Math.abs(d))} s ${d < 0 ? 'closer' : 'further'} than a minute ago`; }
    return t + '.';
  }
  const before = a.lastPit && a.lastPit.time > c.saidAt;
  if (/hot/.test(c.says)) return `Engine is at ${c.engineTemp} °C; power drops above 104.`;
  if (/Repairing/.test(c.says)) return before ? `Done on lap ${a.lastPit.lap}. Body damage is now ${c.damage} %.` : `Body damage is ${c.damage} %.`;
  if (/Saving fuel/.test(c.says)) return a.margin == null ? '' : `Off the throttle ${c.controls.lift} m early. The tank covers ${n1(c.fuelLaps)} laps of about ${n1(a.fin.laps)} to go.`;
  if (/wet/.test(c.says)) return before ? `Wets fitted on lap ${a.lastPit.lap}. The track is ${r0(a.wet)} % wet.` : `The track is ${r0(a.wet)} % wet on average.`;
  if (/Tyres/.test(c.says)) return before ? `Changed on lap ${a.lastPit.lap}.` : `Worst tyre is ${a.maxWear} % worn, ${c.tyre.laps} laps old.`;
  if (/Cheap/.test(c.says)) return before ? `${a.lastPit.text} on lap ${a.lastPit.lap}.` : 'Everyone else is slow, so less is lost in the pit lane.';
  return '';
}

/* ---------- top bar, water ---------- */
function drawTop(s) {
  set($('left'), s.left > 0 ? mmss(Math.ceil(s.left)) : mmss(s.time)); set($('leftWord'), s.left > 0 ? 'to go' : 'raced');
  const e = [...s.events].reverse().find(e => e.type === 'caution'), f = $('flag'); f.dataset.f = s.flag;
  set(f, s.flag === 'safety' ? e ? e.text : 'Safety car' : s.flag === 'chequered' ? 'Chequered flag' : s.time < RACE ? 'Green flag' : 'Last lap');
  const h = Math.floor(s.hour), m = Math.floor(s.hour % 1 * 60);
  set($('sky'), `${h}:${String(m).padStart(2, '0')} at the track, air ${r0(s.weather.air)} °C, tarmac ${r0(s.weather.track)} °C`);
  if (document.activeElement !== $('scrub') || F.playing) $('scrub').value = s.time;
  set($('play'), F.playing ? 'Pause' : s.time >= END ? 'Replay' : 'Play');
}
function drawWater(a) {
  const w = a.s.weather, p = a.pts.find(p => p.t > a.s.time);
  const next = a.s.flag === 'chequered' ? '' : a.raining ? a.dry && a.dry.t < a.end ? `Rain should stop about ${mmss(a.dry.t)}` : 'Rain to the finish' : a.nextRain ? `Rain likely about ${mmss(a.nextRain.t)}, ${a.nextRain.chance} %` : 'No rain in sight';
  html($('water'), `<div class="w">${['First third', 'Middle', 'Last third'].map((n, i) => `<span><em>${n}</em> ${w.wet[i] || w.rain[i] ? `${w.wet[i]} % wet` : 'Dry'}<i style="transform:scaleX(${w.wet[i] / 100})"></i></span>`).join('')}</div><p>${a.raining ? `${n1(Math.max(...w.rain))} mm/h. ` : ''}${next}</p>`);
}

/* ---------- order ---------- */
const rows = {}, groups = {};
for (const k of ['hypercar', 'gt3']) {
  const d = document.createElement('div'); d.className = `cls ${k}`; d.innerHTML = `<div class="cols"><b>${CLASS[k]}</b><span>Tyre</span><span>Leader</span><span>Ahead</span></div><div class="rows"></div>`; $('order').append(d); groups[k] = d.lastChild;
  for (const c of F.race.cars.filter(c => c.class === k)) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'row'; b.innerHTML = `<span class="p"></span><span class="num">${c.number}</span><span class="n">${c.name}</span><span class="ty"><i></i><span></span></span><span class="g"></span><span class="g"></span>`;
    b.onclick = () => choose(c.id); groups[k].append(b); rows[c.id] = { b, p: b.children[0], i: b.querySelector('i'), l: b.querySelector('.ty span'), g: b.children[4], h: b.children[5] };
  }
}
let rowH = 26;
const total = c => c.laps.at(-1).end + c.penalty;
const behind = (c, o) => { const d = o.laps.length - c.laps.length; return d > 0 ? `+${lapsW(d)}` : '+' + sec(Math.max(0, total(c) - total(o))); };
function drawOrder(s) {
  for (const k in groups) {
    const list = s.cars.filter(c => c.class === k); groups[k].style.height = list.length * rowH + 'px';
    list.forEach((c, n) => {
      const r = rows[c.id], y = `translateY(${n * rowH}px)`; if (r.b.style.transform !== y) r.b.style.transform = y;
      set(r.p, String(c.classPosition)); r.i.className = c.tyre.kind; set(r.i, c.tyre.kind[0].toUpperCase()); set(r.l, String(c.tyre.laps)); r.i.title = `${cap(c.tyre.kind)}, ${lapsW(c.tyre.laps)} old`;
      const lead = list[0], up = list[n - 1]; let g, h;
      if (c.status === 'finished') { g = n ? behind(c, lead) : 'Finish'; h = n ? behind(c, up) : ''; }
      else if (s.flag === 'chequered' && lead.status === 'finished') { g = 'Running'; h = ''; }
      else { g = n ? '+' + sec(c.gapClassLeader) : ''; h = c.status === 'pit' ? 'Pit' : c.status === 'out' ? 'Out' : n ? '+' + sec(c.gapClassAhead) : ''; }
      set(r.g, g); set(r.h, h); r.b.setAttribute('aria-pressed', c.id === me);
    });
  }
}

/* ---------- your car ---------- */
const sel = $('car');
sel.innerHTML = ['hypercar', 'gt3'].map(k => `<optgroup label="${CLASS[k]}">${F.race.cars.filter(c => c.class === k).map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</optgroup>`).join('');
sel.onchange = () => choose(+sel.value);
const ord = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
function drawMe(a) {
  const { c, s } = a, cls = s.cars.filter(x => x.class === c.class), up = cls[c.classPosition - 2], dn = cls[c.classPosition], done = c.status === 'finished';
  set($('plate'), String(c.number)); set($('pos'), `P${c.classPosition} of ${cls.length} ${CLASS[c.class]}`);
  const gap = (x, y) => done || x.status === 'finished' ? x.status === y.status ? `<b>${x.laps.length !== y.laps.length ? lapsW(Math.abs(x.laps.length - y.laps.length)) : sec(Math.abs(total(x) - total(y))) + ' s'}</b> ` : '' : `<b>${sec(Math.abs(x.gapClassLeader - y.gapClassLeader))} s</b> `;
  html($('gaps'), `<span>${up ? cap(`${gap(up, c)}behind ${up.name}`) : 'Leads the class'}</span><span>${dn ? cap(`${gap(c, dn)}ahead of ${dn.name}`) : 'Last in class'}</span><span>${c.lastLap ? `Last lap <b>${lapT(c.lastLap)}</b>` : 'On its first lap'}</span><span>${c.lastLap ? `Best <b>${lapT(c.bestLap)}</b>` : ''}</span>`);
  if (done) {
    const all = cls.every(x => x.status === 'finished' || x.status === 'out'), first = s.events.filter(e => e.car === me && e.type === 'pit').length;
    set($('says'), `Finished ${ord(c.classPosition)} in ${CLASS[c.class]}`); set($('why'), all ? `Started ${ord(cls.filter(x => x.grid < c.grid).length + 1)}, made ${first} ${first === 1 ? 'stop' : 'stops'}.` : 'Cars are still running, so this can change.');
    set($('advice'), `${lapsW(c.laps.length)} in ${mmss(c.laps.at(-1).end)}`); set($('reason'), c.penalty ? `${c.penalty} s of unserved penalties are added to that time.` : 'No penalty time to add.');
  } else { set($('says'), c.says || ''); set($('why'), explain(a)); set($('advice'), a.head); set($('reason'), a.why); }
  $('badge').dataset.v = a.bv; set($('badge'), a.badge);
  // tyres
  const best = BEST[c.tyre.kind];
  html($('corners'), ['Front left', 'Front right', 'Rear left', 'Rear right'].map((n, i) => { const d = c.tyre.temp[i] - best; return `${i % 2 ? '' : `<span>${i ? 'Rear' : 'Front'}</span>`}<div title="${n}, ${c.tyre.wear[i]} % worn"><u><i style="transform:scaleX(${c.tyre.wear[i] / 100})"></i></u><span>${c.tyre.wear[i]} %</span><b class="${d > 10 ? 'hot' : d < -10 ? 'cold' : ''}">${c.tyre.temp[i]} °C</b></div>`; }).join(''));
  const tavg = mean(c.tyre.temp) - best;
  set($('tyreText'), `${cap(c.tyre.kind)}, ${lapsW(c.tyre.laps)} old, up to ${a.maxWear} % worn. ` + (tavg < -10 ? `Cold: best at ${best} °C. ` : tavg > 10 ? `Too hot: best at ${best} °C. ` : `Best at ${best} °C. `) + (done || a.tyreLaps == null || !a.fin ? '' : a.tyreLaps >= a.fin.laps ? 'Wear is fine to the finish.' : `Grip falls away in about ${lapsW(r0(a.tyreLaps))}.`));
  // fuel
  const f = a.fin, scale = f ? Math.max(c.fuelLaps, f.laps, 1) * 1.04 : 1, bar = $('fuelBar').children, short = a.margin < 0;
  bar[0].style.transform = `scaleX(${f && c.fuelLaps ? c.fuelLaps / scale : c.fuel / 110})`; bar[0].style.background = f && short ? V('bad') : V('good'); bar[1].style.left = f ? f.laps / scale * 100 + '%' : '0'; bar[1].hidden = !f || done; bar[1].style.display = f && !done ? '' : 'none';
  set($('fuelText'), done ? `${n1(c.fuel)} L left at the finish.` : !f || c.fuelLaps == null ? `${n1(c.fuel)} L of 110 L.` : `${n1(c.fuel)} L, enough for ${n1(c.fuelLaps)} laps. About ${n1(f.laps)} to go: ${short ? `${n1(-a.margin)} short` : `${n1(a.margin)} spare`}.`);
  // pace
  const q = c.controls, corner = r0(mean([q.brake, q.corner, q.exit]));
  html($('pace'), [['Corners', corner], ['Engine', q.engine], ['Kerbs', q.limits], ['Attack', q.attack], ['Defend', q.defend]].map(([n, v]) => `<div>${n} ${v}<u><i style="transform:scaleX(${v / 100})"></i></u></div>`).join(''));
  const saving = q.lift > 0 || q.engine < 60; let pt = saving ? `Saving: engine at ${q.engine}${q.lift ? `, off the throttle ${q.lift} m early` : ''}. ` : corner >= 85 ? 'Pushing hard. ' : corner < 70 ? 'Careful in the corners. ' : 'Normal race pace. ';
  if (!done && f && a.margin != null && !a.sc) { if (saving && a.margin > 1.5 && c.engineTemp < 95) pt += 'It has fuel to spare, so it could push.'; else if (!saving && a.margin < 0 && a.margin > -1.5) pt += 'Saving a little fuel could avoid a stop.'; else if (saving && a.margin < 0) pt += a.margin > -2 ? 'Saving may avoid a fuel stop.' : 'Saving delays the fuel stop.'; else if (saving && c.engineTemp >= 95) pt += 'The engine is hot, so this looks right.'; }
  set($('paceText'), done ? 'Cooling down after the flag.' : pt.trim());
  // car
  const left = 4 - c.warnings % 4;
  set($('carText'), `Engine ${c.engineTemp} °C${c.engineTemp > 104 ? ', losing power' : ''}${c.engineHealth < 95 ? `, health ${r0(c.engineHealth)} %` : ''}. Brakes ${Math.max(...c.brakeTemp)} °C${Math.max(...c.brakeTemp) > 640 ? ', fading' : ''}. ` + (c.damage || c.floor ? `Damage: body ${c.damage} %, floor ${c.floor} %. ` : 'No damage. ') + (done || !c.penalty || a.v !== 'none' && a.v !== 'wait' ? '' : `${c.penalty} s penalty to serve. `) + (done ? '' : c.warnings ? `Track limits: ${left === 1 ? 'the next warning costs' : `${left} more warnings cost`} 10 s.` : 'No track limit warnings.'));
  drawRejoin(a);
}

/* Gaps in class on a line of seconds, and where a stop now would put the car. */
const fit = cv => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height; if (!W) return null; if (cv.width !== r0(W * d) || cv.height !== r0(H * d)) { cv.width = r0(W * d); cv.height = r0(H * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); return { g, W, H }; };
const NUM = V('num'), TEXT = V('text');
function drawRejoin(a) {
  const { c, s, cost } = a, off = !cost || a.v === 'none' || a.v === 'wait' || s.flag === 'chequered'; $('rejoinc').style.display = off ? 'none' : '';
  if (off) { set($('rejoinText'), !cost && a.v !== 'none' && a.v !== 'wait' ? 'The cost of a stop can be estimated once a car has made one.' : ''); return; }
  const cls = s.cars.filter(x => x.class === c.class && x.id !== me && x.status !== 'out').map(x => ({ x, d: x.gapClassLeader - c.gapClassLeader })), loss = cost.s;
  const free = cost.known; if (!free) { $('rejoinc').style.display = 'none'; set($('rejoinText'), `The pit lane alone costs about ${r0(loss)} s now. No stop so far shows how long ${cost.work[0] === `${cost.litres} L` ? 'refuelling' : 'a tyre change'} takes.`); return; }
  const pos = 1 + cls.filter(o => o.d < loss).length, ah = cls.filter(o => o.d < loss).sort((p, q) => q.d - p.d)[0], be = cls.filter(o => o.d >= loss).sort((p, q) => p.d - q.d)[0];
  set($('rejoinText'), `Stopping now${cost.work.length ? ` for ${cost.work.join(' and ')}` : ''} costs about ${r0(loss)} s: back out about P${pos}` + (ah ? `, ${r0(loss - ah.d)} s behind ${ah.x.name}` : '') + (be ? `${ah ? ' and' : ','} ${r0(be.d - loss)} s ahead of ${be.x.name}` : '') + '.');
  const o = fit($('rejoinc')); if (!o) return; const { g, W, H } = o, lo = -Math.min(45, Math.max(8, ...cls.filter(q => q.d < 0).map(q => -q.d + 5))), hi = Math.max(loss + 14, 40), X = d => 16 + (d - lo) / (hi - lo) * (W - 32), y = 28;
  g.strokeStyle = V('mute'); g.lineWidth = 1; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
  g.strokeStyle = V('you'); g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(X(0), y - 11); g.quadraticCurveTo((X(0) + X(loss)) / 2, y - 38, X(loss), y - 11); g.stroke(); g.setLineDash([]);
  g.font = `700 13px ${NUM}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const tag = (x, t, bg, fg, dash) => { g.fillStyle = bg; g.beginPath(); g.roundRect(x - 13, y - 9, 26, 18, 2); g.fill(); g.strokeStyle = dash ? V('you') : V('mute'); g.lineWidth = dash ? 2 : 1; if (dash) g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); g.fillStyle = fg; g.fillText(t, x, y + .5); };
  for (const q of cls) if (q.d >= lo && q.d <= hi) tag(X(q.d), q.x.number, c.class === 'gt3' ? '#a5cfbf' : '#fff', V('ink'));
  tag(X(loss), c.number, V('fog'), V('you'), true); tag(X(0), c.number, V('you'), '#fff');
  g.font = `12px ${TEXT}`; g.fillStyle = V('mute'); g.textAlign = 'left'; g.fillText('Ahead', 0, H - 5); g.textAlign = 'right'; g.fillText('Behind', W, H - 5);
}

/* ---------- events ---------- */
let logKey = '';
const quiet = /^(Covering|Attacking|Engine is hot)/;
function drawLog(s) {
  const small = innerWidth <= 900, list = s.events.filter(e => e.type !== 'say' || !quiet.test(e.text)).slice(small ? -80 : -40).reverse(), key = list.length + '/' + (list[0] ? list[0].time + list[0].text + list[0].car : '') + me; if (key === logKey) return; logKey = key;
  $('log').innerHTML = list.length ? list.map(e => `<button type="button" data-t="${e.time}" class="${e.car === me || e.other === me ? 'mine' : ''}"><time>${mmss(e.time)}</time><span>${e.car == null ? '' : byId[e.car].name + (e.type === 'say' ? ': ' : ' ')}${e.car == null ? e.text : e.type === 'say' ? e.text.toLowerCase() : /^\d/.test(e.text) ? 'gets a ' + e.text : e.text[0].toLowerCase() + e.text.slice(1)}</span></button>`).join('') : '<p>Passes, stops, contacts and penalties appear here.</p>';
}
$('log').onclick = e => { const b = e.target.closest('button'); if (b) F.seek(Math.max(0, b.dataset.t - 4)); };

/* ---------- race plan: past solid, future hatched, one time axis ---------- */
const pc = $('planc'); let planX = null, hatch = {};
function hatched(g, col) { if (hatch[col]) return hatch[col]; const p = document.createElement('canvas'); p.width = p.height = 8; const q = p.getContext('2d'); q.strokeStyle = col; q.lineWidth = 2; q.beginPath(); for (const o of [-8, 0, 8]) { q.moveTo(o - 1, 9); q.lineTo(o + 9, -1); } q.stroke(); return hatch[col] = g.createPattern(p, 'repeat'); }
function drawPlan(a) {
  const o = fit(pc); if (!o) return; const { g, W, H } = o, { c, s, fin } = a, small = W < 700, gl = small ? 58 : 92, gr = small ? 10 : 18, X = t => gl + t / END * (W - gl - gr), now = X(s.time), upTo = hist.slice(0, Math.floor(s.time / STEP) + 1);
  planX = { gl, gr, W }; const ink = V('ink'), mute = V('mute'), line = V('line');
  const axis = 22, top = 6, u = (H - axis - top) / 10, R = { rain: [top, u * 2.9], tyre: [top + u * 3.1, u * 1.5], fuel: [top + u * 4.9, u * 2.4], pos: [top + u * 7.5, u * 2.4] };
  g.font = `13px ${TEXT}`; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(gl, top, now - gl, H - axis - top);
  for (const [f, t] of scSpans(s)) { g.fillStyle = 'rgba(247,200,30,.5)'; const e = Math.min(t, s.time); g.fillRect(X(f), top, X(e) - X(f), H - axis - top); }
  g.strokeStyle = line; g.lineWidth = 1; g.fillStyle = mute; g.textAlign = 'center';
  for (let m = 0; m <= 60; m += small ? 15 : 5) { const x = r0(X(m * 60)) + .5; g.beginPath(); g.moveTo(x, top); g.lineTo(x, H - axis); g.stroke(); g.font = `13px ${NUM}`; if (Math.abs(x - now) > 44) g.fillText(small || m % 10 === 0 ? `${m} min` : m, x, H - axis / 2 + 1); }
  g.textAlign = 'left'; g.font = `600 13px ${TEXT}`; g.fillStyle = ink; const lab = small ? 8 : 14;
  for (const [n, k] of [['Rain', 'rain'], ['Tyres', 'tyre'], ['Fuel', 'fuel'], [small ? 'Place' : 'Class place', 'pos']]) g.fillText(n, lab, R[k][0] + R[k][1] / 2);
  // rain
  const [ry, rh] = R.rain, RY = mm => ry + rh - Math.min(1, mm / 8) * (rh - 15); g.fillStyle = V('rain'); g.beginPath(); g.moveTo(gl, ry + rh); for (const h of upTo) g.lineTo(X(h.t), RY(h.rain)); g.lineTo(now, RY(mean(s.weather.rain))); g.lineTo(now, ry + rh); g.fill();
  const pts = a.pts; let shownX = -99;
  pts.forEach((p, i) => { // each forecast point covers the time halfway to its neighbours
    const f = Math.max(s.time, i ? (pts[i - 1].t + p.t) / 2 : a.issued), t = Math.min(END, pts[i + 1] ? (pts[i + 1].t + p.t) / 2 : END); if (t <= f || f >= END) return; const x = X(f), w = X(t) - x;
    if (p.mm > 0) { g.globalAlpha = .25 + p.chance / 135; g.fillStyle = hatched(g, V('rain')); g.fillRect(x + 1, RY(p.mm), w - 2, ry + rh - RY(p.mm)); g.globalAlpha = 1; }
    if (w > 34 && x + w / 2 - shownX > 40) { shownX = x + w / 2; g.fillStyle = p.chance >= 50 ? V('rain') : mute; g.textAlign = 'center'; g.font = `600 13px ${NUM}`; g.fillText(`${p.chance} %`, x + w / 2, (p.mm > 0 ? RY(p.mm) : ry + rh) - 8); }
  });
  // tyres
  const [ty, th] = R.tyre, st = []; for (const h of upTo) { const q = h.cars[me], l = st.at(-1); if (!l || l.kind !== q.kind || q.laps < l.laps) st.push({ kind: q.kind, from: h.t, laps: q.laps }); else l.laps = q.laps; }
  st.forEach((q, i) => { const x = X(q.from), e = st[i + 1] ? X(st[i + 1].from) : now, w = e - x; g.fillStyle = V(q.kind); g.fillRect(x, ty, Math.max(1, w - 1), th); if (q.kind === 'hard') { g.strokeStyle = mute; g.strokeRect(x + .5, ty + .5, w - 2, th - 1); } g.fillStyle = q.kind === 'medium' || q.kind === 'hard' ? ink : '#fff'; g.textAlign = 'left'; g.font = `600 13px ${NUM}`; const t = `${cap(q.kind)}, ${lapsW(q.laps)}`, z = g.measureText(t).width; if (z < w - 10) g.fillText(t, x + 6, ty + th / 2 + 1); else if (w > 18) g.fillText(q.kind[0].toUpperCase(), x + 5, ty + th / 2 + 1); });
  const racing = fin && c.status !== 'finished' && c.status !== 'out';
  if (racing) {
    const life = a.tyreLaps == null ? fin.t : s.time + a.tyreLaps * fin.pc, e = X(Math.min(life, fin.t, END)); g.fillStyle = hatched(g, c.tyre.kind === 'hard' ? mute : V(c.tyre.kind)); g.fillRect(now, ty, Math.max(0, e - now), th);
    if (life < fin.t) { g.fillStyle = V('bad'); g.fillRect(e - 1, ty - 2, 3, th + 4); g.font = `600 13px ${NUM}`; g.textAlign = 'left'; g.fillText('Worn out', e + 6, ty + th / 2); }
  }
  // fuel
  const [fy, fh] = R.fuel, FY = l => fy + fh - l / 110 * fh; g.strokeStyle = ink; g.lineWidth = 2; g.beginPath(); upTo.forEach((h, i) => i ? g.lineTo(X(h.t), FY(h.cars[me].fuel)) : g.moveTo(X(h.t), FY(h.cars[me].fuel))); g.lineTo(now, FY(c.fuel)); g.stroke();
  g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); g.moveTo(gl, fy + fh + .5); g.lineTo(W - gr, fy + fh + .5); g.stroke();
  if (racing && c.fuelLaps) {
    const e = s.time + c.fuelLaps * fin.pc, dead = e < fin.t, t = Math.min(e, fin.t, END); g.strokeStyle = dead ? V('bad') : ink; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(now, FY(c.fuel)); g.lineTo(X(t), FY(Math.max(0, c.fuel * (1 - (t - s.time) / (e - s.time))))); g.stroke(); g.setLineDash([]);
    g.font = `600 13px ${NUM}`; if (dead) { g.fillStyle = V('bad'); g.beginPath(); g.arc(X(e), FY(0), 4, 0, 7); g.fill(); g.textAlign = X(e) > W - 130 ? 'right' : 'left'; g.fillText(`Empty about ${mmss(e)}`, X(e) + (g.textAlign === 'left' ? 8 : -8), FY(0) - 9); }
  }
  // place in class
  const [py, ph] = R.pos, n = F.race.cars.filter(x => x.class === c.class).length, PY = p => py + 5 + (p - 1) / (n - 1) * (ph - 10); g.strokeStyle = V('you'); g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath(); let lp = null; upTo.forEach((h, i) => { const p = PY(h.cars[me].pos); if (i) { g.lineTo(X(h.t), lp); g.lineTo(X(h.t), p); } else g.moveTo(X(h.t), p); lp = p; }); g.lineTo(now, lp ?? PY(c.classPosition)); g.stroke();
  g.font = `700 14px ${NUM}`; g.fillStyle = V('you'); g.textAlign = 'left'; const edgeR = now > W - 40; g.textAlign = edgeR ? 'right' : 'left'; g.fillText(`P${c.classPosition}`, edgeR ? now - 6 : now + 6, PY(c.classPosition) + (edgeR ? c.classPosition > n / 2 ? -10 : 11 : 0));
  g.font = `600 12px ${NUM}`; let ex = -99;
  for (const e of s.events) if (e.car === me && ['pit', 'penalty', 'contact', 'spin', 'crash'].includes(e.type)) { const x = X(e.time), t = cap(e.type === 'penalty' ? '+' + (/\d+/.exec(e.text) || [''])[0] + ' s' : e.type === 'pit' ? 'stop' : e.type), yb = H - axis; g.fillStyle = ink; g.fillRect(x - .5, yb - 7, 2, 7); if (x - ex > 4) { g.textAlign = 'left'; g.fillText(t, x + 4, yb - 6); ex = x + 4 + g.measureText(t).width; } }
  // finish and now
  if (racing) { const x = X(fin.t); g.strokeStyle = ink; g.setLineDash([2, 3]); g.lineWidth = 2; g.beginPath(); g.moveTo(x, top); g.lineTo(x, H - axis); g.stroke(); g.setLineDash([]); if (!small) { g.font = `13px ${NUM}`; g.fillStyle = ink; g.textAlign = 'right'; g.fillText('Finish', Math.min(W - 2, x + 18), H - axis / 2 + 1); } }
  g.fillStyle = V('you'); g.fillRect(now - 1, 0, 2.5, H - axis); g.font = `700 13px ${NUM}`; const lbl = mmss(s.time), lw = g.measureText(lbl).width + 10, lx = Math.max(gl - 20, Math.min(W - lw - 2, now - lw / 2)); g.fillRect(lx, H - axis, lw, 18); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(lbl, lx + lw / 2, H - axis + 9.5);
  pc.setAttribute('aria-valuenow', r0(s.time)); pc.setAttribute('aria-valuetext', mmss(s.time));
}
const tAt = e => { const r = pc.getBoundingClientRect(); return Math.max(0, Math.min(END, (e.clientX - r.left - planX.gl) / (planX.W - planX.gl - planX.gr) * END)); };
let drag = false;
pc.onpointerdown = e => { if (!planX) return; drag = true; pc.setPointerCapture(e.pointerId); F.seek(tAt(e)); };
pc.onpointermove = e => { if (!planX) return; const t = tAt(e), h = $('hover'), r = pc.getBoundingClientRect(); h.hidden = false; h.style.left = Math.max(46, Math.min(r.width - 46, e.clientX - r.left)) + 'px'; set(h, `Jump to ${mmss(t)}`); if (drag) F.seek(t); };
pc.onpointerup = pc.onpointercancel = () => { drag = false; }; pc.onpointerleave = () => { $('hover').hidden = true; };
pc.setAttribute('aria-valuemax', END);

/* ---------- controls ---------- */
const play = () => { if (F.playing) F.pause(); else { if (F.time >= END) F.seek(0); F.play(); } if (S) drawTop(S); };
$('play').onclick = play; $('scrub').max = END; $('scrub').oninput = e => F.seek(+e.target.value);
for (const v of [1, 2, 5, 10, 30, 60]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = v + 'x'; b.dataset.v = v; b.onclick = () => speed(v); $('speeds').append(b); }
const speed = v => { F.setSpeed(v); for (const b of $('speeds').children) b.setAttribute('aria-pressed', +b.dataset.v === v); };
addEventListener('keydown', e => {
  if (e.target.matches('select,input') || $('help').open) return;
  if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); play(); }
  const j = { ArrowLeft: -30, ArrowRight: 30, PageDown: -300, PageUp: 300 }[e.key]; if (j && !e.target.closest('[role=tab]')) { e.preventDefault(); F.seek(F.time + j); }
});
for (const b of $('views').children) b.onclick = () => { map.view = b.dataset.view; for (const x of $('views').children) x.setAttribute('aria-pressed', x === b); };
const tabs = [...$('tabs').children], tab = b => { document.body.dataset.tab = b.dataset.tab; for (const x of tabs) { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; } slow(); };
tabs.forEach((b, i) => { b.onclick = () => tab(b); b.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; tab(n); n.focus(); } }; });
$('how').onclick = () => $('help').showModal(); $('credit').textContent = F.track.credit;
function choose(id) { me = id; sel.value = id; past = null; if (S) { map.draw(S, me); slow(); } }

/* ---------- loop: map every frame, words and charts a few times a second ---------- */
const map = TrackMap($('mapc'), choose); let lastSlow = 0, lastT = -1;
function slow() {
  if (!S) return; lastSlow = performance.now(); past = S.time > 60 ? F.at(S.time - 60) : null; A = assess(S);
  drawTop(S); drawWater(A); drawOrder(S); drawMe(A); drawLog(S); drawPlan(A);
}
F.onFrame(s => { S = s; map.draw(s, me); if (performance.now() - lastSlow > 160 || !F.playing || Math.abs(s.time - lastT) > 20) slow(); lastT = s.time; });
new ResizeObserver(() => { rowH = innerWidth <= 900 ? 40 : 26; logKey = ''; slow(); }).observe($('plan').parentElement);
sel.value = me; tab(tabs[0]); speed(1); F.play(); slow();
window.PitWall = { choose, assess: (t, id) => { const o = me, q = S; me = id; S = F.at(t); const r = assess(S); me = o; S = q; return r; } };
})();
