import { Lapiz, LAMINAS, nitidez } from './laminas.js';
/* El hilo de la historia: la idea (punto turquesa) que viaja por la página.
 * 1) dibujaViaje: entre actos la cámara entra en la lámina de un acto y dentro aparece la del siguiente (láminas en laminas.js).
 * 2) createHilo: dentro de cada sección el punto acompaña lo que está activo y cambia de forma según el oficio. */
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),TAU=Math.PI*2;
const ESC=16;/* cuánto entra la cámara de un acto al siguiente */
const MOTAS=Array.from({length:70},(_,i)=>({a:(i*2.39996)%TAU,z:(i*.6180339)%1,w:.6+((i*37)%10)/10}));
function lamina(x,i,cx,cy,S,al,giro,t,en,m){if(!LAMINAS[i]||al<=.01||S<.03)return;x.save();x.translate(cx,cy);if(giro)x.rotate(giro);x.scale(S,S);x.lineJoin=x.lineCap='round';LAMINAS[i](new Lapiz(x,S,al,t,en,m));x.restore();x.globalAlpha=1}
/* a,b láminas · m 0→1 viaje de a hacia b · sal 0→1 la cámara sale hacia la escena · t segundos · fy centro · fr escala */
export function dibujaViaje(cv,{a,b,m,sal,t,en,fy=.5,fr=.004}){const d=nitidez(),W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);
 const cx=W/2,cy=H*fy,S=Math.min(W/440,H*fr),e=m<.5?4*m*m*m:1-Math.pow(-2*m+2,3)/2,z=Math.pow(ESC,e),v=Math.sin(Math.PI*clamp(e));
 /* motas: velocidad de la cámara */
 if(v>.03||sal>.02){const vel=Math.max(v,sal*.7),mx=Math.hypot(W,H)*.55;x.lineCap='round';MOTAS.forEach(p=>{const q=(p.z+e*1.7+sal*.5)%1,r=q*q*mx,l=(8+70*vel)*q;x.strokeStyle='rgba('+(p.w>1.3?'239,233,218':'0,212,200')+','+(vel*q*.55).toFixed(3)+')';x.lineWidth=p.w*(.5+q);const c=Math.cos(p.a),s=Math.sin(p.a);x.beginPath();x.moveTo(cx+c*r,cy+s*r);x.lineTo(cx+c*(r+l),cy+s*(r+l));x.stroke()})}
 if(a>0)lamina(x,a,cx,cy,S*z,clamp(1.2-Math.log(z)/Math.log(ESC)*1.7),0,t,en,1);
 lamina(x,b,cx,cy,S*z/ESC*(1+sal*2.6),clamp((e-.2)/.35)*(1-sal*sal),(1-e)*-.35,t,en,m);
 /* la idea: el punto en el centro del que nace la siguiente lámina */
 const g=clamp(1-Math.abs(e-.42)/.42);if(g>0){const r=26+20*g,G=x.createRadialGradient(cx,cy,0,cx,cy,r);G.addColorStop(0,'rgba(200,255,250,'+g+')');G.addColorStop(.16,'rgba(0,212,200,'+(.9*g).toFixed(3)+')');G.addColorStop(1,'rgba(0,212,200,0)');x.fillStyle=G;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
}

/* dónde se posa el punto en cada sección y qué forma toma (clases en actos.css) */
const D=document,ult=(e)=>{const n=D.createTreeWalker(e,4);let t=null,k;while((k=n.nextNode()))if(k.nodeValue.trim())t=k;if(!t)return null;const s=t.nodeValue.trimEnd().length,r=D.createRange();r.setStart(t,s-1);r.setEnd(t,s);return r.getBoundingClientRect()};
const PARADAS={
 s1r:{c:'idea',t:r=>{let u=null;r.querySelectorAll('.rs-r s').forEach(b=>{const q=b.getBoundingClientRect();if(q.width>.5)u=[q.right,q.top+q.height/2]});return u}},
 s1p:{c:'idea',t:r=>{const b=r.querySelector('.nl .on .nq');return b&&(q=>[q.left,q.top])(b.getBoundingClientRect())}},
 s1:{c:'idea',t:r=>{const b=r.querySelector('#blocks .on');return b&&(q=>[q.left,q.top])(b.getBoundingClientRect())}},
 sc:{c:'codigo',t:r=>{const b=r.querySelector('#code .cnr');return b&&(q=>[q.left+q.width/2,q.top+q.height/2])(b.getBoundingClientRect())}},
 s2:{c:'trazo',t:r=>{const b=r.querySelector('#bar');return b&&(q=>[q.right,q.top+q.height/2])(b.getBoundingClientRect())}},
 s2a:{c:'cuadro',t:r=>{const b=r.querySelector('.jcat.on');return b&&(q=>[q.left+10,q.top])(b.getBoundingClientRect())}},
 s2c:{c:'cuadro',t:r=>{const b=r.querySelector('.vib1.on');return b&&(q=>[q.left+10,q.top])(b.getBoundingClientRect())}},
 s2b:{c:'pixel',t:r=>{const b=r.querySelector('.jgl li.on');return b&&(q=>[q.left-14,q.top])(b.getBoundingClientRect())}},
 s3:{c:'aro',t:r=>{const b=r.querySelector('#pl svg'),p=r.querySelector('#ppath');return b&&(q=>[q.left+q.width*(1-(parseFloat(p.style.strokeDashoffset)||0)),q.top+q.height/2])(b.getBoundingClientRect())}},
 s4:{c:'aro',t:r=>{const b=r.querySelectorAll('.st li.on');return b.length?(q=>[q.left,q.top+q.height/2])(b[b.length-1].getBoundingClientRect()):null}},
 fin:{c:'final',t:r=>{const b=r.querySelector('#fin h2'),q=b&&ult(b);return q&&[q.left+q.width/2,q.bottom-q.height*.24]}}};
export function createHilo(root){
 const e=D.createElement('div');e.className='hilo';e.setAttribute('aria-hidden','true');e.innerHTML='<i></i>';root.append(e);const i=e.firstChild;
 const S=Object.keys(PARADAS).map(id=>[id,root.querySelector('#'+id)]).filter(s=>s[1]);
 let alive=true,raf=0,lt=0,x=innerWidth/2,y=innerHeight*.4,vx=0,vy=0,o=0,tapa=0,id='',quieto=0;
 const paso=now=>{raf=0;if(!alive)return;const dt=Math.min(.05,lt?(now-lt)/1000:.016);lt=now;const vh=innerHeight;
  let n='';S.forEach(([k,s])=>{if(s.getBoundingClientRect().top<vh*.5)n=k});
  if(n!==id){id=n;i.className=n?PARADAS[n].c:''}
  let t=n?PARADAS[n].t(root):null;if(t&&(t[1]<64||t[1]>vh-14||t[0]<-4||t[0]>innerWidth+4))t=null;
  const vis=t&&tapa<.5?1:0;
  if(tapa>.5){x=innerWidth/2;y=vh*.4;vx=vy=0}/* sale del centro del título de acto */
  else if(t){const k=90,c=2*Math.sqrt(k)*.86,st=Math.max(1,Math.ceil(dt/.012)),h=dt/st;for(let j=0;j<st;j++){vx+=((t[0]-x)*k-vx*c)*h;vy+=((t[1]-y)*k-vy*c)*h;x+=vx*h;y+=vy*h}}
  o+=(vis-o)*(1-Math.exp(-dt/.09));
  const sp=Math.hypot(vx,vy),est=Math.min(3.2,sp/520);
  e.style.opacity=o.toFixed(3);e.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
  e.style.setProperty('--ang',Math.atan2(vy,vx).toFixed(3)+'rad');e.style.setProperty('--cola',(est*26).toFixed(1)+'px');
  const mov=sp>2||Math.abs(vis-o)>.01||(t&&Math.hypot(t[0]-x,t[1]-y)>.4);quieto=mov?0:quieto+1;
  if(quieto<20)raf=requestAnimationFrame(paso);else lt=0};
 const mover=()=>{quieto=0;if(!raf&&alive)raf=requestAnimationFrame(paso)};
 return{mover,tapa(v){tapa=v},stop(){alive=false;cancelAnimationFrame(raf);e.remove()}}}
