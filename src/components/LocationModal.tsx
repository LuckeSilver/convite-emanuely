import {AnimatePresence,motion} from 'framer-motion';import {MapPin,Navigation,X} from 'lucide-react';import {party,wazeUrl} from '../config';
export function LocationModal({open,onClose}:{open:boolean;onClose:()=>void}){
const L=({href,t,I}:{href:string;t:string;I:typeof MapPin})=><a href={href} target="_blank" rel="noopener noreferrer" className="gold-frame flex min-h-14 items-center justify-center gap-3 text-xl font-semibold"><I size={22} className="text-gold"/>{t}</a>;
return <AnimatePresence>{open&&<motion.div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/70 p-5" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
<motion.div role="dialog" aria-modal className="gold-frame w-full max-w-[400px] p-6 text-center" initial={{scale:.85,y:20}} animate={{scale:1,y:0}} exit={{scale:.9,opacity:0}} onClick={e=>e.stopPropagation()}>
<button aria-label="Fechar" onClick={onClose} className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center text-gold"><X/></button>
<MapPin className="mx-auto text-gold" size={34}/><h2 className="gold-text mt-2 font-script text-4xl">Local da festa</h2>
<p className="mt-2 text-lg font-semibold">{party.venue}</p><p className="mb-5 italic">{party.address}</p>
<div className="flex flex-col gap-3"><L href={party.mapsUrl} t="Abrir no Google Maps" I={MapPin}/><L href={wazeUrl()} t="Abrir no Waze" I={Navigation}/></div>
</motion.div></motion.div>}</AnimatePresence>}
