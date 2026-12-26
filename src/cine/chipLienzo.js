/* Chip en lienzo: lee el SVG del chip (la única fuente del dibujo) y lo pinta con canvas.
 * - Quieto: las capas SVG no se vuelven a rasterizar; aquí solo se pinta lo que se mueve.
 * - Al acercarse: un único lienzo del tamaño de la pantalla sustituye a las cuatro capas gigantes, siempre en vector. */
import { nitidez } from './laminas.js';
const TAU=Math.PI*2,A='#00D4C8',cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
/* el chip nunca baja de una nitidez mínima, aunque el equipo sea lento */
const nit=()=>Math.max(nitidez(),Math.min(1.5,window.devicePixelRatio||1));
const num=v=>parseFloat(v)||0;
function caja(p,x,y,w,h,r){if(r)p.roundRect?p.roundRect(x,y,w,h,r):p.rect(x,y,w,h);else p.rect(x,y,w,h)}
function forma(e){const p=new Path2D(),g=k=>num(e.getAttribute(k));switch(e.tagName){case'path':return new Path2D(e.getAttribute('d'));case'circle':p.arc(g('cx'),g('cy'),g('r'),0,TAU);return p;case'rect':caja(p,g('x'),g('y'),g('width'),g('height'),g('rx'));return p;default:return null}}
const color=(c,a)=>{const m=c.match(/[\d.]+/g);if(!m||c==='none')return null;const q=(m[3]===undefined?1:+m[3])*a;return q<=.004?null:`rgba(${m[0]},${m[1]},${m[2]},${+q.toFixed(3)})`};

export function createChipLienzo(layers){
 /* ---- lectura del SVG: lista de piezas en orden; las contiguas con el mismo estilo se juntan en un solo trazo ---- */
 const lee=svg=>{const out=[];
  const pon=(l,o)=>{const u=l[l.length-1];if(u&&u.t==='lote'&&o.t==='lote'&&u.k===o.k){u.p.addPath(o.p);return}l.push(o)};
  const anda=(n,M,op,l)=>{for(const e of n.children){const tg=e.tagName;if(tg==='defs'||tg.startsWith('animate')||tg==='mask')continue;
   const cs=getComputedStyle(e),tb=e.transform&&e.transform.baseVal.consolidate(),m=tb?M.multiply(new DOMMatrix([tb.matrix.a,tb.matrix.b,tb.matrix.c,tb.matrix.d,tb.matrix.e,tb.matrix.f])):M;
   if(tg==='g'){const id=e.id;if(id==='micro'){const q=[];anda(e,m,1,q);l.push({t:'micro',l:q});continue}
    if(e.classList.contains('spin')){const q=[];anda(e,m,op*num(cs.opacity),q);l.push({t:'giro',l:q,s:e.classList.contains('r')?-1/70:1/46});continue}
    anda(e,m,op*num(cs.opacity),l);continue}
   const o=e.id==='ctext'||e.id==='cframe'?1:op*num(cs.opacity);
   if(tg==='text'){const f=color(cs.fill,num(cs.fillOpacity)*o);if(!f)continue;l.push({t:e.id==='ctext'?'ctext':'texto',m,s:e.textContent,x:num(e.getAttribute('x')),y:num(e.getAttribute('y')),f,al:{start:'left',middle:'center',end:'right'}[cs.textAnchor]||'left',ft:`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,ls:cs.letterSpacing==='normal'?'0px':cs.letterSpacing});continue}
   const p0=forma(e);if(!p0)continue;const p=new Path2D();p.addPath(p0,m);const fu=cs.fill.includes('url')?(cs.fill.match(/#([\w-]+)/)||[])[1]:null;
   const anim=e.querySelector('animate,animateTransform');
   if(e.classList.contains('fl')){l.push({t:'flujo',p,d:num(cs.animationDuration)||3,r:-num(cs.animationDelay)});continue}
   if(fu==='sw'){l.push({t:'barrido',p,o:num(e.getAttribute('opacity'))||1});continue}
   if(fu==='dots'){l.push({t:'puntos',o});continue}if(fu==='hg'){l.push({t:'halo',p});continue}
   if(anim){if(e.id==='scan')l.push({t:'escaner'});else if(anim.getAttribute('attributeName')==='r')l.push({t:'onda'});else l.push({t:'parpadeo',p,f:color(cs.fill,1),v:anim.getAttribute('values').split(';').map(Number),d:num(anim.getAttribute('dur'))});continue}
   const f=fu?fu:color(cs.fill,num(cs.fillOpacity)*o),s=cs.stroke==='none'?null:color(cs.stroke,num(cs.strokeOpacity)*o),w=num(cs.strokeWidth),da=cs.strokeDasharray==='none'?[]:cs.strokeDasharray.split(/[ ,]+/).map(num);
   if(!f&&!s)continue;const k=[f,s,w,da].join('|');const z={t:e.id==='cframe'?'cframe':'lote',p,f,s,w,da,k};pon(l,z)}};
  anda(svg,new DOMMatrix(),1,out);return out};
 let C=null;const DIN=new Set(['flujo','giro','barrido','parpadeo','escaner','onda']);
 const PTS=(()=>{const b=[new Path2D(),new Path2D(),new Path2D(),new Path2D()];for(let x=-119;x<320;x+=6)for(let y=-119;y<320;y+=6){const r=Math.hypot(x-100,y-100)/220;if(r>=1)continue;const a=r<.22?1:1-(r-.22)/.78,i=a>.75?0:a>.5?1:a>.25?2:3;b[i].moveTo(x+.45,y);b[i].arc(x,y,.45,0,TAU)}return b})();
 const listo=()=>{if(!C)C=layers.map(lee);return C};
 /* ---- pintura de una capa ---- */
 function capa(x,i,q,t,E,solo){const k=E.k,L=listo()[i];
  const lote=z=>{if(z.f){if(z.f==='pk'){const g=x.createLinearGradient(56,56,144,144);g.addColorStop(0,'#2A2A28');g.addColorStop(.45,'#171716');g.addColorStop(1,'#101010');x.fillStyle=g;x.fill(z.p)}else if(z.f==='hatch'){x.save();x.clip(z.p);x.strokeStyle='rgba(0,212,200,.5)';x.lineWidth=.35;x.beginPath();for(let c=150;c<260;c+=2.83){x.moveTo(c-130,130);x.lineTo(c-70,70)}x.stroke();x.restore()}else{x.fillStyle=z.f;x.fill(z.p)}}
   if(z.s){x.strokeStyle=z.s;x.lineWidth=z.w*k;x.setLineDash(z.da.length?z.da.map(v=>v*k):[]);x.stroke(z.p)}};
  const texto=z=>{x.save();x.transform(z.m.a,z.m.b,z.m.c,z.m.d,z.m.e,z.m.f);x.font=z.ft;if('letterSpacing'in x)x.letterSpacing=z.ls;x.textAlign=z.al;x.fillStyle=z.f;x.fillText(z.s,z.x,z.y);x.restore()};
  const pinta=l=>l.forEach(z=>z.t==='texto'?texto(z):lote(z));
  x.setLineDash([]);x.lineCap='butt';let fl=null;
  for(const z of L){const dn=DIN.has(z.t);if(solo&&!dn)continue;
   if(z.t==='flujo'){(fl=fl||[]).push(z);continue}
   if(fl){flujos(x,fl,t,k,E.g);fl=null}
   switch(z.t){
    case'lote':lote(z);break;case'texto':texto(z);break;
    case'halo':{const g=x.createRadialGradient(100,100,0,100,100,150);g.addColorStop(0,'rgba(0,212,200,.3)');g.addColorStop(1,'rgba(0,212,200,0)');x.fillStyle=g;x.fill(z.p);break}
    case'puntos':PTS.forEach((p,j)=>{x.fillStyle=`rgba(0,212,200,${(.55*z.o*[.88,.62,.38,.13][j]).toFixed(3)})`;x.fill(p)});break;
    case'giro':x.save();x.translate(100,100);x.rotate(t*z.s*TAU);x.translate(-100,-100);pinta(z.l);x.restore();break;
    case'parpadeo':{const f=(t/z.d%1)*(z.v.length-1),a=Math.floor(f);x.globalAlpha=E.a*(z.v[a]+(z.v[a+1]-z.v[a])*(f-a));x.fillStyle=z.f;x.fill(z.p);x.globalAlpha=E.a;break}
    case'escaner':{const f=t/6%1,y=70+60*(f<.5?f*2:2-f*2);x.setLineDash([]);x.strokeStyle='rgba(0,212,200,.5)';x.lineWidth=.7*k;x.beginPath();if(y>84&&y<116){x.moveTo(67,y);x.lineTo(84,y);x.moveTo(116,y);x.lineTo(133,y)}else{x.moveTo(67,y);x.lineTo(133,y)}x.stroke();break}
    case'onda':{const f=t/3.4%1;x.setLineDash([]);x.strokeStyle=`rgba(0,212,200,${(.7*(1-f)).toFixed(3)})`;x.lineWidth=.8*k;x.beginPath();x.arc(100,100,18+22*f,0,TAU);x.stroke();break}
    case'barrido':{const d=-88+176*(t/5%1),g=x.createLinearGradient(56+d,0,144+d,0);g.addColorStop(0,'rgba(0,212,200,0)');g.addColorStop(.5,'rgba(143,255,243,'+(.5*z.o)+')');g.addColorStop(1,'rgba(0,212,200,0)');x.save();if(!solo)x.globalCompositeOperation='screen';x.fillStyle=g;x.fill(z.p);x.restore();break}
    case'cframe':x.globalAlpha=E.a*E.cf;lote(z);x.globalAlpha=E.a;break;
    case'ctext':if(E.ct>.01){x.globalAlpha=E.a*E.ct;texto(z);x.globalAlpha=E.a}break;
    case'micro':if(E.kz>.01){x.save();x.beginPath();caja(x,87.5,87.5,25,25,2.5);x.clip();x.globalAlpha=E.a*E.kz;const s=.72+.28*E.kz;x.translate(100,100);x.scale(s,s);x.translate(-100,-100);pinta(z.l);x.restore()}break;
   }}
  if(fl)flujos(x,fl,t,k,E.g)}
 function flujos(x,l,t,k,g){/* resplandor suave: trazos redondeados cada vez más finos */x.lineCap='butt';x.setLineDash([7*k,90*k]);for(const z of l)z.o=-194*k*(((t+z.r)/z.d)%1);
  [[2,.05],[1.55,.07],[1.15,.1],[.8,.13],[.45,.17],[0,1]].forEach(([e,a])=>{x.lineWidth=1.6*k+g*e;x.lineCap=a===1?'butt':'round';x.strokeStyle=a===1?A:`rgba(0,212,200,${a})`;for(const z of l){x.lineDashOffset=z.o;x.stroke(z.p)}});x.lineCap='butt';x.lineDashOffset=0;x.setLineDash([])}

 return{
  lee:listo,
  /* piezas móviles de una capa, sobre un lienzo con su misma caja (viewBox -100 -100 400 400) */
  movil(cv,i,t,tam){const d=nit(),w=Math.round(tam*2*d);if(cv.width!==w){cv.width=cv.height=w}const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,w);const e=w/400;x.setTransform(e,0,0,e,100*e,100*e);x.globalAlpha=1;capa(x,i,0,t,{k:200/tam,g:3*200/tam,a:1,kz:0,ct:1,cf:1},true)},
  /* chip completo a cualquier acercamiento */
  zoom(cv,{sc,tx,ty,tam,a,kz,ct,cf,luz},t){const d=nit(),W=cv.clientWidth,H=cv.clientHeight,w=Math.round(W*d),h=Math.round(H*d);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);const q=sc*tam/200;x.setTransform(q*d,0,0,q*d,(W/2+tx-100*q)*d,(H/2+ty-100*q)*d);x.globalAlpha=a;
   const E={k:200/tam,g:(3+5*cl(sc-1))/q,a,kz,ct,cf},dentro=Math.abs(tx)+W/2<43*q&&Math.abs(ty)+H/2<43*q;/* si el encapsulado llena la pantalla, lo de alrededor no se ve */
   (dentro?[2]:[0,1,2,3]).forEach(i=>capa(x,i,q,t,E,false));
   /* reflejo (igual que .spec: círculo de 128% con luz hacia el puntero) */
   if(luz){const L=256,ux=-28+L*luz[0],uy=-28+L*luz[1],R=Math.hypot(Math.max(luz[0],1-luz[0]),Math.max(luz[1],1-luz[1]))*L*.38,g=x.createRadialGradient(ux,uy,0,ux,uy,R);g.addColorStop(0,'rgba(170,255,246,.2)');g.addColorStop(1,'rgba(170,255,246,0)');x.fillStyle=g;x.beginPath();x.arc(100,100,128,0,TAU);x.fill()}}};
}
