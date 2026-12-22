import{C as e,I as t,M as n,N as r,P as i,Q as a,R as o,St as s,Y as c,_ as l,a as u,b as d,ct as f,f as p,g as m,i as h,it as g,l as _,lt as v,n as y,pt as b,q as x,r as S,rt as C,s as w,xt as T}from"./three.module-MFWtKeAY.js";import"./nav-B3fwUXBg.js";var E=`
uniform float noon, night, clockTime;
uniform vec3 sun;
uniform sampler2D noiseMap;
const float tau = 6.28318530718;

float noiseAt(vec2 xy) {
  return texture2D(noiseMap, xy / 256.).r;
}
float turbulence(vec2 p) {
  return noiseAt(p)*.5 + noiseAt(p*2.15)*.27 + noiseAt(p*4.4)*.14
    + noiseAt(p*9.1)*.07 + noiseAt(p*18.6)*.035;
}
vec3 tint(vec3 dawn, vec3 day, vec3 dusk) {
  return mix(mix(dawn, day, noon), dusk, night);
}
vec3 haze(vec3 dir) {
  float facing = pow(max(dot(dir,sun),0.),6.);
  vec3 horizon = tint(vec3(.99,.625,.495),vec3(.69,.842,.907),vec3(.215,.247,.43));
  return horizon + facing*tint(vec3(.24,.255,.135),vec3(.22,.15,.085),vec3(.105,.18,.18));
}
vec3 mist(vec3 surface, vec3 world) {
  vec3 ray = world - cameraPosition;
  float distanceToEye = length(ray);
  vec3 dir = normalize(ray);
  float lower = exp(-max(world.y,0.)*.057);
  float fog = (1.-exp(-distanceToEye*(.00345+lower*.005)*(1.-.24*noon)));
  float rays = exp(-25.*length(dir.xz-sun.xz)*.4);
  vec3 air = haze(dir)*mix(.82,1.,lower);
  air += rays * tint(vec3(.16,.095,.028),vec3(.05),vec3(.02));
  return mix(surface,air,fog);
}
float grain() {
  vec2 seed = gl_FragCoord.xy;
  return fract(52.982 * fract(dot(seed,vec2(.06711056,.00583715))))-.5;
}
`;function D(e){let t=Uint8Array.from({length:65536},()=>e()*256),i=new l(t,256,256,C);return i.wrapS=i.wrapT=g,i.magFilter=n,i.minFilter=r,i.generateMipmaps=!0,i.needsUpdate=!0,{noiseMap:{value:i},clockTime:{value:0},noon:{value:0},night:{value:0},sun:{value:new T}}}function O(e){let t=new o(new b(1600,40,20),new v({uniforms:e,side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction = position;
        gl_Position = projectionMatrix*viewMatrix*vec4(position + cameraPosition,1.);
      }
    `,fragmentShader:E+`
      varying vec3 direction;
      void main(){
        vec3 ray = normalize(direction);
        float h = max(0.,ray.y);
        float radius = length(ray-sun);
        vec3 zenith = tint(vec3(.215,.385,.56),vec3(.032,.38,.7),vec3(.014,.028,.113));
        vec3 middle = tint(vec3(.975,.578,.511),vec3(.265,.664,.873),vec3(.08,.109,.266));
        vec3 color = mix(haze(ray),middle,smoothstep(.0,.26,h));
        color = mix(color,zenith,smoothstep(.125,.48,h));
        color += tint(vec3(.4,.237,.108),vec3(.22,.19,.15),vec3(.13,.25,.35))
             * exp(-radius*4.7);

        vec2 st = ray.xy*155.;
        vec2 cell = floor(st);
        float star = step(.972,noiseAt(cell+.5))*(1.-smoothstep(.0,.17,length(fract(st)-.5)));
        color += night*star*smoothstep(.05,.32,h)*(.65+.25*sin(clockTime*2.+cell.y));

        vec3 light = tint(vec3(1.,.945,.61),vec3(1.,.975,.88),vec3(.57,.84,1.));
        float size = .055-.021*noon-.011*night;
        color += light*(.33*exp(-radius*12.)+.37*exp(-abs(radius-size)*54.));
        color = mix(color,mix(vec3(1.,.992,.869),light+vec3(.124),night),1.-smoothstep(size-.0008,size+.0008,radius));

        // Wind-driven high cirrus on a plane above the viewing point.
        vec2 p = ray.xz/(h+.026);
        p = p*vec2(2.0,4.9) + vec2(45.+clockTime*.035,1.);
        float cloud = turbulence(p+4.*noiseAt(p*.28));
        float edge = smoothstep(.5,.71,cloud)*smoothstep(.0,.135,h);
        vec3 cloudColor = tint(vec3(1.,.812,.677),vec3(1.,.994,.958),vec3(.19,.254,.421));
        color = mix(color,cloudColor,edge*(.47+.19*noon)*smoothstep(size,size+.12,radius));
        gl_FragColor = vec4(color+grain()*.018,1.);
      }
    `}));return t.frustumCulled=!1,t.renderOrder=8,t}function ee(e,t){let n=new o(new c(2300,2300),new v({uniforms:{...e,reflection:{value:t.texture}},vertexShader:`
      varying vec3 world;
      varying vec4 projected;
      void main() {
        world = (modelMatrix*vec4(position,1.)).xyz;
        projected = projectionMatrix*viewMatrix*vec4(world,1.);
        gl_Position = projected;
      }
    `,fragmentShader:E+`
      uniform sampler2D reflection;
      varying vec3 world;
      varying vec4 projected;
      void main(){
        vec2 uv = projected.xy/projected.w*.5+.5;
        uv.y = 1.-uv.y;
        vec3 ray = normalize(world-cameraPosition);
        vec2 p = world.xz * vec2(.37,2.4);
        float t = clockTime*.65;
        float ripple = noiseAt(p+vec2(.5*t,t))*.54 + noiseAt(p*1.98-vec2(.2*t,1.2*t))*.31
                     + noiseAt(p*4.23+t)*.15-.5;
        float broad = turbulence(p*.075-t*.12)-.5;
        float wave = ripple+.32*broad;
        uv += vec2(ripple*.018,wave*.081);
        vec3 mirror = texture2D(reflection,clamp(uv,.001,.999)).rgb;
        float fresnel = clamp(.92+ray.y*.73, .19,1.);
        vec3 deep = tint(vec3(.082,.216,.256),vec3(.008,.286,.336),vec3(.027,.047,.118));
        vec3 color = mix(deep,mirror,fresnel);
        vec3 reflectedSun = sun*vec3(1.,-1.,1.);
        float delta = length((ray-reflectedSun).xy*vec2(1.,.39)+vec2(wave*.168,wave*.32));
        float glints = 1.-smoothstep(.016,.052,delta);
        color += tint(vec3(1.,.71,.335),vec3(.95,.83,.62),vec3(.36,.63,1.))
                *(glints*.71+.16*exp(-delta*6.));
        color += ripple*.046+grain()*.021;
        gl_FragColor = vec4(color,1.);
      }
    `}));return n.renderOrder=2,n.rotation.x=-Math.PI/2,n.position.z=-450,n}var k=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,ee=_-C+2*d,k=v-w+2*d,A=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,re=this.perm[j+this.perm[M+this.perm[N]]]%12,ie=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,ae=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,oe=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,P=.6-g*g-_*_-v*v;P<0?r=0:(P*=P,r=P*P*this._dot3(this.grad3[re],g,_,v));let F=.6-T*T-E*E-D*D;F<0?i=0:(F*=F,i=F*F*this._dot3(this.grad3[ie],T,E,D));let I=.6-O*O-ee*ee-k*k;I<0?a=0:(I*=I,a=I*I*this._dot3(this.grad3[ae],O,ee,k));let L=.6-A*A-te*te-ne*ne;return L<0?o=0:(L*=L,o=L*L*this._dot3(this.grad3[oe],A,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,ee=w>E?16:0,k=T>E?8:0,A=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+ee+k+A+te+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),re=+(a[j][2]>=3),ie=+(a[j][3]>=3),ae=+(a[j][0]>=2),oe=+(a[j][1]>=2),P=+(a[j][2]>=2),F=+(a[j][3]>=2),I=+(a[j][0]>=1),L=+(a[j][1]>=1),se=+(a[j][2]>=1),ce=+(a[j][3]>=1),le=w-M+c,ue=T-N+c,de=E-re+c,fe=D-ie+c,pe=w-ae+2*c,me=T-oe+2*c,he=E-P+2*c,R=D-F+2*c,z=w-I+3*c,ge=T-L+3*c,B=E-se+3*c,_e=D-ce+3*c,V=w-1+4*c,ve=T-1+4*c,H=E-1+4*c,ye=D-1+4*c,U=h&255,W=g&255,G=_&255,K=v&255,be=o[U+o[W+o[G+o[K]]]]%32,xe=o[U+M+o[W+N+o[G+re+o[K+ie]]]]%32,Se=o[U+ae+o[W+oe+o[G+P+o[K+F]]]]%32,q=o[U+I+o[W+L+o[G+se+o[K+ce]]]]%32,Ce=o[U+1+o[W+1+o[G+1+o[K+1]]]]%32,J=.6-w*w-T*T-E*E-D*D;J<0?l=0:(J*=J,l=J*J*this._dot4(i[be],w,T,E,D));let Y=.6-le*le-ue*ue-de*de-fe*fe;Y<0?u=0:(Y*=Y,u=Y*Y*this._dot4(i[xe],le,ue,de,fe));let X=.6-pe*pe-me*me-he*he-R*R;X<0?d=0:(X*=X,d=X*X*this._dot4(i[Se],pe,me,he,R));let Z=.6-z*z-ge*ge-B*B-_e*_e;Z<0?f=0:(Z*=Z,f=Z*Z*this._dot4(i[q],z,ge,B,_e));let Q=.6-V*V-ve*ve-H*H-ye*ye;return Q<0?p=0:(Q*=Q,p=Q*Q*this._dot4(i[Ce],V,ve,H,ye)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},A=e=>2*Math.PI*e/600,te=t.clamp,ne=e=>9*Math.sin(A(e)*2-1.6)+5*Math.sin(A(e)*4+.4),j=e=>26+8*Math.sin(A(e)*2+.12)+4*Math.sin(A(e)*3-.4),M=`
  varying vec3 world, slope;
  void main() {
    world = (modelMatrix*vec4(position,1.)).xyz;
    #ifdef VALLEY
      world.y *= 1.-smoothstep(205.,355.,cameraPosition.z-world.z);
    #endif
    slope = normal;
    gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,N=E+`
  varying vec3 world, slope;
  void main() {
    vec3 n = normalize(slope);
    vec3 face = normalize(cross(dFdx(world),dFdy(world)));
    if(face.y<0.) face=-face;
    vec3 normalDir = normalize(mix(n,face,.31));
    vec2 p = vec2(world.x - world.y*.6, abs(mod(-world.z,600.)-300.) + world.y*.67);
    float rock = turbulence(p*.42);
    float shade = dot(normalDir,normalize(vec3(sun.x,.44+noon*.65,-1.)));
    float light = smoothstep(.16,.76,shade+rock*.19-.12);
    float variation = turbulence(p*.061);
    float steep = smoothstep(.56,.82,normalDir.y+rock*.33-.24);
    vec3 stone = tint(vec3(.105,.125,.168),vec3(.185,.24,.31),vec3(.03,.051,.114));
    vec3 grass = tint(vec3(.074,.141,.129),vec3(.16,.316,.25),vec3(.03,.074,.132));
    vec3 ground = mix(stone,grass,steep);
    ground += tint(vec3(.485,.246,.115),vec3(.389,.392,.264),vec3(.062,.12,.17))
      * light*(.31+variation*.72);
    ground *= .61 + .8*rock;
    ground = mix(ground,stone*.68,(1.-smoothstep(.0,1.7,world.y))*.65);
    vec3 color = mist(ground,world);
    gl_FragColor = vec4(color+grain()*.024,1.);
  }
`;function re(e){let t=document.createElement(`canvas`);t.width=192,t.height=384;let n=t.getContext(`2d`);n.lineCap=`round`,n.fillStyle=`#aaa`,n.fillRect(94,16,4,362);function r(t,i,a,o,s,c){if(n.beginPath(),n.moveTo(t,i),n.lineTo(t+a,i+o),n.lineWidth=s,n.stroke(),c!==0)for(let n=0;n<8;n++){let l=n*.11+e()*.2;r(t+l*a,i+l*o,a*(.3-l*.18),(.4-l*.15)*o+(e()-.6)*s*3,s*.55,c-1)}}for(let t=0;t<175;t++){let i=e(),a=Math.floor(88+e()*106+56*(1-i));n.strokeStyle=`rgb(`+[a,a,a].join(`,`)+`)`,r(96,10+i*311,(2+Math.sqrt(i)*i*64)*(.25+.75*e())*(t%2?1:-1),6+e()*31*i,2+e()*5,2)}return new w(t)}function ie(e,t,n){let r=new u,i=[],a=[],s=[],c=[];for(let t=0;t<e.length;t+=4){let n=e[t],r=e[t+1],o=e[t+2],l=e[t+3];for(let[e,t]of[[0,0],[1,0],[1,1],[0,1]])i.push(n+(e-.5)*l*.51,r+(t-.1)*l,o),a.push(e,t),s.push(n);c.push(t,t+1,t+2,t,t+2,t+3)}return r.setIndex(c),r.setAttribute(`position`,new d(i,3)),r.setAttribute(`uv`,new d(a,2)),r.setAttribute(`treeX`,new d(s,1)),new o(r,new v({uniforms:{...t,pine:{value:n}},side:2,vertexShader:`
      attribute float treeX;
      varying vec3 world;
      varying vec2 coord;
      varying float seed;
      void main(){
        coord = uv;
        seed = fract(treeX*91.);
        world = (modelMatrix*vec4(position,1.)).xyz;
        world.y *= 1.-smoothstep(205.,355.,cameraPosition.z-world.z);
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,fragmentShader:E+`
      uniform sampler2D pine;
      varying vec3 world;
      varying vec2 coord;
      varying float seed;
      void main() {
        vec4 needles = texture2D(pine,coord);
        if(needles.a<.32) discard;
        vec3 base = tint(vec3(.031,.076,.085),vec3(.028,.155,.14),vec3(.013,.029,.077));
        float crown = pow(coord.y,1.8)*seed;
        vec3 light = tint(vec3(.296,.125,.03), vec3(.355,.422,.164), vec3(.04,.095,.152));
        vec3 color = base*(.63+needles.r*.67) + light*needles.r*crown;
        gl_FragColor = vec4(mist(color,world)+grain()*.02,1.);
      }
    `}))}function ae(t,n){let r=new e,i=new k({random:n}),a=re(n),s=new v({vertexShader:M,fragmentShader:N,uniforms:t,side:2,defines:{VALLEY:1}});for(let e of[-1,1]){function l(t,n){let r=A(n),a=Math.sin(r)*600/(2*Math.PI),o=Math.cos(r)*600/(2*Math.PI),s=n=>i.noise3d(t*n+e*50,a*n,o*n),c=23+Math.sin(3*r+e)*4+i.noise3d(e*81,a*.019,o*.019)*9+i.noise3d(e*81,a*.12,o*.12)*2.5,l=ne(n)+e*(t+c),u=.55+.46*Math.cos(r*4+e*2-1.2),d=.48+.39*u+s(.012)*.51+s(.026)*.31,f=s(.077)*1.6+s(.19)*.92+s(.55)*.32;return[l,t<0?t*.72:(t*(.56*d+.086)+Math.sqrt(t)*1.22*u+f)*te(t*.65,0,1),-n]}let u=new c(1,1,76,360),d=u.attributes.position;for(let e=0;e<=360;e++)for(let t=0;t<=76;t++){let n=-3+240*(t/76)**1.68;d.setXYZ(e*77+t,...l(n,e*600/360))}u.computeVertexNormals();let f=u.attributes.normal;if(f.getY(0)<0)for(let e=0;e<f.array.length;e++)f.array[e]*=-1;let p=new o(u,s);p.userData.rowSize=456,p.userData.segments=360,r.add(p);let m=[];for(let e=0;e<14800;e++){let e=n()*600,[t,r,a]=l(n()**1.5*78,e),o=i.noise(t*.072,e*.063);if(r<.48||r>37+o*7||o<-.57)continue;let s=1.8+n()**2*4.5+o*.77;m.push(t,r-.33,a,s)}let h=ie(m,t,a);h.renderOrder=1,r.add(h)}return r}function oe(t,n){let r=new e,i=new k({random:n}),a=new v({uniforms:t,side:2,vertexShader:M,fragmentShader:E+`
      varying vec3 world, slope;
      void main(){
        vec3 ray = world-cameraPosition;
        vec3 dir = normalize(ray);
        vec3 surface = normalize(mix(slope,normalize(cross(dFdx(world),dFdy(world))),.36));
        vec2 p = vec2(world.x+ray.z*.28,world.y);
        float detail = turbulence(p*.17);
        float ridge = dot(surface,normalize(vec3(-.69,.55,.16)))+detail*.36;
        float light = smoothstep(.18,.67,ridge);
        vec3 base = tint(vec3(.229,.178,.227),vec3(.219,.328,.42),vec3(.053,.081,.189));
        vec3 lit = tint(vec3(.887,.392,.212),vec3(.587,.583,.542),vec3(.125,.216,.338));
        vec3 rock = mix(base,lit,light*.74)*(.67+detail*.58);
        float snow = smoothstep(.92,1.08,(world.y-23.)/125.+surface.y*.35+detail*.38);
        vec3 ice = tint(vec3(.593,.479,.568),vec3(.616,.786,.888),vec3(.17,.198,.364));
        vec3 glint = tint(vec3(1.,.823,.625),vec3(.995,.993,.958),vec3(.4,.577,.717));
        vec3 peak = mix(rock,mix(ice,glint,light),snow);
        float distanceFactor = smoothstep(335.,805.,-ray.z);
        float fog = .24+.34*distanceFactor+.39*exp(-max(world.y,0.)*.021);
        fog += .18*exp(-5.*length(dir-sun));
        vec3 result = mix(peak,haze(dir),clamp(fog,0.,.97));
        gl_FragColor = vec4(result+grain()*.023,1.);
      }
    `});for(let e=0;e<3;e++){let t=new c(1,1,500,30),n=720-e*154;for(let r=0;r<=500;r++){let a=(r/500-.5)*n*3.4;for(let o=0;o<=30;o++){let s=o/30,c=-n+s*n*.35,l=a/n,u=e*.042,d=Math.exp(-Math.abs(l+.464+u)*7),f=Math.exp(-Math.abs(l-.218+u)*9),p=Math.min(1,Math.abs(l+.122)*3),m=.884-e*.204,h=.038+p*.084+.193*d+.181*f;for(let t=4;t<=256;t*=2){let n=1-Math.abs(i.noise(t*(l+.038*s),e*6+s*t*.209));h+=(n-.5)*(4/t)**.86*.103*(.33+.67*p)}let g=21+m*n*h*(1-s)-s*28;t.attributes.position.setXYZ(o*501+r,a,g,c)}}t.computeVertexNormals();let s=new o(t,a);s.renderOrder=6-e,r.add(s)}return r}function P(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new u;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=F(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=F(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function F(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new h(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var I=Math.PI,L=24,se=new _([[.158,-1.02],[.181,-.918],[.299,-.757],[.525,-.479],[.694,-.207],[.79,.038],[.813,.251],[.778,.475],[.695,.652],[.535,.824],[.329,.943],[.119,.993],[0,1]].map(([e,t])=>new T(e,t,0)));function ce(e){let t=L*e,n=e*8,r=new c(1,1,t,n),{position:i,uv:a}=r.attributes;for(let r=0;r<=n;r++){let o=se.getPointAt(r/n);for(let s=0;s<=t;s++){let c=s/t*I*2,l=o.x*(1-.023*Math.cos(s/e*I)**4),u=r*(t+1)+s;i.setXYZ(u,Math.sin(c)*l,o.y,Math.cos(c)*l),a.setXY(u,s/t,r/n)}}r.computeVertexNormals();let o=r.attributes.normal.array;for(let e=0;e<o.length;e++)o[e]*=-1;return r}function le(e,t){return new v({uniforms:{...e,variant:{value:t}},side:2,vertexShader:`
      varying vec3 world, norm;
      varying vec2 coord;
      void main(){
        coord = uv;
        norm = normalize(mat3(modelMatrix)*normal);
        world = (modelMatrix*vec4(position,1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,fragmentShader:E+`
      varying vec3 world, norm;
      varying vec2 coord;
      uniform float variant;

      float stripe(float offset, float width, float feather) {
        return 1.-smoothstep(width-feather,width+feather,abs(offset));
      }
      void main(){
        float x = coord.x*24.;
        float v = coord.y;
        vec3 n = normalize(norm);
        vec3 ray = normalize(world-cameraPosition);
        vec3 red = vec3(.96,.214,.064);
        vec3 vanilla = vec3(1.,.876,.624);
        if(variant>0.5) red = vec3(.057,.234,.261);
        if(variant>1.5) red = vec3(.959,.465,.081);
        float gore = fract(x);
        float edge = min(gore,1.-gore);
        float dx = min(.26,fwidth(x)*.57);
        float dy = max(.001,fwidth(v)*.52);
        float pattern = smoothstep(-dx,dx,sin(x*1.570796));
        float angle = abs(fract(x*.25)-.5);
        float trim = .176 + .099*angle;
        float cap = .793 - .156*angle;
        float field = smoothstep(trim-dy,trim+dy,v)*(1.-smoothstep(cap-dy,cap+dy,v));
        vec3 dye = mix(red,vanilla,field*pattern);
        float border = stripe(v-trim+.021,.005,dy)+stripe(v-cap-.027,.006,dy);
        border += stripe(v-.044,.009,dy)+stripe(v-.932,.011,dy);
        dye = mix(dye,vanilla,clamp(border,0.,1.));
        dye = mix(dye,vec3(.118,.047,.03),1.-smoothstep(.028-dy,.028+dy,v));

        float seam = 1.-smoothstep(.001,.009+dx,edge);
        float stitch = abs(fract(v*21.+.5)-.5);
        float line = 1.-smoothstep(.01,.025+dy*15.,stitch);
        float fiber = noiseAt(coord*vec2(870.,450.))-.5;
        float volume = abs(sin(gore*3.14159));
        dye *= (1.-seam*.35-line*.105)*(.922+volume*.094+fiber*.072);
        float sunlit = max(0.,dot(n,sun));
        float rim = pow(1.-clamp(-dot(n,ray),0.,1.),2.);
        float left = clamp(dot(n,normalize(vec3(-.72,.47,.42))),0.,1.);
        float flare = .72+.22*sin(clockTime*2.+variant)+.06*cos(clockTime*13.);
        float burner = flare*exp(-abs(v-.084)*7.);
        vec3 ambient = tint(vec3(.738,.574,.566),vec3(.733,.794,.812),vec3(.128,.207,.324));
        vec3 warm = tint(vec3(1.,.72,.355),vec3(.991,.931,.786),vec3(.67,.433,.192));
        vec3 fabricLight = ambient*(.91+.32*n.y) + warm*(.51*left+.36*rim+sunlit);
        vec3 color = dye*fabricLight;
        color += vec3(1.,.436,.078)*pow(burner,.91)*(1.13+night)*(.57+.6*dye.g);
        color += dye*vec3(.6,.274,.058)*night*flare*(1.-v);
        color += rim*warm*(.26+.54*left);
        vec3 air = mist(color,world);
        float distanceFactor = smoothstep(25.,140.,distance(world,cameraPosition));
        color = mix(color,air,.13+.87*distanceFactor);
        gl_FragColor = vec4(color+grain()*.025,1.);
      }
    `})}function ue(e,t){let n=[];function r(e,t,r,a,o){let s=e.index?e.toNonIndexed():e;s.translate(t,r,a);let c=new p().setHex(o,i),l=new h(new Float32Array(s.attributes.position.count*3),3);for(let e=0;e<l.count;e++)l.setXYZ(e,c.r,c.g,c.b);s.setAttribute(`dye`,l),n.push(s)}function s(e,t,n,i,a,o,s){r(new S(i,a,o),e,t,n,s)}function c(e,t,n,i,o,s,c,l){let u=new T(i-e,o-t,s-n),d=new m(c,c,u.length(),5);d.applyQuaternion(new a().setFromUnitVectors(new T(0,1,0),u.normalize())),r(d,(e+i)/2,(t+o)/2,(n+s)/2,l)}s(0,-1.346,0,.197,.133,.154,9983012),s(0,-1.288,0,.213,.023,.169,4138012),s(0,-1.41,0,.193,.018,.152,3284765),s(0,-1.126,0,.156,.024,.126,3875872);for(let e of[-1,1]){for(let n of[-1,1])c(e*.09,-1.302,n*.071,e*.079,-1.124,n*.059,t?.007:.011,3415577),c(e*.079,-1.124,n*.059,e*.112,-1.017,n*.108,.0046,2628891),t&&(c(e*.079,-1.124,n*.059,e*.163,-.992,n*.011,.003,2628891),c(e*.079,-1.124,n*.059,e*.014,-.988,n*.16,.003,2628891),s(e*.079,-1.35,n*.077,.011,.115,.008,3480340),r(new b(.024,8,7),e*.083,-1.331,n*.084,0xd39857));if(!t)continue;let n=e<0?-1.228:-1.242;r(new b(.021,10,8),e*.039,n,0,5319971),r(new m(.023,.026,.057,10),e*.039,n-.045,0,3154984)}if(t){for(let e=0;e<7;e++)s(0,-1.305-e*.014,.077,.188,.005,.002,0xb66e35);r(new m(.015,.031,.067,9),0,-1.077,0,0xffb93c)}let l=P(n),u=new v({uniforms:e,vertexShader:`
      attribute vec3 dye;
      varying vec3 diffuse,world;
      void main(){
        world = (modelMatrix*vec4(position,1.)).xyz;
        diffuse = dye*(.61+dot(normal,vec3(-.38,.29,.12)));
        if(dye.r>.99) diffuse = dye*1.5;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,fragmentShader:E+`
      varying vec3 diffuse,world;
      void main(){
        gl_FragColor = vec4(mix(diffuse,mist(diffuse,world),.62),1.);
      }
    `});return new o(l,u)}function de(n){let r=new e,i=ce(3),a=ue(n,!1),s=[0,1,2].map(e=>le(n,e));for(let[e,t]of[0,1,0,2,0].entries()){let c=new o(e===0?ce(7):i,s[t]);c.add(e===0?ue(n,!0):a.clone()),r.add(c)}let c=[[.3,.035,51,8.25],[-.346,.122,93,7.23],[-.231,.103,183,5.66],[.059,.037,202,5.14],[.169,.1,295,4.74]];function l(e,n,i,a){r.position.copy(e.position);for(let[o,s]of r.children.entries()){let[r,l,u,d]=c[o],f=n*(1+o%3),p=u*(1+.133*Math.sin(f+o)),m=Math.sin(f+o+.2)*.028,h=Math.sin(f+o*4)*(o===0?.025:.034)+Math.sin(i*.67+o)*.005,g=t.lerp(1,.34,a),_=o===0?.006*a:(o===1?-.169:-.086)*a,v=Math.max(0,29-e.position.y)*(o===0?.43:.65);s.position.set((r+m)*g*p-(o===0?v*.45:0),(l+h+_)*p+v,-p),s.rotation.set(.019*Math.sin(i*.34+o),.235+.22*Math.sin(n*2+o),.026*Math.cos(i*.54+o)),s.scale.setScalar(d*(1-.34*a))}}return{group:r,update:l}}function fe(t,n){let r=new e,i=new c(1,1),a=new v({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 world;
      varying vec2 coord;
      void main(){
        coord = uv;
        world = (modelMatrix*vec4(position,1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,fragmentShader:E+`
      varying vec3 world;
      varying vec2 coord;
      void main(){
        vec3 ray = world-cameraPosition;
        vec2 uv = coord*vec2(8.,3.)-vec2(clockTime*.049,0.);
        float cloud = turbulence(uv+world.z*.97);
        float mask = 1.-smoothstep(.0,.51,length(coord-.5));
        float a = mask*smoothstep(.23,.71,cloud)*smoothstep(20.,81.,length(ray));
        gl_FragColor = vec4(haze(normalize(ray)),a*.6);
      }
    `});for(let e=0;e<32;e++){let e=new o(i,a);e.scale.set(54+n()*81,9+n()*16,1),e.position.set((n()-.5)*140,3+n()**2*23,-600*n()),r.add(e)}return r}function pe(e,t){let n=[],r=[];for(let e=0;e<10;e++){let i=-.325+e*.018,a=.004-Math.abs(e-6)*.008+t()*.011,o=.006+t()*.007;for(let t of[-1,1])for(let[s,c]of[[0,0],[.45,.26],[1,.09],[.45,.26],[0,0],[.4,.062],[0,0],[.1,-.11],[.4,.062]])n.push(i,a,-1),r.push(t*s*o,c*o,e*4.12)}let i=new u;i.setAttribute(`position`,new d(n,3)),i.setAttribute(`wing`,new d(r,3));let a=new o(i,new v({uniforms:e,side:2,vertexShader:`
      attribute vec3 wing;
      uniform float clockTime;
      void main(){
        vec3 p = position;
        p.xy += wing.xy;
        p.y += abs(wing.x)*.34*sin(clockTime*5.7+wing.z) + .008*sin(clockTime*.6+wing.z);
        p.x += .173*sin(clockTime*.076);
        gl_Position = projectionMatrix*modelViewMatrix*vec4(p*108.,1.);
      }
    `,fragmentShader:`
      void main(){ gl_FragColor=vec4(.18,.12,.17,1.); }
    `}));return a.frustumCulled=!1,a}function me(e,n){let r=42031;function i(){return r=Math.imul(1664525,r)+0x3c6ef35f>>>0,r/4294967296}let a=new y({canvas:e,context:n,alpha:!1}),o=new f,c=new x(54,1,.4,2e3),l=c.clone(),u=new s(1,1),d=D(i),p=ee(d,u),m=oe(d,i),h=ae(d,i),g=fe(d,i),_=de(d),v=pe(d,i),b=h.clone(),S=g.clone();for(let e of b.children)e.userData.rowSize&&(e.geometry=e.geometry.clone());function C(e){for(let t of[h,b]){let n=e+t.position.z;t.visible=n>=-360&&n<=600;for(let e of t.children){let{rowSize:t,segments:r}=e.userData;if(!t)continue;let i=Math.max(0,Math.floor((n-3)*r/600)),a=Math.min(r,Math.ceil((n+360)*r/600));e.geometry.setDrawRange(i*t,Math.max(0,a-i)*t)}}}b.position.z=S.position.z=-600,o.add(O(d),p,m,h,b,g,S,_.group,v);let w,T=1;function E(){let n=e.clientWidth,r=e.clientHeight,i=Math.min(1.7,devicePixelRatio,Math.sqrt(235e4/(n*r)))*T;a.setSize(Math.round(n*i),Math.round(r*i),!1),u.setSize(Math.round(n*i*.56),Math.round(r*i*.56)),c.aspect=n/r,w=t.smoothstep(1.48-c.aspect,0,1.06),c.fov=54+6*w,c.updateProjectionMatrix(),l.projectionMatrix.copy(c.projectionMatrix)}E();let k=0,A=0;function te({progress:e,time:t,pan:n,tilt:r,noon:i,night:s}){let f=performance.now(),h=f-A;A=f,h>39&&h<900&&T>.72&&++k>=20&&(T*=.84,k=0,E());let g=e*600,y=e*2*Math.PI;return c.position.set(ne(g)*.66,j(g),-g),c.rotation.set(-.135-.017*Math.sin(y)+r*.148,n*(.24-.119*w),0,`YXZ`),d.clockTime.value=t,d.noon.value=i,d.night.value=s,d.sun.value.set(-.139+.059*w,.106+.125*i+.062*s,-1).normalize(),C(g),m.position.z=c.position.z,v.position.copy(c.position),_.update(c,y,t,w),l.position.copy(c.position),l.position.y*=-1,l.rotation.set(-c.rotation.x,c.rotation.y,0,`YXZ`),p.visible=!1,a.setRenderTarget(u),a.render(o,l),p.visible=!0,a.setRenderTarget(null),a.render(o,c),Math.round(j(g)*10)}return{render:te,resize:E}}function he(){let e=new AudioContext,t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBuffer(1,e.sampleRate*6,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;let i=e.createBufferSource();i.buffer=n,i.loop=!0;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=370,i.connect(a).connect(t),i.start();function o(n,r,i){let a=e.createOscillator(),o=e.createOscillator(),s=e.createGain(),c=e.createGain();a.frequency.value=n,s.gain.value=r,o.frequency.value=1/i,c.gain.value=.96*r,o.connect(c).connect(s.gain),a.connect(s).connect(t),o.start(),a.start()}o(146.83,.086,16),o(220,.069,21),o(294.15,.048,13),o(440.6,.01,11),o(554.37,.011,24);let s;return async n=>{clearTimeout(s),n&&await e.resume(),t.gain.setTargetAtTime(n?.44:0,e.currentTime,n?.46:.084),n||(s=setTimeout(()=>e.suspend(),570))}}var R=e=>document.getElementById(e),z=R(`vista`),ge=R(`play`),B=R(`sound`),_e=R(`fullscreen`),V=R(`flight`),ve=document.querySelectorAll(`[data-time]`),H=matchMedia(`(prefers-reduced-motion: reduce)`),ye=Number(V.max),U={progress:0,time:0,pan:0,tilt:0,noon:0,night:0},W={pan:0,tilt:0,noon:0,night:0},G=!H.matches,K=null,be=!1,xe=0,Se=0,q;function Ce(e,t,n){e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,n)}function J(){Ce(ge,G,G?`Pozastavit let`:`Spustit let`)}function Y(e){R(`status`).textContent=e,setTimeout(()=>R(`status`).textContent=``,4e3)}function X(e){let t=U.progress*ye,n=Math.floor(t/60)+`:`+String(Math.floor(t%60)).padStart(2,`0`);be||(V.value=t),V.setAttribute(`aria-valuetext`,n),V.parentElement.style.setProperty(`--value`,100*U.progress+`%`),R(`elapsed`).textContent=n,R(`altitude`).textContent=e+` m`}var Z=Array.from({length:76},(e,t)=>{let n=(j(600*t/75)-10)*.58;return`M`+4*t+` `+(22-n)+`v`+2*n}).join(``);R(`profile`).setAttribute(`d`,Z),R(`covered`).setAttribute(`d`,Z);function Q(){!Se&&q&&!document.hidden&&(Se=requestAnimationFrame(we))}function we(e){Se=0;let t=xe?Math.min((e-xe)/1e3,.24):0;xe=e;let n=G&&!be;n&&(U.time+=t,U.progress=(U.progress+t/ye)%1);for(let e of Object.keys(W)){let r=W[e]-U[e];if(Math.abs(r)<25e-5||H.matches)U[e]=W[e];else{let i=e===`pan`||e===`tilt`?7.2:3.3;U[e]+=r*(1-Math.exp(-t*i)),n=!0}}X(q.render(U)),document.body.classList.remove(`loading`),n?Q():xe=0}function Te(){G=!G,J(),Q()}ge.addEventListener(`click`,Te),V.addEventListener(`pointerdown`,()=>{be=!0});function Ee(){be=!1,Q()}V.addEventListener(`pointerup`,Ee),V.addEventListener(`pointercancel`,Ee),V.addEventListener(`input`,()=>{U.progress=Number(V.value)/ye,Q()});for(let e of ve)e.addEventListener(`click`,()=>{for(let t of ve)t.setAttribute(`aria-pressed`,String(e===t));W.noon=Number(e.dataset.time===`noon`),W.night=Number(e.dataset.time===`night`),q||ke(),Q()});z.addEventListener(`pointerdown`,e=>{e.isPrimary&&(z.setPointerCapture(e.pointerId),K={x:e.clientX,y:e.clientY,pan:U.pan,tilt:U.tilt})});var $=e=>Math.min(1,Math.max(-1,e));z.addEventListener(`pointermove`,e=>{e.isPrimary&&(K?(W.pan=$(K.pan+(e.clientX-K.x)/innerWidth*3.4),W.tilt=$(K.tilt+(e.clientY-K.y)/innerHeight*3)):!H.matches&&e.pointerType===`mouse`&&(W.pan=(.5-e.clientX/innerWidth)*.26,W.tilt=(.5-e.clientY/innerHeight)*.26),Q())});function De(){K=null,W.pan=W.tilt=0,Q()}z.addEventListener(`lostpointercapture`,De),z.addEventListener(`pointerleave`,()=>{K||De()}),window.addEventListener(`keydown`,e=>{if(!(!q||e.altKey||e.ctrlKey||e.metaKey||e.composedPath()[0].matches?.(`button,input,a`))){if(e.code===`Space`&&!e.repeat)Te();else if(e.key===`ArrowRight`)W.pan=$(W.pan-.2);else if(e.key===`ArrowLeft`)W.pan=$(W.pan+.2);else if(e.key===`ArrowUp`)W.tilt=$(W.tilt+.2);else if(e.key===`ArrowDown`)W.tilt=$(W.tilt-.2);else if(e.key===`Home`)De();else return;e.preventDefault(),Q()}}),window.addEventListener(`resize`,()=>{q&&q.resize(),Q()}),document.addEventListener(`visibilitychange`,()=>{xe=0,Q()}),H.addEventListener(`change`,()=>{H.matches&&G&&Te()});var Oe;B.addEventListener(`click`,async()=>{let e=B.getAttribute(`aria-pressed`)===`false`;try{Oe??=he(),await Oe(e),Ce(B,e,e?`Vypnout zvuk`:`Zapnout zvuk`)}catch{Y(`Zkontrolujte oprávnění k přehrávání zvuku.`)}}),_e.hidden=!document.fullscreenEnabled,_e.addEventListener(`click`,async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Y(`Prohlížeč nepovolil celou obrazovku.`)}}),document.addEventListener(`fullscreenchange`,()=>{let e=!!document.fullscreenElement;Ce(_e,e,e?`Opustit celou obrazovku`:`Celá obrazovka`)});function ke(){let e=W.night?`night`:W.noon?`noon`:`dawn`;document.body.dataset.sky=e,document.body.classList.remove(`loading`),document.body.classList.add(`still`),R(`unavailable`).hidden=!1}z.addEventListener(`webglcontextlost`,()=>{cancelAnimationFrame(Se),q=null,ke()});var Ae=z.getContext(`webgl2`,{alpha:!1,antialias:!1});Ae?(q=me(z,Ae),J(),Q()):ke();