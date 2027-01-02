/* UD6 · unidad.js · Alcance, índice de bloques y colores comunes. Se carga tras plantillas.js y antes de figuras.js y b1.js. */
(function(){
'use strict';
const L=APP.fuera||[],K=APP.colores,nb=h=>UDH.H.nb(String(h));
/* ¿Está el epígrafe fuera del alcance? Quitar '3' quita también '3.1' y '3.2' */
const fuera=UDH.fuera=ep=>L.some(x=>ep===x||String(ep).indexOf(x+'.')===0);
const bloque=UDH.bloque,tipo=UDH.tipo;
UDH.bloque=o=>{o.pantallas=o.pantallas.filter(p=>!fuera(p.ep));return o.pantallas.some(p=>p.ep!=='-')?bloque(o):o};
UDH.tipo=o=>fuera(o.ep)?null:tipo(o);
/* [bloque, epígrafes que cubre, puntos del libro, título] */
const B=[['b1',['1','2'],'1-2','Qué mide un termómetro'],['b2',['3'],'3','Al calentarse, crece'],['b3',['4'],'4','El calor pasa, no se tiene'],['b4',['5','6'],'5-6','Cómo viaja y cómo frenarlo']];
/* Ajustes propios de la UD6 sobre el motor:
   1) en móvil, las pantallas de ejercicios se desplazan en vez de encogerse, para que la letra se lea;
   2) en modo oscuro, los colores de magnitud se aclaran para que contrasten. */
(function(){
const D={energia:'#e3b341',temperatura:'#F29AC8'};
const oscuro=R=>Object.keys(D).map(n=>{const c=K[n],l=D[n];return R+' [style*="color:'+c+'"]{color:'+l+'!important}'+R+' [stroke="'+c+'"]{stroke:'+l+'}'+R+' [fill="'+c+'"]{fill:'+l+'}'}).join('');
const st=document.createElement('style');
const rojo=R=>R+' [style*="color:#b91c1c"]{color:#fca5a5!important}';
st.textContent='@media (max-width:500px){.pant .pbody>*:has(.ud-cards,.b3c),.pant .pbody>.ud-cards,.pant .pbody>.b3c,.pant .pbody>*:has(.ud-ej){zoom:1}}'+
  '.ud-card.ud-ej{font-size:1.5rem;cursor:default}@media (max-width:700px){.ud-card.ud-ej{font-size:1.1rem}}'+
  '.ud-fin td,.ud-fin th{white-space:nowrap}@media (max-width:700px){.ud-fin table.t{font-size:.9rem}.ud-fin td,.ud-fin th{padding:.3rem .35rem;min-width:0}}'+
  '@media (prefers-color-scheme:dark){'+oscuro(':root:not([data-theme="light"])')+rojo(':root:not([data-theme="light"])')+'}'+oscuro(':root[data-theme="dark"]')+rojo(':root[data-theme="dark"]');
st.textContent+='.pant .ap{opacity:.85}@media (max-width:700px){button.btn,select,.exnum input[type=text],#modo-clase,#modo-cuaderno,#modo-examen,.home{min-height:44px}}@media (max-width:999px){.pcasa-t{min-height:44px;align-items:center}.pcuad .alc .tmin .btn{min-height:calc(44px / var(--fit,1))}.pant .rec-pant:has(iframe[src^="juegos/"]){min-height:33rem}.pant .pbody.concasa:has(iframe[src^="juegos/"]){grid-template-rows:max-content auto;overflow-y:auto}}.ud-card.ud-ej{line-height:1.3;padding-block:.3rem}.ud-ej .ud-st{margin-block:.1rem;border-left:6px solid transparent}.ud-ej .ud-st.ya{background:#fff4c2;border-left-color:#f2b705}'+
  '.ud-ej .dt{border-radius:.3rem;padding:0 .15rem}.ud-ej.p3 .dt{box-shadow:0 0 0 2px currentColor}.tch{text-decoration:line-through 2px #b91c1c}'+
  '.ud-ej .res{display:inline-block;border-radius:.35rem;padding:0 .3rem}.ud-ej.fin .res{box-shadow:0 0 0 3px #15803d}'+
  '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ud-ej .ud-st.ya{background:#3d3512}}:root[data-theme="dark"] .ud-ej .ud-st.ya{background:#3d3512}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .ud-card.ud-hl{background:#3d3512!important}:root:not([data-theme="light"]) .ud-new{background:#574a10}}:root[data-theme="dark"] .ud-card.ud-hl{background:#3d3512!important}:root[data-theme="dark"] .ud-new{background:#574a10}@media print{.pant .ap{opacity:1}}';
/* figuras en modo oscuro: se aclaran los textos y flechas de color (no los rellenos) */
const fig=R=>[['#8a6b00','#e3b341'],['#A8327A','#F29AC8'],['#1d4ed8','#93b4ff'],['#c2410c','#fb923c']].map(([c,l])=>R+' .ud-an text[fill="'+c+'"]{fill:'+l+'}'+R+' .ud-an line[stroke="'+c+'"]{stroke:'+l+'}').join('');
st.textContent+='@media (prefers-color-scheme:dark){'+fig(':root:not([data-theme="light"])')+'}'+fig(':root[data-theme="dark"]');
/* modo claro: dorado y verde algo más oscuros, para que se lean también sobre fondo de color y atenuados */
const ap=R=>R+' [style*="color:#8a6"]{color:#7d6000!important}'+R+' .ap [style*="color:#8a6"]{color:#6b5200!important}'+R+' .fb.good,'+R+' .fb.good *{color:#126b33}'+R+' .ejt{color:#0c6b63}';
st.textContent+='@media (prefers-color-scheme:light){'+ap(':root:not([data-theme="dark"])')+'}'+ap(':root[data-theme="light"]');
/* repaso exprés en modo oscuro: botones y fichas sin rellenar, en azul claro; correcto e incorrecto, más claros */
const xp=R=>[[' .xp-ini .xp-b:not(.on):not(.pri)','#a9cdf0'],[' .xp-nav .xp-b:not(.pri)','#a9cdf0'],[' .xp-tab:not(.on)','#a9cdf0'],[' .xp-tab.ok:not(.on)','#4ade80'],[' .xp-tab.mok:not(.on)','#4ade80'],[' .rp-o.ok .rp-oh>b','#10181f'],[' .rp-o.no .rp-oh>b','#10181f'],[' .xp-mk.y:not(.on)','#4ade80'],[' .xp-mk.n:not(.on)','#fca5a5'],[' .xp-tab.mko:not(.on)','#fca5a5']].map(x=>R+x[0]+'{color:'+x[1]+';border-color:'+x[1]+'}').join('');
st.textContent+='@media (prefers-color-scheme:dark){'+xp(':root:not([data-theme="light"])')+'}'+xp(':root[data-theme="dark"]');
document.head.appendChild(st);
})();
const NOM=['Datos','Fórmula','Sustituir','Resolver'];
/* Recuadro que une dato y sustitución: las cantidades de «Datos» que reaparecen en «Sustituir» se marcan en los dos pasos */
const CANT=/\d[\d.]*(?:,\d+)?[ \u00a0](?:kWh|Wh|kcal|cal|kJ|J|°C|°F|K|g|kg)(?![\wáéíóúñ\/²])/g;
const marca=p=>{const txt=h=>h.replace(/<[^>]+>/g,' '),en=h=>(txt(h).match(CANT)||[]).map(q=>q.replace('\u00a0',' ')),S=en(p[2]),Q=[...new Set(en(p[0]))].filter(q=>S.includes(q));
  if(!Q.length)return p;
  const re=new RegExp('(?<![\\d,.])(?:'+Q.map(q=>q.replace(/[.\/]/g,'\\$&').replace(' ','[ \\u00a0]')).join('|')+')(?![\\wáéíóúñ\\/²])','g'),
    pon=h=>h.split(/(<[^>]+>)/).map((s,i)=>i%2?s:s.replace(re,'<span class="dt">$&</span>')).join('');
  return[pon(p[0]),p[1],pon(p[2]),p[3]]};
/* Número y unidad de energía, temperatura o tanto por ciento, siempre en la misma línea (formulas.js, común, solo une N, kg, m, s…) */
const JU=/(\d) (?=(?:kW·h|kWh|kcal|cal|kJ|J|mm|L|°C|°F|K|%)(?![\wáéíóúñ]))/g,une=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(!JU.test(n.data)){JU.lastIndex=0;continue}JU.lastIndex=0;if(!n.parentElement.closest('svg,script,style,textarea,select'))n.data=n.data.replace(JU,'$1\u00a0')}};
/* la fórmula ya envuelta («= 16,5») se lleva también su unidad */
const UN1=/^[ \u00a0]((?:kW·h|kWh|kcal|cal|kJ|J|mm|L|°C|°F|K|%)(?![\wáéíóúñ]))/,unidadF=()=>document.querySelectorAll('.fq-f').forEach(f=>{const n=f.nextSibling;if(!n||n.nodeType!==3||f.closest('svg'))return;const m=UN1.exec(n.data);if(m&&/\d$/.test(f.textContent)){n.data=n.data.slice(m[0].length);f.append('\u00a0'+m[1])}});
let espU=false;new MutationObserver(()=>{if(espU)return;espU=true;queueMicrotask(()=>{espU=false;une();unidadF()})}).observe(document.body,{childList:true,subtree:true,characterData:true});
UDH.apartado('anim3d',(host,ses,o)=>{UDH.vars.activo=RECS.visor(host,o,()=>{const h=UDH.vars.hookPaso;if(h)h()})});
UDH.apartado('juego3d',(host,ses,o)=>{UDH.vars.activo=RECS.juego(host,o,()=>{const h=UDH.vars.hookPaso;if(h)h()})});
UDH.U6={
 /* índice de la portada: el bloque actual con sus copias; los demás, apagados */
 indice:(id,copias)=>'<ul class="bloqs w">'+B.filter(b=>!b[1].every(fuera)).map(b=>'<li class="'+(b[0]===id?'act':'off')+'"><span class="rn">'+b[2]+'</span><span>'+b[3]+(b[0]===id?'<ul>'+copias.filter(c=>!fuera(c[0])).map(c=>'<li>'+c[1]+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>',
 K,nb,
 en:h=>UDH.L.mag('energia',nb(h)),
 te:h=>UDH.L.mag('temperatura',nb(h)),
 fr:(a,b)=>UDH.P6.fr(a,b),
 /* Unidad que se cancela en un factor de conversión: «v u · num/(den u)», con las dos u tachadas */
 cv:(v,u,num,den)=>{const x='<span class="tch">'+u+'</span>';return v+'\u00a0'+x+' · '+UDH.P6.fr(num,den+'\u00a0'+x)},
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
 ejPag:(base,e)=>{const P=marca(e.pasos),L=[{q:'',pasos:(e.nom||NOM).map((n,j)=>n+': '+P[j]).concat('')}];
   return Object.assign({},base,{id:e.id,titulo:e.titulo,min:e.min,solo:1,ej:L,ejHasta:0,
     /* el ajuste de letra se repasa cuando formulas.js ya ha colocado las fórmulas: si no, la página resuelta puede quedar cortada */
     anim:()=>{setTimeout(()=>window.dispatchEvent(new Event('resize')),60)},rev:e.mas?['']:undefined,g:e.mas?e.g:[e.g.filter(x=>x!=='Resuelto.').join(' ')],nota:e.nota,
     cuerpo:(r,st)=>{const n=UDH.L.ES(L,0,r,st).n,foco=n>0&&n<5,ap=v=>v?' ap':'',
       card='<div class="ud-card ud-ej'+(foco?' p'+n:'')+(n>4?' fin':'')+'" data-ek="0">'+(e.nom||NOM).map((x,j)=>'<div class="ud-st'+(n>j?'':' ud-oc')+(foco&&n===j+1?' ya':ap(foco&&!(n===3&&j===0)))+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+x+': '+(j<3?P[j]:'<span class="res">'+P[j]+'</span>')+'</span></div>').join('')+'</div>';
       return'<p class="preg'+ap(foco&&n>1)+'">'+e.q+'</p>'+(e.fig?UDH.H.dos('flex-start','0 1 21rem')('<div class="'+ap(n===2||n===3).trim()+'">'+e.fig(n>3)+'</div>',card):'<div style="max-width:52rem">'+card+'</div>')+(e.mas?e.mas(r):'')}})},
 /* Cierre de una serie: qué piden, con qué fórmula y qué sale, sin volver a desarrollar */
 ejCierre:(base,id,titulo,filas,idea,g)=>Object.assign({},base,{id,titulo,min:1,solo:1,g:[g],
   nota:'Cierre de la serie: compara qué piden y qué fórmula se usa en cada ejercicio.',
   cuerpo:()=>'<div class="ud-fin">'+UDH.L.tb([['<th>Me piden</th>','<th>Fórmula</th>','<th>Resultado</th>']].concat(filas.map(f=>f.map(x=>'<td>'+x+'</td>'))))+'</div>'+
     '<p class="box" style="font-size:1.45rem">'+idea+'</p>'})
};
})();
