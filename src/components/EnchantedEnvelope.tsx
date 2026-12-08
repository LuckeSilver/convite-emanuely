import {motion} from 'framer-motion';import {ReactNode} from 'react';
const gold='1.5px solid #d9a840';
export function EnchantedEnvelope({phase,seal}:{phase:number;seal:ReactNode}){
const open=phase>=2,out=phase>=3;
return <div className="relative h-[190px] w-[290px]" style={{perspective:900}}>
<div className="absolute -inset-10 rounded-full blur-2xl pulse" style={{background:'radial-gradient(#e8bd5a55,transparent 65%)'}}/>
<div className="absolute inset-0 z-0 rounded-md" style={{background:'linear-gradient(160deg,#16275e,#0a1238)',border:gold,boxShadow:'0 20px 40px #000a'}}/>
<motion.div className="absolute left-3 right-3 top-3 z-[2] flex h-[170px] items-center justify-center rounded-sm border border-[#d9a840] bg-[#f6ead0]" initial={false}
animate={{y:out?-120:0,scale:phase>=4?2.6:1,opacity:phase>=4?0:1}} transition={{duration:phase>=4?1.1:1.4,ease:'easeInOut'}}>
<div className="flex flex-col items-center text-[#8a5c12]"><span className="font-script text-4xl leading-tight">Emanuely</span><span className="text-xl font-semibold italic">15 Anos!</span></div></motion.div>
<div className="absolute inset-0 z-[3]" style={{background:'linear-gradient(160deg,#1c3170,#0b1440)',clipPath:'polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)',borderBottom:gold}}/>
<div className="pointer-events-none absolute inset-0 z-[4] rounded-md" style={{borderLeft:gold,borderRight:gold,borderBottom:gold}}/>
<motion.div className="absolute left-0 top-0 h-[110px] w-full" initial={false} animate={{rotateX:open?-175:0}} transition={{duration:1.1,ease:'easeInOut'}}
style={{transformOrigin:'top',zIndex:open?0:5,background:'linear-gradient(180deg,#22398a,#122060)',clipPath:'polygon(0 0,100% 0,50% 100%)',backfaceVisibility:'visible'}}/>
<motion.div className="absolute left-1/2 top-[88px] z-10 -translate-x-1/2" animate={{opacity:phase>=1&&phase<2?1:phase>=2?0:1,scale:phase>=2?1.8:1}} transition={{duration:.7}}>{seal}</motion.div>
</div>}
