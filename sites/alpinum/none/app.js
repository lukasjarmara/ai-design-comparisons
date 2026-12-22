/* Alpinum 2140m — client-side behaviour */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const minus = (s) => String(s).replace(/^-/, '−');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch { return f; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* =========================================================
   DATA
   ========================================================= */
const ZONES = [
  { elev: 1400, key: 'larch', name: 'Subalpine Larch', short: 'Larch', full: 'Subalpine Larch–Stone Pine Forest',
    desc: 'Open larch and arolla pine on north-facing gneiss slopes. Deep snowpack insulates the soil; snowbeds linger in hollows under the canopy into June.',
    jul: 13.6, jan: -3.8, snowfree: 214, ph: 5.2, wind: 1, windLabel: 'Sheltered',
    species: ['Larix decidua', 'Pinus cembra', 'Rhododendron ferrugineum', 'Soldanella alpina'] },
  { elev: 1850, key: 'krumm', name: 'Krummholz', short: 'Krumm.', full: 'Krummholz & Dwarf-Shrub Belt',
    desc: 'The treeline ecotone: wind-pruned mountain pine and juniper mats, with acid grassland between. Gentians flower within days of snowmelt.',
    jul: 11.2, jan: -5.6, snowfree: 176, ph: 4.9, wind: 2, windLabel: 'Moderate',
    species: ['Pinus mugo', 'Juniperus communis subsp. nana', 'Vaccinium uliginosum', 'Gentiana acaulis'] },
  { elev: 2140, key: 'station', name: 'Field Station & Vault', short: 'Station', full: 'Field Station & Seed Vault',
    desc: 'Curved-sedge grassland on a glacial shoulder above the Albigna basin. The station mast, phenology plots and vault portal sit here, on bedrock granodiorite.',
    jul: 9.4, jan: -7.1, snowfree: 148, ph: 5.6, wind: 3, windLabel: 'Exposed',
    species: ['Carex curvula', 'Geum montanum', 'Pulsatilla vernalis', 'Leontopodium nivale'] },
  { elev: 2600, key: 'tundra', name: 'Alpine Tundra', short: 'Tundra', full: 'Alpine Tundra & Fellfield',
    desc: 'Fellfield, scree and calc-schist ledges. Cushion plants trap heat and fines; frost heave sorts the ground into stripes and polygons.',
    jul: 6.1, jan: -9.8, snowfree: 104, ph: 6.3, wind: 4, windLabel: 'High',
    species: ['Silene acaulis', 'Saxifraga oppositifolia', 'Campanula cenisia', 'Eritrichium nanum'] },
  { elev: 3100, key: 'nival', name: 'Nival Zone', short: 'Nival', full: 'Nival Zone',
    desc: 'Rock and permanent snow below the Forno icefield. Vascular plants survive only in sheltered crevices — and are now advancing upslope about 2.5 m per decade.',
    jul: 2.7, jan: -12.9, snowfree: 52, ph: 6.8, wind: 5, windLabel: 'Severe',
    species: ['Saxifraga bryoides', 'Ranunculus glacialis', 'Androsace alpina'] },
];

const STATUS = { LC: 'Least Concern', VU: 'Vulnerable', CR: 'Critically Endangered' };
const SPECIMENS = [
  { id: 'gen', acc: 'ALP-GE-0412', name: 'Gentiana acaulis', common: 'Stemless gentian', family: 'Gentianaceae', zone: 1850, status: 'LC',
    habit: 'trumpet', color: '#2A4FA8', color2: '#183577',
    strat: 8, temp: 2, light: 'Light', tsw: 0.21, viab: 91, emerge: 5,
    coords: '46°22\'48"N 9°40\'31"E', alt: 1880, date: '14 Sep 2024', collector: 'M. Gianotti', held: '41,200',
    note: 'Seed requires light and a long cold, moist spell; surface-sow and never cover. Germination is erratic in the first season — keep pots for two winters.' },
  { id: 'and', acc: 'ALP-PR-1187', name: 'Androsace alpina', common: 'Alpine rock-jasmine', family: 'Primulaceae', zone: 3100, status: 'CR',
    habit: 'cushion', color: '#F3D7DF', color2: '#C2687F', center: '#E3B33B',
    strat: 10, temp: 3, light: 'Light', tsw: 0.15, viab: 71, emerge: 6,
    coords: '46°20\'57"N 9°42\'36"E', alt: 3080, date: '22 Aug 2023', collector: 'L. Salis', held: '3,960',
    note: 'A siliceous-scree cushion of the highest ridges. Populations below Piz Cengalo have contracted sharply since 2003; release is curator-reviewed.' },
  { id: 'eri', acc: 'ALP-BO-0938', name: 'Eritrichium nanum', common: 'King of the Alps', family: 'Boraginaceae', zone: 2600, status: 'VU',
    habit: 'cushion', color: '#7FB3E6', color2: '#3E78B8', center: '#F2D24A',
    strat: 12, temp: 2, light: 'Dark', tsw: 0.62, viab: 64, emerge: 7,
    coords: '46°21\'39"N 9°43\'02"E', alt: 2640, date: '30 Aug 2024', collector: 'A. Pedrini', held: '6,120',
    note: 'Notoriously difficult in cultivation. Sow in pure mineral grit, cover lightly, and keep dry-shaded in summer after emergence.' },
  { id: 'leo', acc: 'ALP-AS-0277', name: 'Leontopodium nivale', common: 'Edelweiss', family: 'Asteraceae', zone: 2140, status: 'VU',
    habit: 'woolly', color: '#F1EEE6', color2: '#B9B4A6', center: '#D8C98A',
    strat: 4, temp: 4, light: 'Light', tsw: 0.07, viab: 82, emerge: 3,
    coords: '46°23\'11"N 9°41\'14"E', alt: 2150, date: '18 Sep 2024', collector: 'M. Gianotti', held: '22,700',
    note: 'Pappus-bearing achenes; remove fluff before cold storage. Short stratification suffices. Protected from picking under cantonal law.' },
  { id: 'sax', acc: 'ALP-SX-0655', name: 'Saxifraga oppositifolia', common: 'Purple saxifrage', family: 'Saxifragaceae', zone: 2600, status: 'LC',
    habit: 'mat', color: '#B05BA6', color2: '#7B2E74', center: '#E7B74A',
    strat: 6, temp: 2, light: 'Light', tsw: 0.08, viab: 79, emerge: 4,
    coords: '46°21\'52"N 9°42\'20"E', alt: 2590, date: '04 Aug 2024', collector: 'L. Salis', held: '18,350',
    note: 'One of the earliest-flowering alpines; dust-fine seed. Surface-sow on fine grit and mist; never allow to dry during germination.' },
  { id: 'sol', acc: 'ALP-PR-0109', name: 'Soldanella alpina', common: 'Alpine snowbell', family: 'Primulaceae', zone: 1400, status: 'LC',
    habit: 'bell', color: '#8F7AC9', color2: '#5F4C9E',
    strat: 10, temp: 1, light: 'Indifferent', tsw: 0.33, viab: 86, emerge: 6,
    coords: '46°23\'40"N 9°39\'52"E', alt: 1420, date: '29 Jul 2024', collector: 'A. Pedrini', held: '27,900',
    note: 'Flowers melt their way up through the last of the snow. Seed loses viability fast at room temperature — sow immediately on receipt.' },
  { id: 'cam', acc: 'ALP-CA-0841', name: 'Campanula cenisia', common: 'Mont Cenis bellflower', family: 'Campanulaceae', zone: 2600, status: 'CR',
    habit: 'star', color: '#A9C1E8', color2: '#5D80BE',
    strat: 8, temp: 3, light: 'Light', tsw: 0.06, viab: 58, emerge: 4,
    coords: '46°21\'18"N 9°41\'47"E', alt: 2710, date: '12 Sep 2023', collector: 'L. Salis', held: '2,480',
    note: 'A creeping calcicole of moving scree, known in the valley from two small populations. Lots are kept intentionally small; requests capped.' },
  { id: 'ran', acc: 'ALP-RA-1302', name: 'Ranunculus glacialis', common: 'Glacier crowfoot', family: 'Ranunculaceae', zone: 3100, status: 'VU',
    habit: 'cup', color: '#FBF4F2', color2: '#D99AA6', center: '#E8C23A',
    strat: 14, temp: 0, light: 'Dark', tsw: 1.42, viab: 69, emerge: 8,
    coords: '46°20\'44"N 9°43\'15"E', alt: 3160, date: '07 Sep 2024', collector: 'M. Gianotti', held: '9,430',
    note: 'Holds the Alpine altitude record for flowering plants. Embryos are immature at dispersal and need warm then long cold — expect slow, staggered emergence.' },
];
const byName = Object.fromEntries(SPECIMENS.map((s) => [s.name, s]));
const zoneOf = (e) => ZONES.find((z) => z.elev === e);

/* =========================================================
   SPECIMEN ILLUSTRATION (procedural, deterministic)
   ========================================================= */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const INK = '#2B3330';
const LEAF = '#5B7A4E';
const LEAF2 = '#3E5A38';

function petal(len, wid) { return `M0 0 C ${wid} ${-len * 0.25} ${wid} ${-len * 0.85} 0 ${-len} C ${-wid} ${-len * 0.85} ${-wid} ${-len * 0.25} 0 0Z`; }
function leaf(x, y, len, wid, ang, fill = LEAF) {
  return `<path d="${petal(len, wid)}" transform="translate(${x} ${y}) rotate(${ang})" fill="${fill}" stroke="${INK}" stroke-width=".7"/>` +
    `<line x1="0" y1="0" x2="0" y2="${-len * 0.85}" transform="translate(${x} ${y}) rotate(${ang})" stroke="${LEAF2}" stroke-width=".5" opacity=".7"/>`;
}
function flower(x, y, n, len, wid, fill, stroke, center, rot = 0, scale = 1) {
  let p = '';
  for (let i = 0; i < n; i++) p += `<path d="${petal(len, wid)}" transform="rotate(${rot + (360 / n) * i})" fill="${fill}" stroke="${stroke}" stroke-width=".6"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})">${p}<circle r="${len * 0.22}" fill="${center}" stroke="${INK}" stroke-width=".4"/></g>`;
}
function roots(r, x, y, n = 6, depth = 34) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const dx = (r() - 0.5) * 44, dy = depth * (0.6 + r() * 0.5);
    s += `<path d="M${x} ${y} C ${x + dx * 0.2} ${y + dy * 0.4}, ${x + dx * 0.8} ${y + dy * 0.6}, ${x + dx} ${y + dy}" fill="none" stroke="#7A6A52" stroke-width="${0.5 + r() * 0.6}"/>`;
  }
  return s;
}

function drawPlant(sp, seed = 1) {
  const r = rng(seed * 9973 + sp.name.length * 31);
  let g = '';
  const base = 196;
  switch (sp.habit) {
    case 'trumpet': {
      g += roots(r, 100, base, 7, 30);
      for (let i = 0; i < 7; i++) g += leaf(100 + (r() - 0.5) * 8, base, 38 + r() * 14, 9, -80 + i * 26 + (r() - 0.5) * 10);
      g += `<path d="M100 ${base - 8} C 99 170, 101 160, 100 150" stroke="${LEAF2}" stroke-width="3" fill="none"/>`;
      g += `<path d="M88 154 C 86 132, 76 104, 64 78 L 76 84 L 84 66 L 96 80 L 104 62 L 112 80 L 124 66 L 128 84 L 140 78 C 126 104, 116 132, 112 154 Z" fill="${sp.color}" stroke="${INK}" stroke-width=".8"/>`;
      g += `<path d="M94 150 C 92 130, 88 112, 84 92 M100 150 L 100 86 M106 150 C 108 130, 112 112, 118 92" stroke="${sp.color2}" stroke-width=".7" fill="none"/>`;
      g += `<path d="M90 152 L 110 152 L 104 160 L 96 160Z" fill="${LEAF}" stroke="${INK}" stroke-width=".6"/>`;
      break;
    }
    case 'cushion': {
      g += roots(r, 100, base, 8, 32);
      g += `<path d="M30 ${base} C 34 140, 166 140, 170 ${base} Z" fill="${LEAF}" stroke="${INK}" stroke-width=".8"/>`;
      for (let i = 0; i < 70; i++) {
        const t = r(), x = 38 + t * 124, top = base - Math.sin(t * Math.PI) * 44, y = top + r() * (base - top - 4);
        g += `<path d="M${x} ${y} q 2 -4 4 0" stroke="${LEAF2}" stroke-width=".6" fill="none"/>`;
      }
      const n = 16;
      for (let i = 0; i < n; i++) {
        const t = 0.06 + (i / (n - 1)) * 0.88 + (r() - 0.5) * 0.03, x = 32 + t * 136, y = base - Math.sin(t * Math.PI) * 44 + 2 + r() * 8;
        g += flower(x, y, 5, 9, 5, sp.color, sp.color2, sp.center, r() * 70, 0.9 + r() * 0.3);
      }
      break;
    }
    case 'mat': {
      g += roots(r, 100, base, 6, 28);
      for (let k = 0; k < 6; k++) {
        const sx = 48 + k * 21, sy = base - 4 - r() * 6;
        g += `<path d="M100 ${base} Q ${(sx + 100) / 2} ${sy + 8} ${sx} ${sy}" stroke="#6B5A43" stroke-width="1.6" fill="none"/>`;
        for (let j = 0; j < 4; j++) {
          const px = 100 + (sx - 100) * (0.4 + j * 0.2), py = base - 4 - j * 2;
          g += `<g transform="translate(${px} ${py})"><circle r="3" fill="${LEAF}" stroke="${INK}" stroke-width=".5"/></g>`;
        }
        g += flower(sx, sy - 10, 5, 13, 7, sp.color, sp.color2, sp.center, r() * 60, 1);
      }
      g += flower(100, 150, 5, 14, 7.5, sp.color, sp.color2, sp.center, 18, 1.05);
      g += `<path d="M100 ${base} L 100 165" stroke="#6B5A43" stroke-width="1.6"/>`;
      break;
    }
    case 'woolly': {
      g += roots(r, 100, base, 7, 30);
      for (let i = 0; i < 6; i++) g += leaf(100, base - 2, 30 + r() * 10, 6, -70 + i * 28, '#AEB79A');
      const stems = [[72, 96], [100, 70], [130, 104]];
      stems.forEach(([x, y], idx) => {
        g += `<path d="M100 ${base - 4} C ${100 + (x - 100) * 0.2} ${base - 50}, ${x} ${y + 60}, ${x} ${y}" stroke="#8C9479" stroke-width="2.2" fill="none"/>`;
        g += leaf(100 + (x - 100) * 0.5, (base + y) / 2 + 10, 18, 4, (x - 100) * 0.9 + (idx - 1) * 20, '#AEB79A');
        let b = '';
        const nb = 8 + Math.floor(r() * 3);
        for (let i = 0; i < nb; i++) b += `<path d="${petal(20 + r() * 8, 6.5)}" transform="rotate(${(360 / nb) * i + r() * 8})" fill="${sp.color}" stroke="${sp.color2}" stroke-width=".9"/>`;
        let c = '';
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; c += `<circle cx="${Math.cos(a) * 5}" cy="${Math.sin(a) * 5}" r="3.2" fill="${sp.center}" stroke="${INK}" stroke-width=".4"/>`; }
        g += `<g transform="translate(${x} ${y})">${b}${c}<circle r="3" fill="${sp.center}" stroke="${INK}" stroke-width=".4"/></g>`;
      });
      break;
    }
    case 'bell': {
      g += roots(r, 100, base, 7, 30);
      for (let i = 0; i < 4; i++) {
        const lx = 70 + i * 20, ly = base - 6;
        g += `<path d="M100 ${base} Q ${lx} ${ly + 4} ${lx} ${ly - 4}" stroke="${LEAF2}" stroke-width="1" fill="none"/>`;
        g += `<ellipse cx="${lx}" cy="${ly - 10}" rx="11" ry="9" fill="${LEAF}" stroke="${INK}" stroke-width=".7"/>`;
      }
      [[70, 88, -14], [112, 72, 10], [140, 104, 22]].forEach(([x, y, tilt]) => {
        g += `<path d="M100 ${base - 8} C 100 140, ${x} ${y + 40}, ${x} ${y - 6}" stroke="#7A5E7E" stroke-width="1.6" fill="none"/>`;
        let fr = '';
        for (let i = 0; i <= 12; i++) { const fx = -14 + (28 / 12) * i; fr += `${i ? 'L' : 'M'}${fx} ${32 + (i % 2 ? 8 : 0)} `; }
        g += `<g transform="translate(${x} ${y}) rotate(${tilt})">
          <path d="M-4 -4 C -6 6, -16 18, -15 32 L 15 32 C 16 18, 6 6, 4 -4 Z" fill="${sp.color}" stroke="${INK}" stroke-width=".8"/>
          <path d="${fr}" fill="none" stroke="${sp.color2}" stroke-width="1.1"/>
          <path d="M-15 32 ${fr.replace(/^M/, 'L')} L 15 32" fill="${sp.color}" stroke="none"/>
          <path d="${fr}" fill="none" stroke="${INK}" stroke-width=".6"/>
          <path d="M0 0 L0 30 M-6 6 L-9 30 M6 6 L9 30" stroke="${sp.color2}" stroke-width=".5"/></g>`;
      });
      break;
    }
    case 'star': {
      g += roots(r, 100, base, 6, 28);
      g += `<path d="M30 ${base - 2} C 60 ${base - 8}, 140 ${base - 8}, 170 ${base - 2}" stroke="#6B5A43" stroke-width="1.4" fill="none"/>`;
      [44, 76, 124, 156].forEach((x) => { for (let i = 0; i < 5; i++) g += leaf(x, base - 4, 10 + r() * 4, 4, -70 + i * 35); });
      [[60, 132], [100, 110], [142, 138]].forEach(([x, y], i) => {
        g += `<path d="M${x + (i - 1) * -8} ${base - 6} Q ${x} ${y + 40} ${x} ${y + 12}" stroke="${LEAF2}" stroke-width="1.4" fill="none"/>`;
        g += leaf(x - 4, y + 34, 10, 3.5, -40);
        g += `<path d="M${x - 6} ${y + 14} L ${x + 6} ${y + 14} L ${x + 3} ${y + 6} L ${x - 3} ${y + 6}Z" fill="${LEAF}" stroke="${INK}" stroke-width=".5"/>`;
        let p = '';
        for (let k = 0; k < 5; k++) p += `<path d="M0 0 L 7 -6 L 0 -26 L -7 -6 Z" transform="rotate(${k * 72 + r() * 6})" fill="${sp.color}" stroke="${INK}" stroke-width=".6"/>`;
        g += `<g transform="translate(${x} ${y}) scale(1.05)">${p}<circle r="4" fill="${sp.color2}"/><circle r="1.6" fill="#F2E6B8"/></g>`;
      });
      break;
    }
    case 'cup': {
      g += roots(r, 100, base, 8, 34);
      const lobed = (x, y, s, a) => `<path d="M0 0 C -8 -8, -16 -14, -14 -24 C -10 -20, -8 -26, -4 -30 C -2 -24, 2 -24, 4 -30 C 8 -26, 10 -20, 14 -24 C 16 -14, 8 -8, 0 0Z" transform="translate(${x} ${y}) rotate(${a}) scale(${s})" fill="#4F7346" stroke="${INK}" stroke-width=".7"/>`;
      for (let i = 0; i < 5; i++) g += lobed(100, base - 4, 1 + r() * 0.3, -64 + i * 32);
      [[74, 104], [118, 86], [146, 124]].forEach(([x, y]) => {
        g += `<path d="M100 ${base - 8} C 100 160, ${x} ${y + 50}, ${x} ${y}" stroke="#5A6B3F" stroke-width="2.4" fill="none"/>`;
        g += lobed(100 + (x - 100) * 0.6, y + 46, 0.55, (x - 100) * 1.2);
        let p = '';
        for (let k = 0; k < 5; k++) p += `<path d="M0 0 C 14 -6, 14 -22, 0 -24 C -14 -22, -14 -6, 0 0Z" transform="rotate(${k * 72})" fill="${sp.color}" stroke="${sp.color2}" stroke-width="1"/>`;
        let st = '';
        for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; st += `<circle cx="${Math.cos(a) * 7}" cy="${Math.sin(a) * 7}" r="1.4" fill="${sp.center}"/>`; }
        g += `<g transform="translate(${x} ${y})">${p}<circle r="6" fill="#C9D36A" stroke="${INK}" stroke-width=".4"/>${st}</g>`;
      });
      break;
    }
  }
  return `<svg viewBox="0 0 200 240" aria-hidden="true" focusable="false">${g}</svg>`;
}

/* =========================================================
   MASTHEAD — clock, nav, active link
   ========================================================= */
const clockEl = $('#clock');
const tz = { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', hour12: false };
const tick = () => { try { clockEl.textContent = new Intl.DateTimeFormat('en-GB', tz).format(new Date()); } catch { clockEl.textContent = new Date().toTimeString().slice(0, 5); } };
tick(); setInterval(tick, 15000);

const toggle = $('.nav__toggle'), navList = $('#navlist');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navList.classList.toggle('open', open);
});
navList.addEventListener('click', (e) => { if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); navList.classList.remove('open'); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navList.classList.contains('open')) { toggle.click(); toggle.focus(); } });

if ('IntersectionObserver' in window) {
  const links = $$('.nav__list a');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => {
        const on = a.getAttribute('href') === '#' + en.target.id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['elevation', 'herbarium', 'request', 'expeditions', 'vault'].forEach((id) => io.observe(document.getElementById(id)));
}

/* =========================================================
   HERO — telemetry + ridge
   ========================================================= */
(function telemetry() {
  const tEl = $('#t-temp'), rhEl = $('#t-rh'), bEl = $('#t-baro'), syncEl = $('#sync');
  const spark = $('#spark');
  const r = rng(2140);
  const series = [];
  for (let i = 0; i < 72; i++) {
    const defrost = (i % 24 > 20) ? (0.35 * Math.sin(((i % 24) - 20) / 4 * Math.PI)) : 0;
    series.push(-18.4 + Math.sin(i / 5) * 0.08 + (r() - 0.5) * 0.12 + defrost);
  }
  let temp = -18.4, baro = 784.6;
  const draw = () => {
    const min = -18.9, max = -17.9, W = 220, H = 36;
    const pts = series.map((v, i) => `${(i / (series.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`);
    const yHi = H - ((-17.9 - min) / (max - min)) * H, yLo = H - ((-18.9 + 0.4 - min) / (max - min)) * H;
    spark.innerHTML = `<rect class="band" x="0" y="${yHi + H * 0.3}" width="${W}" height="${(yLo - yHi) * 0.6}"/><path d="M${pts.join(' L')}"/><circle cx="${W}" cy="${pts[pts.length - 1].split(',')[1]}" r="2.5" fill="#D2461F"/>`;
  };
  const stamp = () => { try { syncEl.textContent = 'sync ' + new Intl.DateTimeFormat('en-GB', { ...tz, second: '2-digit' }).format(new Date()); } catch { syncEl.textContent = 'sync ok'; } };
  draw(); stamp();
  if (reduceMotion) return;
  setInterval(() => {
    temp = Math.max(-18.7, Math.min(-18.1, temp + (r() - 0.5) * 0.12 + (-18.4 - temp) * 0.3));
    baro = +(baro + (r() - 0.5) * 0.2).toFixed(1);
    series.shift(); series.push(temp);
    const nt = minus(temp.toFixed(1));
    if (tEl.textContent !== nt) { tEl.textContent = nt; tEl.classList.remove('flash'); void tEl.offsetWidth; tEl.classList.add('flash'); }
    bEl.textContent = fmt(baro, 1);
    rhEl.textContent = r() > 0.85 ? '13' : '14';
    if (rhEl.textContent === '13') setTimeout(() => { rhEl.textContent = '14'; }, 2200);
    draw(); stamp();
  }, 5000);
})();

(function ridge() {
  const svg = $('#ridge');
  const r = rng(7);
  let out = '';
  const layers = 7;
  for (let L = 0; L < layers; L++) {
    const pts = [];
    const amp = 40 + L * 9, base = 70 + L * 22;
    const ph = r() * 10;
    for (let x = 0; x <= 1440; x += 12) {
      const peak = Math.exp(-Math.pow((x - 980 + L * 30) / 260, 2)) * (60 - L * 6);
      const y = base - Math.sin(x / 210 + ph) * amp * 0.35 - Math.sin(x / 77 + ph * 2) * amp * 0.12 - Math.abs(Math.sin(x / 33 + ph)) * 4 - peak;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    out += `<polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="${L === 0 ? 1.4 : 0.9}" opacity="${(1 - L * 0.11).toFixed(2)}"/>`;
  }
  // contour station marker
  out += `<g transform="translate(968 38)"><line x1="0" y1="0" x2="0" y2="40" stroke="#D2461F" stroke-width="1"/><circle cx="0" cy="40" r="3.5" fill="#D2461F"/>` +
    `<text x="8" y="10" font-family="IBM Plex Mono, monospace" font-size="11" fill="currentColor" letter-spacing=".5">STN 2,140 m</text></g>`;
  out += `<line x1="0" y1="219" x2="1440" y2="219" stroke="currentColor" stroke-width="1"/>`;
  svg.innerHTML = out;
})();

/* =========================================================
   ELEVATION EXPLORER
   ========================================================= */
const elev = (() => {
  const svg = $('#profile');
  const range = $('#elev-range');
  const tabs = $('#zone-tabs');
  const panel = $('#zone-panel');
  const Y0 = 490, Y1 = 40, E0 = 1200, E1 = 3500;
  const yOf = (e) => Y0 - ((e - E0) / (E1 - E0)) * (Y0 - Y1);
  const eOfY = (y) => E0 + ((Y0 - y) / (Y0 - Y1)) * (E1 - E0);
  const CP = [[0, 1240], [70, 1290], [150, 1400], [220, 1560], [290, 1760], [345, 1930], [395, 2110], [440, 2160], [480, 2270], [530, 2480], [580, 2690], [625, 2930], [665, 3130], [700, 3270], [725, 3330], [760, 3250], [800, 3170]];
  const r = rng(31);
  const prof = [];
  for (let x = 0; x <= 800; x += 4) {
    let i = 0; while (i < CP.length - 2 && CP[i + 1][0] < x) i++;
    const [x0, e0] = CP[i], [x1, e1] = CP[i + 1];
    const t = (x - x0) / (x1 - x0);
    const rough = x > 470 ? (r() - 0.5) * 34 : (r() - 0.5) * 8;
    prof.push([x, e0 + (e1 - e0) * t + rough]);
  }
  const xAt = (e) => { for (const [x, v] of prof) if (v >= e) return x; return 720; };
  const ground = prof.map(([x, e]) => `${x},${yOf(e).toFixed(1)}`).join(' ');
  const bounds = [E0, 1625, 1995, 2370, 2850, E1];
  const fills = ['#2F4A38', '#4A5E3C', '#6E7748', '#7D7B6C', '#DCE6EA'];

  let s = `<defs><clipPath id="clipG"><polygon points="0,500 ${ground} 800,500"/></clipPath>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1416"/><stop offset="1" stop-color="#16242A"/></linearGradient>
    <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#000" stroke-width="1" opacity=".18"/></pattern></defs>`;
  s += `<rect width="800" height="520" fill="url(#sky)"/>`;
  // axis
  s += `<g class="axis">`;
  for (let e = 1500; e <= 3500; e += 500) s += `<line x1="772" x2="800" y1="${yOf(e)}" y2="${yOf(e)}" stroke="#3A4A50"/><text x="768" y="${yOf(e) + 4}" text-anchor="end">${fmt(e)}</text>`;
  s += `</g>`;
  // bands clipped to ground
  s += `<g clip-path="url(#clipG)">`;
  for (let i = 0; i < 5; i++) s += `<rect class="band-fill" data-i="${i}" x="0" y="${yOf(bounds[i + 1])}" width="800" height="${yOf(bounds[i]) - yOf(bounds[i + 1])}" fill="${fills[i]}" opacity=".35"/>`;
  s += `<rect width="800" height="520" fill="url(#hatch)"/>`;
  s += `</g>`;
  s += `<polyline points="${ground}" fill="none" stroke="#C9D3D5" stroke-width="1.4"/>`;
  // glyphs: larches, shrubs, snow
  for (let x = 150; x < 300; x += 13) {
    const e = prof[Math.round(x / 4)][1]; if (e > 1690) continue; const y = yOf(e);
    const h = 16 + r() * 8;
    s += `<path d="M${x} ${y} L${x} ${y - h} M${x - 5} ${y - h * .35} L${x} ${y - h} L${x + 5} ${y - h * .35}" stroke="#6E8F6A" stroke-width="1" fill="none"/>`;
  }
  for (let x = 300; x < 380; x += 9) { const y = yOf(prof[Math.round(x / 4)][1]); s += `<path d="M${x - 4} ${y} q4 -9 8 0" stroke="#8B9A64" fill="none"/>`; }
  const sx = xAt(2140), sy = yOf(prof[Math.round(sx / 4)][1]);
  s += `<g transform="translate(${sx + 22} ${sy + 4})"><rect x="-10" y="-14" width="20" height="12" fill="#0E1416" stroke="#C9D3D5"/><path d="M-12 -14 L0 -21 L12 -14" fill="none" stroke="#C9D3D5"/><line x1="16" y1="-2" x2="16" y2="-34" stroke="#C9D3D5"/><path d="M12 -30 L20 -30 M13 -26 L19 -26" stroke="#C9D3D5"/></g>`;
  const snow = prof.filter(([, e]) => e > 2930).map(([x, e]) => `${x},${(yOf(e) + 1).toFixed(1)}`);
  s += `<polyline points="${snow.join(' ')}" fill="none" stroke="#F4F2EC" stroke-width="4" stroke-linecap="round" opacity=".9"/>`;
  // zone markers
  ZONES.forEach((z, i) => {
    const y = yOf(z.elev), mx = xAt(z.elev);
    s += `<g class="zmark" data-i="${i}">
      <rect class="zone-hit" x="0" y="${y - 22}" width="800" height="44" fill="transparent"/>
      <line class="band-line" x1="16" x2="${mx}" y1="${y}" y2="${y}"/>
      <text class="lbl elev-lbl" x="16" y="${y - 8}">${fmt(z.elev)} m</text>
      <text class="lbl lbl-name" x="96" y="${y - 8}">${z.name.toUpperCase()}</text>
      <circle cx="${mx}" cy="${y}" r="5" fill="#0E1416" stroke="#C9D3D5" stroke-width="1.4"/>
    </g>`;
  });
  s += `<g id="cursor" style="pointer-events:none"><circle r="9" fill="none" stroke="#D2461F" stroke-width="1.5"/><circle r="3.5" fill="#D2461F"/></g>`;
  svg.innerHTML += s;

  // tabs
  tabs.innerHTML = ZONES.map((z, i) => `<button class="zone-tab" role="tab" id="ztab-${i}" aria-controls="zone-panel" aria-selected="false" tabindex="-1" data-i="${i}" aria-label="${fmt(z.elev)} metres, ${z.name}">${fmt(z.elev)}</button>`).join('');

  let cur = -1;
  function select(i, focus = false) {
    i = Math.max(0, Math.min(4, i));
    if (i === cur) return;
    cur = i;
    const z = ZONES[i];
    range.value = i;
    range.setAttribute('aria-valuetext', `${fmt(z.elev)} metres, ${z.name}`);
    $$('.zone-tab', tabs).forEach((b, j) => { b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `ztab-${i}`);
    if (focus) $(`#ztab-${i}`).focus();
    $$('.zmark', svg).forEach((g, j) => g.classList.toggle('is-active', j === i));
    $$('.band-fill', svg).forEach((rct, j) => rct.setAttribute('opacity', j === i ? '.95' : '.28'));
    const c = $('#cursor', svg);
    c.setAttribute('transform', `translate(${xAt(z.elev)} ${yOf(z.elev)})`);
    if (!reduceMotion) c.style.transition = 'transform .45s cubic-bezier(.2,.7,.2,1)';

    const tempPct = (v) => ((v + 15) / 30) * 100;
    const pips = Array.from({ length: 5 }, (_, k) => `<i class="${k < z.wind ? 'on' : ''}"></i>`).join('');
    panel.innerHTML = `
      <span class="zone__elev">${fmt(z.elev)} m a.s.l. · Band ${i + 1} of 5</span>
      <h3 class="zone__name">${z.full}</h3>
      <p class="zone__desc">${z.desc}</p>
      <dl class="metrics">
        <div class="metric"><dt>Mean July temp</dt><dd>${minus(z.jul.toFixed(1))}<small>°C</small></dd><div class="meter"><i style="width:${tempPct(z.jul)}%"></i></div></div>
        <div class="metric"><dt>Mean January temp</dt><dd>${minus(z.jan.toFixed(1))}<small>°C</small></dd><div class="meter"><i style="width:${tempPct(z.jan)}%"></i></div></div>
        <div class="metric"><dt>Snow-free days</dt><dd>${z.snowfree}<small>/ 365</small></dd><div class="meter"><i style="width:${(z.snowfree / 365) * 100}%"></i></div></div>
        <div class="metric"><dt>Soil pH</dt><dd>${z.ph.toFixed(1)}<small>${z.ph < 5.5 ? 'acidic' : z.ph < 6.6 ? 'sub-acid' : 'near-neutral'}</small></dd><div class="meter meter--ph"><i style="left:${((z.ph - 4) / 4) * 100}%"></i></div></div>
        <div class="metric metric--wide"><dt>Wind exposure</dt><dd>${z.windLabel}<small>${z.wind} / 5</small></dd><div class="pips">${pips}</div></div>
      </dl>
      <div class="species"><h4>Representative species</h4><ul>${z.species.map((n) => byName[n]
        ? `<li><button type="button" class="sp" data-open="${byName[n].id}">${n} <span class="tag">In vault ↗</span></button></li>`
        : `<li><span class="sp">${n}</span></li>`).join('')}</ul></div>`;
  }

  tabs.addEventListener('click', (e) => { const b = e.target.closest('.zone-tab'); if (b) select(+b.dataset.i); });
  tabs.addEventListener('keydown', (e) => {
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in map) { e.preventDefault(); select((cur + map[e.key] + 5) % 5, true); }
    if (e.key === 'Home') { e.preventDefault(); select(0, true); }
    if (e.key === 'End') { e.preventDefault(); select(4, true); }
  });
  range.addEventListener('input', () => select(+range.value));
  panel.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openDossier(b.dataset.open, b); });

  // scrub along svg
  let dragging = false;
  const fromPointer = (ev) => {
    const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const e = eOfY(p.y);
    let best = 0; ZONES.forEach((z, i) => { if (Math.abs(z.elev - e) < Math.abs(ZONES[best].elev - e)) best = i; });
    select(best);
  };
  svg.addEventListener('pointerdown', (ev) => { dragging = true; svg.setPointerCapture(ev.pointerId); fromPointer(ev); });
  svg.addEventListener('pointermove', (ev) => { if (dragging) fromPointer(ev); });
  ['pointerup', 'pointercancel'].forEach((t) => svg.addEventListener(t, () => { dragging = false; }));
  svg.addEventListener('wheel', (ev) => { if (!ev.shiftKey) return; ev.preventDefault(); select(cur + (ev.deltaY < 0 ? 1 : -1)); }, { passive: false });

  select(2);
  return { select };
})();

/* =========================================================
   HERBARIUM CATALOG
   ========================================================= */
const catalog = $('#catalog'), q = $('#q'), fZone = $('#f-zone'), statusWrap = $('#f-status');
const countEl = $('#result-count'), emptyEl = $('#empty'), clearBtn = $('#clear-filters');
fZone.insertAdjacentHTML('beforeend', ZONES.map((z) => `<option value="${z.elev}">${fmt(z.elev)} m — ${z.name}</option>`).join(''));

catalog.innerHTML = SPECIMENS.map((sp, i) => {
  const z = zoneOf(sp.zone);
  return `<li data-id="${sp.id}">
    <button type="button" class="card" data-open="${sp.id}" aria-label="${sp.name}, ${sp.common}. ${STATUS[sp.status]}. Open herbarium sheet.">
      <span class="card__top"><span class="mono small">${sp.acc}</span><span class="mono small">${fmt(sp.zone)} m</span></span>
      <span class="card__art">${drawPlant(sp, i + 1)}</span>
      <span class="card__name">${sp.name}</span>
      <span class="card__common">${sp.common} · ${sp.family}</span>
      <span class="card__meta"><span class="badge badge--${sp.status}"><i class="st st--${sp.status}"></i>${STATUS[sp.status]}</span><span class="mono small" style="color:var(--ink-3)">${z.short}</span></span>
      <span class="card__open" aria-hidden="true">↗</span>
    </button></li>`;
}).join('');

const activeStatuses = new Set();
function applyFilters() {
  const term = q.value.trim().toLowerCase();
  const zone = fZone.value;
  let n = 0;
  SPECIMENS.forEach((sp) => {
    const hay = `${sp.name} ${sp.common} ${sp.family} ${sp.acc} ${STATUS[sp.status]}`.toLowerCase();
    const ok = (!term || hay.includes(term)) && (zone === 'all' || +zone === sp.zone) && (!activeStatuses.size || activeStatuses.has(sp.status));
    $(`li[data-id="${sp.id}"]`, catalog).hidden = !ok;
    if (ok) n++;
  });
  countEl.textContent = `${n} of ${SPECIMENS.length} accessions`;
  emptyEl.hidden = n !== 0;
  catalog.hidden = n === 0;
  clearBtn.hidden = !(term || zone !== 'all' || activeStatuses.size);
}
q.addEventListener('input', applyFilters);
fZone.addEventListener('change', applyFilters);
statusWrap.addEventListener('click', (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  const s = b.dataset.status, on = !activeStatuses.has(s);
  on ? activeStatuses.add(s) : activeStatuses.delete(s);
  b.setAttribute('aria-pressed', String(on));
  applyFilters();
});
clearBtn.addEventListener('click', () => {
  q.value = ''; fZone.value = 'all'; activeStatuses.clear();
  $$('.chip', statusWrap).forEach((c) => c.setAttribute('aria-pressed', 'false'));
  applyFilters(); q.focus();
});
catalog.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openDossier(b.dataset.open, b); });

/* =========================================================
   DIALOG HELPERS
   ========================================================= */
function wireDialog(dlg) {
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (dlg._opener && document.contains(dlg._opener)) dlg._opener.focus();
  });
}
function showDialog(dlg, opener) {
  dlg._opener = opener || document.activeElement;
  document.documentElement.style.overflow = 'hidden';
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
}

/* =========================================================
   DOSSIER
   ========================================================= */
const dossier = $('#dossier'), dossierBody = $('#dossier-body');
wireDialog(dossier);
const lightIcon = (l) => l === 'Light'
  ? `<svg class="proto__icon" viewBox="0 0 60 22"><circle cx="11" cy="11" r="5" fill="none" stroke="currentColor"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="11" y1="2" x2="11" y2="4.5" stroke="currentColor" transform="rotate(${a} 11 11)"/>`).join('')}</svg>`
  : l === 'Dark'
    ? `<svg class="proto__icon" viewBox="0 0 60 22"><path d="M14 3 A8 8 0 1 0 14 19 A6 6 0 1 1 14 3Z" fill="currentColor"/></svg>`
    : `<svg class="proto__icon" viewBox="0 0 60 22"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor"/><path d="M11 4 A7 7 0 0 1 11 18Z" fill="currentColor"/></svg>`;

function openDossier(id, opener) {
  const sp = SPECIMENS.find((s) => s.id === id); if (!sp) return;
  const z = zoneOf(sp.zone);
  const idx = SPECIMENS.indexOf(sp);
  const chosen = selected.has(id);
  dossierBody.innerHTML = `
    <button type="button" class="sheet__close" aria-label="Close herbarium sheet">×</button>
    <div class="herb">
      <div class="herb__paper">
        <div class="stamp stamp--${sp.status}" aria-hidden="true">ALPINUM<br>2140m<br>— ${sp.status} —<br>VAULT</div>
        <div class="herb__art">${drawPlant(sp, idx + 1)}</div>
        <div class="herb__label">
          <div class="lh"><span>Herbarium ALPN</span><span>No. ${sp.acc.slice(-4)}</span></div>
          <div class="ln">${sp.name}</div>
          <div>${sp.family} — ${sp.common}</div>
          <div class="lm">Val Bregaglia GR · ${fmt(sp.alt)} m<br>${sp.coords}<br>leg. ${sp.collector} · ${sp.date}</div>
        </div>
      </div>
    </div>
    <div class="dos">
      <p class="mono dos__acc">Vault dossier · ${sp.acc}</p>
      <h2 id="dossier-title">${sp.name}</h2>
      <p class="dos__common">${sp.common} · ${sp.family}</p>
      <div class="dos__tags">
        <span class="badge badge--${sp.status}"><i class="st st--${sp.status}"></i>${STATUS[sp.status]}</span>
        <span class="badge">${fmt(sp.zone)} m · ${z.name}</span>
      </div>
      <p class="dos__note">${sp.note}</p>

      <h3>Germination protocol</h3>
      <dl class="proto">
        <div><dt>Cold stratification</dt><dd>${sp.strat}<small>weeks</small></dd></div>
        <div><dt>Temperature</dt><dd>${sp.temp}<small>°C moist</small></dd></div>
        <div><dt>Light</dt><dd>${sp.light === 'Indifferent' ? 'Either' : sp.light}</dd>${lightIcon(sp.light)}</div>
      </dl>

      <h3>Seed lot</h3>
      <dl class="facts">
        <div><dt>1,000-seed weight</dt><dd>${sp.tsw.toFixed(2)} g</dd></div>
        <div><dt>Viability (TZ test)</dt><dd>${sp.viab}%</dd><div class="via" role="presentation"><i style="width:${sp.viab}%"></i></div></div>
        <div><dt>Seeds held</dt><dd>${sp.held}</dd></div>
        <div><dt>Mean emergence after sowing</dt><dd>${sp.emerge} weeks</dd></div>
        <div><dt>Collection coordinates</dt><dd class="mono" style="font-size:13px;text-transform:none">${sp.coords}</dd></div>
        <div><dt>Collection altitude</dt><dd>${fmt(sp.alt)} m · ${sp.date}</dd></div>
      </dl>

      <div class="dos__actions">
        <button type="button" class="btn btn--solid" data-add="${sp.id}">${chosen ? 'In your request — view' : 'Add to seed request'} <span aria-hidden="true">→</span></button>
        <button type="button" class="btn btn--line" data-close>Close</button>
      </div>
    </div>`;
  showDialog(dossier, opener);
  $('.sheet__close', dossierBody).focus();
}
dossierBody.addEventListener('click', (e) => {
  if (e.target.closest('.sheet__close, [data-close]')) { dossier.close(); return; }
  const add = e.target.closest('[data-add]');
  if (add) {
    const id = add.dataset.add;
    if (!selected.has(id) && selected.size < 4) { selected.add(id); syncPicks(); updateOutput(); }
    dossier._opener = null;
    dossier.close();
    const target = $(`#pk-${id}`);
    document.getElementById('request').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => target && target.focus({ preventScroll: true }), reduceMotion ? 0 : 600);
    if (!selected.has(id)) showErr('err-specimens', 'You already have four accessions selected — remove one to add another.');
  }
});

/* =========================================================
   SEED REQUEST BUILDER
   ========================================================= */
const form = $('#req-form'), pick = $('#pick'), sow = $('#sow');
const selected = new Set();
pick.innerHTML = SPECIMENS.map((sp, i) => `
  <label class="pk">
    <input type="checkbox" id="pk-${sp.id}" value="${sp.id}" aria-describedby="pkm-${sp.id}">
    <span class="pk__box">${drawPlant(sp, i + 1)}<span><span class="pk__n">${sp.name}</span><span class="pk__m" id="pkm-${sp.id}">${sp.acc} · ${sp.status} · ${sp.strat} wk strat.</span></span><span class="pk__tick" aria-hidden="true"></span></span>
  </label>`).join('');
sow.innerHTML = MONTHS_LONG.map((m, i) => `<option value="${i}" ${i === 9 ? 'selected' : ''}>${m} 2027</option>`).join('');

function syncPicks() {
  $$('input', pick).forEach((cb) => { cb.checked = selected.has(cb.value); cb.disabled = !cb.checked && selected.size >= 4; });
  $('#sel-count').textContent = `${selected.size} / 4 selected`;
}
pick.addEventListener('change', (e) => {
  const cb = e.target; if (!cb.matches('input')) return;
  cb.checked ? selected.add(cb.value) : selected.delete(cb.value);
  syncPicks(); hideErr('err-specimens'); updateOutput();
});
form.addEventListener('change', (e) => { if (e.target.name === 'inst' || e.target.name === 'qty' || e.target.id === 'sow' || e.target.id === 'r-country') { hideErr('err-qty'); updateOutput(); } });

const val = (name) => { const el = form.querySelector(`input[name="${name}"]:checked`); return el ? el.value : null; };
function showErr(id, msg) { const el = document.getElementById(id); el.textContent = msg; el.hidden = false; }
function hideErr(id) { const el = document.getElementById(id); el.hidden = true; el.textContent = ''; }

function updateOutput() {
  const sowM = +sow.value, qty = +val('qty'), inst = val('inst');
  const list = SPECIMENS.filter((s) => selected.has(s.id));
  $('#out-sow').textContent = `Sow · ${MONTHS[sowM]} 2027`;
  const start = sowM - 5;
  const pct = (m) => ((m - start) / 12) * 100;
  const tl = $('#timeline');
  if (!list.length) {
    tl.innerHTML = `<div class="tl-empty">Select at least one accession to draft its protocol.</div>`;
  } else {
    let h = `<div class="tl-months" aria-hidden="true"><span></span>${Array.from({ length: 12 }, (_, i) => { const m = ((start + i) % 12 + 12) % 12; return `<span class="${m === sowM ? 'is-sow' : ''}">${MONTHS[m].slice(0, 3)}</span>`; }).join('')}</div>`;
    list.forEach((sp) => {
      const sowPos = sowM + 0.5, sm = sp.strat / 4.345, stratStart = sowPos - sm, ship = stratStart - 0.4, em = sp.emerge / 4.345;
      const desc = `${sp.name}: dispatch ${MONTHS_LONG[((Math.floor(ship) % 12) + 12) % 12]}, ${sp.strat} weeks cold stratification at ${sp.temp} °C, sow mid-${MONTHS_LONG[sowM]}, emergence over about ${sp.emerge} weeks.`;
      h += `<div class="tl-row" role="img" aria-label="${esc(desc)}"><div class="tl-name">${sp.name.replace(' ', '<br>')}<small>${sp.strat} wk · ${sp.temp} °C</small></div>
        <div class="tl-track">
          <span class="tl-bar tl-bar--ship" style="left:${pct(ship)}%"></span>
          <span class="tl-bar tl-bar--strat" style="left:${pct(stratStart)}%;width:${(sm / 12) * 100}%"></span>
          <span class="tl-bar tl-bar--em" style="left:${pct(sowPos + 0.25)}%;width:${(em / 12) * 100}%"></span>
          <span class="tl-bar tl-bar--sow" style="left:${pct(sowPos)}%"></span>
        </div></div>`;
    });
    tl.innerHTML = h;
  }
  const mass = list.reduce((a, sp) => a + (qty * sp.tsw) / 1000, 0);
  $('#o-n').textContent = list.length;
  $('#o-seeds').textContent = fmt(list.length * qty);
  $('#o-mass').textContent = list.length ? (mass < 1 ? `${fmt(mass * 1000, 0)} mg` : `${fmt(mass, 2)} g`) : '0 g';

  const notes = [];
  const hasCR = list.filter((s) => s.status === 'CR');
  notes.push(['CITES', 'None of the selected taxa are listed in CITES Appendices I–III. No CITES export permit is required.', '']);
  notes.push(['Nagoya', `Access & benefit-sharing under the Swiss Nagoya Ordinance (NagO). Due-diligence declaration to FOEN required${$('#r-country').value !== 'CH' ? ', plus an Internationally Recognised Certificate of Compliance for export' : ''}.`, '']);
  if (inst === 'university') notes.push(['MTA', 'Research use only. No commercial derivatives or third-party transfer without written consent (SMTA §4).', '']);
  if (inst === 'garden') notes.push(['IPEN', 'Ex-situ display and duplicate storage permitted. Exchange under the IPEN code of conduct; label all living material with accession code.', '']);
  if (inst === 'restoration') notes.push(['Provenance', 'Provenance-bound release: sow only within the Rhaetian Alps seed zone (CH-SZ 5). Phytosanitary passport issued on dispatch.', 'warn']);
  if (hasCR.length) notes.push(['Curator', `${hasCR.map((s) => s.name).join(' & ')} ${hasCR.length > 1 ? 'are' : 'is'} Critically Endangered (regional list). Release capped at 250 seeds and subject to curator review.`, qty > 250 ? 'crit' : 'warn']);
  if (list.length) {
    const earliest = Math.min(...list.map((sp) => sowM + 0.5 - sp.strat / 4.345 - 0.4));
    const m = ((Math.floor(earliest) % 12) + 12) % 12, part = (earliest - Math.floor(earliest)) < 0.5 ? 'early' : 'late';
    notes.push(['Dispatch', `Seed leaves the vault by ${part} ${MONTHS_LONG[m]} to allow full stratification. Shipped on silica gel, cold-chain not required.`, '']);
  }
  $('#permits').innerHTML = notes.map(([k, t, c]) => `<div class="permit ${c ? 'permit--' + c : ''}"><b>${k}</b><span>${t}</span></div>`).join('');
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fieldChecks = [
  ['r-inst', 'err-inst', (v) => v.trim().length >= 2, 'Enter your institution’s name.'],
  ['r-name', 'err-name', (v) => v.trim().length >= 2, 'Enter a contact name.'],
  ['r-email', 'err-email', (v) => emailRe.test(v.trim()), 'Enter a valid email, e.g. name@university.edu.'],
];
fieldChecks.forEach(([id, err]) => { const el = $('#' + id); el.addEventListener('input', () => { el.removeAttribute('aria-invalid'); hideErr(err); }); el.setAttribute('aria-describedby', err); });
$('#r-mta').addEventListener('change', () => hideErr('err-mta'));
$('#r-mta').setAttribute('aria-describedby', 'err-mta');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let first = null;
  const fail = (el, err, msg) => { showErr(err, msg); if (el.tagName === 'INPUT' && el.type !== 'checkbox') el.setAttribute('aria-invalid', 'true'); if (!first) first = el; };
  if (!selected.size) fail($('#pk-' + SPECIMENS[0].id), 'err-specimens', 'Select at least one accession (up to four).');
  const qty = +val('qty');
  const cr = SPECIMENS.filter((s) => selected.has(s.id) && s.status === 'CR');
  if (cr.length && qty > 250) fail(form.querySelector('input[name="qty"]:checked'), 'err-qty', `${cr.map((s) => s.name).join(' & ')} cannot be released in lots above 250 seeds. Choose 50 or 250.`);
  fieldChecks.forEach(([id, err, test, msg]) => { const el = $('#' + id); if (!test(el.value)) fail(el, err, msg); });
  if (!$('#r-mta').checked) fail($('#r-mta'), 'err-mta', 'Please accept the material transfer agreement to submit.');
  if (first) { first.focus(); return; }

  const used = store.get('alp.requests', []);
  let ref;
  do { ref = `ALP-2026-${String(Math.floor(1000 + Math.random() * 9000))}`; } while (used.some((r) => r.ref === ref));
  const list = SPECIMENS.filter((s) => selected.has(s.id));
  const instLabel = { university: 'University', garden: 'Botanical Garden', restoration: 'Ecological Restoration' }[val('inst')];
  const record = { ref, at: new Date().toISOString(), specimens: list.map((s) => s.acc), qty, sow: +sow.value, inst: val('inst'), institution: $('#r-inst').value.trim() };
  store.set('alp.requests', [...used, record]);

  const c = $('#confirm');
  c.innerHTML = `
    <p class="mono confirm__k">✓ Request received · pending curator review</p>
    <p class="confirm__ref">${ref}</p>
    <p><strong>${esc(record.institution)}</strong> (${instLabel}) — ${list.length} accession${list.length > 1 ? 's' : ''} × ${fmt(qty)} seeds, sowing ${MONTHS_LONG[record.sow]} 2027. ${list.map((s) => `<em>${s.name}</em>`).join(', ')}.</p>
    <p style="margin-top:8px">A confirmation and the SMTA for countersignature will be sent to <strong>${esc($('#r-email').value.trim())}</strong>. Quote this reference in all correspondence.</p>
    <button type="button" class="btn btn--line" id="new-req">Start a new request</button>`;
  c.hidden = false;
  c.focus();
  $('#new-req').addEventListener('click', () => {
    form.reset(); selected.clear(); syncPicks(); sow.value = '9'; updateOutput(); c.hidden = true; $('#pk-' + SPECIMENS[0].id).focus();
  });
});

syncPicks(); updateOutput();

/* =========================================================
   EXPEDITIONS
   ========================================================= */
const EXPEDITIONS = [
  { id: 'albigna', title: 'Albigna Snowbed Phenology Survey', start: '2027-06-21', end: '2027-06-25', elev: 2340,
    focus: ['Soldanella alpina', 'Ranunculus glacialis'], base: 3,
    desc: 'Re-census of 40 permanent snowbed plots as the melt-out front passes; flowering onset and pollinator visits.' },
  { id: 'forno', title: 'Forno Glacier Forefield Transect', start: '2027-07-12', end: '2027-07-17', elev: 2620,
    focus: ['Saxifraga oppositifolia', 'Androsace alpina'], base: 0,
    desc: 'Chronosequence transect across moraines dated 1850–2020, recording first colonisers on newly exposed ground.' },
  { id: 'cengalo', title: 'Cengalo Scree & Summit Flora Census', start: '2027-08-09', end: '2027-08-13', elev: 3100,
    focus: ['Eritrichium nanum', 'Campanula cenisia'], base: 5,
    desc: 'Rope-access census of crevice flora on the southwest ridge, repeating the 2009 baseline summit survey.' },
  { id: 'larch', title: 'Treeline Autumn Seed Harvest', start: '2027-09-13', end: '2027-09-17', elev: 1850,
    focus: ['Gentiana acaulis', 'Leontopodium nivale'], base: 1,
    desc: 'Population-level seed collection for deposit, with drying and cleaning at the station lab.' },
];
const expList = $('#exp-list');
const resvKey = 'alp.reservations', waitKey = 'alp.waitlist';
const getResv = () => store.get(resvKey, {});
const getWait = () => store.get(waitKey, {});
const dFmt = (s, o) => new Date(s + 'T12:00:00').toLocaleDateString('en-GB', o);

function renderExpeditions() {
  const resv = getResv(), wait = getWait();
  expList.innerHTML = EXPEDITIONS.map((x) => {
    const mine = (resv[x.id] || []).length;
    const left = Math.max(0, x.base - mine);
    const full = left === 0;
    const taken = 8 - x.base;
    const seats = Array.from({ length: 8 }, (_, i) => `<i class="${i < taken ? '' : i < taken + mine ? 'mine' : 'free'}"></i>`).join('');
    const onWait = wait[x.id];
    let cta;
    if (full && mine) cta = `<button type="button" class="btn btn--line" disabled>Party full</button>`;
    else if (full) cta = onWait ? `<button type="button" class="btn btn--line" disabled>On waitlist · #${onWait.pos}</button>` : `<button type="button" class="btn btn--line" data-wait="${x.id}">Join waitlist</button>`;
    else cta = `<button type="button" class="btn btn--solid" data-reserve="${x.id}">Reserve a place</button>`;
    const elevIcon = `<svg viewBox="0 0 34 16" aria-hidden="true"><path d="M1 15 L12 4 L17 9 L22 6 L33 15" fill="none" stroke="currentColor"/><line x1="1" x2="33" y1="${15 - (x.elev - 1400) / 1700 * 12}" y2="${15 - (x.elev - 1400) / 1700 * 12}" stroke="#D2461F" stroke-dasharray="2 2"/></svg>`;
    return `<li class="exp ${full ? 'exp--full' : ''}">
      <p class="exp__date">${dFmt(x.start, { day: '2-digit' })}–${dFmt(x.end, { day: '2-digit' })}<small>${dFmt(x.start, { month: 'long' })} 2027 · ${Math.round((new Date(x.end) - new Date(x.start)) / 864e5) + 1} days</small></p>
      <div><h3 class="exp__title">${x.title}</h3><p class="exp__desc">${x.desc}</p></div>
      <dl class="exp__meta">
        <div><dt>Target elevation</dt><dd class="exp__elev">${elevIcon}${fmt(x.elev)} m</dd></div>
        <div><dt>Focus species</dt><dd>${x.focus.map((f) => `<i>${f}</i>`).join(', ')}</dd></div>
      </dl>
      <div class="exp__cta">
        <div class="seats" aria-hidden="true">${seats}</div>
        <p class="seats-label"><span><strong>${full ? 'Full' : `${left} of 8`}</strong>${full ? ' · waitlist open' : ' places left'}</span></p>
        ${cta}
        ${mine ? `<p class="exp__mine">✓ You hold ${mine} place${mine > 1 ? 's' : ''} · ${resv[x.id].map((r) => r.ref).join(', ')}</p>` : ''}
      </div>
    </li>`;
  }).join('');
}
renderExpeditions();

const rDlg = $('#reserve'), rForm = $('#reserve-form');
wireDialog(rDlg);
function openReserve(id, mode, opener) {
  const x = EXPEDITIONS.find((e) => e.id === id);
  const waitlist = mode === 'wait';
  rForm.dataset.id = id; rForm.dataset.mode = mode;
  rForm.innerHTML = `
    <button type="button" class="sheet__close" aria-label="Close" data-x>×</button>
    <p class="mono" style="color:var(--signal)">${waitlist ? 'Waitlist' : 'Reservation'} · ${dFmt(x.start, { day: '2-digit', month: 'short' })}–${dFmt(x.end, { day: '2-digit', month: 'short' })} 2027 · ${fmt(x.elev)} m</p>
    <h2 id="reserve-title">${x.title}</h2>
    <p class="modal__sub">${waitlist ? 'This party is full. Join the waitlist and we will contact you in order if a place opens.' : `${Math.max(0, x.base - (getResv()[id] || []).length)} of 8 places remain. Places are held for 14 days pending a medical self-declaration.`}</p>
    <div class="field"><label class="mono" for="x-name">Full name</label><input id="x-name" type="text" autocomplete="name" aria-describedby="xe-name"><p class="err" id="xe-name" hidden></p></div>
    <div class="field"><label class="mono" for="x-email">Email</label><input id="x-email" type="email" autocomplete="email" aria-describedby="xe-email"><p class="err" id="xe-email" hidden></p></div>
    <div class="field"><label class="mono" for="x-role">Joining as</label><select id="x-role"><option>Visiting researcher</option><option>Graduate student</option><option>Volunteer botanist</option></select></div>
    <label class="check"><input type="checkbox" id="x-fit" aria-describedby="xe-fit"><span>I can carry 12 kg over 1,000 m of ascent on rough ground and will attend the glacier-safety briefing.</span></label>
    <p class="err" id="xe-fit" hidden></p>
    <div class="modal__actions"><button type="submit" class="btn btn--solid" value="ok">${waitlist ? 'Join waitlist' : 'Confirm reservation'}</button><button type="button" class="btn btn--line" data-x>Cancel</button></div>`;
  showDialog(rDlg, opener);
  $('#x-name').focus();
}
expList.addEventListener('click', (e) => {
  const b = e.target.closest('[data-reserve],[data-wait]'); if (!b) return;
  openReserve(b.dataset.reserve || b.dataset.wait, b.dataset.wait ? 'wait' : 'reserve', b);
});
rForm.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) rDlg.close(); });
rForm.addEventListener('input', (e) => { const err = e.target.getAttribute('aria-describedby'); if (err) { hideErr(err); e.target.removeAttribute('aria-invalid'); } });
rForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (rForm.dataset.done) { rDlg.close(); return; }
  const name = $('#x-name'), email = $('#x-email'), fit = $('#x-fit');
  let first = null;
  const fail = (el, err, msg) => { showErr(err, msg); if (el.type !== 'checkbox') el.setAttribute('aria-invalid', 'true'); first = first || el; };
  if (name.value.trim().length < 2) fail(name, 'xe-name', 'Enter your full name.');
  if (!emailRe.test(email.value.trim())) fail(email, 'xe-email', 'Enter a valid email address.');
  if (!fit.checked) fail(fit, 'xe-fit', 'Please confirm the fitness and safety requirement.');
  if (first) { first.focus(); return; }

  const id = rForm.dataset.id, x = EXPEDITIONS.find((v) => v.id === id);
  let html;
  if (rForm.dataset.mode === 'wait') {
    const wait = getWait();
    const pos = 2 + Object.keys(wait).length + Math.floor(Math.random() * 3);
    wait[id] = { pos, name: name.value.trim() };
    store.set(waitKey, wait);
    html = `<p class="mono confirm__k">✓ Added to waitlist</p><p class="confirm__ref">Position #${pos}</p><p class="modal__sub">${esc(x.title)}. We’ll email ${esc(email.value.trim())} if a place opens.</p>`;
  } else {
    const resv = getResv();
    const left = x.base - (resv[id] || []).length;
    if (left <= 0) { rDlg.close(); renderExpeditions(); return; }
    const ref = `EXP-27-${String(Math.floor(1000 + Math.random() * 9000))}`;
    resv[id] = [...(resv[id] || []), { ref, name: name.value.trim() }];
    store.set(resvKey, resv);
    html = `<p class="mono confirm__k">✓ Place reserved · ${left - 1} of 8 remaining</p><p class="confirm__ref">${ref}</p><p class="modal__sub">${esc(x.title)}, ${dFmt(x.start, { day: 'numeric', month: 'long' })} 2027. Kit list and medical self-declaration follow by email to ${esc(email.value.trim())}.</p>`;
  }
  rForm.dataset.done = '1';
  rForm.innerHTML = `<button type="button" class="sheet__close" aria-label="Close" data-x>×</button><div class="modal__ok" role="status">${html}</div><div class="modal__actions"><button type="submit" class="btn btn--solid">Done</button></div>`;
  renderExpeditions();
  $('.modal__actions .btn', rForm).focus();
});
rDlg.addEventListener('close', () => { delete rForm.dataset.done; });
$('#exp-reset').addEventListener('click', () => { store.set(resvKey, {}); store.set(waitKey, {}); renderExpeditions(); });

/* =========================================================
   VAULT — season row
   ========================================================= */
const nowM = new Date().getMonth();
$('#season').innerHTML = MONTHS.map((m, i) => `<span class="${i >= 5 && i <= 9 ? 'open' : ''} ${i === nowM ? 'now' : ''}" ${i === nowM ? 'title="Current month"' : ''}>${m[0]}</span>`).join('');

})();
