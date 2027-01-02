/* UD5 FyQ · Bloque 4 · Fuentes y consumo responsable (pp. 222-227) · ep 3, 3.1, 3.2, 4, 4.1 · 1 sesión.
   Figuras locales: solo line, rect, circle, text y g. */
(function(){
'use strict';
const {C,A}=window.UDH,{tarjetas}=UDH.L,H=UDH.H,U=UDH.U5,{en}=U;
const K3='3. Fuentes de energía',K31='3.1. Centrales',K32='3.2. Renovables',K4='4. Impactos',K41='4.1. Consumo responsable';
const EN='#8a6b00';

/* ---------- maquetación ---------- */
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const si=(v,h)=>'<span'+(v?'':' style="visibility:hidden"')+'>'+h+'</span>';
const movil=()=>innerWidth<=700;
const rej=(n,h,gap)=>'<div style="display:grid;gap:'+(gap||'1rem')+';grid-template-columns:repeat('+(movil()?1:n)+',minmax(0,1fr));align-items:start">'+h+'</div>';
const caja=(h,t)=>'<p class="box" style="font-size:'+(t||1.5)+'rem">'+h+'</p>';
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%;margin:0 auto">'+h+'</div>';
const res=(ok,t)=>'<b style="color:var('+(ok?'--ok,#15803d':'--no,#b91c1c')+')">'+(ok?'✓ ':'✗ ')+t+'</b>';
const marco=(h,ex)=>'<div style="border:2px solid var(--line,#ccc);border-radius:.7rem;padding:.4rem .9rem;'+(ex||'')+'">'+h+'</div>';

/* ---------- dibujo ---------- */
const svg=(w,h,s,lab,max)=>H.svgF(w,h,s,lab,60).replace(/max-width:\d+px/,'max-width:'+(max||'100%'));
const ln=(x1,y1,x2,y2,c,w,ex)=>H.lin(x1,y1,x2,y2,c||'currentColor',w||2.5,' stroke-linecap="round"'+(ex||''));
const rc=(x,y,w,h,ex,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?8:rx)+'" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"'+(ex||'')+'/>';
const ci=(x,y,r,ex)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="2.5"'+(ex||'')+'/>';
const tx=(x,y,t,s,c,a)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||20)+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'">'+t+'</text>';
const r1d=v=>Math.round(v*10)/10;
const fl=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=8+(w||3);
  return ln(x1,y1,x2,y2,c,w||3)+[.5,-.5].map(s=>ln(x2,y2,r1d(x2-h*Math.cos(a+s)),r1d(y2-h*Math.sin(a+s)),c,w||3)).join('')};

/* árbol de dos ramas (copia 3) */
const figArbol=()=>svg(440,150,rc(160,8,120,42)+tx(220,36,'fuente')+fl(190,52,120,96)+fl(250,52,320,96)+
  rc(30,100,180,42)+tx(120,128,'no renovable')+rc(230,100,180,42)+tx(320,128,'renovable'),'Árbol: las fuentes de energía se dividen en no renovables y renovables');

/* centrales en columnas alineadas. u: de 0 a 1, las turbinas dan dos vueltas. r: pasos revelados. */
const CX=[8,190,372,564],CW=[140,140,150,148],CH=62;
/* una fila: fuente, lo que empuja, turbina y generador. g0: giro de la turbina */
const filaCen=(f,y,g0)=>{const X=CX,W=CW,H0=CH,cy=y+H0/2,hx=X[2]+28;
  return rc(X[0],y,W[0],H0)+tx(X[0]+W[0]/2,cy+9,f[0],27)+fl(X[0]+W[0]+6,cy,X[1]-6,cy)+rc(X[1],y,W[1],H0)+tx(X[1]+W[1]/2,cy+9,f[1],27)+
    fl(X[1]+W[1]+6,cy,X[2]-6,cy)+rc(X[2],y,W[2],H0)+ci(hx,cy,22)+[0,1,2].map(k=>{const a=g0+k*Math.PI*2/3;return ln(hx,cy,r1d(hx+19*Math.cos(a)),r1d(cy+19*Math.sin(a)),null,6)}).join('')+
    tx(X[2]+101,cy+9,'turbina',27)+fl(X[2]+W[2]+6,cy,X[3]-6,cy)+rc(X[3],y,W[3],H0)+tx(X[3]+W[3]/2,cy+9,'generador',27)};
/* las filas del gas y del embalse con la forma de energía debajo de cada caja; las del embalse, por decir */
const figFormas=()=>{const F=(L,y)=>L.map((t,k)=>tx(CX[k]+CW[k]/2,y+CH+32,t,t==='?'?32:28,EN)).join('');
  return ancho('88vh',svg(720,250,filaCen(['gas','vapor'],12,-Math.PI/2)+F(['química','térmica','cinética','eléctrica'],12)+filaCen(['embalse','agua'],140,-Math.PI/2)+F(['?','?','?','?'],140),
    'Central de gas: gas, química; vapor, térmica; turbina, cinética; generador, eléctrica. Central hidráulica: embalse, agua, turbina y generador, con la forma por decir'))};
const figCentrales=(u,r)=>{const X=CX,W=CW,H0=CH,g0=u*Math.PI*4;
  let s='';
  [['gas','vapor'],['uranio','vapor'],['embalse','agua'],['viento','aire'],['Sol','placa solar']].forEach((f,i)=>{const y=12+i*80,cy=y+H0/2;
    if(i===4&&r<3)return;
    if(i===4){s+=rc(X[0],y,W[0],H0)+tx(X[0]+W[0]/2,cy+9,f[0],27)+fl(X[0]+W[0]+6,cy,X[1]-6,cy)+rc(X[1],y,W[1],H0)+tx(X[1]+W[1]/2,cy+9,f[1],27)+rc(X[2],y,W[2]+X[3]-X[2]-W[2]+W[3],H0,' stroke-dasharray="7 6"')+tx((X[2]+X[3]+W[3])/2,cy+9,'sin turbina',27);return}
    s+=filaCen(f,y,g0)});
  const aro=(x,w)=>'<rect x="'+x+'" y="3" width="'+w+'" height="320" rx="12" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="10 6"/>';
  if(r===1)s+=aro(X[2]-5,X[3]+W[3]-X[2]+10);
  if(r===2)s+=aro(X[1]-5,W[1]+10);
  return ancho('74vh',svg(720,408,s,'Centrales de gas, nuclear, hidráulica y eólica: algo mueve una turbina y la turbina mueve un generador'+(r>=3?'. La placa solar no tiene turbina':'')))};

/* efecto invernadero. p: pasos 0-4 */
const figInver=p=>{let s=ci(62,52,34)+tx(62,59,'Sol',29)+tx(628,34,'espacio',29,null,'end');
  s+='<rect x="10" y="150" width="620" height="84" rx="10" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="2" stroke-dasharray="8 6"/>'+tx(618,226,'gases',29,null,'end');
  const P=[[40,170],[150,215],[238,172],[318,214],[420,168],[488,208],[590,178]],M=[[70,212],[200,190],[280,218],[372,184],[455,220],[542,170],[528,212],[115,172]];
  s+=P.concat(p>=4?M:[]).map(q=>ci(q[0],q[1],8)).join('');
  if(p>=4)s+=tx(620,143,'más CO₂',29,null,'end');
  s+=rc(10,326,620,44,'',4)+tx(320,356,'superficie de la Tierra',29);
  if(p>=1)s+=fl(92,82,160,320,EN,6)+tx(138,118,'del Sol',29,EN,'start');
  if(p>=2)s+=fl(330,320,330,p>=3?214:110,EN,6)+tx(316,292,'infrarrojo',29,EN,'end');
  if(p>=3)s+=fl(338,194,410,66,EN,3)+fl(346,208,462,318,EN,p>=4?11:5)+fl(320,200,232,200,EN,3)+tx(452,282,'vuelve',29,EN,'start')+tx(426,88,'sale',29,EN,'start');
  return ancho('80vh',svg(640,378,s,['La Tierra con una capa de gases y el Sol','La radiación del Sol llega a la superficie','La superficie emite radiación infrarroja','Los gases absorben parte del infrarrojo y lo emiten en todas direcciones, también hacia abajo','Con más CO₂, vuelve más energía a la superficie'][p]))};
const figCopia4=()=>{let s=rc(20,190,320,34,'',4)+tx(180,213,'Tierra')+'<rect x="20" y="78" width="320" height="52" rx="8" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>'+tx(330,110,'gases',20,null,'end');
  s+=fl(110,188,110,26,EN,5)+tx(124,40,'sale',20,EN,'start')+fl(120,104,210,184,EN,5)+tx(200,160,'vuelve',20,EN,'start');
  return svg(360,232,s,'La Tierra, una capa de gases, una flecha de energía que sale y otra que vuelve')};

/* barras horizontales de porcentajes: [nombre, valor, texto] */
const barrasH=(L,max,lab)=>'<div role="img" aria-label="'+lab+'" style="display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:'+(movil()?'.35rem .5rem':'.45rem 1rem')+';align-items:center;max-width:60rem;font-size:'+(movil()?1:1.45)+'rem">'+
  L.map(x=>'<span>'+x[0]+'</span><span style="display:block"><span style="display:block;height:1.1em;width:'+(x[1]/max*100).toFixed(1)+'%;min-width:3px;background:'+EN+';border-radius:.2rem"></span></span><b style="text-align:right;white-space:nowrap">'+x[2]+'\u00a0%</b>').join('')+'</div>';
const fuente=t=>'<p class="muted" style="margin:.5rem 0 0">'+t+'</p>';

const pantallas=[];

/* 1. PORTADA */
pantallas.push({id:'b4-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 4',titulo:'Fuentes y consumo responsable',min:1,solo:1,
 g:['Presenta el bloque: de dónde sale la energía que usamos, qué problemas trae y qué podemos hacer. Señala los deberes.'],
 cuerpo:()=>U.indice('b4',[['3',K3],['4','4. Efecto invernadero']])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 222-227.</b><br>En clase: actividad 20.<br>Deberes: actividades 38 y 46 (p. 229).</p>',
 nota:'Verificado: sin cuentas. Deberes: actividades 38 y 46 de la p. 229. En clase: actividad 20.'});

/* 2. FUENTE */
{const paso=(q,a,v)=>oc(v,'<p class="xl" style="margin:.5rem 0;font-size:'+(movil()?1.2:2)+'rem">'+(q?'<span class="muted">'+q+'</span> ':'')+'<b>'+a+'</b></p>');
const rama=(t,l)=>marco('<p class="xl" style="margin:.2rem 0"><b>'+t+'</b></p><p class="xl" style="margin:.2rem 0">'+l+'</p>','text-align:center');
pantallas.push({id:'b4-fuente',sub:'3',ep:'3',parte:1,kick:K3,titulo:'La luz de clase, ¿de dónde sale?',min:6,solo:1,cmin:4,
 g:['Que contesten rápido, sin corregir. Sigue hacia atrás con «¿y antes?».',
  'Del enchufe. Pero el enchufe no la fabrica: ¿y antes?',
  'De una central. ¿Y antes? ¿Qué entra en la central?',
  'Viento, Sol, uranio, gas: cosas que están en la naturaleza. Ahí paramos: eso es una fuente.',
  'Dos ramas. Pregunta por cada una: ¿se repone tan deprisa como la usamos?',
  'Al cuaderno: fuente, los dos tipos y el árbol. Cuatro minutos.'],
 cuerpo:r=>r<4?'<p class="preg">Sigue hacia atrás: <b>¿y antes?</b></p>'+
   paso('','Del enchufe.',r>=1)+paso('¿Y antes?','De una central.',r>=2)+paso('¿Y antes?','Viento, Sol, uranio, gas.',r>=3)+
   oc(r>=3,caja('Hemos llegado a un <b>recurso natural</b>: eso es una <b>fuente</b>.'))
  :'<p class="preg">¿Se repone tan deprisa como la usamos?</p>'+ancho('34rem',figArbol())+
   rej(2,rama('No renovable','carbón, petróleo, gas, uranio')+rama('Renovable','Sol, viento, agua, biomasa, mareas, interior de la Tierra')),
 rev:['','','',''],
 cuad:C(K3,[['Fuente',['recurso natural del que obtenemos energía']],['No renovable',['se consume más deprisa de lo que se forma (carbón, petróleo, gas, uranio)']],['Renovable',['se repone (sol, viento, agua, biomasa, mareas, interior de la Tierra)']]],ancho('24rem',figArbol())),
 nota:'Verificado: sin cuentas; la copia supera el techo, aceptado. Fácil equivocarse: llamar fuente a la electricidad, al enchufe o a una pila, y decir que las renovables son «inagotables».'});}

/* 3. CENTRALES */
{const CAD=[['Gas',['química','térmica','cinética','eléctrica']],['Nuclear',['nuclear','térmica','cinética','eléctrica']],['Hidráulica',['potencial','cinética','eléctrica']],['Eólica',['cinética','eléctrica']],['Placa solar',['radiante','eléctrica']]];
const cadenas=()=>'<div class="u5-cad" style="display:grid;grid-template-columns:'+(movil()?'1fr':'auto auto')+';gap:'+(movil()?'0':'.9rem 2rem')+';justify-content:start;align-items:baseline;font-size:'+(movil()?'min(1rem,3.1vw)':'1.9rem')+'">'+
  CAD.map(c=>'<b'+(movil()?' style="margin-top:.6rem"':'')+'>'+c[0]+'</b><span class="fq-f" style="white-space:nowrap">'+c[1].map(en).join(' → ')+' + '+en('térmica')+'</span>').join('')+'</div>';
const IDEA=['','Los dos últimos pasos son iguales: turbina y generador.','Cambia lo que mueve la turbina.','La placa fotovoltaica no tiene turbina.'];
pantallas.push({id:'b4-centrales',sub:'3.1',ep:'3.1',parte:1,kick:K31,titulo:'¿En qué se parecen las centrales?',min:5,solo:1,
 g:['Que miren las cuatro filas y digan qué se repite y qué cambia.',
  'Turbina y generador se repiten: la turbina gira y mueve el generador, que da electricidad.',
  'Lo que cambia es lo que empuja la turbina: vapor, agua o aire. En gas y nuclear, vapor.',
  'La placa es la excepción: no gira nada.',
  'La de gas, leída en voz alta: debajo de cada caja, su forma. La del embalse la dicen ellos: potencial, cinética, cinética y eléctrica.'],
 cuerpo:r=>r<4?'<p class="preg">¿Qué se repite y qué cambia?</p><div data-cen>'+figCentrales(1,r)+'</div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:0 1.2rem;justify-content:center;align-items:center;min-height:3.2rem"><p class="xl" style="margin:0"><b>'+IDEA[r]+'</b></p>'+U.rep(r>=1)+'</div>'
  :'<p class="preg">¿De qué forma es la '+en('energía')+' en cada caja? Di las del embalse.</p>'+figFormas()+'<p class="xl" style="text-align:center;margin:.3rem 0">Además, en cada paso una parte acaba como '+en('térmica')+' repartida.</p>',
 anim:(el,r)=>{const g=el.querySelector('[data-cen]'),b=el.querySelector('[data-rep]'),o=()=>({dur:2400,cada:u=>{g.innerHTML=figCentrales(u,r)}});
  let parar=A.corre('b4-centrales',r,()=>r>=1&&r<=3?o():null);
  if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o());if(ev.detail)b.blur()};
  return f=>{if(parar)parar(f)}},
 rev:['','','',''],
 nota:'Verificado: en cada cadena queda térmica al final. Modelo simplificado: en el ciclo combinado, además del vapor, los gases de la combustión mueven otra turbina. Fácil equivocarse: decir que en el reactor nuclear arde algo.'});
/* las cinco cadenas, solo en casa */
pantallas.push({id:'b4-cadenas',sub:'3.1',ep:'3.1',parte:1,alu:1,kick:K31,titulo:'La cadena de cada central',min:3,solo:1,
 g:['Escribe las cinco cadenas en el cuaderno antes de comprobarlas.','Compara: todas acaban en eléctrica más térmica.'],
 cuerpo:r=>'<p class="preg">Escribe la cadena de energía de cada central.</p>'+(r<1?'<p class="xl">Gas, nuclear, hidráulica, eólica y placa solar.</p>':'')+oc(r>=1,cadenas()),
 rev:[''],
 nota:'Verificado: en cada cadena queda térmica al final.'});}

/* 4. VENTAJAS Y COSTES */
{const F=[['Gas','disponible a cualquier hora','limitado y emite CO₂'],['Nuclear','mucha energía y sin CO₂ al producir','residuos radiactivos'],['Eólica','sin CO₂ al producir','solo con viento; afecta a aves y paisaje'],['Solar','sin CO₂ al producir','de noche no; ocupa terreno'],['Hidráulica','se puede regular','inunda valles; depende de la lluvia']];
pantallas.push({id:'b4-ventajas',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'¿Hay alguna fuente perfecta?',min:5,solo:1,
 g:['Antes de destapar cada fila, que digan una a favor y una en contra. Empieza por el gas.',
  'Gas: se puede encender cuando haga falta, pero se agota y emite CO₂.',
  'Nuclear: al producir no emite CO₂; el problema son los residuos.',
  'Eólica: depende de que haya viento.',
  'Solar: de noche no produce.',
  'Hidráulica: se puede guardar el agua, a costa de inundar un valle. Cierra: todas tienen algún coste.'],
 cuerpo:r=>'<p class="preg">Di una <b>a favor</b> y una <b>en contra</b>.</p><div class="scroll"><table class="t wrap u5-tb" style="width:100%;table-layout:fixed;font-size:'+(movil()?.9:1.55)+'rem"><tr><th class="l" style="width:'+(movil()?27:18)+'%;min-width:0">Fuente</th><th style="min-width:0">A favor</th><th style="min-width:0">En contra</th></tr>'+
  F.map((x,k)=>'<tr><td class="l" style="min-width:0"><b>'+x[0]+'</b></td><td style="min-width:0">'+si(r>k,x[1])+'</td><td style="min-width:0">'+si(r>k,x[2])+'</td></tr>').join('')+'</table></div>'+
  oc(r>=5,caja('<b>Renovable no quiere decir sin impacto.</b>')),
 rev:['','','','',''],
 nota:'Verificado: «sin CO₂ al producir» se refiere al funcionamiento; fabricar, construir y transportar sí emite. Fácil equivocarse: decir que las renovables no contaminan.'});}

/* 5. EFECTO INVERNADERO */
{const T=['','El Sol calienta la superficie.','La superficie <b>emite</b> radiación infrarroja.','Los gases absorben parte y la devuelven en todas direcciones.','Más CO₂, más efecto.'];
pantallas.push({id:'b4-invernadero',sub:'4',ep:'4',parte:1,kick:K4,titulo:'El efecto invernadero',min:4,solo:1,cmin:2,
 g:['¿Es bueno o malo? Que voten y lo dejamos apuntado.',
  'La radiación del Sol atraviesa casi toda la capa y calienta el suelo.',
  'El suelo no la refleja sin más: al estar caliente, emite radiación infrarroja.',
  'Parte sale al espacio y parte vuelve. Es natural: sin esto la Tierra estaría helada.',
  'Al quemar combustibles fósiles hay más CO₂ y vuelve más. El problema es el aumento.',
  'Al cuaderno: el texto y el dibujo. Dos minutos.'],
 cuerpo:r=>'<p class="preg">¿Qué hacen los gases con la '+en('energía')+'?</p>'+figInver(r)+
  '<p class="xl" style="text-align:center;margin:.3rem 0;min-height:1.5em">'+T[r]+'</p>',
 rev:['','','',''],
 cuad:C('4. Efecto invernadero',[['Efecto invernadero',['es natural y necesario','al quemar combustibles fósiles emitimos CO₂: el efecto aumenta y la Tierra se calienta']]],ancho('24rem',figCopia4())),
 nota:'Verificado: los gases son sobre todo vapor de agua, CO₂ y metano. Fácil equivocarse: «la superficie refleja el infrarrojo», confundirlo con el agujero de ozono o decir que es malo.'});}

/* 6. CONSUMO */
pantallas.push({id:'b4-consumo',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'Un solo grado',min:3,solo:1,
 g:['Que voten sí o no.',
  'Sí: se nota. Cada grado cuenta, tanto en calefacción como en aire acondicionado.',
  'Tres recomendaciones. Pregunta cuál pueden aplicar en casa.'],
 cuerpo:r=>'<p class="preg">¿Se nota bajar un solo grado la calefacción?</p>'+
  oc(r>=1,'<p class="xl">Sí: cada grado son cerca de un <b>7\u00a0%</b> de la '+en('energía')+' de climatización.</p>')+
  oc(r>=2,rej(3,[['21\u00a0°C','con calefacción'],['26\u00a0°C o más','con aire acondicionado'],['Sin espera','apagar del todo los aparatos']].map(x=>marco('<p style="margin:.2rem 0;font-size:'+(movil()?1.6:2.6)+'rem"><b>'+x[0]+'</b></p><p class="xl" style="margin:.2rem 0">'+x[1]+'</p>','text-align:center')).join('')))+
  oc(r>=1,fuente('IDAE, recomendaciones para hogares (consulta: 30 de diciembre de 2026).')),
 rev:['',''],
 nota:'Verificado: son recomendaciones para casa, no límites legales. Fácil equivocarse: confundir ahorrar (usar menos) con ser eficiente (el mismo servicio con menos energía).'});

/* 7. BISAGRA */
{const O=['La electricidad','La energía cinética','El viento','Una pila'],
 W=['Hay que producirla.','Es una forma, no un recurso.','','Se fabrica.'];
pantallas.push({id:'b4-bisagra',sub:'3',ep:'3',parte:1,kick:'3. ¿Seguimos?',titulo:'¿Cuál es una fuente?',min:3,solo:1,
 g:['Todos a la vez, con los dedos: A, B, C o D. No corrijas todavía.',
  'La correcta es C. Si falla más de un tercio, repetir: sigue hacia atrás hasta un recurso natural.',
  'A, B y D mezclan fuente con forma o con aparato. Pide que digan qué hay detrás de cada una.'],
 cuerpo:r=>'<p class="preg">¿Cuál de estas es una <b>fuente</b> de '+en('energía')+'?</p>'+
  O.map((o,k)=>'<p class="xl" style="margin:.7rem 0;font-size:'+(movil()?1.2:1.8)+'rem">'+(r>=1&&k===2?res(1,'C) '+o):'ABCD'[k]+') '+o)+
   (W[k]?' <span style="font-size:.8em'+(r>=2?'':';visibility:hidden')+'">'+res(0,W[k])+'</span>':'')+'</p>').join(''),
 rev:['',''],
 nota:'Verificado: el viento es un recurso natural. Formativa: no se registra.'});}

/* 8-9. MEZCLA ELÉCTRICA (solo alumno) */
pantallas.push({id:'b4-mezcla',sub:'3.1',ep:'3.1',parte:1,alu:1,kick:'3.1. Datos',titulo:'La electricidad de España en 2025',min:3,solo:1,
 g:['Antes de mirar el total, estima cuánto es renovable.','Es la electricidad generada, no toda la energía.'],
 cuerpo:r=>'<p class="preg">¿Qué parte crees que es renovable?</p>'+
  barrasH([['eólica',21.6,'21,6'],['nuclear',19,'19,0'],['solar fotovoltaica',18.4,'18,4'],['gas (ciclo combinado)',16.8,'16,8'],['hidráulica',12.4,'12,4'],['carbón',0.6,'0,6'],['resto',11.2,'11,2']],21.6,'Electricidad generada en España en 2025: eólica 21,6 %, nuclear 19,0 %, solar fotovoltaica 18,4 %, gas en ciclo combinado 16,8 %, hidráulica 12,4 %, carbón 0,6 %, resto 11,2 %')+
  fuente('Red Eléctrica, 2025 (consulta: 30 de diciembre de 2026). Sin autoconsumo.')+
  oc(r>=1,caja('Total renovable: <b>55,5\u00a0%</b>. Es la <b>electricidad</b>, no toda la energía que usamos.')),
 rev:[''],
 nota:'Verificado: generación nacional sin autoconsumo; «resto» es la diferencia hasta 100. Fácil equivocarse: decir que España funciona con un 55 % de renovables.'});

pantallas.push({id:'b4-aragon',sub:'3.2',ep:'3.2',parte:1,alu:1,kick:'3.2. Datos',titulo:'La electricidad de Aragón en 2025',min:2,solo:1,
 g:['¿Qué fuente crees que pesa más?','Más de cuatro quintas partes son renovables.'],
 cuerpo:r=>'<p class="preg">¿Cuánto crees que es renovable aquí?</p>'+
  barrasH([['eólica',48.1,'48,1'],['solar',20.7,'20,7'],['hidráulica',13.4,'13,4']],48.1,'Electricidad de Aragón en 2025: eólica 48,1 %, solar 20,7 %, hidráulica 13,4 %')+
  fuente('Red Eléctrica, 2025, con autoconsumo (consulta: 30 de diciembre de 2026).')+
  oc(r>=1,caja('Renovable: <b>82,4\u00a0%</b> de la electricidad.')),
 rev:[''],
 nota:'Verificado: datos con autoconsumo; no se comparan sin más con los de España de la página anterior, que no lo incluyen.'});

/* 10. OTRAS RENOVABLES (solo alumno) */
{const L=[['Biomasa','Leña, restos de plantas','Renovable solo si se repone.'],['Geotérmica','Calefacción desde el subsuelo','Del interior de la Tierra.'],['Mareomotriz','El mar en la costa','Aprovecha que sube y baja la marea.']];
pantallas.push({id:'b4-otras',sub:'3.2',ep:'3.2',parte:1,alu:1,kick:K32,titulo:'Otras tres renovables',min:3,solo:1,
 g:['¿De dónde saca la energía cada una?','Biomasa: al arder emite CO₂ y humo.','Geotérmica: no depende del Sol.','Mareomotriz: no es la energía de las olas.'],
 cuerpo:r=>'<p class="preg">¿De dónde sale la '+en('energía')+' en cada una?</p>'+
  rej(3,L.map((x,k)=>marco('<p class="u5-tit" style="margin:.2rem 0;font-size:'+(movil()?1.4:2)+'rem"><b>'+x[0]+'</b></p><p class="muted" style="margin:.2rem 0">'+x[1]+'</p>'+oc(r>k,'<p class="xl" style="margin:.4rem 0">'+x[2]+'</p>'),'text-align:center')).join('')),
 rev:['','',''],
 nota:'Verificado: la biomasa al arder emite CO₂ y partículas; la mareomotriz no es la undimotriz, que es la de las olas.'});}

/* 11-12. PRÁCTICA (solo alumno) */
{const prac=(o,L)=>pantallas.push({id:o.id,sub:o.sub,ep:o.sub,parte:1,alu:1,kick:o.kick,titulo:o.titulo,min:o.min,solo:1,ej:L,ejHasta:0,
  g:['Primero decide en el cuaderno y comprueba con «Paso ▶».','Resuelto.'],
  cuerpo:(r,st)=>'<p class="preg">'+o.preg+'</p>'+tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?o.cm:o.c)+',minmax(0,1fr))"'),
  rev:[''],nota:o.nota});
prac({id:'b4-prac1',sub:'3',kick:'3. Practica',titulo:'¿Forma o fuente?',preg:'Clasifica: ¿es una forma de '+en('energía')+' o una fuente?',min:3,c:4,cm:2,nota:'Verificado: fuente es el recurso natural; forma es cómo está la energía.'},
 [['Viento',1],['Cinética',0],['Gas natural',1],['Química',0],['Sol',1],['Radiante',0],['Uranio',1],['Nuclear',0]].map(x=>({q:x[0],pasos:['<b>'+(x[1]?'Fuente':'Forma')+'</b>']})));
prac({id:'b4-prac2',sub:'4',kick:'4. Practica',titulo:'¿Verdadero o falso?',preg:'Decide y di por qué.',min:2,c:2,cm:1,nota:'Verificado: la nube de una torre de refrigeración son gotitas de agua.'},
 [['El efecto invernadero es solo natural.',0,'Las emisiones humanas lo aumentan.'],
  ['Un aparato en espera no consume.',0,'Consume aunque no se use.'],
  ['Las pilas van a su contenedor.',1,'Se recogen aparte.'],
  ['La nube de una torre de refrigeración es humo.',0,'Son gotitas de agua.']].map(x=>({q:x[0],pasos:[res(x[1],x[1]?'Verdadero':'Falso'),x[2]]})));}

/* Animaciones 3D, juegos y vídeos: en este bloque no hay ninguno previsto; si se añade alguno, va junto a su pantalla. */
UDH.bloque({id:'b4',etq:'Bloque 4 — Fuentes y consumo responsable',etqCopia:'Al cuaderno',fecha:'Puntos 3 y 4',titulo:'Fuentes y consumo responsable',
 resumen:'De dónde sale la energía que usamos, qué impactos tiene y cómo consumir de forma responsable.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3':'Fuentes de energía','3.1':'Centrales','3.2':'Renovables','4':'Impactos','4.1':'Consumo responsable'},
 pantallas});
})();
