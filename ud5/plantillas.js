/* UD5 FyQ · plantillas.js · Generadores de ejercicios de «La energía» (sin interfaz).
   Cada plantilla: {id, ep, nom, niv (1-3), gen(r, op)}. gen devuelve un ejercicio en el formato del motor (kind num | opc | multi).
   r = función aleatoria 0-1 (UDH.RNG(semilla)). En la app: window.UDH.P5. En node: module.exports. */
(function(root){
'use strict';
/* ================= utilidades ================= */
const COL=(root.APP&&root.APP.colores)||{};
const cs=(k,h)=>'<strong'+(COL[k]?' style="color:'+COL[k]+'"':'')+'>'+h+'</strong>';
const en=h=>cs('energia',h),n0=h=>'<strong>'+h+'</strong>';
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
/* unidades admitidas: clave en minúsculas y sin espacios; el valor escrito se multiplica por el factor */
const UD={J:{j:1,julio:1,julios:1,kj:1000},kJ:{kj:1,j:.001},g:{g:1,gramo:1,gramos:1,kg:1000}};
const UN={J:'J',kJ:'kJ',g:'g'};

/* ================= formatos de ejercicio ================= */
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const fig=(t,d)=>root.UDH&&root.UDH.F5&&root.UDH.F5[t]?root.UDH.F5[t](d):'';
const P_=h=>({t:'p',que:h,L:h});
const PQ=h=>'<p class="exq">'+h+'</p>';
/* numérico: errs = [[valor, mensaje, idea]] */
const NUM=o=>{const L=[];(o.errs||[]).forEach(e=>{if(isFinite(e[0])&&e[0]>=0&&!eq(e[0],o.sol)&&!L.some(z=>eq(z.v,e[0])))L.push({v:cl(e[0]),m:e[1],c:e[2]||''})});
  return{kind:'num',tipo:o.id,ep:o.ep,sol:cl(o.sol),ud:UD[o.ud],u:UN[o.ud],errs:L,chk:o.chk,q:()=>PQ(o.q)+(o.fig||''),pasos:()=>o.pasos.map(P_)}};
/* elegir una: ops = [{h, ok, m}] */
const OPC=(r,o)=>{const L=o.fijo?o.ops:sh(r,o.ops);
  return{kind:'opc',tipo:o.id,ep:o.ep,chk:o.chk,opts:L.map(x=>x.h),sol:L.findIndex(x=>x.ok),msgs:L.map(x=>x.m||''),q:()=>PQ(o.q)+(o.fig||''),
    pasos:()=>[o.why,'Respuesta: '+L.find(x=>x.ok).h].map(P_)}};
/* varias filas, cada una con su desplegable: rows = [{txt, ops, sol, why, blq}] */
const MUL=(o)=>{const rows=o.rows.map((w,i)=>Object.assign({},w,{txt:'abcdef'[i]+') '+w.txt}));
  return{kind:'multi',tipo:o.id,ep:o.ep,chk:o.chk,labs:rows.map((_,i)=>'abcdef'[i]),rows,q:()=>PQ(o.q)+(o.fig||''),
    pasos:()=>rows.map(w=>P_(w.txt+' → '+w.ops[w.sol]+'. '+w.why))}};
const opsDe=(lista,ok,msg)=>lista.map(h=>({h,ok:h===ok,m:h===ok?'':(msg&&msg[h])||''}));

/* ================= 1 · sistemas, calor, trabajo, unidades ================= */
const SIS=['Abierto','Cerrado','Casi aislado'];
/* [sistema, tipo 0-2, explicación] */
const SISL=[
 ['el caldo de un cazo sin tapa puesto al fuego',0,'Sale vapor y entra energía: pasan materia y energía.'],
 ['el agua de un vaso sin tapa',0,'Puede evaporarse y recibir o ceder energía: pasan materia y energía.'],
 ['una planta de una maceta',0,'Un ser vivo intercambia materia y energía.'],
 ['el té de una taza sin tapa',0,'Sale vapor y cede energía: pasan materia y energía.'],
 ['el agua de una botella de vidrio con el tapón puesto',1,'No entra ni sale materia, pero sí energía: la botella se calienta o se enfría.'],
 ['el refresco de una lata sin abrir',1,'No entra ni sale materia, pero sí energía: se puede enfriar en la nevera.'],
 ['el gas del interior de una bombilla',1,'El gas no sale del vidrio, pero sí pasa energía.'],
 ['el guiso de una olla a presión cerrada, antes de que salga vapor',1,'No sale materia, pero recibe energía de la placa.'],
 ['el café de un termo bien cerrado, durante un rato',2,'No pasa materia y casi no pasa energía. Ningún recipiente real aísla del todo.'],
 ['la bebida de una nevera portátil cerrada, durante un rato',2,'No pasa materia y casi no pasa energía. Ningún recipiente real aísla del todo.']];
const gSis=r=>{const x=pick(r,SISL),m={Abierto:'Un sistema abierto intercambia materia y energía.',Cerrado:'Un sistema cerrado no intercambia materia, pero sí energía.','Casi aislado':'Un sistema aislado no intercambiaría materia ni energía.'};
  return OPC(r,{id:'sis',ep:'1',fijo:true,chk:{x:x[0]},q:'El sistema es <b>'+x[0]+'</b>. ¿Cómo es?',ops:opsDe(SIS,SIS[x[1]],m),why:x[2]})};
const gMasa=(r,op)=>{const v=op&&op.v!=null?op.v:R(r,0,2),m=5*R(r,44,100),d=5*R(r,1,5),ud=x=>u(x,'g');
  const ini='Un vaso <b>'+(v?'sin tapa':'tapado')+'</b> con hielo marca '+ud(m)+' en la balanza. ';
  const F=fig('vasos',{t:v?'abierto':'cerrado',m});
  if(v===0)return NUM({id:'masa',ep:'1',ud:'g',sol:m,fig:F,q:ini+'El hielo funde. ¿Cuántos gramos marca ahora?',
    errs:[[m-d,'El vaso está tapado: no sale materia, así que la masa no cambia.','N8'],[0,'El hielo no desaparece: ahora es agua líquida.','N8']],
    pasos:['El vaso tapado es un sistema cerrado: no entra ni sale materia.','La balanza sigue marcando '+ud(m)+'.']});
  if(v===1)return NUM({id:'masa',ep:'1',ud:'g',sol:d,fig:F,q:ini+'Al día siguiente marca '+ud(m-d)+'. ¿Cuántos gramos de agua han salido del vaso?',
    errs:[[m-d,'Eso es lo que queda en la balanza. Se pide lo que ha salido.'],[m,'Esa es la lectura del principio.'],[0,'Está sin tapa: el agua puede evaporarse.','N8']],
    pasos:['El vaso sin tapa es un sistema abierto: puede salir materia.',ud(m)+' − '+ud(m-d)+' = '+ud(d),'Han salido '+ud(d)+' de agua, que están ahora en el aire.']});
  return NUM({id:'masa',ep:'1',ud:'g',sol:m-d,fig:F,q:ini+'El hielo funde y, con el tiempo, '+ud(d)+' de agua pasan al aire. ¿Cuántos gramos marca la balanza?',
    errs:[[m,'El vaso está sin tapa: el agua que se evapora ya no está en la balanza.','N8'],[m+d,'El agua que sale se resta.'],[d,'Eso es lo que ha salido. Se pide lo que marca la balanza.']],
    pasos:['Sistema abierto: sale vapor de agua.',ud(m)+' − '+ud(d)+' = '+ud(m-d),'La balanza marca '+ud(m-d)+'.']})};

const CT=['Calor','Trabajo'];
const CALTRA=[
 ['Un cubito de hielo enfría un refresco',0],['Una plancha caliente sobre una camisa',0],['Una cuchara fría dentro de una sopa caliente',0],['Tus manos frías rodean una taza caliente',0],['Un cazo de agua sobre una placa que ya está caliente',0],['Una bolsa de agua caliente entre las sábanas',0],
 ['Lijar una tabla de madera, que se calienta',1],['Inflar una rueda con una bomba de mano',1],['Frotarte las manos para calentarlas',1],['Empujar un carrito que avanza',1],['Tensar la cuerda de un arco',1],['Levantar una mochila del suelo',1]];
const CTW=['Pasa energía porque hay dos cuerpos a distinta temperatura: calor.','Hay una fuerza y un desplazamiento en su dirección: trabajo.'];
const gCaltra=r=>{const x=pick(r,CALTRA);return OPC(r,{id:'caltra',ep:'1.1',fijo:true,chk:{x:x[0]},q:x[0]+'. ¿La energía se transfiere mediante calor o mediante trabajo?',
  ops:opsDe(CT,CT[x[1]],{Calor:'Que algo se caliente no basta: aquí hay una fuerza que mueve algo.',Trabajo:'Aquí la causa es la diferencia de temperatura.'}),why:CTW[x[1]]})};
/* [cuerpo caliente, T, cuerpo frío, T] */
const PAR=[['el café',80,'la cucharilla',20],['la lata de refresco',25,'el agua fría',5],['la sopa',70,'la cuchara',18],['el refresco',22,'el hielo',0],['la plancha apagada',90,'la camisa',20],['la llave que estaba al sol',40,'la mesa de piedra',18],['el huevo cocido',90,'el agua del cuenco',15],['la leche caliente',60,'el vaso',19]];
const gSent=r=>{const x=pick(r,PAR),inv=r()<.5,A={n:inv?x[2]:x[0],T:inv?x[3]:x[1]},B={n:inv?x[0]:x[2],T:inv?x[1]:x[3]},eq_='hasta que los dos están a la misma temperatura';
  return OPC(r,{id:'sent',ep:'1.1',chk:{a:A.T,b:B.T,na:A.n,nb:B.n},fig:fig('calor',{a:A,b:B}),
    q:'Se ponen en contacto: '+A.n+' a '+u(A.T,'°C')+' y '+B.n+' a '+u(B.T,'°C')+'. ¿Quién cede energía y cuándo se para el paso?',
    ops:[{h:'Cede '+x[0]+', '+eq_,ok:1},{h:'Cede '+x[2]+', '+eq_,m:'La energía pasa por sí sola del de mayor temperatura al de menor.'},
      {h:'Cede '+x[0]+', hasta que los dos tienen la misma energía',m:'Lo que se iguala es la temperatura, no la energía.'},
      {h:('El frío pasa de '+x[2]+' a '+x[0]).replace(' de el ',' del ').replace(' a el ',' al ')+', '+eq_,m:'El frío no se transfiere: pasa energía del caliente al frío.'}],
    why:'El calor va del cuerpo de mayor temperatura al de menor, hasta el equilibrio térmico.'})};
/* [situación y fuerza, hay trabajo, explicación, figura] */
const TRAB=[
 ['Empujas una caja y la caja avanza. La fuerza es tu empuje',1,'La caja se desplaza en la dirección de la fuerza.','avanza'],
 ['Subes una caja del suelo a un estante. La fuerza es la de tus manos',1,'La caja sube, en la dirección de la fuerza.','sube'],
 ['Tiras de una maleta con ruedas y avanza. La fuerza es tu tirón',1,'Hay desplazamiento, en parte en la dirección de la fuerza.'],
 ['Una grúa levanta una viga. La fuerza es la del cable',1,'La viga sube, en la dirección de la fuerza.'],
 ['Empujas una pared y no se mueve. La fuerza es tu empuje',0,'No hay desplazamiento. Cansarse no es hacer trabajo sobre la pared.','pared'],
 ['Sostienes una caja quieta en alto. La fuerza es la de tus manos',0,'La caja no se desplaza.','quieto'],
 ['Esperas el autobús con la mochila a la espalda, sin moverte. La fuerza es la que sujeta la mochila',0,'La mochila no se desplaza.'],
 ['Una estantería sujeta un libro quieto. La fuerza es la de la estantería',0,'El libro no se desplaza.'],
 ['Llevas una bandeja en horizontal, a velocidad constante. La fuerza es la de tu mano hacia arriba',0,'La fuerza es perpendicular al desplazamiento.']];
const gTrab=r=>{const x=pick(r,r()<.5?TRAB.filter(t=>t[1]):TRAB.filter(t=>!t[1]));
  return OPC(r,{id:'trab',ep:'1.1',fijo:true,chk:{x:x[0]},fig:x[3]?fig('trabajo',{c:x[3]}):'',q:x[0]+'. ¿Esa fuerza hace trabajo sobre el cuerpo?',
    ops:[{h:'Sí',ok:!!x[1],m:'Para que haya trabajo, el cuerpo tiene que desplazarse en la dirección de la fuerza.'},{h:'No',ok:!x[1],m:'Sí hay desplazamiento en la dirección de la fuerza.'}],why:x[2]})};
const UNI=[['el dato de energía de un experimento de ciencias, en el Sistema Internacional','julio (J)'],['la etiqueta de un paquete de galletas','kilocaloría (kcal)'],['la factura de la luz','kilovatio hora (kW·h)']];
const gUnid=r=>{const i=R(r,0,3);
  if(i===3)return OPC(r,{id:'unid',ep:'1.2',chk:{i},q:'¿Cuál de estas <b>no</b> es una unidad de energía?',ops:opsDe(['julio (J)','caloría (cal)','kilovatio hora (kW·h)','kilovatio (kW)'],'kilovatio (kW)',{'kilovatio hora (kW·h)':'El kW·h sí es de energía: es lo que cobra la factura.'}),why:'El kW mide potencia. Sin la h no es una unidad de energía.'});
  return OPC(r,{id:'unid',ep:'1.2',chk:{i},q:'¿Qué unidad de energía aparece en '+UNI[i][0]+'?',ops:opsDe(UNI.map(x=>x[1]).concat('kilovatio (kW)'),UNI[i][1],{'kilovatio (kW)':'El kW mide potencia, no energía.'}),why:'Julio en ciencia, kilocaloría en los alimentos y kW·h en la factura.'})};

/* ================= 2 · transferir, formas y cadenas ================= */
const TTN=['Transferir','Transformar','Las dos'];
const TTL=[
 ['Una bola de billar golpea a otra que estaba quieta, y la segunda se mueve',0,'La energía cinética pasa de una bola a otra.'],
 ['El viento mueve las palas de un molino',0,'La energía cinética del aire pasa a las palas, que también la tienen como cinética.'],
 ['Una cucharilla fría se calienta dentro del café',0,'La energía térmica pasa del café a la cucharilla.'],
 ['Una piedra cae desde una cornisa (se mira la piedra y la Tierra)',1,'En el mismo sistema, la potencial pasa a cinética.'],
 ['Un columpio baja desde lo más alto',1,'La potencial pasa a cinética.'],
 ['Un balón lanzado hacia arriba va subiendo',1,'La cinética pasa a potencial.'],
 ['Un hornillo eléctrico calienta un cazo',2,'La eléctrica pasa a térmica y, además, de la placa al cazo.'],
 ['Un muelle comprimido lanza una bolita',2,'La potencial del muelle pasa a cinética, y de un cuerpo a otro.'],
 ['Un arco dispara una flecha',2,'La potencial del arco pasa a la flecha como cinética.'],
 ['La luz del Sol calienta el agua de una placa solar',2,'La radiante del Sol pasa al agua y se transforma en térmica.']];
const gTt=r=>{const x=pick(r,TTL);return OPC(r,{id:'tt',ep:'2',fijo:true,chk:{x:x[0]},q:x[0]+'. ¿La energía se transfiere, se transforma o las dos cosas?',
  ops:opsDe(TTN,TTN[x[1]],{Transferir:'Transferir es cambiar de cuerpo. Mira también si cambia la forma.',Transformar:'Transformar es cambiar de forma. Mira también si cambia de cuerpo.','Las dos':'Pregunta por separado: ¿cambia de cuerpo?, ¿cambia de forma?'}),why:x[2]})};
const FN=['Cinética','Potencial','Térmica','Química','Eléctrica','Radiante','Nuclear'];
const FORMAS=[
 ['un balón que rueda',0],['el viento',0],['una bicicleta en marcha',0],['una maceta quieta en un balcón',1],['un muelle apretado',1],['el agua quieta de un embalse en lo alto de una presa',1],['el agua caliente de una olla',2],['una plancha recién apagada',2],
 ['una pila sin usar',3],['un bocadillo',3],['la gasolina del depósito',3],['el cable de una lámpara encendida',4],['la luz del Sol',5],['las ondas de un horno microondas',5],['el núcleo de los átomos de uranio',6]];
const FW=['Tiene energía porque se mueve.','Tiene energía por su altura o por estar deformado.','Es la de la agitación de sus partículas.','Está almacenada en las sustancias.','Es la de la corriente eléctrica.','Es la que transportan la luz y otras ondas como ella.','Está en el núcleo de los átomos.'];
const gForma=r=>{const x=pick(r,FORMAS),ot=sh(r,FN.filter((_,i)=>i!==x[1])).slice(0,3);
  return OPC(r,{id:'forma',ep:'2.1',chk:{x:x[0]},q:'¿Qué forma de energía destaca en '+x[0]+'?',ops:opsDe([FN[x[1]]].concat(ot),FN[x[1]]),why:FW[x[1]]})};
/* cadenas que acaban en «+ térmica»: [sistema, eslabones] */
const CAD=[
 ['Una linterna de pilas',['química','eléctrica','radiante']],
 ['Un móvil que se carga',['eléctrica','química']],
 ['Un coche de gasolina que arranca',['química','térmica','cinética']],
 ['Un coche eléctrico que arranca',['química','eléctrica','cinética']],
 ['Una central de gas o de carbón',['química','térmica','cinética','eléctrica']],
 ['Una central nuclear',['nuclear','térmica','cinética','eléctrica']],
 ['Una central hidroeléctrica',['potencial','cinética','eléctrica']],
 ['Un aerogenerador',['cinética (aire)','cinética (palas)','eléctrica']],
 ['Una placa fotovoltaica',['radiante','eléctrica']],
 ['Una central termosolar',['radiante','térmica','cinética','eléctrica']],
 ['La fotosíntesis de una planta',['radiante','química']],
 ['Un ciclista que sube a velocidad constante',['química','potencial']],
 ['Un ventilador',['eléctrica','cinética']],
 ['Un tiro con arco',['química','potencial','cinética']]];
const cadT=L=>L.join(' → ')+' + térmica';
const gCad=(r,op)=>{const c=op&&op.c!=null?CAD[op.c]:pick(r,CAD),f=c[1],i=R(r,0,f.length-1);
  const ot=pick(r,['química','eléctrica','cinética','potencial','radiante','nuclear'].filter(k=>!f.some(x=>x.indexOf(k)===0))),g=f.slice();g[i]=ot;
  return OPC(r,{id:'cad',ep:'2.1',chk:{s:c[0]},q:c[0]+'. ¿Cuál es su cadena de energía?',ops:[{h:cadT(f),ok:1},
    {h:f.join(' → '),m:'Falta la parte que acaba como térmica: siempre se escribe.'},
    {h:cadT(f.slice().reverse()),m:'Está al revés: empieza por la energía que hay al principio.'},
    {h:cadT(g),m:'Hay un eslabón cambiado. Pregunta en cada paso: ¿de qué forma es ahora?'}],why:'Al principio, '+f[0]+'; lo útil, '+f[f.length-1]+'; y una parte acaba como térmica.'})};
const gCadH=(r,op)=>{const c=op&&op.c!=null?CAD[op.c]:pick(r,CAD),f=c[1].concat('térmica'),h=R(r,0,f.length-1),ok=f[h];
  const base=ok.replace(/ \(.*/,''),ot=sh(r,['química','eléctrica','cinética','potencial','radiante','nuclear','térmica'].filter(k=>k!==base)).slice(0,3);
  const txt=f.slice(0,-1).map((x,i)=>i===h?'?':x).join(' → ')+' + '+(h===f.length-1?'?':'térmica');
  const F=fig('cadena',{f:f.slice(0,-2),fin:f.slice(-2),hueco:h});
  return OPC(r,{id:'cad_h',ep:'2.1',chk:{s:c[0],h},fig:F,q:c[0]+'. Completa el eslabón que falta'+(F?'.':': <b>'+txt+'</b>'),
    ops:opsDe([base].concat(ot),base),why:'Cadena completa: '+cadT(c[1])+'.'})};

/* ================= 2.2 y 2.3 · barras, cimas, botes ================= */
const DONDE={potencial:'en el sistema formado por el cuerpo y la Tierra, por la altura',cinética:'en el cuerpo que se mueve',térmica:'repartidos entre las superficies que rozan y el aire'};
const casoB=(n,p)=>({n,p});
const resta=(T,dat,sol,k,ud)=>['Datos: total '+u(T,ud)+'; '+dat.map(x=>x[0]+' '+u(x[1],ud)).join('; '),'El total no cambia: es la suma de todas las barras.',[u(T,ud)].concat(dat.map(x=>u(x[1],ud))).join(' − ')+' = '+u(sol,ud),
  cap(k)+': '+en(u(sol,ud))+'. Están ahora '+DONDE[k]+'.'];
const errB=(T,a,sol)=>{const s=a.reduce((x,y)=>x+y,0),L=[[T+s,'Has sumado los datos. El total ya lo incluye todo: hay que restar.','N1'],[T,'Ese es el total. Se pide solo una de sus partes.']];
  if(a.length===1)L.push([a[0],'Has copiado el dato. La otra parte es lo que falta hasta el total.']);
  else L.push([T-a[0],'Has olvidado un dato.','N2'],[T-a[1],'Has olvidado un dato.','N2'],[s,'Has sumado las otras partes. Falta restarlas del total.']);
  return L};
const ASK={potencial:'¿Cuánta energía potencial tiene?',cinética:'¿Cuánta energía cinética tiene?',térmica:'¿Cuánta energía es ya térmica?'};
/* múltiplo de 5 entre a y b */
const M5=(r,a,b)=>5*R(r,Math.ceil(a/5),Math.floor(b/5));
const SIT1=[['Una piedra cae. No se cuenta el rozamiento con el aire.','J'],['Una maceta cae desde un balcón. No se cuenta el rozamiento con el aire.','J'],['Una vagoneta baja por una rampa sin rozamiento.','kJ']];
const gB1=r=>{const T=10*R(r,4,90);
  if(r()<.4){const ud=pick(r,['J','kJ']),t=M5(r,T*.05,T*.3),K=T-t,pide=r()<.7?'térmica':'cinética',da=pide==='térmica'?['cinética',K]:['térmica',t],sol=pide==='térmica'?t:K;
    return NUM({id:'bar_1',ep:'2.2',ud,sol,chk:{T,d:[da[1]]},fig:fig('barras',{casos:[casoB('en el fondo',[da])],u:ud,total:T}),
      q:'Una vagoneta, con un total de '+u(T,ud)+', pasa por el fondo de la pista, sin energía potencial. Tiene '+u(da[1],ud)+' de energía '+da[0]+'. '+ASK[pide],errs:errB(T,[da[1]],sol),pasos:resta(T,[da],sol,pide,ud)})}
  const s=pick(r,SIT1),ud=s[1],P=M5(r,5,T-5),pide=r()<.6?'cinética':'potencial',da=pide==='cinética'?['potencial',P]:['cinética',T-P],sol=T-da[1];
  return NUM({id:'bar_1',ep:'2.2',ud,sol,chk:{T,d:[da[1]]},fig:fig('barras',{casos:[casoB('en ese momento',[da])],u:ud,total:T}),
    q:s[0]+' El total es '+u(T,ud)+'. En un momento tiene '+u(da[1],ud)+' de energía '+da[0]+'. '+ASK[pide],errs:errB(T,[da[1]],sol),pasos:resta(T,[da],sol,pide,ud)})};
const tres=r=>{const T=10*R(r,4,90),t=M5(r,T*.05,T*.3),p=M5(r,5,T-t-5);return{T,v:{potencial:p,cinética:T-t-p,térmica:t}}};
const FM=['potencial','cinética','térmica'];
const gB2=r=>{const z=tres(r),s=pick(r,[['Una vagoneta de montaña rusa, en una cima','kJ'],['Un columpio, a media altura','J'],['Un patinador, en una rampa','J']]),ud=s[1],k=pick(r,FM),da=FM.filter(x=>x!==k).map(x=>[x,z.v[x]]),sol=z.v[k];
  return NUM({id:'bar_2',ep:'2.2',ud,sol,chk:{T:z.T,d:da.map(x=>x[1])},fig:fig('barras',{casos:[casoB('ahora',da)],u:ud,total:z.T}),
    q:s[0]+', tiene '+da.map(x=>u(x[1],ud)+' de energía '+x[0]).join(' y ')+'. El total es '+u(z.T,ud)+'. '+ASK[k],errs:errB(z.T,da.map(x=>x[1]),sol),pasos:resta(z.T,da,sol,k,ud)})};
const gBm=r=>{const z=tres(r),s=pick(r,[['Una vagoneta sale en reposo','kJ'],['Un columpio se suelta en reposo desde lo alto','J'],['Un monopatín se deja caer en reposo por una rampa','J']]),ud=s[1],k=pick(r,FM),da=FM.filter(x=>x!==k).map(x=>[x,z.v[x]]),sol=z.v[k],T=z.T;
  return NUM({id:'bar_m',ep:'2.2',ud,sol,chk:{T,d:da.map(x=>x[1])},fig:fig('barras',{casos:[casoB('al salir',[['potencial',T]]),casoB('después',da)],u:ud,total:T}),
    q:s[0]+' con '+u(T,ud)+' de energía potencial. Más adelante tiene '+da.map(x=>u(x[1],ud)+' de energía '+x[0]).join(' y ')+'. En ese momento, '+ASK[k].replace('¿C','¿c'),errs:errB(T,da.map(x=>x[1]),sol),
    pasos:['Al salir está en reposo: el total es '+u(T,ud)+', todo potencial.'].concat(resta(T,da,sol,k,ud))})};
const CIMA=['Seguro que no llega','Con estos datos no se puede saber'];
const gCima=r=>{const h=R(r,6,20),L=sh(r,[h,h+R(r,1,4),h-R(r,1,2),h-R(r,3,5)]);
  return MUL({id:'cima',ep:'2.2',chk:{h,L},fig:fig('perfil',{h:[h,0],pos:0}),
    q:'Una vagoneta sale en reposo a '+u(h,'m')+' de altura, sin motor y <b>con rozamiento</b> (no se sabe cuánto). Después del valle hay una sola cima. Piensa en cada altura por separado.',
    rows:L.map(x=>({txt:'Cima de '+u(x,'m'),ops:CIMA,sol:x>=h?0:1,why:x>=h?'Es igual o más alta que la salida y parte de la energía ya es térmica.':'Es más baja que la salida, pero depende de cuánto roce.'}))})};
const gBote=r=>{const E=5*R(r,8,24),t1=M5(r,E*.05,E*.3-5),t2=M5(r,t1+5,E*.3),p1=E-t1,p2=E-t2,v=R(r,0,2),obj=pick(r,['un balón','una pelota de goma','una pelota de baloncesto']);
  const sol=[t1,t2,t2-t1][v],preg=['¿Cuánta energía es ya térmica cuando está arriba tras el primer bote?','¿Cuánta energía es ya térmica cuando está arriba tras el segundo bote?','¿Cuánta energía pasa a térmica entre lo alto del primer bote y lo alto del segundo?'][v];
  return NUM({id:'bote',ep:'2.3',ud:'J',sol,chk:{E,p1,p2,v},fig:fig('barras',{casos:[casoB('al soltar',[['potencial',E]]),casoB('bote 1',[['potencial',p1]]),casoB('bote 2',[['potencial',p2]])],u:'J',total:E}),
    q:'Se suelta '+obj+' con '+u(E,'J')+' de energía potencial. En lo más alto tras el primer bote tiene '+u(p1,'J')+' de potencial y, tras el segundo, '+u(p2,'J')+'. '+preg,
    errs:[[[p1,p2,p2][v],'Eso es la potencial que queda arriba. La térmica es lo que falta hasta el total.','N2'],[0,'La energía que falta no desaparece: es térmica.','N1'],[[E+p1,E+p2,p1+p2][v],'Se resta, no se suma.','N1'],[v===2?t2:v===1?t2-t1:t2,v===2?'Esa es la térmica desde que se soltó. Se pide solo la del segundo tramo.':'Mira bien de qué bote se pregunta.']],
    pasos:['Arriba está quieta un instante: no hay cinética.','El total no cambia: '+u(E,'J')+'.',[u(E,'J')+' − '+u(p1,'J'),u(E,'J')+' − '+u(p2,'J'),u(p1,'J')+' − '+u(p2,'J')][v]+' = '+u(sol,'J'),en(u(sol,'J'))+', repartidos por la pelota, el suelo y el aire.']})};
/* [aparatos, lo útil, artículo, partes útiles mínima y máxima (creíbles en un aparato real)] */
const APAR=[['bombillas','luz','La',.05,.5],['ventiladores','energía cinética del aire','El',.25,.7],['motores eléctricos','energía cinética','El',.5,.95]];
const gUtil=r=>{const x=pick(r,APAR),art=x[2],E=10*R(r,4,20),a=M5(r,E*x[3],E*x[4]);let b=a;while(b===a)b=M5(r,E*x[3],E*x[4]);
  const na=art+(a>b?' A':' B'),nb=art+(a>b?' B':' A');
  return OPC(r,{id:'util',ep:'2.3',fijo:true,chk:{E,a,b},q:'Se comparan dos '+x[0]+', A y B. A cada '+(art==='La'?'una':'uno')+' le llegan '+u(E,'J')+'. '+art+' A da '+u(a,'J')+' como '+x[1]+' y '+art.toLowerCase()+' B, '+u(b,'J')+'; el resto acaba como térmica. ¿Cuál aprovecha mejor la energía?',
    ops:[{h:art+' A',ok:a>b,m:'Compara cuánta energía útil da cada uno con la misma energía recibida.'},{h:art+' B',ok:b>a,m:'Compara cuánta energía útil da cada uno con la misma energía recibida.'},{h:'Igual A que B',m:'Reciben lo mismo y el total se conserva, pero la parte útil es distinta.'}],
    why:na+' da '+u(Math.max(a,b),'J')+' útiles y '+u(E-Math.max(a,b),'J')+' de térmica; '+nb.toLowerCase()+', '+u(Math.min(a,b),'J')+' útiles y '+u(E-Math.min(a,b),'J')+' de térmica.'})};

/* ================= 3 y 4 · fuentes, impactos, consumo ================= */
const FUE=[['el viento',0],['el gas natural',0],['el Sol',0],['el uranio',0],['el agua embalsada',0],['la biomasa',0],['el carbón',0],['el petróleo',0],['la energía cinética',1],['la energía química',1],['la energía radiante',1],['la energía nuclear',1],['la energía potencial',1],['la energía eléctrica',1],['la energía térmica',1]];
const gFue=r=>{const k=R(r,0,1),x=pick(r,FUE.filter(z=>z[1]===k));return OPC(r,{id:'fue',ep:'3',fijo:true,chk:{x:x[0]},q:cap(x[0])+': ¿es una fuente de energía o una forma de energía?',
  ops:opsDe(['Fuente','Forma'],k?'Forma':'Fuente',{Fuente:'Una fuente es un recurso natural. Esto es una forma en que se presenta la energía.',Forma:'Esto es un recurso natural del que se obtiene energía.'}),why:k?'Es una forma de energía, no un recurso.':'Es un recurso natural: una fuente.'})};
const REN=[['el Sol',1],['el viento',1],['el agua de los ríos y embalses',1],['las mareas',1],['el interior caliente de la Tierra',1],['la biomasa que se repone',1],['el carbón',0],['el petróleo',0],['el gas natural',0],['el uranio',0]];
const gRen=r=>{const k=R(r,0,1),x=pick(r,REN.filter(z=>z[1]===k));return OPC(r,{id:'ren',ep:'3',fijo:true,chk:{x:x[0]},q:cap(x[0])+': ¿es una fuente renovable o no renovable?',
  ops:opsDe(['Renovable','No renovable'],k?'Renovable':'No renovable'),why:k?'Se repone de forma natural a un ritmo suficiente.':'Se consume mucho más deprisa de lo que se forma.'})};
/* [nombre, figura, eslabones] */
const CEN=[['Una central de gas','fosil',['química','térmica','cinética','eléctrica']],['Una central nuclear','nuclear',['nuclear','térmica','cinética','eléctrica']],['Una central hidroeléctrica','hidro',['potencial','cinética','eléctrica']],['Un parque eólico','eolica',['cinética','eléctrica']],['Una placa fotovoltaica','solar',['radiante','eléctrica']]];
const gCen=r=>{const c=pick(r,CEN),ot=sh(r,CEN.filter(x=>x!==c)).slice(0,2);
  return OPC(r,{id:'cen',ep:'3.1',chk:{s:c[0]},fig:fig('central',{t:c[1]}),q:c[0]+'. ¿Por qué forma de energía empieza y cuál es su cadena?',
    ops:[{h:cadT(c[2]),ok:1},{h:c[2].join(' → '),m:'Falta la parte que acaba como térmica.'}].concat(ot.map(x=>({h:cadT(x[2]),m:'Esa cadena es de otra instalación. ¿Qué recurso usa esta?'}))),
    why:'Empieza en energía '+c[2][0]+': '+cadT(c[2])+'.'})};
const VF=['Gas natural','Nuclear','Eólica','Solar','Hidráulica'];
/* [fuente, texto, es inconveniente] */
const VEN=[[0,'emite CO₂ al producir electricidad',1],[1,'deja residuos radiactivos',1],[2,'solo produce cuando hace viento',1],[2,'puede afectar a las aves',1],[3,'no produce de noche',1],[4,'puede inundar valles',1],[4,'depende de la lluvia',1],
 [0,'está disponible a cualquier hora',0],[1,'da mucha energía sin emitir CO₂ al producir',0],[2,'no emite CO₂ al producir',0],[3,'no emite CO₂ al producir',0],[4,'se puede regular cuándo produce',0]];
const gVen=r=>{if(r()<.5){const L=sh(r,sh(r,[0,1,2,3,4]).slice(0,4).map(i=>pick(r,VEN.filter(x=>x[0]===i&&x[2]))));
    return MUL({id:'ven',ep:'3.2',chk:{m:1,t:L.map(x=>x[1])},q:'¿De qué fuente es cada inconveniente?',rows:L.map(x=>({txt:cap(x[1]),ops:VF,sol:x[0],why:'Es un inconveniente de la fuente '+VF[x[0]].toLowerCase()+'.'}))})}
  const L=sh(r,sh(r,VEN.filter(x=>x[2])).slice(0,2).concat(sh(r,VEN.filter(x=>!x[2])).slice(0,2)));
  return MUL({id:'ven',ep:'3.2',chk:{m:0,t:L.map(x=>VF[x[0]]+': '+x[1])},q:'¿Es una ventaja o un inconveniente?',rows:L.map(x=>({txt:VF[x[0]]+': '+x[1],ops:['Ventaja','Inconveniente'],sol:x[2],why:x[2]?'Es un coste o una limitación.':'Es un punto a su favor.'}))})};
const INV=['El Sol calienta la superficie de la Tierra','La superficie emite radiación infrarroja','Gases como el CO₂ absorben parte de esa radiación','Los gases la vuelven a emitir en todas direcciones, también hacia abajo'];
const gInv=r=>{let L=sh(r,[0,1,2,3]);if(L.join()==='0,1,2,3')L=[2,0,3,1];
  return MUL({id:'inv',ep:'4',chk:{t:L.map(i=>INV[i])},q:'Ordena los pasos del efecto invernadero.',rows:L.map(i=>({txt:INV[i],ops:['1.º','2.º','3.º','4.º'],sol:i,why:'La superficie se calienta, emite, los gases absorben y vuelven a emitir.'}))})};
/* [situación, medida correcta, [errores], porqué] */
const CON=[
 ['En casa hace calor de más con la calefacción puesta',"Ponerla a 21 °C y llevar ropa adecuada",['Abrir las ventanas sin apagarla','Dejarla a 25 °C también por la noche','Ponerla a 24 °C y estar en manga corta'],'Con 21 °C es suficiente; cada grado son cerca de un 7 % de la climatización.'],
 ['En verano se enciende el aire acondicionado','Ponerlo a 26 °C o más',['Ponerlo a 20 °C para que enfríe antes','Dejarlo encendido con las ventanas abiertas','Ponerlo a 22 °C todo el día'],'Cuanto menos se baja la temperatura, menos energía se usa.'],
 ['La tele pasa la noche con la luz piloto encendida','Apagarla del todo, sin dejarla en espera',['Dejarla en espera: así no consume','Bajar solo el volumen','Encender y apagar la pantalla varias veces'],'En espera sigue consumiendo un poco.'],
 ['Hay que cambiar una bombilla incandescente','Poner una LED',['Poner otra incandescente de más vatios','Dejarla encendida para que dure más','Poner dos incandescentes pequeñas'],'La LED da la misma luz con más de un 80 % menos de energía.']];
const gCon=r=>{const c=pick(r,CON);return OPC(r,{id:'con',ep:'4.1',chk:{s:c[0]},q:c[0]+'. ¿Qué medida ahorra más energía?',ops:[{h:c[1],ok:1}].concat(c[2].map(h=>({h,m:'Así se ahorra menos, o nada.'}))),why:c[3]})};

/* ================= Teoría V/F: [afirmación, verdadera, razón, epígrafe] ================= */
const TEO=[
 ['Un vaso tapado con hielo tiene la misma masa cuando el hielo funde.',1,'No entra ni sale materia.','1'],
 ['Un sistema cerrado no intercambia energía.',0,'No intercambia materia; energía, sí.','1'],
 ['El calor pasa del cuerpo frío al caliente.',0,'Por sí solo pasa del de mayor temperatura al de menor.','1.1'],
 ['Un cuerpo muy caliente tiene mucho calor.',0,'Tiene temperatura alta; el calor es energía que pasa.','1.1'],
 ['Si empujas una pared y no se mueve, no haces trabajo sobre ella.',1,'No hay desplazamiento.','1.1'],
 ['Al frotarte las manos se calientan por trabajo.',1,'Hay fuerza y desplazamiento.','1.1'],
 ['El kilovatio hora es una unidad de energía.',1,'Es lo que cobra la factura.','1.2'],
 ['Transferir y transformar energía es lo mismo.',0,'Transferir es cambiar de cuerpo; transformar, de forma.','2'],
 ['Una maceta quieta en un balcón no tiene energía.',0,'Tiene energía potencial.','2.1'],
 ['Una pila almacena energía química.',1,'La transforma en eléctrica al usarla.','2.1'],
 ['Una bombilla transforma toda la energía eléctrica en luz.',0,'Una parte acaba como térmica.','2.3'],
 ['La energía mecánica es la suma de cinética y potencial.',1,'Suma la de moverse y la de la altura o la deformación.','2.1'],
 ['Cuando una bici frena, su energía desaparece.',0,'Pasa a térmica en los frenos y el aire.','2.2'],
 ['Una bola colgada que se suelta sin empujar puede volver más alto.',0,'No tiene más energía que al salir.','2.2'],
 ['La energía total no cambia aunque haya rozamiento.',1,'Una parte pasa a térmica.','2.2'],
 ['Degradarse significa que hay menos energía.',0,'Hay la misma, menos aprovechable.','2.3'],
 ['La electricidad es una fuente de energía.',0,'Hay que producirla a partir de un recurso.','3'],
 ['El viento es una fuente renovable.',1,'Se repone de forma natural.','3.2'],
 ['El uranio es un combustible fósil.',0,'Es un metal que se extrae de minerales; no procede de seres vivos ni arde en el reactor.','3.1'],
 ['Una central hidroeléctrica y una de gas mueven una turbina.',1,'Una con agua y otra con vapor o gases.','3.1'],
 ['Las energías renovables no tienen ningún impacto.',0,'Tienen menos, pero ocupan terreno y usan materiales.','3.2'],
 ['Sin efecto invernadero la Tierra sería mucho más fría.',1,'Es natural y necesario.','4'],
 ['Quemar gas natural emite CO₂.',1,'Es un combustible fósil.','4'],
 ['Un aparato en espera no consume.',0,'Sigue consumiendo un poco.','4.1']];
const BL=e=>/^1/.test(e)?1:e==='2'||e==='2.1'?2:/^2/.test(e)?3:4;
const gTeo=(r,op)=>{const nf=op&&op.fuera||(()=>false),B=TEO.filter(x=>!nf(x[3])),S=sh(r,sh(r,B.filter(x=>x[1])).slice(0,2).concat(sh(r,B.filter(x=>!x[1])).slice(0,2)));
  return MUL({id:'teoria',ep:'-',chk:{t:S.map(x=>x[0])},q:'¿Verdadero o falso? Piensa el porqué de cada una.',rows:S.map(x=>({txt:x[0],ops:['Verdadero','Falso'],sol:x[1]?0:1,why:x[2],blq:BL(x[3])}))})};
/* Argumentación: [afirmación, respuesta modelo, correcta, epígrafe, sirve para el simulacro] */
const ARG=[
 ['Una pelota que se ha parado demuestra que la energía no se conserva','No tiene razón. La energía sigue, como térmica del suelo, la pelota y el aire. El total es el mismo, pero es menos aprovechable.',0,'2.3',1],
 ['Un libro quieto en una estantería alta no tiene energía','No tiene razón. No tiene energía cinética, pero sí potencial; al caer se transforma.',0,'2.1',1],
 ['Si dejo la nevera abierta, enfrío la cocina','No tiene razón. La nevera saca energía de dentro y la cede por detrás, junto con la eléctrica que toma del enchufe: la cocina acaba más caliente.',0,'1.1',0],
 ['Una placa solar no contamina, así que no tiene ningún impacto','No tiene razón. Al funcionar no emite CO₂, pero fabricarla e instalarla consume materiales, energía y terreno.',0,'3.2',1],
 ['En una montaña rusa sin motor, si la vagoneta sale en reposo, la segunda cima tiene que ser más baja que la salida para que la supere','Tiene razón. Con rozamiento, parte de la energía es ya térmica y no puede volver tan alto como al salir.',1,'2.2',1],
 ['Una bañera de agua tibia puede tener más energía térmica que una taza de té hirviendo','Tiene razón. En la bañera hay muchísima más agua.',1,'1.1',1],
 ['El calor y el trabajo se parecen en algo: los dos pasan energía de un cuerpo a otro','Tiene razón. El calor, por una diferencia de temperatura; el trabajo, por una fuerza con desplazamiento.',1,'1.1',1],
 ['Sin efecto invernadero, la Tierra estaría mejor','No tiene razón. Estaría helada; el problema es su aumento.',0,'4',1]];

/* ================= catálogo ================= */
const LISTA=[
 ['sis','1','Sistemas: abierto, cerrado o aislado',1,gSis],['masa','1','La balanza: ¿cambia la masa?',1,gMasa],
 ['caltra','1.1','¿Calor o trabajo?',1,gCaltra],['sent','1.1','Calor: quién cede y cuándo se para',1,gSent],['trab','1.1','¿Se hace trabajo?',2,gTrab],['unid','1.2','Unidades de energía',1,gUnid],
 ['tt','2','¿Transferir o transformar?',1,gTt],['forma','2.1','Formas de energía',1,gForma],['cad','2.1','Elegir la cadena de energía',2,gCad],['cad_h','2.1','Completar la cadena',2,gCadH],
 ['bar_1','2.2','Barras: la que falta',1,gB1],['bar_2','2.2','Barras: tres formas',2,gB2],['bar_m','2.2','Barras: dos momentos',3,gBm],['cima','2.2','Montaña rusa: ¿a qué cima no llega?',2,gCima],
 ['bote','2.3','La pelota que bota',2,gBote],['util','2.3','¿Cuál aprovecha más?',1,gUtil],
 ['fue','3','¿Fuente o forma?',1,gFue],['ren','3','¿Renovable o no?',1,gRen],['cen','3.1','Centrales y sus cadenas',2,gCen],['ven','3.2','Ventajas e inconvenientes',1,gVen],
 ['inv','4','El efecto invernadero, en orden',1,gInv],['con','4.1','Consumo responsable',1,gCon],
 ['teoria','-','Teoría: verdadero o falso',1,gTeo]].map(x=>({id:x[0],ep:x[1],nom:x[2],niv:x[3],gen:x[4]}));
/* texto plano para papel: fracciones como a / b */
const plano=h=>String(h).replace(/<span class="fr4"[^>]*><span[^>]*>(.*?)<\/span><span[^>]*>(.*?)<\/span><\/span>/g,(m,x,y)=>'('+x+') / ('+y+')').replace(/<[^>]+>/g,'').replace(/ /g,' ').replace(/\((\S+ ?\S*)\) \/ \((\S+ ?\S*)\)/g,'$1 / $2');
const API={LISTA,TEO,ARG,SISL,CALTRA,FORMAS,FN,CAD,CEN,TTL,FUE,REN,UD,UN,Z,fr,plano,gen:LISTA.reduce((o,x)=>{o[x.id]=x.gen;return o},{})};
if(root.UDH)root.UDH.P5=API;
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
