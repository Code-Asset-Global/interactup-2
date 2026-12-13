import {useEffect,useRef,useState} from 'react';
// Apni photos public folder me moment1.jpg, moment2.jpg, moment3.jpg naam se daalein.
const slides=[
 {i:'🎤',h:'Ready to beat stage fear?',t:'Weekend debates, impromptu games and certified showcases.',c:'#ffc65c'},
 {i:'🗣️',h:'Want to speak with confidence?',t:'Practise in small-group fluency sessions and lose the nerves.',c:'#5fe0d8'},
 {i:'🤝',h:'Looking to make friends?',t:'Meet supportive student builders in friendly circles.',c:'#ff8fc8'}];
export default function Moments(){
 const [k,setK]=useState(0),[hold,setHold]=useState(false),[bad,setBad]=useState<number[]>([]),s=slides[k],start=useRef<number|null>(null);
 useEffect(()=>{if(hold)return;const t=setTimeout(()=>setK((k+1)%slides.length),4000);return()=>clearTimeout(t)},[k,hold]);
 return(<section id="moments" className="px-5 py-20 text-center text-white bg-[radial-gradient(ellipse_at_10%_20%,#1f7f9366,transparent_50%),radial-gradient(ellipse_at_90%_80%,#b5642f55,transparent_50%),linear-gradient(#070818,#070818)]">
  <h2 className="text-4xl sm:text-6xl">Your story starts here</h2>
  <div onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)} onPointerDown={e=>{start.current=e.clientX}} onPointerUp={e=>{if(start.current===null)return;const d=e.clientX-start.current;start.current=null;if(Math.abs(d)>50)setK((k+(d<0?1:-1)+slides.length)%slides.length)}} onDragStart={e=>e.preventDefault()} className="touch-pan-y select-none cursor-grab relative mx-auto mt-10 h-[430px] max-w-3xl overflow-hidden rounded-3xl border-2 transition-colors duration-500" style={{borderColor:s.c,boxShadow:`0 0 45px ${s.c}55`}}>
   <div key={k} className="door-panel absolute inset-0 grid place-items-center pb-28" style={{background:`radial-gradient(circle at 50% 35%,${s.c}66,#10163a 70%)`}}>
    <span className="text-8xl drop-shadow-2xl">{s.i}</span>
    {!bad.includes(k)&&<img src={`./moment${k+1}.jpg`} alt="" onError={()=>setBad(b=>[...b,k])} className="absolute inset-0 h-full w-full object-cover"/>}
   </div>
   <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#070818]/80 p-5 backdrop-blur" aria-live="polite">
    <h3 className="text-xl font-bold sm:text-2xl" style={{color:s.c}}>{s.h}</h3>
    <p className="mt-1 text-sm text-slate-200">{s.t}</p>
    <a href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-full px-5 py-2 text-sm font-bold text-slate-900" style={{background:s.c}}>Join the community →</a>
   </div>
  </div>
  <div className="mt-4 flex justify-center gap-1">{slides.map((x,j)=><button key={x.h} aria-label={x.h} aria-current={j===k} onClick={()=>setK(j)} className="p-2"><span className="block h-2 rounded-full transition-all" style={{width:j===k?32:8,background:j===k?x.c:'#ffffff55'}}/></button>)}</div>
  <p className="mt-3 text-sm text-amber-200">● 6,000+ community members</p>
 </section>)}
