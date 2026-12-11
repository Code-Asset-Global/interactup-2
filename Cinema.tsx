import {useEffect,useRef} from 'react';
import {Bot,Mic,DoorOpen,MessageSquare,Instagram,Linkedin,MessageCircle} from 'lucide-react';
import Galaxy from './Galaxy';
import Orb from './Orb';
const go=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
const WA='https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0';
const nav=[['upbot',Bot,'UpBot'],['stage',Mic,'Stage'],['connect',DoorOpen,'Portals'],['ask',MessageSquare,'Ask us']] as const;
const social=[['https://www.instagram.com/interactup/',Instagram,'Instagram'],['https://www.linkedin.com/company/interactup/',Linkedin,'LinkedIn'],[WA,MessageCircle,'WhatsApp']] as const;
export default function Cinema(){
 const root=useRef<HTMLElement>(null),cv=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=root.current!,c=cv.current!,x=c.getContext('2d')!,head=document.querySelector('header') as HTMLElement|null;
  if(head&&getComputedStyle(head).position==='sticky')el.style.marginTop=-head.offsetHeight+'px';
  const io=new IntersectionObserver(([e])=>{if(head)head.style.visibility=e.intersectionRatio>.35?'hidden':''},{threshold:[0,.35,.36,1]});io.observe(el);
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dots=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.5+.5,s:Math.random()*.0012+.0003}));
  let id=0;
  const draw=()=>{const w=c.width=c.clientWidth,h=c.height=c.clientHeight;
   for(const d of dots){if(!still)d.y=(d.y-d.s+1)%1;x.beginPath();x.arc((d.x+Math.sin(d.y*9)*.02)*w,d.y*h,d.r,0,7);x.fillStyle=`rgba(${170+d.r*28},220,255,.8)`;x.shadowBlur=12;x.shadowColor='#8ee9ff';x.fill()}
   if(!still)id=requestAnimationFrame(draw)};draw();
  const move=(e:PointerEvent)=>{if(still)return;el.style.setProperty('--px',String(e.clientX/innerWidth-.5));el.style.setProperty('--py',String(e.clientY/innerHeight-.5))};
  el.addEventListener('pointermove',move);
  return()=>{cancelAnimationFrame(id);io.disconnect();el.removeEventListener('pointermove',move);if(head)head.style.visibility=''};
 },[]);
 return(<section ref={root} className="cine">
  <Galaxy/>
  <Orb/>
  <canvas ref={cv} className="cine-dust"/>
  <nav className="cine-top">{[['stage','FACE THE CROWD'],['connect','YOUR PORTAL'],['upbot','MEET UPBOT']].map(([a,b])=><button key={a} onClick={()=>go(a)}>{b}</button>)}</nav>
  <a className="cine-join" href={WA} target="_blank" rel="noreferrer"><b>✦</b> Join free <i>→</i></a>
  <div className="cine-dock left">{nav.map(([a,I,t])=><button key={a} onClick={()=>go(a)}><span><I size={22}/></span>{t}</button>)}</div>
  <div className="cine-dock right">{social.map(([u,I,t])=><a key={t} href={u} target="_blank" rel="noreferrer" aria-label={t} title={t}><span><I size={22}/></span></a>)}</div>
  <div className="cine-title"><p>A WORLD OF PEOPLE PRESENTS</p><h1>Interact<span>Up</span></h1><p>6,000+ MEMBERS · 45+ CAMPUSES</p><em>A Universe of Possibilities</em></div>
  <button className="cine-scroll" onClick={()=>go('upbot')}>SCROLL<i/></button>
 </section>)}
