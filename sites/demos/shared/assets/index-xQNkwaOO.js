import{I as e,M as t,R as n,S as r,St as i,Y as a,bt as o,ct as s,et as c,n as l,o as u,w as d,xt as f}from"./three.module-MFWtKeAY.js";import"./nav-B3fwUXBg.js";var ee=`
in vec3 position;
void main(){ gl_Position = vec4(position.xy, 0., 1.); }
`,te=`
precision highp float;
uniform vec2 uRes;
uniform vec2 uJitter;
uniform vec3 uCamPos, uRight, uUp, uFwd;
uniform float uTan, uGap, uPower, uBoxScale, uBoxNorm, uBlend;
uniform int uMode, uMaxSteps;
uniform vec3 uPa, uPb, uPc, uPd, uBg, uGlow;
uniform sampler2D uPrev;
out vec4 outColor;

vec4 trap;

float deBulb(vec3 p){
  vec3 z = p; float dr = 1., r = 0.;
  trap = vec4(abs(z), dot(z,z));
  for(int i=0;i<9;i++){
    r = length(z);
    if(r>2.) break;
    float theta = acos(clamp(z.z/max(r,1e-9),-1.,1.))*uPower;
    float phi = atan(z.y,z.x)*uPower;
    dr = pow(r,uPower-1.)*uPower*dr+1.;
    z = pow(r,uPower)*vec3(sin(theta)*cos(phi), sin(theta)*sin(phi), cos(theta))+p;
    trap = min(trap, vec4(abs(z), dot(z,z)));
  }
  return .5*log(max(r,1e-9))*r/dr;
}
float deBox(vec3 p){
  vec3 c = p*uBoxNorm, z = c; float dr = 1.;
  trap = vec4(abs(z), dot(z,z));
  for(int i=0;i<12;i++){
    z = clamp(z,-1.,1.)*2.-z;
    float r2 = dot(z,z);
    if(r2<.25){ z*=4.; dr*=4.; } else if(r2<1.){ z/=r2; dr/=r2; }
    z = z*uBoxScale+c; dr = dr*abs(uBoxScale)+1.;
    trap = min(trap, vec4(abs(z)*.25, dot(z,z)*.02));
  }
  return length(z)/abs(dr)/uBoxNorm;
}
float de(vec3 p){ return uMode==0 ? deBulb(p) : deBox(p); }

vec3 palette(float t){ return uPa + uPb*cos(6.28318*(uPc*t+uPd)); }
vec3 background(vec3 rd){
  float h = rd.y*.5+.5;
  return uBg*mix(.35,1.,h*h) + uGlow*.04*pow(max(dot(rd,-uFwd)*.5+.5,0.),6.);
}

void main(){
  vec2 frag = gl_FragCoord.xy + uJitter;
  vec2 sp = (2.*frag-uRes)/uRes.y;
  vec3 ro = uCamPos;
  vec3 rd = normalize(uFwd + uTan*(sp.x*uRight + sp.y*uUp));
  float pix = 2.*uTan/uRes.y;

  float t = 0., d = 1e9, glow = 0., eps = 0.;
  float tmax = length(ro)+2.;
  bool hit = false; int steps = 0;
  for(int i=0;i<300;i++){
    if(i>=uMaxSteps) break;
    steps = i;
    vec3 p = ro+rd*t;
    d = de(p);
    eps = max(pix*t*.55, 2e-7);
    if(d<eps){ hit = true; break; }
    float rel = d/(t*.035+1e-7);
    glow += 1./(1.+rel*rel);
    t += d*.85;
    if(t>tmax) break;
  }

  vec3 col;
  if(hit){
    vec3 p = ro+rd*t;
    float h = eps*.7;
    vec2 k = vec2(1.,-1.);
    vec3 n = normalize(k.xyy*de(p+k.xyy*h)+k.yyx*de(p+k.yyx*h)+k.yxy*de(p+k.yxy*h)+k.xxx*de(p+k.xxx*h));
    de(p);
    vec4 tr = trap;

    vec3 L = normalize(-.55*uRight + .75*uUp - .35*uFwd + vec3(0.,.25,0.));
    float scale = t;

    float occ = 0., w = 1.;
    for(int j=1;j<=5;j++){
      float hh = scale*.007*float(j);
      occ += w*(hh-de(p+n*hh))/hh;
      w *= .6;
    }
    float ao = clamp(1.-.3*occ,0.,1.);
    ao *= mix(1., 1.-float(steps)/float(uMaxSteps), .35);
    ao = .25+.75*ao;

    float sh = 1., st = eps*6.;
    for(int j=0;j<32;j++){
      float sd = de(p+n*eps*2.+L*st);
      sh = min(sh, 6.*sd/st);
      st += clamp(sd, eps*3., scale*.15);
      if(sd<eps*.4 || st>scale*2.5) break;
    }
    sh = clamp(sh,0.,1.);
    sh = sh*sh*(3.-2.*sh);

    float ndv = max(dot(n,-rd),0.);
    float fres = pow(1.-ndv,4.);
    float u = .55*sqrt(tr.w) + .5*tr.x + .25*tr.z;
    vec3 alb = palette(u + fres*.45);
    vec3 irid = palette(u + .33 + ndv*.6);

    float dif = max(dot(n,L),0.)*sh;
    float amb = .55+.45*n.y;
    float spe = pow(max(dot(reflect(rd,n),L),0.),40.)*sh;

    float back = max(dot(n,-L*vec3(-1.,1.,-1.)),0.)*.25;
    col = alb*(dif*vec3(1.45,1.3,1.15) + (amb*.26+back)*ao*(uBg*6.+vec3(.5,.48,.62)));
    col += spe*.7*mix(vec3(1.),irid,.5);
    col += fres*ao*irid*.55;

    float fog = 1.-exp(-max(t-uGap,0.)/(uGap*6.+1e-7));
    col = mix(col, background(rd), fog);
  } else {
    col = background(rd);
  }
  col += uGlow*glow*.005;

  vec3 prev = texture(uPrev, gl_FragCoord.xy/uRes).rgb;
  outColor = vec4(mix(prev, col, uBlend), 1.);
}
`,ne=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
out vec4 outColor;
void main(){
  vec2 uv = gl_FragCoord.xy/uRes;
  vec3 c = texture(uTex, uv).rgb*1.05;
  c = (c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  c = pow(clamp(c,0.,1.), vec3(1./2.2));
  vec2 q = uv-.5;
  c *= 1.-.55*dot(q,q);
  c += (fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  outColor = vec4(c,1.);
}
`;function re(e,t,n,r){let i=e,a=t,o=n,s=1,c=0;for(let l=0;l<9&&(c=Math.hypot(i,a,o),!(c>2));l++){let l=Math.acos(Math.max(-1,Math.min(1,o/(c||1e-9))))*r,u=Math.atan2(a,i)*r;s=c**(r-1)*r*s+1;let d=c**+r;i=d*Math.sin(l)*Math.cos(u)+e,a=d*Math.sin(l)*Math.sin(u)+t,o=d*Math.cos(l)+n}return c<1e-9?0:.5*Math.log(c)*c/s}var p=2.6;function ie(e,t,n,r){let i=p,a=e*i,o=t*i,s=n*i,c=a,l=o,u=s,d=1,f=e=>e>1?2-e:e<-1?-2-e:e;for(let e=0;e<12;e++){c=f(c),l=f(l),u=f(u);let e=c*c+l*l+u*u;e<.25?(c*=4,l*=4,u*=4,d*=4):e<1&&(c/=e,l/=e,u/=e,d/=e),c=c*r+a,l=l*r+o,u=u*r+s,d=d*Math.abs(r)+1}return Math.hypot(c,l,u)/Math.abs(d)/i}function ae(e,t,n,r,i,a){let o=0,s=3.2;for(let c=0;c<400;c++){let c=s-o;if(c<=0)return 0;let l=e(t*c,n*c,r*c,i);if(l<Math.max(a*.02,2e-7))return c;o+=l*.85}return s-o}var m=e=>document.getElementById(e),h=m(`abyss`),oe=m(`depth`),g=m(`power`),se=m(`power-label`),ce=m(`power-value`),_=m(`morph`),v=document.querySelectorAll(`[data-mode]`),le=document.querySelectorAll(`[data-palette]`),y=matchMedia(`(prefers-reduced-motion: reduce)`),b=matchMedia(`(max-width: 850px), (pointer: coarse)`).matches,ue={perlet:{a:[.56,.52,.6],b:[.44,.4,.42],c:[1,1,1],d:[0,.16,.33],bg:[.016,.014,.03],glow:[.55,.42,.95]},zar:{a:[.55,.32,.2],b:[.5,.34,.22],c:[1,.9,.6],d:[0,.12,.22],bg:[.03,.012,.01],glow:[1,.45,.2]},led:{a:[.3,.5,.6],b:[.32,.36,.36],c:[.8,.9,1],d:[.34,.46,.6],bg:[.006,.02,.034],glow:[.3,.75,1]}},x=[{de:re,label:`Mocnina`,min:3,max:12,step:.1,rest:8,center:8,amp:2},{de:ie,label:`Měřítko`,min:-2.6,max:-1.3,step:.01,rest:-1.8,center:-1.8,amp:.3}],S=(e,t)=>e.center-e.amp*Math.cos(t),C=2.3,de=4e3,w=new Intl.NumberFormat(`cs-CZ`,{minimumFractionDigits:1,maximumFractionDigits:1}),fe=new Intl.NumberFormat(`cs-CZ`,{maximumFractionDigits:0}),T={mode:0,param:8,phase:0,morphing:!y.matches,yaw:.7,pitch:.35,zoom:1,vYaw:0,vPitch:0,vZoom:0},E;try{if(E=new l({canvas:h,antialias:!1,alpha:!1,powerPreference:`high-performance`}),!E.capabilities.isWebGL2)throw Error(`WebGL 2 missing`)}catch{throw m(`unavailable`).hidden=!1,h.hidden=!0,Error(`WebGL unavailable`)}E.setPixelRatio(1);var D=new a(2,2),O=()=>new f,k=new c({glslVersion:r,vertexShader:ee,fragmentShader:te,depthTest:!1,depthWrite:!1,uniforms:{uRes:{value:new o},uJitter:{value:new o},uCamPos:{value:O()},uRight:{value:O()},uUp:{value:O()},uFwd:{value:O()},uTan:{value:Math.tan(e.degToRad(24))},uGap:{value:C},uPower:{value:8},uBoxScale:{value:-1.8},uBoxNorm:{value:p},uBlend:{value:1},uMode:{value:0},uMaxSteps:{value:b?130:220},uPa:{value:O()},uPb:{value:O()},uPc:{value:O()},uPd:{value:O()},uBg:{value:O()},uGlow:{value:O()},uPrev:{value:null}}}),A=new c({glslVersion:r,vertexShader:ee,fragmentShader:ne,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uRes:{value:new o}}}),pe=new s;pe.add(new n(D,k));var me=new s;me.add(new n(D,A));var he=new u,j={type:d,minFilter:t,magFilter:t,depthBuffer:!1},M=new i(1,1,j),N=new i(1,1,j),P=Math.min(devicePixelRatio||1,b?1.25:1.5),ge=b?16:40,F=0,I=0,L=b?.4:.55,R=0,z=-1e9,B=!0,V=performance.now(),H=0,U=0,W=0;function _e(){F=Math.max(1,Math.round(innerWidth*P)),I=Math.max(1,Math.round(innerHeight*P)),E.setSize(F,I,!1),A.uniforms.uRes.value.set(F,I),k.uniforms.uTan.value=Math.tan(e.degToRad(24))*Math.max(1,(I/F)**.85),W=0,B=!0}function ve(e){let t=ue[e],n=k.uniforms;n.uPa.value.fromArray(t.a),n.uPb.value.fromArray(t.b),n.uPc.value.fromArray(t.c),n.uPd.value.fromArray(t.d),n.uBg.value.fromArray(t.bg),n.uGlow.value.fromArray(t.glow),le.forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.palette===e))),J()}function G(e){T.mode=e;let t=x[e];g.min=t.min,g.max=t.max,g.step=t.step,se.textContent=t.label,T.param=T.morphing?S(t,T.phase):t.rest,k.uniforms.uMode.value=e,v.forEach(t=>t.setAttribute(`aria-pressed`,String(Number(t.dataset.mode)===e))),K(),J()}function K(){g.value=T.param,ce.textContent=w.format(T.param),g.setAttribute(`aria-valuetext`,w.format(T.param))}function q(e){if(T.morphing=e,_.setAttribute(`aria-pressed`,String(e)),_.setAttribute(`aria-label`,e?`Zastavit proměnu`:`Spustit proměnu`),e){let e=x[T.mode];T.phase=Math.acos(Math.max(-1,Math.min(1,(e.center-T.param)/e.amp)))}}function J(){B=!0,R=0}function Y(){z=performance.now(),J()}function ye(){let e=new f(Math.cos(T.pitch)*Math.sin(T.yaw),Math.sin(T.pitch),Math.cos(T.pitch)*Math.cos(T.yaw)),t=C/T.zoom,n=ae(x[T.mode].de,e.x,e.y,e.z,T.param,t),r=k.uniforms;r.uCamPos.value.copy(e).multiplyScalar(n+t),r.uFwd.value.copy(e).negate(),r.uRight.value.crossVectors(r.uFwd.value,new f(0,1,0)).normalize(),r.uUp.value.crossVectors(r.uRight.value,r.uFwd.value),r.uGap.value=t,r.uPower.value=T.param,r.uBoxScale.value=T.param}function X(e){T.zoom=Math.min(de,Math.max(.6,T.zoom*e)),oe.textContent=`×`+(T.zoom<10?w.format(T.zoom):fe.format(T.zoom))}function be(){return Math.min(1,1.4/T.zoom)}function xe(e,t){let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r}function Se(e){requestAnimationFrame(Se);let t=Math.min(.1,(e-V)/1e3);V=e;let n=Math.exp(-t*(y.matches?30:5.5));Math.abs(T.vYaw)+Math.abs(T.vPitch)+Math.abs(T.vZoom)>1e-4?(T.yaw+=T.vYaw*t,T.pitch=Math.max(-1.45,Math.min(1.45,T.pitch+T.vPitch*t)),X(Math.exp(T.vZoom*t)),Z||(T.vYaw*=n,T.vPitch*=n),T.vZoom*=n,Y()):T.vYaw=T.vPitch=T.vZoom=0,T.morphing&&(T.phase+=t*.12,T.param=S(x[T.mode],T.phase),K(),B=!0);let r=e-z<140,i=r||T.morphing;if(!i&&R>=ge&&!B)return;i&&R>2&&(t>.034?H++:t<.02&&U++,H>4&&(L=Math.max(.18,L*.85),H=U=0),U>20&&(L=Math.min(1,L*1.12),H=U=0));let a=i?Math.round(L*20)/20:1;if(a!==W){W=a;let e=Math.max(1,Math.round(F*a)),t=Math.max(1,Math.round(I*a));M.setSize(e,t),N.setSize(e,t),k.uniforms.uRes.value.set(e,t),R=0}ye();let o=k.uniforms;r||R===0?(o.uBlend.value=1,o.uJitter.value.set(0,0)):(o.uBlend.value=T.morphing?Math.max(.35,1/(R+1)):1/(R+1),o.uJitter.value.set(xe(R+1,2)-.5,xe(R+1,3)-.5)),o.uPrev.value=M.texture,E.setRenderTarget(N),E.render(pe,he),[M,N]=[N,M],E.setRenderTarget(null),A.uniforms.uTex.value=M.texture,E.render(me,he),R++,B=!1,document.body.classList.remove(`loading`)}var Z=!1,Q=new Map,$=0;h.addEventListener(`pointerdown`,e=>{if(h.setPointerCapture(e.pointerId),Q.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp}),Z=!0,T.vYaw=T.vPitch=0,Q.size===2){let[e,t]=[...Q.values()];$=Math.hypot(e.x-t.x,e.y-t.y)}}),h.addEventListener(`pointermove`,e=>{let t=Q.get(e.pointerId);if(!t)return;if(Q.size===2){t.x=e.clientX,t.y=e.clientY;let[n,r]=[...Q.values()],i=Math.hypot(n.x-r.x,n.y-r.y);$>0&&(X((i/$)**1.6),Y()),$=i;return}let n=e.clientX-t.x,r=e.clientY-t.y,i=Math.max(1,e.timeStamp-t.t)/1e3,a=3.2/Math.min(innerWidth,innerHeight)*be();T.yaw-=n*a,T.pitch=Math.max(-1.45,Math.min(1.45,T.pitch+r*a));let o=.5;T.vYaw=T.vYaw*.5+-n*a/i*o,T.vPitch=T.vPitch*.5+r*a/i*o,t.x=e.clientX,t.y=e.clientY,t.t=e.timeStamp,Y()});function Ce(e){let t=Q.get(e.pointerId);Q.delete(e.pointerId),$=0,Q.size===0&&(Z=!1,(!t||e.timeStamp-t.t>80||y.matches)&&(T.vYaw=T.vPitch=0))}h.addEventListener(`pointerup`,Ce),h.addEventListener(`pointercancel`,Ce),h.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaMode===1?e.deltaY*16:e.deltaY;y.matches?X(Math.exp(-t*.002)):T.vZoom-=t*.012,Y()},{passive:!1}),addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement||e.metaKey||e.ctrlKey||e.altKey)return;let t=.09*be(),n=y.matches,r=(e,t)=>{n?e===`vYaw`?T.yaw+=t*.25:T.pitch=Math.max(-1.45,Math.min(1.45,T.pitch+t*.25)):T[e]+=t*2.2};switch(e.key){case`ArrowLeft`:r(`vYaw`,t*4);break;case`ArrowRight`:r(`vYaw`,-t*4);break;case`ArrowUp`:r(`vPitch`,t*4);break;case`ArrowDown`:r(`vPitch`,-t*4);break;case`+`:case`=`:n?X(1.5):T.vZoom+=1.6;break;case`-`:case`_`:n?X(1/1.5):T.vZoom-=1.6;break;case`Home`:Object.assign(T,{yaw:.7,pitch:.35,vYaw:0,vPitch:0,vZoom:0}),T.zoom=1,X(1);break;case`m`:case`M`:G(1-T.mode);break;default:return}e.preventDefault(),Y()}),v.forEach(e=>e.addEventListener(`click`,()=>G(Number(e.dataset.mode)))),le.forEach(e=>e.addEventListener(`click`,()=>ve(e.dataset.palette))),_.addEventListener(`click`,()=>{q(!T.morphing),J()}),g.addEventListener(`input`,()=>{T.morphing&&q(!1),T.param=Number(g.value),K(),Y()}),y.addEventListener(`change`,()=>{y.matches&&T.morphing&&q(!1)}),addEventListener(`resize`,_e),_e(),ve(`perlet`),q(T.morphing),G(0),X(1),requestAnimationFrame(Se);