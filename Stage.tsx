import {useEffect,useRef,useState} from 'react';
const topics=['Should attendance be optional in college?','Sell me your hometown.','One failure that taught you something.','AI will be your teammate. Agree?','If you ran InteractUp for a day…'];
const faces=Array.from({length:48},(_,i)=>i);
export default function Stage(){
 const [left,setLeft]=useState(0),[topic,setTopic]=useState(topics[0]),[mood,setMood]=useState(0),[res,setRes]=useState<null|{talk:number,gap:number}>(null),[note,setNote]=useState('');
 const held=useRef(false),stop=useRef<()=>void>(()=>{}),run=useRef(0);
 useEffect(()=>()=>{run.current++;stop.current()},[]);
 async function start(){
  stop.current();const id=++run.current;setRes(null);setLeft(30);setMood(0);setNote('Getting ready…');
  setTopic(topics[Math.floor(Math.random()*topics.length)]);
  let level=()=>held.current?1:0,close=()=>{};
  try{
   const s=await navigator.mediaDevices.getUserMedia({audio:true});
   if(id!==run.current){s.getTracks().forEach(t=>t.stop());return}
   const c=new AudioContext(),a=c.createAnalyser(),buf=new Uint8Array(a.fftSize);c.createMediaStreamSource(s).connect(a);
   level=()=>{a.getByteTimeDomainData(buf);return held.current||Math.sqrt(buf.reduce((t,v)=>t+(v-128)**2,0)/buf.length)>6?1:0};
   close=()=>{s.getTracks().forEach(t=>t.stop());c.close()};setNote('Mic on. Audio is not recorded or sent anywhere.');
  }catch{setNote('No mic access. Hold the "I am speaking" button while you talk.')}
  if(id!==run.current)return;
  let n=0,talk=0,quiet=0,gap=0,m=0;
  const t=setInterval(()=>{const v=level();n++;talk+=v;quiet=v?0:quiet+1;gap=Math.max(gap,quiet);
   m=Math.max(0,Math.min(48,m+(v?2:quiet>10?-3:0)));setMood(m);setLeft(Math.max(0,30-Math.floor(n/10)));
   if(n>=300){stop.current();setRes({talk:Math.round(talk/3),gap:Math.round(gap/10)})}},100);
  stop.current=()=>{clearInterval(t);close();stop.current=()=>{}};
 }
 const hold=(v:boolean)=>()=>{held.current=v};
 return(<section id="stage" className="px-5 py-20 text-center text-white bg-[radial-gradient(ellipse_at_top,#2a2160,#070a16_65%)]">
  <p className="text-xs tracking-[0.3em] text-cyan-300">FACE THE CROWD</p>
  <h2 className="mt-2 text-3xl sm:text-5xl font-bold">Can you hold a room for 30 seconds?</h2>
  <p className="mt-3 text-slate-300">Keep speaking and the audience lights up. Go silent and you lose them.</p>
  <div className="mx-auto mt-8 grid max-w-2xl grid-cols-8 sm:grid-cols-12 gap-2" aria-label={`${mood} of 48 listeners engaged`}>
   {faces.map(i=>{const on=(i*29)%48<mood;return <span key={i} className={`text-2xl transition duration-500 ${on?'scale-110':'opacity-25 grayscale'}`}>{on?'🤩':'😐'}</span>})}
  </div>
  <p className="mt-6 text-xl font-semibold">{topic}</p><p className="text-4xl font-bold text-cyan-300">{left}s</p>
  <div className="mt-4 flex flex-wrap justify-center gap-3">
   <button onClick={start} className="rounded-full bg-cyan-300 px-6 py-3 font-bold text-slate-900">Step on stage</button>
   <button onPointerDown={hold(true)} onPointerUp={hold(false)} onPointerLeave={hold(false)} onPointerCancel={hold(false)} onKeyDown={hold(true)} onKeyUp={hold(false)} onBlur={hold(false)} className="select-none touch-none rounded-full border border-white/30 px-6 py-3">I am speaking (hold)</button>
  </div>
  <p className="mt-3 text-xs text-slate-400" aria-live="polite">{note}</p>
  {res&&<div className="mx-auto mt-5 max-w-md rounded-2xl border border-white/20 p-5"><b>You filled {res.talk}% of the time.</b><p className="text-sm text-slate-300">Longest silence: {res.gap}s. This measures sound, not speech quality.</p><a className="mt-3 inline-block underline text-cyan-300" href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noreferrer">Practise with real people, free →</a></div>}
 </section>)}
