/* UD6 FyQ · Bloque 3 · El calor pasa, no se tiene (pp. 238-239).
   Figuras de UDH.F6. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,F6=UDH.F6,U=UDH.U6,{en,te,nb}=U;
const K4='4. Calor y equilibrio térmico',K41='4.1. El calor no se tiene',K42='4.2. Unidades de calor';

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

pantallas.push({id:'b3-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 3',titulo:'El calor pasa, no se tiene',min:1,solo:1,
 g:['Presenta el bloque y señala los deberes.'],
 cuerpo:()=>U.indice('b3',[['4',K4],['4',K41],['4',K42]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 238-239.</b><br>En clase: actividad 7 (a, b y c).<br>Deberes: actividades 31 y 32 (p. 244). En la 32, fíjate en las temperaturas, no en los colores.</p>',
 nota:'Verificado: sin cuentas.'});

pantallas.push(U.anim3d({sub:'4',ep:'4',parte:1,kick:K4},{id:'b3-equilibrio-3d',nombre:'equilibrio',titulo:'Animación: dos bloques que se juntan',min:4,
 g:['Votan: ¿qué marcará cada termómetro al final? Apunta las respuestas.',
  'Miren la zona de contacto: ahí chocan las rápidas con las lentas.',
  'Miren los dos termómetros a la vez: lo que baja uno lo sube el otro. La flecha es más fina.',
  'Los dos a 40 °C. ¿Se han parado las partículas? No: vibran igual en los dos bloques.',
  'Los tres momentos. 40 °C es la media solo porque los bloques son iguales.'],
 nota:'Sin contar lo que pasa al aire. No decir que los dos cuerpos acaban siempre con la misma energía térmica: lo que se iguala es la temperatura.'}));

pantallas.push({id:'b3-calor',sub:'4',ep:'4',parte:1,kick:K4,titulo:'La leche en el agua fría',min:4,solo:1,cmin:4,
 g:['Que contesten: ¿quién cede energía a quién?','La leche, que está a más temperatura, cede energía al agua.','Esa energía que pasa es el calor. Ningún cuerpo «tiene» calor. ¿Hasta cuándo pasará?','Se para cuando las dos marcan lo mismo: equilibrio térmico.','Al cuaderno: calor, equilibrio y el dibujo. Cuatro minutos.'],
 cuerpo:r=>'<p class="preg">Un vaso de leche, metido en agua del grifo. ¿Quién cede '+en('energía')+' a quién?</p>'+
  dos(F6.contacto({a:{n:'leche',T:70},b:{n:'agua del grifo',T:15},ver:r>=1?1:0})+H.clave(r>=3,'<b>El calor pasa; no se tiene</b>'),
   oc(r>=1,xl('La <b>leche</b> cede '+en('energía')+' al agua.'))+
   oc(r>=2,caja('<b>Calor</b>: '+en('energía')+' térmica que pasa de un cuerpo a otro que está a menor temperatura.')+xl('¿Hasta cuándo pasa?'))+
   oc(r>=3,xl('Hasta que las dos marcan lo mismo: <b>equilibrio térmico</b>.')),420),
 rev:['','',''],
 cuad:C(K4,[['Calor',['energía térmica que pasa de un cuerpo a otro que está a menor temperatura']],['Equilibrio térmico',['los dos cuerpos están a la misma temperatura y deja de pasar energía']]],
  ancho('15rem',F6.contacto({a:{n:'',T:50},b:{n:'',T:10},ver:1}))+ancho('15rem',F6.contacto({a:{n:'',T:30},b:{n:'',T:30},Tf:30}))),
 nota:'Verificado: sin cuentas; la temperatura final no se calcula. Fácil equivocarse: decir que en el equilibrio los dos tienen la misma energía térmica; solo se igualan las temperaturas.'});

{const F=[['«Cierra, que entra el frío»','La casa cede '+en('energía')+' al exterior.'],['«El hielo da frío al refresco»','El refresco cede '+en('energía')+' al hielo.'],['«Este café tiene mucho calor»','Está a temperatura <b>alta</b>.']];
pantallas.push({id:'b3-nofrio',sub:'4',ep:'4.1',parte:1,kick:K41,titulo:'Tres frases de la calle',min:4,solo:1,cmin:2,
 g:['Que las corrijan usando «cede».','Puede entrar aire a menos temperatura, pero no entra «frío».','La energía pasa del refresco al hielo.','Un cuerpo no tiene calor: tiene energía térmica.','Al cuaderno: dos frases y el dibujo de la ventana. Dos minutos.'],
 cuerpo:r=>'<p class="preg">Corrige estas tres frases.</p>'+F.map((f,k)=>'<div class="box" style="font-size:1.6rem;margin:.6rem 0;background:none;border:2px solid var(--line)"><b>'+f[0]+'</b><span'+(r>k?'':' style="visibility:hidden"')+'> → '+f[1]+'</span></div>').join(''),
 rev:['','',''],
 cuad:C(K41,[['El calor no se tiene',['un cuerpo no tiene calor: tiene energía térmica']],['El frío no pasa',['pasa energía desde lo más caliente']]],
  ancho('22rem',F6.casa({f:['ventana'],ver:1}))),
 nota:'Verificado: sin cuentas.'});}

bisagra({id:'b3-bisagra',sub:'4',ep:'4',kick:'4. ¿Seguimos?',titulo:'El flan en la cocina',
 preg:'Sacas un flan de la nevera, a '+te('5 °C')+', y lo dejas en la cocina, a '+te('22 °C')+'. ¿Qué ocurre?',
 ops:['El flan da frío a la cocina hasta quedarse sin él.','La cocina cede energía al flan hasta que los dos están a la misma temperatura, casi '+nb('22 °C')+'.','Los dos acaban a '+nb('13,5 °C')+', la media.','La cocina cede energía al flan y nunca para.'],ok:1,
 why:['El frío no pasa ni se tiene.','','La cocina es muchísimo más grande: apenas cambia.','Para al llegar al equilibrio.'],
 g:['Con los dedos.','La correcta es B. Si falla más de un tercio, repetid con los dos termómetros.','Pide que expliquen por qué no valen A, C y D.']});

pantallas.push({id:'b3-unidades',sub:'4',ep:'4.2',parte:1,kick:K42,titulo:'Un yogur: ¿dos cantidades?',min:3,solo:1,cmin:3,
 g:['Etiqueta inventada de un yogur. ¿Son dos cantidades distintas?','La misma, en dos unidades.','Una caloría sube 1 °C la temperatura de 1 g de agua.','En la calle, «caloría» suele querer decir kilocaloría.','Al cuaderno: las unidades y el vaso. Tres minutos.'],
 cuerpo:r=>'<p class="preg">La etiqueta de un yogur dice «'+en('100 kcal')+', '+en('418 kJ')+'». ¿Son dos cantidades distintas?</p>'+
  dos(r>=2?F6.caloria({ver:1}):'<div class="box" style="background:none;text-align:center;font-size:2rem;max-width:20rem;margin:0 auto"><b>Yogur</b><br>'+en('100 kcal')+'<br>'+en('418 kJ')+'</div>',
   oc(r>=1,xl('<b>No</b>: es la misma, en dos unidades, como 1 m y 100 cm.'))+
   oc(r>=2,caja('<b>Caloría</b>: '+en('energía')+' que sube '+nb('1 °C')+' la temperatura de '+nb('1 g')+' de agua.<br>'+nb('1 cal = 4,184 J')))+
   oc(r>=3,xl('En la calle, «caloría» suele querer decir <b>kilocaloría</b>.')),380),
 rev:['','',''],
 cuad:C(K42,[['Unidad',['se mide en julios (J)',nb('1 kJ = 1.000 J')]],['Caloría',['energía que sube '+nb('1 °C')+' la temperatura de '+nb('1 g')+' de agua',nb('1 cal = 4,184 J')+'; '+nb('1 kcal = 1.000 cal'),nb('1 kcal = 4,184 kJ')]]],
  ancho('18rem',F6.caloria({ver:1}))),
 nota:'Verificado: 100 · 4,184 = 418,4, que se redondea a 418 kJ. No se comentan dietas ni peso.'});

pantallas.push(U.ejPag({sub:'4',ep:'4.2',parte:1,kick:K42},{id:'b3-resuelto1',titulo:'De calorías a julios',nom:['Datos','Factor','Tachar unidades','Resultado'],min:4,
 q:'Pasa '+en('250 cal')+' a julios.',pasos:[nb('250 cal'),UDH.P6.fr('4,184 J','1 cal'),'250 '+'<span class="tch">cal</span>'+' · '+UDH.P6.fr('4,184 J','1 <span class="tch">cal</span>'),nb('1.046 J')],
 g:['La unidad que queremos quitar va abajo. ¿Saldrá más o menos que 250?'],nota:'Verificado: 250 · 4,184 = 1.046.'}));
pantallas.push(U.ejPag({sub:'4',ep:'4.2',parte:1,kick:K42},{id:'b3-resuelto2',titulo:'El batido, en kilojulios',nom:['Datos','Factor','Tachar unidades','Resultado'],min:2,
 q:'Un batido tiene '+en('125 kcal')+'. ¿Cuántos kJ son?',pasos:[nb('125 kcal'),UDH.P6.fr('4,184 kJ','1 kcal'),'125 '+'<span class="tch">kcal</span>'+' · '+UDH.P6.fr('4,184 kJ','1 <span class="tch">kcal</span>'),nb('523 kJ')],
 g:['El número es el mismo, 4,184, porque las dos llevan kilo.'],nota:'Verificado: 125 · 4,184 = 523.'}));

{const L=[{q:nb('100 g')+' de agua a '+nb('70 °C')+' con '+nb('100 g')+' a '+nb('30 °C'),pasos:['La misma cantidad: en medio','<b>'+nb('50 °C')+'</b>']},{q:nb('100 g')+' de agua a '+nb('70 °C')+' con '+nb('1 kg')+' a '+nb('30 °C'),pasos:['Hay mucha más a '+nb('30 °C'),'Cerca de <b>'+nb('34 °C')+'</b>']}];
prac({id:'b3-final',sub:'4',ep:'4',kick:'4. Piensa',titulo:'¿A qué temperatura acaban?',preg:'Mezclas agua con agua.',nota:'Verificado: (100 · 70 + 1.000 · 30) entre 1.100 = 33,6.',
 mas:r=>oc(r>=1,caja('Siempre entre las dos, y más cerca de la que tiene más cantidad, porque las dos son agua.',1.2))},L);}
prac({id:'b3-prac1',sub:'4',ep:'4.2',kick:'4.2. Practica',titulo:'De julios a calorías',preg:'Pasa '+nb('7.322 J')+' a calorías.',n:1,nota:'Verificado: 7.322 entre 4,184 = 1.750.'},
 [{q:nb('7.322 J'),pasos:['7.322 <span class="tch">J</span> · '+UDH.P6.fr('1 cal','4,184 <span class="tch">J</span>'),'<b>'+nb('1.750 cal')+'</b>']}]);
prac({id:'b3-prac2',sub:'4',ep:'4.2',kick:'4.2. Practica',titulo:'De kilojulios a kilocalorías',preg:'Pasa '+nb('2.615 kJ')+' a kilocalorías.',n:1,nota:'Verificado: 2.615 entre 4,184 = 625.'},
 [{q:nb('2.615 kJ'),pasos:['2.615 <span class="tch">kJ</span> · '+UDH.P6.fr('1 kcal','4,184 <span class="tch">kJ</span>'),'<b>'+nb('625 kcal')+'</b>']}]);
prac({id:'b3-prac3',sub:'4',ep:'4',kick:'4. Practica',titulo:'¿Quién cede?',preg:'Están en contacto. Di quién cede '+en('energía')+'.',n:3,nota:'Verificado: sin cuentas.'},
 [{q:'Cuchara a '+nb('20 °C')+' y helado a '+nb('−5 °C'),pasos:['La <b>cuchara</b>']},{q:'Mano a '+nb('33 °C')+' y barandilla a '+nb('12 °C'),pasos:['La <b>mano</b>']},{q:'Dos piedras a '+nb('18 °C'),pasos:['<b>Ninguna</b>: están en equilibrio']}]);
prac({id:'b3-reto',sub:'4',ep:'4.2',kick:'4.2. Reto',titulo:'Calentar agua',preg:'¿Cuántas calorías hacen falta para que '+nb('300 g')+' de agua pasen de '+te('15 °C')+' a '+te('35 °C')+'?',n:1,nota:'Verificado: 300 · 20 = 6.000.'},
 [{q:'Paso a paso',pasos:[nb('1 g')+' sube '+nb('1 °C')+' con '+nb('1 cal'),nb('300 g')+', '+nb('1 °C')+': '+nb('300 cal'),nb('20 °C')+': 300 · 20 = <b>'+nb('6.000 cal')+'</b>']}]);

UDH.bloque({id:'b3',etq:'Bloque 3 — El calor pasa, no se tiene',etqCopia:'Al cuaderno',fecha:'Punto 4',titulo:'El calor pasa, no se tiene',
 resumen:'Calor, equilibrio térmico y unidades.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4':'Calor y equilibrio'},
 pantallas});
})();
