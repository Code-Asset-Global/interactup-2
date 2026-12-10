import {useEffect,useRef,useState} from 'react';
function useBeat(){
 const [on,setOn]=useState(true),[live,setLive]=useState(false),ref=useRef<AudioContext|null>(null);
 useEffect(()=>{
  if(!on)return;
  const c=new AudioContext(),out=c.createGain();ref.current=c;out.gain.value=.35;out.connect(c.destination);
  const sync=()=>setLive(c.state==='running');c.onstatechange=sync;sync();
  const note=(type:OscillatorType,from:number,to:number,t:number,len:number,vol:number)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len)};
  const bell=[660,0,660,784,0,587,0,660,880,0,784,0,587,523,0,587];
  let step=0,next=0;
  const timer=setInterval(()=>{if(c.state!=='running')return;if(next<c.currentTime)next=c.currentTime+.05;
   while(next<c.currentTime+.15){const s=step%16;
    if(s%4===0||s===14)note('sine',150,45,next,.22,1);
    if(s%4===2)note('square',7000,5000,next,.04,.08);
    if(s%8===3||s%8===6)note('triangle',55,52,next,.2,.7);
    if(bell[s])note('square',bell[s],bell[s]*.99,next,.12,.16);
    step++;next+=60/130/4}},25);
  const unlock=(e:Event)=>{if(!(e.target as Element).closest?.('[data-music]'))c.resume()};
  const kinds=['pointerdown','touchend','keydown'];kinds.forEach(k=>addEventListener(k,unlock));c.resume();
  return()=>{clearInterval(timer);kinds.forEach(k=>removeEventListener(k,unlock));c.onstatechange=null;c.close();setLive(false)};
 },[on]);
 const toggle=()=>{if(live)setOn(false);else if(on)ref.current?.resume();else setOn(true)};
 return{live,toggle};
}
export default function Polish(){
 const [p,setP]=useState(0),[has,setHas]=useState(false),{live,toggle}=useBeat();
 useEffect(()=>{const f=()=>{setP(scrollY/Math.max(1,document.body.scrollHeight-innerHeight));setHas(!!document.getElementById('stage'))};
  const t=setInterval(f,500);addEventListener('scroll',f,{passive:true});return()=>{clearInterval(t);removeEventListener('scroll',f)}},[]);
 return(<><div className="fixed left-0 top-0 z-[9999] h-[3px] bg-gradient-to-r from-cyan-300 to-violet-400" style={{width:`${p*100}%`}}/>
 {has&&<button onClick={()=>document.getElementById('stage')?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-5 left-4 z-50 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white shadow-lg">🎤 Face the crowd</button>}
 <button data-music onClick={toggle} className="fixed bottom-5 right-4 z-[9995] rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">{live?'🔇 Stop music':'🔊 Play music'}</button>
 </>)}
