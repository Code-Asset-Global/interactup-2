import {useEffect,useRef,useState} from 'react';

/* ================== DESCENT: badalon ke beech se neeche ghusna ==================
 * Scroll karte hi screen wahi ruki rehti hai (pinned) aur aap sunset ke badalon me deeper jaate ho.
 * Har level pe 3 options (cards) aate hain. Photos optional: public/cards/<slug>.jpg (nahi hui to emoji dikhega).
 */
type Card={slug:string;i:string;tag:string;t:string;d:string};
const LEVELS:{n:string;h:string;c:Card[]}[]=[
 {n:'LEVEL 1',h:'Find your voice',c:[
  {slug:'core-student',i:'🎤',tag:'Mock Interviews & Contests',t:'Core Student Community',d:'Mock interviews, national speaking competitions and peer learning across every academic stream to build real-world confidence.'},
  {slug:'fluency',i:'🗣️',tag:'Soft & Interpersonal Skills',t:'Fluency & Weekend Sessions',d:'Weekly certified fluency batches, impromptu debates and interpersonal skill circles designed to eliminate stage fear. 100% free.'},
  {slug:'theatre',i:'🎭',tag:'Stage Acting & Expression',t:'Theatre Group',d:'Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.'}]},
 {n:'LEVEL 2',h:'Level up your career',c:[
  {slug:'mind-nutrients',i:'🧠',tag:'Valuations, AI & Strategy',t:'Mind Nutrients',d:'Invite-only peer sessions teaching hard skills like valuations, AI and strategy.'},
  {slug:'linkedin',i:'💼',tag:'Profile & Audience Growth',t:'LinkedIn Personal Branding',d:'Structured profile optimization, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.'},
  {slug:'professionals',i:'🤝',tag:'Networking & Career Moves',t:'InteractUp Professionals',d:'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights.'}]},
 {n:'LEVEL 3',h:'Build real things',c:[
  {slug:'live-projects',i:'📊',tag:'Audits, Research & Corporate',t:'Live Projects',d:'Multi-city industry assignments including stock audits, research and corporate projects.'},
  {slug:'blueprint',i:'🧩',tag:'Build & Test New Ideas',t:'Blueprint Syndicate',d:'Collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.'},
  {slug:'startup',i:'🚀',tag:'Funding Expos & Summits',t:'Start-Up Group',d:'Founder ecosystem connecting early-stage startups with funding expos and summits.'}]},
 {n:'LEVEL 4',h:'Find your people',c:[
  {slug:'inspiretalk',i:'🌟',tag:'Leaders & Founders',t:'InspireTalk (Leadership)',d:'Exclusive speaker sessions where industry leaders and founders share their journeys.'},
  {slug:'connect-circle',i:'☕',tag:'Friendships & Wellbeing',t:'Connect Circle',d:'Warm, supportive peer circles where strangers become friends.'},
  {slug:'social',i:'🌱',tag:'Schools & Community Care',t:'InteractUp Social',d:'Grassroots social welfare drives across schools and communities.'}]}];

// deterministic badal (random nahi, taaki har render pe same rahe)
const CLOUDS=Array.from({length:16},(_,k)=>({x:(k*37+11)%100,y:(k*53+7)%92,w:34+(k*17)%40,s:.6+(k%5)*.35,u:-(260+(k*71)%700),o:.55+(k%4)*.12}));
const ISLANDS=[{x:12,y:16,w:26,u:-420,s:.5},{x:70,y:10,w:34,u:-620,s:.8},{x:46,y:30,w:18,u:-300,s:.35},{x:86,y:36,w:16,u:-520,s:.6}];

const Island=()=>(<svg viewBox="0 0 200 150" aria-hidden="true"><path d="M8 46Q100 22 192 46L172 66Q150 108 100 146Q50 108 28 66Z" fill="#150c1c"/><path d="M8 46Q100 22 192 46" fill="none" stroke="#ffb066" strokeWidth="2.5" opacity=".9"/><path d="M84 40l16-24 16 24zM90 40v-9h20v9zM96 18l4-12 4 12z" fill="#150c1c"/><path d="M40 44q8-18 16 0M148 42q8-16 16 0" fill="#1d1226" stroke="#ff9a52" strokeWidth="1.5" opacity=".8"/></svg>);

export default function Descent(){
 const sec=useRef<HTMLElement>(null),[lv,setLv]=useState(0);
 useEffect(()=>{
  const el=sec.current!;let raf=0,cur=-1;
  const upd=()=>{raf=0;const r=el.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight),p=Math.min(1,Math.max(0,-r.top/span));
   el.style.setProperty('--p',p.toFixed(4));const k=Math.min(LEVELS.length-1,Math.floor(p*LEVELS.length));if(k!==cur){cur=k;setLv(k)}};
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};
  upd();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',on);removeEventListener('resize',on)};
 },[]);
 const jump=(k:number)=>{const el=sec.current!,span=el.offsetHeight-innerHeight;scrollTo({top:el.offsetTop+span*((k+.5)/LEVELS.length),behavior:'smooth'})};
 const L=LEVELS[lv];
 return(<section ref={sec} id="descent" className="dv" aria-label="Dive into InteractUp communities">
  <div className="dv-pin">
   <div className="dv-sky"/><div className="dv-sun"/>
   {ISLANDS.map((s,k)=><div key={k} className="dv-isle" style={{left:s.x+'%',top:s.y+'%',width:s.w+'vw',['--u' as any]:s.u+'px',['--s' as any]:s.s}}><Island/></div>)}
   {CLOUDS.map((c,k)=><div key={k} className="dv-cloud" style={{left:c.x+'%',top:c.y+'%',width:c.w+'vw',opacity:c.o,['--u' as any]:c.u+'px',['--s' as any]:c.s}}/>)}
   <div className="dv-shade"/>
   <div className="dv-ui">
    <p className="dv-alt">{L.n} · DIVING DEEPER ↓</p>
    <h2 key={'h'+lv} className="dv-h">{L.h}</h2>
    <div key={lv} className="dv-grid">{L.c.map((c,j)=><article key={c.slug} className="dv-card" style={{animationDelay:j*.14+'s'}}>
     <div className="dv-ph"><span>{c.i}</span><img src={`./cards/${c.slug}.jpg`} alt="" onError={e=>{e.currentTarget.style.display='none'}}/><em>{c.tag}</em></div>
     <h3>{c.t}</h3><p>{c.d}</p></article>)}</div>
    <div className="dv-dots">{LEVELS.map((x,k)=><button key={x.n} aria-label={x.h} aria-current={k===lv} onClick={()=>jump(k)} className={k===lv?'on':''}/>)}</div>
   </div>
  </div>
 </section>)}
