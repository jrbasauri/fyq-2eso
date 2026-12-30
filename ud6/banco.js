/* UD6 · banco.js · Tipos de práctica (salen de plantillas.js). Simulacro de 9 ejercicios y 10 puntos en tres niveles. */
(function(){
'use strict';
/* copia del cuaderno que ayuda en cada tipo, según el epígrafe */
const CQ={'1':/^1\. /,'2':/^2\. /,'2.1':/^2\.1/,'2.2':/^2\.2/,'3':/^3\. /,'3.1':/^3\.1/,'4':/^4\. /,'4.1':/^4\.1/,'4.2':/^4\.2/,'5':/^5\.1/,'5.1':/^5\.1/,'5.2':/^5\.2/,'5.3':/^5\.3/,'6':/^6\. /};
UDH.P6.LISTA.forEach(T=>UDH.tipo({id:T.id,ep:T.ep,nom:T.nom,gen:r=>T.gen(r,{fuera:UDH.fuera}),cq:CQ[T.ep]||null,vis:[]}));
})();

/* ================= SIMULACRO: mismo esqueleto en los tres niveles; los números salen del código =================
   El nivel va en el código: «1» o «3» delante de un código de 6 o más caracteres; el resto = Tipo examen. */
(function(){
'use strict';
const XP=UDH.XP,P6=UDH.P6,Z=P6.Z,fuera=UDH.fuera;
const cl=x=>+(+x).toPrecision(12);
const sh=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L};
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const NIV=c=>{c=String(c||'');return c.length>=6&&c.charAt(0)==='1'?1:c.length>=6&&c.charAt(0)==='3'?3:2};
const NIVN=['','Con ayudas','Tipo examen','Reto'];
const AUTO=(n,t)=>' <br><b>Autoevaluación:</b> '+n+' = '+t+'; 0 = otra cosa.';
const self=(q,pts,expl)=>({k:'self',q,pts,expl});
/* un ejercicio de la práctica como apartado: número o desplegable; «ayuda» enseña la fórmula */
const ap=(ex,pts,ayuda)=>{if(ex.kind==='opc')return{k:'sel',q:ex.q(),pts,opts:ex.opts.map(P6.plano),sol:ex.sol,expl:ex.pasos()[0].L,tipo:ex.tipo};
  const f=ayuda?ex.pasos()[1].L:'';return{k:'num',q:ex.q()+(f?'<p class="muted">💡 '+f+'</p>':''),pts,ex,tipo:ex.tipo}};
/* n casos distintos del mismo tipo */
const varios=(r,gen,n)=>{const L=[],v=[];for(let k=0;k<200&&L.length<n;k++){const e=gen(r),c=e.q();if(v.indexOf(c)<0){v.push(c);L.push(e)}}return L};

/* Cada ejercicio: [título, apartados]. «a(ep, fabrica)» solo añade el apartado si el epígrafe está dado. */
XP.simNiv=NIV;
XP.simGen=code=>{
  const r=UDH.RNG(XP.hash(code)),niv=NIV(code),ay=niv===1,dif=niv===3,G=P6.gen,op={fuera},L=[],aps=[];let id=0,epArg='';
  const ej=(t,f,intro)=>{const B=[],a=(ep,fab)=>{if(!fuera(ep))[].concat(fab()).forEach(x=>B.push(x))};f(a);if(B.length)L.push({t,intro:intro||'',aps:B})};
  const g=(k,pts)=>ap(G[k](r,op),pts,ay);
  ej('Energía térmica y temperatura',a=>{
    a('1',()=>g('rap',.25));
    a('1',()=>[g('ett',.25),self('Justifica en el cuaderno tu respuesta del apartado anterior.',.25,'La energía térmica es la de todas las partículas: depende de la temperatura y de cuántas partículas hay.'+AUTO('0,25','usas las dos cosas, temperatura y cantidad de agua'))]);
    a('2',()=>g('par',.25))});
  ej('Escalas de temperatura',a=>{
    a('2.2',()=>[g('ck',.5),g('kc',.5),g('imp',.25),self('Justifica en el cuaderno tu respuesta del apartado anterior.',.25,'No hay nada por debajo de 0 K, que son −273 °C: las partículas ya no pueden moverse menos.'+AUTO('0,25','citas el cero absoluto, 0 K o −273 °C'))])});
  ej('Dilatación',a=>{
    a('3',()=>g('quec',.5));
    a('3',()=>self('¿Por qué un puente tiene juntas?',.5,'Al calentarse el tablero se dilata: sus partículas vibran más y se separan un poco. La junta le deja sitio para alargarse sin romperse ni deformarse.'+AUTO('0,5','dices que se alarga con el calor y que la junta le deja sitio; 0,25 = solo una de las dos ideas')))});
  ej('Cuánto se alarga',a=>{
    a('3.1',()=>g(ay?'al1':'al2',1));
    a('3.1',()=>g(dif?'alf':'enf',.5))});
  ej('Calor y equilibrio',a=>{
    a('4',()=>g(dif?'ent':'ced',.5));
    a('4.1',()=>{const F=pick(r,[['Abrígate, que entra el frío','El frío no entra: es tu cuerpo el que cede energía al aire, que está a menor temperatura.'],
        ['Esta sopa guarda mucho calor','La sopa no guarda calor: tiene energía térmica. El calor es la energía que pasa de un cuerpo a otro.'],
        ['La nevera mete frío en los alimentos','La nevera saca energía de los alimentos: pasa del cuerpo de mayor temperatura al de menor.']]);
      return self('Corrige en el cuaderno esta frase: «'+F[0]+'».',.5,F[1]+AUTO('0,5','la frase queda bien dicha, con la energía pasando de mayor a menor temperatura; 0,25 = la idea está a medias'))})});
  ej('Unidades de energía',a=>{
    a('4.2',()=>[g(dif?'jc':'cj',.75),g(dif?'agu':'kk',.75)])});
  ej('Cómo viaja la energía',a=>{
    a('5',()=>varios(r,x=>G.pro(x,op),4).map(e=>ap(e,.25,false)))},'¿Cuál es el proceso principal en cada caso?');
  ej('Aislar',a=>{
    a('6',()=>varios(r,x=>G[dif?'dob':'mas'](x,op),2).map(e=>ap(e,.25,false)))});
  const B=P6.ARG.filter(x=>!fuera(x[3]));
  if(B.length){const x=pick(r,B);epArg=x[3];
    ej('Argumentación',a=>{a(epArg,()=>self('¿Tiene razón? Justifícalo.',1,x[1]+' <br><b>Autoevaluación:</b> 0 = no valoras bien o no justificas; 1 = valoras bien, con la justificación incompleta; 2 = valoras bien y justificas con el modelo. (Equivale a 0, 0,5 y 1 punto.)'))},'Un compañero dice: «'+x[0]+'».')}
  L.forEach((e,i)=>{e.n=i+1;e.pts=cl(e.aps.reduce((s,a)=>s+a.pts,0));e.aps.forEach((a,k)=>{a.id='a'+(++id);a.lab=e.aps.length>1?'abcdefgh'.charAt(k)+') ':'';aps.push(a)})});
  const suma=l=>cl(l.reduce((s,a)=>s+a.pts,0));
  return{code,niv,ej:L,aps,max:suma(aps.filter(a=>a.k!=='self')),pself:suma(aps.filter(a=>a.k==='self'))}};
/* Corrección: número correcto sin unidad (o con otra) = −0,1; la nota se lleva a 10 sobre lo que se corrige aquí */
XP.simNota=(sim,resp)=>{let p=0,max=0;const det={};
  sim.aps.forEach(a=>{if(a.k==='self')return;const m=Math.round(a.pts*1000);max+=m;const raw=resp[a.id];let st,q=0;
    if(raw===undefined||raw===null||String(raw).trim()==='')st='vacio';
    else if(a.k==='sel'){st=String(raw)===String(a.sol)?'ok':'mal';if(st==='ok')q=m}
    else{st=XP.check(a.ex,String(raw)).st;if(st==='ok')q=m;else if(st==='casi')q=Math.max(0,m-100)}
    p+=q;det[a.id]={st,p:q/1000}});
  return{pts:p/1000,max:max/1000,nota:max?Math.round(p*100/max)/10:0,det}};
XP.simOk=a=>a.k==='sel'?String(a.sol):Z(a.ex.sol)+(a.ex.u?' '+a.ex.u:'');

/* ---- Niveles: pantalla de entrada, barra, resultado y tarjeta de inicio (sin tocar motor.js) ---- */
const KN=()=>XP.KS+'-niv';
const getN=()=>{try{const v=+localStorage.getItem(KN());return v>=1&&v<=3?v:0}catch(e){return 0}};
const setN=n=>{try{localStorage.setItem(KN(),String(n))}catch(e){}};
const NDES=['','Los mismos ejercicios, con pasos más cortos y la fórmula a la vista. Al final no hay nota: te dice si ya puedes pasar a Tipo examen.',
  'Como el examen: los mismos ejercicios y puntos. Nota orientativa.',
  'Más difícil que el examen, a propósito. Para cuando Tipo examen ya te sale bien.'];
const se=XP.simEntrada;XP.simEntrada=(cod,viejo)=>{se(cod,viejo);
  const lab=document.querySelector('#app label.exnum'),ini=document.getElementById('sim-ini');if(!lab||!ini)return;
  let n=cod&&NIV(XP.norm(cod))!==2?NIV(XP.norm(cod)):getN();
  const box=document.createElement('div');box.id='sim-niv';box.className='stack';
  box.innerHTML='<p><b>Elige el nivel</b></p><p class="presets">'+[1,2,3].map(i=>'<button type="button" class="btn" data-niv="'+i+'">'+i+': '+NIVN[i]+'</button>').join('')+'</p><p class="muted" id="sim-niv-d"></p>';
  lab.parentNode.insertBefore(box,lab);
  const pinta=()=>{box.querySelectorAll('[data-niv]').forEach(b=>{const on=+b.dataset.niv===n;b.className='btn'+(on?' pri':'');b.setAttribute('aria-pressed',on?'true':'false')});
    document.getElementById('sim-niv-d').textContent=n?NDES[n]:'Elige un nivel para empezar.';ini.disabled=!n};
  box.querySelectorAll('[data-niv]').forEach(b=>b.onclick=()=>{n=+b.dataset.niv;pinta()});pinta();
  ini.onclick=()=>{if(!n)return;const c0=XP.norm(document.getElementById('sim-cod').value);let c;
    if(!c0)c=(n===2?'':String(n))+XP.codigo();else if(NIV(c0)!==2)c=c0;else c=(n===2?'':String(n))+c0;
    setN(NIV(c));XP.simSave({c,i:Date.now(),f:null,k:null,r:{}});XP.sim(c)}};
/* El motor añade una línea «Fórmulas útiles» de otra unidad: aquí no sirve */
const sv=XP.simVista;XP.simVista=S=>{sv(S);
  document.querySelectorAll('#app p.muted').forEach(p=>{if(/^Fórmulas útiles/.test(p.textContent.trim()))p.remove()});
  const n=NIV(S.c),bar=document.querySelector('#app .simbar');
  if(bar){const sp=document.createElement('span');sp.className='muted';sp.innerHTML='Nivel <b>'+n+': '+NIVN[n]+'</b>';bar.appendChild(sp)}
  const sn=document.querySelector('#app p.simnota');if(!S.k||!sn||n!==1)return;
  const N=XP.simNota(XP.simGen(S.c),S.r),pc=N.max?Math.round(N.pts*100/N.max):0,lb=sn.previousElementSibling,ex=sn.nextElementSibling;
  if(lb)lb.textContent='Tu resultado: nivel 1, Con ayudas';
  sn.className='simnota simcual';sn.style.fontSize='1.35em';
  sn.textContent=pc>=80?'Dominas este nivel: ya puedes pasar a Tipo examen.':pc>=50?'Vas bien, pero todavía no: repite Con ayudas fijándote en tus fallos.':'Todavía no: practica por tipo lo que has fallado y vuelve a este nivel.';
  if(ex)ex.textContent='Has acertado '+pc+' % de los puntos que se corrigen aquí (para subir de nivel hace falta un 80 %). Lo del cuaderno lo corriges tú con las soluciones de abajo.'};
const sc=XP.simCard;XP.simCard=()=>{let h=sc();const S=XP.simLoad();if(!S)return h;const n=NIV(S.c);
  h=h.replace('(código <b>'+S.c+'</b>)','(código <b>'+S.c+'</b>, nivel '+n+', '+NIVN[n]+')');
  if(n===1&&S.k)h=h.replace(/<b>[^<]*\/ 10<\/b>/,'<b>terminado</b>');
  return h};
})();
