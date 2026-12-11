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
const LOOP_CROSSFADE=2.5; // song ka end aur start kitne second me ek doosre me ghul jaye (gap nahi aayega)
const LINE='Welcome to Interact Up. A world of people, a universe of possibilities.';
const GESTURES=['pointerdown','click','touchend','keydown'] as const;

type Mode='mp3'|'spotify'|'checking';

export default function Polish(){
 const [p,setP]=useState(0),[has,setHas]=useState(false),[music,setMusic]=useState(true),[mode,setMode]=useState<Mode>('checking');
 const spotify=useRef<any>(null),spotifyBox=useRef<HTMLDivElement>(null);
 const audio=useRef<{buf?:Promise<AudioBuffer|null>,loopTimer?:number,srcs?:AudioBufferSourceNode[],ctx?:AudioContext,gain?:GainNode,song?:HTMLAudioElement,welcome?:HTMLAudioElement,songStarted:boolean,welcomeDone:boolean,stopped:boolean,modeNow:Mode}>({songStarted:false,welcomeDone:false,stopped:false,modeNow:'checking'});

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
  isAudio(SONG_SRC).then(ok=>ok?true:isAudio(ALT('song.mp3')).then(ok2=>{if(ok2)song.src=ALT('song.mp3');return ok2})).then(ok=>{setM(ok?'mp3':'spotify');loadBuffer()});
  song.addEventListener('error',()=>{if(!A.songStarted)setM('spotify')},{once:true});
  let welcomeAlt=false;welcome.addEventListener('error',()=>{if(!welcomeAlt){welcomeAlt=true;welcome.src=ALT('welcome.mp3');welcome.load()}else welcomeOk=false});

  // song.mp3 ko memory me decode karo taaki loop bina gap ke chale
  const loadBuffer=()=>{
   if(A.buf||!A.ctx||A.modeNow!=='mp3')return;
   A.buf=fetch(song.src).then(r=>r.arrayBuffer()).then(b=>new Promise<AudioBuffer>((ok,no)=>A.ctx!.decodeAudioData(b,ok,no))).catch(()=>null);
  };
  // Seamless loop: har round ke end pe agla round 2.5s pehle shuru, dono crossfade -> koi break nahi
  const startLoop=(buf:AudioBuffer)=>{
   const ctx=A.ctx!,d=buf.getChannelData(0),th=0.004;
   let a=0,b=d.length-1;while(a<b&&Math.abs(d[a])<th)a++;while(b>a&&Math.abs(d[b])<th)b--;
   const s0=a/buf.sampleRate,len=(b-a)/buf.sampleRate,XF=Math.min(LOOP_CROSSFADE,len/4);
   A.srcs=[];
   const round=(t:number,first:boolean)=>{
    if(A.stopped)return;
    const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=buf;src.connect(g);g.connect(A.gain!);
    if(first)g.gain.setValueAtTime(1,t);else{g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(1,t+XF)}
    g.gain.setValueAtTime(1,t+len-XF);g.gain.linearRampToValueAtTime(0.0001,t+len);
    src.start(t,s0,len);src.stop(t+len+0.05);A.srcs!.push(src);src.onended=()=>{A.srcs=A.srcs!.filter(x=>x!==src)};
    const next=t+len-XF;
    A.loopTimer=window.setTimeout(()=>round(next,false),Math.max(0,(next-ctx.currentTime-1.5)*1000));
   };
   round(ctx.currentTime+0.05,true);
  };

  const startSong=()=>{
   if(A.songStarted||A.stopped)return;
   if(A.modeNow==='checking'){setTimeout(startSong,300);return}
   A.songStarted=true;
   if(A.modeNow==='mp3'&&A.ctx&&A.gain){
    const g=A.gain.gain,now=A.ctx.currentTime;
    g.cancelScheduledValues(now);g.setValueAtTime(0.0001,now);
    // pehle dheere, phir smoothly upar (human ear ke hisaab se natural lagta hai)
    g.exponentialRampToValueAtTime(SONG_VOLUME*0.25,now+FADE_SECONDS*0.5);
    g.linearRampToValueAtTime(SONG_VOLUME,now+FADE_SECONDS);
    loadBuffer();
    A.buf!.then(buf=>{
     if(A.stopped)return;
     if(buf)startLoop(buf);else{song.currentTime=0;song.play().catch(()=>{})} // decode fail -> normal loop
    });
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
     A.gain.connect(A.ctx!.destination);
     try{A.ctx!.createMediaElementSource(song).connect(A.gain)}catch{}
    }catch{A.ctx=undefined;A.gain=undefined}
   }
   A.ctx?.resume();loadBuffer();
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
  return()=>{GESTURES.forEach(g=>removeEventListener(g,onGesture,true));clearInterval(offIfDone);clearTimeout(A.loopTimer);clearTimeout(safety);welcome.pause();song.pause();A.ctx?.close();if('speechSynthesis' in window)speechSynthesis.cancel()};
 },[]);

 /* ---------- Spotify fallback (sirf jab song.mp3 na ho) ---------- */
 useEffect(()=>{
  if(mode!=='spotify'||!music)return;
  const w=window as any,host=spotifyBox.current!,node=document.createElement('div');host.appendChild(node);let alive=true;
  const make=(api:any)=>{if(alive)api.createController(node,{uri:SPOTIFY_URI,width:'100%',height:80},(c:any)=>{spotify.current=c;
   if(audio.current.songStarted&&!audio.current.stopped)c.play();
   // Loop: gaana khatam hote hi shuru se phir chalao (Spotify me loop option nahi hota)
   let wasPlaying=false,lastPos=0,restarting=false;
   c.addListener('playback_update',(e:any)=>{
    const {isPaused,position=0,duration=0}=e.data||{};
    if(!isPaused){
     wasPlaying=true;lastPos=position;
     // end se thoda pehle hi shuru pe le jao -> ruk ke dobara chalne wala break nahi aata
     if(duration>0&&position>=duration-1200&&!restarting&&!audio.current.stopped){restarting=true;c.seek(0);setTimeout(()=>{restarting=false},2500)}
     return}
    const endedNow=wasPlaying&&duration>0&&(position>=duration-1500||(position<1000&&lastPos>=duration-4000));
    if(endedNow&&!restarting&&alive&&!audio.current.stopped){
     restarting=true;wasPlaying=false;
     c.seek(0);c.play();setTimeout(()=>{restarting=false},2500);
    }
   });
  })};
  if(w.spotifyApi)make(w.spotifyApi);else{
   w.onSpotifyIframeApiReady=(api:any)=>{w.spotifyApi=api;make(api)};
   if(!document.getElementById('sp-api')){const s=document.createElement('script');s.id='sp-api';s.src='https://open.spotify.com/embed/iframe-api/v1';document.body.appendChild(s)}
  }
  return()=>{alive=false;spotify.current?.destroy();spotify.current=null;host.innerHTML=''};
 },[mode,music]);

 const stopMusic=()=>{
  const A=audio.current;A.stopped=true;setMusic(false);
  if(A.ctx&&A.gain){const g=A.gain.gain,n=A.ctx.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(0.0001,n+1.2);clearTimeout(A.loopTimer);setTimeout(()=>{A.song?.pause();A.srcs?.forEach(x=>{try{x.stop()}catch{}})},1300)}
  else A.song?.pause();
 };

 return(<><div className="fixed left-0 top-0 z-[9999] h-[3px] bg-gradient-to-r from-cyan-300 to-violet-400" style={{width:`${p*100}%`}}/>
 {has&&<button onClick={()=>document.getElementById('stage')?.scrollIntoView({behavior:'smooth'})} className="fixed bottom-5 left-4 z-50 rounded-full bg-violet-500 px-4 py-2 text-sm font-bold text-white shadow-lg">🎤 Face the crowd</button>}
 {music&&<>
  {/* Spotify player chhupa hua hai: gaana bajega, banner nahi dikhega */}
  {mode==='spotify'&&<div ref={spotifyBox} aria-hidden="true" style={{position:'fixed',right:0,bottom:0,width:300,height:80,opacity:0,pointerEvents:'none',zIndex:-1,overflow:'hidden'}}/>}
  <button data-music onClick={stopMusic} className="fixed bottom-5 right-4 z-[9995] rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-4 py-2 text-sm font-bold text-white shadow-lg">🔇 Stop music</button>
 </>}
 </>)}
