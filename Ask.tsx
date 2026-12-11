import {useState,FormEvent} from 'react';
// Formspree (formspree.io) ka form link yahan paste karein. Khali ho to question WhatsApp se jayega.
const ENDPOINT='';
const load=():string[]=>{try{return JSON.parse(localStorage.getItem('iu-q')||'[]')}catch{return []}};
const field='mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-amber-300 focus:ring-2 focus:ring-amber-300/40';
export default function Ask(){
 const [email,setEmail]=useState(''),[q,setQ]=useState(''),[list,setList]=useState(load),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
 async function send(e:FormEvent){
  e.preventDefault();const text=q.trim();if(!text)return;setBusy(true);setMsg('');
  try{
   if(ENDPOINT){
    const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({email,question:text})});
    if(!r.ok)throw 0;setMsg('Question sent. We will reply by email.');
   }else{
    window.open(`https://wa.me/918383848516?text=${encodeURIComponent(`Question: ${text}\nEmail: ${email}`)}`,'_blank','noopener');
    setMsg('WhatsApp opened. Press send there to finish.');
   }
   const next=[text,...list].slice(0,5);setList(next);setQ('');
   try{localStorage.setItem('iu-q',JSON.stringify(next))}catch{}
  }catch{setMsg('Could not send. Check your connection and try again.')}
  setBusy(false);
 }
 return(<section id="ask" className="px-5 py-20 text-white bg-[radial-gradient(circle_at_85%_0%,#8a8a3c66,transparent_45%),radial-gradient(circle_at_0%_60%,#a8482c55,transparent_45%),linear-gradient(#17142e,#0b0d1e)]">
  <div className="mx-auto max-w-2xl">
   <h2 className="text-center text-3xl sm:text-5xl font-bold">Ask us a question</h2>
   <p className="mt-3 text-center text-slate-300">Still curious about InteractUp? Send us a question or comment.</p>
   <form onSubmit={send} className="mt-8 rounded-3xl border border-amber-200/25 bg-white/5 p-6 sm:p-8 shadow-[0_0_60px_#ffb06633] backdrop-blur">
    <label className="block font-semibold">Email address
     <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className={field}/></label>
    <label className="mt-5 block font-semibold">Question or comment
     <textarea required maxLength={500} rows={5} value={q} onChange={e=>setQ(e.target.value)} placeholder="How do I start a campus chapter?" className={field}/></label>
    <p className="mt-1 text-right text-xs text-slate-400">{q.length}/500</p>
    <p className="mt-2 text-sm text-slate-300">Your email is used only to reply to you.</p>
    <button disabled={busy} className="mt-5 rounded-full bg-gradient-to-r from-amber-300 to-cyan-300 px-7 py-3 font-bold text-slate-900 transition hover:brightness-110 disabled:opacity-50">{busy?'Sending…':'Send question'}</button>
    <p className="mt-3 text-sm text-cyan-300" aria-live="polite">{msg}</p>
   </form>
   <details className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-5">
    <summary className="cursor-pointer font-semibold">Your recent questions</summary>
    {list.length?<ul className="mt-3 space-y-2">{list.map((t,i)=><li key={i} className="rounded-xl bg-white/10 p-3 break-words">{t}</li>)}</ul>:<p className="mt-3 text-sm text-slate-400">Questions you send from this device will show here.</p>}
   </details>
  </div></section>)}
