/* Alpinum 2140 m — client-side behaviour */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LOCALE = "en-GB";
  const nf = (d = 0) => new Intl.NumberFormat(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d });
  const minus = (s) => s.replace(/^-/, "−");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };

  /* ================= DATA ================= */
  const ZONES = [
    { elev: 1400, name: "Subalpine Larch", short: "Larch", x: 170, july: 14.6, jan: -3.8, snowfree: 205, ph: 5.4, wind: 1, windTxt: "Sheltered",
      desc: "Open larch–stone pine woodland on north-facing moraine. Deep podzolic soils, a long growing season and a closed snowpack from December to April.",
      species: ["Larix decidua", "Pinus cembra", "Rhododendron ferrugineum", "Soldanella alpina"] },
    { elev: 1850, name: "Krummholz", short: "Krummholz", x: 365, july: 11.2, jan: -5.9, snowfree: 168, ph: 5.0, wind: 2, windTxt: "Moderate",
      desc: "The treeline ecotone: wind-sculpted mountain pine and dwarf shrub heath, with snowbeds lingering in hollows into early July.",
      species: ["Pinus mugo", "Vaccinium uliginosum", "Gentiana acaulis", "Soldanella alpina"] },
    { elev: 2140, name: "Field Station & Vault", short: "Station", x: 535, july: 9.1, jan: -7.4, snowfree: 142, ph: 5.8, wind: 3, windTxt: "Exposed",
      desc: "Granite shelf above the Albigna dam. Acidic grassland interleaved with base-rich seepage lines — the richest botanical ground on the transect.",
      species: ["Carex curvula", "Gentiana acaulis", "Saxifraga oppositifolia", "Soldanella alpina"] },
    { elev: 2600, name: "Alpine Tundra", short: "Tundra", x: 775, july: 5.8, jan: -9.9, snowfree: 104, ph: 6.3, wind: 4, windTxt: "Severe",
      desc: "Fragmented cushion-plant fell-field on frost-sorted ground. Short, violent summers; most taxa flower within 3 weeks of melt-out.",
      species: ["Androsace alpina", "Eritrichium nanum", "Campanula cenisia", "Leontopodium nivale", "Saxifraga oppositifolia", "Ranunculus glacialis"] },
    { elev: 3100, name: "Nival Zone", short: "Nival", x: 1010, july: 2.3, jan: -13.1, snowfree: 58, ph: 6.9, wind: 5, windTxt: "Extreme",
      desc: "Raw scree and rock ledges below Piz Cengalo. Vascular plants persist only in sheltered micro-sites, warmed by dark rock in the few snow-free weeks.",
      species: ["Ranunculus glacialis", "Androsace alpina", "Saxifraga oppositifolia", "Eritrichium nanum"] },
  ];

  const SPECIMENS = [
    { id: "gentiana", name: "Gentiana acaulis", auth: "L.", common: "Stemless Gentian", family: "Gentianaceae", acc: "ALP-24-0412", status: "LC",
      zones: [1850, 2140, 2600], form: "gentian", strat: 8, stratT: 2, germT: "15 / 8 °C", light: "Light required — surface sow", emerge: 5,
      tsw: 0.14, viab: 86, coords: "46°23'31\"N 9°40'52\"E", collElev: 2190, collected: "2024-08-27", origin: "CH",
      note: "Acidic grassland above the station. Seed lot from 112 maternal plants; dormancy breaks reliably after moist chilling." },
    { id: "androsace", name: "Androsace alpina", auth: "(L.) Lam.", common: "Alpine Rock-jasmine", family: "Primulaceae", acc: "ALP-25-0187", status: "VU",
      zones: [2600, 3100], form: "androsace", strat: 12, stratT: 0, germT: "12 / 5 °C", light: "Light required", emerge: 6,
      tsw: 0.21, viab: 71, coords: "46°21'48\"N 9°42'37\"E", collElev: 2880, collected: "2025-08-14", origin: "CH",
      note: "Silicate scree of the Albigna cirque. Populations retreating upslope at ~28 m per decade since 1990 resurvey." },
    { id: "eritrichium", name: "Eritrichium nanum", auth: "(L.) Schrad. ex Gaudin", common: "King of the Alps", family: "Boraginaceae", acc: "ALP-25-0203", status: "VU",
      zones: [2600, 3100], form: "eritrichium", strat: 14, stratT: 1, germT: "15 / 5 °C", light: "Indifferent", emerge: 8,
      tsw: 0.62, viab: 64, coords: "46°21'12\"N 9°40'03\"E", collElev: 3020, collected: "2025-09-02", origin: "CH",
      note: "Ledge populations on the Cengalo south ridge. Low seed set; collected under rope from three crevice colonies." },
    { id: "leontopodium", name: "Leontopodium nivale", auth: "(Ten.) Huet ex Hand.-Mazz.", common: "Snow Edelweiss", family: "Asteraceae", acc: "ALP-24-0090", status: "CR",
      zones: [2600], form: "leontopodium", strat: 4, stratT: 4, germT: "20 / 10 °C", light: "Light required", emerge: 3,
      tsw: 0.05, viab: 58, coords: "42°04'52\"N 14°05'21\"E", collElev: 2620, collected: "2024-09-10", origin: "IT",
      note: "Safety-duplicate deposit from the Maiella partner seed bank (Abruzzo). Held black-box; release restricted to conservation research." },
    { id: "saxifraga", name: "Saxifraga oppositifolia", auth: "L.", common: "Purple Saxifrage", family: "Saxifragaceae", acc: "ALP-25-0311", status: "LC",
      zones: [2140, 2600, 3100], form: "saxifraga", strat: 6, stratT: 2, germT: "15 / 5 °C", light: "Light required", emerge: 3,
      tsw: 0.09, viab: 92, coords: "46°22'40\"N 9°41'55\"E", collElev: 2510, collected: "2025-07-30", origin: "CH",
      note: "Earliest flowering vascular plant on the transect. Bulked from six moraine populations for restoration stock." },
    { id: "soldanella", name: "Soldanella alpina", auth: "L.", common: "Alpine Snowbell", family: "Primulaceae", acc: "ALP-24-0377", status: "LC",
      zones: [1400, 1850, 2140], form: "soldanella", strat: 10, stratT: 0, germT: "10 / 5 °C", light: "Not required", emerge: 6,
      tsw: 0.31, viab: 89, coords: "46°23'05\"N 9°41'20\"E", collElev: 2060, collected: "2024-08-09", origin: "CH",
      note: "Snowbed specialist. Flowers push through the last centimetres of snow; seed collected two weeks after capsule split." },
    { id: "campanula", name: "Campanula cenisia", auth: "L.", common: "Mont Cenis Bellflower", family: "Campanulaceae", acc: "ALP-25-0058", status: "VU",
      zones: [2600, 3100], form: "campanula", strat: 6, stratT: 3, germT: "18 / 8 °C", light: "Light required", emerge: 4,
      tsw: 0.06, viab: 77, coords: "45°15'18\"N 6°54'02\"E", collElev: 2760, collected: "2025-08-21", origin: "FR",
      note: "Duplicate deposit from the Mont Cenis massif, western limit partner. Calcschist scree specialist; held for climate-matching trials." },
    { id: "ranunculus", name: "Ranunculus glacialis", auth: "L.", common: "Glacier Buttercup", family: "Ranunculaceae", acc: "ALP-24-0005", status: "CR",
      zones: [2600, 3100], form: "ranunculus", strat: 16, stratT: 0, germT: "10 / 2 °C", light: "Indifferent", emerge: 10,
      tsw: 1.9, viab: 68, coords: "46°21'02\"N 9°39'44\"E", collElev: 3150, collected: "2024-09-04", origin: "CH",
      note: "Regionally Critically Endangered: the Forno glacier-foreland population has fallen 74% since 2004. Morphophysiological dormancy." },
  ];
  const STATUS = { LC: "Least Concern", VU: "Vulnerable", CR: "Critically Endangered" };
  const ORIGIN = { CH: "Switzerland", IT: "Italy", FR: "France" };
  const byId = Object.fromEntries(SPECIMENS.map((s) => [s.id, s]));
  const byName = Object.fromEntries(SPECIMENS.map((s) => [s.name, s]));

  const EXPEDITIONS = [
    { id: "E01", title: "Forno Moraine Transect", start: "2027-06-28", end: "2027-07-03", elev: 2600, focus: "Ranunculus glacialis", lead: "Dr. M. Salis", left: 3 },
    { id: "E02", title: "Albigna Cushion-Plant Census", start: "2027-07-19", end: "2027-07-24", elev: 2850, focus: "Androsace alpina, Eritrichium nanum", lead: "Dr. C. Pool", left: 0 },
    { id: "E03", title: "Maloja Snowbed Phenology", start: "2027-08-09", end: "2027-08-13", elev: 2140, focus: "Soldanella alpina", lead: "R. Giovanoli", left: 5 },
    { id: "E04", title: "Late-Season Gentian Harvest", start: "2027-09-13", end: "2027-09-18", elev: 1850, focus: "Gentiana acaulis", lead: "Dr. M. Salis", left: 1 },
  ];
  const CAPACITY = 8;

  const monthLong = (m) => new Intl.DateTimeFormat(LOCALE, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2027, m, 1)));
  const monthShort = (m) => new Intl.DateTimeFormat(LOCALE, { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2027, m, 1)));
  const fmtElev = (e) => `${nf().format(e)} m`;

  /* ================= SEEDED RANDOM ================= */
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

  /* ================= SPECIMEN ILLUSTRATIONS ================= */
  const INK = "#1a211f";
  function petals(cx, cy, n, len, w, fill, rot = 0, stroke = INK) {
    let o = "";
    for (let i = 0; i < n; i++) {
      const a = rot + (360 / n) * i;
      o += `<ellipse cx="0" cy="${-len / 2}" rx="${w}" ry="${len / 2}" transform="translate(${cx} ${cy}) rotate(${a})" fill="${fill}" stroke="${stroke}" stroke-width=".6"/>`;
    }
    return o;
  }
  function leaf(x, y, a, len, w, fill = "#5f7a45") {
    return `<path d="M0 0 C ${w} ${-len * .3} ${w * .8} ${-len * .75} 0 ${-len} C ${-w * .8} ${-len * .75} ${-w} ${-len * .3} 0 0Z" transform="translate(${x} ${y}) rotate(${a})" fill="${fill}" stroke="${INK}" stroke-width=".7"/><path d="M0 0 L0 ${-len * .9}" transform="translate(${x} ${y}) rotate(${a})" stroke="${INK}" stroke-width=".4" opacity=".6"/>`;
  }
  const stem = (d, w = 1.2) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>`;
  const tape = (x, y, a) => `<rect x="${x}" y="${y}" width="34" height="11" transform="rotate(${a} ${x + 17} ${y + 5})" fill="#e8dcbc" opacity=".85" stroke="#cbbd96" stroke-width=".5"/>`;
  const roots = (x, y) => stem(`M${x} ${y} q -6 10 -14 14 M${x} ${y} q 2 12 -2 20 M${x} ${y} q 8 8 14 10 M${x - 2} ${y + 12} q 6 4 4 10`, .7);

  function drawForm(form, seed) {
    const r = rng(seed);
    switch (form) {
      case "gentian": {
        let o = roots(100, 178);
        [-70, -35, 0, 35, 70, 180, 145, 215].forEach((a, i) => (o += leaf(100, 176, a + 90 * (i > 4 ? 1 : 0) - 0, 30 + r() * 8, 9, "#4f6d3b")));
        o += stem("M100 176 L100 150", 2);
        o += `<path d="M90 152 C 86 128 74 104 70 78 L130 78 C 126 104 114 128 110 152 Z" fill="#203c9e" stroke="${INK}" stroke-width=".8"/>`;
        o += `<path d="M96 150 C 94 128 88 106 86 82 M104 150 C 106 128 112 106 114 82" stroke="#5c7be0" stroke-width="1.2" fill="none" opacity=".8"/>`;
        o += `<path d="M70 78 L74 60 L84 76 L92 56 L100 75 L108 56 L116 76 L126 60 L130 78 Z" fill="#2a49b4" stroke="${INK}" stroke-width=".8" stroke-linejoin="round"/>`;
        o += `<path d="M95 135 q 5 -6 10 0" stroke="#7fae55" stroke-width="2" fill="none" opacity=".7"/>`;
        o += tape(58, 160, -18) + tape(112, 92, 22);
        return o;
      }
      case "androsace":
      case "eritrichium": {
        const blue = form === "eritrichium";
        let o = roots(100, 182);
        o += `<path d="M30 182 C 34 150 66 128 100 128 C 134 128 166 150 170 182 Z" fill="${blue ? "#8c9a7d" : "#6f8550"}" stroke="${INK}" stroke-width=".8"/>`;
        for (let i = 0; i < 46; i++) { const a = r() * Math.PI, rr = 10 + r() * 56; o += `<path d="M${100 + Math.cos(a) * rr} ${180 - Math.sin(a) * rr * .8} l ${r() * 4 - 2} -5" stroke="${blue ? "#e8ece4" : "#3e5530"}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`; }
        const n = blue ? 17 : 21;
        for (let i = 0; i < n; i++) {
          const a = .12 + r() * (Math.PI - .24), rr = 18 + r() * 48;
          const x = 100 + Math.cos(a) * rr, y = 176 - Math.sin(a) * rr * .85 - 6;
          o += petals(x, y, 5, blue ? 11 : 9, blue ? 4.2 : 3.6, blue ? "#4f8fdb" : (r() > .55 ? "#f3d9df" : "#fbf7f2"), r() * 70);
          o += `<circle cx="${x}" cy="${y}" r="${blue ? 2.2 : 1.6}" fill="${blue ? "#f2cf3d" : "#e5b638"}" stroke="${INK}" stroke-width=".4"/>`;
        }
        o += tape(24, 168, -12) + tape(136, 170, 14);
        return o;
      }
      case "leontopodium": {
        let o = roots(100, 184);
        o += stem("M100 184 C 98 160 103 130 100 104", 2.2);
        o += leaf(100, 182, -50, 34, 6, "#a7aa98") + leaf(100, 182, 46, 32, 6, "#a7aa98") + leaf(100, 160, -28, 26, 5, "#b3b5a5") + leaf(101, 150, 30, 24, 5, "#b3b5a5");
        for (let i = 0; i < 9; i++) {
          const a = i * 40 + r() * 10, len = 30 + r() * 12;
          o += `<path d="M0 0 C 6 -8 6 ${-len * .6} 0 ${-len} C -6 ${-len * .6} -6 -8 0 0Z" transform="translate(100 98) rotate(${a})" fill="#efece2" stroke="#7d7a6d" stroke-width=".8"/>`;
        }
        [[100, 98], [92, 92], [108, 92], [94, 104], [106, 104]].forEach(([x, y]) => (o += `<circle cx="${x}" cy="${y}" r="5" fill="#d7c98a" stroke="${INK}" stroke-width=".6"/><circle cx="${x}" cy="${y}" r="2" fill="#b39a3f"/>`));
        o += tape(66, 150, -20) + tape(108, 168, 18);
        return o;
      }
      case "saxifraga": {
        let o = "";
        const runs = [["M100 186 C 80 170 56 160 40 132", [42, 134]], ["M100 186 C 110 160 128 140 158 128", [158, 126]], ["M100 186 C 96 150 92 120 98 82", [98, 80]], ["M100 186 C 126 176 148 176 170 166", [170, 164]]];
        runs.forEach(([d, [fx, fy]]) => {
          o += stem(d, 1.4);
          // opposite leaf pairs sampled along the stem
          const pts = sampleCubic(d, 10);
          pts.forEach(([x, y], i) => { if (i < pts.length - 1) { o += `<ellipse cx="${x - 3}" cy="${y}" rx="2.6" ry="1.6" fill="#4a6a3a" stroke="${INK}" stroke-width=".4"/><ellipse cx="${x + 3}" cy="${y}" rx="2.6" ry="1.6" fill="#4a6a3a" stroke="${INK}" stroke-width=".4"/>`; } });
          o += petals(fx, fy, 5, 14, 6, "#9a3f95", r() * 60) + `<circle cx="${fx}" cy="${fy}" r="2.6" fill="#f0c94a" stroke="${INK}" stroke-width=".4"/>`;
        });
        o += tape(70, 176, -8) + tape(118, 150, 26);
        return o;
      }
      case "soldanella": {
        let o = roots(100, 184);
        [[72, 172], [100, 176], [128, 172], [86, 162], [116, 162]].forEach(([x, y]) => (o += `<circle cx="${x}" cy="${y}" r="13" fill="#4d6b3d" stroke="${INK}" stroke-width=".8"/><path d="M${x} ${y + 13} L${x} ${y}" stroke="${INK}" stroke-width=".4"/>`));
        [["M98 176 C 96 130 86 96 66 80", 66, 80, -18], ["M102 176 C 106 120 122 84 140 74", 140, 74, 16]].forEach(([d, x, y, rot]) => {
          o += stem(d, 1.2);
          o += `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-5 0 L5 0 L15 30 L-15 30 Z" fill="#8a64c2" stroke="${INK}" stroke-width=".8"/><path d="M-15 30 l3 8 l3 -8 l3 8 l3 -8 l3 8 l3 -8 l3 8 l3 -8 l3 8 l3 -8" fill="#8a64c2" stroke="${INK}" stroke-width=".7"/></g>`;
        });
        o += tape(56, 140, -24) + tape(118, 120, 20);
        return o;
      }
      case "campanula": {
        let o = roots(100, 184);
        for (let i = 0; i < 9; i++) o += `<ellipse cx="${76 + i * 6}" cy="${178 - Math.abs(4 - i) * -1}" rx="7" ry="5" fill="#6d8c55" stroke="${INK}" stroke-width=".6" transform="rotate(${(i - 4) * 12} ${76 + i * 6} 178)"/>`;
        [["M90 176 C 84 150 70 132 58 118", 58, 112], ["M100 176 C 100 146 100 118 102 96", 102, 90], ["M110 176 C 120 152 134 136 146 126", 146, 120]].forEach(([d, x, y]) => {
          o += stem(d, 1.1);
          for (let k = 0; k < 5; k++) o += `<path d="M0 0 L5 -4 L0 -20 L-5 -4 Z" transform="translate(${x} ${y}) rotate(${k * 72 + r() * 10})" fill="#86a1e0" stroke="${INK}" stroke-width=".6" stroke-linejoin="round"/>`;
          o += `<circle cx="${x}" cy="${y}" r="2.4" fill="#f4f0e4" stroke="${INK}" stroke-width=".4"/>`;
        });
        o += tape(48, 160, -14) + tape(118, 160, 14);
        return o;
      }
      case "ranunculus": {
        let o = roots(100, 184);
        [[-60, 34], [-20, 30], [24, 32], [62, 34]].forEach(([a, l]) => {
          o += `<g transform="translate(100 182) rotate(${a})"><path d="M0 0 L0 ${-l * .55}" stroke="${INK}" stroke-width="1"/><path d="M0 ${-l * .5} c -12 -2 -14 -14 -8 -20 c 2 6 6 4 8 -6 c 2 10 6 12 8 6 c 6 6 4 18 -8 20Z" fill="#3f5e35" stroke="${INK}" stroke-width=".7"/></g>`;
        });
        [["M98 180 C 94 150 82 120 72 96", 72, 92, "#fbf5f0"], ["M102 180 C 108 150 122 130 136 112", 136, 108, "#f2cfd2"]].forEach(([d, x, y, f]) => {
          o += stem(d, 1.8);
          o += petals(x, y, 5, 22, 10, f, r() * 30);
          o += `<circle cx="${x}" cy="${y}" r="6" fill="#efc23a" stroke="${INK}" stroke-width=".6"/>`;
        });
        o += tape(60, 150, -16) + tape(116, 160, 20);
        return o;
      }
    }
    return "";
  }
  // sample points along the first cubic segment of a "M x y C ..." path string
  function sampleCubic(d, n) {
    const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
    const [x0, y0, x1, y1, x2, y2, x3, y3] = nums;
    const pts = [];
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), u = 1 - t;
      pts.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
    }
    return pts;
  }
  function specimenSVG(sp, i) {
    return `<svg viewBox="0 0 200 210" aria-hidden="true" focusable="false"><g opacity=".5" stroke="#d9d1bd" stroke-width=".5">${Array.from({ length: 6 }, (_, k) => `<line x1="12" x2="188" y1="${30 + k * 32}" y2="${30 + k * 32}" stroke-dasharray="1 4"/>`).join("")}</g>${drawForm(sp.form, 97 + i * 31)}</svg>`;
  }

  /* ================= HERO: contour map ================= */
  function drawContourMap() {
    const svg = $("#contourMap");
    const cx = 300, cy = 220;
    let o = `<rect x="0" y="0" width="520" height="520" fill="#f6f3ea" stroke="#c4bba6"/>`;
    // grid
    for (let i = 1; i < 8; i++) o += `<line x1="${i * 65}" y1="0" x2="${i * 65}" y2="520" stroke="#e2dccc"/><line x1="0" y1="${i * 65}" x2="520" y2="${i * 65}" stroke="#e2dccc"/>`;
    // lake (Albigna) bottom-left
    o += `<path d="M20 430 C 60 380 140 392 170 420 C 200 450 160 500 100 506 C 50 510 6 470 20 430Z" fill="#cfe0e3" stroke="#7fa3aa" stroke-width=".8"/>`;
    o += `<text x="64" y="462" font-family="JetBrains Mono, monospace" font-size="10" fill="#4c7178" letter-spacing="1">LAGH DA L'ALBIGNA</text>`;
    // contours
    for (let k = 0; k < 18; k++) {
      const base = 22 + k * 19;
      let d = "";
      for (let a = 0; a <= 72; a++) {
        const t = (a / 72) * Math.PI * 2;
        const rr = base * (1 + .16 * Math.sin(3 * t + k * .21) + .09 * Math.cos(5 * t - k * .3) + .05 * Math.sin(7 * t + 1.3));
        const x = cx + Math.cos(t) * rr * 1.08, y = cy + Math.sin(t) * rr * .92;
        d += (a ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      const idx = k % 5 === 0;
      o += `<path d="${d}Z" fill="none" stroke="${idx ? "#8a6b3a" : "#b8a079"}" stroke-width="${idx ? 1.1 : .6}" opacity="${idx ? .9 : .7}"/>`;
    }
    o += `<text x="${cx - 18}" y="${cy + 4}" font-family="JetBrains Mono, monospace" font-size="10" fill="#6a716c">▲ 2,488</text>`;
    // trail
    o += `<path d="M150 440 C 200 410 210 380 250 370 S 300 340 330 352" fill="none" stroke="#a1271c" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    // station
    const sx = 336, sy = 352;
    o += `<g><circle cx="${sx}" cy="${sy}" r="14" fill="none" stroke="#23409a" stroke-width="1.5"/><line x1="${sx - 22}" y1="${sy}" x2="${sx + 22}" y2="${sy}" stroke="#23409a" stroke-width="1.2"/><line x1="${sx}" y1="${sy - 22}" x2="${sx}" y2="${sy + 22}" stroke="#23409a" stroke-width="1.2"/><circle cx="${sx}" cy="${sy}" r="3.5" fill="#23409a"/></g>`;
    o += `<g font-family="JetBrains Mono, monospace" font-size="11" fill="#1a211f"><rect x="${sx + 20}" y="${sy + 14}" width="124" height="38" fill="#f6f3ea" stroke="#1a211f" stroke-width=".8"/><text x="${sx + 28}" y="${sy + 30}">VAULT 2,140 m</text><text x="${sx + 28}" y="${sy + 44}" fill="#6a716c" font-size="9.5">AWS-B07 · ADIT 38 m</text></g>`;
    // north arrow & scale
    o += `<g transform="translate(476 52)"><path d="M0 -22 L8 8 L0 2 L-8 8Z" fill="#1a211f"/><text x="-4" y="24" font-family="JetBrains Mono, monospace" font-size="11">N</text></g>`;
    o += `<g transform="translate(372 492)" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#1a211f"><rect x="0" y="0" width="50" height="5" fill="#1a211f"/><rect x="50" y="0" width="50" height="5" fill="none" stroke="#1a211f"/><text x="0" y="17">0</text><text x="42" y="17">250</text><text x="88" y="17">500 m</text></g>`;
    svg.innerHTML = o;
  }

  /* ================= TELEMETRY ================= */
  function telemetry() {
    const timeFmt = new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Zurich" });
    let temp = -18.4, rh = 14, pres = 784.6, acc = 4812, prevPres = pres;
    const tick = (first) => {
      if (!first) {
        temp = Math.max(-18.9, Math.min(-17.9, temp + (Math.random() - .5) * .14));
        rh = Math.max(13, Math.min(15, rh + (Math.random() > .85 ? (Math.random() > .5 ? 1 : -1) : 0)));
        pres = pres + (Math.random() - .5) * .24;
      }
      $("#tTemp").textContent = minus(nf(1).format(temp));
      $("#tRh").textContent = nf().format(rh);
      $("#tPres").textContent = nf(1).format(pres);
      $("#tAcc").textContent = nf().format(acc);
      $("#tElev").textContent = nf().format(2140);
      const diff = pres - prevPres;
      $("#tPresTrend").textContent = Math.abs(diff) < .15 ? "Steady, 3 h" : diff > 0 ? "Rising, 3 h" : "Falling, 3 h";
      const t = $("#teleTime"); const now = new Date();
      t.textContent = timeFmt.format(now); t.dateTime = now.toISOString();
    };
    tick(true);
    let id = setInterval(tick, 5000);
    document.addEventListener("visibilitychange", () => { clearInterval(id); if (!document.hidden) id = setInterval(tick, 5000); });
  }

  /* ================= ELEVATION PROFILE ================= */
  const Y = (e) => 410 - ((e - 1200) / 2200) * 380;
  const BOUNDS = [1200, 1625, 1995, 2370, 2850, 3500];
  const BAND_FILL = ["#7d8b4a", "#56724a", "#c29a4a", "#a5ad86", "#e7ebe8"];
  let currentZone = 2;

  function drawProfile() {
    const svg = $("#profileSvg");
    const pts = [[0, 1250], [80, 1320], [170, 1400], [240, 1560], [290, 1530], [365, 1850], [440, 2000], [535, 2140], [600, 2165], [660, 2380], [710, 2340], [775, 2600], [850, 2800], [900, 2745], [1010, 3100], [1070, 3290], [1110, 3180], [1150, 3230], [1200, 3010]];
    const ridge = pts.map(([x, e]) => `${x},${Y(e).toFixed(1)}`).join(" ");
    let o = `<defs><clipPath id="mtn"><polygon points="0,440 ${ridge} 1200,440"/></clipPath>
      <pattern id="snow" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#b9c4c4" stroke-width="1"/></pattern>
      <pattern id="rock" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 L7 4 L14 10" fill="none" stroke="rgba(26,33,31,.12)" stroke-width=".8"/></pattern></defs>`;
    // axis grid
    for (let e = 1400; e <= 3400; e += 200) {
      o += `<line x1="72" x2="1200" y1="${Y(e)}" y2="${Y(e)}" stroke="#e2dccc" stroke-width="1"/>`;
      if (e % 400 !== 200) continue;
      o += `<text x="6" y="${Y(e) + 6}" font-family="JetBrains Mono, monospace" font-size="17" fill="#6a716c">${nf().format(e)}</text>`;
    }
    o += `<g clip-path="url(#mtn)" id="bandsG">`;
    for (let i = 0; i < 5; i++) {
      const y1 = Y(BOUNDS[i + 1]), y0 = Y(BOUNDS[i]);
      o += `<rect class="pband" data-i="${i}" x="0" y="${y1}" width="1200" height="${y0 - y1}" fill="${BAND_FILL[i]}"/>`;
    }
    o += `<rect x="0" y="0" width="1200" height="440" fill="url(#rock)"/>`;
    o += `<rect x="0" y="0" width="1200" height="${Y(2850)}" fill="url(#snow)" opacity=".7"/>`;
    o += `</g>`;
    // trees: larch (triangles) & krummholz (blobs)
    const r = rng(7);
    for (let x = 20; x < 330; x += 15 + r() * 10) {
      const e = ridgeAt(pts, x); if (e > 1640) continue;
      const y = Y(e) + 2, h = 16 + r() * 10;
      o += `<path d="M${x} ${y} L${x} ${y - h} M${x - 6} ${y - 4} L${x} ${y - h} L${x + 6} ${y - 4}" stroke="#2e3b25" stroke-width="1.1" fill="none"/>`;
    }
    for (let x = 300; x < 470; x += 11 + r() * 8) {
      const e = ridgeAt(pts, x); if (e < 1640 || e > 2010) continue;
      const y = Y(e) + 1;
      o += `<ellipse cx="${x}" cy="${y - 3}" rx="${5 + r() * 3}" ry="${3.5 + r()}" fill="#2f4a2a"/>`;
    }
    // ridge stroke
    o += `<polyline points="${ridge}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    // station building
    const sy = Y(2140);
    o += `<g transform="translate(560 ${sy - 2})"><rect x="0" y="-14" width="22" height="14" fill="#f6f3ea" stroke="${INK}"/><path d="M-2 -14 L11 -22 L24 -14" fill="none" stroke="${INK}"/><line x1="30" y1="0" x2="30" y2="-30" stroke="${INK}"/><path d="M30 -30 l8 3 l-8 3" fill="#23409a"/></g>`;
    // selection line
    o += `<line id="selLine" x1="72" x2="1200" y1="0" y2="0" stroke="#23409a" stroke-width="1.2" stroke-dasharray="6 5"/>`;
    // labels on right edge for zones
    o += `<g font-family="Instrument Sans, sans-serif" font-size="16" letter-spacing="1.4">${ZONES.map((z, i) => { const yy = (Y(BOUNDS[i]) + Y(BOUNDS[i + 1])) / 2; return `<text class="plabel" data-i="${i}" x="1190" y="${yy + 4}" text-anchor="end">${z.short.toUpperCase()}</text>`; }).join("")}</g>`;
    svg.innerHTML = o;

    // HTML markers over the SVG
    const wrap = $("#profileMarkers");
    wrap.innerHTML = ZONES.map((z, i) => `<button type="button" class="pmark" data-i="${i}" style="left:${(z.x / 1200) * 100}%;top:${(Y(z.elev) / 440) * 100}%" aria-pressed="false" aria-label="${fmtElev(z.elev)} — ${z.name}"><span class="pmark__lbl" aria-hidden="true">${nf().format(z.elev)}</span></button>`).join("");
    wrap.addEventListener("click", (e) => { const b = e.target.closest(".pmark"); if (b) setZone(+b.dataset.i, true); });
    wrap.addEventListener("keydown", (e) => {
      const b = e.target.closest(".pmark"); if (!b) return;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setZone(Math.min(4, currentZone + 1), true); $$(".pmark")[currentZone].focus(); }
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setZone(Math.max(0, currentZone - 1), true); $$(".pmark")[currentZone].focus(); }
    });
    $("#zoneRail").innerHTML = ZONES.map((z, i) => `<li><button type="button" class="rail__btn" data-zone="${i}" aria-pressed="false"><span class="rail__sw" style="background:${BAND_FILL[i]}" aria-hidden="true"></span><span class="rail__e mono">${nf().format(z.elev)} m</span><span class="rail__n">${z.name}</span><span class="rail__t mono">${minus(nf(1).format(z.july))} / ${minus(nf(1).format(z.jan))} °C</span></button></li>`).join("");
    $("#zoneRail").addEventListener("click", (e) => { const b = e.target.closest("[data-zone]"); if (b) setZone(+b.dataset.zone, true); });
    const range = $("#bandRange");
    range.addEventListener("input", () => setZone(+range.value, true));
  }
  function ridgeAt(pts, x) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, e0] = pts[i], [x1, e1] = pts[i + 1];
      if (x >= x0 && x <= x1) return e0 + ((x - x0) / (x1 - x0)) * (e1 - e0);
    }
    return pts[pts.length - 1][1];
  }

  function setZone(i, push) {
    currentZone = i;
    const z = ZONES[i];
    $$(".pband").forEach((b) => b.setAttribute("opacity", +b.dataset.i === i ? "1" : ".32"));
    $$(".plabel").forEach((t) => { const on = +t.dataset.i === i; t.setAttribute("fill", on ? "#1a211f" : "#8a8f8a"); t.setAttribute("font-weight", on ? "600" : "400"); });
    const sl = $("#selLine"); sl.setAttribute("y1", Y(z.elev)); sl.setAttribute("y2", Y(z.elev));
    $$(".pmark").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === i)));
    $$(".rail__btn").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.zone === i)));
    const range = $("#bandRange"); range.value = i; range.setAttribute("aria-valuetext", `${fmtElev(z.elev)}, ${z.name}`);
    $("#bandRangeOut").textContent = fmtElev(z.elev);
    const windBars = Array.from({ length: 5 }, (_, k) => `<i class="${k < z.wind ? "on" : ""}"></i>`).join("");
    $("#zoneCard").innerHTML = `
      <div class="zonecard__band"><p class="zonecard__elev mono" style="margin:0">${nf().format(z.elev)}<small>m</small></p><span class="mono muted small">Zone ${i + 1} / 5</span></div>
      <h3>${esc(z.name)}</h3>
      <p class="zonecard__desc">${esc(z.desc)}</p>
      <dl class="clim">
        <div><dt>Mean July</dt><dd>${minus(nf(1).format(z.july))}<small> °C</small></dd></div>
        <div><dt>Mean January</dt><dd>${minus(nf(1).format(z.jan))}<small> °C</small></dd></div>
        <div><dt>Snow-Free Days</dt><dd>${nf().format(z.snowfree)}<small> d/yr</small></dd></div>
        <div><dt>Soil pH</dt><dd>${nf(1).format(z.ph)}</dd></div>
        <div style="grid-column:1/-1;border-right:0;padding-right:0"><dt>Wind Exposure</dt><dd>${z.windTxt}<span class="wind" role="img" aria-label="${z.wind} of 5">${windBars}</span></dd></div>
      </dl>
      <div>
        <p class="species__h">Representative Flora</p>
        <ul class="species">${z.species.map((n) => byName[n] ? `<li class="vaulted"><button type="button" data-open="${byName[n].id}" aria-label="${n} — open vault dossier">${n}</button></li>` : `<li>${n}</li>`).join("")}</ul>
        <p class="species__note">⊕ Banked in the vault — select to open its dossier.</p>
      </div>`;
    if (push) syncURL();
  }

  /* ================= CATALOG ================= */
  const filt = { q: "", zone: "", status: "" };
  function renderCatalog() {
    const q = filt.q.trim().toLowerCase();
    const list = SPECIMENS.filter((s) =>
      (!filt.zone || s.zones.includes(+filt.zone)) &&
      (!filt.status || s.status === filt.status) &&
      (!q || [s.name, s.common, s.acc, s.family].some((v) => v.toLowerCase().includes(q))));
    $("#catalog").innerHTML = list.map((s) => `
      <li class="card"><button type="button" class="card__btn" data-open="${s.id}" aria-label="${s.name}, ${s.common}, ${STATUS[s.status]} — open herbarium sheet">
        <div class="card__art">${specimenSVG(s, SPECIMENS.indexOf(s))}<span class="card__acc" translate="no">${s.acc}</span></div>
        <div class="card__body">
          <p class="card__name">${s.name}</p>
          <p class="card__common">${s.common}</p>
          <div class="card__meta"><span>${s.zones.map((z) => nf().format(z)).join(" · ")} m</span><span class="status status--${s.status}" title="${STATUS[s.status]}">${s.status}</span></div>
        </div>
      </button></li>`).join("");
    $("#resultCount").textContent = `${list.length} of ${SPECIMENS.length} accessions`;
    $("#emptyState").hidden = list.length > 0;
  }
  function initCatalog() {
    const zSel = $("#fZone");
    ZONES.forEach((z) => zSel.insertAdjacentHTML("beforeend", `<option value="${z.elev}">${nf().format(z.elev)} m — ${z.name}</option>`));
    $("#q").addEventListener("input", (e) => { filt.q = e.target.value; renderCatalog(); syncURL(); });
    zSel.addEventListener("change", (e) => { filt.zone = e.target.value; renderCatalog(); syncURL(); });
    $$('input[name="status"]').forEach((r) => r.addEventListener("change", (e) => { filt.status = e.target.value; renderCatalog(); syncURL(); }));
    $("#clearFilters").addEventListener("click", () => {
      Object.assign(filt, { q: "", zone: "", status: "" });
      $("#q").value = ""; zSel.value = ""; $('input[name="status"][value=""]').checked = true;
      renderCatalog(); syncURL(); $("#q").focus();
    });
  }

  /* ================= URL STATE ================= */
  let openSpecimen = "";
  function syncURL() {
    const p = new URLSearchParams();
    if (filt.q) p.set("q", filt.q);
    if (filt.zone) p.set("zone", filt.zone);
    if (filt.status) p.set("status", filt.status);
    if (currentZone !== 2) p.set("band", ZONES[currentZone].elev);
    if (openSpecimen) p.set("specimen", openSpecimen);
    const s = p.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }
  function readURL() {
    const p = new URLSearchParams(location.search);
    filt.q = p.get("q") || ""; filt.zone = p.get("zone") || ""; filt.status = p.get("status") || "";
    if (!["", "LC", "VU", "CR"].includes(filt.status)) filt.status = "";
    if (filt.zone && !ZONES.some((z) => String(z.elev) === filt.zone)) filt.zone = "";
    $("#q").value = filt.q; $("#fZone").value = filt.zone;
    const st = $(`input[name="status"][value="${filt.status}"]`); if (st) st.checked = true;
    const bi = ZONES.findIndex((z) => String(z.elev) === p.get("band"));
    return { band: bi >= 0 ? bi : 2, specimen: byId[p.get("specimen")] ? p.get("specimen") : "" };
  }

  /* ================= DOSSIER SHEET ================= */
  let sheetReturn = null;
  function openSheet(id, trigger) {
    const s = byId[id]; if (!s) return;
    const i = SPECIMENS.indexOf(s);
    const dlg = $("#sheet");
    const collected = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(s.collected + "T00:00:00Z"));
    const prev = SPECIMENS[(i + SPECIMENS.length - 1) % SPECIMENS.length], next = SPECIMENS[(i + 1) % SPECIMENS.length];
    $("#sheetBody").innerHTML = `
      <div class="sheet__top">
        <div>
          <p class="kicker mono" style="margin-bottom:8px"><span translate="no">${s.acc}</span> · ${s.family}</p>
          <h3 id="sheetTitle">${s.name} <span class="auth">${esc(s.auth)}</span></h3>
          <p style="margin:8px 0 0;color:var(--ink-2)">${s.common} &nbsp;<span class="status status--${s.status}">${s.status} · ${STATUS[s.status]}</span></p>
        </div>
        <button type="button" class="iconbtn" data-close-sheet aria-label="Close herbarium sheet"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" stroke-width="1.6"/></svg></button>
      </div>
      <div class="sheet__grid">
        <figure class="plate" style="margin:0">
          ${specimenSVG(s, i)}
          <figcaption class="plate__label"><b>${s.name}</b>HERB. ALPINUM 2140<br>Acc. <span translate="no">${s.acc}</span><br>${s.coords}<br>${nf().format(s.collElev)} m · ${collected}</figcaption>
        </figure>
        <div class="dossier">
          <section>
            <h4>Vault Dossier</h4>
            <dl class="kv">
              <div><dt>Accession</dt><dd translate="no">${s.acc}</dd></div>
              <div><dt>1,000-Seed Weight</dt><dd>${nf(2).format(s.tsw)}<small> g</small></dd></div>
              <div><dt>Viability (TZ test)</dt><dd>${s.viab}<small> %</small><div class="viab" aria-hidden="true"><span style="width:${s.viab}%"></span></div></dd></div>
              <div><dt>Storage</dt><dd>−18 °C<small> · 15% eRH</small></dd></div>
              <div style="grid-column:1/-1"><dt>Collection Coordinates</dt><dd translate="no">${s.coords} <small>· ${nf().format(s.collElev)} m · ${ORIGIN[s.origin]}</small></dd></div>
            </dl>
          </section>
          <section>
            <h4>Germination Protocol</h4>
            <dl class="kv">
              <div><dt>Cold Stratification</dt><dd>${s.strat}<small> wk at ${minus(String(s.stratT))} °C</small></dd></div>
              <div><dt>Incubation</dt><dd>${s.germT}<small> day/night</small></dd></div>
              <div><dt>Light Requirement</dt><dd style="font-family:var(--sans);font-size:1rem">${s.light}</dd></div>
              <div><dt>Time to Emergence</dt><dd>${s.emerge}<small> wk</small></dd></div>
            </dl>
          </section>
          <section>
            <h4>Curator's Note</h4>
            <p>${esc(s.note)}</p>
            <p class="small" style="margin-top:8px">Elevation zones: ${s.zones.map((z) => `${nf().format(z)} m`).join(", ")}</p>
          </section>
          <div class="sheet__actions">
            <button type="button" class="btn btn--primary" data-add="${s.id}">Add to Seed Request</button>
            <button type="button" class="btn btn--ghost btn--sm" data-open="${prev.id}" aria-label="Previous specimen: ${prev.name}">← Previous</button>
            <button type="button" class="btn btn--ghost btn--sm" data-open="${next.id}" aria-label="Next specimen: ${next.name}">Next →</button>
          </div>
        </div>
      </div>`;
    if (!dlg.open) { sheetReturn = trigger || document.activeElement; dlg.showModal(); }
    dlg.scrollTop = 0;
    $("[data-close-sheet]", dlg).focus();
    openSpecimen = id; syncURL();
  }
  function initSheet() {
    const dlg = $("#sheet");
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) return dlg.close();
      if (e.target.closest("[data-close-sheet]")) return dlg.close();
      const nav = e.target.closest("[data-open]"); if (nav) return openSheet(nav.dataset.open);
      const add = e.target.closest("[data-add]");
      if (add) {
        const ok = selectSpecimen(add.dataset.add);
        dlg.close();
        if (ok) { $("#request").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); $(`#pick-${add.dataset.add}`).focus({ preventScroll: true }); }
      }
    });
    dlg.addEventListener("close", () => { openSpecimen = ""; syncURL(); if (sheetReturn && document.contains(sheetReturn)) sheetReturn.focus({ preventScroll: true }); });
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-open]");
      if (t && !dlg.contains(t)) openSheet(t.dataset.open, t);
    });
  }

  /* ================= SEED REQUEST BUILDER ================= */
  const MAX_PICK = 4;
  function initBuilder() {
    $("#specPicker").innerHTML = SPECIMENS.map((s) => `
      <label class="pick" for="pick-${s.id}">
        <input type="checkbox" id="pick-${s.id}" name="specimens" value="${s.id}">
        <span class="pick__txt"><b>${s.name}</b><small translate="no">${s.acc} · ${nf(2).format(s.tsw)} g/1,000</small></span>
        <span class="status status--${s.status}" title="${STATUS[s.status]}">${s.status}</span>
      </label>`).join("");
    const mSel = $("#month");
    for (let m = 0; m < 12; m++) mSel.insertAdjacentHTML("beforeend", `<option value="${m}">${monthLong(m)}</option>`);
    mSel.value = "3"; // April
    const form = $("#reqForm");
    form.addEventListener("change", (e) => { if (e.target.name === "specimens") enforceMax(); clearErrFor(e.target); updateProtocol(); });
    form.addEventListener("input", (e) => clearErrFor(e.target));
    form.addEventListener("submit", onSubmit);
    window.addEventListener("beforeunload", (ev) => {
      const dirty = $("#reqConfirm").hidden && (picked().length || $("#rName").value || $("#rEmail").value || $("#rPurpose").value);
      if (dirty) { ev.preventDefault(); ev.returnValue = ""; }
    });
    enforceMax(); updateProtocol();
  }
  const picked = () => $$('input[name="specimens"]:checked').map((i) => byId[i.value]);
  function enforceMax() {
    const n = picked().length;
    $$('input[name="specimens"]').forEach((i) => (i.disabled = !i.checked && n >= MAX_PICK));
    $("#specHint").textContent = n >= MAX_PICK ? "(4 of 4 — maximum reached)" : `(${n} of 4 selected)`;
  }
  function selectSpecimen(id) {
    const cb = $(`#pick-${id}`);
    if (cb.checked) { toast(`${byId[id].name} is already in your request.`); return true; }
    if (picked().length >= MAX_PICK) { toast("Your request already holds 4 accessions. Remove one first."); return true; }
    cb.checked = true; enforceMax(); updateProtocol(); clearErrFor(cb);
    toast(`${byId[id].name} added to your seed request.`);
    return true;
  }
  const stratMonths = (w) => Math.max(1, Math.round(w / 4.33));
  const emergeMonths = (w) => Math.max(1, Math.ceil(w / 4.33));
  function updateProtocol() {
    const sel = picked();
    const M = +$("#month").value;
    const qty = +(($('input[name="qty"]:checked') || {}).value || 50);
    const tl = $("#timeline");
    if (!sel.length) {
      tl.innerHTML = `<div class="tl__empty">Select at least one accession to draft a month-by-month protocol.</div>`;
      $("#protoSummary").textContent = "— no accessions selected";
      $("#pMass").textContent = "—"; $("#pSeeds").textContent = "—"; $("#pDispatch").textContent = "—";
      $("#pPermit").innerHTML = `<p><strong>Permits.</strong> Requirements appear here once you choose accessions.</p>`;
      return;
    }
    const maxS = Math.max(...sel.map((s) => stratMonths(s.strat)));
    const start = (M - maxS + 12) % 12;
    const cols = Array.from({ length: 12 }, (_, k) => (start + k) % 12);
    let h = `<div class="tl__months" aria-hidden="true"><span></span>${cols.map((m) => `<span class="${m === M ? "now" : ""}">${monthShort(m).slice(0, 3)}</span>`).join("")}</div>`;
    sel.forEach((s) => {
      const sm = stratMonths(s.strat), em = emergeMonths(s.emerge);
      const sowIdx = maxS; // position of M in cols
      const desc = `${s.name}: stratify ${s.strat} weeks from ${monthLong((M - sm + 12) % 12)}, sow in ${monthLong(M)}, emergence through ${monthLong((M + em) % 12)}.`;
      h += `<div class="tl__row" role="img" aria-label="${desc}"><span class="tl__name">${s.name}</span>${cols.map((_, k) => {
        let c = "";
        if (k >= sowIdx - sm && k < sowIdx) c = "strat"; else if (k === sowIdx) c = "sow"; else if (k > sowIdx && k <= sowIdx + em) c = "emer";
        return `<i class="tl__cell ${c}"></i>`;
      }).join("")}</div>`;
    });
    tl.innerHTML = h;
    const total = sel.reduce((a, s) => a + (qty * s.tsw) / 1000, 0);
    $("#pMass").textContent = total < 1 ? `${nf(0).format(total * 1000)} mg` : `${nf(2).format(total)} g`;
    $("#pSeeds").textContent = nf().format(qty * sel.length);
    const dispatch = (start - 1 + 12) % 12;
    $("#pDispatch").textContent = `by ${monthShort(dispatch)}`;
    $("#protoSummary").textContent = `— ${sel.length} accession${sel.length > 1 ? "s" : ""}, sow ${monthLong(M)}`;
    const foreign = sel.filter((s) => s.origin !== "CH");
    const cr = sel.filter((s) => s.status === "CR");
    const inst = ($('input[name="inst"]:checked') || {}).value;
    let p = `<p><strong>CITES:</strong> No selected taxon is listed in CITES Appendices I–III — no CITES permit required.</p>`;
    p += `<p><strong>Nagoya / ABS:</strong> Material leaves under the Alpinum standard MTA with a Swiss NagO due-diligence declaration${foreign.length ? `; ${foreign.map((s) => `<i>${s.name}</i> (${ORIGIN[s.origin]})`).join(", ")} also requires the provider country's PIC &amp; MAT, already on file — onward transfer prohibited` : ""}.</p>`;
    if (cr.length) p += `<p><strong>Restricted taxa:</strong> ${cr.map((s) => `<i>${s.name}</i>`).join(", ")} ${cr.length > 1 ? "are" : "is"} Critically Endangered — curator approval and an FOEN notification apply; maximum 250 seeds per lot.</p>`;
    if (inst === "Ecological Restoration") p += `<p><strong>Restoration release:</strong> Provide a provenance-matched receiving site within the Rhaetian Alps.</p>`;
    $("#pPermit").innerHTML = p;
  }
  function setErr(el, msg, errId) {
    const e = $("#" + errId); e.textContent = msg;
    if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function clearErrFor(t) {
    const map = { specimens: ["#fsSpecimens", "specErr"], inst: [null, "instErr"], qty: [null, "qtyErr"], name: ["#rName", "rNameErr"], organization: ["#rOrg", "rOrgErr"], email: ["#rEmail", "rEmailErr"], agree: ["#rAgree", "rAgreeErr"] };
    const m = map[t.name]; if (!m) return;
    setErr(m[0] ? $(m[0]) : null, "", m[1]);
    if (t.name === "inst") $$('input[name="inst"]').forEach((r) => r.closest("fieldset").removeAttribute("aria-invalid"));
    if (t.name === "qty" || t.name === "specimens") setErr(null, "", "qtyErr");
  }
  function onSubmit(e) {
    e.preventDefault();
    const sel = picked();
    const errs = [];
    const name = $("#rName").value.trim(), org = $("#rOrg").value.trim(), email = $("#rEmail").value.trim();
    const inst = ($('input[name="inst"]:checked') || {}).value;
    const qty = +$('input[name="qty"]:checked').value;
    if (!sel.length) { setErr($("#fsSpecimens"), "Select at least 1 accession from the vault list.", "specErr"); errs.push($('input[name="specimens"]')); }
    if (!inst) { setErr(null, "Choose the type of institution making the request.", "instErr"); $('input[name="inst"]').closest("fieldset").setAttribute("aria-invalid", "true"); errs.push($('input[name="inst"]')); }
    const crSel = sel.filter((s) => s.status === "CR");
    if (qty === 1000 && crSel.length) { setErr(null, `${crSel.map((s) => s.name).join(" and ")} ${crSel.length > 1 ? "are" : "is"} released in lots of 50 or 250 only. Choose a smaller quantity, or deselect ${crSel.length > 1 ? "them" : "it"}.`, "qtyErr"); errs.push($('input[name="qty"]:checked')); }
    if (name.length < 2) { setErr($("#rName"), "Enter your full name as it appears on your institutional record.", "rNameErr"); errs.push($("#rName")); }
    if (org.length < 2) { setErr($("#rOrg"), "Enter the name of your institution.", "rOrgErr"); errs.push($("#rOrg")); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr($("#rEmail"), "Enter a valid email address, e.g. name@institution.org.", "rEmailErr"); errs.push($("#rEmail")); }
    if (!$("#rAgree").checked) { setErr($("#rAgree"), "Confirm non-commercial use under the Nagoya Protocol to continue.", "rAgreeErr"); errs.push($("#rAgree")); }
    if (errs.length) { errs[0].focus(); toast(`${errs.length} field${errs.length > 1 ? "s need" : " needs"} attention.`); return; }

    const btn = $("#reqSubmit");
    btn.disabled = true; btn.textContent = "Submitting…";
    setTimeout(() => {
      const ref = `ALP-2026-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`;
      const M = +$("#month").value;
      const log = store.get("alpinum.requests.v1", []); log.push({ ref, at: new Date().toISOString(), specimens: sel.map((s) => s.acc), qty, inst }); store.set("alpinum.requests.v1", log);
      const c = $("#reqConfirm");
      c.hidden = false;
      c.innerHTML = `<h3>Request Lodged</h3>
        <span class="ref" translate="no">${ref}</span>
        <p>${esc(name)}, ${esc(org)} — ${nf().format(qty)} seeds each of ${sel.map((s) => `<i class="bin">${s.name}</i>`).join(", ")}, for sowing in ${monthLong(M)}.</p>
        <p>A confirmation will be sent to <strong>${esc(email)}</strong>. Quote the reference above in any correspondence with the curator.</p>
        <button type="button" class="btn btn--ghost btn--sm" id="newReq">Start a New Request</button>`;
      c.focus();
      btn.disabled = false; btn.textContent = "Submit Accession Request";
      $("#newReq").addEventListener("click", () => {
        $("#reqForm").reset(); $("#month").value = "3"; c.hidden = true; enforceMax(); updateProtocol(); $('input[name="specimens"]').focus();
      });
    }, 700);
  }

  /* ================= EXPEDITIONS ================= */
  const RKEY = "alpinum.reservations.v1";
  const reservations = () => store.get(RKEY, {});
  const spotsLeft = (x) => Math.max(0, x.left - ((reservations()[x.id] || {}).party || 0));
  function renderExpeditions() {
    const df = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", timeZone: "UTC" });
    const dfy = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
    const res = reservations();
    $("#expList").innerHTML = EXPEDITIONS.map((x) => {
      const left = spotsLeft(x), taken = CAPACITY - left, mine = res[x.id];
      const s = new Date(x.start + "T00:00:00Z"), e = new Date(x.end + "T00:00:00Z");
      const days = Math.round((e - s) / 864e5) + 1;
      const bar = Array.from({ length: CAPACITY }, (_, k) => `<i class="${k < taken ? "taken" : ""}"></i>`).join("");
      const full = left === 0;
      let action;
      if (mine && mine.waitlist) action = `<button type="button" class="btn btn--wait" disabled>On Waitlist</button>`;
      else if (full) action = `<button type="button" class="btn btn--wait" data-reserve="${x.id}" data-mode="wait">Join Waitlist</button>`;
      else action = `<button type="button" class="btn btn--ice" data-reserve="${x.id}" data-mode="book">Reserve a Place</button>`;
      return `<li class="exp">
        <p class="exp__date" style="margin:0"><time datetime="${x.start}">${df.format(s)}</time> – <time datetime="${x.end}">${dfy.format(e)}</time> · ${days} days</p>
        <h3>${x.title}</h3>
        <dl class="exp__meta">
          <div><dt>Target elevation</dt><dd class="mono">${fmtElev(x.elev)}</dd></div>
          <div><dt>Focus</dt><dd><i>${x.focus}</i></dd></div>
          <div><dt>Leader</dt><dd>${x.lead}</dd></div>
        </dl>
        <div class="spots" aria-hidden="true">${bar}</div>
        <p class="spots__txt ${full ? "full" : ""}">${full ? "Full — 0 of 8 places left" : `${left} of 8 places left`}</p>
        ${mine && !mine.waitlist ? `<p class="exp__mine">✓ You hold ${mine.party} place${mine.party > 1 ? "s" : ""} (${esc(mine.name)})</p>` : ""}
        ${mine && mine.waitlist ? `<p class="exp__mine">✓ Waitlisted as ${esc(mine.name)}</p>` : ""}
        ${action}
      </li>`;
    }).join("");
  }
  let resCtx = null;
  function initExpeditions() {
    renderExpeditions();
    const dlg = $("#resModal");
    $("#expList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-reserve]"); if (!b) return;
      const x = EXPEDITIONS.find((v) => v.id === b.dataset.reserve);
      resCtx = { x, mode: b.dataset.mode, trigger: b };
      const left = spotsLeft(x);
      $("#resKicker").textContent = `${x.id} · ${x.title}`;
      $("#resTitle").textContent = resCtx.mode === "wait" ? "Join the Waitlist" : "Reserve a Place";
      $("#resSubmit").textContent = resCtx.mode === "wait" ? "Join Waitlist" : "Confirm Reservation";
      const max = resCtx.mode === "wait" ? 2 : Math.min(left, 3);
      $("#resParty").innerHTML = Array.from({ length: max }, (_, k) => `<option value="${k + 1}">${k + 1} ${k ? "people" : "person"}</option>`).join("");
      ["resName", "resEmail", "resFit"].forEach((id) => { setErr($("#" + id), "", id + "Err"); });
      dlg.showModal();
      $("#resName").focus();
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
    dlg.addEventListener("close", () => { if (resCtx && document.contains(resCtx.trigger)) resCtx.trigger.focus(); });
    $("#resForm").addEventListener("input", (e) => { const id = e.target.id; if ($("#" + id + "Err")) setErr(e.target, "", id + "Err"); });
    $("#resForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#resName").value.trim(), email = $("#resEmail").value.trim();
      const errs = [];
      if (name.length < 2) { setErr($("#resName"), "Enter the lead participant's full name.", "resNameErr"); errs.push($("#resName")); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr($("#resEmail"), "Enter a valid email so the curator can confirm, e.g. name@example.org.", "resEmailErr"); errs.push($("#resEmail")); }
      if (!$("#resFit").checked) { setErr($("#resFit"), "Confirm the fitness requirement — routes cross unmarked glacial terrain.", "resFitErr"); errs.push($("#resFit")); }
      if (errs.length) return errs[0].focus();
      const { x, mode } = resCtx;
      const party = +$("#resParty").value;
      const all = reservations();
      if (mode === "wait") {
        all[x.id] = { waitlist: true, name, party };
      } else {
        if (party > spotsLeft(x)) { setErr($("#resName"), "Not enough places remain for that party size.", "resNameErr"); return; }
        const prev = all[x.id] || { party: 0 };
        all[x.id] = { name, party: (prev.party || 0) + party };
      }
      store.set(RKEY, all);
      renderExpeditions();
      dlg.close();
      const btn = $(`[data-reserve="${x.id}"]`) || $(`#expList li:nth-child(${EXPEDITIONS.indexOf(x) + 1}) .btn`);
      if (btn) { resCtx.trigger = btn; btn.focus(); }
      $("#resForm").reset();
      toast(mode === "wait" ? `You're on the waitlist for ${x.title}.` : `${party} place${party > 1 ? "s" : ""} reserved on ${x.title}. ${spotsLeft(x)} left.`);
    });
    $("#resetRes").addEventListener("click", () => {
      if (!Object.keys(reservations()).length) return toast("You have no reservations on this device.");
      if (!confirm("Release all places you reserved on this device? This cannot be undone.")) return;
      store.set(RKEY, {}); renderExpeditions(); toast("Reservations released.");
    });
  }

  /* ================= VAULT SECTION DRAWING ================= */
  function drawVault() {
    const f = "JetBrains Mono, monospace";
    let o = `<defs><pattern id="gran" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M2 4 l3 2 M10 12 l4 -1 M14 3 l1 3 M5 14 l2 2" stroke="#9c927c" stroke-width=".8"/></pattern></defs>`;
    o += `<path d="M0 120 L60 118 L120 96 L200 70 L300 40 L420 20 L640 6 L640 300 L0 300Z" fill="#e2dccc"/><path d="M0 120 L60 118 L120 96 L200 70 L300 40 L420 20 L640 6 L640 300 L0 300Z" fill="url(#gran)"/>`;
    o += `<path d="M0 120 L60 118 L120 96 L200 70 L300 40 L420 20 L640 6" fill="none" stroke="#1a211f" stroke-width="1.6"/>`;
    // tunnel
    o += `<rect x="58" y="150" width="520" height="56" fill="#f6f3ea" stroke="#1a211f" stroke-width="1.2"/>`;
    o += `<rect x="20" y="150" width="38" height="56" fill="none" stroke="#1a211f" stroke-dasharray="3 3"/>`;
    const rooms = [[58, 120, "PORTAL / LAB"], [178, 60, "AIRLOCK"], [238, 110, "ANTEROOM −5 °C"], [348, 0, ""]];
    rooms.forEach(([x, w, l], i) => {
      o += `<line x1="${x}" y1="150" x2="${x}" y2="206" stroke="#1a211f" stroke-width="${i ? 2 : 1}"/>`;
      o += `<text x="${x + w / 2}" y="182" text-anchor="middle" font-family="${f}" font-size="10" fill="#1a211f">${l}</text>`;
    });
    o += `<rect x="348" y="150" width="230" height="56" fill="#cfe2e4" opacity=".55"/><text x="463" y="182" text-anchor="middle" font-family="${f}" font-size="10" fill="#1a211f">COLD ROOM −18 °C</text>`;
    for (let i = 0; i < 9; i++) o += `<rect x="${360 + i * 24}" y="190" width="18" height="12" fill="#fff" stroke="#1a211f" stroke-width=".6"/>`;
    // dims
    o += `<g font-family="${f}" font-size="10" fill="#48514d"><line x1="58" y1="230" x2="578" y2="230" stroke="#48514d"/><line x1="58" y1="224" x2="58" y2="236" stroke="#48514d"/><line x1="578" y1="224" x2="578" y2="236" stroke="#48514d"/><text x="318" y="248" text-anchor="middle">38 m adit into Bergell granite</text>`;
    o += `<line x1="600" y1="12" x2="600" y2="150" stroke="#48514d" stroke-dasharray="2 3"/><text x="606" y="84" transform="rotate(90 606 84)" text-anchor="middle">overburden 64 m</text></g>`;
    o += `<g font-family="${f}" font-size="10" fill="#23409a"><circle cx="100" cy="138" r="3" fill="#23409a"/><text x="108" y="141">PV / AWS mast</text></g>`;
    o += `<text x="20" y="276" font-family="${f}" font-size="10" fill="#6a716c">SECTION A–A · 1:500 (horizontal)</text>`;
    $("#vaultSvg").innerHTML = o;
  }

  /* ================= TOAST ================= */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3600);
  }

  /* ================= INIT ================= */
  drawContourMap();
  telemetry();
  drawProfile();
  initCatalog();
  const init = readURL();
  setZone(init.band, false);
  renderCatalog();
  initSheet();
  initBuilder();
  initExpeditions();
  drawVault();
  if (init.specimen) openSheet(init.specimen);
})();
