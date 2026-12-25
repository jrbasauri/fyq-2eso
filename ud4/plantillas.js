/* UD4 FyQ · plantillas.js · Generadores de ejercicios de «Las fuerzas y sus efectos» (sin interfaz).
   Cada plantilla: {id, ep, nom, niv (1-3), gen(r, op)}. gen devuelve un ejercicio en el formato del motor (kind num | opc | multi).
   r = función aleatoria 0-1 (UDH.RNG(semilla)); op = opciones para forzar datos o variante. chk = datos para la prueba independiente (no se muestra).
   En la app: window.UDH.P4. En node: module.exports. Figuras: ex.fig = descriptor {t, …}; se dibuja con UDH.F4[t](d) si existe.
   Reglas: · para multiplicar, coma decimal, fracciones apiladas, fórmula ya despejada, g = 9,8 m/s² siempre en el enunciado. */
(function(root){
'use strict';
/* ================= utilidades ================= */
const COL=(root.APP&&root.APP.colores)||{};
const cs=(k,h)=>'<strong'+(COL[k]?' style="color:'+COL[k]+'"':'')+'>'+h+'</strong>';
const f=h=>cs('fuerza',h),d=h=>cs('distancia',h),a=h=>cs('aceleracion',h),n0=h=>'<strong>'+h+'</strong>';
const fr=(x,y)=>'<span class="fr4" style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+x+'</span><span style="padding:0 .3em">'+y+'</span></span>';
const cl=x=>+(+x).toPrecision(12);
/* número en formato español */
const Z=x=>{x=cl(x);const ng=x<0,p=String(Math.abs(x)).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(ng?'−':'')+p.join(',')};
const NB=' ';
const u=(x,k)=>Z(x)+NB+k;
/* ¿tiene x como mucho k decimales? */
const lim=(x,k)=>Math.abs(x*Math.pow(10,k)-Math.round(x*Math.pow(10,k)))<1e-7;
const R=(r,i,j)=>i+Math.floor(r()*(j-i+1));
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const sh=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L};
const eq=(x,y)=>Math.abs(x-y)<=Math.max(Math.abs(y)*1e-9,1e-12);
const G=9.8,TG=' (g = 9,8'+NB+'m/s²)';
/* unidades admitidas: clave en minúsculas y sin espacios (así las normaliza el motor); el valor escrito se multiplica por el factor */
const UD={N:{n:1,newton:1,newtons:1},m:{m:1,metro:1,metros:1,cm:.01},cm:{cm:1,'centímetros':1,centimetros:1,m:100},
  k:{'n/m':1},a:{'m/s²':1,'m/s2':1,'m/s^2':1,'m/s/s':1,ms2:1,'ms²':1},kg:{kg:1,kilogramo:1,kilogramos:1,g:.001}};
const UN={N:'N',m:'m',cm:'cm',k:'N/m',a:'m/s²',kg:'kg'};
const PIDE={N:' Da el resultado en newtons, con su unidad.',m:' Da el resultado en metros, con su unidad.',cm:' Da el resultado en centímetros, con su unidad.',
  k:' Da el resultado en N/m, con su unidad.',a:' Da el resultado en m/s², con su unidad.',kg:' Da el resultado en kilogramos, con su unidad.'};
/* método fijo: datos → fórmula despejada → sustituir → resolver → resultado con unidad */
const ST=(da,fo,su,re,fi,por)=>[
 {t:'p',que:'Datos: '+da,por:'Antes de operar, miramos qué nos dan y qué nos piden.',L:'Datos: '+da},
 {t:'p',que:'Fórmula: '+fo,L:'Fórmula: '+fo},
 {t:'p',que:'Sustituimos: '+su,por:por,L:su},
 {t:'p',que:'Resolvemos: '+re,L:re},
 {t:'p',que:'Resultado con su unidad: '+fi,por:'Sin unidad, el resultado está incompleto: en el examen se resta 0,1.',L:fi}];
const FIG=o=>{try{return o&&root.UDH&&root.UDH.F4&&root.UDH.F4[o.t]?root.UDH.F4[o.t](o):''}catch(_){return''}};
const Q=o=>'<p class="exq">'+o.q+'</p>'+FIG(o.fig);
/* null si un error previsible da el resultado correcto: el generador lo descarta y prueba otros números */
const NUM=o=>{if(o.errs.some(e=>eq(e.v,o.sol)))return null;const L=[];o.errs.forEach(e=>{if(isFinite(e.v)&&!L.some(z=>eq(z.v,e.v)))L.push({v:cl(e.v),m:e.m,c:e.c})});
  return{kind:'num',tipo:o.id,ep:o.ep,sol:cl(o.sol),ud:UD[o.ud],u:UN[o.ud],errs:L,chk:o.chk,fig:o.fig||null,qh:o.q+PIDE[o.ud],q:()=>Q({q:o.q+PIDE[o.ud],fig:o.fig}),pasos:()=>o.pasos}};
/* opc: ops = [{h, ok, m (por qué está mal), c (código de idea errónea)}]; se barajan salvo fijo */
const OPC=(r,o)=>{const L=o.fijo?o.ops:sh(r,o.ops);if(new Set(L.map(x=>x.h)).size!==L.length)return null;const msgs={};L.forEach((x,i)=>{if(!x.ok)msgs[i]=x.m});
  return{kind:'opc',tipo:o.id,ep:o.ep,sol:L.findIndex(x=>x.ok),opts:L.map(x=>x.h),msgs,cods:L.map(x=>x.ok?'ok':x.c||''),why:o.why,chk:o.chk,fig:o.fig||null,qh:o.q,q:()=>Q(o),
    pasos:()=>(o.pasos||[o.why]).map(h=>({t:'p',que:h,L:h})).concat([{t:'p',que:'Resultado: '+L.find(x=>x.ok).h+'.',L:L.find(x=>x.ok).h}])}};
const E=(v,m,c)=>({v,m,c:c||''});
/* reintenta hasta que f(r) devuelva un ejercicio válido */
const T=(r,g)=>{for(let k=0;k<400;k++){const x=g();if(x)return x}throw new Error('plantilla sin solución')};
const L_={izq:'hacia la izquierda',der:'hacia la derecha'};

/* ================= 1.5 · Fuerza resultante ================= */
const COSA=[['una caja',1],['un armario',4],['un trineo',2],['un carro',3],['un sofá',4],['una barca varada en la arena',5]];
/* datos: fuerzas en una línea; + derecha, − izquierda */
const datRes=(r,op)=>{const c=pick(r,COSA),k=c[1]*10,n3=op&&op.n?op.n===3:r()<.5;let F;
  if(n3){F=[R(r,2,6)*k/2,R(r,1,5)*k/2,-R(r,1,7)*k/2];if(r()<.5)F=F.map(x=>-x)}
  else{F=[R(r,2,9)*k/2,-R(r,1,8)*k/2];if(r()<.5)F=[-F[1],-F[0]]}
  const s=F.reduce((x,y)=>x+y,0),A=F.map(Math.abs);if(!s||new Set(A).size<A.length)return null;return{c,F,s,A}};
const txF=F=>{const D=F.filter(x=>x>0),I=F.filter(x=>x<0).map(x=>-x),p=(L,k)=>L.map(x=>f(u(x,'N'))).join(' y ')+' '+L_[k];return p(D,'der')+(F.length>2?', y ':' y ')+p(I,'izq')};
const gRes=(r,op)=>T(r,()=>{const z=datRes(r,op);if(!z)return null;const S=Math.abs(z.s),sd=z.s>0?'der':'izq',sum=z.A.reduce((x,y)=>x+y,0),mx=Math.max(...z.A);
  const may=z.F.filter(x=>x*z.s>0).map(Math.abs),men=z.F.filter(x=>x*z.s<0).map(Math.abs);
  return NUM({id:'res',ep:'1.5.1',ud:'N',sol:S,q:'Sobre '+z.c[0]+' actúan estas fuerzas: '+txF(z.F)+'. ¿Cuánto vale la fuerza resultante?',fig:{t:'caja',F:z.F},chk:{k:'res',F:z.F},
    errs:[E(sum,'Has sumado todas las fuerzas. Las que van en sentidos opuestos se restan.','suma'),E(mx,'Esa es la fuerza mayor. Las otras también cuentan: hay que combinarlas todas.','gana la mayor')],
    pasos:ST(may.map(x=>f(u(x,'N'))).join(' y ')+' '+L_[sd]+'; '+men.map(x=>f(u(x,'N'))).join(' y ')+' '+L_[sd==='der'?'izq':'der'],'mismo sentido, se suman; sentidos opuestos, se restan',f('F')+' = '+may.map(x=>f(u(x,'N'))).join(' + ')+' − '+men.map(x=>f(u(x,'N'))).join(' − '),f('F = '+u(S,'N')),f(u(S,'N'))+' '+L_[sd],'Restamos a las del lado que suma más las del otro lado.')})});
const gResS=(r,op)=>T(r,()=>{const z=datRes(r,op||{n:2});if(!z)return null;const S=Math.abs(z.s),sd=z.s>0?'der':'izq',ot=sd==='der'?'izq':'der',sum=z.A.reduce((x,y)=>x+y,0),mx=Math.max(...z.A);
  return OPC(r,{id:'res_s',ep:'1.5.1',q:'Sobre '+z.c[0]+' actúan estas fuerzas: '+txF(z.F)+'. ¿Cuál es la fuerza resultante?',fig:{t:'caja',F:z.F},chk:{k:'res',F:z.F},
    ops:[{h:u(S,'N')+' '+L_[sd],ok:1},{h:u(sum,'N')+' '+L_[sd],m:'Has sumado todas. Las que van en sentidos opuestos se restan.',c:'suma'},{h:u(mx,'N')+' '+L_[sd],m:'No «gana» la mayor: la fuerza contraria sigue actuando y se resta.',c:'gana la mayor'},{h:u(S,'N')+' '+L_[ot],m:'El valor está bien, pero la resultante va hacia el lado que suma más.',c:'sentido'}],
    why:'Sentidos opuestos: se restan, y la resultante va hacia el lado que suma más.'})});

/* ================= 1.4 · Deformación y ley de Hooke ================= */
const DEF=[['una goma del pelo que estiras','E'],['un muelle de bolígrafo que aprietas','E'],['una esponja que aprietas','E'],['una pelota de tenis que aprietas','E'],['un trampolín cuando alguien salta en él','E'],['un globo hinchado que aprietas con la mano','E'],['la goma de un tirachinas que estiras','E'],
 ['una bola de plastilina que aplastas','P'],['arcilla húmeda que moldeas','P'],['masa de pan que aplastas','P'],['un chicle masticado que estiras','P'],['cera caliente que aprietas','P'],['mantequilla que aplastas con el cuchillo','P'],
 ['un adoquín que pisas','R'],['un ladrillo que sujetas','R'],['una canica que aprietas','R'],['una bola de billar que golpeas','R'],['un bloque de granito que empujas','R'],['una bola de bolos que levantas','R']];
const DN={R:'Rígido',E:'Elástico',P:'Plástico'};
const DW={R:'No se aprecia que cambie de forma: rígido.',E:'Se deforma y recupera la forma al soltar: elástico.',P:'Se deforma y no recupera la forma: plástico.'};
const gDef=(r,op)=>{const S=op&&op.sel||sh(r,['R','E','P'].map(k=>pick(r,DEF.filter(x=>x[1]===k))).concat([pick(r,DEF)])).filter((x,i,L)=>L.indexOf(x)===i);
  return{kind:'multi',tipo:'defor',ep:'1.4.1',labs:S.map((_,i)=>'abcd'[i]),chk:{k:'def',S},fig:null,qh:'¿Cómo se comporta cada cuerpo con esa fuerza?',q:()=>'<p class="exq">¿Cómo se comporta cada cuerpo con esa fuerza? Pregúntate qué pasa <b>al soltar</b>.</p>',
    rows:S.map((x,i)=>({txt:'abcd'[i]+') '+x[0].charAt(0).toUpperCase()+x[0].slice(1),ops:['Rígido','Elástico','Plástico'],sol:'REP'.indexOf(x[1]),why:DW[x[1]]})),
    pasos:()=>S.map((x,i)=>{const h='abcd'[i]+') '+x[0].charAt(0).toUpperCase()+x[0].slice(1)+'. '+DW[x[1]];return{t:'p',que:h,L:h}})}};
const TIP=[['empujar una puerta','C'],['tirar de una maleta','C'],['chutar un balón','C'],['el rozamiento del suelo con la suela','C'],['la tensión de un cable sobre una lámpara','C'],['golpear una pelota con la raqueta','C'],
 ['el peso de una manzana que cae','D'],['el peso de un libro apoyado en la mesa','D'],['un imán que atrae un clip sin tocarlo','D'],['la atracción entre la Tierra y la Luna','D'],['un globo frotado que atrae papelitos','D'],['el peso de un avión en vuelo','D']];
const gTip=r=>{const S=sh(r,sh(r,TIP.filter(x=>x[1]==='C')).slice(0,2).concat(sh(r,TIP.filter(x=>x[1]==='D')).slice(0,2))),W={C:'Los cuerpos se tocan: de contacto.',D:'Actúa aunque los cuerpos no se toquen: a distancia.'};
  const m=x=>x[0].charAt(0).toUpperCase()+x[0].slice(1);
  return{kind:'multi',tipo:'tipos',ep:'1.1',labs:['a','b','c','d'],chk:{k:'tip',S},fig:null,qh:'¿De contacto o a distancia?',q:()=>'<p class="exq">¿Cada fuerza es de contacto o a distancia?</p>',
    rows:S.map((x,i)=>({txt:'abcd'[i]+') '+m(x),ops:['De contacto','A distancia'],sol:x[1]==='C'?0:1,why:W[x[1]]})),pasos:()=>S.map((x,i)=>{const h='abcd'[i]+') '+m(x)+'. '+W[x[1]];return{t:'p',que:h,L:h}})}};
/* muelles: k en N/m y fuerzas con alargamientos de 1 a 30 cm */
const KS=[20,25,40,50,80,100,125,200,250,400,500];
const datH=r=>{const k=pick(r,KS),F=pick(r,[1,2,3,4,5,6,8,9,10,12,15,16,18,20,24,25,30]),x=F/k;return lim(x*100,1)&&x>=.01&&x<=.3?{k,F,x,c:cl(x*100)}:null};
const MU=['un muelle','el muelle de un dinamómetro','el muelle de un juguete','un muelle de laboratorio'];
const fxm=c=>d(u(c,'cm'))+' · '+fr('1'+NB+'m','100'+NB+'cm')+' = '+d(u(c/100,'m'));
const gHk=r=>T(r,()=>{const z=datH(r);if(!z)return null;
  return NUM({id:'hooke_k',ep:'1.4.2',ud:'k',sol:z.k,q:'Al colgar un peso de '+f(u(z.F,'N'))+', '+pick(r,MU)+' se alarga '+d(u(z.c,'cm'))+'. ¿Cuánto vale su constante elástica?',fig:{t:'muelle',x:z.c,F:z.F},chk:{k:'hk',F:z.F,c:z.c},
    errs:[E(z.F/z.c,'Has dejado el alargamiento en cm. Para obtener N/m hay que pasarlo a metros.','cm'),E(z.F*z.x,'Se divide: k = '+fr('F','x')+'.','op'),E(z.x/z.F,'Has dividido al revés: k = '+fr('F','x')+'.','inv')],
    pasos:ST(f('F = '+u(z.F,'N'))+'; '+d('x')+' = '+fxm(z.c),n0('k')+' = '+fr(f('F'),d('x')),n0('k')+' = '+fr(f(u(z.F,'N')),d(u(z.x,'m'))),n0('k = '+u(z.k,'N/m')),n0(u(z.k,'N/m')),'El alargamiento, siempre en metros.')})});
const gHx=r=>T(r,()=>{const z=datH(r);if(!z||!lim(z.x,3))return null;
  return NUM({id:'hooke_x',ep:'1.4.2',ud:'m',sol:z.x,q:'La constante elástica de '+pick(r,MU)+' es '+n0(u(z.k,'N/m'))+'. ¿Cuánto se alarga con una fuerza de '+f(u(z.F,'N'))+'?',chk:{k:'hx',F:z.F,K:z.k},
    errs:[E(z.F*z.k,'Se divide: x = '+fr('F','k')+'.','op'),E(z.k/z.F,'Has dividido al revés: x = '+fr('F','k')+'.','inv'),E(z.c,'El número es el de centímetros. Escribe la unidad cm o pásalo a metros.','cm')],
    pasos:ST(f('F = '+u(z.F,'N'))+'; '+n0('k = '+u(z.k,'N/m')),d('x')+' = '+fr(f('F'),n0('k')),d('x')+' = '+fr(f(u(z.F,'N')),n0(u(z.k,'N/m'))),d('x = '+u(z.x,'m')),d(u(z.x,'m'))+' ('+d(u(z.c,'cm'))+')','Con k en N/m, el alargamiento sale en metros.')})});
const gHF=r=>T(r,()=>{const z=datH(r);if(!z)return null;
  return NUM({id:'hooke_F',ep:'1.4.2',ud:'N',sol:z.F,q:'La constante elástica de '+pick(r,MU)+' es '+n0(u(z.k,'N/m'))+'. ¿Qué fuerza lo alarga '+d(u(z.c,'cm'))+'?',chk:{k:'hF',c:z.c,K:z.k},
    errs:[E(z.k*z.c,'No has pasado los cm a metros: sale 100 veces más.','cm'),E(z.k/z.x,'Se multiplica: F = k · x.','op'),E(z.k/z.c,'Se multiplica, y con el alargamiento en metros: F = k · x.','op')],
    pasos:ST(n0('k = '+u(z.k,'N/m'))+'; '+d('x')+' = '+fxm(z.c),f('F')+' = '+n0('k')+' · '+d('x'),f('F')+' = '+n0(u(z.k,'N/m'))+' · '+d(u(z.x,'m')),f('F = '+u(z.F,'N')),f(u(z.F,'N')),'El alargamiento, siempre en metros.')})});
const RZ=[[3,'el triple'],[1.5,'1,5 veces la fuerza'],[.5,'la mitad'],[.25,'la cuarta parte'],[2.5,'2,5 veces la fuerza'],[4,'cuatro veces la fuerza']];
const gHp=r=>T(r,()=>{const q=pick(r,RZ),F1=R(r,2,16),x1=R(r,2,16),F2=F1*q[0],x2=x1*q[0];if(!lim(F2,1)||!lim(x2,1)||x2>40||x2<.5||F1===x1)return null;
  return NUM({id:'hooke_p',ep:'1.4.2',ud:'cm',sol:x2,q:'Un muelle se alarga '+d(u(x1,'cm'))+' con una fuerza de '+f(u(F1,'N'))+'. ¿Cuánto se alarga con '+f(u(F2,'N'))+'?',chk:{k:'hp',F1,x1,F2},
    errs:[E(x1+(F2-F1),'Has sumado (o restado) lo mismo a la fuerza y al alargamiento. Son proporcionales: se multiplica por el mismo número.','M12'),E(x1/q[0],'Has hecho la proporción al revés: con más fuerza, más alargamiento.','inv')],
    pasos:ST(f('F₁ = '+u(F1,'N'))+' con '+d('x₁ = '+u(x1,'cm'))+'; '+f('F₂ = '+u(F2,'N')),'fuerza y alargamiento son directamente proporcionales: '+d('x₂')+' = '+d('x₁')+' · '+fr(f('F₂'),f('F₁')),d('x₂')+' = '+d(u(x1,'cm'))+' · '+fr(f(u(F2,'N')),f(u(F1,'N'))),d('x₂')+' = '+d(u(x1,'cm'))+' · '+Z(q[0])+' = '+d(u(x2,'cm')),d(u(x2,'cm')),'La fuerza es '+q[1]+(q[0]<=1||q[0]===3?' de la primera':'')+'; el alargamiento cambia igual.')})});
/* con longitudes: la trampa es usar la longitud en lugar del alargamiento */
const gHL=(r,op)=>T(r,()=>{const L0=pick(r,[8,10,12,14,15,16,18,20,25]),F1=R(r,2,8),e=pick(r,[.5,1,1.5,2,2.5,3]),x1=F1*e,q=pick(r,[1.5,2,2.5,3]),F2=F1*q,x2=x1*q;
  if(!lim(F2,1)||!lim(x1,1)||!lim(x2,1)||x2>30||x1<1||x1===L0)return null;const L1=L0+x1,L2=L0+x2;
  return NUM({id:'hooke_L',ep:'1.4.2',ud:'cm',sol:L2,q:'Un muelle mide '+d(u(L0,'cm'))+' sin carga y '+d(u(L1,'cm'))+' al colgarle '+f(u(F1,'N'))+'. ¿Cuánto <b>mide</b> con '+f(u(F2,'N'))+'?',fig:{t:'muelle',L0,x:x1,F:F1},chk:{k:'hL',L0,F1,L1,F2},
    errs:[E(L1*q,'Has multiplicado la longitud. Lo que es proporcional a la fuerza es el alargamiento.','M11'),E(x2,'Eso es el alargamiento. Falta sumarle la longitud sin carga.','M11'),E(L1+(F2-F1),'Has sumado los mismos números a fuerza y longitud. Fuerza y alargamiento son proporcionales.','M12'),E(L1+x2,'El nuevo alargamiento se suma a la longitud sin carga, no a la longitud con la primera fuerza.','M11')],
    pasos:ST(d('L₀ = '+u(L0,'cm'))+'; con '+f(u(F1,'N'))+', '+d('x₁')+' = '+d(u(L1,'cm'))+' − '+d(u(L0,'cm'))+' = '+d(u(x1,'cm')),d('x₂')+' = '+d('x₁')+' · '+fr(f('F₂'),f('F₁'))+' y después '+d('L')+' = '+d('L₀')+' + '+d('x₂'),d('x₂')+' = '+d(u(x1,'cm'))+' · '+fr(f(u(F2,'N')),f(u(F1,'N')))+' = '+d(u(x2,'cm'))+'; '+d('L')+' = '+d(u(L0,'cm'))+' + '+d(u(x2,'cm')),d('L = '+u(L2,'cm')),d(u(L2,'cm')),'Primero el alargamiento; al final, la longitud.')})});
/* tabla F-x con un hueco */
const TD='style="border:1px solid #94a3b8;padding:.25em .6em;text-align:center"';
const tabla=(A,B)=>'<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:.4em 0">'+[A,B].map(L=>'<tr>'+L.map((x,i)=>(i?'<td ':'<th ')+TD+'>'+x+(i?'</td>':'</th>')).join('')+'</tr>').join('')+'</table></div>';
const datTab=r=>T(r,()=>{const e=pick(r,[.5,1.5,2,2.5,3,4]),p=pick(r,[1,2,4,5]),Fs=[1,2,3,5].map(i=>i*p),xs=Fs.map(F=>cl(F*e));return xs[3]>30||Fs[3]>25||!xs.every(x=>lim(x,1))?null:{e,p,Fs,xs}});
const gHt=(r,op)=>T(r,()=>{const z=op&&op.dat||datTab(r),i=pick(r,[2,3]),pf=op&&op.pide?op.pide==='F':r()<.5,F=z.Fs[i],x=z.xs[i],F1=z.Fs[0],x1=z.xs[0];
  const tb=tabla([f('F (N)')].concat(z.Fs.map((v,k)=>pf&&k===i?'?':Z(v))),[d('x (cm)')].concat(z.xs.map((v,k)=>!pf&&k===i?'?':Z(v))));
  return NUM({id:'hooke_t',ep:'1.4.2',ud:pf?'N':'cm',sol:pf?F:x,q:'La tabla recoge la fuerza y el alargamiento de un muelle. ¿Qué valor falta?'+tb,chk:{k:'ht',F:z.Fs,x:z.xs,i,pf},
    errs:pf?[E(z.Fs[i-1]+(z.xs[i]-z.xs[i-1]),'Has sumado lo mismo en las dos filas. Mira por cuánto se multiplica.','M12'),E(x*z.e,'Has hecho la proporción al revés.','inv'),E(z.Fs[i-1]+(z.Fs[i-1]-z.Fs[i-2]),'Seguir la serie no basta: mira el alargamiento de esa columna.','serie')].filter(q=>!eq(q.v,F))
      :[E(z.xs[i-1]+(z.Fs[i]-z.Fs[i-1]),'Has sumado lo mismo en las dos filas. Mira por cuánto se multiplica.','M12'),E(F/z.e,'Has hecho la proporción al revés.','inv'),E(z.xs[i-1]+(z.xs[i-1]-z.xs[i-2]),'Seguir la serie no basta: mira la fuerza de esa columna.','serie')].filter(q=>!eq(q.v,x)),
    pasos:ST(f(u(F1,'N'))+' ↔ '+d(u(x1,'cm')),pf?f('F')+' = '+f('F₁')+' · '+fr(d('x'),d('x₁')):d('x')+' = '+d('x₁')+' · '+fr(f('F'),f('F₁')),pf?f('F')+' = '+f(u(F1,'N'))+' · '+fr(d(u(x,'cm')),d(u(x1,'cm'))):d('x')+' = '+d(u(x1,'cm'))+' · '+fr(f(u(F,'N')),f(u(F1,'N'))),pf?f('F = '+u(F,'N')):d('x = '+u(x,'cm')),pf?f(u(F,'N')):d(u(x,'cm')),'Son directamente proporcionales: las dos filas se multiplican por el mismo número.')})});
/* gráfica F-x: leer un punto y calcular k */
const gHg=r=>T(r,()=>{const k=pick(r,[20,25,50,75,100,150,200,250,300]),xm=pick(r,[4,5,6]),stp=pick(r,[1,2,4]),i=R(r,2,xm),c=i*stp,F=k*c/100,Fm=k*xm*stp/100;if(!lim(F,0)||Fm>20)return null;
  return NUM({id:'hooke_g',ep:'1.4.2',ud:'k',sol:k,q:'La gráfica muestra la fuerza y el alargamiento de un muelle. La recta pasa por el punto ('+d(u(c,'cm'))+', '+f(u(F,'N'))+'). ¿Cuánto vale la constante elástica?',fig:{t:'grafFx',k,xmax:xm*stp,paso:stp,px:c},chk:{k:'hk',F,c},
    errs:[E(F/c,'El eje horizontal está en cm. Pasa el alargamiento a metros antes de dividir.','cm'),E(c/100/F,'Has dividido al revés: k = '+fr('F','x')+'.','inv')],
    pasos:ST(f('F = '+u(F,'N'))+'; '+d('x')+' = '+fxm(c),n0('k')+' = '+fr(f('F'),d('x')),n0('k')+' = '+fr(f(u(F,'N')),d(u(c/100,'m'))),n0('k = '+u(k,'N/m')),n0(u(k,'N/m')),'Sirve cualquier punto de la recta, menos el origen.')})});

/* ================= 1.5 · Segunda ley ================= */
/* [cuerpo, masas en kg, aceleraciones] */
const MA=[['un carro de la compra',[12,15,20,25,30],[.4,.5,.8,1.2,1.5]],['un trineo',[20,30,40,50,60],[.5,.8,1.2,1.5]],['una bicicleta con su ciclista',[60,70,75,80],[.5,.8,1.2,1.5]],['una moto con su conductor',[200,220,240,250],[1.5,2.5,3,4]],['un coche',[900,1000,1200,1400],[1.5,2.5,3]],['una caja sobre hielo',[5,8,10,12],[.5,1.5,2.5,3]]];
const datN=r=>{const c=pick(r,MA),m=pick(r,c[1]),ac=pick(r,c[2]),F=cl(m*ac);return lim(F,0)?{c:c[0],m,a:ac,F}:null};
const gNF=r=>T(r,()=>{const z=datN(r);if(!z)return null;
  return NUM({id:'din_F',ep:'1.5.3',ud:'N',sol:z.F,q:'¿Qué fuerza resultante da a '+z.c+' de '+n0(u(z.m,'kg'))+' una aceleración de '+a(u(z.a,'m/s²'))+'?',chk:{k:'nF',m:z.m,a:z.a},
    errs:[E(z.m/z.a,'Se multiplica: F = m · a.','op'),E(z.a/z.m,'Se multiplica: F = m · a.','op'),E(z.m*G,'Eso es el peso. Aquí se pide la fuerza que da la aceleración del enunciado.','peso')],
    pasos:ST(n0('m = '+u(z.m,'kg'))+'; '+a('a = '+u(z.a,'m/s²')),f('F')+' = '+n0('m')+' · '+a('a'),f('F')+' = '+n0(u(z.m,'kg'))+' · '+a(u(z.a,'m/s²')),f('F = '+u(z.F,'N')),f(u(z.F,'N')),'Con la masa en kg y la aceleración en m/s², sale en newtons.')})});
const gNa=(r,op)=>T(r,()=>{const g=op&&op.g!==undefined?op.g:r()<.5;
  if(g){const c=pick(r,['un coche de juguete','una pelota','un dron pequeño','un patín de juguete','una locomotora de maqueta']),m=pick(r,[100,150,200,250,300,400,500,600,800]),ac=pick(r,[2.5,3,4,5,6,8,10,12]),F=cl(m*ac/1000);if(!lim(F,1))return null;
    return NUM({id:'din_a',ep:'1.5.3',ud:'a',sol:ac,q:'Sobre '+c+' de '+n0(u(m,'g'))+' actúa una fuerza resultante de '+f(u(F,'N'))+'. ¿Qué aceleración adquiere?',chk:{k:'na',m:m/1000,F},
      errs:[E(F/m,'La masa debe ir en kg, no en gramos.','g'),E(F*m/1000,'Se divide: a = '+fr('F','m')+'.','op'),E(m/1000/F,'Has dividido al revés: a = '+fr('F','m')+'.','inv'),E(F*m,'Se divide, y con la masa en kg: a = '+fr('F','m')+'.','op')],
      pasos:ST(f('F = '+u(F,'N'))+'; '+n0('m')+' = '+n0(u(m,'g'))+' · '+fr('1'+NB+'kg','1.000'+NB+'g')+' = '+n0(u(m/1000,'kg')),a('a')+' = '+fr(f('F'),n0('m')),a('a')+' = '+fr(f(u(F,'N')),n0(u(m/1000,'kg'))),a('a = '+u(ac,'m/s²')),a(u(ac,'m/s²')),'Primero, la masa a kilogramos.')})}
  const z=datN(r);if(!z)return null;
  return NUM({id:'din_a',ep:'1.5.3',ud:'a',sol:z.a,q:'Sobre '+z.c+' de '+n0(u(z.m,'kg'))+' actúa una fuerza resultante de '+f(u(z.F,'N'))+'. ¿Qué aceleración adquiere?',chk:{k:'na',m:z.m,F:z.F},
    errs:[E(z.F*z.m,'Se divide: a = '+fr('F','m')+'.','op'),E(z.m/z.F,'Has dividido al revés: a = '+fr('F','m')+'.','inv')],
    pasos:ST(f('F = '+u(z.F,'N'))+'; '+n0('m = '+u(z.m,'kg')),a('a')+' = '+fr(f('F'),n0('m')),a('a')+' = '+fr(f(u(z.F,'N')),n0(u(z.m,'kg'))),a('a = '+u(z.a,'m/s²')),a(u(z.a,'m/s²')),'Newtons entre kilogramos da m/s².')})});
const gNm=r=>T(r,()=>{const z=datN(r);if(!z)return null;
  return NUM({id:'din_m',ep:'1.5.3',ud:'kg',sol:z.m,q:'Con una fuerza resultante de '+f(u(z.F,'N'))+', '+z.c+' adquiere una aceleración de '+a(u(z.a,'m/s²'))+'. ¿Cuál es su masa?',chk:{k:'nm',F:z.F,a:z.a},
    errs:[E(z.F*z.a,'Se divide: m = '+fr('F','a')+'.','op'),E(z.a/z.F,'Has dividido al revés: m = '+fr('F','a')+'.','inv'),E(z.F/G,'9,8 m/s² es para el peso. Aquí la aceleración es la del enunciado.','peso')],
    pasos:ST(f('F = '+u(z.F,'N'))+'; '+a('a = '+u(z.a,'m/s²')),n0('m')+' = '+fr(f('F'),a('a')),n0('m')+' = '+fr(f(u(z.F,'N')),a(u(z.a,'m/s²'))),n0('m = '+u(z.m,'kg')),n0(u(z.m,'kg')),'Newtons entre m/s² da kilogramos.')})});
/* dos fuerzas y una masa: primero la resultante */
const gN2=(r,op)=>T(r,()=>{const m=pick(r,[8,10,20,25,30,40,50]),ac=pick(r,[.5,1,1.5,2.5,3,4]),Fr=cl(m*ac),F2=pick(r,[10,15,20,25,30,40,50]),F1=Fr+F2;if(!lim(Fr,0)||F1>400||Fr===F2)return null;const dr=r()<.5;
  return NUM({id:'din_2f',ep:'1.5.3',ud:'a',sol:ac,q:'Sobre '+pick(r,['una caja','un carro','un trineo'])+' de '+n0(u(m,'kg'))+' actúan '+f(u(F1,'N'))+' '+L_[dr?'der':'izq']+' y '+f(u(F2,'N'))+' '+L_[dr?'izq':'der']+'. ¿Qué aceleración adquiere?',fig:{t:'caja',F:dr?[F1,-F2]:[-F1,F2],m},chk:{k:'n2',m,F:[F1,-F2]},
    errs:[E((F1+F2)/m,'Has sumado las fuerzas. Son opuestas: se restan.','suma'),E(F1/m,'Has usado solo la fuerza mayor. En a = '+fr('F','m')+', F es la resultante.','gana la mayor'),E(Fr*m,'Se divide: a = '+fr('F','m')+'.','op')],
    pasos:ST(f('F₁ = '+u(F1,'N'))+'; '+f('F₂ = '+u(F2,'N'))+' en sentido opuesto; '+n0('m = '+u(m,'kg')),f('F')+' = '+f('F₁')+' − '+f('F₂')+' y después '+a('a')+' = '+fr(f('F'),n0('m')),f('F')+' = '+f(u(F1,'N'))+' − '+f(u(F2,'N'))+' = '+f(u(Fr,'N'))+'; '+a('a')+' = '+fr(f(u(Fr,'N')),n0(u(m,'kg'))),a('a = '+u(ac,'m/s²')),a(u(ac,'m/s²'))+' '+L_[dr?'der':'izq'],'F es siempre la resultante.')})});
/* misma fuerza, otra masa */
const gNp=r=>T(r,()=>{const q=pick(r,[[2,'el doble'],[3,'el triple'],[4,'cuatro veces mayor'],[.5,'la mitad']]),a2=pick(r,[.5,.8,1,1.2,1.5,2.5,3,4]),a1=cl(a2*q[0]);if(!lim(a1,2)||a1>12||a1===a2)return null;
  return OPC(r,{id:'din_p',ep:'1.5.3',q:'Con cierta fuerza, un carro adquiere '+a(u(a1,'m/s²'))+'. Con la <b>misma fuerza</b>, ¿qué aceleración adquiere otro carro cuya masa es '+q[1]+'?',chk:{k:'np',a1,q:q[0]},
    ops:[{h:u(a2,'m/s²'),ok:1},{h:u(cl(a1*q[0]),'m/s²'),m:'Es al revés: con más masa cuesta más cambiar el movimiento.',c:'M6'},{h:u(a1,'m/s²'),m:'La masa sí influye: a = '+fr('F','m')+'.',c:'M6'},{h:u(0,'m/s²'),m:'Si la resultante no es cero, siempre hay aceleración, aunque sea pequeña.',c:'M1'}],
    why:'Masa y aceleración son inversamente proporcionales: si la masa se multiplica por '+Z(q[0])+', la aceleración se divide entre '+Z(q[0])+'.'})});

/* ================= 1.5 · Peso ================= */
const PE=[['una mochila',[3,4,5,6,7,8]],['un tronco',[12,18,22,35]],['una bombona vacía',[12,13,14]],['una sandía',[4,5,6,7,8]],['un perro',[10,15,20,25]],['una bolsa de naranjas',[2,3,4,5]],['un saco de pienso',[15,20,25]],['una maleta',[12,15,18,20]],['un balón medicinal',[2,3,4,5]],['una mesa',[20,25,30,40]]];
const gPP=r=>T(r,()=>{const c=pick(r,PE),m=pick(r,c[1]),P=cl(m*G);
  return NUM({id:'peso_P',ep:'1.5.4',ud:'N',sol:P,q:'¿Cuánto pesa '+c[0]+' de '+n0(u(m,'kg'))+'?'+TG,chk:{k:'pP',m},
    errs:[E(m,'Eso es la masa. El peso es una fuerza: P = m · g, en newtons.','M9'),E(m/G,'Se multiplica: P = m · g.','op'),E(m*10,'Usa el valor de g que da el enunciado: 9,8 m/s².','g')],
    pasos:ST(n0('m = '+u(m,'kg'))+'; g = 9,8'+NB+'m/s²',f('P')+' = '+n0('m')+' · g',f('P')+' = '+n0(u(m,'kg'))+' · 9,8'+NB+'m/s²',f('P = '+u(P,'N')),f(u(P,'N')),'La Tierra atrae cada kilogramo con 9,8 N.')})});
const gPm=r=>T(r,()=>{const c=pick(r,PE),m=pick(r,c[1]),P=cl(m*G);
  return NUM({id:'peso_m',ep:'1.5.4',ud:'kg',sol:m,q:'Colgamos '+c[0]+' de un dinamómetro y marca '+f(u(P,'N'))+'. ¿Cuál es su masa?'+TG,chk:{k:'pm',P},
    errs:[E(P*G,'Se divide: m = '+fr('P','g')+'.','op'),E(P,'Eso es el peso, en newtons. La masa va en kilogramos.','M9'),E(P/10,'Usa el valor de g que da el enunciado: 9,8 m/s².','g')],
    pasos:ST(f('P = '+u(P,'N'))+'; g = 9,8'+NB+'m/s²',n0('m')+' = '+fr(f('P'),'g'),n0('m')+' = '+fr(f(u(P,'N')),'9,8'+NB+'m/s²'),n0('m = '+u(m,'kg')),n0(u(m,'kg')),'El dinamómetro mide fuerza; la masa se calcula.')})});

/* ================= 2 · Rozamiento ================= */
const EFE=['Frena','Sigue a velocidad constante','Acelera'];
const datRz=r=>{const c=pick(r,[['una caja',[20,25,30,35,40]],['un trineo',[15,20,30,45]],['un carro',[10,15,25,40]],['un mueble',[60,75,80,90]],['un carrito de la compra',[5,10,15,20]],['un armario',[70,80,100,120]]]);return{c:c[0],Fr:pick(r,c[1])}};
const gRz=(r,op)=>T(r,()=>{const z=datRz(r),k=op&&op.k!==undefined?op.k:R(r,0,2),F=k===1?z.Fr:k===0?cl(z.Fr*pick(r,[0,.4,.6,.8])):cl(z.Fr*pick(r,[1.2,1.4,2]));
  const why=['La resultante va en contra del movimiento: pierde velocidad.','La resultante es 0 N: mantiene su velocidad (MRU). Basta con igualar el rozamiento.','La resultante va a favor del movimiento: gana velocidad.'][k];
  return OPC(r,{id:'roz',ep:'2',fijo:1,q:'Empujas '+z.c+' que <b>ya se está moviendo</b>. El rozamiento es de '+f(u(z.Fr,'N'))+(F?' y tú empujas a favor del movimiento con '+f(u(F,'N')):' y dejas de empujar')+'. ¿Qué le pasa?',fig:{t:'caja',F:[F,-z.Fr].filter(x=>x),mov:1,n:F?['F','Fᵣ']:['Fᵣ']},chk:{k:'roz',F,Fr:z.Fr},
    ops:EFE.map((h,i)=>({h,ok:i===k,m:k===1?(i===0?'Con resultante cero no cambia la velocidad: no se para.':'Para acelerar, la fuerza tendría que ser mayor que el rozamiento. Aquí son iguales.'):(k===0?'Compara: el rozamiento es mayor que tu fuerza. ¿Hacia dónde va la resultante?':'Compara: tu fuerza es mayor que el rozamiento. ¿Hacia dónde va la resultante?'),c:k===1?(i?'M1':'M3'):'M1'})),
    pasos:[F?'Resultante: '+f(u(Math.max(F,z.Fr),'N'))+' − '+f(u(Math.min(F,z.Fr),'N'))+' = '+f(u(Math.abs(cl(F-z.Fr)),'N')):'Resultante: '+f(u(z.Fr,'N'))+', en contra del movimiento',why],why})});
const gRz0=r=>T(r,()=>{const z=datRz(r);
  return NUM({id:'roz_v',ep:'2',ud:'N',sol:z.Fr,q:'Empujas '+z.c+' en línea recta y <b>a velocidad constante</b>. El rozamiento es de '+f(u(z.Fr,'N'))+'. ¿Con qué fuerza empujas?',chk:{k:'rv',Fr:z.Fr},
    errs:[E(0,'Si no empujaras, el rozamiento frenaría el movimiento. A velocidad constante, tu fuerza lo compensa.','M1'),E(2*z.Fr,'Con más fuerza que el rozamiento aceleraría.','M1')],
    pasos:ST('velocidad constante; '+f('Fᵣ = '+u(z.Fr,'N')),'velocidad constante: resultante = 0'+NB+'N, luego '+f('F')+' = '+f('Fᵣ'),f('F')+' = '+f(u(z.Fr,'N')),f('F = '+u(z.Fr,'N')),f(u(z.Fr,'N')),'Basta con igualar el rozamiento; no hay que superarlo.')})});
const gRza=r=>T(r,()=>{const m=pick(r,[10,20,25,40,50]),ac=pick(r,[.5,1.5,2.5,3]),Fr=pick(r,[10,15,20,30,40]),S=cl(m*ac),F=S+Fr;if(!lim(S,0)||S===Fr)return null;
  return NUM({id:'roz_a',ep:'2',ud:'a',sol:ac,q:'Empujas '+pick(r,['una caja','un carro','un trineo'])+' de '+n0(u(m,'kg'))+' con '+f(u(F,'N'))+'. El rozamiento es de '+f(u(Fr,'N'))+'. ¿Qué aceleración adquiere?',fig:{t:'caja',F:[F,-Fr],m,n:['F','Fᵣ']},chk:{k:'n2',m,F:[F,-Fr]},
    errs:[E(F/m,'Falta restar el rozamiento: F es la resultante.','M8'),E((F+Fr)/m,'El rozamiento va en contra: se resta.','suma'),E(S*m,'Se divide: a = '+fr('F','m')+'.','op')],
    pasos:ST(f('F = '+u(F,'N'))+'; '+f('Fᵣ = '+u(Fr,'N'))+'; '+n0('m = '+u(m,'kg')),'resultante = '+f('F')+' − '+f('Fᵣ')+' y después '+a('a')+' = '+fr('resultante',n0('m')),'resultante = '+f(u(F,'N'))+' − '+f(u(Fr,'N'))+' = '+f(u(S,'N'))+'; '+a('a')+' = '+fr(f(u(S,'N')),n0(u(m,'kg'))),a('a = '+u(ac,'m/s²')),a(u(ac,'m/s²')),'Primero la resultante, después la aceleración.')})});

/* ================= 3 · Equilibrio ================= */
const EQ=[['Una lámpara','cuelga quieta de un cable','la tensión del cable',[1,1.5,2,2.5,3,4,6],'colgado'],['Una maceta','cuelga quieta de una cuerda','la tensión de la cuerda',[2,3.5,4,5,6],'colgado'],['Un cuadro','cuelga quieto de un hilo','la tensión del hilo',[1.5,2,3],'colgado'],
 ['Un libro','está quieto sobre una mesa','la fuerza que hace la mesa',[.5,1,1.5,2,2.5],'mesa'],['Una caja','está quieta en el suelo','la fuerza que hace el suelo',[5,8,10,12,15,20],'mesa'],
 ['Una grúa sube un bloque; el bloque','sube a velocidad constante','la fuerza del cable',[200,250,300,400,500],'grua'],['Un ascensor de carga','sube a velocidad constante','la fuerza del cable',[350,400,600,700,800],'grua']];
const gEq=(r,op)=>T(r,()=>{const c=pick(r,op&&op.t?EQ.filter(x=>x[4]===op.t):EQ),m=pick(r,c[3]),P=cl(m*G),mv=c[4]==='grua';
  return NUM({id:'equil',ep:'3',ud:'N',sol:P,q:c[0]+' de '+n0(u(m,'kg'))+' '+c[1]+'. ¿Cuánto vale '+c[2]+'?'+TG,fig:{t:c[4]==='mesa'?'mesa':'colgado',m,mov:mv?1:0},chk:{k:'pP',m},
    errs:[E(m,'Esos son los kilogramos. La fuerza se mide en newtons: calcula antes el peso.','M9'),E(0,mv?'Resultante cero no quiere decir que no haya fuerzas: se compensan.':'Que esté quieto no quiere decir que no haya fuerzas: se compensan.','M7'),E(2*P,'Es igual al peso: si fuera mayor, '+(mv?'subiría cada vez más deprisa.':'el cuerpo se movería hacia arriba.'),'M1'),E(m/G,'El peso se calcula multiplicando: P = m · g.','op')],
    pasos:ST(n0('m = '+u(m,'kg'))+'; g = 9,8'+NB+'m/s²; '+(mv?'velocidad constante':'en reposo'),f('P')+' = '+n0('m')+' · g; en equilibrio, '+f('F')+' = '+f('P'),f('P')+' = '+n0(u(m,'kg'))+' · 9,8'+NB+'m/s² = '+f(u(P,'N')),f('F = P = '+u(P,'N')),f(u(P,'N'))+' hacia arriba',mv?'A velocidad constante, la resultante también es cero.':'Las dos fuerzas son iguales y opuestas.')})});

/* ================= 4.2 · Palanca ================= */
const PF=(F2,d2,d1,ex)=>ST(ex.da,ex.fo||f('F₁')+' = '+fr(f('F₂')+' · '+d('d₂'),d('d₁')),(ex.pre||'')+f('F₁')+' = '+fr(f(u(F2,'N'))+' · '+d(u(d2,'cm')),d(u(d1,'cm'))),f('F₁')+' = '+fr(Z(F2*d2),Z(d1))+' = '+f(u(F2*d2/d1,'N')),f(u(F2*d2/d1,'N')),'Los dos brazos, desde el punto de apoyo y en la misma unidad.');
const gL1=r=>T(r,()=>{const F2=pick(r,[60,90,120,150,200,240,300,400,500,600]),d2=pick(r,[10,20,25,30,40,50]),d1=pick(r,[50,60,75,80,90,100,120,150,200]),F1=F2*d2/d1;if(d1<=d2||!lim(F1,0))return null;const inv=F2*d1/d2;
  return NUM({id:'pal_F',ep:'4.2.1',ud:'N',sol:F1,q:'Una piedra hace una fuerza de '+f(u(F2,'N'))+' a '+d(u(d2,'cm'))+' del punto de apoyo de una barra. ¿Con qué fuerza hay que empujar al otro lado, a '+d(u(d1,'cm'))+' del apoyo, para equilibrarla?',fig:{t:'palanca',g:1,F2,d2,d1},chk:{k:'pal',F2,d2,d1},
    errs:[E(inv,'Has puesto los brazos al revés. Con el brazo más largo hace falta menos fuerza.','inv'),E(F2,'Las distancias también cuentan, no solo las fuerzas.','M13'),E(F2+d2-d1,'No se suman ni se restan distancias y fuerzas: se multiplican.','M13'),E(F2*d2/(d1+d2),'El brazo se mide desde el punto de apoyo, no de una fuerza a la otra.','brazo')],
    pasos:PF(F2,d2,d1,{da:f('F₂ = '+u(F2,'N'))+'; '+d('d₂ = '+u(d2,'cm'))+'; '+d('d₁ = '+u(d1,'cm'))})})});
const gLd=r=>T(r,()=>{const F2=pick(r,[20,30,40,60,80,90,100,120]),d2=pick(r,[10,15,20,25,30,40,50,60]),F1=pick(r,[10,15,20,30,40,50,60,80]),d1=F2*d2/F1;if(F1===F2||d1>150||d1<5||!lim(d1,0)||d1===d2)return null;
  return NUM({id:'pal_d',ep:'4.2.1',ud:'cm',sol:d1,q:'En un balancín, una caja que pesa '+f(u(F2,'N'))+' está a '+d(u(d2,'cm'))+' del apoyo. ¿A qué distancia del apoyo, al otro lado, equilibra otra caja que pesa '+f(u(F1,'N'))+'?',fig:{t:'balancin',F2,d2,F1,d1:null},chk:{k:'pald',F2,d2,F1},
    errs:[E(d2,'Con pesos distintos, las distancias también son distintas.','M13'),E(d2+(F2-F1),'No se suma lo que falta de peso: los productos fuerza · distancia deben ser iguales.','M13'),E(F1*d2/F2,'Es al revés: la que pesa menos va más lejos del apoyo.','inv')],
    pasos:ST(f('F₂ = '+u(F2,'N'))+'; '+d('d₂ = '+u(d2,'cm'))+'; '+f('F₁ = '+u(F1,'N')),d('d₁')+' = '+fr(f('F₂')+' · '+d('d₂'),f('F₁')),d('d₁')+' = '+fr(f(u(F2,'N'))+' · '+d(u(d2,'cm')),f(u(F1,'N'))),d('d₁')+' = '+fr(Z(F2*d2),Z(F1))+' = '+d(u(d1,'cm')),d(u(d1,'cm')),'Los productos fuerza · distancia son iguales a los dos lados.')})});
/* 2.º grado con masa y tramos: la trampa es medir el brazo desde la carga */
const gL2=(r,op)=>T(r,()=>{const c=pick(r,[['Una carretilla lleva','de tierra','del eje de la rueda a la carga','de la carga a los mangos'],['Con una barra apoyada en un extremo levantamos un saco de','','del apoyo al saco','del saco a la mano']]),m=pick(r,[10,20,25,30,40,50,60]),d2=pick(r,[30,40,50,60]),t=pick(r,[50,60,70,80,90,100,110,120,150]),d1=d2+t,F2=cl(m*G),F1=F2*d2/d1;if(!lim(F1,1)||t===d2)return null;
  return NUM({id:'pal_2',ep:'4.2.1',ud:'N',sol:F1,q:c[0]+' '+n0(u(m,'kg'))+(c[1]?' '+c[1]:'')+'. Hay '+d(u(d2,'cm'))+' '+c[2]+' y '+d(u(t,'cm'))+' '+c[3]+'. ¿Qué fuerza hacia arriba equilibra la carga?'+TG,fig:{t:'palanca',g:2,m,d2,tr:t},chk:{k:'pal2',m,d2,t},
    errs:[E(F2*d2/t,'El brazo de la fuerza se mide desde el apoyo, no desde la carga: hay que sumar los dos tramos.','brazo'),E(m*d2/d1,'Has usado los kilogramos como si fueran newtons. Calcula antes el peso.','M9'),E(F2,'Eso es el peso. La palanca permite hacer menos fuerza.','M13'),E(F2*d1/d2,'Has puesto los brazos al revés.','inv')],
    pasos:PF(F2,d2,d1,{da:n0('m = '+u(m,'kg'))+'; g = 9,8'+NB+'m/s²; '+d('d₂ = '+u(d2,'cm'))+'; '+d('d₁')+' = '+d(u(d2,'cm'))+' + '+d(u(t,'cm'))+' = '+d(u(d1,'cm')),fo:f('F₂')+' = '+n0('m')+' · g y después '+f('F₁')+' = '+fr(f('F₂')+' · '+d('d₂'),d('d₁')),pre:f('F₂')+' = '+n0(u(m,'kg'))+' · 9,8'+NB+'m/s² = '+f(u(F2,'N'))+'; '})})});
/* 1.er grado con barra de longitud total: la trampa es tomar la barra entera como brazo */
const gLb=r=>T(r,()=>{const m=pick(r,[20,50,75,100,150]),B=pick(r,[120,150,160,180,200]),d2=pick(r,[20,25,30,40,50,60]),d1=B-d2,F2=cl(m*G),F1=F2*d2/d1;if(d1<=d2||!lim(F1,1)||F1>600)return null;
  return NUM({id:'pal_b',ep:'4.2.1',ud:'N',sol:F1,q:'Con una barra de '+d(u(B,'cm'))+' queremos mover una roca de '+n0(u(m,'kg'))+'. El punto de apoyo está a '+d(u(d2,'cm'))+' de la roca. ¿Qué fuerza hay que hacer en el otro extremo para equilibrarla?'+TG,fig:{t:'palanca',g:1,m,d2,total:B},chk:{k:'palb',m,d2,B},
    errs:[E(F2*d2/B,'Has usado la barra entera. El brazo va del apoyo al extremo: hay que restar.','brazo'),E(m*d2/d1,'Has usado los kilogramos como si fueran newtons. Calcula antes el peso.','M9'),E(F2*d1/d2,'Has puesto los brazos al revés.','inv'),E(F2,'Eso es el peso de la roca. La palanca permite hacer menos fuerza.','M13')],
    pasos:PF(F2,d2,d1,{da:n0('m = '+u(m,'kg'))+'; g = 9,8'+NB+'m/s²; '+d('d₂ = '+u(d2,'cm'))+'; '+d('d₁')+' = '+d(u(B,'cm'))+' − '+d(u(d2,'cm'))+' = '+d(u(d1,'cm')),fo:f('F₂')+' = '+n0('m')+' · g y después '+f('F₁')+' = '+fr(f('F₂')+' · '+d('d₂'),d('d₁')),pre:f('F₂')+' = '+n0(u(m,'kg'))+' · 9,8'+NB+'m/s² = '+f(u(F2,'N'))+'; '})})});
const PT=[['Balancín',1],['Tijeras',1],['Alicates',1],['Tenazas',1],['Barra para mover una roca, con el apoyo en medio',1],['Balanza de dos platos',1],
 ['Carretilla',2],['Cascanueces',2],['Exprimidor de limones de dos brazos',2],['Barra apoyada en un extremo, con el saco en medio',2],['Pinzas de depilar',3],['Pinzas de hielo',3],['Caña de pescar',3],['Antebrazo que levanta una pesa (bíceps)',3]];
const PW={1:'En medio está el punto de apoyo: 1.er grado.',2:'En medio está la resistencia: 2.º grado.',3:'En medio está la fuerza que hacemos: 3.er grado.'};
const gPT=r=>{const S=sh(r,[1,2,3].map(k=>pick(r,PT.filter(x=>x[1]===k))).concat([pick(r,PT)])).filter((x,i,L)=>L.indexOf(x)===i);
  return{kind:'multi',tipo:'pal_t',ep:'4.2.2',labs:S.map((_,i)=>'abcd'[i]),chk:{k:'pt',S},fig:null,qh:'¿De qué grado es cada palanca?',q:()=>'<p class="exq">¿De qué grado es cada palanca? Mira <b>qué está en medio</b>: el apoyo, la resistencia o la fuerza.</p>',
    rows:S.map((x,i)=>({txt:'abcd'[i]+') '+x[0],ops:['1.er grado','2.º grado','3.er grado'],sol:x[1]-1,why:PW[x[1]]})),pasos:()=>S.map((x,i)=>{const h='abcd'[i]+') '+x[0]+'. '+PW[x[1]];return{t:'p',que:h,L:h}})}};
/* ================= 4.1 · Polea fija ================= */
const gPo=r=>T(r,()=>{const c=pick(r,[['un cubo de agua',[8,9,10,11,12]],['un saco',[15,18,20,25,30]],['una caja de herramientas',[6,7,8,10]],['una bandera grande',[2,3,4]],['un cubo de cemento',[14,16,18,20]]]),m=pick(r,c[1]),P=cl(m*G);
  return NUM({id:'polea',ep:'4.1',ud:'N',sol:P,q:'Con una polea fija subimos '+c[0]+' de '+n0(u(m,'kg'))+' a velocidad constante. ¿Con qué fuerza tiramos de la cuerda?'+TG+' No se cuenta el rozamiento.',fig:{t:'polea',m},chk:{k:'pP',m},
    errs:[E(P/2,'La polea fija no reduce la fuerza: solo cambia su dirección.','M14'),E(m,'Esos son los kilogramos. Calcula el peso, en newtons.','M9'),E(2*P,'A velocidad constante basta con igualar el peso.','M1')],
    pasos:ST(n0('m = '+u(m,'kg'))+'; g = 9,8'+NB+'m/s²',f('P')+' = '+n0('m')+' · g; en la polea fija, '+f('F')+' = '+f('P'),f('P')+' = '+n0(u(m,'kg'))+' · 9,8'+NB+'m/s²',f('F = P = '+u(P,'N')),f(u(P,'N')),'La ventaja es la comodidad: tirar hacia abajo.')})});

/* ================= Teoría V/F: [afirmación, verdadera, razón, epígrafe, idea] ================= */
const TEO=[
 ['Una fuerza puede deformar un cuerpo y, a la vez, cambiar su movimiento.',1,'La raqueta deforma la pelota y además la lanza.','1',''],
 ['Un balón en el aire lleva la fuerza de la patada.',0,'La fuerza acaba cuando el pie deja de tocarlo. Lo que conserva es velocidad.','1','M2'],
 ['El peso de un libro apoyado en la mesa es una fuerza de contacto.',0,'El peso actúa sin necesidad de contacto: es a distancia, aunque el libro toque la mesa.','1.1','M10'],
 ['En el Sistema Internacional, la fuerza se mide en newtons.',1,'Su símbolo es N.','1.2',''],
 ['«Horizontal» es el sentido de una fuerza.',0,'Horizontal es la dirección. El sentido es hacia la derecha o hacia la izquierda.','1.3',''],
 ['Un cuerpo plástico es el que recupera su forma al soltarlo.',0,'Ese es el elástico. El plástico se queda deformado.','1.4.1',''],
 ['En un muelle, el alargamiento es directamente proporcional a la fuerza.',1,'Es la ley de Hooke, si no se supera el límite elástico.','1.4.2',''],
 ['Si un muelle mide 10 cm sin carga y 12 cm con 4 N, con 8 N mide 24 cm.',0,'Se dobla el alargamiento, no la longitud: 2 cm pasan a 4 cm y mide 14 cm.','1.4.2','M11'],
 ['El dinamómetro mide la masa de los cuerpos.',0,'Mide fuerzas, en newtons. La masa se obtiene con la balanza.','1.4.2','M9'],
 ['Si la fuerza resultante es cero, el cuerpo tiene que estar parado.',0,'También puede moverse en línea recta a velocidad constante.','1.5.2','M3'],
 ['Con la misma fuerza, un cuerpo de más masa adquiere menos aceleración.',1,'a = '+fr('F','m')+': con más masa, menos aceleración.','1.5.3','M6'],
 ['En un frenazo, una fuerza nos lanza hacia delante.',0,'Nada nos empuja: el coche frena y nosotros seguimos a la velocidad que llevábamos.','1.5.2','M4'],
 ['El cinturón hace que el cuerpo tarde más tiempo en frenar, y por eso recibe menos fuerza.',1,'Más tiempo, menos aceleración; y F = m · a, luego menos fuerza.','1.5.5','M4'],
 ['Un astronauta tiene en la Luna la misma masa que en la Tierra.',1,'La masa no cambia. Lo que disminuye es el peso.','1.5.4','M9'],
 ['La inercia es una fuerza que mantiene el movimiento.',0,'No es una fuerza: es la tendencia a seguir como estaba.','1.5.2','M2'],
 ['Para mantener una caja a velocidad constante hay que empujar con más fuerza que el rozamiento.',0,'Basta con igualarlo. Con más fuerza, la caja aceleraría.','2','M1'],
 ['El rozamiento es mayor cuantas más imperfecciones tienen las superficies.',1,'Las irregularidades se enganchan más.','2',''],
 ['Sin rozamiento caminaríamos mejor.',0,'El pie resbalaría hacia atrás, como en el hielo: el rozamiento nos permite avanzar.','2','M8'],
 ['Sobre un libro quieto en una mesa no actúa ninguna fuerza.',0,'Actúan el peso y la fuerza de la mesa, iguales y opuestas.','3','M7'],
 ['Un cuerpo en equilibrio puede estar moviéndose.',1,'Sí, en línea recta y a velocidad constante: la resultante es cero.','3','M3'],
 ['Una grúa que sube un bloque a velocidad constante hace una fuerza igual al peso.',1,'Velocidad constante: resultante cero.','3','M1'],
 ['Una polea fija reduce la fuerza que hay que hacer.',0,'No la reduce: cambia su dirección y resulta más cómodo.','4.1','M14'],
 ['En cualquier palanca, el punto de apoyo está en el centro.',0,'Solo en las de 1.er grado. En las de 2.º y 3.º está en un extremo.','4.2.2','M14'],
 ['En una palanca de 2.º grado se hace menos fuerza que la resistencia.',1,'El brazo de la fuerza es siempre el mayor.','4.2.2',''],
 ['Los brazos de una palanca se miden desde el punto de apoyo.',1,'Siempre desde el fulcro, nunca de una fuerza a la otra.','4.2.1','']];
/* bloque que explica cada epígrafe (enlace «Ver la copia») */
const BL=e=>/^4/.test(e)?5:/^[23]/.test(e)?4:/^1\.4/.test(e)?2:/^1\.5\.[2-5]/.test(e)?3:1;
/* fuera(ep) (opcional): epígrafes excluidos del alcance */
const gTeo=(r,op)=>{const nf=op&&op.fuera||(()=>false),B=TEO.filter(x=>!nf(x[3])),V=sh(r,B.filter(x=>x[1])),F=sh(r,B.filter(x=>!x[1])),S=sh(r,V.slice(0,2).concat(F.slice(0,2)));
  return{kind:'multi',tipo:'teoria',ep:'-',labs:S.map((_,i)=>'abcd'[i]),chk:{k:'teo',S},fig:null,qh:'¿Verdadero o falso?',q:()=>'<p class="exq">¿Verdadero o falso? Piensa el porqué de cada una.</p>',
    rows:S.map((x,i)=>({txt:'abcd'[i]+') '+x[0],ops:['Verdadero','Falso'],sol:x[1]?0:1,why:x[2],blq:BL(x[3])})),pasos:()=>S.map((x,i)=>{const h='abcd'[i]+') '+(x[1]?'Verdadero. ':'Falso. ')+x[2];return{t:'p',que:h,L:h}})}};
/* Argumentación (regla: un ítem por examen): [afirmación, con qué justificar, respuesta modelo, correcta, epígrafe, idea] */
const ARG=[
 ['Empujo una caja que avanza a velocidad constante y el rozamiento es de 20 N. Seguro que empujo con más de 20 N; si no, se pararía','la fuerza resultante','No tiene razón. A velocidad constante no hay aceleración, así que la resultante es cero: empuja con 20 N, igual que el rozamiento. Con más de 20 N, la caja aceleraría.',0,'2','M1'],
 ['Una grúa sube un bloque a velocidad constante. La fuerza del cable es mayor que el peso, porque el bloque sube','la fuerza resultante','No tiene razón. Velocidad constante significa resultante cero: la fuerza del cable es igual al peso. Solo es mayor mientras acelera hacia arriba.',0,'3','M3'],
 ['En un frenazo, una fuerza nos lanza hacia delante, y por eso llevamos cinturón','la primera ley de Newton','No tiene razón. Ningún cuerpo nos empuja hacia delante: el coche frena y nosotros seguimos a la velocidad que llevábamos. El cinturón ejerce la fuerza que nos frena.',0,'1.5.5','M4'],
 ['Un libro quieto sobre la mesa no tiene ninguna fuerza encima; si la tuviera, se movería','las fuerzas que actúan sobre el libro','No tiene razón. Actúan el peso, hacia abajo, y la fuerza de la mesa, hacia arriba. Son iguales y opuestas: la resultante es cero y por eso sigue en reposo.',0,'3','M7'],
 ['Si un muelle mide 10 cm sin carga y 12 cm con 4 N, con 8 N medirá 24 cm, porque al doblar la fuerza se dobla todo','el alargamiento del muelle','No tiene razón. Lo que se dobla es el alargamiento, no la longitud: pasa de 2 a 4 cm, así que medirá 14 cm.',0,'1.4.2','M11'],
 ['Un astronauta de 70 kg en la Tierra también tiene 70 kg en la Luna, aunque allí pese menos','la diferencia entre masa y peso','Tiene razón. La masa no cambia de un lugar a otro. El peso es la fuerza con que lo atrae el astro, y en la Luna es menor porque g es menor.',1,'1.5.4','M9'],
 ['El cinturón reduce la fuerza que recibo en un choque porque hace que tarde más tiempo en pararme','la segunda ley de Newton','Tiene razón. El cambio de velocidad es el mismo. Si dura más, la aceleración es menor y, como F = m · a, la fuerza también.',1,'1.5.5','M4'],
 ['Con una polea fija hago la misma fuerza que sin ella, pero es más cómodo','cómo funciona la polea fija','Tiene razón. En equilibrio, la fuerza es igual al peso de la carga. La polea solo cambia la dirección: se tira hacia abajo.',1,'4.1','M14']];

/* ================= catálogo ================= */
const LISTA=[
 ['tipos','1.1','Fuerzas de contacto y a distancia',1,gTip],['defor','1.4.1','Rígido, elástico o plástico',1,gDef],
 ['hooke_p','1.4.2','Hooke: proporción entre fuerza y alargamiento',1,gHp],['hooke_t','1.4.2','Hooke: completar la tabla',1,gHt],['hooke_k','1.4.2','Hooke: calcular la constante',2,gHk],['hooke_x','1.4.2','Hooke: calcular el alargamiento',2,gHx],['hooke_F','1.4.2','Hooke: calcular la fuerza',2,gHF],['hooke_g','1.4.2','Hooke: leer la gráfica F-x',2,gHg],['hooke_L','1.4.2','Hooke: ¿cuánto mide el muelle?',3,gHL],
 ['res_s','1.5.1','Fuerza resultante: valor y sentido',1,gResS],['res','1.5.1','Calcular la fuerza resultante',1,gRes],['din_F','1.5.3','Segunda ley: calcular la fuerza',1,gNF],['din_a','1.5.3','Segunda ley: calcular la aceleración',2,gNa],['din_m','1.5.3','Segunda ley: calcular la masa',2,gNm],['din_p','1.5.3','Misma fuerza, otra masa',2,gNp],['din_2f','1.5.3','Dos fuerzas y una masa',3,gN2],['peso_P','1.5.4','Calcular el peso',1,gPP],['peso_m','1.5.4','Del peso a la masa',2,gPm],
 ['roz','2','¿Frena, sigue igual o acelera?',1,gRz],['roz_v','2','Rozamiento a velocidad constante',1,gRz0],['roz_a','2','Aceleración con rozamiento',3,gRza],
 ['equil','3','Equilibrio: colgado, apoyado o subiendo',2,gEq],['polea','4.1','Polea fija',2,gPo],
 ['pal_t','4.2.2','Grados de palanca',1,gPT],['pal_F','4.2.1','Palanca: calcular la fuerza',2,gL1],['pal_d','4.2.1','Palanca: calcular la distancia',2,gLd],['pal_2','4.2.1','Carretilla: masa y brazos',3,gL2],['pal_b','4.2.1','Barra: masa y brazos',3,gLb],
 ['teoria','-','Teoría: verdadero o falso',1,gTeo]].map(x=>({id:x[0],ep:x[1],nom:x[2],niv:x[3],gen:x[4]}));
/* texto plano para papel: fracciones como a / b */
const plano=h=>String(h).replace(/<span class="fr4"[^>]*><span[^>]*>(.*?)<\/span><span[^>]*>(.*?)<\/span><\/span>/g,(m,x,y)=>'('+x+') / ('+y+')').replace(/<[^>]+>/g,'').replace(/ /g,' ').replace(/\((\S+ ?\S*)\) \/ \((\S+ ?\S*)\)/g,'$1 / $2');
const API={LISTA,TEO,ARG,DEF,TIP,PT,UD,UN,Z,fr,plano,dat:{datTab},gen:LISTA.reduce((o,x)=>{o[x.id]=x.gen;return o},{})};
if(root.UDH)root.UDH.P4=API;
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
