/* UD4 FyQ · Bloque 2 · Las fuerzas deforman (1.4.1 y 1.4.2, libro pp. 170-171).
   Parte 1: pantallas 1-5 (copia 2 min). Parte 2: pantallas 6-12 (copia 4 min, supera el techo, aceptado).
   Colores: fuerza naranja (fz), alargamiento y longitudes azul (di); k y masa en negro. */
(function(){
'use strict';
const {C}=window.UDH;
const {L1,tb,ES,tarjetas}=UDH.L;
const H=UDH.H,U4=UDH.U4,F4=UDH.F4,{nb,fz,di,fr}=U4;
const {oc,rojo}=H;
const P=[];
const K1='1.4.1. Rígido, elástico y plástico',K2='1.4.2. La ley de Hooke';
const INK='currentColor',FZ=U4.K.fuerza,DI=U4.K.distancia;
const T=H.txt(INK,17);
const fila=(a,b,base)=>H.dos('center','0 1 '+(base||'26rem'))(a,b);
const caja=h=>'<p class="box" style="margin-top:.7rem">'+nb(h)+'</p>';
/* idea clave: letra grande */
const idea=h=>'<p class="box" style="margin-top:.7rem;font-size:1.45rem">'+nb(h)+'</p>';
const rejilla=(html,min)=>html.replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,'+min+'),1fr))"');

/* ---- figuras locales: antes, apretando y después (figuras.js no las tiene) ---- */
const rc=(x,y,w,h,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>';
const zig=(cx,y0,y1)=>{let s='',px=cx-18,py=y0;const n=6;s+=H.lin(cx-18,y0,cx+18,y0,INK,2.5);
  for(let i=1;i<=n;i++){const qx=cx+(i%2?18:-18),qy=y0+i*(y1-y0)/n;s+=H.lin(px,py,qx,qy,INK,2.5);px=qx;py=qy}return s+H.lin(cx-18,y1,cx+18,y1,INK,2.5)};
const punta=(x,y)=>H.lin(x,y-26,x,y,FZ,4)+H.lin(x,y,x-7,y-9,FZ,4)+H.lin(x,y,x+7,y-9,FZ,4);
/* cada cuerpo: forma(cx, s) con s = cuánto está apretado (0 a 1), altura de su borde superior y s que queda al soltar */
const BASE=120;
const bola=(cx,r)=>'<circle cx="'+cx+'" cy="'+(BASE-r)+'" r="'+r+'" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>';
const CUERPOS={
  plastilina:{nom:'Plastilina',forma:(c,s)=>rc(c-28-10*s,BASE-56+32*s,56+20*s,56-32*s,28-16*s),top:s=>BASE-56+32*s,queda:1},
  muelle:{nom:'Muelle',forma:(c,s)=>zig(c,BASE-66+32*s,BASE),top:s=>BASE-66+32*s,queda:0},
  canica:{nom:'Canica',forma:c=>bola(c,20),top:()=>BASE-40,queda:0}};
/* o, mh, y0: otro cuerpo, otro alto máximo y recorte del hueco de arriba (los usa la copia de b2-tipos) */
const momentos=(k,todo,o=CUERPOS[k],mh=18,y0=0)=>{let s=H.lin(8,BASE+2,352,BASE+2,INK,3);
  ['antes','apretando','después'].forEach((m,i)=>{if(i&&!todo)return;const cx=60+i*120;
    s+='<g class="m'+i+'"><g class="fo">'+o.forma(cx,i===1?1:i===2?o.queda:0)+'</g>'+
      (i?'<g class="fza"'+(i===2?' opacity="0"':'')+'>'+punta(cx,o.top(1)-6)+'</g>':'')+T(cx,BASE+26,m,{s:18})+'</g>'});
  return H.svgF(360,154-y0,'<g data-c="'+k+'"'+(y0?' transform="translate(0 -'+y0+')"':'')+'>'+s+'</g>',o.nom+(todo?': antes, apretando y después de soltar':': antes de apretar'),mh)};
/* la flecha baja y aprieta; después sube, suelta y se ve qué queda de cada cuerpo */
const cuadroAprieta=(el,u)=>{const seg=U4.seg;
  Object.keys(CUERPOS).forEach(k=>{const o=CUERPOS[k],g=el.querySelector('[data-c="'+k+'"]');if(!g||!g.querySelector('.m1'))return;
    const q=c=>g.querySelector(c),pon=(m,cx,s,sube,op)=>{q('.m'+m+' .fo').innerHTML=o.forma(cx,s);const f=q('.m'+m+' .fza');
      f.setAttribute('transform','translate(0 '+(o.top(s)-o.top(1)-sube)+')');f.setAttribute('opacity',op)};
    const b=seg(u,.65,.92);
    pon(1,180,seg(u,.15,.45),12*(1-seg(u,0,.15)),seg(u,0,.08));
    pon(2,300,1+(o.queda-1)*b,12*b,1-b);
    q('.m2').setAttribute('opacity',seg(u,.5,.6))})};
const tresCuerpos=todo=>'<div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">'+
  Object.keys(CUERPOS).map(k=>'<div style="flex:1 1 280px;max-width:30rem;text-align:center"><p class="preg" style="margin:0">'+CUERPOS[k].nom+'</p>'+momentos(k,todo)+'</div>').join('')+'</div>';

/* 1. PORTADA */
P.push({id:'b2-portada',sub:'1.4',ep:'-',parte:1,kick:'Bloque 2',titulo:'Las fuerzas deforman',min:1,solo:1,
  g:['Presenta el bloque: una fuerza puede cambiar la forma de un cuerpo. Deberes en pantalla.'],
  cuerpo:()=>U4.indice('b2',[['1.4.1','1.4.1 Rígido, elástico y plástico'],['1.4.2','1.4.2 La ley de Hooke']])+
    caja('<b>Deberes del libro:</b> p. 171, actividad 7. P. 178, actividad 25.'),
  nota:'Verificado: sin cuentas. Para clase: actividades 4, 6 y 22 del libro.'});

/* 2. APERTURA: animación y después el dibujo */
P.push(U4.anim3d({sub:'1.4.1',ep:'1.4.1',parte:1,kick:K1},{id:'b2-abre-3d',nombre:'prensa',titulo:'Animación: aprieta y suelta',min:2,
   g:['Antes de moverla, que voten cada objeto: ¿acabará como al principio? No corrijas.',
     'La plastilina y el muelle se aplastan. A la canica no se le nota.',
     'Al soltar se separan: el muelle vuelve y la plastilina no.',
     'Resumen: se compara «antes» con «después».'],
   nota:'Verificado: sin cuentas. La predicción se hace aquí; la página siguiente la resume con el dibujo.'}));
P.push({id:'b2-abre',sub:'1.4.1',ep:'1.4.1',parte:1,kick:K1,titulo:'Aprieta y suelta',min:2,solo:1,
  g:['Sin volver atrás: ¿qué quedaba de cada uno al soltarlo?','Las tres historias, de antes a después. Deja que describan el dibujo.','Lo que separa un caso de otro no es cuánto se deforma, sino qué pasa al soltar.'],
  cuerpo:r=>'<p class="preg">Aprietas estas tres cosas y las sueltas. ¿Qué queda?</p>'+tresCuerpos(r>=1)+U4.rep(r>=1)+
    oc(r>=2,'<p class="box xl" style="margin-top:.7rem">Lo que decide es qué pasa <b>al soltar</b>.</p>'),
  anim:(el,r)=>U4.anima(el,'b2-abre',r>=1?1:0,2800,cuadroAprieta),
  rev:['',''],
  nota:'Verificado: sin cuentas. Dónde es fácil equivocarse: la canica sí se deforma muy poco, pero no se aprecia.'});

/* 3. TIPOS + copia */
(()=>{const L=[
  {q:'Un ladrillo',pasos:['¿Se nota que cambia de forma? <b>No</b>','Al soltar: <b>sigue igual</b>, no ha cambiado'],fin:'rígido'},
  {q:'Una goma del pelo',pasos:['¿Se nota que cambia de forma? <b>Sí</b>','Al soltar: <b>vuelve</b> a su forma'],fin:'elástico'},
  {q:'Arcilla húmeda',pasos:['¿Se nota que cambia de forma? <b>Sí</b>','Al soltar: <b>no vuelve</b>'],fin:'plástico'}];
/* copia: los tres momentos de cada cuerpo, uno al lado del otro (en el móvil, uno debajo de otro).
   La rejilla de una columna de hasta 200rem hace que la tira ocupe todo el bloque verde: .pant.copia .esq no estira a sus hijos */
const COPIA=[
  {t:'Rígido',nom:'Ladrillo',forma:c=>rc(c-36,BASE-42,72,42,2),top:()=>BASE-42,queda:0},
  {t:'Elástico',nom:'Goma',forma:(c,s)=>rc(c-28-12*s,BASE-46+24*s,56+24*s,46-24*s,18-7*s),top:s=>BASE-46+24*s,queda:0},
  {t:'Plástico',nom:'Arcilla',forma:(c,s)=>rc(c-25-17*s,BASE-50+32*s,50+34*s,50-32*s,25-16*s),top:s=>BASE-50+32*s,queda:1}];
const dib='<div style="display:grid;grid-template-columns:minmax(0,200rem)"><div style="display:flex;gap:.6rem 1.6rem;flex-wrap:wrap;justify-content:center">'+COPIA.map(o=>
  '<div style="flex:1 1 max(12rem,280px);max-width:468px"><p style="margin:0;text-align:center"><b>'+o.t+'</b>: '+o.nom.toLowerCase()+'</p>'+momentos('copia',1,o,34,42)+'</div>').join('')+'</div></div>';
P.push({id:'b2-tipos',sub:'1.4.1',ep:'1.4.1',parte:1,kick:K1,titulo:'Tres comportamientos',min:5,solo:1,ej:L,ejHasta:0,
  g:['Con «Paso ▶»: primero si se nota el cambio; después, qué pasa al soltar.','Cuidado con la palabra «plástico»: aquí describe un comportamiento, no un material.','Al cuaderno: los tres nombres y los tres dibujos de cada uno: antes, apretando y después. El elástico queda como estaba porque ha vuelto.'],
  cuerpo:(r,st)=>tarjetas(L,r,st)+oc(r>=1,idea('Un chicle se estira mucho y es <b>plástico</b>.')),
  rev:[''],cmin:2,
  cuad:C('1.4.1 Rígido, elástico y plástico',[
    ['Rígido',['no se aprecia que cambie de forma']],
    ['Elástico',['se deforma y <b>vuelve</b> al soltar']],
    ['Plástico',['se deforma y <b>no vuelve</b>']]],dib,{abajo:1}),
  nota:'Verificado: sin cuentas. Dónde es fácil equivocarse: llamar «plástico» a un material. Actividad del libro para clase: 4.'});
})();

/* 4. HOOKE: animación y después la tabla */
P.push(U4.anim3d({sub:'1.4.2',ep:'1.4.2',parte:1,kick:K2},{id:'b2-hookeabre-3d',nombre:'muelle',titulo:'Animación: tres muelles iguales',min:3,
   g:['Tres muelles iguales, de 12 cm sin peso.',
     'Con 6 N se alarga 3 cm: mide 15 cm. Separa lo que crece de lo que mide.',
     '18 N es el triple de 6 N. Que escriban cuánto medirá antes de seguir.',
     'Se alarga 9 cm y mide 21 cm. Lo que se triplica es el alargamiento, no la longitud.',
     'La línea de trazos marca el muelle sin peso: x se mide desde ahí.'],
   nota:'Verificado: 3 · 3 cm = 9 cm; 12 + 9 = 21 cm. Error típico: triplicar la longitud (45 cm) o sumar 12 cm.'}));
P.push({id:'b2-hookeabre',sub:'1.4.2',ep:'1.4.2',parte:1,kick:K2,titulo:'El triple de fuerza',min:2,solo:1,
  g:['Pasamos a la tabla lo que acabamos de ver. Que la completen ellos.','Completan el patrón: con el doble de fuerza, el doble de alargamiento.','Con el triple de fuerza, el triple de alargamiento: 9 cm.'],
  cuerpo:r=>H.dos('center','0 1 22rem')(F4.muelle({dos:1,x:3,F:6}),
    '<p class="preg">'+nb('Con ')+fz('6 N')+' se alarga '+di('3 cm')+'. ¿Y con '+fz('18 N')+'?</p>'+
    oc(r>=1,tb([['<th>Fuerza</th>','<th>Alargamiento</th>'],['<td>'+fz('6 N')+'</td>','<td>'+di('3 cm')+'</td>'],
      ['<td>'+fz('12 N')+'</td>','<td>'+di('6 cm')+'</td>'],['<td>'+fz('18 N')+'</td>','<td>'+(r>=2?di('<b>9 cm</b>'):'?')+'</td>']]))+
    oc(r>=2,idea('Triple de fuerza, triple de alargamiento.'))),
  rev:['',''],
  nota:'Verificado: 3 · 3 cm = 9 cm (18 N = 3 · 6 N). Error típico: sumar 12 N más y pedir 12 cm más.'});

/* 5. ALARGAMIENTO: la pantalla clave */
(()=>{const L=[{q:'El alargamiento',pasos:['Sin carga mide '+di('12 cm'),'Con carga mide '+di('15 cm'),'Alargamiento: '+di('15 cm − 12 cm = 3 cm')],fin:di('3 cm')}];
P.push({id:'b2-alarg',sub:'1.4.2',ep:'1.4.2',parte:1,kick:K2,titulo:'Longitud no es alargamiento',min:4,solo:1,ej:L,ejHasta:0,
  g:['Señala las dos cotas: una es lo que mide el muelle; la otra, lo que ha crecido. Con «Paso ▶».','Queda la fórmula x = L − L₀. Insiste: x es lo que se ha alargado, no lo que mide.'],
  cuerpo:(r,st)=>{const e=ES(L,0,r,st);return fila(F4.muelle({L0:12,x:3,F:6,dos:1,ver:e.ok?1:0}),
    tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:1fr"')+
    oc(r>=1,'<p class="box xl" style="margin-top:.7rem">'+di('x = L − L₀')+'</p>'))},
  rev:[''],
  nota:'Verificado: 15 − 12 = 3 cm. Dónde es fácil equivocarse: usar 15 cm como alargamiento. «Se ha alargado 3 cm», no «mide 3 cm».'});
})();

/* LEY DE HOOKE: animación (mismos datos que la tabla y la gráfica de b2-hooke) */
P.push(U4.anim3d({sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},{id:'b2-hooke-3d',nombre:'hooke',titulo:'Animación: las puntas dibujan la gráfica',min:4,
   g:['Seis muelles iguales. La línea de trazos es donde acaban sin estirar.',
     'Con 2 N se alarga 1 cm. Se mide desde la línea.',
     'Que predigan las cuatro puntas antes de seguir.',
     'Por cada 2 N más, 1 cm más.',
     'Se marca cada punta y se afloja. El punto guarda dos datos: x y F.',
     'La línea de trazos pasa a ser el eje de la fuerza: ahí x vale 0.',
     'Los puntos están en una recta que sale del cero: F = k · x.',
     'Cada muelle es un punto de la gráfica.'],
   nota:'Verificado: k = 200 N/m = 2 N/cm; F = 0, 2, 4, 6, 8 y 10 N dan x = 0, 1, 2, 3, 4 y 5 cm. Los muelles miden 12 cm sin estirar. Error típico: medir x desde la pared.'}));

/* 6. LEY DE HOOKE: tabla, recta que crece y copia */
(()=>{const XS=[1,2,3,4,5];
const L=[{q:'La tabla',pasos:XS.map(x=>'x = '+di(x+' cm')+' → F = '+fz(2*x+' N'))}];
/* la recta llega hasta el último punto completado de la tabla (f = 0 a 1) */
const recta=(html,f)=>html.replace(/(<line[^>]*?) x2="[^"]*" y2="[^"]*"([^>]*class="f4-recta")/,(m,a,b)=>a+' x2="'+(66+340*f)+'" y2="'+(290-240*f)+'"'+b);
const graf=(n)=>recta(F4.grafFx({k:200,xmax:5,paso:1,px:n>=3?3:null}),n/5);
P.push({id:'b2-hooke',sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2,titulo:'La ley de Hooke',min:6,solo:1,ej:L,ejHasta:0,
  g:['Con «Paso ▶» se completa una columna y la recta avanza hasta ese punto.','Dividid F entre x en cada columna: siempre sale 2 N por cada cm. Ese número es k.','La ley: F = k · x. Cuidado con las unidades de k.','Al cuaderno: ley, fórmulas y la gráfica con sus ejes. Cuatro minutos.'],
  cuerpo:(r,st)=>{const n=ES(L,0,r,st).n;return fila(graf(n),
    tb([['<th>x (cm)</th>'].concat([0,1,2,3,4,5].map(x=>'<td>'+di(''+x)+'</td>')),
        ['<th>F (N)</th>'].concat([0,1,2,3,4,5].map(x=>'<td>'+(x<=n?fz(''+2*x):'')+'</td>'))])+
    oc(r>=1,idea('F entre x: siempre <b>2 N por cada cm</b>. Es k, la constante del muelle.'))+
    oc(r>=2,'<p class="box" style="margin-top:.7rem;font-size:1.45rem">'+nb('El alargamiento es proporcional a la fuerza: ')+'<b class="xl">'+fz('F')+' = k · '+di('x')+'</b><br>F en N, k en N/m, x en m.<br>'+nb('2 N por cada cm = <b>200 N por cada m</b>')+'</p>'))},
  anim:(el,r,st)=>{const v=ES(L,0,r,st).n,ln=el.querySelector('.f4-recta');return UDH.A.corre('b2-hooke',v,n=>ln&&{dur:900,de:(n-1)/5,a:n/5,
    cada:f=>{ln.setAttribute('x2',66+340*f);ln.setAttribute('y2',290-240*f)}})},
  rev:['',''],cmin:4,
  cuad:C('1.4.2 La ley de Hooke',[
    ['Ley',['el alargamiento es proporcional a la fuerza']],
    ['Fórmula',[fz('F')+' = k · '+di('x'),'F en N, k en N/m, x en m']],
    ['Alargamiento',[di('x = L − L₀')]]],'<div style="width:20rem;max-width:100%">'+graf(5)+'</div>'),
  nota:'Verificado: k = 200 N/m = 2 N/cm; F = 0, 2, 4, 6, 8, 10 N para x de 0 a 5 cm. Supera el techo de copia, aceptado. Avisar: un muelle con las espiras juntas no empieza a estirarse con pesos pequeños; pasado el límite elástico no se cumple.'});
})();

/* 7. EJEMPLO RESUELTO: k */
P.push(U4.ejPag({sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},{id:'b2-k',titulo:'¿Cuánto vale k?',min:4,
  q:fz('6 N')+' alargan un muelle '+di('3 cm')+'. ¿Cuánto vale k?',
  pasos:[fz('F = 6 N')+', '+di(U4.cv('x = 3','cm','1\u00a0m','100'))+' = '+di('0,03 m'),'k = '+fr(fz('F'),di('x')),'k = '+fr(fz('6 N'),di('0,03 m')),'<b>k = 200 N/m</b>'],
  mas:r=>H.clave(r>=1,'<b>200 N</b> por cada metro'),
  g:['Los cuatro pasos: datos (con la conversión), fórmula, sustituir y resolver. Con «Paso ▶».','El resultado dice que hacen falta 200 N por cada metro que se alarga.'],
  nota:'Verificado: 3 cm = 0,03 m; '+fr('6','0,03')+' = 200 N/m. Dónde es fácil equivocarse: dejar x en cm y obtener 2 N/m.'}));

/* 8. x y F: un ejercicio por página y cierre */
(()=>{const B={sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},q='Un muelle de <b>k = 200 N/m</b>. ';
P.push(U4.ejPag(B,{id:'b2-xF-a',titulo:'¿Cuánto se alarga?',min:2,q:q+'¿Cuánto se alarga con '+fz('10 N')+'?',
  pasos:[fz('F = 10 N')+', k = 200 N/m',di('x')+' = '+fr(fz('F'),'k'),'x = '+fr(fz('10 N'),'200 N/m'),di(U4.cv('x = 0,05','m','100\u00a0cm','1'))+' = '+di('5 cm')],
  g:['Se busca x: la fórmula ya despejada. Con «Paso ▶».','El cambio a cm, con su factor de conversión.'],nota:'Verificado: '+fr('10','200')+' = 0,05 m = 5 cm.'}),
 U4.ejPag(B,{id:'b2-xF-b',titulo:'¿Qué fuerza hace falta?',min:2,q:q+'¿Qué fuerza hace falta para alargarlo '+di('4 cm')+'?',
  pasos:[di(U4.cv('x = 4','cm','1\u00a0m','100'))+' = '+di('0,04 m')+', k = 200 N/m',fz('F')+' = k · '+di('x'),'F = 200 N/m · '+di('0,04 m'),fz('F = 8 N')],
  g:['Ahora se busca F. Antes, los cm a metros.','Con 800 N en la respuesta, no han convertido.'],nota:'Verificado: 4 cm = 0,04 m; 200 · 0,04 = 8 N.'}),
 U4.ejCierre(B,'b2-xF','El mismo muelle, dos preguntas',[[di('Alargamiento'),di('x')+' = '+fr(fz('F'),'k'),di('5 cm')],[fz('Fuerza'),fz('F')+' = k · '+di('x'),fz('8 N')]],
  'La ley es la misma: se despeja <b>lo que piden</b>.','Compara las dos filas: qué daban, qué pedían y qué fórmula se ha usado.'));
})();

/* 9. TRAMPA: cuánto mide */
(()=>{P.push(U4.ejPag({sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},{id:'b2-trampa',titulo:'Te piden la longitud',min:5,
  q:'Sin carga mide '+di('12 cm')+'. Con '+fz('6 N')+' mide '+di('15 cm')+'. k = 200 N/m. ¿Cuánto <b>mide</b> con '+fz('10 N')+'?',
  pasos:['L₀ = '+di('12 cm')+', '+fz('F = 10 N')+', k = 200 N/m',di('x')+' = '+fr(fz('F'),'k')+', y después L = L₀ + x','x = '+fr(fz('10 N'),'200 N/m')+' = '+di('0,05 m')+'; '+di(U4.cv('0,05','m','100\u00a0cm','1'))+' = '+di('5 cm'),di('L = 12 cm + 5 cm = 17 cm')],
  g:['Sin carga mide 12 cm y k = 200 N/m. Primero el alargamiento, después se suma la longitud sin carga. Con «Paso ▶».','El atajo tachado: multiplicar la longitud no vale, solo el alargamiento es proporcional a la fuerza.'],
  mas:r=>oc(r>=1,'<p class="box xl" style="background:none;border-color:var(--no)">'+rojo('✗ ')+'<s style="text-decoration-color:var(--no);text-decoration-thickness:3px">'+nb('15 cm · '+fr('10 N','6 N')+' = 25 cm')+'</s><br><span style="font-size:.7em">'+rojo('La longitud no es proporcional a la fuerza.')+'</span></p>'),
  nota:'Verificado: '+fr('10','200')+' = 0,05 m = 5 cm; 12 + 5 = 17 cm; con 6 N, 12 + 3 = 15 cm. Error tachado: multiplicar la longitud (25 cm).'}));
})();

/* VÍDEO: el aparato real, antes de su esquema */
P.push(U4.video({sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},{id:'b2-dinam-v',yt:'cZtZgvpFcHA',titulo:'Vídeo: un dinamómetro en marcha',min:2,
   preg:'Tiro del gancho y marca un número. ¿Qué marcará si tiro con el doble de fuerza?',
   idea:'El doble. Dentro hay un muelle: con el doble de '+fz('fuerza')+', el doble de '+di('alargamiento')+'.',
   g:['Que respondan con la ley de Hooke antes de verlo. Que se fijen en el cero, en el muelle y en la aguja.',
     'El doble. Es el muelle de antes con una escala al lado.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio. Está grabado en vertical.'}));

/* 10. DINAMÓMETRO */
(()=>{const DI=APP.colores.distancia,PASO=48;
  /* d: bajada de la aguja (px); n: pesas de 2 N colgadas; m: tramos marcados */
  const movil=(d,n)=>{let s=H.lin(68,62+d,96,62+d,FZ,4)+H.lin(100,328,100,366+d,INK,3)+H.lin(100,366+d,114,374+d,INK,3)+H.lin(114,374+d,108,388+d,INK,3);
    for(let i=0;i<n;i++){const y=392+d+i*28;s+=H.lin(108,y-(i?5:4),108,y,INK,2)+rc(74,y,68,23,3)+T(108,y+19,'2\u00a0N',{s:21,b:1})}return s};
  const marcas=m=>{let s='';for(let i=0;i<m;i++){const a=62+i*PASO,b=a+PASO;s+=H.lin(50,a+2,50,b-2,DI,4)+H.lin(43,a+2,57,a+2,DI,2)+H.lin(43,b-2,57,b-2,DI,2)+T(40,a+31,'2\u00a0N',{s:20,b:1,c:DI,a:'end'})}return s};
  const din=v=>{let s=H.lin(100,6,100,22,INK,4)+rc(62,22,76,306,10);
    for(let i=0;i<=10;i++){const y=62+i*24;s+=H.lin(72,y,i%2?86:94,y,INK,i%2?1.5:2.5)+(i%2?'':T(116,y+6,i,{s:18}))}
    s+=T(100,48,'N',{b:1,s:20})+'<g class="mc">'+marcas(v?3:0)+'</g><g class="mov">'+movil(v?3*PASO:0,v?3:0)+'</g>';
    return H.svgF(200,620,s,v?'Dinamómetro con tres pesas de 2 N colgadas: la aguja ha bajado tres tramos iguales y marca 6 N':'Dinamómetro con una escala de 0 a 10 N de marcas igual de separadas',innerWidth>700?64:42)};
  const cuadro=(el,u)=>{const mv=el.querySelector('g.mov'),mc=el.querySelector('g.mc');if(!mv)return;let d=0,n=0,m=0;
    for(let i=0;i<3;i++){const a=i/3;if(u>a+.02)n++;const p=U4.seg(u,a+.04,a+.22);d+=PASO*p;if(p===1)m++}
    mv.innerHTML=movil(d,n);mc.innerHTML=marcas(m)};
P.push({id:'b2-dinam',sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2,titulo:'El dinamómetro',min:3,solo:1,
  g:['Es un muelle con una escala. ¿Por qué las marcas están igual de separadas? Que respondan antes de destapar.','Porque el alargamiento es proporcional a la fuerza: cada newton, lo mismo.','No confundir con la balanza: una mide fuerza y la otra, masa.'],
  cuerpo:r=>H.dos('center','0 0 14rem')(din(r>=1)+U4.rep(r>=1),'<p class="preg">¿Por qué las marcas están igual de separadas?</p>'+
    oc(r>=1,idea('Porque '+fz('F')+' y '+di('x')+' son proporcionales: cada newton alarga el muelle lo mismo.'))+
    oc(r>=2,idea('<b>Dinamómetro:</b> mide <b>fuerza</b> (N). <b>Balanza:</b> da la <b>masa</b> (kg).'))),
  anim:(el,r)=>U4.anima(el,'b2-dinam',r>=1?1:0,3000,cuadro),
  rev:['',''],
  nota:'Verificado: sin cuentas. Dónde es fácil equivocarse: decir que el dinamómetro mide «kilos».'});
})();

/* 11. BISAGRA */
P.push({id:'b2-bisagra',sub:'1.4.2',ep:'1.4.2',parte:2,kick:'1.4.2. ¿Seguimos?',titulo:'Con tres veces más fuerza',min:3,solo:1,
  g:['A mano alzada: cada uno elige una letra antes de destapar.','La C: el alargamiento con 12 N es 6 cm y la longitud, 16 cm.','Cada respuesta errónea señala un fallo distinto. Si fallan muchos, volver a «Longitud no es alargamiento».'],
  cuerpo:r=>'<p class="preg">'+nb('Un muelle mide ')+di('10 cm')+' sin carga y '+di('12 cm')+' con '+fz('4 N')+'. ¿Cuánto mide con '+fz('12 N')+'?</p>'+
    L1([['A','36 cm'],['B','20 cm'],['C','16 cm'],['D','6 cm']].map(o=>r>=1&&o[0]==='C'?'<span style="color:var(--ok)"><b>'+o[0]+') '+nb(o[1])+' ✓</b></span>':'<b>'+o[0]+')</b> '+nb(o[1])).join(' &nbsp;&nbsp; '))+
    oc(r>=1,idea('Alargamiento con '+fz('4 N')+': '+di('2 cm')+'. Con '+fz('12 N')+': '+di('6 cm')+'. Longitud: '+di('10 cm + 6 cm = 16 cm')+'.'))+
    oc(r>=2,'<ul class="lista" style="list-style:none;padding-left:0">'+['<b>A</b> multiplica la longitud (12 cm · 3).','<b>B</b> suma a los 12 cm los 8 N de más, como si fueran cm.','<b>D</b> da el alargamiento, no la longitud.'].map(x=>'<li>'+rojo('✗ ')+nb(x)+'</li>').join('')+'</ul>'),
  rev:['',''],
  nota:'Verificado: x = 2 cm con 4 N; 6 cm con 12 N; longitud 16 cm. A: 12 · 3 = 36; B: 12 + 8 = 20; D: 6. Formativa: no se registra.'});

/* JUEGO: después de la bisagra, para aplicar. En clase, solo el reto 3 */
P.push(U4.juego({sub:'1.4.2',ep:'1.4.2',parte:2,kick:K2},{id:'b2-juego',url:'muelle.html#r3',titulo:'Juego: el muelle',min:3,
   g:['En clase, solo este reto: k como rigidez. Vota la clase, marca lo más votado y prueba el valor que digan. Los demás retos, en casa.'],
   nota:'Verificado: con 6 N, k = 300 N/m da 0,02 m = 2 cm; 12 + 2 = 14 cm. Los retos 1 y 2 repasan longitud y alargamiento: útiles si ha fallado la bisagra.'}));

/* 12. PRÁCTICA (solo alumno): un ejercicio por página */
(()=>{const B={sub:'1.4.2',ep:'1.4.2',parte:2,alu:1,kick:K2},G=['Primero en el cuaderno; después se comprueba con «Paso ▶».','Resuelto.'];
[{id:'b2-practica-a',titulo:'Práctica (1 de 4)',q:'Con '+fz('5 N')+' un muelle se alarga '+di('2 cm')+'. ¿Cuánto vale k?',
  pasos:[fz('F = 5 N')+', '+di(U4.cv('x = 2','cm','1\u00a0m','100'))+' = '+di('0,02 m'),'k = '+fr(fz('F'),di('x')),'k = '+fr(fz('5 N'),di('0,02 m')),'<b>k = 250 N/m</b>'],nota:'Verificado: '+fr('5','0,02')+' = 250 N/m.'},
 {id:'b2-practica-b',titulo:'Práctica (2 de 4)',q:'Un muelle de k = 400 N/m. ¿Cuánto se alarga con '+fz('12 N')+'?',
  pasos:[fz('F = 12 N')+', k = 400 N/m',di('x')+' = '+fr(fz('F'),'k'),'x = '+fr(fz('12 N'),'400 N/m'),di('x = 0,03 m')],nota:'Verificado: '+fr('12','400')+' = 0,03 m.'},
 {id:'b2-practica-c',titulo:'Práctica (3 de 4)',q:'Un muelle de k = 50 N/m. ¿Qué fuerza hace falta para alargarlo '+di('6 cm')+'?',
  pasos:['k = 50 N/m, '+di(U4.cv('x = 6','cm','1\u00a0m','100'))+' = '+di('0,06 m'),fz('F')+' = k · '+di('x'),'F = 50 N/m · '+di('0,06 m'),fz('F = 3 N')],nota:'Verificado: 50 · 0,06 = 3 N.'},
 {id:'b2-practica-d',titulo:'Práctica (4 de 4)',q:'Un muelle mide '+di('15 cm')+' sin carga y '+di('19 cm')+' con '+fz('2 N')+'. ¿Cuánto mide con '+fz('6 N')+'?',
  pasos:['L₀ = '+di('15 cm')+'; con '+fz('2 N')+' mide '+di('19 cm')+'; piden L con '+fz('6 N'),di('x = L − L₀')+', proporcional a '+fz('F')+'; L = L₀ + x','con '+fz('2 N')+', '+di('x = 19 cm − 15 cm = 4 cm')+'; con el triple de fuerza, '+di('x = 3 · 4 cm = 12 cm'),di('L = 15 cm + 12 cm = 27 cm')],nota:'Verificado: x(2 N) = 4 cm, x(6 N) = 12 cm, 15 + 12 = 27 cm. Actividades del libro para clase: 6 y 22.'}]
 .forEach(e=>P.push(U4.ejPag(B,Object.assign({min:2,g:G},e))));
})();

UDH.bloque({id:'b2',etq:'Bloque 2 — Las fuerzas deforman',etqCopia:'Al cuaderno',fecha:'Punto 1.4',titulo:'Las fuerzas deforman',
  resumen:'Cuerpos rígidos, elásticos y plásticos, y la ley de Hooke.',
  apartados:[['cuaderno','Cuaderno']],
  subs:{'1.4':'Las fuerzas deforman','1.4.1':'Rígido, elástico y plástico','1.4.2':'La ley de Hooke'},
  pantallas:P});
})();
