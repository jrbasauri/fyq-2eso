/* UD4 FyQ · Bloque 5 · Máquinas simples (pp. 176-177) · ep 4.1, 4.2.1, 4.2.2.
   Parte 1: pantallas 1-8. Parte 2: 9-12. Colores: fuerza naranja, distancias y brazos azul. Figuras: UDH.F4 y dos locales. */
(function(){
'use strict';
const {C,H}=UDH,{L1,ES,tarjetas}=UDH.L,{indice,K,fz,di,nb,fr}=UDH.U4,F4=UDH.F4,{oc,rojo,verde}=H;
const dos=H.dos('flex-start');
const col=(n,L,r,st)=>tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:'+(n>1?'repeat(auto-fit,minmax(max(15rem,30%),1fr))':'minmax(0,1fr)')+'"');
/* tarjetas compactas, una bajo otra, para acompañar a una figura */
const compactas=(L,r,st)=>L.map((it,k)=>{const e=ES(L,k,r,st);
  return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="'+k+'" style="font-size:1.15rem;line-height:1.5;margin-bottom:.6rem"><b>'+'abc'[k]+') '+it.q+'</b>'+
    it.pasos.map((h,j)=>'<div'+(e.n>j?'':' style="visibility:hidden"')+'>'+'①②③'[j]+' '+h+'</div>').join('')+'</div>'}).join('');
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%">'+h+'</div>';

/* ---------- figuras locales (solo line, rect, circle, text, g) ---------- */
const lin=(x1,y1,x2,y2,c,w)=>H.lin(x1,y1,x2,y2,c||'currentColor',w||2.5,' stroke-linecap="round"');
const tx=(x,y,t,c,s,v,a)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||22)+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'"'+(v===false?' visibility="hidden"':'')+'>'+t+'</text>';
/* flecha vertical de y1 a y2 */
const flv=(x,y1,y2)=>{const s=y2>y1?-1:1;return lin(x,y1,x,y2,K.fuerza,6)+lin(x,y2,x-8,y2+11*s,K.fuerza,6)+lin(x,y2,x+8,y2+11*s,K.fuerza,6)};
const apoyo=(x,y)=>lin(x,y+5,x-18,y+32)+lin(x,y+5,x+18,y+32)+lin(x-24,y+32,x+24,y+32);
const cota=(a,b,y,t,v)=>'<g'+(v?'':' visibility="hidden"')+'>'+lin(a,y,b,y,K.distancia)+lin(a,y-8,a,y+8,K.distancia)+lin(b,y-8,b,y+8,K.distancia)+tx((a+b)/2,y-9,t,K.distancia)+'</g>';
/* palanca de 1.er grado que se va rotulando: n = 1 fulcro, 2 F₂, 3 F₁, 4 d₂, 5 d₁ */
const rotulada=(n,mh)=>{const x2=80,xf=210,x1=600,Y=100;
  return H.svgF(680,300,lin(x2,Y,x1,Y,null,8)+apoyo(xf,Y)+'<rect x="'+(x2-34)+'" y="'+(Y-46)+'" width="68" height="42" rx="4" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>'+
    (n>=1?tx(xf,Y+56,'fulcro'):'')+
    (n>=2?flv(x2,Y,Y+64)+tx(x2,Y+90,'F₂',K.fuerza)+tx(x2,Y-56,'resistencia',null,19):'')+
    (n>=3?flv(x1,Y-74,Y-6)+tx(x1,Y-84,'F₁',K.fuerza)+tx(x1,Y+32,'tu fuerza',null,19):'')+
    cota(x2,xf,Y+130,'d₂',n>=4)+cota(xf,x1,Y+176,'d₁',n>=5),
    'Palanca: barra con fulcro, resistencia a un lado y fuerza al otro',mh||40)};
/* los tres grados, una barra bajo otra. n = pasos vistos de cada fila: 1 apoyo, 2 lo de en medio, 3 grado */
const grados=(n,mh)=>{let s='';const F=[['balancín',320,130,560,1],['carretilla',130,320,560,2],['pinzas',130,560,320,3]];
  F.forEach((g,i)=>{const Y=82+i*155,[nom,a,R,p,gr]=g,v=n[i];
    s+=tx(4,Y+6,nom,null,23,true,'start')+lin(130,Y,560,Y,null,8)+apoyo(a,Y)+flv(R,Y,Y+44)+(gr===1?flv(p,Y-50,Y-6):flv(p,Y+4,Y-48));
    s+=tx(a,Y+58,'apoyo',null,23,v>=1)+tx(R,Y+68,'resistencia',K.fuerza,23,v>=2)+tx(p,Y-58,'fuerza',K.fuerza,23,v>=2)+tx(632,Y+8,gr+'.º',null,28,v>=3)});
  return H.svgF(670,462,s,'Tres barras, balancín, carretilla y pinzas, cada una con su apoyo, su resistencia y su fuerza',mh||54)};

const K41='4.1. La polea fija',K421='4.2. La palanca',K422='4.2. Grados de palanca';

UDH.bloque({id:'b5',etq:'Bloque 5 — Máquinas simples',etqCopia:'Al cuaderno',fecha:'Punto 4',titulo:'Máquinas simples',
 resumen:'La polea fija cambia la dirección de la fuerza. La palanca equilibra con menos fuerza cuanto más largo es su brazo.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'La polea fija','4.2.1':'La palanca','4.2.2':'Grados de palanca'},
 pantallas:[
  /* 1. PORTADA */
  {id:'b5-portada',ep:'-',parte:1,kick:'Bloque 5',titulo:'Máquinas simples',min:1,solo:1,
   g:['Sitúa el bloque en el índice. Anuncia las tres copias y señala los deberes.'],
   cuerpo:()=>indice('b5',[['4.1','4.1.1 La polea fija'],['4.2.1','4.2.1 La palanca'],['4.2.2','4.2.2 Grados de palanca']])+
     '<p class="box">Deberes: libro, p. 177, actividad 18; p. 179, actividad 43 (usa '+nb('g = 9,8 m/s²')+').<br>En clase: actividades 16 y 42 (con '+nb('g = 9,8 m/s²')+').</p>',
   nota:'Portada del bloque 5 (pp. 176-177). La actividad 43 necesita añadir g = 9,8 m/s².'},

  /* 2. POLEA FIJA + COPIA */
  {id:'b5-polea',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'¿Haces menos fuerza?',min:5,solo:1,
   g:['Lee la pregunta y deja que voten: menos, igual o más fuerza. No corrijas todavía.',
      'El peso de la carga, con P = m · g. Pregunta: ¿y con cuánta fuerza hay que tirar de la cuerda para sostenerla?',
      'La misma: 117,6 N. La polea fija no ahorra fuerza; cambia la dirección, y tirar hacia abajo es más cómodo.',
      'Al cuaderno: tres ideas y el dibujo con las dos flechas iguales.'],
   cuerpo:r=>dos(ancho('22rem',F4.polea({m:12,ver:r>=2?1:0})),
     '<p class="preg">Para subir '+nb('12 kg')+' con una polea, ¿haces menos fuerza que sin ella?</p>'+
     L1(oc(r>=1,'P = m · g = '+nb('12 kg')+' · '+nb('9,8 m/s²')+' = '+fz('117,6 N')))+
     oc(r>=2,'<p class="box">Para sostenerla: '+fz('F = 117,6 N')+'.<br><b>La misma fuerza, en otra dirección</b>: tiras hacia abajo, y es más cómodo.</p>')),
   rev:['',''],cmin:2,
   cuad:C('4.1.1 La polea fija',[
       ['Polea fija',['rueda fija con una cuerda','cambia la <b>dirección</b> de la fuerza','<b>no</b> ahorra fuerza: '+fz('F')+' = '+fz('P')]],
       ['Ventaja',['tirar hacia abajo es más cómodo']]],
     ancho('12rem',F4.polea({m:12,ver:1}))),
   nota:'Verificado: 12 · 9,8 = 117,6 N. Fácil equivocarse: decir que toda máquina ahorra fuerza, o dar 12 kg como si fuera una fuerza.'},

  /* 3. APERTURA DE LA PALANCA */
  {id:'b5-abre',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'¿Dónde pones la caja?',min:4,solo:1,
   g:['Predicción por parejas: ¿a qué distancia del apoyo hay que poner la caja de 10 N para que no se incline? Apunta las respuestas.',
      'A 20 cm, la misma distancia: la barra cae del lado de 30 N.',
      'A 60 cm se equilibra: los dos productos fuerza · distancia valen lo mismo.'],
   cuerpo:r=>'<p class="preg">¿Dónde pones la caja de '+fz('10 N')+' para que la barra quede en equilibrio?</p>'+
     ancho('44rem',F4.balancin({F2:30,d2:20,F1:10,d1:r>=2?60:r>=1?20:null}))+
     L1(oc(r>=1,r>=2?'A '+di('60 cm')+' <b>sí</b> se equilibra: '+fz('30 N')+' · '+di('20 cm')+' = 600 y '+fz('10 N')+' · '+di('60 cm')+' = 600':'A '+di('20 cm')+', la misma distancia, <b>cae hacia el lado de '+nb('30 N')+'</b>')),
   rev:['',''],
   nota:'Verificado: 30 · 20 = 600 y 10 · 60 = 600. Fácil equivocarse: creer que solo cuenta el peso, o que el apoyo va siempre en el centro.'},

  /* 4. PARTES DE LA PALANCA + COPIA */
  (()=>{const L=[{q:'Pon nombre a cada cosa',pasos:['el punto de apoyo: <b>fulcro</b>','lo que quieres mover: '+fz('F₂')+', la resistencia','lo que haces tú: '+fz('F₁'),
     'del fulcro a '+fz('F₂')+': brazo '+di('d₂'),'del fulcro a '+fz('F₁')+': brazo '+di('d₁')]}];
   return{id:'b5-partes',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'Las partes de una palanca',min:5,solo:1,ej:L,ejHasta:0,
   g:['Con «Paso ▶» (flecha ↓) se rotula la barra. Antes de cada paso, que digan cómo lo llamarían.',
      'Insiste: los brazos se miden desde el fulcro, nunca desde la carga.',
      'La regla del equilibrio, que es lo que han visto con las cajas.',
      'Al cuaderno: la barra rotulada y la regla. Se desprecia el peso de la barra.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(ancho('36rem',rotulada(e.n)),col(1,L,r,st)+oc(r>=1,'<p class="box">Los brazos se miden <b>desde el fulcro</b>.</p>')+
       oc(r>=2,'<p class="box" style="font-size:1.6rem">'+fz('F₁')+' · '+di('d₁')+' = '+fz('F₂')+' · '+di('d₂')+'</p>'))},
   rev:['',''],cmin:3,
   cuad:C('4.2.1 La palanca',[
       ['Palanca',['barra que gira en un apoyo: el <b>fulcro</b>']],
       ['Brazo',['distancia desde el <b>fulcro</b> hasta la fuerza']],
       ['Equilibrio',[fz('F₁')+' · '+di('d₁')+' = '+fz('F₂')+' · '+di('d₂')]]],
     ancho('24rem',rotulada(5,34))),
   nota:'Verificado: sin cuentas. Fácil equivocarse: medir el brazo desde la carga o desde el extremo de la barra.'}})(),

  /* 5. EJEMPLO RESUELTO */
  (()=>{const L=[{q:'Levantas '+fz('300 N')+' situados a '+di('40 cm')+' del fulcro. Empujas a '+di('120 cm')+'. ¿Cuánta fuerza haces?',
     pasos:['datos: '+fz('F₂ = 300 N')+', '+di('d₂ = 40 cm')+', '+di('d₁ = 120 cm'),'fórmula: '+fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁')),
       'sustituir: '+fz('F₁')+' = '+fr(fz('300 N')+' · '+di('40 cm'),di('120 cm')),'resolver: '+fr('12.000',nb('120'))+' = '+fz('100 N')],fin:fz('100 N')}];
   return{id:'b5-ej1',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'Cuánta fuerza hay que hacer',min:4,solo:1,ej:L,ejHasta:0,
   g:['Primero que identifiquen los datos en el dibujo. Después, paso a paso con «Paso ▶». El resultado es la fuerza que equilibra; se desprecia el peso de la barra.',
      'Comprobación: los dos productos valen lo mismo. Con la tercera parte de la fuerza, porque el brazo es el triple.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(ancho('30rem',F4.palanca({g:1,F2:300,d2:40,d1:120,ver:e.ok?1:0})),col(1,L,r,st)+
       oc(r>=1,'<p class="box">Comprobación: '+fz('100 N')+' · '+di('120 cm')+' = 12.000 y '+fz('300 N')+' · '+di('40 cm')+' = 12.000.</p>'))},
   rev:[''],
   nota:'Verificado: '+fr('300 · 40','120')+' = 100 N; 100 · 120 = 300 · 40 = 12.000. Fácil equivocarse: cambiar de sitio los brazos al despejar.'}})(),

  /* 6. CARRETILLA: la trampa del brazo */
  (()=>{const L=[{q:'Una carretilla lleva '+nb('40 kg')+' a '+di('50 cm')+' del eje. Las manos están '+di('110 cm')+' más allá de la carga. ¿Qué fuerza haces hacia arriba?',
     pasos:['peso: '+fz('F₂')+' = m · g = '+nb('40 kg')+' · '+nb('9,8 m/s²')+' = '+fz('392 N'),
       'brazo desde el eje: '+di('d₁')+' = '+di('50 cm')+' + '+di('110 cm')+' = '+di('160 cm'),
       fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁'))+' = '+fr(fz('392 N')+' · '+di('50 cm'),di('160 cm')),
       'resolver: '+fr('19.600','160')+' = '+fz('122,5 N')],fin:fz('122,5 N')}];
   return{id:'b5-carretilla',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'La carretilla',min:6,solo:1,ej:L,ejHasta:0,
   g:['Antes de calcular, pregunta: ¿cuánto mide el brazo de tu fuerza? Deja que aparezca el «110». Luego, paso a paso.',
      'El error típico: usar 110 cm, que se mide desde la carga. Los brazos van siempre desde el eje.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(ancho('30rem',F4.palanca(e.n>=2?{g:2,m:40,d2:50,d1:160,ver:e.ok?1:0}:{g:2,m:40,d2:50,tr:110})),col(1,L,r,st)+
       oc(r>=1,'<p class="box">'+rojo('<s>d₁ = '+nb('110 cm')+'</s>')+': eso se mide desde la carga. El brazo se mide desde el eje: '+di('160 cm')+'.</p>'))},
   rev:[''],
   nota:'Verificado: 40 · 9,8 = 392 N; 50 + 110 = 160 cm; '+fr('392 · 50','160')+' = 122,5 N. Con el brazo mal medido saldría 178,2 N. Fácil equivocarse: usar los kg como fuerza.'}})(),

  /* 7. BARRA: se restan los tramos */
  (()=>{const L=[{q:'Una barra de '+di('200 cm')+' tiene el fulcro a '+di('50 cm')+' de una carga de '+nb('100 kg')+'. Empujas en el otro extremo. ¿Qué fuerza haces?',
     pasos:['brazo: '+di('d₁')+' = '+di('200 cm')+' − '+di('50 cm')+' = '+di('150 cm'),
       'peso: '+fz('F₂')+' = m · g = '+nb('100 kg')+' · '+nb('9,8 m/s²')+' = '+fz('980 N'),
       fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁'))+' = '+fr(fz('980 N')+' · '+di('50 cm'),di('150 cm')),
       'resolver: '+fr('49.000','150')+' ≈ '+fz('326,7 N')],fin:fz('326,7 N')}];
   return{id:'b5-barra',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'¿Se suman o se restan?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Que miren dónde está el fulcro antes de tocar los números: aquí los 200 cm son toda la barra.',
      'Contraste con la carretilla: allí se sumaban los tramos, aquí se resta.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(ancho('30rem',F4.palanca({g:1,m:100,d2:50,total:200,ver:e.ok?1:0})),col(1,L,r,st)+
       oc(r>=1,'<p class="box">Fulcro <b>en un extremo</b>: se <b>suman</b> los tramos. Fulcro <b>en medio</b>: se <b>restan</b> al total.</p>'))},
   rev:[''],
   nota:'Verificado: 200 − 50 = 150 cm; 100 · 9,8 = 980 N; '+fr('980 · 50','150')+' = 326,67 N. Fácil equivocarse: poner 200 cm como brazo.'}})(),

  /* 8. BISAGRA */
  {id:'b5-bisagra',sub:'4.2.1',ep:'4.2.1',parte:1,kick:'4.2. ¿Seguimos?',titulo:'¿A qué distancia?',min:3,solo:1,
   g:['Pregunta bisagra: cada uno elige A, B, C o D y lo enseña con los dedos.',
      'C: 40 · 15 = 600 y 10 · 60 = 600. Cuatro veces menos fuerza, cuatro veces más distancia.',
      'A: cree que la distancia no importa. B: suma 30 y 30. D: pone la proporción al revés. Si fallan muchos, volver a las dos cajas.'],
   cuerpo:r=>'<p class="preg">A un lado del apoyo hay '+fz('40 N')+' a '+di('15 cm')+'. ¿A qué distancia equilibran '+fz('10 N')+' al otro lado?</p>'+
     ancho('36rem',F4.balancin({F2:40,d2:15,F1:10,d1:null}))+
     L1('<b>A)</b> '+nb('15 cm')+' &nbsp; <b>B)</b> '+nb('45 cm')+' &nbsp; '+(r>=1?verde('C) '+nb('60 cm')):'<b>C)</b> '+nb('60 cm'))+' &nbsp; <b>D)</b> unos '+nb('4 cm'))+
     oc(r>=2,'<p class="muted"><b>A</b>: la distancia sí importa. <b>B</b>: no se suman distancias. <b>D</b>: menos fuerza pide <b>más</b> distancia.</p>'),
   rev:['',''],
   nota:'Verificado: 40 · 15 = 10 · 60 = 600. Distractores: 15 (solo cuenta el peso), 45 (suma 30 y 30), 3,75 ≈ 4 (proporción al revés).'},

  /* 9. GRADOS DE PALANCA + COPIA */
  (()=>{const L=[
     {q:'Balancín',pasos:['el apoyo: entre los dos asientos','en medio queda el <b>apoyo</b>','grado: <b>1.º</b>']},
     {q:'Carretilla',pasos:['el apoyo: la rueda','en medio queda la <b>resistencia</b> (la carga)','grado: <b>2.º</b>']},
     {q:'Pinzas',pasos:['el apoyo: la unión de las dos varillas','en medio queda la <b>fuerza</b> de los dedos','grado: <b>3.º</b>']}];
   return{id:'b5-grados',sub:'4.2.2',ep:'4.2.2',parte:2,kick:K422,titulo:'¿Qué queda en medio?',min:6,solo:1,ej:L,ejHasta:0,
   g:['En cada barra, tres preguntas en este orden: dónde está el apoyo, qué queda en medio y qué grado es. Con «Paso ▶».',
      'La regla: se mira qué queda en medio. Apoyo, resistencia, fuerza: 1.º, 2.º y 3.º.',
      'Al cuaderno: las tres barras con sus tres puntos.'],
   cuerpo:(r,st)=>{const n=L.map((_,k)=>ES(L,k,r,st).n);
     return dos(ancho('32rem',grados(n)),compactas(L,r,st)+
       oc(r>=1,'<p class="box">En medio: el <b>apoyo</b>, 1.º grado; la <b>resistencia</b>, 2.º; la <b>fuerza</b>, 3.º.</p>'))},
   rev:[''],cmin:3,
   cuad:C('4.2.2 Grados de palanca',[
       ['1.º grado',['en medio, el <b>apoyo</b>']],
       ['2.º grado',['en medio, la <b>resistencia</b>']],
       ['3.º grado',['en medio, la <b>fuerza</b>']]],
     ancho('26rem',grados([3,3,3],46))),
   nota:'Verificado: sin cuentas. Fácil equivocarse: decidir el grado por dónde está la fuerza sin localizar antes el apoyo.'}})(),

  /* 10. TERCER GRADO */
  (()=>{const L=[{q:'El pez tira de la punta de la caña con '+fz('5 N')+', a '+di('200 cm')+' del apoyo. Tu mano tira a '+di('40 cm')+'. ¿Qué fuerza haces?',
     pasos:['datos: '+fz('F₂ = 5 N')+', '+di('d₂ = 200 cm')+', '+di('d₁ = 40 cm'),'fórmula: '+fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁')),
       'sustituir: '+fz('F₁')+' = '+fr(fz('5 N')+' · '+di('200 cm'),di('40 cm')),'resolver: '+fr('1.000','40')+' = '+fz('25 N')],fin:fz('25 N')}];
   return{id:'b5-tercero',sub:'4.2.2',ep:'4.2.2',parte:2,kick:K422,titulo:'Una caña de pescar',min:4,solo:1,ej:L,ejHasta:0,
   g:['Antes de calcular: ¿harás más o menos de 5 N? Después, paso a paso. Se desprecia el peso de la caña.',
      'Haces cinco veces más fuerza. A cambio, con un giro pequeño de la mano la punta recorre mucha más distancia y va más deprisa.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(ancho('30rem',F4.palanca({g:3,F2:5,d2:200,d1:40,ver:e.ok?1:0})),col(1,L,r,st)+
       oc(e.ok,'<p class="preg">Haces más fuerza. ¿Para qué sirve?</p>')+
       oc(r>=1,'<p class="box">La punta recorre <b>más distancia</b> que tu mano.</p>'))},
   rev:[''],
   nota:'Verificado: '+fr('5 · 200','40')+' = 25 N. Fácil equivocarse: decir que toda máquina ahorra fuerza.'}})(),

  /* 11. CLASIFICA */
  (()=>{const it=(q,med,gr)=>({q,pasos:['en medio: <b>'+med+'</b>'],fin:gr});
   const L=[it('Tijeras','el apoyo','1.º'),it('Cascanueces','la resistencia','2.º'),it('Pinzas de hielo','la fuerza','3.º'),
     it('Alicates','el apoyo','1.º'),it('Exprimidor de brazos','la resistencia','2.º'),it('El antebrazo (bíceps)','la fuerza','3.º')];
   return{id:'b5-clasifica',sub:'4.2.2',ep:'4.2.2',parte:2,kick:K422,titulo:'¿De qué grado es?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Cada objeto, una sola pregunta: ¿qué queda en medio? Que respondan con los dedos: 1, 2 o 3.',
      'Repasa los que hayan fallado. En el bíceps, el apoyo es el codo y el músculo tira entre el codo y la mano.'],
   cuerpo:(r,st)=>'<p class="preg">¿Qué queda en medio?</p>'+col(3,L,r,st),
   rev:[''],
   nota:'Verificado: sin cuentas. Fácil equivocarse: en el exprimidor de brazos y el cascanueces la fuerza y la resistencia están al mismo lado del apoyo.'}})(),

  /* 12. PRÁCTICA (solo alumno) */
  (()=>{const L=[
     {q:'Levantas '+fz('200 N')+' a '+di('30 cm')+' del fulcro empujando a '+di('120 cm')+'. ¿Qué fuerza haces?',
      pasos:['datos: '+fz('F₂ = 200 N')+', '+di('d₂ = 30 cm')+', '+di('d₁ = 120 cm'),fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁')),
        fz('F₁')+' = '+fr(fz('200 N')+' · '+di('30 cm'),di('120 cm')),fr('6.000','120')+' = '+fz('50 N')],fin:fz('50 N')},
     {q:'Carretilla con '+nb('20 kg')+': '+di('40 cm')+' del eje a la carga y '+di('60 cm')+' de la carga a las manos. ¿Qué fuerza haces?',
      pasos:['datos: '+fz('F₂')+' = '+nb('20 kg')+' · '+nb('9,8 m/s²')+' = '+fz('196 N')+'; '+di('d₂ = 40 cm')+'; '+di('d₁')+' = '+di('40 cm')+' + '+di('60 cm')+' = '+di('100 cm'),
        fz('F₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),di('d₁')),fz('F₁')+' = '+fr(fz('196 N')+' · '+di('40 cm'),di('100 cm')),fr('7.840','100')+' = '+fz('78,4 N')],fin:fz('78,4 N')},
     {q:'Hay '+fz('90 N')+' a '+di('40 cm')+' del fulcro. ¿A qué distancia equilibran '+fz('60 N')+'?',
      pasos:['datos: '+fz('F₂ = 90 N')+', '+di('d₂ = 40 cm')+', '+fz('F₁ = 60 N'),di('d₁')+' = '+fr(fz('F₂')+' · '+di('d₂'),fz('F₁')),
        di('d₁')+' = '+fr(fz('90 N')+' · '+di('40 cm'),fz('60 N')),fr('3.600','60')+' = '+di('60 cm')],fin:di('60 cm')}];
   return{id:'b5-practica',sub:'4.2.1',ep:'4.2.1',parte:2,alu:1,kick:K421,titulo:'Practica con la palanca',min:8,solo:1,ej:L,ejHasta:0,
   g:['Solo alumno: hazlo en el cuaderno y comprueba cada paso con «Paso ▶». El resultado es la fuerza o la distancia que equilibra; se desprecia el peso de la barra.',
      'Todo corregido.'],
   cuerpo:(r,st)=>col(3,L,r,st),
   rev:[''],
   nota:'Verificado: '+fr('200 · 30','120')+' = 50 N; 20 · 9,8 = 196 N y '+fr('196 · 40','100')+' = 78,4 N; '+fr('90 · 40','60')+' = 60 cm.'}})()
 ]});
})();
