/* Deberes de la UD5 «La energía» (FyQ 2.º ESO). D1 (tras B2), D2 (tras B3) y D3 (tras B4).
   Preparados pero sin publicar: grupos:[]. Para mandar una entrega, pon sus grupos (y, si se quiere, mandado, desde y plazo).
   D2 usa los generadores bar_* de plantillas.js: cada alumno tiene sus datos. Se carga antes de UDH.arranca(). */
(function(){
'use strict';
const UDH=window.UDH;

/* Elegir una: la solución es el índice de la opción */
const opc=(id,et,ops,sol,proc,pista,enun)=>({id,tipo:'opc',et,ops,sol,proc,pista,ex:proc,enun});
/* Respuesta abierta: se hace en el cuaderno y se compara con un modelo */
const abierto=(id,et,proc,enun)=>({id,tipo:'modelo',et,proc,enun});

/* ================= D1 · sistemas, calor y trabajo, cadenas ================= */
const SIS=['Abierto','Cerrado','Casi aislado'];
const CT=['Calor','Trabajo'];
const SIS_P='Fíjate en dos cosas: si puede pasar materia y si puede pasar energía.';
const CT_P='¿Hay dos cuerpos a distinta temperatura, o una fuerza que desplaza algo?';

UDH.deber({id:'d1',titulo:'Deberes 1',ref:'Sistemas, calor y trabajo, y cadenas de energía',grupos:[],sinReg:1,items:[
  opc('1a','a) Una piscina sin cubrir.',SIS,0,'Abierto: el agua se evapora (sale materia) y también intercambia energía.',SIS_P,
    '<b>1. ¿Qué tipo de sistema es cada uno?</b>'),
  opc('1b','b) Una lata de refresco sin abrir.',SIS,1,'Cerrado: no entra ni sale materia, pero la lata se enfría o se calienta.',SIS_P),
  opc('1c','c) Un termo de café bien tapado.',SIS,2,'Casi aislado: no pasa materia y pasa muy poca energía. Ningún termo real es perfecto.',SIS_P),
  opc('1d','d) Una planta en una maceta.',SIS,0,'Abierto: toma y suelta agua y gases, y también intercambia energía.',SIS_P),
  opc('2a','a) Un vaso de leche caliente se enfría sobre la mesa.',CT,0,'Calor: la energía pasa de la leche al aire y a la mesa, que están a menor temperatura.',CT_P,
    '<b>2. ¿La energía se transfiere mediante calor o mediante trabajo?</b>'),
  opc('2b','b) Empujas un carro de la compra y avanza.',CT,1,'Trabajo: haces una fuerza y el carro se desplaza en su dirección.',CT_P),
  opc('2c','c) Una cuchara metida en la sopa caliente se calienta.',CT,0,'Calor: la energía pasa de la sopa a la cuchara, que está a menor temperatura.',CT_P),
  opc('2d','d) Subes una mochila desde el suelo hasta una estantería.',CT,1,'Trabajo: haces una fuerza y la mochila se desplaza hacia arriba.',CT_P),
  opc('3a','a) Una lámpara enchufada y encendida.',
    ['eléctrica → radiante + térmica','radiante → eléctrica + térmica','química → radiante + térmica','eléctrica → cinética + térmica'],0,
    'Recibe energía eléctrica y da energía radiante (la luz). Una parte acaba como térmica.','¿Qué forma de energía entra por el cable y qué sale de la bombilla?',
    '<b>3. Elige la cadena de cada aparato de casa.</b>'),
  opc('3b','b) Un ventilador enchufado y en marcha.',
    ['cinética → eléctrica + térmica','eléctrica → radiante + térmica','eléctrica → cinética + térmica','química → cinética + térmica'],2,
    'Recibe energía eléctrica y las aspas tienen energía cinética. El motor se calienta: térmica.','¿Qué entra por el cable y qué hacen las aspas?'),
  opc('3c','c) Un coche de juguete a pilas que avanza.',
    ['eléctrica → química → cinética + térmica','química → eléctrica → cinética + térmica','química → cinética → eléctrica + térmica','potencial → eléctrica → cinética + térmica'],1,
    'La pila tiene energía química, el circuito la lleva como eléctrica y el motor la pasa a cinética. Una parte acaba como térmica.','Empieza por lo que almacena la pila.'),
  abierto('4','Escribe el aparato, su cadena y la parte que notas caliente.',
    '<p>Ejemplo con otro aparato, un secador de pelo: eléctrica → cinética + térmica. El aire que sale se mueve y está caliente; también se calienta el motor.</p><p>Revisa tu respuesta: ¿la cadena empieza por la forma que recibe el aparato?, ¿están las flechas en orden?, ¿has escrito la térmica y dicho qué parte se calienta?</p>',
    '<b>4. Elige un aparato de tu casa que no salga en el ejercicio 3.</b> Escribe en tu cuaderno su cadena de energía y di qué parte se calienta.')
]});

/* ================= D2 · conservación y degradación ================= */
const D2_ENUN=['<b>1.</b> ','<b>2.</b> ','<b>3.</b> '];
/* De un problema numérico de plantillas.js a un apartado de deberes */
function numItem(id,p,n){
  const trn=[],msg={};
  p.errs.forEach((e,i)=>{trn.push([e.v,'e'+i]);msg['e'+i]=e.m});
  return{id,tipo:'num',et:'Escribe el resultado con su unidad.',sol:p.sol,u:p.u,trn,msg,
    enun:D2_ENUN[n]+p.q().replace('<p class="exq">','').replace('</p>',''),
    pista:'El total es la suma de todas las barras.',proc:p.pasos().map(x=>x.L).join('<br>')};
}
UDH.deber({id:'d2',titulo:'Deberes 2',ref:'La energía se conserva y se degrada',grupos:[],sinReg:1,
  gen(sd){const r=UDH.RNG(sd),G=UDH.P5.gen;
    return{items:['bar_1','bar_2','bar_m'].map((t,n)=>numItem(String(n+1),G[t](r),n)).concat(
      abierto('4','Escribe tu respuesta en el cuaderno, en 3 o 4 líneas.',
        '<p>Respuesta modelo: La energía no se ha gastado, porque la energía no se crea ni se destruye. Por el rozamiento con el aire y en el enganche, ha pasado poco a poco a energía térmica. Ahora está repartida por el ambiente y por el columpio: hay la misma cantidad, pero es menos aprovechable.</p><p>Revisa la tuya: ¿dices dónde está ahora la energía?, ¿en qué forma?, ¿que la cantidad total no cambia?</p>',
        '<b>4.</b> Un columpio que nadie empuja acaba parándose. Un compañero dice: «Se le ha gastado la energía». ¿Qué le dirías?'))}}
});

/* ================= D3 · fuentes y consumo responsable ================= */
const FF=['Fuente','Forma'];
const FF_P='Una fuente es un recurso natural del que obtenemos energía.';
UDH.deber({id:'d3',titulo:'Deberes 3',ref:'Fuentes de energía y consumo responsable',grupos:[],sinReg:1,items:[
  opc('1a','a) El agua de un embalse.',FF,0,'Fuente: es un recurso natural del que obtenemos energía.',FF_P,
    '<b>1. ¿Es una fuente de energía o una forma de energía?</b>'),
  opc('1b','b) La energía térmica.',FF,1,'Forma: es la de la agitación de las partículas.',FF_P),
  opc('1c','c) El carbón.',FF,0,'Fuente: es un recurso natural. La energía que almacena es química.',FF_P),
  opc('1d','d) La energía eléctrica.',FF,1,'Forma: es la de la corriente. Hay que producirla a partir de una fuente.',FF_P),
  abierto('2','Anota las fuentes con sus porcentajes, de dónde has sacado el dato y su fecha.',
    '<p>Tus números dependen de dónde y cuándo mires. Revisa: ¿has escrito cada fuente con su porcentaje?, ¿has indicado cuáles son renovables y cuáles no?, ¿has anotado de dónde sale el dato (factura o web) y de qué fecha o periodo es?</p><p>Recuerda que estos datos son de la electricidad, no de toda la energía que usamos.</p>',
    '<b>2. ¿De qué fuentes procede la electricidad?</b> Míralo en una factura de la luz de casa o en la web de Red Eléctrica. Copia solo los porcentajes: no envíes ni copies la factura ni ningún dato personal.'),
  abierto('3','Escribe la fuente, dos ventajas, dos inconvenientes, tu decisión con su motivo, y la fuente de información con su fecha.',
    '<p>Ejemplo, la energía eólica. Ventajas: es renovable y no emite CO₂ al producir electricidad. Inconvenientes: solo produce cuando hace viento y puede afectar a las aves y al paisaje. Decisión: la pondría donde haya viento suficiente y lejos de las zonas de paso de aves.</p><p>Revisa la tuya: dos y dos, un motivo para tu decisión, y de dónde has sacado la información y en qué fecha.</p>',
    '<b>3. Investiga una fuente de energía.</b> Di dos ventajas, dos inconvenientes y si la pondrías en tu comarca.'),
  abierto('4','Escribe las tres medidas, por qué ahorra cada una, y la fuente consultada con su fecha.',
    '<p>Ejemplos: poner la calefacción a 21 °C; con aire acondicionado, no bajar de 26 °C; no dejar aparatos en espera.</p><p>Revisa las tuyas: ¿son cosas que en tu casa todavía no se hacen?, ¿explicas por qué se ahorra energía con cada una?, ¿has anotado dónde lo has consultado y en qué fecha?</p>',
    '<b>4.</b> Propón tres medidas de ahorro de energía que en tu casa todavía no se hacen.')
]});
})();
