import {party} from './config';
class Audio_{ctx?:AudioContext;music?:HTMLAudioElement;on=true;
start(){try{this.ctx??=new AudioContext();this.ctx.resume()}catch{}
if(!this.music){this.music=new Audio(party.music);this.music.loop=true;this.music.volume=.15}
if(this.on)this.music.play().catch(()=>{})}
toggle(){this.on=!this.on;if(this.on)this.music?.play().catch(()=>{});else this.music?.pause();return this.on}
tone(f:number,d:number,t=0,v=.04){if(!this.on||!this.ctx)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;
o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.05);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d)}
sparkle(){[1568,2093,2637,3136].forEach((f,i)=>this.tone(f,.6,i*.08,.025))}
swell(){[262,330,392,523,659].forEach((f,i)=>this.tone(f,2.4,i*.35,.035))}}
export const audio=new Audio_();
