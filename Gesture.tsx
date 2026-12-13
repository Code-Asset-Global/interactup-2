import {useEffect,useRef,useState} from 'react';
// Haath upar wale hisse me = page upar, neeche wale hisse me = page neeche, beech me = ruk jao.
const LIB='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
export default function Gesture(){
 const [on,setOn]=useState(false),[msg,setMsg]=useState(''),video=useRef<HTMLVideoElement>(null);
 useEffect(()=>{
  if(!on)return;
  let stop=false,raf=0,stream:MediaStream|undefined,hand:any,last=0;
  (async()=>{
   try{
    setMsg('Starting camera…');
    stream=await navigator.mediaDevices.getUserMedia({video:{width:320,height:240,facingMode:'user'}});
    if(stop){stream.getTracks().forEach(t=>t.stop());return}
    const v=video.current!;v.srcObject=stream;await v.play();
    const url=LIB+'/vision_bundle.mjs',lib:any=await import(/* @vite-ignore */ url);
    const files=await lib.FilesetResolver.forVisionTasks(LIB+'/wasm');
    hand=await lib.HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:MODEL},runningMode:'VIDEO',numHands:1});
    if(stop){hand.close();return}
    setMsg('Show your hand: high to go up, low to go down.');
    const loop=(now:number)=>{
     raf=requestAnimationFrame(loop);
     if(now-last<50||v.readyState<2)return;last=now;
     const p=hand.detectForVideo(v,now).landmarks?.[0]?.[9]; // hatheli ka beech
     if(!p)return;
     const d=p.y<.38?p.y-.38:p.y>.62?p.y-.62:0;
     if(d)window.scrollBy({top:d*220,behavior:'instant' as ScrollBehavior});
    };
    raf=requestAnimationFrame(loop);
   }catch{setMsg('Hand control could not start. Allow camera access and check your internet.')}
  })();
  return()=>{stop=true;cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());hand?.close();setMsg('')};
 },[on]);
 return(<div className="fixed bottom-20 left-4 z-[9995] max-w-[220px] text-xs text-white">
  <video ref={video} muted playsInline className={on?'mb-2 w-40 -scale-x-100 rounded-lg border border-white/30':'hidden'}/>
  {on&&<p className="mb-2 rounded-lg bg-[#0e1830] p-2" aria-live="polite">{msg}</p>}
  <button onClick={()=>setOn(!on)} className="rounded-full border border-white/30 bg-[#0e1830] px-4 py-2 font-bold">{on?'✋ Stop hand control':'✋ Hand control'}</button>
 </div>);
}
