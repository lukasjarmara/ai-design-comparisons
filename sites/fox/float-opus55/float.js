(() => {
  const root = document.documentElement;
  const canvas = document.getElementById('gl');
  if (!window.THREE || !window.FoxAdapter) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { return; }
  root.classList.add('gl');
  canvas.addEventListener('webglcontextlost', () => { root.classList.remove('gl'); running = false; });

  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t);
  const span = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const D = Math.PI / 180;

  /* scene: one world unit is one CSS pixel at z = 0 */
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.localClippingEnabled = true;
  const scene = new THREE.Scene();
  scene.environment = FoxAdapter.createStudioEnvironment(renderer);
  scene.environmentIntensity = 1;
  const key = new THREE.DirectionalLight(0xffffff, 2.8);
  key.position.set(-150, 260, 260);
  const rim = new THREE.DirectionalLight(0xffffff, 1.3);
  rim.position.set(260, 60, 120);
  scene.add(key, rim);
  const FOV = 24;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 12000);
  const fox = FoxAdapter.create({ center: true });
  scene.add(fox.root);

  /* keeps only the vented head while the body slides into the dashboard */
  const headPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e6);
  const mats = new Set();
  fox.root.traverse(o => o.material && [].concat(o.material).forEach(m => mats.add(m)));
  mats.forEach(m => { m.clippingPlanes = [...(m.clippingPlanes || []), headPlane]; });

  /* the plate is lacquered black, so hold its reflections down */
  fox.plate.traverse(o => o.material && [].concat(o.material).forEach(m => { m.envMapIntensity = .5; }));

  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(22,19,15,.46)'); gr.addColorStop(.45, 'rgba(22,19,15,.24)'); gr.addColorStop(1, 'rgba(22,19,15,0)');
  sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.renderOrder = -1;
  scene.add(shadow);

  /* a pose: rotation in degrees, size as a share of the stage, offsets of the loose parts in mm */
  const BASE = { rx: 60, ry: 0, rz: 0, size: 1, ox: 0, oy: 0, plateY: 0, plateZ: 0, boxY: 0, boxZ: 0, box: 1, heat: 0, head: 0, alpha: 1, tags: 0, dock: 0 };
  const pose = o => ({ ...BASE, ...o });
  const blend = (a, b, t) => {
    const r = {};
    for (const k in BASE) r[k] = mix(a[k], b[k], t);
    r.q = quat(a).slerp(quat(b), t);
    return r;
  };
  const quat = p => p.q ? p.q.clone() : new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rx * D, p.ry * D, p.rz * D));

  const DETAILS = [
    pose({ rx: 34, ry: 152, rz: 0, size: 1.04 }),
    pose({ rx: 62, ry: 192, rz: 4, size: .88, oy: .07, plateY: 34, plateZ: 26, boxY: 20, boxZ: 26 }),
    pose({ rx: 58, ry: 216, rz: 6, size: .98 }),
    pose({ rx: 26, ry: 122, rz: 0, size: .95 })
  ];
  let detail = 0, detailMix = pose(DETAILS[0]), chosen = false;
  detailMix.q = quat(DETAILS[0]);

  const narrow = () => innerWidth <= 820;
  const ACTS = {
    hero: () => pose({ rx: 52, ry: -26, rz: -3, size: narrow() ? .98 : 1.12 }),
    cooling: p => {
      const open = span(p, 0, .3) * (1 - span(p, .62, .82));
      return pose({ rx: mix(44, 26, open), ry: mix(24, 33, open), size: mix(1, narrow() ? .69 : .8, open), ox: (narrow() ? -.2 : -.14) * open, oy: .14 * open,
        plateY: 92 * open, boxY: 46 * open, tags: span(open, .75, 1), heat: span(p, .8, .95) * .75 });
    },
    holder: () => ({ ...detailMix, size: detailMix.size * (narrow() ? .86 : 1) }),
    tbox: p => pose({ rx: mix(40, 50, p), ry: mix(-30, -18, p), size: narrow() ? .6 : .7, ox: .13, oy: .02, boxY: 62, plateY: 22, plateZ: 112 }),
    dock: p => {
      return pose({ rx: 79.3, ry: 174.6, rz: 32, dock: 1, head: span(p, .02, .3), alpha: 1 - span(p, .3, .42) });
    },
    read: p => pose({ rx: 52, ry: -30 + 360 * p, size: .92 }),
    close: () => pose({ rx: 44, ry: 24, rz: 0, size: narrow() ? .98 : 1.1, box: 0 })
  };

  /* stops along the page */
  const main = $('main'), svg = $('#trail'), tags = $$('#tags span'), photo = $('.photo'), photoImg = $('.photo img');
  const IMG = { w: 1153, h: 768, cx: 523.9, cy: 245, s: 3.825, fx: 498, fy: 435 };
  let stops = [], legs = [], vw = 0, vh = 0, dockAt = null;

  function measure() {
    vw = root.clientWidth; vh = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, narrow() ? 1.75 : 2));
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.position.z = vh / 2 / Math.tan(FOV / 2 * D);
    camera.updateProjectionMatrix();

    const y0 = scrollY, mainTop = main.getBoundingClientRect().top + y0;
    /* the photo takes the stage's height on phones */
    const ds = $('[data-stop=dock] .stage'), dsec = $('[data-stop=dock]');
    if (narrow()) photo.style.setProperty('--ph', ds.offsetHeight + 12 + 'px'); else photo.style.removeProperty('--ph');

    stops = $$('[data-stop]').map(el => {
      const name = el.dataset.stop, stage = $('.stage', el), pin = name === 'read' ? stage : $('.front', el);
      if (!stage.offsetWidth) return null;
      const sec = el.getBoundingClientRect(), top = sec.top + y0, H = sec.height;
      const r = stage.getBoundingClientRect(), pr = pin.getBoundingClientRect();
      const pinned = getComputedStyle(pin).position === 'sticky';
      let cx = r.left + r.width / 2, cy = r.top - pr.top + r.height / 2, w = r.width, h = r.height;
      if (name === 'dock') {
        const b = photo.getBoundingClientRect(), bp = $('.back', el).getBoundingClientRect();
        const k = Math.max(b.width / IMG.w, b.height / IMG.h);
        const ix = b.left + (b.width - IMG.w * k) * .38, iy = b.top - bp.top + (b.height - IMG.h * k) * .62;
        cx = ix + IMG.cx * k; cy = iy + IMG.cy * k;
        dockAt = { k: IMG.s * k, x: ix + IMG.fx * k - b.left, y: iy + IMG.fy * k - (b.top - bp.top), R: Math.hypot(b.width, b.height) };
      }
      let s0, s1;
      if (pinned) { s0 = top; s1 = Math.max(top, top + H - vh); }
      else { const c = top + cy - vh * .5; s0 = Math.max(0, c - vh * .2); s1 = Math.max(s0, c + vh * .22); }
      return { el, name, act: ACTS[name], pinned, top, s0, s1, cx, cy, w, h, rel: cy,
        yIn: (pinned ? s0 + cy : top + cy) - mainTop, yOut: (pinned ? s1 + cy : top + cy) - mainTop,
        c: getComputedStyle(el).getPropertyValue('--c').trim() };
    }).filter(Boolean);

    svg.replaceChildren();
    legs = stops.slice(1).map((b, i) => {
      const a = stops[i], dy = b.yIn - a.yOut;
      const skips = b.name === 'close' && a.name === 'dock';
      const P = [[a.cx, a.yOut], [a.cx, a.yOut + dy * .55], [b.cx, b.yIn - dy * .55], [b.cx, b.yIn]];
      const at = t => { const m = 1 - t; return [0, 1].map(k => m * m * m * P[k === 0 ? 0 : 0][k] + 3 * m * m * t * P[1][k] + 3 * m * t * t * P[2][k] + t * t * t * P[3][k]); };
      const leg = { a, b, at, skips, len: [0], total: 0, line: null };
      let q = at(0);
      for (let j = 1; j <= 60; j++) { const n = at(j / 60); leg.total += Math.hypot(n[0] - q[0], n[1] - q[1]); leg.len.push(leg.total); q = n; }
      if (!skips) {
        const d = `M${P[0]}C${P[1]} ${P[2]} ${P[3]}`, w = narrow() ? 11 : 18;
        const colour = b.name === 'read' ? a.c : b.name === 'tbox' ? a.c : b.c;
        leg.line = [[w * 3, '#fff'], [w, colour]].map(([sw, c]) => {
          const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          el.setAttribute('d', d); el.setAttribute('stroke', c); el.setAttribute('stroke-width', sw);
          el.style.strokeDasharray = leg.total + ' ' + (leg.total + 10);
          svg.append(el); return el;
        });
      }
      return leg;
    });
    /* while a stop is pinned the trail keeps running down to the adapter */
    stops.forEach((rd, i) => {
      const L = rd.yOut - rd.yIn, w = narrow() ? 11 : 18;
      if (i === 0 || L < 2 || rd.name === 'dock' || (rd.name === 'close' && !legs[i - 1].line)) return;
      const prev = stops[i - 1], c0 = rd.name === 'read' ? prev.c : rd.name === 'tbox' ? prev.c : rd.c;
      rd.line = [[w * 3, '#fff'], [w, c0]].map(([sw, c]) => {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        el.setAttribute('d', `M${rd.cx} ${rd.yIn}V${rd.yOut}`); el.setAttribute('stroke', c); el.setAttribute('stroke-width', sw);
        el.style.strokeDasharray = L + ' ' + (L + 10); svg.append(el); return el;
      });
      rd.L = L;
    });
    dirty = true;
  }

  const unit = s => Math.min(s.w / 150, s.h / 150);
  const place = (s, st) => {
    if (st.dock > .5 && s.name === 'dock') return { k: dockAt.k, x: 0, y: 0 };
    return { k: unit(s) * st.size, x: st.ox * s.w, y: st.oy * s.h };
  };

  let pos = scrollY, dirty = true, running = true, bob = 0, last = 0;
  let turn = 0, turnTo = 0;
  const v = new THREE.Vector3(), yq = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const target = scrollY, before = pos;
    pos = still.matches ? target : mix(pos, target, 1 - Math.exp(-dt * 11));
    if (Math.abs(pos - target) < .2) pos = target;
    turn = mix(turn, turnTo, 1 - Math.exp(-dt * 9));
    if (!dragging) turnTo *= Math.exp(-dt * 1.1);
    if (!still.matches) bob += dt;
    stepDetail(dt);
    if (still.matches && pos === before && !dirty && Math.abs(turn - turnTo) < 1e-3 && !detailMoving) return;
    dirty = false;
    draw(now / 1000);
  }

  let detailMoving = false;
  function stepDetail(dt) {
    const to = DETAILS[detail], t = still.matches ? 1 : 1 - Math.exp(-dt * 5);
    const n = blend(detailMix, to, t);
    detailMoving = detailMix.q.angleTo(quat(to)) > .002;
    detailMix = n;
  }

  function draw(time) {
    if (!stops.length) return;
    const mainTop = main.getBoundingClientRect().top;
    let i = stops.findIndex(s => pos <= s.s1);
    if (i < 0) i = stops.length - 1;
    const s = stops[i];
    let st, pl, x, y, travel = 0, dockP = 0;

    const local = (s, y) => clamp((y - s.s0) / Math.max(1, s.s1 - s.s0));
    if (i === 0 || pos >= s.s0 ) {
      const p = local(s, pos);
      st = s.act(p); pl = place(s, st);
      x = s.cx + pl.x;
      const live = scrollY;
      y = (s.pinned ? clamp(live, s.s0, s.s1) - live + s.rel : s.top - live + s.rel) + pl.y;
    } else {
      const leg = legs[i - 1], a = leg.a, b = leg.b;
      const t = clamp((pos - a.s1) / Math.max(1, b.s0 - a.s1));
      const A = a.act(1), B = b.act(0), pa = place(a, A), pb = place(b, B), e = ease(t);
      st = blend(A, B, e);
      pl = { k: mix(pa.k, pb.k, e) };
      const p = leg.at(t);
      x = p[0] + mix(pa.x, pb.x, e); y = mainTop + p[1] + mix(pa.y, pb.y, e);
      travel = Math.sin(t * Math.PI);
      st.alpha = A.alpha < .5 ? span(t, .03, .12) : 1;
      if (A.head) st.head = A.head * (1 - span(t, .1, .5));
      if (leg.skips) st.alpha = span(t, .86, .97);
    }

    /* trail is painted behind the adapter as it goes */
    legs.forEach((leg, j) => {
      if (!leg.line) return;
      const t = clamp((pos - leg.a.s1) / Math.max(1, leg.b.s0 - leg.a.s1)) * 60, f = Math.floor(t);
      const l = mix(leg.len[f], leg.len[Math.min(60, f + 1)], t - f);
      leg.line.forEach(p => { p.style.strokeDashoffset = leg.total - l; p.style.visibility = l > (leg.a.name === 'dock' ? leg.total * .05 : 1) ? 'visible' : 'hidden'; });
    });
    stops.forEach(rd => rd.line && rd.line.forEach(p => { p.style.strokeDashoffset = rd.L * (1 - clamp((pos - rd.s0) / Math.max(1, rd.s1 - rd.s0))); p.style.visibility = pos > rd.s0 + 1 ? 'visible' : 'hidden'; }));

    /* the car appears around the docked adapter */
    const dk = stops.find(s => s.name === 'dock');
    if (dk) {
      dockP = local(dk, pos);
      const r = pos > dk.s1 ? 1 : span(dockP, .16, .7);
      photo.style.setProperty('--r', r * dockAt.R + 'px');
      const into = legs.find(l => l.b === dk);
      if (into) into.line.forEach(p => { p.style.opacity = 1 - span(dockP, .1, .28); });
      photo.style.setProperty('--x', dockAt.x + 'px'); photo.style.setProperty('--y', dockAt.y + 'px');
    }

    const free = 1 - st.dock;
    const k = pl.k * (1 + .06 * travel);
    const lift = Math.sin(bob * 1.25) * 7 * free;
    const g = fox.root;
    g.position.set(x - vw / 2, vh / 2 - y + lift, 0);
    g.quaternion.copy(st.q || quat(st));
    g.quaternion.multiply(yq.setFromAxisAngle(UP, (turn + Math.sin(bob * .7) * .05) * free + (still.matches ? 0 : travel * .5)));
    g.scale.setScalar(k);

    fox.plate.position.set(0, 20.4 + st.plateY, st.plateZ);
    fox.tbox.position.set(0, 11.2 + st.boxY, st.boxZ);
    fox.setTboxOpacity(st.box);
    fox.setHeat(st.heat, time);
    g.updateMatrixWorld(true);

    if (st.head > .001) {
      const z = mix(50, -56, st.head);
      headPlane.normal.set(0, 0, -1).transformDirection(fox.assembly.matrixWorld);
      headPlane.constant = -headPlane.normal.dot(v.set(0, 0, z).applyMatrix4(fox.assembly.matrixWorld));
    } else { headPlane.normal.set(0, 0, -1); headPlane.constant = 1e6; }

    shadow.visible = st.alpha > .02 && free > .02;
    shadow.material.opacity = free * st.alpha * clamp(y / (vh * .28));
    shadow.position.set(g.position.x + 14, vh / 2 - y - 58 * k - 26 - lift, -170 * k);
    shadow.scale.set(205 * k, 120 * k, 1);

    canvas.style.opacity = st.alpha;
    const off = y < -vh * .6 || y > vh * 1.6 || st.alpha < .01;
    if (off) renderer.clear(); else renderer.render(scene, camera);

    const tagged = st.tags > .01;
    [[46, 20.8, fox.plate], [42, 8, fox.tbox], [54, 14, fox.holder]].forEach(([px, py, part], n) => {
      const el = tags[n];
      el.style.opacity = st.tags;
      if (!tagged) return;
      v.set(px, n === 0 ? 0 : py, n === 2 ? 20 : 10);
      part.localToWorld(v); v.project(camera);
      el.style.transform = `translate(${(v.x + 1) / 2 * vw + 6}px,${(1 - v.y) / 2 * vh - 10}px)`;
    });

    const h = stops.find(s => s.name === 'holder');
    if (h && h.pinned && !chosen) {
      const p = (pos - h.s0) / Math.max(1, h.s1 - h.s0);
      pick(clamp(Math.floor(p * 4), 0, 3));
    }
    if (h && (pos < h.s0 - vh || pos > h.s1 + vh)) chosen = false;
  }

  const buttons = $$('.details button');
  function pick(n) {
    if (n === detail) return;
    detail = n;
    buttons.forEach((b, j) => b.setAttribute('aria-expanded', j === n));
  }
  buttons.forEach((b, n) => b.addEventListener('click', () => { chosen = true; pick(n); dirty = true; }));

  /* drag to turn */
  let dragging = false, grab = 0;
  $$('.stage').forEach(el => {
    el.addEventListener('pointerdown', e => { if (e.button) return; dragging = true; grab = e.clientX - turnTo * 160; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
    el.addEventListener('pointermove', e => { if (dragging) turnTo = (e.clientX - grab) / 160; });
    const end = () => { dragging = false; turnTo = Math.atan2(Math.sin(turnTo), Math.cos(turnTo)); turn = Math.atan2(Math.sin(turn), Math.cos(turn)); el.classList.remove('drag'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  });

  new ResizeObserver(measure).observe(main);
  addEventListener('resize', measure);
  document.fonts && document.fonts.ready.then(measure);
  fox.ready.then(() => { dirty = true; });
  measure();
  requestAnimationFrame(frame);
})();
