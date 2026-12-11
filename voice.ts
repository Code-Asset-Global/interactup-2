/* ================== SHARED VOICE LANE ==================
 * Site ki saari awaazein (ACCESS GRANTED, Welcome line) yahin se guzarti hain.
 * Ek time pe sirf EK voice bolti hai; baaki line me apni baari ka wait karti hain,
 * isliye koi bhi voice kisi doosri se collide nahi hoti.
 *
 * Optional recordings (voice.ts ke bagal me, ya public folder me):
 *   access.mp3  -> "Access granted" voice
 *   welcome.mp3 -> welcome voice
 * Na milen to browser ki apni voice (speechSynthesis) bol deti hai.
 *
 * Nayi voice jodni ho to bas ek Line banao aur say(line) bulao. Bas.
 *
 * Note: browser pehle click / tap / key se pehle koi bhi awaaz allow nahi karta.
 * waitMs = blocked ho to kitni der click ka intezaar kare (Infinity = jab tak na mile,
 * 0 = bilkul nahi -> us waqt na bol paye to chup-chaap skip).
 */
export type Line={srcs:string[];text:string;rate?:number;pitch?:number;waitMs?:number;afterIntro?:boolean;deep?:boolean;sfx?:()=>void};

const pub=(f:string)=>new URL(f,document.baseURI).href; // public folder wala rasta

// "Access granted": hack ke terminal pe ACCESS GRANTED dikhte hi. Sirf ~1 sec click ka intezaar, phir skip
// (late "access granted" ajeeb lagega).
export const ACCESS:Line={srcs:[new URL('./access.mp3',import.meta.url).href,pub('access.mp3')],text:'Access granted.',rate:.72,pitch:.25,waitMs:1100,deep:true,sfx:accessSfx};
// Welcome: intro ke ACCESS GRANTED ke BAAD bolta hai (afterIntro), click aane tak ruka rehta hai.
export const WELCOME:Line={srcs:[new URL('./welcome.mp3',import.meta.url).href,pub('welcome.mp3')],text:'Welcome to Interact Up. A world of people, a universe of possibilities.',rate:.95,waitMs:Infinity,afterIntro:true};

type R='done'|'blocked'|'fail';
const win=typeof window!=='undefined';
const synth:SpeechSynthesis|null=win&&'speechSynthesis' in window?window.speechSynthesis:null;
const el:HTMLAudioElement|null=win?new Audio():null; // ek hi shared "voice channel" (iPhone pe ek baar unlock ho jaye to baad me bina click ke bhi chalta hai)

/* ---------- Shared AudioContext + cinematic sound effects (koi mp3 nahi chahiye) ---------- */
let actx:AudioContext|null=null,tickBuf:AudioBuffer|null=null,lastTick=0;
// Click ke andar bulao: AudioContext ko pakka 'running' kar deta hai (typing sound ke liye zaroori)
export async function unlockAudio():Promise<AudioContext|null>{
 const c=getCtx();
 if(c&&c.state!=='running'){try{await c.resume()}catch{}}
 return c;
}
export function getCtx():AudioContext|null{
 if(!win)return null;
 if(!actx){try{const C=(window as any).AudioContext||(window as any).webkitAudioContext;actx=new C()}catch{return null}}
 if(actx&&actx.state==='suspended')actx.resume().catch(()=>{});
 return actx;
}
function noise(c:AudioContext,sec:number){
 const b=c.createBuffer(1,Math.ceil(c.sampleRate*sec),c.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 return b;
}
// Movie-style "ACCESS GRANTED": deep sub-boom + upar jaati whoosh + digital chirps + halka drone
function accessSfx(){
 const c=getCtx();if(!c||c.state!=='running')return;
 const t=c.currentTime,out=c.createGain();out.gain.value=.85;
 const comp=c.createDynamicsCompressor();out.connect(comp);comp.connect(c.destination);
 // 1) sub boom
 const o=c.createOscillator(),g=c.createGain();o.type='sine';
 o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(30,t+1.3);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.95,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+2);
 o.connect(g);g.connect(out);o.start(t);o.stop(t+2.1);
 // 2) whoosh (noise, filter upar sweep)
 const n=c.createBufferSource();n.buffer=noise(c,1.4);
 const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=2.5;
 f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(6000,t+.9);
 const ng=c.createGain();ng.gain.setValueAtTime(.0001,t);ng.gain.exponentialRampToValueAtTime(.4,t+.7);ng.gain.exponentialRampToValueAtTime(.0001,t+1.2);
 n.connect(f);f.connect(ng);ng.connect(out);n.start(t);
 // 3) digital chirps (voice ke "granted" ke aas-paas)
 [[880,.35],[1320,.47],[1760,.6]].forEach(([fr,dl])=>{
  const q=c.createOscillator(),qg=c.createGain(),lp=c.createBiquadFilter();
  q.type='square';q.frequency.value=fr;lp.type='lowpass';lp.frequency.value=3200;
  qg.gain.setValueAtTime(.0001,t+dl);qg.gain.exponentialRampToValueAtTime(.09,t+dl+.01);qg.gain.exponentialRampToValueAtTime(.0001,t+dl+.12);
  q.connect(lp);lp.connect(qg);qg.connect(out);q.start(t+dl);q.stop(t+dl+.14);
 });
 // 4) dark drone pad
 [55,82.5].forEach(fr=>{
  const d=c.createOscillator(),dg=c.createGain(),dl=c.createBiquadFilter();
  d.type='sawtooth';d.frequency.value=fr;dl.type='lowpass';dl.frequency.value=420;
  dg.gain.setValueAtTime(.0001,t);dg.gain.linearRampToValueAtTime(.16,t+.5);dg.gain.exponentialRampToValueAtTime(.0001,t+2.4);
  d.connect(dl);dl.connect(dg);dg.connect(out);d.start(t);d.stop(t+2.5);
 });
}
// Keyboard typing click. enter=true -> line khatam hone wali thodi bhaari "thock"
export function typeTick(enter=false){
 const c=getCtx();if(!c||c.state!=='running')return;
 const t=c.currentTime;if(!enter&&t-lastTick<.02)return;lastTick=t;
 const s=c.createBufferSource();s.buffer=tickBuf||(tickBuf=noise(c,.06));
 const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=enter?1.1:2.2;f.frequency.value=enter?1100:2000+Math.random()*2200;
 const g=c.createGain();g.gain.setValueAtTime(enter?.9:.38+Math.random()*.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+(enter?.09:.04));
 s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+.1);
 const o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.value=enter?150:210+Math.random()*60;
 og.gain.setValueAtTime(enter?.4:.14,t);og.gain.exponentialRampToValueAtTime(.0001,t+(enter?.1:.03));
 o.connect(og);og.connect(c.destination);o.start(t);o.stop(t+.11);
}

const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

let tail:Promise<unknown>=Promise.resolve(); // line: har voice pichli ke khatam hone ke baad chalti hai
let epoch=0;                                 // stopVoices() pe badhta hai -> queue ki purani voices cancel
let abort=()=>{};                            // abhi bol rahi voice ko turant khatam karne ke liye
let playing=false,primeState=0,ttsPrimed=false,primed:Promise<unknown>=Promise.resolve();
let keep:SpeechSynthesisUtterance|null=null; // Chrome bug: utterance GC ho jaye to onend nahi aata
const waiters=new Set<()=>void>();

/* ---------- Click / tap pakadna + iPhone unlock ---------- */
const GESTURES=['pointerdown','pointerup','click','touchend','keydown'] as const;
const onGesture=(e:Event)=>{
 if(e.type==='pointerdown'&&(e as PointerEvent).pointerType==='touch')return; // touch me activation pointerup/touchend pe milta hai, pointerdown pe nahi
 // iPhone/Safari: gesture ke andar channel aur TTS ko ek baar "unlock" kar do
 if(el&&!primeState&&!playing){
  primeState=1;el.muted=true;el.src=SILENT;
  primed=el.play().then(()=>{el.pause();primeState=2}).catch(()=>{primeState=0}).then(()=>{el.muted=false});
 }
 getCtx();
 if(synth&&!ttsPrimed){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u);ttsPrimed=true}catch{}}
 waiters.forEach(f=>f());waiters.clear();
};
if(win)GESTURES.forEach(g=>addEventListener(g,onGesture,true));

const nextGesture=(ms:number)=>new Promise<boolean>(ok=>{
 let t=0;const f=()=>{clearTimeout(t);ok(true)};
 if(ms!==Infinity)t=window.setTimeout(()=>{waiters.delete(f);ok(false)},ms);
 waiters.add(f);
});

/* ---------- Intro gate: welcome ko ACCESS GRANTED ke baad tak roko ---------- */
let open:()=>void=()=>{},gate:Promise<void>=Promise.resolve(),holdTimer=0;
export function holdForIntro(ms=25000){
 open();
 gate=new Promise<void>(ok=>{open=ok});
 clearTimeout(holdTimer);holdTimer=window.setTimeout(open,ms); // kuch bhi ho jaye, itni der se zyada nahi rokega
}
// "TAP TO ENTER" dabane ke baad safety timer dobara shuru (intro ab shuru hua hai)
export const extendIntro=(ms=25000)=>{clearTimeout(holdTimer);holdTimer=window.setTimeout(open,ms)};
export const releaseIntro=()=>open();

/* ---------- Ek voice bajana: pehle mp3, na mile to browser ki voice ---------- */
async function mp3(srcs:string[],fire:()=>void=()=>{}):Promise<R>{
 if(!el)return 'fail';
 await primed;
 return new Promise<R>(ok=>{
  let i=-1,done=false,wd=0;
  const end=(r:R)=>{if(done)return;done=true;playing=false;clearTimeout(wd);el.onended=el.onerror=null;abort=()=>{};ok(r)};
  const next=()=>{
   if(done)return;
   if(++i>=srcs.length)return end('fail');
   const k=i;
   el.onerror=()=>{if(i===k)next()};
   el.src=srcs[k];el.muted=false;el.volume=1;
   el.play().then(fire).catch(e=>{if(done||i!==k)return;if(e?.name==='NotAllowedError')end('blocked');else next()});
  };
  abort=()=>{el.pause();end('fail')};
  el.onended=()=>end('done');
  wd=window.setTimeout(()=>{el.pause();end('done')},20000); // atak jaye to lane na ruke
  playing=true;next();
 });
}

function tts(line:Line,fire:()=>void=()=>{}):Promise<R>{
 return new Promise<R>(ok=>{
  if(!synth)return ok('fail');
  let started=false,done=false,wd=0;
  const end=(r:R)=>{if(done)return;done=true;clearTimeout(wd);abort=()=>{};ok(r)};
  const u=new SpeechSynthesisUtterance(line.text),vs=synth.getVoices();
  const MALE=/google uk english male|daniel|david|alex|fred|aaron|guy|mark|ryan|george|james|rishi|\bmale\b/i;
  const v=(line.deep&&vs.find(x=>/^en/i.test(x.lang)&&MALE.test(x.name)))||vs.find(x=>/en[-_]IN/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));
  if(v){u.voice=v;u.lang=v.lang}
  u.rate=line.rate??.95;u.pitch=line.pitch??1;
  u.onstart=()=>{started=true;fire();clearTimeout(wd);wd=window.setTimeout(()=>{synth.cancel();end('done')},12000)};
  u.onend=()=>end('done');
  u.onerror=e=>end(e.error==='not-allowed'?'blocked':'fail');
  abort=()=>{synth.cancel();end('fail')};
  keep=u;
  const go=()=>{
   if(done)return;
   synth.resume();synth.speak(u);
   wd=window.setTimeout(()=>{synth.cancel();end(started?'done':'blocked')},3500); // shuru hi na ho to blocked maano
  };
  if(synth.speaking||synth.pending){synth.cancel();setTimeout(go,80)}else go();
 });
}

async function speak(line:Line,my:number):Promise<boolean>{
 const until=Date.now()+(line.waitMs??0);
 let fired=false;const fire=()=>{if(fired)return;fired=true;try{line.sfx?.()}catch{}};
 try{for(;;){
  if(my!==epoch)return false;
  let r=await mp3(line.srcs,fire);
  if(my!==epoch)return false;
  if(r==='fail')r=await tts(line,fire);
  if(my!==epoch)return false;
  if(r==='done')return true;
  if(r==='fail')return false;
  const left=until-Date.now(); // blocked: click/tap ka intezaar
  if(left<=0||!(await nextGesture(left)))return false;
 }}finally{if(!fired&&my===epoch)fire()} // voice na bol paye (blocked/koi voice nahi) tab bhi ACCESS GRANTED ki sound zaroor bajegi
}

/* ---------- Public API ---------- */
// true = voice bol di gayi, false = skip hui (blocked / cancel / koi voice nahi mili)
export function say(line:Line):Promise<boolean>{
 const run=()=>{
  const my=epoch;
  const p=tail.then(()=>my===epoch?speak(line,my):false).catch(()=>false);
  tail=p;return p;
 };
 return line.afterIntro?gate.then(run):run();
}

// Sab voices turant band (page/component unmount pe)
export function stopVoices(){
 epoch++;abort();
 try{el?.pause();synth?.cancel()}catch{}
}
void keep;
