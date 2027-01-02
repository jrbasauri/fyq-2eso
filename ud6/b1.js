/* UD6 FyQ · Bloque 1 · Qué mide un termómetro (pp. 234-236) · ep 1, 2, 2.1, 2.2.
   Figuras de UDH.F6; las locales usan solo line, rect, circle, text y g. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,F6=UDH.F6,U=UDH.U6,{en,te,nb}=U;
const K1='1. La energía térmica',K2='2. La temperatura',K21='2.1. Los termómetros',K22='2.2. Las escalas';

/* ---------- maquetación ---------- */
const oc=H.oc,movil=()=>innerWidth<=700;
const rej=(n,h,gap)=>'<div style="display:grid;gap:'+(gap||'1rem')+';grid-template-columns:repeat('+(movil()?1:n)+',minmax(0,1fr));align-items:start">'+h+'</div>';
const dos=(fig,txt,base)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 '+(base||460)+'px;min-width:0">'+fig+'</div><div style="flex:1 1 340px;min-width:0">'+txt+'</div></div>';
const caja=(h,t)=>'<p class="box" style="font-size:'+(t||1.5)+'rem">'+h+'</p>';
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%;margin:0 auto">'+h+'</div>';
const xl=h=>'<p class="xl" style="margin:.4rem 0">'+h+'</p>';

/* ---------- dibujo ---------- */
const svg=(w,h,s,lab,max)=>H.svgF(w,h,s,lab,60).replace(/max-width:\d+px/,'max-width:'+(max||'100%'));
const ln=(x1,y1,x2,y2,w,ex)=>H.lin(x1,y1,x2,y2,'currentColor',w||2.5,' stroke-linecap="round"'+(ex||''));
const tx=(x,y,t,s,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||20)+'" font-weight="700" text-anchor="middle" fill="'+(c||'currentColor')+'">'+t+'</text>';
const TM='#A8327A';

const pantallas=[];

pantallas.push({id:'b1-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 1',titulo:'Qué mide un termómetro',min:1,solo:1,
 g:['Presenta el bloque: de qué está hecha la materia, qué mide un termómetro y en qué escalas. Señala los deberes.'],
 cuerpo:()=>U.indice('b1',[['1',K1],['2',K2],['2',K21],['2',K22]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 234-236.</b><br>En clase: actividad 1 (a, c y e).<br>Deberes: actividades 20 y 22 (p. 244).</p>',
 nota:'Verificado: sin cuentas. Deberes: actividades 20 y 22 de la p. 244.'});

pantallas.push({id:'b1-tinta',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿En cuál se reparte antes?',min:3,solo:1,
 g:['Que voten a mano alzada antes de pulsar: el frío, el caliente o igual. Fíjate en que no vas a remover.',
  'En el agua a más temperatura se reparte mucho antes.',
  'Nadie ha removido: algo se mueve en el agua, aunque no lo veamos.'],
 cuerpo:r=>'<p class="preg">Una gota de colorante en cada vaso. Nadie remueve. ¿En cuál se reparte antes?</p>'+
  dos('<div>'+U.tinta(r>=1)+'</div>'+U.rep(r>=1),oc(r>=1,xl('En el de '+te('60 °C')+', mucho antes.'))+oc(r>=2,caja('<b>Algo se mueve en el agua</b>, aunque no lo veamos.')),620),
 rev:['',''],
 anim:(el,r)=>U.anima(el,'b1-tinta',r===1?1:0,6000,U.cuadroTinta),
 nota:'Verificado: sin cuentas. El colorante se reparte antes en agua caliente porque sus partículas se mueven más deprisa. Fácil equivocarse: decir que «el calor empuja la tinta».'});

pantallas.push(U.anim3d({sub:'1',ep:'1',parte:1,kick:K1},{id:'b1-particulas-3d',nombre:'particulas',titulo:'Animación: nunca se paran',min:4,
 g:['Pregunta antes de seguir: si calentamos el agua, ¿qué cambiará dentro? Que lo digan con sus palabras.',
  'Que sigan a la marcada con el dedo: se desliza entre las demás y cambia de sitio.',
  'Las mismas partículas a 75 °C. Ni más, ni mayores: más deprisa.',
  'El acero, también a 5 °C. Comparen las dos marcadas: una cambia de sitio y la otra vibra en el suyo.',
  'Los dos recuadros: 72 partículas en cada uno. ¿Qué es lo único que cambia?'],
 nota:'La rapidez está exagerada y se avisa en pantalla. Con «Parar» se quedan quietas para mirarlas; al calentar, la rapidez media real sube solo cerca de un 12 %: no hace falta decirlo.'}));

pantallas.push({id:'b1-termica',sub:'1',ep:'1',parte:1,kick:K1,titulo:'Un vaso y una jarra',min:5,solo:1,cmin:4,
 g:['Los dos con agua y el termómetro marca lo mismo. La jarra tiene seis veces más agua.',
  'Igual de deprisa: están a la misma temperatura. Si dudan, pregunta qué marcaría el termómetro en cada uno.',
  'La jarra suma seis veces más: tiene seis veces más partículas moviéndose igual.',
  'Esa suma se llama energía térmica.',
  'Al cuaderno: partículas, energía térmica y el dibujo. Cuatro minutos.'],
 cuerpo:r=>'<p class="preg">Agua a '+te('30 °C')+'. La jarra tiene seis veces más. ¿En cuál se mueven más deprisa las partículas?</p>'+
  dos(F6.part({cajas:[{n:8,v:2,t:30,r:'vaso'},{n:48,v:2,t:30,r:'jarra'}],est:'l'})+H.clave(r>=3,'<b>Misma temperatura, más partículas</b>'),
   oc(r>=1,xl('<b>Igual</b>: están a la misma temperatura.')+xl('¿Cuál suma más '+en('energía')+' entre todas sus partículas?'))+
   oc(r>=2,xl('<b>La jarra</b>, seis veces más.'))+
   oc(r>=3,caja('<b>Energía térmica</b>: la de todas las partículas de un cuerpo.')),520),
 rev:['','',''],
 cuad:C(K1,[['Materia',['está hecha de <b>partículas</b> que no paran de moverse']],['Energía térmica',['la energía de todas las partículas de un cuerpo por su movimiento','depende de la temperatura y de la cantidad de materia']]],
  ancho('24rem',F6.part({cajas:[{n:3,v:2,r:'vaso'},{n:9,v:2,r:'jarra'}],est:'l',cuad:1}))),
 nota:'Verificado: misma sustancia a la misma temperatura, seis veces más agua, seis veces más energía térmica. Fácil equivocarse: llamarla energía «media» (así está en el libro); es la de todas las partículas.'});

{const tarjeta=(t,temp,d)=>'<div class="box" style="margin:0;text-align:center;font-size:1.6rem;background:none;border:2px solid var(--line)"><b>'+t+'</b><br><span style="font-size:2.4rem">'+te(temp)+'</span><br>'+d+'</div>';
pantallas.push({id:'b1-temperatura',sub:'2',ep:'2',parte:1,kick:K2,titulo:'La taza y la piscina',min:3,solo:1,cmin:3,
 g:['Dos preguntas distintas: cómo de deprisa y cuánto en total. Deja que respondan antes de cada pulsación.',
  'En la taza, de media, van más deprisa: está a más temperatura.',
  'La piscina tiene más energía térmica: muchísimas más partículas.',
  'Al cuaderno: temperatura y el dibujo. Tres minutos.'],
 cuerpo:r=>'<p class="preg">¿Dónde son más rápidas las partículas, de media?</p>'+
  rej(2,tarjeta('Taza de infusión','65 °C','pocas partículas')+tarjeta('Piscina','27 °C','muchísimas partículas'))+
  oc(r>=1,xl('En la <b>taza</b>: está a más temperatura.')+xl('¿Cuál tiene más '+en('energía')+' térmica?'))+
  oc(r>=2,xl('La <b>piscina</b>: tiene muchísimas más partículas.')+caja('<b>Temperatura</b>: mide la energía <b>media</b> del movimiento de las partículas.')),
 rev:['',''],
 cuad:C(K2,[['Temperatura',['mide la energía <b>media</b> del movimiento de las partículas','más temperatura, partículas más rápidas']],['Ojo',['a la misma temperatura, dos cuerpos pueden tener distinta energía térmica']]],
  ancho('24rem',F6.part({cajas:[{n:5,v:1,r:'fría'},{n:5,v:3.5,r:'caliente'}],est:'l',cuad:1}))),
 nota:'Verificado: sin cuentas. Fácil equivocarse: responder que la taza «tiene más de todo».'});}

{const col=(f,t,v,d)=>'<div style="text-align:center"><div style="'+(movil()?'':'height:14.5rem;')+'display:flex;align-items:center;justify-content:center">'+ancho(t==='De líquido'?'19rem':'25rem',f)+'</div>'+xl('<b>'+t+'</b>')+oc(v,xl(d))+'</div>';
{const O=['A '+nb('40 °C')+' y con la mitad de energía térmica.','A '+nb('80 °C')+' y con la misma energía térmica que había en la olla.','A '+nb('80 °C')+' y con la mitad de energía térmica.','A '+nb('40 °C')+' y con la misma energía térmica.'],
 W=['Repartir el agua no la enfría.','La mitad del agua tiene la mitad de partículas.','','Ni se enfría ni se lleva toda la energía.'];
pantallas.push({id:'b1-bisagra',sub:'1',ep:'1',parte:1,kick:'1. ¿Seguimos?',titulo:'La mitad de la olla',min:3,solo:1,
 g:['Todos a la vez, con los dedos: A, B, C o D. No corrijas todavía.',
  'La correcta es C. Si falla más de un tercio, repetid con dos recipientes de partículas con la misma estela.',
  'Cada opción delata una idea: pide que expliquen por qué no valen A, B y D.'],
 cuerpo:r=>'<p class="preg">Una olla tiene agua a '+te('80 °C')+'. Echas la mitad en un cazo. ¿Cómo está el agua del cazo nada más echarla?</p>'+
  O.map((o,k)=>'<p class="xl" style="margin:.5rem 0'+(r>=1&&k===2?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+o+(r>=1&&k===2?' ✓':'')+
   (W[k]?'<span style="display:block;font-size:.8em;color:var(--no,#b91c1c)'+(r>=2?'':';visibility:hidden')+'">✗ '+W[k]+'</span>':'')+'</p>').join(''),
 rev:['',''],
 nota:'Verificado: sin cuentas. Formativa: no se registra.'});}

pantallas.push({id:'b1-termometros',sub:'2',ep:'2.1',parte:1,kick:K21,titulo:'¿En qué se fija cada uno?',min:3,solo:1,cmin:4,
 g:['Ninguno ve las partículas. Que propongan en qué se fija cada uno.',
  'El de líquido: el líquido ocupa más y sube por el tubo.',
  'El digital: su sensor deja pasar mejor o peor la corriente.',
  'El de infrarrojos recibe una luz que no vemos y que sale de todos los cuerpos. Mide la superficie, sin tocarla. El punto rojo solo apunta.',
  'Al cuaderno: los tres y sus dibujos. Cuatro minutos.'],
 cuerpo:r=>'<p class="preg">Ninguno ve las partículas. ¿En qué se fija cada uno?</p>'+
  rej(3,col(F6.termo({t:'liquido',c:25}),'De líquido',r>=1,'El líquido ocupa más y <b>sube</b>.')+col(F6.termo({t:'digital',c:25}),'Digital',r>=2,'La <b>corriente</b> pasa mejor o peor.')+col(F6.termo({t:'infra',c:25}),'De infrarrojos',r>=3,'Recibe una <b>luz que no vemos</b>, sin tocar.')),
 rev:['','',''],
 cuad:C(K21,[['De líquido',['al calentarse, el líquido ocupa más y sube por el tubo']],['Digital',['su sensor deja pasar mejor o peor la corriente']],['De infrarrojos',['recibe, sin tocar, una luz que no vemos']]],
  '<div style="display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center">'+['liquido','digital','infra'].map(t=>'<div style="width:10rem">'+F6.termo({t,cuad:1})+'</div>').join('')+'</div>'),
 nota:'Verificado: sin cuentas. El punto rojo del termómetro de infrarrojos solo sirve para apuntar, y nunca a los ojos.'});}

{const M=[{c:-196,n:'nitrógeno líquido'},{c:0,n:'agua que se congela'},{c:37,n:'cuerpo humano'},{c:100,n:'agua que hierve'}];
pantallas.push({id:'b1-escalas',sub:'2',ep:'2.2',parte:1,kick:K22,titulo:'¿Hay un tope por abajo?',min:4,solo:1,cmin:3,
 g:['Por arriba no se conoce tope. ¿Y por abajo? Que apuesten.',
  'El tope está en −273 °C: las partículas ya no pueden moverse menos.',
  'La escala Kelvin empieza a contar justo ahí. El tamaño del grado es el mismo; cambia el cero.',
  'De °C a kelvin se suma 273; de kelvin a °C se resta. Kelvin se dice sin «grados».',
  'Al cuaderno: las dos fórmulas, el cero absoluto y la recta. Tres minutos.'],
 cuerpo:r=>'<p class="preg">Por arriba no se conoce tope. ¿Y por abajo?</p>'+
  dos(F6.escala({marcas:M,pide:'tope',ver:r>=1?1:0,sinK:r<2}),
   oc(r>=1,xl('El tope: '+te('−273 °C')+'. Las partículas ya no pueden moverse menos.'))+
   oc(r>=2,xl('La escala <b>Kelvin</b> empieza en ese punto: '+te('0 K')+'.'))+
   oc(r>=3,caja('T (K) = t (°C) + 273<br>t (°C) = T (K) − 273',1.8)),420),
 rev:['','',''],
 cuad:C(K22,[['De °C a kelvin',['T (K) = t (°C) + 273']],['De kelvin a °C',['t (°C) = T (K) − 273']],['Cero absoluto',['0 K = −273 °C','no hay temperaturas más bajas']],['Ejemplo',[nb('20 °C = 293 K')]]],
  ancho('20rem',F6.escala({marcas:[{c:-273,n:''},{c:0,n:''},{c:100,n:''}],ver:1}))),
 nota:'Verificado: 20 + 273 = 293. Fácil equivocarse: escribir «°K» o decir que a −273 °C no hay partículas.'});}

pantallas.push(U.ejPag({sub:'2',ep:'2.2',parte:1,kick:K22},{id:'b1-kelvin',titulo:'El congelador, en kelvin',min:3,
 q:'Un congelador está a '+te('−18 °C')+'. ¿Cuántos kelvin son?',
 pasos:['t = '+nb('−18 °C'),'T = t + 273','T = −18 + 273',nb('255 K')],
 g:['Primero, ¿saldrá mayor o menor que 273? Menor: está bajo cero.'],nota:'Verificado: −18 + 273 = 255.'}));

pantallas.push({id:'b1-imposible',sub:'2',ep:'2.2',parte:1,kick:K22,titulo:'El rayo congelante',min:2,solo:1,
 g:['Que lo decidan pasándolo a kelvin.','Sale negativo: −17 K.','No puede existir: nada baja de 0 K, ni en el espacio.'],
 cuerpo:r=>'<p class="preg">En un videojuego hay un rayo congelante a '+te('−290 °C')+'. ¿Podría existir de verdad?</p>'+
  oc(r>=1,'<p class="xl" style="font-size:'+(movil()?1.6:2.2)+'rem">−290 + 273 = '+te('−17 K')+'</p>')+
  oc(r>=2,caja('<b>No</b>: ninguna temperatura baja de '+nb('0 K')+'.')),
 rev:['',''],
 nota:'Verificado: −290 + 273 = −17.'});

const prac=(o,L)=>pantallas.push({id:o.id,sub:o.sub,ep:o.ep,parte:1,alu:1,kick:o.kick,titulo:o.titulo,min:o.min||3,solo:1,ej:L,ejHasta:0,
  g:['Primero decide en el cuaderno y comprueba con «Paso ▶».','Resuelto.'],
  cuerpo:(r,st)=>'<p class="preg">'+o.preg+'</p>'+tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?1:Math.min(2,L.length))+',minmax(0,1fr))"')+(o.mas?o.mas(r):''),
  rev:[''],nota:o.nota});
prac({id:'b1-prac1',sub:'2',ep:'2.2',kick:'2.2. Practica',titulo:'Pasa a kelvin',preg:'¿Cuántos kelvin son?',nota:'Verificado: 45 + 273 = 318 y −60 + 273 = 213.'},
 [{q:nb('45 °C'),pasos:['T = 45 + 273','<b>'+nb('318 K')+'</b>']},{q:nb('−60 °C'),pasos:['T = −60 + 273','<b>'+nb('213 K')+'</b>']}]);
prac({id:'b1-prac2',sub:'2',ep:'2.2',kick:'2.2. Practica',titulo:'Pasa a grados Celsius',preg:'¿Cuántos grados Celsius son?',nota:'Verificado: 673 − 273 = 400 y 77 − 273 = −196.'},
 [{q:nb('673 K'),pasos:['t = 673 − 273','<b>'+nb('400 °C')+'</b>']},{q:nb('77 K'),pasos:['t = 77 − 273','<b>'+nb('−196 °C')+'</b>, la del nitrógeno líquido']}]);
prac({id:'b1-prac3',sub:'2',ep:'2.2',kick:'2.2. Practica',titulo:'Encuentra el error',preg:'«'+nb('150 K')+' = 150 + 273 = '+nb('423 °C')+'»',nota:'Verificado: 150 − 273 = −123.'},
 [{q:'¿Qué está mal?',pasos:['De kelvin a °C se <b>resta</b>','t = 150 − 273 = <b>'+nb('−123 °C')+'</b>']}]);
prac({id:'b1-prac4',sub:'1',ep:'1',kick:'1. Practica',titulo:'De menos a más',preg:'Ordena de menos a más '+en('energía')+' térmica.',nota:'Verificado: sin cuentas. La bañera tiene cientos de veces más agua que el vaso.'},
 [{q:'Un vaso de agua a '+nb('20 °C')+', una bañera a '+nb('20 °C')+' y el mismo vaso a '+nb('60 °C'),pasos:['Menos: el vaso a '+nb('20 °C'),'Después: el vaso a '+nb('60 °C'),'Más: la <b>bañera</b>','¿Por qué gana? Tiene cientos de veces más agua']}]);

/* dos termómetros con el mismo depósito y tubo fino o ancho */
const figFino=v=>{let s='';[[110,10,'tubo fino',170],[310,30,'tubo ancho',70]].forEach(([cx,w,n,h])=>{
  s+='<rect x="'+(cx-w/2)+'" y="20" width="'+w+'" height="200" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="'+cx+'" cy="238" r="26" fill="currentColor"/>'+ln(cx-44,190,cx+44,190,1.5,' stroke-dasharray="5 4"')+
   '<rect x="'+(cx-w/2)+'" y="'+(v?190-h:190)+'" width="'+w+'" height="'+(v?h+28:28)+'" fill="currentColor"/>'+tx(cx,292,n,22)});
  return svg(420,300,s,v?'El líquido sube más en el termómetro de tubo fino':'Dos termómetros con el mismo depósito, uno de tubo fino y otro de tubo ancho','24rem')};
pantallas.push({id:'b1-fino',sub:'2',ep:'2.1',parte:1,alu:1,kick:'2.1. Piensa',titulo:'Tubo fino, tubo ancho',min:2,solo:1,
 g:['Los dos suben los mismos grados. ¿En cuál sube más el líquido?','En el fino.'],
 cuerpo:r=>'<p class="preg">Mismo depósito, mismo alcohol y la misma subida de temperatura. ¿En cuál sube más el líquido?</p>'+
  dos(figFino(r>=1),oc(r>=1,caja('En el <b>fino</b>: el mismo aumento de volumen ocupa más altura.')),380),
 rev:[''],nota:'Verificado: sin cuentas; mismo aumento de volumen en menos sección, más altura.'});

UDH.bloque({id:'b1',etq:'Bloque 1 — Qué mide un termómetro',etqCopia:'Al cuaderno',fecha:'Puntos 1 y 2',titulo:'Qué mide un termómetro',
 resumen:'Partículas y energía térmica, temperatura, termómetros y escalas.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'La energía térmica','2':'La temperatura'},
 pantallas});
})();
