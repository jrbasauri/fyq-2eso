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

/* lista de pasos numerados de un solo ejercicio (sin letra de apartado) */
const pasos=(L,r,st)=>{const e=ES(L,0,r,st);return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="0">'+L[0].pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'};

/* 5. LA FLECHA */
{const L=[{q:'',pasos:['Longitud: el <b>valor</b>','Línea: la <b>dirección</b>','Punta: el <b>sentido</b>','Origen: <b>dónde actúa</b>']}];
pantallas.push({id:'b1-flecha',sub:'1.3',ep:'1.3',parte:1,kick:K13,titulo:'Una fuerza se dibuja con una flecha',min:5,solo:1,ej:L,ejHasta:0,cmin:3,
 g:['Con «Paso ▶», cada paso ilumina una parte de la flecha. Pide el nombre antes de descubrirlo. Dirección es la línea (horizontal, vertical); sentido, hacia qué lado.',
  'La unidad es el newton. Que sostengan en la mano algo de unos 100 g: eso es más o menos 1 N.',
  'Al cuaderno: definición, unidad y la flecha rotulada. Tres minutos.'],
 cuerpo:(r,st)=>{const e=ES(L,0,r,st);return dos(F4.flecha(r<1&&e.n?{F:30,foco:e.n}:{F:30}),'<p class="preg">¿Qué dice cada parte de la flecha?</p>'+pasos(L,r,st)+
   oc(r>=1,'<p class="box" style="font-size:1.35rem">Unidad: <b>newton (N)</b>. '+fz('1 N')+' es más o menos lo que pesa un objeto de '+nb('100 g')+'.</p>'))},
 rev:[''],
 cuad:C('1.3.1 La fuerza y su flecha',[['Fuerza',['acción de un cuerpo sobre otro','puede cambiar su movimiento o deformarlo']],['Unidad',['newton (N)']],['Flecha',['longitud: valor','línea: dirección','punta: sentido','origen: dónde actúa']]],F4.flecha({F:30})),
 nota:'Verificado: 30 N con 5 N por cuadro son 6 cuadros. Error frecuente: llamar sentido a «horizontal».'});}

/* 6. ESCALA (ejemplo resuelto) */
{const L=[{q:'',pasos:['Datos: F = '+fz('35 N')+'; 1 cm representa '+fz('10 N'),
  'Fórmula: longitud = F × '+fr('1 cm','N que vale 1 cm'),
  'Sustituir: '+fz('35 N')+' × '+fr('1 cm',fz('10 N')),
  'Resolver: longitud = <b>3,5 cm</b>']}];
pantallas.push({id:'b1-escala',sub:'1.3',ep:'1.3',parte:1,kick:K13,titulo:'Dibujar a escala',min:3,solo:1,ej:L,ejHasta:0,
 g:['Ejemplo resuelto. Antes de cada paso, que lo propongan. La flecha aparece al terminar: cada cuadro es 1 cm y vale 10 N.'],
 cuerpo:(r,st)=>{const e=ES(L,0,r,st);return dos('<p class="preg">Dibuja una fuerza de '+fz('35 N')+' hacia la derecha con la escala 1 cm = '+fz('10 N')+'.</p>'+pasos(L,r,st),
   oc(e.ok,F4.flecha({F:35,esc:10})+'<p class="muted" style="text-align:center">Cada cuadro de la figura representa 1 cm.</p>'))},
 nota:'Verificado: 35 / 10 = 3,5 cm. Error frecuente: dibujar la longitud a ojo y no anotar la escala.'});}

/* 7. APERTURA DE LA RESULTANTE */
pantallas.push({id:'b1-resabre',sub:'1.5.1',ep:'1.5.1',parte:1,kick:K151,titulo:'Tres personas y un armario',min:3,solo:1,
 g:['Que voten antes de calcular: derecha, izquierda o no se mueve.',
  'La resultante mide 15 N hacia la derecha. Pide que expliquen cómo lo han pensado.',
  'No gana la mayor ni se ignora a nadie: se suman las del mismo lado y se restan las contrarias.'],
 cuerpo:r=>'<p class="preg">Dos personas empujan un armario con '+fz('40 N')+' y '+fz('25 N')+' hacia la derecha; otra, con '+fz('50 N')+' hacia la izquierda. ¿Hacia dónde va?</p>'+
  '<div style="max-width:640px">'+F4.caja({F:[40,25,-50],res:r>=1?1:0})+'</div>'+
  oc(r>=1,'<p class="xl">40 + 25 − 50 = 15: la resultante es de '+fz('15 N')+' <b>hacia la derecha</b>.</p>')+
  oc(r>=2,'<p class="box" style="font-size:1.45rem"><b>Todas cuentan.</b> Se suman las del mismo lado y se restan las contrarias.</p>'),
 rev:['',''],
 nota:'Verificado: 40 + 25 − 50 = 15 N a la derecha. Sin rozamiento. Error frecuente: quedarse con la fuerza mayor (50 N).'});

UDH.bloque({id:'b1',etq:'Bloque 1 — Qué es una fuerza',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué es una fuerza',
 resumen:'Qué es una fuerza, qué efectos tiene, cómo se dibuja y cómo se suman varias.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Qué es una fuerza','1.1':'Tipos de fuerzas','1.3':'La fuerza y su flecha','1.5.1':'Fuerza resultante'},
 pantallas});
})();
