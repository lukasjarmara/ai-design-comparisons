import {build} from './model.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
const menu=$('#menu'),links=$('#links')
function toggle(open){
 links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)
 if(!open)$('nav details').open=false
}
menu.onclick=()=>toggle(!links.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('nav')||e.target.closest('a'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const pressed=(buttons,i)=>buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
let choice=[-1,-1]
all('.options').forEach((group,n)=>{
 const buttons=[...group.children]
 buttons.forEach((b,i)=>b.onclick=()=>{
  pressed(buttons,i);choice[n]=i
  const [car,box]=choice
  $('#result').textContent=car===2?'This holder fits only the VW ID. Buzz.':box===2?'Fit unconfirmed. We’ve tested only the Carlinkit Tbox.':car<0?'Select your car to check the pocket.':box<0?'Your Buzz fits. Select your box.':box===1?'Your Buzz fits. You’ll need a separate Carlinkit Tbox.':'Your Buzz and Carlinkit Tbox fit.'
  $('#checkout').hidden=!(car>=0&&car<2&&box>=0&&box<2)
 })
})
const pins=all('#photo button'),notes=all('#notes button')
function select(i){pressed(pins,i);pressed(notes,i)}
pins.forEach((b,i)=>{b.setAttribute('aria-label',notes[i].textContent);b.onclick=notes[i].onclick=()=>select(i)})
select(0)
const canvas=$('canvas'),stage=$('#stage'),fallback=$('#fallback'),labels=$('#labels'),photo=$('#photo'),shadow=$('#shadow')
const views=all('#views button'),description=$('#description')
const copy=[description.textContent,'Diamond openings let warm air escape through the sloping front.','Twin grooves guide the USB-C cable along either side of the holder.','The half-round cut-out gives your finger room to lift the Tbox free.','The engraved black aluminium plate sits against the Tbox to carry heat away.']
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let width,height,model,frame,view=0,turn=0,tilt=0,drag,previous
function refresh(){if(!frame)frame=requestAnimationFrame(render)}
try{model=build(canvas,refresh)}catch(error){console.warn('Using product photos',error)}
if(!model){
 canvas.hidden=true;fallback.style.display='block';$('#hint').hidden=true
}
views.forEach((button,i)=>button.onclick=()=>{
 view=view===i+1?0:i+1;turn=tilt=0;pressed(views,view-1)
 description.textContent=copy[view];refresh()
})
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,turn,tilt];canvas.setPointerCapture(e.pointerId)}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{
 if(!drag)return
 turn=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]+(e.clientY-drag[1])*.012;refresh()
}
canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 turn+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0
 tilt+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;refresh()
}
const clamp=v=>Math.max(0,Math.min(1,v))
function ease(value){const t=clamp(value);return t*t*(3-2*t)}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
function resize(){
 width=document.documentElement.clientWidth;height=$('article').offsetHeight
 model?.resize(width,height);previous=null;refresh()
}
function render(){
 frame=0
 const w=width,h=height,m=w<=740,t=scrollY/h
 stage.style.display=t>=8.39?'none':'block'
 if(t>=8.39)return
 const progress=(start,end)=>reduced.matches?Number(t>(start+end)/2):ease((t-start)/(end-start))
 const split=progress(.18,1.35),join=progress(2,3.04),insert=progress(3.05,3.74),warm=progress(3.8,4.87),install=progress(5.58,6.6),fade=progress(6.63,7.06)
 $('header').style.opacity=1-progress(.16,.64)
 const base=Math.min(w*.443,h*.515),small=Math.min(w*.69,Math.max(125,(h-334)*.365))
 const angles=[[.72,-.53,-.19],[.48,-.17,-.13],[1.04,-.48,.21],[1.28,.2,-.12],[1.32,-.13,.14]][view]
 const target=[m?.5:.677,m?(Math.min(w*.275,h*.17)+77+h-269)/2/h:.48,(m?small:base)*(view?(m?1.09:1.24):1),angles[0]+tilt,angles[1]+turn,angles[2]]
 if(previous&&!drag&&!reduced.matches&&split===0&&target.some((v,i)=>Math.abs(v-previous[i])>.001)){
  previous=mix(previous,target,.16);refresh()
 }else previous=target
 let pose=mix(previous,[m?.397:.64,m?.595:.535,Math.min(w*(m?.49:.284),h*(m?.26:.392)),.46,-.45,-.08],split)
 pose=mix(pose,[m?.5:.27,m?.353:.55,Math.min(w*(m?.58:.35),h*(m?.264:.45)),.82,.52,.13],join)
 pose=mix(pose,[m?.5:.717,m?.365:.53,Math.min(w*(m?.62:.35),h*(m?.29:.48)),.42,-.57,-.16],warm)
 const rect=photo.getBoundingClientRect()
 pose=mix(pose,[(rect.x+rect.width*.437)/w,(rect.y+rect.height*.552)/h,rect.width*.32,-.17,-.14,-.245],install)
 const [x,y,size]=pose
 stage.style.opacity=(1-fade)*(1-progress(7.38,8.35))
 photo.style.opacity=fade
 canvas.style.pointerEvents=t<.35?'auto':'none';canvas.tabIndex=t<.35?0:-1
 labels.style.opacity=split*(1-join)
 shadow.style.cssText='left:'+x*w+'px;top:'+(y*h+size*.7)+'px;width:'+size+'px;opacity:'+(1-split)
 if(model)model.draw(w,h,pose,3.8*split*(1-join),4.6*split*(1-join),3.6*join*(1-insert),warm*(1-install),split>0&&join<1?labels.children:null)
 else{
  const path=warm>.5?'34-_KRZ8801.webp':join>.5?'33-_KRZ8841.webp':split>.5?'9-product.webp':['9-product.webp','34-_KRZ8801.webp','7-box.webp','7-box.webp','8-alSheet.webp'][view]
  if(!fallback.src.endsWith(path))fallback.src='media/'+path
  Object.assign(fallback.style,{left:x*w+'px',top:y*h+'px',width:Math.min(size,h*.42)+'px'})
  labels.style.display='none'
  if(split>.5&&join<.5){
   labels.style.display='block'
   ;[...labels.children].forEach((label,i)=>{
    label.style.left=(x*w+size*.26)+'px';label.style.top=(y*h+(i-1)*size*.3)+'px'
   })
  }
 }
}
addEventListener('resize',resize);addEventListener('scroll',refresh,{passive:true});resize()
