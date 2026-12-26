/* Láminas de los actos: ilustraciones técnicas en el mismo lenguaje del chip de la apertura
 * (volumen oscuro, borde de luz, línea fina, pistas con pulsos, rótulos y ambiente).
 * Todo se dibuja en vectores sobre canvas: unidades propias, centro en 0,0; el objeto ocupa ~±200 × ±115. */
const A='#00D4C8',H='#EFE9DA',M='#9FFAF4',TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const cache=new Map(),P2=d=>{let p=cache.get(d);if(!p){p=new Path2D(d);cache.set(d,p)}return p};
const f1=n=>+n.toFixed(2),pol=(r,a)=>[f1(Math.cos(a)*r),f1(Math.sin(a)*r)];
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const rr=(x,y,w,h,r=0)=>r?`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`:`M${x} ${y}H${x+w}V${y+h}H${x}Z`;
const cir=(x,y,r)=>`M${f1(x+r)} ${y}A${r} ${r} 0 1 1 ${f1(x-r)} ${y}A${r} ${r} 0 1 1 ${f1(x+r)} ${y}Z`;
const poli=(p,z)=>'M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+(z?'Z':'');
const marcas=(r1,r2,n,cada=0,r3=r2)=>{let d='';for(let i=0;i<n;i++){const a=i*TAU/n,o=cada&&i%cada===0?r3:r2;d+=`M${pol(r1,a).join(' ')}L${pol(o,a).join(' ')}`}return d};

/* lápiz */
export class Lapiz{
 constructor(x,S,al,t,en,m){this.x=x;this.S=S;this.al=al;this.t=t;this.en=en;this.m=m;this.k=Math.pow(Math.max(1,S/2),.45)}
 s(d,a=.6,w=.8,c=A){const x=this.x;x.globalAlpha=this.al*a;x.strokeStyle=c;x.lineWidth=w*this.k/this.S;x.stroke(typeof d==='string'?P2(d):d);return this}
 r(d,da,a=.4,w=.7,off=0,c=A){const x=this.x;x.setLineDash(da);x.lineDashOffset=off;this.s(d,a,w,c);x.setLineDash([]);return this}
 f(d,a=1,c=A){const x=this.x;x.globalAlpha=this.al*a;x.fillStyle=c;x.fill(typeof d==='string'?P2(d):d);return this}
 /* borde con luz: halo ancho + línea nítida */
 luz(d,w=1.6,a=1,c=A){return this.s(d,a*.1,w*7,c).s(d,a*.18,w*3.4,c).s(d,a,w,c)}
 pk(x,y,w,h){const g=this.x.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#2C2E2D');g.addColorStop(.45,'#171817');g.addColorStop(1,'#0E0F0F');return g}
 /* pieza con volumen */
 pza(x,y,w,h,r=5,b=1.5){const d=rr(x,y,w,h,r);this.f(d,1,this.pk(x,y,w,h)).luz(d,b);if(w>24&&h>24)this.s(rr(x+2.6,y+2.6,w-5.2,h-5.2,Math.max(1,r-2)),.1,.7,'#fff');return this}
 hueco(x,y,w,h,r=2,a=.7){const d=rr(x,y,w,h,r);return this.f(d,1,'#0B0C0C').s(d,a,.8)}
 tx(s,X,Y,z=3.4,a=.7,al='center',c=A,ls=.12){const x=this.x,px=z*this.S;if(px<4.6||px>220)return this;x.globalAlpha=this.al*a;x.fillStyle=c;x.textAlign=al;x.textBaseline='middle';x.font='700 '+z+'px Imperia,Archivo,sans-serif';if('letterSpacing'in x)x.letterSpacing=(z*ls).toFixed(2)+'px';x.fillText(s,X,Y);if('letterSpacing'in x)x.letterSpacing='0px';return this}
 en_(X,Y,g,fn,sc=1){const x=this.x;x.save();x.translate(X,Y);if(g)x.rotate(g);if(sc!==1)x.scale(sc,sc);fn(this);x.restore();return this}
 /* pista de circuito: línea tenue + pulso de luz que corre + terminal */
 pista(d,fx,fy,i=0,cuad=0){this.s(d,.34,.9);const o=-(this.t*(26+(i%4)*6)+i*37)%140;this.r(d,[7,133],.22,4.4,o).r(d,[7,133],1,1.5,o);
  const q=cuad?rr(fx-2,fy-2,4,4):cir(fx,fy,1.9);this.f(q,1,'#111111').s(q,.95,.9);if(!cuad)this.f(cir(fx,fy,.6),1);return this}
 brillo(X,Y,r,a=.5,c='0,212,200'){const x=this.x,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');x.globalAlpha=this.al;x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2);return this}
 pat(x,y,w,h,n,lado='h'){let d='';for(let i=0;i<n;i++){const q=(i+.5)/n;d+=lado==='h'?rr(f1(x+w*q-1.3),y-5,2.6,5,.4)+rr(f1(x+w*q-1.3),y+h,2.6,5,.4):rr(x-5,f1(y+h*q-1.3),5,2.6,.4)+rr(x+w,f1(y+h*q-1.3),5,2.6,.4)}return this.f(d,.88,M)}
}

/* pulso de la música (sonido.js): v = golpe 0..1, onda = forma de onda en vivo */
export const pulso={v:0,on:false,onda:null};
/* ambiente común: resplandor, puntos, anillos, encuadre y módulos laterales */
const PTS=(()=>{const b=['','',''];for(let x=-390;x<=390;x+=11)for(let y=-176;y<=176;y+=11){const q=Math.hypot(x/330,y/190);if(q<1.05)b[q<.45?0:q<.75?1:2]+=rr(x-.45,y-.45,.9,.9)}return b})();
const TEST=(()=>{const r=azar(11),o=[];for(let i=0;i<34;i++){const a=r()*TAU,q=150+r()*190;o.push([f1(Math.cos(a)*q),f1(Math.sin(a)*q*.5),f1(1.1+r()*1.5)])}return o})();
function ambiente(p,rot,fuera=1){
 p.brillo(0,0,210,.3+pulso.v*.22);
 if(pulso.on){const g=1-pulso.v;if(pulso.v>.03)p.s(new Path2D(cir(0,0,f1(118+g*120))),pulso.v*.8,2.4,M).s(new Path2D(cir(0,0,f1(96+g*90))),pulso.v*.4,1.2);
  if(pulso.onda){const q=[];for(let i=0;i<256;i+=3){const x=-390+i*3.06,e=Math.min(1,Math.abs(x)/150);q.push([x,(pulso.onda[i]-128)*.62*e])}p.s(new Path2D(poli(q)),.75,1.3).s(new Path2D(poli(q)),.16,5)}}
 PTS.forEach((d,i)=>p.f(d,[.3,.2,.1][i]*fuera));
 [[132,[14,5,2,5],.26,7],[146,[1,5],.34,-4],[163,[34,12,6,12],.2,3]].forEach(([r,da,a,v])=>p.r(cir(0,0,r),da,a,.8,p.t*v));
 TEST.forEach(([x,y,r],i)=>{p.s(cir(x,y,r),.4*fuera,.7);if(i%6===0)p.tx('TP'+(i/6+1),x+4,y,2.8,.4*fuera,'left')});
 const ic=(x,y,w,h,n,t)=>{p.f(rr(x,y,w,h,1.6),.9,'#121212').s(rr(x,y,w,h,1.6),.55*fuera,.9).f(cir(x+3,y+3,.9),.9*fuera);let d='';for(let i=0;i<n;i++){const yy=f1(y+3+i*(h-6)/(n-1));d+=`M${x-3.4} ${yy}H${x}M${x+w} ${yy}H${x+w+3.4}`}p.s(d,.55*fuera,.8).tx(t,x+w/2,y+h/2,3.2,.5*fuera)};
 ic(-322,-66,36,26,6,'U2');ic(-322,40,36,26,6,'U3');ic(286,-66,36,26,6,'U4');ic(286,40,36,26,6,'U5');
 [[-268,-62],[-268,24],[262,-62],[262,24]].forEach(([x,y],k)=>{let d='';for(let i=0;i<6;i++)d+=rr(x,y+i*6.4,4.6,3,.6);p.s(d,.5*fuera,.7).tx('C'+(k*8+1)+'-C'+(k*8+8),x+2,y-4,2.6,.42*fuera)});
 [[-286,-53,-250,-226,-30],[-286,53,-250,-226,30],[286,-53,250,226,-30],[286,53,250,226,30]].forEach(([x,y,a,b,z],i)=>p.pista(`M${x} ${y}H${a}L${b} ${z}`,b,z,i*2,i%2));
 const X=212,Y=113,L=15;p.s(`M${-X} ${-Y+L}V${-Y}H${-X+L}M${X-L} ${-Y}H${X}V${-Y+L}M${X} ${Y-L}V${Y}H${X-L}M${-X+L} ${Y}H${-X}V${Y-L}`,.9,1.3);
 [[-X,-Y-6,'left'],[X,-Y-6,'right'],[-X,Y+7,'left'],[X,Y+7,'right']].forEach(([x,y,al],i)=>p.tx(rot[i],x,y,3.7,.72,al));
 p.s(`M-6 ${-Y}H6M0 ${-Y-4}V${-Y+4}M${-X-4} 0H${-X+4}M${X-4} 0H${X+4}`,.4,.7)}

/* ---------- II · tres oficios: lienzo, óptica y consola ---------- */
const pines=(r1,r2,n,w)=>{let d='';for(let i=0;i<n;i++){const a=i*TAU/n,c=Math.cos(a),s=Math.sin(a),q=(r,o)=>f1(c*r-s*o)+' '+f1(s*r+c*o);d+=`M${q(r1,-w)}L${q(r2,-w)}L${q(r2,w)}L${q(r1,w)}Z`}return d};
function objetivo(p,R){p.f(cir(0,0,R),1,p.pk(-R,-R,R*2,R*2)).luz(cir(0,0,R),1.7).s(cir(0,0,R*.93),.12,.8,'#fff').s(marcas(R*.87,R*.93,96,8,R*.96),.7,.7).s(cir(0,0,R*.85),.85,1).s(cir(0,0,R*.78),.35,.7);
 p.en_(0,0,p.t*.1,q=>q.r(cir(0,0,R*.815),[2,3.4],.75,2.2).f(cir(R*.815,0,1.5),1,H))}
const OF={reg:(()=>{let d='';for(let i=0;i<=22;i++)d+=`M${-188+i*4.4} -47V${-47+(i%5?2.2:4.4)}`;for(let i=0;i<=17;i++)d+=`M-190 ${-45+i*4.8}H${-190+(i%5?2.2:4.4)}`;return d})(),mal:(()=>{let d='';for(let i=1;i<10;i++)d+=`M${-186+i*9.6} -40V40`;for(let i=1;i<9;i++)d+=`M-186 ${-40+i*9}H-90`;return d})(),pin:pines(63,70,44,1.15),kn:marcas(56,60,90)};
function oficios(p){const e=p.en;ambiente(p,e?['DESIGN · 01','CODE · 03','VIDEO · 02','ONE IDEA']:['DISEÑO · 01','CÓDIGO · 03','VIDEO · 02','UNA IDEA']);
 [-38,-22,22,38].forEach((y,i)=>{p.pista(`M-84 ${y}H-78L-72 ${f1(y*.8)}`,-72,f1(y*.8),i,i%2);p.pista(`M84 ${y}H78L72 ${f1(y*.8)}`,72,f1(y*.8),i+4,i%2)});
 /* lienzo */
 p.pza(-194,-58,110,116,7).pat(-184,-58,90,116,12);p.tx(e?'ARTBOARD':'LIENZO',-187,-52.4,3.4,.8,'left').tx('1920 × 1080',-91,-52.4,2.7,.5,'right');
 p.s(OF.reg,.55,.6).hueco(-186,-42,96,82,1.5,.55).s(OF.mal,.12,.6);
 const o=Math.sin(p.t*.9)*5,c=`M-178 28C-168 ${f1(-34+o)} -140 ${f1(-46+o)} -128 -4S-108 30 -96 -26`;
 p.f(P2ruta(c+'V40H-178Z'),.09).s(P2ruta(c),.18,6).s(P2ruta(c),1,1.7);
 p.s(P2ruta(`M-178 28L-168 ${f1(-34+o)}M-128 -4L-140 ${f1(-46+o)}M-128 -4L-116 ${f1(38-o)}M-96 -26L-101 4`),.75,.7,H);
 [[-178,28],[-128,-4],[-96,-26]].forEach(([x,y])=>p.f(rr(x-2.2,y-2.2,4.4,4.4),1,'#111').s(rr(x-2.2,y-2.2,4.4,4.4),1,1));
 [[-168,-34+o],[-116,38-o]].forEach(([x,y])=>p.f(P2ruta(cir(x,f1(y),1.5)),1,H));
 p.en_(-128,-4,.62,q=>{const n='M0 0L-7.6 -17C-8.6 -26 -5.6 -31 -5 -36H5C5.6 -31 8.6 -26 7.6 -17Z';q.f(n,1,q.pk(-8,-36,16,36)).luz(n,1.2).s('M0 -2V-17',.9,.8).f(cir(0,-19,2),1,'#0b0c0c').s(cir(0,-19,2),1,.8).f(rr(-6.4,-43,12.8,6,1),1,M).f(rr(-5.4,-62,10.8,18,1),1,q.pk(-6,-62,12,18)).s(rr(-5.4,-62,10.8,18,1),.9,1).s('M-2 -60V-46M2 -60V-46',.4,.6)});
 [1,.72,.48,.28,.14].forEach((a,i)=>p.f(rr(-186+i*9,44,7,7,1),a).s(rr(-186+i*9,44,7,7,1),.6,.6));p.f(rr(-141,44,7,7,1),1,H).tx('BÉZIER',-91,47.6,3,.7,'right',H);
 /* óptica: por aquí entra la cámara */
 p.f(OF.pin,.85,M);objetivo(p,63);p.s(OF.kn,.5,.7);p.s(cir(0,0,46),.9,1.2);
 const g=p.x.createRadialGradient(-12,-14,2,0,0,46);g.addColorStop(0,'#12403d');g.addColorStop(.5,'#0b1b1b');g.addColorStop(1,'#060707');p.f(cir(0,0,46),1,g);
 [38,30,21].forEach((r,i)=>p.s(cir(0,0,r),.55-i*.08,.8));iris(p,0,0,21,9+Math.sin(p.t*.7)*2.4,7,p.t*.05);
 p.s('M-33 -18A38 38 0 0 1 -8 -37',.75,2.6,'#fff').s('M34 14A37 37 0 0 1 17 33',.4,1.6,'#fff').f(cir(15,-17,2.6),.4,M).f(cir(20,-23,1.2),.5,'#fff');
 circulo(p,'JSCM · CINE 35 MM · F/1.4 · ',53,2.9,.75,-p.t*.03);p.f(cir(-47,-47,2.1),Math.sin(p.t*4)>0?1:.2,'#FF5A5A');
 /* consola */
 p.pza(84,-58,110,116,7).pat(94,-58,90,116,12).f(cir(91,-52,1.5),.9).f(cir(96,-52,1.5),.5).f(cir(101,-52,1.5),.25).tx('app.jsx',187,-52.4,3,.6,'right');p.hueco(90,-46,98,72,1.5,.55);
 const L=[[0,18,H],[1,30,A],[2,22,A],[2,40,M],[3,26,A],[3,34,H],[2,14,A],[1,20,A],[1,44,M],[2,28,A],[1,12,A],[0,8,H]],n=(p.t*3.2)%(L.length+5);
 L.forEach(([s,w,c],i)=>{const y=-41+i*5.5;p.tx(String(i+1),95.4,y+1.1,2.3,.4,'center');if(i<n){const q=cl(n-i),x=101+s*6;p.f(rr(x,y,f1(w*.3*q)+.1,2.2,.5),.95,c).f(rr(f1(x+w*.36),y,f1(w*.62*q)+.1,2.2,.5),.45,c)}});
 const k=Math.min(L.length-1,Math.floor(n));p.f(rr(101+L[k][0]*6+L[k][1]+3,-42+k*5.5,1.6,4.4),Math.sin(p.t*7)>0?1:.15,H);
 p.s('M88 31H190',.3,.7);const N=[[100,46],[117,37],[117,52],[136,44],[155,37],[155,52],[176,44]];p.s('M100 46L117 37M100 46L117 52M117 37L136 44M117 52L136 44M136 44L155 37M136 44L155 52M155 37L176 44M155 52L176 44M117 37V52M155 37V52',.6,.8);N.forEach(([x,y],i)=>p.f(cir(x,y,2.4),1,'#0E0E0E').s(cir(x,y,2.4),1,.9).f(cir(x,y,.9),.4+.6*Math.abs(Math.sin(p.t*1.6+i))))}
const P2ruta=d=>new Path2D(d);/* para trazos que cambian cada cuadro (sin caché) */
function circulo(p,s,r,z,a,g=0,c=A){const x=p.x;if(z*p.S<4.6||z*p.S>90)return;x.globalAlpha=p.al*a;x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.font='700 '+z+'px Imperia,Archivo,sans-serif';for(let i=0;i<s.length;i++){if(s[i]===' ')continue;const q=g+i*TAU/s.length;x.save();x.rotate(q);x.translate(r,0);x.rotate(Math.PI/2);x.fillText(s[i],0,0);x.restore()}}
/* iris de n hojas: r = abertura, R = radio de la jaula */
function iris(p,cx,cy,R,r,n,g){p.en_(cx,cy,g,q=>{const V=[],Q=[];for(let i=0;i<n;i++){const a=i*TAU/n;V.push([Math.cos(a)*r,Math.sin(a)*r])}
 for(let i=0;i<n;i++){const a=V[i],b=V[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,B=a[0]*ux+a[1]*uy,k=-B+Math.sqrt(Math.max(0,B*B-(r*r-R*R)));Q.push([a[0]+ux*k,a[1]+uy*k])}
 for(let i=0;i<n;i++){const j=(i+1)%n,a0=Math.atan2(Q[i][1],Q[i][0]),a1=Math.atan2(Q[j][1],Q[j][0]);const h=new Path2D();h.moveTo(V[j][0],V[j][1]);h.lineTo(Q[i][0],Q[i][1]);h.arc(0,0,R,a0,a1);h.closePath();const l=.5+.5*Math.cos((a0+a1)/2+g+2.2);q.f(h,1,'#101211').f(h,.05+l*.3).s(h,.8,.9)}
 q.luz(P2ruta(poli(V,1)),1.3)})}

/* ---------- III · del código a la página: capas isométricas ---------- */
const iso=(p,y,fn)=>{const x=p.x;x.save();x.transform(.84,.41,-.84,.41,0,y);fn(p);x.restore()};
const CO=[[0,46],[1,70],[2,34],[2,88],[3,52],[3,64],[3,40],[2,58],[1,30],[1,74],[2,48],[2,66],[1,26],[0,18]];
function losa(p,y,a=1){iso(p,y+5,q=>q.f(rr(-66,-66,132,132,5),a,'#081817').s(rr(-66,-66,132,132,5),.45,.9));iso(p,y,q=>{q.f(rr(-66,-66,132,132,5),a*.96,q.pk(-66,-66,132,132)).luz(rr(-66,-66,132,132,5),1.5).s(rr(-62.5,-62.5,125,125,3),.12,.7,'#fff')})}
function codigo(p){const e=p.en;ambiente(p,e?['FROM CODE TO PAGE','BUILD · OK','3 LAYERS','LIVE']:['DEL CÓDIGO A LA PÁGINA','BUILD · OK','3 CAPAS','EN VIVO']);
 const b=Math.sin(p.t*.8)*2.2,y1=56,y2=2+b*.6,y3=-52+b,esq=[[-110.9,0],[110.9,0],[0,54]];
 const rot=(x,y,lx,s,z)=>{const d=lx<0?-1:1;p.s(`M${x} ${f1(y)}L${x+d*12} ${f1(y-9)}H${lx}`,.75,.9);p.f(P2ruta(cir(x,f1(y),1.8)),1);p.tx(s,lx,f1(y-14),4.4,.95,d<0?'left':'right',H).tx(z,lx,f1(y-4),3,.6,d<0?'left':'right')};
 /* 1 código */
 losa(p,y1);iso(p,y1,q=>{q.f(rr(-66,-66,132,11,4),.16).tx('home.jsx',-60,-60,5,.9,'left',H).s('M-66 -55H66M-52 -55V66',.35,.7);const n=(p.t*4)%22;CO.forEach(([s,w],i)=>{const y=-50+i*8;q.tx(String(i+1),-57.5,y+1.6,4,.45);const k=i<n?1:.35;q.f(rr(-47+s*9,y,w*.34,3.4,.8),.95*k,i%3?A:H).f(rr(-47+s*9+w*.42,y,w*.58,3.4,.8),.5*k,i%4===1?M:A)})});
 esq.forEach(([x,y],i)=>{p.r(P2ruta(`M${x} ${y1+y}V${f1(y2+y+6)}`),[2,2.6],.7,.9,-p.t*8);p.r(P2ruta(`M${x} ${y1+y}V${f1(y2+y+6)}`),[5,60],1,2,-p.t*30-i*20)});
 /* 2 estructura */
 losa(p,y2,.93);iso(p,y2,q=>{const c=(x,y,w,h)=>q.f(rr(x,y,w,h,1.5),.08).s(rr(x,y,w,h,1.5),.8,.9).s(`M${x} ${y}L${x+w} ${y+h}M${x+w} ${y}L${x} ${y+h}`,.28,.6);q.r('M-33 -66V66M0 -66V66M33 -66V66M-66 -33H66M-66 0H66M-66 33H66',[1.5,3],.35,.6);c(-58,-58,116,12);c(-58,-40,70,46);c(18,-40,40,46);c(-58,14,34,44);c(-17,14,34,44);c(24,14,34,44);q.s('M-58 10H58M-58 8V12M58 8V12',.7,.7,H).tx('12 COL',0,10,4,.85,'center',H)});
 esq.forEach(([x,y],i)=>{p.r(P2ruta(`M${x} ${f1(y2+y)}V${f1(y3+y+6)}`),[2,2.6],.7,.9,-p.t*8);p.r(P2ruta(`M${x} ${f1(y2+y)}V${f1(y3+y+6)}`),[5,60],1,2,-p.t*30-i*20-30)});
 /* 3 en vivo */
 losa(p,y3,.95);iso(p,y3,q=>{q.f(rr(-60,-60,120,10,2),.14).f(rr(-57,-57.5,5,5,1),1).f('M10 -56H22V-54H10ZM26 -56H38V-54H26Z',.6,H).f(rr(44,-58,14,6,3),1);
  q.f(rr(-60,-46,72,54,2),.1).f(rr(-55,-40,54,7,1),1,H).f(rr(-55,-30,40,7,1),1).f('M-55 -19H-5V-17.4H-55ZM-55 -15H-16V-13.4H-55Z',.45,H).f(rr(-55,-7,26,9,4.5),1).s(rr(-25,-7,24,9,4.5),.8,.9);
  const s=p.t*.5;q.hueco(18,-46,42,54,2,.8).brillo(39,-19,24,.5).s(cir(39,-19,15),.9,1.1).r(cir(39,-19,19),[8,5],.6,.8,s*9).f('M34.5 -27L48 -19L34.5 -11Z',1);
  [-60,-18.5,23].forEach((x,i)=>{q.f(rr(x,15,37,45,2),.13+.05*i).s(rr(x,15,37,45,2),.85,.9).f(rr(x+3,18,31,22,1),.2+.14*Math.abs(Math.sin(p.t+i))).s(`M${x+3} 36L${x+12} 27L${x+19} 33L${x+26} 24L${x+34} 32`,.95,.9).f(rr(x+3,45,22,3,.6),.95,H).f(rr(x+3,51,28,2,.5),.4,H)})});
 p.brillo(0,y3,70,.16);
 rot(-110.9,y3,-204,e?'LIVE PAGE':'PÁGINA EN VIVO','03');rot(110.9,y2,204,e?'STRUCTURE':'ESTRUCTURA','02');rot(-110.9,y1,-204,e?'CODE':'CÓDIGO','01')}

/* ---------- IV · la prueba: el trabajo funcionando en pantallas ---------- */
function pruebas(p){const e=p.en,t=p.t;ambiente(p,e?['REAL PROJECTS','ONLINE','500+ DELIVERED','16 YEARS']:['PROYECTOS REALES','EN LÍNEA','+500 ENTREGADOS','16 AÑOS']);
 /* monitor */
 p.f('M-20 46H20L26 72H-26Z',1,p.pk(-26,46,52,26)).s('M-20 46H20L26 72H-26Z',.8,1).pza(-52,71,104,7,3,1.2).s('M-9 50V68M9 50V68M0 50V68',.3,.7);
 p.pza(-108,-88,216,136,7).tx('JSCM DISPLAY',0,43.4,2.8,.6);p.hueco(-101,-81,202,119,2,.8);
 const x=p.x;x.save();x.clip(P2(rr(-101,-81,202,119,2)));
 const g=x.createLinearGradient(0,-81,0,-14);g.addColorStop(0,'#061211');g.addColorStop(1,'#0e4a46');p.f(rr(-101,-81,202,67),1,g);p.brillo(0,-20,60,.55);
 p.f(cir(0,-26,25),.9,M);for(let i=0;i<6;i++)p.f(rr(-26,-25+i*4.4,52,1+i*.38),1,'#0c3a37');
 p.f('M-101 -14V-28L-86 -40L-74 -30L-58 -46L-44 -26L-34 -33L-24 -14ZM101 -14V-32L88 -44L72 -27L60 -38L46 -22L36 -30L26 -14Z',1,'#081b1a').s('M-101 -28L-86 -40L-74 -30L-58 -46L-44 -26L-34 -33L-24 -14M101 -32L88 -44L72 -27L60 -38L46 -22L36 -30L26 -14',.9,.9);
 p.f(rr(-101,-14,202,52),1,'#070d0d').s('M-101 -14H101',1,1.1);let d='';for(let i=-9;i<=9;i++)d+=`M${i*6} -14L${i*38} 38`;p.s(d,.28,.7);for(let i=0;i<8;i++){const q=((i+t*.9)%8)/8,y=f1(-14+52*q*q);p.s(P2ruta(`M-101 ${y}H101`),.1+.35*q,.7)}
 p.f('M-5 -14H5L58 38H-58Z',.95,'#0c1111').s('M-5 -14L-58 38M5 -14L58 38',1,1.4);for(let i=0;i<5;i++){const q=((i+t*1.3)%5)/5,y=-14+52*q*q,h=1+6*q;p.f(P2ruta(rr(f1(-.4-1.5*q),f1(y),f1(.8+3*q),f1(h))),.9,H)}
 for(let i=0;i<4;i++){const q=((i+t*.65)%4)/4,k=q*q,X=14+92*k,Y=-14+46*k,h=5+26*k;[-1,1].forEach(s=>p.s(P2ruta(`M${f1(s*X)} ${f1(Y)}V${f1(Y-h)}H${f1(s*(X-6*k-2))}`),.3+.7*q,.8+q).f(P2ruta(cir(f1(s*(X-6*k-2)),f1(Y-h),f1(.7+1.4*k))),1,M))}
 p.en_(Math.sin(t*.9)*13,22,0,q=>{q.f('M-17 11H17V3L12 0L8 -9H-8L-12 0L-17 3Z',1,'#111918').luz('M-17 11H17V3L12 0L8 -9H-8L-12 0L-17 3Z',1.2).f('M-6.6 -7H6.6L9 -1H-9Z',.35,M).f(rr(-15,4,7,2.6,1),1,'#FF6B5E').f(rr(8,4,7,2.6,1),1,'#FF6B5E').f(rr(-15,11,6,4,1),1,'#050505').f(rr(9,11,6,4,1),1,'#050505').s('M-13 -10H13M-9 -10V-6M9 -10V-6',.9,1)});
 p.tx((e?'LAP':'VUELTA')+' 02 / 03',-94,-73,4.2,.95,'left',H).tx(String(Math.floor(t*61)%9000+1000),94,-73,5,1,'right').hueco(-94,-67,34,4,1,.6).f(P2ruta(rr(-93,-66,f1(32*(.55+.4*Math.sin(t*.7))),2,.5)),1);
 x.restore();p.f('M-101 -79V-34L-54 -81H-99Z',.05,'#fff');
 /* teléfono */
 p.pza(-184,-36,62,112,9).f(rr(-162,-32.6,18,2.4,1.2),.7,'#050505').hueco(-179,-28,52,97,3,.7).f(rr(-175,-24,44,30,2),.18).s(rr(-175,-24,44,30,2),.7,.8);
 p.f('M-166 -4L-160 -13H-146L-140 -4ZM-164 -15L-153 -20L-142 -15Z',.8).s('M-168 -2H-138',.9,.9,H);[0,1,2].forEach(i=>{const y=11+i*13;p.f(rr(-175,y,10,10,2),.28+i*.1).f(cir(-170,y+5,2.1),1).f(rr(-162,y+1.6,24-i*4,2.4,.6),.95,H).f(rr(-162,y+6,16+i*3,1.8,.5),.4,H).s(`M-133 ${y+3.4}L-131 ${y+5}L-133 ${y+6.6}`,.8,.8)});p.f(rr(-175,53,44,9,4.5),1).tx(e?'ENTER':'ENTRAR',-153,57.8,3.4,1,'center','#06211f').s('M-160 72.4H-146',.7,1.2);
 /* tableta */
 p.pza(122,-30,82,104,7).f(cir(163,-26.4,.9),.8).hueco(127,-23,72,90,2,.7);p.s('M127 -13H199',.35,.6).tx(e?'RESULTS':'RESULTADOS',131,-18,3.4,.95,'left',H).f(cir(194,-18,1.3),Math.sin(t*3)>0?1:.25);
 p.s('M132 -4V26H195M132 6H195M132 16H195',.3,.6);const V=[20,14,17,9,11,2,-3];const lin=V.map((v,i)=>[135+i*9.4,v]);p.f(poli([[135,26],...lin,[191.4,26]],1),.14).luz(poli(lin),1.4);lin.forEach(([a,b],i)=>p.f(cir(a,b,1.7),1,'#0b0c0c').s(cir(a,b,1.7),1,.9,i===6?H:A));
 [12,19,15,24,21,29,26].forEach((h,i)=>{const k=h*(.82+.18*Math.sin(t*1.4+i));p.f(P2ruta(rr(132+i*9.2,f1(63-k),6,f1(k),1)),.35+.09*i)});p.s('M131 63.4H196',.6,.8);
 /* sello */
 p.en_(118,-86,0,q=>{q.f(cir(0,0,20),1,'#0c1413');q.en_(0,0,t*.25,k=>k.s(marcas(16.4,19.4,40),.8,.9));q.luz(cir(0,0,20),1.4).s(cir(0,0,13.6),.6,.8).s('M-6.5 .5L-2 5.4L7 -5',1,2.6,H)});
 p.pista('M138 -86H168L182 -72',182,-72,3,1);p.pista('M-108 -50H-150L-160 -60',-160,-60,5,0)}

/* ---------- V · en acción: cámara de cine con la película corriendo ---------- */
function carrete(p,X,Y,R,g){p.en_(X,Y,0,q=>{q.f(cir(0,0,R),1,q.pk(-R,-R,R*2,R*2)).luz(cir(0,0,R),1.6).s(cir(0,0,R*.93),.14,.7,'#fff');
 q.en_(0,0,g,k=>{for(let i=0;i<5;i++)k.en_(0,0,i*TAU/5,z=>{const a=.44,r1=R*.38,r2=R*.8,d=`M${pol(r1,-a).join(' ')}L${pol(r2,-a).join(' ')}A${r2} ${r2} 0 0 1 ${pol(r2,a).join(' ')}L${pol(r1,a).join(' ')}A${r1} ${r1} 0 0 0 ${pol(r1,-a).join(' ')}Z`;z.f(d,1,'#070909');[.46,.52,.58,.64,.7,.75].forEach((h,j)=>z.s(`M${pol(R*h,-a+.03).join(' ')}A${f1(R*h)} ${f1(R*h)} 0 0 1 ${pol(R*h,a-.03).join(' ')}`,.24+j*.06,.8));z.s(d,.9,1).f(cir(R*.87,0,1.3),.8,M)});k.s(marcas(R*.955,R*.995,60),.6,.7).f(cir(0,0,R*.27),1,'#151716').s(cir(0,0,R*.27),1,1.1).f(pines(R*.12,R*.19,6,1.4),.9,M)});
 q.f(cir(0,0,R*.1),1,'#0a0b0b').s(cir(0,0,R*.1),1,1,H)})}
function camara(p){const e=p.en,t=p.t;ambiente(p,e?['CAMERA · ON','24 FPS','REEL 05','ACTION']:['CÁMARA · LISTA','24 FPS','ROLLO 05','ACCIÓN']);
 /* haz */
 const x=p.x,g=x.createLinearGradient(134,0,225,0);g.addColorStop(0,'rgba(159,250,244,.42)');g.addColorStop(1,'rgba(0,212,200,0)');p.f('M132 -16L232 -58V72L132 28Z',1,g).s('M132 -16L226 -55M132 28L226 69',.35,.7).r('M132 6H226',[6,5],.6,.8,-t*18);
 p.r('M-86 -46C-70 -20 -52 -12 -36 -8M66 -44C62 -28 48 -16 36 -8',[2,1.6],.9,3.4,-t*14).s('M-90 -44C-74 -18 -54 -9 -36 -5M71 -42C66 -26 50 -13 36 -5',.7,.8);
 carrete(p,-56,-64,47,t*.55);carrete(p,42,-66,39,t*.66);
 /* visor y empuñadura */
 p.pza(-128,-12,36,20,4,1.3).f(rr(-138,-15,11,26,3),1,'#0b0c0c').s(rr(-138,-15,11,26,3),.9,1.1).s('M-135 -11V7M-131.6 -11V7',.4,.7);p.f('M-92 14H-108L-116 42H-100Z',1,p.pk(-116,14,24,28)).s('M-92 14H-108L-116 42H-100Z',.8,1).s('M-109 20H-94M-111 26H-96M-113 32H-98',.35,.8);
 /* cuerpo */
 p.pza(-92,-18,164,68,7,1.8).pat(-80,-18,60,68,7);
 p.hueco(-85,-10,58,34,2,.85);let w='';for(let i=0;i<27;i++){const h=2+Math.abs(Math.sin(i*.9+t*5)*Math.cos(i*.37+t*1.7))*11;w+=rr(f1(-82+i*2),f1(7-h),1.1,f1(h*2),.3)}p.f(P2ruta(w),.9).s('M-85 7H-27',.3,.6).tx('REC',-81,-6,3,1,'left','#FF6B5E').f(cir(-70,-6.2,1.3),Math.sin(t*4)>0?1:.15,'#FF5A5A').tx('00:0'+(1+Math.floor(t/60)%9)+':'+String(Math.floor(t)%60).padStart(2,'0')+':'+String(Math.floor(t*24)%24).padStart(2,'0'),-30,-6,3,.9,'right',H);
 p.en_(-6,8,0,q=>{q.f(cir(0,0,15),1,'#101211').s(cir(0,0,15),.95,1.2).s(marcas(11.4,14,36,3,10),.7,.7);q.en_(0,0,Math.sin(t*.6)*.9-.7,k=>k.s('M0 0V-10',1,1.6,H));q.f(cir(0,0,3),1,A)});p.tx('FPS',-6,28,2.7,.7);
 [[20,-9],[30,-9],[40,-9]].forEach(([X,Y],i)=>p.f(cir(X,Y,2.8),1,'#0b0c0c').s(cir(X,Y,2.8),.9,.9).f(cir(X,Y,1.2),i===Math.floor(t*2)%3?1:.25));
 let v='';for(let i=0;i<6;i++)v+=rr(18,-1+i*4,26,1.9,.9);p.f(v,1,'#070808').s(v,.45,.6);p.tx('JSCM · CINE 35',-85,33,4.2,.95,'left',H).tx(e?'16 YEARS ROLLING':'16 AÑOS RODANDO',-85,41,2.9,.6,'left');p.hueco(16,28,30,16,1.5,.6).tx('ISO 800',31,33,2.9,.8).tx('T 1.5',31,39,2.9,.8);
 [[-88,-14],[68,-14],[-88,46],[68,46]].forEach(([X,Y])=>p.s(cir(X,Y,1.5),.7,.7).s(`M${X-1} ${Y-1}L${X+1} ${Y+1}`,.7,.7));
 /* óptica lateral y parasol */
 [[72,-13,10,40],[82,-16,16,46],[98,-12,8,38]].forEach(([X,Y,a,b])=>p.f(rr(X,Y,a,b,1.5),1,p.pk(X,Y,a,b)).s(rr(X,Y,a,b,1.5),.95,1.2));let k='';for(let i=0;i<15;i++)k+=`M84 ${f1(-13.5+i*2.95)}H96`;p.s(k,.6,.8);p.f('M106 -12L134 -26V38L106 26Z',1,p.pk(106,-26,28,64)).luz('M106 -12L134 -26V38L106 26Z',1.5).s('M113 -13V27M120 -17V31M127 -20V34',.35,.8).f('M134 -26H138V38H134Z',1,M);
 /* película con fotogramas en movimiento */
 const y=68,h=38,o=(t*16)%46;x.save();x.beginPath();x.rect(-206,y-3,412,h+6);x.clip();p.f(rr(-206,y,412,h),1,'#0b0d0d').s(`M-206 ${y}H206M-206 ${y+h}H206`,1,1.4);let pf='';for(let i=-1;i<48;i++){const X=f1(-206+i*9.2-(o%9.2));pf+=rr(X,y+2.4,4.4,4,1)+rr(X,y+h-6.4,4.4,4,1)}p.f(P2ruta(pf),.85,M);
 for(let i=0;i<11;i++)p.en_(-206+i*46-o,y+9,0,q=>{const n=(i+Math.floor(t*16/46))%4;q.f(rr(1.5,0,43,20,1),1,'#0a2523').s(rr(1.5,0,43,20,1),.8,.9);
  if(n===0)q.f(cir(23,9,5),.9,M).f('M1.5 20V15L11 9L18 14L28 8L44.5 16V20Z',.7);else if(n===1)q.f(cir(23,7,3.6),.9,H).f('M14 20C14 11 32 11 32 20Z',.8).s('M34 5H41M34 8H39',.7,.8);else if(n===2)q.f('M18 5L31 10L18 15Z',1,H).s(cir(23,10,8),.8,.9);else q.s('M5 14C10 2 16 2 21 10S34 18 41 5',1,1.3).f(cir(21,10,1.6),1,H)});x.restore()}

/* ---------- VI · juega: mando con interior a la vista ---------- */
const MC='M-76 -64C-52 -72 -36 -61 0 -61C36 -61 52 -72 76 -64C112 -54 134 4 143 50C149 84 120 100 99 77C85 60 76 45 54 43H-54C-76 45 -85 60 -99 77C-120 100 -149 84 -143 50C-134 4 -112 -54 -76 -64Z';
function palanca(p,X,Y,dx,dy){p.en_(X,Y,0,q=>{q.f(cir(0,0,21),1,'#0a0b0b').luz(cir(0,0,21),1.3).s(marcas(17.4,20,48),.5,.7).s(cir(0,0,16.4),.5,.7);q.en_(dx,dy,0,k=>{k.f(cir(0,0,13),1,k.pk(-13,-13,26,26)).s(cir(0,0,13),1,1.3).s(marcas(10.2,12.4,30),.65,.8).s(cir(0,0,8.6),.7,.8).f(cir(0,0,8.4),.12).s('M-5 -4A6.6 6.6 0 0 1 3 -6',.7,1.4,'#fff')})})}
function mando(p){const e=p.en,t=p.t;ambiente(p,e?['PLAYER 1','READY','NO INSTALL','PLAY']:['JUGADOR 1','LISTO','SIN INSTALAR','JUEGA']);
 /* gatillos */
 ['M-104 -58C-100 -84 -62 -88 -50 -70L-54 -62C-70 -70 -88 -66 -98 -54Z','M104 -58C100 -84 62 -88 50 -70L54 -62C70 -70 88 -66 98 -54Z'].forEach(d=>p.f(d,1,p.pk(-104,-88,208,34)).luz(d,1.3));p.s('M-92 -70C-82 -78 -68 -79 -58 -72M92 -70C82 -78 68 -79 58 -72',.45,.8).tx('L',-78,-73,4,.8).tx('R',78,-73,4,.8);
 /* cable */
 p.pza(-8,-72,16,11,2,1.1).s('M0 -72C0 -96 26 -92 30 -112',.9,3.6).s('M0 -72C0 -96 26 -92 30 -112',1,1.2,'#0b0c0c').r('M0 -72C0 -96 26 -92 30 -112',[5,40],1,2,t*24);
 p.f(MC,1,p.pk(-140,-64,280,150)).luz(MC,1.9);p.en_(0,1.5,0,q=>q.s(MC,.14,.8,'#fff'),.955);p.en_(0,2,0,q=>q.r(MC,[3,3],.4,.7),.9);
 /* empuñaduras con textura */
 const x=p.x;x.save();x.clip(P2(MC));let d='';for(let i=0;i<16;i++)for(let j=0;j<12;j++)[-1,1].forEach(s=>{const a=s*(98+i*3.4-(j%2)*1.7),b=24+j*4.6;d+=rr(f1(a-.7),f1(b-.7),1.4,1.4,.5)});p.f(d,.42);p.s('M-86 60C-96 34 -112 18 -140 14M86 60C96 34 112 18 140 14',.75,1);x.restore();
 /* pistas internas */
 [['M-30 -20H-46L-56 -28H-62',-62,-28],['M-30 -12H-40L-52 -2V4',-52,4],['M30 -20H46L56 -28H62',62,-28],['M30 -12H40L52 -2V4',52,4],['M-16 8V15L-21 20',-21,20],['M16 8V15L21 20',21,20],['M-84 -46L-76 -54H-48',-48,-54],['M84 -46L76 -54H48',48,-54]].forEach((q,i)=>p.pista(q[0],q[1],q[2],i,i%2));
 /* cruceta */
 p.en_(-86,-20,0,q=>{q.f(cir(0,0,26),1,'#0d0f0f').s(cir(0,0,26),.9,1.1).s(marcas(23,25.4,44),.45,.7);const c='M-6 -19H6V-6H19V6H6V19H-6V6H-19V-6H-6Z';q.f(c,1,q.pk(-19,-19,38,38)).luz(c,1.4).s(cir(0,0,4),.6,.8);['M0 -16L3 -11H-3Z','M0 16L3 11H-3Z','M-16 0L-11 3V-3Z','M16 0L11 3V-3Z'].forEach((k,i)=>q.f(k,Math.floor(t*1.5)%4===i?1:.35,M))});
 /* botones */
 p.en_(86,-20,0,q=>{q.f(cir(0,0,26),1,'#0d0f0f').s(cir(0,0,26),.9,1.1).s('M0 -14L14 0L0 14L-14 0Z',.25,.7);[[0,-14.5],[14.5,0],[0,14.5],[-14.5,0]].forEach(([a,b],i)=>{const on=Math.floor(t*2.2)%4===i;if(on)q.brillo(a,b,15,.6);q.f(cir(a,b,7.4),1,on?A:q.pk(a-7,b-7,14,14)).s(cir(a,b,7.4),1,1.3).s(cir(a,b,5.4),on?.2:.4,.7,on?'#06211f':A);const c=on?'#06211f':H;i===0?q.f(`M${a} ${b-2.6}L${a+2.6} ${b+2}H${a-2.6}Z`,1,c):i===1?q.f(rr(a-2.2,b-2.2,4.4,4.4,.6),1,c):i===2?q.s(cir(a,b,2.4),1,1.3,c):q.s(`M${a-2.4} ${b}H${a+2.4}M${a} ${b-2.4}V${b+2.4}`,1,1.3,c)})});
 palanca(p,-46,22,Math.cos(t*1.3)*3.4,Math.sin(t*1.7)*3);palanca(p,46,22,Math.sin(t*1.1)*3.4,Math.cos(t*1.9)*2.6);
 /* pantalla con partida */
 p.pza(-35,-52,70,60,5,1.5);p.hueco(-30.5,-47.5,61,48,1.5,.8);x.save();x.clip(P2(rr(-30.5,-47.5,61,48,1.5)));for(let i=0;i<14;i++)p.f(rr(f1(-30+((i*17.3)%60)),f1(-46+((i*7.7)%24)),1,1),.3+.6*Math.abs(Math.sin(t*2+i)),H);
 const u=(t*22)%72;[0,24,48].forEach((k,i)=>{const X=36-((u+k)%72);p.f(P2ruta(rr(f1(X),-12+(i%2)*3,7,14)),.95).s(P2ruta(`M${f1(X)} ${-8+(i%2)*3}H${f1(X+7)}`),.6,.8,'#06211f')});p.f(rr(-31,-3.4,62,4.4),.85);for(let i=0;i<12;i++)p.f(P2ruta(rr(f1(-32+i*6-(t*22)%6),-2,2.4,1.4)),.8,'#06211f');
 const sal=[0,24,48].map(k=>36-((u+k)%72)).reduce((a,X)=>{const q=cl(1-Math.abs(X+3.5+12)/15);return Math.max(a,q)},0),jy=-13-Math.sin(sal*Math.PI/2)*18;p.en_(-16,jy,0,q=>q.f(rr(-3,0,8,2,0)+rr(-4,2,10,4,0)+rr(-3,6,3,3.4,0)+rr(2,6,3,3.4,0),1,H).f(rr(2.4,2.4,2,2),1,'#06211f'));
 p.tx('HI 09450',-27.4,-43,3.2,.9,'left',H).tx(String(Math.floor(t*40)%99999).padStart(5,'0'),27.4,-43,3.2,1,'right');x.restore();
 p.f(rr(-13,14,10,4,2),.9,M).f(rr(3,14,10,4,2),.9,M).f(cir(0,27,5),1,'#0b0c0c').luz(cir(0,27,5),1.1,.5+.5*Math.abs(Math.sin(t*1.6))).tx('J',0,27.3,4.2,1,'center',H);
 [0,1,2,3].forEach(i=>p.f(rr(-9+i*5,37,3,1.6,.6),i===0||Math.floor(t)%4>=i?1:.2));p.tx('WEB · TOUCH · 3D',0,58,3.4,.7)}

/* ---------- VII · el camino: relieve de alambre con la ruta hasta la cima ---------- */
const FIL=20,alt=(u,v)=>{const g=(a,b,s,q)=>a*Math.exp(-((u-b[0])**2/(2*s*s)+(v-b[1])**2/(2*q*q)));return g(98,[.24,.2],.17,.2)+g(50,[-.36,.12],.15,.2)+g(36,[.72,.3],.13,.22)+g(24,[-.76,.4],.14,.24)+(Math.sin(u*17+v*9)*Math.cos(v*21-u*6)*.5+.5)*6.5+Math.sin(u*41+v*30)*1.4};
const proy=(u,v)=>[u*(150+72*v),-14+124*v*v*.55+v*52-alt(u,v)*(1-v*.35)];
const RELIEVE=Array.from({length:FIL},(_,j)=>{const v=j/(FIL-1),q=[];for(let i=0;i<=84;i++)q.push(proy(-1+i/42,v));return{v,l:poli(q),r:poli([...q,[q[84][0],140],[q[0][0],140]],1)}});
const COL=Array.from({length:29},(_,i)=>{const u=-1+i/14,q=[];for(let j=0;j<FIL;j++)q.push(proy(u,j/(FIL-1)));return q});
const RUTA=(()=>{const k=[[-.74,.98],[-.4,.86],[-.02,.92],[.36,.8],[.34,.66],[-.06,.62],[-.2,.52],[.06,.45],[.32,.41],[.3,.34],[.16,.3],[.24,.21]],o=[];for(let i=0;i<k.length-1;i++){const a=k[Math.max(0,i-1)],b=k[i],c=k[i+1],d=k[Math.min(k.length-1,i+2)];for(let s=0;s<14;s++){const t=s/14,f=h=>.5*(2*b[h]+(c[h]-a[h])*t+(2*a[h]-5*b[h]+4*c[h]-d[h])*t*t+(3*b[h]-a[h]-3*c[h]+d[h])*t*t*t),q=proy(f(0),f(1));o.push([q[0],q[1]-1.4])}}const z=proy(.24,.21);o.push([z[0],z[1]-1.4]);return o})(),RD=poli(RUTA);
function camino(p){const e=p.en,t=p.t;ambiente(p,e?['ROUTE · 2010','ALT · TODAY','4 STEPS','ONE WAY: UP']:['RUTA · 2010','CIMA · HOY','4 PASOS','SIEMPRE ARRIBA'],.7);
 /* sol técnico tras la cumbre */
 p.en_(44,-62,0,q=>{q.brillo(0,0,80,.4).r(cir(0,0,46),[10,4,2,4],.6,.9,t*5).s(marcas(50,54,72,6,58),.5,.7).s(cir(0,0,36),.4,.8);q.en_(0,0,t*.08,k=>k.s('M-62 0H-54M54 0H62M0 -62V-54',.8,1.1))});
 const x=p.x;x.save();x.beginPath();x.rect(-214,-130,428,238);x.clip();
 RELIEVE.forEach((r,j)=>{p.f(r.r,1,j%2?'#0b0f0f':'#0a0d0d').f(r.r,.03);p.s(r.l,.28+.5*r.v,.7+r.v*.5);if(j)COL.forEach((c,i)=>{if(i%2===0||j>8)p.s(poli([c[j-1],c[j]]),.13+.16*r.v,.6)})});
 const b=(t*.16)%1.25;if(b<1){const q=[];for(let i=0;i<=84;i++)q.push(proy(-1+i/42,b));p.s(P2ruta(poli(q)),.9*(1-b),1.6,M)}
 x.restore();
 p.s(RD,.16,11).s(RD,.3,6).s(RD,1,2.6).r(RD,[3.4,3.4],1,1,-t*7,'#06211f').r(RD,[12,150],1,3.4,-t*46,H);
 const N=e?['UNDERSTAND','DESIGN','BUILD','LAUNCH']:['ENTENDER','DISEÑAR','CONSTRUIR','LANZAR'];
 [[6,44,-1],[44,40,1],[92,46,-1],[RUTA.length-1,30,1]].forEach(([i,h,d],n)=>{const [X,Y]=RUTA[i],T=f1(Y-h),fin=n===3,w=fin?52:58,L=d<0?X-w+8:X-8;
  p.s(P2ruta(cir(f1(X),f1(Y),7+3*((t*.7+n*.25)%1))),1-((t*.7+n*.25)%1),1);p.f(cir(f1(X),f1(Y),4),1,'#0b0c0c').luz(cir(f1(X),f1(Y),4),1.3).f(cir(f1(X),f1(Y),1.6),1,H);
  p.s(P2ruta(`M${f1(X)} ${f1(Y-4)}V${T}`),.95,1.1);if(fin){const o=Math.sin(t*3)*1.6;p.f(P2ruta(`M${f1(X)} ${T}C${f1(X+8)} ${f1(T-3+o)} ${f1(X+15)} ${f1(T+4-o)} ${f1(X+25)} ${f1(T+o)}V${f1(T+13+o)}C${f1(X+15)} ${f1(T+17-o)} ${f1(X+8)} ${f1(T+10+o)} ${f1(X)} ${f1(T+13)}Z`),1).tx('04  '+N[3],X+30,T+6.5,4.6,1,'left',H)}
  else if(p.S<1.2)p.f(P2ruta(rr(f1(X-9),T-15,18,15,3)),1).tx('0'+(n+1),X,T-7,9,1,'center','#06211f');/* móvil: solo el número, los nombres van debajo */
  else{p.f(P2ruta(rr(f1(L),T-13,w,13,2.4)),1,'#101312').luz(P2ruta(rr(f1(L),T-13,w,13,2.4)),1.1).f(P2ruta(rr(f1(L+2),T-11,10,9,1.4)),1).tx('0'+(n+1),L+7.2,T-6.2,4.2,1,'center','#06211f').tx(N[n],L+15.5,T-6.2,4,1,'left',H,.06)}})}

/* ---------- VIII · tu proyecto: objetivo que enfoca y se cierra sobre la idea ---------- */
const DI={pin:pines(108,113.5,72,1.3),k1:marcas(97,106,150),k2:marcas(80,84,120,10,87)};
function diafragma(p){const e=p.en,t=p.t;ambiente(p,e?['FOCUS · YOU','F / 2010','YOUR IDEA','ACTION']:['FOCO · TÚ','F / 2010','TU IDEA','ACCIÓN'],1);
 [[-150,-78,-92,-58],[-168,0,-114,0],[-150,78,-92,58],[150,-78,92,-58],[168,0,114,0],[150,78,92,58]].forEach(([x,y,a,b],i)=>{const s=x<0?1:-1;p.pista(y?`M${a} ${b}L${f1(a-s*22)} ${y}H${x}`:`M${a} ${b}H${x}`,x,y,i*3,i%2)});
 if(p.S>1.2)[[-196,-86,e?'DESIGN':'DISEÑO'],[-206,-8,'VIDEO'],[-196,70,e?'CODE':'CÓDIGO'],[154,-86,'UI / UX'],[172,-8,'IA'],[154,70,'MOTION']].forEach(([x,y,s])=>{const w=s==='IA'?30:s==='VIDEO'?36:43;p.pza(x,y,w,16,3,1.1).tx(s==='IA'&&e?'AI':s,x+w/2,y+8.3,4,1,'center',H,.08)});
 p.f(DI.pin,.85,M).f(cir(0,0,109),1,p.pk(-109,-109,218,218)).luz(cir(0,0,109),1.9);
 p.en_(0,0,Math.sin(t*.35)*.35,q=>q.s(DI.k1,.55,1).f(cir(0,-101.5,2.4),1,H));p.s(cir(0,0,95),.95,1.3).s(cir(0,0,107),.35,.7);
 p.f(cir(0,0,94),1,'#0d0f0f');p.en_(0,0,-t*.045,q=>{q.s(DI.k2,.75,.8);circulo(q,e?'YOUR PROJECT STARTS HERE · JSCM 1:1.4 · SINCE 2010 · ':'TU PROYECTO EMPIEZA AQUÍ · JSCM 1:1.4 · DESDE 2010 · ',90.4,4,1,0,H)});
 p.luz(cir(0,0,77),1.4).f(cir(0,0,76),1,p.pk(-76,-76,152,152)).s(cir(0,0,72),.4,.7).r(cir(0,0,69.4),[1.5,3],.7,2.2,t*3);
 const r=50-28*cl(p.m)+Math.sin(t*1.1)*2.2;p.f(cir(0,0,66),1,'#050606');p.brillo(0,0,r*1.25,.85,'140,255,246').brillo(0,0,r*.5,.9,'255,255,255');iris(p,0,0,66,r,9,.2+(50-r)*.012);
 [r*.72,r*.45].forEach((q,i)=>p.r(P2ruta(cir(0,0,f1(q))),[4,3],.8,.8,t*(i?-6:6),H));p.s(P2ruta(`M${f1(-r*.3)} 0H${f1(-r*.12)}M${f1(r*.12)} 0H${f1(r*.3)}M0 ${f1(-r*.3)}V${f1(-r*.12)}M0 ${f1(r*.12)}V${f1(r*.3)}`),1,1.2,'#06211f');
 p.luz(cir(0,0,66),1.3);p.s('M-55 -30A63 63 0 0 1 -16 -61',.55,3.4,'#fff').s('M-58 -22A62 62 0 0 0 -61 -12',.4,2.6,'#fff').s('M56 26A62 62 0 0 1 30 54',.28,2.2,'#fff').f(cir(30,-34,4.4),.18,M).f(cir(38,-43,2.2),.3,'#fff')}

/* calidad adaptable: si el equipo no sostiene el ritmo, los lienzos bajan de resolución en vez de trabarse */
let nit=1,lentos=0,previo=0;
export const nitidez=()=>Math.min(2,window.devicePixelRatio||1)*nit;
export function ritmo(n){const dt=n-previo;if(dt<1)return;previo=n;if(dt>400||nit<=.5)return;lentos=dt>55?lentos+1:Math.max(0,lentos-1);if(lentos>14){lentos=0;nit=nit>.8?.7:.5}}
export {cir,rr,poli,pol,marcas,pines,iris,objetivo,P2ruta,PTS,A,H,M,TAU};
export const LAMINAS=[null,oficios,codigo,pruebas,camara,mando,camino,diafragma];
