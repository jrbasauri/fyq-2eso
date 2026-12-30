/* UD6 FyQ · Bloque 2 · Al calentarse, crece (p. 237) · ep 3, 3.1.
   Figuras de UDH.F6; las locales usan solo line, rect, circle, text y g. */
(function(){
'use strict';
const {C,A}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,F6=UDH.F6,U=UDH.U6,{te,nb}=U;
const K3='3. La dilatación térmica',K31='3.1. Cuánto se alarga una barra';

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

/* barra vista por dentro: 5 filas de 12. k = 0 fría, 1 caliente (un 8 % más separadas y el mismo radio); u anima la vibración y acaba quieta */
const figDentro=(k,u)=>{const sx=44*(1+.08*k),sy=30*(1+.08*k),x0=24,y0=40,a=u>0&&u<1?5*(1+k):0;let s='<rect x="'+(x0-16)+'" y="'+(y0-20)+'" width="'+(11*sx+32)+'" height="'+(4*sy+40)+'" rx="6" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  for(let f=0;f<5;f++)for(let c=0;c<12;c++){const i=f*12+c,x=x0+c*sx+a*Math.sin(u*40+i*1.7),y=y0+f*sy+a*Math.cos(u*37+i*2.3),d=(5+7*k)*(.7+((i*7)%5)/8),g=i*2.4;
    s+=ln((x+Math.cos(g)*10).toFixed(1),(y+Math.sin(g)*10).toFixed(1),(x+Math.cos(g)*(10+d)).toFixed(1),(y+Math.sin(g)*(10+d)).toFixed(1),null,2)+'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="8" fill="#8a929c"/>'}
  const fin=x0-16+11*44+32;
  if(k>0)s+=ln(fin,8,fin,196,null,1.5)+ln(fin,200,x0+11*sx+16,200,AZ,6)+tx(fin-60,206,'se alarga',20,AZ);
  return svg(580,214,s,k>0?'La barra caliente es más larga: las mismas 60 partículas, del mismo tamaño, más separadas y con más movimiento':'Barra vista por dentro: 5 filas de 12 partículas iguales','100%')};

const pantallas=[];

pantallas.push({id:'b2-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 2',titulo:'Al calentarse, crece',min:1,solo:1,
 g:['Presenta el bloque: por qué las cosas ocupan más al calentarse y cuánto se alarga una barra. Señala los deberes.'],
 cuerpo:()=>U.indice('b2',[['3',K3],['3',K31]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, p. 237.</b><br>En clase: actividad 6.<br>Deberes: actividades 26 y 27 (p. 244).</p>',
 nota:'Verificado: sin cuentas. Deberes: actividades 26 y 27 de la p. 244.'});

/* La pantalla b2-bola-v (vídeo de la bola y el aro) va aquí, si hay un vídeo comprobado. */

pantallas.push({id:'b2-tapa',sub:'3',ep:'3',parte:1,kick:K3,titulo:'La tapa atascada',min:2,solo:1,
 g:['Truco de cocina: que expliquen por qué funciona.',
  'El metal se dilata: la tapa se hace un poco más grande, y su hueco también.',
  'El vidrio también se dilata, pero menos y más despacio. No usar agua hirviendo sobre vidrio frío: se rompe.'],
 cuerpo:r=>'<p class="preg">Un tarro con la tapa de metal atascada. ¿Por qué ayuda ponerla bajo el grifo de agua caliente?</p>'+
  dos(svg(300,260,'<rect x="80" y="84" width="140" height="160" rx="18" fill="none" stroke="currentColor" stroke-width="3"/><rect x="72" y="52" width="156" height="36" rx="6" style="fill:var(--surface,#eaf2fb)" stroke="currentColor" stroke-width="3"/>'+[105,135,165,195].map(x=>ln(x,8,x,40)).join('')+tx(150,76,'tapa de metal',18)+tx(150,180,'vidrio',20),'Un tarro de vidrio con tapa de metal bajo el grifo','20rem'),
   oc(r>=1,xl('La tapa se hace <b>un poco más grande</b>, y su hueco también.'))+oc(r>=2,xl('El vidrio también, pero <b>menos</b> y más despacio.')),300),
 rev:['',''],nota:'Verificado: sin cuentas; el metal se dilata más que el vidrio.'});

pantallas.push({id:'b2-dilatacion',sub:'3',ep:'3',parte:1,kick:K3,titulo:'¿Qué cambia dentro?',min:5,solo:1,cmin:5,
 g:['Que voten: partículas más grandes, más partículas o más separadas.',
  'Vibran más y se separan: la barra se alarga. Contad las filas: siguen siendo 5 de 12.',
  'Mide una partícula antes y después: es igual. No crecen.',
  'Se dilatan más los gases que los líquidos, y los líquidos más que los sólidos.',
  'Al cuaderno: dilatación térmica y el dibujo. Cinco minutos.'],
 cuerpo:r=>'<p class="preg">Al calentar la barra, ¿qué cambia dentro?</p>'+
  dos('<div data-barra>'+figDentro(r>=1?1:0,1)+'</div>'+rep(r>=1),
  (r<1?'<p class="xl" style="margin:.2rem 0">¿Partículas más grandes, más partículas o más separadas?</p>':xl('Vibran más y están <b>más separadas</b>: la barra se alarga. El dibujo lo exagera.'))+
  oc(r>=2,xl('Una partícula antes y después: <span style="display:inline-block;width:1em;height:1em;border-radius:50%;background:#8a929c;vertical-align:middle"></span> = <span style="display:inline-block;width:1em;height:1em;border-radius:50%;background:#8a929c;vertical-align:middle"></span>. <b>No crecen.</b>'))+
  oc(r>=3,caja('Se dilatan más: <b>gases</b>, después <b>líquidos</b> y después <b>sólidos</b>.')+H.clave(1,'<b>Se separan; no crecen</b>')),640),
 rev:['','',''],
 anim:(el,r)=>{const g=el.querySelector('[data-barra]'),b=el.querySelector('[data-rep]'),o={dur:4000,de:0,a:1,cada:t=>{g.innerHTML=figDentro(Math.min(1,t*1.4),t)}};
  let parar=A.corre('b2-dilatacion',r,v=>v===1?o:null);
  if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o);if(ev.detail)b.blur()};
  return f=>{if(parar)parar(f)}},
 cuad:C(K3,[['Dilatación térmica',['aumento de volumen de un cuerpo cuando sube su temperatura','pasa en casi todos los cuerpos']],['Por dentro',['las partículas se mueven más y se separan; <b>no crecen</b>']],['Cuánto',['gases más que líquidos, y líquidos más que sólidos']]],
  ancho('19rem',F6.barra({L0:1,mat:'fría',part:1})+F6.barra({L0:1,mat:'caliente',part:1,ver:1}))),
 nota:'Verificado: sin cuentas; la separación del dibujo está exagerada. Excepción: el agua entre 0 y 4 °C encoge al calentarse.'});

pantallas.push({id:'b2-juntas',sub:'3',ep:'3',parte:1,kick:K3,titulo:'El mismo puente, dos días',min:2,solo:1,
 g:['Mirad solo el hueco. ¿Qué dibujo es de verano?',
  'El de la junta estrecha: el tablero se ha alargado.',
  'Sin junta, el tablero empujaría y se deformaría.'],
 cuerpo:r=>'<p class="preg">¿Qué dibujo es de verano?</p>'+
  '<div style="display:grid;gap:1.4rem;grid-template-columns:repeat('+(movil()?1:2)+',minmax(0,1fr))"><div><p class="xl" style="margin:0;text-align:center"><b>A</b></p>'+F6.junta({s:'invierno',ver:r>=1?1:0})+'</div><div><p class="xl" style="margin:0;text-align:center"><b>B</b></p>'+F6.junta({s:'verano',ver:r>=1?1:0})+'</div></div>'+
  oc(r>=1,xl('El <b>B</b>, la junta estrecha: el puente se ha alargado.'))+oc(r>=2,caja('Sin junta, el tablero empujaría y se <b>deformaría</b>.')),
 rev:['',''],nota:'Verificado: sin cuentas.'});

{const AL=[['acero','0,011'],['cobre','0,017'],['latón','0,019'],['aluminio','0,024'],['vidrio','0,009']];
const tabla=()=>'<table class="t" style="font-size:1.25rem"><tr><th>Material</th><th>α (mm por metro y °C)</th></tr>'+AL.map(x=>'<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>').join('')+'</table>';
const fila=(v,a,b)=>oc(v,xl(a+': se alarga <b>'+nb(b)+'</b>'));
pantallas.push({id:'b2-formula',sub:'3',ep:'3.1',parte:1,kick:K31,titulo:'Milímetros por metro y por grado',min:4,solo:1,cmin:5,
 g:['Acero: cada metro, por cada grado, se alarga 0,011 mm. Empezamos con un metro y un grado.',
  'Un metro y un grado: 0,011 mm.',
  'Diez metros: diez veces más.',
  'Y veinte grados: veinte veces más.',
  'La fórmula junta los tres. α da milímetros si la longitud va en metros.',
  'Al cuaderno: fórmula, qué es cada letra y el ejemplo. Cinco minutos.'],
 cuerpo:r=>'<p class="preg">Una barra de acero se calienta. ¿Cuánto se alarga?</p>'+
  dos(fila(r>=1,nb('1 m')+', sube '+nb('1 °C'),'0,011 mm')+fila(r>=2,nb('10 m')+', sube '+nb('1 °C'),'0,11 mm')+fila(r>=3,nb('10 m')+', sube '+nb('20 °C'),'2,2 mm')+
   oc(r>=4,caja('ΔL = α · L₀ · ΔT',2.4)),tabla(),420),
 rev:['','','',''],
 cuad:C(K31,[['Fórmula',['ΔL = α · L₀ · ΔT']],['Letras',['ΔL: lo que se alarga (mm)','L₀: longitud al principio (m)','ΔT: temperatura final menos inicial (°C)','α: milímetros que se alarga cada metro por cada grado']],['Ejemplo',['cobre, '+nb('10 m')+', sube '+nb('30 °C')+':','0,017 · 10 · 30 = '+nb('5,1 mm')]]],
  ancho('24rem',F6.barra({L0:10,mat:'cobre',ver:1}))),
 nota:'Verificado: 0,011 · 1 · 1 = 0,011; 0,011 · 10 · 1 = 0,11; 0,011 · 10 · 20 = 2,2; 0,017 · 10 · 30 = 5,1. Fácil equivocarse: aplicar la fórmula a líquidos.'});}

pantallas.push(U.ejPag({sub:'3',ep:'3.1',parte:1,kick:K31},{id:'b2-resuelto',titulo:'El raíl en verano',min:4,
 q:'Un raíl de acero mide '+nb('50 m')+' a '+te('5 °C')+'. ¿Cuánto se alarga si llega a '+te('35 °C')+'? (α = 0,011)',
 pasos:['L₀ = '+nb('50 m')+'; ΔT = 35 − 5 = '+nb('30 °C')+'; α = 0,011','ΔL = α · L₀ · ΔT','ΔL = 0,011 · 50 · 30',nb('16,5 mm')],
 fig:h=>F6.barra({L0:50,mat:'acero',dL:h?16.5:undefined,ver:h?1:0}),
 g:['Primero la diferencia de temperatura: 30 °C, no 35.'],nota:'Verificado: 35 − 5 = 30; 0,011 · 50 · 30 = 16,5.'}));

{const O=['Se han hecho más grandes.','Hay más que antes.','Vibran más y están un poco más separadas.','Se han derretido.'],
 W=['Las partículas no crecen.','No aparece materia nueva.','','La barra sigue siendo sólida.'];
pantallas.push({id:'b2-bisagra',sub:'3',ep:'3',parte:1,kick:'3. ¿Seguimos?',titulo:'La barra de hierro',min:3,solo:1,
 g:['Sin hablar, con los dedos: A, B, C o D.',
  'La correcta es C. Si falla más de un tercio, dibujad la barra antes y después.',
  'Pide que expliquen por qué no valen A, B y D.'],
 cuerpo:r=>'<p class="preg">Se calienta una barra de hierro y se alarga un poco. ¿Qué les ha pasado a sus partículas?</p>'+
  O.map((o,k)=>'<p class="xl" style="margin:.5rem 0'+(r>=1&&k===2?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+o+(r>=1&&k===2?' ✓':'')+
   (W[k]?'<span style="display:block;font-size:.8em;color:var(--no,#b91c1c)'+(r>=2?'':';visibility:hidden')+'">✗ '+W[k]+'</span>':'')+'</p>').join(''),
 rev:['',''],nota:'Verificado: sin cuentas. Formativa: no se registra.'});}

/* La pantalla b2-juego («La junta del puente», solo alumno) va aquí. */

pantallas.push(U.ejPag({sub:'3',ep:'3.1',parte:1,kick:'3.1. Practica',alu:1},{id:'b2-prac1',titulo:'El perfil de aluminio',min:3,
 q:'Un perfil de aluminio mide '+nb('25 m')+' a '+te('10 °C')+'. ¿Cuánto mide a '+te('30 °C')+'? (α = 0,024)',
 pasos:['L₀ = '+nb('25 m')+'; ΔT = 30 − 10 = '+nb('20 °C'),'ΔL = α · L₀ · ΔT; L = L₀ + ΔL','ΔL = 0,024 · 25 · 20 = '+nb('12 mm')+' = '+nb('0,012 m'),'L = 25 + 0,012 = '+nb('25,012 m')],
 g:['Cuidado: los milímetros se pasan a metros antes de sumar.'],nota:'Verificado: 0,024 · 25 · 20 = 12 mm; 25 + 0,012 = 25,012 m.'}));
pantallas.push(U.ejPag({sub:'3',ep:'3.1',parte:1,kick:'3.1. Practica',alu:1},{id:'b2-prac2',titulo:'El cable en invierno',min:3,
 q:'Un cable de cobre mide '+nb('200 m')+' a '+te('30 °C')+'. ¿Qué le pasa a '+te('−10 °C')+'? (α = 0,017)',
 pasos:['L₀ = '+nb('200 m')+'; ΔT = −10 − 30 = '+nb('−40 °C'),'ΔL = α · L₀ · ΔT','ΔL = 0,017 · 200 · (−40)',nb('−136 mm')+': se <b>acorta</b> '+nb('136 mm')],
 g:['ΔT negativo: el cable se acorta. Por eso se cuelgan algo flojos.'],nota:'Verificado: 0,017 · 200 · (−40) = −136.'}));

{const L=[{q:'Latón (α = 0,019)',pasos:['ΔL = 0,019 · 1 · 100','<b>'+nb('1,9 mm')+'</b>']},{q:'Acero (α = 0,011)',pasos:['ΔL = 0,011 · 1 · 100','<b>'+nb('1,1 mm')+'</b>']}];
pantallas.push({id:'b2-prac3',sub:'3',ep:'3.1',parte:1,alu:1,kick:'3.1. Practica',titulo:'Dos láminas soldadas',min:3,solo:1,ej:L,ejHasta:0,
 g:['Calcula las dos y piensa hacia dónde se dobla.','Hacia el acero.'],
 cuerpo:(r,st)=>'<p class="preg">Dos láminas de '+nb('1 m')+', de latón y de acero, soldadas. Suben '+nb('100 °C')+'. ¿Hacia qué lado se dobla?</p>'+
  tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?1:2)+',minmax(0,1fr))"')+
  oc(r>=1,caja('Hacia el <b>acero</b>, que se alarga menos. Así funcionan algunos termostatos, los aparatos que encienden y apagan la calefacción.',1.3)),
 rev:[''],nota:'Verificado: 0,019 · 1 · 100 = 1,9; 0,011 · 1 · 100 = 1,1.'});}

pantallas.push({id:'b2-hielo',sub:'3',ep:'3',parte:1,alu:1,kick:'3. Piensa',titulo:'La botella en el congelador',min:2,solo:1,
 g:['¿Qué pasará? No probarlo en casa.','Se rompe: el agua, al helarse, ocupa más.','Otra rareza del agua entre 0 y 4 °C.'],
 cuerpo:r=>'<p class="preg">Una botella de vidrio, llena de agua y cerrada, pasa la noche en el congelador. ¿Qué ocurre?</p>'+
  oc(r>=1,xl('<b>Se rompe</b>: el agua, al helarse, ocupa más. Por eso el hielo flota.'))+
  oc(r>=2,xl('Otra rareza: el agua líquida, al calentarse de 0 a '+nb('4 °C')+', <b>encoge</b>. Por eso los lagos empiezan a helarse por arriba.'))+
  caja('No lo pruebes en casa: el vidrio roto corta.',1.2),
 rev:['',''],nota:'Verificado: sin cuentas.'});

UDH.bloque({id:'b2',etq:'Bloque 2 — Al calentarse, crece',etqCopia:'Al cuaderno',fecha:'Punto 3',titulo:'Al calentarse, crece',
 resumen:'La dilatación térmica y cuánto se alarga una barra.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3':'La dilatación térmica'},
 pantallas});
})();
