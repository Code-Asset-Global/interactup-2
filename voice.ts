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
export type Line={srcs:string[];text:string;rate?:number;pitch?:number;waitMs?:number;afterIntro?:boolean};

const pub=(f:string)=>new URL(f,document.baseURI).href; // public folder wala rasta

// "Access granted": hack ke terminal pe ACCESS GRANTED dikhte hi. Sirf ~1 sec click ka intezaar, phir skip
// (late "access granted" ajeeb lagega).
export const ACCESS:Line={srcs:[new URL('./access.mp3',import.meta.url).href,pub('access.mp3')],text:'Access granted.',rate:.85,pitch:.6,waitMs:1100};
// Welcome: intro ke ACCESS GRANTED ke BAAD bolta hai (afterIntro), click aane tak ruka rehta hai.
export const WELCOME:Line={srcs:[new URL('./welcome.mp3',import.meta.url).href,pub('welcome.mp3')],text:'Welcome to Interact Up. A world of people, a universe of possibilities.',rate:.95,waitMs:Infinity,afterIntro:true};

type R='done'|'blocked'|'fail';
const win=typeof window!=='undefined';
const synth:SpeechSynthesis|null=win&&'speechSynthesis' in window?window.speechSynthesis:null;
const el:HTMLAudioElement|null=win?new Audio():null; // ek hi shared "voice channel" (iPhone pe ek baar unlock ho jaye to baad me bina click ke bhi chalta hai)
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
let open:()=>void=()=>{},gate:Promise<void>=Promise.resolve();
export function holdForIntro(){
 open();
 gate=new Promise<void>(ok=>{open=ok});
 setTimeout(open,25000); // kuch bhi ho jaye, 25s se zyada nahi rokega
}
export const releaseIntro=()=>open();

/* ---------- Ek voice bajana: pehle mp3, na mile to browser ki voice ---------- */
async function mp3(srcs:string[]):Promise<R>{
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
   el.play().catch(e=>{if(done||i!==k)return;if(e?.name==='NotAllowedError')end('blocked');else next()});
  };
  abort=()=>{el.pause();end('fail')};
  el.onended=()=>end('done');
  wd=window.setTimeout(()=>{el.pause();end('done')},20000); // atak jaye to lane na ruke
  playing=true;next();
 });
}

function tts(line:Line):Promise<R>{
 return new Promise<R>(ok=>{
  if(!synth)return ok('fail');
  let started=false,done=false,wd=0;
  const end=(r:R)=>{if(done)return;done=true;clearTimeout(wd);abort=()=>{};ok(r)};
  const u=new SpeechSynthesisUtterance(line.text),vs=synth.getVoices();
  const v=vs.find(x=>/en[-_]IN/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang));
  if(v){u.voice=v;u.lang=v.lang}
  u.rate=line.rate??.95;u.pitch=line.pitch??1;
  u.onstart=()=>{started=true;clearTimeout(wd);wd=window.setTimeout(()=>{synth.cancel();end('done')},12000)};
  u.onend=()=>end('done');
  u.onerror=e=>end(e.error==='not-allowed'?'blocked':'fail');
  abort=()=>{synth.cancel();end('fail')};
  keep=u;
  const go=()=>{
   if(done)return;
   synth.resume();synth.speak(u);
   wd=window.setTimeout(()=>{synth.cancel();end(started?'done':'blocked')},1800); // shuru hi na ho to blocked maano
  };
  if(synth.speaking||synth.pending){synth.cancel();setTimeout(go,80)}else go();
 });
}

async function speak(line:Line,my:number):Promise<boolean>{
 const until=Date.now()+(line.waitMs??0);
 for(;;){
  if(my!==epoch)return false;
  let r=await mp3(line.srcs);
  if(my!==epoch)return false;
  if(r==='fail')r=await tts(line);
  if(my!==epoch)return false;
  if(r==='done')return true;
  if(r==='fail')return false;
  const left=until-Date.now(); // blocked: click/tap ka intezaar
  if(left<=0||!(await nextGesture(left)))return false;
 }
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
