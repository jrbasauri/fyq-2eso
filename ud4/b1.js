/* UD4 FyQ · Bloque 1 · Qué es una fuerza (pp. 168-169 y recuadro p. 172) · ep 1, 1.1, 1.3, 1.5.1 · 1 sesión. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas,ES}=UDH.L,U=UDH.U4,F4=UDH.F4,{fz,nb,fr}=U;
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const si=(v,h)=>'<span'+(v?'':' style="visibility:hidden"')+'>'+h+'</span>';
const dos=(fig,txt)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 320px;min-width:0;max-width:580px">'+fig+'</div><div style="flex:1 1 320px;min-width:0">'+txt+'</div></div>';
/* figura que no encoge dentro de la copia o de una columna */
const grande=h=>'<div style="width:28rem;max-width:100%">'+h+'</div>';
const rej=(n,h)=>h.replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(innerWidth>700?n:1)+',minmax(0,1fr))"');
const K1='1. Qué es una fuerza',K13='1.3. La fuerza y su flecha',K151='1.5.1. Fuerza resultante';
const pantallas=[];

/* ---- animaciones 2D (también las usan b2 y b4) ----
   El cuerpo dibuja siempre el fotograma final; cuadro(el,u) recorre u de 0 a 1 al destapar y con «Repetir». */
const {A}=window.UDH;
U.seg=(u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
U.rep=v=>'<p style="text-align:center;margin:.3rem 0 0"><button type="button" class="btn" data-rep aria-label="Repetir la animación" style="white-space:nowrap;min-height:'+(innerWidth>700?44:56)+'px'+(v?'':';visibility:hidden')+'">↻ Repetir</button></p>';
U.anima=(el,id,v,dur,cuadro)=>{const o={dur,cada:u=>cuadro(el,u)},b=el.querySelector('[data-rep]');let parar=A.corre(id,v,()=>v?o:null);
 if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o);if(ev.detail)b.blur()};  /* con teclado, el foco se queda */
 return f=>{if(parar)parar(f)}};

/* imán que se acerca a un clip: el clip salta antes de que lo toque */
const clip=ex=>'<path d="M52 66 H84 A6 6 0 0 0 84 54 H46 A10 10 0 0 0 46 74 H86 A14 14 0 0 0 86 46 H52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"'+(ex||'')+'/>';
const figIman=v=>{const t=(x,s)=>'<text x="'+x+'" y="'+s+'" font-size="20" font-weight="700" text-anchor="middle" fill="currentColor">';
 const s='<line x1="10" y1="82" x2="290" y2="82" stroke="currentColor" stroke-width="3"/>'+
  '<g class="hueco"'+(v?'':' opacity="0"')+'>'+clip(' stroke-dasharray="5 5" opacity=".65"')+t(150,112)+'salta antes de tocarlo</text></g>'+
  '<g class="iman" transform="translate('+(v?0:60)+' 0)"><rect x="170" y="42" width="60" height="38" rx="4" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"/>'+t(185,68)+'N</text>'+t(215,68)+'S</text><line x1="200" y1="42" x2="200" y2="80" stroke="currentColor" stroke-width="2"/></g>'+
  '<g class="clip" transform="translate('+(v?70:0)+' 0)">'+clip()+'</g>';
 return'<svg viewBox="0 0 300 120" role="img" aria-label="'+(v?'El imán se acerca y el clip salta hacia él antes de que lo toque':'Un clip quieto y un imán cerca')+'" style="display:block;width:100%;height:auto">'+s+'</svg>'};
const cuadroIman=(el,u)=>{const q=c=>el.querySelector('g.'+c),m=U.seg(u,0,.5),j=U.seg(u,.65,.85);if(!q('iman'))return;
 q('iman').setAttribute('transform','translate('+(60*(1-m)*(1-m))+' 0)');
 q('clip').setAttribute('transform','translate('+(70*j*j)+' 0)');
 q('hueco').setAttribute('opacity',U.seg(u,.85,1))};

/* 1. PORTADA */
pantallas.push({id:'b1-portada',ep:'-',parte:1,kick:'Bloque 1',titulo:'Qué es una fuerza',min:1,solo:1,
 g:['Presenta el bloque: qué es una fuerza, cómo se dibuja y cómo se juntan varias. Señala los deberes.'],
 cuerpo:()=>U.indice('b1',[['1.3','1.3.1 La fuerza y su flecha'],['1.5.1','1.5.1 Fuerza resultante']])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 168-169 y 172.</b><br>En clase: actividades 1 y 3.<br>Deberes: actividad 2 (p. 168).</p>',
 nota:'Verificado: sin cuentas. Deberes: A2 de la p. 168. En clase: A1 y A3.'});

/* 2. APERTURA */
{const T=['Tiene mucha fuerza de voluntad','Empuja la puerta, pero no se abre','El balón lleva mucha fuerza'];
pantallas.push({id:'b1-abre',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué es «fuerza» en física?',min:3,solo:1,
 g:['Que voten cada frase a mano alzada, sin corregir. Pide a quien elija la tercera que explique qué «lleva» el balón.',
  'Solo la segunda: hay un empujón sobre la puerta, aunque no se mueva. La voluntad no es una fuerza física.',
  'Idea de todo el bloque: la fuerza la hace un cuerpo sobre otro. El balón lleva velocidad, no fuerza.'],
 cuerpo:r=>'<p class="preg">¿En cuáles de estas frases se habla de fuerza como en física?</p>'+
  '<div style="display:flex;flex-wrap:wrap;gap:1rem;margin:1rem 0">'+T.map((t,k)=>'<div style="flex:1 1 15rem;border:'+(r>=1&&k===1?'4px solid var(--ok,#15803d)':'2px solid var(--line,#ccc)')+';border-radius:.7rem;padding:1.2rem;font-size:1.5rem'+(r>=1&&k!==1?';opacity:.7':'')+'">«'+t+'»'+(r>=1&&k===1?'<div style="margin-top:.5rem;font-size:1.1rem;color:var(--ok,#15803d);font-weight:700">✓ Fuerza en física</div>':'')+'</div>').join('')+'</div>'+
  oc(r>=2,'<p class="box" style="font-size:1.6rem">Una fuerza no se tiene: la <b>hace</b> un cuerpo <b>sobre</b> otro.</p>'),
 rev:['',''],
 nota:'Verificado: sin cuentas. Error frecuente: el cuerpo «lleva» fuerza. Responde con «lleva velocidad». La puerta que no se abre sí recibe una fuerza.'});}

/* VÍDEO: antes de clasificar los efectos, uno real */
pantallas.push(U.video({sub:'1',ep:'1',parte:1,kick:K1},{id:'b1-efectos-v',yt:'iZG4teqlmI0',titulo:'Vídeo: un golpe a cámara lenta',min:2,
   preg:'¿Se deforma una pelota de golf, tan dura?',
   idea:'Sí: se aplasta un instante y sale disparada.',
   g:['Primero que voten sí o no. Después, el vídeo, sin sonido. Que se fijen en la forma de la pelota mientras el palo la toca.',
     'Se aplasta y sale disparada. En la página siguiente se pone nombre a esos dos efectos.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio. La deformación dura muy poco: párala con la pausa.'}));

/* 3. EFECTOS */
{const L=[{q:'Parar un balón con el pie',pasos:['La hace <b>el pie</b>; la recibe <b>el balón</b>','Cambia su <b>movimiento</b>']},
 {q:'Apretar una esponja',pasos:['La hace <b>la mano</b>; la recibe <b>la esponja</b>','La <b>deforma</b>']},
 {q:'Golpear una pelota con la raqueta',pasos:['La hace <b>la raqueta</b>; la recibe <b>la pelota</b>','Las dos: <b>cambia su movimiento</b> y la <b>deforma</b>']}];
pantallas.push({id:'b1-efectos',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué hace una fuerza?',min:5,solo:1,ej:L,ejHasta:0,
 g:['En cada caso pregunta primero quién hace la fuerza y quién la recibe; después, qué efecto produce. Descubre con «Paso ▶».',
  'Cierra con la definición: los dos efectos posibles son cambiar el movimiento y deformar.'],
 cuerpo:(r,st)=>'<p class="preg">¿Quién hace la fuerza, quién la recibe y qué efecto tiene?</p>'+rej(3,tarjetas(L,r,st))+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">Una <b>fuerza</b> es la acción de un cuerpo sobre otro que puede <b>cambiar su movimiento</b> o <b>deformarlo</b>.</p>'),
 rev:[''],
 nota:'Verificado: sin cuentas. Error frecuente: «si aplicas una fuerza, se mueve»; también puede solo deformar o compensarse con otra.'});}

/* 4. TIPOS */
{const L=[['Peso de una manzana','No: a distancia','Permanente'],['Patada a un balón','Sí: de contacto','Instantánea'],['Imán que atrae un clip','No: a distancia','Permanente'],['Golpe de raqueta','Sí: de contacto','Instantánea']].map(x=>({q:x[0],pasos:[x[1],x[2]]}));
pantallas.push({id:'b1-tipos',sub:'1.1',ep:'1.1',parte:1,kick:'1.1. Tipos de fuerzas',titulo:'¿Se tocan? ¿Cuánto dura?',min:4,solo:1,ej:L,ejHasta:0,
 g:['Rellenad la tabla fila a fila: primero si los cuerpos se tocan y después cuánto dura la fuerza.',
  'El peso es la atracción de la Tierra: actúa a distancia y todo el rato, también con la manzana sobre la mesa.'],
 cuerpo:(r,st)=>'<div class="scroll"><table class="t wrap" style="width:100%;max-width:60rem;font-size:'+(innerWidth>700?1.5:.95)+'rem"><tr><th class="l">Fuerza</th><th>¿Se tocan?</th><th>¿Cuánto dura?</th></tr>'+
  L.map((it,k)=>{const e=ES(L,k,r,st);return'<tr data-ek="'+k+'" style="cursor:pointer'+(e.act?';background:#fff4c2;color:#111':'')+'"><td class="l" style="min-width:0;white-space:normal">'+it.q+'</td>'+it.pasos.map((p,j)=>'<td>'+si(e.n>j,p)+'</td>').join('')+'</tr>'}).join('')+'</table></div>'+
  '<div style="display:flex;gap:1rem;align-items:center;justify-content:center;max-width:60rem"><div style="flex:0 1 16rem;min-width:0">'+figIman(ES(L,2,r,st).n>=1)+'</div>'+U.rep(ES(L,2,r,st).n>=1)+'</div>'+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">El <b>peso</b> actúa también sobre lo que está <b>apoyado</b>.</p>'),
 anim:(el,r,st)=>U.anima(el,'b1-tipos',ES(L,2,r,st).n>=1?1:0,2500,cuadroIman),
 rev:[''],
 nota:'Verificado: sin cuentas. Error frecuente: creer que un objeto apoyado no tiene peso actuando sobre él.'});}

/* lista de pasos numerados de un solo ejercicio (sin letra de apartado); solo:1 atenúa los pasos anteriores al actual */
const pasos=(L,r,st,solo)=>{const e=ES(L,0,r,st);return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="0">'+L[0].pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+(solo&&e.act&&e.n>j+1?' ap':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'};

/* 5. LA FLECHA */
{const L=[{q:'',pasos:['Longitud: el <b>valor</b>','Línea: la <b>dirección</b>','Punta: el <b>sentido</b>','Punto de aplicación: <b>dónde actúa</b>']}];
pantallas.push({id:'b1-flecha',sub:'1.3',ep:'1.3',parte:1,kick:K13,titulo:'Una fuerza se dibuja con una flecha',min:5,solo:1,ej:L,ejHasta:0,cmin:3,
 g:['Con «Paso ▶», cada paso ilumina una parte de la flecha. Pide el nombre antes de descubrirlo. Dirección es la línea (horizontal, vertical); sentido, hacia qué lado.',
  'La unidad es el newton. Que sostengan en la mano algo de unos 100 g: eso es más o menos 1 N.',
  'Al cuaderno: definición, unidad y la flecha rotulada. Tres minutos.'],
 cuerpo:(r,st)=>{const e=ES(L,0,r,st);return dos(F4.flecha(r<1?{F:30,foco:e.n,n:e.n}:{F:30}),'<p class="preg">¿Qué dice cada parte de la flecha?</p>'+pasos(L,r,st,1)+
   oc(r>=1,'<p class="box" style="font-size:1.35rem">Unidad: <b>newton (N)</b>. '+fz('1 N')+' es más o menos lo que pesa un objeto de '+nb('100 g')+'.</p>'))},
 rev:[''],
 cuad:C('1.3.1 La fuerza y su flecha',[['Fuerza',['acción de un cuerpo sobre otro','puede cambiar su movimiento o deformarlo']],['Unidad',['newton (N)']],['Flecha',['longitud: valor','línea: dirección','punta: sentido','punto de aplicación: dónde actúa']]],grande(F4.flecha({F:30}))),
 nota:'Verificado: 30 N a 10 N por cuadro son 3 cuadros. Error frecuente: llamar sentido a «horizontal».'});}

/* 6. ESCALA (ejemplo resuelto) */
{const L=[{q:'',pasos:[fz('10 N')+' ocupan <b>1 cm</b>',
  fz('35')+' entre '+fz('10')+' = <b>3,5</b>',
  'Flecha de <b>3,5 cm</b> hacia la derecha']}];
pantallas.push({id:'b1-escala',sub:'1.3',ep:'1.3',parte:1,kick:K13,titulo:'Dibujar a escala',min:3,solo:1,ej:L,ejHasta:0,
 g:['Ejemplo resuelto. Antes de cada paso, que lo propongan. La flecha aparece al terminar: cada cuadro es 1 cm y vale 10 N.'],
 cuerpo:(r,st)=>{const e=ES(L,0,r,st);return dos('<p class="preg">Dibuja una fuerza de '+fz('35 N')+' hacia la derecha con la escala 1 cm = '+fz('10 N')+'.</p>'+pasos(L,r,st),
   oc(e.ok,'<div style="width:40rem;max-width:100%">'+F4.flecha({F:35,esc:10}).replace(/max-width:\d+px/,'max-width:100%')+'</div>'))},
 nota:'Verificado: '+fr('35','10')+' = 3,5 cm. Error frecuente: dibujar la longitud a ojo y no anotar la escala.'});}

/* 7. APERTURA DE LA RESULTANTE */
/* suma en tres filas, a la escala de la caja (3 px por newton). t de 0 a 3: 1, las de la derecha, seguidas;
   2, la de la izquierda vuelve desde donde acaban; 3, el hueco que queda es la resultante.
   Todo es fuerza, así que todo es naranja: las distingue el relleno (claro, vacío y macizo). */
{const FZ=APP.colores.fuerza,X0=132,FIN=X0+195,RES=X0+45,Y1=108,Y2=148,Y3=188,AL=32;
const bloque=(x,dx,y,cls,txt)=>{const w=Math.abs(dx);if(w<1)return'';const s=dx>0?1:-1,h=Math.min(w,16),c=x+dx-s*h;
  return'<path d="M'+x+' '+y+'H'+c+'L'+(x+dx)+' '+(y+AL/2)+'L'+c+' '+(y+AL)+'H'+x+'Z" stroke="'+FZ+'" stroke-width="2" stroke-linejoin="round" '+
   (cls==='maciza'?'fill="'+FZ+'"':cls==='clara'?'fill="'+FZ+'" fill-opacity=".16"':'fill="none"')+'/>'+(txt?rotulo(x+(dx-s*h*.6)/2,y+AL/2+6,txt):'')};
const rotulo=(x,y,t,a,c)=>'<text x="'+x+'" y="'+y+'" font-size="18" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||FZ)+'">'+t+'</text>';
const guia=(x,a,b)=>'<line x1="'+x+'" y1="'+a+'" x2="'+x+'" y2="'+b+'" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4" opacity=".55"/>';
const figSuma=t=>{const p=U.seg(t,0,.5),q=U.seg(t,.5,1),z=U.seg(t,1,2),f=U.seg(t,2,3);let c='';
  if(t>0)c+=rotulo(X0-10,Y1+22,'derecha','end','currentColor')+bloque(X0,120*p,Y1,'clara',p===1?nb('40 N'):'')+bloque(X0+120,75*q,Y1,'clara',q===1?nb('25 N'):'')+
    (q===1?rotulo(FIN+10,Y1+22,'= '+nb('65 N'),'start'):'');
  if(t>1)c+=rotulo(X0-10,Y2+22,'izquierda','end','currentColor')+guia(FIN,Y1+AL,Y2+AL)+bloque(FIN,-150*z,Y2,'vacia',z===1?nb('50 N'):'');
  if(t>2)c+=rotulo(X0-10,Y3+22,'resultante','end','currentColor')+guia(X0,Y1+AL,Y3)+guia(RES,Y1+AL,Y3)+bloque(X0,45*f,Y3,'maciza')+(f===1?rotulo(RES+10,Y3+22,'= '+nb('15 N'),'start'):'');
  const op=t<=0||t>2?null:t<=1?[1,1,.25]:[.25,.25,1];
  return F4.caja({F:[40,25,-50],op}).replace(/viewBox="0 0 440 [\d.]+"/,'viewBox="0 0 440 228"').replace(/max-width:\d+px/,'max-width:100%').replace('</svg>',c+'</svg>')
    .replace(/aria-label="([^"]*)"/,(m,l)=>'aria-label="'+l+(t<=0?'':'. A la derecha, 40 más 25: 65 N')+(t>1?'. La de 50 N, a la izquierda, vuelve desde ahí':'')+(t>2?'. Queda una resultante de 15 N a la derecha':'')+'"')};
/* el primer paso sale con «Siguiente»; los otros dos, con «Paso ▶» */
const L=[{q:'',pasos:['','']}],T=[fz('40 N')+' + '+fz('25 N')+' = '+fz('65 N')+' hacia la derecha',
  'La otra empuja al revés: quita '+fz('50 N'),
  fz('65 N')+' − '+fz('50 N')+' = '+fz('15 N')+'. La resultante es de '+fz('15 N')+' <b>hacia la derecha</b>'],
 paso=(r,st)=>r<1?0:r>1||!st?3:1+st.n[0];
pantallas.push({id:'b1-resabre',sub:'1.5.1',ep:'1.5.1',parte:1,kick:K151,titulo:'Tres personas y un armario',min:3,solo:1,ej:L,ejR:1,ejHasta:1,
 g:['Que voten antes de calcular: derecha, izquierda o no se mueve.',
  'Sale primero la suma de la derecha. Con «Paso ▶», la de la izquierda vuelve desde donde acaban las otras. Pregunta cuánto queda sin tapar antes del último paso: esos 15 N son la resultante.',
  'No gana la mayor ni se ignora a nadie: se suman las del mismo lado y se restan las contrarias.'],
 cuerpo:(r,st)=>{const n=paso(r,st);return'<p class="preg">Dos personas empujan un armario con '+fz('40 N')+' y '+fz('25 N')+' hacia la derecha; otra, con '+fz('50 N')+' hacia la izquierda. ¿Hacia dónde va?</p>'+
  '<div style="display:flex;gap:.6rem 1.6rem;flex-wrap:wrap;align-items:center"><div style="flex:1.3 1 320px;min-width:0;max-width:820px"><div data-suma>'+figSuma(n)+'</div>'+U.rep(n>=1)+'</div>'+
  '<div style="flex:1 1 320px;min-width:0'+(n?'':';visibility:hidden')+'"><div class="ud-card"'+(innerWidth>700?'':' style="font-size:1.1rem"')+'>'+T.map((h,j)=>'<div class="ud-st'+(n>j?'':' ud-oc')+(r===1&&n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div></div></div>'+
  oc(r>=2,'<p class="box" style="font-size:1.45rem"><b>Todas cuentan.</b> Se suman las del mismo lado y se restan las contrarias.</p>')},
 anim:(el,r,st)=>{const n=paso(r,st),g=el.querySelector('[data-suma]'),b=el.querySelector('[data-rep]'),o=de=>({dur:(n-de)*1500,de,a:n,cada:t=>{g.innerHTML=figSuma(t)}});
  let parar=A.corre('b1-resabre',n,()=>n?o(n-1):null);
  b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o(0));if(ev.detail)b.blur()};
  return f=>{if(parar)parar(f)}},
 rev:['',''],
 nota:'Verificado: 40 + 25 = 65 N; 65 − 50 = 15 N a la derecha. Sin rozamiento. Error frecuente: quedarse con la fuerza mayor (50 N).'});}

/* figura de una tarjeta, con sitio reservado para la resultante */
const mini=d=>'<div style="aspect-ratio:440/170">'+F4.caja(d)+'</div>';

/* 8. FUERZA RESULTANTE */
{const L=[{q:'Mismo sentido',F:[20,30],pasos:['Mismo sentido: <b>se suman</b>','20 + 30 = 50'],fin:fz('50 N')+' a la derecha'},
 {q:'Sentidos contrarios',F:[60,-25],pasos:['Contrarias: <b>se restan</b>','60 − 25 = 35'],fin:fz('35 N')+' a la derecha'},
 {q:'Iguales y contrarias',F:[40,-40],pasos:['Contrarias: <b>se restan</b>','40 − 40 = 0'],fin:fz('0 N')}];
pantallas.push({id:'b1-resultante',sub:'1.5.1',ep:'1.5.1',parte:1,kick:K151,titulo:'La fuerza resultante',min:5,solo:1,ej:L,ejHasta:0,cmin:3,
 g:['La resultante es una sola fuerza que hace lo mismo que todas juntas. Resolved los tres casos con «Paso ▶».',
  'Con resultante cero sigue habiendo fuerzas: se compensan.',
  'Al cuaderno: definición, los tres casos y el dibujo de las fuerzas contrarias.'],
 cuerpo:(r,st)=>rej(3,'<div class="ud-cards">'+L.map((it,k)=>{const e=ES(L,k,r,st);
   return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q"><b>'+'abc'[k]+')</b> '+it.q+'</div>'+mini({F:it.F,res:e.ok?1:0})+
    it.pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+
    '<div style="visibility:'+(e.ok?'visible':'hidden')+'">Resultante: <b>'+it.fin+'</b></div></div>'}).join('')+'</div>')+
  oc(r>=1,'<p class="box" style="font-size:1.45rem">'+nb('0 N')+' no quiere decir que no haya fuerzas: <b>se compensan</b>.</p>'),
 rev:[''],
 cuad:C('1.5.1 Fuerza resultante',[['Resultante',['una sola fuerza que hace lo mismo que todas juntas']],['Mismo sentido',['se suman']],['Sentidos contrarios',['se restan','va hacia el lado de la mayor']],['Iguales y contrarias',['resultante 0 N: se compensan']]],
   grande(F4.caja({F:[60,-25],res:1}))+'<p class="xl">60 − 25 = '+fz('35 N')+' a la derecha</p>'),
 nota:'Verificado: 20 + 30 = 50 N; 60 − 25 = 35 N; 40 − 40 = 0 N. Error frecuente: sumar siempre, u olvidar decir hacia dónde va.'});}

/* 9. BISAGRA */
{const O=['42 N hacia la derecha','18 N','18 N hacia la derecha','30 N hacia la derecha'],
 W=['Ha sumado fuerzas contrarias.','Falta el sentido.','Correcta.','«Gana la mayor»: no ha contado la otra.'];
pantallas.push({id:'b1-bisagra',sub:'1.5.1',ep:'1.5.1',parte:1,kick:'1.5.1. ¿Seguimos?',titulo:'¿Cuánto vale la resultante?',min:3,solo:1,
 g:['A mano alzada, A, B, C o D con los dedos. No corrijas todavía.',
  'La correcta es C. Si falla más de un tercio, repetid un caso de sentidos contrarios.',
  'Cada opción delata un error: pide a alguien que explique por qué no vale A, B o D.'],
 cuerpo:r=>'<p class="preg">Sobre una caja actúan '+fz('30 N')+' hacia la derecha y '+fz('12 N')+' hacia la izquierda. La resultante es…</p>'+
  dos(F4.caja({F:[30,-12]}),O.map((o,k)=>'<p class="xl" style="margin:.6rem 0'+(r>=1&&k===2?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+nb(o)+
   (r>=2?' <span style="font-size:1.1rem;font-weight:400;color:var('+(k===2?'--ok,#15803d':'--no,#b91c1c')+')">'+W[k]+'</span>':'')+'</p>').join('')),
 rev:['',''],
 nota:'Verificado: 30 − 12 = 18 N a la derecha. Distractores: 42 N (suma), 18 N sin sentido, 30 N (la mayor). Formativa: no se registra.'});}

/* 10. PRÁCTICA (solo alumno) */
{const B={sub:'1.5.1',ep:'1.5.1',parte:1,alu:1,kick:'1.5.1. Practica'},
 G=['Primero hazlo en el cuaderno y comprueba con «Paso ▶».','Resuelto.'],
 fig=(F,R)=>ok=>grande(F4.caja({F:ok&&R?R:F,res:ok?1:0}));
[{id:'b1-practica-a',titulo:'Calcula la resultante (1 de 3)',min:2,q:'Sobre una caja actúan '+fz('70 N')+' hacia la izquierda y '+fz('45 N')+' hacia la derecha. ¿Cuánto vale la resultante?',fig:fig([45,-70]),
  pasos:[fz('70 N')+' izquierda, '+fz('45 N')+' derecha','resultante = mayor − menor, porque son contrarias',fz('70 N')+' − '+fz('45 N'),'<b>'+fz('25 N')+' a la izquierda</b>'],nota:'Verificado: 70 − 45 = 25 N a la izquierda.'},
 {id:'b1-practica-b',titulo:'Calcula la resultante (2 de 3)',min:2,q:'Sobre una caja actúan '+fz('15 N')+' y '+fz('35 N')+' hacia la derecha y '+fz('20 N')+' hacia la izquierda. ¿Cuánto vale la resultante?',fig:fig([15,35,-20]),
  pasos:[fz('15 N')+' y '+fz('35 N')+' derecha, '+fz('20 N')+' izquierda','resultante = suma de las de la derecha − la de la izquierda',fz('15 N')+' + '+fz('35 N')+' − '+fz('20 N'),'<b>'+fz('30 N')+' a la derecha</b>'],nota:'Verificado: 15 + 35 − 20 = 30 N a la derecha.'},
 {id:'b1-practica-c',titulo:'Calcula la resultante (3 de 3)',min:1,q:'Un armario sigue quieto mientras lo empujan con '+fz('80 N')+' hacia la derecha. ¿Qué fuerza lo compensa?',fig:fig([80],[80,-80]),
  pasos:[fz('80 N')+' a la derecha; sigue quieto','resultante = '+fz('0 N')+', porque sigue quieto',fz('80 N')+' − F = '+fz('0 N'),'<b>F = '+fz('80 N')+' a la izquierda</b>'],nota:'Verificado: 80 − 80 = 0 N. Error frecuente: creer que si no se mueve no hay fuerzas.'}]
 .forEach(e=>pantallas.push(U.ejPag(B,Object.assign({g:G},e))));}

UDH.bloque({id:'b1',etq:'Bloque 1 — Qué es una fuerza',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué es una fuerza',
 resumen:'Qué es una fuerza, qué efectos tiene, cómo se dibuja y cómo se suman varias.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Qué es una fuerza','1.1':'Tipos de fuerzas','1.3':'La fuerza y su flecha','1.5.1':'Fuerza resultante'},
 pantallas});
})();
