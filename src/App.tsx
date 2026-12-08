import {useEffect,useState} from 'react';import {AnimatePresence} from 'framer-motion';
import {MagicalParticles} from './components/MagicalParticles';import {FallingPetals} from './components/FallingPetals';import {MagicalIntro} from './components/MagicalIntro';
import {InvitationPage} from './components/InvitationPage';import {GiftListPage} from './components/GiftListPage';import {LocationModal} from './components/LocationModal';
import {PageTransition} from './components/PageTransition';import {AudioController} from './components/AudioController';import {Corner} from './components/Corner';
function Scene(){return <div aria-hidden className="fixed inset-0 -z-0" style={{background:'radial-gradient(ellipse at 50% 15%,#0f2057,#050b1f 70%)'}}>
{Array.from({length:30},(_,i)=><i key={i} className="twinkle absolute h-[2px] w-[2px] rounded-full bg-[#fff3c4]" style={{left:`${(i*37)%100}%`,top:`${(i*53)%45}%`,animationDelay:`${i%7}s`}}/>)}
<div className="mx-auto h-full max-w-[480px] relative">
<div className="absolute right-8 top-10 h-16 w-16 rounded-full" style={{background:'radial-gradient(#fffbe8,#cfd8f0)',boxShadow:'0 0 40px #aab8ff88'}}/>
<div className="drift absolute left-0 top-16 h-6 w-40 rounded-full bg-[#1a2a6a]/40 blur-md"/>
<svg viewBox="0 0 400 200" className="absolute left-0 top-16 w-full opacity-80"><g fill="#0a1233"><rect x="120" y="90" width="160" height="110"/><rect x="180" y="30" width="40" height="100"/><path d="M180 30l20-30 20 30zM125 90l15-40 15 40zM245 90l15-40 15 40z"/><rect x="130" y="70" width="20" height="40"/><rect x="250" y="70" width="20" height="40"/><path d="M60 200l20-90 20 90zM300 200l20-100 20 100z"/></g>
<g fill="#ffd56a">{[[190,60],[205,60],[190,90],[205,100],[140,110],[255,110],[170,130],[225,130]].map(([x,y],i)=><rect key={i} x={x} y={y} width="4" height="7"/>)}</g></svg></div></div>}
export default function App(){
const [intro,setIntro]=useState(()=>sessionStorage.getItem('intro')!=='1');
const [page,setPage]=useState<'invite'|'gifts'>('invite');const [map,setMap]=useState(false);
useEffect(()=>{window.scrollTo(0,0)},[page]);
const done=()=>{sessionStorage.setItem('intro','1');setIntro(false)};
return <div className="relative min-h-dvh overflow-x-hidden bg-navy"><Scene/><MagicalParticles/><FallingPetals/><AudioController/>
<AnimatePresence>{intro&&<MagicalIntro key="i" onDone={done}/>}</AnimatePresence>
{!intro&&<div className="relative z-10 mx-auto min-h-dvh w-full max-w-[480px]">
<div className="pointer-events-none absolute inset-2 z-20 rounded-lg border border-gold/60"/>
<Corner cls="left-0 top-0"/><Corner cls="right-0 top-0 -scale-x-100"/><Corner cls="bottom-0 left-0 -scale-y-100"/><Corner cls="bottom-0 right-0 -scale-100"/>
<PageTransition k={page}>{page==='invite'?<InvitationPage onGifts={()=>setPage('gifts')} onMap={()=>setMap(true)}/>:<GiftListPage onBack={()=>setPage('invite')}/>}</PageTransition></div>}
<LocationModal open={map} onClose={()=>setMap(false)}/></div>}
