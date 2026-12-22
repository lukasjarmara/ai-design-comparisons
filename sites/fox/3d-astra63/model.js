function createAdapter(canvas) {
  const T = THREE;
  const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-100,100,100,-100,1,1600);
  camera.position.z=550;
  const rig=new T.Group(), body=new T.Group(), plate=new T.Group();
  scene.add(rig);
  rig.add(body,plate);
  function mesh(parent,g,m,x=0,y=0,z=0){
    const object=new T.Mesh(g,m);
    object.position.set(x,y,z);
    object.castShadow=object.receiveShadow=true;
    parent.add(object);
    return object;
  }
  function rectangle(x,y,w,h,r=0){
    const s=new T.Shape();
    s.moveTo(x+r,y);
    s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
    s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);
    s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    return s;
  }
  function solid(parent,s,d,m,x,y,z,b=.32){
    return mesh(parent,new T.ExtrudeGeometry(s,{depth:d,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:18}),m,x,y,z);
  }
  function texture(size,paint){
    const c=document.createElement('canvas');
    c.width=c.height=size;
    paint(c.getContext('2d'),size);
    const t=new T.CanvasTexture(c);
    t.wrapS=t.wrapT=T.RepeatWrapping;
    t.anisotropy=4;
    return t;
  }
  const reflection=texture(512,(c,n)=>{
    c.fillStyle='#192334';c.fillRect(0,0,n,n);
    for(const [x,y,w,h] of [[15,80,85,236],[164,120,115,98],[364,76,15,320],[412,124,80,147]]){
      c.fillStyle='#fff';c.fillRect(x,y,w,h);
    }
  });
  reflection.mapping=T.EquirectangularReflectionMapping;
  scene.environment=reflection;
  const grain=texture(512,(c,n)=>{
    const data=c.createImageData(n,n);
    for(let i=0;i<data.data.length;i+=4){
      const value=130+Math.random()*125;
      data.data.set([value,value,value,255],i);
    }
    c.putImageData(data,0,0);
  });
  grain.repeat.set(.008,.008);
  const carbon=new T.MeshStandardMaterial({color:0x44464e,roughness:.48,metalness:.15,envMapIntensity:.35,map:grain,bumpMap:grain,bumpScale:.35});
  const recess=new T.MeshStandardMaterial({color:0x05060b,roughness:.85});
  const sheet=new T.MeshStandardMaterial({color:0x263450,roughness:.32,metalness:.46,envMapIntensity:.45});
  const edge=new T.MeshStandardMaterial({color:0x99a5b6,roughness:.32,metalness:.6});
  const floor=rectangle(-55,-57,110,101,2);
  const hole=new T.Path();
  hole.absarc(0,-14,18,0,Math.PI*2,true);
  floor.holes.push(hole);
  solid(body,floor,2,carbon,0,0,-13);
  for(const sign of [-1,1]){
    const rail=new T.Shape();
    rail.moveTo(41.8,-13);rail.lineTo(52,-13);
    rail.quadraticCurveTo(56,-13,56,-9);
    rail.lineTo(56,10);rail.quadraticCurveTo(56,13,52,13);
    rail.lineTo(40,13);rail.lineTo(40,11.8);rail.lineTo(43,11.8);
    rail.lineTo(43,10.2);rail.lineTo(41.8,10.2);rail.closePath();
    const part=solid(body,rail,98,carbon,0,41,0);
    part.rotation.x=Math.PI/2;
    part.scale.x=sign;
  }
  // The keyhole-shaped cable grooves open into the same edge as the finger recess.
  const cross=new T.Shape();
  cross.moveTo(-56,39);
  function slot(x){
    cross.lineTo(x-1.6,39);cross.lineTo(x-1.6,42.5);
    cross.absarc(x,45,3,-2.14,-7.285,true);
    cross.lineTo(x+1.6,39);
  }
  slot(-38);
  cross.lineTo(-14,39);cross.absarc(0,39,14,Math.PI,0,true);
  slot(38);
  cross.lineTo(56,39);cross.lineTo(56,56);cross.lineTo(-56,56);cross.closePath();
  solid(body,cross,25.9,carbon,0,0,-13,.16);
  const grille=rectangle(-57,-13,114,49,6);
  for(let row=0;row<6;row++){
    for(let i=0;i<(row%2?13:14);i++){
      const x=(i-(row%2?6:6.5))*7.7,y=row*6.3-7.9;
      const vent=new T.Path();
      vent.moveTo(x-3.35,y);vent.lineTo(x,y+2.25);vent.lineTo(x+3.35,y);vent.lineTo(x,y-2.25);vent.closePath();
      grille.holes.push(vent);
    }
  }
  const face=solid(body,grille,3.8,carbon,0,56,0,.33);
  face.rotation.x=-Math.PI/2;
  const shade=solid(body,rectangle(-56,-12,112,47,5),.5,recess,0,55,0,.1);
  shade.rotation.x=-Math.PI/2;
  solid(plate,rectangle(-41,-41,82,82,.6),.74,edge,0,0,0,.1);
  solid(plate,rectangle(-41,-41,82,82,.6),.14,sheet,0,0,.78,.06);
  const print=new T.MeshBasicMaterial({transparent:true,opacity:.93,color:0xe6edf8,depthWrite:false});
  const artwork=mesh(plate,new T.PlaneGeometry(72,66),print,0,0,1.04);
  artwork.castShadow=false;artwork.visible=false;
  const image=new Image();
  image.onload=()=>{
    print.map=texture(768,(c,n)=>{
      c.drawImage(image,51,79,368,318,0,0,n,n);
      const pixels=c.getImageData(0,0,n,n),a=pixels.data;
      for(let i=0;i<a.length;i+=4){
        a[i+3]=(a[i+1]-52)*1.6;
        a[i]=a[i+1]=a[i+2]=255;
      }
      c.putImageData(pixels,0,0);
    });
    print.needsUpdate=true;artwork.visible=true;render();
  };
  image.src=PLATE_IMAGE;
  scene.add(new T.HemisphereLight(0xf1f6ff,0xd7dfff,1.0));
  function light(color,power,x,y,z){
    const l=new T.DirectionalLight(color,power);
    l.position.set(x,y,z);scene.add(l);return l;
  }
  const key=light(0xfffaff,3.8,-230,160,120);
  key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-135,right:135,top:135,bottom:-135,near:1,far:680});
  key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.22;key.shadow.bias=-.0002;
  light(0xb9dbff,5,160,50,-95);
  light(0xffffff,2.2,80,-130,40);
  const states=[
    [.74,-.69,-.27,1],
    [.58,-.54,-.27,0],
    [1.4,-.23,-.09,0],
  ];
  let pose=states[0].slice(),frame,mode=0;
  function render(){
    const [a,b,c,t]=pose;
    rig.rotation.set(a,b,c,'XYZ');
    body.position.z=-12*t;
    plate.position.set(-4*t,-14+10*t,10.45+38*t);
    plate.rotation.set(-.34*t,.18*t,.21*t);
    rig.scale.setScalar(1.05-.05*t);
    rig.position.y=-4*t;
    renderer.render(scene,camera);
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const k=Math.max(202/w,198/h)/2;
    Object.assign(camera,{left:-w*k,right:w*k,top:h*k,bottom:-h*k});
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);render();
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  function show(index){
    mode=index;
    cancelAnimationFrame(frame);
    const start=performance.now(),from=pose.slice(),to=states[index];
    for(let i=0;i<3;i++)from[i]-=Math.round((from[i]-to[i])/(2*Math.PI))*2*Math.PI;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function tick(now){
      const t=reduced?1:Math.min(1,(now-start)/760);
      const ease=t*t*(3-2*t);
      pose=to.map((v,i)=>from[i]+(v-from[i])*ease);
      render();if(t<1)frame=requestAnimationFrame(tick);
    }
    tick(start);
  }
  let drag;
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY];
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    if(!drag)return;
    cancelAnimationFrame(frame);
    pose[1]+=(e.clientX-drag[0])*.012;
    pose[0]+=(e.clientY-drag[1])*.012;
    drag=[e.clientX,e.clientY];render();
  };
  canvas.onkeydown=e=>{
    if(e.key==='Home')show(mode);
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();cancelAnimationFrame(frame);
    pose[1]+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*.18;
    pose[0]+=(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*.18;
    render();
  };
  return show;
}
const PLATE_IMAGE="data:image/webp;base64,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";
