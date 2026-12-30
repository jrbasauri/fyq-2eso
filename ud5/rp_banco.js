/* RP de inicio · banco FyQ UD5 «La energía». Preguntas sacadas de plantillas.js.
   Formato del ítem: {ep, tp, q, o:[{h, p, c, w, ok}·3], pasos, chk}. chk = datos para la prueba independiente (no se muestra).
   Los epígrafes de APP.fuera no se registran. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const P5=root.UDH.P5,fuera=root.UDH.fuera,Z=P5.Z,cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const strip=h=>P5.plano(h).replace(/\s+/g,' ').trim();
const O=(h,c,w)=>({h:String(h),p:strip(h),c:c,w:w});
/* ok = opción correcta, ds = dos distractores. null si las tres no son distintas. */
function mk(ep,tp,q,ok,ds,pasos,chk){
  const all=[ok].concat(ds);
  if(all.length!==3||new Set(all.map(x=>x.p)).size!==3)return null;
  return{ep:ep,tp:tp,q:q,o:shuf(all.map((x,i)=>({h:x.h,p:x.p,c:i?x.c:'ok',w:i?x.w:'',ok:!i}))),pasos:pasos,chk:chk};
}
const EPS_T=['1','1.1','1.2','2','2.1','2.2','2.3','3','3.1','3.2','4','4.1'];
const EPS=EPS_T.filter(e=>!fuera(e));
const ETQ={'1':'sistemas','1.1':'calor y trabajo','1.2':'unidades de energía','2':'transferir y transformar','2.1':'formas y cadenas','2.2':'conservación','2.3':'degradación',
  '3':'fuentes de energía','3.1':'centrales','3.2':'renovables: ventajas y costes','4':'efecto invernadero','4.1':'consumo responsable'};
const GEN={},TCLS={};
const reg=(ep,tp,cls,f)=>{if(fuera(ep))return;(GEN[ep]=GEN[ep]||[]).push({tp:tp,f:f});TCLS[ep+'|'+tp]=cls};

/* ---------- de una plantilla: la correcta y dos de sus errores ---------- */
/* solo el texto del enunciado: la figura repite los datos y no cabe junto a las tres opciones */
const texto=ex=>ex.q().match(/^<p class="exq">([\s\S]*?)<\/p>/)[1];
const todos=ex=>ex.pasos().map(s=>s.L).join('<br>');
/* las cadenas son largas: letra menor para que no se partan de más */
const opH=h=>h.indexOf('→')<0?h:'<span class="rp-lg">'+h+'</span>';
function plantilla(ep,id,cls){reg(ep,id,cls,()=>{
  const ex=P5.gen[id](Math.random),pasos=todos(ex),chk=Object.assign({sol:ex.sol,u:ex.u||''},ex.chk);
  let q=texto(ex);
  if(id==='cad_h'){const c=P5.CAD.find(x=>x[0]===ex.chk.s),f=c[1].concat('térmica').map((x,i)=>i===ex.chk.h?'?':x);
    q=c[0]+'. Completa el eslabón que falta: <b>'+f.slice(0,-1).join(' → ')+' + '+f[f.length-1]+'</b>'}
  if(ex.kind==='opc'){const L=shuf(ex.opts.map((h,i)=>i).filter(i=>i!==ex.sol)).slice(0,2);
    return mk(ep,id,q,O(opH(ex.opts[ex.sol])),L.map(i=>O(opH(ex.opts[i]),'err',ex.msgs[i]||ex.pasos()[0].L)),pasos,chk)}
  const val=v=>Z(v)+'\u00a0'+ex.u,E=shuf(ex.errs).slice(0,2);
  if(E.length<2)return null;
  return mk(ep,id,q,O(val(ex.sol)),E.map(e=>O(val(e.v),e.c||'err',e.m)),pasos,chk)})}
[['1','sis','rec'],['1','masa','c1'],['1.1','sent','rec'],['1.2','unid','rec'],['2','tt','rec'],['2.1','forma','rec'],['2.1','cad','c1'],['2.1','cad_h','rec'],
 ['2.2','bar_1','c1'],['2.2','bar_2','c2'],['2.2','bar_m','c2'],['2.3','bote','c2'],['2.3','util','c1'],['3.1','cen','c1'],['4.1','con','rec']].forEach(x=>plantilla(x[0],x[1],x[2]));

/* ---------- 3 · las plantillas tienen dos opciones: la pregunta se invierte con sus mismas listas ---------- */
reg('3','fuente','rec',()=>{const ok=pick(P5.FUE.filter(x=>!x[1])),ds=shuf(P5.FUE.filter(x=>x[1])).slice(0,2);
  return mk('3','fuente','¿Cuál de estas es una <b>fuente</b> de energía?',O(cap(ok[0])),ds.map(x=>O(cap(x[0]),'forma','Es una forma de energía, no un recurso.')),cap(ok[0])+' es un recurso natural: una fuente.',{k:'fue',x:ok[0]})});
reg('3','renov','rec',()=>{const k=rnd(0,1),ok=pick(P5.REN.filter(x=>x[1]===k)),ds=shuf(P5.REN.filter(x=>x[1]!==k)).slice(0,2);
  const why=v=>v?'Se repone de forma natural a un ritmo suficiente.':'Se consume mucho más deprisa de lo que se forma.';
  return mk('3','renov','¿Cuál de estas es una fuente <b>'+(k?'renovable':'no renovable')+'</b>?',O(cap(ok[0])),ds.map(x=>O(cap(x[0]),x[1]?'ren':'noren',why(x[1]))),cap(ok[0])+': '+why(k).toLowerCase(),{k:'ren',x:ok[0],v:k})});

/* ---------- 3.2 y 4 · de una fila de la plantilla ---------- */
const sinLetra=t=>t.replace(/^[a-f]\) /,'');
reg('3.2','ven','rec',()=>{let ex;do ex=P5.gen.ven(Math.random);while(!ex.chk.m);
  const w=pick(ex.rows),t=sinLetra(w.txt),ds=shuf(w.ops.map((h,i)=>i).filter(i=>i!==w.sol)).slice(0,2);
  return mk('3.2','ven','«'+t+'». ¿De qué fuente es este inconveniente?',O(w.ops[w.sol]),ds.map(i=>O(w.ops[i],'err','Piensa cómo se obtiene la energía en cada una.')),t+' → '+w.ops[w.sol]+'.',{k:'ven',x:t})});
reg('4','inv','rec',()=>{const ex=P5.gen.inv(Math.random),w=pick(ex.rows),ds=shuf(ex.rows.filter(x=>x!==w)).slice(0,2),op=x=>O('<span class="rp-lg">'+sinLetra(x.txt)+'</span>','err','Ese es el paso '+x.ops[x.sol]);
  return mk('4','inv','En el efecto invernadero, ¿qué ocurre en <b>'+w.ops[w.sol]+'</b> lugar?',op(w),ds.map(op),ex.rows.slice().sort((a,b)=>a.sol-b.sol).map(x=>x.ops[x.sol]+' '+sinLetra(x.txt)).join('<br>'),{k:'inv',x:sinLetra(w.txt),n:w.sol})});

/* en móvil, las tres opciones van una debajo de otra (en columnas se cortaban letra a letra) */
if(root.document&&root.document.head){const st=root.document.createElement('style');st.textContent='.rp-ov .rp-oh .tx{min-width:0}.rp-ov .rp-lg{display:inline-block;max-width:100%;font-size:.6em;line-height:1.3}@media (max-width:700px){.rp-ov .rp-lg{font-size:.8em}.rp-ov .rp-os{grid-template-columns:minmax(0,1fr)}.rp-ov .rp-oh{min-height:0}.rp-ov .rp-oh .tx{font-size:1.3em}.rp-ov .rp-q{font-size:1.6em}.rp-ov .rp-qs{font-size:1.25em}.rp-ov .rp-tb{font-size:.72em}.rp-ov .rp-tb th,.rp-ov .rp-tb td{padding:.2em .25em}}';root.document.head.appendChild(st)}

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
