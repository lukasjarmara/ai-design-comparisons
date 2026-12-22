/* Schnitt & Raum: the cut estimator, the archive and the listening-night seats. Client-side only. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const eur = n => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } },
};
const refCode = prefix => {
  const d = new Date();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}-${n}`;
};

/* ---------------------------------------------------------------- estimator
   Runtime a side: the recommended maximum at full level, and the ceiling at a lower level. */
const RUN = { 7: { 33: [390, 450], 45: [270, 330] }, 10: { 33: [840, 1020], 45: [570, 660] }, 12: { 33: [1200, 1440], 45: [780, 960] } };
const LACQUER_SIDE = { 7: 95, 10: 120, 12: 140 };   // a lacquer master side for the plant
const DUB_COPY = { 7: 38, 10: 52, 12: 64 };          // a two-sided polycarbonate dubplate
const TAPE = 220, TEST = { lacquer: 60, dub: 45 }, VAT = 0.19;
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const pickText = s => s.medium === 'lacquer'
  ? `a ${s.size}″ lacquer master at ${s.rpm === 33 ? '33⅓' : '45'} RPM`
  : `${s.qty} × ${s.size}″ dubplate${s.qty > 1 ? 's' : ''} at ${s.rpm === 33 ? '33⅓' : '45'} RPM`;

function estimator() {
  const form = $('form.est'); if (!form) return;
  const out = k => $(`[data-out="${k}"]`);
  const qtyBox = $('[data-qty]', form), qty = $('#qty'), qtyOut = $('#qty-out');
  let state = {};
  const read = () => {
    const f = new FormData(form);
    return { size: +f.get('size'), rpm: +f.get('rpm'), medium: f.get('medium'), qty: +qty.value, tape: f.has('tape'), test: f.has('test') };
  };
  const calc = s => {
    const lines = [];
    const fmt = `${s.size}″ at ${s.rpm === 33 ? '33⅓' : '45'}`;
    if (s.medium === 'lacquer') {
      lines.push([`Lacquer master, two sides`, `${fmt}, ready for the plant`, LACQUER_SIDE[s.size] * 2]);
    } else {
      const each = DUB_COPY[s.size];
      const full = Math.min(s.qty, 9), cheaper = Math.max(0, s.qty - 9);
      lines.push([`Dubplate${s.qty > 1 ? 's' : ''}, ${s.qty} ${s.qty > 1 ? 'copies' : 'copy'}`, `${fmt}, ${eur(each)} a copy${cheaper ? ', 15% off from the 10th' : ''}`, full * each + Math.round(cheaper * each * 0.85)]);
    }
    if (s.tape) lines.push(['Half-inch tape mastering', 'Both sides through the A80 and the console', TAPE]);
    if (s.test) lines.push(['Test cut', s.medium === 'lacquer' ? 'A reference acetate to approve' : 'One reference copy before the run', TEST[s.medium]]);
    const net = lines.reduce((a, l) => a + l[2], 0);
    let days = s.medium === 'lacquer' ? 4 : 3 + Math.ceil(s.qty / 8);
    if (s.tape) days += 2;
    if (s.test) days += 3;
    return { lines, net, vat: Math.round(net * VAT), total: Math.round(net * (1 + VAT)), days, run: RUN[s.size][s.rpm] };
  };
  const draw = () => {
    state = read();
    qtyBox.hidden = state.medium !== 'dub';
    qtyOut.value = qty.value; qtyOut.textContent = qty.value;
    const r = calc(state); state.result = r;
    out('run').textContent = mmss(r.run[0]);
    out('runnote').textContent = `up to ${mmss(r.run[1])} at a lower level`;
    out('meter').style.setProperty('--m', `${Math.round((r.run[0] / 1440) * 100)}%`);
    out('days').textContent = r.days;
    out('rows').innerHTML = r.lines.map(([n, d, p]) => `<li><span class="rows__name">${n}<small>${d}</small></span><span class="rows__value" data-assumed>${eur(p)}</span></li>`).join('')
      + `<li><span class="rows__name">VAT at 19%</span><span class="rows__value">${eur(r.vat)}</span></li>`;
    out('total').textContent = eur(r.total);
    out('pick').textContent = `${pickText(state)}, ${eur(r.total)} with VAT, about ${r.days} working days`;
  };
  form.addEventListener('input', draw);
  form.addEventListener('change', draw);
  draw();

  /* the request: system.js checks the fields first; with every field right, the request is confirmed here */
  const inq = $('[data-inquiry]'), done = $('[data-done]');
  inq.addEventListener('submit', e => {
    if (!inq.checkValidity()) return;
    e.preventDefault();
    const s = state, r = s.result;
    const what = s.medium === 'lacquer' ? `a ${s.size}″ lacquer master at ${s.rpm === 33 ? '33⅓' : '45'} RPM` : `${s.qty} ${s.size}″ dubplate${s.qty > 1 ? 's' : ''} at ${s.rpm === 33 ? '33⅓' : '45'} RPM`;
    const extra = [s.tape && 'tape mastering', s.test && 'a test cut'].filter(Boolean).join(' and ');
    out('ref').textContent = refCode('SR');
    out('summary').textContent = `${$('#f-release').value.trim()}: ${what}${extra ? ` with ${extra}` : ''}, about ${r.days} working days, ${eur(r.total)} with VAT.`;
    inq.hidden = true; done.hidden = false; done.focus();
  });
  $('[data-again]').addEventListener('click', () => { done.hidden = true; inq.hidden = false; $('#f-name').focus(); });
}

/* ---------------------------------------------------------------- archive */
const CUTS = [
  { cat: 'SR-041', artist: 'Grauwerk', title: 'Kanalarbeit', size: 12, rpm: '45', genre: 'Dub Techno', temp: '21 °C, stylus heat 0.52 A',
    notes: 'Variable pitch from 180 to 260 lines an inch to hold the sub under 30 Hz in mono. No de-essing; the hats were already soft.',
    a: ['Kanalarbeit', 'Weiche 3'], b: ['Niedrigwasser', 'Kanalarbeit (Dub)'] },
  { cat: 'SR-039', artist: 'Ensemble Lindenau', title: 'Six Studies for Prepared Harmonium', size: 12, rpm: '33⅓', genre: 'Contemporary Classical', temp: '20 °C, stylus heat 0.48 A',
    notes: 'Wide pitch for the quiet passages, 120 lines an inch at the loudest. High frequencies left untouched; a 2 dB dip at 7 kHz on study four only.',
    a: ['Study I', 'Study II', 'Study III'], b: ['Study IV', 'Study V', 'Study VI'] },
  { cat: 'SR-038', artist: 'Die Setzerei', title: 'Bleisatz', size: 7, rpm: '45', genre: 'Post-Punk', temp: '22 °C, stylus heat 0.55 A',
    notes: 'Cut hot, 4:10 a side. Vocal sibilance tamed by 3 dB above 6.5 kHz so the inner groove tracks on cheap players.',
    a: ['Bleisatz'], b: ['Fahne'] },
  { cat: 'SR-036', artist: 'Saale Drift', title: 'Low Water Recordings', size: 10, rpm: '33⅓', genre: 'Ambient/Electroacoustic', temp: '21 °C, stylus heat 0.50 A',
    notes: 'From half-inch tape at 15 IPS. Stereo width checked on the vertical; the hydrophone lows summed to mono under 80 Hz.',
    a: ['Pegel', 'Wehr'], b: ['Schleuse', 'Auwald, 5 Uhr'] },
  { cat: 'SR-035', artist: 'Trio Weißenfels', title: 'Late Set at the Naumann', size: 12, rpm: '33⅓', genre: 'Jazz', temp: '20 °C, stylus heat 0.47 A',
    notes: 'Straight from the two-track tape, no EQ. Ride cymbal de-essed by 1.5 dB at 9 kHz on side B; 19:40 a side at full level.',
    a: ['Naumann Blues', 'Gleis 7'], b: ['Ballad for K.', 'Closing Time, Plagwitz'] },
  { cat: 'SR-033', artist: 'Kesselhaus', title: 'Dampf', size: 10, rpm: '45', genre: 'Dub Techno', temp: '22 °C, stylus heat 0.53 A',
    notes: 'Elliptical filter at 150 Hz to keep the delays in phase. 7:30 a side with room for the lead-out locked groove.',
    a: ['Dampf'], b: ['Ventil'] },
  { cat: 'SR-031', artist: 'Schwarze Lacke', title: 'Nadel', size: 12, rpm: '45', genre: 'Post-Punk', temp: '21 °C, stylus heat 0.54 A',
    notes: 'Two tracks a side at 45 for level. A dynamic de-esser at 5.8 kHz on the shouted choruses only.',
    a: ['Nadel', 'Rille'], b: ['Auslauf', 'Stillstand'] },
  { cat: 'SR-029', artist: 'Auwald Archiv', title: 'Field Recordings, Auwald', size: 7, rpm: '33⅓', genre: 'Ambient/Electroacoustic', temp: '20 °C, stylus heat 0.46 A',
    notes: 'Quiet source, so a fine pitch and a deep cut. No de-essing; birdsong above 8 kHz kept as recorded.',
    a: ['Morgen'], b: ['Abend'] },
];

function archive() {
  const list = $('[data-cuts]'); if (!list) return;
  const panel = $('[data-release]');
  const f = { size: 'all', genre: 'all' };
  let current = CUTS[0];
  const show = c => {
    current = c;
    const r = k => $(`[data-r="${k}"]`, panel);
    r('cat').textContent = `${c.cat} · ${c.artist}`;
    r('title').textContent = c.title;
    r('format').textContent = `${c.size}″, ${c.rpm} RPM`;
    r('genre').textContent = c.genre;
    r('temp').textContent = c.temp;
    r('notes').textContent = c.notes;
    r('a').innerHTML = c.a.map(t => `<li>${t}</li>`).join('');
    r('b').innerHTML = c.b.map(t => `<li>${t}</li>`).join('');
    $$('button', list).forEach(b => b.setAttribute('aria-current', String(b.dataset.cat === c.cat)));
  };
  const draw = () => {
    const rows = CUTS.filter(c => (f.size === 'all' || String(c.size) === f.size) && (f.genre === 'all' || c.genre === f.genre));
    list.innerHTML = rows.length
      ? rows.map(c => `<li><button type="button" data-cat="${c.cat}" aria-controls="release"><b>${c.artist}, ${c.title}</b><span>${c.size}″ · ${c.genre.replace('Contemporary ', '').replace('/Electroacoustic', '')}</span></button></li>`).join('')
      : '<li class="cuts__empty">Nothing cut in that format and genre this year.</li>';
    if (rows.length && !rows.includes(current)) show(rows[0]); else show(current);
  };
  panel.id = 'release';
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if (!b) return;
    show(CUTS.find(c => c.cat === b.dataset.cat));
    if (matchMedia('(max-width: 1023px)').matches) panel.scrollIntoView({ block: 'start' });
  });
  $$('[data-filter]').forEach(row => row.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    f[row.dataset.filter] = b.dataset.v;
    $$('.chip', row).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    draw();
  }));
  draw();
}

/* ---------------------------------------------------------------- listening nights */
const NIGHTS = [
  { id: 'n1', day: 'Sat', date: '12 Dec', album: 'Talk Talk, Laughing Stock', host: 'Hosted by our cutting engineer', time: 'Doors 19:30, needle 20:00', seats: 9 },
  { id: 'n2', day: 'Sat', date: '19 Dec', album: 'Arvo Pärt, Tabula Rasa', host: 'Hosted by our mastering engineer', time: 'Doors 19:30, needle 20:00', seats: 17 },
  { id: 'n3', day: 'Sat', date: '9 Jan', album: 'Alice Coltrane, Journey in Satchidananda', host: 'Guest selector from the Plagwitz record fair', time: 'Doors 20:00, needle 20:30', seats: 24 },
  { id: 'n4', day: 'Sat', date: '16 Jan', album: 'Basic Channel, BCD', host: 'Hosted by our cutting engineer', time: 'Doors 20:00, needle 20:30', seats: 3 },
];

function nights() {
  const list = $('[data-nights]'); if (!list) return;
  const panel = $('[data-seatpanel]'), form = $('[data-seatform]'), done = $('[data-seatdone]');
  const taken = store.get('sr-seats', {});
  const left = n => Math.max(0, n.seats - (taken[n.id] || 0));
  let open = null;
  const draw = () => {
    list.innerHTML = NIGHTS.map(n => {
      const l = left(n);
      return `<li><button class="night" type="button" data-night="${n.id}" aria-expanded="${open === n.id}" aria-controls="seatpanel" ${l ? '' : 'disabled'}>
        <span class="night__date">${n.date}<small>${n.day}</small></span>
        <span class="night__main"><b>${n.album}</b><span>${n.host}</span><span>${n.time}</span></span>
        <span class="night__seats" data-assumed>${l ? `${l} of 24 seats left` : 'Full'}</span></button></li>`;
    }).join('');
  };
  panel.id = 'seatpanel';
  const fill = n => {
    $('[data-s="when"]', panel).textContent = `${n.day} ${n.date} · ${n.time}`;
    $('[data-s="album"]', panel).textContent = n.album;
    $('[data-s="left"]', panel).textContent = `${left(n)} of 24 seats left`;
    const sel = $('#s-seats');
    [...sel.options].forEach(o => { o.disabled = +o.value > left(n); });
    if (+sel.value > left(n)) sel.value = String(Math.max(1, left(n)));
  };
  const close = () => { open = null; panel.hidden = true; draw(); };
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-night]'); if (!b) return;
    const n = NIGHTS.find(x => x.id === b.dataset.night);
    open = n.id; draw(); fill(n);
    form.hidden = false; done.hidden = true; panel.hidden = false;
    $('#s-name').focus({ preventScroll: !matchMedia('(max-width: 1023px)').matches });
  });
  $('[data-seatclose]').addEventListener('click', () => { const id = open; close(); $(`[data-night="${id}"]`)?.focus(); });
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { const id = open; close(); $(`[data-night="${id}"]`)?.focus(); } });
  form.addEventListener('submit', e => {
    if (!form.checkValidity()) return;
    e.preventDefault();
    const n = NIGHTS.find(x => x.id === open); if (!n) return;
    const k = Math.min(+$('#s-seats').value, left(n));
    taken[n.id] = (taken[n.id] || 0) + k; store.set('sr-seats', taken);
    $('[data-s="confirm"]', panel).textContent = `${k} ${k > 1 ? 'seats' : 'seat'} for ${n.album}, ${n.day} ${n.date}, under ${$('#s-name').value.trim()}. Reference ${refCode('HN')}.`;
    $('[data-s="left"]', panel).textContent = `${left(n)} of 24 seats left`;
    form.reset(); form.hidden = true; done.hidden = false; done.focus();
    draw();
  });
  draw();
}

estimator();
archive();
nights();
