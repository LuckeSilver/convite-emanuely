export function WaxSeal({onClick,glow}:{onClick:()=>void;glow?:boolean}){
return <button aria-label="Tocar no selo para abrir o convite" onClick={onClick} className={`h-20 w-20 rounded-full ${glow?'':'pulse'}`} style={{filter:glow?'drop-shadow(0 0 30px #fff2b0)':undefined}}>
<svg viewBox="0 0 80 80"><defs><radialGradient id="wx" cx="35%" cy="30%"><stop offset="0" stopColor="#ffe9a0"/><stop offset=".55" stopColor="#d4a03a"/><stop offset="1" stopColor="#8a5c12"/></radialGradient></defs>
<path d="M40 3C55 2 60 10 70 15 78 28 76 36 74 48 68 66 56 76 40 77 24 77 10 68 6 52 2 38 6 22 16 12 24 6 32 4 40 3Z" fill="url(#wx)"/>
<circle cx="40" cy="40" r="27" fill="none" stroke="#7a4f0e" strokeWidth="1.5" opacity=".6"/>
<circle cx="40" cy="38" r="11" fill="#7a4f0e" opacity=".85"/><circle cx="40" cy="38" r="7" fill="#c8902c"/><path d="M40 33a5 5 0 1 1-5 5" stroke="#7a4f0e" fill="none" strokeWidth="1.5"/>
<path d="M40 49v14M40 56l-6-3M40 58l6-3" stroke="#7a4f0e" strokeWidth="2" fill="none"/></svg></button>}
