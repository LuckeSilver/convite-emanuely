import {useEffect,useRef} from 'react';
export const burst=(x:number,y:number)=>window.dispatchEvent(new CustomEvent('magic-burst',{detail:{x,y}}));
type P={x:number;y:number;vx:number;vy:number;r:number;a:number;life:number;max:number};
export function MagicalParticles({count=36}:{count?:number}){
const ref=useRef<HTMLCanvasElement>(null);
useEffect(()=>{const c=ref.current!,x=c.getContext('2d')!,dpr=Math.min(devicePixelRatio,2);let w=0,h=0,raf=0;
const rs=()=>{w=c.clientWidth;h=c.clientHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mk=():P=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.15,vy:-.1-Math.random()*.25,r:.6+Math.random()*1.8,a:Math.random()*6.28,life:0,max:0});
const ps=Array.from({length:count},mk),bs:P[]=[];
const onB=(e:Event)=>{const d=(e as CustomEvent).detail;for(let i=0;i<30;i++){const a=Math.random()*6.28,s=1+Math.random()*3;bs.push({x:d.x,y:d.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:1+Math.random()*2,a:0,life:0,max:50+Math.random()*30})}};
addEventListener('magic-burst',onB);
const dot=(p:P,al:number)=>{x.beginPath();x.fillStyle=`rgba(255,215,120,${al})`;x.shadowColor='#f5c451';x.shadowBlur=8;x.arc(p.x,p.y,p.r,0,6.28);x.fill()};
const draw=()=>{raf=requestAnimationFrame(draw);if(document.hidden)return;x.clearRect(0,0,w,h);
for(const p of ps){if(!reduce){p.x+=p.vx+Math.sin(p.a)*.1;p.y+=p.vy;p.a+=.02}if(p.y<-5){p.y=h+5;p.x=Math.random()*w}dot(p,.5+.5*Math.sin(p.a*2))}
for(let i=bs.length-1;i>=0;i--){const p=bs[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.96;p.vy*=.96;if(++p.life>p.max){bs.splice(i,1);continue}dot(p,1-p.life/p.max)}};
draw();return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);removeEventListener('magic-burst',onB)}},[count]);
return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full"/>}
