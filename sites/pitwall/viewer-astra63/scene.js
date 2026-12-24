const F=PitFeed,T=F.track,L=F.race.length,G=PIT_GROUND,V=THREE.Vector3
const $=id=>document.getElementById(id), clamp=(n,a=0,b=1)=>Math.max(a,Math.min(n,b)), smooth=n=>(n=clamp(n),n*n*(3-2*n)),mod=n=>(n%L+L)%L
let seed=232,rand=()=> (seed=seed*16807%2147483647)/2147483647
const colors=['#ff7052','#55e4d7','#fcf5e3','#bc95ff','#ffd349','#58abff','#58abff','#b0e353','#ff9860','#55e4d7','#bc95ff','#ff7da9','#f1f5ff','#59c4f8','#fbce47','#88e797','#ffb823']
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.25,4400),renderer=new THREE.WebGLRenderer({canvas:$('world'),alpha:true,antialias:true,powerPreference:'low-power'})
const sun=new THREE.DirectionalLight(0xffe6c6,2),ambient=new THREE.HemisphereLight(0xfffaff,0x8992ad,1.8)
sun.position.set(-5,8,4);scene.add(ambient,sun);scene.fog=new THREE.FogExp2(0xffead5,.0017)
const N=T.x.length, line=T.x.map((x,i)=>new V(x,T.height[i],-T.y[i]))
const sections=line.map((p,i)=>{
 const side=new V(T.left[0][i]-T.right[0][i],0,T.right[1][i]-T.left[1][i]).normalize()
 side.y=Math.tan(T.bank[i]*Math.PI/180)
 const width=e=>Math.hypot(e[0][i]-p.x,e[1][i]+p.z)
 return {p,side,left:width(T.left),right:width(T.right)}
})
function section(d){
 const n=mod(d)/T.step,i=Math.min(N-1,n|0),a=sections[i],b=sections[(i+1)%N],f=n-i
 const q=sections[(i+N-1)%N].p,r=sections[(i+2)%N].p,c=k=>{const A=q[k],B=a.p[k],C=b.p[k],D=r[k];return B+.5*f*(C-A+f*(2*A-5*B+4*C-D+f*(3*(B-C)+D-A)))}
 return {p:new V(c('x'),c('y'),c('z')),side:a.side.clone().lerp(b.side,f),left:a.left+(b.left-a.left)*f,right:a.right+(b.right-a.right)*f}
}
function point(s,x=0,h=0){let p=s.p.clone().addScaledVector(s.side,x);p.y+=h;return p}
const near=d=>d>L/2?d-L:d
function lane(d){d=near(mod(d));return smooth((d+425)/130)*smooth((363-d)/175)}
function pitX(d,s){return -(s.right+9)*lane(d)}
let pos=[],col=[]
const palette=new Map()
function paint(c){if(!palette.has(c))palette.set(c,new THREE.Color(c));return palette.get(c)}
function tri(a,b,c,tone,l=1){
 pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
 const {r,g,b:blue}=paint(tone)
 for(let i=0;i<3;i++)col.push(r*l,g*l,blue*l)
}
function quad(a,b,c,d,k,l=1){tri(a,b,c,k,l);tri(a,c,d,k,l)}
function batch(material,parent=scene){
 let geo=new THREE.BufferGeometry()
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals()
 let m=new THREE.Mesh(geo,material);parent.add(m);pos=[];col=[];return m
}
const matte=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),lit=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})
function strip(a,b,x,y,u,v,h,k,c,l=1){
 quad(point(a,x,h),point(a,y,k),point(b,v,k),point(b,u,h),c,l)
}
for(let i=0;i<N;i++){
 let a=sections[i],b=sections[(i+1)%N]
 strip(a,b,-a.right,a.left,-b.right,b.left,0,0,0x585963)
}
const asphalt=batch(matte.clone())
// Fine aggregate and two rubbered-in tyre paths follow the racing line.
const roadCanvas=document.createElement('canvas')
roadCanvas.width=roadCanvas.height=256
const brush=roadCanvas.getContext('2d')
for(let i=0;i<256;i++){
 let shade=251-rand()*6-22*Math.exp(-Math.pow((Math.abs(i-128)-13)/6,2))
 brush.fillStyle='rgb('+shade+','+shade+','+shade+')';brush.fillRect(i,0,1,256)
}
brush.fillStyle='#17192324'
for(let i=0;i<9000;i++)brush.fillRect(rand()*256,rand()*256,1,1)
let roadMap=new THREE.CanvasTexture(roadCanvas)
roadMap.wrapS=roadMap.wrapT=THREE.RepeatWrapping
asphalt.material.map=roadMap
let uv=[]
for(let i=0;i<N;i++){
 let a=sections[i],b=sections[(i+1)%N]
 let x=.5-a.right/16,y=.5+a.left/16,u=.5-b.right/16,v=.5+b.left/16
 uv.push(x,0,y,0,v,1,x,0,v,1,u,1)
}
asphalt.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
for(let i=0;i<N;i++){
 let a=sections[i],b=sections[(i+1)%N],d=i*T.step,zone=near(d),pit=zone>-430&&zone<370
 for(let side of [-1,1]){
  let x=side>0?a.left:-a.right,u=side>0?b.left:-b.right
  const band=(m,n,h,k,c,l)=>strip(a,b,x+side*m,x+side*n,u+side*m,u+side*n,h,k,c,l)
  let garage=side<0&&pit,wide=garage?15:4
  band(-.19,.06,.025,.025,0xfff9df)
  band(0,1.08,0,.06,garage?0x757580:i%2?0xf9cb3d:0xdd3a34)
  band(1.08,wide,.06,-.04,garage?0x70727c:0x438b81)
  band(wide,wide+5,-.04,-.1,garage?0x9a9691:0x93af60)
  band(wide+5,wide+22,-.1,-3,0x83a456)
  if(garage){band(6,6.15,.06,.06,0xffffff);band(11,11.15,.06,.06,0xffdb55)}
  if(garage&&(zone<-277||zone>180))continue
  let w=wide+3,wall=zone>-290&&zone<180
  band(w,w,0,wall?1.12:.9,wall?0xdee0db:i%8<4?0xc33833:0xffbd30)
  band(w,w+.42,wall?1.12:.9,wall?1.12:.9,0xcacccd)
  if(i%2===0)band(w-.02,w-.02,.35,.45,0x48494b)
 }
 if(Math.abs(zone)<3)for(let k=0;k<24;k++){
   let x=-a.right+k*(a.left+a.right)/24
   for(let j=0;j<2;j++)strip(section(j*.55),section((j+1)*.55),x,x+.61,x,x+.61,.03,.03,(k+j)%2?0xffffff:0x171820)
 }
}
batch(matte)
// Lower the coarse ground immediately beneath the more precise road surface.
let ground=[],distances=new Float32Array(G.heights.length).fill(1000)
for(let p of line){
 let x=Math.round((p.x-G.x0)/G.step),y=Math.round((-p.z-G.y0)/G.step)
 for(let j=y-5;j<=y+5;j++)for(let i=x-5;i<=x+5;i++){
 let n=j*G.nx+i
 distances[n]=Math.min(distances[n],Math.hypot(G.x0+i*G.step-p.x,G.y0+j*G.step+p.z))
 }}
for(let j=0;j<G.ny;j++)for(let i=0;i<G.nx;i++){
 let n=j*G.nx+i,p=new V(G.x0+i*G.step,G.heights[n]-4*smooth((36-distances[n])/19),-G.y0-j*G.step);ground.push(p)
 if(i&&j)quad(ground[n-G.nx-1],ground[n-G.nx],p,ground[n-1],0x819d58,.86+rand()*.16)
}
batch(matte)
function pine(p,h){
 const color=[0x235446,0x285843,0x426947,0x356349,0x244e40][Math.floor(rand()*5)]
 let ring=[]
 for(let i=0;i<5;i++){let a=1.257*i;ring.push(new V(p.x+Math.cos(a)*h*.26,p.y+h*.09,p.z+Math.sin(a)*h*.26))}
 let top=p.clone();top.y+=h
 for(let i=0;i<5;i++)tri(ring[i],ring[(i+1)%5],top,color,.76+rand()*.28)
}
for(let i=0;i<18500;i++){
 let n=Math.floor(rand()*ground.length),p=ground[n]
 if(distances[n]<40||p.x<430&&p.z<420||Math.sin(p.x*.018)+Math.sin(p.z*.022)>1.65)continue
 pine(new V(p.x+rand()*12-6,p.y-4,p.z+rand()*12-6),12+rand()*17)
 if(pos.length>180000)batch(matte)
}
batch(matte)
function box(f,x,y,z,w,h,d,c,roof=w){
 let ring=(height,b)=>[f(x-b/2,height,z-d/2),f(x+b/2,height,z-d/2),f(x+b/2,height,z+d/2),f(x-b/2,height,z+d/2)]
 let a=ring(y,w),b=ring(y+h,roof)
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(a[i],a[j],b[j],b[i],c)}
 quad(...b,c);quad(...a,c)
}
function local(d,offset){
 let s=section(d),p=point(s,offset),forward=section(d+3).p.sub(section(d-3).p).normalize()
 return (x,y,z)=>{let r=p.clone().addScaledVector(s.side,x).addScaledVector(forward,z);r.y+=y;return r}
}
for(let d=-255;d<150;d+=12){
 let s=section(d),f=local(d,-s.right-23)
 box(f,0,-1,0,13,9,12.1,0xcacccc);box(f,6.6,0,0,.25,4,10.8,0x303443)
 box(f,6.7,5,0,.5,2.4,11.8,0x385265);box(f,0,8,0,16,.55,12.1,0xedece5)
 box(f,7,4,0,.7,.5,12,colors[Math.floor((d+255)/24)%16])
}
for(let [start,end] of [[-220,140],[770,900],[2030,2200],[6250,6430]]){
 for(let d=start;d<end;d+=12){
 let f=local(d,section(d).left+17)
 box(f,0,-3,0,13,5,12,0xa0a5aa)
 for(let i=0;i<7;i++){
 box(f,i*1.6-5,2+i*.78,0,1.62,.8,12,0x596276)
 for(let j=0;j<8;j++)box(f,i*1.6-5,2.8+i*.78,j*1.45-5,.57,.45+rand()*.6,.58,colors[Math.floor(rand()*16)])
 }
 box(f,6,0,0,.45,12,1,0x434956);box(f,0,12,0,16,.5,12.2,0xe3e3da)
 }}
batch(matte)
// Group static triangles by location so the camera can cull distant scenery.
const cells=new Map()
for(let mesh of scene.children.slice()){
 if(mesh.material!==matte)continue
 scene.remove(mesh)
 const {position,color}=mesh.geometry.attributes
 for(let i=0;i<position.count;i+=3){
  let key=Math.floor((position.getX(i)+850)/420)+10*Math.floor((position.getZ(i)+650)/420)
  if(!cells.has(key))cells.set(key,{points:[],tones:[]})
  let {points,tones}=cells.get(key)
  for(let j=i*3;j<i*3+9;j++){points.push(position.array[j]);tones.push(color.array[j])}
 }
}
for(let cell of cells.values()){
 pos=cell.points;col=cell.tones
 batch(matte).geometry.computeBoundingSphere()
}
cells.clear()
const identity=(x,y,z)=>new V(x,y,z),black=0x141923,glass=0x26374a
function vehicle(id){
 let group=new THREE.Group(),color=colors[id],gt=id>=6
 const part=(...a)=>box(identity,...a)
 part(0,.09,0,2.04,.16,4.72,black)
 part(0,.22,0,1.98,.45,4.47,color,1.82)
 part(0,.64,-.22,1.7,gt?.69:.48,gt?2.36:1.75,glass,gt?1.26:.78)
 part(0,gt?1.32:1.11,-.22,gt?1.28:.83,.055,gt?1.65:1.22,color)
 part(0,.674,1.55,.38,.012,1.3,0xffffff)
 part(0,.68,-1.7,.45,.05,1,black)
 for(let sign of [-1,1]){
  part(.56*sign,.56,-2,.07,.5,.38,black)
  part(.99*sign,.66,-2.14,.055,.47,.54,color)
  for(let z of [-1.46,1.46]){
   for(let i=0;i<12;i++){
    const rim=(k,r,x)=>new V(sign*x,.365+r*Math.cos(k*Math.PI/6),z+r*Math.sin(k*Math.PI/6))
    quad(rim(i,.355,1.08),rim(i+1,.355,1.08),rim(i+1,.355,.78),rim(i,.355,.78),black)
    tri(rim(i,.355,1.08),rim(i+1,.355,1.08),rim(0,0,1.08),black)
    tri(rim(i,.22,1.085),rim(i+1,.22,1.085),rim(0,0,1.085),i%2?0xa9adb5:0x505664)
   }
   part(.78*sign,.56,z,.49,gt?.16:.26,1.16,color,.39)
   
  }
  part(sign*.96,.55,.16,.17,.22,1.23,gt?0x76ceff:0xff5336)
  part(sign*.99,.79,.64,.21,.1,.16,color)
 }
 part(0,.97,-2.13,2.03,.095,.47,black)
 part(0,.45,-2.25,1.87,.14,.08,black)
 part(0,.025,0,2.15,.015,4.78,0x252731)
 part(0,.26,-2.27,1.47,.16,.07,black)
 for(let i=-3;i<=3;i++)part(i*.19,.12,-2.31,.04,.18,.16,black)
 if(!gt)part(0,.69,-1.34,.075,.36,1.55,color)
 part(0,1.066,-2.13,1.98,.01,.16,gt?0x76ceff:0xff5336)
 batch(matte,group)
 for(let sign of [-1,1]){
 part(sign*.72,.51,-2.305,.48,.085,.045,0xff1524)
 part(sign*.74,.51,2.25,.41,.13,.06,0xfffee4)
 }
 if(id===16)part(0,1.41,0,1,.2,.4,0xffaa00)
 batch(lit,group)
 for(let sign of [-1,1])quad(new V(sign*.8-.23,.16,2),new V(sign*.8+.23,.16,2),new V(sign*.8+2.7,.16,15),new V(sign*.8-2.7,.16,15),0xfff3bd)
 let beam=batch(beamMat,group)
 beam.geometry.setAttribute('uv',new THREE.Float32BufferAttribute(Array(2).fill([0,0,1,0,1,1,0,0,1,1,0,1]).flat(),2))
 quad(new V(-1.22,.038,-2.68),new V(1.72,.038,-2.68),new V(1.72,.038,2.45),new V(-1.22,.038,2.45),0x11151c)
 batch(shadow,group)
 scene.add(group);return {group,beam}
}
const shadow=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.43,depthWrite:false,side:THREE.DoubleSide})
const pattern=document.createElement('canvas')
pattern.width=pattern.height=64
const lamp=pattern.getContext('2d')
for(let y=0;y<64;y++)for(let x=0;x<64;x++){
 lamp.fillStyle='rgba(255,255,255,'+Math.sin(Math.PI*x/64)**1.5*smooth(y/42)+')'
 lamp.fillRect(x,y,1,1)
}
const beamMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(pattern),vertexColors:true,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})
const vehicles=colors.map((_,i)=>vehicle(i))
let lastTime=-1
function move(s){
 const used=[]
 const cars=s.cars.slice()
 if(s.flag==='safety')cars.push({id:16,at:mod(cars[0].at+24)})
 vehicles[16].group.visible=s.flag==='safety'
 for(let c of cars){
 const v=vehicles[c.id],g=v.group
 let d=c.at,pit=c.status==='pit',slot=(c.id-7.5)*7
 if(pit)d=mod(d+slot*smooth(1-Math.abs(near(d)+10)/155))
 let a=section(d),x=pit?pitX(d,a)-2.5*smooth(1-Math.abs(near(d)-slot+10)/30):clamp(c.pulledOut?(a.left>3.7?3:-3):0,1.4-a.right,a.left-1.4)
 if(!pit&&s.time<10)x=clamp((c.id%2?3:-3)*smooth(1-s.time/10),1.25-a.right,a.left-1.25)
 if(c.status==='out')x=a.left+2
 for(let u of used)if(Math.abs(near(mod(u.d-d)))<6&&Math.abs(u.x-x)<2.2)x=u.x+(a.left-u.x>u.x+a.right?2.4:-2.4)
 used.push({x,d})
 let dt=s.time-lastTime
 v.x=dt<0||dt>1.5||lastTime<0||v.x==null?x:v.x+(x-v.x)*(1-Math.exp(-dt*5))
 g.position.copy(point(a,v.x,pit?.1:.035))
 let b=section(d+2),e=section(d-2)
 v.dir=point(b,pit?pitX(d+2,b):0).sub(point(e,pit?pitX(d-2,e):0)).normalize()
 g.up.crossVectors(v.dir,a.side).normalize()
 if(g.up.y<0)g.up.negate()
 g.lookAt(g.position.clone().add(v.dir))
 v.beam.visible=s.hour>=20.3||s.hour<6.5||s.weather.rain[Math.floor(c.at*3/L)]>1
 }
 lastTime=s.time
}
