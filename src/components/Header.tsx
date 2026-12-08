import {party} from '../config';import {EnchantedRose} from './EnchantedRose';
export function Header({compact}:{compact?:boolean}){
return <header className="flex flex-col items-center text-center"><EnchantedRose className={`${compact?'w-24':'w-36'} translate-y-[23px]`}/>
<h1 className={`gold-text shimmer -mt-3 py-1 font-script leading-[1.2] ${compact?'text-6xl':'text-7xl'}`}>{party.name}</h1>
<p className={`gold-text -mt-3 font-semibold ${compact?'text-3xl':'text-4xl'}`}>{party.age}</p></header>}
