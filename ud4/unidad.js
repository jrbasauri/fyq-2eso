/* UD4 · unidad.js · Alcance, índice de bloques y colores comunes. Se carga tras comun.js y antes de figuras.js y b1.js. */
(function(){
'use strict';
const L=APP.fuera||[],K=APP.colores,nb=h=>UDH.H.nb(String(h)).replace(/(\d) (?=N(?![\wáéíóúñ]))/g,'$1\u00a0');
/* ¿Está el epígrafe fuera del alcance? Quitar '4' quita también '4.1' y '4.2.1' */
const fuera=UDH.fuera=ep=>L.some(x=>ep===x||String(ep).indexOf(x+'.')===0);
const bloque=UDH.bloque,tipo=UDH.tipo;
UDH.bloque=o=>{o.pantallas=o.pantallas.filter(p=>!fuera(p.ep));return o.pantallas.some(p=>p.ep!=='-')?bloque(o):o};
UDH.tipo=o=>fuera(o.ep)?null:tipo(o);
/* [bloque, epígrafes que cubre, puntos del libro, título] */
const B=[['b1',['1'],'1','Qué es una fuerza'],['b2',['1.4'],'1.4','Las fuerzas deforman'],['b3',['1.5'],'1.5','Las fuerzas cambian el movimiento'],['b4',['2','3'],'2-3','Rozamiento y equilibrio'],['b5',['4'],'4','Máquinas simples']];
/* la leyenda de colores no nombra el alargamiento si la ley de Hooke queda fuera */
if(fuera('1.4.2'))APP.leyenda=APP.leyenda.map(x=>x[0]==='distancia'?[x[0],'distancias']:x);
/* Ajustes propios de la UD4 sobre el motor:
   1) en móvil, las pantallas de ejercicios se desplazan en vez de encogerse, para que la letra se lea;
   2) en modo oscuro, los colores de magnitud se aclaran para que contrasten. */
(function(){
const D={fuerza:'#fb923c',distancia:'#93b4ff',aceleracion:'#4fd1e0',velocidad:'#d8a4ff'};
const oscuro=R=>Object.keys(D).map(n=>{const c=K[n],l=D[n];return R+' [style*="color:'+c+'"]{color:'+l+'!important}'+R+' [stroke="'+c+'"]{stroke:'+l+'}'+R+' [fill="'+c+'"]{fill:'+l+'}'}).join('');
const st=document.createElement('style');
const rojo=R=>R+' [style*="color:#b91c1c"]{color:#fca5a5!important}';
st.textContent='@media (max-width:500px){.pant .pbody>*:has(.ud-cards,.b3c),.pant .pbody>.ud-cards,.pant .pbody>.b3c,.pant .pbody>*:has(.ud-ej){zoom:1}}'+
  '.ud-card.ud-ej{font-size:1.5rem;cursor:default}@media (max-width:700px){.ud-card.ud-ej{font-size:1.1rem}}'+
  '.ud-fin td,.ud-fin th{white-space:nowrap}@media (max-width:700px){.ud-fin table.t{font-size:.9rem}.ud-fin td,.ud-fin th{padding:.3rem .35rem;min-width:0}}'+
  '@media (prefers-color-scheme:dark){'+oscuro(':root:not([data-theme="light"])')+rojo(':root:not([data-theme="light"])')+'}'+oscuro(':root[data-theme="dark"]')+rojo(':root[data-theme="dark"]');
document.head.appendChild(st);
})();
UDH.U4={
 /* índice de la portada: el bloque actual con sus copias; los demás, apagados */
 indice:(id,copias)=>'<ul class="bloqs w">'+B.filter(b=>!b[1].every(fuera)).map(b=>'<li class="'+(b[0]===id?'act':'off')+'"><span class="rn">'+b[2]+'</span><span>'+b[3]+(b[0]===id?'<ul>'+copias.filter(c=>!fuera(c[0])).map(c=>'<li>'+c[1]+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>',
 K,nb,
 fz:h=>UDH.L.mag('fuerza',nb(h)),di:h=>UDH.L.mag('distancia',nb(h)),ac:h=>UDH.L.mag('aceleracion',nb(h)),ve:h=>UDH.L.mag('velocidad',nb(h)),
 fr:(a,b)=>UDH.P4.fr(a,b),
 /* Un ejercicio resuelto por página. base = {sub,ep,parte,kick,alu}; e = {id,titulo,min,q,pasos,fig(hecho),mas(r),g,nota}.
    Los cuatro pasos llevan siempre su nombre; la figura recibe false hasta que está resuelto, para no adelantar la respuesta. */
 ejPag:(base,e)=>{const L=[{q:'',pasos:['Datos','Fórmula','Sustituir','Resolver'].map((n,j)=>n+': '+e.pasos[j])}];
   return Object.assign({},base,{id:e.id,titulo:e.titulo,min:e.min,solo:1,ej:L,ejHasta:0,rev:e.mas?['']:undefined,g:e.mas?e.g:[e.g.filter(x=>x!=='Resuelto.').join(' ')],nota:e.nota,
     cuerpo:(r,st)=>{const s=UDH.L.ES(L,0,r,st),
       card='<div class="ud-card ud-ej'+(s.act?' ud-hl':'')+'" data-ek="0">'+L[0].pasos.map((h,j)=>'<div class="ud-st'+(s.n>j?'':' ud-oc')+(s.act&&s.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>';
       return'<p class="preg">'+e.q+'</p>'+(e.fig?UDH.H.dos('flex-start','0 1 24rem')(e.fig(s.ok),card):'<div style="max-width:52rem">'+card+'</div>')+(e.mas?e.mas(r):'')}})},
 /* Cierre de una serie: qué piden, con qué fórmula y qué sale, sin volver a desarrollar */
 ejCierre:(base,id,titulo,filas,idea,g)=>Object.assign({},base,{id,titulo,min:1,solo:1,g:[g],
   nota:'Cierre de la serie: compara qué piden y qué fórmula se usa en cada ejercicio.',
   cuerpo:()=>'<div class="ud-fin">'+UDH.L.tb([['<th>Me piden</th>','<th>Fórmula</th>','<th>Resultado</th>']].concat(filas.map(f=>f.map(x=>'<td>'+x+'</td>'))))+'</div>'+
     '<p class="box" style="font-size:1.45rem">'+idea+'</p>'})
};
})();
