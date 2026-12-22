(function(){
'use strict';
var root=document.documentElement;
var exp=document.getElementById('experience'),stage=document.getElementById('stage'),canvas=document.getElementById('gl');
var chapters=[].slice.call(exp.querySelectorAll('.chapter'));
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var slider=document.getElementById('apart'),labelBox=document.getElementById('labels'),dots=[].slice.call(document.querySelectorAll('.rail a'));
var fallbackImgs=[].slice.call(document.querySelectorAll('.fallback img')),carShot=document.getElementById('carshot');
var active=-1,progress=0;

function readProgress(){
  var r=exp.getBoundingClientRect(),h=chapters[0].offsetHeight||innerHeight;
  progress=Math.max(0,Math.min(chapters.length-1,-r.top/h));
  var i=Math.round(progress);
  if(i!==active){
    active=i;
    stage.dataset.ch=chapters[i].dataset.ch;
    dots.forEach(function(d,n){if(n===i)d.setAttribute('aria-current','step');else d.removeAttribute('aria-current')});
    fallbackImgs.forEach(function(im,n){im.classList.toggle('on',n===i)});
    if(gl)gl.chapter(i);
  }
  var car=Math.max(0,Math.min(1,(progress-(chapters.length-2)-.25)/.6));
  carShot.style.opacity=car;carShot.classList.toggle('shown',car>.5);
  if(gl)gl.invalidate();
}

var gl=null;
try{
  if(/[?&#]nowebgl/.test(location.href))throw new Error('forced fallback');
  gl=build();
}catch(err){
  root.classList.add('nogl');
  console.info('3D view unavailable, showing photos.',err.message);
}
addEventListener('scroll',readProgress,{passive:true});
addEventListener('resize',function(){if(gl)gl.resize();readProgress()});
readProgress();
if(gl)gl.resize();

function build(){
  var T=window.THREE;
  if(!T)throw new Error('library missing');
  var renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,alpha:true,preserveDrawingBuffer:false});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  var scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.1,60);
  var pm=new T.PMREMGenerator(renderer);
  scene.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;
  scene.environmentIntensity=.55;

  var key=new T.DirectionalLight(0xfff4e8,2.6);key.position.set(-2.4,3.6,3);key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);key.shadow.radius=4;key.shadow.bias=-.0004;key.shadow.normalBias=.01;
  var sc=key.shadow.camera;sc.left=sc.bottom=-1.6;sc.right=sc.top=1.6;sc.near=1;sc.far=10;
  scene.add(key);
  var rim=new T.DirectionalLight(0xcfe0ff,2.4);rim.position.set(3,1.6,-2.2);scene.add(rim);
  var fill=new T.DirectionalLight(0xffffff,.7);scene.add(fill); /* follows the camera so no side turns into a flat silhouette */

  /* ---------- textures ---------- */
  function canvasTex(w,h,draw,srgb){
    var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
    var t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
  }
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  var grain=canvasTex(256,256,function(g,w,h){
    var d=g.createImageData(w,h);
    for(var i=0;i<d.data.length;i+=4){var v=150+rnd()*105;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}
    g.putImageData(d,0,0);
  });
  grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(1/38,1/38);

  var petg=new T.MeshPhysicalMaterial({color:0x222327,roughness:.66,metalness:.12,roughnessMap:grain,bumpMap:grain,bumpScale:.7,clearcoat:.12,clearcoatRoughness:.5});
  var shell=new T.MeshPhysicalMaterial({color:0x0e0f11,roughness:.5,metalness:.05,clearcoat:.25,clearcoatRoughness:.4});

  var holder=new T.Group(),boxG=new T.Group(),plateG=new T.Group(),cableG=new T.Group();
  var model=new T.Group(),pivot=new T.Group();
  model.add(holder,boxG,plateG,cableG);model.scale.setScalar(.01);
  model.position.set(0,-.62,0);
  pivot.add(model);scene.add(pivot);

  function mesh(geo,mat,parent){var m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
  function extrude(shape,depth,bevel){
    return new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:2,curveSegments:24});
  }
  function taper(geo){
    var p=geo.attributes.position;
    for(var i=0;i<p.count;i++){var y=Math.max(0,Math.min(110,p.getY(i)));p.setX(i,p.getX(i)*(1-.045*(1-y/110)))}
    return geo;
  }
  function rect(x0,y0,x1,y1,r){
    var s=new T.Shape();r=r||0;
    s.moveTo(x0+r,y0);s.lineTo(x1-r,y0);s.quadraticCurveTo(x1,y0,x1,y0+r);
    s.lineTo(x1,y1-r);s.quadraticCurveTo(x1,y1,x1-r,y1);
    s.lineTo(x0+r,y1);s.quadraticCurveTo(x0,y1,x0,y1-r);
    s.lineTo(x0,y0+r);s.quadraticCurveTo(x0,y0,x0+r,y0);
    return s;
  }

  /* holder: back panel with round window, finger recess at the top */
  var back=new T.Shape();
  back.moveTo(-45,0);back.lineTo(45,0);back.lineTo(45,110);back.lineTo(16,110);
  back.absarc(0,110,16,0,Math.PI,true);
  back.lineTo(-45,110);back.lineTo(-45,0);
  var win=new T.Path();win.absarc(0,50,18,0,Math.PI*2,false);back.holes.push(win);
  mesh(taper(extrude(back,3,.6)),petg,holder);
  [-1,1].forEach(function(s){
    var wall=rect(s<0?-58:44,0,s<0?-44:58,110,1.5);
    var g=extrude(wall,21.2,.7);
    mesh(taper(g),petg,holder);
  });

  /* front face: rails, lips, crossbar with finger cut-out and two cable grooves */
  var f=new T.Shape(),R=3;
  f.moveTo(-58+R,0);f.lineTo(-40,0);f.lineTo(-40,87);f.lineTo(-37.5,92);
  function groove(x){
    f.lineTo(x-1.3,92);f.lineTo(x-1.3,96.6);
    f.absarc(x,99.2,3,Math.PI*1.5-.45,-Math.PI/2+.45,true);
    f.lineTo(x+1.3,96.6);f.lineTo(x+1.3,92);
  }
  groove(-34);
  f.lineTo(-14.5,92);f.absarc(0,92,14.5,Math.PI,0,true);
  groove(34);
  f.lineTo(37.5,92);f.lineTo(40,87);f.lineTo(40,0);f.lineTo(58-R,0);
  f.quadraticCurveTo(58,0,58,R);f.lineTo(58,109);f.quadraticCurveTo(58,110,57,110);
  f.lineTo(-57,110);f.quadraticCurveTo(-58,110,-58,109);f.lineTo(-58,R);f.quadraticCurveTo(-58,0,-58+R,0);
  var face=extrude(f,3.8,.7);face.translate(0,0,20.4);
  mesh(taper(face),petg,holder);

  /* vent: sloped face with staggered cells, as photographed */
  var TH=68*Math.PI/180,L=56;
  var v=new T.Shape();
  v.moveTo(-58,0);v.lineTo(58,0);v.lineTo(55.5,L-9);v.quadraticCurveTo(55,L,46,L);
  v.lineTo(-46,L);v.quadraticCurveTo(-55,L,-55.5,L-9);v.lineTo(-58,0);
  for(var row=0;row<8;row++){
    var cy=8+row*5.9,odd=row%2,n=odd?10:11;
    for(var c=0;c<n;c++){
      var cx=(c-(n-1)/2)*9.2,h=new T.Path();
      h.moveTo(cx-3.5,cy);h.lineTo(cx-1.7,cy+1.9);h.lineTo(cx+1.7,cy+1.9);h.lineTo(cx+3.5,cy);
      h.lineTo(cx+1.7,cy-1.9);h.lineTo(cx-1.7,cy-1.9);h.lineTo(cx-3.5,cy);
      v.holes.push(h);
    }
  }
  var U=new T.Vector3(1,0,0),V=new T.Vector3(0,Math.cos(TH),-Math.sin(TH)),N=new T.Vector3(0,Math.sin(TH),Math.cos(TH));
  var vent=extrude(v,3.4,.55);
  var M=new T.Matrix4().makeBasis(U,V,N);
  M.setPosition(new T.Vector3(0,110,24).addScaledVector(N,-3.4));
  vent.applyMatrix4(M);mesh(vent,petg,holder);
  [-1,1].forEach(function(s){
    var g=new T.Shape();g.moveTo(0,80);g.lineTo(22,108);g.lineTo(-17,126);g.lineTo(0,80);
    var geo=extrude(g,3,.5);
    var m=new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(0,1,0),new T.Vector3(-1,0,0));
    m.setPosition(s<0?-54:57,0,0);geo.applyMatrix4(m);mesh(geo,petg,holder);
  });

  /* Carlinkit Tbox (third party, sold separately) */
  var body=rect(-40,2,40,82,12);
  var bg=extrude(body,15.4,2);bg.translate(0,0,3.1);mesh(bg,shell,boxG);
  var topShape=rect(-37,5,37,79,10),tg=new T.ShapeGeometry(topShape,16),p=tg.attributes.position,uv=tg.attributes.uv;
  for(var i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+40)/80,(p.getY(i)-2)/80);
  var tex=new T.TextureLoader().load(window.TEX.tbox,function(){invalidate()});
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  var top=mesh(tg,new T.MeshStandardMaterial({map:tex,roughness:.5,metalness:.1}),boxG);top.position.z=18.55;
  var port=mesh(new T.RoundedBoxGeometry(10,1.4,3.6,3,.6),new T.MeshStandardMaterial({color:0x8a8f96,metalness:.9,roughness:.35}),boxG);
  port.position.set(20,82.2,11);

  /* aluminium plate, black lacquer with engraved outline */
  var img=new Image();
  var plateMat=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.3,metalness:.45,clearcoat:.7,clearcoatRoughness:.22});
  var edgeMat=new T.MeshStandardMaterial({color:0x252a38,metalness:.8,roughness:.3});
  var ps=rect(-41,0,41,82,1.2),pg=extrude(ps,1.6,.25);pg.translate(0,0,18.75);mesh(pg,edgeMat,plateG);
  var fg=new T.ShapeGeometry(ps,4),pp=fg.attributes.position,pu=fg.attributes.uv;
  for(var j=0;j<pp.count;j++)pu.setXY(j,(pp.getX(j)+41)/82,pp.getY(j)/82);
  var plateFace=mesh(fg,plateMat,plateG);plateFace.position.z=20.37;
  function paintPlate(){
    var t=canvasTex(1024,1024,function(g){
      g.fillStyle='#111729';g.fillRect(0,0,1024,1024);
      var w=1024*.84,h=w*img.height/img.width,x=(1024-w)/2,y=(1024-h)/2;
      var tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;var q=tmp.getContext('2d');
      q.drawImage(img,0,0,w,h);q.globalCompositeOperation='source-in';q.fillStyle='#cfd5de';q.fillRect(0,0,w,h);
      /* thin the artwork to the fine CNC line seen on the real plate */
      var thin=document.createElement('canvas');thin.width=tmp.width;thin.height=tmp.height;var tq=thin.getContext('2d');
      tq.drawImage(tmp,0,0);tq.globalCompositeOperation='destination-in';
      [[3,0],[-3,0],[0,3],[0,-3]].forEach(function(o){tq.drawImage(tmp,o[0],o[1])});
      g.drawImage(thin,x,y);
      var k=w/300;
      g.fillStyle='#e3e7ee';g.font='800 '+Math.round(13*k)+'px Anybody, sans-serif';g.textAlign='center';g.textBaseline='middle';
      g.fillText('FOX.CZ',x+150*k,y+197*k,72*k);
    },true);
    plateMat.map=t;plateMat.needsUpdate=true;invalidate();
  }
  img.onload=function(){(document.fonts?document.fonts.load('800 40px Anybody'):Promise.resolve()).then(paintPlate,paintPlate)};
  img.src=window.TEX.engrave;

  /* cable running out through the right groove */
  var cm=new T.MeshPhysicalMaterial({color:0x17181b,roughness:.45,metalness:.2});
  var curve=new T.CatmullRomCurve3([[20,82,11],[22,91,12],[31,97,15],[34,99.4,22],[35,101,30],[33,113,36],[22,123,37],[9,120,37]].map(function(a){return new T.Vector3(a[0],a[1],a[2])}),false,'centripetal');
  mesh(new T.TubeGeometry(curve,90,1.9,12,false),cm,cableG);
  var end=curve.getPoint(1),dir=curve.getTangent(1).normalize(),plug=new T.Group();
  plug.position.copy(end);plug.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir);
  var grip=mesh(new T.RoundedBoxGeometry(8,15,6,4,2.4),cm,plug);grip.position.y=7;
  var tip=mesh(new T.RoundedBoxGeometry(6,6,2.4,3,1.1),new T.MeshStandardMaterial({color:0xc9ccd1,metalness:1,roughness:.25}),plug);tip.position.y=17;
  cableG.add(plug);

  /* soft contact shadow */
  var blob=canvasTex(256,256,function(g){
    var r=g.createRadialGradient(128,128,0,128,128,128);
    r.addColorStop(0,'rgba(10,12,20,.45)');r.addColorStop(.55,'rgba(10,12,20,.16)');r.addColorStop(1,'rgba(10,12,20,0)');
    g.fillStyle=r;g.fillRect(0,0,256,256);
  });
  var floor=new T.Mesh(new T.PlaneGeometry(2.6,1.9),new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.86;scene.add(floor);

  /* ---------- chapter poses ---------- */
  // az, el, fit, target y, box offset [y,z], box on, plate offset [y,z], plate on, cable on
  var P={
    hero:  {az:.52, el:.44,fit:1.0, ty:.04,by:0,   bz:0, box:1,py:0,  pz:0, plate:1,cable:1},
    holder:{az:-.5, el:.34,fit:1.0, ty:.02,by:-150,bz:0, box:0,py:-60,pz:90,plate:0,cable:0},
    tbox:  {az:.55, el:.3, fit:1.2, ty:-.2,by:-66, bz:0, box:1,py:-60,pz:90,plate:0,cable:0},
    plate: {az:.72, el:.24,fit:1.12,ty:-.02,by:0,  bz:0, box:1,py:-8, pz:46,plate:1,cable:0},
    vent:  {az:-.3, el:.98,fit:.82, ty:.38,by:0,   bz:0, box:1,py:0,  pz:0, plate:1,cable:1},
    car:   {az:-.1, el:.7, fit:1.05,ty:.1, by:0,   bz:0, box:1,py:0,  pz:0, plate:1,cable:1}
  };
  var keys=chapters.map(function(c){return P[c.dataset.ch]});
  var cur=Object.assign({},keys[0]),user={yaw:0,pitch:0,apart:0},shown={yaw:0,pitch:0,apart:0};
  var intro=reduce?1:0,W=1,H=1,mobile=false,raf=0,visible=true,last=0,currentCh=0;
  if(!reduce){cur.pz=55;cur.az=-.15}

  /* ---------- labels ---------- */
  var ANCH={
    holder:[['Finger cut-out',0,106,24],['Cable grooves',34,99,24],['Rails hold the Tbox',-50,44,24]],
    tbox:[['Carlinkit Tbox, sold separately',26,-30,20]],
    plate:[['Engraved aluminium plate',-30,66,66]],
    vent:[['Vents styled after the ID. Buzz',-22,128,-4]]
  };
  var labels=[];
  Object.keys(ANCH).forEach(function(ch){ANCH[ch].forEach(function(a){
    var el=document.createElement('span');el.className='label';el.textContent=a[0];labelBox.appendChild(el);
    labels.push({el:el,ch:ch,p:new T.Vector3(a[1],a[2],a[3])});
  })});

  function lerp(a,b,t){return a+(b-a)*t}
  function smooth(t){t=Math.max(0,Math.min(1,(t-.12)/.76));return t*t*(3-2*t)}
  function target(){
    var i=Math.floor(progress),j=Math.min(keys.length-1,i+1),t=smooth(progress-i);
    if(reduce){i=j=Math.round(progress);t=0}
    var a=keys[i],b=keys[j],o={};
    for(var k in a)o[k]=lerp(a[k],b[k],t);
    return o;
  }
  function frame(now){
    raf=0;
    var dt=Math.min(.05,(now-last)/1000||.016);last=now;
    var k=reduce?1:1-Math.exp(-dt*7),goal=target(),busy=false;
    for(var key_ in goal){var d=goal[key_]-cur[key_];if(Math.abs(d)>.0008){cur[key_]+=d*k;busy=true}else cur[key_]=goal[key_]}
    ['yaw','pitch','apart'].forEach(function(n){var d=user[n]-shown[n];if(Math.abs(d)>.0008){shown[n]+=d*(reduce?1:1-Math.exp(-dt*14));busy=true}else shown[n]=user[n]});
    var a=shown.apart;
    boxG.position.set(0,cur.by-72*a,cur.bz+8*a);boxG.visible=cur.box>.04;
    plateG.position.set(0,cur.py-6*a,cur.pz+58*a);plateG.visible=cur.plate>.04;
    cableG.visible=cur.cable>.6&&a<.05;

    var az=cur.az+shown.yaw,el=Math.max(-.35,Math.min(1.35,cur.el+shown.pitch));
    var fov=camera.fov*Math.PI/360,asp=W/H;
    var spanH=mobile?(H<700?2.25:1.75):2.2,spanW=mobile?1.7:1.95;
    var availH=mobile?.54:1,availW=mobile?1:.56;
    var dist=Math.max(spanH/availH/2/Math.tan(fov),spanW/availW/2/Math.tan(fov)/asp)*cur.fit*(1+.22*a);
    var ty=cur.ty-.28*a;
    camera.position.set(Math.sin(az)*Math.cos(el)*dist,ty+Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist);
    camera.lookAt(0,ty,0);
    fill.position.copy(camera.position);fill.position.x+=1.2;fill.position.y+=.6;
    var ox=mobile?0:-W*.2,oy=mobile?H*(H<700?.13:.15):-H*.01;
    camera.setViewOffset(W,H,ox,oy,W,H);
    renderer.render(scene,camera);
    place();
    if(busy&&visible)invalidate();
  }
  var v3=new T.Vector3();
  function place(){
    var ch=chapters[currentCh].dataset.ch,settled=Math.abs(progress-currentCh)<.3;
    model.updateMatrixWorld(true);
    var placed=[];
    labels.forEach(function(l){
      var on=l.ch===ch&&settled;
      l.el.classList.toggle('on',on);
      if(!on)return;
      v3.copy(l.p).applyMatrix4(model.matrixWorld).project(camera);
      var x=(v3.x+1)/2*W,y=(1-v3.y)/2*H,w=l.el.offsetWidth;
      var flip=x+w+14>W;
      var lx=flip?x-w:x;lx=Math.max(8,Math.min(W-w-8,lx));
      var ly=Math.max(mobile?118:96,Math.min(H-60,y));
      placed.forEach(function(q){if(Math.abs(q.y-ly)<34&&lx<q.x+q.w&&q.x<lx+w)ly=q.y+36});
      placed.push({x:lx,y:ly,w:w});
      l.el.classList.toggle('flip',flip);
      l.el.style.transform='translate('+lx+'px,'+ly+'px)';
    });
  }
  function invalidate(){if(!raf&&visible)raf=requestAnimationFrame(frame)}

  /* ---------- interaction ---------- */
  var drag=null;
  canvas.addEventListener('pointerdown',function(e){
    if(e.button)return;
    drag={x:e.clientX,y:e.clientY,yaw:user.yaw,pitch:user.pitch,touch:e.pointerType==='touch'};
    try{canvas.setPointerCapture(e.pointerId)}catch(_){}
    canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',function(e){
    if(!drag)return;
    user.yaw=drag.yaw-(e.clientX-drag.x)*.008;
    if(!drag.touch)user.pitch=drag.pitch+(e.clientY-drag.y)*.006;
    stage.classList.add('touched');invalidate();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){canvas.addEventListener(n,function(){drag=null;canvas.classList.remove('dragging')})});
  function nudge(dy,dp){user.yaw+=dy;user.pitch+=dp;stage.classList.add('touched');invalidate()}
  canvas.addEventListener('keydown',function(e){
    var m={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowUp:[0,.18],ArrowDown:[0,-.18]}[e.key];
    if(m){e.preventDefault();nudge(m[0],m[1])}
    if(e.key==='Home'){e.preventDefault();reset()}
  });
  function reset(){user.yaw=user.pitch=user.apart=0;slider.value=0;invalidate()}
  document.getElementById('turnL').addEventListener('click',function(){nudge(-.6,0)});
  document.getElementById('turnR').addEventListener('click',function(){nudge(.6,0)});
  document.getElementById('reset').addEventListener('click',reset);
  slider.addEventListener('input',function(){user.apart=slider.value/100;invalidate()});
  new IntersectionObserver(function(en){visible=en[0].isIntersecting;if(visible)invalidate()}).observe(exp);
  canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();root.classList.add('nogl')});
  canvas.addEventListener('webglcontextrestored',function(){root.classList.remove('nogl');invalidate()});

  return {
    invalidate:invalidate,
    chapter:function(i){
      currentCh=i;user.yaw=user.pitch=0;
      var ch=chapters[i].dataset.ch;
      var usable=ch!=='holder'&&ch!=='car';
      if(!usable){user.apart=0;slider.value=0}
      slider.disabled=!usable;
      invalidate();
    },
    resize:function(){
      W=stage.clientWidth;H=stage.clientHeight;mobile=W<860;
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
      renderer.setSize(W,H,false);
      camera.aspect=W/H;camera.updateProjectionMatrix();
      invalidate();
    },
    debug:function(){return {az:cur.az+shown.yaw,el:cur.el+shown.pitch,apart:shown.apart,calls:renderer.info.render.calls,tris:renderer.info.render.triangles,ch:chapters[currentCh].dataset.ch}},
    set:function(yaw,pitch){user.yaw=yaw;user.pitch=pitch;invalidate()}
  };
}
window.foxView=gl;
})();
