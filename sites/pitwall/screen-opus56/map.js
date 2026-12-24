/* The circuit: whole track in relief, or a close view that follows one car. */
window.TrackMap = (canvas, onPick) => {
  const T = PitFeed.track, N = T.x.length, L = T.length, ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const zMin = Math.min(...T.height), ANG = Math.PI / 2 + .1, CA = Math.cos(ANG), SA = Math.sin(ANG), TILT = .72;
  // world to unscaled screen: rotated so the long side lies flat, then tilted
  const P = (x, y, z, k) => [x * CA - y * SA, -(x * SA + y * CA) * TILT - (z - zMin) * k];
  const at = m => { const q = (((m % L) + L) % L) / L * N, i = Math.floor(q) % N, j = (i + 1) % N, f = q - Math.floor(q), g = a => a[i] + (a[j] - a[i]) * f; return [g(T.x), g(T.y), g(T.height)]; };
  const mix = (a, b, f) => a.map((v, i) => Math.round(v + (b[i] - v) * f)), css = a => `rgb(${a})`;
  let W = 0, H = 0, dpr = 1, S = 1, ox = 0, oy = 0, base = null, baseKey = '', view = 'track', pins = [], lifts = {}, cam = null, camCar = null, last = 0, moving = false, again = 0;
  const Z = 1.9;
  const names = { 'La Source': [0, 1], Raidillon: [-1, -1], 'Les Combes': [1, -1], Bruxelles: [0, 1], Pouhon: [-1, 0], Fagnes: [1, 0], 'Blanchimont 1': [-.8, 1], 'Bus Stop': [0, 1] };

  function size() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1); canvas.width = W * dpr; canvas.height = H * dpr;
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    for (let i = 0; i < N; i++) { const p = P(T.x[i], T.y[i], T.height[i], Z); a = Math.min(a, p[0]); b = Math.max(b, p[0]); c = Math.min(c, p[1]); d = Math.max(d, p[1] + (T.height[i] - zMin) * Z * .5); }
    const small = W < 560, px = small ? 18 : 46, top = small ? 62 : 88, bot = small ? 26 : 50;
    S = Math.min((W - px * 2) / (b - a), (H - top - bot) / (d - c));
    ox = (W - (a + b) * S) / 2; oy = top + (H - top - bot - (d - c) * S) / 2 - c * S; baseKey = '';
  }
  const scr = (x, y, z) => { const p = P(x, y, z, Z); return [p[0] * S + ox, p[1] * S + oy]; };
  const wetAt = (w, m) => { // blend thirds around their middles, all round the lap
    const q = m / L * 3 - .5, i = Math.floor(q), f = q - i; return (w[(i + 3) % 3] * (1 - f) + w[(i + 4) % 3] * f) / 100;
  };
  const ground = hour => mix([39, 78, 64], [18, 42, 48], Math.max(0, Math.min(1, (hour - 19) / 1.4)));

  function relief(s) {
    const key = [W, H, s.weather.wet.map(v => v >> 2), Math.round(s.hour * 30), s.flag].join();
    if (key === baseKey) return; baseKey = key;
    base = base || document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
    const g = base.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const G = ground(s.hour); g.fillStyle = css(G); g.fillRect(0, 0, W, H);
    const seg = [], half = Math.max(3.2, 6 * S);
    for (let i = 0; i < N; i += 2) {
      const j = (i + 2) % N, a = scr(T.x[i], T.y[i], T.height[i]), b = scr(T.x[j], T.y[j], T.height[j]), a0 = scr(T.x[i], T.y[i], zMin - 8), b0 = scr(T.x[j], T.y[j], zMin - 8);
      seg.push({ i, a, b, a0, b0, d: a0[1] + b0[1] });
    }
    seg.sort((p, q) => p.d - q.d);
    const wall = (p, c) => { g.fillStyle = g.strokeStyle = c; g.lineWidth = .7; g.beginPath(); g.moveTo(...p.a); g.lineTo(...p.b); g.lineTo(...p.b0); g.lineTo(...p.a0); g.closePath(); g.fill(); g.stroke(); };
    for (const p of seg) {
      const face = Math.abs(p.b[0] - p.a[0]) / (Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]) + .01);
      wall(p, css(mix(G, [118, 160, 136], .16 + .24 * face)));
    }
    const line = (w, col, off = 0) => { g.lineWidth = w; g.lineCap = 'round'; for (const p of seg) { g.strokeStyle = typeof col === 'function' ? col(p) : col; g.beginPath(); g.moveTo(p.a[0], p.a[1] + off); g.lineTo(p.b[0], p.b[1] + off); g.stroke(); } };
    line(half * 2 + 4, s.flag === 'safety' ? '#f7c81e' : css(mix(G, [0, 0, 0], .35)));
    line(half * 2, p => css(mix([205, 214, 207], [52, 132, 222], Math.min(1, wetAt(s.weather.wet, p.i / N * L) * 1.05))));
    // finish line
    const f = scr(T.left[0][0], T.left[1][0], T.height[0]), r = scr(T.right[0][0], T.right[1][0], T.height[0]), n = Math.hypot(f[0] - r[0], f[1] - r[1]) || 1, ux = (f[0] - r[0]) / n, uy = (f[1] - r[1]) / n, m = scr(T.x[0], T.y[0], T.height[0]);
    g.strokeStyle = '#12221f'; g.lineWidth = 3; g.beginPath(); g.moveTo(m[0] - ux * 9, m[1] - uy * 9); g.lineTo(m[0] + ux * 9, m[1] + uy * 9); g.stroke();
    // corner names, on the open side
    g.font = `${W < 560 ? 11 : 13}px ${getComputedStyle(document.body).fontFamily}`; g.fillStyle = '#d3e3dc'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const c of T.corners) {
      const o = names[c.name]; if (!o || (W < 560 && !['La Source', 'Les Combes', 'Blanchimont 1'].includes(c.name))) continue;
      const q = scr(...at(c.at)), low = scr(at(c.at)[0], at(c.at)[1], zMin - 8), text = c.name.replace(' 1', ''), w = g.measureText(text).width / 2 + 6;
      const x = Math.max(w, Math.min(W - w, q[0] + o[0] * (w + 10))), y = o[1] < 0 ? q[1] - 19 : o[1] ? low[1] + 14 : q[1];
      g.fillText(text, x, Math.min(H - 9, y));
    }
  }

  const drops = Array.from({ length: 130 }, () => [Math.random(), Math.random(), Math.random()]);
  function rain(s, now, close) {
    ctx.strokeStyle = 'rgba(190,220,255,.42)'; ctx.lineWidth = 1; ctx.beginPath();
    const t = still || !PitFeed.playing ? 0 : now / 420;
    drops.forEach((d, n) => {
      const m = d[0] * L, mm = s.weather.rain[Math.floor(m / L * 3)]; if (d[2] * 6.5 > mm) return;
      const f = (d[1] + t * (1 + d[2] * .4)) % 1; let x, y;
      if (close) { x = (d[0] * 7 % 1) * W; y = f * (H + 40) - 20; } else { const p = scr(...at(m)); x = p[0] + (d[2] - .5) * 90 + 12 - f * 14; y = p[1] - 62 + f * 74; }
      const l = close ? 22 : 11; ctx.moveTo(x, y); ctx.lineTo(x - l * .19, y + l);
    });
    ctx.stroke();
  }

  function closeView(s, me) {
    const car = s.cars.find(c => c.id === me), K = W < 560 ? 2.5 : 3.3, goal = at(car.at);
    if (!cam || camCar !== me) { cam = goal; camCar = me; }
    cam = goal;
    const c0 = P(cam[0], cam[1], cam[2], 1), pr = (x, y, z) => { const p = P(x, y, z, 1); return [(p[0] - c0[0]) * K + W / 2, (p[1] - c0[1]) * K + H * .56]; };
    const G = ground(s.hour); ctx.fillStyle = css(G); ctx.fillRect(0, 0, W, H);
    // grass texture fixed to the ground, so speed can be read
    const R = Math.hypot(W, H / TILT) / K / 2 + 30, cell = 18; ctx.fillStyle = css(mix(G, [150, 190, 150], .22));
    for (let gx = Math.floor((cam[0] - R) / cell); gx < (cam[0] + R) / cell; gx++) for (let gy = Math.floor((cam[1] - R) / cell); gy < (cam[1] + R) / cell; gy++) {
      const h = Math.abs(Math.sin(gx * 127.1 + gy * 311.7) * 43758.5) % 1, p = pr((gx + h) * cell, (gy + (h * 7 % 1)) * cell, cam[2]);
      if (p[0] > -9 && p[0] < W + 9 && p[1] > -9 && p[1] < H + 9) ctx.fillRect(p[0], p[1], 3 + h * 5, 2);
    }
    const near = []; for (let i = 0; i < N; i++) if (Math.hypot(T.x[i] - cam[0], T.y[i] - cam[1]) < R + 20) near.push(i);
    const runs = []; for (const i of near) { const r = runs.at(-1); r && r.at(-1) === i - 1 ? r.push(i) : runs.push([i]); }
    if (runs.length > 1 && runs[0][0] === 0 && runs.at(-1).at(-1) === N - 1) runs[0] = runs.pop().concat(runs[0]);
    const edge = (i, side, k) => { const e = side ? T.right : T.left, mx = (T.left[0][i] + T.right[0][i]) / 2, my = (T.left[1][i] + T.right[1][i]) / 2; return pr(mx + (e[0][i] - mx) * k, my + (e[1][i] - my) * k, T.height[i]); };
    const strip = (r, k, col) => { ctx.fillStyle = col; ctx.beginPath(); r.forEach((i, n) => { const p = edge(i, 0, k); n ? ctx.lineTo(...p) : ctx.moveTo(...p); }); for (let n = r.length - 1; n >= 0; n--) ctx.lineTo(...edge(r[n], 1, k)); ctx.closePath(); ctx.fill(); };
    for (const r of runs) strip(r, 2.6, css(mix(G, [140, 180, 140], .2)));
    for (const r of runs) {
      const w = wetAt(s.weather.wet, r[r.length >> 1] / N * L); strip(r, 1, css(mix([112, 122, 118], [48, 92, 142], w)));
      for (const side of [0, 1]) {
        ctx.lineWidth = 2; ctx.strokeStyle = s.flag === 'safety' ? '#f7c81e' : '#eef4f0'; ctx.beginPath(); r.forEach((i, n) => { const p = edge(i, side, 1); n ? ctx.lineTo(...p) : ctx.moveTo(...p); }); ctx.stroke();
        ctx.lineWidth = 5; for (const c of T.corners) for (let n = 1; n < r.length; n++) { const m = r[n] / N * L; if (m < c.from || m > c.to) continue; ctx.strokeStyle = r[n] % 2 ? '#d8382c' : '#fff'; ctx.beginPath(); ctx.moveTo(...edge(r[n - 1], side, 1.06)); ctx.lineTo(...edge(r[n], side, 1.06)); ctx.stroke(); }
      }
    }
    if (near.includes(0)) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(...edge(0, 0, 1)); ctx.lineTo(...edge(0, 1, 1)); ctx.stroke(); }
    const spots = [];
    for (const c of [...s.cars].reverse()) {
      if (c.status === 'out') continue; const a = at(c.at); if (Math.hypot(a[0] - cam[0], a[1] - cam[1]) > R) continue;
      const b = at(c.at + 4), h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / h, uy = (b[1] - a[1]) / h, q = (f, l, z = 0) => pr(a[0] + ux * f - uy * l, a[1] + uy * f + ux * l, a[2] + z);
      const poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((p, n) => n ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); ctx.fill(); };
      const w = wetAt(s.weather.wet, c.at), hy = c.class === 'hypercar', len = hy ? 5 : 4.4, wd = 1.9;
      if (w > .15 && c.speed > 60) { const n = c.speed / 9 * w; poly([q(-len, -1.5), q(-len, 1.5), q(-len - n, 4), q(-len - n, -4)], 'rgba(215,232,250,.4)'); }
      poly([q(len, wd), q(len, -wd), q(-len, -wd), q(-len, wd)], 'rgba(8,20,18,.6)');
      const body = c.id === me ? '#ff62b3' : hy ? '#fff' : '#a5cfbf';
      poly(hy ? [q(len, wd * .55, 1), q(len, -wd * .55, 1), q(len * .2, -wd, 1), q(-len, -wd, 1), q(-len, wd, 1), q(len * .2, wd, 1)] : [q(len, wd * .85, 1), q(len, -wd * .85, 1), q(-len, -wd, 1), q(-len, wd, 1)], body);
      poly([q(1.4, 1, 1.8), q(1.4, -1, 1.8), q(-2, -1.2, 1.8), q(-2, 1.2, 1.8)], '#12221f');
      if (c.pedal === 'brake') { ctx.strokeStyle = '#ff2a14'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(...q(-len, -wd, 1)); ctx.lineTo(...q(-len, wd, 1)); ctx.stroke(); }
      spots.push([c, q(0, 0, 2)]);
    }
    const corner = T.corners.find(c => car.at > c.from - 120 && car.at < c.to + 30);
    ctx.fillStyle = '#eef4f0'; ctx.textAlign = W < 560 ? 'right' : 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `700 ${W < 560 ? 15 : 20}px ${num}`;
    ctx.fillText(`${corner ? corner.name + ', ' : ''}${car.speed} km/h`, W < 560 ? W - 12 : W / 2, H - (W < 560 ? 20 : 22));
    return spots;
  }

  const num = getComputedStyle(document.documentElement).getPropertyValue('--num');
  function flags(spots, me, dt) {
    const small = W < 560, w = small ? 22 : 26, h = small ? 15 : 18, step = h + 3, placed = []; pins = [];
    const pri = [...spots].sort((a, b) => (b[0].id === me) - (a[0].id === me) || a[0].position - b[0].position);
    for (const [c, p] of pri) {
      // nearest free place for the tag: straight up if possible, otherwise beside
      const base = small ? 11 : 16, roof = small ? 66 : 30; let best = null;
      for (let k = 0; k < 9; k++) for (const dx of [0, -1, 1, -2, 2, -3, 3, -4, 4]) {
        const cost = k + Math.abs(dx) * 1.15, x = Math.max(w / 2 + 1, Math.min(W - w / 2 - 1, p[0] + dx * (w + 4))), y = p[1] - base - k * step;
        if (best && cost >= best.cost || (y < roof && k) || placed.some(q => Math.abs(q[0] - x) < w + 3 && Math.abs(q[1] - y) < step)) continue; best = { cost, dx: x - p[0], dy: y - p[1] };
      }
      best = best || { dx: 0, dy: -base }; placed.push([p[0] + best.dx, p[1] + best.dy]);
      const was = lifts[c.id] || [best.dx, best.dy], e = still ? 1 : Math.min(1, dt * 9), l = lifts[c.id] = [was[0] + (best.dx - was[0]) * e, was[1] + (best.dy - was[1]) * e];
      if (Math.abs(l[0] - best.dx) + Math.abs(l[1] - best.dy) > .5) moving = true;
      pins.push({ c, x: p[0] + l[0], y: p[1] + l[1], p, w, h });
    }
    for (const q of [...pins].reverse()) { ctx.strokeStyle = q.c.id === me ? '#ff62b3' : 'rgba(238,244,240,.75)'; ctx.lineWidth = q.c.id === me ? 2.5 : 1; ctx.beginPath(); ctx.moveTo(q.p[0], q.p[1]); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.fillStyle = '#12221f'; if (view === 'track') { ctx.beginPath(); ctx.arc(q.p[0], q.p[1], q.c.id === me ? 5 : 3, 0, 7); ctx.fill(); if (q.c.id === me) { ctx.stroke(); } } }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${small ? 12 : 14}px ${num}`;
    for (const q of [...pins].reverse()) {
      const mine = q.c.id === me, e = mine ? 2 : 0, pit = q.c.status === 'pit';
      ctx.fillStyle = mine ? '#d6007f' : q.c.class === 'gt3' ? '#a5cfbf' : '#fff'; ctx.strokeStyle = pit ? '#f7c81e' : mine ? '#fff' : '#17342f'; ctx.lineWidth = pit ? 3 : mine ? 1.5 : 1;
      ctx.beginPath(); ctx.roundRect(q.x - w / 2 - e, q.y - h / 2 - e, w + e * 2, h + e * 2, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = mine ? '#fff' : '#12221f'; ctx.fillText(q.c.number, q.x, q.y + .5);
    }
  }

  canvas.addEventListener('click', e => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = 24;
    for (const q of pins) { const d = Math.min(Math.hypot(q.x - x, q.y - y), Math.hypot(q.p[0] - x, q.p[1] - y)); if (d < bd) { bd = d; best = q; } }
    if (best) onPick(best.c.id);
  });
  new ResizeObserver(() => { size(); api.draw(); }).observe(canvas);
  let S0 = null, ME = 0;
  const api = {
    set view(v) { view = v; lifts = {}; api.draw(); },
    draw(s = S0, me = ME) {
      S0 = s; ME = me; if (!s || !W) return; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); let spots;
      if (view === 'track') { relief(s); ctx.drawImage(base, 0, 0, W, H); spots = s.cars.filter(c => c.status !== 'out').map(c => [c, scr(...at(c.at))]); }
      else spots = closeView(s, me);
      if (Math.max(...s.weather.rain) > 0) rain(s, now, view !== 'track');
      moving = false; flags(spots, me, dt);
      if (moving && !PitFeed.playing && !again) again = requestAnimationFrame(() => { again = 0; api.draw(); }); // let tags settle while paused
    }
  };
  return api;
};
