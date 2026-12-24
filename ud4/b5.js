/* UD4 FyQ · Bloque 5 · Máquinas simples (pp. 176-177) · ep 4.1, 4.2.1, 4.2.2.
   Parte 1: pantallas 1-8. Parte 2: 9-12. Colores: fuerza naranja, distancias y brazos azul. Figuras: UDH.F4 y dos locales. */
(function(){
'use strict';
const {C,H}=UDH,{L1,ES,tarjetas}=UDH.L,{indice,K,fz,di,nb,fr}=UDH.U4,F4=UDH.F4,{oc,rojo,verde}=H;
const dos=H.dos('flex-start');
const col=(n,L,r,st)=>tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+n+',minmax(0,1fr))"');
const f=h=>'<span style="display:block;text-align:center">'+h+'</span>';
const ancho=(w,h)=>'<div style="max-width:'+w+'">'+h+'</div>';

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
  F.forEach((g,i)=>{const Y=82+i*130,[nom,a,R,p,gr]=g,v=n[i];
    s+=tx(8,Y+6,nom,null,21,true,'start')+lin(130,Y,560,Y,null,8)+apoyo(a,Y)+flv(R,Y,Y+44)+(gr===1?flv(p,Y-50,Y-6):flv(p,Y+4,Y-48));
    s+=tx(a,Y+56,'apoyo',null,19,v>=1)+tx(R,Y+66,'resistencia',K.fuerza,19,v>=2)+tx(p,Y-58,'fuerza',K.fuerza,19,v>=2)+tx(632,Y+8,gr+'.º',null,28,v>=3)});
  return H.svgF(670,412,s,'Tres barras: en la de 1.er grado el apoyo está en medio; en la de 2.º, la resistencia; en la de 3.er, la fuerza',mh||54)};

const K41='4.1. La polea fija',K421='4.2. La palanca',K422='4.2. Grados de palanca';

UDH.bloque({id:'b5',etq:'Bloque 5 — Máquinas simples',etqCopia:'Al cuaderno',fecha:'Punto 4',titulo:'Máquinas simples',
 resumen:'La polea fija cambia la dirección de la fuerza. La palanca equilibra con menos fuerza cuanto más largo es su brazo.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4.1':'La polea fija','4.2.1':'La palanca','4.2.2':'Grados de palanca'},
 pantallas:[
  /* 1. PORTADA */
  {id:'b5-portada',ep:'-',parte:1,kick:'Bloque 5',titulo:'4. Máquinas simples',min:1,solo:1,
   g:['Sitúa el bloque en el índice. Anuncia las tres copias y señala los deberes.'],
   cuerpo:()=>indice('b5',[['4.1','4.1.1 La polea fija'],['4.2.1','4.2.1 La palanca'],['4.2.2','4.2.2 Grados de palanca']])+
     '<p class="box">Deberes: libro, p. 177, actividad 18; p. 179, actividad 43 (usa '+nb('g = 9,8 m/s²')+').<br>En clase: actividades 16 y 42 (con '+nb('g = 9,8 m/s²')+').</p>',
   nota:'Portada del bloque 5 (pp. 176-177). La actividad 43 necesita añadir g = 9,8 m/s².'},

  /* 2. POLEA FIJA + COPIA */
  {id:'b5-polea',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'¿Haces menos fuerza?',min:5,solo:1,
   g:['Lee la pregunta y deja que voten: menos, igual o más fuerza. No corrijas todavía.',
      'El peso de la carga, con P = m × g. Pregunta: ¿y con cuánta fuerza hay que tirar de la cuerda para sostenerla?',
      'La misma: 117,6 N. La polea fija no ahorra fuerza; cambia la dirección, y tirar hacia abajo es más cómodo.',
      'Al cuaderno: tres ideas y el dibujo con las dos flechas iguales.'],
   cuerpo:r=>dos(ancho('17rem',F4.polea({m:12,ver:r>=2?1:0})),
     '<p class="preg">Para subir '+nb('12 kg')+' con una polea, ¿haces menos fuerza que sin ella?</p>'+
     L1(oc(r>=1,'P = m × g = '+nb('12 kg')+' × '+nb('9,8 m/s²')+' = '+fz('117,6 N')))+
     oc(r>=2,'<p class="box">Para sostenerla: '+fz('F = 117,6 N')+'.<br><b>La misma fuerza, en otra dirección</b>: tiras hacia abajo, y es más cómodo.</p>')),
   rev:['',''],cmin:2,
   cuad:C('4.1.1 La polea fija',[
       ['Polea fija',['rueda fija con una cuerda','cambia la <b>dirección</b> de la fuerza','<b>no</b> ahorra fuerza: '+fz('F')+' = '+fz('P')]],
       ['Ventaja',['tirar hacia abajo es más cómodo']]],
     ancho('12rem',F4.polea({m:12,ver:1}))),
   nota:'Verificado: 12 × 9,8 = 117,6 N. Fácil equivocarse: decir que toda máquina ahorra fuerza, o dar 12 kg como si fuera una fuerza.'},

  /* 3. APERTURA DE LA PALANCA */
  {id:'b5-abre',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'¿Dónde pones la caja?',min:4,solo:1,
   g:['Predicción por parejas: ¿a qué distancia del apoyo hay que poner la caja de 10 N para que no se incline? Apunta las respuestas.',
      'A 20 cm, la misma distancia: la barra cae del lado de 30 N.',
      'A 60 cm se equilibra: los dos productos fuerza × distancia valen lo mismo.'],
   cuerpo:r=>'<p class="preg">¿Dónde pones la caja de '+fz('10 N')+' para que la barra quede en equilibrio?</p>'+
     ancho('44rem',F4.balancin({F2:30,d2:20,F1:10,d1:r>=2?60:r>=1?20:null}))+
     L1(oc(r>=1,r>=2?'A '+di('60 cm')+' <b>sí</b> se equilibra: '+fz('30 N')+' × '+di('20 cm')+' = 600 y '+fz('10 N')+' × '+di('60 cm')+' = 600':'A '+di('20 cm')+', la misma distancia, <b>cae hacia el lado de '+nb('30 N')+'</b>')),
   rev:['',''],
   nota:'Verificado: 30 × 20 = 600 y 10 × 60 = 600. Fácil equivocarse: creer que solo cuenta el peso, o que el apoyo va siempre en el centro.'},

  /* 4. PARTES DE LA PALANCA + COPIA */
  (()=>{const L=[{q:'Pon nombre a cada cosa',pasos:['el punto de apoyo: <b>fulcro</b>','lo que quieres mover: '+fz('F₂')+', la resistencia','lo que haces tú: '+fz('F₁'),
     'del fulcro a '+fz('F₂')+': brazo '+di('d₂'),'del fulcro a '+fz('F₁')+': brazo '+di('d₁')]}];
   return{id:'b5-partes',sub:'4.2.1',ep:'4.2.1',parte:1,kick:K421,titulo:'Las partes de una palanca',min:5,solo:1,ej:L,ejHasta:0,
   g:['Con «Paso ▶» (flecha ↓) se rotula la barra. Antes de cada paso, que digan cómo lo llamarían.',
      'Insiste: los brazos se miden desde el fulcro, nunca desde la carga.',
      'La regla del equilibrio, que es lo que han visto con las cajas.',
      'Al cuaderno: la barra rotulada y la regla. Se desprecia el peso de la barra.'],
   cuerpo:(r,st)=>{const e=ES(L,0,r,st);
     return dos(rotulada(e.n),col(1,L,r,st)+oc(r>=1,'<p class="box">Los brazos se miden <b>desde el fulcro</b>.</p>')+
       oc(r>=2,'<p class="box" style="font-size:1.6rem">'+fz('F₁')+' × '+di('d₁')+' = '+fz('F₂')+' × '+di('d₂')+'</p>'))},
   rev:['',''],cmin:3,
   cuad:C('4.2.1 La palanca',[
       ['Palanca',['barra que gira en un apoyo: el <b>fulcro</b>']],
       ['Brazo',['distancia desde el <b>fulcro</b> hasta la fuerza']],
       ['Equilibrio',[fz('F₁')+' × '+di('d₁')+' = '+fz('F₂')+' × '+di('d₂')]]],
     rotulada(5,34)),
   nota:'Verificado: sin cuentas. Fácil equivocarse: medir el brazo desde la carga o desde el extremo de la barra.'}})()
 ]});
})();
