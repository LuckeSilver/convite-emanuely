import {ReactNode} from 'react';import {burst} from './MagicalParticles';import {audio} from '../audio';
export function GoldenFrame({children,className='',onClick,label}:{children:ReactNode;className?:string;onClick?:()=>void;label?:string}){
if(!onClick)return <div className={`gold-frame ${className}`}>{children}</div>;
return <button aria-label={label} className={`gold-frame active:scale-95 transition-transform ${className}`} onClick={e=>{const r=e.currentTarget.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);audio.sparkle();onClick()}}>{children}</button>}
