/* UD4 FyQ · Bloque 1 · Qué es una fuerza (pp. 168-169 y recuadro p. 172) · ep 1, 1.1, 1.3, 1.5.1 · 1 sesión. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas,ES}=UDH.L,U=UDH.U4,F4=UDH.F4,{fz,nb,fr}=U;
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const si=(v,h)=>'<span'+(v?'':' style="visibility:hidden"')+'>'+h+'</span>';
const dos=(fig,txt)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 320px;min-width:0;max-width:580px">'+fig+'</div><div style="flex:1 1 320px;min-width:0">'+txt+'</div></div>';
const rej=(n,h)=>h.replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(innerWidth>700?n:1)+',minmax(0,1fr))"');
const K1='1. Qué es una fuerza',K13='1.3. La fuerza y su flecha',K151='1.5.1. Fuerza resultante';
const pantallas=[];

/* 1. PORTADA */
pantallas.push({id:'b1-portada',ep:'-',parte:1,kick:'Bloque 1',titulo:'Qué es una fuerza',min:1,solo:1,
 g:['Presenta el bloque: qué es una fuerza, cómo se dibuja y cómo se juntan varias. Señala los deberes.'],
 cuerpo:()=>U.indice('b1',[['1.3','1.3.1 La fuerza y su flecha'],['1.5.1','1.5.1 Fuerza resultante']])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 168-169 y 172.</b><br>En clase: actividades 1 y 3.<br>Deberes: actividad 2 (p. 168).</p>',
 nota:'Verificado: sin cuentas. Deberes: A2 de la p. 168. En clase: A1 y A3.'});

/* 2. APERTURA */
{const T=['Tiene mucha fuerza de voluntad','Empuja la puerta, pero no se abre','El balón lleva mucha fuerza'];
pantallas.push({id:'b1-abre',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué es «fuerza» en física?',min:3,solo:1,
 g:['Que voten cada frase a mano alzada, sin corregir. Pide a quien elija la tercera que explique qué «lleva» el balón.',
  'Solo la segunda: hay un empujón sobre la puerta, aunque no se mueva. La voluntad no es una fuerza física.',
  'Idea de todo el bloque: la fuerza la hace un cuerpo sobre otro. El balón lleva velocidad, no fuerza.'],
 cuerpo:r=>'<p class="preg">¿En cuáles de estas frases se habla de fuerza como en física?</p>'+
  '<div style="display:flex;flex-wrap:wrap;gap:1rem;margin:1rem 0">'+T.map((t,k)=>'<div style="flex:1 1 15rem;border:'+(r>=1&&k===1?'4px solid var(--ok,#15803d)':'2px solid var(--line,#ccc)')+';border-radius:.7rem;padding:1.2rem;font-size:1.5rem'+(r>=1&&k!==1?';opacity:.45':'')+'">«'+t+'»</div>').join('')+'</div>'+
  oc(r>=2,'<p class="box" style="font-size:1.6rem">Una fuerza no se tiene: la <b>hace</b> un cuerpo <b>sobre</b> otro.</p>'),
 rev:['',''],
 nota:'Verificado: sin cuentas. Error frecuente: el cuerpo «lleva» fuerza. Responde con «lleva velocidad». La puerta que no se abre sí recibe una fuerza.'});}

/* 3. EFECTOS */
{const L=[{q:'Parar un balón con el pie',pasos:['La hace <b>el pie</b>; la recibe <b>el balón</b>','Cambia su <b>movimiento</b>']},
 {q:'Apretar una esponja',pasos:['La hace <b>la mano</b>; la recibe <b>la esponja</b>','La <b>deforma</b>']},
 {q:'Frenar la bici',pasos:['La hacen <b>las zapatas</b>; la recibe <b>la rueda</b>','Cambia su <b>movimiento</b>']},
 {q:'Golpear una pelota con la raqueta',pasos:['La hace <b>la raqueta</b>; la recibe <b>la pelota</b>','Las dos: <b>cambia su movimiento</b> y la <b>deforma</b>']}];
pantallas.push({id:'b1-efectos',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué hace una fuerza?',min:5,solo:1,ej:L,ejHasta:0,
 g:['En cada caso pregunta primero quién hace la fuerza y quién la recibe; después, qué efecto produce. Descubre con «Paso ▶».',
  'Cierra con la definición: los dos efectos posibles son cambiar el movimiento y deformar.'],
 cuerpo:(r,st)=>'<p class="preg">¿Quién hace la fuerza, quién la recibe y qué efecto tiene?</p>'+rej(2,tarjetas(L,r,st))+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">Una <b>fuerza</b> es la acción de un cuerpo sobre otro que puede <b>cambiar su movimiento</b> o <b>deformarlo</b>.</p>'),
 rev:[''],
 nota:'Verificado: sin cuentas. Error frecuente: «si aplicas una fuerza, se mueve»; también puede solo deformar o compensarse con otra.'});}

/* 4. TIPOS */
{const L=[['Peso de una manzana','No: a distancia','Permanente'],['Patada a un balón','Sí: de contacto','Instantánea'],['Imán que atrae un clip','No: a distancia','Permanente'],['Golpe de raqueta','Sí: de contacto','Instantánea']].map(x=>({q:x[0],pasos:[x[1],x[2]]}));
pantallas.push({id:'b1-tipos',sub:'1.1',ep:'1.1',parte:1,kick:'1.1. Tipos de fuerzas',titulo:'¿Se tocan? ¿Cuánto dura?',min:4,solo:1,ej:L,ejHasta:0,
 g:['Rellenad la tabla fila a fila: primero si los cuerpos se tocan y después cuánto dura la fuerza.',
  'El peso es la atracción de la Tierra: actúa a distancia y todo el rato, también con la manzana sobre la mesa.'],
 cuerpo:(r,st)=>'<div class="scroll"><table class="t wrap" style="width:100%;max-width:60rem;font-size:'+(innerWidth>700?1.5:.95)+'rem"><tr><th class="l">Fuerza</th><th>¿Se tocan?</th><th>¿Cuánto dura?</th></tr>'+
  L.map((it,k)=>{const e=ES(L,k,r,st);return'<tr data-ek="'+k+'" style="cursor:pointer'+(e.act?';background:#fff4c2;color:#111':'')+'"><td class="l" style="min-width:0;white-space:normal">'+it.q+'</td>'+it.pasos.map((p,j)=>'<td>'+si(e.n>j,p)+'</td>').join('')+'</tr>'}).join('')+'</table></div>'+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">El <b>peso</b> actúa también sobre lo que está <b>apoyado</b>.</p>'),
 rev:[''],
 nota:'Verificado: sin cuentas. Error frecuente: creer que un objeto apoyado no tiene peso actuando sobre él.'});}

UDH.bloque({id:'b1',etq:'Bloque 1 — Qué es una fuerza',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué es una fuerza',
 resumen:'Qué es una fuerza, qué efectos tiene, cómo se dibuja y cómo se suman varias.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Qué es una fuerza','1.1':'Tipos de fuerzas','1.3':'La fuerza y su flecha','1.5.1':'Fuerza resultante'},
 pantallas});
})();
