/* UD4 · Bloque 3 — Las fuerzas cambian el movimiento (1.5.2 a 1.5.5, libro pp. 166-167 y 172-173).
   Pantallas 1-9: primera y segunda ley. 10-15: masa y peso, cinturón y práctica.
   Colores: APP.colores (fuerza, distancia, aceleración, velocidad). g = 9,8 m/s². */
(function(){
'use strict';
const {C,A}=window.UDH;
const {L1,tb,ES,tarjetas}=UDH.L;
const {oc,dos,svgF,lin,txt,verde,clave}=UDH.H;
const U=UDH.U4,{indice,fz,di,ac,ve,nb,fr,K}=U;
const F4=UDH.F4,INK='currentColor';
const T=txt(INK,19);
const rect=(x,y,w,h,c,sw,fill,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" stroke="'+(c||INK)+'" stroke-width="'+(sw==null?2.5:sw)+'" style="fill:'+(fill||'none')+'"/>';
const circ=(x,y,r,c,sw,fill,id)=>'<circle'+(id?' id="'+id+'"':'')+' cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+(c||INK)+'" stroke-width="'+(sw==null?2.5:sw)+'" style="fill:'+(fill||'none')+'"/>';
/* flecha con la punta hecha con dos líneas */
const flecha=(x1,y1,x2,y2,c,w,dash)=>{const a=Math.atan2(y2-y1,x2-x1),h=6+w*1.3,p=s=>lin(x2,y2,Math.round(x2-h*Math.cos(a+s)),Math.round(y2-h*Math.sin(a+s)),c,w,' stroke-linecap="round"');
  return lin(x1,y1,x2,y2,c,w,dash?' stroke-dasharray="7 5"':'')+p(.55)+p(-.55)};
const caja2=h=>'<p class="box">'+h+'</p>';
/* idea clave: letra grande */
const idea=h=>'<p class="box" style="font-size:1.45rem">'+h+'</p>';
const K2='1.5.2. Primera ley de Newton',K3='1.5.3. Segunda ley de Newton',K4='1.5.4. Masa y peso',K5='1.5.5. Seguridad vial';

/* ---------- apertura: el mismo balón en cuatro pistas; X = posición final de cada uno ---------- */
const PISTAS=[['césped',300],['parqué',450],['hielo',600],['sin rozamiento',800]];
const pistas=r=>{let s='';PISTAS.forEach((p,i)=>{const y=52+i*62;
  s+=T(6,y+9,p[0],{a:'start',b:1,s:26})+lin(196,y+16,720,y+16,INK,3);
  if(r>i){const fin=i===3?760:p[1];s+=circ(fin,y,14,INK,3,'var(--surface,#eaf2fb)','bal'+i);
    s+=i<3?lin(p[1],y+16,p[1],y+28,INK,3):T(700,y+44,'no se para →',{a:'end',b:1,s:24,c:K.velocidad})}
  else s+=circ(212,y,14,INK,3,'var(--surface,#eaf2fb)')});
  return svgF(730,290,s,'El mismo balón en cuatro pistas: césped, parqué, hielo y sin rozamiento. Cada vez llega más lejos; sin rozamiento no se para',52)};

/* ---------- mini gráficas y tabla puente ---------- */
const graf=(eje,tipo,etq)=>{const c=eje==='s'?K.distancia:K.velocidad,y={h:[30,30],i:[62,14],s:[62,14]}[tipo];
  return'<svg viewBox="0 0 120 80" role="img" aria-label="'+etq+'" style="width:100%;max-width:9rem;height:auto;vertical-align:middle">'+
    lin(18,68,114,68,INK,2)+lin(18,68,18,6,INK,2)+T(8,16,eje,{s:15,b:1,c})+T(112,79,'t',{s:13})+lin(19,y[0],106,y[1],c,4)+'</svg>'};
const FILAS=[['s','h','Gráfica s-t horizontal','Reposo'],['s','i','Gráfica s-t inclinada','Movimiento uniforme (MRU)'],
  ['v','h','Gráfica v-t horizontal','Movimiento uniforme (MRU)'],['v','s','Gráfica v-t que sube','Gana velocidad']];
const RES=['0 N','0 N','0 N','a favor del movimiento'];
const E3=FILAS.map((f,k)=>({q:f[2],pasos:[f[3],fz(RES[k])]}));
/* dibujos de la copia 1.5.2 */
const libro=()=>svgF(260,110,lin(20,82,240,82,INK,3)+rect(85,52,90,30,INK,2.5,'var(--surface,#eaf2fb)',3)+T(130,73,'libro',{s:17})+T(130,104,'quieto: sigue quieto',{s:17,b:1}),'Libro quieto sobre una mesa: sigue quieto',20);
const disco=()=>{let s=lin(20,82,240,82,INK,3);[55,120,185].forEach(x=>{s+=rect(x-22,66,44,16,INK,2.5,'var(--surface,#eaf2fb)',8)+flecha(x-14,50,x+22,50,K.velocidad,3,1)});
  return svgF(260,110,s+T(120,32,'v igual',{s:17,b:1,c:K.velocidad})+T(130,104,'desliza: sigue igual',{s:17,b:1}),'Disco que desliza sin rozamiento: mantiene la misma velocidad',20)};

/* ---------- copia 1.5.3: caja con flecha de fuerza y de aceleración ---------- */
const figFa=()=>svgF(300,120,lin(20,96,280,96,INK,3)+rect(60,40,90,56,INK,2.5,'var(--surface,#eaf2fb)',4)+T(105,75,'m')+
  flecha(150,68,262,68,K.fuerza,7)+T(215,55,'F',{c:K.fuerza,b:1,s:22})+flecha(105,20,190,20,K.aceleracion,4)+T(200,27,'a',{c:K.aceleracion,b:1,s:22,a:'start'}),
  'Caja empujada: la fuerza F y la aceleración a van en el mismo sentido',28);

/* ---------- tablas de la segunda ley ---------- */
const tabla=(cab,filas)=>tb([cab.map((h,i)=>'<th'+(i?'':' class="l"')+'>'+h+'</th>')].concat(filas.map(f=>f.map((h,i)=>i?'<td>'+h+'</td>':'<th class="l">'+h+'</th>'))));

/* ---------- 1.5.4: la misma mochila en la balanza (kg) y en el dinamómetro (N) ---------- */
const mochila=(x,y)=>rect(x-28,y,56,54,INK,2.5,'var(--surface,#eaf2fb)',12)+rect(x-16,y+28,32,18,INK,2,'none',4)+lin(x-10,y-9,x+10,y-9,INK,2.5)+lin(x-10,y-9,x-14,y,INK,2.5)+lin(x+10,y-9,x+14,y,INK,2.5);
const figPeso=ver=>{let s=mochila(90,88)+rect(42,142,96,8,INK,2.5)+rect(52,150,76,36,INK,2.5,'var(--surface,#eaf2fb)',4)+T(90,175,nb('5 kg'),{b:1})+T(90,215,'balanza',{s:17});
  s+=lin(230,14,350,14,INK,3)+lin(290,14,290,24,INK,2.5)+rect(276,24,28,56,INK,2.5,'var(--surface,#eaf2fb)',6)+lin(290,80,290,93,INK,2.5)+mochila(290,102)+
    T(312,58,ver?nb('49 N'):'? N',{a:'start',b:1,c:K.fuerza})+T(290,215,'dinamómetro',{s:17});
  return svgF(400,225,s,'La misma mochila: en la balanza marca 5 kg; en el dinamómetro, su peso en newtons',55)};
const figP=()=>svgF(220,170,mochila(100,30)+flecha(100,57,100,140,K.fuerza,7)+T(116,128,'P',{a:'start',b:1,s:22,c:K.fuerza})+T(100,165,nb('5 kg'),{b:1}),
  'Mochila de 5 kg con la flecha del peso hacia abajo',26);

/* ---------- 1.5.5: coche y ocupante vistos desde la acera. k = 1 van juntos, 2 el coche se para, 3 actúa el cinturón ---------- */
const coche=k=>{const d=k===1?0:k===2?30:10,v=K.velocidad;
  let g=lin(10,172,330,172,INK,2.5)+
    /* carrocería y ruedas */
    lin(30,142,300,142,INK,3)+lin(30,142,30,102,INK,3)+lin(30,102,72,50,INK,3)+lin(72,50,212,50,INK,3)+lin(212,50,252,100,INK,3)+lin(252,100,300,108,INK,3)+lin(300,108,300,142,INK,3)+
    circ(80,155,17,INK,3,'var(--bg,#fff)')+circ(250,155,17,INK,3,'var(--bg,#fff)')+
    /* asiento */
    lin(100,80,110,132,INK,6)+lin(110,132,150,132,INK,6)+
    /* ocupante: cabeza, tronco y piernas */
    circ(128+d,76,11,INK,3,'var(--surface,#eaf2fb)')+lin(124+d,88,122,126,INK,5)+lin(122,126,166,124,INK,5)+lin(166,124,182,140,INK,5);
  if(k===1)g+=flecha(120,32,200,32,v,3,1)+T(208,38,'v = '+nb('15 m/s'),{a:'start',s:17,b:1,c:v});
  if(k===2)g+=flecha(150,30,220,30,v,3,1)+T(228,36,'v = '+nb('15 m/s'),{a:'start',s:17,b:1,c:v})+T(18,30,'coche: '+nb('0 m/s'),{a:'start',s:17,b:1});
  if(k===3)g+=lin(110,88,142,126,INK,4)+flecha(132,104,58,104,K.fuerza,7)+T(60,32,'F del cinturón',{a:'start',s:17,b:1,c:K.fuerza})+lin(80,40,80,96,K.fuerza,1.5);
  return svgF(340,180,g,['Coche y ocupante van juntos a 15 m/s','El coche se para y el ocupante sigue a 15 m/s','El cinturón frena al ocupante con una fuerza hacia atrás'][k-1],30)};
const FOTO=['① Van a '+nb('15 m/s'),'② El coche se para, el cuerpo sigue','③ El cinturón lo frena'];

UDH.bloque({id:'b3',etq:'Bloque 3 — Las fuerzas cambian el movimiento',etqCopia:'Al cuaderno',fecha:'Punto 1.5',titulo:'Las fuerzas cambian el movimiento',
 resumen:'Qué le pasa al movimiento según la resultante: '+[['1.5.2','la primera ley de Newton'],['1.5.3','la segunda ley de Newton'],['1.5.4','masa y peso'],['1.5.5','el cinturón de seguridad']].filter(x=>!UDH.fuera(x[0])).map(x=>x[1]).join(', ').replace(/, ([^,]*)$/,' y $1')+'.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1.5.2':'Primera ley','1.5.3':'Segunda ley','1.5.4':'Masa y peso','1.5.5':'Seguridad vial'},
 pantallas:[

  {id:'b3-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 3',titulo:'Las fuerzas cambian el movimiento',min:1,solo:1,
   g:['Presenta las cuatro copias del bloque y deja los deberes a la vista.'],
   cuerpo:()=>indice('b3',[['1.5.2','Primera ley de Newton (inercia)'],['1.5.3','Segunda ley de Newton'],['1.5.4','Masa y peso'],['1.5.5','El cinturón de seguridad']])+
     caja2('<b>Deberes</b>, libro, p. 173: 12 y 13. p. 179: 32 y 33.'),
   nota:'Portada sin cuentas. En clase: actividades 8, 10 y 11 del libro. Deberes: p. 173, 12 y 13; p. 179, 32 y 33.'},

  {id:'b3-abre',sub:'1.5.2',ep:'1.5.2',parte:1,kick:K2,titulo:'¿Hasta dónde llega?',min:4,solo:1,
   g:['Pregunta sin corregir: el balón rueda solo, nadie lo toca. ¿Hasta dónde llega? Deja que propongan de qué depende.',
     'Césped: se para pronto. ¿Qué fuerza lo frena? El rozamiento.','Parqué: menos rozamiento, llega más lejos.','Hielo: todavía más lejos.',
     'Sin rozamiento no hay nada que lo frene: no se para. No hace falta ninguna fuerza para que siga.'],
   cuerpo:r=>'<p class="preg">Chutas un balón y nadie lo vuelve a tocar. ¿Hasta dónde llega?</p>'+pistas(r)+
     oc(r>=4,idea('Si ninguna fuerza lo frena, <b>no se para</b>.')),
   rev:['','','',''],
   anim:(el,r)=>A.corre('b3-abre',r,v=>{const c=el.querySelector('#bal'+(v-1));if(!c)return null;const fin=v===4?760:PISTAS[v-1][1];
     return{dur:v===4?3500:2500,de:212,a:fin,ease:v===4?null:u=>u*(2-u),cada:x=>c.setAttribute('cx',x)}}),
   nota:'Verificado: sin cuentas. Ataca «para moverse hace falta una fuerza». Las distancias son ilustrativas, no medidas.'},

  /* vídeo detrás del esquema: aquí la predicción está en las pistas y el vídeo comprueba el caso ideal */
  U.video({sub:'1.5.2',ep:'1.5.2',parte:1,kick:K2},{id:'b3-abre-v',yt:'0apKtEMcFKg',titulo:'Vídeo: un carril de aire',min:2,
   preg:'Sin rozamiento, la bola no se paraba. ¿Le pasará lo mismo a un carrito de verdad?',
   aviso:'El vídeo está en inglés: basta con mirarlo, sin sonido.',
   idea:'Con aire debajo casi no hay rozamiento, y el carrito casi no pierde '+ve('velocidad')+'.',
   g:['Que voten antes. El carril echa aire por debajo y el carrito casi no toca el metal. Compara los dos casos: con aire y sin aire.',
     'Casi no frena. «Casi» porque siempre queda algo de rozamiento: el caso ideal no se consigue del todo.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio.'}),

  {id:'b3-primera',sub:'1.5.2',ep:'1.5.2',parte:1,kick:K2,titulo:'¿Cuánto vale la resultante?',min:5,solo:1,ej:E3,ejHasta:0,
   g:['Fila a fila con «Paso ▶»: primero qué movimiento es la gráfica y después cuánto vale la resultante. Que lo digan antes de destaparlo.',
     'La idea clave: resultante cero significa parado o a velocidad constante. Las dos.',
     'Al cuaderno: la primera ley con los dos dibujos, el libro quieto y el disco que desliza.'],
   cuerpo:(r,st)=>{const S=E3.map((_,k)=>ES(E3,k,r,st)),
       h=(k,j,x)=>'<td data-ek="'+k+'"'+(S[k].act&&S[k].n===j+1?' style="background:#fff4c2;color:#111"':'')+'>'+(S[k].n>j?x:'')+'</td>';
     return'<div class="b3t">'+tb([['<th class="l">Gráfica</th>'].concat(FILAS.map((f,k)=>'<td data-ek="'+k+'">'+graf(f[0],f[1],f[2])+'</td>')),
       ['<th class="l">Movimiento</th>'].concat(FILAS.map((f,k)=>h(k,0,f[3]))),
       ['<th class="l">Resultante</th>'].concat(FILAS.map((f,k)=>h(k,1,fz(RES[k]))))])+'</div>'+
       '<style>.b3t table.t{width:100%;table-layout:fixed;font-size:1.4rem}.b3t table.t th.l{width:9rem}.b3t td{height:3.6rem}'+
       '@media (max-width:700px){.b3t table.t{font-size:.8rem}.b3t table.t th,.b3t table.t td{padding:.2rem;min-width:0;overflow-wrap:anywhere;hyphens:auto}.b3t table.t th.l{width:4.6rem}}</style>'+
       oc(r>=1,idea('Resultante cero: parado <b>o</b> a velocidad constante.'))},
   rev:[''],cmin:3,
   cuad:C('1.5.2 Primera ley de Newton (inercia)',[
       ['Si la resultante es cero',['parado: sigue parado','en movimiento: sigue en línea recta a velocidad constante']],
       ['Inercia',['los cuerpos tienden a mantener su estado de reposo o de movimiento']]],
     libro()+disco()),
   nota:'Verificado: s-t horizontal, reposo; s-t inclinada y v-t horizontal, MRU; en las tres la resultante es 0 N. v-t que sube: resultante a favor. Fácil equivocarse: «resultante cero = parado».'},

  (()=>{const X=100,AV=420; /* centro de la caja: 140 px por segundo, 3 s; sale por la derecha */
   const caja=(x,fantasma,rotulos)=>{const d=fantasma?' stroke-dasharray="5 4"':'';
     let s='<rect x="'+(x-30)+'" y="62" width="60" height="44" rx="4" stroke="currentColor" stroke-width="2.5" style="fill:'+(fantasma?'none':'var(--surface,#eaf2fb)')+'"'+d+(fantasma?' opacity=".7"':'')+'/>';
     [1,-1].forEach(g=>{const a=x+30*g,b=x+66*g;s+='<g'+(fantasma?' opacity=".6"':'')+'>'+lin(a,84,b,84,K.fuerza,5)+lin(b,84,b-9*g,78,K.fuerza,5)+lin(b,84,b-9*g,90,K.fuerza,5)+'</g>';
       if(rotulos)s+=T((a+b)/2,52,nb('20 N'),{s:18,b:1,c:K.fuerza})});
     return s};
   const huellas=n=>{let s='';for(let k=0;k<n;k++)s+=caja(X+k*140,1,k===0);return s};
   const fig=v=>svgF(450,142,lin(10,107,440,107,INK,2.5)+lin(188,16,246,16,K.velocidad,3,' stroke-dasharray="7 5"')+lin(246,16,236,10,K.velocidad,3)+lin(246,16,236,22,K.velocidad,3)+
       T(254,22,'v = '+nb('2 m/s'),{a:'start',s:18,b:1,c:K.velocidad})+'<g class="hu">'+huellas(v?3:0)+'</g><g class="mv">'+(v?'':caja(X,0,1))+'</g>'+(v?T(220,134,'una silueta cada segundo',{s:16}):''),
     v?'La caja avanza y sale por la derecha; sus siluetas, una cada segundo, quedan a la misma distancia. Las fuerzas de 20 N a cada lado no cambian':'Caja que se mueve a 2 m/s con 20 N hacia cada lado',40);
   const cuadro=(el,u)=>{const mv=el.querySelector('g.mv'),hu=el.querySelector('g.hu');if(!mv)return;
     mv.innerHTML=u<1?caja(X+AV*u,0,1):'';hu.innerHTML=huellas(u>=1?3:Math.min(3,1+Math.floor(u*3+1e-9)))};
   return{id:'b3-bis1',sub:'1.5.2',ep:'1.5.2',parte:1,kick:'1.5.2. ¿Seguimos?',titulo:'Dos fuerzas iguales',min:3,solo:1,
   g:['A mano alzada, las cuatro opciones. No corrijas hasta que todos voten.',
     'C: las dos fuerzas se compensan, la resultante es cero y la caja sigue a 2 m/s. Si han votado A, volver a la tabla: cero no es parado.'],
   cuerpo:r=>dos('center','0 1 30rem')(fig(r>=1)+U.rep(r>=1),
     '<p class="preg">Una caja se mueve a '+ve('2 m/s')+', sin rozamiento, con '+fz('20 N')+' hacia cada lado. ¿Qué le pasa?</p>'+
     '<ol class="ops" type="A"><li>Se para.</li><li>Frena poco a poco.</li><li>'+(r>=1?verde('Sigue a 2 m/s.'):'Sigue a 2 m/s.')+'</li><li>Cada vez va más rápido.</li></ol>')+
     oc(r>=1,idea('<b>C</b>. Las fuerzas se compensan: la resultante es '+fz('0 N')+' y la velocidad no cambia.')),
   anim:(el,r)=>U.anima(el,'b3-bis1',r>=1?1:0,3000,cuadro),
   rev:[''],
   nota:'Verificado: 20 N − 20 N = 0 N. A y B: creen que sin fuerza resultante se para. D: suman las dos fuerzas.'}})(),

  /* juego detrás de la bisagra: se aplica lo que ya se ha comprobado que entienden */
  U.juego({sub:'1.5.2',ep:'1.5.2',parte:1,kick:K2},{id:'b3-juego1',url:'trineo.html#r1',titulo:'Juego: que no se pare',min:3,
   g:['En clase, solo este reto. Vota la clase, marca lo más votado, pon el rozamiento que digan, empuja y suelta. Se consigue con rozamiento 0 N.'],
   nota:'Verificado: con 0 N de rozamiento y sin empujar, la resultante es 0 N y la velocidad no cambia. Los demás retos salen más adelante.'}),

  U.video({sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3},{id:'b3-segabre-v',yt:'l93Xrb9sZAE',titulo:'Vídeo: un carrito con ventilador',min:2,
   preg:'El mismo ventilador empuja un carrito con más masa. ¿Qué cambia?',
   idea:'Con más masa le cuesta más coger '+ve('velocidad')+': '+ac('acelera')+' menos.',
   g:['El ventilador hace siempre la misma fuerza. Que digan qué cambiará al cargar el carrito y después miren.',
     'Acelera menos. Cuántas veces menos lo da la animación que viene ahora.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio.'}),

  ...(()=>{const A1=['10 N','20 N','40 N'],A2=['10 kg','20 kg','40 kg'],
     t1=r=>'<div>'+clave(r>=1,'<b>Doble</b> de fuerza, <b>doble</b> de aceleración','<p class="preg">Carro de 10 kg. Cambia la fuerza.</p>')+tabla(['Fuerza'].concat(A1.map(x=>fz(x))),[['Aceleración',ac('1 m/s²'),ac('2 m/s²'),r>=1?ac('4 m/s²'):'<b>?</b>']])+'</div>',
     t2=r=>'<div>'+clave(r>=3,'<b>Doble</b> de masa, <b>mitad</b> de aceleración','<p class="preg">Fuerza de '+fz('40 N')+'. Cambia la masa.</p>')+tabla(['Masa'].concat(A2.map(x=>nb(x))),[['Aceleración',ac('4 m/s²'),ac('2 m/s²'),r>=3?ac('1 m/s²'):'<b>?</b>']])+'</div>';
   return[U.anim3d({sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3},{id:'b3-segabre-3d',nombre:'carros',titulo:'Animación: tres carros',min:3,
   g:['Misma masa y distinta fuerza. Que voten cuál irá más deprisa a los 2 s.',
     'Doble de fuerza, doble de aceleración: 1, 2 y 4 m/s².',
     'Ahora la misma fuerza y distinta masa. Que voten otra vez antes de seguir.',
     'Doble de masa, mitad de aceleración: 4, 2 y 1 m/s².',
     'Resumen: a la izquierda cambia la fuerza; a la derecha, la masa.'],
   nota:'Verificado: a = F/m con 10, 20 y 40 N sobre 10 kg, y con 40 N sobre 10, 20 y 40 kg. La predicción se hace aquí: la página siguiente usa los mismos números.'}),
   {id:'b3-segabre',sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3,titulo:'Más fuerza, más masa',min:3,solo:1,
   g:['Primera tabla: la clase completa la casilla que falta con lo que ha visto.','4 m/s²: con el doble de fuerza, el doble de aceleración.',
     'Segunda tabla: ahora la fuerza no cambia. Que completen la última casilla.','1 m/s²: con el doble de masa, la mitad de aceleración.'],
   cuerpo:r=>'<div class="b3s">'+t1(r)+oc(r>=2,t2(r))+'</div>'+
     '<style>.b3s{display:flex;flex-direction:column;gap:1.4rem}.b3s table.t{width:100%;table-layout:fixed;font-size:1.5rem}.b3s table.t th.l{width:12rem}@media (max-width:700px){.b3s table.t{font-size:.85rem}.b3s table.t th,.b3s table.t td{padding:.2rem;min-width:0}.b3s table.t th.l{width:6rem}}</style>',
   rev:['','',''],
   nota:'Verificado: con 10 kg, 10, 20, 40 N → 1, 2, 4 m/s²; con 40 N, 10, 20, 40 kg → 4, 2, 1 m/s². Fácil equivocarse: «más fuerza, más velocidad»; es más aceleración.'}]})(),

  {id:'b3-segunda',sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3,titulo:'Fuerza, masa y aceleración',min:5,solo:1,
   g:['Las tres formas de la misma ley: se elige según lo que se pida. Sin triángulos.','La F de la fórmula es la resultante de todas las fuerzas, no una cualquiera.',
     '1 newton es la fuerza que da 1 m/s² a 1 kg: por eso la masa va siempre en kilogramos.','Al cuaderno: las tres fórmulas y la caja con las dos flechas.'],
   cuerpo:r=>'<div class="ud-cards b3f">'+[['Fuerza',fz('F')+' = m · '+ac('a')],['Aceleración',ac('a')+' = '+fr(fz('F'),'m')],['Masa','m = '+fr(fz('F'),ac('a'))]]
       .map(x=>'<div class="ud-card"><div class="ud-q">'+x[0]+'</div><p class="xl" style="text-align:center">'+x[1]+'</p></div>').join('')+'</div>'+
     '<style>.b3f .xl{font-size:2.2rem;white-space:nowrap}@media (max-width:700px){.b3f{grid-template-columns:1fr}.b3f .xl{font-size:1.7rem}}</style>'+
     oc(r>=1,idea(fz('F')+' es siempre la <b>resultante</b>.'))+oc(r>=2,idea(fz('1 N')+' da '+ac('1 m/s²')+' a '+nb('1 kg')+': por eso la masa va en <b>kg</b>.')),
   rev:['',''],cmin:3,
   cuad:C('1.5.3 Segunda ley de Newton',[
       ['Fórmulas',[fz('F')+' = m · '+ac('a'),ac('a')+' = '+fr(fz('F'),'m'),'m = '+fr(fz('F'),ac('a'))]],
       ['Recuerda',[fz('F')+': resultante, en N','m: en kg',ac('a')+': en m/s²']]],
     figFa()),
   nota:'Verificado: 1 N = 1 kg · 1 m/s². Error típico: usar gramos sin convertir, o una sola fuerza cuando hay dos.'},

  ...(()=>{const B={sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3},
     /* la figura pone «F = ?» hasta el último paso */
     figF=hecho=>{const h=F4.caja({F:[30],n:['F'],m:25});return hecho?h:h.replace(/F = 30\u00a0N/g,'F = ?').replace(/30\u00a0N/g,'?')};
   return[U.ejPag(B,{id:'b3-ejF-a',titulo:'¿Qué fuerza hace falta?',min:2,q:'Una caja de '+nb('25 kg')+' acelera a '+ac('1,2 m/s²')+'. ¿Qué fuerza actúa sobre ella?',fig:figF,
       pasos:['m = '+nb('25 kg')+', '+ac('a = 1,2 m/s²'),fz('F')+' = m · '+ac('a'),fz('F')+' = '+nb('25 kg')+' · '+ac('1,2 m/s²'),fz('F = 30 N')],
       g:['Piden F. Datos en unidades del SI. Con «Paso ▶».','Se multiplica la masa por la aceleración.'],nota:'Verificado: 25 · 1,2 = 30 N.'}),
     U.ejPag(B,{id:'b3-ejF-b',titulo:'¿Qué masa tiene?',min:1,q:'Una fuerza de '+fz('60 N')+' da a una caja una aceleración de '+ac('1,5 m/s²')+'. ¿Qué masa tiene?',fig:()=>F4.caja({F:[60],n:['F']}),
       pasos:[fz('F = 60 N')+', '+ac('a = 1,5 m/s²'),'m = '+fr(fz('F'),ac('a')),'m = '+fr(fz('60 N'),ac('1,5 m/s²')),'<b>m = '+nb('40 kg')+'</b>'],
       g:['Piden m: se despeja antes de sustituir.','Fuerza entre aceleración.'],nota:'Verificado: '+fr('60','1,5')+' = 40 kg.'}),
     U.ejPag(B,{id:'b3-ejF-c',titulo:'¿Qué aceleración lleva?',min:2,q:'Una fuerza de '+fz('3 N')+' actúa sobre una caja de '+nb('400 g')+'. ¿Qué aceleración lleva?',fig:()=>F4.caja({F:[3],n:['F']}),
       pasos:[fz('F = 3 N')+'<br>m = '+U.cv('400','g','1\u00a0kg','1.000')+' = '+nb('0,4 kg'),ac('a')+' = '+fr(fz('F'),'m'),ac('a')+' = '+fr(fz('3 N'),nb('0,4 kg')),ac('a = 7,5 m/s²')],
       g:['Piden a. Antes de nada, los gramos a kilogramos.','Con 0,0075 en la respuesta, no han convertido.'],nota:'Verificado: 400 g = 0,4 kg y '+fr('3','0,4')+' = 7,5 m/s². Error típico: '+fr('3','400')+'.'}),
     U.ejCierre(B,'b3-ejF','¿Qué me piden?',[[fz('Fuerza'),fz('F')+' = m · '+ac('a'),fz('30 N')],['Masa','m = '+fr(fz('F'),ac('a')),nb('40 kg')],[ac('Aceleración'),ac('a')+' = '+fr(fz('F'),'m'),ac('7,5 m/s²')]],
       'Los datos, siempre en <b>N</b>, <b>kg</b> y <b>m/s²</b>.','Una fila por ejercicio: qué pedían y qué fórmula se ha usado. Al final, masa por aceleración tiene que dar la fuerza.')]})(),

  U.ejPag({sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3},{id:'b3-dos',titulo:'Dos fuerzas en la misma caja',min:4,
    q:'Sobre una caja de '+nb('10 kg')+' actúan '+fz('50 N')+' hacia la derecha y '+fz('20 N')+' hacia la izquierda. ¿Qué aceleración lleva?',
    fig:hecho=>F4.caja({F:[50,-20],m:10,res:hecho}),
    pasos:[fz('50 N')+' derecha, '+fz('20 N')+' izquierda, m = '+nb('10 kg'),ac('a')+' = '+fr(fz('F'),'m')+', con F la resultante',ac('a')+' = '+fr(fz('50 N')+' − '+fz('20 N'),nb('10 kg')),ac('a')+' = '+fr(fz('30 N'),nb('10 kg'))+' = '+ac('3 m/s²')+' hacia la derecha'],
    g:['Que lo intenten: primero la resultante y después la aceleración. Con «Paso ▶».','La resultante es 30 N hacia la derecha; la aceleración va hacia el mismo lado.'],
    nota:'Verificado: 50 − 20 = 30 N; '+fr('30','10')+' = 3 m/s². Error típico: a = '+fr('50','10')+' = 5 m/s² (olvidan la segunda fuerza) o '+fr('70','10')+' = 7 (suman).'}),

  {id:'b3-bis2',sub:'1.5.3',ep:'1.5.3',parte:1,kick:'1.5.3. ¿Seguimos?',titulo:'El triple de masa',min:3,solo:1,
   g:['A mano alzada. Pedir que justifiquen con la fórmula.','C: la misma fuerza, 30 N, con el triple de masa da un tercio de aceleración. A: han multiplicado por 3. B: creen que la masa no influye.'],
   cuerpo:r=>'<p class="preg">Una caja de 10 kg acelera a '+ac('3 m/s²')+'. Con la <b>misma fuerza</b>, ¿qué aceleración tendrá una caja de 30 kg?</p>'+
     '<ol class="ops" type="A"><li>'+ac('9 m/s²')+'</li><li>'+ac('3 m/s²')+'</li><li>'+(r>=1?verde('1 m/s²'):ac('1 m/s²'))+'</li><li>'+ac('0 m/s²')+'</li></ol>'+
     oc(r>=1,idea('<b>Triple de masa, un tercio de aceleración.</b> '+fz('F = 10 · 3 = 30 N')+'. Con 30 kg: '+ac('a = '+fr('30','30')+' = 1 m/s²')+'.')),
   rev:[''],
   nota:'Verificado: 10 · 3 = 30 N; '+fr('30','30')+' = 1 m/s². A: proporcionalidad directa con la masa. B: la masa no cuenta. D: tanta masa que no se mueve.'},

  U.juego({sub:'1.5.3',ep:'1.5.3',parte:1,kick:K3},{id:'b3-juego2',url:'trineo.html#r3',titulo:'Juego: acelera a 3 m/s²',min:3,
   g:['En clase, solo este reto. Que lo calculen en el cuaderno, voten y prueben su valor. Se consigue con 140 N.'],
   nota:'Verificado: 40 · 3 = 120 N de resultante; 120 + 20 = 140 N. Error típico: 120 N, olvidan el rozamiento.'}),

  ...(()=>{const F=[['Qué es','cantidad de materia','fuerza con que la Tierra lo atrae'],['Unidad',nb('kg'),fz('N')],
       ['Con qué se obtiene','balanza','dinamómetro'],['En la Luna','la misma','menor: unas 6 veces menos']];
   return[U.anim3d({sub:'1.5.4',ep:'1.5.4',parte:2,kick:K4},{id:'b3-peso-3d',nombre:'mochila',titulo:'Animación: la mochila en la Luna',min:2,
   g:['Que voten: en la Luna, ¿cambia la masa, el peso o los dos?',
     'La balanza queda igualada en los dos sitios: la masa es la misma, 5 kg.',
     'El dinamómetro marca 49 N en la Tierra y 8 N en la Luna.',
     'La masa no depende del sitio. El peso sí, porque depende de g.'],
   nota:'Verificado: 5 · 9,8 = 49 N; 5 · 1,6 = 8 N.'}),
   {id:'b3-peso',sub:'1.5.4',ep:'1.5.4',parte:2,kick:K4,titulo:'¿Cuánto pesa la mochila?',min:6,solo:1,
   g:['Pregunta: «¿cuánto pesa tu mochila?». Contestarán en kilos. Hoy se separan dos cosas que en la calle se mezclan.',
     'Qué es cada una.','Las unidades: kilogramo para la masa, newton para el peso.','Cómo se obtiene cada una.','En la Luna la mochila tiene la misma materia y pesa menos.',
     'P = m · g. La g se da siempre en el enunciado.','Al cuaderno: masa, peso y la flecha del peso hacia abajo.'],
   cuerpo:r=>dos('flex-start','0 1 24rem')(figPeso(r>=5),'<div class="b3m">'+tb([['<th></th>','<th>Masa</th>','<th>Peso</th>']].concat(F.map((f,i)=>
       ['<th class="l">'+f[0]+'</th>','<td>'+(r>i?f[1]:'')+'</td>','<td>'+(r>i?f[2]:'')+'</td>'])))+'</div>')+
     oc(r>=5,idea(fz('P')+' = m · g'))+
     '<style>.b3m table.t{width:100%;table-layout:fixed;font-size:1.25rem}.b3m th.l{width:30%}.concasa .b3m table.t{table-layout:auto}.b3m table.t th.l{white-space:normal}@media (max-width:700px){.b3m table.t{font-size:.85rem}.b3m table.t th,.b3m table.t td{padding:.2rem;min-width:0;white-space:normal}}</style>',
   rev:['','','','',''],cmin:3,
   cuad:C('1.5.4 Masa y peso',[
       ['Masa (m)',['cantidad de materia','en kg, con balanza','no cambia de un sitio a otro']],
       [fz('Peso (P)'),['fuerza de atracción de la Tierra','en N, con dinamómetro',fz('P')+' = m · g','en la Luna es menor']]],
     figP()+'<p>'+fz('P')+' = 5 · 9,8 = '+fz('49 N')+'<br><span class="muted">g = '+nb('9,8 m/s²')+'</span></p>'),
   nota:'Verificado: 5 · 9,8 = 49 N. Error típico: dar el peso en kg. En la Luna g es unas 6 veces menor.'}]})(),

  ...(()=>{const B={sub:'1.5.4',ep:'1.5.4',parte:2,kick:K4},g=' (g\u00a0=\u00a0'+nb('9,8 m/s²')+')';
   return[U.ejPag(B,{id:'b3-pesoej-a',titulo:'De la masa al peso',min:2,q:'Una mochila de '+nb('5 kg')+'. ¿Cuánto pesa?'+g,
       pasos:['m = '+nb('5 kg')+', g = '+nb('9,8 m/s²'),fz('P')+' = m · g',fz('P')+' = '+nb('5 kg')+' · '+nb('9,8 m/s²'),fz('P = 49 N')],
       g:['De kilogramos a newtons. Con «Paso ▶».','Se multiplica por g.'],nota:'Verificado: 5 · 9,8 = 49 N. Error típico: dar el peso en kg.'}),
     U.ejPag(B,{id:'b3-pesoej-b',titulo:'Del peso a la masa',min:1,q:'Una persona pesa '+fz('637 N')+'. ¿Qué masa tiene?'+g,
       pasos:[fz('P = 637 N')+', g = '+nb('9,8 m/s²'),'m = '+fr(fz('P'),'g'),'m = '+fr(fz('637 N'),nb('9,8 m/s²')),'<b>m = '+nb('65 kg')+'</b>'],
       g:['El camino contrario: de newtons a kilogramos.','Se divide entre g.'],nota:'Verificado: '+fr('637','9,8')+' = 65 kg. Error típico: multiplicar 637 · 9,8.'}),
     U.ejCierre(B,'b3-pesoej','De la masa al peso y al revés',[[fz('Peso'),fz('P')+' = m · g',fz('49 N')],['Masa','m = '+fr(fz('P'),'g'),nb('65 kg')]],
       'De kg a N, <b>multiplicar por g</b>. De N a kg, <b>dividir entre g</b>.','De masa a peso se multiplica por g; de peso a masa se divide entre g.')]})(),

  U.video({sub:'1.5.5',ep:'1.5.5',parte:2,kick:K5},{id:'b3-cinturon-v',yt:'9_Af8w2SAT4',titulo:'Vídeo: un choque con maniquíes',min:2,
   preg:'El coche choca y se para. ¿Qué hace el maniquí?',
   aviso:'Es una prueba de choque con maniquíes, no un accidente.',
   idea:'Sigue hacia delante hasta que algo lo frena: el cinturón o el coche.',
   g:['Avisa antes de lo que se va a ver: es una prueba con maniquíes. Que digan qué hará el maniquí con cinturón y sin él.',
     'Sigue como iba. Quién lo empuja se responde en la página siguiente.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio. Si alguien ha vivido un accidente, sáltalo: la página siguiente se entiende sola.'}),

  {id:'b3-cinturon',sub:'1.5.5',ep:'1.5.5',parte:2,kick:K5,titulo:'El coche frena de golpe',min:6,solo:1,
   g:['Coche y ocupante vistos desde la acera. Van juntos. Deja la pregunta en el aire: ¿quién te empuja hacia delante?',
     'El coche se para. El cuerpo sigue a la velocidad que llevaba.','El cinturón hace la única fuerza, hacia atrás, y lo frena.',
     'Nadie empuja hacia delante. Si alguien dice «la inercia», precisar: es seguir como iba, no una fuerza.'],
   cuerpo:r=>'<p class="preg">¿Quién te empuja hacia delante?</p><div class="b3c">'+[1,2,3].map(k=>'<div'+(r>=k-1?'':' style="visibility:hidden"')+'><p>'+FOTO[k-1]+'</p>'+coche(k)+'</div>').join('')+'</div>'+
     oc(r>=3,idea('<b>Nadie.</b> Tu cuerpo sigue a la velocidad que llevaba.'))+
     '<style>.b3c{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.2rem}.b3c p{font-weight:700;margin:0 0 .3rem}@media (max-width:700px){.b3c{grid-template-columns:1fr;gap:.6rem}}</style>',
   rev:['','',''],
   nota:'Verificado: sin cuentas. Fácil equivocarse al explicar: dibujar una flecha hacia delante sobre el ocupante.'},

  (()=>{const F=[['Con cinturón',nb('0,1 s'),ac('150 m/s²'),fz('9.000 N')],
       ['Sin cinturón',nb('0,02 s'),ac('750 m/s²'),fz('45.000 N')]];
     const L=F.map(f=>({q:f[0],pasos:[f[2],f[3]]}));
   return{id:'b3-tiempo',sub:'1.5.5',ep:'1.5.5',parte:2,kick:K5,titulo:'Frenar en más tiempo',min:5,solo:1,ej:L,ejHasta:0,
   g:['Persona de 60 kg que va a 15 m/s y se para. Los tiempos son supuestos. Primero la aceleración, después la fuerza.',
     'Con cinco veces más tiempo, cinco veces menos fuerza.','Al cuaderno: el fotograma del cinturón y la idea.'],
   cuerpo:(r,st)=>{const S=L.map((_,k)=>ES(L,k,r,st)),h=(k,j,x)=>'<td data-ek="'+k+'"'+(S[k].act&&S[k].n===j+1?' style="background:#fff4c2;color:#111"':'')+'>'+(S[k].n>j?x:'')+'</td>';
     return'<p class="preg">Una persona de '+nb('60 kg')+' pasa de '+ve('15 m/s')+' a '+ve('0')+'.</p><div class="b3q">'+
       tb([['<th></th>','<th>Tiempo en pararse</th>','<th>'+ac('Aceleración')+' de frenado</th>','<th>'+fz('Fuerza')+'</th>']].concat(F.map((f,k)=>
         ['<th class="l" data-ek="'+k+'">'+f[0]+'</th>','<td>'+f[1]+'</td>',h(k,0,f[2]),h(k,1,f[3])])))+'</div><p class="muted">Tiempos supuestos.</p>'+
       oc(r>=1,idea('Más tiempo, menos '+ac('aceleración')+', menos '+fz('fuerza')+'.'))+
       '<style>.b3q table.t{width:100%;table-layout:fixed;font-size:1.3rem}.b3q td{height:3.4rem}@media (max-width:700px){.b3q table.t{font-size:.8rem}.b3q table.t th,.b3q table.t td{padding:.2rem;min-width:0;white-space:normal;overflow-wrap:anywhere;hyphens:auto}}</style>'},
   rev:[''],cmin:2,
   cuad:C('1.5.5 El cinturón de seguridad',[
       ['En un frenazo',['el cuerpo sigue a la velocidad que llevaba','nadie lo empuja hacia delante']],
       ['El cinturón',['hace una fuerza hacia atrás','más tiempo en parar: menos fuerza']]],
     coche(3)),
   nota:'Verificado: '+fr('15','0,1')+' = 150 m/s²; '+fr('15','0,02')+' = 750 m/s²; 60 · 150 = 9.000 N; 60 · 750 = 45.000 N. Los tiempos son supuestos.'}})(),

  U.juego({sub:'1.5.5',ep:'1.5.5',parte:2,kick:K5},{id:'b3-juego3',url:'frenazo.html#r2',titulo:'Juego: el frenazo',min:3,
   g:['En clase, solo este reto: cambia el tiempo de frenado. Vota la clase, marca lo más votado y prueba. Se consigue con 0,09 s.'],
   nota:'Verificado: 60 · 15 = 900; con 0,03 s, 30.000 N; con 0,09 s, 10.000 N. El reto 1 repasa quién empuja; el 3 y el 4, en casa.'}),

  ...(()=>{const B={sub:'1.5.3',ep:'1.5.3',parte:2,alu:1,kick:K3},G=['Primero en el cuaderno; después se comprueba con «Paso ▶».','Resuelto.'];
   return[{id:'b3-practica-a',titulo:'Ahora tú (1 de 4)',min:2,q:'Un cuerpo de '+nb('12 kg')+' acelera a '+ac('0,5 m/s²')+'. ¿Qué fuerza actúa sobre él?',
       pasos:['m = '+nb('12 kg')+', '+ac('a = 0,5 m/s²'),fz('F')+' = m · '+ac('a'),fz('F')+' = '+nb('12 kg')+' · '+ac('0,5 m/s²'),fz('F = 6 N')],nota:'Verificado: 12 · 0,5 = 6 N.'},
     {id:'b3-practica-b',titulo:'Ahora tú (2 de 4)',min:2,q:'Una fuerza de '+fz('2 N')+' actúa sobre un cuerpo de '+nb('250 g')+'. ¿Qué aceleración lleva?',
       pasos:[fz('F = 2 N')+'<br>m = '+U.cv('250','g','1\u00a0kg','1.000')+' = '+nb('0,25 kg'),ac('a')+' = '+fr(fz('F'),'m'),ac('a')+' = '+fr(fz('2 N'),nb('0,25 kg')),ac('a = 8 m/s²')],nota:'Verificado: 0,25 kg y '+fr('2','0,25')+' = 8 m/s².'},
     {id:'b3-practica-c',titulo:'Ahora tú (3 de 4)',min:1,q:'Una fuerza de '+fz('45 N')+' da a un cuerpo una aceleración de '+ac('1,5 m/s²')+'. ¿Qué masa tiene?',
       pasos:[fz('F = 45 N')+', '+ac('a = 1,5 m/s²'),'m = '+fr(fz('F'),ac('a')),'m = '+fr(fz('45 N'),ac('1,5 m/s²')),'<b>m = '+nb('30 kg')+'</b>'],nota:'Verificado: '+fr('45','1,5')+' = 30 kg.'},
     {id:'b3-practica-d',titulo:'Ahora tú (4 de 4)',min:2,q:'Sobre un cuerpo de '+nb('20 kg')+' actúan '+fz('90 N')+' a la derecha y '+fz('40 N')+' a la izquierda. ¿Qué aceleración lleva?',
       pasos:[fz('90 N')+' derecha, '+fz('40 N')+' izquierda, m = '+nb('20 kg'),ac('a')+' = '+fr(fz('F'),'m')+', con F la resultante',ac('a')+' = '+fr(fz('90 N')+' − '+fz('40 N'),nb('20 kg')),ac('a')+' = '+fr(fz('50 N'),nb('20 kg'))+' = '+ac('2,5 m/s²')+' a la derecha'],nota:'Verificado: '+fr('90 − 40','20')+' = 2,5 m/s².'}]
     .map(e=>U.ejPag(B,Object.assign({g:G},e)))})(),

  ...(()=>{const B={sub:'1.5.4',ep:'1.5.4',parte:2,alu:1,kick:K4},G=['Primero en el cuaderno; después se comprueba con «Paso ▶».','Resuelto.'],g=' (g\u00a0=\u00a0'+nb('9,8 m/s²')+')';
   return[{id:'b3-practica2-a',titulo:'Masa y peso (1 de 2)',q:'Una maleta de '+nb('15 kg')+'. ¿Cuánto pesa?'+g,
       pasos:['m = '+nb('15 kg')+', g = '+nb('9,8 m/s²'),fz('P')+' = m · g',fz('P')+' = '+nb('15 kg')+' · '+nb('9,8 m/s²'),fz('P = 147 N')],nota:'Verificado: 15 · 9,8 = 147 N.'},
     {id:'b3-practica2-b',titulo:'Masa y peso (2 de 2)',q:'Un dinamómetro marca '+fz('98 N')+'. ¿Qué masa cuelga?'+g,
       pasos:[fz('P = 98 N')+', g = '+nb('9,8 m/s²'),'m = '+fr(fz('P'),'g'),'m = '+fr(fz('98 N'),nb('9,8 m/s²')),'<b>m = '+nb('10 kg')+'</b>'],nota:'Verificado: '+fr('98','9,8')+' = 10 kg.'}]
     .map(e=>U.ejPag(B,Object.assign({min:2,g:G},e)))})()

 ]});
})();
