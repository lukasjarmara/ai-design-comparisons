// Main controller: renderer, 5 cameras, TV auto-director, adaptive quality, and broadcast HUD.
(function () {
  const wrap = document.getElementById('canvas-wrap');
  const track = PitFeed.track;
  const race = PitFeed.race;

  // --- Renderer & Scene ---
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false
  });
  const baseMaxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(baseMaxDpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 1.5, 9000);

  // OrbitControls for Circuit overview
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.minDistance = 120;
  controls.maxDistance = 3200;
  controls.enabled = false;

  // Build World & Cars
  const world = PitWorld.createWorld(scene, track, window.PIT_GROUND);
  const cars = PitCars.createCars(scene, world, race.cars);

  // --- Trackside Static Camera Spots ---
  function makeSpot(name, atM, sideOff, heightOff, lookAtM) {
    const p = world.sampleTrack(atM, {});
    const l = world.sampleTrack(lookAtM, {});
    return {
      name,
      at: atM,
      pos: new THREE.Vector3(p.px + p.rx * sideOff, p.py + heightOff, p.pz + p.rz * sideOff),
      look: new THREE.Vector3(l.px, l.py + 2.5, l.pz)
    };
  }

  const STATIC_SPOTS = [
    makeSpot('Eau Rouge / Raidillon', 865, -26, 7.5, 995),
    makeSpot('La Source', 265, -24, 9.0, 250),
    makeSpot('Bus Stop', 6545, -28, 10.5, 6565),
    makeSpot('Start / Pit Straight', 6910, -24, 11.0, 6910),
    makeSpot('Les Combes', 2268, -26, 9.5, 2285),
    makeSpot('Pouhon', 3725, 32, 14.0, 3720),
    makeSpot('Blanchimont', 5840, 28, 11.0, 5910)
  ];

  // --- App State ---
  let latestState = PitFeed.at(0);
  let camMode = 'tv';          // 'tv' | 'follow' | 'heli' | 'static' | 'circuit'
  let tvSubMode = 'heli';      // 'heli' | 'static' | 'follow'
  let staticSpotIdx = 0;
  let selectedCarId = race.cars[0].id;
  let classFilter = 'all';
  let needsRender = true;
  let orbitDragging = false;
  let lastWallMs = performance.now();
  let lastHudMs = 0;

  // Camera smoothing vectors (reusable, zero GC)
  const camPosCur = new THREE.Vector3();
  const camLookCur = new THREE.Vector3();
  const camPosGoal = new THREE.Vector3();
  const camLookGoal = new THREE.Vector3();
  const followFwdSmooth = new THREE.Vector3(0, 0, 1);
  let camSnap = true;
  let lastFov = 48;

  function setFov(fov) {
    if (Math.abs(fov - lastFov) > 0.05) {
      lastFov = fov;
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  // Filmic Helicopter state
  let heliClock = 0;
  let heliPhaseDur = 14;
  const heliPresets = [
    { az: 0.65, dist: 62, h: 36, azRate: 0.055 },
    { az: -1.15, dist: 86, h: 58, azRate: -0.042 },
    { az: 2.35, dist: 54, h: 30, azRate: 0.048 },
    { az: -2.45, dist: 105, h: 74, azRate: -0.036 },
    { az: 0.12, dist: 72, h: 44, azRate: 0.062 }
  ];
  let heliIdxA = 0, heliIdxB = 1;

  // TV Auto-Director state
  let tvHoldWall = 0;
  let tvLastEventsRef = null;
  let tvLastEventsLen = 0;
  let tvReason = '';
  let tvSpotIdx = 0;

  // Adaptive Quality state
  let qualityTier = 0;
  let emaFrameMs = 16;
  let highLoadAccum = 0;
  let lowLoadAccum = 0;

  function applyQualityTier(tier) {
    qualityTier = Math.max(0, Math.min(3, tier));
    const scales = [1.0, 0.78, 0.62, 0.52];
    const targetDpr = Math.min(baseMaxDpr, Math.max(0.75, baseMaxDpr * scales[qualityTier]));
    renderer.setPixelRatio(targetDpr);
    cars.setEffectsQuality(qualityTier >= 2 ? 0 : 1);
    world.setForestVisible(qualityTier < 3);
  }

  // --- Helpers ---
  function fmtRaceTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function fmtHour(hour) {
    const h = Math.floor(hour) % 24;
    const m = Math.floor((hour - Math.floor(hour)) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function fmtGap(car, useClass) {
    if (car.status === 'out') return 'OUT';
    if (car.status === 'pit') return 'PIT';
    const pos = useClass ? car.classPosition : car.position;
    if (pos === 1) return 'LEAD';
    if (!useClass && car.lapsBehind > 0) return `+${car.lapsBehind}L`;
    const g = useClass ? car.gapClassLeader : car.gapLeader;
    if (g >= 60) return `+${(g / 60).toFixed(1)}m`;
    return `+${g.toFixed(1)}s`;
  }

  function findNearestSpot(atM) {
    let best = 0, bestD = Infinity;
    const L = world.L;
    for (let i = 0; i < STATIC_SPOTS.length; i++) {
      let d = Math.abs(STATIC_SPOTS[i].at - atM);
      if (d > L * 0.5) d = L - d;
      if (d < bestD) { bestD = d; best = i; }
    }
    return { idx: best, dist: bestD };
  }

  // --- TV Auto-Director ---
  function updateTVDirector(s, dtWall) {
    tvHoldWall += dtWall;
    const spd = PitFeed.speed;

    // Check newly added events efficiently (compare array ref)
    let urgentCar = null;
    let urgentReason = '';
    if (s.events !== tvLastEventsRef) {
      const start = (s.events.length > tvLastEventsLen && tvLastEventsRef) ? tvLastEventsLen : Math.max(0, s.events.length - 4);
      for (let i = s.events.length - 1; i >= start; i--) {
        const ev = s.events[i];
        if (s.time - ev.time > 12) break;
        if (ev.type === 'crash' || ev.type === 'spin' || ev.type === 'contact') {
          urgentCar = ev.car;
          urgentReason = ev.type === 'crash' ? 'Incident' : ev.type === 'spin' ? 'Spin' : 'Contact';
          break;
        }
        if (ev.type === 'caution') {
          urgentCar = s.cars[0]?.id ?? 0;
          urgentReason = 'Safety Car';
          break;
        }
        if (ev.type === 'pass' && urgentCar == null) {
          urgentCar = ev.car;
          urgentReason = 'Pass';
        }
      }
      tvLastEventsRef = s.events;
      tvLastEventsLen = s.events.length;
    }

    const minHold = urgentCar != null && (urgentReason === 'Incident' || urgentReason === 'Safety Car') ? 5.0 : 10.5;
    if (tvHoldWall < minHold && !camSnap) return;

    // Score best battle on track
    let bestCar = s.cars[0]?.id ?? 0;
    let bestScore = -1;
    let bestLabel = 'Leader';

    if (urgentCar != null) {
      bestCar = urgentCar;
      bestLabel = urgentReason;
    } else {
      for (let i = 0; i < s.cars.length; i++) {
        const c = s.cars[i];
        if (c.status !== 'racing') continue;
        let score = 0;
        if (c.classPosition === 1) score += 2.2;
        if (c.classPosition <= 3) score += 1.2;
        if (c.gapClassAhead > 0 && c.gapClassAhead < 1.3) {
          score += (1.5 - c.gapClassAhead) * 6.0;
          if (c.pulledOut) score += 2.5;
        }
        if (c.team) score += 0.6;
        // Slight penalty for staying on the exact same car forever
        if (c.id === selectedCarId) score -= 0.8;
        if (score > bestScore) {
          bestScore = score;
          bestCar = c.id;
          bestLabel = (c.gapClassAhead > 0 && c.gapClassAhead < 1.3)
            ? `${c.class === 'hypercar' ? 'HYP' : 'GT3'} P${c.classPosition} Fight`
            : `${c.class === 'hypercar' ? 'HYP' : 'GT3'} Lead`;
        }
      }
    }

    selectedCarId = bestCar;
    tvReason = bestLabel;
    tvHoldWall = 0;

    // Choose shot type based on speed & track proximity
    const carObj = s.cars.find(c => c.id === bestCar);
    const near = carObj ? findNearestSpot(carObj.at) : { idx: 0, dist: 999 };
    if (spd >= 20) {
      // High playback speed: keep wide, smooth aerial or trackside views
      tvSubMode = (tvSubMode === 'heli' && near.dist < 240) ? 'static' : 'heli';
    } else if (near.dist < 230 && tvSubMode !== 'static') {
      tvSubMode = 'static';
      tvSpotIdx = near.idx;
    } else {
      const cycle = ['heli', 'follow', 'heli'];
      tvSubMode = cycle[(cycle.indexOf(tvSubMode) + 1) % cycle.length];
    }
    if (tvSubMode === 'static') tvSpotIdx = near.idx;
    camSnap = true;
    updateCamIndicator();
  }

  // --- Camera Updates ---
  function setCircuitDefaultView() {
    controls.target.copy(world.center);
    camera.position.set(world.center.x - 1350, world.center.y + 1320, world.center.z + 1350);
    setFov(46);
    controls.update();
  }

  function updateCamera(s, dtWall) {
    const activeMode = camMode === 'tv' ? tvSubMode : camMode;
    controls.enabled = (activeMode === 'circuit');

    if (activeMode === 'circuit') {
      controls.update();
      return;
    }

    const carEntry = cars.byId.get(selectedCarId) || cars.entries[0];
    const spd = PitFeed.speed;

    if (activeMode === 'follow') {
      const speedPull = spd >= 10 ? Math.min(1, (spd - 5) / 45) : 0;
      const dist = 13.5 + speedPull * 11.0;
      const height = 4.6 + speedPull * 6.5;

      const fwdAlpha = camSnap ? 1 : Math.min(1, dtWall * (spd >= 15 ? 2.8 : 5.5));
      followFwdSmooth.lerp(carEntry.forward, fwdAlpha).normalize();

      camPosGoal.copy(carEntry.pos).addScaledVector(followFwdSmooth, -dist);
      camPosGoal.y += height;
      camLookGoal.copy(carEntry.pos).addScaledVector(followFwdSmooth, 14);
      camLookGoal.y += 1.4;

      const posAlpha = camSnap ? 1 : Math.min(1, dtWall * (spd >= 15 ? 4.5 : 8.0));
      camPosCur.lerp(camPosGoal, posAlpha);
      camLookCur.lerp(camLookGoal, camSnap ? 1 : Math.min(1, dtWall * 10.0));

      setFov(50);
      camera.position.copy(camPosCur);
      camera.lookAt(camLookCur);
      camSnap = false;
      return;
    }

    if (activeMode === 'heli') {
      // Filmic moving helicopter shot using wall-clock time so 60x never makes you dizzy
      heliClock += dtWall;
      if (heliClock >= heliPhaseDur) {
        heliClock -= heliPhaseDur;
        heliIdxA = heliIdxB;
        heliIdxB = (heliIdxB + 1) % heliPresets.length;
      }
      const u = heliClock / heliPhaseDur;
      const ease = u * u * (3 - 2 * u);
      const pA = heliPresets[heliIdxA];
      const pB = heliPresets[heliIdxB];

      const speedLift = spd >= 15 ? Math.min(1, (spd - 10) / 50) : 0;
      const az = pA.az + (pB.az - pA.az) * ease + heliClock * (pA.azRate * (1 - ease) + pB.azRate * ease);
      const dist = (pA.dist + (pB.dist - pA.dist) * ease) * (1 + speedLift * 0.45);
      const h = (pA.h + (pB.h - pA.h) * ease) * (1 + speedLift * 0.55);

      const baseYaw = Math.atan2(carEntry.forward.x, carEntry.forward.z);
      const worldAngle = baseYaw + az;
      camPosGoal.set(
        carEntry.pos.x + Math.sin(worldAngle) * dist,
        carEntry.pos.y + h,
        carEntry.pos.z + Math.cos(worldAngle) * dist
      );
      camLookGoal.copy(carEntry.pos).addScaledVector(carEntry.forward, 8);
      camLookGoal.y += 1.2;

      const alpha = camSnap ? 1 : Math.min(1, dtWall * 3.2);
      camPosCur.lerp(camPosGoal, alpha);
      camLookCur.lerp(camLookGoal, camSnap ? 1 : Math.min(1, dtWall * 5.0));

      setFov(42);
      camera.position.copy(camPosCur);
      camera.lookAt(camLookCur);
      camSnap = false;
      return;
    }

    if (activeMode === 'static') {
      const spot = STATIC_SPOTS[camMode === 'tv' ? tvSpotIdx : staticSpotIdx];
      camera.position.copy(spot.pos);

      // Track selected car if reasonably near; otherwise pan onto nearest passing car
      let targetPos = spot.look;
      let targetDist = spot.pos.distanceTo(carEntry.pos);
      if (targetDist < 340) {
        targetPos = carEntry.pos;
      } else {
        let bestD = 260;
        for (let i = 0; i < cars.entries.length; i++) {
          const e = cars.entries[i];
          if (e.status === 'out') continue;
          const d = spot.pos.distanceTo(e.pos);
          if (d < bestD) { bestD = d; targetPos = e.pos; targetDist = d; }
        }
      }

      camLookGoal.copy(targetPos);
      camLookGoal.y += 1.2;
      const panAlpha = camSnap ? 1 : Math.min(1, dtWall * 6.5);
      camLookCur.lerp(camLookGoal, panAlpha);

      const desiredFov = Math.max(28, Math.min(48, 52 - (targetDist / 16)));
      setFov(lastFov + (desiredFov - lastFov) * (camSnap ? 1 : Math.min(1, dtWall * 3.0)));
      camera.lookAt(camLookCur);
      camSnap = false;
    }
  }

  // --- HUD DOM References ---
  const elFlagPill = document.getElementById('flag-pill');
  const elFlagText = document.getElementById('flag-text');
  const elRaceTime = document.getElementById('race-time');
  const elRaceDur = document.getElementById('race-dur');
  const elTodClock = document.getElementById('tod-clock');
  const elWeatherTemp = document.getElementById('weather-temp');
  const elRainBadge = document.getElementById('rain-badge');
  const elSw = [document.getElementById('sw-0'), document.getElementById('sw-1'), document.getElementById('sw-2')];
  const elCamInd = document.getElementById('cam-indicator');
  const elCamIndText = document.getElementById('cam-indicator-text');
  const elToasts = document.getElementById('event-toasts');
  const elTowerWrap = document.getElementById('tower-wrap');
  const elTowerList = document.getElementById('tower-list');
  const elTowerToggle = document.getElementById('tower-toggle-btn');
  const elStaticSpot = document.getElementById('static-spot');
  const elPlayBtn = document.getElementById('play-btn');
  const elMobileSpeedBtn = document.getElementById('mobile-speed-btn');
  const elMobileOrderBtn = document.getElementById('mobile-order-btn');
  const elScrubberTrack = document.getElementById('scrubber-track');
  const elScrubberFill = document.getElementById('scrubber-fill');
  const elScrubberThumb = document.getElementById('scrubber-thumb');
  const elScrubberMarks = document.getElementById('scrubber-marks');
  const elCredit = document.getElementById('credit-line');

  // Selected car card refs
  const elCcSwatch = document.getElementById('cc-swatch');
  const elCcNum = document.getElementById('cc-num');
  const elCcName = document.getElementById('cc-name');
  const elCcCls = document.getElementById('cc-cls');
  const elCcTeam = document.getElementById('cc-team');
  const elCcSub = document.getElementById('cc-sub');
  const elCcSpeed = document.getElementById('cc-speed');
  const elCcPedal = document.getElementById('cc-pedal');
  const elCcTyre = document.getElementById('cc-tyre');
  const elCcTyreSub = document.getElementById('cc-tyre-sub');
  const elCcFuel = document.getElementById('cc-fuel');
  const elCcFuelSub = document.getElementById('cc-fuel-sub');
  const elCcStops = document.getElementById('cc-stops');
  const elCcStopsSub = document.getElementById('cc-stops-sub');

  // Populate static spots dropdown
  STATIC_SPOTS.forEach((sp, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = sp.name;
    elStaticSpot.appendChild(opt);
  });

  // Set duration & credit
  elRaceDur.textContent = fmtRaceTime(race.minutes * 60);
  elCredit.textContent = track.credit || '';

  // Pre-build 16 reusable timing-tower rows
  const rowPool = [];
  for (let i = 0; i < race.cars.length; i++) {
    const row = document.createElement('div');
    row.className = 'car-row';
    row.innerHTML =
      '<span class="row-pos"></span>' +
      '<span class="row-cls"></span>' +
      '<span class="row-num"></span>' +
      '<span class="row-code"><span class="team-dot"></span><span class="code-txt"></span></span>' +
      '<span class="row-gap"></span>' +
      '<span class="tyre-pill"></span>';
    row.addEventListener('click', () => {
      const id = Number(row.dataset.carId);
      selectCar(id, true);
      elTowerWrap.classList.remove('mobile-open');
    });
    elTowerList.appendChild(row);
    rowPool.push({
      el: row,
      pos: row.children[0],
      cls: row.children[1],
      num: row.children[2],
      dot: row.children[3].children[0],
      code: row.children[3].children[1],
      gap: row.children[4],
      tyre: row.children[5]
    });
  }

  // Paint subtle rain & safety-car markers on timeline scrubber once
  (function paintTimelineMarkers() {
    const samples = 120;
    const dur = PitFeed.duration;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < samples; i++) {
      const t = (i / samples) * dur;
      const st = PitFeed.at(t);
      const isSC = st.flag === 'safety';
      const rain = Math.max(st.weather.rain[0], st.weather.rain[1], st.weather.rain[2]);
      if (!isSC && rain < 0.2) continue;
      const bar = document.createElement('div');
      bar.style.position = 'absolute';
      bar.style.left = `${(i / samples) * 100}%`;
      bar.style.width = `${100 / samples + 0.3}%`;
      bar.style.top = '0';
      bar.style.bottom = '0';
      bar.style.background = isSC ? 'rgba(245, 158, 11, 0.72)' : 'rgba(56, 189, 248, 0.52)';
      frag.appendChild(bar);
    }
    elScrubberMarks.appendChild(frag);
  })();

  // Pre-build 2 reusable toast elements (zero DOM allocation during playback)
  const toastPool = [];
  for (let i = 0; i < 2; i++) {
    const div = document.createElement('div');
    div.className = 'event-toast';
    div.style.display = 'none';
    elToasts.appendChild(div);
    toastPool.push(div);
  }

  let lastToastEventsRef = null;
  function updateToasts(s) {
    if (s.events === lastToastEventsRef) return;
    lastToastEventsRef = s.events;
    const recent = [];
    for (let i = s.events.length - 1; i >= 0 && recent.length < 2; i--) {
      const ev = s.events[i];
      if (s.time - ev.time > 45) break;
      if (ev.type === 'say') continue;
      recent.push(ev);
    }
    for (let i = 0; i < 2; i++) {
      const div = toastPool[i];
      const ev = recent[recent.length - 1 - i];
      if (!ev) {
        if (div.style.display !== 'none') div.style.display = 'none';
        continue;
      }
      const cls = `event-toast t-${ev.type}`;
      if (div.className !== cls) div.className = cls;
      const carObj = ev.car != null ? race.cars[ev.car] : null;
      const txt = (carObj ? `#${carObj.number} ${carObj.code} · ` : '') + ev.text;
      if (div.textContent !== txt) div.textContent = txt;
      if (div.style.display !== '') div.style.display = '';
    }
  }

  function updateCamIndicator() {
    if (camMode === 'tv') {
      const c = race.cars[selectedCarId];
      const shot = tvSubMode === 'static' ? STATIC_SPOTS[tvSpotIdx].name : tvSubMode === 'heli' ? 'Heli' : 'Follow';
      elCamIndText.textContent = `TV · ${shot}${c ? ` · #${c.number} ${c.code}` : ''}${tvReason ? ` (${tvReason})` : ''}`;
      elCamInd.classList.add('visible');
    } else {
      elCamInd.classList.remove('visible');
    }
  }

  function updateHUD(s) {
    // Flag
    const flag = s.flag;
    elFlagPill.className = 'flag-pill' + (flag === 'safety' ? ' safety' : flag === 'chequered' ? ' chequered' : '');
    elFlagText.textContent = flag === 'safety' ? 'SAFETY CAR' : flag === 'chequered' ? 'FINISH' : 'GREEN';

    // Clocks & Weather
    elRaceTime.textContent = fmtRaceTime(s.time);
    elTodClock.textContent = fmtHour(s.hour);
    elWeatherTemp.textContent = `${Math.round(s.weather.air)}° / ${Math.round(s.weather.track)}°C`;

    let maxRain = 0;
    for (let i = 0; i < 3; i++) {
      elSw[i].style.width = `${Math.min(100, s.weather.wet[i] || 0)}%`;
      if (s.weather.rain[i] > maxRain) maxRain = s.weather.rain[i];
    }
    elRainBadge.textContent = maxRain >= 0.1 ? `${maxRain.toFixed(1)} mm/h` : '';

    // Scrubber
    const pct = PitFeed.duration > 0 ? (s.time / PitFeed.duration) * 100 : 0;
    elScrubberFill.style.width = `${pct}%`;
    elScrubberThumb.style.left = `${pct}%`;

    // Running order rows
    const useClass = classFilter !== 'all';
    let rIdx = 0;
    let selCar = null;
    for (let i = 0; i < s.cars.length; i++) {
      const c = s.cars[i];
      if (c.id === selectedCarId) selCar = c;
      if (useClass && c.class !== classFilter) continue;
      const row = rowPool[rIdx++];
      row.el.style.display = '';
      row.el.dataset.carId = c.id;
      row.el.className = 'car-row' + (c.id === selectedCarId ? ' selected' : '') + (c.status === 'out' ? ' out' : '');
      row.pos.textContent = useClass ? c.classPosition : c.position;
      row.cls.style.background = c.class === 'hypercar' ? 'var(--hyp)' : 'var(--gt3)';
      row.num.textContent = c.number;
      row.dot.style.background = cars.colorMap[c.id].css;
      if (c.team) {
        row.dot.className = 'team-dot ai';
        row.dot.textContent = c.team.slice(0, 1);
      } else {
        row.dot.className = 'team-dot';
        row.dot.textContent = '';
      }
      row.code.textContent = c.code;
      row.gap.textContent = fmtGap(c, useClass);
      row.gap.className = 'row-gap' + (c.status === 'pit' ? ' pit' : c.status === 'out' ? ' out' : '');
      const tk = c.tyre.kind;
      row.tyre.textContent = tk[0].toUpperCase();
      row.tyre.className = `tyre-pill tyre-${tk}`;
    }
    for (let i = rIdx; i < rowPool.length; i++) {
      rowPool[i].el.style.display = 'none';
    }

    // Selected car card
    if (selCar) {
      elCcSwatch.style.background = cars.colorMap[selCar.id].css;
      elCcNum.textContent = `#${selCar.number}`;
      elCcName.textContent = selCar.name;
      elCcCls.textContent = `${selCar.class === 'hypercar' ? 'HYP' : 'GT3'} P${selCar.classPosition}`;
      elCcCls.className = `cc-badge ${selCar.class === 'hypercar' ? 'hyp' : 'gt3'}`;
      elCcTeam.textContent = selCar.team && selCar.team !== selCar.name ? selCar.team : '';

      const gapStr = fmtGap(selCar, true);
      const penStr = selCar.penalty > 0 ? ` · +${selCar.penalty}s pen` : '';
      const sayStr = (selCar.says && s.time - selCar.saidAt < 45) ? ` · "${selCar.says}"` : '';
      elCcSub.textContent = `Lap ${selCar.lap} · ${gapStr}${penStr}${sayStr}`;

      elCcSpeed.textContent = `${selCar.speed}`;
      elCcPedal.className = `cc-pedal-fill ${selCar.pedal}`;

      const maxWear = Math.max(...selCar.tyre.wear);
      const avgTemp = Math.round((selCar.tyre.temp[0] + selCar.tyre.temp[1] + selCar.tyre.temp[2] + selCar.tyre.temp[3]) / 4);
      elCcTyre.textContent = `${selCar.tyre.kind[0].toUpperCase()} · ${selCar.tyre.laps}L`;
      elCcTyreSub.textContent = `${Math.round(maxWear)}% · ${avgTemp}°C`;

      elCcFuel.textContent = `${selCar.fuel.toFixed(1)}L`;
      elCcFuelSub.textContent = selCar.fuelLaps != null ? `${selCar.fuelLaps.toFixed(1)} laps` : 'Fuel';

      elCcStops.textContent = `${selCar.stops}`;
      elCcStopsSub.textContent = selCar.damage > 2 ? `${selCar.damage}% dmg` : 'Stops';
    }

    updateToasts(s);
    updateCamIndicator();
  }

  // --- Interaction Handlers ---
  function setCameraMode(mode) {
    camMode = mode;
    document.querySelectorAll('#cam-group .btn').forEach(b => {
      b.classList.toggle('active', b.dataset.cam === mode);
    });
    elStaticSpot.classList.toggle('visible', mode === 'static');
    if (mode === 'circuit') {
      setCircuitDefaultView();
    } else {
      camSnap = true;
    }
    updateCamIndicator();
    requestRender();
  }

  function selectCar(id, switchFromTV) {
    if (id == null) return;
    selectedCarId = id;
    if (switchFromTV && camMode === 'tv') {
      setCameraMode('follow');
    } else {
      camSnap = true;
    }
    updateHUD(latestState);
    requestRender();
  }

  function setSpeedUI(spd) {
    PitFeed.setSpeed(spd);
    document.querySelectorAll('#speed-group .btn').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.speed) === spd);
    });
    elMobileSpeedBtn.textContent = `${spd}x`;
  }

  function syncPlayUI() {
    elPlayBtn.textContent = PitFeed.playing ? '❚❚' : '▶';
  }

  function requestRender() {
    needsRender = true;
  }

  // Wire buttons
  document.querySelectorAll('#cam-group .btn').forEach(btn => {
    btn.addEventListener('click', () => setCameraMode(btn.dataset.cam));
  });

  elStaticSpot.addEventListener('change', () => {
    staticSpotIdx = Number(elStaticSpot.value);
    camSnap = true;
    requestRender();
  });

  elPlayBtn.addEventListener('click', () => {
    if (PitFeed.playing) PitFeed.pause();
    else PitFeed.play();
    syncPlayUI();
    requestRender();
  });

  const SPEEDS = [1, 2, 5, 10, 30, 60];
  document.querySelectorAll('#speed-group .btn').forEach(btn => {
    btn.addEventListener('click', () => setSpeedUI(Number(btn.dataset.speed)));
  });

  elMobileSpeedBtn.addEventListener('click', () => {
    const idx = SPEEDS.indexOf(PitFeed.speed);
    setSpeedUI(SPEEDS[(idx + 1) % SPEEDS.length]);
  });

  elMobileOrderBtn.addEventListener('click', () => {
    elTowerWrap.classList.toggle('mobile-open');
  });

  elTowerToggle.addEventListener('click', () => {
    const col = elTowerWrap.classList.toggle('collapsed');
    elTowerToggle.textContent = col ? '›' : '‹';
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      classFilter = btn.dataset.filter;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      updateHUD(latestState);
    });
  });

  // Scrubber drag & click
  let scrubbing = false;
  function seekFromEvent(e) {
    const rect = elScrubberTrack.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    PitFeed.seek(pct * PitFeed.duration);
    camSnap = true;
    requestRender();
  }
  elScrubberTrack.addEventListener('pointerdown', e => {
    scrubbing = true;
    elScrubberTrack.setPointerCapture(e.pointerId);
    seekFromEvent(e);
  });
  elScrubberTrack.addEventListener('pointermove', e => {
    if (scrubbing) seekFromEvent(e);
  });
  elScrubberTrack.addEventListener('pointerup', () => { scrubbing = false; });

  // 3D canvas car picking (distinguish click/tap from OrbitControls drag)
  let downX = 0, downY = 0;
  renderer.domElement.addEventListener('pointerdown', e => {
    downX = e.clientX;
    downY = e.clientY;
  });
  renderer.domElement.addEventListener('pointerup', e => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 7) return;
    const hitId = cars.pickCar(e.clientX, e.clientY, renderer.domElement, camera);
    if (hitId != null) {
      selectCar(hitId, true);
    }
  });

  controls.addEventListener('start', () => { orbitDragging = true; requestRender(); });
  controls.addEventListener('end', () => { orbitDragging = false; });
  controls.addEventListener('change', () => { requestRender(); });

  // Keyboard shortcuts
  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (PitFeed.playing) PitFeed.pause(); else PitFeed.play();
      syncPlayUI();
      requestRender();
    } else if (e.key === '1') setCameraMode('tv');
    else if (e.key === '2') setCameraMode('follow');
    else if (e.key === '3') setCameraMode('heli');
    else if (e.key === '4') setCameraMode('static');
    else if (e.key === '5') setCameraMode('circuit');
    else if (e.key === ']' || e.key === '[') {
      const idx = latestState.cars.findIndex(c => c.id === selectedCarId);
      const next = (idx + (e.key === ']' ? 1 : -1) + latestState.cars.length) % latestState.cars.length;
      selectCar(latestState.cars[next].id, false);
    } else if (e.key === '+' || e.key === '=') {
      const idx = SPEEDS.indexOf(PitFeed.speed);
      if (idx < SPEEDS.length - 1) setSpeedUI(SPEEDS[idx + 1]);
    } else if (e.key === '-') {
      const idx = SPEEDS.indexOf(PitFeed.speed);
      if (idx > 0) setSpeedUI(SPEEDS[idx - 1]);
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    requestRender();
  });

  world.onAssetReady = () => requestRender();

  // --- Feed Subscription & Render Loop ---
  PitFeed.onFrame(s => {
    latestState = s;
    syncPlayUI();
    needsRender = true;
  });

  function renderOneFrame(now) {
    const dtWall = Math.min(0.1, Math.max(0.001, (now - lastWallMs) / 1000));
    lastWallMs = now;
    const t0 = performance.now();

    const s = latestState;
    world.updateEnvironment(s.hour, s.weather);

    if (camMode === 'tv' && PitFeed.playing) {
      updateTVDirector(s, dtWall);
    }

    const activeMode = camMode === 'tv' ? tvSubMode : camMode;
    cars.update(s, dtWall, selectedCarId, activeMode !== 'follow');
    updateCamera(s, dtWall);

    const maxRain = Math.max(s.weather.rain[0], s.weather.rain[1], s.weather.rain[2]);
    cars.updateRain(camera.position, maxRain, dtWall);

    renderer.render(scene, camera);

    // Throttle HUD DOM updates to ~5 Hz while playing, immediate when paused/seeking
    if (!PitFeed.playing || now - lastHudMs >= 190) {
      lastHudMs = now;
      updateHUD(s);
    }

    // Adaptive quality check while playing (hysteresis-stable so it never oscillates)
    if (PitFeed.playing) {
      const frameWork = performance.now() - t0;
      emaFrameMs = emaFrameMs * 0.92 + (dtWall * 1000) * 0.08;
      if (emaFrameMs > 28 || frameWork > 8) {
        highLoadAccum += dtWall;
        lowLoadAccum = 0;
        if (highLoadAccum > 1.0 && qualityTier < 3) {
          applyQualityTier(qualityTier + 1);
          highLoadAccum = 0;
        }
      } else if (emaFrameMs < 15 && frameWork < 2.8) {
        lowLoadAccum += dtWall;
        highLoadAccum = 0;
        if (lowLoadAccum > 10.0 && qualityTier > 0) {
          applyQualityTier(qualityTier - 1);
          lowLoadAccum = 0;
        }
      }
    }
  }

  function tick(now) {
    requestAnimationFrame(tick);
    if (!PitFeed.playing && !needsRender && !orbitDragging) {
      lastWallMs = now;
      return;
    }
    needsRender = false;
    renderOneFrame(now);
  }

  // Expose minimal debug hook for verification script (camera switching)
  window.__pitViewer = {
    setCameraMode,
    setStaticSpot(i) { staticSpotIdx = i; elStaticSpot.value = i; camSnap = true; requestRender(); },
    selectCar
  };

  // Start playing at 1x on load
  PitFeed.play();
  syncPlayUI();
  updateHUD(latestState);
  requestAnimationFrame(tick);
})();
