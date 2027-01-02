/* UD5 FyQ · Bloque 2 · Formas de energía y cadenas (pp. 217-219) · ep 2 y 2.1 · 1 sesión larga. */
(function(){
'use strict';
const {C}=window.UDH,{L1,ES}=UDH.L,H=UDH.H,F5=UDH.F5,U=UDH.U5,{indice,en,nb}=U;
const {oc,rojo,lin}=H;
const P=[];
const K2='2. Transferir y transformar',K21='2.1. Formas y cadenas';
const INK='currentColor',NA='#c2410c';
const ancho=()=>innerWidth>700;
const idea=h=>'<p class="box" style="margin-top:.6rem;font-size:'+(ancho()?1.5:1.2)+'rem">'+nb(h)+'</p>';
const rejilla=(n,m,h,cl)=>'<div'+(cl?' class="'+cl+'"':'')+' style="display:grid;gap:.6rem;grid-template-columns:repeat('+(ancho()?n:m)+',minmax(0,1fr))">'+h+'</div>';
const tarjeta=(h,cl)=>'<div class="ud-card'+(cl?' '+cl:'')+'" data-ek="0" style="min-width:0;text-align:center">'+h+'</div>';

/* ---- dibujos pequeños (lienzo de 120 × 90) ---- */
const T=H.txt(INK,15);
const rc=(x,y,w,h,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>';
const ci=(x,y,r,lleno)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+INK+'" stroke-width="2.5" '+(lleno?'fill="'+INK+'"':'style="fill:var(--surface,#eaf2fb)"')+'/>';
const l=(x1,y1,x2,y2,w,c)=>lin(x1,y1,x2,y2,c||INK,w||2.5,' stroke-linecap="round"');
/* en tinta: aquí las flechas son movimiento. El naranja, solo para una fuerza */
const flecha=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),p=d=>l(x2,y2,Math.round(x2-10*Math.cos(a+d)),Math.round(y2-10*Math.sin(a+d)),3,c);return l(x1,y1,x2,y2,3,c)+p(.5)+p(-.5)};
const ICO={
  balon:['Balón que rueda',l(6,78,114,78)+ci(70,52,25)+ci(70,52,7,1)+l(8,40,32,40)+l(4,55,30,55)+l(10,69,32,69)],
  maceta:['Maceta en un balcón',rc(16,50,88,7)+l(24,57,24,88)+l(96,57,96,88)+l(46,57,46,88,1.5)+l(74,57,74,88,1.5)+rc(44,28,32,22,3)+l(60,28,60,8)+ci(52,14,6)+ci(69,11,6)],
  bocadillo:['Bocadillo',rc(12,28,96,20,10)+l(14,55,30,50,4)+l(30,50,48,56,4)+l(48,56,68,50,4)+l(68,50,88,56,4)+l(88,56,106,50,4)+rc(14,60,92,15,6)],
  pila:['Pila',rc(32,18,56,66,6)+rc(50,9,20,9,2)+T(60,44,'+',{s:24,b:1})+T(60,72,'−',{s:24,b:1})],
  muelle:['Muelle apretado',rc(30,8,60,14,3)+[0,1,2,3,4,5].map(i=>l(i%2?80:40,24+i*9,i%2?40:80,33+i*9)).join('')+l(20,81,100,81,4)+flecha(104,8,104,42,NA)],
  agua:['Agua caliente',rc(28,36,64,46,6)+l(30,48,90,48,1.5)+[44,60,76].map(x=>l(x,30,x-5,21)+l(x-5,21,x,12)).join('')+T(60,72,'80 °C',{s:17,b:1})],
  cable:['Cable de un aparato encendido',rc(6,30,26,34,4)+l(14,40,14,48,4)+l(24,40,24,48,4)+l(32,54,52,70)+l(52,70,74,56)+rc(74,30,42,34,5)+ci(95,47,11)+l(95,47,95,39)+l(95,47,102,51)],
  sol:['Luz del Sol',ci(60,45,19)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,p=r=>[Math.round(60+r*Math.cos(a)),Math.round(45+r*Math.sin(a))];return l(...p(27),...p(41),3)}).join('')],
  uranio:['Uranio',rc(20,62,80,22,8)+ci(48,42,13)+ci(70,40,13)+ci(60,58,13)+T(60,20,'U',{s:22,b:1})],
  linterna:['Linterna de pilas',rc(8,34,56,26,5)+rc(64,26,20,42,3)+l(28,30,42,30,4)+l(90,36,112,26,3)+l(90,47,116,47,3)+l(90,58,112,68,3)]
};
/* Las pantallas estiran todo svg al ancho de su hueco: el tamaño lo pone la caja. En el aula, en vh (el rem del monitor es grande) */
const marco=(w,vb,lab,g)=>'<div style="width:'+w+';max-width:100%;margin:0 auto"><svg class="ud-an" viewBox="'+vb+'" role="img" aria-label="'+lab+'" style="display:block;height:auto">'+g+'</svg></div>';
const dib=(k,w)=>marco(w,'0 0 120 90',ICO[k][0],ICO[k][1]);
/* dibujos de la copia 2 */
const figCopia2=H.svgF(360,130,
  ci(34,58,20,1)+ci(100,58,20)+flecha(36,22,98,22)+T(68,112,'transferir',{s:19,b:1})+
  lin(186,8,186,122,INK,1,' stroke-dasharray="4,5"')+rc(230,8,30,24,9)+flecha(245,38,245,80)+l(205,90,335,90)+T(268,120,'transformar',{s:19,b:1}),
  'Dos bolas que chocan: transferir. Una piedra que cae: transformar',24);
/* cadena a lo ancho de su hueco (como mucho, el ancho dado). En móvil el dibujo quedaría diminuto: va en cajas de texto */
const caja=t=>'<span class="u5-ca">'+t+'</span>';
/* paso: cuántas cajas se ven; la última en salir va resaltada, como su paso. Sin paso, todas */
const cadT=(f,fin,t,paso)=>{const n=paso==null?9:paso,q=[...f,...fin];
  return'<span style="display:inline-flex;flex-wrap:wrap;gap:.3rem '+(ancho()?'.4rem':'.15rem')+';align-items:center;margin:.4rem 0;font-size:'+t+'rem">'+q.map((x,k)=>(k?'<b'+(k<n?'':' style="visibility:hidden"')+'>'+(k>f.length?'+':'→')+'</b>':'')+
    (k<n?caja(x).replace('u5-ca','u5-ca'+(k===n-1&&n<5?' ya':'')):'<span class="u5-ca no"><span style="visibility:hidden">'+x+'</span></span>')).join('')+'</span>'};
const cad=(f,fin)=>ancho()?'<div style="width:85vh;max-width:100%">'+F5.cadena({f,fin,ver:1}).replace(/max-width:\d+px/,'max-width:none')+'</div>':'<div>'+cadT(f,fin,.85)+'</div>';
/* cadena de un ejercicio: cada paso enciende su caja */
const cadP=(f,fin)=>n=>'<div>'+cadT(f,fin,ancho()?1.6:.85,n)+'</div>';
/* dos cadenas rotuladas, una por línea, en cajas de texto: dibujadas quedarían pequeñas en el aula.
   x[3]: paso en el que sale la línea entera; sin él, las cajas se encienden una a una */
const dosCad=(L,n)=>'<div style="display:grid;grid-template-columns:'+(ancho()?'auto 1fr':'1fr')+';gap:0 1rem;align-items:center;font-size:'+(ancho()?1.5:1.2)+'rem">'+L.map(x=>{const v=!x[3]||n>=x[3]?'':'visibility:hidden';return'<b style="'+v+'">'+x[0]+'</b><span style="'+v+'">'+cadT(x[1],x[2],ancho()?1.5:.85,x[3]?9:n).replace(/u5-ca/g,x[3]&&n===x[3]?'u5-ca ya':'u5-ca')+'</span>'}).join('')+'</div>';

/* 1. PORTADA */
P.push({id:'b2-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 2',titulo:'Formas de energía y cadenas',min:1,solo:1,
  g:['Presenta el bloque: qué formas tiene la energía, quién la tiene en cada momento y cómo se escribe su recorrido. Señala los deberes.'],
  cuerpo:()=>indice('b2',[['2.1','2.1.1 Formas de energía'],['2','2. Transferir y transformar'],['2.1','2.1.2 Cadenas de energía']])+
    '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 217-219.</b><br>En clase: actividad 9.<br>Deberes: actividad 10 (p. 219).</p>',
  nota:'Verificado: deberes, A10 de la p. 219; en clase, A9. Sin cuentas en todo el bloque.'});

/* 2. QUIETO NO ES SIN ENERGÍA */
{const Q=[['maceta','por estar en alto'],['bocadillo','en sus sustancias'],['pila','en sus sustancias'],['balon','por moverse']];
P.push({id:'b2-quieto',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'¿Cuáles tienen energía?',min:2,solo:1,
  g:['Votación a mano alzada, objeto por objeto, antes de destapar.','Las cuatro. Para la maceta: ¿qué pasaría si se cayera? Para la pila y el bocadillo: ¿qué se consigue con ellos?'],
  cuerpo:r=>'<p class="preg">Vota cada una: ¿sí o no?</p>'+
    rejilla(4,2,Q.map(q=>tarjeta(dib(q[0],ancho()?'24vh':'8rem')+'<p style="margin:.3rem 0;font-weight:700;font-size:1.2rem">'+ICO[q[0]][0]+'</p>'+
      oc(r>=1,'<p style="margin:0;font-size:1.2rem">'+H.verde('✓ Sí')+', '+q[1]+'</p>'))).join(''))+
    oc(r>=1,idea('Las cuatro. <b>Estar quieto no es no tener energía.</b>')),
  rev:[''],
  nota:'Verificado: maceta, potencial; bocadillo y pila, química; balón, cinética. Error frecuente: «si está quieto, no tiene energía».'});}

/* 3. LAS SIETE FORMAS */
{const L=[{q:'',pasos:['','','','','','','']}];
/* [dibujo, paso en el que aparece el nombre, forma] */
const F=[['balon',1,'cinética'],['maceta',2,'potencial'],['muelle',2,'potencial'],['agua',3,'térmica'],['pila',4,'química'],['cable',5,'eléctrica'],['sol',6,'radiante'],['uranio',7,'nuclear']];
const iconos=rejilla(4,4,F.filter(f=>f[0]!=='muelle').map(f=>'<div style="text-align:center;line-height:1.15">'+dib(f[0],ancho()?'11vh':'4rem')+en(f[2])+'</div>').join(''),'u5-ico');
P.push({id:'b2-formas',sub:'2.1',ep:'2.1',parte:1,kick:K21,titulo:'Las formas de la energía',min:6,solo:1,ej:L,ejHasta:0,cmin:4,
  g:['Con «Paso ▶» aparece un nombre cada vez. Antes de cada uno, pregunta por qué tiene energía ese objeto. La maceta y el muelle salen juntos.',
    'Cinética y potencial, sumadas, se llaman energía mecánica.',
    'Al cuaderno: las siete formas, cada una con su icono. Cuatro minutos.'],
  cuerpo:(r,st)=>{const n=ES(L,0,r,st).n;
    return'<p class="preg">¿De qué forma es la energía de cada uno?</p>'+
    rejilla(4,2,F.map(f=>tarjeta(dib(f[0],ancho()?'18vh':'6rem')+'<p style="margin:.2rem 0 0;line-height:1.2">'+ICO[f[0]][0]+'</p>'+
      oc(n>=f[1],'<p style="margin:0;font-size:1.5rem">'+en('<b>'+f[2]+'</b>')+'</p>'),'u5-m2')).join(''))+
    oc(r>=1,idea(en('cinética')+' + '+en('potencial')+' = <b>mecánica</b>'))},
  rev:[''],
  cuad:C('2.1.1. Formas de energía',[['Cinética',['por moverse']],['Potencial',['por la altura o por estar deformado']],['Térmica',['por la agitación de las partículas']],['Química',['la de las sustancias']],['Eléctrica',['la de la corriente']],['Radiante',['la de la luz']],['Nuclear',['la del núcleo de los átomos']]],iconos),
  nota:'Verificado: siete formas; la mecánica es la suma de cinética y potencial, no una octava. Error frecuente: «la energía se convierte en movimiento» (se convierte en energía cinética) y creer que la química «aparece» al arder: ya estaba en las sustancias. Copia por encima del techo de la sesión, aceptado.'});}

/* 4. ANIMACIÓN: después de las formas, porque usa sus nombres */
P.push(U.anim3d({sub:'2',ep:'2',parte:1,kick:K2},{id:'b2-encendedor-3d',nombre:'encendedor',titulo:'Animación: una cadena hasta la cerilla',min:4,
 g:['Pregunta antes de mover nada: ¿quién tiene la energía y de qué forma es? Que lo digan para cada objeto.',
    'La bola baja. Mismo cuerpo, otra forma: se transforma.',
    'Golpe en la rueda. Misma forma, otro cuerpo: se transfiere.',
    'La cerilla roza y prende. El roce solo inicia la reacción: la energía de la llama ya estaba en la cerilla.',
    'Cuatro pasos con su rótulo. Que digan qué cambia en cada uno: el cuerpo o la forma.'],
 nota:'No hay números a propósito. No decir que la llama sale de la energía de la bola.'}));

/* 5. TRANSFERIR Y TRANSFORMAR */
{const L=[{q:'',pasos:['','','','']}];
const CASOS=[['Una bola de billar golpea a otra',ci(30,56,19,1)+ci(86,56,19)+flecha(14,22,70,22)+l(6,78,114,78),
    'La otra bola',en('cinética')+', como antes','<b>Se transfiere</b>'],
  ['Una piedra cae',rc(42,6,32,24,10)+flecha(58,36,58,72)+l(8,80,112,80),
    'La misma piedra','antes '+en('potencial')+', ahora '+en('cinética'),'<b>Se transforma</b>'],
  ['Una cucharilla en el café caliente',rc(30,34,52,48,8)+l(32,46,80,46,1.5)+l(64,62,98,10,5)+l(82,48,98,48)+l(98,48,98,68)+l(98,68,82,68),
    'Pasa del café a la cucharilla',en('térmica')+', como antes','<b>Se transfiere</b>'],
  ['Un hornillo eléctrico calienta un cazo',rc(12,64,96,20,4)+l(28,62,92,62,5)+rc(32,30,56,28,3)+l(88,38,116,32,4)+l(12,74,2,74)+[46,60,74].map(x=>l(x,24,x,10,2)).join(''),
    'De la placa pasa al cazo',en('eléctrica')+' → '+en('térmica'),'<b>Las dos cosas</b>']];
P.push({id:'b2-transferir',sub:'2',ep:'2',parte:1,kick:K2,titulo:'¿Se transfiere o se transforma?',min:5,solo:1,ej:L,ejHasta:0,cmin:2,
  g:['Las dos preguntas quedan fijas arriba. Con «Paso ▶», un caso cada vez: primero responden quién la tiene y después de qué forma es.',
    'Transferir es cambiar de cuerpo; transformar es cambiar de forma. En el hornillo pasan las dos.',
    'Al cuaderno: las dos definiciones y los dos dibujos. Dos minutos.'],
  cuerpo:(r,st)=>{const n=ES(L,0,r,st).n;
    return'<p class="preg">¿Quién la tiene ahora? ¿De qué forma es ahora?</p>'+
    rejilla(4,1,CASOS.map((c,k)=>tarjeta('<p style="margin:0;font-weight:700;font-size:1.2rem;min-height:'+(ancho()?'3em':'0')+'">'+c[0]+'</p>'+
      marco(ancho()?'32vh':'8rem','0 0 120 90',c[0],c[1])+
      oc(n>k,'<p style="margin:.3rem 0;font-size:1.2rem"><span class="muted">Quién:</span> '+c[2]+'<br><span class="muted">Forma:</span> '+c[3]+'</p><p style="margin:.3rem 0 0;font-size:1.4rem">'+c[4]+'</p>'),'u5-m1')).join(''))+
    H.clave(r>=1,'Otro cuerpo: se <b>transfiere</b>. Otra forma: se <b>transforma</b>.')},
  rev:[''],
  cuad:C('2. Transferir y transformar',[['Transferir',['la energía pasa de un cuerpo a otro']],['Transformar',['la energía cambia de forma']]],'<div style="width:30rem;max-width:100%">'+figCopia2+'</div>'),
  nota:'Verificado: billar, de una bola a otra, cinética; piedra, potencial a cinética; cucharilla, térmica del café a la cuchara; hornillo, eléctrica a térmica y de la placa al cazo. Error frecuente: usar «transferir» y «transformar» como sinónimos.'});}

/* Ejercicio de cadena: la plantilla de ejercicios resueltos con los rótulos de una cadena.
   e.rot = otros rótulos; e.cadena(n) = la cadena, encima de los pasos, con las cajas de los n pasos dados */
const ROT=['Al principio','Por el camino','Lo útil','Lo disipado'];
const PASOS=[{q:'',pasos:['','','','','']}];
const cadEj=(base,e)=>{const p=U.ejPag(base,e),c=p.cuerpo,rot=e.rot||ROT;
  p.cuerpo=(r,st)=>c(r,st).replace('</p>',()=>'</p>'+(e.cadena?e.cadena(ES(PASOS,0,r,st).n):'')).replace(/"ud-sx">(Datos|Fórmula|Sustituir|Resolver): /g,(m,k)=>'"ud-sx">'+rot[['Datos','Fórmula','Sustituir','Resolver'].indexOf(k)]+': ');
  p.g=e.g;return p};
const B={sub:'2.1',ep:'2.1',parte:1,kick:K21};

/* 6. LINTERNA */
{const fig=cad(['química','eléctrica'],['radiante','térmica']);
const p=cadEj(B,{id:'b2-linterna',titulo:'La cadena de una linterna',min:5,
  q:'Enciendes una linterna de pilas. ¿Por qué formas pasa la energía?',
  pasos:[en('química')+', en las pilas',en('eléctrica')+', la de la corriente',en('radiante')+', la de la luz','+ '+en('térmica')+': la bombilla y las pilas se calientan'],
  fig:()=>dib('linterna','30vh'),cadena:cadP(['química','eléctrica'],['radiante','térmica']),
  g:['Con «Paso ▶»: qué hay al principio, por dónde pasa, qué queremos y qué se escapa. Al final, preguntad: ¿y dónde está ahora la energía?',
    'Al cuaderno: la cadena con la linterna. La térmica disipada se escribe siempre.'],
  nota:'Verificado: química → eléctrica → radiante + térmica. Error frecuente: terminar la cadena en la luz y olvidar la térmica.'});
p.cmin=2;
p.cuad=C('2.1.2. Cadenas de energía',[['Linterna',['química → eléctrica → radiante + térmica']],['',['La térmica disipada se escribe siempre.']]],
  '<div style="width:34rem;max-width:100%">'+dib('linterna','30vh')+fig+'</div>',{abajo:1});
P.push(p);}

/* 7. CICLISTA */
P.push(cadEj(B,{id:'b2-bici',titulo:'Un ciclista arranca y frena',min:3,
  q:'Un ciclista arranca y después frena. ¿Por dónde pasa la energía?',
  rot:['Al principio','Lo útil','Lo disipado','Al frenar'],
  pasos:[en('química')+', la que saca del bocadillo',en('cinética')+', ciclista y bici se mueven','+ '+en('térmica')+': los músculos se calientan',en('cinética')+' → '+en('térmica')+', en las zapatas y la llanta'],
  cadena:n=>dosCad([['Arranca',['química'],['cinética','térmica']],['Frena',['cinética'],['térmica'],4]],n),
  mas:r=>'<div style="display:flex;flex-wrap:wrap;gap:0 1.5rem;align-items:center">'+oc(r>=1,'<p class="preg" style="margin:0">¿Y dónde está ahora la energía del bocadillo?</p>')+oc(r>=2,idea('Es '+en('térmica')+': en las zapatas, la llanta, los músculos y el aire.'))+'</div>',
  g:['Con «Paso ▶»: tres pasos para el arranque. El cuarto es otra cadena, la del frenazo.','Que contesten antes de destapar: ¿y dónde está ahora?','Sigue estando, como térmica repartida. No se ha gastado.'],
  nota:'Verificado: química → cinética + térmica; al frenar, cinética → térmica. Error frecuente: decir que al frenar la energía desaparece.'}));
P[P.length-1].rev=['',''];

/* 8. BISAGRA */
{const OP=[['A','eléctrica','química + térmica'],['B','química','eléctrica + térmica','Es el uso del móvil, no la carga.'],['C','eléctrica','química','Olvida la térmica, y el móvil se calienta.'],['D','eléctrica','térmica','Olvida para qué se carga.']];
P.push({id:'b2-bisagra',sub:'2.1',ep:'2.1',parte:1,kick:'2.1. ¿Seguimos?',titulo:'Cargar un móvil',min:3,solo:1,
  g:['Responden todos a la vez, con los dedos (1 = A, 2 = B, 3 = C, 4 = D). No destapar hasta que estén todas las manos.',
    'La A. Si falla más de un tercio, repetir preguntando: ¿qué había antes?, ¿qué hay después?',
    'Cada respuesta errónea señala un fallo distinto.'],
  cuerpo:r=>'<p class="preg">Cargas un móvil y notas que se calienta. ¿Qué cadena lo describe?</p>'+
    OP.map(o=>{const t='<b>'+o[0]+')</b> '+en(o[1])+' → '+en(o[2]),ok=r>=1&&o[0]==='A';
      return'<div style="margin:.4rem 0;display:flex;flex-wrap:wrap;gap:0 2rem;align-items:center">'+L1(ok?'<span style="display:inline-block;border:4px solid var(--ok,#15803d);border-radius:.6rem;padding:0 .6rem">'+t+' '+H.verde('✓')+'</span>':t)+(o[3]?'<span style="font-size:1.5rem'+(r>=2?'':';visibility:hidden')+'">'+rojo('✗ ')+o[3]+'</span>':'')+'</div>'}).join(''),
  rev:['',''],
  nota:'Verificado: al cargar, eléctrica → química + térmica. Formativa: no se registra.'});}

/* 9. JUEGO */
P.push(U.juego(B,{id:'b2-juego',url:'cadenas.html#r1',titulo:'Juego: cadenas de energía',min:3,
 g:['Reto 1: linterna y ventilador. Votan cada ficha y una persona la toca. Las formas finales valen en cualquier orden.'],
 nota:'Al primer fallo da una pista y al segundo, la solución. Los retos 2 y 3, en casa.'}));

/* 10 a 12. PRÁCTICA (solo alumno) */
const BA=Object.assign({alu:1},B),G=['Primero escribe la cadena en el cuaderno; después compruébala con «Paso ▶».'];
P.push(cadEj(BA,{id:'b2-prac1',titulo:'Práctica (1 de 3): una placa solar',min:3,
  q:'Una placa solar carga una batería. Escribe la cadena de energía.',
  pasos:[en('radiante')+', la luz del Sol',en('eléctrica')+', la corriente de los cables',en('química')+', en la batería','+ '+en('térmica')+': la placa y la batería se calientan'],
  cadena:cadP(['radiante','eléctrica'],['química','térmica']),g:G,
  nota:'Verificado: radiante → eléctrica → química + térmica.'}));
P.push(cadEj(BA,{id:'b2-prac2',titulo:'Práctica (2 de 3): tiro con arco',min:3,
  q:'Tensas un arco y sueltas la flecha. Escribe la cadena de energía.',
  pasos:[en('química')+', la de tus músculos',en('potencial')+', el arco está deformado',en('cinética')+', la flecha se mueve','+ '+en('térmica')+': se calientan los músculos, el arco y el aire'],
  cadena:cadP(['química','potencial'],['cinética','térmica']),g:G,
  nota:'Verificado: química → potencial → cinética + térmica. La potencial es elástica: no depende de la altura.'}));
P.push(cadEj(BA,{id:'b2-prac3',titulo:'Práctica (3 de 3): dos coches que arrancan',min:3,
  q:'Arrancan un coche de gasolina y uno eléctrico. Escribe las dos cadenas.',
  pasos:[en('química')+', en la gasolina y en la batería','gasolina: '+en('térmica')+'; eléctrico: '+en('eléctrica'),en('cinética')+', en los dos','+ '+en('térmica')+', en los dos'],
  cadena:n=>dosCad([['Gasolina',['química','térmica'],['cinética','térmica']],['Eléctrico',['química','eléctrica'],['cinética','térmica']]],n),
  mas:r=>'<p class="preg" style="margin:.3rem 0">¿Qué eslabón cambia?</p>'+oc(r>=1,idea('El del medio: '+en('térmica')+' en el de gasolina y '+en('eléctrica')+' en el eléctrico.')),
  g:[G[0],'Solo el motor de gasolina pasa por la térmica antes de moverse.'],
  nota:'Verificado: gasolina, química → térmica → cinética + térmica; eléctrico, química → eléctrica → cinética + térmica. Vale para el arranque: a velocidad constante la cinética no aumenta.'}));

/* 13. NUCLEAR (solo alumno) */
{const n=(x,y,r)=>ci(x,y,r)+ci(x,y,r/4,1);
const fis=H.svgF(300,130,n(52,65,40)+flecha(108,65,158,65)+n(205,35,25)+n(225,95,25),'Fisión: un núcleo grande se divide en dos más pequeños',26);
const fus=H.svgF(300,130,n(40,35,20)+n(40,95,20)+flecha(80,48,128,60)+flecha(80,82,128,70)+n(185,65,34),'Fusión: dos núcleos ligeros se unen en uno',26);
const caso=(t,f,txt)=>tarjeta('<p style="margin:0;font-weight:700;font-size:1.6rem">'+t+'</p>'+f+'<p style="margin:.4rem 0 0;font-size:1.3rem">'+txt+'</p>');
P.push({id:'b2-nuclear',sub:'2.1',ep:'2.1',parte:1,alu:1,kick:K21,titulo:'Energía nuclear: fisión y fusión',min:2,solo:1,
  g:['La energía nuclear está en el núcleo de los átomos y sale de dos maneras.','En el reactor de una central no hay fuego: el uranio no se quema.'],
  cuerpo:r=>'<p class="preg">¿Qué le pasa al núcleo?</p>'+
    rejilla(2,1,caso('Fisión',fis,'Un núcleo grande se divide. Es la de las centrales nucleares.')+caso('Fusión',fus,'Núcleos ligeros se unen. Es la del Sol.'))+
    oc(r>=1,idea('No es una reacción química: <b>no arde nada</b>.')),
  rev:[''],
  nota:'Verificado: fisión en las centrales nucleares; fusión en el Sol. Error frecuente: «la central quema uranio».'});}

UDH.bloque({id:'b2',etq:'Bloque 2 — Formas de energía y cadenas',etqCopia:'Al cuaderno',fecha:'Punto 2',titulo:'Formas de energía y cadenas',
  resumen:'Transferir y transformar, las formas de la energía y las cadenas.',
  apartados:[['cuaderno','Cuaderno']],
  subs:{'2':'Transferir y transformar','2.1':'Formas y cadenas'},
  pantallas:P});
})();
