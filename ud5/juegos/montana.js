/* Juego de la montaña rusa. Sale en reposo de 10 m con 200 kJ; 20 kJ por metro. El rozamiento se lleva lo mismo en cada tramo de cima a cima.
   Pasa una cima si al llegar arriba le queda cinética: 200 − n · rozamiento > 20 · altura. */
import {T,CX,pieza,grupo,P,recta,texto,juego,g2,f,W,H} from '../animaciones/arena.js';
import {barras,zona} from '../animaciones/barras.js';
import {perfil,viaje,partes,hazVia,hazVagon,KJM} from '../animaciones/via.js';
const $=i=>document.getElementById(i),nb=t=>t.replace(/(\d) (kJ|m)(?![\wáéíóú])/g,'$1\u00a0$2').replace(/ ([·=−]) /g,'\u00a0$1\u00a0'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORD=['1.ª','2.ª','3.ª'],HIP=['No pasa ninguna','Solo la 1.ª','La 1.ª y la 2.ª','Las tres'],PX=3.7,XC=[1,2,3].map(k=>PX*(2*k-1)+4.4);/* x de cada cima */
const RETOS=[
 {n:'1. La primera, muy alta',q:'Pon la 1.ª cima lo más alta que puedas sin que la vagoneta se quede a medias.',h:[4,5,4],libres:[0],r:15,fin:'A la 1.ª cima llegan 185 kJ. Con 9 m hacen falta 180 kJ y aún le quedan 5 kJ de cinética. Con 10 m harían falta 200 kJ.'},
 {n:'2. Las tres al máximo',q:'Pon cada cima lo más alta que puedas. Tiene que pasar las tres.',h:[4,4,4],libres:[0,1,2],r:15,fin:'Llegan 185, 170 y 155 kJ: por eso los máximos son 9, 8 y 7 m. Cada cima tiene que ser más baja que la anterior.'},
 {n:'3. Doble rozamiento',q:'Ahora el rozamiento se lleva 30 kJ en cada tramo. Pon cada cima lo más alta que puedas.',h:[4,4,4],libres:[0,1,2],r:30,fin:'Llegan 170, 140 y 110 kJ: los máximos son 8, 6 y 5 m. Más energía térmica, menos altura.'},
 {n:'Juego libre',q:'Cambia las tres cimas y el rozamiento. ¿Qué pasa con 0 kJ de rozamiento?',h:[7,5,3],libres:[0,1,2],r:15,libre:1}];
const llega=(i,r)=>200-r*(i+1),maximo=(i,r)=>Math.min(11,Math.ceil(llega(i,r)/KJM)-1),pasa=(h,r)=>{let n=0;while(n<3&&llega(n,r)>KJM*h[n])n++;return n};
const E={r:0,h:[4,5,4],roz:15,hip:null,t:0,corre:false,listo:false},hechos=new Set();let pf,V,cambio=true;
const XF=XC[2]+PX+2,monta=()=>{const n=[[0,10,-.35]];E.h.forEach((h,i)=>{n.push([XC[i]-PX,.6,0],[XC[i],h,0])});n[1][0]=XC[0]-PX;n.push([XC[2]+PX,.6,0],[XF,.6,0]);
  /* medio tramo antes del valle y medio después; tras la última cima, igual */
  const q=E.roz/2;pf=perfil(n,[q,q,q,q,q,q,q,q/4]);V=viaje(pf,200,d=>{const i=XC.findIndex(x=>d[0]<x);return i>=0&&d[0]<=XC[i]-PX});E.t=0;E.corre=E.listo=false;cambio=true};
const di=(t,c='')=>{$('fb').textContent=nb(t);$('fb').className=c};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===E.r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[E.r].scrollIntoView({block:'nearest',inline:'center'})};
const ops=()=>{$('ops').innerHTML='<b>¿Qué cimas pasará?</b>'+HIP.map((t,i)=>`<button type="button" data-h="${i}" aria-pressed="${E.hip===i}">${t}</button>`).join('')};
const mandos=()=>{const x=RETOS[E.r];[...$('mandos').children].forEach((l,i)=>{const e=l.querySelector('input'),fijo=i<3?!x.libres.includes(i):!x.libre;l.hidden=fijo;e.disabled=fijo||E.corre;e.value=i<3?E.h[i]:E.roz;l.querySelector('output').textContent=i<3?E.h[i]+'\u00a0m':E.roz+'\u00a0kJ'});
  $('sol').textContent=E.corre?'En marcha…':E.listo?'Volver a la salida':'Soltar';$('sol').disabled=E.corre;$('ops').querySelectorAll('button').forEach(b=>b.disabled=E.corre||E.listo)};
const reto=i=>{const x=RETOS[i];Object.assign(E,{r:i,h:[...x.h],roz:x.r,hip:null});monta();nav();$('que').textContent=nb(x.q);ops();di('Mueve los mandos, di qué cimas pasará y suéltala.');mandos();
  $('nota').textContent=nb('Potencial: 20 kJ por cada metro de altura. El rozamiento se lleva '+(x.libre?'lo que marca el mando':x.r+' kJ')+' en cada tramo, de la salida a la 1.ª cima y de cima a cima.')};
const falta=()=>{const e=$('rt');e.classList.remove('falta');void e.offsetWidth;e.classList.add('falta');di('Antes de soltarla, di qué cimas crees que pasará.','mal')};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);return}E.hip=+b.dataset.h;$('rt').classList.remove('falta');ops();di('Tu hipótesis: '+HIP[E.hip].toLowerCase()+'. Pulsa «Soltar».')};
$('mandos').oninput=e=>{const i=[...$('mandos').children].indexOf(e.target.closest('label'));if(i<3)E.h[i]=+e.target.value;else E.roz=+e.target.value;E.hip=null;monta();ops();mandos();di('Di qué cimas pasará y suéltala.')};
$('sol').onclick=()=>{if(E.listo){E.hip=null;monta();ops();mandos();di('Cambia algo y prueba otra vez.');return}if(E.hip===null)return falta();E.corre=true;E.t=0;mandos();di('Mira las barras: el total no cambia.');
 /* en el móvil, la vagoneta y las barras a la vista */
 if(innerWidth<=700)scrollTo(0,$('fb').offsetTop-8)};
const acaba=()=>{E.corre=false;E.listo=true;E.t=V.t;const x=RETOS[E.r],n=pasa(E.h,E.roz),ac=E.hip===n?'Hipótesis acertada. ':'Habías dicho «'+HIP[E.hip].toLowerCase()+'». ';
  if(n<3){const l=llega(n,E.roz),p=KJM*E.h[n];di(ac+'No pasa la '+ORD[n]+' cima: llegan '+l+' kJ y subir '+E.h[n]+' m pide 20 · '+E.h[n]+' = '+p+' kJ.'+(l===p?' Se quedaría arriba sin cinética, y no pasa.':''),'mal')}
  else if(x.libre)di(ac+'Llega al final con '+(200-KJM*.6-E.roz*3.625).toFixed(0)+' kJ de cinética.','ok');
  else{const baja=x.libres.filter(i=>E.h[i]<maximo(i,E.roz));if(baja.length)di(ac+'Llega al final. Pero aún '+(baja.length>1?'se pueden subir ':'se puede subir ')+(x.libres.length===1?'más la 1.ª cima.':baja.length>1?baja.length+' cimas.':'una cima.')+' Mira cuánta cinética le sobra arriba.');
    else{hechos.add(E.r);nav();di('¡Conseguido! '+x.fin,'ok');$('ops').innerHTML=`<button type="button" class="pri" data-s="${E.r+1}">Siguiente: ${RETOS[E.r+1].n}</button>`;mandos();$('ops').firstChild.disabled=false;return}}
  mandos()};
/* ---------- escena ---------- */
const E0=-2.2,vert=()=>W<H*1.25,K=1.3;
const crea=S=>{for(let i=0;i<10;i++){const w=(XF-E0+1)/10;pieza(new T.BoxGeometry(w,.06,3),i&1?'suelo':'suelo2',S,E0-.5+w*(i+.5),-.34,0,0).castShadow=false}pieza(new T.BoxGeometry(XF-E0+1,.6,.04),'canto',S,(E0+XF)/2,-.64,1.5,0).castShadow=false;return{S,via:null,v:hazVagon(S,K)}};
const mueve=o=>{if(cambio){if(o.via){o.S.remove(o.via);o.via.traverse(m=>m.geometry&&m.geometry.dispose())}o.via=hazVia(grupo(o.S),pf,E0);cambio=false}o.v.pon(pf,V.en(E.t)[1])};
const FO=['potencial','cinética','térmica'];
const capa=()=>{const v=vert(),a=P(1,10),b=P(XF,10);recta(a,b,'#fff',2,[9,6]);const p=P(-1.1,10);texto([['10\u00a0m',CX]],p[0],p[1]+f*1.9,{z:f*1.05});
  XC.forEach((x,i)=>{const q=P(x,E.h[i]);texto([[E.h[i]+'\u00a0m',CX]],q[0],E.h[i]<3?q[1]-f*3.4:q[1]+f*2,{z:f*1.05})});
  const c=[{n:'salida',p:[['potencial',200]]}],ve=V.en(E.t);if(E.t>0){for(let i=0;i<3;i++){const t=V.cuando(XC[i]);if(t!=null&&t<=E.t)c.push({n:ORD[i]+' cima',p:[['potencial',KJM*E.h[i]],['térmica',E.roz*(i+1)],['cinética',llega(i,E.roz)-KJM*E.h[i]]]})}
    if(E.corre&&c.length<4)c.push({n:'ahora',p:partes(pf,V,ve),num:false});else if(V.alto>=0&&E.t>=V.R[V.alto][0]){const q=partes(pf,V,V.R[V.alto]).map(([k,x])=>[k,Math.round(x)]);q[0][1]=200-q[2][1];q[1][1]=0;c.push({n:'se para',p:q})}}
  const L=E0-.4,R=XF+.6;barras({r:v?zona(L+.4,R-.4,-25,-1.8):zona(XF+1.4,XF+16.4,-.8,12.9),casos:c,n:4,total:200,u:'kJ',d:0,formas:FO})};
let dibuja;monta();try{dibuja=juego({contorno:.055,letra:.62,oblicua:[.25,.26,0],crea,mueve,capa,marco:()=>vert()?[E0-.5,XF+.7,-25.5,12.9]:[E0-.7,XF+17,-1.2,13.3]})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
let ant=0;const avanza=dt=>{if(E.corre){E.t+=quieto?V.t:dt;if(E.t>=V.t)acaba()}};
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;avanza(dt*.8);dibuja();requestAnimationFrame(bucle)};
self.juego={E,reto,pasa,maximo,pon(h,r){h.forEach((x,i)=>E.h[i]=x);if(r!=null)E.roz=r;E.hip=null;monta();ops();mandos()},corre(s){for(let i=0;i<s*50;i++)avanza(.02);dibuja()},get V(){return V},get pf(){return pf},XC,hechos,fb:()=>$('fb').textContent};
const ini=/^#r([1-4])$/.exec(location.hash);reto(ini?ini[1]-1:0);requestAnimationFrame(bucle);
