import * as T from '/engine/three.module.js'

// The headset gallery is stationary. Controller selection advances exhibits.
export function enable(button,rooms,index,go){
 button.hidden=false
 button.onclick=async()=>{
  let session
  try{
   session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']})
   const renderer=new T.WebGLRenderer({antialias:true})
   renderer.xr.enabled=true
   await renderer.xr.setSession(session)
   const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.05,60)
   scene.background=new T.Color(0x100e16)
   const geometry=new T.PlaneGeometry(4.3,3.1)
   const place=(mesh,r,a,y)=>{
    mesh.position.set(Math.sin(a)*r,y,-Math.cos(a)*r)
    mesh.rotation.y=-a
    scene.add(mesh)
   }
   const screens=rooms.map((room,i)=>{
    const canvas=document.createElement('canvas')
    canvas.width=1536;canvas.height=1108
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#211e26';ctx.fillRect(0,0,1536,1108)
    const texture=new T.CanvasTexture(canvas)
    texture.colorSpace=T.SRGBColorSpace
    const photo=room.querySelector('img')
    photo.decode().then(()=>{ctx.drawImage(photo,0,0,1536,704);texture.needsUpdate=true}).catch(()=>{})
    ctx.fillStyle='#ff5966';ctx.font='bold 34px Arial'
    ctx.fillText('BRIZ SOLUTION    /    0'+(i+1)+'    '+room.querySelector('.eyebrow').textContent.toUpperCase(),60,775)
    ctx.fillStyle='white';ctx.font='46px Arial'
    let line='',y=860
    for(const word of room.querySelector('p').textContent.split(' ')){
     if(ctx.measureText(line+word).width>1400){ctx.fillText(line,60,y);line='';y+=58}
     line+=word+' '
    }
    ctx.fillText(line,60,y)
    ctx.fillStyle='#ff9d9d';ctx.font='30px Arial';ctx.fillText('Select to bring the next exhibit forward',60,1060)
    const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({map:texture}))
    scene.add(mesh)
    return mesh
   })
   const floor=new T.Mesh(new T.CircleGeometry(8,80),new T.MeshBasicMaterial({color:0x242330}))
   floor.rotation.x=-Math.PI/2;scene.add(floor)
   for(const r of [2,5.5]){
    const ring=new T.Mesh(new T.RingGeometry(r,r+.04,100),new T.MeshBasicMaterial({color:0xff1933}))
    ring.rotation.x=-Math.PI/2;ring.position.y=.01;scene.add(ring)
   }
   let current=index()
   function layout(){screens.forEach((mesh,i)=>place(mesh,5.6,(i-current)*Math.PI/4,1.75))}
   layout()
   session.addEventListener('select',()=>{current=(current+1)%8;layout()})
   session.addEventListener('end',()=>{
    renderer.setAnimationLoop(null)
    scene.traverse(m=>{m.material?.map?.dispose();m.material?.dispose();m.geometry?.dispose()})
    renderer.dispose();go(current)
   })
   renderer.setAnimationLoop(()=>renderer.render(scene,cam))
  }catch{
   if(session)await session.end()
   button.textContent='Retry VR'
  }
 }
}
