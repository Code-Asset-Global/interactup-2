import {useEffect,useRef,useState} from 'react';

/* ================== DESCENT -> 3D "galaxy carousel" ==================
 * Purana badalon wala pinned scroll hata diya. File ka naam aur export wahi hai, App.tsx me kuch badalna nahi.
 * Cards ek 3D ring me ghoomte hain: swipe/drag, arrows, dots ya keyboard (<- ->) se badlo.
 * Beech wale card ko dabao -> popup, usme "Join this group" WhatsApp community par le jata hai.
 * Photos (optional): public/cards/<slug>.jpg. Na ho to gradient + emoji dikhta hai.
 */
const JOIN='https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0';
type Card={slug:string;i:string;c:string;tag:string;t:string;d:string};
const CARDS:Card[]=[
 {slug:'mind-nutrients',i:'🧠',c:'#8db8e8',tag:'Valuations, AI & Strategy',t:'Mind Nutrients',d:'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.'},
 {slug:'live-projects',i:'📊',c:'#86b89a',tag:'Audits, Research & Corporate',t:'Live Projects',d:'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.'},
 {slug:'inspiretalk',i:'🌟',c:'#f2b441',tag:'Leaders & Founders',t:'InspireTalk (Leadership)',d:'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.'},
 {slug:'theatre',i:'🎭',c:'#FBBF24',tag:'Stage Acting & Expression',t:'Theatre Group',d:'Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.'},
 {slug:'linkedin',i:'💼',c:'#8db8e8',tag:'Profile & Audience Growth',t:'LinkedIn Personal Branding',d:'Structured profile optimization, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.'},
 {slug:'blueprint',i:'🧩',c:'#e08a6d',tag:'Build & Test New Ideas',t:'Blueprint Syndicate',d:'Collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.'},
 {slug:'startup',i:'🚀',c:'#86b89a',tag:'Funding Expos & Summits',t:'Start-Up Group',d:'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.'},
 {slug:'connect-circle',i:'☕',c:'#FBBF24',tag:'Friendships & Wellbeing',t:'Connect Circle',d:'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.'},
 {slug:'social',i:'🌱',c:'#86b89a',tag:'Schools & Community Care',t:'InteractUp Social',d:'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.'},
 {slug:'delegates',i:'🌍',c:'#8db8e8',tag:'Global Delegates & Summits',t:'Global Delegation',d:'International delegation exposure and summits that connect members with students and leaders from other countries.'},
];
const FORMS:Record<string,string>={
 'mind-nutrients':'https://docs.google.com/forms/d/e/1FAIpQLSdMgxPpXSfm_bcM1-k07zxvt1ebTF9380SFG9hGs9sjRzjGEw/viewform?usp=send_form',
 theatre:'https://docs.google.com/forms/d/e/1FAIpQLSe9yLiKnRTHFHy5QUespX6GtbyLDnZi_8Lr0Tm7bmTjE7iGDA/viewform?usp=send_form',
 linkedin:'https://lnkd.in/dD9iUi76',
 blueprint:'https://docs.google.com/forms/d/e/1FAIpQLSeScSZcuZVs191TnoDtgXVewBNt3OhssblJOaF_JRnWg0Ch0g/viewform?usp=send_form',
 startup:'https://docs.google.com/forms/d/e/1FAIpQLSeScSZcuZVs191TnoDtgXVewBNt3OhssblJOaF_JRnWg0Ch0g/viewform?usp=send_form',
 'connect-circle':'https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform?usp=send_form'};
const joinUrl=(x:Card)=>FORMS[x.slug]||JOIN;
const N=CARDS.length;
const STARS=Array.from({length:50},(_,k)=>({x:(k*37+11)%100,y:(k*53+7)%100,s:1+(k%3),d:(k%7)*.45}));
const CSS=`
@keyframes dsc-twinkle{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes dsc-pop{from{opacity:0;transform:translateY(18px) scale(.94)}to{opacity:1;transform:none}}
@keyframes dsc-ring{to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes dsc-text{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.dsc-slide{transition:transform .75s cubic-bezier(.16,1,.3,1),opacity .6s,filter .6s}
.dsc-modal{animation:dsc-pop .35s cubic-bezier(.16,1,.3,1) both}
.dsc-info{animation:dsc-text .55s cubic-bezier(.16,1,.3,1) both}
@media (prefers-reduced-motion:reduce){.dsc-slide{transition:none!important}.dsc-modal,.dsc-info,.dsc-star,.dsc-orbit{animation:none!important}}
`;

function Pic({x,className}:{x:Card;className:string}){
 const [bad,setBad]=useState(false);
 return(
  <div className={`relative overflow-hidden ${className}`} style={{background:`radial-gradient(circle at 50% 30%,${x.c}aa,#0b1030 78%)`}}>
   <span className="absolute inset-0 grid place-items-center text-7xl drop-shadow-[0_0_24px_rgba(255,255,255,.4)]" aria-hidden="true">{x.i}</span>
   {!bad&&<img src={`./cards/${x.slug}.jpg`} alt="" loading="lazy" draggable={false} onError={()=>setBad(true)} className="absolute inset-0 h-full w-full object-cover"/>}
   <div className="absolute inset-0 bg-gradient-to-t from-[#0c1526] via-[#0c1526]/20 to-transparent"/>
   <span className="absolute bottom-3 left-3 rounded-full border px-3 py-1 text-xs font-semibold text-white backdrop-blur-md" style={{borderColor:x.c+'99',background:'#0c1526b8',boxShadow:`0 0 16px ${x.c}55`}}>{x.tag}</span>
  </div>
 );
}

export default function Descent(){
 const [a,setA]=useState(0),[open,setOpen]=useState<Card|null>(null),[w,setW]=useState(typeof innerWidth==='number'?innerWidth:1200);
 const drag=useRef<number|null>(null),moved=useRef(false),lastWheel=useRef(0),[dx,setDx]=useState(0),cur=CARDS[a];
 const go=(d:number)=>setA(v=>(v+d+N)%N);
 useEffect(()=>{const r=()=>setW(innerWidth);addEventListener('resize',r);return()=>removeEventListener('resize',r)},[]);
 useEffect(()=>{if(!open)return;const k=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(null)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open]);
 const step=w<640?w*.5:w<1024?250:300,cw=w<640?Math.min(w*.7,300):340;
 return(
  <section id="descent" aria-label="InteractUp communities" tabIndex={-1}
   onKeyDown={e=>{if(open)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}}
   className="relative overflow-hidden px-4 py-24 text-white" style={{background:'radial-gradient(ellipse at 15% 0%,#2a3fd055,transparent 45%),radial-gradient(ellipse at 90% 20%,#a72bd044,transparent 45%),#0c1526'}}>
   <style>{CSS}</style>
   {STARS.map((s,k)=><i key={k} aria-hidden="true" className="dsc-star pointer-events-none absolute rounded-full bg-white" style={{left:s.x+'%',top:s.y+'%',width:s.s,height:s.s,animation:`dsc-twinkle ${2.4+s.d}s ease-in-out ${s.d}s infinite`}}/>)}
   {CARDS.map((x,k)=><div key={x.slug} aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-1000" style={{opacity:k===a?1:0,background:`radial-gradient(ellipse at 50% 46%,${x.c}40,transparent 52%)`}}/>)}

   <div className="relative mx-auto max-w-6xl text-center">
    <p className="text-xs tracking-[0.35em] text-sky-300">DIVE DEEPER</p>
    <h2 className="mt-3 text-3xl font-bold sm:text-5xl" style={{fontFamily:'Orbitron,Space Grotesk,sans-serif',textShadow:'0 0 30px #8db8e855'}}>Find your people, <span className="text-[#f2b441]">build real things</span></h2>
    <p className="mx-auto mt-4 max-w-xl text-slate-300">Swipe through the galaxy. Tap the centre card to see what it offers and join.</p>

    {/* 3D ring */}
    <div className="relative mx-auto mt-10 h-[460px] select-none sm:h-[500px]" style={{perspective:'1500px',touchAction:'pan-y'}}
     onPointerDown={e=>{drag.current=e.clientX;moved.current=false}}
     onPointerMove={e=>{if(drag.current===null)return;const d=e.clientX-drag.current;if(Math.abs(d)>8)moved.current=true;if(moved.current)setDx(d)}}
     onPointerUp={e=>{if(drag.current===null)return;const d=e.clientX-drag.current;drag.current=null;setDx(0);if(Math.abs(d)>50)go(d<0?1:-1)}}
     onPointerLeave={()=>{drag.current=null;setDx(0)}}
     onPointerCancel={()=>{drag.current=null;setDx(0)}}
     onClickCapture={e=>{if(moved.current){e.stopPropagation();e.preventDefault();moved.current=false}}}
     onDragStart={e=>e.preventDefault()}
     onWheel={e=>{if(Math.abs(e.deltaX)<25||Math.abs(e.deltaX)<Math.abs(e.deltaY)||Date.now()-lastWheel.current<500)return;lastWheel.current=Date.now();go(e.deltaX>0?1:-1)}}>
     <div aria-hidden="true" className="dsc-orbit pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[78%] rounded-full border border-dashed border-white/10" style={{transform:'translate(-50%,-50%)',animation:'dsc-ring 60s linear infinite'}}/>
     {CARDS.map((x,k)=>{
      let o=(k-a)%N;if(o>N/2)o-=N;if(o<-N/2)o+=N;
      const ab=Math.abs(o),vis=ab<=2,mid=o===0;
      return(
       <button key={x.slug} type="button" tabIndex={mid?0:-1} aria-hidden={!vis} aria-label={mid?`Open ${x.t}`:`Show ${x.t}`}
        onClick={()=>{mid?setOpen(x):setA(k)}}
        className="dsc-slide absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-[28px] border bg-[#0d1330] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/70"
        style={{width:cw,height:cw*1.22,
         transform:`translate(-50%,-50%) translateX(${o*step+dx*.6}px) translateZ(${-ab*170}px) rotateY(${-o*34}deg) scale(${mid?1:.92})`,
         opacity:vis?(mid?1:ab===1?.7:.35):0,filter:mid?'none':'brightness(.65) saturate(.85)',zIndex:20-ab*5,pointerEvents:vis?'auto':'none',cursor:mid?'pointer':'grab',
         transition:dx?'none':undefined,borderColor:mid?x.c:x.c+'44',boxShadow:mid?`0 30px 80px -20px ${x.c}bb, 0 0 50px ${x.c}55`:`0 20px 50px -25px ${x.c}66`}}>
        <Pic x={x} className="h-[62%] w-full"/>
        <div className="flex flex-1 flex-col justify-between p-5">
         <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">{x.t}</h3>
         <span className="text-sm font-bold" style={{color:x.c}}>{mid?'Tap to open →':'Bring to centre'}</span>
        </div>
       </button>);
     })}
     <button type="button" aria-label="Previous" onClick={()=>go(-1)} className="absolute left-0 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-[#0c1526]/80 text-xl backdrop-blur transition hover:scale-110 hover:border-sky-300 sm:left-4">‹</button>
     <button type="button" aria-label="Next" onClick={()=>go(1)} className="absolute right-0 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-[#0c1526]/80 text-xl backdrop-blur transition hover:scale-110 hover:border-sky-300 sm:right-4">›</button>
    </div>

    {/* active info */}
    <div key={cur.slug} className="dsc-info mx-auto mt-6 max-w-2xl" aria-live="polite">
     <p className="font-mono text-xs tracking-widest text-slate-400">{String(a+1).padStart(2,'0')} / {N}</p>
     <p className="mt-2 text-slate-200">{cur.d}</p>
     <div className="mt-5 flex flex-wrap justify-center gap-3">
      <button type="button" onClick={()=>setOpen(cur)} className="rounded-full px-6 py-3 font-bold text-slate-900 transition hover:brightness-110" style={{background:cur.c,boxShadow:`0 0 28px ${cur.c}77`}}>See details</button>
      <a href={joinUrl(cur)} target="_blank" rel="noreferrer" className="rounded-full border px-6 py-3 font-semibold text-white transition hover:bg-white/10" style={{borderColor:cur.c}}>Join this group →</a>
     </div>
    </div>

    {/* quick-jump icons */}
    <div className="mt-8 flex flex-wrap justify-center gap-2">
     {CARDS.map((x,k)=><button key={x.slug} type="button" aria-label={x.t} aria-current={k===a} title={x.t} onClick={()=>setA(k)}
      className="grid h-11 w-11 place-items-center rounded-full border text-xl transition hover:scale-110"
      style={{borderColor:k===a?x.c:'#ffffff26',background:k===a?x.c+'33':'#ffffff0a',boxShadow:k===a?`0 0 20px ${x.c}88`:'none'}}>{x.i}</button>)}
    </div>
   </div>

   {open&&(
    <div className="fixed inset-0 z-[9970] grid place-items-center bg-black/80 p-4 backdrop-blur-md" onClick={()=>setOpen(null)} role="dialog" aria-modal="true" aria-label={open.t}>
     <div className="dsc-modal relative w-full max-w-lg overflow-hidden rounded-3xl border bg-[#0d1330]" style={{borderColor:open.c,boxShadow:`0 0 70px ${open.c}55`}} onClick={e=>e.stopPropagation()}>
      <Pic x={open} className="h-60 w-full"/>
      <button type="button" onClick={()=>setOpen(null)} aria-label="Close" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-black/60 text-lg font-bold text-white">✕</button>
      <div className="p-6 text-left">
       <h3 className="text-2xl font-bold" style={{color:open.c}}>{open.t}</h3>
       <p className="mt-3 leading-relaxed text-slate-200">{open.d}</p>
       <div className="mt-6 flex flex-wrap gap-3">
        <a href={joinUrl(open)} target="_blank" rel="noreferrer" className="rounded-full px-6 py-3 font-bold text-slate-900 transition hover:brightness-110" style={{background:open.c,boxShadow:`0 0 28px ${open.c}77`}}>Join this group →</a>
        <button type="button" onClick={()=>setOpen(null)} className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white">Close</button>
       </div>
      </div>
     </div>
    </div>
   )}
  </section>
 );
}
