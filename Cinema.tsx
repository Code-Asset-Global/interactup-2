import {useEffect,useRef} from 'react';
import {Bot,Mic,DoorOpen,MessageSquare,Instagram,Linkedin,MessageCircle} from 'lucide-react';
import Galaxy from './Galaxy';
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
  <svg className="cine-hero star" viewBox="0 0 400 520" aria-hidden="true">
   <defs>
    <linearGradient id="galaxy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#07061a"/><stop offset=".45" stopColor="#273b8f"/><stop offset=".65" stopColor="#b45bb0"/><stop offset="1" stopColor="#100a24"/></linearGradient>
    <clipPath id="athlete"><ellipse cx="200" cy="96" rx="31" ry="38"/><path d="M184 126H216L220 148Q252 150 278 164Q298 150 314 160L322 112Q306 100 312 80Q330 66 346 82Q356 98 344 114L346 168Q340 206 304 204Q282 214 260 208Q246 240 236 286L242 316Q262 350 254 392L262 480L278 494H232L220 400L200 334L180 400L168 494H122L138 480L146 392Q138 350 158 316L164 286Q154 240 140 208Q118 214 96 204Q60 206 54 168L56 114Q44 98 54 82Q70 66 88 80Q94 100 78 112L86 160Q102 150 122 164Q148 150 180 148Z"/></clipPath>
   </defs>
   <ellipse cx="200" cy="496" rx="140" ry="20" fill="#0b0720" stroke="#8ee9ff" strokeWidth="3"/>
   {['-18','22'].map((r,i)=><ellipse key={r} className="orbit" cx="200" cy="270" rx="178" ry="52" transform={`rotate(${r} 200 270)`} fill="none" stroke={i?'#ffc27a':'#8ee9ff'} strokeWidth="2.5" strokeDasharray="90 40 8 40"/>)}
   <g clipPath="url(#athlete)"><rect width="400" height="520" fill="url(#galaxy)"/>
    {Array.from({length:110},(_,i)=><circle key={i} className={i%7?'':'cine-orb'} cx={(i*97)%400} cy={(i*61+i*i)%520} r={i%9?1.3:2.8} fill="#fff"/>)}</g>
  </svg>
  <canvas ref={cv} className="cine-dust"/>
  <nav className="cine-top">{[['stage','FACE THE CROWD'],['connect','YOUR PORTAL'],['upbot','MEET UPBOT']].map(([a,b])=><button key={a} onClick={()=>go(a)}>{b}</button>)}</nav>
  <a className="cine-join" href={WA} target="_blank" rel="noreferrer"><b>✦</b> Join free <i>→</i></a>
  <div className="cine-dock left">{nav.map(([a,I,t])=><button key={a} onClick={()=>go(a)}><span><I size={22}/></span>{t}</button>)}</div>
  <div className="cine-dock right">{social.map(([u,I,t])=><a key={t} href={u} target="_blank" rel="noreferrer" aria-label={t} title={t}><span><I size={22}/></span></a>)}</div>
  <div className="cine-title"><p>A WORLD OF PEOPLE PRESENTS</p><h1>Interact<span>Up</span></h1><p>6,000+ MEMBERS · 45+ CAMPUSES</p><em>A Universe of Possibilities</em></div>
  <button className="cine-scroll" onClick={()=>go('upbot')}>SCROLL<i/></button>
 </section>)}
