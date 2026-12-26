/* eslint-disable no-empty, no-unused-vars */
/* Pantalla de película: prólogo, títulos de acto, código de tiempo y visor.
 * Para cambiar la historia basta con editar ACTOS (id = sección donde empieza el acto).
 * La última palabra de cada título va en turquesa. */
import { ritmo } from './laminas.js';
import { rotulo } from './guia.js';
import { dibujaViaje, createHilo } from './hilo.js';
export const ACTOS=[
 {id:'s0',n:'I',es:'La idea',en:'The idea'},
 {id:'s1r',n:'II',es:'Tres rostros',en:'Three faces'},
 {id:'sc',n:'III',es:'Se hace real',en:'It becomes real'},
 {id:'s2',n:'IV',es:'La prueba',en:'The proof'},
 {id:'s2a',n:'V',es:'En acción',en:'In action'},
 {id:'s2b',n:'VI',es:'Juega',en:'Play'},
 {id:'s3',n:'VII',es:'El camino',en:'The journey'},
 {id:'fin',n:'VIII',es:'Tu proyecto',en:'Your project'}];
const ENTRA=.42;/* cuánto scroll (en pantallas) dura la apertura de cada escena; igual que --entra en actos.css */
const DUR=150,FPS=24,KEY='jscm-prologo';/* duración ficticia de la película, en segundos */
const TX={es:{act:'Acto',q:'¿Qué hay dentro de una <em>idea?</em>',go:'Toca o desplázate para empezar',ps:'Entrar con sonido'},
 en:{act:'Act',q:"What's inside an <em>idea?</em>",go:'Tap or scroll to begin',ps:'Enter with sound'}};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p2=n=>String(n).padStart(2,'0');
const tc=s=>{const f=Math.floor(s*FPS);return p2(Math.floor(s/3600))+':'+p2(Math.floor(s/60)%60)+':'+p2(Math.floor(s)%60)+':'+p2(f%FPS)};
const last=t=>{const w=t.split(' '),l=w.pop();return (w.length?w.join(' ')+' ':'')+'<em>'+l+'</em>'};
const el=(c,h='')=>{const e=document.createElement('div');e.className=c;e.setAttribute('aria-hidden','true');e.innerHTML=h;return e};

export function createActos(root,{aw}){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=760;
const L=()=>document.documentElement.lang==='en'?'en':'es';
let alive=true,cur=-1,shown=-1,lastY=scrollY,raf=0,vraf=0,pro=null,proRaf=0,proT=0;
const secs=ACTOS.map(a=>root.querySelector('#'+a.id));
/* franja dentro del flujo: solo se ve en móvil y con movimiento reducido */
const bands=ACTOS.map((a,i)=>{if(!i||!secs[i])return null;const b=el('ac-band','<canvas></canvas><span></span><b class="disp"></b>');secs[i].insertBefore(b,secs[i].firstChild);return b});
const card=el('ac-card','<u class="t"></u><u class="b"></u><canvas></canvas><div class="ac-in"><span></span><b class="disp"></b></div>');
const hud=el('ac-hud','<span class="ac-a"><i></i><b></b></span><span class="ac-t">00:00:00:00</span>');
root.append(card,hud);
const cS=card.querySelector('span'),cB=card.querySelector('b'),cv=card.querySelector('canvas'),tin=card.querySelector('.ac-in'),hB=hud.querySelector('b'),hT=hud.querySelector('.ac-t');
const hilo=reduce?null:createHilo(root);let sIn=null,sOut=null;
const esc=(s,v)=>{const g=s&&!['s0','s1','s2c','s3'].includes(s.id)&&s.querySelector('.stage');if(g)g.style.scale=v};
const label=i=>TX[L()].act+' '+ACTOS[i].n;
function texts(){const l=L();bands.forEach((b,i)=>{if(b){b.querySelector('span').textContent=label(i);b.querySelector('b').innerHTML=last(ACTOS[i][l])}});shown=cur=-1;
 if(pro){pro.querySelector('.pq').innerHTML=TX[l].q;pro.querySelector('.go').textContent=TX[l].go;pro.querySelector('.ps').textContent=TX[l].ps}up()}
/* las láminas se mueven solas mientras el acto está en pantalla; el scroll solo cambia el punto del viaje */
let viaje=null,araf=0,ult=0;const seg=()=>performance.now()/1000,en=()=>L()==='en';
function franjas(){const vh=innerHeight;let hay=false;bands.forEach((b,i)=>{if(!b||!b.offsetParent)return;const r=b.getBoundingClientRect();if(!reduce&&(r.bottom<-20||r.top>vh+20))return;hay=true;
 if(!reduce)b.style.setProperty('--f',Math.min(clamp((vh-r.top)/(vh*.34)),clamp((r.bottom-40)/(vh*.3))).toFixed(3));
 dibujaViaje(b.firstChild,{a:i-1,b:i,m:reduce?1:clamp((vh*.96-r.top)/(vh*.55)),sal:0,t:reduce?7.3:seg(),en:en()})});return hay}
function anima(now){araf=0;if(!alive)return;const m=mob();if(m&&now-ult<30){araf=requestAnimationFrame(anima);return}/* móvil: 30 cuadros por segundo */
 ult=now;ritmo(now);const sigue=m?franjas():!!viaje;if(!m&&viaje)dibujaViaje(cv,{...viaje,t:seg(),en:en(),fy:.395,fr:.0022});if(sigue&&!reduce)araf=requestAnimationFrame(anima)}
const animar=()=>{if(!araf&&alive)araf=requestAnimationFrame(anima)};
function up(){if(!alive)return;if(mob()||reduce){hilo&&hilo.tapa(1);viaje=null;if(reduce)franjas();else animar();return}const vh=innerHeight,vw=innerWidth,y=scrollY,fast=Math.abs(y-lastY)>vh*.6;lastY=y;
 const end=document.documentElement.scrollHeight-vh;
 /* dos tiempos: u = la oscuridad sube y tapa la escena que sale · ro = la escena nueva, ya quieta, se abre desde el corazón de la lámina */
 let c=0,near=-1,t=0,z=0;
 secs.forEach((s,i)=>{if(!s)return;const q=s.getBoundingClientRect().top;if(q<vh*.5)c=i;
  const zi=i===secs.length-1?Math.max(0,q+y-end)+vh*.02:-vh*ENTRA;/* el contacto no queda fijo: se abre mientras termina de subir */
  if(i&&q>zi&&q<vh){near=i;t=q;z=zi}});
 if(c!==cur){cur=c;hB.textContent=label(c)+' · '+ACTOS[c][L()]}
 hT.textContent=tc(clamp(y/Math.max(1,end))*DUR);hud.classList.toggle('off',end-y<140);/* deja libre el pie de página */
 const q=1-t/vh,fin=near===secs.length-1,ini=fin?z+vh*.5:0,u=near<0||fast?0:clamp(q/.42),ro=near<0||fast?0:clamp((ini-t)/(ini-z)),o=ro>0?1-ro:u;
 if(u>0&&near!==shown){shown=near;cS.textContent=label(near);cB.innerHTML=last(ACTOS[near][L()])}
 card.style.visibility=u>0?'visible':'hidden';
 if(u>0){const D=Math.hypot(vw,vh)*.95*Math.pow(ro,1.7),f=vh*(.1+.34*ro),P=(k,v)=>card.style.setProperty(k,v);
  P('--o',clamp((q-.27)/.17).toFixed(3));P('--s1',(q*100+4).toFixed(1)+'%');P('--s2',(q*100+58).toFixed(1)+'%');P('--kd',Math.pow(clamp(u*1.35),1.15).toFixed(3));P('--ba',(ro>0?1-clamp(ro*1.8):u).toFixed(3));
  P('--ra',(D-f).toFixed(0)+'px');P('--rb',D.toFixed(0)+'px');card.classList.toggle('iris',ro>0)}
 /* viaje de cámara: entra en la lámina del acto anterior y sale por el centro de la nueva (el acto II nace del chip real, que ya se acercó) */
 const a=near<0?null:secs[near],b=near<0?null:pantalla(near);
 if(sIn&&sIn!==a)esc(sIn,'');if(sOut&&sOut!==b){esc(sOut,'');oculta(sOut,false)}sIn=a;sOut=b;
 if(!(u>0))viaje=null;
 if(near>=0){const m=clamp((q-.27)/(fin?.35:.53));if(u>0){viaje={a:near===1?-1:near-1,b:near,m,sal:ro};animar();tin.style.setProperty('--ti',(clamp((m-.42)/.3)*clamp(1-ro*3.2)).toFixed(3))}
  esc(b,(1+.05*u).toFixed(4));esc(a,ro>=1?'':(1.07-.07*(1-Math.pow(1-ro,2))).toFixed(4));oculta(b,fin&&u>=1)}
 root.classList.toggle('en-acto',u>=1&&!ro);/* la escena tapada deja de dibujarse */
 if(hilo){hilo.tapa(o);hilo.mover()}}
const oculta=(s,v)=>{const g=s&&s.querySelector('.stage');if(g)g.style.visibility=v?'hidden':''};
/* la sección que está en pantalla antes de la que entra (Video IA y Trayectoria no abren acto) */
function pantalla(i){const p=secs[i].previousElementSibling;return p&&p.querySelector?p:null}
aw(window,'scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;up()})},{passive:true});aw(window,'resize',up);
let st=0;aw(window,'scroll',()=>{clearTimeout(st);st=setTimeout(up,120)},{passive:true});
root.querySelectorAll('.lang button').forEach(b=>aw(b,'click',()=>setTimeout(texts,0)));

/* ---- visor: encuadra lo que se puede tocar (solo con ratón) ---- */
if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 const v=el('ac-vis','<span>REC</span>');root.append(v);let tg=null,px=0,py=0,on=false,lt=0;const c={x:0,y:0,w:34,h:34};
 const SEL='a,button,.cd,.blk,.jfr';
 const step=now=>{vraf=0;if(!alive||!on)return;const dt=Math.min(100,lt?now-lt:16);lt=now;let w=34,h=34,x=px-17,y=py-17;
  if(tg&&tg.isConnected){const r=tg.getBoundingClientRect();if(px>=r.left-2&&px<=r.right+2&&py>=r.top-2&&py<=r.bottom+2){w=r.width+12;h=r.height+12;x=r.left-6;y=r.top-6}else{tg=null;v.classList.remove('lock','con')}}
  const k=1-Math.exp(-dt/60);c.x+=(x-c.x)*k;c.y+=(y-c.y)*k;c.w+=(w-c.w)*k;c.h+=(h-c.h)*k;
  v.style.transform='translate3d('+c.x.toFixed(1)+'px,'+c.y.toFixed(1)+'px,0)';v.style.width=c.w.toFixed(1)+'px';v.style.height=c.h.toFixed(1)+'px';
  if(tg||Math.abs(x-c.x)+Math.abs(y-c.y)+Math.abs(w-c.w)>.4)vraf=requestAnimationFrame(step);else lt=0};
 aw(root,'pointermove',e=>{if(e.pointerType==='touch')return;px=e.clientX;py=e.clientY;if(!on){on=true;c.x=px-17;c.y=py-17;v.classList.add('on')}
  const n=e.target.closest?e.target.closest(SEL):null;if(n!==tg){tg=n;v.classList.toggle('lock',!!n);const r=n?rotulo(n):'';v.classList.toggle('con',!!r);if(r)v.firstChild.textContent=r}
  if(!vraf)vraf=requestAnimationFrame(step)},{passive:true});
 aw(document.documentElement,'pointerleave',()=>{on=false;v.classList.remove('on')});
}

/* ---- acto I: abre siempre. La primera visita añade antes la pregunta (prólogo); con ancla en la dirección se va directo a la sección ---- */
let seen=false;try{seen=!!localStorage.getItem(KEY)}catch(_e){}
if(!location.hash&&scrollY<10){
 pro=document.createElement('div');pro.className='ac-pro'+(seen||reduce?' corto':'');
 pro.innerHTML='<u class="t"></u><u class="b"></u><span class="ptc" aria-hidden="true">00:00:00:00</span><i class="pd" aria-hidden="true"></i><p class="pq disp"></p><div class="pa" aria-hidden="true"><span></span><b class="disp"></b></div><button class="ps" type="button"></button><button class="go" type="button"></button>';
 root.append(pro);const t0=performance.now(),pt=pro.querySelector(".ptc");
 const tick=n=>{if(!alive||!pro)return;pt.textContent=tc((n-t0)/1000);proRaf=requestAnimationFrame(tick)};proRaf=requestAnimationFrame(tick);
 let ended=false,salio=false;
 /* la oscuridad se abre y el punto vuela hasta ser el chip */
 const sale=()=>{if(salio||!alive||!pro)return;salio=true;clearTimeout(proT);pro.classList.add('out');root.dispatchEvent(new Event('prologo-fin'));proT=setTimeout(()=>{if(pro){pro.remove();pro=null}cancelAnimationFrame(proRaf)},1500)};
 const end=()=>{if(ended){sale();return}ended=true;clearTimeout(proT);try{localStorage.setItem(KEY,'1')}catch(_e){}
  pro.querySelector('.pa span').textContent=label(0);pro.querySelector('.pa b').innerHTML=last(ACTOS[0][L()]);pro.classList.add('act');proT=setTimeout(sale,2100)};
 const stop=e=>{if(!pro||salio)return;if(e.cancelable)e.preventDefault();if(!ended)end()};
 pro.querySelector('.ps').addEventListener('click',()=>root.dispatchEvent(new Event('sonido-on')));
 pro.addEventListener('click',end);pro.addEventListener('wheel',stop,{passive:false});pro.addEventListener('touchmove',stop,{passive:false});
 aw(window,'keydown',e=>{if(pro&&!ended&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&e.key!=='Tab'&&!e.target.closest?.('.ac-pro button'))stop(e)});
 if(seen||reduce)proT=setTimeout(end,60);else proT=setTimeout(end,9000);
}
texts();
return{stop(){alive=false;hilo&&hilo.stop();clearTimeout(proT);clearTimeout(st);cancelAnimationFrame(raf);cancelAnimationFrame(araf);cancelAnimationFrame(vraf);cancelAnimationFrame(proRaf);[card,hud,pro,...bands,root.querySelector('.ac-vis')].forEach(e=>e&&e.remove())}};
}
