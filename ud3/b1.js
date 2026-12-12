/* UD3 FyQ — Bloque 1 — El movimiento y la posición (epígrafes 1, 2 y 2.1 del libro, págs. 150-152) — 15/11/2026
   Sesión del martes 17/11: 45 min por mitad de grupo. Una sola copia esencial (cmin 3 = techo APP.cmin.sesion), esquema para estudiar el examen.
   Colores: posición azul (APP.colores.posicion). Tiempo y velocidad no aparecen en este bloque. Desplazamiento, trayectoria y distancia recorrida: sin color asignado [VERIFICAR con el docente].
   Guion (g) y notas, solo en español.
   Fuentes: FQ_UD3_Transc1_10.11.26 (pp. 150-152), F3 (solucionario e incidencias), F4 (capa didáctica), F5 (encaje). Cuentas: cálculos de la unidad, sección B1. */
(function(){
'use strict';
const {C,T}=window.UDH;
const {L1,tb,idxB,mag,ES,tarjetas}=UDH.L;
/* espacio duro entre número y unidad dentro de las magnitudes (F4, 12/12/2026): evita «400» / «m» en dos líneas */
const nb=h=>h.replace(/(\d) (?=(?:km\/h|m\/s|km|min|cm|h|s|m|g|kg)(?![\wáéíóúñ]))/g,'$1\u00a0');
const pos=h=>mag('posicion',nb(h));
const AZ=(window.APP&&APP.colores&&APP.colores.posicion)||'#1d4ed8';
const GR='#cbd5e1',AX='#475569',TX='#334155',OSC='#111827',CAM='#475569';
/* bloque oculto pero con su sitio reservado (la maquetación no salta) */
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
/* tarjetas en una sola columna (van junto a una figura) */
const tarj1=(L,r,st)=>tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:minmax(0,1fr)"');
/* figura a la izquierda y texto a la derecha; en móvil, una debajo de otra */
const dos=(fig,txt)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:0 1 min(100%,640px);max-width:100%">'+fig+'</div><div style="flex:1 1 300px;min-width:260px">'+txt+'</div></div>';
/* figuras en móvil (F4b): a ≤700 px la figura se dibuja a 760 px (≈610 con el zoom del motor) y se desliza; letra efectiva ≥ 15 px */
(()=>{if(document.getElementById('figmov'))return;const s=document.createElement('style');s.id='figmov';
  s.textContent='.fgm{display:contents}@media (max-width:700px){.fgm{display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}.fgm::before{content:"\\2194  desliza la figura";display:block;position:sticky;left:0;width:max-content;font-size:1.25rem;color:#475569}.pant .fgm>svg{width:760px!important;min-width:760px!important;max-width:none!important;max-height:none!important}.pant :has(>.fgm){flex:1 1 100%!important;max-width:100%}}';
  document.head.appendChild(s)})();
const svg=(w,h,inner,lab)=>'<div class="fgm"><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" preserveAspectRatio="xMinYMid meet" style="display:block;width:'+Math.round(w*1.6)+'px;max-width:100%;max-height:52vh;height:auto">'+inner+'</svg></div>';
const txt=(x,y,t,o)=>{o=o||{};return'<text x="'+x+'" y="'+y+'" font-size="'+(o.s||15)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||TX)+'"'+(o.b?' font-weight="700"':'')+'>'+t+'</text>'};
const lin=(x1,y1,x2,y2,c,w,extra)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(extra||'')+'/>';
/* plano cartesiano con cuadrícula de 1 en 1: devuelve las funciones X(x), Y(y) y la base del dibujo */
function plano(o){const c=o.c,m=40,W=o.xm*c+m+44,H=o.ym*c+m+30,X=x=>m+x*c,Y=y=>H-m-y*c;
  let s='<defs><marker id="'+o.id+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+(o.mc||CAM)+'"/></marker></defs>';
  for(let i=0;i<=o.xm;i++)s+=lin(X(i),Y(0),X(i),Y(o.ym),GR,1)+txt(X(i),Y(0)+24,i,{s:21});
  for(let j=0;j<=o.ym;j++)s+=lin(X(0),Y(j),X(o.xm),Y(j),GR,1)+txt(X(0)-10,Y(j)+7,j,{a:'end',s:21});
  s+=lin(X(0),Y(0),X(o.xm)+16,Y(0),AX,2)+lin(X(0),Y(0),X(0),Y(o.ym)-14,AX,2)+txt(X(o.xm)+28,Y(0)+7,'x',{c:AZ,b:1,s:24})+txt(X(0),Y(o.ym)-20,'y',{c:AZ,b:1,s:24});
  return{W,H,X,Y,s}}
const punto=(P,x,y,t,o)=>'<circle cx="'+P.X(x)+'" cy="'+P.Y(y)+'" r="7" fill="'+AZ+'"/>'+txt(P.X(x)+(o&&o.dx||0),P.Y(y)+(o&&o.dy||0),t,{c:AZ,b:1,s:23,a:(o&&o.a)||'middle'});

/* ---------- Tablero (Q151.1, Q151.2): filas A-J, columnas 1-12; piezas leídas de la transcripción (comprobadas en cálculos de la unidad) ---------- */
const PIEZAS=[['A',1,'r'],['A',2,'r'],['B',7,'b'],['D',9,'r'],['D',10,'r'],['E',5,'b'],['H',5,'r'],['I',2,'b'],['I',5,'r'],['J',12,'b']];
function tablero(r){const c=42,mx=34,my=34,W=12*c+mx+10,H=10*c+my+10,F='ABCDEFGHIJ',cx=k=>mx+(k-0.5)*c,cy=j=>my+(j+0.5)*c;let s='';
  if(r>=1)s+='<rect x="'+mx+'" y="'+(my+4*c)+'" width="'+(12*c)+'" height="'+c+'" fill="'+AZ+'" opacity=".14"/><rect x="'+(mx+4*c)+'" y="'+my+'" width="'+c+'" height="'+(10*c)+'" fill="'+AZ+'" opacity=".14"/>';
  for(let i=0;i<=12;i++)s+=lin(mx+i*c,my,mx+i*c,my+10*c,GR,1);
  for(let j=0;j<=10;j++)s+=lin(mx,my+j*c,mx+12*c,my+j*c,GR,1);
  for(let k=1;k<=12;k++)s+=txt(cx(k),my-9,k,{c:AZ,b:1,s:20});
  for(let j=0;j<10;j++)s+=txt(mx-16,cy(j)+7,F[j],{c:AZ,b:1,s:20});
  PIEZAS.forEach(p=>{const j=F.indexOf(p[0]);s+='<circle cx="'+cx(p[1])+'" cy="'+cy(j)+'" r="14" fill="'+(p[2]==='b'?'#fff':OSC)+'" stroke="'+OSC+'" stroke-width="3"/>'});
  s+='<circle cx="'+cx(5)+'" cy="'+cy(4)+'" r="21" fill="none" stroke="'+AZ+'" stroke-width="4"/>';
  return svg(W,H,s,'Tablero de 10 filas (A-J) y 12 columnas con fichas blancas y negras')}

/* ---------- Q152.1: A(1,3) → B(6,3) siguiendo la trayectoria quebrada; tramos 1+2+2+3+1 (cálculos de la unidad) ---------- */
const RUTA=[[1,3],[1,2],[3,2],[3,4],[6,4],[6,3]];
function recorrido(S){const P=plano({c:60,xm:6,ym:5,id:'ahR'});let s=P.s;
  const gr=S[0].n>=1?4:2.5;
  for(let i=0;i<RUTA.length-1;i++){const a=RUTA[i],b=RUTA[i+1];
    s+=lin(P.X(a[0]),P.Y(a[1]),P.X(b[0]),P.Y(b[1]),CAM,gr,' stroke-dasharray="9 6" marker-end="url(#ahR)"');
    if(S[2].n>=1){const t=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,v=a[0]===b[0];
      s+=txt(P.X(mx)+(v?(a[0]===1?-16:a[0]===3?-16:16):0),P.Y(my)+(v?5:(my===2?20:-9)),t,{c:TX,b:1,s:22})}}
  if(S[1].n>=1)s+=lin(P.X(1),P.Y(3),P.X(6)-6,P.Y(3),OSC,5,' marker-end="url(#ahR)"');
  if(S[1].n>=2)s+=txt(P.X(4.6),P.Y(2.55),'5 m',{c:OSC,b:1,s:25});
  s+=punto(P,1,3,'A(1, 3)',{dx:12,dy:-14,a:'start'})+punto(P,6,3,'B(6, 3)',{dx:2,dy:26});
  return svg(P.W,P.H,s,'Trayectoria quebrada de A a B')}

/* ---------- A151.2: puntos A(3,6) y B(6,2) [VERIFICAR figura] ---------- */
function ejes(S){const P=plano({c:52,xm:6,ym:7,id:'ahE'});let s=P.s;
  [[3,6,'A',S[0]],[6,2,'B',S[1]]].forEach(q=>{const x=q[0],y=q[1];
    if(q[3].n>=1)s+=lin(P.X(x),P.Y(y),P.X(x),P.Y(0),AZ,2.5,' stroke-dasharray="6 5"');
    if(q[3].n>=2)s+=lin(P.X(x),P.Y(y),P.X(0),P.Y(y),AZ,2.5,' stroke-dasharray="6 5"')});
  s+=punto(P,3,6,S[0].ok?'A(3, 6)':'A',{dx:12,dy:-12,a:'start'})+punto(P,6,2,S[1].ok?'B(6, 2)':'B',{dx:-12,dy:-12,a:'end'});
  return svg(P.W,P.H,s,'Plano cartesiano con los puntos A y B')}

const K1='1-2. Movimiento y posición';
const BLQ1=[['1-2','El movimiento y la posición',['2.1.1 Referencia, posición y recorrido']]];
const OFF1=[['3','La velocidad',[]],['4','El movimiento rectilíneo uniforme',[]],['5-6','La aceleración y el MRUA',[]],['—','Consolidación',[]]];

UDH.bloque({id:'b1',etq:'Bloque 1 — Movimiento y posición',etqCopia:'Al cuaderno',fecha:'Puntos 1 y 2',titulo:'El movimiento y la posición',
 resumen:'Cuándo decimos que algo se mueve (sistema de referencia), cómo se da la posición con coordenadas y la diferencia entre desplazamiento, trayectoria y distancia recorrida.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Sistema de referencia','2':'La posición','2.1':'Desplazamiento, trayectoria y distancia'},
 pantallas:[
  {id:'b1-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 — El movimiento de los cuerpos',titulo:'Bloque 1. El movimiento y la posición',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 1. El movimiento y la posición». Empezamos la unidad 3. Hoy: cuándo algo se mueve, cómo se da dónde está y qué es el desplazamiento. Bolígrafo en la mesa hasta «Al cuaderno»: hoy copiamos una sola vez, tres minutos.'],
   cuerpo:idxB(BLQ1,0,OFF1)+'<p class="muted">'+'En el libro: puntos 1 y 2 (págs. 150-152). Actividades 1 a 6.'+'</p>'+'<p class="box">'+'<b>Deberes</b> (libro, págs. 151, 152 y 162): actividades 3, 5, 26 y 28.'+'</p>',
   nota:'Portada del bloque 1. Epígrafes 1, 2 y 2.1 del libro (págs. 150-152), según lo decidido por el docente el 15/11. No se ha encontrado en el proyecto el archivo de estructura de bloques: los bloques siguientes aparecen apagados (índice actualizado el 19/11: 3 La velocidad; 4 El movimiento rectilíneo uniforme; 5-6 La aceleración y el MRUA; Consolidación). Sesión del martes 17/11: 45 min por mitad de grupo; pantallas ≈ 32 min + 3 min de copia (≈ 37 min, ≈ 39 con la regla cmin + 2).'},

  {id:'b1-abre',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Te mueves?',min:3,solo:1,
   g:['Pregunta a la clase, a mano alzada y sin corregir: voy sentado en un autobús en marcha, ¿me muevo? Que opinen dos o tres.',
      'Para alguien en la acera, sí: me ve pasar. Para el pasajero de al lado, no: sigue a mi lado todo el rato. Pregunta: ¿quién tiene razón?',
      'Los dos: depende de respecto a qué lo miramos. Eso tiene nombre, sistema de referencia, y lo formalizamos en la pantalla siguiente.'],
   cuerpo:r=>'<p class="preg">'+'Vas sentado en un autobús en marcha. ¿Te mueves?'+'</p>'+
     L1(oc(r>=1,'Para alguien en la <b>acera</b>: <b>sí</b>, pasas a su lado.'))+
     L1(oc(r>=1,'Para el <b>pasajero de al lado</b>: <b>no</b>, sigue contigo.'))+
     oc(r>=2,'<p class="box">'+'¿Quién tiene razón? <b>Los dos</b>: depende de <b>respecto a qué</b> lo miramos.'+'</p>'),
   rev:['',''],
   nota:'Verificado: sin cuentas. Apertura con problema antes de la regla, inspirada en Q150.1 b) (el texto de las imágenes A y B de la p. 150 no está transcrito, por eso la pregunta es propia). Sin copia. Donde es fácil equivocarse al explicar: decir «el pasajero no se mueve» a secas; hay que decir siempre «respecto a quién».'},

  (()=>{const L=[
     {q:'Otro pasajero que va sentado a tu lado',pasos:[('Tu '+pos('posición')+' respecto a él <b>no cambia</b>'),'Estás en <b>reposo</b> respecto a él'],fin:'reposo'},
     {q:'El maquinista que os saluda desde el andén',pasos:[('Tu '+pos('posición')+' respecto a él <b>cambia</b>'),'Estás en <b>movimiento</b> respecto a él'],fin:'movimiento'}];
   return{id:'b1-ref',sub:'1',ep:'1',parte:1,kick:K1,titulo:'Sistema de referencia',min:6,solo:1,ej:L,ejHasta:0,
   g:['Lee la definición en voz alta. Fijaos en «posición», en azul: a partir de ahora, azul para todo lo que sea posición. Ahora el tren: vais sentados y pasáis sin parar por una estación (actividad 1 del libro). Con «Paso ▶» (flecha ↓) se descubre cada caso; antes de cada paso, que digan en voz alta «reposo» o «movimiento» y respecto a quién.',
      'Los dos casos completos. Contraste del libro (p. 150): un edificio. Para el capitán de un barco amarrado, quieto; para un astronauta, se mueve, porque la Tierra gira. Todo se mueve: el movimiento es relativo.'],
   cuerpo:(r,st)=>'<p class="box" style="font-size:1.5rem">'+('Un cuerpo <b>se mueve</b> cuando cambia su '+pos('posición')+' respecto a un <b>sistema de referencia</b>, que consideramos en reposo.')+'</p>'+
     '<p class="preg">'+'Vas en un tren que pasa sin parar por una estación. ¿Reposo o movimiento respecto a…?'+'</p>'+
     tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat(2,minmax(0,1fr))"')+
     oc(r>=1,'<p class="box">'+'Un edificio: para el capitán de un barco amarrado, quieto; para un astronauta, se mueve (la Tierra gira). <b>Todo se mueve: el movimiento es relativo.</b>'+'</p>'),
   rev:[''],
   nota:'Verificado: sin cuentas. Actividad A150.1 del libro (a: pasajero de al lado → reposo; b: maquinista del andén → movimiento), por pasos con «Paso ▶». Definición del recuadro de la p. 150 y conclusión «todo se mueve» (Q150.2). Donde es fácil equivocarse al explicar: «no se mueve» sin decir respecto a qué. Error típico: pensar que el reposo es absoluto. Sin copia (la definición va en la copia 2.1.1 de la pantalla «Desplazamiento, trayectoria y distancia»).'}})(),

  {id:'b1-tablero',sub:'2',ep:'2',parte:1,kick:'2. La posición',titulo:'¿Dónde está la ficha?',min:4,solo:1,
   g:['Tablero de 10 filas, con letras, y 12 columnas, con números. La ficha blanca marcada con el círculo azul. Pregunta (Q151.1): ¿cómo le dirías a un compañero, sin señalar, dónde está? Que lo piensen antes de decirlo.',
      'E5: la letra da la fila y el número la columna. Que digan también las otras blancas (B7, I2 y J12) y las rojas (A1, A2, D9, D10, H5 e I5), que en la pantalla se ven en negro.',
      'Una sola coordenada no basta: «E» no dice la columna y «5» no dice la fila. Para un plano hacen falta dos coordenadas y un origen desde el que contar: aquí, la esquina de arriba a la izquierda (Q151.2).'],
   cuerpo:r=>dos(tablero(r),
     '<p class="preg">'+'¿Cómo le dirías a un compañero, <b>sin señalar</b>, dónde está la ficha blanca marcada?'+'</p>'+
     L1(oc(r>=1,'Fila <b>E</b> + columna <b>5</b> → '+pos('E5')))+
     oc(r>=2,'<p class="box">'+'Para dar una posición en un plano hacen falta <b>dos coordenadas</b> y un <b>origen</b> desde el que contar (aquí, la esquina de arriba a la izquierda).'+'</p>')+
     '<p class="muted">○ '+'blanca'+'; ● '+'negra (roja en el libro)'+'</p>'),
   rev:['',''],
   nota:'Verificado: blancas B7, E5, I2 y J12; rojas A1, A2, D9, D10, H5 e I5 (leídas de la tabla transcrita y comprobadas con código en cálculos de la unidad, sección B1). Preguntas Q151.1 y Q151.2 del libro (p. 151). Decisión: las fichas «rojas» del libro se dibujan en negro porque el rojo queda reservado para lo incorrecto; la leyenda las llama «roja». El origen en la esquina superior izquierda es una convención de la pantalla, el libro solo pide «definir un origen». Sin copia.'},

  (()=>{const L=[
     {q:'Punto A',pasos:['x = <b>3</b> (eje horizontal)','y = <b>6</b> (eje vertical)'],fin:pos('A(3, 6)')},
     {q:'Punto B',pasos:['x = <b>6</b> (eje horizontal)','y = <b>2</b> (eje vertical)'],fin:pos('B(6, 2)')}];
   return{id:'b1-cartesiano',sub:'2',ep:'2',parte:1,kick:'2. La posición',titulo:'Coordenadas cartesianas',min:5,solo:1,ej:L,ejHasta:0,
   g:['Los ejes de la matemática: x en horizontal, y en vertical, y el origen (0, 0) donde se cortan. Actividad 2 del libro: ¿dónde están A y B? Siempre primero x y luego y. Con «Paso ▶» aparece cada coordenada; que la digan antes de pulsar. Primero A, después B.',
      'Definición: la posición es dónde está el cuerpo respecto al origen del sistema de referencia; en un plano, dos coordenadas (x, y). El GPS hace lo mismo con longitud y latitud (coordenadas terrestres, p. 151). Cuidado: el libro define la posición como «la distancia en línea recta al origen»; es incompleta, porque dos puntos a la misma distancia del origen tienen posiciones distintas. Decid «coordenadas».'],
   cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
     return dos(ejes(S),'<p class="preg">'+'Indica la posición de A y de B (primero x, luego y).'+'</p>'+tarj1(L,r,st)+
       oc(r>=1,'<p class="box">'+pos('Posición')+': '+'dónde está el cuerpo respecto al origen. En un plano, dos coordenadas <b>(x, y)</b>.'+'</p>'))},
   rev:[''],
   nota:'Verificado: A(3, 6) y B(6, 2) están dentro de los ejes de la figura (x de 0 a 6, y de 0 a 7), comprobado con código. [VERIFICAR figura: A151.2] Esta pantalla depende de la lectura de la figura transcrita: contrastar los puntos con el libro. [CORREGIDO-IA] Posición: el libro (p. 151) dice «la distancia, medida en línea recta, entre el cuerpo y el origen»; la pantalla dice «dónde está respecto al origen, con coordenadas (x, y)», porque la distancia sola no determina la posición en un plano (F3, incidencia 4). Longitud y latitud (A151.3) solo se nombran en voz alta. A151.4 (CERN) no se usa: depende de una figura sin verificar y la longitud transcrita (6°05′ E) parece no coincidir con la real (≈ 6°03′ E) [VERIFICAR]. Sin copia.'}})(),

  (()=>{const L=[
     {q:'Trayectoria',pasos:['el <b>camino</b> que sigue el móvil','tramos rectos con esquinas: trayectoria <b>quebrada</b>']},
     {q:'Desplazamiento',pasos:['<b>recta</b> de A a B (inicio → final)','de x = 1 a x = 6: <b>5 m</b>'],fin:'5 m'},
     {q:'Distancia recorrida',pasos:['longitud de cada tramo: 1 + 2 + 2 + 3 + 1','se suman: <b>9 m</b>'],fin:'9 m'}];
   return{id:'b1-recorrido',sub:'2.1',ep:'2.1',parte:1,kick:'2.1. Desplazamiento, trayectoria y distancia',titulo:'Tres cosas distintas',min:7,solo:1,ej:L,ejHasta:0,
   g:['Un móvil va de A a B siguiendo las flechas; cada cuadro es 1 m. Tres preguntas, tres cosas distintas. Con «Paso ▶»: primero la trayectoria, el camino; después el desplazamiento, en línea recta de A a B; y por último la distancia recorrida, la suma de los tramos. Que midan sobre la cuadrícula antes de cada paso.',
      'Las tres definiciones y el contraste: 5 m en línea recta, 9 m de camino. Quien diga 9 m de desplazamiento o 5 m de distancia ha mezclado las dos. El libro llama «rectilínea» a esta trayectoria: no lo es, tiene esquinas; decid «quebrada».',
      'Al cuaderno: el esquema con los cinco conceptos y el ejemplo de A y B. Tres minutos. La lectura de la tabla del tablero y lo demás está en pantalla y en el libro.'],
   cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st));
     return dos(recorrido(S),'<p class="preg">'+'Un móvil va de <b>A</b> a <b>B</b> siguiendo las flechas (cada cuadro, 1 m).'+'</p>'+tarj1(L,r,st)+
       oc(r>=1,'<p class="box">'+'<b>Desplazamiento</b>: recta de la posición inicial a la final. <b>Trayectoria</b>: camino que sigue. <b>Distancia recorrida</b>: longitud de la trayectoria. Aquí: <b>5 m ≠ 9 m</b>.'+'</p>'))},
   rev:[''],cmin:3,
   cuad:C('2.1.1 Referencia, posición y recorrido',[
       ['Sistema de referencia',['punto desde el que miramos','el movimiento es relativo']],
       [pos('Posición'),['dónde está respecto al origen: (x, y)']],
       ['Desplazamiento',['recta de inicio a final']],
       ['Trayectoria',['el camino']],
       ['Distancia recorrida',['longitud del camino']]],
     '<p class="xl">'+pos('A(1, 3)')+' → '+pos('B(6, 3)')+'</p><p class="xl">'+'desplazamiento <b>5 m</b><br>distancia recorrida <b>9 m</b>'+'</p>'),
   nota:'Verificado: tramos 1 + 2 + 2 + 3 + 1 = 9 m; desplazamiento de A(1, 3) a B(6, 3) = 5 m (comprobado con código: todos los tramos son horizontales o verticales y la distancia euclídea A-B es 5). Cuadros del alumno con traducción durante la copia: A(1, 0) → B(6, 0) → C(4, 0): distancia 5 + 2 = 7 m y desplazamiento A-C = 3 m; pista de 200 m: 0 m y 200 m. Figura de Q152.1 (p. 152): no figura entre las 9 sin verificar, y sus datos reproducen los 5 m y 9 m del texto del libro. [CORREGIDO-IA] El libro llama «rectilínea» a esta trayectoria; es quebrada (F3, incidencia 3). Q152.1 a) del libro («¿qué distancia total se ha desplazado?») es ambigua (F3, incidencia 5): la pantalla pregunta por tres cosas por separado y responde 5 m para el desplazamiento. Copia 2.1.1 (única de la sesión): 5 conceptos + ejemplo, ≈ 45 palabras, cmin 3 = techo de la app (sin aviso). Esquema pensado para estudiar el examen. Dónde es fácil equivocarse al explicar: «distancia» a secas (desplazamiento o distancia recorrida) y decir que 5 m es «lo que ha recorrido». Errores típicos de la capa PCK: distancia = desplazamiento = trayectoria. Actividad Q152.1 del libro.'}})(),

  {id:'b1-bisagra',sub:'2.1',ep:'2.1',parte:1,kick:'2.1. ¿Seguimos?',titulo:'Una vuelta a la pista',min:4,solo:1,
   g:['Pregunta bisagra, a mano alzada: una persona da una vuelta completa a una pista circular de 400 m y vuelve al punto de salida. ¿Cuánto vale su desplazamiento? Opciones a), b) y c). Que piensen antes de levantar la mano; cuenta las manos de cada opción.',
      'Respuesta a), 0 m: el desplazamiento solo mira la posición inicial y la final, y son la misma. Quien ha puesto 400 m confunde desplazamiento y distancia recorrida: es el error más persistente del bloque.',
      'Y la distancia recorrida: 400 m, la longitud de la pista. Si muchos han fallado, repetir en voz alta el contraste 5 m / 9 m antes de seguir; vuelve en las actividades 28 y 29 de la p. 162.'],
   cuerpo:r=>'<p class="preg">'+'Una persona da <b>una vuelta completa</b> a una pista circular de <b>400 m</b> y vuelve al punto de salida. ¿Cuánto vale su <b>desplazamiento</b>?'+'</p>'+
     L1('<b>a)</b> '+'0 m'+' &nbsp;&nbsp; <b>b)</b> '+'200 m'+' &nbsp;&nbsp; <b>c)</b> '+'400 m')+
     L1(oc(r>=1,'<span style="color:var(--ok,#15803d)"><b>a) '+'0 m'+'</b></span>: '+'la posición final es la inicial'))+
     L1(oc(r>=2,'Distancia recorrida: <b>400 m</b> (la longitud de la pista)')),
   rev:['',''],
   nota:'Verificado: posición inicial = final, desplazamiento 0 m; distancia recorrida = longitud de la pista = 400 m (cálculos de la unidad, sección B1). Pregunta bisagra [AÑADIDO-IA] de la capa didáctica (F4, error «distancia = desplazamiento = trayectoria», persistencia alta); mismo contraste que A162.28 y A162.29 del libro, pero con la longitud dada, sin π. Distractores: 400 m (confunde con distancia recorrida), 200 m (no mira posición inicial y final). Formativa: no se registra.'},

 ]});
})();
