/* RP de inicio · banco FyQ UD4 «Las fuerzas y sus efectos». Preguntas sacadas de plantillas.js.
   Formato del ítem: {ep, tp, q, o:[{h, p, c, w, ok}×3], pasos, chk}. chk = datos para la prueba independiente (no se muestra).
   Los epígrafes de APP.fuera no se registran. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const P4=root.UDH.P4,fuera=root.UDH.fuera,Z=P4.Z,cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const strip=h=>P4.plano(h).replace(/\s+/g,' ').trim();
const O=(h,c,w)=>({h:String(h),p:strip(h),c:c,w:w});
/* ok = opción correcta, ds = dos distractores. null si las tres no son distintas. */
function mk(ep,tp,q,ok,ds,pasos,chk){
  const all=[ok].concat(ds);
  if(all.length!==3||new Set(all.map(x=>x.p)).size!==3)return null;
  return{ep:ep,tp:tp,q:q,o:shuf(all.map((x,i)=>({h:x.h,p:x.p,c:i?x.c:'ok',w:i?x.w:'',ok:!i}))),pasos:pasos,chk:chk};
}
const EPS_T=['1.1','1.4.1','1.4.2','1.5.1','1.5.2','1.5.3','1.5.4','1.5.5','2','3','4.1','4.2.1','4.2.2'];
const EPS=EPS_T.filter(e=>!fuera(e));
const ETQ={'1.1':'tipos de fuerzas','1.4.1':'rígido, elástico, plástico','1.4.2':'ley de Hooke','1.5.1':'fuerza resultante','1.5.2':'primera ley','1.5.3':'segunda ley','1.5.4':'masa y peso','1.5.5':'seguridad vial',
  '2':'rozamiento','3':'equilibrio','4.1':'polea fija','4.2.1':'ley de la palanca','4.2.2':'grados de palanca'};
const GEN={},TCLS={};
const reg=(ep,tp,cls,f)=>{if(fuera(ep))return;(GEN[ep]=GEN[ep]||[]).push({tp:tp,f:f});TCLS[ep+'|'+tp]=cls};

/* ---------- de una plantilla: la correcta y dos de sus errores ---------- */
const creible=v=>v>=0&&v<=100000&&Math.abs(v*1000-Math.round(v*1000))<1e-6;
function plantilla(ep,id,cls){reg(ep,id,cls,()=>{
  const ex=P4.gen[id](Math.random),pasos=ex.pasos().map(s=>s.L).join('<br>'),q=ex.qh.replace('La gráfica muestra la fuerza y el alargamiento de un muelle. La recta','En la gráfica F-x de un muelle, la recta');
  const chk=Object.assign({sol:ex.sol,u:ex.u||''},ex.chk);
  if(ex.kind==='opc'){const L=shuf(ex.opts.map((h,i)=>i).filter(i=>i!==ex.sol)).slice(0,2);
    return mk(ep,id,q,O(ex.opts[ex.sol]),L.map(i=>O(ex.opts[i],ex.cods[i]||'err',ex.msgs[i])),pasos,chk)}
  const val=v=>Z(v)+'\u00a0'+ex.u,E=shuf(ex.errs.filter(e=>creible(e.v))).slice(0,2);
  if(E.length<2||!creible(ex.sol))return null;
  return mk(ep,id,q,O(val(ex.sol)),E.map(e=>O(val(e.v),e.c||'err',e.m)),pasos,chk)})}
[['1.4.2','hooke_p','c1'],['1.4.2','hooke_t','c1'],['1.4.2','hooke_k','c1'],['1.4.2','hooke_x','c1'],['1.4.2','hooke_F','c1'],['1.4.2','hooke_g','c1'],['1.4.2','hooke_L','c2'],
 ['1.5.1','res_s','rec'],['1.5.1','res','c1'],['1.5.3','din_F','c1'],['1.5.3','din_a','c1'],['1.5.3','din_m','c1'],['1.5.3','din_p','rec'],['1.5.3','din_2f','c2'],
 ['1.5.4','peso_P','c1'],['1.5.4','peso_m','c1'],['2','roz','rec'],['2','roz_v','rec'],['2','roz_a','c2'],['3','equil','c1'],['4.1','polea','c1'],
 ['4.2.1','pal_F','c1'],['4.2.1','pal_d','c1'],['4.2.1','pal_2','c2'],['4.2.1','pal_b','c2']].forEach(x=>plantilla(x[0],x[1],x[2]));

/* ---------- 1.1 · contacto o a distancia ---------- */
[['dist','D','¿Cuál de estas fuerzas actúa <b>a distancia</b>?','Los cuerpos se tocan: es de contacto.'],['cont','C','¿Cuál de estas fuerzas es <b>de contacto</b>?','Actúa sin que los cuerpos se toquen: es a distancia.']].forEach(t=>reg('1.1',t[0],'rec',()=>{
  const ok=pick(P4.TIP.filter(x=>x[1]===t[1])),ds=shuf(P4.TIP.filter(x=>x[1]!==t[1])).slice(0,2);
  return mk('1.1',t[0],t[2],O(cap(ok[0])),ds.map(x=>O(cap(x[0]),t[1]==='D'?'contacto':'distancia',t[3])),(t[1]==='D'?'A distancia':'De contacto')+': '+ok[0]+'.',{k:'tip',t:t[1]})}));

/* ---------- 1.4.1 · rígido, elástico, plástico ---------- */
const DW={R:'es rígido: no se aprecia que cambie de forma.',E:'es elástico: se deforma y recupera la forma al soltarlo.',P:'es plástico: se deforma y no recupera la forma.'};
[['R','rígido'],['E','elástico'],['P','plástico']].forEach(t=>reg('1.4.1',t[1],'rec',()=>{
  const ok=pick(P4.DEF.filter(x=>x[1]===t[0])),otros=shuf(['R','E','P'].filter(k=>k!==t[0])).map(k=>pick(P4.DEF.filter(x=>x[1]===k)));
  return mk('1.4.1',t[1],'¿Cuál de estos cuerpos se comporta como <b>'+t[1]+'</b>?',O(cap(ok[0])),otros.map(x=>O(cap(x[0]),x[1],'Ese '+DW[x[1]])),cap(ok[0])+': '+DW[t[0]],{k:'def',t:t[0]})}));

/* ---------- 4.2.2 · grados de palanca ---------- */
const GR=['De 1.er grado','De 2.º grado','De 3.er grado'],EN=['el punto de apoyo','la resistencia','la fuerza que hacemos'];
reg('4.2.2','grado','rec',()=>{const x=pick(P4.PT),g=x[1]-1;
  return mk('4.2.2','grado',x[0]+'. ¿De qué grado es esta palanca?',O(GR[g]),[0,1,2].filter(i=>i!==g).map(i=>O(GR[i],'G'+(i+1),'En ese grado, en medio está '+EN[i]+'. Aquí en medio está '+EN[g]+'.')),'En medio está '+EN[g]+': '+GR[g].slice(3)+'.',{k:'pt',g:x[1]})});
reg('4.2.2','cual','rec',()=>{const g=rnd(1,3),ok=pick(P4.PT.filter(x=>x[1]===g)),ds=[1,2,3].filter(i=>i!==g).map(i=>pick(P4.PT.filter(x=>x[1]===i)));
  return mk('4.2.2','cual','¿Cuál de estas es una palanca de <b>'+GR[g-1].slice(3)+'</b>?',O(ok[0]),ds.map(x=>O(x[0],'G'+x[1],'Esa es '+GR[x[1]-1].toLowerCase()+': en medio está '+EN[x[1]-1]+'.')),'En una palanca de '+GR[g-1].slice(3)+', en medio está '+EN[g-1]+'.',{k:'pt',g:g})});

/* ---------- 1.5.2 y 1.5.5 · afirmaciones de teoría; los distractores, escritos aquí ---------- */
function teo(ep,tp,ini,ok,d1,d2){const x=P4.TEO.find(t=>t[0].indexOf(ini)===0);if(!x)return;
  reg(ep,tp,'rec',()=>mk(ep,tp,'«'+x[0]+'» ¿Qué respuesta es correcta?',O(ok),[O(d1[0],d1[2],d1[1]),O(d2[0],d2[2],d2[1])],x[2],{k:'teo',v:x[1]}))}
teo('1.5.2','cero','Si la fuerza resultante es cero','Falso: también puede moverse en línea recta a velocidad constante',
  ['Verdadero: sin fuerza resultante no hay movimiento','La fuerza no hace falta para seguir moviéndose, sino para cambiar la velocidad.','M3'],['Falso: con resultante cero va cada vez más deprisa','Para ganar velocidad hace falta una resultante distinta de cero.','M1']);
teo('1.5.2','frenazo','En un frenazo','Falso: seguimos a la velocidad que llevábamos',
  ['Verdadero: la fuerza del frenazo nos empuja hacia delante','El frenazo frena el coche; nada nos empuja hacia delante.','M4'],['Verdadero: la inercia es una fuerza que aparece al frenar','La inercia no es una fuerza.','M2']);
teo('1.5.2','inercia','La inercia es una fuerza','Falso: es la tendencia a seguir como estaba',
  ['Verdadero: es la fuerza que mantiene el movimiento','Para mantener la velocidad no hace falta ninguna fuerza resultante.','M2'],['Falso: es la fuerza que detiene los cuerpos','La inercia no es ninguna fuerza. Lo que detiene suele ser el rozamiento.','M2']);
teo('1.5.5','cinturon','El cinturón hace','Verdadero: más tiempo de frenado, menos aceleración y menos fuerza',
  ['Falso: el cinturón frena el cuerpo antes y con más fuerza','El cinturón cede un poco y alarga el frenado.','M4'],['Falso: la fuerza solo depende de la masa de la persona','F = m × a: también depende de la aceleración.','M6']);
reg('1.5.5','porque','rec',()=>mk('1.5.5','porque','¿Para qué sirve el <b>cinturón de seguridad</b> en un choque?',O('Para frenarnos en más tiempo y con menos fuerza'),
  [O('Para anular la fuerza que nos lanza hacia delante','M4','No hay ninguna fuerza que nos lance: seguimos con la velocidad que llevábamos.'),O('Para que no tengamos inercia','M2','La inercia no se quita: depende de la masa.')],
  'Más tiempo de frenado, menos aceleración; y F = m × a, luego menos fuerza.',{k:'teo',v:1}));

/* en móvil, las tres opciones van una debajo de otra (en columnas se cortaban letra a letra) */
if(root.document&&root.document.head){const st=root.document.createElement('style');st.textContent='@media (max-width:700px){.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh{min-height:0}.rp-ov .rp-oh .tx{font-size:1.3em}.rp-ov .rp-q{font-size:1.6em}.rp-ov .rp-qs{font-size:1.25em}.rp-ov .rp-tb{font-size:.72em}.rp-ov .rp-tb th,.rp-ov .rp-tb td{padding:.2em .25em}}';root.document.head.appendChild(st)}

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
