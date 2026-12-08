import {CalendarDays,Clock,Gift,MapPin} from 'lucide-react';import {party} from '../config';import {GoldenFrame} from './GoldenFrame';import {Header} from './Header';import {Dancers} from './Dancers';
export function InvitationPage({onGifts,onMap}:{onGifts:()=>void;onMap:()=>void}){
return <main className="flex flex-col items-center gap-5 px-7 pb-8 pt-[max(4rem,env(safe-area-inset-top))] text-center">
<Header/>
<p className="max-w-[320px] text-xl italic leading-snug">“{party.phrase}”</p>
<GoldenFrame className="flex w-full items-center justify-center gap-3 px-3 py-3 text-2xl italic font-semibold"><CalendarDays className="text-gold" size={22}/>{party.date}<span className="text-gold">|</span><Clock className="text-gold" size={22}/>{party.time}</GoldenFrame>
<p className="flex items-start gap-2 text-lg font-semibold italic"><MapPin className="mt-1 shrink-0 text-gold" size={18}/><span>{party.address}<br/>{party.venue}</span></p>
<h2 className="gold-text text-3xl font-semibold italic">Clique para interagir</h2>
<div className="grid w-full grid-cols-2 gap-4">
<GoldenFrame onClick={onMap} label="Local da festa" className="flex min-h-[96px] flex-col items-center justify-center gap-1 text-xl font-semibold italic"><MapPin className="text-gold" size={30}/>Local da festa</GoldenFrame>
<GoldenFrame onClick={onGifts} label="Lista de presentes" className="flex min-h-[96px] flex-col items-center justify-center gap-1 text-xl font-semibold italic"><Gift className="text-gold" size={30}/>Lista de presentes</GoldenFrame></div>
<Dancers/></main>}
