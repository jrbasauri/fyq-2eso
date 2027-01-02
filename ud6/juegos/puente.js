/* Juego de la junta del puente. Alargamiento = alfa · longitud · subida de temperatura, con alfa en milímetros por metro y grado.
   El tablero está sujeto por la izquierda: todo el alargamiento va a la junta de la derecha. Vale la junta más estrecha, de 5 en 5 mm, en la que no se tocan. */
import {T,TIN,CX,LINEA,coma,lim,pieza,grupo,caj,cil,esf,P,recta,texto,juego,g2,f,W,H} from '../animaciones/arena.js';
import {termo,TE} from '../animaciones/granos.js';
const $=i=>document.getElementById(i),nb=t=>t.replace(/(\d) (mm|m|°C)(?![\wáéíóú])/g,'$1\u00a0$2').replace(/ ([·=−]) /g,'\u00a0$1\u00a0'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HIP=['Se tocarán','Cabrán justos (sobran menos de 5 mm)','Sobrará mucho'];
const RETOS=[
 {n:'1. Puente de acero',mat:'acero',de:'del acero',a:.011,L:120,d:40,t0:0,m:'metal'},
 {n:'2. Puente de hormigón',mat:'hormigón',de:'del hormigón',a:.012,L:80,d:45,t0:-5,m:'hormigon'},
 {n:'3. Pasarela de aluminio',mat:'aluminio',de:'del aluminio',a:.024,L:25,d:60,t0:-10,m:'claro'}];
import {M} from '../animaciones/arena.js';M.hormigon=['#b9b3a6',.76];M.agua=['#3f8fd8',.8];M.tierra=['#8f6fb8',.6];
const alarga=x=>x.a*x.L*x.d,mejor=x=>Math.ceil(alarga(x)/5-1e-9)*5,caso=(x,j)=>{const s=j-alarga(x);return s<0?0:s<5?1:2};
const E={r:0,j:20,hip:null,t:0,corre:false,listo:false},hechos=new Set();let cambio=true;
const di=(t,c='')=>{$('fb').textContent=nb(t);$('fb').className=c};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===E.r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[E.r].scrollIntoView({block:'nearest',inline:'center'})};
const ops=()=>{$('ops').innerHTML='<b>¿Qué pasará en verano?</b>'+HIP.map((t,i)=>`<button type="button" data-h="${i}" aria-pressed="${E.hip===i}">${nb(t)}</button>`).join('')};
const mandos=()=>{$('jun').value=E.j;$('jun').disabled=E.corre;$('jun').nextElementSibling.textContent=E.j+'\u00a0mm';$('sol').textContent=E.corre?'Sube la temperatura…':E.listo?'Volver al invierno':'Que llegue el verano';$('sol').disabled=E.corre;$('ops').querySelectorAll('button').forEach(b=>b.disabled=E.corre||E.listo&&!b.dataset.s)};
const invierno=()=>{E.t=0;E.corre=E.listo=false};
const reto=i=>{const x=RETOS[i];Object.assign(E,{r:i,j:20,hip:null});invierno();cambio=true;nav();$('que').textContent='Elige la junta más estrecha en la que el tablero no llegue a tocar el otro lado.';
  $('dat').textContent=nb(`Tablero de ${x.mat} de ${x.L} m. En verano estará ${x.d} °C más caliente. α ${x.de}: ${coma(x.a,3)} mm por metro y\u00a0°C.`);ops();mandos();di('Elige la anchura, di qué pasará y prueba.');$('nota').textContent='Todo el alargamiento va a una sola junta. En la vista ampliada, la regla está en milímetros.'};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);return}E.hip=+b.dataset.h;$('rt').classList.remove('falta');$('ops').classList.remove('pide');ops();di('Tu predicción: '+HIP[E.hip].toLowerCase()+'. Que llegue el verano.')};
$('jun').oninput=e=>{E.j=+e.target.value;E.hip=null;invierno();ops();mandos();di('Di qué pasará y prueba.')};
$('sol').onclick=()=>{if(E.listo){E.hip=null;invierno();ops();mandos();di('Cambia la anchura y prueba otra vez.');return}
  if(E.hip===null){$('ops').classList.add('pide');$('rt').classList.add('falta');di('Antes de probar, di qué crees que pasará.','mal');return}
  E.corre=true;E.t=0;mandos();di('Sube la temperatura. Mira la junta.');if(innerWidth<=700)scrollTo(0,$('fb').offsetTop-8)};
const acaba=()=>{E.corre=false;E.listo=true;E.t=1;const x=RETOS[E.r],s=E.j-alarga(x),c=caso(x,E.j),ac=E.hip===c?'Predicción acertada. ':'Habías dicho «'+HIP[E.hip].toLowerCase()+'». ',mm=coma(Math.abs(s),1).replace(',0','')+' mm';
  if(c===0)di(ac+'Se tocan: han faltado '+mm+'. El tablero empuja y se comba.','mal');
  else if(c===2)di(ac+'No se tocan, pero sobran '+mm+'. Se puede hacer más estrecha.');
  else{hechos.add(E.r);nav();di(`¡Conseguido! ${ac}Se alarga ${coma(x.a,3)} · ${x.L} · ${x.d} = ${coma(alarga(x),1).replace(',0','')} mm. Con ${E.j} mm sobran ${mm}; con ${E.j-5} mm se tocarían.`,'ok');if(E.r<2){$('ops').innerHTML=`<button type="button" class="pri" data-s="${E.r+1}">Siguiente: ${RETOS[E.r+1].n}</button>`}}
  mandos()};
/* ---------- escena ---------- arriba, el puente entero; abajo, la junta ampliada: 1 unidad = 10 mm, con el cero de la regla en el borde del tablero en invierno */
const N=16,PX=[-5.2,5.2],YP=6.05,vert=()=>W<H*1.05,MM=.1,X0=-4.2,YJ=1.1;
const crea=S=>({S,g:null});
const rehaz=o=>{const x=RETOS[E.r],S=o.S;if(o.g){S.remove(o.g);o.g.traverse(m=>m.geometry&&m.geometry.dispose())}const g=o.g=grupo(S);
  pieza(caj(11,.3,2.4,.05),'agua',g,0,YP-2.35,0);for(const s of[-1,1]){pieza(caj(1.9,2.3,2.4,.06),'tierra',g,s*6.25,YP-1.35,0)}for(const q of[-1.8,1.8])pieza(caj(.45,2,1,.05),'oscuro',g,q,YP-1.3,0);
  o.d=Array.from({length:N},(_,i)=>pieza(caj((PX[1]-PX[0])/N+.02,.26,1.3,.02),x.m,g,0,0,0,.012));
  o.a=pieza(caj(9.5,2,1.6,.05),x.m,g,0,YJ,0);o.b=pieza(caj(4,2,1.6,.05),'tierra',g,0,YJ,0);for(const m of[o.a,o.b]){const v=pieza(caj(1,.16,1.62,.03),'oscuro',m,0,1.02,0,.012);v.scale.x=m===o.a?9.5:4}cambio=false};
const est=()=>{const x=RETOS[E.r],d=alarga(x)*E.t,toca=Math.max(0,d-E.j);return{x,d,toca,av:Math.min(d,E.j)}};
const mueve=o=>{if(cambio)rehaz(o);const{av,toca}=est(),k=toca*.045,L=PX[1]-PX[0];
  o.d.forEach((m,i)=>{const u=(i+.5)/N;m.position.set(PX[0]+L*u-.12+.12*u*av/Math.max(1,E.j),YP+k*Math.sin(Math.PI*u),0);m.rotation.z=Math.atan(k*Math.PI/L*Math.cos(Math.PI*u))});
  o.a.position.x=X0+av*MM-4.75;o.a.rotation.z=toca>0?-.012*Math.min(2.5,toca/8):0;o.a.position.y=YJ+Math.min(.5,toca*.02);o.b.position.x=X0+E.j*MM+2};
const regla=()=>{const y=YJ-1.18;g2.fillStyle='#fff';const a=P(X0-.3,y),b=P(X0+9.3,y-.72);g2.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);g2.strokeStyle=LINEA;g2.lineWidth=2;g2.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
  for(let i=0;i<=90;i+=5){const q=X0+i*MM,l=i%10?.14:.26;recta(P(q,y),P(q,y-l),TIN,i%10?1.4:2.4);if(i%10===0)texto(String(i),...P(q,y-.49),{fondo:false,z:Math.max(11,f*.8)})}texto('mm',...P(X0+10.1,y-.42),{z:f*.8})};
const capa=()=>{const v=vert(),{x,d,toca,av}=est(),y=YJ+1.75;regla();
  const c=P(PX[1]-.05,YP);for(const[co,w]of[[LINEA,5],['#fff',2.5]]){g2.strokeStyle=co;g2.lineWidth=w;g2.beginPath();g2.arc(c[0],c[1],P(.42,0)[0]-P(0,0)[0],0,7);g2.stroke();recta([c[0]-(P(.3,0)[0]-P(0,0)[0]),c[1]+(P(.3,0)[0]-P(0,0)[0])],P(X0+E.j*MM/2,YJ+2.25),co,w,[8,6])}
  /* junta y alargamiento, sobre los bordes */
  const X=X0+E.j*MM;recta(P(X0,YJ+1.15),P(X0,YJ-1.2),'#fff',2,[5,5]);
  if(av>.5){const q=P(X0,YJ+1.45),w=P(X0+av*MM,YJ+1.45);recta(q,w,'#fff',9);recta(q,w,CX,5);for(const s of[q,w])recta([s[0],s[1]-9],[s[0],s[1]+9],CX,4)}
  texto(E.t?[[toca>0?'solo caben '+E.j+'\u00a0mm':'se alarga '+coma(d,1)+'\u00a0mm',CX]]:'junta: '+E.j+'\u00a0mm',...P(X0+E.j*MM/2,YJ+1.95),{z:f*1.1});
  texto('tablero',...P(X0-(v?1.9:2.6),YJ),{z:f});texto('lado fijo',...P(X+(v?1.5:1.9),YJ),{z:f});
  if(toca>0){const q=P(X0+E.j*MM,YJ+.55);g2.save();g2.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;for(const[co,w]of[['#fff',9],['#8a2c06',4.5]]){g2.strokeStyle=co;g2.lineWidth=w;g2.beginPath();g2.moveTo(q[0]+f*.35*Math.cos(a),q[1]+f*.35*Math.sin(a));g2.lineTo(q[0]+f*.95*Math.cos(a),q[1]+f*.95*Math.sin(a));g2.stroke()}}g2.restore();texto('se combaría hacia arriba (exagerado)',...P(0,YP+2.05),{z:f*.9})}
  texto(x.L+'\u00a0m',...P(0,YP-.62),{z:f});termo(v?-6.4:-9.4,YP-.4,1.9,x.t0+x.d*E.t,-20,60);texto(E.t===0?'invierno':E.t===1?'verano':'sube…',...P(v?-5.2:-8.5,YP-1.35),{z:f})};
let dibuja;try{dibuja=juego({contorno:.028,letra:.38,oblicua:[.3,.3,.8],crea,mueve,capa,marco:()=>vert()?[-7.2,6.8,-1.7,9.6]:[-10.4,7.9,-1.4,8.6]})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
let ant=0;const avanza=dt=>{if(E.corre){E.t=quieto?1:Math.min(1,E.t+dt/3.2);if(E.t>=1)acaba()}};
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;avanza(dt);dibuja();requestAnimationFrame(bucle)};
self.juego={E,RETOS,reto,alarga,mejor,caso,hechos,pon(j,h){E.j=j;E.hip=h;invierno();ops();mandos()},corre(s){for(let i=0;i<s*50;i++)avanza(.02);dibuja()},fb:()=>$('fb').textContent};
const ini=/^#r([1-3])$/.exec(location.hash);reto(ini?ini[1]-1:0);requestAnimationFrame(bucle);
