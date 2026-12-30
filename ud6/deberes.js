/* Deberes de la UD6 «Calor y temperatura» (FyQ 2.º ESO). D1 (tras B2), D2 (tras B3) y D3 (tras B4).
   Preparados pero sin publicar: grupos:[]. Para mandar una entrega, pon sus grupos (y, si se quiere, mandado, desde y plazo).
   Los apartados con números salen de plantillas.js: cada alumno tiene sus datos. Se carga antes de UDH.arranca(). */
(function(){
'use strict';
const UDH=window.UDH,P6=UDH.P6;

/* Respuesta abierta: se hace en el cuaderno y se compara con un modelo */
const abierto=(id,et,proc,enun)=>({id,tipo:'modelo',et,proc,enun});
const opc=(id,et,ops,sol,proc,pista,enun)=>({id,tipo:'opc',et,ops,sol,proc,pista,ex:proc,enun});
const sinP=h=>h.replace('<p class="exq">','').replace('</p>','');
/* de un ejercicio de plantillas.js a un apartado de deberes */
function item(id,p,enun){
  const proc=p.pasos().map(x=>x.L).join('<br>'),q=(enun||'')+sinP(p.q());
  if(p.kind==='opc')return opc(id,'Elige una respuesta.',p.opts.map(P6.plano),p.sol,proc,'Piensa en las partículas y en quién tiene más temperatura.',q);
  const trn=[],msg={};
  p.errs.forEach((e,i)=>{trn.push([e.v,'e'+i]);msg['e'+i]=e.m});
  return{id,tipo:'num',et:'Escribe el resultado con su unidad.',sol:p.sol,u:p.u,trn,msg,enun:q,pista:'Escribe los datos y la fórmula antes de sustituir.',proc};
}
const deGen=(sd,k)=>{const r=UDH.RNG(sd+k.charCodeAt(0)*131+k.length);return P6.gen[k](r,{fuera:UDH.fuera})};

/* ================= D1 · temperatura, escalas y dilatación ================= */
UDH.deber({id:'d1',titulo:'Deberes 1',ref:'Temperatura, escalas y dilatación',grupos:[],sinReg:1,
  gen(sd){const E=['Más el cubo','Más el vaso','La misma en los dos'],T=['Más en el cubo','Más en el vaso','Lo mismo en los dos'];
    return{items:[
      item('1a',deGen(sd,'ck'),'<b>1. Cambia de escala.</b><br>a) '),
      item('1b',deGen(sd+7,'ck'),'b) '),
      item('1c',deGen(sd,'kc'),'c) '),
      opc('2a','a) ¿Cuál tiene más energía térmica?',E,0,'Están a la misma temperatura y el cubo tiene muchas más partículas.','La energía térmica es la de todas las partículas.',
        '<b>2.</b> Un cubo de agua a 15 °C y un vaso de la misma agua a 15 °C.'),
      opc('2b','b) ¿Qué marca el termómetro?',T,2,'El termómetro marca 15 °C en los dos: no depende de la cantidad.','El termómetro no suma las partículas.'),
      item('3',deGen(sd,'al2'),'<b>3.</b> '),
      abierto('4','Haz el dibujo y la explicación en el cuaderno.',
        '<p>Respuesta modelo: la junta es un hueco entre dos tramos. Al calentarse, las partículas vibran más y se separan un poco, así que cada tramo se alarga. La junta le deja sitio para que no se rompa ni se deforme.</p><p>Revisa la tuya: ¿se ve la junta en el dibujo?, ¿hablas de las partículas?, ¿dices que no se hacen más grandes, sino que se separan?</p>',
        '<b>4.</b> Busca en tu calle o en tu pueblo una junta de dilatación (en un puente, una acera o una fachada). Dibújala y explica con partículas para qué sirve. Si no encuentras ninguna, dibuja la de un puente cualquiera. No hagas fotos a personas.')
    ]}}
});

/* ================= D2 · calor, equilibrio y unidades ================= */
UDH.deber({id:'d2',titulo:'Deberes 2',ref:'Calor, equilibrio térmico y unidades',grupos:[],sinReg:1,
  gen(sd){return{items:[
    item('1',deGen(sd,'ced'),'<b>1.</b> '),
    item('2a',deGen(sd,'cj'),'<b>2.</b> a) '),
    item('2b',deGen(sd,'kk'),'b) '),
    abierto('3','Escribe la frase en tu cuaderno usando «cede».',
      '<p>Respuesta modelo: «Cierra la nevera, que el aire de la cocina cede energía a lo que hay dentro».</p><p>Revisa la tuya: ¿la energía pasa de lo que está a mayor temperatura a lo que está a menor?, ¿has quitado que «se escapa el frío»?</p>',
      '<b>3.</b> Escribe de nuevo esta frase usando «cede»: «Cierra la nevera, que se escapa el frío».'),
    abierto('4','Contesta en 3 o 4 líneas.',
      '<p>Respuesta modelo: No se paran. A 0 °C las partículas del agua siguen moviéndose, aunque más despacio que a temperaturas mayores. El mínimo posible es −273 °C, que son 0 K.</p><p>Revisa la tuya: ¿dices que se siguen moviendo?, ¿usas el cero absoluto?</p>',
      '<b>4.</b> Un compañero dice que a 0 °C las partículas del agua se paran. ¿Qué le dirías?')
  ]}}
});

/* ================= D3 · cómo viaja la energía y cómo ahorrarla ================= */
UDH.deber({id:'d3',titulo:'Deberes 3',ref:'Cómo viaja la energía y cómo frenarla',grupos:[],sinReg:1,
  gen(sd){const r=UDH.RNG(sd+3),L=[],v=[];for(let i=0;i<60&&L.length<4;i++){const p=P6.gen.pro(r);if(v.indexOf(p.q())<0){v.push(p.q());L.push(p)}}
    return{items:L.map((p,i)=>item('1'+'abcd'[i],p,(i?'':'<b>1. ¿Cuál es el proceso principal?</b><br>')+'abcd'[i]+') ')).concat(
      abierto('2','Escríbelo en el cuaderno.',
        '<p>Respuesta modelo: el hueco vacío entre las dos paredes frena la conducción y la convección; las paredes brillantes frenan la radiación; el tapón evita que el aire caliente salga.</p><p>Revisa la tuya: ¿están las tres cosas y con qué parte del termo se frena cada una?</p>',
        '<b>2.</b> Explica las tres cosas que frena un termo para que el caldo siga caliente.'),
      abierto('3','Copia la recomendación, la dirección de la página y la fecha.',
        '<p>El dato es el que dé la página el día que la mires. Revisa: ¿has escrito la temperatura de invierno y la de verano?, ¿la dirección de la página?, ¿la fecha de la consulta?</p>',
        '<b>3.</b> Busca en la web del IDAE qué temperatura recomienda en casa en invierno y en verano. Copia la dirección y la fecha.'),
      abierto('4','Escribe las tres medidas y qué reduce cada una.',
        '<p>Ejemplos: bajar las persianas y cortinas por la noche (reduce el paso por el material); cerrar puertas y ventanas con la calefacción puesta (reduce el aire que se escapa); bajar la calefacción en aulas y pasillos que no se usan (reduce la diferencia de temperatura).</p><p>Revisa las tuyas: ¿son para el instituto?, ¿dices qué reduce cada una: la diferencia de temperatura, la superficie, el paso por el material o el aire que se escapa?</p>',
        '<b>4.</b> Propón para el <b>instituto</b> tres medidas que ahorren calefacción y di qué reduce cada una: la diferencia de temperatura, la superficie, el paso por el material o el aire que se escapa.')
    )}}
});
})();
