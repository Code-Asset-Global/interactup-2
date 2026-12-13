const WA='https://wa.me/918383848516?text=';
const GAINS=[
 {who:'For colleges',lead:'Your students practise speaking, leading and working on real assignments.',cta:'Start a campus chapter',msg:'Hello InteractUp, our college wants to open a campus chapter.',
  rows:[['Campus chapter','Student leaders run sessions and competitions on your campus'],['Skill practice','Debates, impromptu speaking, mock interviews and CV reviews'],['Exposure','Live projects, research and international delegations']]},
 {who:'For brands',lead:'Get work done by young people and meet them where they learn.',cta:'Discuss a brand project',msg:'Hello InteractUp, our company wants to discuss a partnership.',
  rows:[['Field work','Stock, mystery and fixed asset audits in multiple cities'],['Youth insight','Market research with a student audience'],['Campus presence','Activations, competitions and speaker sessions']]}];
// Dates InteractUp se confirm karke yahan update karein.
const EVENTS=[
 {t:'Core Skill Development Committee Selection Challenge',s:'Term: Sept 2026 to Aug 2027. Check with InteractUp whether entries are open.'},
 {t:'The Brand Architect Challenge',s:'Listed by InteractUp on Unstop. Date to be confirmed.'},
 {t:'LinkedIn Launchpad: Build Your Professional Brand',s:'Past competition. Registration closed 7 June 2026.'}];
export default function Partners(){
 return(<section id="partners" className="bg-white px-5 py-20 text-[#14213D]"><div className="mx-auto max-w-5xl">
  <h2 className="text-3xl font-bold sm:text-5xl">What you gain with InteractUp</h2>
  <div className="mt-10 grid gap-10 md:grid-cols-2">{GAINS.map(g=><div key={g.who} className="border-t-4 border-[#1F5AA6] pt-5">
   <h3 className="text-2xl font-bold">{g.who}</h3><p className="mt-2 text-slate-600">{g.lead}</p>
   <dl className="mt-5 space-y-4">{g.rows.map(([a,b])=><div key={a}><dt className="font-bold">{a}</dt><dd className="text-slate-600">{b}</dd></div>)}</dl>
   <a href={WA+encodeURIComponent(g.msg)} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-lg bg-[#14213D] px-5 py-3 font-bold text-white">{g.cta}</a></div>)}</div>
  <h2 className="mt-20 text-3xl font-bold">Events and opportunities</h2>
  <ul className="mt-6 divide-y divide-slate-200">{EVENTS.map(e=><li key={e.t} className="py-4"><b>{e.t}</b><p className="text-slate-600">{e.s}</p></li>)}</ul>
  <p className="mt-4">Latest updates: <a className="font-bold text-[#1F5AA6] underline" href="https://www.instagram.com/interactup/" target="_blank" rel="noreferrer">Instagram</a> and <a className="font-bold text-[#1F5AA6] underline" href="https://www.linkedin.com/company/interactup/" target="_blank" rel="noreferrer">LinkedIn</a></p>
 </div></section>)}
