import {useState} from 'react';import {Volume2,VolumeX} from 'lucide-react';import {audio} from '../audio';
export function AudioController(){const [on,setOn]=useState(true);
return <button aria-label={on?'Desativar som':'Ativar som'} onClick={()=>setOn(audio.toggle())} className="fixed right-3 top-[max(.75rem,env(safe-area-inset-top))] z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-gold bg-navy/80 text-gold">{on?<Volume2 size={20}/>:<VolumeX size={20}/>}</button>}
