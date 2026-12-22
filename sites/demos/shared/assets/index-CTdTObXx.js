import{C as e,I as t,J as n,R as r,Y as i,Z as a,a as o,b as s,ct as c,f as l,i as u,j as d,lt as f,n as p,nt as m,q as h,xt as g}from"./three.module-MFWtKeAY.js";import"./nav-B3fwUXBg.js";import{n as _,t as v}from"./music-6T_z-pY6.js";var y=`0-192-tAJ6_3jd.webp`,b=`1-192-Bky3X3IJ.webp`,x=`2-192-C4gGy-Fk.webp`,S=`3-192-DtxxM68F.webp`;function C(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=a.height=1080;let o=a.getContext(`2d`,{alpha:!1}),s=a.captureStream(30),c=e.context.createMediaStreamDestination();e.analyser.connect(c),s.addTrack(c.stream.getAudioTracks()[0]);let l=[],u=performance.now(),d,f,p=-1/0,m=!1;function h(){m=!0,clearTimeout(f),e.analyser.disconnect(c);for(let e of s.getTracks())e.stop()}function g(){d.state!==`inactive`&&d.stop()}function _(e){m||e-p<1e3/30-1||(t.copyFrame(o),p=e,n(Math.max(0,Math.floor((e-u)/1e3))))}try{let e=[`video/webm;codecs=vp9,opus`,`video/webm;codecs=vp8,opus`,`video/mp4`].find(e=>MediaRecorder.isTypeSupported(e));d=new MediaRecorder(s,{...e&&{mimeType:e},videoBitsPerSecond:65e5}),d.ondataavailable=e=>{e.data.size&&l.push(e.data)},d.onerror=e=>{h(),i(e.error)},d.onstop=()=>{if(m)return;if(h(),!l.length)return i(Error(`Empty recording`));let e=d.mimeType||l[0].type;r(new Blob(l,{type:e}),e.includes(`mp4`)?`mp4`:`webm`)},d.start(),f=setTimeout(g,15e3)}catch(e){throw h(),e}return{frame:_,stop:g}}var ee=`../shared/assets/0-1024-DLeZqN1t.webp`,te=`../shared/assets/1-1024-flGNKRSo.webp`,ne=`../shared/assets/2-1024-BBabalQF.webp`,re=`../shared/assets/3-1024-1lAJKeF7.webp`,{sin:w,cos:T,pow:E,PI:D}=Math,ie=D*2,ae=[{rings:[[7,1,1.39,-.08,.36],[6,.81,1.26,.23,.95],[5,.56,1.27,.39,.43]],colors:[2166652,7351807,0xafb9ff,0xff65a6,0xff962d],twist:.61,folds:.91,curl:.24,tilt:[-.44,.2,-.48]},{rings:[[18,1,.99,-.12,.25],[15,.86,1.08,.16,.12],[12,.72,1.12,.3,.3],[10,.54,1.16,.43,0],[8,.3,1.2,.46,.32]],colors:[8720426,0xf03c1f,0xffaf52,0xff5833,0xffdc77],twist:.91,folds:.25,curl:.37,tilt:[-.32,-.24,.15]},{rings:[[4,1,1.28,-.05,-.8],[4,.84,1.26,.21,0],[4,.65,1.16,.33,.79],[4,.45,1.06,.45,1.23]],colors:[1063316,495021,8847330,3251452,9240568],twist:1.75,folds:.83,curl:.1,tilt:[.22,-.48,.63]},{rings:[[9,.95,1.6,.02,.4],[8,.86,1.45,.31,.06],[7,.69,1.43,.44,.28],[6,.48,1.35,.55,.06]],colors:[8393298,0xd33883,0xffafc0,0xff6558,0xffdc92],twist:-.48,folds:1.72,curl:.35,tilt:[-.47,-.15,-.5]}],O=`
  uniform float t, level, opening, ripple, motion;
  uniform vec3 touch;
  attribute float seed;
  varying vec2 vUv;
  varying vec3 view;
  varying float phase, wave;
  void main() {
    float u=uv.x*2.-1., v=uv.y;
    phase=seed;
    vUv=uv;
    vec3 p=position;
    float d=distance(touch,p);
    float ring=d-ripple*1.35;
    wave=exp(-19.*ring*ring)*sin(14.*ring)*max(0.,1.-ripple*.55);
    float swaying=motion*(.04*sin(seed+t*1.13+v*4.+u)+.026*cos(t*.85+seed*3.+u*3.));
    float fold=v*(swaying + opening + level*.12*sin(3.2*v+seed*.5));
    p.xy*=1.+v*(level*.035+.025*motion*sin(t*.71+seed))+.04*wave;
    p.z+=fold+wave*.16;
    float angle=fold*.4+level*.045;
    p.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xy;
    p.xy*=1.-opening*.48*v;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=mv.xyz;
    gl_Position=projectionMatrix*mv;
  }`,oe=`
  uniform vec3 shade, body, light, blush, pollen;
  uniform float t, level, opacity, hue, brilliance;
  varying vec2 vUv;
  varying vec3 view;
  varying float phase, wave;

  float hash(float x){return fract(sin(x*43.157)*18542.413);}
  float noise(float s) {
    float i=floor(s), f=fract(s);
    return mix(hash(i),hash(i+1.),smoothstep(0.,1.,f));
  }
  float strand(float x) {
    float dw=fwidth(x);
    return (1.-smoothstep(.0,.08+min(dw,.48)*.5,abs(fract(x)-.5)))*(1.-smoothstep(.34,1.1,dw));
  }
  void main(){
    float u=vUv.x, v=vUv.y;
    vec3 N=normalize(cross(dFdx(view),dFdy(view)));
    vec3 V=normalize(-view);
    float fr=1.-abs(dot(N,V));
    float facing=abs(dot(N,normalize(vec3(-.25,.84,.59))));
    float rim=pow(fr,2.4);
    float s=u+.018*sin(8.*u+v*3.+phase)+.004*sin(26.*u+phase-6.*v)+.0018*sin(66.*u+v*9.);
    float x=s*127.+phase*7.;
    float silk=noise(x*1.5);
    float ridges=noise(x*.19);
    float threads=strand(x)*(.3+noise(floor(x)*3.11));
    float fine=strand(x*2.7+.3*sin(6.*v));
    float line=strand(x*.24+.05*sin(25.*v+phase));
    float edge=min(min(u,1.-u),1.-v);
    float hem=1.-smoothstep(.0,.002+fwidth(edge)*1.1,edge);
    float border=exp(-edge*49.);
    float sheen=pow(max(0.,1.-abs(facing-.62)),7.);
    float drift=.5+.5*cos(phase+v*4.+u*5.);
    float luminance=.14+.46*facing+.17*ridges+.14*silk+.29*sheen;
    float warm=1.-smoothstep(.04,.66,v+.15*drift-.13*ridges);
    vec3 mid=mix(body,light,.06+.5*drift+.27*sheen);
    float sunset=pow(.5+.5*cos(phase*6.+4.*u+v*2.),3.);
    vec3 fire=mix(blush,pollen,.53);
    mid=mix(mid,fire,sunset*smoothstep(.43,1.,v)*.96);
    mid=mix(mid,blush,.34*pow(drift,3.)+.66*warm);
    vec3 color=mix(shade*.32,mid,luminance*luminance*.86);
    color=mix(color,blush,warm*.39);
    color=mix(color,pollen*.46,exp(-v*6.));
    float vein=(.19*threads+.08*fine+.11*line+.095*silk)*(.7+ridges);
    vec3 glint=mix(mix(light,vec3(1.,.98,.96),.38),fire,sunset*.6+.14*warm);
    color+=glint*(vein*(.25+facing)+rim*.58+.31*border+.85*hem+.08*sheen);
    color+=mix(blush,pollen,.52)*warm*(.18+threads*.6);
    color+=glint*pow(silk,8.)*(.12+rim)*.41;
    color*=.65+.35*smoothstep(0.,.5,v);
    color=pow(max(color,vec3(0.)),vec3(1.19))*1.13;
    color+=blush*sunset*border*.21;
    color+=wave*.4*light+level*glint*(.08+vein+.3*rim);
    vec3 axis=vec3(.57735);
    color=color*cos(hue)+cross(axis,color)*sin(hue)+axis*dot(axis,color)*(1.-cos(hue));
    float density=clamp(.19+.39*luminance+.22*rim+.17*border+.11*silk+.13*warm,.0,.98);
    gl_FragColor=vec4(color*brilliance*opacity*density,opacity*density*.98);
  }`;function se({rings:e,twist:t,folds:n,curl:r}){let i=e=>Math.round(680/e),a=e.reduce((e,[t])=>e+t*(i(t)+1)*33,0),s=e.reduce((e,[t])=>e+t*i(t)*32*2,0),c=new Float32Array(a*3),l=new Float32Array(a*2),d=new Float32Array(a),f=new(a>65535?Uint32Array:Uint16Array)(s*3),p=0,m=0;for(let[a,o,s,u,h]of e){let e=i(a);for(let i=0;i<a;i++){let g=p,_=i*7.346+h*17+u*10,v=ie*i/a+h;for(let i=0;i<=32;i++){let h=i/32;for(let y=0;y<=e;y++){let b=y/e*2-1,x=v+b*D/a*s*(.69+.38*w(h*2.5))+t*E(h,1.35)+.06*w(_+h*4)*h+.16*b*b*h*n,S=(.045*w(8*b+_+h*3)+.023*w(15*b+_*4-h*5)+.009*w(30*b+_*11+h*8)+.004*w(59*b-h*8+_))*n,C=o*(.029+h*(.42+.59*E(Math.max(0,1-b*b),.48)+.04*w(_)+.058*b*w(_*2))+E(h,3)*(S-.05*n*T(4*b+_))),ee=h*u+o*(.19*w(h*D*1.2)+h*(.14*w(_*2+b*3+h*3)+.13*b*b+b*.16+S*(.18+h*1.35))+E(h,5)*r*(.43+.75*w(_+b*4)));if(c[p*3]=T(x)*C,c[p*3+1]=w(x)*C,c[p*3+2]=ee,l[p*2]=y/e,l[p*2+1]=h,d[p++]=_,i<32&&y<e){let t=g+i*(e+1)+y;f[m++]=t,f[m++]=t+1,f[m++]=t+e+1,f[m++]=t+1,f[m++]=t+e+2,f[m++]=t+e+1}}}}}let h=new o;return h.setAttribute(`position`,new u(c,3)),h.setAttribute(`uv`,new u(l,2)),h.setAttribute(`seed`,new u(d,1)),h.setIndex(new u(f,1)),h}function k(t){let n=[],c=[],l=[],u=[];for(let e=1;e<=360;e++){let t=2.399963*e,r=.261*Math.sqrt(e/360)*(.88+.12*w(37*e)),i=.34+.067*T(e*68)+.072*T(e*42)-.57*r,a=[r*T(t),r*w(t),i];n.push([r*.25*T(t),r*.25*w(t),.19]),c.push(a),l.push(...a),u.push(1.45+3.3*E(.5+.5*w(e*35.4),3))}for(let e=1;e<=3100;e++){let t=12.3463*e,n=.12+1.23*E(.5+.5*T(e*34.54),.85);l.push(n*T(t),n*w(t),.32+.54*w(12.99*e)),u.push((.45+E(.5+.5*T(e*673.456),8)*1.85)*(.9+.16*w(t)))}let p=new o;p.setAttribute(`position`,new s(n.flatMap((e,t)=>[...e,...c[t]]),3));let m=new o;m.setAttribute(`position`,new s(l,3)),m.setAttribute(`size`,new s(u,1));let h=new e,g={uniforms:t,vertexShader:`
    uniform float t, level, pixels, motion;
    attribute float size;
    varying float energy, inner;
    void main() {
      vec3 p=position;
      inner=1.-smoothstep(.23,.75,length(p.xy));
      float seed=position.x*78.+position.y*238.;
      energy=.6+.4*sin(seed+motion*t*1.69);
      p.xy*=1.+level*.19+motion*.025*sin(t+seed);
      p.z+=.12*level+motion*.018*cos(t*1.5+seed);
      p.xy+=motion*(1.-inner)*.083*vec2(sin(t*.4+seed),cos(t*.53+seed));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      gl_PointSize=max(1.,size*pixels*3.5*(1.+level*.65));
    }`,transparent:!0,depthWrite:!1,blending:2},_=new d(p,new f({...g,fragmentShader:`varying float energy; uniform vec3 pollen; uniform float opacity;
      void main(){gl_FragColor=vec4(pollen,opacity*(.025+.14*energy));}`})),v=new a(m,new f({...g,fragmentShader:`
      varying float energy, inner;
      uniform float opacity;
      uniform vec3 pollen,light;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float halo=pow(max(0.,1.-r),3.);
        vec3 col=mix(light,pollen,.42+inner*.58)+.39*exp(-r*r*39.);
        gl_FragColor=vec4(col,opacity*(.51+inner*.44)*(.33+energy)*(.95*exp(-r*r*19.)+.45*halo));
      }`}));_.renderOrder=2,v.renderOrder=3;let y=new r(new i,new f({uniforms:t,transparent:!0,side:2,blending:2,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){
        coord=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coord; uniform float opacity; uniform vec3 pollen;
      void main(){
        float d=length(coord);
        gl_FragColor=vec4(pollen,opacity*(.21*exp(-d*d*20.)+.39*exp(-d*d*410.)));
      }`}));return y.renderOrder=1,y.position.z=.035,h.add(_,v,y),h}function ce(t){let n=ae[t],i={},a=[`shade`,`body`,`light`,`blush`,`pollen`];n.colors.forEach((e,t)=>{i[a[t]]={value:new l(e).convertLinearToSRGB()}});for(let[e,t]of Object.entries({t:0,level:0,pixels:1,opening:0,opacity:1,hue:0,brilliance:1,motion:1,ripple:5,touch:new g}))i[e]={value:t};let o=new f({uniforms:i,vertexShader:O,fragmentShader:oe,side:2,transparent:!0,forceSinglePass:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),s=new r(se(n),o),c=new e;return c.add(s,k(i)),c.rotation.set(...n.tilt),{group:c,uniforms:i,tilt:n.tilt,dispose(){c.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}}}var A=[`#c5adff`,`#ffb670`,`#7fe5e6`,`#ffa3c8`],le=[1,.89,.92,.89],j=[`#281a45`,`#421e1c`,`#092f41`,`#42162e`],ue=t.clamp,M=matchMedia(`(prefers-reduced-motion: reduce)`);function de(e,t,n,r,i){let{width:a,height:o}=e,s=e.getContext(`2d`),c=s.createRadialGradient(n,r,0,n,r,i*.84);c.addColorStop(0,j[t]),c.addColorStop(.64,`#0e0b19`),c.addColorStop(1,`#07070d`),s.fillStyle=c,s.fillRect(0,0,a,o);let l=823,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<2300;e++){let n=u()*a,r=u()*o,c=(.18+.86*u()**6)*i/870;if(s.fillStyle=e%4?A[t]:`#ffe3ba`,s.globalAlpha=.08+.59*u()**3,s.beginPath(),s.arc(n,r,c,0,Math.PI*2),s.fill(),e%22==0){let e=s.createRadialGradient(n,r,0,n,r,10*c);e.addColorStop(0,s.fillStyle),e.addColorStop(1,`transparent`),s.globalAlpha=.14,s.fillStyle=e,s.fillRect(n-10*c,r-10*c,20*c,20*c)}}s.globalAlpha=1}function N({sky:r,canvas:i,anchor:a,poster:o,onInteract:s,onFallback:l}){let u={speed:1,opening:0,hue:0,brilliance:1,response:1},d=i.getContext(`webgl2`,{alpha:!0,antialias:!0}),f=d&&new p({canvas:i,context:d,alpha:!0,antialias:!0}),_=new c,v=new h(33,1,.1,100);v.position.z=4.4;let y=new e;_.add(y);let b=0,x,S,C=0,w=1,T=0,E=4,D=1,ie=1,ae=0,O=0,oe=0,se=0,k,A,j,N,P,F,I=!f,L=new Map,R=new m,z=new g;function B(){let e=a.getBoundingClientRect();k=e.width,A=e.left+k/2,j=e.top+e.height/2,N=i.clientWidth,P=i.clientHeight,F=Math.min(devicePixelRatio,2,Math.sqrt(235e4/(N*P))),r.width=N*F,r.height=P*F,de(r,b,A*F,j*F,k*F),I||(f.setPixelRatio(F),f.setSize(N,P,!1),v.aspect=N/P,v.fov=t.radToDeg(2*Math.atan(Math.tan(Math.PI*33/360)*P/k)),v.setViewOffset(N,P,N/2-A,P/2-j,N,P),v.updateProjectionMatrix(),x.uniforms.pixels.value=k*F/800)}function V(){ae=O=oe=se=0,ie=1}function fe(e){y.remove(e.group),e.dispose()}function pe(e,t=!1){b=e,V(),I?(o.src=new URL(Object.assign({"./flowers/0-1024.webp":ee,"./flowers/1-1024.webp":te,"./flowers/2-1024.webp":ne,"./flowers/3-1024.webp":re})[`./flowers/${b}-1024.webp`],import.meta.url).href,o.hidden=!1):(S&&fe(S),S=x,M.matches&&S&&(fe(S),S=null),x=ce(b),y.add(x.group)),w=t||M.matches?1:0,E=4,B()}function H(e,t){let n=M.matches?0:u.speed;C+=e*n,T+=(t*u.response-T)*(1-Math.exp(-e*9));let r=M.matches?0:Math.min(T,1.3),i=M.matches?1:1-Math.exp(-e*13);if(D+=(ie-D)*i,I){o.style.transform=`scale(${D*le[b]*(1+r*.09)}) rotate(${O*.15}rad)`,o.style.filter=`hue-rotate(${u.hue}rad) brightness(${u.brilliance+r*.36})`;return}if(w=Math.min(1,w+e*.98),S){let t=Math.max(0,1-w*3.4);S.uniforms.opacity.value=t,S.uniforms.opening.value=u.opening+.74*(1-t),S.group.rotation.z-=e*2.7,S.group.scale.setScalar(.28+.72*t),t||(fe(S),S=null)}let a=Math.min(1,(1-w)*1.13)**3,s=x.uniforms;E+=e,s.t.value=C,s.motion.value=Math.min(1,n),s.level.value=r,s.ripple.value=M.matches?5:E,s.touch.value.copy(z),s.opening.value=u.opening+.6*a,s.hue.value=u.hue,s.brilliance.value=u.brilliance+(M.matches?T*.13:0),s.opacity.value=1-a;let c=Math.min(1,n);x.group.rotation.x=x.tilt[0]+c*.075*Math.sin(C*.39),x.group.rotation.y=x.tilt[1]+c*.11*Math.sin(C*.33),x.group.rotation.z=x.tilt[2]+c*.14*Math.sin(C*.16)+a*1.2,y.rotation.x+=(ae+se*c-y.rotation.x)*i,y.rotation.y+=(O+oe*c-y.rotation.y)*i,x.group.scale.setScalar(le[b]*(1-.63*a)),y.scale.setScalar(D),f.render(_,v),o.hidden=!0}function U(e,t){if(I)return;R.setFromCamera({x:e/N*2-1,y:1-t/P*2},v);let r=R.ray.clone().applyMatrix4(x.group.matrixWorld.clone().invert()),i=new n(new g(0,0,1),-.2);r.intersectPlane(i,z)||z.set(0,0,0),z.clampLength(0,1),E=0}function W(e,t){ae=ue(ae+t,-1.34,1.58),O+=e}function G(e){ie=ue(ie*e,.64,2.1)}function K(){let[e,t]=L.values();return Math.hypot(e.x-t.x,e.y-t.y)}i.onpointerdown=e=>{e.button===0&&(i.setPointerCapture(e.pointerId),L.set(e.pointerId,{x:e.clientX,y:e.clientY}),i.classList.add(`held`),U(e.clientX,e.clientY),s())},i.onpointermove=e=>{let t=L.get(e.pointerId);if(!t){e.pointerType===`mouse`&&(oe=(e.clientX-A)/N*.27,se=(e.clientY-j)/P*.22);return}let n=L.size===2&&K(),{clientX:r,clientY:i}=e;L.size===1&&W((r-t.x)*5/k,(i-t.y)*4/k),L.set(e.pointerId,{x:r,y:i}),n&&G(K()/n)},i.onlostpointercapture=e=>{L.delete(e.pointerId),L.size||i.classList.remove(`held`)},i.onwheel=e=>{e.ctrlKey||(e.preventDefault(),G(Math.exp(-e.deltaY*.0012)),s())},i.ondblclick=V,i.onkeydown=e=>{let t={ArrowLeft:()=>W(-.25,0),ArrowRight:()=>W(.25,0),ArrowDown:()=>W(0,.25),ArrowUp:()=>W(0,-.25),"+":()=>G(1.13),"-":()=>G(.88),Home:V,Enter:()=>U(A,j)};Object.hasOwn(t,e.key)&&(e.preventDefault(),e.stopPropagation(),t[e.key](),s())};function q(){I=!0,i.style.opacity=0,pe(b),l()}i.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),q()}),i.addEventListener(`webglcontextrestored`,()=>{I=!1,i.style.opacity=1,pe(b),l(!1)}),I?q():pe(0,!0);let me=new ResizeObserver(B);me.observe(i),me.observe(a);function he(e){let t=e.canvas.width,n=t/(k*F),a=t/2-A*F*n,o=t/2-j*F*n;e.fillStyle=`#080710`,e.fillRect(0,0,t,t);for(let t of[r,i])e.drawImage(t,a,o,t.width*n,t.height*n)}async function ge(){let e=document.createElement(`canvas`);e.width=r.width,e.height=r.height;let t=e.getContext(`2d`);if(t.drawImage(r,0,0),I){await o.decode(),t.filter=o.style.filter,t.translate(A*F,j*F),t.rotate(O*.15);let e=k*F*D*le[b];t.drawImage(o,-e/2,-e/2,e,e)}else f.render(_,v),t.drawImage(i,0,0);return new Promise(t=>e.toBlob(t))}return{settings:u,render:H,choose:pe,reset:V,save:ge,copyFrame:he}}var P=e=>document.querySelector(e),F=e=>document.getElementById(e),I=document.body,L,R=new v(()=>{if(!B)return ve(z+1,!0);L?.stop(),he()}),z=0,B=``,V=!1,fe,pe=_.map(({name:e},t)=>{let n=document.createElement(`button`);return n.style.setProperty(`--color`,A[t]),n.innerHTML=`<img alt="" draggable="false" src="${new URL(Object.assign({"./flowers/0-192.webp":y,"./flowers/1-192.webp":b,"./flowers/2-192.webp":x,"./flowers/3-192.webp":S})[`./flowers/${t}-192.webp`],import.meta.url).href}"><span>${e}</span>`,n.ariaLabel=e,n.onclick=()=>{z!==t&&ve(t)},P(`.flowers`).append(n),n});function H(e){let t=F(`message`);t.textContent=e,t.hidden=!1,clearTimeout(fe),fe=setTimeout(()=>t.hidden=!0,3700)}var U=F(`record`),W=F(`stop`),G=window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream;U.hidden=!G;var K=N({sky:F(`sky`),canvas:F(`scene`),anchor:F(`anchor`),poster:F(`poster`),onInteract:()=>I.classList.add(`interacted`),onFallback:(e=!0)=>{I.classList.toggle(`fallback`,e),U.hidden=e||!G,e&&L?.stop(),e&&H(`WebGL není dostupné. Zobrazuji 2D náhled.`)}}),q=F(`play`),me=P(`#play path`).getAttribute(`d`);function he(){let e=R.playing?`Pozastavit`:`Přehrát`;q.ariaLabel=e,q.title=e+` (mezerník)`,P(`#play path`).setAttribute(`d`,R.playing?`M5 5q0-1 1-1h3q1 0 1 1v14q0 1-1 1H6q-1 0-1-1ZM14 5q0-1 1-1h3q1 0 1 1v14q0 1-1 1h-3q-1 0-1-1Z`:me),I.classList.toggle(`playing`,R.playing),Z()}async function ge(){try{await R.play()}catch(e){console.error(e),H(`Přehrávání se nespustilo. Zkus znovu tlačítko Přehrát.`)}he()}q.onclick=()=>{R.playing?(L?.stop(),R.pause(),he()):ge()};function _e(){let e=_[z],t=B||e.name;F(`name`).textContent=t,F(`name`).title=t,document.title=t+` — Sonora`,F(`genre`).textContent=B?`Vlastní hudba`:e.genre,F(`tempo`).textContent=e.bpm+` BPM`,F(`tempo`).hidden=!!B,F(`unload`).hidden=!B,I.classList.toggle(`custom`,!!B),pe.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===z))),I.style.setProperty(`--accent`,A[z]);for(let[e,t]of[[`prev`,`Předchozí`],[`next`,`Další`]])F(e).title=F(e).ariaLabel=t+(B?` květ`:` skladba`);Y.max=String(R.duration),F(`duration`).textContent=Se(R.duration),he()}async function ve(e,t=R.playing,n=!1){V||(e=(e+_.length)%_.length,e!==z&&K.choose(e),z=e,n&&(B=``),B||(await R.select(z),t&&await ge()),_e())}F(`prev`).onclick=()=>ve(z-1),F(`next`).onclick=()=>ve(z+1),F(`unload`).onclick=()=>ve(z,R.playing,!0);async function ye(e){if(e&&!V){V=!0,F(`upload`).disabled=!0,F(`upload`).querySelector(`span`).textContent=`Načítám…`;try{await R.load(e),B=e.name.replace(/\.[^.]+$/,``)||e.name,_e(),await ge()}catch(e){H(e.message)}finally{F(`upload`).disabled=!1,F(`upload`).querySelector(`span`).textContent=`Vlastní hudba`,F(`file`).value=``,V=!1}}}F(`upload`).onclick=()=>F(`file`).click(),F(`file`).onchange=e=>ye(e.target.files[0]),window.addEventListener(`dragover`,e=>{e.dataTransfer.types.includes(`Files`)&&(e.preventDefault(),F(`drop`).hidden=!1)}),window.addEventListener(`dragleave`,e=>{e.relatedTarget||(F(`drop`).hidden=!0)}),window.addEventListener(`drop`,e=>{e.preventDefault(),F(`drop`).hidden=!0,ye(e.dataTransfer.files[0])});var J=P(`#wave canvas`),Y=P(`#wave input`),be=P(`#wave output`),xe=-1,X=!1;function Se(e){return Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`)}function Ce(e){let t=J.getContext(`2d`),{width:n,height:r}=J,i=n/Math.max(1,Math.floor(J.clientWidth/4.5)),a=R.waveform;t.clearRect(0,0,n,r);for(let o=i*.5;o<n;o+=i){let s=o/n,c=r*(.085+.8*a[Math.floor(s*a.length)]);t.fillStyle=s<=e?A[z]:s<=xe?`#f5efff`:`#a7a1bb99`,t.beginPath(),t.roundRect(o-i*.235,(r-c)*.5,i*.47,c,i*.235),t.fill()}t.fillStyle=A[z],t.fillRect(Math.min(n-2,e*n),0,Math.max(2,n/J.clientWidth*1.6),r)}function Z(){let e=X?Number(Y.value):R.time;X||(Y.value=String(e));let t=Se(e);F(`time`).textContent!==t&&(F(`time`).textContent=t),Y.setAttribute(`aria-valuetext`,t+` z `+Se(R.duration)),Ce(e/R.duration)}new ResizeObserver(()=>{J.width=Math.round(J.clientWidth*devicePixelRatio),J.height=Math.round(J.clientHeight*devicePixelRatio),Z()}).observe(J),Y.onpointermove=e=>{xe=Math.min(1,Math.max(0,e.offsetX/Y.clientWidth)),be.hidden=!1,be.style.left=xe*100+`%`,be.textContent=Se(xe*R.duration),Z()},Y.onpointerleave=()=>{xe=-1,be.hidden=!0,Z()},Y.oninput=()=>{X=!0,Z()},Y.onchange=()=>{R.seek(Number(Y.value)),X=!1,Z()},Y.onpointercancel=()=>{X=!1,Z()};function we(e){e.style.setProperty(`--value`,(e.value-e.min)/(e.max-e.min)*100+`%`)}var Q=F(`volume`),Te=F(`mute`),Ee=F(`sound`).getAttribute(`d`),De=Q.value;Q.oninput=()=>{let e=Number(Q.value);e>0&&(De=Q.value),R.setVolume(e/100),we(Q),Te.title=Te.ariaLabel=e?`Ztlumit`:`Zapnout zvuk`,F(`sound`).setAttribute(`d`,e?Ee:`M16 9l6 6m-6 0 6-6`)},Te.onclick=()=>{Q.value=Number(Q.value)?`0`:De,Q.oninput()};var Oe=F(`panel`);function ke(e){Oe.hidden=!e,F(`tune`).setAttribute(`aria-expanded`,String(e)),P(`.flowers`).inert=e,e&&F(`close`).focus({preventScroll:!0}),Ie()}F(`tune`).onclick=()=>ke(Oe.hidden),F(`close`).onclick=()=>{ke(!1),F(`tune`).focus()},document.addEventListener(`pointerdown`,e=>{!Oe.hidden&&!e.target.closest(`#tune,#panel,.player,#scene`)&&ke(!1)});var Ae={...K.settings},je=[[`opening`,`Rozevření`,-100,100,e=>-e*.004],[`hue`,`Odstín`,-180,180,e=>e*Math.PI/180],[`brilliance`,`Jas`,35,170,e=>e/100],[`speed`,`Rychlost pohybu`,0,200,e=>e/100],[`response`,`Reakce na zvuk`,0,200,e=>e/100]];for(let[e,t,n,r,i]of je){let a=document.createElement(`div`);a.className=e,a.innerHTML=`<label for="${e}">${t}<output></output></label>
    <input type="range" id="${e}" min="${n}" max="${r}" value="${Ae[e]*100}">`,F(`controls`).append(a);let o=F(e);o.oninput=()=>{K.settings[e]=i(Number(o.value)),we(o),a.querySelector(`output`).textContent=o.value+(e===`hue`?`°`:` %`)},o.oninput()}F(`reset`).onclick=()=>{for(let[e]of je){let t=F(e);t.value=t.defaultValue,t.oninput()}K.reset()};function Me(e,t){let n=document.createElement(`a`);n.href=URL.createObjectURL(e),n.download=`Sonora-`+_[z].name+`.`+t,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}F(`save`).onclick=async()=>{try{let e=await K.save();if(!e)throw Error(`Empty image`);Me(e,`png`)}catch(e){console.error(e),H(`Obrázek se nepodařilo uložit.`)}};function Ne(e){L=null,W.hidden=!0,U.setAttribute(`aria-pressed`,`false`),U.ariaLabel=U.title=`Nahrát klip se zvukem (15 s)`,e&&(console.error(e),H(`Záznam se nepodařil. Zkus jiný prohlížeč.`))}U.onclick=async()=>{if(L)return L.stop();U.disabled=!0;try{if(R.playing||await ge(),!R.playing)return;L=C(R,K,e=>W.querySelector(`span`).textContent=Se(e)+` / 0:15`,(e,t)=>{Ne(),Me(e,t)},Ne),U.setAttribute(`aria-pressed`,`true`),U.title=U.ariaLabel=W.ariaLabel,W.querySelector(`span`).textContent=`0:00 / 0:15`,W.hidden=!1}catch(e){Ne(e)}finally{U.disabled=!1}},W.onclick=()=>L?.stop(),document.addEventListener(`visibilitychange`,()=>{document.hidden&&L?.stop()});var $=F(`full`),Pe=P(`#full path`).getAttribute(`d`);$.hidden=!document.fullscreenEnabled,$.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{H(`Prohlížeč nepovolil celou obrazovku.`)}};var Fe;function Ie(){I.classList.remove(`quiet`),clearTimeout(Fe),document.fullscreenElement&&Oe.hidden&&(Fe=setTimeout(()=>{Oe.hidden&&!X&&I.classList.add(`quiet`)},3e3))}document.onfullscreenchange=()=>{let e=!!document.fullscreenElement;$.ariaLabel=$.title=e?`Ukončit celou obrazovku`:`Celá obrazovka`,P(`#full path`).setAttribute(`d`,e?`M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5`:Pe),Ie()};for(let e of[`pointermove`,`pointerdown`,`keydown`,`focusin`])document.addEventListener(e,Ie);document.addEventListener(`keydown`,e=>{e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||(e.key===`Escape`&&!Oe.hidden&&F(`close`).click(),e.target.matches(`input,site-switcher`)||(e.code===`Space`&&!e.target.closest(`button`)&&(e.preventDefault(),e.repeat||q.click()),e.key===`ArrowRight`&&F(`next`).click(),e.key===`ArrowLeft`&&F(`prev`).click(),e.key.toLowerCase()===`f`&&!$.hidden&&$.click()))}),_e();var Le=performance.now(),Re=0;function ze(e){let t=Math.max(0,Math.min(.08,(e-Le)/1e3));Le=e,K.render(t,R.energy),L?.frame(e),R.playing&&e-Re>60&&(Z(),Re=e),requestAnimationFrame(ze)}requestAnimationFrame(ze);