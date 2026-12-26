/* Retrato de código (sección 05): la lluvia de caracteres arma el rostro con el scroll. */
/* eslint-disable */
import { PORTRAIT_DATA } from './portraitData.js';
export function createRetrato(root,{aw}){
const cv=root.querySelector('.rtc'),sec=root.querySelector('#s4');
if(!cv||!sec)return{stop(){}};
const cx=cv.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=760;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
let COLS=0,ROWS=0,LUM,MSK,EDG,DLY,CH,W=0,H=0,dpr=1,P=0,loaded=false,alive=true,vis=false;
const img=new Image();
img.onload=()=>{COLS=img.width;ROWS=img.height;const c=document.createElement('canvas');c.width=COLS;c.height=ROWS;const g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,COLS,ROWS).data,n=COLS*ROWS;
 LUM=new Float32Array(n);MSK=new Float32Array(n);EDG=new Float32Array(n);DLY=new Float32Array(COLS);CH=new Uint8Array(n);
 for(let i=0;i<n;i++){LUM[i]=d[i*4]/255;MSK[i]=d[i*4+1]/255;EDG[i]=d[i*4+2]/255;CH[i]=(rnd(i)*255)|0}
 for(let x=0;x<COLS;x++)DLY[x]=rnd(x+900)*.38;
 loaded=true;size();update();draw(0)};
img.src=PORTRAIT_DATA;
const RAMP=['.',':',';','·','+','=','/','<','>','*','{','}','#','0','1','&','%','@'];
function size(){dpr=Math.min(devicePixelRatio||1,2);const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.max(1,W*dpr);cv.height=Math.max(1,H*dpr);limpia()}
function layout(){let ph,x0,y0;
 if(mob()){const pw=W*1.0;ph=pw/(COLS*.5)*ROWS;x0=(W-pw)/2;y0=H*.14}
 else{ph=H*.97;const pw=ph/ROWS*.5*COLS;x0=Math.max(8,W*.30-pw/2);y0=(H-ph)/2+H*.015}
 const ch=ph/ROWS;return{x0,y0,cw:ch*.5,ch}}
function update(){const r=sec.getBoundingClientRect(),vh=innerHeight;vis=r.bottom>0&&r.top<vh;
 if(reduce)P=1; else if(mob()){const L=loaded&&W?layout():null,ph=L?L.ch*ROWS:vh*.6,pt=r.top+(L?L.y0:0);P=clamp((vh*.95-pt)/(vh*.95+ph*1.15))} else P=clamp(-r.top/(r.height-vh));
 if(reduce)P=1}
/* El retrato vive en un lienzo guardado: por cuadro solo se redibujan las letras que cambian (frente de la lluvia y titileo). */
const bf=document.createElement('canvas'),b=bf.getContext('2d');let HR=null,KA,fk0=-1,quieto=false;
const limpia=()=>{HR=null;quieto=false};
function celda(L,i,x,y,d,settle,flick,borra){const m=MSK[i],px=L.x0+(x+.5)*L.cw,py=L.y0+(y+.5)*L.ch;
 if(borra)b.clearRect(L.x0+x*L.cw,L.y0+y*L.ch,L.cw,L.ch);if(d<0)return;
 if(m>.06){const rv=clamp(d/7),base=.03+.97*Math.pow(LUM[i],2.1),I=clamp((base+EDG[i]*.5)*m)*rv,ci=letra(i,flick);KA[i]=ci;
  if(d<1.2)b.fillStyle='rgba(220,255,252,'+clamp(.95*m)+')';
  else if(LUM[i]>.55)b.fillStyle='rgba(150,248,240,'+(I*.98).toFixed(3)+')';
  else b.fillStyle='rgba(0,212,200,'+(I*.9).toFixed(3)+')';
  b.fillText(RAMP[ci],px,py)}
 if(d<16&&settle<1){let ta=1-d/16;ta=ta*ta*.5*(1-settle)*(m>.06?.5:1);if(ta>.02){b.fillStyle='rgba(0,212,200,'+ta.toFixed(3)+')';const q=(CH[i]+flick)%RAMP.length;b.fillText(RAMP[q>9?9+(q%9):(CH[i]%10)],px,py)}}}
const letra=(i,flick)=>{const k=Math.min(RAMP.length-1,Math.floor(clamp(LUM[i]*.92+EDG[i]*.35)*RAMP.length));return reduce?k:Math.min(RAMP.length-1,Math.max(0,k+(((CH[i]+flick*(rnd(i+flick)>.93?1:0))%3)-1)))};
function draw(t){if(!loaded||!W)return;const L=layout(),n=COLS*ROWS;let cambio=false;
 if(!HR){HR=new Float32Array(COLS).fill(-1);KA=new Uint8Array(n);bf.width=cv.width;bf.height=cv.height;b.setTransform(dpr,0,0,dpr,0,0);b.font='700 '+Math.max(6,L.cw/.55).toFixed(1)+'px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';b.textAlign='center';b.textBaseline='middle';cambio=true}
 const prog=reduce?1:clamp(P/.82),head=prog*1.45,settle=clamp((prog-.78)/.22),flick=Math.floor(t/140),tic=flick!==fk0;fk0=flick;
 for(let x=0;x<COLS;x++){const hr=(head-DLY[x])*1.25*ROWS,h0=HR[x],mv=hr!==h0;
  /* frente de la lluvia: solo la franja entre la posición anterior y la nueva */
  let a=0,z=-1;if(mv||(tic&&hr<ROWS+17)){a=Math.max(0,Math.floor(Math.min(hr,h0))-17);z=Math.min(ROWS-1,Math.ceil(Math.max(hr,h0)));for(let y=a;y<=z;y++){celda(L,y*COLS+x,x,y,hr-y,settle,flick,true);cambio=true}HR[x]=hr}
  if(tic){const f=Math.min(ROWS-1,Math.floor(hr));for(let y=0;y<=f;y++){if(y>=a&&y<=z)continue;const i=y*COLS+x;if(MSK[i]>.06&&letra(i,flick)!==KA[i]){celda(L,i,x,y,hr-y,settle,flick,true);cambio=true}}}}
 const barre=settle>0&&!reduce;if(!cambio&&!barre&&quieto)return;quieto=!barre;
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(bf,0,0);cx.setTransform(dpr,0,0,dpr,0,0);
 if(barre){const sy=L.y0+((t/2600)%1)*ROWS*L.ch,gr=cx.createLinearGradient(0,sy-30,0,sy+30);gr.addColorStop(0,'rgba(0,212,200,0)');gr.addColorStop(.5,'rgba(0,212,200,'+(.12*settle)+')');gr.addColorStop(1,'rgba(0,212,200,0)');cx.fillStyle=gr;cx.fillRect(L.x0,sy-30,COLS*L.cw,60)}}
let tk=false;aw(window,'scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;update()})}},{passive:true});
aw(window,'resize',()=>{size();update();if(reduce)draw(0)});
let ud=0;/* móvil: 30 cuadros por segundo */
function loop(t){if(!alive)return;if(innerWidth<=760&&t-ud<30){requestAnimationFrame(loop);return}ud=t;if(vis&&!reduce&&!root.classList.contains('en-acto'))draw(t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
return{stop(){alive=false}};
}
