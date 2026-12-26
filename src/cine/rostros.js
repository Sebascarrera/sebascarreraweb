/* Acto II · Tres rostros: un mismo autor dibujado con la técnica de cada oficio.
 * El scroll barre de un oficio a otro y al final los tres quedan fundidos; la línea de luz persigue al cursor y descubre el siguiente. */
import { nitidez,ritmo,Lapiz,cir,rr,poli,marcas,pines,iris,objetivo,P2ruta,PTS,A,H,M,TAU } from './laminas.js';
import { SIL,TONOS } from './rostroData.js';
import { PORTRAIT_DATA } from './portraitData.js';
const TX={
 es:{h:'Un solo autor, <em>tres oficios.</em>',d:'Diseño, video y código en una misma persona. <span class="raton">Mueve el cursor: la línea persigue y descubre el otro oficio.</span><span class="dedo">Pasa el dedo por el rostro y descubre el otro oficio.</span>',
  r:[['Diseñador <em>gráfico</em>','Dibujo la idea: marca, interfaz y sistema visual.'],['Realizador <em>audiovisual</em>','Le doy ritmo: guion, cámara, edición y motion.'],['Desarrollador <em>web</em>','La pongo a funcionar: código, 3D e inteligencia artificial.']]},
 en:{h:'One author, <em>three crafts.</em>',d:'Design, video and code in one person. <span class="raton">Move your cursor: the line gives chase and reveals the other craft.</span><span class="dedo">Slide your finger across the face to reveal the other craft.</span>',
  r:[['Graphic <em>designer</em>','I draw the idea: brand, interface and visual system.'],['Video <em>producer</em>','I give it rhythm: script, camera, editing and motion.'],['Web <em>developer</em>','I make it work: code, 3D and artificial intelligence.']]}};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sua=x=>x*x*(3-2*x),f1=n=>+n.toFixed(2),BG='#111111',CAJA=[-164,-142,318,276];

/* ---------- cuerpo y vestuario (capas fijas, se dibujan una vez) ---------- */
const TORSO='M-53 40C-56 62 -80 72 -108 80C-134 88 -148 104 -153 140H140C136 106 124 92 100 84C70 74 34 68 18 40Z';
const ARO='M-58 33Q-14 80 35 34',SOBRE='M-220 -220H220V34H35Q-14 80 -58 33H-220Z';/* borde del cuello y zona que queda por encima */
function base(p){p.f(TORSO,1,p.pk(-150,40,290,110)).luz(TORSO,1.3,.75).f(SIL,1,'#0b1413')}
/* se dibuja después del rostro: el cuello redondo tapa el corte recto del retrato */
function vestuario(p,r){
 p.f('M-60 30Q-14 86 37 31L60 62L30 140H-62L-92 62Z',1,p.pk(-90,30,150,110));
 p.brillo(-14,60,34,.1).f('M-58 33Q-14 80 35 34L41 40Q-14 100 -65 39Z',1,'#1f2423').luz(ARO,1.5).s('M-65 39Q-14 100 41 40',.9,1.2).s('M-60.5 35Q-14 86 37 36M-63 37Q-14 93 39 38',.35,.6);
 let d='';for(let i=1;i<26;i++){const t=i/26,u=1-t,X=u*u*-58+2*u*t*-14+t*t*35,Y=u*u*33+2*u*t*80+t*t*34,x=u*u*-65+2*u*t*-14+t*t*41,y=u*u*39+2*u*t*100+t*t*40;d+=`M${f1(X)} ${f1(Y)}L${f1(x)} ${f1(y)}`}p.s(d,.4,.6);
 if(r===0){/* chaqueta abierta con solapas */
  ['M-67 42L-95 68L-80 79L-86 87L-40 140H-34L-56 86Z','M43 42L70 68L56 79L61 87L16 140H10L31 86Z'].forEach(k=>p.f(k,1,p.pk(-95,42,165,98)).luz(k,1.1,.85));
  p.r('M-90 69L-75 80L-80 87L-37 138M65 69L51 80L55 87L13 138',[3,2.4],.45,.7).s('M-124 88C-116 104 -114 120 -116 140M112 92C106 106 104 120 106 140',.45,.8);
  p.pza(70,104,32,28,3,1).s('M70 110H102',.6,.8);[[75,A],[82,M],[89,H]].forEach(([x,c],i)=>p.f(rr(x,88-i*2,4,20+i*2,1),1,c).f(`M${x} ${88-i*2}L${x+2} ${82-i*2}L${x+4} ${88-i*2}Z`,1,'#d8c9a8'))
 }else if(r===1){/* chaleco de rodaje y credencial */
  ['M-70 46C-90 56 -112 70 -126 80C-138 90 -146 112 -150 140H-52C-52 112 -56 84 -70 46Z','M46 46C64 58 86 72 104 82C122 92 134 112 138 140H30C30 112 34 84 46 46Z'].forEach(k=>p.f(k,1,p.pk(-150,46,290,94)).luz(k,1.1,.8));
  p.r('M-74 54C-62 86 -58 112 -58 140M50 54C40 86 36 112 36 140',[3,2.4],.5,.7);[[-122,104],[74,104]].forEach(([x,y])=>{p.pza(x,y,36,30,3,1).s(`M${x} ${y+9}H${x+36}`,.7,.9).f(cir(x+18,y+9,1.6),1,M)});
  p.s('M-60 50L-20 112M36 50L-6 112',.95,2,H).pza(-28,108,30,26,3,1).tx('CREW',-13,116,5,1,'center',H).f(rr(-22,122,18,2,.6),.7)
 }else{/* sudadera con capucha, abierta sobre la camiseta */
  const k='M-60 31C-96 42 -110 68 -98 84C-80 104 -44 96 -15 112C12 96 52 102 70 82C82 64 66 42 37 32L43 42C46 66 14 92 -15 98C-46 92 -78 66 -66 41Z';p.f(k,1,p.pk(-110,30,180,84)).luz(k,1.2,.9).s('M-78 48C-90 66 -76 80 -52 86M54 48C62 64 48 80 24 88',.45,.8);
  p.s('M-38 98C-41 110 -37 120 -40 130M10 98C13 110 8 120 11 129',1,2,H).f(rr(-42.4,128,5,8,1.5),1,H).f(rr(8.6,127,5,8,1.5),1,H).s('M-116 86C-106 104 -106 122 -108 140M102 88C94 104 94 122 96 140',.5,.8)}}
function tonos(p,a){TONOS.forEach((d,i)=>{const x=p.x;x.globalAlpha=p.al*a;x.fillStyle=i>5?M:A;x.fill(new Path2D(d),'evenodd')})}
function recorte(p,fn){const x=p.x;x.save();x.clip(new Path2D(SIL));fn();x.restore()}
const NOD=[[-12,-126],[26,-121],[50,-97],[64,-78],[67,-52],[61,-25],[55,2],[34,34],[-14,57],[-57,32],[-57,4],[-63,-10],[-56,-34],[-53,-62],[-42,-95],[-22,-121]];
function dibujo(p){base(p);recorte(p,()=>{tonos(p,.125);TONOS.forEach((d,i)=>p.s(d,.3+.06*i,.55,i>5?M:A))});p.luz(SIL,1.7);vestuario(p,0);
 /* geometría de construcción */
 p.r(cir(4,-44,86),[4,3],.55,.8).r(cir(4,-44,53.2),[1.5,3],.5,.8).s('M-92 -52L104 -21M-6 -140L-22 62',.4,.7).s('M-60 -47L58 -28M-33 -3L38 8M-40 18L32 29',.35,.6);
 NOD.forEach(([x,y],i)=>{if(i%2===0){const a=Math.atan2(y+40,x-2)+Math.PI/2,u=Math.cos(a)*13,v=Math.sin(a)*13;p.s(`M${f1(x-u)} ${f1(y-v)}L${f1(x+u)} ${f1(y+v)}`,.9,.7,H).f(cir(f1(x-u),f1(y-v),1.4),1,H).f(cir(f1(x+u),f1(y+v),1.4),1,H)}p.f(rr(x-2.1,y-2.1,4.2,4.2),1,BG).s(rr(x-2.1,y-2.1,4.2,4.2),1,1)});
 /* lápiz en la oreja */
 p.en_(59,-12,.2,q=>{q.f(rr(-4,-56,8,58,1),1,q.pk(-4,-56,8,58)).luz(rr(-4,-56,8,58,1),1.2).s('M-1.3 -55V1M1.3 -55V1',.5,.6).f('M-4 -56L0 -68L4 -56Z',1,'#d8c9a8').f('M-1.4 -64L0 -68L1.4 -64Z',1,'#0b0b0b').f(rr(-4,2,8,4,.5),1,M).f(rr(-4,6,8,6,1.5),1,'#FF6B5E')})}
function video(p,L){base(p);recorte(p,()=>{tonos(p,.045);
  /* líneas de barrido: el grosor es la luz del retrato */
  const ln=dx=>{const d=new Path2D();for(let y=-125;y<60;y+=2.3){let x=-64;const up=[],dn=[];for(;x<=70;x+=1.6){const h=.12+1.02*Math.pow(L(x,y),1.15);up.push([x+dx,y-h]);dn.push([x+dx,y+h])}d.moveTo(up[0][0],up[0][1]);up.forEach(q=>d.lineTo(q[0],q[1]));for(let i=dn.length-1;i>=0;i--)d.lineTo(dn[i][0],dn[i][1]);d.closePath()}return d};
  p.f(ln(1.5),.35,'#FF6B5E').f(ln(-1.1),.4,'#4aa8ff').f(ln(0),.98,'#7ff2e8')});p.luz(SIL,1.5,.9);vestuario(p,1);
 /* audífonos de monitoreo */
 const b='M-68 -14C-84 -150 92 -164 68 0L58 -2C76 -140 -66 -132 -58 -16Z';p.f(b,1,p.pk(-70,-140,140,130)).luz(b,1.4).s('M-63 -20C-75 -140 84 -154 63 -4',.5,.8).r('M-63 -20C-75 -140 84 -154 63 -4',[2,3],.9,1.6,0,M);
 [[-66,-6,-.05,-1],[63,6,.12,1]].forEach(([x,y,g,s])=>p.en_(x,y,g,q=>{q.f(rr(-13,-25,26,50,11),1,q.pk(-13,-25,26,50)).luz(rr(-13,-25,26,50,11),1.5).f(rr(s>0?-17:9,-20,8,40,4),1,'#0a0c0c').s(rr(s>0?-17:9,-20,8,40,4),.8,.9).s(cir(0,0,9),.9,1).s(marcas(6,8.4,24),.6,.7).f(cir(0,0,3),1)}))}
const GL='<>/{}[]();=+*#01$&%';
function codigo(p,L){base(p);recorte(p,()=>{tonos(p,.05);const x=p.x;x.textAlign='center';x.textBaseline='middle';x.font='700 5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';let n=0;for(let y=-123;y<60;y+=4.3)for(let X=-63;X<70;X+=3){n++;const l=L(X,y);if(l<.07)continue;x.globalAlpha=p.al*cl(.16+Math.pow(l,1.5));x.fillStyle=l>.74?'#d9fffb':l>.45?M:A;x.fillText(GL[(n*7+Math.floor(l*40)+((n*n)%11))%GL.length],X,y)}});p.luz(SIL,1.5,.9);vestuario(p,2);
 /* gafas */
 p.en_(2.5,-35,.165,q=>{const o=x=>rr(x,-15,42,29,9);[-46,6].forEach(x=>{q.f(o(x),.72,'#061110').s(o(x),1,4.4,'#0b0c0c').luz(o(x),1.9)});q.s('M-4 -4C-2 -8 4 -8 6 -4',1,2.2).s('M-46 -6L-64 -2M48 -6L58 -4',1,2.6);[-46,6].forEach(x=>q.f(`M${x+5} -13H${x+16}L${x+7} 11H${x+3}Z`,.12,'#fff'))})}

/* ---------- fondo gráfico plano y mesas de trabajo (en vivo) ---------- */
function planos(p,r,t){const o=Math.sin(t*.4)*6;
 if(r===0)p.f(P2ruta(cir(f1(-150+o),-20,118)),.07).f(P2ruta(`M${f1(120-o)} 140L250 -150L${f1(380-o)} 140Z`),.07).s(P2ruta(cir(f1(-150+o),-20,118)),.3,.8);
 else if(r===1){let d='';for(let i=0;i<7;i++)d+=`M-420 ${f1(-150+i*42+o)}L0 ${f1(-46+i*6)}L0 ${f1(-41+i*6)}L-420 ${f1(-130+i*42+o)}ZM420 ${f1(-150+i*42-o)}L0 ${f1(-46+i*6)}L0 ${f1(-41+i*6)}L420 ${f1(-130+i*42-o)}Z`;p.f(P2ruta(d),.1)}
 else{let d='';for(let i=0;i<27;i++){const h=60+Math.abs(Math.sin(i*1.7+t*.35))*210;d+=rr(-410+i*31,f1(140-h),20,f1(h))}p.f(P2ruta(d),.06)}}
const cable=(p,s)=>[-34,0,34].forEach((y,i)=>{const x=f1(s*(118+i%2*8));p.pista(`M${s*194} ${y}H${s*170}L${s*154} ${f1(y*.72)}H${x}`,x,f1(y*.72),i+(s>0?4:0),i%2)});
const ESP=(()=>{const q=[];for(let i=0;i<150;i++){const a=i*.09,r=1.7*Math.exp(.2063*a*1.02);q.push([f1(Math.cos(a)*r),f1(Math.sin(a)*r)])}return poli(q.filter(k=>Math.abs(k[0])<62&&Math.abs(k[1])<46))})();
const COD=[[0,10,22,H],[1,16,30,A],[2,12,40,M],[2,20,26,A],[3,14,30,H],[3,10,44,A],[3,18,20,M],[2,8,12,A],[1,14,36,A],[2,20,30,H],[2,12,24,M],[1,8,10,A],[0,6,0,H]];
function mesas(p,r,t,en){const e=en;cable(p,-1);cable(p,1);
 if(r===0){
  p.pza(-340,-82,146,156,8).pat(-322,-82,110,156,12).tx(e?'LOGO · GRID':'LOGO · RETÍCULA',-331,-74,4,.85,'left').tx('1 : 1.618',-203,-74,3.4,.6,'right').hueco(-332,-66,130,96,2,.6);let d='';for(let i=1;i<13;i++)d+=`M${-332+i*10} -66V30`;for(let i=1;i<10;i++)d+=`M-332 ${-66+i*10}H-202`;p.s(d,.14,.6);
  p.en_(-274,-14,0,q=>{q.s(ESP,.25,4).s(ESP,1,1.4).s(rr(-50,-40,100,61.8),.6,.8).s('M11.8 -40V21.8M11.8 -1.8H50M26.4 -40V-1.8',.5,.7);[[-19,-9,31],[31,-21,19],[38,10,11.8],[19,14,7.3]].forEach(([x,y,z])=>q.r(cir(x,y,z),[2.5,2],.6,.7));const k=t*.5%1,a=k*13;const R=1.7*Math.exp(.2063*a*1.02);q.f(P2ruta(cir(f1(Math.cos(a)*R),f1(Math.sin(a)*R),2.4)),R<60?1:0,H)});
  [1,.72,.48,.3,.16].forEach((a,i)=>p.f(rr(-331+i*15,38,12,12,2),a).s(rr(-331+i*15,38,12,12,2),.6,.7));p.f(rr(-256,38,12,12,2),1,H).f(rr(-241,38,12,12,2),1,'#111').s(rr(-241,38,12,12,2),.6,.7).tx('60',-325,58,3.6,.7).tx('30',-250,58,3.6,.7).tx('10',-235,58,3.6,.7).s('M-331 65H-204',.35,.7);
  p.pza(194,-82,146,156,8).pat(212,-82,110,156,12).tx(e?'TYPE · IMPERIA':'TIPOGRAFÍA · IMPERIA',203,-74,4,.85,'left').hueco(202,-66,130,70,2,.6);const x=p.x;p.r('M202 -54H332M202 -30H332M202 -12H332',[2.5,2],.6,.7).tx('Aa',250,-32,46,1,'center',H,0).tx('CAP',327,-57,3,.6,'right').tx('X',327,-33,3,.6,'right').tx('BASE',327,-9,3,.6,'right');
  p.s('M213 -56V-10M211 -54H215M211 -12H215',.9,.8,M);x.globalAlpha=1;
  p.hueco(202,10,130,56,2,.6);[0,1,2].forEach(i=>{const y=18+i*16,v=.5+.42*Math.sin(t*.8+i*2);p.f(rr(210,y+3,72,2,1),.3).f(P2ruta(rr(210,y+3,f1(72*v),2,1)),1).f(P2ruta(cir(f1(210+72*v),y+4,4)),1,H).tx(['R','G','B'][i],292,y+4.4,4,.8).tx(String(Math.round(255*v)),326,y+4.4,4,.95,'right',H)})
 }else if(r===1){
  p.pza(-340,-82,146,156,8).pat(-322,-82,110,156,12).tx(e?'TIMELINE · V3':'LÍNEA DE TIEMPO',-331,-74,4,.85,'left').f(cir(-203,-74,2),Math.sin(t*4)>0?1:.2,'#FF5A5A').hueco(-332,-66,130,40,2,.6);
  const s=t*9%44;const x=p.x;x.save();x.clip(new Path2D(rr(-332,-66,130,96)));for(let i=-1;i<5;i++)p.en_(-332+i*44-s+44,-62,0,q=>{const n=((i+Math.floor(t*9/44))%3+3)%3;q.f(rr(0,0,41,32,2),1,'#0a2523').s(rr(0,0,41,32,2),.8,.9);n===0?q.f(cir(20,13,7),1,M).f('M0 32V22L13 13L22 22L31 15L41 24V32Z',.75):n===1?q.f(cir(20,12,5),1,H).f('M9 32C9 18 32 18 32 32Z',.85):q.s(cir(20,16,11),1,1).f('M16 9L28 16L16 23Z',1,H)});x.restore();
  p.hueco(-332,-22,130,88,2,.6);[[-14,A],[2,M],[18,H]].forEach(([y,c],j)=>{p.s(`M-332 ${y+12}H-202`,.2,.6);[[0,34],[38,22],[64,46],[114,20]].forEach(([a,w],i)=>{const X=-330+(a+j*13)%112,W=Math.min(w,126-(a+j*13)%112);p.f(rr(X,y,W,10,1.5),.35+.12*((i+j)%3),c).s(rr(X,y,W,10,1.5),.9,.7,c)})});let w='';for(let i=0;i<62;i++){const h=1+Math.abs(Math.sin(i*.8)*Math.cos(i*.31+t*2))*11;w+=rr(f1(-330+i*2.05),f1(48-h),1.1,f1(h*2),.3)}p.f(P2ruta(w),.9);const k=f1(-326+(t*14)%118);p.s(P2ruta(`M${k} -20V64`),1,1.2,'#FF6B5E').f(P2ruta(`M${k-3} -22H${k+3}V-18L${k} -14L${k-3} -18Z`),1,'#FF6B5E');
  p.f(pines(63,69,40,1.1),0).en_(267,-26,0,q=>{q.f(pines(56,62,40,1.1),.85,M);objetivo(q,56);q.f(cir(0,0,41),1,'#081312').s(cir(0,0,41),.9,1.1).s(cir(0,0,33),.5,.8);iris(q,0,0,26,11+Math.sin(t*.9)*6,8,t*.08);q.s('M-29 -16A33 33 0 0 1 -7 -32',.7,2.4,'#fff').f(cir(13,-15,2.6),.4,M)});
  p.pza(202,44,130,32,4,1.1);let h='M208 72';for(let i=0;i<=40;i++)h+=`L${208+i*1.7} ${f1(71-22*Math.exp(-(((i-14-Math.sin(t)*3)/8)**2))-12*Math.exp(-(((i-30)/5)**2)))}`;p.f(P2ruta(h+'V72Z'),.35).s(P2ruta(h),1,1).tx('F/'+(1.4+Math.abs(Math.sin(t*.45))*4).toFixed(1),288,54,5,1,'left',H).tx('1/48  ISO 800',288,65,3.6,.8,'left')
 }else{
  p.pza(-340,-82,146,156,8).pat(-322,-82,110,156,12).f(cir(-330,-74,1.9),.9).f(cir(-323,-74,1.9),.5).f(cir(-316,-74,1.9),.25).tx('idea.jsx',-203,-74,4,.75,'right').hueco(-332,-66,130,132,2,.6).s('M-318 -66V66',.3,.6);const n=(t*3)%(COD.length+4);COD.forEach(([a,b,c,k],i)=>{const y=-57+i*9.4;p.tx(String(i+1),-325,y+1.6,3.4,.45);if(i<n){const q=cl(n-i),X=-312+a*9;p.f(P2ruta(rr(X,y,f1(b*q)+.1,3.4,.8)),.95,k);if(c)p.f(P2ruta(rr(X+b+4,y,f1(c*q)+.1,3.4,.8)),.5,k)}});const l=Math.min(COD.length-1,Math.floor(n));p.f(rr(-312+COD[l][0]*9+COD[l][1]+COD[l][2]+8,-59+l*9.4,2.4,7),Math.sin(t*7)>0?1:.1,H);
  p.pza(194,-82,146,156,8).pat(212,-82,110,156,12).tx('3D · AI',203,-74,4,.85,'left').hueco(202,-66,130,82,2,.6);
  /* icosaedro girando */
  const g=1.618,V=[[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]].map(([x,y,z])=>{const c=Math.cos(t*.7),s=Math.sin(t*.7),X=x*c+z*s,Z=-x*s+z*c,c2=Math.cos(.5+t*.25),s2=Math.sin(.5+t*.25);return[X,y*c2-Z*s2,y*s2+Z*c2]});p.en_(267,-25,0,q=>{q.brillo(0,0,44,.35);for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){const a=V[i],b=V[j];if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<2.1){const z=(a[2]+b[2]+4)/8;q.s(P2ruta(`M${f1(a[0]*18)} ${f1(a[1]*18)}L${f1(b[0]*18)} ${f1(b[1]*18)}`),.2+.8*z,.7+z)}}V.forEach(v=>q.f(P2ruta(cir(f1(v[0]*18),f1(v[1]*18),f1(1.3+(v[2]+2)*.35))),.4+(v[2]+2)*.15,H))});
  p.hueco(202,22,130,44,2,.6);[['$ npm run build',H],['✓ 124 modules',A],['✓ deploy · live',M]].forEach(([s,c],i)=>{if((t*.9)%6>i)mono(p,s,208,31+i*13,6.4,c)})}}
function mono(p,s,X,Y,z,c){const x=p.x;x.globalAlpha=p.al*.95;x.fillStyle=c;x.textAlign='left';x.textBaseline='middle';x.font='600 '+z+'px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';x.fillText(s,X,Y)}
/* detalles vivos sobre el rostro */
function vivo(p,r,t){
 if(r===0){p.x.save();p.x.clip(new Path2D(SOBRE));p.r(SIL,[26,480],1,3.4,-t*70,M);p.x.restore();const i=Math.floor(t*1.2)%NOD.length,[x,y]=NOD[i];p.brillo(x,y,12,.7).f(rr(x-2.4,y-2.4,4.8,4.8),1)}
 else if(r===1){const y=-150+((t*46)%230);recorte(p,()=>{p.x.clip(new Path2D(SOBRE));const g=p.x.createLinearGradient(0,y-16,0,y+16);g.addColorStop(0,'rgba(159,250,244,0)');g.addColorStop(.5,'rgba(159,250,244,.32)');g.addColorStop(1,'rgba(159,250,244,0)');p.x.globalAlpha=p.al;p.x.fillStyle=g;p.x.fillRect(-80,y-16,170,32)});
  const q=2*Math.abs(Math.sin(t*1.4)),a=15+q;p.en_(26,-32,0,k=>k.s(P2ruta(`M${-a} ${-a+7}V${-a}H${-a+7}M${a-7} ${-a}H${a}V${-a+7}M${a} ${a-7}V${a}H${a-7}M${-a+7} ${a}H${-a}V${a-7}`),1,1.5,H));
  p.s('M-104 -118V-132H-88M96 -132H112V-118M112 74V88H96M-88 88H-104V74',.95,1.5).s('M-32 -132V88M40 -132V88M-104 -59H112M-104 15H112',.13,.6).f(cir(-97,-140,2.4),Math.sin(t*4)>0?1:.2,'#FF5A5A').tx('REC',-90,-139.4,5,1,'left',H);mono(p,'00:0'+Math.floor(t/60)%10+':'+String(Math.floor(t)%60).padStart(2,'0')+':'+String(Math.floor(t*24)%24).padStart(2,'0'),72,-140,6.4,H)}
 else{/* código corriendo en las gafas y caracteres que cambian */
  const x=p.x;p.en_(2.5,-35,.165,q=>[-46,6].forEach((X,j)=>{x.save();x.clip(new Path2D(rr(X+2,-13,38,25,8)));for(let i=0;i<6;i++){const y=f1(-16+((i*5.6+t*7)%33)),w=[12,22,16,26,10,19][(i+j*2)%6];q.f(P2ruta(rr(X+6+(i%3)*4,y,w,2.1,.6)),.85,i%3?A:H)}x.restore()}));
  x.font='700 6px ui-monospace,Menlo,Consolas,monospace';x.textAlign='center';const k=Math.floor(t*7);for(let i=0;i<16;i++){const a=((k+i*37)*12.9898)%6.283,z=((k*3+i*17)%50);x.globalAlpha=p.al*.9;x.fillStyle='#eafffd';x.fillText(GL[(k+i*5)%GL.length],Math.cos(a)*z,-96+((i*29+k*7)%126))}}}

/* ---------- escena ---------- */
export function createRostros(root,{aw}){
 const S=root.querySelector('#s1r');if(!S)return{stop(){}};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=()=>innerWidth<=760,L=()=>document.documentElement.lang==='en'?'en':'es';
 S.innerHTML=`<div class="rs-p"><div class="stage"><div class="grid"></div><canvas class="rs-c" aria-hidden="true"></canvas>
 <div class="sch-wrap"><h2 class="sh disp"></h2><p class="sc-d"></p></div>
 <div class="rs-t">${[0,1,2].map(()=>'<div class="rs-r" role="button" tabindex="0"><i><s></s></i><h3 class="disp"></h3><p></p></div>').join('')}</div></div></div>`;
 const cv=S.querySelector('canvas'),pis=S.querySelector('.rs-p'),R=[...S.querySelectorAll('.rs-r')],B=R.map(e=>e.querySelector('s'));
 let alive=true,raf=0,vis=false,P=0,W=0,Hh=0,d=1,ult=0,luz=null,capas=null,kS=0,mx=null,my=0,tm=-9,cx=0,op=0,px=0,py=0,act=-1;
 const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const D=g.getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height;
  const v=(x,y)=>D[(cl(y,0,h-1)*w+cl(x,0,w-1))*4]/255;luz=(X,Y)=>{const u=(X/.4+222)/455*w-.5,q=(Y+131)/.4/553*h-.5,a=Math.floor(u),b=Math.floor(q),i=u-a,j=q-b;return (v(a,b)*(1-i)+v(a+1,b)*i)*(1-j)+(v(a,b+1)*(1-i)+v(a+1,b+1)*i)*j};capas=null;pinta()};img.src=PORTRAIT_DATA;
 function texts(){const t=TX[L()];S.querySelector('h2').innerHTML=t.h;S.querySelector('.sc-d').innerHTML=t.d;R.forEach((e,i)=>{e.querySelector('h3').innerHTML=t.r[i][0];e.querySelector('p').textContent=t.r[i][1]});if(reduce)pinta()}
 /* capas fijas a la resolución de la pantalla */
 function prepara(s){if(capas&&Math.abs(kS-s)<.01)return;kS=s;capas=[dibujo,video,codigo].map(fn=>{const c=document.createElement('canvas');c.width=Math.ceil(CAJA[2]*s);c.height=Math.ceil(CAJA[3]*s);const x=c.getContext('2d');x.setTransform(s,0,0,s,-CAJA[0]*s,-CAJA[1]*s);x.lineJoin=x.lineCap='round';fn(new Lapiz(x,s/d,1,0,false,1),luz);
   x.globalAlpha=1;x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,98,0,132);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(CAJA[0],98,CAJA[2],60);x.globalCompositeOperation='source-over';return c})}
 /* reparto de la pantalla entre oficios: [desde, hasta, oficio] y líneas de corte */
 function reparto(){if(reduce)return{z:[[-900,-22,0],[-22,23,1],[23,900,2]],c:[-22,23],a:3};
  const T=P*4,k=Math.min(3,Math.floor(T)),f=T-k,s=sua(cl((f-.62)/.38));
  if(k>=3)return{z:[[-900,-22,0],[-22,23,1],[23,900,2]],c:[-22,23],a:3};if(!s||k>2)return{z:[[-900,900,k]],c:[],a:k};
  if(k<2){const e=-430+860*s;return{z:[[-900,e,k+1],[e,900,k]],c:[e],a:s>.5?k+1:k}}
  const e1=-430+453*cl(s*1.25),e0=-430+408*cl((s-.2)/.8);return{z:[[-900,e0,0],[e0,e1,1],[e1,900,2]],c:[e0,e1],a:s>.6?3:2}}
 function pinta(){W=cv.clientWidth;Hh=cv.clientHeight;if(!W||!Hh||!luz)return;d=nitidez();const w=Math.round(W*d),h=Math.round(Hh*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const m=mob(),c0=cv.getBoundingClientRect().top,de=S.querySelector('.sc-d').getBoundingClientRect().bottom-c0,ha=S.querySelector('.rs-t').getBoundingClientRect().top-c0,lib=ha-de-36,s=Math.min(W/(m?262:700),lib/270),cy=de+16+146*s+(lib-270*s)/2,x=cv.getContext('2d'),t=reduce?6.4:performance.now()/1000,en=L()==='en';prepara(s*d);
  const q=reparto();x.setTransform(d,0,0,d,0,0);x.globalAlpha=1;x.clearRect(0,0,W,Hh);x.save();x.translate(W/2,cy);x.scale(s,s);x.lineJoin=x.lineCap='round';const p=new Lapiz(x,s,1,t,en,1);
  p.brillo(0,-20,230,.3);PTS.forEach((k,i)=>p.f(k,[.26,.18,.1][i]));[[138,[14,5,2,5],.24,6],[152,[1,5],.32,-4],[170,[34,12,6,12],.18,3]].forEach(([r,da,a,v])=>p.r(cir(0,-20,r),da,a,.8,t*v));
  /* la línea persigue al cursor; sin cursor, ronda sola */
  const solo=t-tm>3.5,meta=solo?Math.sin(t*.55)*92:(mx-W/2)/s;cx+=(meta-cx)*.1;const quiere=q.c.length||reduce?0:solo?cl(Math.sin(t*.55+1.2)*1.6):1;op+=(quiere-op)*.12;
  const mxr=mx==null||solo?0:cl((mx/W-.5)*2,-1,1),myr=mx==null||solo?0:cl((my/Hh-.5)*2,-1,1);px+=(mxr-px)*.07;py+=(myr-py)*.07;const huye=op*-cl((cx)/60,-1,1)*3;
  const zona=(a,b,r)=>{if(b<=a)return;x.save();x.beginPath();x.rect(a,-400,b-a,800);x.clip();x.save();x.translate(f1(-px*7),f1(-py*4));planos(p,r,t);x.restore();if(!m){x.save();x.translate(f1(px*3),f1(py*2));mesas(p,r,t,en);x.restore()}
   x.save();x.translate(f1(px*6+huye),f1(py*4));x.globalAlpha=1;x.drawImage(capas[r],CAJA[0],CAJA[1],CAJA[2],CAJA[3]);vivo(p,r,t);x.restore();x.restore()};
  q.z.forEach(z=>zona(...z));
  const corte=(X,a)=>{if(a<.02)return;const g=x.createLinearGradient(X-16,0,X+16,0);g.addColorStop(0,'rgba(0,212,200,0)');g.addColorStop(.5,'rgba(120,255,246,'+(.5*a)+')');g.addColorStop(1,'rgba(0,212,200,0)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(X-16,-136,32,264);x.globalAlpha=a;x.strokeStyle='#eafffd';x.lineWidth=1.6/s;x.beginPath();x.moveTo(X,-138);x.lineTo(X,130);x.stroke();x.fillStyle=A;x.beginPath();x.arc(X,-138,3,0,TAU);x.arc(X,130,3,0,TAU);x.fill()};
  if(op>.03){const v=34*sua(cl(op)),r=(q.a+1)%3;x.fillStyle=BG;x.globalAlpha=1;x.save();x.beginPath();x.rect(cx-v,-138,v*2,268);x.clip();x.fillRect(cx-v,-138,v*2,268);p.brillo(0,-20,230,.3);zona(cx-v,cx+v,r);x.restore();corte(cx-v,op);corte(cx+v,op)}
  q.c.forEach(c=>corte(c,q.a===3&&P>=.75||reduce?.55+.25*Math.sin(t*2+c):1));x.restore();
  if(act!==q.a){act=q.a;R.forEach((e,i)=>{const on=act===3||act===i;e.classList.toggle('on',on);e.setAttribute('aria-pressed',String(on))})}
  B.forEach((b,i)=>{b.style.transform='scaleX('+(reduce?1:cl(P*4-i)).toFixed(3)+')'})}
 function loop(n){raf=0;if(!alive||!vis)return;if(!(mob()&&n-ult<30)&&!root.classList.contains('en-acto')){ult=n;ritmo(n);pinta()}raf=requestAnimationFrame(loop)}
 function up(){const r=pis.getBoundingClientRect(),vh=innerHeight;vis=r.bottom>0&&r.top<vh;P=cl((-r.top-(mob()?0:vh*.42))/Math.max(1,r.height-vh*(mob()?1:1.82)));if(reduce)return;if(vis&&!raf)raf=requestAnimationFrame(loop)}
 const ir=i=>{if(reduce)return;const r=pis.getBoundingClientRect();scrollTo({top:scrollY+r.top+(mob()?0:innerHeight*.42)+(r.height-innerHeight*(mob()?1:1.82))*((i+.3)/4),behavior:'smooth'})};
 R.forEach((e,i)=>{e.addEventListener('click',()=>ir(i));e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();ir(i)}})});
 const mv=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;tm=performance.now()/1000};S.addEventListener('pointermove',mv,{passive:true});S.addEventListener('pointerdown',mv,{passive:true});S.addEventListener('touchmove',e=>mv(e.touches[0]),{passive:true});
 aw(window,'scroll',up,{passive:true});aw(window,'resize',()=>{capas=null;up();if(reduce)pinta()});
 root.querySelectorAll('.lang button').forEach(b=>aw(b,'click',()=>setTimeout(texts,0)));texts();up();
 return{stop(){alive=false;cancelAnimationFrame(raf)}}}
