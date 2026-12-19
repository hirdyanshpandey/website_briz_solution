import * as T from '/engine/three.module.js'
export function mount(box){
const wire=box.querySelector('#wire')
const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
const scene=new T.Scene(),cam=new T.OrthographicCamera(-7,7,5.6,-5.6,.1,100)
cam.position.set(-7,7,11);cam.lookAt(0,0,0)
scene.add(new T.HemisphereLight(0xddeeff,0x466a9e,2))
let sun=new T.DirectionalLight(0xfff8ee,3)
sun.position.set(-3,7,2);scene.add(sun)
const jet=new T.Group()
scene.add(jet)
const white=0xe6f1ff,black=0x071d38,blue=0xea1528
function add(g,c,x=0,y=0,z=0){
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,metalness:.22,roughness:.48,side:T.DoubleSide}))
 m.position.set(x,y,z);jet.add(m);return m
}
function tube(profile,color,x=0,y=0,z=0){
 let mesh=add(new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(b,a)),40),color,x,y,z)
 mesh.rotation.z=-Math.PI/2
 return mesh
}
tube([[-5,0],[-4.94,.18],[-4.65,.4],[-4.2,.58],[-3.9,.62],[2.6,.62],[3.5,.49],[4.95,.075],[5,0]],white)
function fin(points,col,vertical=false){
 let s=new T.Shape()
 points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y))
 s.closePath()
 let m=add(new T.ExtrudeGeometry(s,{depth:.06,bevelSize:.027,bevelThickness:.024,bevelSegments:2}),col,0,vertical?0:-.08,0)
 if(!vertical)m.rotation.x=-Math.PI/2
 return m
}
fin([[2.85,.4],[4,1.98],[4.58,1.98],[4.67,.12]],blue,true)
for(let side of [-1,1]){
 const wing=pts=>fin(pts.map(([x,z])=>[x,z*side]),white)
 wing([[-1.25,0],[1.25,5.3],[1.56,5.3],[1.07,1.45],[1.5,0]])
 wing([[3.25,0],[4.5,1.98],[4.85,1.98],[4.47,0]]).position.y=.12
 fin([[1.25,0],[1.55,.55],[1.68,.55],[1.56,0]],blue,true).position.set(0,-.08,side*5.3)
 let z=1.88*side
 tube([[-.65,.38],[-.63,.45],[-.43,.48],[.37,.435],[.57,.32]],white,-.68,-.47,z)
 tube([[-.6,0],[-.59,.4],[.53,.32],[.54,0]],black,-.68,-.47,z)
 add(new T.BoxGeometry(.8,.25,.1),white,-.28,-.15,z)
 for(let i=0;i<31;i++)add(new T.BoxGeometry(.1,.135,.02),black,-3.49+i*.19,.125,.61*side)
 let cockpit=add(new T.SphereGeometry(1,16,10),black,-4.42,.26,.29*side)
 cockpit.scale.set(.39,.145,.19)
}
let marker=add(new T.SphereGeometry(.145),0xff2945)
marker.material.emissive.set(0xf10928)
marker.material.depthTest=false;marker.renderOrder=10
box.querySelector('img').hidden=true
box.insertBefore(renderer.domElement,wire)
let index=0,angle=0,frame=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function draw(){
 frame=0
 const rect=box.getBoundingClientRect()
 if(rect.top>innerHeight||rect.bottom<0)return
 let target=[-.25,.46,1.58][index]+(reduced?0:(rect.top+rect.height/2-innerHeight/2)/innerHeight*1.4)
 angle=reduced?target:angle+(target-angle)*.12
 jet.rotation.y=angle
 marker.position.set(...[[-4.42,.42,.28],[-1.31,-.4,1.88],[1,.56,.2]][index])
 renderer.render(scene,cam)
 if(Math.abs(angle-target)>.001)request()
}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
const observer=new ResizeObserver(()=>{renderer.setSize(box.clientWidth*1.5,box.clientHeight*1.5,false);request()});observer.observe(box)
const parent=box.closest('#inside')||window
parent.addEventListener('scroll',request,{passive:true})
document.querySelectorAll('.zone').forEach((z,i)=>z.addEventListener('click',()=>{index=i;request()}))
wire.onclick=()=>{for(let m of jet.children)if(m!==marker)m.material.wireframe=!m.material.wireframe;wire.textContent=jet.children[0].material.wireframe?'Solid view':'Wireframe';request()}

box.dispose=()=>{
 observer.disconnect()
 parent.removeEventListener('scroll',request)
 cancelAnimationFrame(frame)
 jet.traverse(m=>{m.geometry?.dispose();m.material?.dispose()})
 renderer.dispose()
}
}
