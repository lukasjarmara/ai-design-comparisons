const modes=['TV','Follow','Helicopter','Trackside','Circuit']
const icons=['M3 5h18v13H3z M9 21h6 M10 9l5 3-5 3z','M3 15v-4l3-6h12l3 6v4H3 M5 15v3 M19 15v3 M4 10h16 M7 12h1 M16 12h1','M7 4h13 M14 4v4 M3 9l6 3h2V8h5q5 0 6 7H11l-2-3 M3 6v6 M13 15v4 M19 15v4 M10 19h12','M2 6h13v12H2z M15 10l7-4v12l-7-4z','M4 13L15 3Q19 1 20 7L17 19Q16 23 12 20L9 16Q2 20 4 13Z']
const svg=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const photo=new Image()
photo.src=G.photo
let mode=0,id=1,s=F.at(0),W,H,phone,quality=1,late=0,previous=0,lastCut=0,lastUI=0,markers=[],movingAngle=0,clock=0
const nav=document.querySelector('nav'),spot=$('spot'),seek=$('seek'),rate=$('rate'),ctx=$('overlay').getContext('2d')
function choose(i){
 mode=i;lastCut=performance.now();spot.hidden=i!==3
 Array.from(nav.children).forEach((b,j)=>b.classList.toggle('active',i===j))
 draw()
}
modes.forEach((name,i)=>{let b=document.createElement('button');b.innerHTML=svg(icons[i])+name;b.onclick=()=>choose(i);nav.append(b)})
T.corners.forEach((c,i)=>spot.add(new Option(c.name,i)));spot.value=1;spot.onchange=()=>draw()
const time=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].map(n=>String(n).padStart(2,'0')).join(':')
seek.max=F.duration;seek.oninput=()=>F.seek(+seek.value);$('duration').textContent=time(F.duration)
for(let r of [1,2,5,10,20,30,60])rate.add(new Option(r+'×',r))
rate.onchange=()=>F.setSpeed(+rate.value)
function playIcon(){$('play').innerHTML=svg(F.playing?'M8 5v14 M16 5v14':'M6 4l13 8-13 8z')}
$('play').onclick=()=>{if(F.time>=F.duration)F.seek(0);F.playing?F.pause():F.play();playIcon()}
$('credit').textContent=T.credit;$('info').onclick=()=>$('credit').hidden=!$('credit').hidden
$('toggle').onclick=()=>{let open=$('order').classList.toggle('open');$('toggle').textContent=open?'Close ×':'☰  Order'}
onkeydown=e=>{if(e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return
 if(e.code==='Space'){e.preventDefault();$('play').click()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')F.seek(F.time+(e.key==='ArrowRight'?10:-10))
}
function selectCar(n){
 id=n;if($('order').classList.contains('open'))$('toggle').click()
 choose(mode===2?2:1)
}
$('overlay').onclick=e=>{
 let best=phone?30:24,target
 for(let m of markers){let d=Math.hypot(m.x-e.clientX,m.y-e.clientY);if(d<best){best=d;target=m.id}}
 if(target!=null)selectCar(target)
}
const name=c=>c.team||c.name
const badge=c=>'<span class="num" style="background:'+colors[c.id]+'">'+c.number+'</span>'
let rows=[]
for(let cls of ['hypercar','gt3']){
 let title=document.createElement('h3');title.className=cls;title.innerHTML=cls.toUpperCase()+'<span>To leader</span>';$('order').append(title)
 for(let c of F.race.cars.filter(c=>c.class===cls)){
 let b=document.createElement('button');b.className='row';b.onclick=()=>selectCar(b.car);rows.push(b);$('order').append(b)
 }}
function update(c,sector){
 const order=s.cars.filter(a=>a.class==='hypercar').concat(s.cars.filter(a=>a.class==='gt3'))
 order.forEach((a,i)=>{
 let b=rows[i]
 if(b.car!==a.id){b.car=a.id;b.innerHTML='<i>'+a.classPosition+'</i>'+badge(a)+'<strong>'+name(a)+'</strong><em></em>';b.title=a.name}
 b.classList.toggle('selected',a.id===id)
 let gap=a.status==='pit'?'PIT':a.status==='out'?'OUT':a.status==='finished'?'FIN':a.classPosition===1?'—':'+'+a.gapClassLeader.toFixed(1)
 if(b.lastChild.textContent!==gap)b.lastChild.textContent=gap
 })
 $('flag').textContent=s.flag==='safety'?'Safety car':s.flag==='green'?'Green':'Finish'
 $('flag').style.color=s.flag==='safety'?'#ffcd51':s.flag==='green'?'#66efb2':'white'
 $('remaining').textContent=time(Math.ceil(s.left));$('lap').textContent='LAP '+s.cars[0].lap
 $('weather').innerHTML='<b>'+time(s.hour*3600).slice(0,5)+'</b><span>'+s.weather.air+'°C</span><span>☂ '+s.weather.rain[sector]+' mm/h</span><span>'+s.weather.wet[sector]+'% wet</span>'
 $('elapsed').textContent=time(s.time);seek.value=s.time;rate.value=F.speed;playIcon()
 $('focus').innerHTML=badge(c)+'<div><b>'+name(c)+'</b><small>'+(c.status==='pit'?'IN PIT · ':'')+c.class.toUpperCase()+' · P'+c.classPosition+'</small></div><div><strong>'+c.speed+'</strong><small>KM/H</small></div><div><b>'+c.tyre.kind.toUpperCase()+'</b><small>'+c.stops+' STOP'+(c.stops===1?'':'S')+'</small></div>'
 let event=''
 for(let i=s.events.length-1;i>=0;i--){
 let e=s.events[i];if(s.time-e.time>7)break
 if(e.type==='say'||e.type==='green')continue
 event=(e.car!=null?'#'+F.race.cars[e.car].number+'  ·  ':'')+e.text;break
 }
 $('event').textContent=s.flag==='safety'?'Safety car  ·  No passing':s.flag==='chequered'?'Chequered flag  ·  '+name(order[0])+'  /  '+name(order[6]):event
}
function direct(now){
 if(mode!==0)return
 if(s.flag==='safety'&&s.cars[0].id!==id&&(now-lastCut>7000||Math.abs(lastTime-s.time)>15)){id=s.cars[0].id;lastCut=now;return}
 if(now-lastCut<12000)return
 if(s.flag==='safety'){id=s.cars[0].id;lastCut=now;return}
 let best=-Infinity,target
 for(let c of s.cars){
 if(c.status==='out'||c.status==='finished')continue
 let score=(c.pulledOut?7:0)+(c.classPosition>1?5/(.15+c.gapClassAhead):0)+(c.status==='pit'&&c.speed?4:0)+(c.classPosition<3?1:0)+(c.id===id?-1:0)
 if(score>best){best=score;target=c.id}
 }
 if(target!=null)id=target;lastCut=now
}
function camera(c,dt){
 let v=vehicles[id],p=v.group.position,dir=v.dir.clone(),action=mode===0?(Math.floor(lastCut/12000)%2?1:2):mode
 const safetyShot=mode===0&&s.flag==='safety'&&id===s.cars[0].id
 if(safetyShot)action=2
 let fast=smooth((F.speed-3)/22)
 cam.fov=phone?55:42
 let aim=p.clone()
 if(action===1){
 let close=phone?12:11.5
 cam.position.copy(p).addScaledVector(dir,-close*(1-fast));cam.position.y+=4+fast*68
 cam.position.z+=fast*34
 aim.addScaledVector(dir,5*(1-fast))
 }else if(action===2){
 let angle=Math.atan2(dir.x,dir.z)
 if(!movingAngle)movingAngle=angle
 let delta=angle-movingAngle
 movingAngle+=Math.atan2(Math.sin(delta),Math.cos(delta))*Math.min(1,dt*.7)
 let az=movingAngle+1.02+.56*Math.sin(clock*.13),dist=(phone?27:23)+6*Math.sin(clock*.21)
 cam.position.copy(p).add(new V(-Math.sin(az)*dist,15+5*Math.sin(clock*.17),-Math.cos(az)*dist))
 // Rise above the grandstand and pit roof along the main straight.
 let clearance=smooth((475-Math.abs(near(c.at)))/195)
 if(c.status==='pit')clearance=1
 cam.position.lerp(p.clone().add(new V(dir.z*12-dir.x*8,26,-dir.x*12-dir.z*8)),clearance)
 cam.position.lerp(p.clone().add(new V(8,110,60)),fast)
 aim.addScaledVector(dir,3*(1-fast))
 if(safetyShot){
 const sc=vehicles[16].group.position
 aim.copy(p).lerp(sc,.5)
 cam.position.copy(aim).add(new V(-12,phone?56:42,18))
 }
 }else if(action===3){
 let corner=T.corners[+spot.value],d=corner.at,a=section(d+26)
 cam.position.copy(point(a,a.left+5,4.7))
 aim=section(d-7).p
 }else{
 cam.position.set(340,2700,1030);aim.set(340,400,990)
 }
 cam.far=action===2||fast>.9?550:1600
 cam.lookAt(aim);cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function label(x,y,c,selected){
 let w=selected?58:36
 ctx.fillStyle=selected?'#d4fc57':'#11161eeb';ctx.beginPath();ctx.roundRect(x-w/2,y-22,w,21,5);ctx.fill()
 ctx.fillStyle=selected?'#121720':'white';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillText((selected?'P'+c.classPosition+'  ':'')+'#'+c.number,x,y-7)
 ctx.fillStyle=colors[c.id];ctx.fillRect(x-w/2+4,y-3,w-8,3)
 markers.push({x,y:y-10,id:c.id})
}
function overlay(c,rain,night){
 markers=[];ctx.clearRect(0,0,W,H)
 if(mode!==4){
 if(s.flag==='safety'){
 let sc=vehicles[16].group.position.clone().project(cam)
 if(sc.z<1&&sc.z>0){ctx.fillStyle='#ffcb40';ctx.textAlign='center';ctx.font='bold 14px Arial';ctx.fillText('SC',(sc.x+1)*W/2,(1-sc.y)*H/2-19)}
 }
 let used=[]
 for(let a of [c,...s.cars.filter(a=>a.id!==id)]){
 let p=vehicles[a.id].group.position.clone(),distance=p.distanceTo(cam.position)
 p.y+=1.4;p.project(cam)
 let x=(p.x+1)*W/2,y=(1-p.y)*H/2
 if(distance>300||p.z>1||p.z<0||x<0||x>W||y<0||y>H)continue
 markers.push({x,y:y+8,id:a.id})
 if((distance>115||used.length>=5)&&a!==c)continue
 let yy=y-clamp(700/distance,12,56)
 if(used.some(u=>Math.abs(u.x-x)<55&&Math.abs(u.y-yy)<28))continue
 used.push({x,y:yy});ctx.strokeStyle='#ffffffae';ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,y);ctx.stroke();label(x,yy,a,a===c)
 }
 if(rain>.1){
 ctx.strokeStyle='rgba(218,236,255,.34)';ctx.beginPath()
 for(let i=0;i<Math.min(650,rain*85);i++){
 let x=(i*173.7+clock*131)%W,y=(i*i*39.13+clock*837)%H;ctx.moveTo(x,y);ctx.lineTo(x+2,y+13)
 }ctx.stroke()
 }
 }
 map(c)
}
function map(c){
 let full=mode===4
 let width=full?(phone?W-32:W-320):phone?108:205,height=full?H-(phone?345:266):phone?87:155
 let x=full?(phone?W/2:W/2+95):W-width/2-16,y=full?H/2-12:phone?168:176
 let rotate=!phone||!full,scale=Math.min(width/(rotate?2180:1400),height/(rotate?1400:2180))
 function xy(p){let a=(p.x-340)*scale,b=(p.z-970)*scale;return rotate?[x+b,y-a]:[x+a,y+b]}
 if(full){
 if(photo.naturalWidth){
 ctx.save();ctx.translate(x,y);if(rotate)ctx.rotate(-Math.PI/2)
 ctx.scale(scale,scale)
 ctx.drawImage(photo,G.x0-340,-G.y0-(G.ny-1)*G.step-970,(G.nx-1)*G.step,(G.ny-1)*G.step)
 ctx.restore()
 }
 ctx.fillStyle='#0d18269c';ctx.fillRect(0,0,W,H)
 }
 ctx.beginPath();for(let i=0;i<N;i+=full?1:4)ctx.lineTo(...xy(line[i]));ctx.closePath()
 for(let [k,w] of [['#101722bb',full?15:6],['#f5f4ec',full?7:2]]){ctx.strokeStyle=k;ctx.lineWidth=w;ctx.stroke()}
 if(full){
 ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillStyle='#fff'
 for(let i of [0,1,3,6,8,11,14,15]){
 let corner=T.corners[i],[a,b]=xy(section(corner.at).p)
 ctx.fillText(corner.name,clamp(a,45,W-45),b+(i%2?34:-24))
 }}
 if(s.flag==='safety'){
 const [u,v]=xy(vehicles[16].group.position)
 ctx.fillStyle='#ffbc25';ctx.fillRect(u-5,v-5,10,10)
 }
 let taken=[]
 for(let a of [...s.cars.filter(a=>a!==c),c]){
 let [u,v]=xy(vehicles[a.id].group.position)
 if(full){
 let anchor=v
 let base=u
 for(let i=0;i<80&&taken.some(m=>Math.abs(m.x-u)<42&&Math.abs(m.y-v)<23);i++){
 let ring=Math.floor(i/8)+1,angle=i*Math.PI/4
 u=clamp(base+ring*48*Math.cos(angle),32,W-32)
 v=clamp(anchor+ring*29*Math.sin(angle),phone?142:97,H-171)
 }
 taken.push({x:u,y:v});ctx.strokeStyle='#fff8';ctx.beginPath();ctx.moveTo(base,anchor);ctx.lineTo(u,v);ctx.stroke();label(u,v+11,a,a===c)
 }else{
 ctx.beginPath();ctx.arc(u,v,a===c?6:phone?2.6:4,0,Math.PI*2);ctx.strokeStyle='#15202a';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=a===c?'#d4fc57':colors[a.id];ctx.fill()
 }
 markers.push({x:u,y:v,id:a.id})
 }
}
function resize(){
 W=innerWidth;H=innerHeight;phone=W<=760;cam.aspect=W/H
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)*quality);renderer.setSize(W,H,false)
 const ratio=Math.min(devicePixelRatio,1.5);$('overlay').width=W*ratio;$('overlay').height=H*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
}
let skyKey=''
function draw(force=true){
 let now=performance.now(),dt=Math.min(.25,(now-previous)/1000)
 if(!force&&F.playing&&dt>.023&&++late>=25&&quality>.7){quality-=.17;late=0;resize()}
 previous=now;if(F.playing)clock+=dt
 direct(now)
 let c=s.cars.find(a=>a.id===id),sector=Math.floor((mode===3?T.corners[+spot.value].at:c.at)*3/L),rain=s.weather.rain[sector],wet=s.weather.wet[sector]/100
 let night=smooth((Math.abs(s.hour-13.5)-6.3)/.95),storm=clamp(rain/4)
 let key=[night.toFixed(2),storm.toFixed(2)].join()
 if(key!==skyKey){
 skyKey=key
 let top=new THREE.Color(0x71b5df).lerp(new THREE.Color(0x718496),storm).lerp(new THREE.Color(0x061126),night)
 scene.fog.color.set(0xffe6c6).lerp(new THREE.Color(0xabbccb),storm).lerp(new THREE.Color(0x192543),night)
 $('sky').style.background='linear-gradient(#'+top.getHexString()+',#'+scene.fog.color.getHexString()+' 49%)'
 }
 scene.fog.density=mode===4?.00015:.0016+storm*.002+night*.001
 ambient.intensity=(1.74-storm*.39)*(1-night*.78);sun.intensity=(2.05-storm*1.6)*(1-night*.94)
 asphalt.material.color.setRGB(1-wet*.53,1-wet*.46,1-wet*.3)
 move(s);camera(c,dt)
 if(mode===4){renderer.setClearColor(0x162732,1);renderer.clear()}
 else{renderer.setClearColor(0,0);renderer.render(scene,cam)}
 overlay(c,rain,night)
 if(force||now-lastUI>210||!F.playing){update(c,sector);lastUI=now}
}
onresize=()=>{resize();draw()}
resize();choose(0);F.onFrame(state=>{s=state;draw(false)});F.play();playIcon()
