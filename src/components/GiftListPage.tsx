import {ArrowLeft,BookOpen,Brush,Footprints,Gem,Gift,Link2,PawPrint,Shirt,FlaskConical} from 'lucide-react';import {party} from '../config';import {GoldenFrame} from './GoldenFrame';import {Header} from './Header';import {PixSection} from './PixSection';import {Dancers} from './Dancers';
const I={shirt:Shirt,book:BookOpen,paw:PawPrint,perfume:FlaskConical,shoe:Footprints,gem:Gem,chain:Link2,brush:Brush} as Record<string,typeof Gift>;
export function GiftListPage({onBack}:{onBack:()=>void}){
return <main className="flex flex-col items-center gap-5 px-6 pb-8 pt-[max(4rem,env(safe-area-inset-top))]">
<Header compact/>
<GoldenFrame className="flex w-full items-center justify-center gap-3 py-3 text-3xl font-semibold italic"><Gift className="text-gold"/>Lista de Presentes</GoldenFrame>
<ul className="grid w-full grid-cols-2 gap-3">{party.gifts.map(([k,t,n])=>{const Ic=I[k];return <li key={t}><GoldenFrame className="flex min-h-[76px] items-center gap-2 px-3 py-2"><Ic className="shrink-0 text-gold" size={30}/><span className="min-w-0 break-words text-left text-lg font-semibold italic leading-tight">{t.replace('/',' / ')}{n&&<small className="block text-base font-medium">{n}</small>}</span></GoldenFrame></li>})}</ul>
<PixSection/>
<GoldenFrame onClick={onBack} label="Voltar ao convite" className="flex min-h-12 items-center gap-2 px-6 text-xl font-semibold italic"><ArrowLeft className="text-gold" size={20}/>Voltar ao convite</GoldenFrame>
<Dancers/></main>}
