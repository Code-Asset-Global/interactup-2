import {useEffect,useRef,useState} from 'react';

/* ================== AUDIO SETTINGS ==================
 * public/welcome.mp3 -> welcome voice (human-like recording)
 * public/song.mp3    -> background song (fade-in ke liye zaroori)
 * song.mp3 na mile to Spotify player use hoga (Spotify me fade-in possible nahi).
 */
// Files Polish.tsx ke bagal me (same folder) rakho. public folder me ho to bhi chalega.
const WELCOME_SRC=new URL('./welcome.mp3',import.meta.url).href;
const SONG_SRC=new URL('./song.mp3',import.meta.url).href;
const ALT=(f:string)=>new URL(f,document.baseURI).href;
const SPOTIFY_URI='spotify:track:6yKJ79xxOazt97C09GvxSK';
const SONG_VOLUME=0.7;   // song ki final volume (0 se 1)
const FADE_SECONDS=8;    // song kitne second me dheere dheere poori volume tak jaye
const GAP_MS=500;        // welcome khatam hone ke baad song se pehle ka pause
const LINE='Welcome to Interact Up. A world of people, a universe of possibilities.';
const GESTURES=['pointerdown','click','touchend','keydown'] as const;

type Mode='mp3'|'spotify'|'checking';

export default function Polish(){
 const [p,setP]=useState(0),[has,setHas]=useState(false),[music,setMusic]=useState(true),[mode,setMode]=useState<Mode>('checking'),[songOn,setSongOn]=useState(false);
 const spotify=useRef<any>(null),spotifyBox=useRef<HTMLDivElement>(null);
 const audio=useRef<{ctx?:AudioContext,gain?:GainNode,song?:HTMLAudioElement,welcome?:HTMLAudioElement,songStarted:boolean,welcomeDone:boolean,stopped:boolean,modeNow:Mode}>({songStarted:false,welcomeDone:false,stopped:false,modeNow:'checking'});

 useEffect(()=>{const f=()=>{setP(scrollY/Math.max(1,document.body.scrollHeight-innerHeight));setHas(!!document.getElementById('stage'))};
  const t=setInterval(f,500);addEventListener('scroll',f,{passive:true});return()=>{clearInterval(t);removeEventListener('scroll',f)}},[]);

 /* ---------- Main audio flow: welcome first, then song fades in ---------- */
 useEffect(()=>{
  const A=audio.current;
  const welcome=new Audio(WELCOME_SRC);welcome.preload='auto';A.welcome=welcome;
  const song=new Audio(SONG_SRC);song.preload='auto';song.loop=true;song.crossOrigin='anonymous';A.song=song;
  let welcomeOk=true,welcomeStarted=false,gestureSeen=false,safety=0;

  // song.mp3 hai ya nahi?
  const setM=(m:Mode)=>{A.modeNow=m;setMode(m)};
  const isAudio=(u:string)=>fetch(u,{method:'HEAD'}).then(r=>r.ok&&/audio|mpeg|octet/.test(r.headers.get('content-type')||'')).catch(()=>false);
  isAudio(SONG_SRC).then(ok=>ok?true:isAudio(ALT('song.mp3')).then(ok2=>{if(ok2)song.src=ALT('song.mp3');return ok2})).then(ok=>setM(ok?'mp3':'spotify'));
  song.addEventListener('error',()=>{if(!A.songStarted)setM('spotify')},{once:true});
  let welcomeAlt=false;welcome.addEventListener('error',()=>{if(!welcomeAlt){welcomeAlt=true;welcome.src=ALT('welcome.mp3');welcome.load()}else welcomeOk=false});

  const startSong=()=>{
   if(A.songStarted||A.stopped)return;
   if(A.modeNow==='checking'){setTimeout(startSong,300);return}
   A.songStarted=true;setSongOn(true);
   if(A.modeNow==='mp3'&&A.ctx&&A.gain){
    const g=A.gain.gain,now=A.ctx.currentTime;
    g.cancelScheduledValues(now);g.setValueAtTime(0.0001,now);
    // pehle dheere, phir smoothly upar (human ear ke hisaab se natural lagta hai)
    g.exponentialRampToValueAtTime(SONG_VOLUME*0.25,now+FADE_SECONDS*0.5);
    g.linearRampToValueAtTime(SONG_VOLUME,now+FADE_SECONDS);
    song.currentTime=0;song.play().catch(()=>{});
   }else if(A.modeNow==='mp3'){ // Web Audio nahi mila to simple volume fade
    song.volume=0;song.currentTime=0;song.play().catch(()=>{});
    const t0=performance.now(),tick=()=>{const k=Math.min(1,(performance.now()-t0)/(FADE_SECONDS*1000));song.volume=SONG_VOLUME*k*k;if(k<1&&!A.stopped)requestAnimationFrame(tick)};tick();
   }else{
    const go=()=>spotify.current?spotify.current.play():setTimeout(go,300);go();
   }
  };
  const welcomeFinished=()=>{if(A.welcomeDone)return;A.welcomeDone=true;clearTimeout(safety);setTimeout(startSong,GAP_MS)};

  // Fallback: browser ki apni voice (agar welcome.mp3 load na ho)
  const speakFallback=()=>{
   if(!('speechSynthesis' in window))return welcomeFinished();
   const s=speechSynthesis,u=new SpeechSynthesisUtterance(LINE);(window as any).__iuWelcome=u;
   const v=s.getVoices().find(x=>/en.IN/.test(x.lang))||s.getVoices().find(x=>x.lang.startsWith('en'));if(v)u.voice=v;
   u.rate=.95;u.onend=welcomeFinished;u.onerror=welcomeFinished;s.resume();s.speak(u);
  };

  const playWelcome=()=>{
   if(welcomeStarted||A.welcomeDone)return;
   if(!welcomeOk){welcomeStarted=true;speakFallback();return}
   welcomeStarted=true; // double tap/click se restart na ho
   welcome.play().catch(e=>{
    welcomeStarted=false;
    if(e?.name==='NotAllowedError')return; // gesture ka wait karo
    welcomeOk=false;if(gestureSeen){welcomeStarted=true;speakFallback()}
   });
  };
  welcome.addEventListener('ended',welcomeFinished);

  // Pehla click/tap: audio unlock + welcome start
  const onGesture=(e:Event)=>{
   if((e.target as Element)?.closest?.('[data-music]'))return;
   gestureSeen=true;
   if(!A.ctx){
    try{
     const C=(window as any).AudioContext||(window as any).webkitAudioContext;
     A.ctx=new C();A.gain=A.ctx!.createGain();A.gain.gain.value=0.0001;
     A.ctx!.createMediaElementSource(song).connect(A.gain);A.gain.connect(A.ctx!.destination);
    }catch{A.ctx=undefined;A.gain=undefined}
   }
   A.ctx?.resume();
   // iPhone ke liye: song ko gesture ke andar ek baar "unlock" karo (gain 0 hai, kuch sunayi nahi dega)
   if(!A.songStarted&&A.modeNow!=='spotify'){song.muted=true;song.play().then(()=>{if(!A.songStarted){song.pause();song.currentTime=0}song.muted=false}).catch(()=>{song.muted=false})}
   playWelcome();
   // agar welcome kisi wajah se na chale, to bhi 12s me song shuru ho jaye
   clearTimeout(safety);safety=window.setTimeout(()=>{if(!welcomeStarted)welcomeFinished()},12000);
   if(A.welcomeDone&&!A.songStarted)startSong();
  };
  GESTURES.forEach(g=>addEventListener(g,onGesture,true));
  playWelcome(); // kuch browsers bina click ke bhi chala dete hain

  // welcome bajna start ho jaye to gesture listeners ki zaroorat nahi
  const offIfDone=setInterval(()=>{if(A.songStarted){GESTURES.forEach(g=>removeEventListener(g,onGesture,true));clearInterval(offIfDone)}},500);
  return()=>{GESTURES.forEach(g=>removeEventListener(g,onGesture,true));clearInterval(offIfDone);clearTimeout(safety);welcome.pause();song.pause();A.ctx?.close();if('speechSynthesis' in window)speechSynthesis.cancel()};
 },[]);

 /* ---------- Spotify fallback (sirf jab song.mp3 na ho) ---------- */
 useEffect(()=>{
  if(mode!=='spotify'||!music)return;
  const w=window as any,host=spotifyBox.current!,node=document.createElement('div');host.appendChild(node);let alive=true;
  const make=(api:any)=>{if(alive)api.createController(node,{uri:SPOTIFY_URI,width:'100%',height:80},(c:any)=>{spotify.current=c;
   if(audio.current.songStarted&&!audio.current.stopped)c.play()})};
  if(w.spotifyApi)make(w.spotifyApi);else{
   w.onSpotifyIframeApiReady=(api:any)=>{w.spotifyApi=api;make(api)};
   if(!document.getElementById('sp-api')){const s=document.createElement('script');s.id='sp-api';s.src='https://open.spotify.com/embed/iframe-api/v1';document.body.appendChild(s)}
  }
  return()=>{alive=false;spotify.current?.destroy();spotify.current=null;host.innerHTML=''};
 },[mode,music]);

 const stopMusic=()=>{
  const A=audio.current;A.stopped=true;setMusic(false);
  if(A.ctx&&A.gain){const g=A.gain.gain,n=A.ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(0.0001,n+1.2);setTimeout(()=>A.song?.pause(),1300)}
  else A.song?.pause();
 };

 return(<><div className="fixed left-0 top-0 z-[9999] h-[3px] bg-gradient-to-r from-cyan-300 to-violet-400" style={{width:`${p*100}%`}}/>
 {has&&<button onClick={()=>document.getElementById('stage')?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-5 left-4 z-50 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white shadow-lg">🎤 Face the crowd</button>}
 {music&&<>
  {mode==='spotify'&&<div ref={spotifyBox} className={`fixed bottom-20 right-4 z-[9995] w-[min(300px,calc(100vw-2rem))] transition-opacity duration-700 ${songOn?'opacity-100':'pointer-events-none opacity-0'}`}/>}
  <button data-music onClick={stopMusic} className="fixed bottom-5 right-4 z-[9995] rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">🔇 Stop music</button>
 </>}
 </>)}
