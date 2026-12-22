(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 820px) and (min-height: 521px)');
  const PAINT = { orange: '#e9611f', yellow: '#d3cb3c' };
  const mix = (a, b, t) => a + (b - a) * t, clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t));
  const ease = t => t * t * (3 - 2 * t);

  /* Navigation */
  const nav = $('.nav'), burger = $('.burger');
  const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.onclick = () => menu(!nav.classList.contains('open'));
  $('#menu').addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  /* 3D tour */
  const stage = $('#tour'), view = $('#view'), chapters = $$('.ch'), goes = $$('[data-go]');
  // white coat over paint: edge height, centre height (% of the screen)
  const COAT = [[52, 84], [112, 112], [-14, -14], [-14, -14], [112, 112]], COAT_S = [[44, 66], [112, 112], [-14, -14], [-14, -14], [112, 112]];
  const FRAME = [
    { x: .5, y: .618, w: .8, h: .67 }, { x: .665, y: .48, w: .56, h: .8 }, { x: .67, y: .49, w: .56, h: .88 }, { x: .67, y: .49, w: .56, h: .88 }, { x: .735, y: .49, w: .47, h: .8 }];
  const FRAME_S = [
    { x: .5, y: .43, w: .86, h: .42 }, { x: .5, y: .33, w: .86, h: .45 }, { x: .5, y: .325, w: .98, h: .49 }, { x: .5, y: .325, w: .98, h: .49 }, { x: .5, y: .335, w: .92, h: .5 }];
  const SHORT = { x: 1, y: .87, w: 1, h: .8 }; // small and short phones: lift the model clear of the copy
  let scene = null, shown = 0, active = -1, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0, drag = null, tags = [], visible = true;

  const range = () => stage.offsetHeight - innerHeight;
  const raw = () => clamp(-stage.getBoundingClientRect().top / range()) * 4;
  // Each chapter holds still for part of its scroll, then hands over
  const settle = r => { if (calm.matches) return Math.round(r); const i = Math.min(3, Math.floor(r)); return i + ease(clamp((r - i - .22) / .56)); };
  const go = i => scrollTo({ top: scrollY + stage.getBoundingClientRect().top + range() * i / 4, behavior: calm.matches ? 'auto' : 'smooth' });
  goes.forEach(b => b.onclick = () => go(+b.dataset.go));

  function setActive(i) {
    if (i === active) return; active = i;
    chapters.forEach((c, k) => { c.classList.toggle('on', k === i); c.inert = k !== i; });
    goes.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    // a new chapter brings the model back to its own best angle
    tYaw = 0; yaw = ((yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; tPitch = 0;
  }
  function coat(c) {
    const i = Math.min(3, Math.floor(c)), f = c - i, C = small.matches ? COAT_S : COAT;
    const e = mix(C[i][0], C[i + 1][0], f), m = mix(C[i][1], C[i + 1][1], f);
    $('#coat').setAttribute('d', `M0 -20H100V${e}C84 ${e} 75 ${m} 60 ${m}H40C25 ${m} 16 ${e} 0 ${e}Z`);
  }
  function placeTags() {
    const W = scene.state.W, H = scene.state.H, k = small.matches ? .5 : 1;
    const calmPose = Math.abs(yaw) < .3 && Math.abs(pitch) < .25;
    tags.forEach(t => {
      const on = calmPose && Math.abs(shown - t.ch) < .06;
      t.el.classList.toggle('on', on); t.g.classList.toggle('on', on); if (!on) return;
      const p = scene.anchor(t.at), w = t.el.offsetWidth, h = t.el.offsetHeight;
      const x = clamp(p.x + t.dx * k, w / 2 + 12, W - w / 2 - 12), y = clamp(p.y + t.dy * k, 80, H - 90);
      t.el.style.transform = `translate(${x - w / 2}px,${y - h / 2}px)`;
      t.line.setAttribute('x1', p.x); t.line.setAttribute('y1', p.y); t.line.setAttribute('x2', x); t.line.setAttribute('y2', y);
      t.dot.setAttribute('cx', p.x); t.dot.setAttribute('cy', p.y);
    });
  }
  let last = 0;
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!visible) return;
    const target = settle(raw()), k = calm.matches ? 1 : 1 - Math.exp(-dt * 11);
    const before = [shown, yaw, pitch];
    shown = Math.abs(target - shown) < .0008 ? target : mix(shown, target, k);
    setActive(Math.round(target));
    if (!drag) { const q = calm.matches ? 1 : 1 - Math.exp(-dt * 7); yaw = Math.abs(tYaw - yaw) < .0008 ? tYaw : mix(yaw, tYaw, q); pitch = Math.abs(tPitch - pitch) < .0008 ? tPitch : mix(pitch, tPitch, q); }
    if (before[0] !== shown || before[1] !== yaw || before[2] !== pitch) scene.invalidate();
    const s = scene.state, F = small.matches ? FRAME_S : FRAME, short = small.matches && s.H < 740, i = Math.min(3, Math.floor(shown)), f = shown - i;
    s.chapter = shown; s.yaw = yaw; s.pitch = pitch; s.shade = small.matches ? .08 : .22;
    s.frame = Object.fromEntries(['x', 'y', 'w', 'h'].map(n => [n, mix(F[i][n], F[i + 1][n], f) * (short ? SHORT[n] : 1)]));
    if (scene.render()) { coat(shown); placeTags(); }
  }

  function controls() {
    
    view.addEventListener('pointerdown', e => {
      if (e.button) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, v: 0 }; view.setPointerCapture(e.pointerId);
    });
    view.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.v = dx;
      yaw += dx * .009; pitch = clamp(pitch + dy * .006, -.7, .7); tYaw = yaw; tPitch = pitch; scene.invalidate();
    });
    const end = e => { if (!drag || e.pointerId !== drag.id) return; if (!calm.matches && e.type === 'pointerup') tYaw = yaw + clamp(drag.v, -30, 30) * .03; drag = null; };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => view.addEventListener(n, end));
    view.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-.35, 0], ArrowRight: [.35, 0], ArrowUp: [0, -.2], ArrowDown: [0, .2] }[e.key]; if (!d) return;
      e.preventDefault(); tYaw += d[0]; tPitch = clamp(tPitch + d[1], -.7, .7);
    });
    $$('[data-turn]').forEach(b => b.onclick = () => { tYaw += b.dataset.turn * Math.PI / 4; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; scene.invalidate(); }).observe(stage);
    scene.el.addEventListener('webglcontextlost', e => { e.preventDefault(); fallback(); });
    addEventListener('resize', () => scene.invalidate()); small.addEventListener('change', () => scene.invalidate());
  }
  function buildTags() {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); $('.tags').prepend(svg);
    tags = $$('.tag').map(el => {
      const g = document.createElementNS(NS, 'g'), line = document.createElementNS(NS, 'line'), dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', 5); g.append(line, dot); svg.append(g);
      return { el, g, line, dot, ch: +el.dataset.ch, at: el.dataset.at, dx: +el.dataset.dx, dy: +el.dataset.dy };
    });
  }
  let failed = false;
  function fallback() {
    if (failed) return; failed = true; visible = false;
    root.classList.add('html-static'); chapters.forEach(c => { c.inert = false; });
  }
  coat(0); setActive(0);
  (window.FoxScene ? FoxScene.create(view, { paint: PAINT.orange }) : Promise.reject(new Error('3D library missing'))).then(s => {
    scene = s; shown = settle(raw()); buildTags(); controls(); applyPaint();
    if (!calm.matches && shown < .1) yaw = -1.1; // one opening turn into the hero pose
    requestAnimationFrame(tick);
  }).catch(fallback);

  /* Buzz colour */
  function applyPaint() {
    const v = $('[name=paint]:checked').value; root.dataset.paint = v; if (scene) scene.setPaint(PAINT[v]);
  }
  $$('[name=paint]').forEach(i => i.onchange = applyPaint); applyPaint();
  const solid = () => nav.classList.toggle('solid', failed || stage.getBoundingClientRect().bottom < 80);
  addEventListener('scroll', solid, { passive: true }); solid();

  /* Fit check */
  const form = $('#fitForm'), verdict = $('#verdict');
  const buy = '<a class="btn" href="#buy">Buy the adapter</a>', get = '<a class="btn" href="#tbox">Which Tbox to get</a>';
  form.onsubmit = e => e.preventDefault();
  form.onchange = () => {
    const car = form.car.value, box = form.box.value; let no = false, h, p, a = '';
    if (car === 'no') { no = true; h = 'It won’t fit another car'; p = 'The adapter is designed only for the phone pocket of the ID. Buzz.'; }
    else if (box === 'other') { no = true; h = 'Only the Carlinkit Tbox fits'; p = 'It is the only box tested to be compatible with the adapter.'; a = '<a class="btn btn-o" style="color:inherit;border-color:currentColor" href="#tbox">Which Tbox to get</a>'; }
    else if (!box) { h = 'Your Buzz fits'; p = 'Long, short and GTX versions are all fine. Now pick your box.'; }
    else if (!car) { h = box === 'yes' ? 'You have the right box' : 'You’ll need a Carlinkit Tbox'; p = 'Now pick your car.'; }
    else if (box === 'none') { h = 'Your Buzz fits. You still need a Tbox'; p = 'The Carlinkit Tbox is sold separately and is not in our package.'; a = get; }
    else { h = 'It fits'; p = 'Your Tbox slides into the holder and the kit goes into the phone pocket.'; a = buy; }
    verdict.classList.toggle('no', no); verdict.innerHTML = `<h3>${h}</h3><p>${p}</p>${a}`;
  };

  /* Apps */
  const APPS = [['maps', 'Google Maps'], ['waze', 'Waze'], ['abrp', 'A Better Routeplanner'], ['ionity', 'IONITY'], ['scanner', 'Car Scanner'], ['park4night', 'park4night'], ['youtube', 'YouTube'], ['netflix', 'Netflix'], ['spotify', 'Spotify'], ['chatgpt', 'ChatGPT'], ['chrome', 'Chrome'], ['play', 'Google Play']];
  const icons = $('#icons'), shot = $('#appShot'); let want = '';
  APPS.forEach(([id, name], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.title = name; b.setAttribute('aria-pressed', !i);
    b.innerHTML = `<img src="assets/icon-${id}.webp" width="66" height="66" alt="${name}">`;
    b.onclick = () => {
      $$('button', icons).forEach(x => x.setAttribute('aria-pressed', x === b)); want = id;
      const n = new Image(); n.src = `assets/app-${id}.webp`;
      const show = () => { if (want === id) { shot.src = n.src; shot.alt = `${name} open on the ID. Buzz touchscreen`; $('#appName').textContent = name; } };
      n.decode().then(show, show);
    };
    icons.append(b);
  });
})();
