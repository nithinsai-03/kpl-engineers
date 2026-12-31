import {
  Scene, PerspectiveCamera, WebGLRenderer, InstancedMesh, Object3D, MeshStandardMaterial,
  DirectionalLight, HemisphereLight, Color, TextureLoader, SRGBColorSpace, MathUtils
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import timber from '../site/assets/timber.webp'

export function makeLouvres(canvas) {
  const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!context) return fallback(canvas)
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true})
  const scene=new Scene()
  const camera=new PerspectiveCamera(34,1,.1,50)
  camera.position.z=7
  const pivot=new Object3D()
  const slats=new InstancedMesh(new RoundedBoxGeometry(.202,4.75,.115,2,.013),
    new MeshStandardMaterial({color:0xffffff,roughness:.45,metalness:.18}), 21)
  slats.frustumCulled=false
  const key=new DirectionalLight(0xffebd4,3.8)
  key.position.set(-3,5,4)
  const rim=new DirectionalLight(0xffcc85,3.2)
  rim.position.set(3,-1,1)
  scene.add(new HemisphereLight(0xfff6e8,0xa4bddb,2.4),key,rim,slats)
  let position=0
  const map=new TextureLoader().load(timber,()=>draw(position))
  map.colorSpace=SRGBColorSpace
  slats.material.map=map
  const tone=new Color()
  for(let i=0;i<21;i++)slats.setColorAt(i,tone.setHex(i%3===1?0xe9c095:0xfff2db))
  function resize(){
    const pixels=Math.min(1250,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
    renderer.setSize(pixels,pixels,false)
  }
  function draw(t){
    position=t
    for(let i=0;i<21;i++){
      const offset=(i-10)/10
      const turn=MathUtils.smootherstep(t-i*.013,0,.63)
      pivot.position.set(offset*2.08-4.45*turn,0,0)
      pivot.rotation.set(0,-.14-turn*1.25,0)
      pivot.updateMatrix()
      slats.setMatrixAt(i,pivot.matrix)
    }
    slats.instanceMatrix.needsUpdate=true
    renderer.render(scene,camera)
  }
  resize()
  renderer.compileAsync(scene,camera).then(()=>draw(position))
  canvas.addEventListener('webglcontextrestored',()=>draw(position))
  return {resize,draw,dispose(){
    map.dispose()
    slats.geometry.dispose()
    slats.material.dispose()
    slats.dispose()
    renderer.dispose()
  }}
}
function fallback(canvas){
  canvas.hidden=true
  return {resize(){},draw(){}}
}
