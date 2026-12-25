/* UD4 · banco.js · Tipos de práctica (salen de plantillas.js). Simulacro de 9 ejercicios y 10 puntos. */
(function(){
'use strict';
/* copia del cuaderno que ayuda en cada tipo, según su epígrafe */
const CQ={'1.1':/^1\.3\.1/,'1.4.1':/^1\.4\.1/,'1.4.2':/^1\.4\.2/,'1.5.1':/^1\.5\.1/,'1.5.3':/^1\.5\.3/,'1.5.4':/^1\.5\.4/,'2':/^2\.1/,'3':/^3\.1/,'4.1':/^4\.1\.1/,'4.2.1':/^4\.2\.1/,'4.2.2':/^4\.2\.2/};
UDH.P4.LISTA.forEach(T=>UDH.tipo({id:T.id,ep:T.ep,nom:T.nom,gen:r=>T.gen(r,{fuera:UDH.fuera}),cq:CQ[T.ep]||null,vis:[]}));
})();

/* ================= SIMULACRO: mismos ejercicios y puntos que el examen; los números salen del código ================= */
(function(){
'use strict';
const XP=UDH.XP,P4=UDH.P4,U4=UDH.U4,F4=UDH.F4,Z=P4.Z,fuera=UDH.fuera,NB='\u00a0',G=9.8;
const u=(x,k)=>Z(x)+NB+k,cl=x=>+(+x).toPrecision(12),lim=(x,k)=>Math.abs(x*Math.pow(10,k)-Math.round(x*Math.pow(10,k)))<1e-7;
const pick=(r,L)=>L[Math.floor(r()*L.length)];
const sh=(r,L)=>{L=L.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=L[i];L[i]=L[j];L[j]=t}return L};
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const fr=U4.fr,TG=' (g = 9,8'+NB+'m/s²)';
const UNIDAD={N:' Da el resultado en newtons, con su unidad.',cm:' Da el resultado en centímetros, con su unidad.',a:' Da el resultado en m/s², con su unidad.'};
/* ejercicio numérico propio, en el mismo formato que las plantillas */
const EX=(tipo,ud,sol,errs,pasos)=>({kind:'num',tipo,sol:cl(sol),ud:P4.UD[ud],u:P4.UN[ud],
  errs:errs.filter(e=>isFinite(e[0])&&Math.abs(e[0]-sol)>1e-6).map(e=>({v:cl(e[0]),m:e[1],c:''})),pasos:()=>pasos.map(h=>({t:'p',que:h,L:h}))});
const sel=(q,pts,opts,sol,expl,tipo)=>({k:'sel',q,pts,opts,sol,expl,tipo});
const num=(q,pts,ex)=>({k:'num',q,pts,ex,tipo:ex.tipo});
const self=(q,pts,expl)=>({k:'self',q,pts,expl});
const SENT=['hacia la derecha','hacia la izquierda'];

/* 1 · Las fuerzas deforman (1.4.1, 1.1) */
const e1=r=>{const aps=[];
  if(!fuera('1.4.1'))sh(r,['R','E','P']).forEach(k=>{const x=pick(r,P4.DEF.filter(z=>z[1]===k));
    aps.push(sel(cap(x[0])+'. ¿Es rígido, elástico o plástico?',.25,['Rígido','Elástico','Plástico'],'REP'.indexOf(k),
      {R:'No se aprecia que cambie de forma: rígido.',E:'Se deforma y recupera la forma al soltar: elástico.',P:'Se deforma y no recupera la forma: plástico.'}[k],'defor'))});
  if(!fuera('1.1')){const x=pick(r,P4.TIP);aps.push(sel(cap(x[0])+'. ¿Es una fuerza de contacto o a distancia?',.25,['De contacto','A distancia'],x[1]==='C'?0:1,
    x[1]==='C'?'Los cuerpos se tocan: de contacto.':'Actúa aunque los cuerpos no se toquen: a distancia.','tipos'))}
  return{t:fuera('1.4.1')?'Tipos de fuerzas':'Las fuerzas deforman',intro:'',aps}};

/* 2 · Fuerza resultante (1.5.1, 1.5.3): tres fuerzas y una masa, los tres apartados con los mismos datos */
const e2=r=>{if(fuera('1.5.1'))return null;let ex,F,S,m,a;
  for(let k=0;k<200;k++){ex=P4.gen.res(r,{n:3});F=ex.chk.F;S=F.reduce((x,y)=>x+y,0);m=pick(r,[5,10,20,25,40,50,80,100]);a=Math.abs(S)/m;if(lim(a,2)&&a>=.2&&a<=8)break}
  if(!lim(a,2)){m=Math.abs(S)/2;a=2}
  const lado=s=>F.filter(x=>x*s>0).map(x=>u(Math.abs(x),'N')).join(' y ')+' '+SENT[s>0?0:1],A=Math.abs(S),sum=F.reduce((x,y)=>x+Math.abs(y),0),d=S>0?0:1;
  const intro='Sobre '+pick(r,['una caja','un carro','un trineo','un mueble con ruedas'])+' de '+u(m,'kg')+' actúan tres fuerzas horizontales: '+lado(1)+', y '+lado(-1)+'.';
  const aps=[num('¿Cuánto vale la fuerza resultante?'+UNIDAD.N+F4.caja({F}),.25,ex),
    sel('¿Hacia dónde va la resultante?',.25,SENT.map(cap),d,'La resultante va hacia el lado que suma más: '+SENT[d]+'.','res_s')];
  if(!fuera('1.5.3'))aps.push(num('¿Qué aceleración adquiere?'+UNIDAD.a,.5,EX('din_2f','a',a,
    [[sum/m,'Has sumado todas las fuerzas. Las que van en sentidos opuestos se restan.'],[A*m,'Se divide: a = '+fr('F','m')+'.'],[m/A,'Has dividido al revés: a = '+fr('F','m')+'.']],
    ['Datos: F = '+u(A,'N')+' (resultante); m = '+u(m,'kg'),'a = '+fr('F','m'),'a = '+fr(u(A,'N'),u(m,'kg')),U4.ac('a = '+u(a,'m/s²'))+' '+SENT[d]])));
  return{t:'Fuerza resultante',intro,aps}};

/* 3 · Fuerza, masa y aceleración (1.5.3) */
const e3=r=>{if(fuera('1.5.3'))return null;let ex,q,a;
  for(let k=0;k<200;k++){ex=P4.gen.din_a(r,{g:true});q=pick(r,[2,3,4]);a=ex.sol/q;if(lim(a,2))break}
  if(!lim(a,2)){q=2;a=ex.sol/2}
  const txt={2:'el doble',3:'el triple',4:'cuatro veces mayor'}[q];
  return{t:'Fuerza, masa y aceleración',intro:'',aps:[num(ex.q(),.5,ex),
    num('Con la <b>misma fuerza</b>, ¿qué aceleración adquiere otro cuerpo cuya masa es '+txt+'?'+UNIDAD.a,.5,EX('din_p','a',a,
      [[ex.sol*q,'Es al revés: con más masa, menos aceleración.'],[ex.sol,'La masa sí influye: a = '+fr('F','m')+'.']],
      ['Misma fuerza: masa y aceleración son inversamente proporcionales.','Masa multiplicada por '+q+' → aceleración dividida entre '+q,fr(U4.ac(u(ex.sol,'m/s²')),q)+' = '+U4.ac('a = '+u(a,'m/s²'))]))]}};

/* 4 · Ley de Hooke (1.4.2): tabla de longitudes, gráfica, constante y longitud con otra fuerza */
const TD='style="border:1px solid #94a3b8;padding:.25em .6em;text-align:center"';
const tabla=F=>'<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:.4em 0">'+F.map(L=>'<tr>'+L.map((x,i)=>(i?'<td ':'<th scope="row" ')+TD+'>'+x+(i?'</td>':'</th>')).join('')+'</tr>').join('')+'</table></div>';
const e4=r=>{if(fuera('1.4.2'))return null;
  const e=pick(r,[.5,1,2,2.5,4,5]),k=100/e,p=e>2.5?1:pick(r,[1,2]),Fs=[1,2,4].map(i=>i*p),xs=Fs.map(F=>cl(F*e)),L0=pick(r,[8,10,12,15,18,20]),Ls=xs.map(x=>cl(L0+x));
  const given=pick(r,[0,1,2]),gaps=[0,1,2].filter(i=>i!==given),F4x=pick(r,[3,5]) * p,x4=cl(F4x*e),L4=cl(L0+x4),j=gaps[0];
  const tb=tabla([[U4.fz('F (N)')].concat(Fs.map(Z)),['longitud (cm)'].concat(Ls.map(Z)),[U4.di('alargamiento x (cm)')].concat(xs.map((x,i)=>i===given?Z(x):'?'))]);
  const hueco=(i,q)=>num('¿Cuánto vale el alargamiento con '+u(Fs[i],'N')+'?'+UNIDAD.cm+q,.125,EX('hooke_t','cm',xs[i],
    [[Ls[i],'Esa es la longitud del muelle. El alargamiento es lo que se ha estirado: longitud menos longitud sin carga.']],
    ['x = longitud − longitud sin carga','x = '+u(Ls[i],'cm')+' − '+u(L0,'cm'),U4.di('x = '+u(xs[i],'cm'))]));
  const paso=cl(Math.max(1,Math.ceil(xs[2]/5)));
  const aps=[hueco(gaps[0],tb),hueco(gaps[1],''),
    self('Dibuja en el cuaderno la gráfica de la fuerza (eje vertical) frente al alargamiento (eje horizontal), con la tabla ya completa.',.5,
      'Puntos (x en cm, F en N): '+xs.map((x,i)=>'('+Z(x)+' ; '+Z(Fs[i])+')').join('; ')+'. Están en una recta que pasa por el origen.'+F4.grafFx({k,xmax:Math.ceil(xs[2]/paso)*paso,paso,px:xs[2]})+
      '<b>Autoevaluación:</b> 0,5 = ejes con magnitud y unidad, puntos bien y recta por el origen; 0,25 = algún fallo en los ejes o en un punto; 0 = otra cosa.'),
    num('¿Cuánto vale la constante elástica del muelle, en N/m?',.5,EX('hooke_k','k',k,
      [[Fs[j]/xs[j],'Has dejado el alargamiento en cm. Para N/m hay que pasarlo a metros.'],[Fs[j]/(Ls[j]/100),'Se usa el alargamiento, no la longitud.'],[xs[j]/100/Fs[j],'Has dividido al revés: k = '+fr('F','x')+'.']],
      ['F = '+u(Fs[j],'N')+'; x = '+u(xs[j],'cm')+' = '+u(cl(xs[j]/100),'m'),'k = '+fr('F','x'),'k = '+fr(u(Fs[j],'N'),u(cl(xs[j]/100),'m')),'k = '+u(k,'N/m')])),
    num('¿Cuánto <b>mide</b> el muelle al colgarle '+u(F4x,'N')+'?'+UNIDAD.cm,.75,EX('hooke_L','cm',L4,
      [[x4,'Eso es el alargamiento. Falta sumarle la longitud sin carga.'],[Ls[0]*F4x/Fs[0],'Lo proporcional a la fuerza es el alargamiento, no la longitud.']],
      ['Alargamiento: '+U4.di('x = '+u(xs[0],'cm'))+' · '+fr(u(F4x,'N'),u(Fs[0],'N'))+' = '+U4.di(u(x4,'cm')),'Longitud = '+u(L0,'cm')+' + '+u(x4,'cm'),U4.di('L = '+u(L4,'cm'))]))];
  return{t:'Ley de Hooke',intro:'Un muelle mide '+u(L0,'cm')+' sin carga. Se le cuelgan distintos pesos y se mide su longitud.',aps}};

/* 5 · Peso y equilibrio (1.5.4, 3) */
const COLG=[['Una lámpara','un cable','la lámpara',[1,1.5,2,2.5,3,4]],['Una maceta','una cuerda','la maceta',[2,3.5,4,5,6]],['Un cuadro','un hilo','el cuadro',[1.5,2,3]],['Una mochila','un gancho','la mochila',[3,4,5,6,7]]];
const e5=r=>{const c=pick(r,COLG),m=pick(r,c[3]),P=cl(m*G),aps=[];
  if(!fuera('1.5.4'))aps.push(num('¿Cuánto pesa '+c[2]+'?'+TG+UNIDAD.N+F4.colgado({m}),.5,EX('peso_P','N',P,
    [[m,'Eso es la masa. El peso es una fuerza: P = m · g, en newtons.'],[m*10,'Usa el valor de g del enunciado: 9,8 m/s².'],[m/G,'Se multiplica: P = m · g.']],
    ['m = '+u(m,'kg')+'; g = 9,8'+NB+'m/s²','P = m · g','P = '+u(m,'kg')+' · 9,8'+NB+'m/s²',U4.fz('P = '+u(P,'N'))])));
  if(!fuera('3'))aps.push(self('Dibuja en el cuaderno las fuerzas que actúan sobre '+c[2]+', con su nombre y su valor.'+(aps.length?'':F4.colgado({m})),.5,
    F4.colgado({m,ver:1})+'El peso, hacia abajo, y la fuerza de '+c[1]+', hacia arriba. Las dos valen '+u(P,'N')+': la resultante es 0'+NB+'N. <b>Autoevaluación:</b> 0,5 = dos flechas iguales y opuestas, con nombre y valor; 0,25 = falta un nombre o un valor; 0 = otra cosa.'));
  return{t:'Peso y equilibrio',intro:c[0]+' de '+u(m,'kg')+' cuelga en reposo de '+c[1]+'.',aps}};

/* 6 · Una palanca (4.2.1, 4.2.2) */
const e6=r=>{const g=!fuera('4.2.2'),ex=fuera('4.2.1')?null:P4.gen.pal_2(r);if(!ex)return null;
  const txt=ex.qh.split('. ¿Qué fuerza')[0]+'.',aps=[];
  if(g)aps.push(sel(txt+F4.palanca(Object.assign({},ex.fig))+'¿De qué grado es esta palanca?',.25,['1.er grado','2.º grado','3.er grado'],1,'La carga (resistencia) está entre el punto de apoyo y la fuerza que hacemos: 2.º grado.','pal_t'),
    self('¿Cómo lo sabes?',.25,'Porque la resistencia queda en medio, entre el punto de apoyo y la fuerza. <b>Autoevaluación:</b> 0,25 = dices qué está en medio; 0 = otra cosa.'));
  aps.push(num(g?'¿Qué fuerza hacia arriba equilibra la carga?'+TG+UNIDAD.N:ex.q(),1,ex));
  return{t:'Una palanca',intro:'',aps}};

/* 7 · Seguridad vial (1.5.5) */
const e7=r=>{if(fuera('1.5.5'))return null;const v=pick(r,[50,60,80,90,100]),x=pick(r,[['Un coche','frena de golpe'],['Un autobús','frena bruscamente'],['Un coche','choca contra un obstáculo']]);
  return{t:'Seguridad vial',intro:x[0]+' que circula a '+u(v,'km/h')+' '+x[1]+'.',aps:[
    self('¿Por qué las personas que van dentro siguen hacia delante?',.5,'Nada las empuja: el vehículo se para y ellas siguen a la velocidad que llevaban, hasta que una fuerza las frena. <b>Autoevaluación:</b> 0,5 = siguen con su velocidad y no hay fuerza hacia delante; 0,25 = nombras la inercia sin explicarlo; 0 = «una fuerza las lanza».'),
    self('¿Por qué el cinturón reduce la fuerza que reciben?',.5,'Hace que el cuerpo tarde más tiempo en frenar: la aceleración es menor y, como F = m · a, la fuerza también. <b>Autoevaluación:</b> 0,5 = más tiempo, menos aceleración, menos fuerza; 0,25 = falta un paso; 0 = otra cosa.')]}};

/* 8 · Verdadero o falso razonado (2, 3, 4.1) y 9 · Argumentación */
let epVF='';
const e8=r=>{epVF='';const L=P4.TEO.filter(x=>/^(2|3|4\.1)$/.test(x[3])&&!fuera(x[3]));if(!L.length)return null;const x=pick(r,L);epVF=x[3];
  return{t:'Verdadero o falso razonado',intro:'«'+x[0]+'»',aps:[sel('¿Es verdadera o falsa?',.25,['Verdadera','Falsa'],x[1]?0:1,x[2],'teoria'),self('Explica por qué.',.25,x[2])]}};
const e9=(r,con7)=>{const B=P4.ARG.filter(x=>!fuera(x[4])&&!(con7&&x[4]==='1.5.5')),C=B.filter(x=>x[4]!==epVF),L=C.length?C:B;if(!L.length)return null;const x=pick(r,L);
  return{t:'Argumentación',intro:'Un compañero dice: «'+x[0]+'».',aps:[self('¿Tiene razón? Justifícalo explicando '+x[1]+'.',1,x[2]+' <br><b>Autoevaluación:</b> 0 = no identificas el error o no justificas; 1 = lo identificas, pero la justificación es incompleta o tiene fallos; 2 = lo justificas bien con el modelo correcto. (Equivale a 0, 0,5, 1 punto.)')]}};

XP.simGen=code=>{const r=UDH.RNG(XP.hash(code)),ej=[],aps=[];let id=0;
  const add=e=>{if(e&&e.aps.length)ej.push(e)};
  [e1,e2,e3,e4,e5,e6].forEach(f=>add(f(r)));const s7=e7(r);add(s7);add(e8(r));add(e9(r,!!s7));
  ej.forEach((e,i)=>{e.n=i+1;e.pts=e.aps.reduce((s,a)=>s+a.pts,0);e.aps.forEach((a,k)=>{a.id='a'+(++id);a.lab=e.aps.length>1?'abcdefgh'.charAt(k)+') ':'';aps.push(a)})});
  const suma=L=>cl(L.reduce((s,a)=>s+a.pts,0));
  return{code,ej,aps,max:suma(aps.filter(a=>a.k!=='self')),pself:suma(aps.filter(a=>a.k==='self'))}};
/* Corrección: número correcto sin unidad (o con otra) = −0,1; la nota se lleva a 10 sobre lo que se corrige aquí */
XP.simNota=(sim,resp)=>{let p=0,max=0;const det={};
  sim.aps.forEach(a=>{if(a.k==='self')return;const m=Math.round(a.pts*1000);max+=m;const raw=resp[a.id];let st,q=0;
    if(raw===undefined||raw===null||String(raw).trim()==='')st='vacio';
    else if(a.k==='sel'){st=String(raw)===String(a.sol)?'ok':'mal';if(st==='ok')q=m}
    else{st=XP.check(a.ex,String(raw)).st;if(st==='ok')q=m;else if(st==='casi')q=Math.max(0,m-100)}
    p+=q;det[a.id]={st,p:q/1000}});
  return{pts:p/1000,max:max/1000,nota:max?Math.round(p*100/max)/10:0,det}};
XP.simOk=a=>a.k==='sel'?String(a.sol):Z(a.ex.sol)+(a.ex.u?' '+a.ex.u:'');
/* El motor añade una línea «Fórmulas útiles» de otra unidad: en este examen no hay ninguna */
const sv=XP.simVista;XP.simVista=S=>{sv(S);document.querySelectorAll('#app p.muted').forEach(p=>{if(/^Fórmulas útiles/.test(p.textContent.trim()))p.remove()})};
})();
