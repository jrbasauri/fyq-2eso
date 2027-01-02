/* UD5 · unidad.js · Alcance, índice de bloques y colores comunes. Se carga tras plantillas.js y antes de figuras.js y b1.js. */
(function(){
'use strict';
const L=APP.fuera||[],K=APP.colores,nb=h=>UDH.H.nb(String(h));
/* ¿Está el epígrafe fuera del alcance? Quitar '3' quita también '3.1' y '3.2' */
const fuera=UDH.fuera=ep=>L.some(x=>ep===x||String(ep).indexOf(x+'.')===0);
const bloque=UDH.bloque,tipo=UDH.tipo;
UDH.bloque=o=>{o.pantallas=o.pantallas.filter(p=>!fuera(p.ep));return o.pantallas.some(p=>p.ep!=='-')?bloque(o):o};
UDH.tipo=o=>fuera(o.ep)?null:tipo(o);
/* [bloque, epígrafes que cubre, puntos del libro, título] */
const B=[['b1',['1'],'1','Qué hace cambiar la materia'],['b2',['2','2.1'],'2','Formas de energía y cadenas'],['b3',['2.2','2.3'],'2.2-2.3','Se conserva, pero se degrada'],['b4',['3','4'],'3-4','Fuentes y consumo responsable']];
/* Ajustes propios de la UD5 sobre el motor:
   1) en móvil, las pantallas de ejercicios se desplazan en vez de encogerse, para que la letra se lea;
   2) en modo oscuro, los colores de magnitud se aclaran para que contrasten. */
(function(){
const D={energia:'#e3b341'};
const oscuro=R=>Object.keys(D).map(n=>{const c=K[n],l=D[n];return R+' [style*="color:'+c+'"]{color:'+l+'!important}'+R+' [stroke="'+c+'"]{stroke:'+l+'}'+R+' [fill="'+c+'"]{fill:'+l+'}'}).join('');
const st=document.createElement('style');
const rojo=R=>R+' [style*="color:#b91c1c"]{color:#fca5a5!important}';
st.textContent='@media (max-width:500px){.pant .pbody>*:has(.ud-cards,.b3c),.pant .pbody>.ud-cards,.pant .pbody>.b3c,.pant .pbody>*:has(.ud-ej){zoom:1}}'+
  '.ud-card.ud-ej{font-size:1.5rem;cursor:default}@media (max-width:700px){.ud-card.ud-ej{font-size:1.1rem}}'+
  '.ud-fin td,.ud-fin th{white-space:nowrap}@media (max-width:700px){.ud-fin table.t{font-size:.9rem}.ud-fin td,.ud-fin th{padding:.3rem .35rem;min-width:0}}'+
  '@media (prefers-color-scheme:dark){'+oscuro(':root:not([data-theme="light"])')+rojo(':root:not([data-theme="light"])')+'}'+oscuro(':root[data-theme="dark"]')+rojo(':root[data-theme="dark"]');
st.textContent+='.pant .ap{opacity:.7}.ud-card.ud-ej{line-height:1.3;padding-block:.3rem}.ud-ej .ud-st{margin-block:.1rem;border-left:6px solid transparent}.ud-ej .ud-st.ya{background:#fff4c2;border-left-color:#f2b705}'+
  '.ud-ej .dt{border-radius:.3rem;padding:0 .15rem}.ud-ej.p3 .dt{box-shadow:0 0 0 2px currentColor}.ud-ej .tch{text-decoration:line-through 2px #b91c1c}'+
  '.ud-ej .res{display:inline-block;border-radius:.35rem;padding:0 .3rem}.ud-ej.fin .res{box-shadow:0 0 0 3px #15803d}'+
  '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ud-ej .ud-st.ya{background:#3d3512}}:root[data-theme="dark"] .ud-ej .ud-st.ya{background:#3d3512}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ud-card.ud-hl{background:#3d3512!important}:root:not([data-theme="light"]) .ud-new{background:#574a10}}:root[data-theme="dark"] .ud-card.ud-hl{background:#3d3512!important}:root[data-theme="dark"] .ud-new{background:#574a10}@media print{.pant .ap{opacity:1}}';
/* figuras en modo oscuro: se aclaran los textos y flechas de color (no los rellenos) */
const fig=R=>[['#8a6b00','#e3b341'],['#1d4ed8','#93b4ff'],['#c2410c','#fb923c']].map(([c,l])=>R+' .ud-an text[fill="'+c+'"]{fill:'+l+'}'+R+' .ud-an line[stroke="'+c+'"]{stroke:'+l+'}').join('');
st.textContent+='@media (prefers-color-scheme:dark){'+fig(':root:not([data-theme="light"])')+'}'+fig(':root[data-theme="dark"]');
/* 3) con el recuadro «Explicación» al lado (modo alumno, en pantalla ancha) queda menos sitio: se recolocan las piezas en vez de encoger la letra */
st.textContent+='.u5-tr{border:2px solid var(--line,#ccc);border-radius:.7rem;padding:.3rem .8rem}@media (min-width:1000px){'+[
  '.u5-t4{grid-template-columns:1fr 1fr!important}','.u5-tr{display:grid;grid-template-columns:1fr 1fr;gap:0 1rem;align-items:center}','.u5-tr>p:first-child{grid-column:1/-1}',
  '.u5-fig{flex:0 1 19rem!important}','.u5-fig+div>.xl{margin-block:.15rem!important;line-height:1.25}','.u5-bar svg{max-height:36vh!important}','.u5-m1>div:first-of-type{width:22vh!important}','.u5-m2>div:first-of-type{width:12vh!important}','.u5-m2 p{line-height:1.15!important}',
  '.u5-tb{font-size:1.35rem!important}','.u5-cad{font-size:1.2rem!important;gap:.9rem 1rem!important}','.u5-cad>b{white-space:nowrap}','.u5-tit{font-size:1.6rem!important}','.u5-ico{font-size:.85em}'].map(x=>'.concasa '+x).join('')+'}';
/* 4) cadenas que se encienden: caja vacía, caja puesta y caja del paso actual (mismo amarillo que el paso) */
st.textContent+='.u5-ca{border:2px solid currentColor;border-radius:.4rem;padding:.1rem .25rem}.u5-ca.no{border-style:dashed;opacity:.45}.u5-ca.ya{background:#fff4c2;box-shadow:0 0 0 2px currentColor}'+
  '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .u5-ca.ya{background:#3d3512}}:root[data-theme="dark"] .u5-ca.ya{background:#3d3512}';
/* 5) en casa y en pantalla estrecha, el juego conserva su altura y la «Explicación» queda debajo */
st.textContent+='@media (max-width:999px){.pant .rec-pant:has(iframe[src^="juegos/"]){min-height:33rem}.pant .pbody.concasa:has(iframe[src^="juegos/"]){grid-template-rows:max-content auto;overflow-y:auto}}';
document.head.appendChild(st);
})();
const NOM=['Datos','Fórmula','Sustituir','Resolver'];
/* Recuadro que une dato y sustitución: las cantidades de «Datos» que reaparecen en «Sustituir» se marcan en los dos pasos */
const CANT=/\d[\d.]*(?:,\d+)?[ \u00a0](?:kWh|Wh|kJ|J|°C)(?![\wáéíóúñ\/²])/g;
const marca=p=>{const txt=h=>h.replace(/<[^>]+>/g,' '),en=h=>(txt(h).match(CANT)||[]).map(q=>q.replace('\u00a0',' ')),S=en(p[2]),Q=[...new Set(en(p[0]))].filter(q=>S.includes(q));
  if(!Q.length)return p;
  const re=new RegExp('(?<![\\d,.])(?:'+Q.map(q=>q.replace(/[.\/]/g,'\\$&').replace(' ','[ \\u00a0]')).join('|')+')(?![\\wáéíóúñ\\/²])','g'),
    pon=h=>h.split(/(<[^>]+>)/).map((s,i)=>i%2?s:s.replace(re,'<span class="dt">$&</span>')).join('');
  return[pon(p[0]),p[1],pon(p[2]),p[3]]};
/* Número y unidad de energía, temperatura o tanto por ciento, siempre en la misma línea (formulas.js, común, solo une N, kg, m, s…) */
const JU=/(\d) (?=(?:kW·h|kWh|kcal|kJ|J|°C|%)(?![\wáéíóúñ]))/g,une=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(!JU.test(n.data)){JU.lastIndex=0;continue}JU.lastIndex=0;if(!n.parentElement.closest('svg,script,style,textarea,select'))n.data=n.data.replace(JU,'$1\u00a0')}};
let espU=false;new MutationObserver(()=>{if(espU)return;espU=true;queueMicrotask(()=>{espU=false;une()})}).observe(document.body,{childList:true,subtree:true,characterData:true});
UDH.apartado('anim3d',(host,ses,o)=>{UDH.vars.activo=RECS.visor(host,o,()=>{const h=UDH.vars.hookPaso;if(h)h()})});
UDH.apartado('juego3d',(host,ses,o)=>{UDH.vars.activo=RECS.juego(host,o,()=>{const h=UDH.vars.hookPaso;if(h)h()})});
UDH.U5={
 /* índice de la portada: el bloque actual con sus copias; los demás, apagados */
 indice:(id,copias)=>'<ul class="bloqs w">'+B.filter(b=>!b[1].every(fuera)).map(b=>'<li class="'+(b[0]===id?'act':'off')+'"><span class="rn">'+b[2]+'</span><span>'+b[3]+(b[0]===id?'<ul>'+copias.filter(c=>!fuera(c[0])).map(c=>'<li>'+c[1]+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>',
 K,nb,
 en:h=>UDH.L.mag('energia',nb(h)),
 fr:(a,b)=>UDH.P5.fr(a,b),
 /* Unidad que se cancela en un factor de conversión: «v u · num/(den u)», con las dos u tachadas */
 cv:(v,u,num,den)=>{const x='<span class="tch">'+u+'</span>';return v+'\u00a0'+x+' · '+UDH.P5.fr(num,den+'\u00a0'+x)},
 /* Pantalla con una animación 3D, delante de la página que la resume con el esquema. base = {sub,ep,parte,kick};
    o = {id,nombre (archivo de animaciones/),titulo,min,g (un texto de guion por paso: su número tiene que ser el de pasos de la animación),nota} */
 anim3d:(base,o)=>Object.assign({},base,{id:o.id,titulo:o.titulo,min:o.min,g:o.g,nota:o.nota,visor:['anim3d',{url:'animaciones/index.html?pantalla#'+o.nombre,titulo:o.titulo,pasos:o.g.length}]}),
 /* Pantalla con un juego (archivo de juegos/, con su reto: 'trineo.html#r1'). base = {sub,ep,parte,kick}; o = {id,url,titulo,min,g,nota} */
 juego:(base,o)=>Object.assign({},base,{id:o.id,titulo:o.titulo,min:o.min,g:o.g,nota:o.nota,visor:['juego3d',{url:o.url.replace(/^[^#]*/,'juegos/$&?pantalla'),titulo:o.titulo}]}),
 /* Pantalla con un vídeo: pregunta, enlace al vídeo (yt = identificador), aviso y, a la primera pulsación, la idea.
    base = {sub,ep,parte,kick}; o = {id,yt,titulo,min,preg,aviso,idea,g,nota} */
 video:(base,o)=>Object.assign({},base,{id:o.id,titulo:o.titulo,min:o.min,g:o.g,nota:o.nota,solo:1,rev:[''],
   cuerpo:r=>'<p class="preg">'+o.preg+'</p>'+UDH.H.dos('flex-start','0 1 40rem')(RECS.video({url:'https://www.youtube.com/watch?v='+o.yt,titulo:o.titulo}),
     (o.aviso?'<p class="muted">'+o.aviso+'</p>':'')+(o.idea?UDH.H.oc(r>=1,'<div class="box" style="font-size:1.45rem">'+o.idea+'</div>'):''))}),
 /* Un ejercicio resuelto por página. base = {sub,ep,parte,kick,alu}; e = {id,titulo,min,q,pasos,fig(hecho),mas(r),g,nota}.
    Los cuatro pasos llevan siempre su nombre; la figura recibe false hasta «Resolver», para no adelantar la respuesta.
    Enfoque: cada pulsación deja a tono el paso actual y atenúa lo anterior (al sustituir, también los datos);
    una quinta pulsación devuelve todo al mismo tono y enmarca el resultado. */
 ejPag:(base,e)=>{const P=marca(e.pasos),L=[{q:'',pasos:NOM.map((n,j)=>n+': '+P[j]).concat('')}];
   return Object.assign({},base,{id:e.id,titulo:e.titulo,min:e.min,solo:1,ej:L,ejHasta:0,
     /* el ajuste de letra se repasa cuando formulas.js ya ha colocado las fórmulas: si no, la página resuelta puede quedar cortada */
     anim:()=>{setTimeout(()=>window.dispatchEvent(new Event('resize')),60)},rev:e.mas?['']:undefined,g:e.mas?e.g:[e.g.filter(x=>x!=='Resuelto.').join(' ')],nota:e.nota,
     cuerpo:(r,st)=>{const n=UDH.L.ES(L,0,r,st).n,foco=n>0&&n<5,ap=v=>v?' ap':'',
       card='<div class="ud-card ud-ej'+(foco?' p'+n:'')+(n>4?' fin':'')+'" data-ek="0">'+NOM.map((x,j)=>'<div class="ud-st'+(n>j?'':' ud-oc')+(foco&&n===j+1?' ya':ap(foco&&!(n===3&&j===0)))+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+x+': '+(j<3?P[j]:'<span class="res">'+P[j]+'</span>')+'</span></div>').join('')+'</div>';
       return'<p class="preg'+ap(foco&&n>1)+'">'+e.q+'</p>'+(e.fig?UDH.H.dos('flex-start','0 1 21rem')('<div class="'+ap(n===2||n===3).trim()+'">'+e.fig(n>3)+'</div>',card):'<div style="max-width:52rem">'+card+'</div>')+(e.mas?e.mas(r):'')}})},
 /* Cierre de una serie: qué piden, con qué fórmula y qué sale, sin volver a desarrollar */
 ejCierre:(base,id,titulo,filas,idea,g)=>Object.assign({},base,{id,titulo,min:1,solo:1,g:[g],
   nota:'Cierre de la serie: compara qué piden y qué fórmula se usa en cada ejercicio.',
   cuerpo:()=>'<div class="ud-fin">'+UDH.L.tb([['<th>Me piden</th>','<th>Fórmula</th>','<th>Resultado</th>']].concat(filas.map(f=>f.map(x=>'<td>'+x+'</td>'))))+'</div>'+
     '<p class="box" style="font-size:1.45rem">'+idea+'</p>'})
};
})();
