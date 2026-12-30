/* RP de inicio · banco FyQ UD6 «Calor y temperatura». Preguntas sacadas de plantillas.js.
   Formato del ítem: {ep, tp, q, o:[{h, p, c, w, ok}·3], pasos, chk}. chk = datos para la prueba independiente (no se muestra).
   Los epígrafes de APP.fuera no se registran. */
(function(root){
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const P6=root.UDH.P6,fuera=root.UDH.fuera,Z=P6.Z;
const strip=h=>P6.plano(h).replace(/\s+/g,' ').trim();
const O=(h,c,w)=>({h:String(h),p:strip(h),c:c,w:w});
/* ok = opción correcta, ds = dos distractores. null si las tres no son distintas. */
function mk(ep,tp,q,ok,ds,pasos,chk){
  const all=[ok].concat(ds);
  if(all.length!==3||new Set(all.map(x=>x.p)).size!==3)return null;
  return{ep:ep,tp:tp,q:q,o:shuf(all.map((x,i)=>({h:x.h,p:x.p,c:i?x.c:'ok',w:i?x.w:'',ok:!i}))),pasos:pasos,chk:chk};
}
const EPS_T=['1','2','2.1','2.2','3','3.1','4','4.1','4.2','5','5.1','5.2','5.3','6'];
const EPS=EPS_T.filter(e=>!fuera(e));
const ETQ={'1':'energía térmica','2':'temperatura','2.1':'termómetros','2.2':'escalas','3':'dilatación','3.1':'alargamiento','4':'calor y equilibrio',
  '4.1':'el calor no se tiene','4.2':'unidades de calor','5':'procesos','5.1':'conductores y aislantes','5.2':'convección','5.3':'radiación','6':'aislar'};
const GEN={},TCLS={};
const reg=(ep,tp,cls,f)=>{if(fuera(ep))return;(GEN[ep]=GEN[ep]||[]).push({tp:tp,f:f});TCLS[ep+'|'+tp]=cls};

/* ---------- de una plantilla: la correcta y dos de sus errores ---------- */
const texto=ex=>ex.q().match(/^<p class="exq">([\s\S]*?)<\/p>/)[1];
const todos=ex=>ex.pasos().map(s=>s.L).join('<br>');
function plantilla(ep,id,cls){reg(ep,id,cls,()=>{
  const ex=P6.gen[id](Math.random,{fuera:fuera}),pasos=todos(ex),chk=Object.assign({sol:ex.sol,u:ex.u||''},ex.dat);
  if(ex.kind==='opc'){const L=shuf(ex.opts.map((h,i)=>i).filter(i=>i!==ex.sol)).slice(0,2);
    return mk(ep,id,texto(ex),O(ex.opts[ex.sol]),L.map(i=>O(ex.opts[i],'err',ex.msgs[i]||ex.pasos()[0].L)),pasos,chk)}
  const val=v=>Z(v)+'\u00a0'+ex.u,E=shuf(ex.errs).slice(0,2);
  if(E.length<2)return null;
  return mk(ep,id,texto(ex),O(val(ex.sol)),E.map(e=>O(val(e.v),e.c||'err',e.m)),pasos,chk)})}
[['1','rap','rec'],['1','ett','rec'],['2','par','rec'],['2.1','ter','rec'],['2.2','ck','c1'],['2.2','kc','c1'],['2.2','imp','rec'],['3','quec','rec'],
 ['3.1','al1','c2'],['4','ced','rec'],['4','eq','c1'],['4','ent','rec'],['4.1','fra','rec'],['4.2','cj','c1'],['4.2','jc','c1'],
 ['5','pro','rec'],['5.1','tac','rec'],['6','dob','rec']].forEach(x=>plantilla(x[0],x[1],x[2]));

/* ---------- 5.2 y 5.3: sus plantillas no dan dos errores, van aquí ---------- */
reg('5.2','sube','rec',()=>mk('5.2','sube','¿Por qué sube el aire que está sobre un radiador?',O('Porque se dilata y es menos denso'),
  [O('Porque el calor siempre sube','calor','Lo que sube es el aire caliente, no el calor.'),O('Porque sus partículas se hacen más grandes','crece','Las partículas no crecen: se separan.')],
  'El aire se calienta, se dilata, es menos denso y sube.',{k:'sube'}));
reg('5.3','vacio','rec',()=>{const c=pick(['¿Cómo llega a la Tierra la energía del Sol?','¿Cómo atraviesa la energía el espacio vacío?']);
  return mk('5.3','vacio',c,O('Por radiación'),[O('Por conducción','cond','La conducción necesita un cuerpo en contacto.'),O('Por convección','conv','La convección necesita un fluido que se mueva.')],
  'En el vacío no hay partículas: la energía viaja por radiación.',{k:'vacio'})});

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
