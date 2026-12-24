/* UD4 FyQ · Bloque 1 · Qué es una fuerza (pp. 168-169 y recuadro p. 172) · ep 1, 1.1, 1.3, 1.5.1 · 1 sesión. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas,ES}=UDH.L,U=UDH.U4,F4=UDH.F4,{fz,nb,fr}=U;
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const si=(v,h)=>'<span'+(v?'':' style="visibility:hidden"')+'>'+h+'</span>';
const dos=(fig,txt)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 320px;min-width:0;max-width:580px">'+fig+'</div><div style="flex:1 1 320px;min-width:0">'+txt+'</div></div>';
/* figura que no encoge dentro de la copia o de una columna */
const grande=h=>'<div style="width:28rem;max-width:100%">'+h+'</div>';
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
  '<div style="display:flex;flex-wrap:wrap;gap:1rem;margin:1rem 0">'+T.map((t,k)=>'<div style="flex:1 1 15rem;border:'+(r>=1&&k===1?'4px solid var(--ok,#15803d)':'2px solid var(--line,#ccc)')+';border-radius:.7rem;padding:1.2rem;font-size:1.5rem'+(r>=1&&k!==1?';opacity:.7':'')+'">«'+t+'»'+(r>=1&&k===1?'<div style="margin-top:.5rem;font-size:1.1rem;color:var(--ok,#15803d);font-weight:700">✓ Fuerza en física</div>':'')+'</div>').join('')+'</div>'+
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
 cuad:C('1.3.1 La fuerza y su flecha',[['Fuerza',['acción de un cuerpo sobre otro','puede cambiar su movimiento o deformarlo']],['Unidad',['newton (N)']],['Flecha',['longitud: valor','línea: dirección','punta: sentido','origen: dónde actúa']]],grande(F4.flecha({F:30}))),
 nota:'Verificado: 30 N a 10 N por cuadro son 3 cuadros. Error frecuente: llamar sentido a «horizontal».'});}

/* 6. ESCALA (ejemplo resuelto) */
{const L=[{q:'',pasos:['Datos: F = '+fz('35 N')+'; 1 cm representa '+fz('10 N'),
  'Fórmula: longitud = F × '+fr('1 cm','N que vale 1 cm'),
  'Sustituir: '+fz('35 N')+' × '+fr('1 cm',fz('10 N')),
  'Resolver: longitud = <b>3,5 cm</b>']}];
pantallas.push({id:'b1-escala',sub:'1.3',ep:'1.3',parte:1,kick:K13,titulo:'Dibujar a escala',min:3,solo:1,ej:L,ejHasta:0,
 g:['Ejemplo resuelto. Antes de cada paso, que lo propongan. La flecha aparece al terminar: cada cuadro es 1 cm y vale 10 N.'],
 cuerpo:(r,st)=>{const e=ES(L,0,r,st);return dos('<p class="preg">Dibuja una fuerza de '+fz('35 N')+' hacia la derecha con la escala 1 cm = '+fz('10 N')+'.</p>'+pasos(L,r,st),
   oc(e.ok,'<div style="width:40rem;max-width:100%">'+F4.flecha({F:35,esc:10}).replace(/max-width:\d+px/,'max-width:100%')+'</div>'+'<p class="muted" style="text-align:center">Cada cuadro de la figura representa 1 cm.</p>'))},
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

/* figura de una tarjeta, con sitio reservado para la resultante */
const mini=d=>'<div style="aspect-ratio:440/170">'+F4.caja(d)+'</div>';

/* 8. FUERZA RESULTANTE */
{const L=[{q:'Mismo sentido',F:[20,30],pasos:['Mismo sentido: <b>se suman</b>','20 + 30 = 50'],fin:fz('50 N')+' a la derecha'},
 {q:'Sentidos contrarios',F:[60,-25],pasos:['Contrarias: <b>se restan</b>','60 − 25 = 35'],fin:fz('35 N')+' a la derecha'},
 {q:'Iguales y contrarias',F:[40,-40],pasos:['Contrarias: <b>se restan</b>','40 − 40 = 0'],fin:fz('0 N')}];
pantallas.push({id:'b1-resultante',sub:'1.5.1',ep:'1.5.1',parte:1,kick:K151,titulo:'La fuerza resultante',min:5,solo:1,ej:L,ejHasta:0,cmin:3,
 g:['La resultante es una sola fuerza que hace lo mismo que todas juntas. Resolved los tres casos con «Paso ▶».',
  'Con resultante cero sigue habiendo fuerzas: se compensan.',
  'Al cuaderno: definición, los tres casos y el dibujo de las fuerzas contrarias.'],
 cuerpo:(r,st)=>rej(3,'<div class="ud-cards">'+L.map((it,k)=>{const e=ES(L,k,r,st);
   return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q"><b>'+'abc'[k]+')</b> '+it.q+'</div>'+mini({F:it.F,res:e.ok?1:0})+
    it.pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+
    '<div style="visibility:'+(e.ok?'visible':'hidden')+'">Resultante: <b>'+it.fin+'</b></div></div>'}).join('')+'</div>')+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">'+nb('0 N')+' no quiere decir que no haya fuerzas: <b>se compensan</b>.</p>'),
 rev:[''],
 cuad:C('1.5.1 Fuerza resultante',[['Resultante',['una sola fuerza que hace lo mismo que todas juntas']],['Mismo sentido',['se suman']],['Sentidos contrarios',['se restan','va hacia el lado de la mayor']],['Iguales y contrarias',['resultante 0 N: se compensan']]],
   grande(F4.caja({F:[60,-25],res:1}))+'<p class="xl">60 − 25 = '+fz('35 N')+' a la derecha</p>'),
 nota:'Verificado: 20 + 30 = 50 N; 60 − 25 = 35 N; 40 − 40 = 0 N. Error frecuente: sumar siempre, u olvidar decir hacia dónde va.'});}

/* 9. BISAGRA */
{const O=['42 N hacia la derecha','18 N','18 N hacia la derecha','30 N hacia la derecha'],
 W=['Ha sumado fuerzas contrarias.','Falta el sentido.','Correcta.','«Gana la mayor»: no ha contado la otra.'];
pantallas.push({id:'b1-bisagra',sub:'1.5.1',ep:'1.5.1',parte:1,kick:'1.5.1. ¿Seguimos?',titulo:'¿Cuánto vale la resultante?',min:3,solo:1,
 g:['A mano alzada, A, B, C o D con los dedos. No corrijas todavía.',
  'La correcta es C. Si falla más de un tercio, repetid un caso de sentidos contrarios.',
  'Cada opción delata un error: pide a alguien que explique por qué no vale A, B o D.'],
 cuerpo:r=>'<p class="preg">Sobre una caja actúan '+fz('30 N')+' hacia la derecha y '+fz('12 N')+' hacia la izquierda. La resultante es…</p>'+
  dos(F4.caja({F:[30,-12]}),O.map((o,k)=>'<p class="xl" style="margin:.6rem 0'+(r>=1&&k===2?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+nb(o)+
   (r>=2?' <span style="font-size:1.1rem;font-weight:400;color:var('+(k===2?'--ok,#15803d':'--no,#b91c1c')+')">'+W[k]+'</span>':'')+'</p>').join('')),
 rev:['',''],
 nota:'Verificado: 30 − 12 = 18 N a la derecha. Distractores: 42 N (suma), 18 N sin sentido, 30 N (la mayor). Formativa: no se registra.'});}

/* 10. PRÁCTICA (solo alumno) */
{const L=[
 {q:'70 N a la izquierda y 45 N a la derecha',F:[45,-70],R:[45,-70],pasos:['Datos: '+fz('70 N')+' izquierda, '+fz('45 N')+' derecha','Contrarias: se restan','70 − 45 = 25','Resultante: <b>25 N a la izquierda</b>']},
 {q:'15 N y 35 N a la derecha, 20 N a la izquierda',F:[15,35,-20],R:[15,35,-20],pasos:['Datos: '+fz('15 N')+' y '+fz('35 N')+' derecha, '+fz('20 N')+' izquierda','Se suman las del mismo lado y se restan las contrarias','15 + 35 − 20 = 30','Resultante: <b>30 N a la derecha</b>']},
 {q:'Un armario sigue quieto mientras lo empujan con 80 N a la derecha. ¿Qué fuerza lo compensa?',F:[80],R:[80,-80],pasos:['Datos: '+fz('80 N')+' a la derecha; sigue quieto','Quieto: las fuerzas se compensan, resultante '+fz('0 N'),'80 − 80 = 0','Otra fuerza de <b>80 N a la izquierda</b>']}];
pantallas.push({id:'b1-practica',sub:'1.5.1',ep:'1.5.1',parte:1,alu:1,kick:'1.5.1. Practica',titulo:'Calcula la resultante',min:5,solo:1,ej:L,ejHasta:0,
 g:['Práctica para casa o para quien termine: cada ejercicio se corrige paso a paso.'],
 cuerpo:(r,st)=>rej(3,'<div class="ud-cards">'+L.map((it,k)=>{const e=ES(L,k,r,st);
   return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="'+k+'"'+' style="font-size:'+(innerWidth>700?1.15:1.4)+'rem"'+'><div class="ud-q" style="min-height:'+(innerWidth>700?'3.6em':'0')+';font-size:1.1em"><b>'+'abc'[k]+')</b> '+nb(it.q)+'</div>'+mini({F:e.ok?it.R:it.F,res:e.ok?1:0})+
    it.pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+nb(h)+'</span></div>').join('')+'</div>'}).join('')+'</div>'),
 nota:'Verificado: 70 − 45 = 25 N a la izquierda; 15 + 35 − 20 = 30 N a la derecha; 80 − 80 = 0 N. Error frecuente: creer que si no se mueve no hay fuerzas.'});}

UDH.bloque({id:'b1',etq:'Bloque 1 — Qué es una fuerza',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué es una fuerza',
 resumen:'Qué es una fuerza, qué efectos tiene, cómo se dibuja y cómo se suman varias.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Qué es una fuerza','1.1':'Tipos de fuerzas','1.3':'La fuerza y su flecha','1.5.1':'Fuerza resultante'},
 pantallas});
})();
