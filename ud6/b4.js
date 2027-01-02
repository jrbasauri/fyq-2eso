/* UD6 FyQ · Bloque 4 · Cómo viaja y cómo frenarlo (pp. 240-243).
   Figuras de UDH.F6. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,F6=UDH.F6,U=UDH.U6,{en,te,nb}=U;
const K5='5. Tres maneras de pasar',K51='5.1. Conducción',K52='5.2. Convección',K53='5.3. Radiación',K6='6. Cómo aislar una casa';

const oc=H.oc,movil=()=>innerWidth<=700;
const dos=(fig,txt,base)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 '+(base||460)+'px;min-width:0">'+fig+'</div><div style="flex:1 1 340px;min-width:0">'+txt+'</div></div>';
const caja=(h,t)=>'<p class="box" style="font-size:'+(t||1.5)+'rem">'+h+'</p>';
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%;margin:0 auto">'+h+'</div>';
const xl=h=>'<p class="xl" style="margin:.4rem 0">'+h+'</p>';
const rep=v=>'<p style="text-align:center;margin:.3rem 0 0"><button type="button" class="btn" data-rep aria-label="Repetir la animación" style="white-space:nowrap;min-height:44px'+(v?'':';visibility:hidden')+'">↻ Repetir</button></p>';
const svg=(w,h,s,lab,max)=>H.svgF(w,h,s,lab,60).replace(/max-width:\d+px/,'max-width:'+(max||'100%'));
const ln=(x1,y1,x2,y2,c,w)=>H.lin(x1,y1,x2,y2,c||'currentColor',w||2.5,' stroke-linecap="round"');
const tx=(x,y,t,s,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||20)+'" font-weight="700" text-anchor="middle" fill="'+(c||'currentColor')+'">'+t+'</text>';
const AZ='#1d4ed8';

const pantallas=[];
const bisagra=(o)=>pantallas.push({id:o.id,sub:o.sub,ep:o.ep,parte:1,kick:o.kick,titulo:o.titulo,min:3,solo:1,g:o.g,rev:['',''],nota:'Verificado: sin cuentas. Formativa: no se registra.',
 cuerpo:r=>'<p class="preg">'+o.preg+'</p>'+(o.fig?o.fig(r):'')+o.ops.map((t,k)=>'<p class="xl" style="margin:.4rem 0'+(r>=1&&k===o.ok?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+t+(r>=1&&k===o.ok?' ✓':'')+
   (o.why[k]?'<span style="display:block;font-size:.8em;color:var(--no,#b91c1c)'+(r>=2?'':';visibility:hidden')+'">✗ '+o.why[k]+'</span>':'')+'</p>').join('')});
const col2=L=>tarjetas(L.l,L.r,L.st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?1:Math.min(L.n||2,L.l.length))+',minmax(0,1fr))"');
const prac=(o,L)=>pantallas.push({id:o.id,sub:o.sub,ep:o.ep,parte:1,alu:1,kick:o.kick,titulo:o.titulo,min:3,solo:1,ej:L,ejHasta:0,
  g:['Primero decide en el cuaderno y comprueba con «Paso ▶».','Resuelto.'],
  cuerpo:(r,st)=>'<p class="preg">'+o.preg+'</p>'+col2({l:L,r,st,n:o.n})+(o.mas?o.mas(r):''),rev:[''],nota:o.nota});

pantallas.push({id:'b4-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 4',titulo:'Cómo viaja y cómo frenarlo',min:1,solo:1,
 g:['Presenta el bloque y señala los deberes.'],
 cuerpo:()=>U.indice('b4',[['5',K51],['5',K52],['5',K53],['6',K6]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 240-243.</b><br>En clase: actividad 15.<br>Deberes: actividades 9 y 13, y de la 12 solo la primera pregunta (pp. 240-242).</p>',
 nota:'Verificado: sin cuentas.'});
const rej=(n,h,gap)=>'<div style="display:grid;gap:'+(gap||'1rem')+';grid-template-columns:repeat('+(movil()?1:n)+',minmax(0,1fr));align-items:start">'+h+'</div>';

pantallas.push({id:'b4-tres',sub:'5',ep:'5',parte:1,kick:K5,titulo:'Una hoguera y tres personas',min:2,solo:1,
 g:['Una sujeta una varilla metálica con la punta en el fuego, otra pone la mano muy por encima y otra está a un lado. No se hace de verdad: la varilla quema.','Por la varilla.','Con el aire que sube.','Ni una cosa ni la otra: radiación.'],
 cuerpo:r=>'<p class="preg">A las tres les llega '+en('energía')+'. ¿Por el mismo camino?</p>'+
  rej(3,[['cond','Sujeta una varilla','Por el <b>metal</b>'],['fuego','Mano encima','Con el <b>aire que sube</b>'],['rad','Sentada a un lado','Por <b>radiación</b>']].map((x,k)=>'<div style="text-align:center">'+F6.vias({q:x[0],tri:1,ver:r>k?1:0})+xl(x[1])+oc(r>k,xl(x[2]))+'</div>').join('')),
 rev:['','',''],nota:'Verificado: sin cuentas. En cada caso se pregunta por el proceso principal.'});

pantallas.push(U.anim3d({sub:'5',ep:'5.1',parte:1,kick:K51},{id:'b4-conduccion-3d',nombre:'conduccion',titulo:'Animación: qué viaja por la varilla',min:4,
 g:['Una pregunta para votar: qué habrá viajado por la varilla cuando caigan las bolitas.',
  'Junto a la llama vibran más y chocan con las vecinas. La energía pasa de una a otra.',
  'Que sigan a la marcada: vibra más, pero está donde estaba.',
  'Caen por orden, de la más cercana a la llama a la más lejana.',
  'Cobre y madera en la misma agua caliente. ¿Cuál deja pasar antes la energía?',
  'Pasa la energía, no la materia. Eso es lo que resume la página siguiente.'],
 nota:'Sin tiempos ni números. En los metales también ayudan los electrones: no se dice en 2.º. La madera va en agua caliente, no en la llama.'}));

pantallas.push({id:'b4-conduccion',sub:'5',ep:'5.1',parte:1,kick:K51,titulo:'Deprisa o despacio',min:3,solo:1,cmin:3,
 g:['Lo de la animación, en un dibujo: pasa por choques y la marcada sigue en su sitio. Que voten: ¿cualquier material la deja pasar igual?','No. Los conductores, deprisa: son los metales.','Los aislantes, despacio.','Un aislante no la para: la frena.','Al cuaderno: conducción, conductores, aislantes y el dibujo. Tres minutos.'],
 cuerpo:r=>'<p class="preg">¿Todos los materiales dejan pasar la '+en('energía')+' igual?</p>'+
  dos(F6.vias({q:'cond',ver:1})+H.clave(1,'<b>Pasa la energía, no la materia</b>'),
   rej(2,[['Conductores','deprisa','cobre, aluminio, acero'],['Aislantes','despacio','madera, corcho, lana, aire quieto']].map((c,k)=>'<div class="box" style="margin:0;font-size:1.5rem;background:none;border:2px solid var(--line)'+(r>k?'':';visibility:hidden')+'"><b>'+c[0]+'</b>: '+c[1]+'<br>'+c[2]+'</div>').join(''))+'<div style="height:.8rem"></div>'+
   oc(r>=3,caja('Un aislante no para la '+en('energía')+': la <b>frena</b>.')),460),
 rev:['','',''],
 cuad:C(K51,[['Conducción',['la energía pasa de partícula a partícula, por choques','la materia no se mueve de sitio']],['Conductores',['la dejan pasar deprisa (metales)']],['Aislantes',['despacio (madera, corcho, aire quieto)']]],
  ancho('22rem',F6.vias({q:'cond',ver:1}))),
 nota:'Verificado: sin cuentas. Un aislante no deja de pasar energía: la deja pasar despacio.'});

{const lado=(n,t,v)=>'<div class="box" style="margin:0;text-align:center;font-size:1.6rem;background:none;border:2px solid var(--line)"><b>'+n+'</b><br><span style="font-size:2.4rem'+(v?'':';visibility:hidden')+'">'+te(t)+'</span></div>';
pantallas.push({id:'b4-metalfrio',sub:'5',ep:'5.1',parte:1,kick:K51,titulo:'El banco del parque',min:4,solo:1,
 g:['Banco a la sombra. Tocas las patas de hierro y el asiento de madera. Que voten cuál está a menos temperatura.','Un termómetro en cada uno: los dos a 12 °C.','La mano está a 33 °C y cede energía. El hierro la deja pasar deprisa y la mano se enfría más.','La piel no mide la temperatura.'],
 cuerpo:r=>'<p class="preg">Un banco a la sombra, con patas de hierro y asiento de madera. ¿Cuál está a menos temperatura?</p>'+
  rej(2,lado('Patas de hierro','12 °C',r>=1)+lado('Asiento de madera','12 °C',r>=1))+H.clave(r>=3,'<b>Misma temperatura, distinta rapidez</b>')+
  oc(r>=2,xl('La mano, a '+te('33 °C')+', cede '+en('energía')+'. El hierro la deja pasar <b>deprisa</b> y la mano se enfría más.'))+
  oc(r>=3,caja('La piel no mide la temperatura: nota lo deprisa que cede '+en('energía')+'.')),
 rev:['','',''],nota:'Verificado: sin cuentas.'});}

pantallas.push(U.anim3d({sub:'5',ep:'5.2',parte:1,kick:K52},{id:'b4-conveccion-3d',nombre:'conveccion',titulo:'Animación: el agua que da la vuelta',min:4,
 g:['Votan: ¿hacia dónde irá el color? Que lo señalen con el dedo.',
  'Se calienta, se dilata, es menos densa y sube. Decidlo en ese orden.',
  'Arriba cede energía, vuelve a ser más densa y baja por el otro lado.',
  'La misma porción ha vuelto. ¿Qué se mueve aquí que en la varilla no? La materia.',
  'Ahora calentamos el otro por arriba. ¿Por qué no se mueve el color de abajo?',
  'Los dos recipientes juntos. De aquí sale la página del radiador.'],
 nota:'No decir «el calor sube»: sube el agua caliente. La dilatación de la porción marcada está exagerada y se avisa. Al calentar por arriba, el color solo se reparte muy despacio.'}));

{const cuarto=(techo,v)=>{const y=techo?34:176;let s='<rect x="20" y="20" width="360" height="220" fill="none" stroke="currentColor" stroke-width="3"/><rect x="34" y="'+y+'" width="26" height="'+50+'" rx="4" fill="currentColor"/>';
  const fl=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),p=d=>H.lin(x2,y2,(x2-12*Math.cos(a+d)).toFixed(1),(y2-12*Math.sin(a+d)).toFixed(1),'currentColor',4);return H.lin(x1,y1,x2,y2,'currentColor',4)+p(.5)+p(-.5)};
  if(v)s+=techo?fl(80,44,340,44)+fl(340,66,90,66)+'<text x="210" y="190" font-size="20" text-anchor="middle" fill="currentColor">abajo sigue frío</text>':fl(48,160,48,48)+fl(80,42,340,42)+fl(352,60,352,212)+fl(330,222,80,222);
  return H.svgF(400,260,s,techo?'Radiador colgado junto al techo: el aire caliente se queda arriba':'Radiador junto al suelo: el aire sube, recorre la habitación y baja',40)};
pantallas.push({id:'b4-conveccion',sub:'5',ep:'5.2',parte:1,kick:K52,titulo:'El sitio del radiador',min:2,solo:1,cmin:3,
 g:['Habitación con el radiador junto al suelo: el aire da la vuelta entera. ¿Y si lo colgamos del techo?','El aire caliente se queda arriba y el de abajo sigue frío.','Al cuaderno: convección y el cazo. Tres minutos.'],
 cuerpo:r=>'<p class="preg">¿Y si colgamos el radiador del techo?</p>'+
  rej(2,'<div style="text-align:center">'+cuarto(0,1)+xl('Junto al suelo')+'</div><div style="text-align:center">'+cuarto(1,r>=1)+xl('En el techo')+'</div>')+
  oc(r>=1,caja('El aire caliente se queda arriba y el de abajo <b>sigue frío</b>.')),
 rev:[''],
 cuad:C(K52,[['Convección',['en líquidos y gases, la parte caliente se dilata y sube; la fría baja','se mueve la materia']]],ancho('20rem',F6.vias({q:'conv',ver:1}))),
 nota:'Verificado: sin cuentas. No decir «el calor sube»: sube el aire caliente, que es menos denso.'});}

pantallas.push({id:'b4-radiacion',sub:'5',ep:'5.3',parte:1,kick:K53,titulo:'Del Sol a la Tierra',min:3,solo:1,cmin:2,
 g:['En medio no hay casi nada. ¿Cómo llega la energía?','Por radiación, que no necesita materia.','Nosotros también emitimos, en infrarrojo. Radiación no quiere decir peligro.','Al cuaderno: radiación y el dibujo. Dos minutos.'],
 cuerpo:r=>'<p class="preg">En medio no hay casi nada. ¿Cómo llega la '+en('energía')+'?</p>'+
  dos(F6.vias({q:'sol',ver:r>=1?1:0}),oc(r>=1,xl('Por <b>radiación</b>, que no necesita materia.'))+oc(r>=2,xl('Tú también emites: con una cámara térmica se ve tu radiación infrarroja.')),420),
 rev:['',''],
 cuad:C(K53,[['Radiación',['todos los cuerpos emiten energía que viaja también por el vacío','emiten más cuanto mayor es su temperatura']]],ancho('22rem',F6.vias({q:'sol',ver:1}))),
 nota:'Verificado: sin cuentas.'});

{const L=[{q:'El mango de una sartén se calienta',pasos:['¿Cambia de sitio la materia? No','¿Hace falta materia? Sí','<b>Conducción</b>']},{q:'El aire sobre una vela',pasos:['¿Cambia de sitio la materia? Sí','¿Hace falta materia? Sí','<b>Convección</b>']},{q:'El tostador dora el pan sin tocarlo',pasos:['¿Cambia de sitio la materia? No','¿Hace falta materia? No','<b>Radiación</b>, sobre todo']}];
pantallas.push({id:'b4-resuelto',sub:'5',ep:'5',parte:1,kick:K5,titulo:'Dos preguntas para decidir',min:3,solo:1,ej:L,ejHasta:0,
 g:['Siempre las dos preguntas: ¿cambia de sitio la materia?, ¿hace falta materia?','Resuelto.'],
 cuerpo:(r,st)=>'<p class="preg">¿Qué proceso es el principal?</p>'+col2({l:L,r,st,n:3}),rev:[''],nota:'Verificado: sin cuentas. En las tres hay algo de los otros procesos.'});}

{const L=['Bajar la calefacción: <b>menos diferencia</b>.','Paredes más gruesas: el doble de gruesa, la <b>mitad</b> de energía.','Un material <b>peor conductor</b> dentro del muro.','<b>Menos superficie</b>: un piso entre dos vecinos.'];
pantallas.push({id:'b4-casa',sub:'6',ep:'6',parte:1,kick:K6,titulo:'Una casa que gasta menos',min:4,solo:1,cmin:3,
 g:['Dentro 20 °C, fuera 5 °C. ¿Qué harías para que saliera menos energía?','Bajar la calefacción.','Paredes más gruesas.','Un aislante dentro del muro.','Menos superficie. El doble de diferencia o de superficie, el doble de energía.','Al cuaderno: cuándo pasa más, cuándo menos y la casa. Tres minutos.'],
 cuerpo:r=>'<p class="preg">¿Qué harías para que saliera menos '+en('energía')+'?</p>'+
  dos(F6.casa({ver:1}),L.map((t,k)=>oc(r>k,xl(t))).join('')+oc(r>=4,caja('El doble de diferencia o de superficie, el doble de '+en('energía')+'.',1.3)),340),
 rev:['','','',''],
 cuad:C(K6,[['Sale menos energía',['si hay menos diferencia de temperatura','si hay menos superficie','si el material conduce peor','si la pared es más gruesa']]],ancho('22rem',F6.casa({f:['tejado','pared','ventana'],ver:1}))),
 nota:'Verificado: sin cuentas. Una casa no guarda calor: cede energía.'});}

pantallas.push(U.juego({sub:'6',ep:'6',parte:1,kick:'6. Juego'},{id:'b4-juego',url:'casa.html#r1',titulo:'Juego: la casa que menos gasta',min:3,
 g:['Reto 1: votan la mejora y cuánto bajará el contador; después se prueba.'],
 nota:'Verificado. Reto 1: 80, 50 y 20; gana el aislante. Reto 2: 98 y 56; gana la cámara de aire. Reto 3: 11, 16, 17 y 40; solo vale la primera. Los retos 2 y 3, en casa.'}));

bisagra({id:'b4-bisagra',sub:'5',ep:'5.1',kick:'5.1. ¿Seguimos?',titulo:'Las dos cucharas',
 preg:'Una cuchara de metal y otra de madera llevan toda la noche en el mismo cajón. Al tocarlas, la de metal parece más fría. ¿Por qué?',
 ops:['El metal está a menos temperatura.','El metal pasa frío a la mano.','Están a la misma temperatura, pero el metal se lleva la energía de la mano más deprisa.','La madera guarda calor y el metal no.'],ok:2,
 why:['Llevan toda la noche juntas: misma temperatura.','El frío no pasa.','','El calor no se guarda.'],
 g:['Con los dedos.','La correcta es C. Si falla más de un tercio, repetid con el termómetro sobre las dos.','Pide que expliquen por qué no valen A, B y D.']});

prac({id:'b4-prac1',sub:'5',ep:'5',kick:'5. Practica',titulo:'¿Qué proceso es?',preg:'Di el proceso principal.',n:3,nota:'Verificado: sin cuentas.'},
 [{q:'El suelo caliente quema los pies descalzos',pasos:['<b>Conducción</b>']},{q:'El aire sube sobre una carretera al sol',pasos:['<b>Convección</b>']},{q:'Notas calor en la cara junto a unas brasas',pasos:['<b>Radiación</b>']}]);
prac({id:'b4-manta',sub:'5',ep:'5.1',kick:'5.1. Piensa',titulo:'El cubito con lana',preg:'Dos cubitos iguales al aire, uno envuelto en lana. ¿Cuál dura más?',n:1,nota:'Verificado: sin cuentas.'},
 [{q:'¿Cuál dura más?',pasos:['El de la <b>lana</b>','El aire atrapado deja pasar poca '+en('energía'),'La lana no da calor: aísla']}]);
prac({id:'b4-brisa',sub:'5',ep:'5.2',kick:'5.2. Piensa',titulo:'La brisa de la playa',preg:'De día, la arena está a '+te('40 °C')+' y el mar a '+te('22 °C')+'. ¿Hacia dónde sopla el aire?',n:1,nota:'Verificado: sin cuentas.'},
 [{q:'Paso a paso',pasos:['El aire <b>sube</b> sobre la arena','El del mar ocupa su sitio: <b>brisa desde el mar</b>','De noche se invierte: la arena se enfría antes']}]);
prac({id:'b4-ventana',sub:'6',ep:'6',kick:'6. Piensa',titulo:'Una ventana doble',preg:'Ventana de un vidrio y de dos vidrios con una cámara. ¿Quién aísla de verdad?',n:1,nota:'Verificado: sin cuentas.'},
 [{q:'¿Vidrio o cámara?',pasos:['El <b>gas quieto</b> de la cámara, no el vidrio','Si la cámara es muy ancha, el gas se mueve: hay convección y deja de mejorar']}]);
prac({id:'b4-termo',sub:'6',ep:'6',kick:'6. Piensa',titulo:'Un termo por dentro',preg:'Doble pared con vacío, pared brillante y tapón. ¿Qué frena cada cosa?',n:1,nota:'Verificado: sin cuentas.',
 mas:r=>oc(r>=1,caja('Sirve igual para lo frío: frena la '+en('energía')+' en los dos sentidos.',1.2))},
 [{q:'Las tres partes',pasos:['El <b>vacío</b> frena la conducción y la convección','La <b>pared brillante</b>, la radiación','El <b>tapón</b>, la convección']}]);

UDH.bloque({id:'b4',etq:'Bloque 4 — Cómo viaja y cómo frenarlo',etqCopia:'Al cuaderno',fecha:'Puntos 5 y 6',titulo:'Cómo viaja y cómo frenarlo',
 resumen:'Conducción, convección, radiación y aislamiento.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5':'Cómo viaja la energía','6':'Aislar una casa'},
 pantallas});
})();
