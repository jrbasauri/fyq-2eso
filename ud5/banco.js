/* UD5 · banco.js · Tipos de práctica (salen de plantillas.js). Simulacro de 9 ejercicios y 10 puntos. */
(function(){
'use strict';
/* copia del cuaderno que ayuda en cada tipo: por tipo o, si no, por epígrafe */
const CQ={'1':/^1\. /,'1.1':/^1\.1/,'1.2':/^1\.2/,'2':/^2\. /,forma:/^2\.1\.1/,cad:/^2\.1\.2/,cad_h:/^2\.1\.2/,'2.2':/^2\.2/,'2.3':/^2\.3/,'3':/^3\. /,'3.1':/^3\. /,'3.2':/^3\. /,'4':/^4\. /};
UDH.P5.LISTA.forEach(T=>UDH.tipo({id:T.id,ep:T.ep,nom:T.nom,gen:r=>T.gen(r,{fuera:UDH.fuera}),cq:CQ[T.id]||CQ[T.ep]||null,vis:[]}));
})();

/* ================= SIMULACRO: mismo esqueleto que el examen; los números salen del código ================= */
(function(){
'use strict';
const XP=UDH.XP,P5=UDH.P5,F5=UDH.F5,Z=P5.Z,fuera=UDH.fuera,NB='\u00a0';
const u=(x,k)=>Z(x)+NB+k,cl=x=>+(+x).toPrecision(12);
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const sh=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L};
const R=(r,i,j)=>i+Math.floor(r()*(j-i+1));
const M5=(r,a,b)=>5*R(r,Math.ceil(a/5),Math.floor(b/5));
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const AUTO=(n,t)=>' <b>Autoevaluación:</b> '+n+' = '+t+'; 0 = otra cosa.';
const num=(q,pts,ex)=>({k:'num',q,pts,ex,tipo:ex.tipo});
const self=(q,pts,expl)=>({k:'self',q,pts,expl});
const sel=(q,pts,opts,sol,expl,tipo)=>({k:'sel',q,pts,opts,sol,expl,tipo});
/* un ejercicio de «elegir una» de la práctica, como desplegable */
const des=(ex,pts)=>sel(ex.q(),pts,ex.opts,ex.sol,ex.pasos()[0].L,ex.tipo);
/* dos o más ejercicios del mismo tipo con casos distintos */
const varios=(r,gen,n)=>{const L=[];for(let k=0;k<200&&L.length<n;k++){const e=gen(r);if(!L.some(x=>x.chk.x===e.chk.x))L.push(e)}return L};
const ej=(t,aps,intro)=>({t,intro:intro||'',aps});

/* 1 · Sistemas y masa (1) */
const e1=r=>{if(fuera('1'))return null;const G=P5.gen;
  return ej('Sistemas y masa',varios(r,G.sis,2).map(x=>des(x,.25)).concat(num(null,.5,G.masa(r)))) };
/* 2 · Calor y trabajo (1.1) */
const e2=r=>{if(fuera('1.1'))return null;const G=P5.gen,s=G.sent(r);
  return ej('Calor y trabajo',varios(r,G.caltra,2).map(x=>des(x,.25)).concat(des(s,.25),
    self('Justifica en el cuaderno tu respuesta del apartado anterior.',.25,'La energía pasa sola del cuerpo de mayor temperatura al de menor y el paso se para cuando las temperaturas se igualan.'+AUTO('0,25','dices quién tiene más temperatura y que se para al igualarse'))))};
/* 3 · Formas de energía (2.1): cuatro formas distintas */
const e3=r=>{if(fuera('2.1'))return null;
  return ej('Formas de energía',sh(r,[0,1,2,3,4,5,6]).slice(0,4).map(i=>{const x=pick(r,P5.FORMAS.filter(z=>z[1]===i));
    return sel(cap(x[0])+'.',.25,P5.FN,i,'La forma que destaca es la '+P5.FN[i].toLowerCase()+'.','forma')}),'¿Qué forma de energía destaca en cada caso?')};
/* 4 · Cadenas (2, 2.1) */
const e4=r=>{const G=P5.gen,aps=[];if(!fuera('2.1')){const i=R(r,0,P5.CAD.length-1);let j=R(r,0,P5.CAD.length-2);if(j>=i)j++;
    aps.push(des(G.cad(r,{c:i}),.5),des(G.cad_h(r,{c:j}),.5))}
  if(!fuera('2'))aps.push(des(G.tt(r),.5));return ej('Cadenas de energía',aps)};
/* 5 · Montaña rusa (2.2): una sola historia, con la potencial proporcional a la altura */
const e5=r=>{if(fuera('2.2'))return null;let H,k,E,h2,P,q1,q2;
  for(let i=0;i<300;i++){H=R(r,8,20);k=5*R(r,2,8);E=k*H;h2=R(r,Math.ceil(H*.3),H-2);P=k*h2;q1=M5(r,E*.05,E*.15);q2=M5(r,q1+5,E*.3);if(E<=900&&q2>q1&&E-P-q2>0)break}
  const Kf=E-q1,K2=E-P-q2,T='kJ';
  const ex=(tipo,sol,errs,pasos)=>({kind:'num',tipo,sol,ud:P5.UD[T],u:P5.UN[T],errs:errs.filter(e=>e[0]>=0&&Math.abs(e[0]-sol)>1e-6).map(e=>({v:e[0],m:e[1],c:''})),pasos:()=>pasos.map(h=>({t:'p',que:h,L:h}))});
  const perfil=F5.perfil({h:[H,0,h2],pos:0});
  const b1=ex('bar_1',q1,[[E+Kf,'Has sumado los datos. Hay que restar.'],[E,'Ese es el total.'],[Kf,'Esa es la cinética. Se pide lo que falta hasta el total.']],
    ['En el fondo no hay potencial.',u(E,T)+' − '+u(Kf,T)+' = '+u(q1,T),'Térmica: '+u(q1,T)+', en los raíles, las ruedas y el aire.']);
  const b2=ex('bar_2',K2,[[E+P+q2,'Has sumado los datos. Hay que restar.'],[E,'Ese es el total.'],[E-P,'Has olvidado la térmica.'],[E-q2,'Has olvidado la potencial.'],[P+q2,'Falta restar del total.']],
    ['El total sigue siendo '+u(E,T)+'.',u(E,T)+' − '+u(P,T)+' − '+u(q2,T)+' = '+u(K2,T),'Cinética: '+u(K2,T)+', en la vagoneta que se mueve.']);
  const alta=H+R(r,0,3),L=sh(r,[alta,H-R(r,1,2),H-R(r,3,5)]);
  return ej('Montaña rusa',[
    num('En el fondo de la pista (0'+NB+'m) la vagoneta tiene '+u(Kf,T)+' de energía cinética. ¿Cuánta energía es ya térmica?'+perfil,.75,b1),
    num('En la segunda cima, de '+u(h2,'m')+', tiene '+u(P,T)+' de energía potencial y ya hay '+u(q2,T)+' de térmica. ¿Cuánta energía cinética tiene?',.75,b2),
    sel('Se cambia la segunda cima por otra. ¿A cuál de estas seguro que <b>no</b> llega?',.25,L.map(x=>'A la de '+u(x,'m')),L.indexOf(alta),'No puede alcanzar una cima igual o más alta que la salida: parte de la energía ya es térmica.','cima'),
    self('Justifica en el cuaderno tu respuesta del apartado anterior.',.25,'Sale en reposo a '+u(H,'m')+' y, con rozamiento, parte de la energía pasa a térmica: ya no queda potencial suficiente para subir a '+u(alta,'m')+'.'+AUTO('0,25','el total no cambia y una parte ya es térmica'))],
    'Una vagoneta sale en reposo a '+u(H,'m')+' de altura con '+u(E,T)+' de energía potencial, sin motor.')};
/* 6 · La energía se degrada (2.3) */
const e6=r=>{if(fuera('2.3'))return null;const x=P5.gen.bote(r);
  return ej('La energía se degrada',[num(null,.5,x),
    self('La pelota acaba parada en el suelo. ¿Dónde está ahora la energía? ¿Se puede aprovechar igual que antes?',.5,'Toda es térmica, repartida por la pelota, el suelo y el aire. La cantidad es la misma, pero es menos aprovechable: no vuelve a juntarse sola para levantar la pelota.'+AUTO('0,5','dices dónde está y que es la misma cantidad, menos útil; 0,25 = solo una de las dos ideas'))])};
/* 7 · Fuentes (3, 3.1, 3.2) */
const e7=r=>{const G=P5.gen,aps=[];if(!fuera('3'))aps.push(des(G.fue(r),.25),des(G.ren(r),.25));if(!fuera('3.1'))aps.push(des(G.cen(r),.5));return ej('Fuentes de energía',aps)};
/* 8 · Verdadero o falso razonado (4, 4.1) y 9 · Argumentación */
let epVF='';
const e8=r=>{epVF='';const L=P5.TEO.slice(21,24).filter(x=>!fuera(x[3]));if(!L.length)return null;const x=pick(r,L);epVF=x[3];
  return ej('Verdadero o falso razonado',[sel('¿Es verdadera o falsa?',.25,['Verdadera','Falsa'],x[1]?0:1,x[2],'teoria'),self('Explica por qué.',.25,x[2]+AUTO('0,25','la razón es esa'))],'«'+x[0]+'»')};
const e9=r=>{const B=P5.ARG.filter(x=>x[4]&&!fuera(x[3])),C=B.filter(x=>x[3]!==epVF),L=C.length?C:B;if(!L.length)return null;const x=pick(r,L);
  return ej('Argumentación',[self('¿Tiene razón? Justifícalo.',1,x[1]+' <br><b>Autoevaluación:</b> 0 = no valoras bien o no justificas; 1 = valoras bien, con la justificación incompleta; 2 = valoras bien y justificas con el modelo. (Equivale a 0, 0,5 y 1 punto.)')],'Un compañero dice: «'+x[0]+'».')};

XP.simGen=code=>{const r=UDH.RNG(XP.hash(code)),L=[],aps=[];let id=0;
  [e1,e2,e3,e4,e5,e6,e7,e8,e9].forEach(f=>{const e=f(r);if(e&&e.aps.length)L.push(e)});
  L.forEach((e,i)=>{e.n=i+1;e.pts=cl(e.aps.reduce((s,a)=>s+a.pts,0));e.aps.forEach((a,k)=>{a.id='a'+(++id);a.lab=e.aps.length>1?'abcdefgh'.charAt(k)+') ':'';if(a.k==='num'&&a.q===null)a.q=a.ex.q();aps.push(a)})});
  const suma=l=>cl(l.reduce((s,a)=>s+a.pts,0));
  return{code,ej:L,aps,max:suma(aps.filter(a=>a.k!=='self')),pself:suma(aps.filter(a=>a.k==='self'))}};
/* Corrección: número correcto sin unidad (o con otra) = −0,1; la nota se lleva a 10 sobre lo que se corrige aquí */
XP.simNota=(sim,resp)=>{let p=0,max=0;const det={};
  sim.aps.forEach(a=>{if(a.k==='self')return;const m=Math.round(a.pts*1000);max+=m;const raw=resp[a.id];let st,q=0;
    if(raw===undefined||raw===null||String(raw).trim()==='')st='vacio';
    else if(a.k==='sel'){st=String(raw)===String(a.sol)?'ok':'mal';if(st==='ok')q=m}
    else{st=XP.check(a.ex,String(raw)).st;if(st==='ok')q=m;else if(st==='casi')q=Math.max(0,m-100)}
    p+=q;det[a.id]={st,p:q/1000}});
  return{pts:p/1000,max:max/1000,nota:max?Math.round(p*100/max)/10:0,det}};
XP.simOk=a=>a.k==='sel'?String(a.sol):Z(a.ex.sol)+(a.ex.u?' '+a.ex.u:'');
/* El motor añade una línea «Fórmulas útiles» y un ejemplo de unidad de otra unidad: aquí no sirven */
const sv=XP.simVista;XP.simVista=S=>{sv(S);document.querySelectorAll('#app p.muted').forEach(p=>{if(/^Fórmulas útiles/.test(p.textContent.trim()))p.remove()})};
})();
