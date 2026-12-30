/* UD5 FyQ · Bloque 3 · Se conserva, pero se degrada (pp. 220-221) · ep 2.2, 2.3 · 1-2 sesiones.
   Barras de UDH.F5; los dibujos locales usan solo line, rect, circle, text y g. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,F5=UDH.F5,U=UDH.U5,{en,nb}=U;
const K22='2.2. La energía se conserva',K23='2.3. La energía se degrada';
const ORDEN=['potencial','cinética','térmica'];

/* ---------- maquetación ---------- */
const movil=()=>innerWidth<=700;
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const dos=(fig,txt,base,cl)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div'+(cl?' class="'+cl+'"':'')+' style="flex:1 1 '+(base||460)+'px;min-width:0">'+fig+'</div><div style="flex:1 1 340px;min-width:0">'+txt+'</div></div>';
const caja=(h,t)=>'<p class="box" style="font-size:'+(t||1.5)+'rem">'+h+'</p>';
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%;margin:0 auto">'+h+'</div>';
const J=v=>en(v+' J'),kJ=v=>en(v+' kJ');

/* ---------- dibujo ---------- */
const svg=(w,h,s,lab,max)=>H.svgF(w,h,s,lab,60).replace(/max-width:\d+px/,'max-width:'+(max||'100%'));
const ln=(x1,y1,x2,y2,w,ex)=>H.lin(x1,y1,x2,y2,'currentColor',w||2.5,' stroke-linecap="round"'+(ex||''));
const ci=(x,y,r,ex)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"'+(ex||'')+'/>';
const tx=(x,y,t,s,a,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||19)+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'">'+t+'</text>';
const barras=(casos,u,total,ocultos)=>F5.barras({casos:casos.map(c=>({n:c[0],p:c.slice(1).map((v,i)=>[ORDEN[i],v])})),u,total,oc:ocultos,orden:ORDEN});

/* piedra que cae desde un saliente: cuatro posiciones */
const figPiedra=suelo=>{let s=ln(20,250,230,250,4)+ln(20,40,70,40,4)+ln(70,40,70,250,4)+ln(130,66,130,212,2,' stroke-dasharray="6 6"')+ln(122,200,130,214,2)+ln(138,200,130,214,2);
  s+=ci(100,30,14)+ci(130,134,14)+ci(130,232,14)+tx(122,24,'arriba',19,'start')+tx(152,140,'a media altura',19,'start')+tx(152,224,'antes del suelo',19,'start');
  if(suelo)s+=ci(100,236,12)+tx(100,278,'en el suelo');
  return svg(300,290,s,'Una piedra que cae desde un saliente: arriba, a media altura y justo antes del suelo','19rem')};

/* pelota que bota y sube cada vez menos */
const figBote=()=>{let s=ln(20,230,500,230,4)+ci(50,40,14)+ln(50,58,50,214,2.5);
  [[50,230,170,140],[220,230,140,90]].forEach(([x0,y0,w,h])=>{let a=x0,b=y0;for(let k=1;k<=16;k++){const t=k/16,x=x0+w*t,y=y0-h*4*t*(1-t);s+=ln(a,b,Math.round(x),Math.round(y),2,' stroke-dasharray="5 6"');a=Math.round(x);b=Math.round(y)}});
  s+=ci(135,90,14)+ci(290,140,14)+tx(72,30,'se suelta',20,'start')+tx(250,262,'bota y sube cada vez menos',20);
  return svg(520,272,s,'Una pelota que se suelta, bota y sube cada vez menos','34rem')};

const pantallas=[];

/* 1. PORTADA */
pantallas.push({id:'b3-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 3',titulo:'Se conserva, pero se degrada',min:1,solo:1,
 g:['Presenta el bloque: cuánta energía hay antes y después, y para qué sirve la que queda. Señala los deberes.'],
 cuerpo:()=>U.indice('b3',[['2.2',K22],['2.3',K23]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 220-221.</b><br>En clase: actividad 12.<br>Deberes: actividades 33 y 35 (p. 228).</p>',
 nota:'Verificado: sin cuentas. Deberes: actividades 33 y 35 de la p. 228. En clase: actividad 12.'});

/* 2-3. VÍDEO Y ANIMACIÓN DEL PÉNDULO */
const B22={sub:'2.2',ep:'2.2',parte:1,kick:K22};
pantallas.push(U.video(B22,{id:'b3-pendulo-v',yt:'WfQwE168Jes',titulo:'Vídeo: una bola de bolos frente a la cara',min:2,
 preg:'La bola sale pegada a la cabeza, sin empujón. ¿Le dará al volver?',
 aviso:'Está en inglés. No lo intentéis: si la bola sale empujada, o si te mueves hacia delante, golpea.',
 idea:'La bola no vuelve más alto que al salir.',
 g:['Que voten antes de abrir el vídeo: le da, se queda antes o llega justo.',
    'No le da. Por qué se queda un poco antes lo cuenta la animación que viene ahora.'],
 nota:'Vídeo sin ver entero (dura 3 min 22 s): elegir antes de clase el segundo de inicio y comprobar que se ve la vuelta.'}),
U.anim3d(B22,{id:'b3-pendulo-3d',nombre:'pendulo',titulo:'Animación: la bola que vuelve',min:4,
 g:['Votan: ¿le dará al volver? La bola sale sin empujón y el robot no se mueve.',
    'Imagen parada abajo. Lean las barras: la potencial ha pasado casi toda a cinética.',
    'Al volver falta 1 J de potencial, que ya es térmica. Por eso se queda a 3 cm.',
    'Ahora sale empujada: 20 + 5 J. Vuelve más alto y el robot se aparta.',
    'Compara los dos casos: sin empujón y con empujón.'],
 nota:'20 J arriba, a 0,5 m sobre el punto más bajo; 19 J al volver, a 0,475 m. En el caso empujado vuelve con 23,9 J y 1,1 J son térmica.'}));

/* 4. LA PIEDRA QUE CAE */
pantallas.push({id:'b3-conserva',sub:'2.2',ep:'2.2',parte:1,kick:K22,titulo:'¿Y dónde está ahora la energía?',min:5,solo:1,cmin:3,
 g:['Piedra que cae, sin contar el aire. Pregunta cuánta energía habrá a media altura antes de destapar nada.',
  'Arriba y quieta: toda es potencial, por la altura.',
  'A media altura: la mitad sigue siendo potencial y la otra mitad ya es cinética. Las barras suman lo mismo.',
  'Justo antes del suelo: toda es cinética.',
  'La piedra se para en el suelo. Que contesten antes de descubrir: muchos dirán que la energía se ha gastado.',
  'Es térmica de la piedra y del suelo, que se han calentado muy poco. El total sigue siendo el mismo.',
  'Al cuaderno: la frase y las tres primeras barras. Tres minutos.'],
 cuerpo:r=>{const c=[['arriba',100,0],['media altura',50,50],['antes del suelo',0,100],r>=5?['en el suelo',0,0,100]:['en el suelo']];
  return'<p class="preg">Cae una piedra. No contamos el aire. El total es '+J(100)+'.</p>'+
  dos(barras(c,'J',100,[0,1,2,3].filter(i=>i>=(r>=5?4:Math.min(r,3))))+
   oc(r>=4,'<p class="xl" style="margin:.3rem 0">¿Y al quedarse en el suelo?</p>')+
   oc(r>=5,H.clave(1,'<b>El total no cambia</b>','<p class="xl" style="margin:.3rem 0">'+J(100)+' de térmica, en la piedra y el suelo.</p>')),
   ancho('18rem',figPiedra(r>=4)),900,'u5-bar')},
 rev:['','','','',''],
 cuad:C(K22,[['',['La energía no se crea ni se destruye: se transfiere o se transforma.','<b>El total no cambia</b>.']]],ancho('34rem',barras([['arriba',100,0],['media altura',50,50],['antes del suelo',0,100]],'J',100))),
 nota:'Verificado: 100 + 0 = 50 + 50 = 0 + 100 = 100 J. Se ignora el aire: hay que decirlo. Fácil equivocarse: decir que potencial más cinética se conserva siempre (solo si no aparece térmica) o decir «calor» en vez de «térmica».'});

/* 5. ANIMACIÓN DE LA MONTAÑA RUSA */
pantallas.push(U.anim3d(B22,{id:'b3-montana-3d',nombre:'montana',titulo:'Animación: la montaña rusa',min:4,
 g:['Votan: ¿puede la segunda cima ser más alta que la salida?',
    'En el valle: 0 de potencial, 180 kJ de cinética y 20 kJ de térmica. El total no cambia.',
    'En la cima de 6 m: 120 + 45 + 35. Le queda cinética, así que pasa.',
    'Con una cima de 11 m se para a 8 m y retrocede: harían falta 220 kJ.',
    'Tres barras de la misma altura. La térmica solo crece.'],
 nota:'La potencial es 20 kJ por metro. A 8 m tiene 160 kJ de potencial y 40 kJ de térmica.'}));

/* Ejercicio de barras: la plantilla de ejercicio con sus cuatro rótulos propios.
   En «Restar», el espacio fino entre número y unidad evita los recuadros partidos sobre la cuenta. */
const barrasEj=(base,e)=>{const p=U.ejPag(base,e),c=p.cuerpo;
  p.cuerpo=(r,st)=>c(r,st).replace('flex:0 1 21rem','flex:0 1 34rem').replace('>Fórmula: ','>Total: ').replace('>Sustituir: ','>Restar: ').replace('>Resolver: ','>Resultado: ');return p};

/* 6. LO QUE FALTA EN LA BARRA */
pantallas.push(barrasEj({sub:'2.2',ep:'2.2',parte:1,kick:K22},{id:'b3-resta',titulo:'¿Cuánta es ya térmica?',min:4,
 q:'Una vagoneta sale en reposo con '+kJ(500)+' de potencial. En el fondo tiene '+kJ(460)+' de cinética y nada de potencial. ¿Cuánta es ya térmica?',
 pasos:['salida: '+kJ(500)+' de potencial; fondo: '+kJ(460)+' de cinética',kJ(500)+', los mismos en la salida y en el fondo',en('500\u202fkJ − 460\u202fkJ = 40\u202fkJ'),
  kJ(40)+' están ahora en los raíles, las ruedas y el aire, como térmica'],
 fig:hecho=>barras([['salida',500,0],hecho?['fondo',0,460,40]:['fondo',0,460]],'kJ',500),
 g:['Antes de cada paso, que lo digan ellos.','El hueco de la barra del fondo tiene que llenarse con algo.','Cierra con la pregunta: ¿y dónde está ahora esa energía?','Resuelto.'],
 nota:'Verificado: 500 − 460 = 40 kJ. «En reposo» significa que al salir no hay cinética. Fácil equivocarse: decir que los 40 kJ se han perdido o gastado.'}));

/* 7. ANIMACIÓN DE LA PELOTA */
pantallas.push(U.anim3d({sub:'2.3',ep:'2.3',parte:2,kick:K23},{id:'b3-pelota-3d',nombre:'pelota',titulo:'Animación: el balón que bota',min:3,
 g:['Votan: ¿volverá a la misma altura?',
    'Primer bote: 6 J de potencial y 2 J de térmica. Sube a 1,2 m.',
    'Segundo bote: 4,5 J y 3,5 J. Sube a 0,9 m.',
    'Pregunta: ¿dónde está la energía que falta en la altura? En la térmica.'],
 nota:'La potencial es 5 J por metro. Se desprecia el rozamiento con el aire mientras sube y baja.'}));

/* 8. LA PELOTA: SE DEGRADA */
{const bote=ocultos=>barras([['al soltarla',8,0,0],['tras bote 1',6,0,2],['tras bote 2',4.5,0,3.5]],'J',8,ocultos);
pantallas.push({id:'b3-degrada',sub:'2.3',ep:'2.3',parte:2,kick:K23,titulo:'La pelota sube cada vez menos',min:5,solo:1,cmin:3,
 g:['Suelta una pelota de verdad y que miren hasta dónde sube. Las barras son del punto más alto, donde está quieta un instante.',
  'Al soltarla: toda es potencial.',
  'Arriba tras el primer bote: menos potencial y aparece térmica. Pregunta cuánto suman.',
  'Tras el segundo bote: todavía más térmica y el mismo total. Que contesten la pregunta antes de seguir.',
  'No se puede: está repartida en muy poco calentamiento del suelo, del aire y de la pelota.',
  'Dos preguntas distintas: cuánta hay y para qué sirve. La cantidad es igual; la utilidad, menor.',
  'Al cuaderno: la frase y las barras de la pelota. Tres minutos.'],
 cuerpo:r=>'<p class="preg">Barras de la pelota en el punto más alto. El total es '+J(8)+'.</p>'+
  dos(bote([0,1,2].filter(i=>i>=r)),
   oc(r>=3,'<p class="xl" style="margin:.3rem 0">¿Se puede recoger esa térmica y volver a subir la pelota?</p>')+
   oc(r>=4,'<p class="xl" style="margin:.3rem 0"><b>No</b>: está repartida por el suelo, el aire y la pelota.</p>')+
   oc(r>=5,'<table class="t wrap" style="width:100%;font-size:'+(movil()?1.1:1.5)+'rem"><tr><th class="l">Cantidad de '+en('energía')+'</th><td>igual</td></tr><tr><th class="l">Utilidad</th><td>menor</td></tr></table>'+
     H.clave(1,'<b>La misma cantidad, menos útil</b>')),800),
 rev:['','','','',''],
 cuad:C(K23,[['',['Al transformarse, parte acaba como térmica repartida por el ambiente.','Hay la <b>misma cantidad</b>, pero es <b>menos aprovechable</b>.']]],ancho('34rem',bote())),
 nota:'Verificado: 8 + 0 = 6 + 2 = 4,5 + 3,5 = 8 J. Fácil equivocarse: decir que la energía se gasta en cada bote, o que se conserva la potencial más la cinética.'});}

/* 9. BISAGRA */
{const O=['Se ha gastado en cada bote.','Hay la misma, pero una parte ya es térmica del suelo, el aire y la pelota.','Se ha convertido en fuerza contra el suelo.','No ha cambiado nada: toda sigue siendo potencial.'],
 W=['No se gasta: el total es el mismo.','Correcta.','Fuerza y energía no son lo mismo: la energía no se convierte en fuerza.','El total no cambia, pero la forma sí: sube menos porque hay menos potencial.'];
pantallas.push({id:'b3-bisagra',sub:'2.3',ep:'2.3',parte:2,kick:'2.3. ¿Seguimos?',titulo:'¿Qué ha pasado con la energía?',min:3,solo:1,
 g:['Todos a la vez, con los dedos: A, B, C o D. No corrijas todavía.',
  'La correcta es B. Si falla más de un tercio, repetid con las barras de la pelota.',
  'Cada opción delata una idea: pide que expliquen por qué no valen A, C y D.'],
 cuerpo:r=>'<p class="preg">Una pelota se deja caer y sube cada vez menos. ¿Qué ha pasado con la '+en('energía')+'?</p>'+
  dos(figBote(),O.map((o,k)=>'<p class="xl" style="margin:.5rem 0'+(r>=1&&k===1?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+o+(r>=1&&k===1?' ✓':'')+
   '<span style="display:block;font-size:.8em;font-weight:400;color:var('+(k===1?'--ok,#15803d':'--no,#b91c1c')+')'+(r>=2?'':';visibility:hidden')+'">'+(k===1?'':'✗ ')+W[k]+'</span></p>').join(''),380,'u5-fig'),
 rev:['',''],
 nota:'Verificado: sin cuentas. A: la energía se gasta. C: confunde fuerza y energía. D: recita la conservación sin mirar la forma. Formativa: no se registra.'});}

/* 10. JUEGO */
pantallas.push(U.juego(B22,{id:'b3-juego',url:'montana.html#r1',titulo:'Juego: diseña la montaña rusa',min:3,
 g:['Reto 1: la primera cima, lo más alta posible. Primero votan hasta dónde llega y después se suelta.'],
 nota:'A la primera cima llegan 185 kJ: 9 m piden 180 kJ y 10 m, 200 kJ. Máximos: 9; 9, 8 y 7; con doble rozamiento, 8, 6 y 5 m.'}));

/* 11-12. PRÁCTICA DE BARRAS (solo alumno) */
const prac=(o)=>pantallas.push(barrasEj({sub:o.sub,ep:o.sub,parte:o.parte,alu:1,kick:o.sub+'. Practica'},Object.assign(o,{min:3,
 g:['Primero decide en el cuaderno y comprueba con «Paso ▶».','Resuelto.']})));
prac({id:'b3-prac1',sub:'2.2',parte:1,titulo:'El columpio',
 q:'Arriba, un columpio tiene '+J(300)+' de potencial. Abajo tiene '+J(290)+' de cinética. ¿Cuánta es ya térmica?',
 pasos:['arriba: '+J(300)+' de potencial; abajo: '+J(290)+' de cinética',J(300)+', los mismos arriba y abajo',en('300\u202fJ − 290\u202fJ = 10\u202fJ'),J(10)+' están ahora en las cuerdas, los enganches y el aire, como térmica'],
 fig:hecho=>barras([['arriba',300,0],hecho?['abajo',0,290,10]:['abajo',0,290]],'J',300),
 nota:'Verificado: 300 − 290 = 10 J. Abajo se toma la potencial como cero.'});
prac({id:'b3-prac2',sub:'2.2',parte:1,titulo:'La segunda cima',
 q:'Una vagoneta tiene en total '+kJ(300)+'. En la segunda cima, '+kJ(190)+' son de potencial y '+kJ(40)+' de térmica. ¿Cuánta es cinética?',
 pasos:['total: '+kJ(300)+'; potencial: '+kJ(190)+'; térmica: '+kJ(40),kJ(300),en('300\u202fkJ − 190\u202fkJ − 40\u202fkJ = 70\u202fkJ'),kJ(70)+' están ahora en la vagoneta, como cinética: en la cima todavía se mueve'],
 fig:hecho=>barras([hecho?['segunda cima',190,70,40]:['segunda cima',190,0,40]],'kJ',300),
 nota:'Verificado: 300 − 190 − 40 = 70 kJ. Fácil equivocarse: olvidar restar la térmica.'});

/* 13. DOS BOMBILLAS */
{const L=[['primera',4,6],['segunda',1,9]].map(x=>({q:'La '+x[0]+': de '+J(10)+' eléctricos, '+J(x[1])+(x[1]>1?' salen':' sale')+' como luz visible y el resto acaba como térmica.',
  pasos:['Térmica: '+J(10)+' − '+J(x[1])+' = '+J(x[2]),J(x[2])+' están ahora en la bombilla y el aire']}));
pantallas.push({id:'b3-prac3',sub:'2.3',ep:'2.3',parte:2,alu:1,kick:'2.3. Practica',titulo:'Dos bombillas',min:3,solo:1,ej:L,ejHasta:0,
 g:['Primero calcula en el cuaderno y comprueba con «Paso ▶».','Compara para qué se enciende una bombilla: interesa la luz.'],
 cuerpo:(r,st)=>'<p class="preg">¿Cuánta es térmica en cada bombilla? ¿Cuál aprovecha mejor la '+en('energía')+'?</p>'+
  tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?1:2)+',minmax(0,1fr))"')+
  oc(r>=1,caja('La <b>primera</b>: de la misma cantidad saca más luz.')),
 rev:[''],
 nota:'Verificado: 10 − 4 = 6 J y 10 − 1 = 9 J. Las dos conservan la energía; cambia la parte útil.'});}

/* 14. ¿Y AL REVÉS? */
pantallas.push({id:'b3-piedra',sub:'2.3',ep:'2.3',parte:2,alu:1,kick:'2.3. Piensa',titulo:'¿Puede pasar al revés?',min:3,solo:1,
 g:['Decide antes de mirar la respuesta y di por qué.','La cuenta cuadraría, pero no ocurre.'],
 cuerpo:r=>'<p class="preg">¿Puede el suelo enfriarse un poco y lanzar la pelota hacia arriba?</p>'+
  oc(r>=1,'<p class="xl">La conservación no lo prohíbe: el total sería el mismo.</p><p class="xl">Pero <b>nunca ocurre</b>.</p>'+caja('La térmica repartida <b>no vuelve a juntarse sola</b>.')),
 rev:[''],
 nota:'Verificado: sin cuentas. Fácil equivocarse: responder que la conservación lo impide.'});

UDH.bloque({id:'b3',etq:'Bloque 3 — Se conserva, pero se degrada',etqCopia:'Al cuaderno',fecha:'Puntos 2.2 y 2.3',titulo:'Se conserva, pero se degrada',
 resumen:'Cuánta energía hay antes y después de una transformación y por qué cada vez se aprovecha peor.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2.2':'Conservación','2.3':'Degradación'},
 pantallas});
})();
