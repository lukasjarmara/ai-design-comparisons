// The place: track lookup, ground, road, forest, buildings, sky and rain.
// Scene space is metres: X east, Y up (0 = BASE metres above sea level), Z south.
window.V = {};
(() => {
const T = PitFeed.track, n = T.x.length, L = T.length, BASE = 380, G = PIT_GROUND, TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, f) => a + (b - a) * f, smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const wrap = s => ((s % L) + L) % L, delta = (a, b) => { const d = wrap(a - b); return d > L / 2 ? d - L : d; };
const hash = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
Object.assign(V, { T, L, BASE, clamp, mix, smooth, wrap, delta, hash });

/* ---------- track ---------- */
const at = i => ((i % n) + n) % n;
const blur = (a, times) => { let o = Float32Array.from(a); for (let k = 0; k < times; k++) { const p = o; o = p.map((v, i) => (p[at(i - 1)] + 2 * v + p[at(i + 1)]) / 4); } return o; };
const X = Float32Array.from(T.x), Y = Float32Array.from(T.y), H = blur(T.height, 1), B = blur(T.bank, 2).map(b => Math.tan(b * Math.PI / 180));
const dL = blur(X.map((x, i) => Math.hypot(T.left[0][i] - x, T.left[1][i] - Y[i])), 4), dR = blur(X.map((x, i) => Math.hypot(T.right[0][i] - x, T.right[1][i] - Y[i])), 4);
const tx = new Float32Array(n), ty = new Float32Array(n), K0 = new Float32Array(n);
for (let i = 0; i < n; i++) { const x = X[at(i + 1)] - X[at(i - 1)], y = Y[at(i + 1)] - Y[at(i - 1)], l = Math.hypot(x, y); tx[i] = x / l; ty[i] = y / l; }
for (let i = 0; i < n; i++) { const a = at(i - 1), b = at(i + 1); K0[i] = Math.asin(clamp(tx[a] * ty[b] - ty[a] * tx[b], -1, 1)) / (2 * L / n); }
const K = blur(K0, 4);
const lin = (a, f) => { const i = Math.floor(f), t = f - i; return a[at(i)] * (1 - t) + a[at(i + 1)] * t; };
const cr = (a, i, t) => { const p = a[at(i - 1)], q = a[at(i)], r = a[at(i + 1)], s = a[at(i + 2)]; return q + .5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - s + t * (3 * (q - r) + s - p))); };
const cd = (a, i, t) => { const p = a[at(i - 1)], q = a[at(i)], r = a[at(i + 1)], s = a[at(i + 2)]; return .5 * (r - p + 2 * t * (2 * p - 5 * q + 4 * r - s) + 3 * t * t * (3 * (q - r) + s - p)); };
// a point of the road: s metres into the lap, l metres left of the racing line
V.road = (s, l, o = {}) => {
  const f = wrap(s) / L * n, i = Math.floor(f), t = f - i; let a = cd(X, i, t), b = cd(Y, i, t); const m = Math.hypot(a, b); a /= m; b /= m;
  o.tx = a; o.ty = b; o.bank = lin(B, f); o.slope = cd(H, i, t) / (L / n);
  o.x = cr(X, i, t) - b * l; o.y = cr(Y, i, t) + a * l; o.h = cr(H, i, t) + o.bank * l - BASE; return o;
};
V.edgeL = s => lin(dL, wrap(s) / L * n); V.edgeR = s => lin(dR, wrap(s) / L * n); V.curve = s => lin(K, wrap(s) / L * n);
V.cornerAt = s => { let best = null, d = 1e9; for (const c of T.corners) { const e = s >= c.from - 40 && s <= c.to + 40 ? Math.abs(s - c.at) : 1e9; if (e < d) { d = e; best = c; } } return best; };
// nearest point of the track, through a grid of buckets
const CELL = 60, buckets = new Map(), key = (a, b) => a * 1000 + b;
for (let i = 0; i < n; i++) { const k = key(Math.floor(X[i] / CELL), Math.floor(Y[i] / CELL)); (buckets.get(k) ?? buckets.set(k, []).get(k)).push(i); }
const near = (x, y, o = {}) => {
  const a = Math.floor(x / CELL), b = Math.floor(y / CELL); let best = 1e12, bi = -1;
  for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) { const l = buckets.get(key(a + u, b + v)); if (l) for (const i of l) { const p = x - X[i], q = y - Y[i], d = p * p + q * q; if (d < best) { best = d; bi = i; } } }
  if (bi < 0) { o.edge = 999; o.i = -1; return o; }
  const p = x - X[bi], q = y - Y[bi], along = p * tx[bi] + q * ty[bi], l = p * -ty[bi] + q * tx[bi], f = bi + along / (L / n);
  o.i = bi; o.f = f; o.l = l; o.s = wrap(f * L / n); o.edge = Math.max(Math.sqrt(best) * Math.sign(1) - (l > 0 ? dL[bi] : dR[bi]), Math.abs(l) - (l > 0 ? dL[bi] : dR[bi])); o.h = lin(H, f) + B[bi] * clamp(l, -dR[bi], dL[bi]) - BASE; return o;
};
V.near = near;
V.nearestS = (x, y) => { let b = 1e12, k = 0; for (let i = 0; i < n; i++) { const d = (x - X[i]) ** 2 + (y - Y[i]) ** 2; if (d < b) { b = d; k = i; } } return k * L / n; };

/* ---------- ground heights, pressed down to meet the road ---------- */
const nx = G.nx, ny = G.ny, hts = new Float32Array(nx * ny), sOf = new Float32Array(nx * ny), eOf = new Float32Array(nx * ny).fill(99), q = {};
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
  const k = j * nx + i, x = G.x0 + i * G.step, y = G.y0 + j * G.step; let h = G.heights[k] - BASE; near(x, y, q); sOf[k] = -1;
  if (q.i >= 0) { const w = 1 - smooth(6, 34, q.edge); h = mix(h, q.h - .9 * (1 - smooth(9, 26, q.edge)), w); sOf[k] = q.s; eOf[k] = Math.max(0, q.edge); } hts[k] = h;
}
const ground = (x, y) => { const u = clamp((x - G.x0) / G.step, 0, nx - 1.001), v = clamp((y - G.y0) / G.step, 0, ny - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * nx + i;
  return a + b <= 1 ? hts[k] + a * (hts[k + 1] - hts[k]) + b * (hts[k + nx] - hts[k]) : hts[k + nx + 1] + (1 - a) * (hts[k + nx] - hts[k + nx + 1]) + (1 - b) * (hts[k + 1] - hts[k + nx + 1]); };
// how far the verge can reach before it meets another part of the track
const reach = side => { let r = new Float32Array(n); for (let i = 0; i < n; i++) { const e = side > 0 ? dL[i] : dR[i]; let w = 1; for (; w < 26; w += 1.5) { near(X[i] - ty[i] * side * (e + w + 1.5), Y[i] + tx[i] * side * (e + w + 1.5), q); if (q.edge < w - .4) break; } r[i] = w; }
  for (let k = 0; k < 3; k++) r = r.map((v, i) => Math.min(r[at(i - 1)] + 2, v, r[at(i + 1)] + 2)); return blur(r, 2); };
const wideL = reach(1), wideR = reach(-1);
const vergeH = (x, y, f, side, w, W) => { const l = side * ((side > 0 ? lin(dL, f) : lin(dR, f))), road = lin(H, f) + lin(B, f) * l - BASE, g = ground(x, y); return Math.max(mix(road - .03, g + .04, smooth(2, Math.max(4, W), w)), g + .04); };
V.floor = (x, y) => { near(x, y, q); if (q.i < 0) return ground(x, y); if (q.edge <= 0) return q.h; const side = q.l > 0 ? 1 : -1, W = side > 0 ? wideL[q.i] : wideR[q.i]; return q.edge < W ? vergeH(x, y, q.f, side, q.edge, W) : ground(x, y); };

/* ---------- pit lane, traced from the aerial photo ---------- */
const PIT = T.pit, pts = [];
for (let s = PIT.entry; s <= 6600; s += 8) { const p = V.road(s, -(V.edgeR(s) - 1.7) * smooth(PIT.entry, PIT.entry + 70, s)); pts.push([p.x, p.y]); }
for (const p of [[262,-436],[266,-420],[260,-396],[249,-374],[236,-352],[218,-327],[199,-305],[184,-287],[168,-262],[151,-231],[134,-200],[116,-166],[99,-131],[84,-100],[66,-66],[51,-40],[35,-18],[21,0],[12.5,14],[10,27],[14,37],[24,42]]) pts.push(p);
for (let s = 338; s <= PIT.exit; s += 7) { const p = V.road(s, -(V.edgeR(s) - 1.9)); pts.push([p.x, p.y]); }
const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal'), pitN = 420, pitLen = curve.getLength(), pp = curve.getSpacedPoints(pitN), pitH = new Float32Array(pitN + 1);
for (let i = 0; i <= pitN; i++) { const c = pp[i], d = pp[Math.min(pitN, i + 1)], e = pp[Math.max(0, i - 1)], m = Math.hypot(d.x - e.x, d.y - e.y), ux = (d.x - e.x) / m, uy = (d.y - e.y) / m, u = i / pitN, k = smooth(.12, .2, u) * (1 - smooth(.84, .9, u)); let h = V.floor(c.x, c.y), top = h; for (const l of [2.7, -2.7, -5, -7.3]) top = Math.max(top, V.floor(c.x - uy * l, c.y + ux * l)); pitH[i] = mix(h, top + .03, k); } for (let k = 0; k < 6; k++) for (let i = 1; i < pitN; i++) pitH[i] = (pitH[i - 1] + 2 * pitH[i] + pitH[i + 1]) / 4;
V.pitLen = pitLen;
V.lane = (u, l, o = {}) => { const f = clamp(u / pitLen, 0, .9999) * pitN, i = Math.floor(f), t = f - i, a = pp[i], b = pp[i + 1], c = pp[Math.max(0, i - 1)], d = pp[Math.min(pitN, i + 2)]; let x = mix(b.x - c.x, d.x - a.x, t), y = mix(b.y - c.y, d.y - a.y, t); const m = Math.hypot(x, y); x /= m; y /= m; o.tx = x; o.ty = y; o.bank = 0; o.x = mix(a.x, b.x, t) - y * l; o.y = mix(a.y, b.y, t) + x * l; o.h = mix(pitH[i], pitH[i + 1], t) + .07; o.slope = (pitH[i + 1] - pitH[i]) / (pitLen / pitN); return o; };
const laneAt = y => { let b = 1e9, k = 0; for (let i = 100; i <= pitN; i++) { const d = Math.abs(pp[i].y - y); if (d < b) { b = d; k = i; } } return k / pitN * pitLen; };
const boxA = laneAt(-222), boxB = laneAt(-36); V.box = c => mix(boxA, boxB, (c + .5) / PitFeed.race.cars.length); V.boxA = boxA; V.boxB = boxB;
const nearLane = (x, y) => { let b = 1e9; for (let i = 0; i <= pitN; i += 2) b = Math.min(b, (pp[i].x - x) ** 2 + (pp[i].y - y) ** 2); return Math.sqrt(b); };

/* ---------- shaders ---------- */
const U = V.U = { uTime: { value: 0 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSun: { value: new THREE.Color() }, uAmb: { value: new THREE.Color() }, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uDens: { value: .0002 }, uNight: { value: 0 }, uWet: { value: new THREE.Vector3() }, uRain: { value: 0 }, uFar: { value: 0 },
  uHP: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) }, uHD: { value: [0, 1, 2, 3].map(() => new THREE.Vector3(1, 0, 0)) }, uNoise: { value: null }, uPhoto: { value: null }, uFlag: { value: 0 } };
const common = V.common = `
uniform float uTime,uDens,uNight,uRain,uFar,uFlag; uniform vec3 uSunDir,uSun,uAmb,uZen,uHor,uFog,uWet; uniform vec4 uHP[4]; uniform vec3 uHD[4];
float wetAt(float s){ if(s<0.) return (uWet.x+uWet.y+uWet.z)/3.; float t=s/${(L / 3).toFixed(2)}; return mix(mix(mix(uWet.z,uWet.x,smoothstep(-.06,.06,t)),uWet.y,smoothstep(.94,1.06,t)),uWet.z,smoothstep(1.94,2.06,t)); }
vec3 lamps(vec3 p){ if(uNight<.02) return vec3(0.); vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec3 v=p-uHP[i].xyz; float d=length(v)+.01; c+=vec3(1.,.95,.84)*uHP[i].w*smoothstep(.72,.98,dot(v/d,uHD[i]))*exp(-d*.022)*smoothstep(0.,6.,d); } return c*.5*uNight; }
float pool(vec2 p,vec2 c,float r){ p-=c; return exp(-dot(p,p)/(r*r)); }
vec3 flood(vec3 p){ return uNight*vec3(1.,.93,.8)*.52*(pool(p.xz,vec2(105.,165.),135.)+pool(p.xz,vec2(15.,20.),95.)+.8*pool(p.xz,vec2(225.,400.),85.)+.8*pool(p.xz,vec2(545.,420.),120.)+.45*pool(p.xz,vec2(340.,190.),110.)); }
vec3 sky(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,1.-exp(-h*3.6)); float s=max(dot(d,uSunDir),0.); return c+uSun*(pow(s,10.)*.13+pow(s,220.)*.5); }
vec3 haze(vec3 c,vec3 p){ float d=distance(p,cameraPosition); return mix(c,uFog,1.-exp(-d*uDens)); }
`;
const mat = V.mat = (vertexShader, fragmentShader, o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...o.uniforms }, vertexShader: common + vertexShader, fragmentShader: common + fragmentShader, transparent: !!o.transparent, depthWrite: o.depthWrite ?? !o.transparent, side: o.side ?? THREE.FrontSide, blending: o.blending ?? THREE.NormalBlending, polygonOffset: !!o.offset, polygonOffsetFactor: o.offset ?? 0, polygonOffsetUnits: o.offset ?? 0 });

const scene = V.scene = new THREE.Scene(); scene.matrixWorldAutoUpdate = true;
const add = (g, m, o = {}) => { const k = new THREE.Mesh(g, m); k.matrixAutoUpdate = false; if (o.order != null) k.renderOrder = o.order; if (o.free) k.frustumCulled = false; scene.add(k); return k; };
V.add = add;

// noise: four independent soft layers, tiling
{ const N = 256, d = new Uint8Array(N * N * 4), rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (let c = 0; c < 4; c++) { const acc = new Float32Array(N * N); let sum = 0; for (const [f, a] of [[8, 1], [32, .7], [128, .6]]) { sum += a; const g = Float32Array.from({ length: f * f }, rnd); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * f, v = y / N * f, i = u | 0, j = v | 0, p = smooth(0, 1, u - i), r = smooth(0, 1, v - j), i2 = (i + 1) % f, j2 = (j + 1) % f; acc[y * N + x] += a * mix(mix(g[j * f + i], g[j * f + i2], p), mix(g[j2 * f + i], g[j2 * f + i2], p), r); } } for (let i = 0; i < N * N; i++) d[i * 4 + c] = clamp((acc[i] / sum - .5) * 1.7 + .5, 0, 1) * 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; U.uNoise.value = t; }

/* ground */
const groundV = `attribute float aS,aE; varying vec3 vP; varying vec2 vUv; varying vec3 vN; varying vec2 vW; varying vec3 vL; void main(){ vP=position; vUv=uv; vN=normal; vW=vec2(wetAt(aS),aE); vL=lamps(position)+flood(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const outer = `vec3 land(vec2 p,sampler2D n){ float a=texture2D(n,p*.0006).r,b=texture2D(n,p*.004).g; return mix(vec3(.12,.19,.095),vec3(.19,.28,.12),smoothstep(.56,.66,a))*(.72+.56*b); }`;
const groundF = `uniform sampler2D uPhoto,uNoise; varying vec3 vP; varying vec2 vUv; varying vec3 vN; varying vec2 vW; varying vec3 vL; ${outer}
void main(){ vec3 c=texture2D(uPhoto,vUv).rgb; c.g=min(c.g,max(c.r,c.b)+.06); float d=distance(vP,cameraPosition),k=exp(-d*.012); vec4 a=texture2D(uNoise,vP.xz*.37), b=texture2D(uNoise,vP.xz*.021);
 float lum=dot(c,vec3(.3,.59,.11)), green=clamp((c.g-max(c.r,c.b))*9.+.25,0.,1.), sand=smoothstep(.56,.74,lum)*(1.-green);
 vec3 grass=mix(vec3(.20,.31,.10),vec3(.35,.43,.17),b.g*.8+a.r*.5*k); float warm=clamp((c.r-c.b)*7.+.15,0.,1.);
 float dark=1.-smoothstep(.20,.40,lum); c=mix(c,grass*.62,dark*.85); c=mix(c,grass*(.45+lum*1.05),warm*(1.-sand)*.78);
 c=mix(c,c*vec3(.98,1.2,.62)*1.2,green); c=mix(c,grass*(.7+lum*.5),clamp(c.g-max(c.r,c.b),0.,.1)*10.*smoothstep(.36,.5,lum)); float nearRoad=(1.-smoothstep(5.,24.,vW.y))*(1.-smoothstep(.52,.66,lum)); c=mix(c,grass*(.75+lum*.6),nearRoad*.9); c=mix(c,grass*(.85+.2*b.r),1.-smoothstep(2.2,5.,vW.y+a.b)); c=mix(c,grass*(.5+lum),(1.-smoothstep(30.,75.,vW.y))*(1.-smoothstep(.38,.55,lum))*.6); c=mix(c,grass*.75,uFar*sand*.6); c*=1.-.24*uFar;
 c*=mix(1.,.55+a.g*.9,k)*(.84+b.r*.32); c=mix(c,vec3(.60,.555,.47)*(.75+a.b*.5),sand*.75*(1.-uFar));
 float wet=vW.x/100.; c*=1.-.36*wet; c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.92,.99,1.08),wet*.22);
 vec2 e=min(vUv,1.-vUv)*vec2(2280.,3072.); c=mix(land(vP.xz,uNoise),c,smoothstep(10.,190.,min(e.x,e.y)+(b.b-.5)*160.));
 vec3 l=uAmb+uSun*max(dot(normalize(vN),uSunDir),0.)+vL; gl_FragColor=vec4(haze(c*l*1.1,vP),1.); }`;
const img = new Image(), photo = new THREE.Texture(img); photo.minFilter = THREE.LinearMipmapLinearFilter; photo.anisotropy = 4; photo.generateMipmaps = true; U.uPhoto.value = photo;
const uvOf = (x, y) => [(x - G.x0) / ((nx - 1) * G.step), (y - G.y0) / ((ny - 1) * G.step)];
const gm = mat(groundV, groundF); V.ready = new Promise(ok => { img.onload = () => { photo.needsUpdate = true; ok(); }; }); img.src = G.photo;
const geo = (pos, idx, extra = {}) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); for (const k in extra) g.setAttribute(k, new THREE.Float32BufferAttribute(extra[k][0], extra[k][1])); if (idx) g.setIndex(idx); return g; };
V.geo = geo;
const normalAt = (i, j) => { const a = hts[j * nx + Math.min(nx - 1, i + 1)] - hts[j * nx + Math.max(0, i - 1)], b = hts[Math.min(ny - 1, j + 1) * nx + i] - hts[Math.max(0, j - 1) * nx + i], v = new THREE.Vector3(-a / 24, 1, b / 24).normalize(); return [v.x, v.y, v.z]; };
for (let cj = 0; cj < ny - 1; cj += 64) for (let ci = 0; ci < nx - 1; ci += 64) {
  const w = Math.min(64, nx - 1 - ci), h = Math.min(64, ny - 1 - cj), p = [], N = [], uv = [], S = [], Ed = [], idx = [];
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { const k = (cj + j) * nx + ci + i, x = G.x0 + (ci + i) * G.step, y = G.y0 + (cj + j) * G.step; p.push(x, hts[k], -y); N.push(...normalAt(ci + i, cj + j)); uv.push(...uvOf(x, y)); S.push(sOf[k]); Ed.push(eOf[k]); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = j * (w + 1) + i, b = a + w + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  add(geo(p, idx, { normal: [N, 3], uv: [uv, 2], aS: [S, 1], aE: [Ed, 1] }), gm);
}
// land beyond the photo, so the horizon is never empty
{ const p = [], c = [], idx = [], cx = 340, cy = -950, R = [[1400, 1], [2600, 1.25], [4300, 1.7], [7500, 2.3]], M = 56; const edge = (x, y) => ground(clamp(x, G.x0 + 1, G.x0 + 2278), clamp(y, G.y0 + 1, G.y0 + 3070));
  R.forEach(([r], k) => { for (let i = 0; i < M; i++) { const a = i / M * TAU; let x = cx + Math.cos(a) * r * (k ? 1 : .82), y = cy + Math.sin(a) * r * (k ? 1 : 1.12); if (!k) { x = clamp(cx + Math.cos(a) * 1900, G.x0 + 8, G.x0 + 2272); y = clamp(cy + Math.sin(a) * 2400, G.y0 + 8, G.y0 + 3064); } const h = k ? mix(edge(x, y), 45, .55) + (hash(i * 7 + k) - .5) * 40 + k * 14 : edge(x, y) - 1; p.push(x, h, -y); c.push(-1); } });
  for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < M; i++) { const a = k * M + i, b = k * M + (i + 1) % M; idx.push(a, a + M, b, b, a + M, b + M); }
  const g = geo(p, idx); g.computeVertexNormals(); add(g, mat(`varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `uniform sampler2D uNoise; varying vec3 vP,vN; ${outer} void main(){ gl_FragColor=vec4(haze(land(vP.xz,uNoise)*(uAmb+uSun*max(dot(normalize(vN),uSunDir),0.)),vP),1.); }`, { side: 2 }), { free: true }); }

/* verge, road, kerbs, barriers */
const roadM = mat(`attribute vec4 aR; varying vec4 vR; varying vec3 vP; varying float vW; varying vec3 vL; void main(){ vR=aR; vP=position; vW=wetAt(aR.w); vL=flood(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
`uniform sampler2D uNoise; varying vec4 vR; varying vec3 vP; varying float vW; varying vec3 vL;
void main(){ float d=distance(vP,cameraPosition),near=exp(-d*.014); vec4 a=texture2D(uNoise,vP.xz*.23), b=texture2D(uNoise,vP.xz*.017); float wet=vW/100.;
 vec3 c=vec3(.285,.292,.305)*(.86+b.g*.3)*mix(1.,.78+a.r*.44,near); float px=max(fwidth(vR.x),.001);
 if(vR.z<50.){ c*=1.-.3*exp(-vR.z*vR.z*.35)*(1.-wet*.6); float e=min(vR.x,vR.y); float w=max(.16,px*.55); c=mix(c,vec3(.86,.87,.84),smoothstep(w+px,w,abs(e-.28))*mix(1.,.55,smoothstep(300.,1500.,d)));
  float s=vR.w; s=s>3462.?s-${L.toFixed(1)}:s; if(abs(s)<.9&&e>.4){ vec2 q=floor(vec2(vR.x*1.6,s*1.6)); c=mix(vec3(.08),vec3(.9),mod(q.x+q.y,2.)); } }
 
 vec3 l=uAmb+uSun*max(uSunDir.y,0.)*1.05+vL; c*=l; 
 if(wet>.01){ vec3 v=normalize(vP-cameraPosition); float pud=smoothstep(.62-.34*wet,.86-.3*wet,b.r*.65+a.g*.35); vec3 nn=normalize(vec3((a.b-.5)*.12,1.,(a.a-.5)*.12)); vec3 r=reflect(v,nn); float f=.05+.75*pow(1.-max(-v.y,0.),4.); c=mix(c*(1.-.42*wet),sky(r)*.92+vL*.25,clamp(f*wet*(.45+.55*pud),0.,.85)); }
 gl_FragColor=vec4(haze(c,vP),1.); }`, { offset: -1 });
const kerbM = mat(`attribute vec2 aK; attribute float aS; varying vec2 vK; varying vec3 vP,vL; varying float vW; void main(){ vK=aK; vP=position; vW=wetAt(aS); vL=flood(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
`uniform sampler2D uNoise; varying vec2 vK; varying vec3 vP,vL; varying float vW; void main(){ float d=distance(vP,cameraPosition); float t=fract(vK.x/3.6),w=fwidth(vK.x/3.6)+.01; float m=smoothstep(.5-w,.5+w,t)*smoothstep(1.,1.-w,t); m=mix(m,.5,smoothstep(.3,.8,w)); vec3 c=mix(vec3(.74,.10,.09),vec3(.88,.87,.82),m)*(.8+.35*texture2D(uNoise,vP.xz*.2).r); c*=1.-.25*vW/100.; gl_FragColor=vec4(haze(c*(uAmb+uSun*max(uSunDir.y,0.)*1.1+vL),vP),1.); }`, { offset: -2, side: 2 });
const wallM = mat(`attribute vec4 aW; varying vec4 vA; varying vec3 vP,vL; void main(){ vA=aW; vP=position; vL=lamps(position)+flood(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
`uniform sampler2D uNoise; varying vec4 vA; varying vec3 vP,vL; void main(){ float d=distance(vP,cameraPosition); vec3 c; if(vA.z>.5){ float w=fwidth(vA.x/8.)+.005,t=fract(vA.x/8.); float k=smoothstep(.5-w,.5+w,t); c=mix(mix(vec3(.72,.12,.10),vec3(.90,.72,.16),k),vec3(.75),step(.86,vA.y)*.5); c*=.8+.2*step(.12,fract(vA.y*3.)); }
 else { c=vec3(.56,.59,.6)*(.72+.28*abs(sin(vA.y*9.4)))*(1.-.35*step(.95,fract(vA.x/4.))*exp(-d*.02)); }
 c*=.85+.3*texture2D(uNoise,vP.xz*.05+vP.y*.1).r; gl_FragColor=vec4(haze(c*(uAmb*1.02+uSun*.42+vL),vP),1.); }`, { side: 2 });
const fenceM = mat(`attribute vec4 aW; varying vec2 vA; varying vec3 vP; void main(){ vA=aW.xy; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
`varying vec2 vA; varying vec3 vP; void main(){ float d=distance(vP,cameraPosition); float post=step(.975,fract(vA.x/4.)); vec2 m=abs(fract(vA*vec2(2.4,2.4))-.5); float w=smoothstep(.43,.5,max(m.x,m.y)); float a=mix(w*.34,.08,smoothstep(18.,50.,d))+post*.6*exp(-d*.012); a*=exp(-d*.0035); if(a<.01) discard; gl_FragColor=vec4(vec3(.42,.46,.47)*(uAmb+uSun*.4),a); }`, { transparent: true, side: 2 });
const barrier = (side) => { const w = side > 0 ? wideL : wideR, o = new Float32Array(n); for (let i = 0; i < n; i++) { const out = -K[i] * side; o[i] = Math.min(w[i] - 1.5, 7.5 + 15 * smooth(.002, .012, out)); } return blur(o, 5).map((v, i) => Math.min(v, w[i] - 1)); };
const barL = barrier(1), barR = barrier(-1); V.barrier = (s, side) => lin(side > 0 ? barL : barR, wrap(s) / L * n);
const CH = 8, bodies = []; const wallP = [], wallA = [], wallI = [], fenP = [], fenA = [], fenI = [], keP = [], keK = [], keS = [], keI = [];
for (let c = 0; c < CH; c++) {
  const a = Math.round(c * n / CH), b = Math.round((c + 1) * n / CH), P = [], U2 = [], S = [], Ed = [], I = [], RP = [], RA = [], RI = [], o = {};
  for (const side of [1, -1]) { const wide = side > 0 ? wideL : wideR, base = P.length / 3;
    for (let i = a; i <= b; i++) { const W = wide[at(i)], e = side > 0 ? dL[at(i)] : dR[at(i)]; for (const f of [-.6, .02, .1, .3, .6, 1]) { const w = f < 0 ? f : f * W, k = at(i), x = X[k] - ty[k] * side * (e + w), y = Y[k] + tx[k] * side * (e + w); let h = f < 0 ? H[k] + B[k] * side * (e + w) - BASE - .05 : vergeH(x, y, i, side, w, W); P.push(x, h, -y); U2.push(...uvOf(x, y)); S.push(k * L / n); Ed.push(Math.max(0, w)); } }
    for (let i = 0; i < b - a; i++) for (let k = 0; k < 5; k++) { const v = base + i * 6 + k, w = v + 6; side > 0 ? I.push(v, w, v + 1, v + 1, w, w + 1) : I.push(v, v + 1, w, v + 1, w + 1, w); } }
  const g = geo(P, I, { uv: [U2, 2], aS: [S, 1], aE: [Ed, 1] }); g.computeVertexNormals(); add(g, gm);
  for (let i = a * 2; i <= b * 2; i++) { const s = i / 2 * L / n, l = V.edgeL(s), r = V.edgeR(s); for (const x of [l, 0, -r]) { V.road(s, x, o); RP.push(o.x, o.h, -o.y); RA.push(l - x, x + r, Math.abs(x), i / 2 >= n ? L : s); } }
  for (let i = 0; i < (b - a) * 2; i++) for (let k = 0; k < 2; k++) { const v = i * 3 + k, w = v + 3; RI.push(v, v + 1, w, v + 1, w + 1, w); }
  add(geo(RP, RI, { aR: [RA, 4] }), roadM);
}
for (const side of [1, -1]) { // kerbs where the racing line touches the edge near a corner; barriers and fence all round
  const e = side > 0 ? dL : dR, bar = side > 0 ? barL : barR, wide = side > 0 ? wideL : wideR; let on = -1; const o = {};
  const want = new Uint8Array(n); for (let i = 0; i < n; i++) { const s = i * L / n; want[i] = e[i] < 3.4 && T.corners.some(c => s > c.from - 45 && s < c.to + 75) || T.corners.some(c => s > c.from && s < c.to && (c.direction === 'left') === side > 0) ? 1 : 0; }
  for (let i = 0; i <= n * 2; i++) { const s = i / 2 * L / n, k = at(Math.floor(i / 2)); if (!want[k]) { on = -1; continue; } const q0 = keP.length / 3, ed = side > 0 ? V.edgeL(s) : V.edgeR(s), taper = want[at(k - 2)] && want[at(k + 2)] ? 1 : .35; for (const [w, up] of [[-.05, .015], [.55, .08], [1.35 * taper, .07]]) { V.road(s, side * (ed + w), o); keP.push(o.x, o.h + up, -o.y); keK.push(s, w); keS.push(wrap(s)); } if (on >= 0) for (let j = 0; j < 2; j++) keI.push(on + j, on + j + 1, q0 + j, on + j + 1, q0 + j + 1, q0 + j); on = q0; }
  on = -1; let onF = -1;
  for (let i = 0; i <= n; i++) { const k = at(i), w = e[k] + bar[k], x = X[k] - ty[k] * side * w, y = Y[k] + tx[k] * side * w, s = i * L / n, ok = bar[k] > 3 && nearLane(x, y) > 4.5 && !(side < 0 && s > 205 && s < 420); if (!ok) { on = onF = -1; continue; }
    const h = V.floor(x, y) - .1, tyre = -K[k] * side > .004 ? 1 : 0, v = wallP.length / 3, z = .35 * side; wallP.push(x, h, -y, x, h + 1.05, -y, x - ty[k] * z, h + 1.05, -(y + tx[k] * z)); wallA.push(s, 0, tyre, 0, s, .95, tyre, 0, s, 1, tyre, 0); if (on >= 0) for (let j = 0; j < 2; j++) wallI.push(on + j, on + j + 1, v + j, on + j + 1, v + j + 1, v + j); on = v;
    const f = fenP.length / 3; fenP.push(x - ty[k] * z, h + 1, -(y + tx[k] * z), x - ty[k] * z, h + 3.4, -(y + tx[k] * z)); fenA.push(s, 0, 0, 0, s, 2.4, 0, 0); if (onF >= 0) fenI.push(onF, onF + 1, f, onF + 1, f + 1, f); onF = f; }
}
add(geo(keP, keI, { aK: [keK, 2], aS: [keS, 1] }), kerbM); add(geo(wallP, wallI, { aW: [wallA, 4] }), wallM); add(geo(fenP, fenI, { aW: [fenA, 4] }), fenceM, { order: 5 });
// pit lane surface, wider along the garages
{ const P = [], A = [], I = [], o = {}, M = 200; for (let i = 0; i <= M; i++) { const u = i / M * pitLen, g = smooth(boxA - 28, boxA - 8, u) * (1 - smooth(boxB + 8, boxB + 28, u)); [2.7, 0, -2.7 - g * 4.6].forEach((l, k) => { V.lane(u, l, o); P.push(o.x, k == 1 ? o.h - .03 : o.h - .03, -o.y); A.push(k == 0 ? 0 : k == 1 ? 2.7 : 5.4 + g * 4.6, k == 2 ? 0 : k == 1 ? 2.7 + g * 4.6 : 5.4 + g * 4.6, 40, wrap(PIT.entry + u)); }); if (i) for (let k = 0; k < 2; k++) { const v = (i - 1) * 3 + k, w = v + 3; I.push(v, v + 1, w, v + 1, w + 1, w); } } add(geo(P, I, { aR: [A, 4] }), roadM); }

/* buildings, from their outlines in the photo */
{ const P = [], A = [], Q = [], N = []; const quad = (a, b, c, d, kind, w, h) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], m = new THREE.Vector3(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]).normalize(); for (const [p, x, y] of [[a, 0, 0], [b, w, 0], [c, w, h], [a, 0, 0], [c, w, h], [d, 0, h]]) { P.push(...p); A.push(x, y, kind); Q.push(...uvOf(p[0], -p[2])); N.push(m.x, m.y, m.z); } };
  // A to B is the front edge; the body lies to the right of it, `deep` metres
  const block = ([ax, ay], [bx, by], deep, y0, h, front = 1, roof = 0) => { const l = Math.hypot(bx - ax, by - ay), x = (by - ay) / l * deep, y = -(bx - ax) / l * deep, f = Math.min(V.floor(ax, ay), V.floor(bx, by), ground(ax + x, ay + y), ground(bx + x, by + y)) + y0, t = Math.max(V.floor(ax, ay), V.floor(bx, by)) + y0 + h, p = (a, b, z) => [a, z, -b];
    const a = [ax, ay], b = [bx, by], c = [bx + x, by + y], d = [ax + x, ay + y]; for (const [u, v, k] of [[a, b, front], [b, c, 1], [c, d, 1], [d, a, 1]]) quad(p(...v, f), p(...u, f), p(...u, t), p(...v, t), k, Math.hypot(u[0] - v[0], u[1] - v[1]), t - f); quad(p(...a, t), p(...b, t), p(...c, t), p(...d, t), roof, 1, 1); return t; };
  const stand = (a, b, deep, roof) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[1] - a[1]) / l, y = -(b[0] - a[0]) / l, base = Math.max(V.floor(...a), V.floor(...b)); for (let i = 0; i < 7; i++) { const s = i * deep / 8, z = 1.4 + i * 1.15, q = (p, k) => [p[0] + x * k, p[1] + y * k], g = (p, h) => [p[0], base + h, -p[1]], c = deep / 8; quad(g(q(b, s), i ? z - 1.15 : -2), g(q(a, s), i ? z - 1.15 : -2), g(q(a, s), z), g(q(b, s), z), i ? 2 : 1, l, 1.15); quad(g(q(a, s), z), g(q(b, s), z), g(q(b, s + c), z), g(q(a, s + c), z), 2, l, 1.15); } const k = deep * 7 / 8, m = p => [p[0] + x * k, p[1] + y * k]; block(m(a), m(b), deep / 8, 0, 12.5, 1, roof); const r = p => [p[0] + x * 2, p[1] + y * 2]; block(r(a), r(b), deep - 2, 12, .5, 4, roof); };
  block([161, -231], [47, -25], 24, 0, 5, 3, 0); block([161, -231], [47, -25], 24, 5, 5.5, 1, 0); block([194, -278], [170, -238], 14, 0, 6, 1, 0);
  stand([91, -197], [137, -271], 24, 5); stand([346, -118], [264, -50], 26, 4); stand([660, -556], [620, -432], 24, 4);
  block([275, -135], [215, -84], 8, 0, 6, 1, 0); block([412, -305], [336, -196], 9, 0, 5, 3, 0); block([425, -165], [474, -86], 11, 0, 9, 1, 0);
  // gantry over the line and the footbridge before Eau Rouge
  const o = {}; for (const [s, h, w] of [[10, 6, 1.4], [694, 6.5, 3]]) { V.road(s, 0, o); const l = V.edgeL(s) + 3.5, r = V.edgeR(s) + 3.5, f = o.h, c = (a, k, z) => [o.x - o.ty * a + o.tx * k, f + z, -(o.y + o.tx * a + o.ty * k)]; for (const [a, b, z0, z1] of [[l, -r, h, h + 1.5], [l, l - .5, -1, h], [-r + .5, -r, -1, h]]) { quad(c(b, 0, z0), c(a, 0, z0), c(a, 0, z1), c(b, 0, z1), 6, Math.abs(a - b), 1); quad(c(a, w, z0), c(b, w, z0), c(b, w, z1), c(a, w, z1), 6, Math.abs(a - b), 1); quad(c(a, 0, z1), c(b, 0, z1), c(b, w, z1), c(a, w, z1), 4, 1, 1); quad(c(b, 0, z0), c(a, 0, z0), c(a, w, z0), c(b, w, z0), 4, 1, 1); } }
  add(geo(P, null, { normal: [N, 3], aA: [A, 3], uv: [Q, 2] }), mat(`attribute vec3 aA; varying vec3 vA,vP,vN,vL; varying vec2 vUv; void main(){ vA=aA; vP=position; vN=normal; vUv=uv; vL=flood(position)+lamps(position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
  `uniform sampler2D uPhoto,uNoise; varying vec3 vA,vP,vN,vL; varying vec2 vUv; void main(){ vec3 c,e=vec3(0.); float k=floor(vA.z+.5); if(k<.5) c=texture2D(uPhoto,vUv).rgb; else if(k<1.5){ float g=step(.3,fract(vA.y/2.75))*step(fract(vA.y/2.75),.72)*step(.06,fract(vA.x/3.)); c=mix(vec3(.80,.82,.80),vec3(.16,.21,.25),g); e=vec3(1.,.82,.5)*g*uNight*step(.45,texture2D(uNoise,floor(vec2(vA.x/3.,vA.y/2.75))*.137).r)*.75; }
   else if(k<2.5){ vec2 q=floor(vec2(vA.x*1.7,vP.y*1.2+vP.x*.2)); vec4 r=texture2D(uNoise,q*.0731+.013); c=mix(vec3(.38,.40,.42),mix(vec3(.62,.58,.54),vec3(r.g*1.1,r.b*.85,r.a*.75),.38),step(.42,r.r)); }
   else if(k<3.5){ float g=step(.1,fract(vA.x/7.))*step(vA.y,3.6); c=mix(vec3(.82,.83,.81),vec3(.13,.14,.15)+.05*fract(vA.x/7.),g); e=vec3(1.,.95,.85)*g*(.18+.62*uNight)*smoothstep(0.,3.6,vA.y); }
   else if(k<4.5) c=vec3(.50,.53,.55); else if(k<5.5) c=vec3(.72,.13,.12); else c=mix(vec3(.16,.19,.2),vec3(.95,.72,.12),step(.8,vA.y));
   vec3 l=uAmb+uSun*max(dot(normalize(vN),uSunDir),0.)+vL*.9; gl_FragColor=vec4(haze(c*l+e,vP),1.); }`, { side: 2 })); }

/* the lap as one clear line, for the view from high up; it turns blue where the road is wet */
{ const p = [], a = [], I = [], o = {}; for (let i = 0; i <= n; i++) { const s = i * L / n; V.road(s, (V.edgeL(s) - V.edgeR(s)) / 2, o); for (const e of [-1, 1]) { p.push(o.x, o.h + .4, -o.y); a.push(-o.ty * e, -o.tx * e, Math.min(s, L)); } if (i) { const v = i * 2 - 2; I.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); } }
  V.lineU = { uW: { value: 5 } }; const m = mat(`attribute vec3 aN; uniform float uW; varying float vW; void main(){ vW=wetAt(aN.z)/100.; vec3 p=position+vec3(aN.x,0.,aN.y)*uW; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, `varying float vW; void main(){ gl_FragColor=vec4(mix(vec3(.88,.90,.85),vec3(.32,.66,.98),smoothstep(.05,.7,vW))*(1.-.3*uNight),1.); }`, { transparent: true, side: 2, uniforms: V.lineU }); m.depthTest = false; V.line = add(geo(p, I, { aN: [a, 3] }), m, { free: true, order: 3.5 }); V.line.visible = false; }

/* marshal light panels: dark on green, amber under the safety car */
{ const p = [], a = [], o = {}; V.panels = []; for (let s = 120; s < L; s += 430) { const side = V.curve(s) > 0 ? -1 : 1, w = (side > 0 ? V.edgeL(s) : V.edgeR(s)) + Math.max(2.4, V.barrier(s, side) - .6); if (side < 0 && (s < 420 || s > 6500)) continue; V.road(s, side * w, o); const h = V.floor(o.x, o.y), nX = -o.ty * .75, nY = o.tx * .75, q = (k, z) => [o.x + nX * k, h + z, -(o.y + nY * k)]; for (const [k, z, u, v] of [[-1, 1.5, 0, 0], [1, 1.5, 1, 0], [1, 2.9, 1, 1], [-1, 1.5, 0, 0], [1, 2.9, 1, 1], [-1, 2.9, 0, 1]]) { p.push(...q(k, z)); a.push(u, v); } }
  add(geo(p, null, { uv: [a, 2] }), mat(`varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `varying vec2 vUv; varying vec3 vP; void main(){ vec2 q=abs(vUv-.5); float b=step(max(q.x,q.y),.44); vec3 c=vec3(.05,.06,.06)*(uAmb+.2); if(uFlag>.5) c=mix(c,vec3(1.,.72,.05)*(.55+.45*step(.5,fract(uTime*1.4))),b); gl_FragColor=vec4(haze(c,vP),1.); }`, { side: 2 })); }

/* forest: where the photo shows trees */
const canopy = new Float32Array(nx * ny); let treeChunks = [];
V.canopy = (x, y) => { const i = Math.round((x - G.x0) / G.step), j = Math.round((y - G.y0) / G.step); return i < 0 || j < 0 || i >= nx || j >= ny ? 0 : canopy[j * nx + i]; };
V.ground = ground;
V.plant = () => {
  const cw = 570, ch = 768, cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, cw, ch); const px = g.getImageData(0, 0, cw, ch).data;
  const CX = 4, CY = 6, sets = Array.from({ length: CX * CY }, () => []), W = (nx - 1) * G.step, HH = (ny - 1) * G.step; let id = 0;
  const put = (gx, gy, stepM, far) => { const x = gx + (hash(++id) - .5) * stepM * .9, y = gy + (hash(id + 5e4) - .5) * stepM * .9, u = (x - G.x0) / W, v = (y - G.y0) / HH; if (u <= .005 || v <= .005 || u >= .995 || v >= .995) return; const o = near(x, y, q), e = o.i < 0 ? 999 : o.edge; if (far ? e < 110 : e >= 110) return; if (e < 11 || o.i >= 0 && e < V.barrier(o.s, o.l > 0 ? 1 : -1) + 4.5) return; if (x > -30 && x < 300 && y > -440 && y < 60 && nearLane(x, y) < 26) return;
    let r = 0, gg = 0, b = 0; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) { const k = (clamp((1 - v) * ch + j | 0, 0, ch - 1) * cw + clamp(u * cw + i | 0, 0, cw - 1)) * 4; r += px[k]; gg += px[k + 1]; b += px[k + 2]; } r /= 5; gg /= 5; b /= 5; const lum = (r + gg + b) / 3, warm = r - b; let kind; if (lum < 66) kind = 0; else if (lum < 112 && warm > 4 && gg - r < 9) kind = 1; else return; if (kind === 1 && hash(id + 9e4) < .28) return;
    const z = hash(id + 3e4), h = (kind ? 9 + z * 6 : 12 + z * 8) * (far ? 1.12 : 1), rad = kind ? h * (.3 + .1 * hash(id + 2e4)) : h * .21 * (far ? 1.7 : 1.15), hue = hash(id + 7e4), c = kind ? [.22 + hue * .10, .33 + hue * .05, .12] : [.13 + hue * .05, .245 + hue * .07, .135 + hue * .02];
    sets[Math.min(CY - 1, v * CY | 0) * CX + Math.min(CX - 1, u * CX | 0)].push([x, ground(x, y) - .4, -y, h, rad * (far && kind ? 1.35 : 1), kind, hue, o.i < 0 ? -1 : o.s, ...c]); const ci = Math.round((x - G.x0) / G.step), cj = Math.round((y - G.y0) / G.step); canopy[cj * nx + ci] = Math.max(canopy[cj * nx + ci], h); };
  for (let y = G.y0; y < G.y0 + HH; y += 6.6) for (let x = G.x0; x < G.x0 + W; x += 6.6) put(x, y, 6.6, false);
  for (let y = G.y0; y < G.y0 + HH; y += 15) for (let x = G.x0; x < G.x0 + W; x += 15) put(x, y, 15, true);
  // [height, radius] for conifer and for leafy trees, ring by ring
  const shape = (sides, rings) => { const p = [], a = [], idx = []; for (const [c, r, d, s] of rings) for (let i = 0; i < sides; i++) { p.push(Math.cos(i / sides * TAU), 0, Math.sin(i / sides * TAU)); a.push(c, r, d, s); } const top = p.length / 3; p.push(0, 0, 0); a.push(1, 0, 1, 0); const band = (k, m) => { for (let i = 0; i < sides; i++) { const j = (i + 1) % sides; idx.push(k * sides + i, m * sides + i, k * sides + j, k * sides + j, m * sides + i, m * sides + j); } }; if (rings.length === 4) { band(0, 1); band(2, 3); } else if (rings.length === 2) band(0, 1); for (let i = 0; i < sides; i++) idx.push((rings.length - 1) * sides + i, top, (rings.length - 1) * sides + (i + 1) % sides); return { p, a, idx, tris: idx.length / 3 }; };
  const LOD = [shape(5, [[.06, 1, .12, .5], [.52, .4, .5, 1], [.4, .74, .46, 1], [.74, .32, .84, .66]]), shape(4, [[.05, 1, .15, .7], [.5, .52, .7, .95]]), shape(4, [[.05, 1, .3, 1.05]])];
  const tm = mat(`attribute vec4 aP,iA,iB; attribute vec3 iC; varying vec3 vC,vP; varying vec2 vT; void main(){ vec2 pr=mix(aP.xy,aP.zw,iB.y); float j=fract(sin(dot(position.xz*7.+iB.z*31.+aP.x,vec2(12.98,78.2)))*437.5); float a=iB.z*6.28; vec2 d=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xz; vec3 p=iA.xyz+vec3(d.x*pr.y*iB.x*(.8+.42*j),pr.x*iA.w*(.95+.08*j),d.y*pr.y*iB.x*(.8+.42*j)); vec3 N=normalize(vec3(d.x,mix(.55,1.1,pr.x),d.y)); float ao=mix(.42,1.08,pr.x); float w=wetAt(iB.w)/100.;
   vec3 l=uAmb*ao*1.05+uSun*max(dot(N,uSunDir)*.75+.25,0.)*ao+lamps(p)*.8+flood(p)*.5; vC=iC*l*1.35*(1.-.22*w); vP=p; vT=vec2((d.x+d.y)*pr.y*iB.x+iB.z*9.,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
   `uniform sampler2D uNoise; varying vec3 vC,vP; varying vec2 vT; void main(){ float k=exp(-distance(vP,cameraPosition)*.004); float t=texture2D(uNoise,vT*vec2(.10,.13)).r; gl_FragColor=vec4(haze(vC*mix(1.,.38+t*1.24,k),vP),1.); }`, { side: 2 });
  sets.forEach(set => { if (!set.length) return; for (let i = set.length - 1; i > 0; i--) { const j = hash(i + set.length) * (i + 1) | 0; [set[i], set[j]] = [set[j], set[i]]; } const A = new Float32Array(set.length * 4), Bb = new Float32Array(set.length * 4), C = new Float32Array(set.length * 3), box = new THREE.Box3(); set.forEach((t, i) => { A.set(t.slice(0, 4), i * 4); Bb.set(t.slice(4, 8), i * 4); C.set(t.slice(8), i * 3); box.expandByPoint(new THREE.Vector3(t[0], t[1], t[2])); }); box.max.y += 20; box.expandByScalar(5); const ia = new THREE.InstancedBufferAttribute(A, 4), ib = new THREE.InstancedBufferAttribute(Bb, 4), ic = new THREE.InstancedBufferAttribute(C, 3), sphere = box.getBoundingSphere(new THREE.Sphere());
    const geos = LOD.map(s => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute('aP', new THREE.Float32BufferAttribute(s.a, 4)); g.setIndex(s.idx); g.setAttribute('iA', ia); g.setAttribute('iB', ib); g.setAttribute('iC', ic); g.boundingSphere = sphere; return g; }); const m = add(geos[0], tm); treeChunks.push({ m, geos, box, count: set.length }); });
  V.trees = (cam, share) => { for (const c of treeChunks) { const d = c.box.distanceToPoint(cam), k = d < 130 ? 0 : d < 800 ? 1 : 2; c.m.geometry = c.geos[k]; c.geos[k].instanceCount = Math.ceil(c.count * share * (d > 1500 ? .8 : 1)); } };
};

/* sky and rain */
const dome = V.dome = add(new THREE.SphereGeometry(9000, 24, 12), mat(`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww; }`,
`uniform sampler2D uNoise; varying vec3 vD; void main(){ vec3 d=normalize(vD),c=sky(d); if(d.y>.0){ vec2 q=d.xz/(d.y+.16); vec4 a=texture2D(uNoise,q*.05+uTime*.00012),b=texture2D(uNoise,q*.17+.3); float cl=smoothstep(.47-.35*uRain,.8-.2*uRain,a.r*.68+b.g*.32)*smoothstep(0.,.12,d.y); c=mix(c,mix(uHor*.86,uHor*1.1,b.b)+uSun*.10,cl*(.55+.25*uRain)); if(uNight>.4){ float s=step(.9965,fract(sin(dot(floor(d*190.),vec3(12.9,78.2,37.7)))*43758.5)); c+=s*(uNight-.4)*.8*(1.-cl); } } gl_FragColor=vec4(mix(uFog,c,smoothstep(-.02,.1,d.y)),1.); }`, { side: 1, depthWrite: false }), { free: true, order: 3 });
{ const N = 900, p = [], a = [], idx = []; for (let i = 0; i < N; i++) { const x = hash(i), y = hash(i + 1e4), z = hash(i + 2e4); for (const [e, w] of [[0, -1], [0, 1], [1, -1], [1, 1]]) { p.push(x, y, z); a.push(e, w); } const v = i * 4; idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
  const g = geo(p, idx, { aE: [a, 2] }); V.rainU = { uClock: { value: 0 }, uMove: { value: new THREE.Vector3() }, uForce: { value: 0 } };
  V.rain = add(g, mat(`attribute vec2 aE; uniform float uClock,uForce; uniform vec3 uMove; varying float vA; void main(){ vec3 b=vec3(34.,20.,34.); vec3 fall=vec3(2.2,-13.,1.2); vec3 p=mod(position*b+fall*uClock-cameraPosition,b)-b*.5; vec3 v=normalize(fall-uMove*.35)*(.55+length(uMove)*.012); vec3 c=p-v*aE.x; vec4 q=viewMatrix*vec4(c+cameraPosition,1.); q.x+=aE.y*.011*(1.+.04*length(p)); vA=(1.-aE.x)*.5*smoothstep(17.,6.,length(p))*uForce; gl_Position=projectionMatrix*q; }`, `varying float vA; void main(){ gl_FragColor=vec4(uHor*1.15+vec3(.12),vA*.8); }`, { transparent: true, uniforms: V.rainU, side: 2 }), { free: true, order: 9 }); V.rainN = N * 6; }

/* light for an hour of the day, how grey the sky is (0-1) */
const col = (a, b, f) => a.map((v, i) => mix(v, b[i], f));
V.light = (hour, wet, rain, aerial) => {
  const up = Math.sin(Math.PI * (hour - 6.55) / 13.95), hgt = hour < 6.55 || hour > 20.5 ? -Math.abs(up) : up, day = smooth(-.06, .20, hgt), gold = smooth(.0, .12, hgt) * (1 - smooth(.2, .5, hgt)), grey = smooth(0, 3.5, rain), az = Math.PI * (1 - (clamp(hour, 5, 22) - 6.55) / 13.95);
  U.uSunDir.value.set(Math.cos(az), Math.max(.05, hgt * .95), .62).normalize();
  let zen = col([.017, .027, .066], col([.24, .45, .74], [.23, .37, .62], gold), day), hor = col([.055, .08, .14], col([.70, .81, .89], [.90, .76, .63], gold), day), sun = col([.03, .04, .07], col([.70, .66, .58], [.95, .70, .44], gold), day), amb = col([.21, .26, .38], col([.46, .50, .56], [.44, .47, .56], gold), day);
  const over = [.47, .51, .55].map(v => mix(v * .13, v, day)); zen = col(zen, over.map(v => v * .82), grey * .95); hor = col(hor, over.map(v => v * 1.12), grey * .95); sun = sun.map(v => v * (1 - .9 * grey)); amb = col(amb, amb.map(v => v * 1.12), grey);
  U.uZen.value.fromArray(zen); U.uHor.value.fromArray(hor); U.uSun.value.fromArray(sun); U.uAmb.value.fromArray(amb); U.uFog.value.fromArray(col(hor, zen, .22)); U.uNight.value = 1 - smooth(.04, .28, hgt); U.uDens.value = mix(.00016, .00125, grey * Math.min(1, .35 + rain / 9)) * mix(1, .08, aerial); U.uRain.value = grey; U.uWet.value.fromArray(wet); V.day = day; V.lampsOn = Math.max(U.uNight.value, grey * .55);
};
})();
