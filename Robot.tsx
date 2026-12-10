import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
const lines=['Hi, I am UpBot! Move your cursor and I will watch you.','Stage fear? Try 30 seconds with the crowd.','Colleges can open a campus chapter.','Companies can bring us a live project.','Founders: share your pitch with the community.'];
const go=[['Face the crowd','stage'],['Choose your door','connect']];
export default function Robot(){
 const box=useRef<HTMLDivElement>(null),wave=useRef(0),[i,setI]=useState(0);
 const talk=()=>{setI(v=>(v+1)%lines.length);wave.current=90};
 useEffect(()=>{
  const el=box.current!;let r:T.WebGLRenderer;
  try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch{el.textContent='🤖';el.style.fontSize='8rem';el.style.textAlign='center';return}
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.1,100);cam.position.set(0,.2,9);
  const white=new T.MeshStandardMaterial({color:0xe8ecff,metalness:.5,roughness:.25}),dark=new T.MeshStandardMaterial({color:0x10163a,metalness:.8,roughness:.2}),
   cyan=new T.MeshBasicMaterial({color:0x65d9ff}),violet=new T.MeshBasicMaterial({color:0xa78bfa});
  const add=(p:T.Object3D,g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
  const bot=new T.Group(),head=new T.Group();head.position.y=1;bot.add(head);scene.add(bot);
  add(head,new T.SphereGeometry(1,48,48),white).scale.set(1.15,.92,1);
  add(head,new T.SphereGeometry(.86,48,48),dark,0,0,.3).scale.set(1.1,.78,.92);
  const eyes=[-.34,.34].map(x=>add(head,new T.SphereGeometry(.14,24,24),cyan,x,.05,1.09));
  [-1.17,1.17].forEach(x=>add(head,new T.TorusGeometry(.22,.07,16,32),violet,x,0,0).rotation.y=Math.PI/2);
  add(head,new T.CylinderGeometry(.03,.03,.45),white,0,1.08);add(head,new T.SphereGeometry(.12),violet,0,1.36);
  add(bot,new T.SphereGeometry(.8,48,48),white,0,-.7).scale.set(1,1.05,.8);
  add(bot,new T.TorusGeometry(.2,.05,16,32),cyan,0,-.55,.66);
  const arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.9,-.3,0);add(a,new T.CylinderGeometry(.14,.11,.8),white,0,-.4);add(a,new T.SphereGeometry(.18),dark,0,-.88);a.rotation.z=s*.35;bot.add(a);return a});
  const rings=[2.4,2.9].map((s,k)=>{const o=add(scene,new T.TorusGeometry(s,.012,8,128),k?violet:cyan,0,0,-.5);o.rotation.x=1.25;return o});
  const pts=new Float32Array(1800).map(()=>(Math.random()-.5)*22),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pts,3));
  const stars=new T.Points(g,new T.PointsMaterial({color:0x8fb8ff,size:.04}));scene.add(stars);
  scene.add(new T.HemisphereLight(0xffffff,0x302060,1.6));const l=new T.PointLight(0x65d9ff,40);l.position.set(3,2,4);scene.add(l);
  let mx=0,my=0,on=true,id=0,t=0;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1};addEventListener('pointermove',move);
  const size=()=>{const w=el.clientWidth,h=el.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.position.z=w<500?11:9;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
  const io=new IntersectionObserver(([e])=>{on=e.isIntersecting});io.observe(el);
  const loop=()=>{id=requestAnimationFrame(loop);if(!on)return;if(!still)t+=.016;
   bot.position.y=Math.sin(t*1.6)*.15;head.rotation.y+=(mx*.6-head.rotation.y)*.08;head.rotation.x+=(my*.35-head.rotation.x)*.08;
   eyes.forEach(e=>e.scale.y=t%3.5>3.35?.1:1);
   if(wave.current>0){wave.current--;arms[1].rotation.z=2.4+Math.sin(wave.current*.3)*.35}else arms[1].rotation.z+=(.35-arms[1].rotation.z)*.1;
   rings.forEach((o,k)=>o.rotation.z=t*(k?-.3:.4));stars.rotation.y=t*.03;r.render(scene,cam)};loop();
  return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener('pointermove',move);removeEventListener('resize',size);r.dispose();r.domElement.remove()};
 },[]);
 return(<section id="upbot" className="relative overflow-hidden text-white text-center bg-[radial-gradient(ellipse_at_center,#1d2a66,#070a16_70%)] px-4 pt-8 pb-12">
  <h2 className="text-4xl sm:text-6xl font-bold">Meet <span className="text-cyan-300">UpBot</span></h2>
  <p className="mx-auto mt-4 max-w-md rounded-2xl border border-cyan-300/40 bg-white/5 px-4 py-3" aria-live="polite">{lines[i]}</p>
  <div ref={box} onClick={talk} className="mx-auto h-[420px] w-full max-w-4xl cursor-pointer"/>
  <div className="flex flex-wrap justify-center gap-3">
   <button onClick={talk} className="rounded-full bg-cyan-300 px-5 py-3 font-bold text-slate-900">Talk to UpBot</button>
   {go.map(([a,b])=><button key={b} onClick={()=>document.getElementById(b)?.scrollIntoView({behavior:'smooth'})} className="rounded-full border border-white/30 px-5 py-3">{a}</button>)}
  </div></section>)}
