import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {say,ACCESS,holdForIntro,extendIntro,releaseIntro,typeTick,unlockAudio} from './voice';

/* ================== HACKER + RUBIK'S CUBE OPENING INTRO ==================
 * 1) HACK  : matrix rain + terminal me code type hota hai -> ACCESS GRANTED (+ "Access granted" voice, voice.ts se)
 * 2) SOLVE : Rubik's cube scramble hoke khud solve hota hai, neeche InteractUp aata hai
 * 3) OPEN  : screen beech se darwaze ki tarah khulti hai aur galaxy page dikhta hai
 * Timing yahin se badal sakte ho:
 */
const SCRAMBLE=8;       // cube kitni moves se scramble hoga (aur utni hi se solve)
const HOLD_MS=1000;     // hack ke baad scrambled cube kitni der ruka rahe
const MOVE_SLOW=820;    // pehli move kitne ms ki ho
const MOVE_FAST=560;    // aakhri move kitne ms ki ho
const DONE_MS=1700;     // solve ke baad celebration kitni der chale, phir darwaze khulte hain

// Terminal me jo likha jayega (cmd = command, code = code, out = output). Apna text yahan badal do.
type Ln={k:'cmd'|'out'|'code';s:string};
const SCRIPT:Ln[]=[
 {k:'cmd',s:'$ ssh root@interactup.universe'},
 {k:'out',s:'> handshake ........ OK'},
 {k:'cmd',s:'$ ./unlock --people 6000 --campuses 45'},
 {k:'code',s:'const universe = await connect(everyone);'},
 {k:'code',s:'ecosystem.forEach(n => n.link(n.next()));'},
 {k:'out',s:'> bypassing stage fear ...... done'},
 {k:'out',s:'> decrypting cubelets ....... 27/27'},
];

type Axis='x'|'y'|'z';
type Move={a:Axis;l:number;d:number};

// Site ke hi colors: cyan, violet, white, amber, emerald, pink
const FACES:[number[],string][]=[
 [[1,0,0],'#65D9FF'],[[-1,0,0],'#A78BFA'],
 [[0,1,0],'#F5F7FC'],[[0,-1,0],'#FBBF24'],
 [[0,0,1],'#34D399'],[[0,0,-1],'#F472B6']];

const ease=(k:number)=>-(Math.cos(Math.PI*k)-1)/2; // smooth sine ease
const back=(x:number)=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};

function roundedSquare(w:number,r:number){
 const s=new T.Shape(),h=w/2;
 s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);
 s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);
 s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);
 s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);
 return new T.ShapeGeometry(s);
}

/* ---------- Terminal jisme code type hota hai ---------- */
function Hack({off,armed,onDone}:{off:boolean;armed:boolean;onDone:()=>void}){
 const [lines,setLines]=useState<Ln[]>([]),[granted,setGranted]=useState(false);
 const done=useRef(onDone);done.current=onDone;
 const shown=useRef(!off);shown.current=!off; // skip ho gaya ya hack chhup gaya to voice na bole
 useEffect(()=>{
  if(!armed)return; // pehle "TAP TO ENTER" - browser click ke bina awaaz allow nahi karta
  let dead=false;const timers:number[]=[];
  const wait=(ms:number)=>new Promise<void>(ok=>{timers.push(window.setTimeout(ok,ms))});
  const setLast=(ln:Ln,s:string)=>setLines(p=>{const q=p.slice();q[q.length-1]={k:ln.k,s};return q});
  (async()=>{
   await unlockAudio(); // tap ke baad audio pakka chalu, phir typing shuru
   await wait(350);
   for(const ln of SCRIPT){
    if(dead)return;
    setLines(p=>[...p,{k:ln.k,s:''}]);
    if(ln.k==='out'){await wait(230);setLast(ln,ln.s);typeTick(true);await wait(140);continue}
    for(let i=1;i<=ln.s.length;i++){if(dead)return;setLast(ln,ln.s.slice(0,i));if(ln.s[i-1]!==' ')typeTick();await wait(ln.k==='cmd'?24:10+Math.random()*10)}
    typeTick(true);await wait(170);
   }
   if(dead||!shown.current)return;
   setGranted(true);
   say(ACCESS).finally(releaseIntro); // "Access granted" bolo; khatam hote hi welcome voice ko aage badhne do
   await wait(1000);
   if(!dead)done.current();
  })();
  return()=>{dead=true;timers.forEach(clearTimeout);releaseIntro()};
 },[armed]);
 return(<div className={`rx-hack${granted?' g':''}${off?' off':''}`}>
  <div className="rx-term">
   <div className="rx-tbar"><i/><i/><i/><span>root@interactup:~</span></div>
   <pre>{lines.map((l,k)=><div key={k} className={'l-'+l.k}>{l.s}{k===lines.length-1&&!granted&&<span className="rx-cur"/>}</div>)}</pre>
  </div>
  {granted&&<div className="rx-grant" data-t="ACCESS GRANTED">ACCESS GRANTED</div>}
 </div>);
}

export default function RubikIntro({onReveal,onComplete}:{onReveal:()=>void;onComplete:()=>void}){
 const box=useRef<HTMLDivElement>(null),rain=useRef<HTMLCanvasElement>(null);
 const [pct,setPct]=useState(0),[phase,setPhase]=useState<'hack'|'solve'|'done'|'exit'>('hack'),[hackOn,setHackOn]=useState(true);
 const cb=useRef({onReveal,onComplete});cb.current={onReveal,onComplete};
 const skip=useRef<()=>void>(()=>{});
 // TAP TO ENTER gate HAMESHA dikhega (pehle yahan userActivation / reduced-motion check tha, jis wajah se gate skip ho jata tha).
 const [armed,setArmed]=useState(false);
 const armedRef=useRef(false),fallback=useRef(false); // fallback = WebGL/reduced-motion: cube nahi, par gate phir bhi dikhega
 const arm=()=>{if(armedRef.current)return;armedRef.current=true;unlockAudio().then(()=>typeTick(true));setArmed(true);extendIntro(25000)};
 // Enter / Space dabane se bhi gate khul jaye
 useEffect(()=>{if(armed)return;const k=(e:KeyboardEvent)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();arm()}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[armed]);
 const begin=useRef(-1); // cube timeline kab shuru hui (hack khatam hone par set hota hai)
 // intro chal raha hai: welcome voice ko ACCESS GRANTED ke baad tak roke rakho (voice.ts dekho)
 useLayoutEffect(()=>{holdForIntro(armed?25000:300000);return releaseIntro},[]); // gate ke waqt lamba hold, tap ke baad 25s

 const hackDone=()=>{begin.current=performance.now();
  if(fallback.current){setPct(100);setPhase('done');window.setTimeout(()=>skip.current(),1800);return}
  setPhase(p=>p==='hack'?'solve':p)};
 useEffect(()=>{if(phase==='hack')return;const t=window.setTimeout(()=>setHackOn(false),900);return()=>clearTimeout(t)},[phase]);

 /* ---------- matrix rain ---------- */
 useEffect(()=>{
  const c=rain.current!,x=c.getContext('2d')!;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chars='01アイウエオカキクケコサシスセソ{}<>/;=+*#$%&'.split(''),FS=18,pal=['#65D9FF','#65D9FF','#65D9FF','#A78BFA','#FF4FD8','#E9D59A'];
  let cols=0,drops:number[]=[],cc:string[]=[],id=0,last=0;
  const rs=()=>{const d=Math.min(devicePixelRatio,2);c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0);
   cols=Math.ceil(innerWidth/FS);drops=Array.from({length:cols},()=>Math.random()*-30);cc=Array.from({length:cols},()=>pal[Math.floor(Math.random()*pal.length)])};
  rs();addEventListener('resize',rs);
  const draw=(now:number)=>{
   id=requestAnimationFrame(draw);if(now-last<50)return;last=now;
   x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.13)';x.fillRect(0,0,innerWidth,innerHeight);
   x.globalCompositeOperation='source-over';x.font=`${FS-2}px "JetBrains Mono",monospace`;
   for(let i=0;i<cols;i++){
    const y=drops[i]*FS;
    if(y>0){x.fillStyle='#eafcff';x.fillText(chars[Math.floor(Math.random()*chars.length)],i*FS,y);}
    if(y>FS){x.fillStyle=cc[i];x.fillText(chars[Math.floor(Math.random()*chars.length)],i*FS,y-FS)}
    if(y>innerHeight&&Math.random()>.965){drops[i]=Math.random()*-12;cc[i]=pal[Math.floor(Math.random()*pal.length)]}
    drops[i]+=1;
   }
  };
  if(still)return()=>removeEventListener('resize',rs);
  id=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',rs)};
 },[]);

 /* ---------- 3D Rubik's cube ---------- */
 useEffect(()=>{
  const el=box.current!;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dead=false,left=false,id=0,lastP=-1;
  const timers:number[]=[];
  const later=(f:()=>void,ms:number)=>{timers.push(window.setTimeout(f,ms))};
  const prevOv=document.body.style.overflow;document.body.style.overflow='hidden';
  const progress=(f:number)=>{const p=Math.round(f*100);if(p!==lastP){lastP=p;setPct(p)}};

  // Bahar: galaxy mount karo (onReveal), darwaze khulein, phir overlay hata do (onComplete)
  const leave=()=>{
   if(left||dead)return;left=true;
   document.body.style.overflow=prevOv;
   setPhase('exit');cb.current.onReveal();window.dispatchEvent(new Event('iu-reveal')); // song shuru karne ka signal
   later(()=>cb.current.onComplete(),1800);
  };
  skip.current=leave;
  const cleanup=()=>{dead=true;timers.forEach(clearTimeout);cancelAnimationFrame(id);if(!left)document.body.style.overflow=prevOv};

  let r:T.WebGLRenderer;
  try{r=new T.WebGLRenderer({antialias:true,alpha:true})}
  catch{ // WebGL nahi chala -> bina cube ke sirf wordmark dikha ke aage badho
   fallback.current=true;return cleanup; // gate + hack phir bhi chalenge, 'done' hack ke baad hackDone me hota hai
  }
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,300);
  const dir=new T.Vector3(.55,.5,.7).normalize();
  const size=()=>{
   const w=el.clientWidth||innerWidth,h=el.clientHeight||innerHeight;
   r.setSize(w,h);cam.aspect=w/h;
   // cube screen ka ~40% rahe, patli (mobile) screen pe bhi poora dikhe
   const vh=Math.max(12.6,6.6/cam.aspect),d=vh/(2*Math.tan(18*Math.PI/180));
   cam.position.copy(dir).multiplyScalar(d);cam.lookAt(0,0,0);
   // cube ko thoda upar shift karo taaki neeche InteractUp ki jagah bane
   cam.setViewOffset(w,h,0,h*.12,w,h);cam.updateProjectionMatrix();
   if(still)r.render(scene,cam);
  };

  // studio-jaisi reflections: cube ki body aur stickers pe asli chamak aati hai
  const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  scene.add(new T.HemisphereLight(0xffffff,0x302060,.7));
  const l1=new T.PointLight(0x65d9ff,70);l1.position.set(6,5,6);scene.add(l1);
  const l2=new T.PointLight(0xff4fd8,50);l2.position.set(-6,-3,5);scene.add(l2);

  // glow dot texture (stars + burst ke liye)
  const dc=document.createElement('canvas');dc.width=dc.height=64;
  const dx=dc.getContext('2d')!,dg=dx.createRadialGradient(32,32,0,32,32,32);
  dg.addColorStop(0,'#fff');dg.addColorStop(.3,'#ffffffcc');dg.addColorStop(1,'#fff0');dx.fillStyle=dg;dx.fillRect(0,0,64,64);
  const dot=new T.CanvasTexture(dc);

  // stars
  const sp=new Float32Array(900*3);
  for(let i=0;i<900;i++){const v=new T.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(30+Math.random()*60);sp.set([v.x,v.y,v.z],i*3)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));
  const stars=new T.Points(sg,new T.PointsMaterial({color:0xbfe6ff,size:.9,map:dot,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}));
  scene.add(stars);

  // orbit rings + beads (Orb jaisa feel)
  const rings=[[4.4,0x7fd8d4,1.25,.5],[5.1,0xe9d59a,1.9,-.38],[5.9,0xa78bfa,.55,.28]].map(([rad,col,tilt,sp2])=>{
   const g=new T.Group();g.rotation.x=tilt;scene.add(g);
   const m=new T.Mesh(new T.TorusGeometry(rad,.016,8,180),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.7}));g.add(m);
   const b=new T.Mesh(new T.SphereGeometry(.1,14,14),new T.MeshBasicMaterial({color:col}));b.position.x=rad;m.add(b);
   return {m,sp:sp2};
  });

  // ---------- Rubik's cube ----------
  const cube=new T.Group();scene.add(cube);
  const body=new T.MeshStandardMaterial({color:0x0a0f26,metalness:.7,roughness:.26});
  const bodyG=new RoundedBoxGeometry(.97,.97,.97,5,.1),stickG=roundedSquare(.8,.15);
  const mats=FACES.map(([,c])=>new T.MeshPhysicalMaterial({color:c,emissive:c,emissiveIntensity:.32,roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.1}));
  const cubies:T.Group[]=[],Z=new T.Vector3(0,0,1);
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){
   const g=new T.Group();g.position.set(x,y,z);g.add(new T.Mesh(bodyG,body));
   FACES.forEach(([n,],k)=>{
    if(n[0]*x+n[1]*y+n[2]*z!==1)return;
    const nv=new T.Vector3(n[0],n[1],n[2]),s=new T.Mesh(stickG,mats[k]);
    s.quaternion.setFromUnitVectors(Z,nv);s.position.copy(nv).multiplyScalar(.4865);g.add(s);
   });
   cube.add(g);cubies.push(g);
  }

  const pick=(m:Move)=>cubies.filter(c=>Math.round(c.position[m.a])===m.l);
  const snap=(c:T.Object3D)=>{
   c.position.set(Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z));
   const mt=new T.Matrix4().makeRotationFromQuaternion(c.quaternion);
   mt.elements=mt.elements.map(v=>Math.round(v)+0);
   c.quaternion.setFromRotationMatrix(mt);
  };
  const applyNow=(m:Move)=>{
   const p=new T.Group();cube.add(p);const sel=pick(m);sel.forEach(c=>p.attach(c));
   p.rotation[m.a]=m.d*Math.PI/2;p.updateMatrixWorld(true);
   sel.forEach(c=>{cube.attach(c);snap(c)});cube.remove(p);
  };

  // scramble (turant) -> solve = bilkul ulti moves, isliye cube sach me solve hota hai
  const axes:Axis[]=['x','y','z'],layers=[-1,1,-1,1,0],scr:Move[]=[];
  let lastKey='';
  while(!still&&scr.length<SCRAMBLE){
   const a=axes[Math.floor(Math.random()*3)],l=layers[Math.floor(Math.random()*5)],key=a+l;
   if(key===lastKey)continue;lastKey=key;scr.push({a,l,d:Math.random()<.5?1:-1});
  }
  scr.forEach(applyNow);
  const sol:Move[]=scr.slice().reverse().map(m=>({a:m.a,l:m.l,d:-m.d}));

  // celebration burst
  const BN=170,bp=new Float32Array(BN*3),bv=new Float32Array(BN*3);
  for(let i=0;i<BN;i++){const v=new T.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(3+Math.random()*7);bv.set([v.x,v.y,v.z],i*3)}
  const bg=new T.BufferGeometry(),bAttr=new T.BufferAttribute(bp,3);bg.setAttribute('position',bAttr);
  const bm=new T.PointsMaterial({color:0xffffff,size:.45,map:dot,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
  scene.add(new T.Points(bg,bm));

  size();addEventListener('resize',size);
  r.compile(scene,cam); // shaders pehle hi bana lo, taaki cube aate waqt atke nahi

  const finish=(now:number)=>{ // solve complete
   state=2;doneAt=now;setPct(100);setPhase('done');later(leave,DONE_MS);
  };

  let t=0,last=performance.now(),state=0,i=0,nextAt=0,doneAt=0,cur:any=null;
  const loop=(now:number)=>{
   id=requestAnimationFrame(loop);
   if(begin.current<0){last=now;return} // abhi hack chal raha hai
   const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;

   if(state===0&&now-begin.current>HOLD_MS){state=1;nextAt=now}
   if(state===1){
    if(cur){
     const k=Math.min(1,(now-cur.t0)/cur.dur);
     cur.p.rotation[cur.m.a]=cur.m.d*Math.PI/2*ease(k);
     if(k>=1){
      cur.p.rotation[cur.m.a]=cur.m.d*Math.PI/2;cur.p.updateMatrixWorld(true);
      cur.sel.forEach((c:T.Object3D)=>{cube.attach(c);snap(c)});cube.remove(cur.p);
      cur=null;i++;nextAt=now+30;progress(i/sol.length);
     }
    }else if(now>=nextAt){
     if(i>=sol.length)finish(now);
     else{
      const m=sol[i],p=new T.Group();cube.add(p);const sel=pick(m);sel.forEach(c=>p.attach(c));
      cur={m,p,sel,t0:now,dur:MOVE_SLOW-(MOVE_SLOW-MOVE_FAST)*(i/Math.max(1,sol.length-1))};
     }
    }
   }

   // cube: andar aate hue grow + spin, solve ke baad pulse
   let sc=Math.max(.001,back(Math.min(1,t/.9)));
   if(state===2){
    const k=Math.min(1,(now-doneAt)/1500);
    sc*=1+.13*Math.sin(Math.PI*Math.min(1,k*2.2));
    mats.forEach(m=>m.emissiveIntensity=.32+1.4*Math.max(0,1-k*1.4));
    l1.intensity=70+160*Math.max(0,1-k*1.5);
    bm.opacity=Math.max(0,1-k*1.1);
    for(let j=0;j<BN*3;j++){bp[j]+=bv[j]*dt;bv[j]*=.985}
    bAttr.needsUpdate=true;
   }
   cube.scale.setScalar(sc);
   cube.rotation.y=t*.45-(1-Math.min(1,t/.9))*Math.PI;
   cube.rotation.x=Math.sin(t*.6)*.22;
   const spin=state===2?3:1;
   rings.forEach(o=>o.m.rotation.z+=o.sp*dt*spin);
   stars.rotation.y=t*.02;
   r.render(scene,cam);
  };

  if(still){ // reduced motion: hack skip, solved cube dikhao, animation nahi
   cube.rotation.set(.35,-.6,0);r.render(scene,cam);fallback.current=true;
  }else id=requestAnimationFrame(loop);

  return()=>{
   cleanup();removeEventListener('resize',size);
   pm.dispose();r.dispose();r.domElement.remove();
  };
 },[]);

 const status=pct>=100?'Welcome to InteractUp':pct>=67?'Unlocking possibilities…':pct>=34?'Connecting people…':'Aligning the universe…';
 const L=(s:string,off:number,cls='')=>s.split('').map((c,k)=><b key={off+k} className={cls} style={{['--i' as any]:off+k}} aria-hidden="true">{c}</b>);

 return(<div className={`rx rx-ph-${phase}`} role="dialog" aria-label="InteractUp is loading">
  <div className="rx-door t"/><div className="rx-door b"/>
  <canvas ref={rain} className="rx-rain" aria-hidden="true"/>
  {phase!=='hack'&&<div className="rx-halo"/>}
  <div ref={box} className="rx-gl" aria-hidden="true"/>
  {hackOn&&<Hack off={phase!=='hack'} armed={armed} onDone={hackDone}/>}
  {!armed&&phase==='hack'&&<button className="rx-enter" autoFocus onClick={arm}>▶ TAP TO ENTER<small>🔊 sound on</small></button>}
  {phase!=='hack'&&<div className="rx-ui">
   <h1 className="rx-title" aria-label="InteractUp">{L('Interact',0)}{L('Up',8,'up')}</h1>
   <div className="rx-rule"/>
   <p className="rx-tag">A WORLD OF PEOPLE · A UNIVERSE OF POSSIBILITIES</p>
   <div className="rx-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><i style={{width:pct+'%'}}/></div>
   <p className="rx-status" aria-live="polite">{status}</p>
  </div>}
  <div className="rx-seam"/>
  <button className="rx-skip" onClick={()=>skip.current()}>SKIP <span aria-hidden="true">→</span></button>
 </div>);
}
