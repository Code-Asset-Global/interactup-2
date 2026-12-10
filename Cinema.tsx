import {useEffect,useRef} from 'react';
const go=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
const WA='https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0';
const nav=[['upbot','🤖','UpBot'],['stage','🎤','Stage'],['connect','🚪','Portals']];
const social=[['https://www.instagram.com/interactup/','IG','Instagram'],['https://www.linkedin.com/company/interactup/','in','LinkedIn'],[WA,'WA','WhatsApp']];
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
   for(const d of dots){if(!still)d.y=(d.y-d.s+1)%1;x.beginPath();x.arc((d.x+Math.sin(d.y*9)*.02)*w,d.y*h,d.r,0,7);x.fillStyle=`rgba(255,${180+d.r*20},110,.75)`;x.shadowBlur=12;x.shadowColor='#ff9d4d';x.fill()}
   if(!still)id=requestAnimationFrame(draw)};draw();
  const move=(e:PointerEvent)=>{if(still)return;el.style.setProperty('--px',String(e.clientX/innerWidth-.5));el.style.setProperty('--py',String(e.clientY/innerHeight-.5))};
  el.addEventListener('pointermove',move);
  return()=>{cancelAnimationFrame(id);io.disconnect();el.removeEventListener('pointermove',move);if(head)head.style.visibility=''};
 },[]);
 return(<section ref={root} className="cine">
  <svg className="cine-bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
   <defs><radialGradient id="sun" cx="72%" cy="42%" r="75%"><stop offset="0" stopColor="#ffe6a8"/><stop offset=".12" stopColor="#ff9a4a"/><stop offset=".4" stopColor="#6b2d6e"/><stop offset="1" stopColor="#080a1f"/></radialGradient></defs>
   <rect width="1600" height="900" fill="url(#sun)"/>
   <path style={{filter:'blur(6px)'}} fill="#3a2057" d="M0 620L170 470L300 560L480 400L690 610L900 520L1100 650L1600 480V900H0Z"/>
   <path style={{filter:'blur(3px)'}} fill="#1c1238" d="M0 560L90 330L170 600L260 500L420 720L760 660L1000 760L1600 700V900H0Z"/>
  </svg>
  <svg className="cine-hero" viewBox="0 0 400 520" aria-hidden="true">
   <path fill="#090713" d="M20 520L70 400L150 372L400 360V520Z"/>
   <defs><linearGradient id="cape" x1="0" x2="1"><stop offset="0" stopColor="#7a2e3d"/><stop offset="1" stopColor="#1b0d22"/></linearGradient></defs>
   <g stroke="#ffb066" strokeWidth="1.5" strokeLinejoin="round">
    <path className="cine-cape" fill="url(#cape)" d="M238 172C290 180 300 250 318 300S372 366 392 356C366 400 322 388 298 366C300 392 282 402 266 398L240 260Z"/>
    <path fill="#241a2e" d="M214 288L200 372L190 380H222L236 312L250 372L248 382H282L268 368L262 288Z"/>
    <path fill="#3a2740" d="M210 172Q236 158 262 172L270 214L258 292Q236 302 212 290L216 218Z"/>
    <path fill="none" stroke="#c9a86a" strokeWidth="5" d="M214 180L258 270M213 268Q236 278 261 268"/>
    <path fill="#3a2740" d="M214 176L186 188L156 150L146 160L180 214L218 204ZM260 176L280 220L272 266L258 262L262 224L250 200Z"/>
    <circle cx="235" cy="134" r="24" fill="#c98a6a"/>
    <path fill="#5a1f1a" d="M209 138C204 104 240 96 260 116C274 134 270 168 292 196C268 196 254 180 252 158L248 130Q230 122 209 138Z"/>
    <path fill="#c9a86a" d="M144 146L156 142L166 168L156 174Z"/>
   </g>
   <circle className="cine-orb" cx="146" cy="136" r="15" fill="#9ff0ff"/>
  </svg>
  <canvas ref={cv} className="cine-dust"/>
  <nav className="cine-top">{[['stage','FACE THE CROWD'],['connect','YOUR PORTAL'],['upbot','MEET UPBOT']].map(([a,b])=><button key={a} onClick={()=>go(a)}>{b}</button>)}</nav>
  <a className="cine-join" href={WA} target="_blank" rel="noreferrer">JOIN FREE</a>
  <div className="cine-dock left">{nav.map(([a,i,t])=><button key={a} onClick={()=>go(a)}><span>{i}</span>{t}</button>)}</div>
  <div className="cine-dock right">{social.map(([u,i,t])=><a key={t} href={u} target="_blank" rel="noreferrer" aria-label={t}>{i}</a>)}</div>
  <div className="cine-title"><p>A WORLD OF PEOPLE PRESENTS</p><h1>InteractUp</h1><p>6,000+ MEMBERS · 45+ CAMPUSES</p><em>A Universe of Possibilities</em></div>
  <button className="cine-scroll" onClick={()=>go('upbot')}>SCROLL<i/></button>
 </section>)}
