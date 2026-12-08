import {useEffect,useRef,useState} from 'react';import {motion} from 'framer-motion';
import {EnchantedEnvelope} from './EnchantedEnvelope';import {WaxSeal} from './WaxSeal';import {EnchantedRose} from './EnchantedRose';
import {burst} from './MagicalParticles';import {audio} from '../audio';
export function MagicalIntro({onDone}:{onDone:()=>void}){
const [phase,setPhase]=useState(0);const t=useRef<number[]>([]);
useEffect(()=>()=>t.current.forEach(clearTimeout),[]);
const start=()=>{if(phase)return;audio.start();audio.sparkle();setPhase(1);
const at=(ms:number,fn:()=>void)=>t.current.push(window.setTimeout(fn,ms));
const mid=()=>burst(innerWidth/2,innerHeight/2);
at(900,()=>{mid();audio.sparkle();setPhase(2)});at(2000,()=>{audio.swell();setPhase(3)});
at(3400,()=>{mid();setPhase(4)});at(4600,()=>{mid();setPhase(5)});at(5800,onDone)};
return <motion.div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 px-4" style={{background:'radial-gradient(ellipse at 50% 30%,#0b1a4a,#050b1f 70%)'}} exit={{opacity:0}} transition={{duration:1}}>
<motion.p animate={{opacity:phase>=4?0:1}} className="gold-text shimmer max-w-[300px] text-center text-3xl font-semibold leading-tight">Um convite encantado espera por você</motion.p>
<EnchantedEnvelope phase={phase} seal={<WaxSeal onClick={start} glow={phase>=1}/>}/>
<motion.p animate={{opacity:phase?0:.85}} className="text-lg italic">Toque no selo para abrir</motion.p>
{phase>=4&&<motion.div className="absolute" initial={{opacity:0,scale:.5}} animate={{opacity:1,scale:1.4}} transition={{duration:1.2}}><EnchantedRose className="w-44"/></motion.div>}
{phase>=5&&<motion.div className="absolute h-40 w-40 rounded-full" style={{background:'radial-gradient(#ffe9a0,#e8bd5a55 50%,transparent 70%)'}} initial={{scale:0,opacity:.9}} animate={{scale:14,opacity:0}} transition={{duration:1.2}}/>}
<button onClick={onDone} className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 min-h-11 px-3 text-sm italic opacity-60">Pular animação</button>
</motion.div>}
