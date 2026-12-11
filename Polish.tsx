import {useEffect,useRef,useState} from 'react';
import {say,stopVoices,WELCOME} from './voice';

/* ================== SONG SETTINGS ==================
 * song.mp3 (Polish.tsx ke bagal me, ya public folder me) hi chalega. Spotify hata diya (woh 30s baad band ho jata tha).
 * Song tab shuru hota hai jab intro ke do darwaze beech se khulte hain, aur phir bina ruke loop me chalta rehta hai.
 * Sirf "Stop music" dabane par band hota hai.
 */
const SONG_SRC=new URL('./song.mp3',import.meta.url).href;
const ALT=(f:string)=>new URL(f,document.baseURI).href;
const SONG_VOLUME=0.7;   // final volume (0 se 1)
const FADE_SECONDS=6;    // kitne second me dheere dheere poori volume tak jaye
const GESTURES=['pointerdown','click','touchend','keydown'] as const;

export default function Polish(){
 const [p,setP]=useState(0),[has,setHas]=useState(false),[music,setMusic]=useState(true);
 const audio=useRef<{buf?:Promise<AudioBuffer|null>,srcs?:AudioBufferSourceNode[],ctx?:AudioContext,gain?:GainNode,song?:HTMLAudioElement,songStarted:boolean,stopped:boolean}>({songStarted:false,stopped:false});

 useEffect(()=>{const f=()=>{setP(scrollY/Math.max(1,document.body.scrollHeight-innerHeight));setHas(!!document.getElementById('stage'))};
  const t=setInterval(f,500);addEventListener('scroll',f,{passive:true});return()=>{clearInterval(t);removeEventListener('scroll',f)}},[]);

 useEffect(()=>{
  const A=audio.current;
  const song=new Audio();song.loop=true;song.preload='auto';A.song=song;
  const urls=[SONG_SRC,ALT('song.mp3')];
  let welcomeStarted=false,revealed=false,graph=false,fb=0;

  // song.mp3 ko memory me decode karo -> native loop, bina gap ke aur bina ruke
  const loadBuffer=()=>{
   const ctx=A.ctx;if(A.buf||!ctx)return;
   A.buf=(async()=>{
    for(const u of urls){
     try{const r=await fetch(u);if(!r.ok)continue;const b=await r.arrayBuffer();
      return await new Promise<AudioBuffer>((ok,no)=>ctx.decodeAudioData(b,ok,no));
     }catch{}
    }
    return null;
   })();
  };
  const startLoop=(buf:AudioBuffer)=>{
   const ctx=A.ctx!,d=buf.getChannelData(0),th=0.004;
   let a=0,b=d.length-1;while(a<b&&Math.abs(d[a])<th)a++;while(b>a&&Math.abs(d[b])<th)b--;
   const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
   src.loopStart=a/buf.sampleRate;src.loopEnd=Math.min(buf.duration,(b+1)/buf.sampleRate);
   src.connect(A.gain!);src.start(0,src.loopStart);A.srcs=[src];
  };
  const fallbackEl=()=>{ // decode na ho paye to normal <audio> loop
   let k=0;song.onerror=()=>{if(++k<urls.length){song.src=urls[k];song.play().catch(()=>{})}};
   song.src=urls[0];if(!graph)song.volume=SONG_VOLUME;song.play().catch(()=>{});
  };
  const startSong=()=>{
   if(A.songStarted||A.stopped||!A.ctx||!A.gain)return;
   A.songStarted=true;
   const g=A.gain.gain,now=A.ctx.currentTime;
   g.cancelScheduledValues(now);g.setValueAtTime(0.0001,now);
   g.exponentialRampToValueAtTime(SONG_VOLUME*0.25,now+FADE_SECONDS*0.5);
   g.linearRampToValueAtTime(SONG_VOLUME,now+FADE_SECONDS);
   loadBuffer();
   A.buf!.then(buf=>{if(A.stopped)return;if(buf)startLoop(buf);else fallbackEl()});
  };
  const tryStart=()=>{if(revealed&&A.ctx)startSong()};
  // RubikIntro do darwaze kholte hi 'iu-reveal' bhejta hai -> tab song shuru
  const onReveal=()=>{revealed=true;tryStart()};
  addEventListener('iu-reveal',onReveal);

  const playWelcome=()=>{if(welcomeStarted)return;welcomeStarted=true;say(WELCOME)};

  const onGesture=(e:Event)=>{
   if((e.target as Element)?.closest?.('[data-music]'))return;
   if(!A.ctx){
    try{
     const C=(window as any).AudioContext||(window as any).webkitAudioContext;
     A.ctx=new C();A.gain=A.ctx!.createGain();A.gain.gain.value=0.0001;A.gain.connect(A.ctx!.destination);
     try{A.ctx!.createMediaElementSource(song).connect(A.gain);graph=true}catch{}
    }catch{A.ctx=undefined;A.gain=undefined}
    // intro kisi wajah se reveal na bheje to bhi 2 min baad song shuru
    clearTimeout(fb);fb=window.setTimeout(()=>{revealed=true;tryStart()},120000);
   }
   A.ctx?.resume();loadBuffer();playWelcome();tryStart();
  };
  GESTURES.forEach(g=>addEventListener(g,onGesture,true));
  playWelcome();

  // Keep-alive: ctx ya audio kisi wajah se ruk jaye (call, tab switch) to wapas chalu, jab tak Stop na dabe
  const wake=()=>{
   if(!A.songStarted||A.stopped)return;
   if(A.ctx&&A.ctx.state!=='running')A.ctx.resume().catch(()=>{});
   if(!A.srcs?.length&&song.src&&song.paused)song.play().catch(()=>{});
  };
  const wakeT=setInterval(wake,1500);
  document.addEventListener('visibilitychange',wake);
  ['pointerup','touchend','keydown'].forEach(g=>addEventListener(g,wake,true));

  return()=>{
   GESTURES.forEach(g=>removeEventListener(g,onGesture,true));removeEventListener('iu-reveal',onReveal);
   clearInterval(wakeT);clearTimeout(fb);document.removeEventListener('visibilitychange',wake);
   ['pointerup','touchend','keydown'].forEach(g=>removeEventListener(g,wake,true));
   stopVoices();song.pause();A.ctx?.close();
  };
 },[]);

 const stopMusic=()=>{
  const A=audio.current;A.stopped=true;setMusic(false);
  if(A.ctx&&A.gain){const g=A.gain.gain,n=A.ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(0.0001,n+1.2);
   setTimeout(()=>{A.song?.pause();A.srcs?.forEach(x=>{try{x.stop()}catch{}})},1300)}
  else A.song?.pause();
 };

 return(<><div className="fixed left-0 top-0 z-[9999] h-[3px] bg-gradient-to-r from-cyan-300 to-violet-400" style={{width:`${p*100}%`}}/>
 {has&&<button onClick={()=>document.getElementById('stage')?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-5 left-4 z-50 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white shadow-lg">🎤 Face the crowd</button>}
 {music&&<button data-music onClick={stopMusic} className="fixed bottom-5 right-4 z-[9995] rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">🔇 Stop music</button>}
 </>)}
