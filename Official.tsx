const SITE='https://interactup.in/';
const PROJECTS=[['Mystery audit','Store, branch and customer experience checks across cities'],['Fixed asset audit','Physical verification, tagging and location matching'],['Stock audit','Warehouse and retail inventory checks'],['Market and youth research','Field surveys, retail checks and consumer insights'],['Campus activation','Product launches and awareness drives on campuses'],['Corporate collaborations','Case leagues and managed competitions']];
const COLLEGE=[['Campus competitions','Build soft skills and leadership in every discipline'],['Research and development','Work with InteractUp on student support methods'],['Live projects','Industry projects brought to your campus'],['Internships','Pathways matched to schedules and specialisations'],['International delegation','Selected students join global delegate meets'],['Immersion programs','Flagship cohorts such as the New Delhi edition']];
const PEOPLE=[['Students','Leadership and future skills, CV and interview prep, live projects, internships, freelancing, volunteering and AI resources'],['Working professionals','Online and offline networking, domain circles, a saving and investment community, projects and freelancing'],['Startups and builders','Funding opportunities, startup summits, pitching competitions and a place to test new ideas']];
const FAQ=[['How can I practise for free?','Try the 30-second speaker booth, then join fluency batches, debates, extempore rounds and international meets.'],['Can people outside India join?','Yes. InteractUp International runs online monthly meets open to participants worldwide.'],['How does it help with stage fear?','Peer circles and gradually harder speaking rounds: JAM, debate, storytelling and theatre.'],['How can colleges or companies partner?','Colleges can open a chapter. Companies can work on events, youth engagement, research and audits.']];
const NEWS=[['Fluency batches','Mrs. Shweta Shukla’s small coaching batches opened Monday and Wednesday slots.'],['Bangalore meetup','Connect Circle announced an offline chapter meetup.'],['A community milestone','InteractUp celebrated crossing 5,000 members.']];
function Grid({items}:{items:string[][]}){return(<dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map(([a,b])=><div key={a} className="border-t border-white/20 pt-3"><dt className="font-bold">{a}</dt><dd>{b}</dd></div>)}</dl>)}
const More=({t,to}:{t:string;to:string})=><a className="mt-4 inline-block font-bold underline" href={SITE+to} target="_blank" rel="noreferrer">{t}</a>;
export default function Official(){
 return(<section id="official" className="px-5 py-20"><div className="mx-auto max-w-5xl">
  <p className="font-bold">Accelerating Potential</p>
  <h2 className="mt-2 text-3xl sm:text-5xl">You don’t have to be great to start, but you have to start to be great.</h2>
  <p className="mt-5 max-w-3xl">InteractUp is a 100% free global public speaking and leadership community for students of every discipline, working professionals and founders. Beat stage fear, practise impromptu speaking and debates, work on live projects and connect worldwide. 6,000+ members and 45+ campuses.</p>
  <h3 className="mt-16 text-2xl font-bold">Who it is for</h3><Grid items={PEOPLE}/>
  <h3 className="mt-16 text-2xl font-bold">Live projects</h3><Grid items={PROJECTS}/>
  <h3 className="mt-16 text-2xl font-bold">What partner colleges get</h3><Grid items={COLLEGE}/>
  <a className="mt-4 inline-block font-bold underline" href={SITE+'immersion.html'} target="_blank" rel="noreferrer">University Immersion Program, New Delhi Edition</a>
  <h3 className="mt-16 text-2xl font-bold">Certificate streaks</h3><p className="mt-3">Win speaking competitions and debates to move up levels and earn verifiable certificates. A loss pauses your streak and does not reset it.</p>
  <h3 className="mt-16 text-2xl font-bold">Announcements, May 2026</h3><Grid items={NEWS}/>
  <h3 className="mt-16 text-2xl font-bold">Gallery</h3><p className="mt-3">Masterclasses, mock press rounds, debates and offline chapter meetups.</p><More to="#gallery" t="See the gallery on interactup.in"/>
  <h3 className="mt-16 text-2xl font-bold">National Core Committee</h3><p className="mt-3">Student and alumni leaders who have guided InteractUp across tenures.</p><More to="#committee" t="Meet the committee on interactup.in"/>
  <h3 className="mt-16 text-2xl font-bold">Questions people ask</h3><Grid items={FAQ}/>
 </div></section>)}
