import {useEffect,useRef,useState} from 'react';
function Player(){
 const box=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const w=window as any,host=box.current!,node=document.createElement('div');host.appendChild(node);
  let ctl:any,started=false,alive=true;
  const tap=(e:Event)=>{if(ctl&&!started&&!(e.target as Element).closest?.('[data-music]')){started=true;ctl.play()}};
  addEventListener('pointerdown',tap);addEventListener('keydown',tap);
  const make=(api:any)=>{if(alive)api.createController(node,{uri:'spotify:track:6yKJ79xxOazt97C09GvxSK',width:'100%',height:80},(c:any)=>{ctl=c;c.addListener('ready',()=>c.play());c.addListener('playback_update',(e:any)=>{if(!e.data.isPaused)started=true})})};
  if(w.spotifyApi)make(w.spotifyApi);else{
   w.onSpotifyIframeApiReady=(api:any)=>{w.spotifyApi=api;make(api)};
   if(!document.getElementById('sp-api')){const s=document.createElement('script');s.id='sp-api';s.src='https://open.spotify.com/embed/iframe-api/v1';document.body.appendChild(s)}
  }
  return()=>{alive=false;removeEventListener('pointerdown',tap);removeEventListener('keydown',tap);ctl?.destroy();host.innerHTML=''};
 },[]);
 return <div ref={box} className="fixed bottom-20 right-4 z-[9995] w-[min(300px,calc(100vw-2rem))]"/>;
}
export default function Polish(){
 const [p,setP]=useState(0),[has,setHas]=useState(false),[music,setMusic]=useState(true);
 useEffect(()=>{const f=()=>{setP(scrollY/Math.max(1,document.body.scrollHeight-innerHeight));setHas(!!document.getElementById('stage'))};
  const t=setInterval(f,500);addEventListener('scroll',f,{passive:true});return()=>{clearInterval(t);removeEventListener('scroll',f)}},[]);
 useEffect(()=>{
  if(!('speechSynthesis' in window))return;
  let done=false;
  const say=()=>{if(done)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Welcome to Interact Up. A world of people, a universe of possibilities.');u.lang='en-IN';u.rate=.95;u.onstart=()=>{done=true};speechSynthesis.speak(u)};
  say();addEventListener('pointerdown',say);addEventListener('keydown',say);
  return()=>{removeEventListener('pointerdown',say);removeEventListener('keydown',say);speechSynthesis.cancel()};
 },[]);
 return(<><div className="fixed left-0 top-0 z-[9999] h-[3px] bg-gradient-to-r from-cyan-300 to-violet-400" style={{width:`${p*100}%`}}/>
 {has&&<button onClick={()=>document.getElementById('stage')?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-5 left-4 z-50 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white shadow-lg">🎤 Face the crowd</button>}
 {music&&<><Player/><button data-music onClick={()=>setMusic(false)} className="fixed bottom-5 right-4 z-[9995] rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">🔇 Stop music</button></>}
 </>)}
