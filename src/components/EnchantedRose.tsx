export function EnchantedRose({className='w-28'}:{className?:string}){
return <svg viewBox="0 0 120 160" className={className} aria-hidden>
<defs><radialGradient id="rg" cx="40%" cy="35%"><stop offset="0" stopColor="#ff4b4b"/><stop offset=".6" stopColor="#b3121f"/><stop offset="1" stopColor="#5a0610"/></radialGradient>
<radialGradient id="gl"><stop offset="0" stopColor="#ffd56a" stopOpacity=".55"/><stop offset="1" stopColor="#ffd56a" stopOpacity="0"/></radialGradient></defs>
<circle cx="60" cy="90" r="60" fill="url(#gl)" className="pulse" style={{transformOrigin:'60px 90px'}}/>
<path d="M25 132V72Q25 16 60 16Q95 16 95 72V132" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.55)" strokeWidth="1.2"/>
<circle cx="60" cy="11" r="4" fill="#e8bd5a"/><ellipse cx="60" cy="134" rx="42" ry="7" fill="#c8902c"/><ellipse cx="60" cy="130" rx="38" ry="4" fill="#f7dc8a"/>
<path d="M60 128Q56 104 60 84" stroke="#2f6b3a" strokeWidth="2.5" fill="none"/><path d="M58 108Q44 100 40 92Q54 94 58 108Z" fill="#2f6b3a"/>
<circle cx="60" cy="72" r="22" fill="url(#rg)"/><ellipse cx="50" cy="70" rx="11" ry="16" fill="#c4202c" transform="rotate(-20 50 70)"/><ellipse cx="70" cy="70" rx="11" ry="16" fill="#9b0f1b" transform="rotate(20 70 70)"/>
<path d="M52 64Q60 56 68 64Q66 76 60 76Q54 74 52 64Z" fill="#e0303c"/><path d="M56 66Q60 62 64 66" stroke="#5a0610" fill="none"/>
<path d="M82 128l5-2" stroke="#b3121f" strokeWidth="3"/></svg>}
