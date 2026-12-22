import{$ as e,G as t,M as n,R as r,St as i,Y as a,bt as o,ct as s,d as c,f as l,lt as u,n as d,w as ee,xt as f}from"./three.module-MFWtKeAY.js";import"./nav-B3fwUXBg.js";var te=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,p=`
precision highp float;
varying vec2 vUv;
uniform vec2 texel;
`,m=p+`
uniform sampler2D source;
void main() { gl_FragColor = texture2D(source, vUv); }`,h=p+`
uniform sampler2D target;
uniform float aspect, radius;
uniform vec2 point;
uniform vec3 color;
void main() {
  vec2 p = vUv - point;
  p.x *= aspect;
  vec3 s = exp(-dot(p, p) / radius) * color;
  gl_FragColor = vec4(texture2D(target, vUv).xyz + s, 1.0);
}`,ne=p+`
uniform sampler2D velocity, source;
uniform float dt, dissipation;
void main() {
  vec2 coord = vUv - dt * texture2D(velocity, vUv).xy * texel;
  gl_FragColor = texture2D(source, coord) / (1.0 + dissipation * dt);
}`,re=p+`
uniform sampler2D velocity;
void main() {
  float l = texture2D(velocity, vUv - vec2(texel.x, 0.0)).y;
  float r = texture2D(velocity, vUv + vec2(texel.x, 0.0)).y;
  float b = texture2D(velocity, vUv - vec2(0.0, texel.y)).x;
  float t = texture2D(velocity, vUv + vec2(0.0, texel.y)).x;
  gl_FragColor = vec4(0.5 * (r - l - t + b), 0.0, 0.0, 1.0);
}`,ie=p+`
uniform sampler2D velocity, curl;
uniform float strength, dt;
void main() {
  float l = texture2D(curl, vUv - vec2(texel.x, 0.0)).x;
  float r = texture2D(curl, vUv + vec2(texel.x, 0.0)).x;
  float b = texture2D(curl, vUv - vec2(0.0, texel.y)).x;
  float t = texture2D(curl, vUv + vec2(0.0, texel.y)).x;
  float c = texture2D(curl, vUv).x;
  vec2 force = 0.5 * vec2(abs(t) - abs(b), abs(r) - abs(l));
  force /= length(force) + 1e-4;
  force *= strength * c * vec2(1.0, -1.0);
  vec2 v = texture2D(velocity, vUv).xy + force * dt;
  gl_FragColor = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`,ae=p+`
uniform sampler2D velocity;
void main() {
  float l = texture2D(velocity, vUv - vec2(texel.x, 0.0)).x;
  float r = texture2D(velocity, vUv + vec2(texel.x, 0.0)).x;
  float b = texture2D(velocity, vUv - vec2(0.0, texel.y)).y;
  float t = texture2D(velocity, vUv + vec2(0.0, texel.y)).y;
  vec2 c = texture2D(velocity, vUv).xy;
  if (vUv.x - texel.x < 0.0) l = -c.x;
  if (vUv.x + texel.x > 1.0) r = -c.x;
  if (vUv.y - texel.y < 0.0) b = -c.y;
  if (vUv.y + texel.y > 1.0) t = -c.y;
  gl_FragColor = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`,g=p+`
uniform sampler2D source;
uniform float value;
void main() { gl_FragColor = value * texture2D(source, vUv); }`,oe=p+`
uniform sampler2D pressure, divergence;
void main() {
  float l = texture2D(pressure, vUv - vec2(texel.x, 0.0)).x;
  float r = texture2D(pressure, vUv + vec2(texel.x, 0.0)).x;
  float b = texture2D(pressure, vUv - vec2(0.0, texel.y)).x;
  float t = texture2D(pressure, vUv + vec2(0.0, texel.y)).x;
  float d = texture2D(divergence, vUv).x;
  gl_FragColor = vec4((l + r + b + t - d) * 0.25, 0.0, 0.0, 1.0);
}`,_=p+`
uniform sampler2D pressure, velocity;
void main() {
  float l = texture2D(pressure, vUv - vec2(texel.x, 0.0)).x;
  float r = texture2D(pressure, vUv + vec2(texel.x, 0.0)).x;
  float b = texture2D(pressure, vUv - vec2(0.0, texel.y)).x;
  float t = texture2D(pressure, vUv + vec2(0.0, texel.y)).x;
  vec2 v = texture2D(velocity, vUv).xy - vec2(r - l, t - b);
  gl_FragColor = vec4(v, 0.0, 1.0);
}`,v=p+`
uniform sampler2D source;
void main() {
  vec3 c = texture2D(source, vUv).rgb;
  float m = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(0.35, 1.4, m), 1.0);
}`,se=p+`
uniform sampler2D source;
uniform vec2 direction;
void main() {
  vec2 o1 = direction * texel * 1.3846;
  vec2 o2 = direction * texel * 3.2308;
  vec3 c = texture2D(source, vUv).rgb * 0.2270;
  c += (texture2D(source, vUv + o1).rgb + texture2D(source, vUv - o1).rgb) * 0.3162;
  c += (texture2D(source, vUv + o2).rgb + texture2D(source, vUv - o2).rgb) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}`,ce=p+`
uniform sampler2D dye, bloom;
uniform float aspect, time;

float height(vec2 uv) {
  vec3 c = texture2D(dye, uv).rgb;
  return 1.0 - exp(-(c.r + c.g + c.b) * 0.9);
}

vec3 backdrop(vec2 uv) {
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec3 col = mix(vec3(0.020, 0.022, 0.045), vec3(0.055, 0.060, 0.105), smoothstep(-0.6, 0.7, p.y));
  col += vec3(0.05, 0.03, 0.09) * exp(-dot(p - vec2(0.35, 0.25), p - vec2(0.35, 0.25)) * 3.0);
  vec2 g = fract(p * 26.0) - 0.5;
  float dotMask = smoothstep(0.11, 0.05, length(g));
  col += vec3(0.11, 0.12, 0.17) * dotMask;
  return col;
}

void main() {
  vec2 uv = vUv;
  float h = height(uv);
  vec2 e = texel * 1.6;
  float hx = height(uv + vec2(e.x, 0.0)) - height(uv - vec2(e.x, 0.0));
  float hy = height(uv + vec2(0.0, e.y)) - height(uv - vec2(0.0, e.y));
  float edge = smoothstep(0.05, 0.3, h);
  vec3 n = normalize(vec3(vec2(-hx, -hy) * 4.5 * (0.35 + 0.65 * edge), 1.0));

  vec2 offset = n.xy * (0.025 + 0.05 * h);
  vec3 refr = vec3(
    backdrop(uv + offset * 0.85).r,
    backdrop(uv + offset * 1.0).g,
    backdrop(uv + offset * 1.18).b
  );

  vec3 raw = texture2D(dye, uv + offset * 0.4).rgb;
  float peak = max(max(raw.r, raw.g), raw.b);
  vec3 hue = raw / max(peak, 1e-4);
  float body = 1.0 - exp(-peak * 2.4);
  vec3 ink = hue * (0.22 + 0.78 * smoothstep(0.0, 0.9, h)) ;
  vec3 col = mix(refr, ink * (0.55 + refr * 2.0), body);

  vec3 light = normalize(vec3(-0.45, 0.6, 1.0));
  vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
  float ndh = max(dot(n, halfway), 0.0);
  float spec = (pow(ndh, 90.0) * 1.1 + pow(ndh, 18.0) * 0.12) * edge;
  float fresnel = pow(1.0 - n.z, 2.0) * edge;
  col += spec * vec3(1.0, 0.98, 0.95);
  col += fresnel * mix(vec3(0.45, 0.55, 0.9), hue, 0.5) * 0.9;

  col += texture2D(bloom, uv).rgb * 0.55;

  vec2 q = uv - 0.5;
  col *= 1.0 - dot(q, q) * 0.55;
  col = 1.0 - exp(-col * 1.35);
  gl_FragColor = vec4(pow(col, vec3(0.92)), 1.0);
}`,y=document.getElementById(`fluid`),b=matchMedia(`(prefers-reduced-motion: reduce)`),x=matchMedia(`(pointer: coarse)`).matches||innerWidth<850,S=[[`#3b5bff`,`#d62bd0`,`#17d6e6`,`#7a3cff`],[`#ff3d1f`,`#ffb21e`,`#b8124a`,`#ff6a00`],[`#0fbf9a`,`#3fa3ff`,`#c6f25a`,`#00e0c6`]].map(e=>e.map(e=>new l(e))),C=[{sim:160,dye:896,iterations:24,ratio:2},{sim:128,dye:640,iterations:20,ratio:1.5},{sim:96,dye:448,iterations:14,ratio:1.25},{sim:64,dye:320,iterations:10,ratio:1}],w;try{w=new d({canvas:y,antialias:!1,alpha:!1,powerPreference:`high-performance`});let e=w.extensions;if(!e.has(`EXT_color_buffer_float`)&&!e.has(`EXT_color_buffer_half_float`))throw Error(`no float targets`)}catch{throw document.body.classList.add(`no-gl`),document.getElementById(`unavailable`).hidden=!1,Error(`WebGL 2 není k dispozici`)}w.autoClear=!1;var T=new s,E=new t(-1,1,1,-1,0,1),D=new r(new a(2,2));D.frustumCulled=!1,T.add(D);var O=(e,t={})=>new u({vertexShader:te,fragmentShader:e,uniforms:{texel:{value:new o},...Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}]))},depthTest:!1,depthWrite:!1}),k={copy:O(m,{source:null}),splat:O(h,{target:null,aspect:1,radius:0,point:new o,color:new f}),advect:O(ne,{velocity:null,source:null,dt:0,dissipation:0}),curl:O(re,{velocity:null}),vorticity:O(ie,{velocity:null,curl:null,strength:0,dt:0}),divergence:O(ae,{velocity:null}),fade:O(g,{source:null,value:.8}),pressure:O(oe,{pressure:null,divergence:null}),gradient:O(_,{pressure:null,velocity:null}),bright:O(v,{source:null}),blur:O(se,{source:null,direction:new o}),display:O(ce,{dye:null,bloom:null,aspect:1,time:0})},A=(t,r)=>new i(t,r,{type:ee,format:e,minFilter:n,magFilter:n,wrapS:c,wrapT:c,depthBuffer:!1}),j=class{constructor(e,t){this.read=A(e,t),this.write=A(e,t)}swap(){[this.read,this.write]=[this.write,this.read]}dispose(){this.read.dispose(),this.write.dispose()}};function M(e,t,n=t){e.uniforms.texel.value.set(1/n.width,1/n.height),D.material=e,w.setRenderTarget(t),w.render(T,E)}var N=(e,t)=>t>=1?[Math.round(e*t),e]:[e,Math.round(e/t)],P=x?2:1,F=null,I=innerWidth/innerHeight;function L(){let e=C[P];I=innerWidth/innerHeight,w.setPixelRatio(Math.min(devicePixelRatio,e.ratio)),w.setSize(innerWidth,innerHeight,!1);let[t,n]=N(e.sim,I),[r,i]=N(e.dye,I),a={velocity:new j(t,n),dye:new j(r,i),pressure:new j(t,n),divergence:A(t,n),curl:A(t,n),bloom:new j(Math.max(32,r>>2),Math.max(32,i>>2))};for(let e of[a.velocity.read,a.dye.read,a.pressure.read,a.bloom.read])R(e);if(F){for(let e of[`velocity`,`dye`])k.copy.uniforms.source.value=F[e].read.texture,M(k.copy,a[e].read);for(let e of Object.values(F))e.dispose()}F=a}function R(e){w.setRenderTarget(e),w.setClearColor(0,0),w.clear()}var z={palette:0,viscosity:.3,pointers:new Map,lastInput:-1e9};function B(e=1){let t=S[z.palette],n=t[Math.floor(Math.random()*t.length)];return new f(n.r,n.g,n.b).multiplyScalar(e)}function V(e,t,n,r,i,a=.0022){let o=a*(I>1?I:1),s=k.splat.uniforms;s.aspect.value=I,s.radius.value=o,s.point.value.set(e,t),s.target.value=F.velocity.read.texture,s.color.value.set(n,r,0),M(k.splat,F.velocity.write),F.velocity.swap(),s.target.value=F.dye.read.texture,s.color.value.copy(i),M(k.splat,F.dye.write),F.dye.swap()}function H(e=9){let t=b.matches?900:2600;for(let n=0;n<e;n++){let e=.15+Math.random()*.7,n=.15+Math.random()*.7,r=Math.random()*Math.PI*2;V(e,n,Math.cos(r)*t,Math.sin(r)*t,B(1.6),.004+Math.random()*.004)}}function U(){for(let e of[F.velocity,F.dye,F.pressure])R(e.read),R(e.write)}function le(e){let t=C[P],n=F.velocity,r=n.read;k.curl.uniforms.velocity.value=n.read.texture,M(k.curl,F.curl),k.vorticity.uniforms.velocity.value=n.read.texture,k.vorticity.uniforms.curl.value=F.curl.texture,k.vorticity.uniforms.strength.value=b.matches?8:17*(1-z.viscosity*.6),k.vorticity.uniforms.dt.value=e,M(k.vorticity,n.write),n.swap(),k.divergence.uniforms.velocity.value=n.read.texture,M(k.divergence,F.divergence),k.fade.uniforms.source.value=F.pressure.read.texture,M(k.fade,F.pressure.write),F.pressure.swap(),k.pressure.uniforms.divergence.value=F.divergence.texture;for(let e=0;e<t.iterations;e++)k.pressure.uniforms.pressure.value=F.pressure.read.texture,M(k.pressure,F.pressure.write),F.pressure.swap();k.gradient.uniforms.pressure.value=F.pressure.read.texture,k.gradient.uniforms.velocity.value=n.read.texture,M(k.gradient,n.write),n.swap();let i=k.advect.uniforms;i.dt.value=e,i.velocity.value=n.read.texture,i.source.value=n.read.texture,i.dissipation.value=.08+z.viscosity*2.6,M(k.advect,n.write,r),n.swap(),i.velocity.value=n.read.texture,i.source.value=F.dye.read.texture,i.dissipation.value=.42,M(k.advect,F.dye.write,r),F.dye.swap()}function ue(e){let t=F.bloom;k.bright.uniforms.source.value=F.dye.read.texture,M(k.bright,t.read);for(let e=0;e<2;e++)k.blur.uniforms.source.value=t.read.texture,k.blur.uniforms.direction.value.set(1+e,0),M(k.blur,t.write),t.swap(),k.blur.uniforms.source.value=t.read.texture,k.blur.uniforms.direction.value.set(0,1+e),M(k.blur,t.write),t.swap();let n=k.display.uniforms;n.dye.value=F.dye.read.texture,n.bloom.value=t.read.texture,n.aspect.value=I,n.time.value=e,k.display.uniforms.texel.value.set(1/F.dye.read.width,1/F.dye.read.height),D.material=k.display,w.setRenderTarget(null),w.render(T,E)}function de(e,t){if(e-z.lastInput<2.5)return;let n=b.matches?.12:.28;for(let r=0;r<2;r++){let i=e*n+r*Math.PI,a=.5+.3*Math.sin(i*1.3)*Math.cos(i*.4),o=.5+.28*Math.sin(i*.9+r),s=.5+.3*Math.sin((i+.02)*1.3)*Math.cos((i+.02)*.4),c=.5+.28*Math.sin((i+.02)*.9+r),l=(b.matches?2200:5200)*t*60,u=S[z.palette],d=u[(r*2+Math.floor(e*.07))%u.length];V(a,o,(s-a)*l,(c-o)*l,new f(d.r,d.g,d.b).multiplyScalar(.07*t*60),.0016)}}function W(e){let t=y.getBoundingClientRect();return[(e.clientX-t.left)/t.width,1-(e.clientY-t.top)/t.height]}y.addEventListener(`pointerdown`,e=>{y.setPointerCapture(e.pointerId);let[t,n]=W(e);z.pointers.set(e.pointerId,{x:t,y:n,dx:0,dy:0,moved:!1,color:B()}),z.lastInput=performance.now()/1e3}),y.addEventListener(`pointermove`,e=>{let t=z.pointers.get(e.pointerId);if(!t)return;let[n,r]=W(e);t.dx+=n-t.x,t.dy+=r-t.y,t.x=n,t.y=r,t.moved=!0,z.lastInput=performance.now()/1e3});var G=e=>z.pointers.delete(e.pointerId);y.addEventListener(`pointerup`,G),y.addEventListener(`pointercancel`,G);function fe(){let e=b.matches?2600:6e3;for(let t of z.pointers.values()){if(!t.moved)continue;let n=t.dx*e*(I<1?I:1),r=t.dy*e,i=Math.min(1,Math.hypot(t.dx,t.dy)*40)*.5+.12;V(t.x,t.y,n,r,t.color.clone().multiplyScalar(i)),t.dx=t.dy=0,t.moved=!1,Math.random()<.02&&(t.color=B())}}var K=[...document.querySelectorAll(`[data-palette]`)];function q(e){for(let t of K){let n=t===e;t.setAttribute(`aria-checked`,n),t.tabIndex=n?0:-1}z.palette=Number(e.dataset.palette);for(let e of z.pointers.values())e.color=B()}K.forEach((e,t)=>{e.tabIndex=t===0?0:-1,e.addEventListener(`click`,()=>q(e)),e.addEventListener(`keydown`,e=>{let n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!n)return;e.preventDefault();let r=K[(t+n+K.length)%K.length];q(r),r.focus()})});var J=document.getElementById(`viscosity`);J.addEventListener(`input`,()=>{z.viscosity=J.value/100}),document.getElementById(`clear`).addEventListener(`click`,U),addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target.closest?.(`button, input`);e.code===`Space`&&!t?(e.preventDefault(),H(),z.lastInput=performance.now()/1e3):e.code===`KeyC`&&e.target.type!==`range`&&U()});var Y=performance.now(),X=0,Z=0,Q=!1;addEventListener(`resize`,()=>{Q=!0});function $(e){requestAnimationFrame($);let t=Math.min((e-Y)/1e3,.1);Y=e,Q&&(Q=!1,L()),Z++,Z>60&&P<C.length-1&&(X=t>.028?X+1:Math.max(0,X-2),X>45&&(P++,X=0,Z=0,L()));let n=e/1e3,r=Math.min(t,1/30)*(b.matches?.55:1);fe(),de(n,r),le(r),ue(n)}L(),H(b.matches?4:7),requestAnimationFrame($);