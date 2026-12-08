import {AnimatePresence,motion} from 'framer-motion';import {ReactNode} from 'react';
export function PageTransition({k,children}:{k:string;children:ReactNode}){
return <><AnimatePresence mode="wait"><motion.div key={k} initial={{opacity:0,filter:'blur(10px)'}} animate={{opacity:1,filter:'blur(0px)'}} exit={{opacity:0,filter:'blur(10px)'}} transition={{duration:.6}}>{children}</motion.div></AnimatePresence>
<AnimatePresence><motion.div key={'s'+k} className="pointer-events-none fixed inset-0 z-[45]" style={{background:'linear-gradient(100deg,transparent 30%,rgba(255,215,120,.45) 50%,transparent 70%)'}} initial={{x:'-100%'}} animate={{x:'100%'}} transition={{duration:1.1,ease:'easeInOut'}}/></AnimatePresence></>}
