/* Escena 06 «Video con IA»: muestra de producción de video con inteligencia artificial. Contenido propio, sin entrada de usuario. */
/* eslint-disable */
import bdbImg from '../assets/projects/iaBdb-Enko.webp';
import bdbVid from '../assets/videos/iaBdb-Enko.mp4';
import ramImg from '../assets/projects/ia-ramon-serie.webp';
import ramVid from '../assets/videos/ia-ramon-serie.mp4';
import savImg from '../assets/projects/ia-savvy.webp';
import savVid from '../assets/videos/ia-savvy.mp4';
import musImg from '../assets/projects/ia-museo-chico.webp';
import musVid from '../assets/videos/ia-museo-chico.mp4';
import p1i from '../assets/projects/ia-porvenir-control-accesos.webp';
import p1v from '../assets/videos/ia-porvenir-control-accesos.mp4';
import p2i from '../assets/projects/ia-porvenir-ingenieria-social.webp';
import p2v from '../assets/videos/ia-porvenir-ingenieria-social.mp4';
import p3i from '../assets/projects/ia-porvenir-malware.webp';
import p3v from '../assets/videos/ia-porvenir-malware.mp4';
import p4i from '../assets/projects/ia-porvenir-reportar-ataques.webp';
import p4v from '../assets/videos/ia-porvenir-reportar-ataques.mp4';
import p5i from '../assets/projects/ia-porvenir-spyware.webp';
import p5v from '../assets/videos/ia-porvenir-spyware.mp4';

const TOOLS=['Higgsfield','Adobe Firefly','Premiere Pro','After Effects','Illustrator','Photoshop','Envato','ElevenLabs','HeyGen'];
const ITEMS=[
 {img:bdbImg,src:bdbVid,ar:'16/9'},
 {img:ramImg,src:ramVid,ar:'16/9'},
 {img:p1i,src:p1v,ar:'16/9',ch:[{img:p1i,src:p1v},{img:p2i,src:p2v},{img:p3i,src:p3v},{img:p4i,src:p4v},{img:p5i,src:p5v}]},
 {img:savImg,src:savVid,ar:'9/16'},
 {img:musImg,src:musVid,ar:'16/9'}
];
const TX={
 es:{lab:'Video con IA',h:'Video con IA, <em>de la idea al video.</em>',intro:'Guion, personajes, voz, animación y edición: producción completa con inteligencia artificial y postproducción profesional.',tools:'Herramientas',
  items:[['Presentador virtual con IA','Banco de Bogotá','Host virtual con voz y avatar generados con IA para comunicación interna.','Proyecto cliente'],
   ['Ramón, serie animada','Proyecto personal','Serie animada creada de principio a fin con IA: diseño de personajes, historia, guion, animación y edición.','Proyecto personal'],
   ['Serie de ciberseguridad','Porvenir','Cinco capítulos con guion propio sobre hábitos seguros: producidos con IA y postproducción.','Proyecto cliente · 5 capítulos'],
   ['Savvy','Propuesta comercial','Propuesta comercial en formato vertical que usa todo el flujo de herramientas de IA y postproducción.','Propuesta comercial'],
   ['Museo del Chicó','Propuesta comercial','Propuesta comercial en video para el museo, creada con IA y postproducción.','Propuesta comercial']],
  chs:['Control de accesos','Ingeniería social','Malware','Reportar ataques','Spyware'],ch:'Capítulos',play:'Reproducir'},
 en:{lab:'AI Video',h:'AI video, <em>from idea to screen.</em>',intro:'Script, characters, voice, animation and editing: full production with artificial intelligence and professional post-production.',tools:'Tools',
  items:[['AI virtual presenter','Banco de Bogotá','Virtual host with an AI-generated voice and avatar for internal communications.','Client project'],
   ['Ramón, animated series','Personal project','An animated series made end to end with AI: character design, story, script, animation and editing.','Personal project'],
   ['Cybersecurity series','Porvenir','Five chapters with an original script on safe habits, produced with AI and post-production.','Client project · 5 chapters'],
   ['Savvy','Commercial proposal','Vertical commercial proposal using the full AI and post-production toolchain.','Commercial proposal'],
   ['Museo del Chicó','Commercial proposal','Video commercial proposal for the museum, made with AI and post-production.','Commercial proposal']],
  chs:['Access control','Social engineering','Malware','Reporting attacks','Spyware'],ch:'Chapters',play:'Play'}
};
export function createVideoIA(root){
const S=root.querySelector('#s2c');if(!S)return{stop(){}};
const $=s=>S.querySelector(s),$$=s=>[].slice.call(S.querySelectorAll(s));
let lang=document.documentElement.lang==='en'?'en':'es',cur=0,chi=0;
S.innerHTML=`<div class="stage"><div class="grid"></div>
 <div class="top"><span class="lab"><b>06</b> — <span data-v="lab"></span></span><span class="lab" id="viN">01 / 05</span></div>
 <h2 class="sh disp" data-v="h"></h2>
 <div class="vib"><p class="vii" data-v="intro"></p>
  <div class="vit"><span class="lab" data-v="tools"></span><ul>${TOOLS.map(t=>`<li>${t}</li>`).join('')}</ul></div>
  <div class="vig"><ul class="vil" id="vil">${ITEMS.map((x,i)=>`<li><button type="button" class="vib1${i?'':' on'}" data-i="${i}"><em>0${i+1}</em><b></b><small></small></button></li>`).join('')}</ul>
   <div class="vip"><div class="viv" id="viv"><video id="vvid" controls controlsList="nodownload noremoteplayback" disablePictureInPicture playsinline preload="none"></video></div>
    <div class="vic"><span class="jtag" id="vtg"></span><h3 id="vtt"></h3><p id="vd"></p>
     <div class="vch" id="vch" hidden><span class="lab" data-v="ch"></span><div id="vchb"></div></div></div></div></div></div></div>`;
const vid=$('#vvid'),frm=$('#viv');
vid.addEventListener('contextmenu',e=>e.preventDefault());
function setMedia(m,ar,play){frm.style.aspectRatio=ar;frm.classList.toggle('por',ar==='9/16');vid.pause();vid.poster=m.img;vid.src=m.src;vid.load();if(play)vid.play().catch(()=>{})}
function texts(){lang=document.documentElement.lang==='en'?'en':'es';const t=TX[lang];
 S.querySelectorAll('[data-v]').forEach(e=>{const v=t[e.dataset.v];if(v!=null)e.innerHTML=v});
 $$('#vil button').forEach((b,i)=>{const d=t.items[i];b.querySelector('b').textContent=d[0];b.querySelector('small').textContent=d[1]});
 detail();chap()}
function detail(){const d=TX[lang].items[cur];$('#vtt').textContent=d[0]+(d[1]?' · '+d[1]:'');$('#vd').textContent=d[2];$('#vtg').textContent=d[3];$('#viN').textContent='0'+(cur+1)+' / 0'+ITEMS.length}
function chap(){const it=ITEMS[cur],box=$('#vch');if(!it.ch){box.hidden=true;return}box.hidden=false;
 $('#vchb').innerHTML=it.ch.map((c,i)=>`<button type="button" class="vc${i===chi?' on':''}" data-c="${i}"><span>${i+1}</span>${TX[lang].chs[i]}</button>`).join('')}
S.addEventListener('click',e=>{
 const b=e.target.closest('.vib1');if(b){const i=+b.dataset.i;if(i===cur)return;cur=i;chi=0;$$('#vil button').forEach((x,k)=>x.classList.toggle('on',k===i));const it=ITEMS[i];setMedia(it,it.ar,false);detail();chap();return}
 const c=e.target.closest('.vc');if(c){chi=+c.dataset.c;const it=ITEMS[cur];setMedia(it.ch[chi],it.ar,true);chap()}});
root.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setTimeout(texts,0)));
setMedia(ITEMS[0],ITEMS[0].ar,false);texts();
return{stop(){try{vid.pause()}catch(_e){}}};
}
