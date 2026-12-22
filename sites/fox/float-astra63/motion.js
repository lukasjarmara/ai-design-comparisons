const stage=document.querySelector('#stage'),canvas=document.querySelector('canvas'),toggle=document.querySelector('button')
const sections=[...document.querySelectorAll('section')]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let renderer,adapter,scene,camera,drag,angle=0,assembled=false,spread=1,last=0,frame
const clamp=n=>Math.min(1,Math.max(0,n))
const mix=(a,b,t)=>a+(b-a)*t
function request(){if(!frame)frame=requestAnimationFrame(draw)}
function draw(time){
 frame=0
 const mobile=getComputedStyle(document.querySelector('nav')).display==='none'
 const [hero,parts,fit,order]=sections.map(s=>s.getBoundingClientRect())
 const progress=clamp(-hero.top/hero.height),second=clamp(-parts.top/parts.height)
 const smooth=t=>reduced.matches?Math.round(t):t*t*(3-2*t)
 const u=smooth(progress),v=smooth(second)
 const pose=(a,b,c)=>mix(mix(a,b,u),c,v)
 const w=innerWidth,h=innerHeight
 let size=Math.min(w*.55,h*.94),x=w*pose(.71,.285,.715),y=Math.min(hero.height/2,h*.5)+Math.min(0,fit.top)
 if(mobile){
   const points=sections.slice(0,3).map((s,i)=>{
     const bottom=s.querySelector('.copy').getBoundingClientRect().bottom
     const room=s.getBoundingClientRect().bottom-bottom-(i?12:60)
     return [bottom+room*.48,Math.min(w*1.12,room*1.13)]
   })
   const i=progress<1?0:1,t=smooth(clamp(((i?second:progress)-.18)/.64))
   x=w/2;y=mix(points[i][0],points[i+1][0],t);size=mix(points[i][1],points[i+1][1],t)
   stage.style.opacity=1-Math.sin(t*Math.PI)**4
 }else stage.style.opacity=1
 stage.style.left=x+'px';stage.style.top=y+'px';stage.style.width=size+'px'
 stage.querySelector('.hint').style.opacity=clamp(1-progress*5)
 if(!renderer||order.top<0)return
 const dt=Math.min(.06,(time-last)/1000);last=time
 const target=assembled?0:1
 spread=reduced.matches?target:mix(spread,target,1-Math.exp(-dt*8))
 const amount=smooth(clamp(progress*1.35))*(1-smooth(clamp(second*1.8)))*spread
 const slide=reduced.matches?0:Math.sin(Math.PI*clamp((second-.60)/.40))*.72
 adapter.setExplode(amount)
 adapter.setSlide(slide)
 const root=adapter.root
 root.rotation.set(pose(.82,.36,.95),pose(2.53,3.8,5.75)+angle,pose(-.12,0,.08),'XYZ')
 root.position.set(15*slide,5-37*amount+26*slide,0)
 const scale=pose(.94,.82,.92)-slide*.24
 root.scale.setScalar(scale)
 renderer.render(scene,camera)
 if(Math.abs(spread-target)>.001)request()
}
addEventListener('scroll',request,{passive:true})
addEventListener('resize',request)
document.fonts.ready.then(request)
toggle.onclick=()=>{assembled=!assembled;toggle.textContent=assembled?'Separate parts':'Show assembled';request()}
canvas.onkeydown=e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();angle+=e.key==="ArrowLeft"?-.25:.25;request()}}
canvas.onpointerdown=e=>{drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){angle=drag[1]+(e.clientX-drag[0])*.012;request()}}
canvas.onlostpointercapture=()=>drag=null
function fallback(){renderer=null;document.body.classList.remove('live');request()}
canvas.addEventListener('webglcontextlost',fallback)
try{
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(gl){
 renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const pixels=Math.min(1450,Math.round(Math.max(innerWidth*.65,Math.min(innerWidth,850))*Math.max(1.3,devicePixelRatio)))
 renderer.setSize(pixels,pixels,false)
 renderer.toneMapping=THREE.NeutralToneMapping
 renderer.toneMappingExposure=1.2
 scene=new THREE.Scene()
 scene.environment=FoxAdapter.createStudioEnvironment(renderer)
 scene.environmentIntensity=.95
 const light=new THREE.DirectionalLight(0xfffaf1,2.6)
 light.position.set(-150,220,260);scene.add(light)
 camera=new THREE.PerspectiveCamera(26,1,1,1200);camera.position.z=455
 adapter=FoxAdapter.create()
 scene.add(adapter.root)
 adapter.ready.then(()=>{document.body.classList.add('live');request()}).catch(fallback)
 }
}catch(error){console.warn(error);fallback()}
request()
