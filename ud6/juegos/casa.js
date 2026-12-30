/* Juego de la casa. Energía que sale cada hora, comparada con 100 al empezar: proporcional a la diferencia de temperatura e inversa a la suma de grosor/conductividad de las capas.
   Hormigón 0,8 y aislante 0,04 W/(m · K). Ventana: de 4,8 a 2,7 W/(m² · K) con vidrio doble. En pantalla solo sale el contador. Sin contar el aire pegado a la pared ni las rendijas. */
import {T,M,LINEA,mez,pieza,grupo,caj,cil,esf,sombra,hazRobot,P,recta,texto,juego,g2,f,W,H} from '../animaciones/arena.js';
import {energia,TE,EN} from '../animaciones/granos.js';
M.hormigon=['#b9b3a6',.76];M.aisla=['#ffd9a0',.95];M.cristal=['#8fd3f2',.88];M.aire=['#f4f8ff',.98];M.hierba=['#35b57c',.7];
const $=i=>document.getElementById(i),nb=t=>t.replace(/(\d) (cm|mm|°C)(?![\wáéíóú])/g,'$1\u00a0$2'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* pared: dT diferencia, h hormigón en m, a aislante en m. ventana: k transmitancia */
const pared=(dT,h,a)=>dT/15*.25/(h/.8+a/.04)*100,BASE={dT:15,h:.2,a:0};
const P0=(t,o,por)=>({t,c:Object.assign({},BASE,o),v:pared(o.dT||15,o.h||.2,o.a||0),por}),V0=(t,vid,k,por)=>({t,c:{dT:15,vid},v:k/4.8*100,por});
const U8=1/(1/4.8+.004/1);/* 4 mm más de vidrio, de conductividad 1 */
const RETOS=[
 {n:'1. Una sola mejora',q:'Elige la mejora que más energía ahorre en esta pared de hormigón.',p:'De 100, ¿cuánto seguirá saliendo?',h:['Más de la mitad','La mitad','Menos de la mitad'],c:v=>v>50.5?0:v>49.5?1:2,gana:2,ini:BASE,
  m:[P0('Bajar 3 °C la calefacción',{dT:12},'Con menos diferencia de temperatura sale menos energía, pero la pared sigue igual.'),P0('Doblar el grosor del hormigón',{h:.4},'Con el doble de grosor sale la mitad.'),P0('Añadir 4 cm de aislante',{a:.04},'El aislante conduce muy mal: 4 cm frenan más que otros 20 cm de hormigón.')]},
 {n:'2. La ventana',q:'Ahora, la ventana, con un solo vidrio de 4 mm. ¿Qué cambio ahorra más?',p:'De 100, ¿cuánto seguirá saliendo?',h:['Casi igual','Cerca de la mitad'],c:v=>v>80?0:1,gana:1,ini:{dT:15,vid:'v4'},
  m:[V0('Un vidrio de 8 mm','v8',U8,'El vidrio conduce bien: ponerlo más grueso casi no cambia nada.'),V0('Vidrio doble con cámara de aire','d',2.7,'Lo que aísla es el aire quieto de la cámara, no el vidrio.')]},
 {n:'3. Bajar de 15',q:'Con dos mejoras a la vez, consigue que salga menos de 15.',p:'¿Bajará de 15?',h:['Sí, bajará de 15','No bajará'],c:v=>v<15?0:1,gana:0,ini:BASE,meta:15,
  m:[P0('4 cm de aislante y otros 4 cm',{a:.08},'Dos capas del material que peor conduce.'),P0('4 cm de aislante y bajar 3 °C',{a:.04,dT:12},'Se queda cerca, pero no llega.'),P0('4 cm de aislante y doblar el hormigón',{a:.04,h:.4},'El hormigón añade poco cuando ya hay aislante.'),P0('Bajar 3 °C y doblar el hormigón',{dT:12,h:.4},'Sin aislante sigue saliendo mucha energía.')]}];
const E={r:0,m:null,hip:null,t:1,corre:false,listo:false,cfg:BASE,v:100,de:100,prob:[]},hechos=new Set();let cambio=true;
const di=(t,c='')=>{$('fb').textContent=nb(t);$('fb').className=c};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===E.r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[E.r].scrollIntoView({block:'nearest',inline:'center'})};
const pinta=()=>{const x=RETOS[E.r];$('mej').innerHTML='<b>Mejora:</b>'+x.m.map((m,i)=>`<button type="button" data-m="${i}" aria-pressed="${E.m===i}">${nb(m.t)}</button>`).join('');$('ops').innerHTML=`<b>${x.p}</b>`+x.h.map((t,i)=>`<button type="button" data-h="${i}" aria-pressed="${E.hip===i}">${t}</button>`).join('');
  $('sol').textContent=E.corre?'Midiendo…':'Probar';$('sol').disabled=E.corre;[...$('mej').children,...$('ops').children].forEach(b=>b.disabled=E.corre)};
const reto=i=>{const x=RETOS[i];Object.assign(E,{r:i,m:null,hip:null,corre:false,listo:false,cfg:x.ini,v:100,de:100,t:1,prob:[]});cambio=true;nav();$('que').textContent=nb(x.q);pinta();di('Elige una mejora, di qué pasará y prueba.');$('rt').classList.remove('falta');
  $('nota').textContent=nb('Valores para comparar: 100 es la energía que sale cada hora al empezar, con 20 °C dentro y 5 °C fuera. Sin contar rendijas.')};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
const limpia=()=>{$('rt').classList.remove('falta');$('mej').classList.remove('pide');$('ops').classList.remove('pide')};
$('mej').onclick=e=>{const b=e.target.closest('button');if(!b)return;E.m=+b.dataset.m;E.hip=null;limpia();pinta();di('Ahora di qué pasará con el contador.')};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);return}E.hip=+b.dataset.h;limpia();pinta();di(E.m===null?'Falta elegir la mejora.':'Pulsa «Probar».')};
$('sol').onclick=()=>{limpia();const f=E.m===null?'mej':E.hip===null?'ops':null;if(f){$(f).classList.add('pide');$('rt').classList.add('falta');di(f==='mej'?'Primero elige una mejora.':'Antes de probar, di qué crees que pasará.','mal');return}
  const m=RETOS[E.r].m[E.m];Object.assign(E,{corre:true,t:0,de:100,cfg:m.c});cambio=true;pinta();di('Mira el contador.');if(innerWidth<=700)scrollTo(0,$('fb').offsetTop-8)};
const acaba=()=>{E.corre=false;E.t=1;const x=RETOS[E.r],m=x.m[E.m],v=Math.round(m.v),mejor=Math.min(...x.m.map(q=>q.v));if(!E.prob.includes(E.m))E.prob.push(E.m);
  const ac=E.hip===x.c(m.v)?'Predicción acertada. ':'Habías dicho «'+x.h[E.hip].toLowerCase()+'». ',ok=m.v===mejor;E.hip=null;
  if(ok){hechos.add(E.r);nav()}di((ok?'¡Conseguido! ':'')+ac+'De 100 salen '+v+'. '+m.por+(ok?'':x.meta?' Hay una combinación mejor.':' Prueba otra: hay una que ahorra más.'),ok?'ok':'');pinta();
  if(ok&&E.r<2){$('ops').innerHTML=`<button type="button" class="pri" data-s="${E.r+1}">Siguiente: ${RETOS[E.r+1].n}</button>`}};
/* ---------- escena ---------- fuera a la izquierda, dentro a la derecha. 1 unidad = 10 cm de pared; el vidrio va a otra escala */
const HP=5.2,vert=()=>W<700,capas=c=>c.vid?({v4:[['cristal',.32,'vidrio 4 mm']],v8:[['cristal',.64,'vidrio 8 mm']],d:[['cristal',.32,'vidrio'],['aire',1.1,'aire'],['cristal',.32,'vidrio']]})[c.vid]:[...(c.a?[['aisla',c.a*10,'aislante '+c.a*100+' cm']]:[]),['hormigon',c.h*10,'hormigón '+c.h*100+' cm']];
const crea=S=>{pieza(caj(6,.4,3,.05),'hierba',S,-7,-.2,0);pieza(caj(9,.4,3,.05),'madera',S,3.4,-.2,0);
  /* árbol y muebles */pieza(cil(.16,1.6,.04),'oscuro',S,-7.4,.8,-.4);pieza(esf(.95),'hierba',S,-7.4,2.3,-.4);
  const r=hazRobot(S,5.4);r.g.rotation.y=Math.PI;r.g.position.x=4.6;pieza(caj(1.7,.5,1.2,.12),'pesa',S,6.7,.55,-.2);pieza(caj(.45,1.3,1.2,.12),'pesa',S,7.5,.85,-.2);return{S,g:null}};
const rehaz=o=>{if(o.g){o.S.remove(o.g);o.g.traverse(m=>m.geometry&&m.geometry.dispose())}const g=o.g=grupo(o.S),L=capas(E.cfg);let x=0;o.L=[];for(let i=L.length-1;i>=0;i--){const[m,w,t]=L[i];const alto=E.cfg.vid?3.1:HP,y=E.cfg.vid?2.75:HP/2;pieza(caj(w,alto,2,.03),m,g,x-w/2,y,0);o.L.unshift([x-w/2,t]);x-=w}
  o.x=x;if(E.cfg.vid){const w=Math.max(1.1,-x+.3);pieza(caj(w,1.2,2.2,.04),'hormigon',g,x/2,.6,0);pieza(caj(w,HP-4.3,2.2,.04),'hormigon',g,x/2,4.3+(HP-4.3)/2,0)}
  pieza(caj(9.1-x,.35,2.8,.05),'rojo',g,(8+x-.6)/2+.1,HP+.2,0);cambio=false};
let OB;const mueve=o=>{OB=o;if(cambio)rehaz(o)};
const num=()=>E.corre?mez(100,RETOS[E.r].m[E.m].v,E.t):E.m!==null&&E.prob.includes(E.m)&&E.cfg===RETOS[E.r].m[E.m].c?RETOS[E.r].m[E.m].v:E.cfg===RETOS[E.r].ini?100:E.v;
const caja=v=>v?[P(-9,-1.1),P(8,-10.8)]:[P(9.3,HP+1.2),P(18.4,-.4)];
const capa=()=>{const v=vert(),x=RETOS[E.r],n=num(),c=E.cfg;E.v=n;
  texto('fuera',...P(-7.4,v?HP-.1:HP+1),{z:f});texto([['5\u00a0°C',TE]],...P(-7.4,v?HP-1.2:HP+.1),{z:f*1.35});texto('dentro',...P(3.1,HP-.55),{z:f});texto([[(5+c.dT)+'\u00a0°C',TE]],...P(5.3,HP-.55),{z:f*1.35});
  const y=c.vid?2.75:2.6;energia(P(1.9,y),P(OB.x-2.5,y),.06+.94*n/100);
  OB.L.forEach(([X,t],i)=>texto(nb(t),...P(OB.L.length===3?X+(i-1)*(v?1.6:1.15):i===0&&OB.L.length>1?X-(v?2:1.25):X+(OB.L.length>1?(v?2:.9):0),HP+1.05),{z:f*.95}));
  /* barras: una por mejora probada, junto a la de partida */
  const[a,b]=caja(v),w=b[0]-a[0],h=b[1]-a[1];g2.fillStyle='#fff';g2.strokeStyle=LINEA;g2.lineWidth=2.5;g2.beginPath();g2.roundRect(a[0],a[1],w,h,10);g2.fill();g2.stroke();
  const z=Math.max(12.5,Math.min(f*1.02,w/22)),F=[['al empezar',100,1]].concat(x.m.map((m,i)=>[nb(m.t),E.corre&&E.m===i?n:m.v,E.prob.includes(i)||E.corre&&E.m===i,E.m===i&&(E.corre||E.cfg===m.c)]));
  texto([[x.meta?'Sale cada hora (meta: menos de 15)':'Energía que sale cada hora',EN]],a[0]+z*.7,a[1]+z*1.15,{al:'left',fondo:false,z:z*1.15});const p=(h-z*2.2)/F.length,W0=w-z*5.2;
  F.forEach(([t,q,si,act],i)=>{const Y=a[1]+z*2.1+p*i,al=Math.min(p-z*1.9,z*2);texto(t,a[0]+z*.7,Y+z*.75,{al:'left',fondo:false,z});g2.fillStyle='#fff';g2.strokeStyle='#b9bfca';g2.lineWidth=1.5;g2.strokeRect(a[0]+z*.7,Y+z*1.45,W0,al);
    if(si){g2.fillStyle=act||!i?'#e0ab1c':'#f3dc9a';g2.fillRect(a[0]+z*.7,Y+z*1.45,W0*q/100,al);g2.strokeStyle='#1d1430';g2.lineWidth=2;g2.strokeRect(a[0]+z*.7,Y+z*1.45,W0*q/100,al);texto([[String(Math.round(q)),EN]],a[0]+w-z*2.2,Y+z*1.45+al/2,{fondo:false,z:z*1.7})}else texto('?',a[0]+w-z*2.2,Y+z*1.45+al/2,{fondo:false,z:z*1.4})});
  if(x.meta){const X=a[0]+z*.7+W0*x.meta/100;F.forEach((_,i)=>{if(i){const Y=a[1]+z*2.1+p*i;recta([X,Y+z*1.3],[X,Y+z*1.6+Math.min(p-z*1.9,z*2)],'#111',3)}})}};
let dibuja;try{dibuja=juego({contorno:.034,letra:.42,oblicua:[.3,.3,1],crea,mueve,capa,marco:()=>vert()?[-9.4,8.5,-11.2,7]:[-9.8,18.8,-.8,7.4]})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
let ant=0;const avanza=dt=>{if(E.corre){E.t=quieto?1:Math.min(1,E.t+dt/1.8);if(E.t>=1)acaba()}};
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;avanza(dt);dibuja();requestAnimationFrame(bucle)};
self.juego={E,RETOS,reto,hechos,corre(s){for(let i=0;i<s*50;i++)avanza(.02);dibuja()},fb:()=>$('fb').textContent};
const ini=/^#r([1-3])$/.exec(location.hash);reto(ini?ini[1]-1:0);requestAnimationFrame(bucle);
