/* UD4 · Bloque 4 · Rozamiento y equilibrio (págs. 174-175) · epígrafes 2 y 3 · una sesión larga (parte 1: rozamiento; parte 2: equilibrio).
   Figuras de UDH.F4; las locales (con prefijo fig) se usan donde hace falta escala fija, movimiento o un dibujo que no está en figuras.js. */
(function(){
'use strict';
const {C}=window.UDH,{tarjetas,ES}=UDH.L,A=UDH.A,H=UDH.H,F4=UDH.F4,U=UDH.U4;
const {fz,ve,ac,nb,fr}=U,FZ=U.K.fuerza,VE=U.K.velocidad;
const K2='2. El rozamiento',K3='3. El equilibrio';

/* ---------- maquetación ---------- */
const oc=(v,h,et)=>'<'+(et||'div')+(v?'':' style="visibility:hidden"')+'>'+h+'</'+(et||'div')+'>';
const dos=(izq,der,bi,bd)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:1 1 '+(bi||420)+'px;min-width:0">'+izq+'</div><div style="flex:1 1 '+(bd||420)+'px;min-width:0">'+der+'</div></div>';
const cols=(h,n)=>h.replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,'+n+'px),1fr))"');
const ok=h=>'<span style="color:var(--ok)"><b>'+h+'</b></span>';
const ops=(L,c,v)=>'<div class="xl">'+L.map((t,i)=>'<p'+(v&&i===c?' style="color:var(--ok);font-weight:700"':'')+'><b>'+'ABCD'[i]+')</b> '+nb(t)+(v&&i===c?' ✓':'')+'</p>').join('')+'</div>';

/* ---------- dibujo ---------- */
const ln=(x1,y1,x2,y2,c,w,ex)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||'currentColor')+'" stroke-width="'+(w||2.5)+'"'+(ex||'')+'/>';
const rc=(x,y,w,h,ex)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"'+(ex||'')+'/>';
const tx=(x,y,t,c,a,s)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||19)+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'">'+t+'</text>';
const fl=(x1,y1,x2,y2,c,w,ex)=>{const a=Math.atan2(y2-y1,x2-x1),h=Math.min(Math.hypot(x2-x1,y2-y1),6+w*1.3),r=v=>Math.round(v*10)/10;
  return ln(x1,y1,x2,y2,c,w,ex)+[.55,-.55].map(s=>ln(x2,y2,r(x2-h*Math.cos(a+s)),r(y2-h*Math.sin(a+s)),c,w,' stroke-linecap="round"')).join('')};
/* zigzag vertical de líneas (muelle) */
const zig=(x,y1,y2,n)=>{let s='',px=x,py=y1;for(let i=1;i<=n;i++){const nx=i===n?x:x+(i%2?16:-16),ny=y1+(y2-y1)*i/n;s+=ln(px,py,nx,ny);px=nx;py=ny}return s};

/* caja sobre el suelo con escala FIJA (max N = 150 px): así el rozamiento mide lo mismo en todos los casos.
   F hacia la derecha, Fr hacia la izquierda (null = no se dibuja). res: resultante debajo. dx: desplazamiento del grupo que se mueve. */
const figCaja=o=>{const W=o.W||440,cx=W/2,T=o.mov?46:26,px=v=>v/o.max*150,n=v=>nb(v+' N');let g=rc(cx-45,T,90,64),s=ln(12,T+65,W-12,T+65);
  if(o.txt)g+=tx(cx,T+39,o.txt,null,null,22);
  if(o.F!=null){if(o.F)g+=fl(cx+45,T+36,cx+45+px(o.F),T+36,FZ,6);g+=tx(cx+53,T+24,'F = '+n(o.F),FZ,'start',23)}
  if(o.Fr!=null){if(o.Fr)g+=fl(cx-45,T+36,cx-45-px(o.Fr),T+36,FZ,6);g+=tx(cx-53,T+24,'Fᵣ = '+n(o.Fr),FZ,'end',23)}
  if(o.mov)g+=fl(cx-32,T-22,cx+32,T-22,VE,3,' stroke-dasharray="7 5"')+tx(cx+40,T-16,'v',VE,'start',24);
  s+='<g class="mv" transform="translate('+(o.dx||0)+' 0)">'+g+'</g>';
  if(o.res!=null){const y=T+96,v=o.res;if(v){const d=v>0?1:-1;s+=fl(cx,y,cx+d*px(Math.abs(v)),y,FZ,10)+tx(cx,y+32,'resultante = '+n(Math.abs(v)),FZ,null,23)}else s+=tx(cx,y+14,'resultante = '+n(0),FZ,null,23)}
  const lab='Caja sobre el suelo'+(o.mov?', que se mueve hacia la derecha':'')+(o.F!=null?'. Fuerza de '+o.F+' N a la derecha':'')+(o.Fr!=null?'. Rozamiento de '+o.Fr+' N a la izquierda':'')+(o.res!=null?'. Resultante de '+Math.abs(o.res)+' N':'');
  return H.svgF(W,T+(o.res!=null?140:74),s,lab)};

/* dos superficies vistas a simple vista y, con v, a través de una lupa */
const DIENTES=[[[325,86],[345,112],[362,94],[384,122],[404,98],[424,120],[446,92],[466,116],[488,96],[515,108]],
  [[322,138],[343,126],[362,146],[383,134],[403,152],[424,132],[445,148],[468,128],[488,150],[514,134]]];
/* a = 0, superficie lisa; a = 1, irregular */
const poli=(P,a)=>P.slice(1).map((p,i)=>ln(P[i][0],120+(P[i][1]-120)*a,p[0],120+(p[1]-120)*a,null,3.5)).join('');
const figLupa=v=>{let s='<g class="cj" transform="translate('+(v?0:-40)+' 0)">'+rc(70,88,130,52)+'</g>'+ln(20,142,250,142,null,3)+tx(135,180,'a simple vista: lisas',null,null,17);
  if(v){s+='<g class="ld">'+ln(204,139,318,62,null,1.5,' stroke-dasharray="5 5"')+ln(204,143,330,190,null,1.5,' stroke-dasharray="5 5"')+'</g>'+
    '<g class="lp"><circle cx="420" cy="120" r="112" fill="none" stroke="currentColor" stroke-width="6"/>'+ln(500,200,556,252,null,14,' stroke-linecap="round"')+
      '<g class="p0">'+poli(DIENTES[0],1)+'</g><g class="p1">'+poli(DIENTES[1],1)+'</g><g class="rot">'+tx(420,188,'con lupa: irregulares',null,null,17)+'</g></g>'}
  return H.svgF(580,262,s,v?'Vista con lupa, las dos superficies lisas son irregulares y sus salientes se enganchan':'Una caja sobre el suelo: las dos superficies parecen lisas',45)};
/* la caja resbala y se para mientras la lupa se acerca al contacto; lo liso se vuelve rugoso y los salientes se enganchan */
const cuadroLupa=(el,u)=>{const q=c=>el.querySelector('g.'+c),lp=q('lp');if(!lp)return;
  const frena=(a,b)=>1-Math.pow(1-U.seg(u,a,b),2),z=frena(0,.45),a=U.seg(u,.4,.65);
  q('cj').setAttribute('transform','translate('+(-40*(1-frena(0,.9)))+' 0)');
  lp.setAttribute('transform','translate('+(135+285*z)+' '+(141-21*z)+') scale('+(.12+.88*z)+') translate(-420 -120)');
  q('ld').setAttribute('opacity',U.seg(u,.35,.45));
  q('p0').innerHTML=poli(DIENTES[0],a);q('p1').innerHTML=poli(DIENTES[1],a);
  q('p0').setAttribute('transform','translate('+(-14*(1-frena(.55,.9)))+' 0)');
  q('rot').setAttribute('opacity',U.seg(u,.8,1))};

/* pie que anda hacia la derecha: la fuerza del suelo sobre el pie */
const figPie=()=>{let s=rc(196,26,46,82)+rc(196,104,126,34)+ln(30,140,470,140,null,3);
  s+=fl(290,126,404,126,FZ,6)+tx(332,86,'el suelo empuja',FZ,'start',18)+tx(332,108,'el pie: adelante',FZ,'start',18);
  return H.svgF(500,150,s,'Al andar, el rozamiento del suelo empuja el pie hacia delante')};

/* mano que aprieta un muelle y libro sobre una regla que se comba */
const figMuelle=()=>{const s=ln(30,232,290,232,null,3)+zig(130,232,132,8)+ln(96,132,164,132,null,4)+rc(88,100,84,30)+rc(172,104,110,22)+
  fl(108,104,108,36,FZ,6)+tx(122,44,'el muelle',FZ,'start',20)+tx(122,68,'empuja la mano',FZ,'start',20);
  return H.svgF(320,245,s,'Una mano aprieta un muelle y el muelle empuja la mano hacia arriba',40)};
const figRegla=()=>{const P=[[30,150],[70,163],[110,173],[160,178],[210,173],[250,163],[290,150]];
  let s=P.slice(1).map((p,i)=>ln(P[i][0],P[i][1],p[0],p[1],null,7,' stroke-linecap="round"')).join('');
  [46,274].forEach(x=>{s+=ln(x,158,x-22,232)+ln(x,158,x+22,232)+ln(x-22,232,x+22,232)});
  s+=rc(112,144,96,30)+fl(160,160,160,66,FZ,6)+tx(160,28,'la regla',FZ,null,20)+tx(160,52,'empuja el libro',FZ,null,20);
  return H.svgF(320,245,s,'Un libro sobre una regla apoyada por los extremos: la regla se comba y empuja el libro hacia arriba',40)};
const figLibro=()=>H.svgF(320,245,rc(112,126,96,30)+ln(40,157,280,157,null,8)+ln(66,160,66,232)+ln(254,160,254,232)+ln(20,232,300,232),'Un libro sobre una mesa',40);

/* carga colgada con escala FIJA (1.200 N = 130 px), para comparar la tensión del cable con el peso.
   Movimiento en 2 s, misma escala en los tres casos (90 px = 3,92 m): T = P, 1 m/s constante; si no, a = 1,96 m/s² desde el reposo.
   hecho: dibuja la posición final y dónde estaba la carga cada segundo. */
const RECORRIDO=F=>F===1000?{de:211,a:165,f:u=>u}:F>1000?{de:255,a:165,f:u=>u*u}:{de:165,a:255,f:u=>u*u};
const figCable=(F,v,hecho)=>{const px=x=>x/1200*130,cx=185,R=RECORRIDO(F),T=hecho?R.a:R.de,m=T+28;let s=ln(cx-50,16,cx+50,16,null,3)+ln(cx,16,cx,T,null,null,' class="cab"');
  if(hecho){[0,.5,1].forEach(u=>{const y=Math.round((R.de+(R.a-R.de)*R.f(u))*10)/10;s+=ln(cx-76,y,cx-52,y,null,4)});
    s+=tx(cx-58,Math.min(R.de,R.a)-9,'cada '+nb('1 s'),null,'end',34)}
  let g=rc(cx-50,T,100,56)+fl(cx,T,cx,T-px(F),FZ,6)+tx(cx+16,T-px(F)+26,'T = '+nb(miles(F)+' N'),FZ,'start',42)+fl(cx,m,cx,m+px(1000),FZ,6)+'<circle cx="'+cx+'" cy="'+m+'" r="5" fill="currentColor"/>'+tx(cx+16,m+px(1000)-4,'P = '+nb('1.000 N'),FZ,'start',42);
  if(v)g+=fl(cx-92,m+30,cx-92,m-30,VE,3,' stroke-dasharray="7 5"')+tx(cx-102,m+8,'v',VE,'end',40);
  return H.svgF(460,255+28+px(1000)+14,s+'<g class="mv">'+g+'</g>','Carga colgada. Tensión del cable '+F+' N hacia arriba y peso 1000 N hacia abajo',33)};
const cuadroCable=(c,F,u)=>{const g=c.querySelector('g.mv'),l=c.querySelector('line.cab');if(!g)return;const R=RECORRIDO(F),y=R.de+(R.a-R.de)*R.f(u);
  g.setAttribute('transform','translate(0 '+(y-R.a).toFixed(1)+')');l.setAttribute('y2',y.toFixed(1))};
const miles=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,'.');

UDH.bloque({id:'b4',etq:'Bloque 4 — Rozamiento y equilibrio',etqCopia:'Al cuaderno',fecha:'Puntos 2 y 3',titulo:'Rozamiento y equilibrio',
 resumen:'Qué hace el rozamiento sobre algo que ya se mueve y cuándo está un cuerpo en equilibrio.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'2':'El rozamiento','3':'El equilibrio'},
 pantallas:[
  {id:'b4-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 4',titulo:'Rozamiento y equilibrio',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 4. Rozamiento y equilibrio». Los deberes, a la agenda.'],
   cuerpo:U.indice('b4',[['2','2.1 El rozamiento'],['3','3.1 El equilibrio']])+'<p class="muted">En el libro: puntos 2 y 3 (págs. 174-175).</p>'+
     '<p class="box"><b>Deberes</b> (libro, pág. 179): actividades 34, 36 y 39. En la 39, suponed que no hay rozamiento.</p>',
   nota:'Verificado: sin cuentas. Actividades para clase: 14, 15 y 40. Ideas que ataca el bloque: hace falta fuerza para seguir moviéndose, la mesa no hace fuerza y el rozamiento es siempre malo.'},

  U.anim3d({sub:'2',ep:'2',parte:1,kick:K2},{id:'b4-abre-3d',nombre:'caja',titulo:'Animación: la caja que se suelta',min:3,
   g:['Que voten: cuando el robot ya no la toca, ¿qué fuerza horizontal actúa sobre la caja?',
     'El empuje gana al rozamiento: cada vez va más deprisa.',
     'Al soltarla desaparece el empuje, no la velocidad.',
     'Solo queda el rozamiento, hacia atrás: avanza cada vez más despacio.',
     'Se para. En cada segundo recorrió 1, 3, 3 y 1 m.',
     'Compara los dos dibujos: misma velocidad, distintas fuerzas.'],
   nota:'Verificado: 30 kg, 120 N de empuje y 60 N de rozamiento: +2 m/s² y −2 m/s². Error típico: dibujar una fuerza hacia delante después de soltarla.'}),

  {id:'b4-abre',sub:'2',ep:'2',parte:1,kick:K2,titulo:'La caja que resbala',min:2,solo:1,
   g:['Ya sabemos que la frena el rozamiento. ¿De dónde sale? Que propongan, sin corregir.','La lupa: ninguna superficie es lisa del todo. Los salientes de una se enganchan con los de la otra.','Lee la frase despacio y subraya «deslice»: el rozamiento se opone al deslizamiento entre superficies.'],
   cuerpo:r=>'<p class="preg">¿Por qué se para una caja que resbala por el suelo?</p>'+figLupa(r>=1)+U.rep(r>=1)+
     oc(r>=2,'<p class="box xl">Aparece una fuerza que se opone a que una superficie <b>deslice</b> sobre la otra: el '+fz('<b>rozamiento</b>')+'.</p>'),
   anim:(el,r)=>U.anima(el,'b4-abre',r>=1?1:0,2800,cuadroLupa),
   rev:['',''],
   nota:'Verificado: sin cuentas. Dónde es fácil equivocarse al explicar: decir «se opone al movimiento»; al andar, el rozamiento es lo que hace avanzar.'},

  (()=>{const R=20,L=[[0,'20 N en contra','frena'],[10,'10 N en contra','frena más despacio'],[20,'0 N','sigue a '+ve('velocidad constante')],[30,'10 N a favor',ac('acelera')]]
     .map(x=>({F:x[0],pasos:[fz(x[1]),x[2]]}));
   /* recorrido de la caja en cada caso: hasta dónde llega (px) y cómo cambia su velocidad */
   const FIN=[0,45,90,110],EASE=[u=>1-(1-u)*(1-u),u=>1.5*u-.5*u*u*u,u=>u,u=>u*u],INI=-90;
   return{id:'b4-tabla',sub:'2',ep:'2',parte:1,kick:K2,titulo:'Ya se mueve. ¿Y ahora?',min:7,solo:1,ej:L,ejHasta:0,cmin:3,
   g:['La caja ya se está moviendo hacia la derecha y el rozamiento vale 20 N. Fila a fila, con «Paso ▶»: primero la resultante, después qué le pasa. Antes de destapar cada fila, que voten.','Fila clave, la de 20 N: resultante cero y sigue a velocidad constante. Para mantener la velocidad basta con igualar el rozamiento.','Al cuaderno: qué es, las dos frases y el dibujo con 20 N y 20 N.'],
   cuerpo:(r,st)=>{const k=st?st.cur:0,S=L.map((_,j)=>ES(L,j,r,st)),e=S[k],c=L[k];
     const tabla='<div class="scroll"><table class="t wrap" style="width:100%"><tr><th>Empujón F</th><th>Resultante</th><th>¿Qué le pasa?</th></tr>'+
       L.map((x,j)=>'<tr data-ek="'+j+'" style="cursor:pointer"'+(S[j].act?' class="ud-hl"':j===k&&r<1?' aria-current="true"':'')+'><td>'+(j===k&&r<1?'▶ ':'')+fz(x.F+' N')+'</td>'+
         x.pasos.map((p,i)=>'<td>'+oc(S[j].n>i,p,'span')+'</td>').join('')+'</tr>').join('')+'</table></div>';
     return dos(figCaja({W:640,max:30,F:c.F,Fr:R,mov:1,res:e.n>=1?c.F-R:null,dx:e.ok?FIN[k]:INI}),
       '<p class="preg">La caja <b>ya se mueve</b> hacia la derecha. Rozamiento: '+fz('20 N')+'.</p>'+tabla+
       oc(r>=1,'<p class="box xl">Para seguir igual, basta con <b>igualar</b> el rozamiento.</p>')+(r>=1||!!st&&L.every((x,j)=>ES(L,j,r,st).ok)?U.rep(1).replace('Repetir la animación','Ver los cuatro casos de seguido').replace('↻ Repetir','▶ De seguido'):''),460,500)},
   anim:(el,r,st)=>{if(!st)return null;const pon=(k,u)=>{const g=el.querySelector('g.mv');if(g)g.setAttribute('transform','translate('+(INI+(FIN[k]-INI)*EASE[k](u)).toFixed(1)+' 0)')};
     const k0=st.cur,v0=st.n[k0];let parar=r<1?A.corre('b4-tabla-'+k0,v0,()=>v0===2?{dur:3500,cada:(x,u)=>pon(k0,u)}:null):null;
     /* con la tabla destapada, los cuatro casos uno detrás de otro */
     const b=el.querySelector('[data-rep]');
     const fig=k=>{const s=el.querySelector('svg');if(s)s.outerHTML=figCaja({W:640,max:30,F:L[k].F,Fr:R,mov:1,res:L[k].F-R,dx:INI});el.querySelectorAll('tr[data-ek]').forEach((tr,j)=>tr.classList.toggle('ud-hl',j===k))};
     if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.tramos(L.map((x,k)=>({dur:3500,cada:(y,u)=>{if(u===0)fig(k);pon(k,u)}})),1500);if(ev.detail)b.blur()};
     return f=>{if(parar)parar(f)}},
   rev:[''],
   cuad:C('2.1 El rozamiento',[
       ['Rozamiento',['se opone a que una superficie <b>deslice</b> sobre otra','si está quieto, vale lo mismo que el empujón']],
       ['Si ya se mueve',['<b>igualarlo</b> basta para seguir a '+ve('velocidad constante'),'superarlo solo hace falta para arrancar o '+ac('acelerar')]]],
     figCaja({max:20,F:20,Fr:20,mov:1,res:0})),
   nota:'Verificado: resultante = F − 20 N → −20, −10, 0 y +10 N. Cuando la caja se para, el rozamiento de deslizamiento desaparece. Error típico: «con 20 N contra 20 N se para». Aquí nace el ítem de argumentación del examen.'}})(),

  {id:'b4-quieto',sub:'2',ep:'2',parte:1,kick:K2,titulo:'Empujas y no se mueve',min:4,solo:1,
   g:['Que contesten antes de destapar: ¿cuánto vale el rozamiento? Muchos dirán cero o «más que 50».','Quieto: la resultante es cero, así que el rozamiento vale lo mismo que el empujón, 50 N.','Con 80 N y sigue quieto: ahora vale 80 N. El rozamiento de un cuerpo quieto se ajusta a lo que empujas.'],
   /* al destapar, cada armario hace su tramo; «Repetir», con los dos a la vista, hace los dos seguidos */
   anim:(el,r)=>{const pinta=(s,v)=>{const c=el.querySelector(s);if(c)c.innerHTML=figCaja({max:80,F:v,Fr:v,res:0,txt:'armario'})};
     const parar0=U.anima(el,'b4-quieto',r,2500,(e,u)=>pinta(r>=2?'.q2':'.q1',Math.round(r>=2?50+30*u:50*u))),b=el.querySelector('[data-rep]');
     if(r<2||!b)return parar0;let parar=null;const q2=el.querySelector('.q2');
     b.onclick=ev=>{parar0(true);if(parar)parar(false);parar=A.reloj({dur:5500,cada:u=>{pinta('.q1',Math.round(50*U.seg(u,0,.4)));if(q2)q2.style.visibility=u<.6?'hidden':'';pinta('.q2',Math.round(50+30*U.seg(u,.6,1)))}});if(ev.detail)b.blur()};
     return f=>{parar0(f);if(parar)parar(f)}},
   cuerpo:r=>'<p class="preg">Empujas un armario con '+fz('50 N')+' y no se mueve. ¿Cuánto vale el rozamiento?</p>'+
     dos('<div class="q1">'+figCaja({max:80,F:50,Fr:r>=1?50:null,res:r>=1?0:null,txt:'armario'})+'</div>'+oc(r>=1,'<p class="xl">'+fz('50 N')+': la resultante es 0.</p>')+UDH.H.clave(r>=2,'<b>Quieto</b>: el rozamiento iguala al empujón'),
       oc(r>=2,'<p class="preg">Ahora empujas con '+fz('80 N')+' y sigue quieto.</p><div class="q2">'+figCaja({max:80,F:80,Fr:80,res:0,txt:'armario'})+'</div><p class="xl">Rozamiento: '+fz('80 N')+'.</p>'))+U.rep(r>=1),
   rev:['',''],
   nota:'Verificado: 50 − 50 = 0 N y 80 − 80 = 0 N. No decir que hay un valor fijo de rozamiento: quieto, iguala al empujón (hasta un límite, sin fórmula en este curso).'},

  U.video({sub:'2',ep:'2',parte:1,kick:K2},{id:'b4-amigo-v',yt:'ObwkVxMdYRA',titulo:'Vídeo: un coche sobre hielo',min:2,
   preg:'Pisa el freno y gira el volante. ¿Por qué el coche no obedece?',
   aviso:'Los rótulos están en japonés: se ve sin sonido.',
   idea:'En el hielo casi no hay rozamiento: las ruedas resbalan y el coche sigue como iba.',
   g:['Hasta ahora el rozamiento frenaba la caja. ¿Qué pasa si falta? Que miren las ruedas y hacia dónde va el coche.',
     'Sin rozamiento no se puede ni frenar ni girar. Abre la pregunta de la página siguiente.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio.'}),

  (()=>{const L=[['andar sin resbalar','desgasta las suelas'],['frenar y girar','calienta los motores'],['sujetar objetos','frena lo que queremos mover']].map(x=>({x,pasos:['']}));
   return{id:'b4-amigo',sub:'2',ep:'2',parte:1,kick:K2,titulo:'¿Amigo o enemigo?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Antes de destapar cada fila, que propongan una ayuda y un perjuicio. Con «Paso ▶», una fila cada vez.','Andar: el pie empuja el suelo hacia atrás y el suelo empuja el pie hacia delante. Ahí el rozamiento va a favor del movimiento.'],
   cuerpo:(r,st)=>{const S=L.map((_,j)=>ES(L,j,r,st));
     return'<p class="preg">¿El rozamiento es siempre malo?</p>'+dos(
       '<div class="scroll"><table class="t wrap xl" style="width:100%"><tr><th>Nos ayuda a…</th><th>Nos perjudica porque…</th></tr>'+
         L.map((it,j)=>'<tr data-ek="'+j+'"'+(S[j].act?' class="ud-hl"':'')+'>'+it.x.map(t=>'<td>'+oc(S[j].ok,t,'span')+'</td>').join('')+'</tr>').join('')+'</table></div>',
       oc(r>=1,figPie()+'<p class="box" style="font-size:1.45rem">Sin rozamiento no podrías dar un paso.</p>'),520,420)},
   rev:[''],
   nota:'Verificado: sin cuentas. No hace falta nombrar el par acción-reacción. Error típico: «el rozamiento siempre va en contra del movimiento».'}})(),

  {id:'b4-bis1',sub:'2',ep:'2',parte:1,kick:'2. ¿Seguimos?',titulo:'A velocidad constante',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada con A, B, C o D. No corrijas todavía.','Respuesta: B. A = cree que hace falta más que el rozamiento; C = cree que ya lleva impulso; D = cree que sin acelerar no hay fuerzas.','Resultante cero: sigue igual. Si han fallado muchos, volver a la tabla.'],
   cuerpo:r=>'<p class="preg">Una caja se mueve a '+ve('velocidad constante')+'. El rozamiento es de '+fz('20 N')+'. ¿Con qué fuerza la empujan?</p>'+
     dos(ops(['más de 20 N','20 N','menos de 20 N','0 N'],1,r>=1),figCaja({max:20,F:r>=1?20:null,Fr:20,mov:1,res:r>=2?0:null}),300,420)+
     oc(r>=2,'<p class="box" style="font-size:1.45rem">'+ve('Velocidad constante')+': la resultante es 0, así que el empujón <b>iguala</b> al rozamiento.</p>'),
   rev:['',''],
   nota:'Verificado: 20 − 20 = 0 N. Formativa: no se registra.'},

  U.juego({sub:'2',ep:'2',parte:1,kick:K2},{id:'b4-juego',url:'trineo.html#r2',titulo:'Juego: siempre igual',min:3,
   g:['En clase, solo este reto. Vota la clase, marca lo más votado y prueba. Arranca con más de 40 N y, en marcha, baja a 40 N.'],
   nota:'Verificado: 40 − 40 = 0 N. Va detrás de la bisagra porque da su respuesta. Con 40 N desde parado no arranca: el rozamiento iguala al empujón.'}),

  U.video({sub:'3',ep:'3',parte:2,kick:K3},{id:'b4-mesa-v',yt:'1Sn_AjdAso0',titulo:'Vídeo: una regla que se comba',min:2,
   preg:'¿Por qué se comba la regla?',
   idea:'La empujan hacia abajo y se deforma. ¿Empujará ella hacia arriba?',
   g:['Que digan quién empuja a la regla y qué le pasa. Aquí la deformación se ve sin ayuda.',
     'Deja abierta la segunda pregunta: la responde la animación, con una regla y una mesa.'],
   nota:'Vídeo sin ver entero: comprobar antes de clase el segundo de inicio.'}),

  U.anim3d({sub:'3',ep:'3',parte:2,kick:K3},{id:'b4-mesa-3d',nombre:'mesa',titulo:'Animación: ¿la mesa hace fuerza?',min:3,
   g:['Que voten: de los tres apoyos, ¿cuáles empujarán el libro hacia arriba?',
     'El muelle se aplasta mucho y la regla se comba. La mesa parece igual.',
     'Con la lupa se ve que la mesa también se comba, muy poco.',
     'Los tres empujan el libro con 8 N, lo mismo que pesa.',
     'Lo que sostiene un objeto se deforma, aunque no se note, y lo empuja.'],
   nota:'Verificado: libro de 8 N, 8 N hacia arriba en los tres apoyos. La votación se hace aquí; la página siguiente la explica por escalones.'}),

  {id:'b4-mesa',sub:'3',ep:'3',parte:2,kick:K3,titulo:'¿La mesa hace fuerza?',min:3,solo:1,
   g:['Aprieta un muelle y pregunta quién empuja a quién. El muelle empuja la mano: se nota.','Libro sobre una regla apoyada por los extremos: se comba, y por eso empuja el libro hacia arriba.','Libro sobre la mesa. Que lo expliquen ellos: ¿por qué hace fuerza la mesa?','Sí. La mesa también se comba, tan poco que no se ve. Sobre un libro de 8 N empuja con 8 N.'],
   cuerpo:r=>{const t=(v,f,c)=>oc(v,f+'<p class="xl" style="text-align:center">'+c+'</p>');
     return'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:1.4rem;align-items:start">'+
       t(true,figMuelle(),'Aprietas un muelle')+t(r>=1,figRegla(),'La regla se comba')+
       t(r>=2,r>=3?F4.mesa({P:8,ver:1}):figLibro(),r>=3?'<b>Sí</b>: la mesa empuja':'Libro sobre la mesa')+'</div>'},
   rev:['','',''],
   nota:'Verificado: libro de 8 N, la mesa empuja con 8 N. Error típico: «la mesa no hace fuerza, solo estorba». No hace falta el nombre «normal».'},

  (()=>{const L=[['Lámpara colgada',v=>F4.colgado({ver:v,l:90,hueco:1}),'peso abajo y cable arriba','resultante 0: se compensan'],
     ['Libro en la mesa',v=>F4.mesa({ver:v,l:90,hueco:1}),'peso abajo y mesa arriba','resultante 0: se compensan'],
     ['Bloque que sube a '+ve('velocidad constante'),v=>F4.colgado({mov:1,ver:v,l:90,hueco:1}),'peso abajo y cable arriba','resultante 0: sigue subiendo igual']]
     .map(x=>({q:x[0],fig:x[1],pasos:[x[2],x[3]]}));
   return{id:'b4-equil',sub:'3',ep:'3',parte:2,kick:K3,titulo:'En equilibrio',min:5,solo:1,ej:L,ejHasta:0,cmin:3,
   g:['Tres casos. Con «Paso ▶»: primero qué fuerzas hay, después cuánto vale la resultante.','Definición. Insiste: en equilibrio se puede estar quieto o moviéndose en línea recta a velocidad constante.','Al cuaderno: la definición y la lámpara con sus dos flechas iguales.'],
   cuerpo:(r,st)=>'<p class="preg">¿Qué fuerzas actúan y cuánto vale la resultante?</p>'+cols(tarjetas(L.map((x,j)=>({q:x.q+x.fig(ES(L,j,r,st).n?1:0),pasos:x.pasos})),r,st),400)+
     oc(r>=1,'<p class="box xl">Un cuerpo está en <b>equilibrio</b> cuando la resultante es 0. Puede estar quieto <b>o</b> en MRU.</p>'),
   rev:[''],
   cuad:C('3.1 El equilibrio',[
       ['Equilibrio',['la resultante es 0','las fuerzas se compensan']],
       ['Puede estar',['quieto','o en MRU ('+ve('velocidad constante')+')']]],
     F4.colgado({ver:1})),
   nota:'Verificado: sin cuentas. Error típico: «si se mueve, no está en equilibrio».'}})(),

  U.ejPag({sub:'3',ep:'3',parte:2,kick:K3},{id:'b4-lampara',titulo:'La lámpara',min:4,
   q:'Una lámpara de '+nb('2 kg')+' cuelga quieta de un cable (g = '+nb('9,8 m/s²')+'). ¿Cuánto vale la tensión T del cable?',
   fig:hecho=>F4.colgado({m:2,ver:hecho?1:0}),
   pasos:['m = '+nb('2 kg')+', g = '+nb('9,8 m/s²'),'P = m · g; está quieta, así que T = P','P = '+nb('2 kg')+' · '+nb('9,8 m/s²')+' = '+fz('19,6 N'),fz('T = 19,6 N')+', hacia arriba'],
   mas:r=>oc(r>=1,'<p class="box xl">Si se corta el cable, solo queda el peso: '+ac('acelera')+' hacia abajo.</p>'),
   g:['Lee el enunciado y deja un minuto. Después, los cuatro pasos con «Paso ▶».','¿Y si se corta el cable? Que contesten antes de leer: queda solo el peso y la lámpara acelera hacia abajo.'],
   nota:'Verificado: 2 · 9,8 = 19,6 N. Error típico: dar la tensión en kg.'}),

  (()=>{const L=[[1000,'T = P','resultante 0','velocidad constante o quieto',1],[1200,'T mayor que P','200 N hacia arriba',ac('acelera')+' hacia arriba',0],[800,'T menor que P','200 N hacia abajo',ac('acelera')+' hacia abajo',0]]
     .map(x=>({F:x[0],v:x[4],q:x[1],pasos:[fz(x[2]),x[3]]}));
   return{id:'b4-grua',sub:'3',ep:'3',parte:2,kick:K3,titulo:'La grúa',min:4,solo:1,ej:L,ejHasta:0,
   g:['Antes de nada, la pregunta, a mano alzada: ¿la tensión es mayor que el peso? Luego los tres casos con «Paso ▶».','A velocidad constante la tensión es igual al peso, también subiendo. Mayor que el peso solo mientras acelera hacia arriba.'],
   cuerpo:(r,st)=>'<div style="display:flex;flex-wrap:wrap;gap:0 1.4rem;align-items:center;justify-content:space-between"><p class="preg">Una grúa sube una carga a '+ve('velocidad constante')+'. ¿La fuerza del cable es mayor que el peso?</p>'+U.rep(r>=1||!!st&&L.some((x,j)=>ES(L,j,r,st).ok))+'</div>'+oc(r>=1||!!st&&st.n.some(n=>n>0),cols(tarjetas(L.map((x,j)=>({q:x.q+figCable(x.F,x.v,ES(L,j,r,st).ok),pasos:x.pasos})),r,st),400))+
     oc(r>=1,'<p class="box" style="font-size:1.45rem">No: <b>igual</b> al peso. Subir a velocidad constante no pide más fuerza que estar quieto.</p>'),
   rev:[''],
   anim:(el,r,st)=>{if(!st)return null;const card=el.querySelectorAll('.ud-card'),mueve=ks=>({dur:2000,cada:u=>ks.forEach(k=>card[k]&&cuadroCable(card[k],L[k].F,u))});
     const k=st.cur,v=st.n[k];let parar=r>0?null:A.corre('b4-grua-'+k,v,()=>v===2?mueve([k]):null);
     const b=el.querySelector('[data-rep]');if(b)b.onclick=ev=>{if(parar)parar(true);parar=A.reloj(mueve([0,1,2].filter(j=>ES(L,j,r,st).ok)));if(ev.detail)b.blur()};
     return f=>{if(parar)parar(f)}},
   nota:'Verificado: 1.200 − 1.000 = 200 N y 1.000 − 800 = 200 N. Con T menor que P, si la carga iba subiendo, frena.'}})(),

  {id:'b4-bis2',sub:'3',ep:'3',parte:2,kick:'3. ¿Seguimos?',titulo:'El libro quieto',min:3,solo:1,
   g:['Bisagra de reserva, a mano alzada con A, B, C o D.','Respuesta: C. Quieto: las fuerzas se compensan. A = «quieto, sin fuerzas»; B = «la mesa no hace fuerza»; D = «el peso tiene que ganar para que no se levante».'],
   cuerpo:r=>'<p class="preg">Un libro de '+fz('8 N')+' está quieto en la mesa. ¿Qué fuerzas actúan sobre él?</p>'+
     dos(ops(['ninguna','solo el peso','el peso y 8 N hacia arriba','el peso y otra menor hacia arriba'],2,r>=1)+UDH.H.clave(r>=1,'<b>Quieto</b>: las fuerzas se compensan'),F4.mesa({P:8,ver:r>=1?1:0}),420,320),
   rev:[''],
   nota:'Verificado: 8 − 8 = 0 N. Formativa: no se registra.'},

  ...(()=>{const B={sub:'2',ep:'2',parte:2,kick:K2,alu:1},G=['Primero en el cuaderno; después se comprueba con «Paso ▶».','Resuelto.'];
   return[{id:'b4-practica-a',titulo:'Rozamiento (1 de 3)',min:2,q:'Un trineo va a '+ve('velocidad constante')+' con '+fz('30 N')+' de rozamiento. ¿Cuánto vale la fuerza del tiro?',fig:()=>F4.caja({F:[-30],n:['Fᵣ'],mov:1}),
       pasos:[fz('Fᵣ = 30 N')+', '+ve('velocidad constante'),'F = Fᵣ, porque la resultante es '+fz('0 N'),'F = '+fz('30 N'),fz('F = 30 N')+' hacia delante'],nota:'Verificado: 30 N, en el sentido del movimiento.'},
     {id:'b4-practica-b',titulo:'Rozamiento (2 de 3)',min:2,q:'Una caja de '+nb('20 kg')+' recibe '+fz('70 N')+' de empuje y '+fz('40 N')+' de rozamiento. ¿Qué aceleración lleva?',fig:()=>F4.caja({F:[70,-40],n:['F','Fᵣ'],m:20,mov:1}),
       pasos:['m = '+nb('20 kg')+', '+fz('F = 70 N')+', '+fz('Fᵣ = 40 N'),ac('a')+' = '+fr('resultante','m'),ac('a')+' = '+fr(fz('70 N')+' − '+fz('40 N'),nb('20 kg')),ac('a')+' = '+fr(fz('30 N'),nb('20 kg'))+' = '+ac('1,5 m/s²')],nota:'Verificado: '+fr('70 − 40','20')+' = 1,5 m/s². Usa la 2.ª ley.'},
     {id:'b4-practica-c',titulo:'Rozamiento (3 de 3)',min:1,q:'Dejas de empujar un carro que tiene '+fz('15 N')+' de rozamiento. ¿Qué le pasa?',fig:()=>F4.caja({F:[-15],n:['Fᵣ'],mov:1}),
       pasos:[fz('Fᵣ = 15 N')+', ya no hay empuje','resultante = fuerzas a favor − fuerzas en contra',fz('0 N')+' a favor y '+fz('15 N')+' en contra',fz('15 N')+' en contra: <b>frena</b>'],nota:'Verificado: 15 N en contra del movimiento.'}]
     .map(e=>U.ejPag(B,Object.assign({g:G},e)))})(),

  ...(()=>{const B={sub:'3',ep:'3',parte:2,kick:K3,alu:1},G=['Primero en el cuaderno; después se comprueba con «Paso ▶».','Resuelto.'],g=' (g = '+nb('9,8 m/s²')+')';
   return[{id:'b4-practica2-a',titulo:'Equilibrio (1 de 2)',q:'Una maceta de '+nb('3 kg')+' cuelga quieta. ¿Qué fuerza hace la cuerda?'+g,fig:()=>F4.colgado({m:3}),
       pasos:['m = '+nb('3 kg')+', g = '+nb('9,8 m/s²'),'cuerda = P = m · g (está quieta)','P = '+nb('3 kg')+' · '+nb('9,8 m/s²'),fz('29,4 N')+' hacia arriba'],nota:'Verificado: 3 · 9,8 = 29,4 N.'},
     {id:'b4-practica2-b',titulo:'Equilibrio (2 de 2)',q:'Un bloque de '+nb('300 kg')+' sube a '+ve('velocidad constante')+'. ¿Qué fuerza hace el cable?'+g,fig:()=>F4.colgado({m:300,mov:1}),
       pasos:['m = '+nb('300 kg')+', g = '+nb('9,8 m/s²'),'cable = P = m · g (velocidad constante)','P = '+nb('300 kg')+' · '+nb('9,8 m/s²'),fz('2.940 N')+' hacia arriba'],nota:'Verificado: 300 · 9,8 = 2.940 N.'}]
     .map(e=>U.ejPag(B,Object.assign({min:2,g:G},e)))})()

 ]});
})();
