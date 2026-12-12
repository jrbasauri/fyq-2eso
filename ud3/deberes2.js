/* Deberes de la UD3 «El movimiento de los cuerpos» (FyQ 2.º ESO). Deberes 2 (d2): retrieval de B1 y B2 + práctica para cerrar B3 (MRU, tablas y gráficas s-t / v-t).
   Diseño: FQ_UD3_Deberes2_10.12.26.md. Cifras: solucionario F3 (A156.16, A156.18, A158.20, A158.21), Q157.1 y banco RP (rp_banco.js, ítems congelados con semilla).
   Sin cifras nuevas. Archivo propio: no toca deberes.js ni motor.js. Reutiliza el núcleo de d1 (UDH.D1: num, numU, nf, corrigeOpc, corrigeSel, resumen) y su CSS (d1*).
   Ítems: opc (una opción), sel (varios desplegables), calc (fórmula opcional + número + unidad). Calificación por intento, como d1. */
(function(){
'use strict';
const D1=(typeof window!=='undefined'&&window.UDH&&window.UDH.D1)||(typeof require!=='undefined'?require('./deberes.js'):null);
if(!D1)return;
const {numU,nf,corrigeOpc,corrigeSel,resumen}=D1;

/* ================= 1. CONTENIDO ================= */
const FR=(a,b)=>'<span class="d1fr"><span>'+a+'</span><span>'+b+'</span></span>';
const tabla=(filas,nota)=>'<div class="d2tb"><table>'+filas.map((f,i)=>'<tr>'+f.map((c,j)=>(j===0?'<th scope="row">':'<td>')+c+(j===0?'</th>':'</td>')).join('')+'</tr>').join('')+'</table></div>'+(nota?'<p class="muted">'+nota+'</p>':'');
const TB_LUIS=tabla([['Distancia (km)',30,60,90,120,150],['Tiempo (min)',20,40,60,80,100]]);
const TB_NAD=tabla([['Distancia (m)','0','2,1','4,2','6,3','8,4','10,5','12,6'],['Tiempo (s)',0,1,2,3,4,5,6]]);
const TB_ANA=tabla([['Distancia (m)',10,20,30,'…',100],['Tiempo (s)','1,25','2,5','3,75','…','12,5']],'La tabla sigue de 10 en 10 m hasta los 100 m: cada marca tarda 1,25 s más que la anterior.');

/* Retrieval de B1 y B2 (R1–R6) y P11: ítems del banco de RP (rp_banco.js) congelados con semilla fija */
const RB=[{"id":"R1","k":"opc","ep":"Ep. 1","q":"Desde un autobús en marcha, una pasajera dice que las farolas se mueven hacia atrás. ¿Tiene razón?","ops":[{"t":"Sí, respecto al autobús","ok":1},{"t":"No: el único que se mueve es el autobús","c":"unico"},{"t":"No: las farolas nunca se mueven","c":"absoluto"}],"pis":{"unico":"Que el autobús se mueva respecto al suelo no impide que, respecto a él, las farolas cambien de posición.","absoluto":"Respecto al suelo están quietas, pero respecto al autobús su posición cambia: se mueven."},"sol":"<b>Sí, respecto al autobús</b>. Reposo y movimiento dependen de la referencia: respecto al autobús, la posición de las farolas cambia.","solT":"Sí, respecto al autobús"},{"id":"R2","k":"opc","ep":"Ep. 2","q":"Desde el origen, un punto está 2 cuadros a la derecha y 8 hacia arriba. ¿Cuál es su posición?","ops":[{"t":"<b style=\"color:#1d4ed8\">(2, 8)</b>","ok":1},{"t":"A 10 cuadros del origen","c":"suma"},{"t":"<b style=\"color:#1d4ed8\">(8, 2)</b>","c":"orden"}],"pis":{"suma":"Sumar los cuadros da la longitud de un camino, no la posición. Hacen falta las dos coordenadas.","orden":"Primero va la x (derecha) y después la y (arriba): (2, 8), no al revés."},"sol":"<b><b style=\"color:#1d4ed8\">(2, 8)</b></b>. Primero x (a la derecha) y luego y (hacia arriba): (2, 8).","solT":"(2, 8)"},{"id":"R3","k":"opc","ep":"Ep. 2.1","q":"Andas 350 m en línea recta y vuelves 250 m por el mismo camino. ¿Desplazamiento y distancia recorrida?","ops":[{"t":"Desplazamiento 100 m · distancia <b style=\"color:#000\">100 m</b>","c":"resta"},{"t":"Desplazamiento 600 m · distancia <b style=\"color:#000\">600 m</b>","c":"igual"},{"t":"Desplazamiento 100 m · distancia <b style=\"color:#000\">600 m</b>","ok":1}],"pis":{"resta":"La distancia recorrida suma ida y vuelta: 350 + 250 = 600 m.","igual":"El desplazamiento va de la salida a la llegada: 350 − 250 = 100 m. Solo la distancia suma la vuelta."},"sol":"<b>Desplazamiento 100 m · distancia <b style=\"color:#000\">600 m</b></b>. Desplazamiento (salida → llegada): 350 − 250 = 100 m. Distancia: <b style=\"color:#000\">s = 350 + 250 = 600 m</b>.","solT":"Desplazamiento 100 m · distancia 600 m"},{"id":"R4","k":"opc","ep":"Ep. 3.1","q":"Un coche va <b style=\"color:#c2410c\">4 horas</b> a <b style=\"color:#7e22ce\">120 km/h</b> y luego <b style=\"color:#c2410c\">1 hora</b> a <b style=\"color:#7e22ce\">90 km/h</b>. ¿Cuál es su velocidad media?","ops":[{"t":"<b style=\"color:#7e22ce\">105 km/h</b>","c":"media"},{"t":"<b style=\"color:#7e22ce\">114 km/h</b>","ok":1},{"t":"<b style=\"color:#7e22ce\">285 km/h</b>","c":"ntramos"}],"pis":{"media":"Eso es la media de las velocidades. Con tiempos distintos no vale: distancia total entre tiempo total.","ntramos":"Has dividido entre los 2 tramos; hay que dividir entre el tiempo total: 5 h."},"sol":"<b><b style=\"color:#7e22ce\">114 km/h</b></b>. <b style=\"color:#000\">s = 120 × 4 + 90 × 1 = 570 km</b>; <b style=\"color:#c2410c\">t = 4 + 1 = 5 h</b>. v<sub>m</sub> = <span class=\"d1fr\"><span><b style=\"color:#000\">570 km</b></span><span><b style=\"color:#c2410c\">5 h</b></span></span> = <b style=\"color:#7e22ce\">114 km/h</b>.","solT":"114 km/h"},{"id":"R5","k":"opc","ep":"Ep. 3.2","q":"Un coche hace <b style=\"color:#000\">45 km</b> en <b style=\"color:#c2410c\">30 min</b> con una parada. Su velocidad media es <b style=\"color:#7e22ce\">90 km/h</b>. ¿Fue siempre a esa velocidad?","ops":[{"t":"No: la instantánea cambió; 90 km/h es la media","ok":1},{"t":"Sí: la media es su velocidad todo el rato","c":"cte"},{"t":"No: nunca pasó de 90 km/h","c":"nunca"}],"pis":{"cte":"En la parada su velocidad instantánea fue 0. La media no es la velocidad de cada instante.","nunca":"Si paró un rato, para tener una media de 90 km/h tuvo que ir más rápido en otros momentos."},"sol":"<b>No: la instantánea cambió; 90 km/h es la media</b>. La media resume el viaje (v<sub>m</sub> = s / t); la instantánea cambia: en la parada vale 0.","solT":"No: la instantánea cambió; 90 km/h es la media"},{"id":"R6","k":"opc","ep":"Ep. 3.3","q":"Un coche recorre <b style=\"color:#000\">320 km</b> en <b style=\"color:#c2410c\">2 h 40 min</b>. ¿Cuál es su velocidad media?","ops":[{"t":"<b style=\"color:#7e22ce\">2 km/h</b>","c":"enmin"},{"t":"<b style=\"color:#7e22ce\">120 km/h</b>","ok":1},{"t":"<b style=\"color:#7e22ce\">160 km/h</b>","c":"sinmin"}],"pis":{"enmin":"Has dividido entre 160 min: así no sale en km/h. Pasa antes el tiempo a horas.","sinmin":"Te has olvidado de los 40 min: el tiempo es 2 h y 40 min, no 2 h."},"sol":"<b><b style=\"color:#7e22ce\">120 km/h</b></b>. <b style=\"color:#c2410c\">t = 2 + <span class=\"d1fr\"><span>2</span><span>3</span></span> = <span class=\"d1fr\"><span>8</span><span>3</span></span> h</b>. v<sub>m</sub> = <b style=\"color:#000\">320 km</b> : <b style=\"color:#c2410c\"><span class=\"d1fr\"><span>8</span><span>3</span></span> h</b> = <span class=\"d1fr\"><span>320 × 3</span><span>8</span></span> = <b style=\"color:#7e22ce\">120 km/h</b>.","solT":"120 km/h"},{"id":"P11","k":"opc","ep":"Ep. 4.2","q":"En un MRU, la gráfica s-t es una recta por el origen y por el punto (<b style=\"color:#c2410c\">5 s</b>, <b style=\"color:#000\">25 m</b>). ¿Qué velocidad lleva?","ops":[{"t":"<b style=\"color:#7e22ce\">25 m/s</b>","c":"lee"},{"t":"<b style=\"color:#7e22ce\">5 m/s</b>","ok":1},{"t":"<b style=\"color:#7e22ce\">0,2 m/s</b>","c":"inv"}],"pis":{"lee":"25 es la distancia (eje s), no la velocidad. La velocidad es la pendiente: s / t.","inv":"Has dividido al revés. La pendiente de la s-t es s / t."},"sol":"<b><b style=\"color:#7e22ce\">5 m/s</b></b>. Datos: <b style=\"color:#c2410c\">t = 5 s</b>, <b style=\"color:#000\">s = 25 m</b>. Fórmula: <b style=\"color:#7e22ce\">v</b> = <span class=\"d1fr\"><span><b style=\"color:#000\">s</b></span><span><b style=\"color:#c2410c\">t</b></span></span> (pendiente). Sustituir: <b style=\"color:#7e22ce\">v</b> = <span class=\"d1fr\"><span><b style=\"color:#000\">25 m</b></span><span><b style=\"color:#c2410c\">5 s</b></span></span>. Resolver: <b style=\"color:#7e22ce\">v = 5 m/s</b>.","solT":"5 m/s"}];
const rb=id=>RB.find(x=>x.id===id);

const CALC_DEF={F:'Antes de calcular, piensa qué te piden: ¿distancia, tiempo o velocidad? Mira qué datos tienes.',R:'Revisa la cuenta con calma: ¿qué operación une estos datos?',U:'El número está bien. Fíjate en la unidad del resultado.'};

const ITEMS_P=[
 {id:'P1',k:'calc',ep:'Ep. 4.1 · A156.16',q:'Los guepardos pueden mantener una velocidad de 115 km/h durante 500 m. Primero, pasa 115 km/h a m/s.',
  lab:'v =',us:['km/h','m/s','m','s','km','h'],u:'m/s',v:115/3.6,tol:.06,
  errs:[{v:414,c:'x36'},{v:115000,c:'k'},{v:115/60,c:'d60'}],
  pis:{x36:'Has multiplicado entre 3,6. De km/h a m/s el número baja: se divide entre 3,6 (o × 1.000 y ÷ 3.600).',k:'Has pasado los km a m, pero faltan las horas a segundos: hay que dividir entre 3.600.',d60:'Una hora no son 60 s, son 3.600 s. Y falta pasar los km a m (× 1.000).'},
  sol:'115 km/h × '+FR('1.000 m','1 km')+' × '+FR('1 h','3.600 s')+' = '+FR('115.000 m','3.600 s')+' ≈ <b>31,94 m/s</b>.',solT:'31,94 m/s'},
 {id:'P2',k:'calc',ep:'Ep. 4.1 · A156.16',q:'A 31,94 m/s, ¿cuánto tarda el guepardo en recorrer los 500 m? Elige la fórmula y calcula.',
  form:{ops:['t = s × v','t = '+FR('s','v'),'t = '+FR('v','s')],ok:1},
  lab:'t =',us:['s','min','h','m','m/s'],u:'s',v:500/(115/3.6),tol:.1,
  errs:[{v:500/115,c:'mez'},{v:500*115/3.6,c:'mult'},{v:(115/3.6)/500,c:'inv'}],
  pis:{F:'El tiempo es la distancia entre la velocidad. Si dudas, prueba con números fáciles: 100 m a 10 m/s tardan 10 s.',mez:'Has usado 115, que está en km/h, con 500 m. Usa los 31,94 m/s: la distancia y la velocidad tienen que ir en m y m/s.',mult:'Has multiplicado. Para el tiempo se divide la distancia entre la velocidad.',inv:'Has dividido al revés: v entre s. El tiempo es s entre v.'},
  sol:'t = '+FR('s','v')+' = '+FR('500 m','31,94 m/s')+' ≈ <b>15,7 s</b>.',solT:'15,7 s'},
 {id:'P3',k:'opc',ep:'Ep. 4 · A156.18 a)',q:'Luis apunta en el coche con su madre los datos de distancia y tiempo de la tabla. ¿Es un movimiento uniforme?',pre:TB_LUIS,
  ops:[{t:'No: la distancia recorrida va aumentando',c:'aum'},{t:'Sí: en cada 20 min recorre siempre 30 km',ok:1},{t:'Sí: porque en total recorre 150 km',c:'tot'}],
  pis:{aum:'La distancia aumenta en casi cualquier viaje. Lo que importa es si aumenta lo mismo en tiempos iguales.',tot:'El total no basta. Mira si en cada intervalo de 20 min recorre lo mismo.'},
  sol:'<b>Sí.</b> En cada 20 min recorre 30 km: el cociente s / t es constante (1,5 km/min), así que la velocidad no cambia.',solT:'Sí: 30 km cada 20 min'},
 {id:'P4',k:'opc',ep:'Ep. 4.2 · A158.21',q:'Un nadador es cronometrado en una competición (tabla). Si dibujas los puntos (t, s), ¿qué forma tiene la gráfica s-t? Si quieres comprobarlo, dibuja los puntos a mano en tu cuaderno.',pre:TB_NAD,
  ops:[{t:'Una recta horizontal',c:'hor'},{t:'Una curva que sube cada vez más deprisa',c:'cur'},{t:'Una recta que pasa por el origen',ok:1}],
  pis:{hor:'En la s-t, una recta horizontal significa que la distancia no cambia: el móvil está parado. Aquí s sube.',cur:'Una curva querría decir que recorre cada vez más por segundo. Mira la tabla: son siempre 2,1 m cada segundo.'},
  sol:'<b>Una recta que pasa por el origen.</b> Recorre 2,1 m cada segundo, así que s es proporcional a t y los puntos quedan alineados, empezando en (0, 0).',solT:'Recta por el origen'},
 {id:'P5',k:'calc',ep:'Ep. 4.2 · A158.21',q:'Con la tabla del nadador, calcula su velocidad.',pre:TB_NAD,
  lab:'v =',us:['m/s','m','s','km/h'],u:'m/s',v:2.1,tol:.005,
  errs:[{v:12.6*6,c:'mult'},{v:6/12.6,c:'inv'}],
  pis:{mult:'Has multiplicado. La velocidad es la distancia entre el tiempo.',inv:'Has dividido al revés: la distancia va arriba y el tiempo abajo.'},
  sol:'v = '+FR('s','t')+' = '+FR('12,6 m','6 s')+' = <b>2,1 m/s</b>. Cualquier intervalo da lo mismo: 2,1 m cada segundo.',solT:'2,1 m/s'},
 {id:'P6',k:'calc',ep:'Ep. 4.2 · A158.20 b)',q:'Ana entrena para una carrera de 100 m lisos. Su entrenador cronometra el tiempo en cada marca (tabla). ¿Qué velocidad lleva?',pre:TB_ANA,
  lab:'v =',us:['m/s','m','s','km/h'],u:'m/s',v:8,tol:.005,
  errs:[{v:1.25/10,c:'inv'},{v:12.5,c:'mult'}],
  pis:{inv:'Has dividido al revés: la distancia va arriba y el tiempo abajo.',mult:'Has multiplicado. La velocidad es la distancia entre el tiempo.'},
  sol:'v = '+FR('10 m','1,25 s')+' = <b>8 m/s</b>. Con cualquier marca sale lo mismo: 100 m / 12,5 s = 8 m/s.',solT:'8 m/s'},
 {id:'P7',k:'opc',ep:'Ep. 4.1 · A158.20 b)',q:'Con esa velocidad, ¿qué ecuación relaciona la distancia s (en m) con el tiempo t (en s)?',
  ops:[{t:'s = 8 + t',c:'suma'},{t:'s = 8 · t',ok:1},{t:'s = t / 8',c:'inv'}],
  pis:{suma:'Pruébala con un dato de la tabla: a los 2,5 s lleva 20 m, y 8 + 2,5 no da 20. La distancia es la velocidad por el tiempo.',inv:'Pruébala con un dato: a los 2,5 s lleva 20 m, y 2,5 / 8 no da 20.'},
  sol:'<b>s = 8 · t</b> (s en m, t en s). Es s = v · t con v = 8 m/s. Comprobación: a los 2,5 s, 8 · 2,5 = 20 m.',solT:'s = 8 · t'},
 {id:'P8',k:'calc',ep:'Ep. 4.1 · A158.20 c)',q:'Con la ecuación s = 8 · t, ¿qué distancia habría recorrido Ana a los 25 s? (En la carrera solo corre 100 m; imagina que mantuviera la velocidad.)',
  lab:'s =',us:['m','km','s','m/s'],u:'m',v:200,tol:.5,
  errs:[{v:8+25,c:'suma'},{v:25/8,c:'inv'}],
  pis:{suma:'No se suma: la ecuación es s = 8 · t, se multiplica.',inv:'Has dividido. En s = 8 · t, el 8 y el tiempo se multiplican.'},
  sol:'s = 8 · t = 8 m/s × 25 s = <b>200 m</b>.',solT:'200 m'},
 {id:'P9',k:'calc',ep:'Ep. 4.1 · A158.20 c)',q:'¿Y al cabo de un minuto? Ojo con las unidades de la ecuación.',
  lab:'s =',us:['m','km','s','min'],u:'m',v:480,tol:.5,
  errs:[{v:8,c:'min'},{v:8+1,c:'min'},{v:1/8,c:'inv'}],
  pis:{min:'En la ecuación, t va en segundos. Un minuto no es 1 s: ¿cuántos segundos tiene?',inv:'Has dividido. En s = 8 · t se multiplica, y con t en segundos.'},
  sol:'1 min = 60 s. s = 8 m/s × 60 s = <b>480 m</b>.',solT:'480 m'},
 {id:'P10',k:'sel',ep:'Ep. 4.2 · Q157.1',q:'Un tren va a 90 km/h constantes. ¿Cómo son sus gráficas s-t y v-t?',
  sels:[{k:'st',lab:'Gráfica s-t (distancia – tiempo)',ops:[{t:'Una recta horizontal',c:'hor'},{t:'Una recta inclinada que sale del origen',ok:1},{t:'Una curva',c:'cur'}]},
        {k:'vt',lab:'Gráfica v-t (velocidad – tiempo)',ops:[{t:'Una recta inclinada que sale del origen',c:'inc'},{t:'Una recta horizontal a 0 km/h',c:'cero'},{t:'Una recta horizontal a la altura de 90 km/h',ok:1}]}],
  pis:{hor:'En la s-t, horizontal es estar parado: la distancia no cambia. El tren avanza.',cur:'Si la velocidad es constante, recorre lo mismo en cada hora: la s-t es una recta, no una curva.',
       inc:'Esa es la forma de la s-t. En la v-t se dibuja la velocidad, y la velocidad no cambia: no sube.',cero:'A la altura de 0 km/h el tren estaría parado. Su velocidad es 90 km/h todo el rato.'},
  sol:'<b>s-t:</b> recta inclinada que sale del origen (la distancia crece lo mismo cada hora). <b>v-t:</b> recta horizontal a 90 km/h (la velocidad no cambia).',solT:'s-t: recta inclinada por el origen; v-t: recta horizontal a 90 km/h'}];
const P11=rb('P11');
const ITEMS_R=['R1','R2','R3','R4','R5','R6'].map(rb);
const A=ITEMS_R;
const B=ITEMS_P.slice(0,10).concat([P11]);
const ALL=A.concat(B);
const ORDEN=ALL.map(x=>({id:x.id}));
const MIN={R1:1,R2:1,R3:1.5,R4:2,R5:1.5,R6:2,P1:2,P2:2.5,P3:1.5,P4:1,P5:2,P6:1.5,P7:1,P8:1.5,P9:2,P10:1.5,P11:1.5};

/* ================= 2. CORRECCIÓN DE «calc» (pura) ================= */
/* r={f,rv,ru}. Códigos por casilla: fo (fórmula, F), rv (número: código del error típico o R), ru (unidad, U). Falta algo → {fmt:true} */
function corrigeCalc(it,r){
  if(it.form&&(r.f===''||r.f==null))return{fmt:true};
  const N=numU(r.rv);if(N.v===null||!r.ru)return{fmt:true};
  const cas={};
  if(it.form&&+r.f!==it.form.ok)cas.fo='F';
  if(!(Math.abs(N.v-it.v)<=it.tol)){let c='R';for(const e of(it.errs||[]))if(Math.abs(N.v-e.v)<=Math.max(Math.abs(e.v)*.02,it.tol)){c=e.c;break}cas.rv=c}
  if(r.ru!==it.u||(N.u&&N.u!==it.u))cas.ru='U';
  const codes=[];['fo','rv','ru'].forEach(c=>{if(cas[c]&&codes.indexOf(cas[c])<0)codes.push(cas[c])});
  const ok=!codes.length;return{ok,cas,codes,cod:ok?'ok':codes[0]}}
function califica(it,v){if(it.k==='opc')return corrigeOpc(it,v.o);if(it.k==='sel')return corrigeSel(it,v);return corrigeCalc(it,v)}
function pista(it,res){if(it.k==='opc'||it.k==='sel')return it.pis[res.cod];return(it.pis&&it.pis[res.cod])||CALC_DEF[res.cod]||CALC_DEF.R}

const D2={ITEMS:ALL,A,B,ORDEN,MIN,corrigeCalc,califica,pista};
if(typeof module!=='undefined'&&module.exports)module.exports=D2;
if(typeof window==='undefined'||!window.UDH)return;

/* ================= 3. REGISTRO EN EL MOTOR ================= */
const UDH=window.UDH,APP=window.APP||{},ID=APP.id||'fq-ud3';
const ITEMS=ALL.map(it=>({id:it.id,tipo:'num',et:it.id+'. '+it.q,solT:it.solT,proc:'<p>'+it.sol+'</p>'}));
const INTRO='<p><b>Unos 30 minutos.</b> Parte A: repaso de lo que ya sabes (unos 9 min). Parte B: práctica del movimiento uniforme y de las gráficas (unos 18 min). Puedes hacerlo en dos veces: tus respuestas se guardan en este móvil u ordenador.</p>'+
 '<p>Haz las cuentas en tu cuaderno. Después contesta aquí y pulsa «Comprobar: estoy seguro» o «Comprobar: lo dudo». Si fallas, sale una pista y tienes otro intento; si vuelves a fallar, sale la solución.</p>'+
 '<p><b>Cuenta que lo intentes, no que aciertes.</b> Solo resta dejar apartados sin intentar.</p>';
UDH.deber({id:'d2',titulo:'Jueves 10 de diciembre',ref:'El movimiento: Deberes 2 (repaso y práctica del MRU y las gráficas)',
  mandado:'2026-12-10',desde:'2026-12-10T00:00',plazo:'2026-12-13T23:59',sinReg:1,intro:INTRO,items:ITEMS});

/* ================= 4. PÁGINA DE TRABAJO ================= */
let TEST=false;try{TEST=sessionStorage.getItem(ID+'-test')==='1'||(location.hash||'').toLowerCase()==='#test'}catch(e){}
const KEY=(TEST?ID+'-test:':'')+ID+'-d2v';
const lee=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object'&&v.it)return v}catch(e){}return{ini:0,fin:0,it:{}}};
let E=lee();
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(E))}catch(e){}};
const borraTodo=()=>{try{localStorage.removeItem(KEY)}catch(e){}return{ini:0,fin:0,it:{}}};
const grupo=()=>{const g=document.getElementById('deb-grupo');if(g)return g.value;try{return(JSON.parse(localStorage.getItem((TEST?ID+'-test:':'')+ID+'-alumno'))||{}).g||''}catch(e){return''}};
const hechos=()=>ALL.filter(x=>E.it[x.id]&&E.it[x.id].n).length;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const CSS=`
.d2raiz{display:flex;flex-direction:column;gap:.9rem}
.d2tb{overflow-x:auto;max-width:100%}
.d2tb table{border-collapse:collapse;font-size:1rem}
.d2tb th,.d2tb td{border:1px solid var(--line);padding:.2rem .4rem;text-align:center;white-space:nowrap}
.d2tb th{text-align:left;background:var(--surface)}
.d2pre{display:flex;flex-direction:column;gap:.3rem;margin-bottom:.6rem}
.d2form{display:flex;flex-direction:column;gap:.35rem}`;
function estilo(){if(document.getElementById('d2css'))return;const s=document.createElement('style');s.id='d2css';s.textContent=CSS;document.head.appendChild(s)}

const selU=(cls,v,lab,lista)=>'<select class="'+cls+'" aria-label="'+lab+'"><option value="">—</option>'+lista.map(u=>'<option'+(u===v?' selected':'')+'>'+u+'</option>').join('')+'</select>';
const inpN=(cls,v,lab)=>'<input type="text" inputmode="decimal" autocomplete="off" class="d1n '+cls+'" aria-label="'+lab+'" value="'+esc(v)+'">';

function cuerpoOpc(it,v){return(it.pre?'<div class="d2pre">'+it.pre+'</div>':'')+'<div class="d1ops" role="radiogroup">'+it.ops.map((o,i)=>'<label><input type="radio" name="d2-'+it.id+'" value="'+i+'"'+(v&&v.o!==''&&v.o!=null&&+v.o===i?' checked':'')+'><span>'+o.t+'</span></label>').join('')+'</div>'}
function cuerpoSel(it,v){return'<div class="d1sels">'+it.sels.map(s=>'<label>'+s.lab+'<select data-s="'+s.k+'"><option value="">Elige…</option>'+s.ops.map((o,i)=>'<option value="'+i+'"'+(v&&v[s.k]!==undefined&&v[s.k]!==''&&+v[s.k]===i?' selected':'')+'>'+o.t+'</option>').join('')+'</select></label>').join('')+'</div>'}
function cuerpoCalc(it,v){v=v||{};
  return(it.pre?'<div class="d2pre">'+it.pre+'</div>':'')+'<div class="d1pasos">'+
   (it.form?'<div class="d1paso" data-c="fo"><b>Fórmula</b><span class="d1fo">'+it.form.ops.map((f,i)=>'<label><input type="radio" name="d2f-'+it.id+'" value="'+i+'"'+(v.f!==undefined&&v.f!==''&&+v.f===i?' checked':'')+'>'+f+'</label>').join('')+'</span></div>':'')+
   '<div class="d1paso" data-c="rv"><b>Resultado</b><span>'+it.lab+'</span>'+inpN('d1-rv',v.rv,'Resultado')+selU('d1-ru',v.ru,'Unidad del resultado',it.us)+'</div></div>'}
const val=(sec,sel)=>{const e=sec.querySelector(sel);return e?e.value:''};
function leeResp(it,sec){
  if(it.k==='opc'){const r=sec.querySelector('input[type=radio]:checked');return{o:r?r.value:''}}
  if(it.k==='sel'){const o={};sec.querySelectorAll('select[data-s]').forEach(s=>{o[s.dataset.s]=s.value});return o}
  const f=sec.querySelector('input[name="d2f-'+it.id+'"]:checked');return{f:f?f.value:'',rv:val(sec,'.d1-rv'),ru:val(sec,'.d1-ru')}}

function marcaMal(it,sec,res){sec.querySelectorAll('.d1mal').forEach(e=>e.classList.remove('d1mal'));if(!res||!res.cas)return;
  Object.keys(res.cas).forEach(k=>{let el=null;
    if(it.k==='sel')el=sec.querySelector('select[data-s="'+k+'"]');
    else if(k==='ru')el=sec.querySelector('.d1-ru');else if(k==='rv')el=sec.querySelector('.d1-rv');else el=sec.querySelector('[data-c="'+k+'"]');
    if(el)el.classList.add('d1mal')})}

function pintaItem(it,sec){const x=E.it[it.id]||{},fb=sec.querySelector('.d1fb'),bt=sec.querySelector('.d1btns'),fin=x.ok||x.n>=2;
  const cuerpo=sec.querySelector('.d1cu');
  if(fin){cuerpo.querySelectorAll('input,select,button').forEach(e=>e.disabled=true)}
  if(!x.n){bt.innerHTML='<button type="button" class="btn pri" data-a="S">Comprobar: estoy seguro</button><button type="button" class="btn" data-a="D">Comprobar: lo dudo</button>';fb.hidden=true}
  else if(x.ok){bt.innerHTML='';fb.hidden=false;fb.className='d1fb ok';fb.innerHTML='Correcto.'}
  else if(x.n>=2){bt.innerHTML='';fb.hidden=false;fb.className='d1fb sol';fb.innerHTML=(x.ns?'<b>Aquí tienes la solución.</b>':'<b class="cno">No es correcto.</b> Solución:')+'<div>'+it.sol+'</div><p class="muted">Repásala en tu cuaderno.</p>'}
  else{bt.innerHTML='<button type="button" class="btn pri" data-a="2">Comprobar</button><button type="button" class="btn" data-a="NS">No lo sé, necesito ayuda</button>';
    fb.hidden=false;fb.className='d1fb pis';fb.innerHTML='<b class="cno">No es correcto.</b> Pista: '+(x.pis||'')}}

function toca(){const n=Date.now();if(!E.ini)E.ini=n;E.fin=n}
function montaItem(it,sec){const x=E.it[it.id]||{},v=x.v;
  sec.querySelector('.d1cu').innerHTML=it.k==='opc'?cuerpoOpc(it,v):it.k==='sel'?cuerpoSel(it,v):cuerpoCalc(it,v);
  if(x.n&&!x.ok&&x.n<2&&x.res)marcaMal(it,sec,x.res);
  pintaItem(it,sec)}

function accion(it,sec,a){const x=E.it[it.id]||(E.it[it.id]={});if(x.ok||x.n>=2)return;const fb=sec.querySelector('.d1fb');
  if(a==='NS'){x.n=2;x.c2='NS';x.ns=1;toca();guarda();pintaItem(it,sec);marcaMal(it,sec,null);estado();return}
  const v=leeResp(it,sec);const res=califica(it,v);
  if(res.fmt){fb.hidden=false;fb.className='d1fb av';fb.textContent=it.k==='calc'?'Falta algo: elige la fórmula (si la hay), escribe un número y elige la unidad.':'Elige una respuesta en cada casilla antes de comprobar.';return}
  x.v=v;const cod=res.ok?'ok':res.codes.join('.');
  if(!x.n){x.n=1;x.c1=cod;x.cf=a}else{x.n=2;x.c2=cod}
  if(res.ok)x.ok=1;else{x.pis=pista(it,res);x.res={cas:res.cas}}
  toca();guarda();montaItem(it,sec);
  if(!res.ok&&x.n<2)marcaMal(it,sec,res);else marcaMal(it,sec,null);estado()}

let EL=null;
function estado(){if(!EL)return;const g=grupo(),h=hechos(),tot=ALL.length;
  const falta=!g?'Falta elegir tu grupo (arriba, en «Tu grupo»).':!h?'Falta comprobar al menos un apartado.':!APP.formDeberes?'Todavía no hay formulario: pulsa «Copiar resumen».':'';
  EL.est.textContent='Has intentado '+h+' de '+tot+' apartados.'+(h<tot?' Los que dejes sin intentar restan.':'')+(falta?' '+falta:'');EL.est.classList.toggle('dfalta',!!falta);
  const r=g&&h?resumen(ID,'d2',ORDEN,g,E):'',rp=g&&h?resumen(ID,'d2',ORDEN,g,E,true):'';EL.cod.value=EL.modoP?rp:r;
  if(!falta&&r){EL.env.href=APP.formDeberes+encodeURIComponent(r);EL.par.href=APP.formDeberes+encodeURIComponent(rp)}else{EL.env.removeAttribute('href');EL.par.removeAttribute('href')}EL.falta=falta}

function transforma(app){
  estilo();
  const stk=[...app.querySelectorAll(':scope > .stack')].find(s=>s.querySelector('section.item'));
  const ent=(app.querySelector('#deb-enviar')||{}).closest?app.querySelector('#deb-enviar').closest('.card'):null;
  if(!stk||!ent)return;
  stk.hidden=true;ent.hidden=true;app.querySelectorAll('[data-borra]').forEach(b=>b.hidden=true);
  const raiz=document.createElement('div');raiz.className='d2raiz';
  const sec=it=>'<section class="card d1it" data-id="'+it.id+'"><span class="d1ep">'+it.id+' — '+it.ep+'</span><p class="d1q">'+it.q+'</p><div class="d1cu"></div><div class="d1btns"></div><div class="d1fb" hidden aria-live="polite"></div></section>';
  raiz.innerHTML='<div class="card d1borra"><p><b>¿Otra persona ha hecho ya los deberes en este ordenador o móvil?</b> Pulsa el botón para borrar todas las respuestas y empezar de cero. No se puede deshacer. Comprueba también que arriba está elegido tu grupo.</p><p><button type="button" class="btn d1bor">🗑 BORRAR TODAS LAS RESPUESTAS</button></p></div>'+
    '<h2 class="d1h">Parte A. Repaso (unos 9 min)</h2><div class="card"><p>Preguntas cortas de lo que ya has visto: reposo y movimiento, posición, desplazamiento y velocidad. Intenta contestar sin mirar el cuaderno.</p></div>'+A.map(sec).join('')+
    '<h2 class="d1h">Parte B. Práctica del movimiento uniforme (unos 18 min)</h2><div class="card"><p><b>Recuerda:</b> en un MRU la velocidad no cambia, <b>s = v · t</b> y <b>t = s / v</b>. Haz las cuentas en el cuaderno, con las unidades.</p></div>'+B.map(sec).join('')+
    '<div class="card stack"><h2>Entrega</h2><p class="d1est"></p><p class="presets"><a class="btn pri d1env" target="_blank" rel="noopener">Empezar entrega</a><a class="btn d1par" target="_blank" rel="noopener">Empezar entrega parcial</a><button type="button" class="btn d1cop">Copiar resumen</button></p><p class="dfalta d1av" hidden></p>'+
    '<p class="muted">Estos botones <b>no entregan nada</b>: abren un formulario con tu resumen ya escrito. La entrega se hace cuando escribes tu nombre y primer apellido y pulsas «Enviar». «Empezar entrega parcial» es para cuando tengas que irte sin terminar: entrega lo que llevas hecho. Si el resumen sale vacío, pulsa «Copiar resumen» y pégalo tú.</p>'+
    '<label class="lab">Tu resumen<input class="cod d1cod" type="text" readonly></label></div>';
  stk.parentNode.insertBefore(raiz,stk);
  EL={est:raiz.querySelector('.d1est'),env:raiz.querySelector('.d1env'),par:raiz.querySelector('.d1par'),cod:raiz.querySelector('.d1cod'),av:raiz.querySelector('.d1av')};
  ALL.forEach(it=>{const s=raiz.querySelector('.d1it[data-id="'+it.id+'"]');montaItem(it,s);
    s.querySelector('.d1btns').addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(b)accion(it,s,b.dataset.a)})});
  const av=t=>{EL.av.textContent=t;EL.av.hidden=!t};
  [[EL.env,false],[EL.par,true]].forEach(([b,p])=>b.addEventListener('click',ev=>{EL.modoP=p;estado();if(EL.falta){ev.preventDefault();av(EL.falta);return}
    av((p?'Entrega PARCIAL (lo que llevas hecho hasta ahora). Se abre el formulario: ':'Se abre el formulario: ')+'escribe tu nombre y primer apellido en el formulario y pulsa «Enviar».'+(p?' Cuando termines, usa «Empezar entrega» para entregarlo todo.':''))}));
  raiz.querySelector('.d1cop').onclick=()=>{estado();if(!EL.cod.value){av(EL.falta);return}const man=()=>{EL.cod.focus();EL.cod.select();av('Selecciona el texto de «Tu resumen» y cópialo a mano.')};
    try{navigator.clipboard.writeText(EL.cod.value).then(()=>av('Resumen copiado.'),man)}catch(e){man()}};
  const g=document.getElementById('deb-grupo');if(g)g.addEventListener('change',estado);
  const bor=raiz.querySelector('.d1bor');let tBor=0;
  bor.onclick=()=>{if(!bor.classList.contains('d1conf')){bor.classList.add('d1conf');bor.textContent='¿Seguro? Pulsa otra vez para BORRAR TODO';clearTimeout(tBor);
      tBor=setTimeout(()=>{bor.classList.remove('d1conf');bor.textContent='🗑 BORRAR TODAS LAS RESPUESTAS'},6000);return}
    clearTimeout(tBor);E=borraTodo();raiz.remove();EL=null;transforma(app);try{window.scrollTo(0,0)}catch(e){}
    const nr=app.querySelector('.d2raiz .d1borra p');if(nr)nr.insertAdjacentHTML('afterend','<p class="d1fb ok">Respuestas borradas. Puedes empezar de cero.</p>')};
  estado()}

function revisa(){const app=document.getElementById('app');if(!app)return;const h=(location.hash||'').slice(1);
  if(h==='deberes-d2'&&!app.querySelector('.d2raiz')){E=lee();transforma(app)}
  else if(h==='deberes'){const c=app.querySelector('[data-d="d2"]');if(c){E=lee();const m=[...c.querySelectorAll('.muted')].pop(),t=hechos()+' de '+ALL.length+' apartados comprobados';if(m&&m.textContent!==t)m.textContent=t}}
  if(h!=='deberes-d2')EL=null}
UDH.D2=D2;
const app0=document.getElementById('app');
if(app0)try{new MutationObserver(revisa).observe(app0,{childList:true})}catch(e){}
})();
