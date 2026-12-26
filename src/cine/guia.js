/* Guía para quien no sabe de web: sección «¿Qué necesita tu negocio?» y los botones de acción de toda la página.
 * Regla: ámbar = se toca. data-need="0,3" elige esas opciones en Contacto; data-ver="8" abre ese proyecto.
 * Para cambiar un caso basta con editar TX (los números de ver son los id de work.js). */
/* eslint-disable */
import { WORK, REACH } from './work.js';
/* need = posición en la lista «¿Qué necesitas?» de Contacto (initCine.js) · ver = proyecto que lo demuestra */
const CASOS=[{need:'0',ver:11},{need:'6',ver:8},{need:'1',ver:7},{need:'3',ver:5},{need:'5',ver:9}];
export const NEED_DE={1:'0,1',2:'0,1',3:'1',4:'1',5:'3',6:'1',7:'0,1',8:'1',9:'5',10:'2',11:'0,1',12:'3'};
const TX={
 es:{lab:'¿Qué necesita tu negocio?',h:'¿Qué necesita <em>tu negocio?</em>',d:'Toca la frase que más se parece a tu caso y mira cómo lo resuelvo.',quiero:'Quiero esto',ver:'Ver un ejemplo real',per:'personas alcanzadas',
  noh:'¿No sabes por dónde empezar?',nop:'Es normal. Cuéntame tu idea con tus palabras y yo te digo qué conviene hacer primero.',nob:'Contar mi idea',
  c:[['Necesito una página web','La diseño y la programo completa, lista para publicar. No tienes que saber de tecnología: yo me encargo.',['Se ve bien en celular y computador','Explica en segundos qué vendes','Botones directos para que te escriban']],
   ['Mi página es lenta o no me trae clientes','Reviso qué la frena, la hago más rápida y ordeno los textos y botones para que cada visita sepa qué hacer.',['Carga y se mueve con fluidez','Mensaje claro desde el inicio','Preparada para muchas visitas a la vez']],
   ['Quiero que recuerden mi marca','Creo juegos y experiencias que la gente quiere probar, para eventos, lanzamientos o campañas.',['Se juega en el navegador, sin instalar','Con puntajes, retos y premios','Hecho con los colores de tu marca']],
   ['Necesito videos que llamen la atención','Guion, animación, voz y edición. Tú cuentas qué quieres decir y yo lo convierto en video.',['Para redes, eventos y pantallas','Animación y efectos profesionales','También producidos con IA']],
   ['Quiero usar inteligencia artificial','La integro donde de verdad ayuda: presentadores virtuales, contenido y tareas que hoy haces a mano.',['Explicada sin palabras raras','Conectada a tu página o producto','Con un ejemplo que puedes ver hoy']]],
  inicio:['Descubre cómo te ayudo','Ver mis proyectos'],ej:'Ver un ejemplo',menu:'¿Qué necesitas?',
  sec:{sc:'Quiero una página así',s2:'Quiero un proyecto así',s2a:'Quiero mi marca en movimiento',s2c:'Quiero un video así',s2b:'Quiero un juego así',s3:'Empezar mi proyecto',s4:'Trabajemos juntos'},
  vis:{ver:'Ver',jugar:'Jugar',abrir:'Abrir',video:'Reproducir',elegir:'Elegir',escribir:'Escríbeme',ir:'Ir'}},
 en:{lab:'What does your business need?',h:'What does <em>your business need?</em>',d:'Tap the sentence closest to your situation and see how I solve it.',quiero:'I want this',ver:'See a real example',per:'people reached',
  noh:"Not sure where to start?",nop:"That's normal. Tell me your idea in your own words and I'll tell you what to do first.",nob:'Share my idea',
  c:[['I need a website',"I design it and build it from start to finish, ready to publish. You don't need to know about technology: I take care of it.",['Looks great on phone and computer','Explains what you sell in seconds','Clear buttons so people contact you']],
   ["My website is slow or brings no clients",'I find what is holding it back, make it faster and tidy up texts and buttons so every visitor knows what to do.',['Loads and moves smoothly','A clear message from the start','Ready for many visits at once']],
   ['I want people to remember my brand','I create games and experiences people want to try, for events, launches or campaigns.',['Played in the browser, nothing to install','With scores, challenges and prizes','Made with your brand colors']],
   ['I need videos that stand out','Script, animation, voice and editing. You tell me what you want to say and I turn it into video.',['For social media, events and screens','Professional animation and effects','Also produced with AI']],
   ['I want to use artificial intelligence','I add it where it truly helps: virtual hosts, content and tasks you do by hand today.',['Explained in plain words','Connected to your site or product','With an example you can see today']]],
  inicio:['See how I can help you','View my projects'],ej:'See an example',menu:'What do you need?',
  sec:{sc:'I want a site like this',s2:'I want a project like this',s2a:'I want my brand in motion',s2c:'I want a video like this',s2b:'I want a game like this',s3:'Start my project',s4:"Let's work together"},
  vis:{ver:'View',jugar:'Play',abrir:'Open',video:'Play',elegir:'Choose',escribir:'Write to me',ir:'Go'}}};
const SEC={sc:'0',s2:'',s2a:'3',s2c:'3,5',s2b:'1',s3:'',s4:''};
const F='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const l0=()=>document.documentElement.lang==='en'?'en':'es',num=n=>n.toLocaleString(l0()==='en'?'en-US':'es-CO');
/* rótulo del visor (cursor) según lo que se puede hacer */
export const rotulo=n=>{const v=TX[l0()].vis;return n.matches('.jfr')?v.video:n.matches('.jplay')?v.jugar:n.matches('.cd,[data-ver],.cmth button')?v.ver:n.matches('.blk,.row,.nq,.ch,.vib1,.vc,.lang button')?v.elegir:n.matches('.cta,#wa,#ml,[data-need]')?v.escribir:n.matches('.cmgo')?v.abrir:n.matches('.bx')?v.ir:''};
export const ejemplo=()=>TX[l0()].ej,quieroAsi=()=>TX[l0()].quiero;

export function createGuia(root,{aw}){
const $=s=>root.querySelector(s),S=$('#s1p');let act=0;
/* botones de cada sección (una sola vez) */
const sub=$('#hsub'),hc=document.createElement('div');hc.className='hcta';hc.innerHTML=`<a class="bx" href="#s1p"><span></span>${F}</a><a class="bx l" href="#s2"><span></span></a>`;sub.append(hc);
const bt={};Object.keys(SEC).forEach(id=>{const g=root.querySelector('#'+id+' .stage');if(!g)return;const a=document.createElement('a');a.className='bx bxs';a.href='#fin';a.dataset.need=SEC[id];a.innerHTML=`<span></span>${F}`;g.append(a);bt[id]=a});
const jm=$('#jmenu'),ma=document.createElement('a');ma.className='ng';ma.href='#s1p';ma.innerHTML='<small>00</small><span></span>';jm.prepend(ma);ma.addEventListener('click',()=>{$('#jm').setAttribute('aria-expanded','false');jm.classList.remove('open')});
function pon(i,abre=true){act=abre?i:-1;S.querySelectorAll('.nl>li').forEach((l,k)=>{const on=k===act;l.classList.toggle('on',on);l.querySelector('.nq').setAttribute('aria-expanded',on)})}
function texts(){const t=TX[l0()];S.setAttribute('aria-label',t.lab);
 S.innerHTML=`<div class="grid"></div><div class="nw"><div class="nh"><h2 class="sh disp">${t.h}</h2><p class="sc-d">${t.d}</p></div><ul class="nl">`+
 t.c.map((c,i)=>{const w=WORK.find(x=>x.id===CASOS[i].ver),r=REACH[w.id];return `<li><h3><button class="nq" type="button" aria-controls="np${i}" aria-expanded="false"><span>${c[0]}</span><i>${F}</i></button></h3><div class="np" id="np${i}"><button class="ni" type="button" data-ver="${w.id}" aria-label="${t.ver}"><img src="${w.image}" alt="" loading="lazy" decoding="async">${r?`<b>+${num(r)} ${t.per}</b>`:''}</button><div class="nt"><p>${c[1]}</p><ul>${c[2].map(x=>`<li>${x}</li>`).join('')}</ul><div class="nb"><a class="bx" href="#fin" data-need="${CASOS[i].need}"><span>${t.quiero}</span>${F}</a><button class="bx l" type="button" data-ver="${w.id}"><span>${t.ver}</span></button></div></div></div></li>`}).join('')+
 `</ul><div class="nn"><p><b>${t.noh}</b> ${t.nop}</p><a class="bx l" href="#fin" data-need=""><span>${t.nob}</span>${F}</a></div></div>`;
 hc.querySelectorAll('span').forEach((e,i)=>e.textContent=t.inicio[i]);Object.keys(bt).forEach(id=>bt[id].querySelector('span').textContent=t.sec[id]);ma.querySelector('span').textContent=t.menu;pon(Math.max(0,act));mira()}
S.addEventListener('click',e=>{const b=e.target.closest('.nq');if(!b)return;const i=[...S.querySelectorAll('.nq')].indexOf(b);pon(i,!(i===act&&innerWidth<=760));
 if(innerWidth<=760&&act===i){const r=b.getBoundingClientRect();if(r.top<70)scrollBy({top:r.top-84,behavior:'instant'})}});
aw(root,'click',e=>{const a=e.target.closest('[data-need]');if(a)root.dispatchEvent(new CustomEvent('necesito',{detail:a.dataset.need}));
 const v=e.target.closest('[data-ver]');if(v)root.dispatchEvent(new CustomEvent('ver-proyecto',{detail:{id:+v.dataset.ver,de:v}}))});
/* el llamado (anillo que late) solo vive en el botón principal que está en pantalla */
const io=new IntersectionObserver(en=>en.forEach(e=>e.target.classList.toggle('late',e.isIntersecting)),{threshold:.9});
function mira(){io.disconnect();root.querySelectorAll('.bx:not(.l),#wa,.jpl').forEach(b=>io.observe(b))}
root.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setTimeout(texts,0)));
texts();
return{stop(){io.disconnect();hc.remove();ma.remove();Object.values(bt).forEach(b=>b.remove())}};
}
