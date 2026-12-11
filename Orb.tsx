import {useEffect,useRef} from 'react';

export default function Orb(){
 const cv=useRef<HTMLCanvasElement>(null);

 useEffect(()=>{
  const c=cv.current!,x=c.getContext('2d')!;
  const cols=['#7fd8d4','#e9d59a','#ffffff','#bff8ef'];
  const P=Array.from({length:110},(_,i)=>({a:Math.random()*6.283,sp:(.15+Math.random()*.55)*(Math.random()<.5?-1:1),R:.27+Math.random()*.22,tl:Math.random()*3.1416,ry:.25+Math.random()*.55,sz:.8+Math.random()*2.2,c:cols[i%4]}));
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let S=0,id=0,on=true,last=performance.now();
  const rs=()=>{S=c.clientWidth;const d=Math.min(devicePixelRatio,2);c.width=c.height=S*d;x.setTransform(d,0,0,d,0,0)};
  rs();addEventListener('resize',rs);
  const io=new IntersectionObserver(([e])=>{on=e.isIntersecting});io.observe(c);
  const draw=(now:number)=>{
   if(!still)id=requestAnimationFrame(draw);
   const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!on)return;if(!S)rs();if(!S)return;
   x.clearRect(0,0,S,S);x.globalCompositeOperation='lighter';
   P.forEach((q,j)=>{
    q.a+=q.sp*dt;
    const X=Math.cos(q.a)*q.R*S,Y=Math.sin(q.a)*q.R*S*q.ry,ct=Math.cos(q.tl),sn=Math.sin(q.tl);
    const px=S/2+X*ct-Y*sn,py=S/2+X*sn+Y*ct;
    x.fillStyle=q.c;x.globalAlpha=.55+.4*Math.sin(q.a*3+j);x.beginPath();x.arc(px,py,q.sz,0,6.283);x.fill();
    x.globalAlpha=.12;x.beginPath();x.arc(px,py,q.sz*3.2,0,6.283);x.fill();
   });
   x.globalAlpha=1;
  };
  id=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(id);io.disconnect();removeEventListener('resize',rs)};
 },[]);

 return(
  <div className="ai-orb" aria-hidden="true">
   <div className="ai-halo"/>
   <div className="ai-wave"/><div className="ai-wave"/><div className="ai-wave"/>
   <svg viewBox="0 0 400 400">
    <g className="ai-spin"><circle cx="200" cy="200" r="184" fill="none" stroke="#e9d59a" strokeWidth="2" strokeDasharray="2 12" opacity=".75"/></g>
    <g className="ai-spin2"><circle cx="200" cy="200" r="168" fill="none" stroke="#7fd8d4" strokeWidth="1.2" strokeDasharray="50 16 8 16" opacity=".6"/></g>
    <g className="ai-spin"><circle cx="200" cy="200" r="150" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="1 7" opacity=".4"/></g>
    <g transform="rotate(62 200 200)">
     <ellipse cx="200" cy="200" rx="170" ry="52" fill="none" stroke="#7fd8d4" strokeWidth="2.2" opacity=".9"/>
     <circle r="7" fill="#d9fff8"><animateMotion dur="6s" repeatCount="indefinite" path="M30,200 a170,52 0 1,0 340,0 a170,52 0 1,0 -340,0"/></circle>
    </g>
    <g transform="rotate(-38 200 200)">
     <ellipse cx="200" cy="200" rx="170" ry="52" fill="none" stroke="#e9d59a" strokeWidth="2.2" opacity=".9"/>
     <circle r="6" fill="#fffbe8"><animateMotion dur="8.5s" repeatCount="indefinite" path="M30,200 a170,52 0 1,1 340,0 a170,52 0 1,1 -340,0"/></circle>
    </g>
    <g transform="rotate(8 200 200)">
     <ellipse cx="200" cy="200" rx="170" ry="52" fill="none" stroke="#fff" strokeWidth="1" opacity=".3"/>
     <circle r="4" fill="#7fd8d4"><animateMotion dur="11s" repeatCount="indefinite" path="M30,200 a170,52 0 1,0 340,0 a170,52 0 1,0 -340,0"/></circle>
    </g>
    <circle className="ai-tw" cx="40" cy="96" r="3" fill="#fff"/>
    <circle className="ai-tw" cx="352" cy="120" r="2.4" fill="#e9d59a" style={{animationDelay:'.6s'}}/>
    <circle className="ai-tw" cx="320" cy="338" r="3" fill="#7fd8d4" style={{animationDelay:'1.1s'}}/>
    <circle className="ai-tw" cx="70" cy="320" r="2.4" fill="#fff" style={{animationDelay:'.3s'}}/>
   </svg>
   <div className="ai-plasma"/><div className="ai-gloss"/>
   <canvas ref={cv}/>
  </div>
 );
}
