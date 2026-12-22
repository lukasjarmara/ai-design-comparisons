import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import mark from './mark.js'

export function build(canvas,refresh){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.1,150)
 camera.position.z=32
 const root=new T.Group(),holder=new T.Group(),plate=new T.Group(),box=new T.Group()
 root.add(holder,plate,box);scene.add(root)
 const noise=new Uint8Array(512*512)
 for(let i=0;i<noise.length;i++)noise[i]=Math.random()*255
 const grain=new T.DataTexture(noise,512,512,T.RedFormat)
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(.36,.36);grain.needsUpdate=true
 const speckle=document.createElement('canvas')
 speckle.width=speckle.height=512
 const pen=speckle.getContext('2d'),pixels=pen.createImageData(512,512)
 noise.forEach((value,i)=>pixels.data.set([190+value*.25,190+value*.25,190+value*.25,255],i*4))
 pen.putImageData(pixels,0,0)
 const flecks=new T.CanvasTexture(speckle)
 flecks.wrapS=flecks.wrapT=T.RepeatWrapping;flecks.repeat.set(.22,.22)
 const carbon=new T.MeshStandardMaterial({color:0x2d2d31,map:flecks,roughness:.65,bumpMap:grain,bumpScale:.038})
 const black=new T.MeshStandardMaterial({color:0x15151a,roughness:.43})
 const lacquer=new T.MeshStandardMaterial({color:0x212633,roughness:.32,metalness:.23})
 const mesh=(parent,geometry,material,x,y,z)=>{
  const part=new T.Mesh(geometry,material);parent.add(part);part.position.set(x,y,z);return part
 }
 function block(parent,w,h,d,x,y,z,r,material=carbon){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,4,r),material,x,y,z)
 }
 function slab(parent,shape,d,x,y,z,bevel=.035){
  return mesh(parent,new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:24}),carbon,x,y,z)
 }
 function outline(w,h,r){
  const s=new T.Shape(),x=w/2,y=h/2
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s
 }
 const face=outline(10.3,4.1,.36)
 for(let row=0;row<5;row++)for(let col=0;col<15;col++){
  const x=(col-7)*.635+(row%2-.5)*.315,y=1.51-row*.644
  const p=new T.Path()
  p.moveTo(x-.285,y);p.lineTo(x,y+.28);p.lineTo(x+.285,y);p.lineTo(x,y-.28);p.closePath();face.holes.push(p)
 }
 slab(holder,face,.24,0,-.06,4.19,.028).rotation.x=-Math.PI/4
 const floor=outline(10.2,10.8,.26),hole=new T.Path()
 hole.absarc(0,1.4,1.86,0,Math.PI*2);floor.holes.push(hole)
 slab(holder,floor,.24,0,-1.56,0).rotation.x=-Math.PI/2
 for(const sign of [-1,1]){
  const rail=new T.Shape()
  rail.moveTo(-5.3,-1.29);rail.lineTo(5.35,-1.29);rail.lineTo(2.69,1.38);rail.lineTo(-5.3,1.05);rail.closePath()
  slab(holder,rail,.67,sign*4.74+.335,0,0,.065).rotation.y=-Math.PI/2
  block(holder,1.26,.34,7.77,sign*4.47,1.19,-1.38,.107)
  block(holder,.22,.21,7.5,sign*4.22,-.86,-1.49,.065,black)
 }
 const lip=new T.Shape()
 lip.moveTo(-5,-1.1);lip.lineTo(5,-1.1);lip.lineTo(5,1.1)
 function groove(x,r,neck){
  lip.lineTo(x+neck,1.1);lip.lineTo(x+neck,.82)
  lip.absarc(x,.82-Math.sqrt(r*r-neck*neck),r,Math.acos(neck/r),Math.PI-Math.acos(neck/r),true)
  lip.lineTo(x-neck,1.1)
 }
 groove(3.43,.235,.13);lip.lineTo(1.32,1.1);lip.absarc(0,1.1,1.32,0,-Math.PI,true);groove(-3.43,.235,.13);lip.lineTo(-5,1.1);lip.closePath()
 slab(holder,lip,.32,0,1.12,1.69,.048).rotation.x=-Math.PI/2
 block(box,8.48,1.97,8.48,0,0,0,.78,black)
 block(box,1.08,.38,.1,0,0,4.24,.05,carbon)
 block(box,.92,.26,.12,0,0,4.25,.06,black)
 block(plate,8.08,.115,8.06,0,0,0,.055,lacquer)
 const art=document.createElement('canvas');art.width=900;art.height=804
 const ctx=art.getContext('2d'),texture=new T.CanvasTexture(art),img=new Image()
 img.onload=()=>{
  ctx.drawImage(img,0,0,900,804);ctx.fillStyle='white';ctx.textAlign='center';ctx.font='900 38px Arial';ctx.fillText('FOX.CZ',450,603,199)
  texture.needsUpdate=true;refresh()
 };img.src=mark
 const print=mesh(plate,new T.PlaneGeometry(7.17,6.04),new T.MeshBasicMaterial({map:texture,transparent:true,color:0xd9dce1}),0,.063,-.42)
 print.rotation.x=-Math.PI/2
 scene.add(new T.HemisphereLight(0xe4eeff,0xa89385,1.05))
 for(const [x,y,z,power,color] of [[-5,10,6,2.4,0xffffff],[5,4,-6,4,0xc3d7ff],[-5,1,-4,2,0xffe6ca],[6,-1,4,.65,0xffffff]]){
  const light=new T.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light)
 }
 const air=new T.Group();root.add(air)
 for(let i=-2;i<=2;i++){
  const curve=new T.CatmullRomCurve3([new T.Vector3(i*1.46,0,3.8),new T.Vector3(i*1.46,.85,5.3),new T.Vector3(i*1.55,2.7,5.9),new T.Vector3(i*1.6,4.5,5.2)])
  const path=mesh(air,new T.TubeGeometry(curve,48,.045,7,false),new T.MeshBasicMaterial({color:0xff9a32,transparent:true}),0,0,0)
  mesh(path,new T.ConeGeometry(.15,.43,12),path.material,i*1.6,4.5,5.2).rotation.x=-.5
 }
 return {resize(w,h){
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(w,h)
 },draw(w,h,[x,y,size,rx,ry,rz],spread,lift,slide,heat,labels){
  camera.setViewOffset(w,h,w*(.5-x),h*(.5-y),w,h)
  root.scale.setScalar(size*16.55/h/10.3);root.rotation.set(rx,ry,rz,'ZXY')
  box.position.set(0,-.26+spread,-1-slide)
  plate.position.set(0,.8+spread+lift,-1-slide)
  holder.position.y=-spread
  air.visible=heat>.01
  air.children.forEach(p=>p.material.opacity=heat)
  lacquer.emissive.setRGB(1,.12,.005).multiplyScalar(heat)
  black.emissive.setRGB(.75,.025,0).multiplyScalar(heat)
  carbon.transparent=heat>0;carbon.opacity=1-heat*.65
  renderer.render(scene,camera)
  if(labels) [plate,box,holder].forEach((part,i)=>{
   const point=part.localToWorld(new T.Vector3(4.5,0,0)).project(camera)
   labels[i].style.left=Math.min(w-labels[i].offsetWidth-12,(point.x+1)*w/2)+'px'
   labels[i].style.top=(1-point.y)*h/2+'px'
  })
 }}
}
