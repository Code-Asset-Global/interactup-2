import {useState,PointerEvent} from 'react';
const wa=(m:string)=>`https://wa.me/918383848516?text=${encodeURIComponent(m)}`;
const doors=[
 {n:'Students',i:'🎓',c:'#8db8e8',h:'Speak, lead and build',p:['Impromptu speaking and debates','Live projects and internships pathways','Mock interviews and CV reviews'],a:'Join the free community',u:'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0'},
 {n:'Colleges',i:'🏛️',c:'#f2b441',h:'Launch a campus chapter',p:['Campus competitions','Skill research and live projects','International delegation exposure'],a:'Open a campus chapter',u:wa('Hello InteractUp, our college wants to open a campus chapter.')},
 {n:'Companies',i:'🚀',c:'#86b89a',h:'Put young talent to work',p:['Mystery, stock and fixed asset audits','Market and youth research','Campus activation and competitions'],a:'Discuss a live project',u:wa('Hello InteractUp, our company wants to discuss a live project.')},
 {n:'Founders',i:'💡',c:'#fbbf24',h:'Test your idea with builders',p:['Pitch arenas and startup summits','Co-founder connections','A testing ground for new ideas'],a:'Share your pitch',u:'https://docs.google.com/forms/d/e/1FAIpQLSeScSZcuZVs191TnoDtgXVewBNt3OhssblJOaF_JRnWg0Ch0g/viewform?usp=send_form'}];
const tilt=(e:PointerEvent<HTMLElement>)=>{if(e.pointerType!=='mouse')return;const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.transform=`perspective(700px) rotateY(${(x-.5)*18}deg) rotateX(${(.5-y)*18}deg) scale(1.04)`;el.style.setProperty('--x',x*100+'%');el.style.setProperty('--y',y*100+'%')};
export default function Connect(){
 const [k,setK]=useState(0),d=doors[k];
 return(<section id="connect" className="px-5 py-20 text-white bg-[#0c1526]"><div className="mx-auto max-w-5xl text-center">
  <p className="text-xs tracking-[0.3em] text-sky-300">CHOOSE YOUR PORTAL</p>
  <h2 className="mt-2 text-3xl sm:text-5xl font-bold">Your door into InteractUp</h2>
  <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">{doors.map((x,j)=>
   <button key={x.n} aria-pressed={j===k} onClick={()=>setK(j)} onPointerMove={tilt} onPointerLeave={e=>{e.currentTarget.style.transform=''}}
    className="rounded-3xl border-2 p-6 transition duration-200" style={{borderColor:j===k?x.c:'#ffffff22',boxShadow:j===k?`0 0 35px ${x.c}66`:'none',background:`radial-gradient(circle at var(--x,50%) var(--y,0%),${x.c}44,#10163a 65%)`}}>
    <span className="door-icon block text-5xl" style={{animationDelay:j*.4+'s'}}>{x.i}</span><b className="mt-3 block text-lg">{x.n}</b></button>)}</div>
  <div key={k} className="door-panel mt-8 rounded-3xl border bg-white/5 p-8 text-left" style={{borderColor:d.c}}>
   <h3 className="text-2xl font-bold" style={{color:d.c}}>{d.h}</h3>
   <ul className="mt-4 grid gap-3 sm:grid-cols-3">{d.p.map((t,j)=><li key={t} className="door-item rounded-xl bg-white/10 p-4" style={{animationDelay:j*.12+'s'}}>{t}</li>)}</ul>
   <a href={d.u} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full px-6 py-3 font-bold text-slate-900" style={{background:d.c}}>{d.a} →</a></div>
  <p className="mt-8 text-sm"><a className="underline" href="https://www.linkedin.com/company/interactup/" target="_blank" rel="noreferrer">LinkedIn</a> · <a className="underline" href="https://www.instagram.com/interactup/" target="_blank" rel="noreferrer">Instagram</a></p>
  <p className="mt-4 text-xs text-slate-400">Hackathon concept redesign. Sample opportunities, projects and stories elsewhere on this site are illustrative, not live listings.</p>
 </div></section>)}
