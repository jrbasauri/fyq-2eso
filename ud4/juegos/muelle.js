/* El muelle: peso, constante y longitud sin carga. Longitudes en cm; antes de usar k se pasan a m.
   Datos, física, condiciones y pistas: comprobados aparte; no cambiarlos sin volver a comprobar los retos. */
import {TIN,CF,CX,LINEA,suave,mez,pieza,grupo,caj,cil,muelle,P,recta,flecha,texto,juego,g2,f,esU,W} from '../animaciones/arena.js?v=20261226a';
const $=i=>document.getElementById(i);
const nf=(x,d=2)=>{const s=(+x.toFixed(d)).toString().split('.');return s[0].replace(/\B(?=(\d{3})+$)/g,'.')+(s[1]?','+s[1]:'')};
const N0=x=>nf(x,0);

/* ================= B. EL MUELLE =================
   Estado E: F (N), k (N/m), L0 (cm). XL: alargamiento máximo sin quedar deformado (cm). */
const XL=8;
const FB={
  pasa:E=>E.F*100>XL*E.k,                      // ¿supera el límite elástico?
  p:E=>FB.pasa(E)?.5*(E.F*100/E.k-XL):0,       // deformación que queda al quitar el peso (cm), valor supuesto
  x:E=>E.F*100/E.k+FB.p(E),                    // alargamiento con el peso (cm)
  L:E=>E.L0+FB.x(E),                           // lo que mide con el peso (cm)
  Lsin:E=>E.L0+FB.p(E)                         // lo que mide después de quitarlo (cm)
};
const marca=(E,M)=>{const d=FB.L(E)-M;return'Mide '+nf(FB.L(E))+' cm. '+(d<0?'Faltan ':'Se pasa ')+nf(Math.abs(d))+' cm.'};
const DEFORMADO=E=>'Se ha alargado más de 8 cm: ha pasado el límite elástico. Quita el peso y verás que ya no mide '+E.L0+' cm. Coge un muelle nuevo.';
const MUELLE={
 mandos:{F:{min:0,max:20,paso:1},k:{min:100,max:500,paso:100},L0:{min:8,max:20,paso:1}},
 retos:[
 {n:'1. Lo que crece',q:'Un muelle mide 14 cm sin carga. Le cuelgas 8 N y mide 18 cm. ¿Cuánto se ha alargado?',
  o:['18 cm','4 cm','32 cm'],b:1,
  c:['18 cm es lo que mide, no lo que se ha alargado.',,'Hay que restar: 18 cm − 14 cm = 4 cm.'],
  h:'Cuelga los mismos 8 N. Cambia la longitud sin carga para que el muelle mida 20 cm.',
  M:20,f:{F:8,k:200},ini:{L0:14},libres:['L0'],
  ok:E=>!FB.pasa(E)&&E.F*100===(20-E.L0)*E.k,
  fin:'Sin carga mide 16 cm y se alarga 4 cm: 16 cm + 4 cm = 20 cm. Lo que mide no es lo que se alarga.',
  pista:E=>E.L0===20?'Sin carga ya mide 20 cm. Al colgar el peso se alarga 4 cm más.':marca(E,20)+' Se ha alargado 4 cm, como antes.'},
 {n:'2. Hasta la marca',q:'Un muelle mide 14 cm sin carga y 16 cm con 4 N. ¿Con qué peso medirá 20 cm?',
  o:['5 N','8 N','12 N'],b:2,
  c:['Has comparado lo que mide. Compara lo que se alarga: de 2 cm a 6 cm.','4 cm más no son 4 N más: para cada 2 cm hacen falta 4 N.'],
  h:'Cuelga el peso que lleva el muelle a la marca de 20 cm.',
  M:20,f:{k:200,L0:14},ini:{F:4},libres:['F'],
  ok:E=>!FB.pasa(E)&&E.F*100===(20-E.L0)*E.k,
  fin:'De 2 cm a 6 cm es el triple de alargamiento, y hace falta el triple de peso: 3 · 4 N = 12 N.',
  pista:E=>E.F===0?'Sin peso no se alarga: mide 14 cm.':'Con '+E.F+' N se alarga '+nf(FB.x(E))+' cm. '+marca(E,20)},
 {n:'3. Más rígido',q:'Con 6 N, un muelle de k = 100 N/m se alarga 6 cm. ¿Cuánto se alargará con 6 N otro de k = 300 N/m?',
  o:['18 cm','6 cm','2 cm'],b:2,
  c:['Más k es más rígido: se alarga menos, no más.','El peso es el mismo, pero el muelle no: con más k se alarga menos.'],
  h:'Con 6 N, haz que el muelle mida 14 cm. Solo puedes cambiar k.',
  M:14,f:{F:6,L0:12},ini:{k:100},libres:['k'],
  ok:E=>!FB.pasa(E)&&E.F*100===(14-E.L0)*E.k,
  fin:'Con el triple de k, la tercera parte de alargamiento: 2 cm en lugar de 6 cm. Mide 12 cm + 2 cm = 14 cm.',
  pista:E=>'Con k = '+E.k+' N/m se alarga '+nf(FB.x(E))+' cm. '+marca(E,14)+(FB.L(E)>14?' ¿Hace falta un muelle más rígido o menos?':' Es demasiado rígido.')},
 {n:'4. Sin pasarse',q:'Este muelle, de k = 200 N/m, queda deformado si se alarga más de 8 cm. ¿Cuál es el mayor peso que aguanta?',
  o:['8 N','16 N','1.600 N'],b:1,
  c:['8 son los centímetros, no los newtons: 200 N/m · 0,08 m = 16 N.',,'Faltaba pasar a metros: 200 N/m · 0,08 m = 16 N.'],
  h:'Cuelga el mayor peso que aguanta y haz que mida 25 cm. Cambia el peso y la longitud sin carga.',
  M:25,f:{k:200},ini:{F:8,L0:14},libres:['F','L0'],
  ok:E=>E.F*100===XL*E.k&&E.L0+XL===25,
  fin:'Con 16 N se alarga 8 cm, justo hasta el límite elástico, y 17 cm + 8 cm = 25 cm. Con más peso no recuperaría su forma.',
  pista:E=>E.F<16?'Con '+E.F+' N se alarga '+nf(FB.x(E))+' cm. Aguanta más peso: puede alargarse hasta 8 cm.':'Es el mayor peso que aguanta. '+marca(E,25)+' Cambia la longitud sin carga.'},
 {n:'Juego libre',h:'Cuelga 8 N y después 12 N, que es 1,5 · 8 N. ¿El alargamiento también se multiplica por 1,5?',f:{},ini:{F:8,k:200,L0:14},libre:1}]
};
/* pista que se enseña en el muelle: primero, si ha quedado deformado */
const pistaB=(x,E)=>FB.pasa(E)?DEFORMADO(E):x.pista(E);


/* ---------- escena: motor «Arena de dibujos» de las animaciones. 1 unidad = 5 cm; el cero, en el enganche (y = 0) ---------- */
const esc=$('esc');
/* en el móvil, las cuentas van debajo de la escena para no tapar el muelle */
const estrecho=matchMedia('(max-width:700px)'),coloca=()=>{const c=$('cuentas'),d=$('datos');if(estrecho.matches)esc.after(d,c);else{$('arriba').prepend(c);esc.append(d)}};estrecho.addEventListener('change',coloca);coloca();
const Y=cm=>-cm/5,ROJO='#b3261e';let IZ=-3.9,DE=3.7;/* bordes del tablero: se ensancha para que quepan los rótulos */
const crea=S=>{const o={};pieza(caj(3,.3,.7,.04),'oscuro',S,0,.2,0);
  o.m=[1,2,3,4,5].map(k=>muelle(S,0,0,9,.34,.04+k*.008,2.8));/* más k, alambre más grueso */
  /* pesas: de 5 N (gruesas) y de 1 N (finas), colgadas de una varilla */
  o.p=grupo(S);o.v=pieza(cil(.035,1,.01),'oscuro',o.p,0,0,0,.015);
  o.g5=[...Array(4)].map(()=>pieza(cil(.5,.33,.06),'pesa',o.p,0,0,0,.022));o.g1=[...Array(4)].map(()=>pieza(cil(.36,.11,.03),'caja',o.p,0,0,0,.018));
  /* bandeja: sostiene el peso y lo baja despacio */
  o.b=grupo(S);pieza(caj(1.15,.12,.8,.05),'rojo',o.b,0,-.06,0);o.pie=pieza(cil(.06,1,.02),'metal',S,0,0,-.1,.015);return o};

/* ---------- estado ---------- */
const E={F:8,k:200,L0:14};
/* fase: listo (la mano sostiene), baja, colgado, sube, deformado (ya sin peso) */
let r=0,pred=null,hecho=false,fase='listo',s=0,roto=false,puntos=[],sucio=true,cae=32;
const R_=MUELLE.retos,hechos=new Set(),quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=(a,b)=>`<span class="q"><span>${a}</span><span>${b}</span></span>`;
/* número y unidad juntos, y ninguna cuenta partida de línea */
const junta=t=>t.replace(/(\d) (cm|N|m\/s|m|kg|s)(?![\wáéíóú])/g,'$1\u00a0$2').replace(/ ([·=+−]) /g,'\u00a0$1\u00a0');
const di=(t,c)=>{t=junta(t);const e=$('fb');if(e.textContent!==t)e.textContent=t;e.className=c||''};
const AVISO='Modelo simplificado: el muelle no pesa y el peso se cuelga despacio. Cada muelle real tiene su propio límite elástico.',LIBRE=' Aquí k y la longitud sin carga se eligen por separado. En un muelle real, k también depende de cuántas vueltas tiene.';
const jugando=()=>R_[r].libre||pred!==null;
const nav=()=>{$('retos').innerHTML=R_.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const mandos=()=>{const x=R_[r];for(const[k,u]of[['F','N'],['k','N/m'],['L0','cm']]){const i=$('i'+k),fijo=k in x.f;i.value=E[k];i.disabled=fijo||!jugando()||roto&&fase!=='listo';$('l'+k).classList.toggle('fijo',fijo);i.nextElementSibling.textContent=E[k]+'\u00a0'+u;i.setAttribute('aria-valuetext',E[k]+' '+u)}
  const b=$('go');b.textContent=fase==='colgado'?'Quitar el peso':fase==='deformado'?'Muelle nuevo':fase==='baja'?'Colgando…':fase==='sube'?'Quitando…':'Colgar';b.disabled=fase==='baja'||fase==='sube';document.querySelector('footer').classList.toggle('espera',!jugando())};
const vuelve=()=>{fase='listo';s=0;roto=false;sucio=true;mandos()};
const reto=i=>{r=i;hecho=false;pred=null;puntos=[];const x=R_[i];Object.assign(E,x.ini,x.f);nav();
  $('que').textContent=junta(x.libre?x.h:x.q);$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  $('rt').classList.remove('falta');di(x.libre?'':'Elige tu hipótesis: ¿qué crees que pasará? Después lo compruebas.');$('aviso').textContent=AVISO+(x.libre?LIBRE:'');
  history.replaceState(null,'',i<4?'#r'+(i+1):location.pathname);vuelve()};
/* al terminar de bajar el peso */
const colgado=()=>{fase='colgado';const x=R_[r];roto=FB.pasa(E);mandos();
  if(x.libre){if(puntos.some(p=>p.k!==E.k))puntos=[];puntos.push({k:E.k,x:FB.x(E),F:E.F});
    if(roto)di(DEFORMADO(E),'no');else if(E.F===12&&E.k===200&&E.L0===14)di('Sí: de 4 cm a 6 cm. Lo que mide, no: de 18 cm a 20 cm. Ahora pásate del límite elástico y quita el peso.');else di('');return}
  if(roto){di(DEFORMADO(E),'no');return}
  if(hecho)return;
  if(x.ok(E)){hecho=true;hechos.add(r);nav();di('¡Conseguido! '+x.fin+(pred===x.b?' Tu predicción era correcta.':' Habías dicho «'+x.o[pred]+'». '+x.c[pred]),'ok');
    $('ops').innerHTML=`<button type="button" data-s="${r+1}">Siguiente: ${R_[r+1].n}</button>`}
  else di(pistaB(x,E),'no')};
const arriba=()=>{if(roto)fase='deformado';else{fase='listo'}s=0;mandos()};
$('go').onclick=()=>{if(!jugando())return;if(fase==='listo'){fase='baja';s=0;if(quieto()){s=1;colgado()}else mandos()}
  else if(fase==='colgado'){fase='sube';s=1;if(quieto()){s=0;arriba()}else mandos()}
  else if(fase==='deformado')vuelve();sucio=true};
/* sin hipótesis, tocar los mandos no juega: señala las opciones */
const avisa=()=>{const e=$('rt');e.classList.remove('falta');di('');void e.offsetWidth;e.classList.add('falta');di('Antes de empezar, elige una de estas tres hipótesis.');e.scrollIntoView({block:'nearest'})};
document.querySelector('footer').onclick=()=>{if(!jugando())avisa()};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);$('ops').querySelector('button')?.focus();return}
  $('rt').classList.remove('falta');pred=+b.dataset.o;$('que').textContent=junta(R_[r].h);$('ops').innerHTML='';di('Tu predicción: '+R_[r].o[pred]+'.');mandos();sucio=true;$('go').focus()};
for(const k of['F','k','L0'])$('i'+k).oninput=e=>{E[k]=+e.target.value;vuelve()};
const volver=()=>{if(parent!==self)parent.postMessage({tipo:'recurso-volver'},location.origin);else location.href='../'};
$('volver').onclick=volver;addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();volver()}});
addEventListener('hashchange',()=>{const i=+location.hash.slice(2)-1;if(i>=0&&i<4&&i!==r)reto(i)});

/* ---------- dibujo ---------- */
const cuentas=()=>{const c=$('cuentas');c.hidden=fase!=='colgado'||roto;if(c.hidden)return;
  const xm=E.F/E.k,h=`<p>x = ${q('F','k')} = ${q(E.F+' N',E.k+' N/m')} = ${nf(xm,3)} m = ${nf(xm*100)} cm</p>`;if(c.innerHTML!==h)c.innerHTML=h};
const graf=()=>{const c=$('graf');c.hidden=!R_[r].libre;if(c.hidden)return;const k=Math.min(devicePixelRatio,2),W=c.clientWidth,H=c.clientHeight,g=c.getContext('2d');if(c.width!==Math.round(W*k)){c.width=Math.round(W*k);c.height=Math.round(H*k)}
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);const fs=Math.max(11,W*.05),x0=fs*2,y0=H-fs*2.5,w=W-x0-fs,h=y0-fs*1.7,xm=Math.max(10,Math.ceil(Math.max(0,...puntos.map(p=>p.x))/5)*5);
  g.font=`700 ${fs}px Calibri,Carlito,sans-serif`;g.fillStyle='#c2410c';g.textAlign='left';g.fillText('F (N)',fs*.3,fs*1.1);g.fillStyle='#1d4ed8';g.textAlign='right';g.fillText('alargamiento x (cm)',W-fs*.3,H-fs*.35);
  g.fillStyle='#1a2733';g.textAlign='right';g.fillText('20',x0-4,y0-h+fs*.35);g.fillText('0',x0-4,y0+fs*.3);g.textAlign='center';for(let i=0;i<=xm;i+=5)g.fillText(i,x0+i/xm*w,y0+fs*1.1);
  g.strokeStyle='#1a2733';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y0-h);g.lineTo(x0,y0);g.lineTo(x0+w,y0);g.stroke();
  g.fillStyle='#c2410c';for(const p of puntos){g.beginPath();g.arc(x0+p.x/xm*w,y0-p.F/20*h,fs*.28,0,7);g.fill()}};
const ALTO=()=>{const a=Math.floor(E.F/5),b=E.F%5;return .3+a*.37+b*.13+.03};
/* lo que se ve ahora: L, lo que mide el muelle; ver, si ya hay medida; ab, hasta dónde llega la regla (cm) */
const ahora=()=>{const p=FB.p(E),base=fase==='sube'||fase==='deformado'?E.L0+p:E.L0,L=base+(FB.L(E)-base)*(fase==='colgado'?1:fase==='baja'||fase==='sube'?suave((s-.25)/.6):0);return{p,base,L,ver:fase==='colgado'||fase==='deformado',x:fase==='deformado'?p:FB.x(E)}};
const mueve=o=>{const{base,L}=ahora(),alto=ALTO();o.m.forEach((m,i)=>{m.visible=E.k===(i+1)*100;if(m.visible){m.geometry.userData.largo(L/5);m.position.y=Y(L)}});
  let y=-.3;o.g5.forEach((m,i)=>{m.visible=i<Math.floor(E.F/5);if(m.visible){m.position.y=y-.185;y-=.37}});o.g1.forEach((m,i)=>{m.visible=i<E.F%5;if(m.visible){m.position.y=y-.065;y-=.13}});o.v.scale.y=alto-.03;o.v.position.y=-(alto-.03)/2;
  /* la bandeja sube el peso (s de 0 a 0,25), lo baja colgado (hasta 0,85) y se aparta */
  const ab=-cae/5+.3,q=fase==='colgado'?1:fase==='baja'||fase==='sube'?s:0,b=q<.25?mez(ab,Y(base)-alto,suave(q*4)):q<.85?Y(L)-alto:mez(Y(L)-alto,ab,suave((q-.85)/.15));
  o.p.visible=o.b.visible=o.pie.visible=E.F>0;o.p.position.y=q<.25?b+alto:Y(L);o.b.position.y=b;const h=Math.max(.02,b-.12+cae/5+.5);o.pie.scale.y=h;o.pie.position.y=b-.12-h/2;o.b.visible=o.pie.visible=E.F>0&&q<1};
const atras=()=>{/* tablero con una línea por centímetro */
  const p=P(IZ,.02),q=P(DE,-cae/5),y=P(0,.62)[1];g2.fillStyle='#f3effa';g2.strokeStyle=LINEA;g2.lineWidth=4;g2.beginPath();g2.roundRect(p[0],y,q[0]-p[0],q[1]-y,f*.4);g2.fill();g2.stroke();
  for(let c=0;c<cae-.5;c++){const h=P(0,Y(c))[1],d=c%5===0;recta([p[0]+f*1.7,h],[q[0]-f*.3,h],d?'#a99bcb':'#ddd5ee',d?2:1);if(d)texto([[''+c,TIN]],p[0]+f*1.45,h,{al:'right',fondo:false,z:f*.9})}
  texto('cm',p[0]+f*.95,P(0,.3)[1],{fondo:false,z:f*.75})};
const capa=()=>{const{L,p,ver,x}=ahora(),M=jugando()?R_[r].M:0,lim=E.L0+XL,ray=(cm,c,g,d)=>recta(P(-.75,Y(cm)),P(1.25,Y(cm)),c,g,d);
  ray(E.L0,CX,2.5);ray(lim,ROJO,3,[9,6]);if(M)ray(M,TIN,4);
  /* nombres de las líneas, a la derecha y sin pisarse */
  const N=[];if(W>=600&&fase!=='deformado'&&M!==E.L0)N.push([E.L0,'cinta',CX]);if(M)N.push([M,M===lim?'marca y límite: '+M+' cm':'marca: '+M+' cm',TIN]);if(M!==lim)N.push([lim,'límite elástico',ROJO]);
  N.sort((a,b)=>a[0]-b[0]);let u=-1e9;for(const[cm,t,c]of N){const h=P(0,Y(cm))[1],y=Math.max(h,u+f*1.4);u=y;if(y>h+1)recta(P(1.25,Y(cm)),[P(1.4,0)[0],y],c,2);texto([[t,c]],P(1.4,0)[0],y,{al:'left'})}
  /* cuánto mide sin carga y cuánto se ha alargado */
  flecha(P(-.95,0),P(-.95,Y(E.L0)),CX);texto([['sin carga: '+E.L0+' cm',CX]],P(-1.1,0)[0],P(0,Y(E.L0/2))[1],{al:'right'});
  if(ver&&x>0){flecha(P(-.68,Y(E.L0)),P(-.68,Y(E.L0+x)),CX);texto([[(fase==='deformado'?'queda: ':'se ha alargado: ')+nf(x)+' cm',CX]],P(-.85,0)[0],Math.max(P(0,Y(E.L0+x/2))[1],P(0,Y(E.L0/2))[1]+f*1.4),{al:'right'})}
  if(fase==='colgado'&&E.F>0){const y=Y(L)-.3,b=P(.78,y-.3-E.F/16);flecha(P(.78,y),b,CF);texto([['peso = '+E.F+' N',CF]],b[0]+f*.6,Math.max(b[1]-f*.3,u+f*1.4),{al:'left'})}
  o5()};
/* «5 N» escrito en cada pesa gruesa */
let ob;const o5=()=>{if(ob.p.visible)ob.g5.forEach(m=>{if(m.visible)texto([['5 N','#fff']],P(0,0)[0],P(0,ob.p.position.y+m.position.y-.05,.5)[1],{fondo:false,z:Math.min(f*.85,esU*.27)})})};
const marco=()=>{const w=esc.clientWidth,h=esc.clientHeight,z=w<600?12.5:Math.min(26,h*.044),e=Math.min(h/(cae/5+.87),(w-22.5*z)/2.7);anim.letra=z/e;IZ=-.95-13*z/e;DE=1.4+9.5*z/e;return[IZ-.15,DE+.15,-cae/5-.12,.75]};
const anim={letra:.27,oblicua:[0,.24,0],crea:S=>ob=crea(S),mueve,atras,capa,marco};
let dibuja;try{dibuja=juego(anim)}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
const pinta=()=>{const fin=Math.max(32,Math.ceil(FB.L(E)+ALTO()*5+3));cae+=(fin-cae)*(quieto()?1:.12);if(Math.abs(cae-fin)>.05)sucio=true;else cae=fin;
  dibuja();
  const dat=fase==='deformado'?[`Sin carga, antes: ${E.L0} cm`,`Ahora mide: ${nf(FB.Lsin(E))} cm`]:[`Sin carga: ${E.L0} cm`,`Se ha alargado: ${fase==='colgado'?nf(FB.x(E))+' cm':'?'}`,`Mide: ${fase==='colgado'?nf(FB.L(E))+' cm':'?'}`];
  const h=dat.map(d=>`<span>${d}</span>`).join('');if($('datos').innerHTML!==h)$('datos').innerHTML=h;
  cuentas();graf()};
new ResizeObserver(()=>{sucio=true}).observe(esc);
let ant=0;
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;
  if(fase==='baja'){s=Math.min(1,s+dt/2.2);sucio=true;if(s>=1)colgado()}
  else if(fase==='sube'){s=Math.max(0,s-dt/1.8);sucio=true;if(s<=0)arriba()}
  if(sucio){sucio=false;pinta()}requestAnimationFrame(bucle)};
self.juego={E,reto,corre(){if(fase==='baja'){s=1;colgado()}else if(fase==='sube'){s=0;arriba()}sucio=true},hechos,fb:()=>$('fb').textContent,fase:()=>fase};
const h0=+location.hash.slice(2)-1;reto(h0>=0&&h0<4?h0:0);requestAnimationFrame(bucle);
