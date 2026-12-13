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
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on=true,id=0,w=0,h=0,raf=0,px=0,py=0;
  const io=new IntersectionObserver(([e])=>{on=e.isIntersecting;if(head)head.style.visibility=e.intersectionRatio>.35?'hidden':''},{threshold:[0,.35,.36,1]});io.observe(el);
  // glow dot ek baar banta hai (pehle har frame 90 baar shadowBlur chalta tha = bada lag)
  const sp=document.createElement('canvas');sp.width=sp.height=48;const s=sp.getContext('2d')!;
  s.shadowBlur=12;s.shadowColor='#b9d3f0';s.fillStyle='rgba(200,235,255,.85)';s.beginPath();s.arc(24,24,6,0,7);s.fill();
  const rs=()=>{const d=Math.min(devicePixelRatio,1.5);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};rs();addEventListener('resize',rs);
  const dots=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.5+.5,s:Math.random()*.0012+.0003}));
  const draw=()=>{if(!still)id=requestAnimationFrame(draw);if(!on||document.hidden)return;
   x.clearRect(0,0,w,h);
   for(const d of dots){if(!still)d.y=(d.y-d.s+1)%1;const k=(d.r*2+12)*1.0;x.drawImage(sp,(d.x+Math.sin(d.y*9)*.02)*w-k/2,d.y*h-k/2,k,k)}};
  id=requestAnimationFrame(draw);
  // mouse move par CSS variable ek frame me sirf ek baar (pehle har event par style recalc)
  const flush=()=>{raf=0;el.style.setProperty('--px',String(px));el.style.setProperty('--py',String(py))};
  const move=(e:PointerEvent)=>{if(still)return;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;if(!raf)raf=requestAnimationFrame(flush)};
  el.addEventListener('pointermove',move,{passive:true});
  return()=>{cancelAnimationFrame(id);cancelAnimationFrame(raf);io.disconnect();removeEventListener('resize',rs);el.removeEventListener('pointermove',move);if(head)head.style.visibility=''};
 },[]);
 return(<section ref={root} className="cine">
  <Galaxy/>
  <Orb/>
  <canvas ref={cv} className="cine-dust"/>
  <nav className="cine-top">{[['stage','FACE THE CROWD'],['connect','YOUR PORTAL'],['upbot','MEET UPBOT']].map(([a,b])=><button key={a} onClick={()=>go(a)}>{b}</button>)}</nav>
  <a className="cine-join" href={WA} target="_blank" rel="noreferrer"><b>✦</b> Join free <i>→</i></a>
  <div className="cine-dock left">{nav.map(([a,I,t])=><button key={a} onClick={()=>go(a)}><span><I size={22}/></span>{t}</button>)}</div>
  <div className="cine-dock right">{social.map(([u,I,t])=><a key={t} href={u} target="_blank" rel="noreferrer" aria-label={t} title={t}><span><I size={22}/></span></a>)}</div>
  <div className="cine-title"><p>ACCELERATING POTENTIAL</p><h1>Interact<span>Up</span></h1><p>6,000+ MEMBERS · 45+ CAMPUSES</p><em>A World of People. A Universe of Possibilities.</em><p>100% FREE PUBLIC SPEAKING AND LEADERSHIP COMMUNITY</p></div>
  <button className="cine-scroll" onClick={()=>go('upbot')}>SCROLL<i/></button>
 </section>)}
