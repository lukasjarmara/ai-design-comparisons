const F=PitFeed,T=F.track,$=q=>document.querySelector(q),canvas=$('canvas'),ctx=canvas.getContext('2d'),base=document.createElement('canvas'),range=$('input')
const colors={hypercar:'#bc9aff',gt3:'#61caff',soft:'#ff7676',medium:'#ffcf56',hard:'#fff',wet:'#63baff'},lime='#c0fa58'
const clock=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t)%60].map(n=>String(n).padStart(2,'0')).join(':')
const lap=t=>t?Math.floor(t/60)+':'+(t%60).toFixed(3).padStart(6,'0'):'—'
const tyre=k=>'<i class="ty" style="color:'+colors[k]+'">'+k[0].toUpperCase()+'</i>'
const bar=(n,color=lime)=>'<div class="bar"><i style="width:'+Math.min(100,n)+'%;background:'+color+'"></i></div>'
let selected=0,state,stamp=-1,W,H,point
$('#credit').textContent=T.credit
function background(){
 W=canvas.clientWidth;H=canvas.clientHeight
 const d=devicePixelRatio
 canvas.width=base.width=W*d;canvas.height=base.height=H*d
 const g=base.getContext('2d');g.scale(d,d);ctx.scale(d,d)
 const scale=Math.min((W-60)/2100,(H-107)/1300)
 point=m=>{const i=Math.round(m/T.step)%T.x.length;return [W/2+(-T.y[i]-960)*scale,H/2+(340-T.x[i])*scale]}
 // Contours interpolated from elevations along the racing line
 g.fillStyle='#111b23';g.fillRect(0,0,W,H)
 const samples=T.height.flatMap((z,i)=>i%16?[]:[[...point(i*T.step),z]])
 const field=(x,y)=>{let sum=0,w=0;for(const [a,b,z] of samples){const k=1/((x-a)**2+(y-b)**2+150)**2;sum+=z*k;w+=k}return sum/w}
 const prev=[]
 for(let y=0;y<H;y+=2){let last;for(let x=0;x<W;x+=2){
 const level=Math.floor(field(x,y)/3)
 g.fillStyle='rgba(113,153,167,.075)'
 if(level!==last||level!==prev[x])g.fillRect(x,y,1.5,1.5)
 prev[x]=last=level
 }}
 g.fillStyle='#33414c';for(let x=12;x<W;x+=23)for(let y=12;y<H;y+=23)g.fillRect(x,y,1,1)
 g.beginPath();for(let i=0;i<T.x.length;i++)g.lineTo(...point(i*T.step));g.closePath()
 g.lineJoin='round'
 for(const [width,color] of [[15,'#080e15'],[11,'#8997a2'],[8,'#35424e']]){g.strokeStyle=color;g.lineWidth=W<450?width*.72:width;g.stroke()}
 g.font='bold '+(W<450?9:11)+'px Arial';g.fillStyle='#b4c1ce';g.textAlign='center'
 for(const [i,dx,dy] of [[0,0,24],[1,-10,-15],[3,-12,-15],[8,-28,20],[11,16,27],[13,-16,23]]){
 let [x,y]=point(T.corners[i].at);g.fillText(T.corners[i].name,x+dx,y+dy)}
 const [x,y]=point(0);for(let i=0;i<4;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'white':'black';g.fillRect(x+j*4,y-8+i*4,4,4)}
 if(state)draw(state)
}
function draw(s){
 ctx.drawImage(base,0,0,W,H)
 const cars=s.cars.filter(c=>c.status!=='out'||c.id===selected).reverse().sort((a,b)=>(a.id===selected)-(b.id===selected))
 const markers=[]
 // Keep the followed car on the racing line and connect displaced numbers to their positions.
 for(const c of cars.reverse()){
 const [u,v]=point(c.at),active=c.id===selected,r=active?13:W<450?6:9
 let x=u,y=v
 for(let n=0;n<250;n++){
 if(!markers.some(m=>Math.hypot(m.x-x,m.y-y)<m.r+r+2)&&x>r&&x<W-r&&y>35+r&&y<H-27-r)break
 const radius=(r+1)*Math.sqrt(n+1)
 x=u+Math.cos(n*2.4)*radius;y=v+Math.sin(n*2.4)*radius
 }
 if(active){x=u;y=v}
 markers.push({x,y,r,c,active})
 if(x!==u){ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(x,y);ctx.strokeStyle='#9caeb999';ctx.lineWidth=1;ctx.stroke()}
 }
 for(const {x,y,r,c,active} of markers.reverse()){
 if(active){ctx.beginPath();ctx.arc(x,y,r+5,0,7);ctx.lineWidth=2;ctx.strokeStyle=lime;ctx.stroke()}
 ctx.fillStyle=active?lime:colors[c.class];ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='#0b1016';ctx.lineWidth=1.6;ctx.stroke()
 ctx.fillStyle='#080d11';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+(active?13:r)+'px Arial';ctx.fillText(c.number,x,y+.5)
 }
}
new ResizeObserver(background).observe(canvas)
const choose=$('#choose')
choose.innerHTML=F.race.cars.map(c=>'<option value="'+c.id+'">#'+c.number+'  '+c.name+' · '+c.class.toUpperCase()+'</option>').join('')
function follow(id){selected=+id;choose.value=id;stamp=-1;render(state)}
choose.onchange=()=>follow(choose.value)
const order=$('#order')
order.innerHTML='<h2>Class standings <small class="push">Gap to leader</small></h2><div class="entry">'+['P','#','Car','Gap','Ty','Pit'].map(t=>'<small>'+t+'</small>').join('')+'</div>'
const rows=[]
for(const k of ['hypercar','gt3']){
 order.insertAdjacentHTML('beforeend','<div class="classes" style="--color:'+colors[k]+'">'+k.toUpperCase()+'</div>')
 for(const car of F.race.cars.filter(c=>c.class===k)){
 const row=document.createElement('button');row.className='entry';row.onclick=()=>follow(row.dataset.id);rows.push(row);order.append(row)
 }}
function update(s,c){
 $('#remain').textContent=clock(Math.ceil(s.left))
 $('#flag').textContent={green:'● Green flag',safety:'◆ Safety car',chequered:'⚑ Chequered'}[s.flag]
 $('#flag').style.color={green:'#5ee6a5',safety:'#ffcc59',chequered:'#fff'}[s.flag]
 $('#focus').textContent='#'+c.number+' '+c.name
 const next=T.corners.find(a=>a.at>c.at)||T.corners[0]
 $('#locationText').textContent='Lap '+c.lap+'  ·  '+(c.status==='racing'?'Next  '+next.name:c.status.toUpperCase())
 const sorted=[...s.cars].sort((a,b)=>a.class===b.class?0:a.class==='hypercar'?-1:1)
 sorted.forEach((v,i)=>{
 const row=rows[i];row.dataset.id=v.id;row.classList.toggle('active',c.id===v.id)
 let gap=v.status==='out'?'OUT':v.status==='pit'?'PIT':v.classPosition===1?'Leader':'+'+v.gapClassLeader.toFixed(1)
 const html=[v.classPosition,v.number,'<b>'+v.name+'</b>',gap,tyre(v.tyre.kind),v.stops].map(t=>'<span>'+t+'</span>').join('')
 if(row.content!==html){row.innerHTML=html;row.content=html}
 })
 const t=c.tyre,max=Math.max(...t.wear),a=c.controls,w=s.weather
 const metric=(label,value)=>'<div><small>'+label+'</small><b>'+value+'</b></div>'
 const stat=(l,r)=>'<div class="stat"><span>'+l+'</span><b>'+r+'</b></div>'
 const ahead=sorted.find(v=>v.class===c.class&&v.classPosition===c.classPosition-1)
 const behind=sorted.find(v=>v.class===c.class&&v.classPosition===c.classPosition+1)
 const advice=c.status==='finished'?'Finished · P'+c.classPosition:c.status==='out'?'Retired':c.status==='pit'?'In the pits':s.flag==='safety'?'No passing · Reduced pit loss':Math.min(...w.wet)>0&&t.kind!=='wet'?'Slicks on standing water':max>=72?'Grip falling · Wear above 72%':c.fuelLaps!=null&&c.fuelLaps<2?'Low fuel · Check pit entry':a.lift?'Lift '+a.lift+' m before braking':'Engine request '+a.engine+'%'
 $('aside').innerHTML=`
 <div class="identity"><span class="number">${c.number}</span><div><strong>${c.name}</strong><div class="cap" style="margin-top:4px">${c.class} · Lap ${c.lap}</div></div><small class="push">#${c.position} overall</small></div>
 <div class="metrics">${metric('Class pos.','P'+c.classPosition)}${metric('Ahead',ahead?'+'+c.gapClassAhead.toFixed(1)+'s':'—')}${metric('Behind',behind?'−'+behind.gapClassAhead.toFixed(1)+'s':'—')}</div>
 <div class="radio"><small>▥ &nbsp; Strategy radio &nbsp; ${c.says?clock(c.saidAt):''}</small>${c.says||'Awaiting first call'}<div class="note">${advice}</div></div>
 <div><div class="row"><span class="speed">${Math.round(c.speed)}</span><small>km/h</small><span class="push cap" style="color:${c.pedal==='brake'?'#ff8572':lime}">${c.status==='racing'?c.pedal:c.status}</span></div>
 ${stat('Attack '+a.attack+'%','Defend '+a.defend+'%')}
 ${stat('Last lap',lap(c.lastLap))}${stat('Best lap',lap(c.bestLap))}</div>
 <div><div class="row"><small>Fuel</small><b class="push">${c.fuel.toFixed(1)} L</b></div>${bar(c.fuel/1.1)}
 ${stat(c.fuelPerLap?c.fuelPerLap.toFixed(2)+' L / lap':'Est. range',c.fuelLaps==null?'—':'~ '+c.fuelLaps.toFixed(1)+' laps left')}</div>
 <div><div class="row">${tyre(t.kind)}<b style="text-transform:capitalize">${t.kind}</b><small class="push">${t.laps} laps · Wear</small></div>
 <div class="metrics" style="gap:6px;margin-top:12px">${t.wear.map((n,i)=>'<div class="wheel"><small>'+['FL','FR','RL','RR'][i]+'</small><b style="color:'+(n>=72?'#ff926b':'white')+'">'+Math.round(n)+'%</b><span class="muted">'+Math.round(t.temp[i])+'°</span></div>').join('')}</div>
 ${stat('Target '+({medium:91,soft:84,hard:98,wet:62}[t.kind])+'°C','Grip drops at ~72%')}</div>
 <div>${stat('Engine '+Math.round(c.engineTemp)+'°C',Math.round(c.engineHealth)+'% health')}${stat('Body / floor damage',c.damage+'% / '+c.floor+'%')}${stat('Pit stops '+c.stops,c.penalty?c.penalty+'s penalty':c.warnings+' track warnings')}</div>`
 $('#weather').innerHTML=`<h2>Track conditions <span class="push muted">Air ${w.air}° &nbsp; Track ${w.track}°</span></h2>
 <div class="weather"><div><div class="row muted"><span>Sector</span><span>mm/h</span><span>Water</span></div>${w.rain.map((n,i)=>'<div class="row"><b>S'+(i+1)+'</b><span>'+n.toFixed(1)+'</span><b style="color:'+ (w.wet[i]?'#61caff':'#bbc7d4')+'">'+w.wet[i]+'%</b></div>').join('')}</div>
 <div><small>Rain chance</small><div class="forecast">${w.forecast.slice(0,6).map(f=>'<div><i style="background:linear-gradient(to top,#61caff '+f.chance+'%,#29343f '+f.chance+'%)"></i>'+f.chance+'%<div class="muted">+'+f.minutes+'m</div></div>').join('')}</div></div></div>`
 const events=s.events.filter(e=>e.type!=='say').slice(-4).reverse()
 $('#log').innerHTML='<h2>Race control</h2>'+events.map(e=>'<div class="event"><span class="mono muted">'+clock(e.time)+'</span><b style="color:'+(e.car===selected?lime:'#c6d1de')+'">'+(e.car==null?'⚑':'#'+F.race.cars[e.car].number)+'</b>'+e.text+'</div>').join('')+(!events.length?'<div class="muted">Green flag · Both classes racing</div>':'')
}
function render(s){
 state=s;if(W)draw(s)
 if(stamp===Math.floor(s.time*5)&&F.playing)return
 stamp=Math.floor(s.time*5);update(s,s.cars.find(c=>c.id===selected))
 range.value=s.time;$('#elapsed').textContent=clock(s.time);sync()
}
function sync(){ $('#play').textContent=F.playing?'Ⅱ':'▶';$('#play').ariaLabel=F.playing?'Pause':'Play';$('#rate').value=F.speed+'×'}
range.max=F.duration;$('#total').textContent=clock(F.duration)
range.oninput=()=>F.seek(+range.value)
$('#rate').onchange=e=>F.setSpeed(parseInt(e.target.value))
$('#play').onclick=()=>{if(F.playing)F.pause();else{if(F.time>=F.duration)F.seek(0);F.play()}sync()}
F.onFrame(render)
