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
const fila=(a,b)=>H.dos('center')(a,b);
const caja=h=>'<p class="box">'+nb(h)+'</p>';
const rejilla=(html,min)=>html.replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,'+min+'),1fr))"');

/* ---- figuras locales: antes, apretando y después (figuras.js no las tiene) ---- */
const rc=(x,y,w,h,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>';
const zig=(cx,y0,y1)=>{let s='',px=cx-18,py=y0;const n=6;s+=H.lin(cx-18,y0,cx+18,y0,INK,2.5);
  for(let i=1;i<=n;i++){const qx=cx+(i%2?18:-18),qy=y0+i*(y1-y0)/n;s+=H.lin(px,py,qx,qy,INK,2.5);px=qx;py=qy}return s+H.lin(cx-18,y1,cx+18,y1,INK,2.5)};
const punta=(x,y)=>H.lin(x,y-26,x,y,FZ,4)+H.lin(x,y,x-7,y-9,FZ,4)+H.lin(x,y,x+7,y-9,FZ,4);
/* cada cuerpo: [forma antes, forma apretado, forma después, altura del borde superior apretado] */
const BASE=120;
const bola=(cx,r)=>'<circle cx="'+cx+'" cy="'+(BASE-r)+'" r="'+r+'" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>';
const CUERPOS={
  plastilina:{nom:'Plastilina',f:[c=>bola(c,28),c=>rc(c-38,BASE-24,76,24,12),c=>rc(c-38,BASE-24,76,24,12)],top:BASE-24},
  muelle:{nom:'Muelle',f:[c=>zig(c,BASE-66,BASE),c=>zig(c,BASE-34,BASE),c=>zig(c,BASE-66,BASE)],top:BASE-34},
  canica:{nom:'Canica',f:[c=>bola(c,20),c=>bola(c,20),c=>bola(c,20)],top:BASE-40}};
const momentos=(k,todo)=>{const o=CUERPOS[k];let s=H.lin(8,BASE+2,352,BASE+2,INK,3);
  ['antes','apretando','después'].forEach((m,i)=>{if(i&&!todo)return;const cx=60+i*120;s+=o.f[i](cx)+(i===1?punta(cx,o.top-6):'')+T(cx,BASE+26,m,{s:18})});
  return H.svgF(360,154,s,o.nom+(todo?': antes, apretando y después de soltar':': antes de apretar'),24)};
const tresCuerpos=todo=>'<div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">'+
  Object.keys(CUERPOS).map(k=>'<div style="flex:1 1 280px;max-width:30rem;text-align:center"><p class="preg" style="margin:0">'+CUERPOS[k].nom+'</p>'+momentos(k,todo)+'</div>').join('')+'</div>';

/* 1. PORTADA */
P.push({id:'b2-portada',sub:'1.4',ep:'-',parte:1,kick:'Bloque 2',titulo:'Las fuerzas deforman',min:1,solo:1,
  g:['Presenta el bloque: una fuerza puede cambiar la forma de un cuerpo. Deberes en pantalla.'],
  cuerpo:()=>U4.indice('b2',[['1.4.1','1.4.1 Rígido, elástico y plástico'],['1.4.2','1.4.2 La ley de Hooke']])+
    caja('<b>Deberes del libro:</b> p. 171, actividad 7. P. 178, actividad 25.'),
  nota:'Verificado: sin cuentas. Para clase: actividades 4, 6 y 22 del libro.'});

/* 2. APERTURA */
P.push({id:'b2-abre',sub:'1.4.1',ep:'1.4.1',parte:1,kick:K1,titulo:'Aprieta y suelta',min:3,solo:1,
  g:['Pregunta antes de destapar: ¿qué queda de cada uno cuando apartas la mano?','Las tres historias, de antes a después. Deja que describan el dibujo.','Lo que separa un caso de otro no es cuánto se deforma, sino qué pasa al soltar.'],
  cuerpo:r=>'<p class="preg">Aprietas estas tres cosas y las sueltas. ¿Qué queda?</p>'+tresCuerpos(r>=1)+
    oc(r>=2,caja('Lo que decide es qué pasa <b>al soltar</b>.')),
  rev:['',''],
  nota:'Verificado: sin cuentas. Dónde es fácil equivocarse: la canica sí se deforma muy poco, pero no se aprecia.'});

/* 3. TIPOS + copia */
(()=>{const L=[
  {q:'Un ladrillo',pasos:['¿Se nota que cambia de forma? <b>No</b>','Al soltar: <b>sigue igual</b>, no ha cambiado'],fin:'rígido'},
  {q:'Una goma del pelo',pasos:['¿Se nota que cambia de forma? <b>Sí</b>','Al soltar: <b>vuelve</b> a su forma'],fin:'elástico'},
  {q:'Arcilla húmeda',pasos:['¿Se nota que cambia de forma? <b>Sí</b>','Al soltar: <b>no vuelve</b>'],fin:'plástico'}];
const antesDespues=(cx,y,a,d,n)=>T(8,y-8,n,{a:'start',b:1,s:17})+a(cx,y)+H.lin(cx+52,y-12,cx+92,y-12,INK,2)+H.lin(cx+92,y-12,cx+83,y-18,INK,2)+H.lin(cx+92,y-12,cx+83,y-6,INK,2)+d(cx+140,y);
const rig=(c,y)=>rc(c-32,y-28,64,28,2),goma=(c,y)=>rc(c-22,y-28,44,28,14),estirada=(c,y)=>rc(c-22,y-28,44,28,14),
  arc0=(c,y)=>'<circle cx="'+c+'" cy="'+(y-16)+'" r="16" stroke="'+INK+'" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>',arc1=(c,y)=>rc(c-30,y-14,60,14,7);
const dib=H.svgF(320,166,antesDespues(130,50,rig,rig,'rígido')+antesDespues(130,104,goma,estirada,'elástico')+antesDespues(130,158,arc0,arc1,'plástico'),
  'Antes y después de apretar y soltar: el rígido y el elástico quedan igual; el plástico queda aplastado',48);
P.push({id:'b2-tipos',sub:'1.4.1',ep:'1.4.1',parte:1,kick:K1,titulo:'Tres comportamientos',min:5,solo:1,ej:L,ejHasta:0,
  g:['Con «Paso ▶»: primero si se nota el cambio; después, qué pasa al soltar.','Cuidado con la palabra «plástico»: aquí describe un comportamiento, no un material.','Al cuaderno: los tres nombres y el dibujo de antes y después. El elástico queda como estaba porque ha vuelto.'],
  cuerpo:(r,st)=>tarjetas(L,r,st)+oc(r>=1,caja('Un chicle se estira mucho y es <b>plástico</b>. Una botella de plástico no es «plástica» por llamarse así.')),
  rev:[''],cmin:2,
  cuad:C('1.4.1 Rígido, elástico y plástico',[
    ['Rígido',['no se aprecia que cambie de forma']],
    ['Elástico',['se deforma y <b>vuelve</b> al soltar']],
    ['Plástico',['se deforma y <b>no vuelve</b>']]],dib),
  nota:'Verificado: sin cuentas. Dónde es fácil equivocarse: llamar «plástico» a un material. Actividad del libro para clase: 4.'});
})();

UDH.bloque({id:'b2',etq:'Bloque 2 — Las fuerzas deforman',etqCopia:'Al cuaderno',fecha:'Punto 1.4',titulo:'Las fuerzas deforman',
  resumen:'Cuerpos rígidos, elásticos y plásticos, y la ley de Hooke.',
  apartados:[['cuaderno','Cuaderno']],
  subs:{'1.4':'Las fuerzas deforman','1.4.1':'Rígido, elástico y plástico','1.4.2':'La ley de Hooke'},
  pantallas:P});
})();
