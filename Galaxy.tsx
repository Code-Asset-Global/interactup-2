import {useEffect,useRef} from 'react';
import * as T from 'three';
export default function Galaxy(){
 const box=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=box.current!;let r:T.WebGLRenderer;
  try{r=new T.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'})}catch{return}
  let ratio=Math.min(devicePixelRatio,1.25); // pehle 2 tha: 4x pixels, yahi lag ki badi wajah thi
  r.setPixelRatio(ratio);el.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,200);
  const dot=document.createElement('canvas');dot.width=dot.height=64;
  const x=dot.getContext('2d')!,g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffcc');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);
  const map=new T.CanvasTexture(dot);
  const cloud=(n:number,size:number,opacity:number,make:(i:number)=>[number,number,number,string|T.Color])=>{
   const p=new Float32Array(n*3),c=new Float32Array(n*3),col=new T.Color();
   for(let i=0;i<n;i++){const [a,b,d,k]=make(i);col.set(k);p.set([a,b,d],i*3);c.set([col.r,col.g,col.b],i*3)}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('color',new T.BufferAttribute(c,3));
   return new T.Points(geo,new T.PointsMaterial({size,map,opacity,vertexColors:true,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending}))};
  const rnd=(s:number)=>Math.pow(Math.random(),3)*(Math.random()<.5?-s:s);
  const mix=(k:number)=>k<.35?new T.Color('#ffd9a0').lerp(new T.Color('#ff4fb8'),k/.35):new T.Color('#ff4fb8').lerp(new T.Color('#3fa9ff'),(k-.35)/.65);
  const arm=(spread:number)=>(i:number):[number,number,number,T.Color]=>{const k=Math.pow(Math.random(),1.4),R=k*13,a=(i%4)*Math.PI/2+R*.5,s=spread*(.3+k);return[Math.cos(a)*R+rnd(s),rnd(s*.45),Math.sin(a)*R+rnd(s),mix(k)]};
  // Same look: bade "haze" points (size 2.4) sabse bhaari the (overdraw), unki ginti 480->300 aur opacity thodi upar
  const galaxy=new T.Group();galaxy.add(cloud(40000,.13,1,arm(1.8)),cloud(300,2.4,.26,arm(1.3)),cloud(1500,.28,.85,()=>[rnd(2.4),rnd(.8),rnd(2.4),'#fff1cf']));
  galaxy.position.y=-3.4;galaxy.matrixAutoUpdate=true;
  const tilt=new T.Group();tilt.rotation.set(.18,0,-.22);tilt.add(galaxy);scene.add(tilt);
  const stars=cloud(5000,.22,.9,()=>[(Math.random()-.5)*90,(Math.random()-.5)*60,(Math.random()-.5)*90,Math.random()<.2?'#9fd8ff':'#ffffff']);scene.add(stars);
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mx=0,my=0,id=0,on=true,t=0,last=performance.now(),acc=0,frames=0,w=1,h=1;
  const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',move,{passive:true});
  const size=()=>{w=el.clientWidth;h=el.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
  const io=new IntersectionObserver(([e])=>{on=e.isIntersecting;last=performance.now()});io.observe(el);
  const loop=(now:number)=>{
   if(!still)id=requestAnimationFrame(loop);
   const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!on||document.hidden)return; // screen se bahar ya tab chhupa ho to GPU kaam band
   t+=dt;
   // auto quality: FPS kam ho to resolution dheere dheere ghatao
   acc+=dt;frames++;
   if(acc>1){const fps=frames/acc;acc=0;frames=0;if(fps<45&&ratio>.6){ratio=Math.max(.6,ratio-.2);r.setPixelRatio(ratio);r.setSize(w,h)}}
   const warp=still?0:Math.pow(Math.max(0,1-t/4),3),far=cam.aspect<1?17:11;
   cam.position.set(mx*4,5-my*3+warp*10,far+warp*35);cam.lookAt(0,cam.aspect<1?0:2.6,0);
   galaxy.rotation.y=-t*.08*1.0;stars.rotation.y=t*.012;r.render(scene,cam)};
  id=requestAnimationFrame(loop);
  return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener('pointermove',move);removeEventListener('resize',size);
   scene.traverse(o=>{const m=o as T.Points;if(m.geometry){m.geometry.dispose();(m.material as T.Material).dispose()}});map.dispose();r.dispose();r.domElement.remove()};
 },[]);
 return <div ref={box} className="cine-galaxy" aria-hidden="true"/>;
}
