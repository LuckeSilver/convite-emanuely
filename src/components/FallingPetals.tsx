import {useMemo} from 'react';
export function FallingPetals({n=9}:{n?:number}){
const ps=useMemo(()=>Array.from({length:n},(_,i)=>({l:Math.random()*100,d:Math.random()*14,t:12+Math.random()*10,dx:(Math.random()-.5)*120,s:10+Math.random()*8,i})),[n]);
return <>{ps.map(p=><svg key={p.i} aria-hidden className="petal" width={p.s} height={p.s*1.4} viewBox="0 0 10 14" style={{left:`${p.l}%`,animationDelay:`-${p.d}s`,animationDuration:`${p.t}s`,['--dx' as string]:`${p.dx}px`}}><path d="M5 0C10 4 10 10 5 14 0 10 0 4 5 0Z" fill="#a50f1c"/></svg>)}</>}
