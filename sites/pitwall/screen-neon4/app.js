(() => {
  'use strict';

  const PF = window.PitFeed;
  const TRACK = PF.track;
  const RACE = PF.race;
  const CAR_BY_ID = Object.fromEntries(RACE.cars.map(c => [c.id, c]));

  const OPT_TEMP = { soft: 84, medium: 91, hard: 98, wet: 62 };
  const TYRE_SHORT = { soft: 'S', medium: 'M', hard: 'H', wet: 'W' };
  const TYRE_COLOR = { soft: '#ef4444', medium: '#eab308', hard: '#e2e8f0', wet: '#3b82f6' };
  const MAJOR_CORNERS = new Set([
    'La Source', 'Eau Rouge', 'Les Combes', 'Bruxelles',
    'Pouhon', 'Fagnes', 'Blanchimont 1', 'Bus Stop'
  ]);

  // App state
  let focusedId = RACE.cars[0].id;
  let classFilter = 'all';
  let gapMode = 'leader'; // 'leader' | 'ahead'
  let feedFilter = 'focus'; // 'focus' | 'race' | 'all'
  let scrubbing = false;
  let latestState = null;

  // Dirty-check caches for 60fps smoothness
  let lastEventsKey = '';
  let lastLapChartKey = '';
  let lastForecastKey = '';
  let lastMarkerCount = -1;
  let rivalAheadId = null;
  let rivalBehindId = null;

  // DOM refs
  const $ = id => document.getElementById(id);
  const appEl = $('app');
  const flagPill = $('flag-pill');
  const flagText = $('flag-text');
  const raceElapsed = $('race-elapsed');
  const raceLeft = $('race-left');
  const spaHour = $('spa-hour');
  const topTemps = $('top-temps');
  const topRainTxt = $('top-rain-txt');
  const topWetBars = [$('top-wet-0'), $('top-wet-1'), $('top-wet-2')];

  const btnPlay = $('btn-play');
  const iconPlay = $('icon-play');
  const iconPause = $('icon-pause');
  const spdBtns = [...document.querySelectorAll('.spd-btn')];
  const scrubber = $('scrubber');
  const scrubberMarkers = $('scrubber-markers');
  scrubber.max = Math.floor(PF.duration);

  const timingList = $('timing-list');
  const gapModeBtn = $('gap-mode-btn');
  const trackCanvas = $('track-canvas');
  const trackCtx = trackCanvas.getContext('2d');
  const trackCornerNow = $('track-corner-now');
  const trackFlagBanner = $('track-flag-banner');
  $('track-credit').textContent = TRACK.credit || '';

  const lapCanvas = $('lap-chart');
  const lapCtx = lapCanvas.getContext('2d');

  // Mobile DOM refs
  const mobCarCls = $('mob-car-cls');
  const mobCarPos = $('mob-car-pos');
  const mobCarNum = $('mob-car-num');
  const mobCarName = $('mob-car-name');
  const mobCarTyre = $('mob-car-tyre');
  const mobCarFuel = $('mob-car-fuel');
  const mobSayText = $('mob-say-text');
  const mobDecStop = $('mob-dec-stop');
  const mobDecWet = $('mob-dec-wet');
  const mobDecFc = $('mob-dec-fc');

  // Pre-build 16 timing rows for zero-allocation updates
  const timingRows = [];
  for (let i = 0; i < RACE.cars.length; i++) {
    const row = document.createElement('div');
    row.className = 't-row';
    row.setAttribute('role', 'option');
    row.innerHTML =
      '<div class="t-pos-cell mono"><span class="t-pos-bar"></span><span class="t-pos"></span></div>' +
      '<div class="t-car-cell"><span class="t-num mono"></span><span class="t-code mono"></span><span class="t-name"></span></div>' +
      '<div class="t-gap mono r"></div>' +
      '<div class="c"><span class="tyre-pill"></span></div>' +
      '<div class="t-pit mono r"></div>';
    row.addEventListener('click', () => {
      const id = Number(row.dataset.carId);
      if (!Number.isNaN(id)) selectCar(id);
    });
    timingList.appendChild(row);
    timingRows.push({
      el: row,
      pos: row.querySelector('.t-pos'),
      num: row.querySelector('.t-num'),
      code: row.querySelector('.t-code'),
      name: row.querySelector('.t-name'),
      gap: row.querySelector('.t-gap'),
      tyre: row.querySelector('.tyre-pill'),
      pit: row.querySelector('.t-pit')
    });
  }

  // Formatters
  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function fmtHour(h) {
    const totalMin = Math.floor(h * 60);
    const hh = Math.floor(totalMin / 60) % 24;
    const mm = totalMin % 60;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }

  function fmtLapTime(sec) {
    if (sec == null || !isFinite(sec)) return '--:--.--';
    const m = Math.floor(sec / 60);
    const r = sec - m * 60;
    return m + ':' + (r < 10 ? '0' : '') + r.toFixed(2);
  }

  function fmtGap(sec) {
    if (sec <= 0.05) return '0.0';
    return '+' + (sec >= 100 ? sec.toFixed(0) : sec.toFixed(1));
  }

  // Track projection cache
  let trackProj = null;
  let carScreenPos = []; // [{ id, x, y }] for canvas hit-testing

  function buildTrackProjection() {
    const rect = trackCanvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    trackCanvas.width = Math.round(rect.width * dpr);
    trackCanvas.height = Math.round(rect.height * dpr);

    const xs = TRACK.x, ys = TRACK.y;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < xs.length; i++) {
      if (xs[i] < minX) minX = xs[i];
      if (xs[i] > maxX) maxX = xs[i];
      if (ys[i] < minY) minY = ys[i];
      if (ys[i] > maxY) maxY = ys[i];
    }

    const padX = 46, padTop = 52, padBot = 30;
    const availW = Math.max(40, rect.width - padX * 2);
    const availH = Math.max(40, rect.height - padTop - padBot);
    const spanX = maxX - minX || 1;
    const spanY = maxY - minY || 1;
    const scale = Math.min(availW / spanX, availH / spanY);
    const offX = padX + (availW - spanX * scale) * 0.5;
    const offY = padTop + (availH - spanY * scale) * 0.5;

    const toX = wx => offX + (wx - minX) * scale;
    const toY = wy => offY + (maxY - wy) * scale;

    const n = xs.length;
    const cx = new Float32Array(n);
    const cy = new Float32Array(n);
    const lx = new Float32Array(n);
    const ly = new Float32Array(n);
    const rx = new Float32Array(n);
    const ry = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      cx[i] = toX(xs[i]);
      cy[i] = toY(ys[i]);
      lx[i] = toX(TRACK.left[0][i]);
      ly[i] = toY(TRACK.left[1][i]);
      rx[i] = toX(TRACK.right[0][i]);
      ry[i] = toY(TRACK.right[1][i]);
    }

    const s1End = Math.min(n - 1, Math.round(TRACK.sectors[0] / TRACK.step));
    const s2End = Math.min(n - 1, Math.round(TRACK.sectors[1] / TRACK.step));

    // Precompute corner label positions offset outward from track center
    const midX = rect.width * 0.5;
    const midY = rect.height * 0.5;
    const corners = TRACK.corners
      .filter(c => MAJOR_CORNERS.has(c.name))
      .map(c => {
        const idx = Math.min(n - 1, Math.max(0, Math.round(c.at / TRACK.step)));
        const px = cx[idx], py = cy[idx];
        let dx = px - midX, dy = py - midY;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len; dy /= len;
        return {
          name: c.name.replace(' 1', ''),
          px, py,
          tx: Math.max(38, Math.min(rect.width - 38, px + dx * 20)),
          ty: Math.max(22, Math.min(rect.height - 22, py + dy * 16))
        };
      });

    trackProj = { w: rect.width, h: rect.height, dpr, n, cx, cy, lx, ly, rx, ry, s1End, s2End, corners };
  }

  function posOnTrack(atMetres) {
    const p = trackProj;
    const raw = (atMetres / TRACK.step) % p.n;
    const idx = raw < 0 ? raw + p.n : raw;
    const i0 = Math.floor(idx);
    const i1 = (i0 + 1) % p.n;
    const f = idx - i0;
    return {
      x: p.cx[i0] + (p.cx[i1] - p.cx[i0]) * f,
      y: p.cy[i0] + (p.cy[i1] - p.cy[i0]) * f
    };
  }

  function wetColor(wetPct) {
    // 0 -> dry dark slate #333e52, 100 -> bright wet blue #2788c9
    const t = Math.max(0, Math.min(1, wetPct / 100));
    const r = Math.round(51 + (30 - 51) * t);
    const g = Math.round(62 + (138 - 62) * t);
    const b = Math.round(82 + (210 - 82) * t);
    return `rgb(${r},${g},${b})`;
  }

  function drawSectorRibbon(ctx, p, startIdx, endIdx, strokeStyle, width) {
    ctx.beginPath();
    ctx.moveTo(p.cx[startIdx], p.cy[startIdx]);
    for (let i = startIdx + 1; i <= endIdx; i++) {
      ctx.lineTo(p.cx[i], p.cy[i]);
    }
    if (endIdx === p.n - 1) ctx.lineTo(p.cx[0], p.cy[0]);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function renderTrack(s, focusCar) {
    if (!trackProj) buildTrackProjection();
    const p = trackProj;
    if (!p) return;

    const ctx = trackCtx;
    ctx.save();
    ctx.scale(p.dpr, p.dpr);

    // Subtle dusk shift as hour approaches sunset (~20:30)
    const dusk = Math.max(0, Math.min(1, (s.hour - 19) / 1.5));
    const bgGrad = ctx.createRadialGradient(p.w * 0.5, p.h * 0.48, 20, p.w * 0.5, p.h * 0.5, Math.max(p.w, p.h) * 0.72);
    bgGrad.addColorStop(0, dusk > 0.4 ? '#111624' : '#141b28');
    bgGrad.addColorStop(1, dusk > 0.4 ? '#080a10' : '#0b0e14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, p.w, p.h);

    // Subtle rain streaks when raining
    const maxRain = Math.max(s.weather.rain[0], s.weather.rain[1], s.weather.rain[2]);
    if (maxRain > 0.25) {
      const count = Math.min(60, Math.round(maxRain * 9));
      const phase = (s.time * 18) % 1;
      ctx.strokeStyle = `rgba(125, 211, 252, ${Math.min(0.22, 0.05 + maxRain * 0.025)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const rx = ((i * 97.3 + phase * 130) % (p.w + 40)) - 20;
        const ry = ((i * 53.7 + phase * 260) % (p.h + 40)) - 20;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 5, ry + 14);
      }
      ctx.stroke();
    }

    // Track outer bed
    const trackW = Math.max(8, Math.min(13, p.w * 0.015));
    drawSectorRibbon(ctx, p, 0, p.n - 1, '#1a2230', trackW + 4);

    // Sector-colored asphalt wetness
    const wet = s.weather.wet;
    drawSectorRibbon(ctx, p, 0, p.s1End, wetColor(wet[0]), trackW);
    drawSectorRibbon(ctx, p, p.s1End, p.s2End, wetColor(wet[1]), trackW);
    drawSectorRibbon(ctx, p, p.s2End, p.n - 1, wetColor(wet[2]), trackW);

    // Racing line center hairline
    drawSectorRibbon(ctx, p, 0, p.n - 1, 'rgba(255,255,255,0.14)', 1);

    // Sector tick marks
    for (const sIdx of [p.s1End, p.s2End]) {
      ctx.beginPath();
      ctx.moveTo(p.lx[sIdx], p.ly[sIdx]);
      ctx.lineTo(p.rx[sIdx], p.ry[sIdx]);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Start / Finish line
    ctx.beginPath();
    ctx.moveTo(p.lx[0], p.ly[0]);
    ctx.lineTo(p.rx[0], p.ry[0]);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Pit lane marker (entry -> box -> exit)
    const pitEntry = posOnTrack(TRACK.pit.entry);
    const pitBox = posOnTrack(TRACK.pit.box);
    const pitExit = posOnTrack(TRACK.pit.exit);
    ctx.beginPath();
    ctx.moveTo(pitEntry.x, pitEntry.y);
    ctx.quadraticCurveTo(pitBox.x + 12, pitBox.y - 8, pitExit.x, pitExit.y);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Corner labels with dark halo for crisp contrast over track/rain
    ctx.font = '600 10px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(10, 12, 16, 0.85)';
    ctx.fillStyle = 'rgba(182, 194, 214, 0.85)';
    for (const c of p.corners) {
      ctx.strokeText(c.name, c.tx, c.ty);
      ctx.fillText(c.name, c.tx, c.ty);
    }

    // Draw cars: non-focused first, focused car last on top
    carScreenPos = [];
    const ordered = [...s.cars].sort((a, b) => (a.id === focusedId) - (b.id === focusedId));

    for (const car of ordered) {
      if (car.status === 'out') continue;
      const pt = posOnTrack(car.at);
      const isFocus = car.id === focusedId;
      const isHyp = car.class === 'hypercar';
      const isRival = car.id === rivalAheadId || car.id === rivalBehindId;
      let x = pt.x, y = pt.y;
      if (car.status === 'pit') { x += 7; y -= 5; }
      carScreenPos.push({ id: car.id, x, y });

      // Focus halo
      if (isFocus) {
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (isRival) {
        ctx.beginPath();
        ctx.arc(x, y, 9.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Brake ring
      if (car.pedal === 'brake') {
        ctx.beginPath();
        ctx.arc(x, y, isFocus ? 8.5 : 7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Marker shape: Hypercar diamond, GT3 circle
      const fill = car.status === 'pit' ? '#f59e0b' : (isHyp ? '#f43f5e' : '#38bdf8');
      const r = isFocus ? 6.2 : 4.8;
      ctx.fillStyle = fill;
      ctx.strokeStyle = isFocus ? '#ffffff' : '#0a0c10';
      ctx.lineWidth = isFocus ? 1.8 : 1.2;

      if (isHyp) {
        ctx.beginPath();
        ctx.moveTo(x, y - r - 1);
        ctx.lineTo(x + r + 1, y);
        ctx.lineTo(x, y + r + 1);
        ctx.lineTo(x - r - 1, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Label for focused car (pill) and rivals / class leaders (compact)
      if (isFocus) {
        const label = `#${car.number} ${car.code}`;
        ctx.font = '700 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const tw = ctx.measureText(label).width;
        const bw = tw + 10, bh = 16;
        let bx = x + 11, by = y - 20;
        if (bx + bw > p.w - 6) bx = x - bw - 11;
        if (by < 28) by = y + 10;
        ctx.fillStyle = 'rgba(10, 12, 16, 0.92)';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + 5, by + bh * 0.5 + 0.5);
      } else if (isRival || car.classPosition === 1) {
        ctx.font = '700 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = isRival ? '#fde047' : 'rgba(226, 232, 240, 0.82)';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(car.number), x + 7, y - 6);
      }
    }

    ctx.restore();

    // Update corner chip for focused car
    if (focusCar) {
      const corner = findCornerAt(focusCar.at);
      const sec = focusCar.at < TRACK.sectors[0] ? 'S1' : focusCar.at < TRACK.sectors[1] ? 'S2' : 'S3';
      trackCornerNow.textContent = `${sec} · ${corner} · ${Math.round(focusCar.at)}m`;
    }
  }

  function findCornerAt(atMetres) {
    let best = null, bestDist = Infinity;
    for (const c of TRACK.corners) {
      if (atMetres >= c.from && atMetres <= c.to) return c.name;
      const d = Math.abs(atMetres - c.at);
      if (d < bestDist) { bestDist = d; best = c; }
    }
    return best && bestDist < 280 ? `Near ${best.name}` : 'Straight';
  }

  // Estimate reference lap time strictly from observed data
  function estimateLapTime(car, s) {
    const cleanLaps = car.laps.filter(l => !l.pit && l.time > 90 && l.time < 260);
    if (cleanLaps.length >= 2) {
      const recent = cleanLaps.slice(-3).map(l => l.time).sort((a, b) => a - b);
      return recent[Math.floor(recent.length / 2)];
    }
    if (car.bestLap) return car.bestLap;
    const classBest = s.cars
      .filter(c => c.class === car.class && c.bestLap)
      .map(c => c.bestLap);
    if (classBest.length) {
      return classBest.reduce((a, b) => a + b, 0) / classBest.length;
    }
    if (car.distance > 1200 && s.time > 20) {
      const est = s.time / (car.distance / RACE.length);
      if (est > 100 && est < 260) return est;
    }
    return null;
  }

  function updateTiming(s) {
    const filtered = classFilter === 'all'
      ? s.cars
      : s.cars.filter(c => c.class === classFilter);

    for (let i = 0; i < timingRows.length; i++) {
      const r = timingRows[i];
      const car = filtered[i];
      if (!car) {
        r.el.style.display = 'none';
        continue;
      }
      r.el.style.display = '';
      r.el.dataset.carId = car.id;
      r.el.className =
        't-row cls-' + car.class +
        (car.id === focusedId ? ' focused' : '') +
        (car.status === 'pit' ? ' is-pit' : '') +
        (car.status === 'out' ? ' is-out' : '');

      r.pos.textContent = car.classPosition;
      r.num.textContent = '#' + car.number;
      r.code.textContent = car.code;
      r.name.textContent = car.name;

      // Gap
      r.gap.className = 't-gap mono r';
      if (car.status === 'out') {
        r.gap.textContent = 'OUT';
      } else if (car.status === 'pit') {
        r.gap.textContent = 'IN PIT';
        r.gap.classList.add('pit-tag');
      } else if (car.classPosition === 1) {
        r.gap.textContent = car.class === 'hypercar' ? 'HYP L1' : 'GT3 L1';
        r.gap.textContent = car.class === 'hypercar' ? 'HYP' : 'GT3';
        r.gap.classList.add('lead');
      } else {
        const g = gapMode === 'leader' ? car.gapClassLeader : car.gapClassAhead;
        if (car.status === 'finished' && g <= 0.05 && car.penalty > 0) {
          r.gap.textContent = 'PEN';
          r.gap.classList.add('pit-tag');
        } else {
          r.gap.textContent = fmtGap(g);
        }
      }

      // Tyre
      const tk = car.tyre.kind;
      r.tyre.className = 'tyre-pill tyre-' + tk;
      r.tyre.textContent = (TYRE_SHORT[tk] || '?') + car.tyre.laps;

      // Pit / Penalty
      r.pit.className = 't-pit mono r';
      if (car.penalty > 0) {
        r.pit.textContent = '+' + Math.round(car.penalty) + 's';
        r.pit.classList.add('has-pen');
      } else {
        r.pit.textContent = car.stops ? String(car.stops) : '–';
      }
    }
  }

  function updateFocusedCar(s, car) {
    const isHyp = car.class === 'hypercar';

    // Header
    const clsBadge = $('car-cls-badge');
    clsBadge.className = 'cls-badge cls-' + car.class;
    clsBadge.textContent = isHyp ? 'HYP' : 'GT3';
    $('car-cpos').textContent = 'P' + car.classPosition;
    $('car-opos').textContent = 'O' + car.position;

    const stEl = $('car-status');
    stEl.className = 'status-pill ' + car.status;
    stEl.textContent = car.status.toUpperCase();

    $('car-num').textContent = '#' + car.number;
    $('car-name').textContent = car.name;
    $('car-code').textContent = car.code;
    $('car-speed').textContent = car.speed;
    $('car-lap').textContent = 'L' + car.lap;

    const pedalEl = $('car-pedal');
    pedalEl.dataset.pedal = car.pedal;
    pedalEl.textContent = car.pedal === 'power' ? 'PWR' : car.pedal === 'brake' ? 'BRK' : 'CST';

    // Mobile car bar sync
    mobCarCls.style.background = isHyp ? 'var(--hyp)' : 'var(--gt3)';
    mobCarPos.textContent = 'P' + car.classPosition;
    mobCarNum.textContent = '#' + car.number;
    mobCarName.textContent = car.name;
    mobCarTyre.className = 'tyre-pill tyre-' + car.tyre.kind;
    mobCarTyre.textContent = (TYRE_SHORT[car.tyre.kind] || '?') + car.tyre.laps;
    mobCarFuel.textContent = car.fuelLaps != null ? car.fuelLaps.toFixed(1) + ' lp' : '--';

    // Strategist Radio
    const sayTxt = car.says || 'No radio call yet';
    $('car-says').textContent = sayTxt;
    mobSayText.textContent = sayTxt;
    if (car.saidAt != null) {
      const ago = Math.max(0, Math.round(s.time - car.saidAt));
      $('car-said-at').textContent = ago < 5 ? 'LIVE' : `${fmtMMSS(car.saidAt)} (${ago}s ago)`;
    } else {
      $('car-said-at').textContent = '--';
    }

    // Strategy Decision Calculations (explicitly EST.)
    const refLap = estimateLapTime(car, s);
    const estLapsLeft = (refLap && s.left > 0) ? (s.left / refLap) : (s.left <= 0 ? 0 : null);
    const maxWear = Math.max(...car.tyre.wear);
    const wearPerLap = (car.tyre.laps >= 1 && maxWear > 1) ? (maxWear / car.tyre.laps) : null;
    const tyreCliffLaps = wearPerLap ? Math.max(0, (72 - maxWear) / wearPerLap) : null;

    $('dec-fuel').textContent = car.fuel.toFixed(1) + ' L';
    $('dec-fuel-sub').textContent = car.fuelLaps != null
      ? `${car.fuelLaps.toFixed(1)}${estLapsLeft != null ? ' / ~' + estLapsLeft.toFixed(1) : ''} laps`
      : '-- laps';

    let stopMain = '--', stopSub = 'EST.';
    if (car.status === 'finished' || s.flag === 'chequered') {
      stopMain = 'DONE'; stopSub = `${car.stops} stop${car.stops === 1 ? '' : 's'}`;
    } else if (car.status === 'out') {
      stopMain = 'OUT'; stopSub = 'RETIRED';
    } else if (car.status === 'pit') {
      stopMain = 'IN PIT'; stopSub = 'SERVICING';
    } else if (car.fuelLaps != null) {
      const limitLaps = tyreCliffLaps != null ? Math.min(car.fuelLaps, tyreCliffLaps) : car.fuelLaps;
      const reason = (tyreCliffLaps != null && tyreCliffLaps < car.fuelLaps) ? 'TYRE CLIFF' : 'FUEL';
      if (estLapsLeft == null && limitLaps > 30) {
        stopMain = 'CAL. LAP 1';
        stopSub = 'EST. PENDING';
      } else if (estLapsLeft != null && limitLaps >= estLapsLeft + 0.25) {
        stopMain = 'NO STOP';
        stopSub = 'EST. TO END';
      } else {
        stopMain = 'IN ~' + Math.max(0, limitLaps).toFixed(1) + 'L';
        stopSub = 'EST. ' + reason;
      }
    }
    $('dec-stop').textContent = stopMain;
    $('dec-stop-sub').textContent = stopSub;
    mobDecStop.textContent = `EST. STOP: ${stopMain}`;

    // Rejoin estimate within class
    const classCars = s.cars.filter(c => c.class === car.class && c.status !== 'out');
    const pitLoss = s.flag === 'safety' ? 18 : 32;
    const idxInClass = classCars.findIndex(c => c.id === car.id);
    if (car.status === 'racing' && idxInClass >= 0) {
      let drop = 0;
      for (let k = idxInClass + 1; k < classCars.length; k++) {
        const behindGap = classCars[k].gapClassLeader - car.gapClassLeader;
        if (behindGap <= pitLoss) drop++;
      }
      const rejoinPos = car.classPosition + drop;
      $('dec-rejoin').textContent = 'P' + rejoinPos;
      $('dec-rejoin-sub').textContent = `~${pitLoss}s ${s.flag === 'safety' ? 'SC' : 'GRN'}`;
    } else {
      $('dec-rejoin').textContent = '--';
      $('dec-rejoin-sub').textContent = '--';
    }

    // Class rivals ahead & behind
    const ahead = idxInClass > 0 ? classCars[idxInClass - 1] : null;
    const behind = idxInClass >= 0 && idxInClass < classCars.length - 1 ? classCars[idxInClass + 1] : null;
    rivalAheadId = ahead ? ahead.id : null;
    rivalBehindId = behind ? behind.id : null;

    $('rival-ahead-txt').textContent = ahead
      ? `P${ahead.classPosition} #${ahead.number} ${ahead.code} (${fmtGap(car.gapClassAhead)}) · ${TYRE_SHORT[ahead.tyre.kind]}${ahead.tyre.laps} · ${ahead.stops}P`
      : 'CLASS LEADER';
    $('rival-behind-txt').textContent = behind
      ? `P${behind.classPosition} #${behind.number} ${behind.code} (${fmtGap(behind.gapClassAhead)}) · ${TYRE_SHORT[behind.tyre.kind]}${behind.tyre.laps} · ${behind.stops}P`
      : 'LAST IN CLASS';

    // Actionable decision alert
    const alertEl = $('dec-alert');
    const avgWet = (s.weather.wet[0] + s.weather.wet[1] + s.weather.wet[2]) / 3;
    const maxWet = Math.max(...s.weather.wet);
    const maxRain = Math.max(...s.weather.rain);
    const soonRain = (s.weather.forecast || []).find(f => f.minutes <= 20 && f.chance >= 70 && f.mm > 0.3);

    let alertText = '', alertType = '';
    if (car.status === 'racing') {
      if (car.tyre.kind !== 'wet' && avgWet >= 32) {
        alertText = `WET TRACK (${Math.round(avgWet)}%) ON ${car.tyre.kind.toUpperCase()}S — BOX FOR WETS`;
        alertType = 'crit';
      } else if (car.tyre.kind === 'wet' && maxWet <= 12 && maxRain < 0.2) {
        alertText = 'DRY TRACK ON WETS — BOX FOR SLICKS';
        alertType = 'warn';
      } else if (maxWear >= 72) {
        alertText = `TYRE CLIFF REACHED (${Math.round(maxWear)}% WEAR)`;
        alertType = 'crit';
      } else if (car.fuelLaps != null && estLapsLeft != null && car.fuelLaps < 1.8 && estLapsLeft > car.fuelLaps) {
        alertText = `LOW FUEL (${car.fuelLaps.toFixed(1)} LAPS LEFT) — BOX NOW`;
        alertType = 'crit';
      } else if (car.engineHealth < 68 || car.engineTemp > 104) {
        alertText = `ENGINE STRESS (${Math.round(car.engineTemp)}°C · HP ${Math.round(car.engineHealth)}%)`;
        alertType = 'crit';
      } else if (s.flag === 'safety' && estLapsLeft != null && car.fuelLaps != null && car.fuelLaps < estLapsLeft) {
        alertText = 'SAFETY CAR — CHEAP PIT WINDOW OPEN';
        alertType = 'info';
      } else if (maxWet < 15 && soonRain) {
        alertText = `RAIN FORECAST IN ${soonRain.minutes}m (${soonRain.chance}% · ${soonRain.mm.toFixed(1)} mm/h)`;
        alertType = 'info';
      }
    }

    if (alertText) {
      alertEl.hidden = false;
      alertEl.className = 'dec-alert ' + alertType;
      alertEl.textContent = alertText;
    } else {
      alertEl.hidden = true;
    }

    // Tyres 4-corner
    const tk = car.tyre.kind;
    const opt = OPT_TEMP[tk] || 90;
    const tb = $('tyre-badge');
    tb.className = 'tyre-pill tyre-' + tk;
    tb.textContent = tk.toUpperCase();
    $('tyre-laps').textContent = car.tyre.laps + (car.tyre.laps === 1 ? ' LAP' : ' LAPS');
    $('tyre-target').textContent = 'OPT ' + opt + '°';

    for (let i = 0; i < 4; i++) {
      const temp = Math.round(car.tyre.temp[i]);
      const wear = Math.round(car.tyre.wear[i]);
      const tEl = $('t-temp-' + i);
      tEl.textContent = temp + '°';
      const diff = temp - opt;
      tEl.className = 'mono t-temp ' + (diff < -10 ? 'cold' : diff <= 8 ? 'opt' : diff <= 16 ? 'hot' : 'over');

      $('t-wear-' + i).textContent = wear + '%';
      const bar = $('t-wear-bar-' + i);
      bar.style.width = Math.min(100, wear) + '%';
      bar.style.background = wear >= 72 ? 'var(--red)' : wear >= 55 ? 'var(--amber)' : 'var(--green)';
    }

    // Vitals
    const engT = $('v-eng-temp');
    engT.textContent = Math.round(car.engineTemp) + '°';
    engT.className = 'v' + (car.engineTemp > 104 ? ' crit' : car.engineTemp > 99 ? ' warn' : '');

    const engH = $('v-eng-hp');
    engH.textContent = 'HP ' + Math.round(car.engineHealth) + '%';
    engH.className = 's' + (car.engineHealth < 68 ? ' crit' : car.engineHealth < 78 ? ' warn' : '');

    const maxBrk = Math.max(car.brakeTemp[0], car.brakeTemp[1]);
    const brkT = $('v-brk-temp');
    brkT.textContent = Math.round(car.brakeTemp[0]) + '/' + Math.round(car.brakeTemp[1]) + '°';
    brkT.className = 'v' + (maxBrk > 640 ? ' crit' : maxBrk > 580 ? ' warn' : '');

    const brkP = $('v-brk-pads');
    brkP.textContent = 'PADS ' + Math.round(car.pads) + '%';
    brkP.className = 's' + (car.pads < 20 ? ' crit' : car.pads < 35 ? ' warn' : '');

    const dmgEl = $('v-dmg');
    dmgEl.textContent = Math.round(car.damage) + '%';
    dmgEl.className = 'v' + (car.damage >= 20 ? ' crit' : car.damage > 0 ? ' warn' : '');

    const flrEl = $('v-floor');
    flrEl.textContent = 'FLR ' + Math.round(car.floor) + '%';
    flrEl.className = 's' + (car.floor >= 20 ? ' crit' : car.floor > 0 ? ' warn' : '');

    const penEl = $('v-pen');
    penEl.textContent = Math.round(car.penalty) + 's';
    penEl.className = 'v' + (car.penalty > 0 ? ' warn' : '');

    const warnEl = $('v-warn');
    warnEl.textContent = 'WARN ' + car.warnings + '/4';
    warnEl.className = 's' + (car.warnings >= 3 ? ' warn' : '');

    // Script Controls
    $('ctl-lift').textContent = 'LIFT ' + Math.round(car.controls.lift) + 'm';
    for (const key of ['engine', 'attack', 'defend', 'corner', 'exit', 'brake', 'limits']) {
      const val = Math.round(car.controls[key]);
      const bar = $('ctl-' + key);
      bar.style.width = Math.min(100, Math.max(0, val)) + '%';
      bar.style.background = val >= 80 ? '#f59e0b' : val >= 55 ? '#38bdf8' : '#64748b';
      $('ctl-v-' + key).textContent = val;
    }

    // Lap pace header & sparkline
    $('lap-last').textContent = fmtLapTime(car.lastLap);
    $('lap-best').textContent = fmtLapTime(car.bestLap);
    const lapKey = car.id + ':' + car.laps.length;
    if (lapKey !== lastLapChartKey) {
      lastLapChartKey = lapKey;
      drawLapChart(car);
    }
  }

  function drawLapChart(car) {
    const rect = lapCanvas.getBoundingClientRect();
    if (rect.width < 20) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = rect.width, h = 58;
    lapCanvas.width = Math.round(w * dpr);
    lapCanvas.height = Math.round(h * dpr);

    const ctx = lapCtx;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const laps = car.laps;
    if (!laps.length) {
      ctx.fillStyle = '#66748c';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText('Awaiting lap 1 completion', 4, h * 0.55);
      ctx.restore();
      return;
    }

    const times = laps.map(l => l.time);
    const minT = Math.min(...times);
    const maxT = Math.max(minT + 4, Math.min(minT + 45, Math.max(...times)));
    const padX = 8, padY = 8;
    const plotW = w - padX * 2;
    const plotH = h - padY * 2;

    // Best lap dashed reference line
    const bestY = padY + plotH;
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.3)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(padX, bestY);
    ctx.lineTo(w - padX, bestY);
    ctx.stroke();
    ctx.setLineDash([]);

    const stepX = laps.length > 1 ? plotW / (laps.length - 1) : 0;
    ctx.beginPath();
    laps.forEach((l, i) => {
      const x = padX + (laps.length > 1 ? i * stepX : plotW * 0.5);
      const clamped = Math.min(maxT, l.time);
      const y = padY + (1 - (clamped - minT) / (maxT - minT)) * plotH;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    laps.forEach((l, i) => {
      const x = padX + (laps.length > 1 ? i * stepX : plotW * 0.5);
      const clamped = Math.min(maxT, l.time);
      const y = padY + (1 - (clamped - minT) / (maxT - minT)) * plotH;
      ctx.fillStyle = TYRE_COLOR[l.tyre] || '#e2e8f0';
      ctx.beginPath();
      ctx.arc(x, y, l.pit ? 4 : 3, 0, Math.PI * 2);
      ctx.fill();
      if (l.pit) {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    ctx.restore();
  }

  function updateWeather(s) {
    const w = s.weather;
    const tempsStr = `AIR ${w.air.toFixed(1)}° · TRK ${w.track.toFixed(1)}°`;
    $('wx-temps').textContent = tempsStr;
    topTemps.textContent = `AIR ${Math.round(w.air)}° TRK ${Math.round(w.track)}°`;

    let maxWet = 0, maxRain = 0;
    for (let i = 0; i < 3; i++) {
      const rain = w.rain[i], wet = w.wet[i];
      if (wet > maxWet) maxWet = wet;
      if (rain > maxRain) maxRain = rain;
      $('wx-rain-' + i).textContent = rain.toFixed(1) + ' mm/h';
      $('wx-wet-' + i).textContent = Math.round(wet) + '%';
      $('wx-wet-bar-' + i).style.width = Math.min(100, wet) + '%';
      topWetBars[i].style.height = Math.min(100, wet) + '%';
    }

    const wetLabel = maxRain >= 3 ? `HEAVY ${maxRain.toFixed(1)}mm` :
      maxRain >= 0.4 ? `RAIN ${maxRain.toFixed(1)}mm` :
      maxWet >= 20 ? `WET ${Math.round(maxWet)}%` : 'DRY';
    topRainTxt.textContent = wetLabel;
    topRainTxt.className = 'mono top-rain-txt' + (maxWet >= 15 || maxRain >= 0.3 ? ' wet' : '');
    mobDecWet.textContent = wetLabel;

    // Forecast (only rebuild when forecast payload changes)
    const fc = (w.forecast || []).slice(0, 6);
    const fcKey = fc.map(f => `${f.minutes}:${f.chance}:${f.mm}`).join('|');
    if (fcKey !== lastForecastKey) {
      lastForecastKey = fcKey;
      const barsEl = $('fc-bars');
      barsEl.innerHTML = '';
      let peak = null;
      for (const f of fc) {
        if (!peak || f.chance > peak.chance) peak = f;
        const col = document.createElement('div');
        col.className = 'fc-col mono';
        col.innerHTML =
          `<span class="fc-pct">${f.chance}%</span>` +
          `<div class="fc-track"><div class="fc-fill${f.mm >= 4 ? ' heavy' : ''}" style="height:${Math.min(100, f.chance)}%"></div></div>` +
          `<span class="fc-mm">${f.mm > 0 ? f.mm.toFixed(1) : ''}</span>` +
          `<span class="fc-min">+${f.minutes}m</span>`;
        barsEl.appendChild(col);
      }
      const sumEl = $('fc-summary');
      if (peak && peak.chance >= 55) {
        sumEl.textContent = `PEAK ${peak.chance}% IN +${peak.minutes}m`;
        sumEl.className = 'mono fc-summary warn';
        mobDecFc.textContent = `FC +${peak.minutes}m: ${peak.chance}%`;
      } else {
        sumEl.textContent = 'LOW RAIN RISK';
        sumEl.className = 'mono fc-summary';
        mobDecFc.textContent = `FC: ${peak ? peak.chance : 0}%`;
      }
    }
  }

  function updateEvents(s) {
    const key = `${s.events.length}:${focusedId}:${feedFilter}`;
    if (key === lastEventsKey) return;
    lastEventsKey = key;

    const listEl = $('event-list');
    const filtered = [];
    for (let i = s.events.length - 1; i >= 0 && filtered.length < 40; i--) {
      const e = s.events[i];
      if (feedFilter === 'focus') {
        if (e.car === focusedId || e.other === focusedId || e.car === null) filtered.push(e);
      } else if (feedFilter === 'race') {
        if (e.type !== 'say') filtered.push(e);
      } else {
        filtered.push(e);
      }
    }

    const frag = document.createDocumentFragment();
    for (const e of filtered) {
      const row = document.createElement('div');
      row.className = 'ev-row ev-' + e.type;
      const carObj = e.car != null ? CAR_BY_ID[e.car] : null;
      const tag = carObj ? ('#' + carObj.number) : 'RACE';
      row.innerHTML =
        `<span class="ev-time mono">${fmtMMSS(e.time)}</span>` +
        `<span class="ev-car mono">${tag}</span>` +
        `<span class="ev-txt"></span>`;
      row.querySelector('.ev-txt').textContent = e.text;
      if (carObj) {
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => selectCar(carObj.id));
      }
      frag.appendChild(row);
    }
    listEl.innerHTML = '';
    listEl.appendChild(frag);
  }

  function updateScrubberMarkers(s) {
    // Only mark past race-control events (no future spoilers)
    const keyEvents = s.events.filter(e => e.type === 'caution' || e.type === 'green' || e.type === 'flag');
    if (keyEvents.length === lastMarkerCount) return;
    lastMarkerCount = keyEvents.length;
    scrubberMarkers.innerHTML = '';
    for (const e of keyEvents) {
      const pct = (e.time / PF.duration) * 100;
      const m = document.createElement('span');
      m.className = 'scrub-mark';
      m.style.left = pct + '%';
      m.style.background = e.type === 'caution' ? '#f59e0b' : e.type === 'green' ? '#22c55e' : '#f8fafc';
      scrubberMarkers.appendChild(m);
    }
  }

  function render(s) {
    latestState = s;

    // Flag & clocks
    appEl.dataset.flag = s.flag;
    flagPill.dataset.flag = s.flag;
    flagText.textContent = s.flag === 'safety' ? 'SAFETY CAR' : s.flag === 'chequered' ? 'CHEQUERED' : 'GREEN';
    trackFlagBanner.hidden = s.flag !== 'safety';

    raceElapsed.textContent = fmtMMSS(s.time);
    raceLeft.textContent = '-' + fmtMMSS(s.left);
    spaHour.textContent = fmtHour(s.hour);

    // Sync playback UI with PitFeed (supports external postMessage control too)
    btnPlay.classList.toggle('playing', PF.playing);
    iconPlay.hidden = PF.playing;
    iconPause.hidden = !PF.playing;
    for (const b of spdBtns) {
      b.classList.toggle('active', Number(b.dataset.speed) === PF.speed);
    }
    if (!scrubbing) {
      scrubber.value = Math.floor(s.time);
    }

    const focusCar = s.cars.find(c => c.id === focusedId) || s.cars[0];
    updateTiming(s);
    updateFocusedCar(s, focusCar);
    updateWeather(s);
    updateEvents(s);
    updateScrubberMarkers(s);
    renderTrack(s, focusCar);
  }

  function selectCar(id) {
    focusedId = id;
    lastEventsKey = '';
    lastLapChartKey = '';
    if (latestState) render(latestState);
  }

  // Controls & interactions
  btnPlay.addEventListener('click', () => {
    if (PF.playing) PF.pause();
    else {
      if (PF.time >= PF.duration - 0.5) PF.seek(0);
      PF.play();
    }
  });

  for (const b of spdBtns) {
    b.addEventListener('click', () => {
      PF.setSpeed(Number(b.dataset.speed));
      if (latestState) render(latestState);
    });
  }

  scrubber.addEventListener('pointerdown', () => { scrubbing = true; });
  scrubber.addEventListener('input', () => {
    scrubbing = true;
    PF.seek(Number(scrubber.value));
  });
  const endScrub = () => { scrubbing = false; };
  scrubber.addEventListener('pointerup', endScrub);
  scrubber.addEventListener('change', endScrub);

  // Class filter
  $('class-filter').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    classFilter = btn.dataset.filter;
    for (const b of $('class-filter').querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    if (latestState) updateTiming(latestState);
  });

  // Gap mode toggle
  gapModeBtn.addEventListener('click', () => {
    gapMode = gapMode === 'leader' ? 'ahead' : 'leader';
    gapModeBtn.textContent = gapMode === 'leader' ? 'GAP: LDR' : 'GAP: AHD';
    if (latestState) updateTiming(latestState);
  });

  // Feed filter
  $('feed-filter').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    feedFilter = btn.dataset.feed;
    for (const b of $('feed-filter').querySelectorAll('.seg-btn')) {
      b.classList.toggle('active', b === btn);
    }
    if (latestState) updateEvents(latestState);
  });

  // Click rivals to jump focus
  $('rival-ahead').addEventListener('click', () => { if (rivalAheadId != null) selectCar(rivalAheadId); });
  $('rival-behind').addEventListener('click', () => { if (rivalBehindId != null) selectCar(rivalBehindId); });

  // Canvas click to select car
  trackCanvas.addEventListener('click', e => {
    const rect = trackCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let bestId = null, bestD = 22;
    for (const c of carScreenPos) {
      const d = Math.hypot(c.x - mx, c.y - my);
      if (d < bestD) { bestD = d; bestId = c.id; }
    }
    if (bestId != null) selectCar(bestId);
  });

  // Mobile navigation & car stepping
  document.querySelector('.mobile-nav').addEventListener('click', e => {
    const btn = e.target.closest('.mnav-btn');
    if (!btn) return;
    const tab = btn.dataset.tab;
    appEl.dataset.mobileTab = tab;
    for (const b of document.querySelectorAll('.mnav-btn')) {
      b.classList.toggle('active', b === btn);
    }
    if (tab === 'track') {
      requestAnimationFrame(() => { buildTrackProjection(); if (latestState) renderTrack(latestState, latestState.cars.find(c => c.id === focusedId)); });
    } else if (tab === 'car') {
      lastLapChartKey = '';
      requestAnimationFrame(() => { if (latestState) drawLapChart(latestState.cars.find(c => c.id === focusedId)); });
    }
  });

  $('mob-car-picker-btn').addEventListener('click', () => {
    appEl.dataset.mobileTab = 'timing';
    for (const b of document.querySelectorAll('.mnav-btn')) {
      b.classList.toggle('active', b.dataset.tab === 'timing');
    }
  });

  function stepCar(dir) {
    if (!latestState) return;
    const cars = latestState.cars;
    const idx = cars.findIndex(c => c.id === focusedId);
    const next = cars[(idx + dir + cars.length) % cars.length];
    if (next) selectCar(next.id);
  }
  $('mob-prev-car').addEventListener('click', () => stepCar(-1));
  $('mob-next-car').addEventListener('click', () => stepCar(1));

  // Keyboard shortcuts
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); btnPlay.click(); }
    else if (e.key === 'ArrowRight') { PF.seek(PF.time + 15); }
    else if (e.key === 'ArrowLeft') { PF.seek(PF.time - 15); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); stepCar(-1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); stepCar(1); }
    else if (['1', '2', '3', '4', '5'].includes(e.key)) {
      const speeds = [1, 5, 15, 30, 60];
      PF.setSpeed(speeds[Number(e.key) - 1]);
      if (latestState) render(latestState);
    }
  });

  // Resize handling
  const ro = new ResizeObserver(() => {
    buildTrackProjection();
    lastLapChartKey = '';
    if (latestState) render(latestState);
  });
  ro.observe(trackCanvas.parentElement);

  // Subscribe to PitFeed
  PF.onFrame(render);
})();
