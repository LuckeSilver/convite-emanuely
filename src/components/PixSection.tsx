import {useState} from 'react';import {Copy} from 'lucide-react';import {AnimatePresence,motion} from 'framer-motion';import {party} from '../config';import {GoldenFrame} from './GoldenFrame';import {burst} from './MagicalParticles';
export function PixSection(){const [ok,setOk]=useState(false);const [img,setImg]=useState(true);
const copy=async(e:React.MouseEvent)=>{const r=e.currentTarget.getBoundingClientRect();
try{await navigator.clipboard.writeText(party.pixKey)}catch{const t=document.createElement('textarea');t.value=party.pixKey;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
burst(r.left+r.width/2,r.top);setOk(true);setTimeout(()=>setOk(false),2200)};
return <GoldenFrame className="w-full p-4 text-center"><h2 className="gold-text text-4xl italic font-semibold">Pix</h2>
<div className="mx-auto my-3 flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border-2 border-gold bg-white text-sm text-navy">
{img?<img src={party.qrImage} alt="QR Code Pix" className="h-full w-full object-contain" onError={()=>setImg(false)}/>:<span className="px-3">QR Code oficial<br/>em breve</span>}</div>
<p>Chave Pix:</p><p className="mx-auto my-1 w-fit rounded-full border border-gold px-5 py-1 text-2xl font-semibold">{party.pixDisplay}</p>
<p className="italic">{party.pixName}<br/>{party.bank}</p>
<button onClick={copy} className="gold-frame mx-auto mt-3 flex min-h-12 items-center gap-2 px-5 text-lg font-semibold"><Copy size={18} className="text-gold"/>Copiar chave Pix</button>
<AnimatePresence>{ok&&<motion.p role="status" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="gold-text mt-2 text-xl font-semibold">Chave Pix copiada!</motion.p>}</AnimatePresence></GoldenFrame>}
