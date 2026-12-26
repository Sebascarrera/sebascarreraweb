/* Capa de ritmo y sonido. Todo se sintetiza aquí con Web Audio: no hay archivos ni música de terceros.
 * Nunca suena solo: hay que pulsar el botón (o «Entrar con sonido» en el prólogo). */
import { ACTOS } from './actos.js';
import { pulso } from './laminas.js';
const TX={es:['Activar sonido','Silenciar'],en:['Turn sound on','Mute']},PASO=60/92/4,hz=m=>440*Math.pow(2,(m-69)/12);
/* partitura por acto: acordes (2 compases cada uno), arpegio en 16 pasos (índice de nota o -1), bombo, platillo, palmas y bajo */
const _=-1,ACT=[
 {ac:[[45,57,60,64,71],[41,57,60,64,67]],ar:[_,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],k:[1,0,.6,0,0,0,0,0,0,0,0,0,0,0,0,0],h:[],p:[],b:[],on:'sine',g:.115,co:620},
 {ac:[[41,57,60,64,67],[43,55,59,62,66],[45,57,60,64,71],[38,57,60,65,69]],ar:[1,_,3,_,2,_,4,_,1,_,3,_,4,_,2,_],k:[1,0,0,0,0,0,.5,0,.9,0,0,0,0,0,0,0],h:[0,0,.5,0,0,0,.5,0,0,0,.5,0,0,0,.5,0],p:[],b:[1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0],on:'triangle',g:.127,co:1400},
 {ac:[[38,57,60,65,69],[45,57,60,64,71],[41,57,60,65,69],[43,55,59,62,67]],ar:[1,2,3,4,3,2,1,2,3,4,3,2,4,3,2,1],k:[1,0,0,0,0,0,0,0,1,0,0,.4,0,0,0,0],h:[0,0,.6,0,.3,0,.6,0,0,0,.6,0,.3,0,.6,.3],p:[],b:[1,0,0,1,0,0,1,0,0,0,1,0,0,0,0,0],on:'square',g:.041,co:1100},
 {ac:[[36,55,60,64,67],[43,55,59,62,67],[45,57,60,64,69],[41,57,60,65,69]],ar:[1,_,2,_,3,_,_,4,_,3,_,2,3,_,_,_],k:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],h:[0,0,.7,0,0,0,.7,0,0,0,.7,0,0,0,.7,.4],p:[0,0,0,0,.6,0,0,0,0,0,0,0,.6],b:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],on:'triangle',g:.127,co:1900},
 {ac:[[43,55,59,62,67],[45,57,60,64,69],[41,57,60,65,69],[43,55,62,65,71]],ar:[4,_,_,3,_,_,2,_,4,_,_,3,_,2,_,_],k:[1,0,0,0,1,0,0,.4,1,0,0,0,1,0,0,0],h:[.4,.3,.7,.3,.4,.3,.7,.3,.4,.3,.7,.3,.4,.3,.7,.5],p:[0,0,0,0,.8,0,0,0,0,0,0,0,.8],b:[1,0,1,0,0,1,0,0,1,0,1,0,0,1,0,1],on:'sawtooth',g:.046,co:1500},
 {ac:[[45,69,72,76,81],[41,69,72,77,81],[36,67,72,76,79],[43,67,71,74,79]],ar:[1,2,3,4,1,2,3,4,2,3,4,3,2,3,4,3],k:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,.5,0],h:[0,0,.7,0,0,0,.7,0,0,0,.7,0,0,0,.7,0],p:[0,0,0,0,.7,0,0,0,0,0,0,0,.7,0,0,.3],b:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],on:'square',g:.051,co:3200},
 {ac:[[41,57,60,64,69],[43,59,62,67,71],[45,60,64,69,72],[48,64,67,72,76]],ar:[1,_,2,_,3,_,4,_,2,_,3,_,4,_,_,_],k:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,.4,0],h:[0,0,.4,0,0,0,.4,0,0,0,.4,0,0,0,.4,0],p:[],b:[1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],on:'triangle',g:.138,co:1700},
 {ac:[[36,55,60,64,71],[41,57,60,64,69],[36,55,60,64,67],[43,55,60,62,67]],ar:[1,_,_,3,_,_,4,_,_,_,3,_,_,_,2,_],k:[1,0,.5,0,0,0,0,0,0,0,0,0,0,0,0,0],h:[],p:[],b:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],on:'sine',g:.172,co:1200}];

export class Motor{
 constructor(c,dest){this.c=c;const g=v=>{const n=c.createGain();n.gain.value=v;return n};
  this.sal=g(.0001);this.bajar=g(1);const co=c.createDynamicsCompressor();co.threshold.value=-16;co.ratio.value=5;co.attack.value=.004;co.release.value=.2;
  this.sal.connect(this.bajar).connect(co);co.connect(dest);this.fin=co;this.per=g(.9);this.per.connect(this.sal);this.efe=g(1);this.efe.connect(this.sal);
  const n=c.sampleRate*2.6|0,ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}
  const cv=c.createConvolver();cv.buffer=ir;this.rev=g(.32);this.rev.connect(cv).connect(this.sal);this.pista();
  const m=c.sampleRate*2|0;this.rui=c.createBuffer(1,m,c.sampleRate);const r=this.rui.getChannelData(0);for(let i=0;i<m;i++)r[i]=Math.random()*2-1}
 /* cada acto tiene su pista: al cambiar, la anterior se apaga y los acordes no chocan */
 pista(t){const v=this.mus,n=this.c.createGain();n.gain.value=.9;n.connect(this.sal);n.connect(this.rev);this.mus=n;if(v){v.gain.setTargetAtTime(0,t,.3);setTimeout(()=>v.disconnect(),2500)}}
 env(t,v,a,d,al){const g=this.c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(al);return g}
 osc(tp,f,t,dur,al,f2){const o=this.c.createOscillator();o.type=tp;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);o.connect(al);o.start(t);o.stop(t+dur+.05);return o}
 soplo(t,dur,tp,f,q,v,al,f2,a=.002){const s=this.c.createBufferSource(),b=this.c.createBiquadFilter();s.buffer=this.rui;s.loop=true;b.type=tp;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);s.connect(b).connect(this.env(t,v,a,Math.max(.01,dur-a),al));s.start(t,Math.random());s.stop(t+dur+.05)}
 bombo(t,v){this.osc('sine',118,t,.3,this.env(t,.36*v,.003,.3,this.per),41)}
 plati(t,v){this.soplo(t,.045,'highpass',7600,.7,.085*v,this.per)}
 palma(t,v){[0,.011,.022].forEach(d=>this.soplo(t+d,.1,'bandpass',1750,1.1,.13*v,this.per))}
 bajo(t,m){const f=this.c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(520,t);f.frequency.exponentialRampToValueAtTime(140,t+.25);f.connect(this.env(t,.19,.008,.3,this.mus));this.osc('sawtooth',hz(m),t,.32,f)}
 nota(t,m,tp,v,co,d=.34){const f=this.c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(co*2.2,t);f.frequency.exponentialRampToValueAtTime(co*.6,t+d);const e=this.env(t,v,.006,d,this.mus);f.connect(e);this.osc(tp,hz(m),t,d,f)}
 colchon(t,ac,dur,co){const f=this.c.createBiquadFilter(),g=this.c.createGain();f.type='lowpass';f.Q.value=.6;f.frequency.setValueAtTime(co*.55,t);f.frequency.linearRampToValueAtTime(co,t+dur*.5);f.frequency.linearRampToValueAtTime(co*.55,t+dur+1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+1.1);g.gain.setValueAtTime(.05,t+dur-.1);g.gain.linearRampToValueAtTime(0,t+dur+1.2);f.connect(g);g.connect(this.mus);
  ac.forEach((m,i)=>[-5,5].forEach(dt=>{const o=this.osc(i?'sawtooth':'triangle',hz(m),t,dur+1.25,f);o.detune.value=dt+(i%2?2:-2)}))}
 /* un paso de semicorchea; devuelve la fuerza del golpe para el pulso visual */
 paso(a,n,t){const A=ACT[a],s=n%16,ac=A.ac[Math.floor(n/32)%A.ac.length];if(n%32===0)this.colchon(t,ac,PASO*32,A.co);
  const k=A.k[s]||0;if(k)this.bombo(t,k);if(A.h[s])this.plati(t,A.h[s]);if(A.p[s])this.palma(t,A.p[s]);if(A.b[s])this.bajo(t,ac[0]);const r=A.ar[s];if(r>0)this.nota(t,ac[r]+(a===2||a===6?12:0),A.on,A.g*(s%4?0.8:1),A.co);
  if(a===4&&s%2===0)this.soplo(t,.02,'bandpass',2600,3,.05,this.per);return k}
 /* efectos */
 viaje(t){this.soplo(t,1.15,'bandpass',240,.9,.2,this.efe,3200,.55);this.soplo(t+.5,.9,'lowpass',2400,.7,.13,this.efe,160,.03);const e=this.env(t+.52,.42,.006,1.1,this.efe);e.connect(this.rev);this.osc('sine',92,t+.52,1.1,e,33)}
 final(t){this.viaje(t);for(let i=0;i<9;i++)this.soplo(t+.2+i*.045,.02,'bandpass',3400-i*180,5,.13,this.efe);[60,64,67,72,76].forEach((m,i)=>this.nota(t+.62+i*.07,m,'triangle',.08,2600,1.6))}
 tecla(t){this.soplo(t,.018,'bandpass',2300+Math.random()*1500,2.2,.24,this.efe);this.osc('square',190+Math.random()*40,t,.012,this.env(t,.012,.001,.012,this.efe))}
 trazo(t){this.soplo(t,.34,'bandpass',3600,3.4,.3,this.efe,5600,.05);this.soplo(t+.36,.2,'bandpass',5200,3.4,.24,this.efe,3400,.03)}
 claqueta(t){this.soplo(t,.05,'bandpass',1500,1.2,.8,this.efe);this.soplo(t+.006,.12,'highpass',2600,.7,.14,this.efe);this.osc('square',240,t,.05,this.env(t,.05,.001,.05,this.efe),120)}
 moneda(t){this.osc('square',988,t,.07,this.env(t,.09,.002,.08,this.efe));this.osc('square',1319,t+.075,.3,this.env(t+.075,.09,.002,.3,this.efe))}
 toque(t,m=81,v=.06){const e=this.env(t,v,.002,.12,this.efe);e.connect(this.rev);this.osc('sine',hz(m),t,.12,e)}
}

export function createSonido(root,{aw}){
 const bt=root.querySelector('#sn'),AC=window.AudioContext||window.webkitAudioContext;if(!bt||!AC){if(bt)bt.hidden=true;return{stop(){}}}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],L=()=>document.documentElement.lang==='en'?'en':'es';
 let c=null,m=null,an=null,on=false,tm=0,raf=0,n=0,sig=0,acto=0,prev={},uv=0,ut=0,golpes=[],card=null,vivo=true;const secs=ACTOS.map(a=>$('#'+a.id)),D=new Uint8Array(256);
 const texto=()=>{const s=TX[L()][on?1:0];bt.setAttribute('aria-label',s);bt.title=s;bt.setAttribute('aria-pressed',String(on))};
 const donde=()=>{let a=0;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.5)a=i});return a};
 /* qué está activo: al cambiar, suena el gesto de ese oficio */
 const foto=()=>({r:$$('.rs-r').map(e=>+e.classList.contains('on')).join(''),b:$$('#blocks .blk').findIndex(e=>e.classList.contains('on')),c:$('#st1')?.textContent,o:$$('.cd').findIndex(e=>e.classList.contains('is-f')),v:$$('.jcat').findIndex(e=>e.classList.contains('on')),j:$$('.jgl li').findIndex(e=>e.classList.contains('on')),y:$$('#st li.on').length,p:$$('#pl .nd.on').length});
 function gestos(t){const f=foto(),p=prev,cam=k=>p[k]!==undefined&&p[k]!==f[k];prev=f;const id=ACTOS[acto].id;
  if(id==='s1r'&&cam('r')){f.r==='100'?m.trazo(t):f.r==='010'?m.claqueta(t):f.r==='001'?[0,.07,.13,.22,.28].forEach(d=>m.tecla(t+d)):[60,64,67,72].forEach((q,i)=>m.nota(t+i*.06,q,'triangle',.08,2400,1.2))}
  else if(id==='s1r'&&cam('b'))m.toque(t,76+f.b*2);if(id==='sc'&&cam('c')&&t-ut>.05){ut=t;m.tecla(t)}
  if(id==='s2'&&cam('o'))m.toque(t,74+(f.o%5)*2,.055);if(id==='s2a'&&cam('v'))m.claqueta(t);if(id==='s2b'&&cam('j'))m.moneda(t);if(id==='s3'&&(cam('p')||cam('y')))m.toque(t,72+(f.p+f.y)*2,.07)}
 function tic(){if(!on||!c)return;const t=c.currentTime,a=donde();if(a!==acto){acto=a;n=0;m.pista(t);sig=Math.max(sig,t+.05);if(t-uv>.9){uv=t;a===ACTOS.length-1?m.final(t+.01):m.viaje(t+.01)}}
  if(sig<t)sig=t+.05;while(sig<t+.16){const k=m.paso(acto,n,sig);if(k)golpes.push([sig,k]);n++;sig+=PASO}
  gestos(t);const habla=$$('video').some(v=>!v.muted&&!v.paused&&!v.ended);m.bajar.gain.setTargetAtTime(habla?.06:1,t,.25)}
 function vis(){raf=0;if(!on||!vivo)return;const t=c.currentTime;while(golpes.length>1&&golpes[1][0]<=t)golpes.shift();const g=golpes[0]&&golpes[0][0]<=t?golpes[0][1]*Math.exp(-(t-golpes[0][0])*6.5):0;
  an.getByteTimeDomainData(D);let e=0;for(let i=0;i<256;i+=4)e=Math.max(e,Math.abs(D[i]-128)/128);
  if(!reduce){pulso.v=g;pulso.on=true;pulso.onda=D;card=card||$('.ac-card');if(card)card.style.setProperty('--golpe',g.toFixed(3))}
  bt.style.setProperty('--n',Math.min(1,.25+e*2.4+g*.35).toFixed(2));raf=requestAnimationFrame(vis)}
 function prende(){if(on)return;on=true;try{if(!c){c=new AC({latencyHint:'interactive'});m=new Motor(c,c.destination);an=c.createAnalyser();an.fftSize=256;m.fin.connect(an)}}catch{on=false;bt.hidden=true;return}
  const r=c.resume();if(r&&r.catch)r.catch(()=>{});acto=donde();n=0;sig=c.currentTime+.08;prev=foto();golpes=[];m.sal.gain.cancelScheduledValues(c.currentTime);m.sal.gain.setTargetAtTime(.8,c.currentTime,.35);m.toque(c.currentTime+.02,76,.05);m.toque(c.currentTime+.12,83,.05);clearInterval(tm);tm=setInterval(tic,40);if(!raf)raf=requestAnimationFrame(vis);texto()}
 function apaga(){if(!on)return;on=false;clearInterval(tm);m.sal.gain.cancelScheduledValues(c.currentTime);m.sal.gain.setTargetAtTime(.0001,c.currentTime,.12);setTimeout(()=>{if(!on&&c)c.suspend()},700);pulso.v=0;pulso.on=false;if(card)card.style.setProperty('--golpe','0');bt.style.removeProperty('--n');texto()}
 bt.addEventListener('click',()=>on?apaga():prende());aw(root,'sonido-on',prende);
 aw(document,'visibilitychange',()=>{if(!on||!c)return;if(document.hidden){clearInterval(tm);c.suspend()}else{c.resume();sig=c.currentTime+.1;clearInterval(tm);tm=setInterval(tic,40)}});
 let sobre=null;aw(root,'pointerover',e=>{if(!on||e.pointerType==='touch')return;const b=e.target.closest&&e.target.closest('a,button,.cd,.rs-r');if(b&&b!==sobre)m.toque(c.currentTime,88,.026);sobre=b},{passive:true});
 aw(root,'click',e=>{if(on&&e.target.closest&&e.target.closest('a,button:not(#sn),.cd,.blk,.rs-r'))m.toque(c.currentTime,79,.08)});
 root.querySelectorAll('.lang button').forEach(b=>aw(b,'click',()=>setTimeout(texto,0)));texto();
 return{stop(){vivo=false;on=false;clearInterval(tm);cancelAnimationFrame(raf);pulso.v=0;pulso.on=false;if(c)c.close().catch(()=>{})}}}
