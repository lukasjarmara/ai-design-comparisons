/* Schnitt & Raum — client-side behaviour */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const eur = (n) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
  };
  const refCode = (prefix) => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "";
    const buf = new Uint32Array(5);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(buf) : buf.forEach((_, i) => (buf[i] = Math.random() * 1e9));
    buf.forEach((n) => (s += chars[n % chars.length]));
    return `${prefix}-${s}`;
  };

  /* ---------------- Mobile nav ---------------- */
  const toggle = $("#menuToggle");
  const nav = $("#nav");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // active section highlight
  const sections = ["chain", "estimator", "archive", "listening", "visit"].map((id) => document.getElementById(id));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        $$("a", nav).forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && io.observe(s));

  // Hero pitch readout: wanders like a variable-pitch computer
  const pitchEl = $("#pitchReadout");
  if (pitchEl && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let p = 248;
    setInterval(() => {
      p = Math.max(180, Math.min(360, p + Math.round((Math.random() - 0.5) * 24)));
      pitchEl.textContent = `${p} lpi`;
    }, 900);
  }

  /* ---------------- Signal chain ---------------- */
  const CHAIN = [
    {
      id: "source", name: "Your master", role: "Tape or 24/96 file",
      kicker: "Stage 01 · Source",
      title: "What you bring in",
      text: "We prefer half-inch tape, but most work arrives as high-resolution files. Files are played from a dedicated transport through a Lavry Gold converter, clocked internally, straight into the console — no DSP, no limiting on the way.",
      quote: "Send it un-limited. We would rather have 6 dB of headroom than one squashed transient.",
      specs: [["Tape", "½″ 2-track, 15 IPS, NAB, 320 nWb/m"], ["Files", "24-bit / 96 kHz WAV, one per side"], ["D/A", "Lavry Gold AD/DA 924, internal clock"], ["Playback", "Fanless transport, no OS-level processing"]],
    },
    {
      id: "a80", name: "Studer A80 RC", role: "½″ master tape deck",
      kicker: "Stage 02 · Tape",
      title: "Studer A80 RC, half-inch",
      text: "A 1978 Studer A80 RC rebuilt in 2019 with a second, advance playback head. The preview signal feeds the lathe's pitch computer half a revolution early, so the groove spacing opens up before a loud passage arrives — not after.",
      quote: "The advance head is why a quiet string intro and a kick drum can share one side.",
      specs: [["Speeds", "15 / 30 IPS"], ["EQ", "NAB & CCIR, switchable"], ["Heads", "Flux Magnetics, 2-track ½″, preview + program"], ["Electronics", "Recapped 2019, Studer 1.820 cards"], ["Wow & flutter", "≤ 0.03 % (DIN 45507)"], ["Also used for", "Analog tape mastering pass (add-on)"]],
    },
    {
      id: "console", name: "Hof-Pult", role: "Custom passive console",
      kicker: "Stage 03 · Transfer console",
      title: "The Hof-Pult transfer console",
      text: "Built in-house in 2014 around passive LC equalisers and stepped attenuators, with make-up gain from transformer-coupled discrete amplifiers. Every control is a detented switch, so a recall is exact — down to the half decibel.",
      quote: "No compressor lives in this console. If a record needs one, we patch it in and write down why.",
      specs: [["EQ", "Passive LC, 6 bands, 0.5 dB steps"], ["Gain", "41-step Shallco attenuators"], ["Transformers", "Sowter 3575 in/out"], ["Elliptical filter", "Mono below 40–300 Hz, stepped"], ["M/S", "Matrix with independent side EQ"], ["Noise", "−96 dBu, 22 Hz – 22 kHz"]],
    },
    {
      id: "horns", name: "Horn monitoring", role: "Two-way, SET-driven",
      kicker: "Stage 04 · Monitoring",
      title: "Custom horn monitors",
      text: "Front-loaded bass horns with 15″ paper-cone woofers, crossed at 450 Hz to 2″ compression drivers on oak tractrix horns. Driven by single-ended 300B amplifiers at 8 watts. They are brutally honest about sibilance — which is exactly what a cutting room needs.",
      quote: "If it's harsh on the horns, it will distort on the inner grooves. We fix it here first.",
      specs: [["Low", "15″ field-coil woofer, front-loaded horn"], ["High", "2″ compression driver, tractrix horn, oak"], ["Crossover", "Passive, 450 Hz, 12 dB/oct"], ["Amplification", "Single-ended 300B, 8 W per channel"], ["Sensitivity", "104 dB / 1 W / 1 m"], ["Response", "32 Hz – 18 kHz ±3 dB in room"]],
    },
    {
      id: "sx74", name: "Neumann SX-74", role: "Cutterhead + SAL 74",
      kicker: "Stage 05 · Cutterhead",
      title: "Neumann SX-74 cutterhead",
      text: "The SX-74 turns current into motion: a heated sapphire stylus, helium-cooled coils, and a drive rack of SAL 74 amplifiers. We keep two heads — one for lacquer, one rebuilt for polycarbonate dubplates — and log every hour of stylus time.",
      quote: "The stylus is warmed to burnish the groove walls. Too cold, you hear hiss. Too hot, you lose the top.",
      specs: [["Drive", "Neumann SAL 74 B, 2 × 600 W"], ["Cooling", "Helium, regulated flow"], ["Stylus", "Sapphire, heated, 0.35–0.48 A"], ["HF limiter", "TS 66 acceleration limiter, adjustable"], ["Max level", "+7 dB at 1 kHz on 45 RPM outer diameter"], ["Heads in service", "2 (lacquer / polycarbonate)"]],
    },
    {
      id: "vms70", name: "Neumann VMS-70", role: "Lathe, 1974",
      kicker: "Stage 06 · Lathe",
      title: "Neumann VMS-70 lathe",
      text: "A 1974 VMS-70 with variable pitch and depth computer, suction turntable and a Zeiss microscope for inspecting the groove. It arrived from a broadcaster in Hamburg in 2011 and has cut every record we've made.",
      quote: "Most of the job happens on the microscope. You look at the walls of every loud passage.",
      specs: [["Year", "1974, ex-NDR Hamburg"], ["Pitch", "Variable, 80–600 lines per inch"], ["Depth", "Variable, 25–110 µm, automatic"], ["Turntable", "Suction, 33⅓ / 45 RPM, quartz-locked"], ["Optics", "Zeiss microscope, 60–120×"], ["Media", "Apollo lacquer · polycarbonate dubplates"]],
    },
  ];

  const chainTabs = $("#chainTabs");
  const chainDetail = $("#chainDetail");
  chainTabs.innerHTML = CHAIN.map((c, i) => `
    <button class="stage" role="tab" id="tab-${c.id}" aria-controls="chainDetail" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">
      <span class="stage-idx">0${i + 1}</span>
      <span class="stage-node" aria-hidden="true"></span>
      <span class="stage-name">${esc(c.name)}</span>
      <span class="stage-role">${esc(c.role)}</span>
    </button>`).join("");

  const renderStage = (i) => {
    const c = CHAIN[i];
    $$(".stage", chainTabs).forEach((b, j) => {
      b.setAttribute("aria-selected", String(j === i));
      b.tabIndex = j === i ? 0 : -1;
    });
    chainDetail.setAttribute("aria-labelledby", `tab-${c.id}`);
    chainDetail.innerHTML = `
      <div class="cd-anim">
        <p class="cd-kicker">${esc(c.kicker)}</p>
        <h3 class="cd-title">${esc(c.title)}</h3>
        <p class="cd-text">${esc(c.text)}</p>
        <p class="cd-quote">“${esc(c.quote)}”</p>
      </div>
      <table class="spec-table cd-anim"><tbody>
        ${c.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
      </tbody></table>`;
  };
  chainTabs.addEventListener("click", (e) => {
    const b = e.target.closest(".stage");
    if (b) renderStage(+b.dataset.i);
  });
  chainTabs.addEventListener("keydown", (e) => {
    const cur = $$(".stage", chainTabs).findIndex((b) => b.getAttribute("aria-selected") === "true");
    let n = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (cur + 1) % CHAIN.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (cur - 1 + CHAIN.length) % CHAIN.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = CHAIN.length - 1;
    if (n !== null) { e.preventDefault(); renderStage(n); $$(".stage", chainTabs)[n].focus(); }
  });
  renderStage(0);

  /* ---------------- Cut estimator ---------------- */
  // Runtime per side in seconds: [recommended, absolute]
  const RUNTIME = {
    "7":  { "33": [6 * 60, 7 * 60 + 30], "45": [4 * 60 + 30, 5 * 60 + 30] },
    "10": { "33": [14 * 60, 16 * 60],     "45": [10 * 60, 12 * 60] },
    "12": { "33": [20 * 60, 24 * 60],     "45": [14 * 60, 16 * 60] },
  };
  const PRICE = {
    dubplate: { "7": 38, "10": 58, "12": 72 },        // per plate
    lacquer:  { "7": 170, "10": 230, "12": 280 },     // per A/B set
    setup:    { dubplate: 40, lacquer: 60 },
    tapeSide: { "7": 90, "10": 110, "12": 130 },      // per side
    lacquerRef: 65,                                    // reference acetate
    courier: 35,                                       // lacquer to plant
  };
  const VAT = 0.19;
  const SPEED_LABEL = { "33": "33⅓", "45": "45" };

  const form = $("#estForm");
  const qty = $("#qty");
  const qtyRange = $("#qtyRange");
  const qtyField = $("#qtyField");
  const rtMin = $("#rtMin");
  const rtSec = $("#rtSec");

  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
  const addWorkingDays = (date, days) => {
    const d = new Date(date);
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      const wd = d.getDay();
      if (wd !== 0 && wd !== 6) added++;
    }
    return d;
  };
  const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

  const readState = () => {
    const fd = new FormData(form);
    let q = parseInt(qty.value, 10);
    if (!Number.isFinite(q)) q = 1;
    q = Math.max(1, Math.min(50, q));
    return {
      format: fd.get("format"),
      speed: fd.get("speed"),
      medium: fd.get("medium"),
      qty: q,
      tape: $("#addTape").checked,
      test: $("#addTest").checked,
    };
  };

  let lastTotal = null;
  const computeEstimate = (s) => {
    const lines = [];
    const isDub = s.medium === "dubplate";
    if (isDub) {
      const unit = PRICE.dubplate[s.format];
      lines.push({ label: `${s.format}″ polycarbonate dubplate`, note: `${s.qty} × ${eur(unit)}`, amount: unit * s.qty });
      const disc = s.qty >= 25 ? 0.15 : s.qty >= 10 ? 0.08 : 0;
      if (disc) lines.push({ label: `Run discount ${Math.round(disc * 100)} %`, note: "on plates", amount: -unit * s.qty * disc, neg: true });
      lines.push({ label: "Job setup & level matching", amount: PRICE.setup.dubplate });
    } else {
      lines.push({ label: `${s.format}″ lacquer master set`, note: "Side A + B, Apollo lacquers", amount: PRICE.lacquer[s.format] });
      lines.push({ label: "Cutting setup & EQ pass", amount: PRICE.setup.lacquer });
      lines.push({ label: "Packing & courier to pressing plant", note: "EU, insured, overnight", amount: PRICE.courier });
    }
    if (s.tape) lines.push({ label: "Analog ½″ tape mastering", note: `2 sides × ${eur(PRICE.tapeSide[s.format])}`, amount: PRICE.tapeSide[s.format] * 2 });
    if (s.test) {
      const ref = isDub ? PRICE.dubplate[s.format] : PRICE.lacquerRef;
      lines.push({ label: isDub ? "Test cut — reference dubplate" : "Test cut — reference acetate", note: "posted for approval", amount: ref });
    }
    const net = lines.reduce((a, l) => a + l.amount, 0);
    const vat = net * VAT;

    // turnaround, working days
    let lo, hi;
    if (isDub) { lo = 3 + Math.ceil(s.qty / 10); hi = lo + 2; } else { lo = 6; hi = 8; }
    if (s.tape) { lo += 2; hi += 3; }
    if (s.test) { lo += 4; hi += 6; }   // includes postal round trip + your approval
    return { lines, net, vat, total: net + vat, lo, hi };
  };

  const updateEstimator = () => {
    const s = readState();
    const isDub = s.medium === "dubplate";
    qtyField.classList.toggle("is-disabled", !isDub);
    qtyField.setAttribute("aria-disabled", String(!isDub));
    [qty, qtyRange, ...$$(".qty-btn")].forEach((el) => (el.disabled = !isDub));
    $("#qtyHint").textContent = isDub
      ? "10+ copies: 8 % off plates · 25+ copies: 15 % off plates"
      : "Lacquer masters are cut as one A/B set and go straight to your pressing plant.";

    $("#tapePrice").textContent = `${eur(PRICE.tapeSide[s.format]).replace(",00", "")} / side`;
    $("#testPrice").textContent = eur(isDub ? PRICE.dubplate[s.format] : PRICE.lacquerRef).replace(",00", "");
    $("#testDesc").textContent = isDub
      ? "One reference plate posted to you before the run is cut."
      : "A reference acetate cut with the same settings, for your approval before the masters.";

    // runtime
    const [rec, max] = RUNTIME[s.format][s.speed];
    $("#rtRec").textContent = fmtTime(rec);
    $("#rtMax").textContent = fmtTime(max);
    const circ = 2 * Math.PI * 42;
    const frac = rec / RUNTIME["12"]["33"][1];
    $("#dialFill").setAttribute("stroke-dasharray", `${(frac * circ).toFixed(1)} ${circ.toFixed(1)}`);
    $("#ticketCode").textContent = `${s.format}″ · ${SPEED_LABEL[s.speed]} · ${isDub ? `DUB ×${s.qty}` : "LACQUER"}`;

    // fit check
    const fit = $("#fitMsg");
    const m = parseInt(rtMin.value, 10), sec = parseInt(rtSec.value, 10);
    if (Number.isFinite(m) || Number.isFinite(sec)) {
      const t = (Number.isFinite(m) ? m : 0) * 60 + (Number.isFinite(sec) ? Math.min(59, sec) : 0);
      fit.hidden = false;
      fit.className = "fit";
      if (t === 0) { fit.hidden = true; }
      else if (t <= rec) fit.textContent = `${fmtTime(t)} fits comfortably — full level and bass on this format.`;
      else if (t <= max) { fit.classList.add("warn"); fit.textContent = `${fmtTime(t)} fits, but we'll cut ${t > (rec + max) / 2 ? "2–3" : "1–2"} dB quieter and narrow the low end.${s.speed === "45" ? " Consider 33⅓." : ""}`; }
      else {
        fit.classList.add("bad");
        const alt = Object.entries(RUNTIME).flatMap(([f, sp]) => Object.entries(sp).map(([v, [r]]) => ({ f, v, r }))).filter((o) => o.r >= t).sort((a, b) => a.r - b.r)[0];
        fit.textContent = `${fmtTime(t)} is over the ${fmtTime(max)} limit for ${s.format}″ at ${SPEED_LABEL[s.speed]}. ${alt ? `Try ${alt.f}″ at ${SPEED_LABEL[alt.v]} RPM, or split across sides.` : "Split the programme across more sides."}`;
      }
    } else fit.hidden = true;

    // money
    const est = computeEstimate(s);
    $("#lines").innerHTML = est.lines.map((l) => `
      <tr><th scope="row">${esc(l.label)}${l.note ? `<small>${esc(l.note)}</small>` : ""}</th>
      <td class="${l.neg ? "neg" : ""}">${l.neg ? "−" : ""}${eur(Math.abs(l.amount))}</td></tr>`).join("");
    $("#net").textContent = eur(est.net);
    $("#vat").textContent = eur(est.vat);
    const totalEl = $("#total");
    totalEl.textContent = eur(est.total);
    if (lastTotal !== null && lastTotal !== est.total) {
      totalEl.classList.remove("flash"); void totalEl.offsetWidth; totalEl.classList.add("flash");
    }
    lastTotal = est.total;

    $("#turnDays").textContent = `${est.lo}–${est.hi} working days`;
    $("#turnDate").textContent = fmtDate(addWorkingDays(new Date(), est.hi));
    return { s, est };
  };

  const setQty = (v) => {
    const n = Math.max(1, Math.min(50, parseInt(v, 10) || 1));
    qty.value = n; qtyRange.value = n;
    updateEstimator();
  };
  form.addEventListener("change", updateEstimator);
  form.addEventListener("submit", (e) => e.preventDefault());
  qty.addEventListener("input", () => { if (qty.value !== "") { qtyRange.value = Math.max(1, Math.min(50, +qty.value)); updateEstimator(); } });
  qty.addEventListener("blur", () => setQty(qty.value));
  qtyRange.addEventListener("input", () => setQty(qtyRange.value));
  $$(".qty-btn").forEach((b) => b.addEventListener("click", () => setQty((parseInt(qty.value, 10) || 1) + +b.dataset.step)));
  [rtMin, rtSec].forEach((el) => el.addEventListener("input", updateEstimator));
  updateEstimator();

  // inquiry flow
  const ticketInner = $(".ticket-inner");
  const inquiry = $("#inquiry");
  const inqForm = $("#inqForm");
  const inqConfirm = $("#inqConfirm");
  const inqError = $("#inqError");

  $("#openInquiry").addEventListener("click", () => {
    ticketInner.hidden = true;
    inquiry.hidden = false;
    inqForm.hidden = false;
    inqConfirm.hidden = true;
    inquiry.scrollIntoView({ behavior: "smooth", block: "nearest" });
    $("input[name=name]", inqForm).focus({ preventScroll: true });
  });
  $("#cancelInquiry").addEventListener("click", () => {
    inquiry.hidden = true; ticketInner.hidden = false; $("#openInquiry").focus();
  });
  $("#newInquiry").addEventListener("click", () => {
    inqForm.reset();
    inquiry.hidden = true; ticketInner.hidden = false; $("#openInquiry").focus();
  });
  inqForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("input[name=name]", inqForm);
    const email = $("input[name=email]", inqForm);
    const errs = [];
    [name, email].forEach((el) => el.removeAttribute("aria-invalid"));
    if (!name.value.trim()) { errs.push("your name"); name.setAttribute("aria-invalid", "true"); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { errs.push("a valid email"); email.setAttribute("aria-invalid", "true"); }
    if (errs.length) {
      inqError.hidden = false;
      inqError.textContent = `Please add ${errs.join(" and ")}.`;
      $("[aria-invalid=true]", inqForm).focus();
      return;
    }
    inqError.hidden = true;
    const { s, est } = updateEstimator();
    const ref = refCode(`SR-${new Date().getFullYear().toString().slice(2)}${s.format}${s.medium === "dubplate" ? "D" : "L"}`);
    $("#inqRef").textContent = ref;
    const first = name.value.trim().split(/\s+/)[0];
    $("#inqConfirmText").textContent =
      `Thank you, ${first}. Your ${s.format}″ ${s.medium === "dubplate" ? `dubplate run (${s.qty} ${s.qty === 1 ? "copy" : "copies"})` : "lacquer master"} at ${SPEED_LABEL[s.speed]} RPM, estimated at ${eur(est.total)}, is in the queue. We'll write to ${email.value.trim()} within two working days with a cutting date. Quote the reference above when you send your master.`;
    const log = store.get("sr-inquiries", []);
    log.push({ ref, at: new Date().toISOString(), ...s, total: est.total });
    store.set("sr-inquiries", log);
    inqForm.hidden = true;
    inqConfirm.hidden = false;
    inqConfirm.focus();
  });

  /* ---------------- Archive ---------------- */
  const RELEASES = [
    {
      id: "eg021", cat: "EGT 021", title: "Verlauf / Nachlauf", artist: "Kessel Drift", label: "Eisengrau Tonträger",
      genre: "Dub Techno", format: "12", speed: "45", medium: "Lacquer master", year: 2026, pressing: "300 × 180 g black, Optimal Media",
      art: { type: "rings", bg: "#2d3a3a", fg: "#9fb9b3", accent: "#e6ded1" },
      pitch: "Variable, 190–310 lpi; widened 40 % under each kick-led breakdown",
      deess: "None on hats; elliptical filter mono below 120 Hz to tame the sub swing",
      temp: "Stylus 0.44 A · lacquer 21.5 °C · cut late evening for stable mains",
      note: "Ten minutes a side at 45 so the chords keep their air. The delay tails sit very wide — we folded the lowest octave to mono so the stylus wouldn't lift on playback.",
      engineer: "J. Tauber",
      sides: { A: [["Verlauf", "9:48"]], B: [["Nachlauf", "10:12"]] },
    },
    {
      id: "ks007", cat: "KSM 007", title: "Seven Studies for Prepared Harmonium", artist: "Ilse Marquardt", label: "Kammer & Saal",
      genre: "Contemporary Classical", format: "12", speed: "33", medium: "Lacquer master", year: 2026, pressing: "500 × 180 g, Pallas",
      art: { type: "grid", bg: "#e9e2d3", fg: "#26221d", accent: "#b23a1f" },
      pitch: "Variable, 220–420 lpi; tight on the near-silent studies, open on No. 6",
      deess: "None. Mechanical key noise left intact at the artist's request",
      temp: "Stylus 0.40 A · lacquer 21.0 °C · two lacquers rejected for surface noise",
      note: "Huge dynamic range: the quietest passages sit 52 dB below the peaks. We cut from the half-inch with no compression and chose lacquers by ear for the lowest surface hiss.",
      engineer: "M. Hennig",
      sides: { A: [["Study I — Bellows", "4:21"], ["Study II — Wire", "5:02"], ["Study III — Felt", "3:48"], ["Study IV — Breath", "5:40"]], B: [["Study V — Paper", "4:55"], ["Study VI — Iron", "7:30"], ["Study VII — Rest", "6:12"]] },
    },
    {
      id: "ww003", cat: "WWD 003", title: "Sirene am Kanal", artist: "Die Weißen Wände", label: "Spinnerei Schallplatten",
      genre: "Post-Punk", format: "7", speed: "45", medium: "Lacquer master", year: 2026, pressing: "400 × 70 g clear, Record Industry",
      art: { type: "stripes", bg: "#d9d1c3", fg: "#16130f", accent: "#c2411f" },
      pitch: "Fixed-high 280 lpi; short sides allow generous spacing",
      deess: "Dynamic HF limiting at 6.8 kHz on the vocal, −2 dB on peaks only",
      temp: "Stylus 0.46 A · lacquer 22.0 °C",
      note: "Loud, bright and short — exactly what 7″ at 45 loves. The vocal is screamed into a broken SM58; we caught the sibilance before the TS 66 limiter had to, so the cymbals stay open.",
      engineer: "J. Tauber",
      sides: { A: [["Sirene am Kanal", "3:14"]], B: [["Kohlehof", "2:58"]] },
    },
    {
      id: "lw002", cat: "AUR 012", title: "Lichtwerk II", artist: "Ondřej Halas", label: "Auenwald",
      genre: "Ambient / Electroacoustic", format: "10", speed: "33", medium: "Polycarbonate dubplate", year: 2026, pressing: "Edition of 40 dubplates, hand-numbered",
      art: { type: "offset", bg: "#1d2026", fg: "#d9c9a6", accent: "#5f6b7a" },
      pitch: "Variable, 160–260 lpi; deliberate run-in silence of 22 seconds",
      deess: "Light, 9.5 kHz, on the shortwave bursts only",
      temp: "Polycarbonate head · stylus 0.38 A · plate 23 °C",
      note: "Forty identical dubplates cut one by one in a single weekend. Shortwave recordings from the Leipzig fair tower, with extreme stereo width — we checked each plate on the microscope for groove-wall breakthrough.",
      engineer: "M. Hennig",
      sides: { A: [["Messeturm, 03:11", "13:02"]], B: [["Elsterflutbett", "12:40"]] },
    },
    {
      id: "tg003", cat: "PGS 003", title: "Plagwitz Sessions Vol. 3", artist: "Trio Grünau", label: "Hof 14 Records",
      genre: "Jazz", format: "12", speed: "45", medium: "Direct-to-disc lacquer", year: 2025, pressing: "250 × 180 g, gatefold",
      art: { type: "split", bg: "#c2411f", fg: "#efe8dc", accent: "#16130f" },
      pitch: "Variable, 200–300 lpi; cut live, no edits",
      deess: "None. Ride cymbal tamed with mic placement, not EQ",
      temp: "Stylus 0.43 A · lacquer 21.5 °C · three takes per side",
      note: "Recorded direct-to-disc in the listening room: the trio played into two ribbon mics and the lathe, with no tape in between. Side B is take three. The double bass sits dead centre.",
      engineer: "J. Tauber & M. Hennig",
      sides: { A: [["Felsenkeller", "6:40"], ["Nonnenmühlgraben", "7:05"]], B: [["Hof 14 Blues", "8:22"], ["Ende der Linie", "5:30"]] },
    },
    {
      id: "rw010", cat: "RWK 010", title: "Tiefgarage Dub", artist: "Rauschwerk", label: "Rauschwerk",
      genre: "Dub Techno", format: "10", speed: "45", medium: "Polycarbonate dubplate", year: 2026, pressing: "12 dubplates for sound-system use",
      art: { type: "bars", bg: "#16130f", fg: "#b08a4a", accent: "#c2411f" },
      pitch: "Variable, 140–220 lpi; deep cut for heavy cartridges",
      deess: "None; HF shelf −1 dB above 12 kHz for plate longevity",
      temp: "Polycarbonate head · stylus 0.40 A · cut hot, +3 dB over our reference",
      note: "Cut for a car-park sound system with very heavy tonearms. We increased groove depth so the plates survive months of play and kept the sub mono below 150 Hz.",
      engineer: "M. Hennig",
      sides: { A: [["Ebene −2", "7:44"]], B: [["Ebene −2 (Dub)", "8:10"]] },
    },
    {
      id: "kb004", cat: "KTB 004", title: "Fernmeldeamt", artist: "Kontaktbogen", label: "Spinnerei Schallplatten",
      genre: "Post-Punk", format: "12", speed: "45", medium: "Lacquer master", year: 2025, pressing: "500 × 140 g black",
      art: { type: "dots", bg: "#efe8dc", fg: "#16130f", accent: "#c2411f" },
      pitch: "Variable, 220–340 lpi; 13 minutes a side at 45",
      deess: "6.2 kHz on vocals, side B tracks 3 & 4, −1.5 dB",
      temp: "Stylus 0.45 A · lacquer 21.5 °C",
      note: "The band wanted 45 for the drums. At 13 minutes a side we were right at the edge, so we reduced level by 1.5 dB on the inner tracks rather than compress the snare.",
      engineer: "J. Tauber",
      sides: { A: [["Vermittlung", "3:22"], ["Leitung belegt", "3:40"], ["Rückruf", "2:55"], ["Amt", "3:10"]], B: [["Störung", "3:30"], ["Kein Anschluss", "3:15"], ["Telegramm", "2:48"], ["Fernmeldeamt", "3:44"]] },
    },
    {
      id: "mo001", cat: "HOF 019", title: "Auwald, After Rain", artist: "Mira Okonkwo Quartet", label: "Hof 14 Records",
      genre: "Jazz", format: "12", speed: "33", medium: "Lacquer master", year: 2026, pressing: "300 × 180 g, tip-on sleeve",
      art: { type: "wave", bg: "#3c4a37", fg: "#e6ded1", accent: "#b08a4a" },
      pitch: "Variable, 200–360 lpi; 19:40 on side A",
      deess: "None. Tenor sax breathiness kept",
      temp: "Stylus 0.42 A · lacquer 21.5 °C",
      note: "Mastered from the half-inch through the Hof-Pult with a single 0.5 dB lift at 12 kHz. Side A runs long, so the inner-groove ballad was sequenced last on purpose — quiet music survives the inner diameter best.",
      engineer: "M. Hennig",
      sides: { A: [["Auwald", "7:12"], ["Pleiße", "5:58"], ["After Rain", "6:30"]], B: [["Connewitz Cross", "8:04"], ["Lindenau", "6:12"], ["Elster Lullaby", "4:40"]] },
    },
  ];

  const sleeveSVG = (r, size = 300) => {
    const { type, bg, fg, accent } = r.art;
    const S = 300;
    let g = "";
    switch (type) {
      case "rings":
        for (let i = 1; i <= 14; i++) g += `<circle cx="150" cy="150" r="${i * 10}" fill="none" stroke="${fg}" stroke-width="${i % 4 === 0 ? 2.4 : 0.8}" opacity="${1 - i * 0.05}"/>`;
        g += `<circle cx="150" cy="150" r="6" fill="${accent}"/>`;
        break;
      case "grid":
        for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) {
          const on = (x * 3 + y * 5) % 7 === 0;
          g += `<rect x="${36 + x * 34}" y="${36 + y * 34}" width="20" height="20" fill="${on ? accent : "none"}" stroke="${fg}" stroke-width="1"/>`;
        }
        break;
      case "stripes":
        for (let i = 0; i < 12; i++) g += `<rect x="0" y="${i * 25}" width="300" height="${i % 3 === 0 ? 12 : 4}" fill="${fg}"/>`;
        g += `<circle cx="210" cy="110" r="54" fill="${accent}"/>`;
        break;
      case "offset":
        g += `<circle cx="110" cy="180" r="92" fill="${accent}" opacity=".7"/><circle cx="180" cy="120" r="70" fill="none" stroke="${fg}" stroke-width="1.5"/>`;
        for (let i = 0; i < 40; i++) g += `<line x1="${40 + i * 5.5}" y1="262" x2="${40 + i * 5.5}" y2="${262 - (Math.sin(i * 0.7) + 1.2) * 12}" stroke="${fg}" stroke-width="1"/>`;
        break;
      case "split":
        g += `<rect x="0" y="150" width="300" height="150" fill="${accent}"/><circle cx="150" cy="150" r="80" fill="${fg}"/><rect x="0" y="150" width="300" height="150" fill="${accent}" opacity=".85"/>`;
        g += `<text x="24" y="276" font-family="IBM Plex Mono" font-size="14" fill="${fg}" letter-spacing="3">DIRECT TO DISC</text>`;
        break;
      case "bars":
        for (let i = 0; i < 18; i++) { const h = 30 + ((i * 37) % 160); g += `<rect x="${24 + i * 14.5}" y="${270 - h}" width="8" height="${h}" fill="${i === 11 ? accent : fg}"/>`; }
        break;
      case "dots":
        for (let x = 0; x < 12; x++) for (let y = 0; y < 12; y++) {
          const rr = 2 + ((x * y) % 5) * 1.6;
          g += `<circle cx="${22 + x * 23.3}" cy="${22 + y * 23.3}" r="${rr}" fill="${(x + y) % 11 === 0 ? accent : fg}"/>`;
        }
        break;
      case "wave":
        for (let i = 0; i < 16; i++) {
          let d = `M0 ${40 + i * 15}`;
          for (let x = 0; x <= 300; x += 20) d += ` L${x} ${40 + i * 15 + Math.sin(x / 40 + i * 0.5) * 8}`;
          g += `<path d="${d}" fill="none" stroke="${i === 9 ? accent : fg}" stroke-width="${i === 9 ? 3 : 1}" opacity="${i === 9 ? 1 : 0.7}"/>`;
        }
        break;
    }
    const txt = type === "grid" || type === "dots" ? fg : fg;
    return `<svg class="sleeve" viewBox="0 0 ${S} ${S}" width="${size}" height="${size}" role="img" aria-label="Sleeve art for ${esc(r.title)} by ${esc(r.artist)}">
      <rect width="300" height="300" fill="${bg}"/>${g}
      <text x="16" y="24" font-family="IBM Plex Mono" font-size="10" letter-spacing="1.5" fill="${txt}" opacity=".8">${esc(r.cat)}</text>
    </svg>`;
  };

  const relList = $("#releases");
  relList.innerHTML = RELEASES.map((r) => `
    <li class="release" data-genre="${esc(r.genre)}" data-format="${r.format}">
      <button type="button" data-id="${r.id}" aria-haspopup="dialog">
        <div class="sleeve-wrap"><span class="vinyl-peek" style="--peek:${r.art.accent}"></span>${sleeveSVG(r)}</div>
        <div class="rel-meta"><span>${esc(r.cat)}</span><span>${r.format}″ · ${SPEED_LABEL[r.speed]} · ${esc(r.genre)}</span></div>
        <p class="rel-title">${esc(r.title)}</p>
        <p class="rel-artist">${esc(r.artist)}</p>
      </button>
    </li>`).join("") + `<li class="empty" id="emptyState" hidden>Nothing cut in that combination yet. <button type="button" class="chip" id="resetFilters">Clear filters</button></li>`;

  const filters = { genre: "all", format: "all" };
  const applyFilters = () => {
    let n = 0;
    $$(".release", relList).forEach((li) => {
      const ok = (filters.genre === "all" || li.dataset.genre === filters.genre) && (filters.format === "all" || li.dataset.format === filters.format);
      li.classList.toggle("is-hidden", !ok);
      if (ok) n++;
    });
    $("#emptyState").hidden = n !== 0;
    $("#resultCount").textContent = `${n} of ${RELEASES.length} releases`;
  };
  $$(".filter-group").forEach((grp) => {
    grp.addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      filters[grp.dataset.filter] = b.dataset.value;
      $$(".chip", grp).forEach((c) => { const on = c === b; c.classList.toggle("is-on", on); c.setAttribute("aria-pressed", String(on)); });
      applyFilters();
    });
  });
  relList.addEventListener("click", (e) => {
    if (e.target.id === "resetFilters") {
      $$(".filter-group").forEach((grp) => grp.querySelector('[data-value="all"]').click());
      return;
    }
    const b = e.target.closest("button[data-id]");
    if (b) openRelease(b.dataset.id, b);
  });
  applyFilters();

  // drawer
  const drawer = $("#drawer");
  let drawerReturn = null;
  const sideTime = (tracks) => {
    const s = tracks.reduce((a, [, t]) => { const [m, ss] = t.split(":").map(Number); return a + m * 60 + ss; }, 0);
    return fmtTime(s);
  };
  const openRelease = (id, trigger) => {
    const r = RELEASES.find((x) => x.id === id);
    if (!r) return;
    drawerReturn = trigger;
    $("#drawerBody").innerHTML = `
      <div class="drawer-top"><span>Cutting log · ${esc(r.cat)}</span><button class="icon-btn" type="button" id="closeDrawer" aria-label="Close release details">×</button></div>
      <div class="dr-hero">
        ${sleeveSVG(r, 180)}
        <div>
          <h2 id="drawerTitle">${esc(r.title)}</h2>
          <p class="rel-artist">${esc(r.artist)} · ${esc(r.label)}, ${r.year}</p>
          <div class="dr-tags">
            <span class="tag tag-lacquer">${r.format}″ · ${SPEED_LABEL[r.speed]} RPM</span>
            <span class="tag">${esc(r.genre)}</span>
            <span class="tag">${esc(r.medium)}</span>
          </div>
        </div>
      </div>
      <div class="dr-section">
        <h3>Engineer's note</h3>
        <p class="eng-note">“${esc(r.note)}”</p>
        <p class="eng-sign">— ${esc(r.engineer)}, cutting engineer</p>
      </div>
      <div class="dr-section">
        <h3>Cutting specs</h3>
        <table class="spec-table"><tbody>
          <tr><th scope="row">Catalogue no.</th><td>${esc(r.cat)}</td></tr>
          <tr><th scope="row">Groove pitch</th><td>${esc(r.pitch)}</td></tr>
          <tr><th scope="row">HF / de-essing</th><td>${esc(r.deess)}</td></tr>
          <tr><th scope="row">Lacquer &amp; temp.</th><td>${esc(r.temp)}</td></tr>
          <tr><th scope="row">Side times</th><td>A ${sideTime(r.sides.A)} · B ${sideTime(r.sides.B)}</td></tr>
          <tr><th scope="row">Edition</th><td>${esc(r.pressing)}</td></tr>
        </tbody></table>
      </div>
      <div class="dr-section">
        <h3>Tracklist</h3>
        <div class="sides">
          ${["A", "B"].map((side) => `
            <div class="side">
              <h4>Side ${side} <span>${sideTime(r.sides[side])}</span></h4>
              <ol>${r.sides[side].map(([t, d], i) => `<li data-pos="${side}${i + 1}"><span>${esc(t)}</span><span>${d}</span></li>`).join("")}</ol>
            </div>`).join("")}
        </div>
      </div>`;
    drawer.showModal();
    document.body.style.overflow = "hidden";
    $("#closeDrawer").addEventListener("click", () => drawer.close());
  };
  drawer.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (drawerReturn) drawerReturn.focus();
  });
  drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });

  /* ---------------- Listening room ---------------- */
  const NIGHTS = [
    { id: "n1", date: "2026-12-12", album: "Laughing Stock", artist: "Talk Talk", year: 1991, host: "Ilse Marquardt", hostNote: "composer", doors: "19:30", start: "20:00", seats: 24, taken: 17 },
    { id: "n2", date: "2026-12-19", album: "Journey in Satchidananda", artist: "Alice Coltrane", year: 1971, host: "Mira Okonkwo", hostNote: "saxophonist", doors: "19:30", start: "20:00", seats: 24, taken: 21 },
    { id: "n3", date: "2027-01-09", album: "Tabula Rasa", artist: "Arvo Pärt", year: 1984, host: "M. Hennig", hostNote: "studio", doors: "19:30", start: "20:00", seats: 24, taken: 8 },
    { id: "n4", date: "2027-01-15", album: "BCD", artist: "Basic Channel", year: 1995, host: "Kessel Drift", hostNote: "selector", doors: "21:00", start: "21:30", seats: 24, taken: 24 },
  ];
  const saved = store.get("sr-reservations", {});   // { nightId: [{ref, n, name}] }
  const mine = (id) => (saved[id] || []).reduce((a, r) => a + r.n, 0);
  const available = (n) => Math.max(0, n.seats - n.taken - mine(n.id));

  const dayFmt = (iso) => {
    const d = new Date(`${iso}T12:00:00`);
    return {
      d: d.getDate(),
      m: `${d.toLocaleDateString("en-GB", { weekday: "short" })} · ${d.toLocaleDateString("en-GB", { month: "short" })}`,
      long: d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
      short: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
    };
  };

  const nightsEl = $("#nights");
  const renderNights = () => {
    nightsEl.innerHTML = NIGHTS.map((n) => {
      const left = available(n);
      const my = mine(n.id);
      const f = dayFmt(n.date);
      const seats = Array.from({ length: n.seats }, (_, i) => {
        const cls = i < n.taken ? "" : i < n.taken + my ? "mine" : "free";
        return `<span class="seat ${cls}"></span>`;
      }).join("");
      return `
      <li class="night" data-id="${n.id}">
        <p class="n-date"><span class="d">${f.d}</span><span class="m">${esc(f.m)}</span></p>
        <div>
          <p class="n-album">${esc(n.album)}<i>${esc(n.artist)}, ${n.year}</i></p>
          <p class="n-host">Selected &amp; introduced by <b>${esc(n.host)}</b> (${esc(n.hostNote)})</p>
        </div>
        <div class="n-times">
          <span>Doors <b>${n.doors}</b></span>
          <span>Needle drop <b>${n.start}</b></span>
          <div class="seats" role="img" aria-label="${left} of ${n.seats} seats available${my ? `, ${my} reserved by you` : ""}">${seats}</div>
        </div>
        <div class="n-cta">
          <span class="n-left ${left > 0 && left <= 4 ? "low" : ""}">${left === 0 ? "Fully booked · door list only" : `${left} of ${n.seats} seats left`}${my ? ` · you: ${my}` : ""}</span>
          <button type="button" class="btn ${left ? "btn-lacquer" : "btn-ghost"}" data-reserve="${n.id}" ${left ? "" : "disabled"}>${left ? "Reserve seats" : "Sold out"}</button>
        </div>
      </li>`;
    }).join("");
    const next = NIGHTS.find((n) => new Date(`${n.date}T23:59:00`) >= new Date()) || NIGHTS[0];
    const nn = $("#nextNight");
    if (nn) nn.textContent = `${dayFmt(next.date).short} — ${next.album}`;
  };
  renderNights();

  const modal = $("#seatModal");
  const seatBody = $("#seatBody");
  let modalReturn = null;
  const openSeatModal = (id, trigger) => {
    const n = NIGHTS.find((x) => x.id === id);
    const left = available(n);
    if (!left) return;
    modalReturn = trigger;
    const f = dayFmt(n.date);
    seatBody.innerHTML = `
      <h2 id="seatTitle">${esc(n.album)}</h2>
      <p class="m-sub">${esc(n.artist)} · ${esc(f.long)} · doors ${n.doors}, needle ${n.start}</p>
      <form class="seat-form" id="seatForm" novalidate>
        <label>Name on the list<input type="text" name="name" autocomplete="name" required></label>
        <label>Email for the confirmation<input type="email" name="email" autocomplete="email" required></label>
        <fieldset style="border:0;padding:0;margin:0 0 20px">
          <legend class="t-label" style="margin-bottom:8px">Seats (max 4 · ${left} left)</legend>
          <div class="seat-count">
            ${[1, 2, 3, 4].map((k) => `<label><input type="radio" name="n" value="${k}" ${k === 1 ? "checked" : ""} ${k > left ? "disabled" : ""}><span>${k}</span></label>`).join("")}
          </div>
        </fieldset>
        <p class="t-fine" style="margin:0 0 18px">€14 per seat, paid at the door. Seats not claimed by ${n.start} go to the door list.</p>
        <p class="form-error" id="seatError" role="alert" hidden></p>
        <div class="m-actions">
          <button type="button" class="btn btn-ghost-dark" id="seatCancel">Cancel</button>
          <button type="submit" class="btn btn-lacquer">Confirm reservation</button>
        </div>
      </form>`;
    modal.showModal();
    $("input[name=name]", seatBody).focus();
    $("#seatCancel").addEventListener("click", () => modal.close());
    $("#seatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const fm = e.currentTarget;
      const name = $("input[name=name]", fm), email = $("input[name=email]", fm);
      const errs = [];
      [name, email].forEach((el) => el.removeAttribute("aria-invalid"));
      if (!name.value.trim()) { errs.push("a name"); name.setAttribute("aria-invalid", "true"); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { errs.push("a valid email"); email.setAttribute("aria-invalid", "true"); }
      const k = +new FormData(fm).get("n");
      if (k > available(n)) errs.push(`no more than ${available(n)} seats`);
      const err = $("#seatError");
      if (errs.length) { err.hidden = false; err.textContent = `Please enter ${errs.join(" and ")}.`; ($("[aria-invalid=true]", fm) || name).focus(); return; }
      const ref = refCode(`H14-${n.date.slice(5).replace("-", "")}`);
      saved[n.id] = [...(saved[n.id] || []), { ref, n: k, name: name.value.trim() }];
      store.set("sr-reservations", saved);
      renderNights();
      seatBody.innerHTML = `
        <div class="m-confirm" tabindex="-1" id="seatConfirm">
          <p class="t-label">Reservation confirmed</p>
          <h2 id="seatTitle" style="margin-top:8px">${k} ${k === 1 ? "seat" : "seats"} for ${esc(n.album)}</h2>
          <p class="ref">${ref}</p>
          <p class="m-sub">${esc(f.long)}. Doors at ${n.doors}, the needle drops at ${n.start} sharp. Give your name or this reference at the gate. ${available(n)} seats remain.</p>
          <div class="m-actions" style="margin-top:24px"><button type="button" class="btn btn-lacquer" id="seatDone">Done</button></div>
        </div>`;
      $("#seatConfirm").focus();
      $("#seatDone").addEventListener("click", () => modal.close());
    });
  };
  nightsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-reserve]");
    if (b) openSeatModal(b.dataset.reserve, b);
  });
  modal.addEventListener("close", () => {
    const id = modalReturn && modalReturn.dataset.reserve;
    const again = id && $(`[data-reserve="${id}"]`, nightsEl);
    (again && !again.disabled ? again : $(`.night[data-id="${id}"] .n-album`) || document.body).focus?.();
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
})();
