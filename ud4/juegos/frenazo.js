/* El frenazo con mandos y retos. Metros y segundos. t = 0: el parachoques toca el muro.
   Datos, física, condiciones y pistas: comprobados aparte; no cambiarlos sin volver a comprobar los retos. */
import {T,V as v3,M,LINEA,CF,CVE,pieza,grupo,caj,cil,esf,sombra,P,recta,flecha,texto,juego,g2,f,esU,W,H,ox,oy} from '../animaciones/arena.js?v=20261226a';
const $=i=>document.getElementById(i);
const nf=(x,d=2)=>{const s=(+x.toFixed(d)).toString().split('.');return s[0].replace(/\B(?=(\d{3})+$)/g,'.')+(s[1]?','+s[1]:'')};
const N0=x=>nf(x,0);

/* ================= A. EL FRENAZO =================
   Estado E: v (m/s), m (kg), ts (0,01 s, mando), cin (true/false). Sin cinturón el tiempo es 0,02 s. */
const FA={
  ts:E=>E.cin?E.ts:2,
  a:E=>E.v*100/FA.ts(E),                       // m/s²
  F:E=>E.m*E.v*100/FA.ts(E),                   // N
  /* escena: el coche no depende del cinturón. Con 15 m/s y 0,10 s da lo mismo que la muestra */
  HUECO:.55,
  coche:E=>{const t=E.ts/100,D=E.v*t/2,rel=Math.min(.4*D,.45),apl=D-rel;return{D,rel,apl,TC:2*apl/E.v}},
  contacto:E=>{const{apl,TC}=FA.coche(E),H=FA.HUECO;return apl<=H?(H+apl)/E.v:Math.sqrt(2*H*TC/E.v)}
};
const FRENAZO={
 mandos:{v:{min:5,max:20,paso:1},m:{min:40,max:100,paso:10},ts:{min:3,max:12,paso:1},cin:{lista:[false,true]}},
 retos:[
 {n:'1. ¿Quién empuja?',q:'El coche choca y se para. ¿Quién empuja al maniquí hacia delante?',
  o:['La fuerza del choque','La fuerza de la inercia','Nadie: sigue a la velocidad que llevaba'],b:2,
  c:['El choque frena al coche, no empuja al maniquí.','La inercia no es una fuerza: es seguir como iba.'],
  h:'Choca dos veces, sin cinturón y con cinturón. Busca qué frena al maniquí en cada choque.',
  f:{v:15,m:60,ts:10},ini:{cin:false},libres:['cin'],
  ok:(E,V)=>V.con&&V.sin,                      // V: choques terminados en este reto
  fin:'Nadie ha empujado al maniquí hacia delante. Seguía a 15 m/s hasta que algo lo frenó: el salpicadero en 0,02 s o el cinturón en 0,1 s.',
  pista:(E,V)=>V.sin?'Lo ha frenado el salpicadero en 0,02 s, con 45.000 N hacia atrás. Ahora choca con cinturón.':'Lo ha frenado el cinturón en 0,1 s, con 9.000 N hacia atrás. Ahora choca sin cinturón.'},
 {n:'2. Más tiempo',q:'El maniquí tarda 0,03 s en pararse. Si tarda el triple, ¿cómo será la fuerza que lo frena?',
  o:['La misma: va igual de rápido','El triple','La tercera parte'],b:2,
  c:['La velocidad es la misma, pero la pierde en más tiempo.','Es al revés: con más tiempo, menos fuerza.'],
  h:'Con 0,03 s, la fuerza es de 30.000 N. Cambia solo el tiempo hasta que sea de 10.000 N.',
  f:{v:15,m:60,cin:true},ini:{ts:3},libres:['ts'],
  ok:E=>E.m*E.v*100===10000*E.ts,
  fin:'De 0,03 s a 0,09 s es el triple de tiempo, y la fuerza baja a la tercera parte: de 30.000 N a 10.000 N.',
  pista:E=>'Con '+nf(E.ts/100)+' s, la fuerza es de '+N0(FA.F(E))+' N. '+(FA.F(E)>10000?'Aún es demasiada. ¿Hace falta más tiempo o menos?':'Te has pasado: prueba con algo menos de tiempo.')},
 {n:'3. Más deprisa',q:'El maniquí va a 5 m/s. Si va a 15 m/s y tarda lo mismo en pararse, ¿cómo será la fuerza que lo frena?',
  o:['La misma','El triple','Mayor, pero menos del triple'],b:1,
  c:['Tiene que perder más velocidad en el mismo tiempo.',,'Con el mismo tiempo, la fuerza crece en la misma proporción que la velocidad.'],
  h:'Busca la velocidad más alta con la que la fuerza no pasa de 7.200 N.',
  f:{m:60,ts:10,cin:true},ini:{v:5},libres:['v'],
  ok:E=>E.m*E.v*100<=7200*E.ts&&E.m*(E.v+1)*100>7200*E.ts,
  fin:'A 5 m/s eran 3.000 N y a 12 m/s son 7.200 N. A 15 m/s, el triple que a 5 m/s, serían 9.000 N: también el triple.',
  pista:E=>'A '+E.v+' m/s, la fuerza es de '+N0(FA.F(E))+' N. '+(FA.F(E)>7200?'Pasa del límite: baja la velocidad.':'No pasa del límite, pero puede ir más rápido.')},
 {n:'4. El límite',q:'Con 60 kg, 15 m/s y 0,1 s, la fuerza es de 9.000 N. Si el maniquí tiene 90 kg y lo demás no cambia, ¿cuál es la fuerza?',
  o:['9.000 N','9.030 N','13.500 N'],b:2,
  c:['Con más masa hace falta más fuerza para frenarlo en el mismo tiempo.','No se suma: 90 kg es 1,5 · 60 kg, y la fuerza es 1,5 · 9.000 N.'],
  h:'Maniquí de 90 kg. Haz que la fuerza no pase de 9.000 N sin bajar de 11 m/s.',
  f:{m:90,cin:true},ini:{v:15,ts:10},libres:['v','ts'],
  ok:E=>E.v>=11&&E.m*E.v*100<=9000*E.ts,
  fin:'Con más tiempo y menos velocidad, menos fuerza. El cinturón da tiempo; la velocidad la elige quien conduce.',
  pista:E=>E.v<11?'Va a '+E.v+' m/s. El reto pide 11 m/s o más.':'La fuerza es de '+N0(FA.F(E))+' N: pasa de 9.000 N. '+(E.ts<12?'Prueba con más tiempo.':'El tiempo ya es el máximo: baja un poco la velocidad.')},
 {n:'Juego libre',h:'Cambia lo que quieras. ¿De cuántas formas puedes bajar la fuerza a la tercera parte?',f:{},ini:{v:15,m:60,ts:10,cin:true},libre:1}]
};


/* ---------- escena: motor «Arena de dibujos» de las animaciones ----------
   Mz: plano del maniquí, que se ve de frente y sin deformar. El lado cercano del coche está cortado. */
const esc=$('esc'),Mz=-.32,Z=.78;
Object.assign(M,{asfalto:['#8a86b4',.86],ladrillo:['#e8875a',.68],ladrillo2:['#cf6c45',.60]});
const caps=(rr,c,p,a,b)=>{const d=v3(0,0,0).subVectors(b,a),m=pieza(new T.CapsuleGeometry(rr,d.length(),8,20),c,p,0,0,0,.016);m.position.addVectors(a,b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize());return m};
const crea=(S,papel)=>{const o={};
  if(!papel){pieza(new T.BoxGeometry(40,.02,3.4),'asfalto',S,0,-.012,-.2,0);pieza(new T.BoxGeometry(40,.4,.04),'canto',S,0,-.22,1.5,0);for(let i=-8;i<9;i++)pieza(new T.BoxGeometry(.7,.012,.09),'blanco',S,i*1.6,.004,1.2,0)}
  else pieza(new T.BoxGeometry(papel==='v'?6.4:11,.05,.04),'canto',S,0,-.03,1,0);
  for(let i=0;i<5;i++)for(let k=0;k<3;k++)pieza(caj(.55,.31,.72,.03),(i+k)%2?'ladrillo':'ladrillo2',S,2.45+.275,.16+i*.315,-.75+k*.73,.02);
  /* coche */
  const a=o.auto=grupo(S),A=(w,h,d,x,y,z,n='rojo',rr=.04)=>pieza(caj(w,h,d,rr),n,a,x,y,z,.022);
  A(3,.1,2*Z,-.25,.3,0,'oscuro');A(3,.72,.1,-.25,.68,-Z);A(.1,.72,2*Z,-1.75,.68,0);A(2.25,.1,.4,-.37,1.64,-Z+.17);
  for(const[x,g]of[[-1.62,-.46],[-.45,0],[.98,.74]]){const m=A(.1,g>.5?.86:.72,.1,x,1.32,-Z);m.rotation.z=g}
  A(3,.2,.1,-.25,.38,Z);
  o.morro=grupo(a,1.25);pieza(caj(1.2,.66,2*Z,.13),'rojo',o.morro,.6,.63,0,.022);pieza(caj(.07,.17,.3,.03),'cinta',o.morro,1.17,.68,Z-.3,.014);pieza(caj(.02,.17,.3,.01),'cinta',o.morro,1.18,.68,-Z+.3,.014);
  o.rue=[[-1.15,Z-.02],[-1.15,-Z],[1.72,Z-.02],[1.72,-Z]].map(([x,z])=>{const g=grupo(a,x,.33,z);const m=pieza(cil(.33,.24,.07),'oscuro',g,0,0,0,.022);m.rotation.x=Math.PI/2;pieza(caj(.36,.09,.04,.015),'metal',g,0,0,.13,.01);pieza(caj(.09,.36,.04,.015),'metal',g,0,0,.13,.01);return g});
  A(.56,.15,.5,0,.5,Mz,'pesa');const res=A(.14,.78,.5,-.32,.9,Mz,'pesa');res.rotation.z=.12;A(.11,.2,.28,-.38,1.4,Mz,'pesa');
  o.salp=A(.5,.24,.62,.95,.93,Mz,'oscuro');sombra(S,0,1,1);const so=S.children.at(-1);a.add(so);so.position.set(-.1,.012,0);so.scale.set(2,.95,1);
  /* maniquí, con la diana de los muñecos de choque */
  const c=o.cad=grupo(a),t=o.tor=grupo(c),Y='caja';
  for(const q of[-1,1]){caps(.075,Y,c,v3(.02,0,q*.1),v3(.42,.05,q*.1));caps(.06,Y,c,v3(.44,.03,q*.1),v3(.52,-.3,q*.1));pieza(caj(.22,.08,.1,.03),'oscuro',c,.57,-.35,q*.1,.014);
    caps(.05,Y,t,v3(0,.48,q*.2),v3(.12,.25,q*.22));caps(.045,Y,t,v3(.13,.24,q*.22),v3(.36,.2,q*.18))}
  const pe=pieza(new T.CapsuleGeometry(.13,.36,8,24),Y,t,0,.3,0,.016);pe.scale.z=1.35;pieza(cil(.05,.12,.02),'oscuro',t,0,.6,0,.01);
  const cb=pieza(esf(.15),Y,t,0,.77,0,.018);cb.scale.set(1,1.1,1);for(let k=0;k<4;k++){const d=pieza(new T.CircleGeometry(.07,10,k*Math.PI/2,Math.PI/2),k%2?'blanco':'canto',t,.02,.78,.153,0);d.castShadow=false}
  o.cinta=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:LINEA,side:T.DoubleSide}));o.cinta.frustumCulled=false;a.add(o.cinta);return o};
/* cinturón: una banda del asiento al pecho, por el hombro, y otra sobre la cadera */
const ponCinta=({auto,tor,cinta})=>{auto.updateMatrixWorld(true);const T3=p=>auto.worldToLocal(tor.localToWorld(v3(...p))),pos=[],idx=[],N=v3(.45,.35,.8).normalize();
  for(const Q of[[v3(-.33,1.3,-.14),...[[-.09,.56,.12],[.02,.545,.16],[.11,.43,.17],[.165,.28,.11],[.17,.14,0],[.12,.05,-.12]].map(T3)],[v3(-.12,.55,-.05),...[[.02,.1,.215],[.12,.11,.17],[.185,.12,.05],[.18,.12,-.1]].map(T3)]]){
    const c=new T.CatmullRomCurve3(Q,false,'centripetal'),n=40,b=pos.length/3;for(let i=0;i<=n;i++){const p=c.getPoint(i/n),w=c.getTangent(i/n).cross(N).normalize().multiplyScalar(.034);pos.push(p.x-w.x,p.y-w.y,p.z-w.z,p.x+w.x,p.y+w.y,p.z+w.z);if(i<n){const a=b+2*i;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}}
  cinta.geometry.dispose();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);cinta.geometry=g};

/* ---------- estado ---------- */
const E={v:15,m:60,ts:10,cin:true};
let r=0,pred=null,hecho=false,u=0,anda=false,visto=false,lanzado=false,dur=8,primero=true,vista=1,mez=[0,1,0],sucio=true;
let V={},hist=[];const hechos=new Set();
const R_=FRENAZO.retos,quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=N0;
const q=(a,b)=>`<span class="q"><span>${a}</span><span>${b}</span></span>`;
/* instante (s) para cada punto u de la animación */
const inicio=()=>-1.5/E.v;
/* en el móvil, las cuentas van debajo de la escena para no tapar el coche */
const estrecho=matchMedia('(max-width:700px)'),coloca=()=>{const c=$('cuentas');if(estrecho.matches)esc.after(c);else $('arriba').append(c)};estrecho.addEventListener('change',coloca);coloca();
const tiempo=()=>u<.25?inicio()+u/.25*(-.02-inicio()):-.02+(u-.25)/.75*.2;
const coche=t=>{const{apl,TC}=FA.coche(E);return t<=0?[E.v*t,E.v]:t<TC?[E.v*t-E.v/TC/2*t*t,E.v-E.v/TC*t]:[apl,0]};
const cuerpo=t=>{const t0=E.cin?0:FA.contacto(E),d=FA.ts(E)/100,s=t-t0;
  return s<=0?[E.v*t,E.v,0]:s<d?[E.v*t0+E.v*s-E.v/d/2*s*s,E.v-E.v/d*s,E.m*E.v/d]:[E.v*t0+E.v*d/2,0,0]};

/* ---------- textos de la escena ---------- */
const nom=()=>{const v=E.v,t=nf(E.ts/100);return[
  E.cin?'¿Notas que algo te empuja? Mira al maniquí y piensa quién le hace esa fuerza.':'Ahora nada te sujeta. ¿Quién empuja al maniquí hacia el salpicadero?',
  `Nadie. El coche se para y el maniquí sigue a ${v} m/s, hasta que el ${E.cin?'cinturón':'salpicadero'} lo frena.`,
  E.cin?`La fuerza que lo frena va hacia atrás: la hace el cinturón, durante ${t} s.`:'La fuerza que lo frena va hacia atrás: la hace el salpicadero en solo 0,02 s.'][vista]};
const AVISO='Modelo simplificado: tiempos supuestos, fuerza constante y sin airbag. Los límites son del juego, no indican que un choque sea seguro.',REAL=' En un coche real no se eligen por separado: con el mismo espacio para frenar, a más velocidad se tarda menos y la fuerza crece aún más.';
/* con «≈» cuando la división no sale exacta, para que la cuenta escrita cuadre */
const ig=x=>Math.abs(x*100-Math.round(x*100))<1e-6?'= '+nf(x):'≈ '+nf(x);
const limite=()=>r===2?7200:r===3?9000:0;
const cuentas=()=>{const F=FA.F(E),lim=limite(),tope=lim*2;
  let h=visto?`<p>a = ${q('v','t')} = ${q(E.v+' m/s',nf(FA.ts(E)/100)+' s')} ${ig(FA.a(E))} m/s²</p><p style="color:#c2410c"><b>F = m · a = ${E.m} kg · ${nf(FA.a(E))} m/s² ${Math.abs(F-Math.round(F))<1e-6&&Math.abs(FA.a(E)*100-Math.round(FA.a(E)*100))<1e-6?'=':'≈'} ${N(F)} N</b></p>`:'<p style="color:#c2410c"><b>F = ?</b></p>';
  if(lim)h+=`<div id="med" role="img" aria-label="Medidor de fuerza; límite ${N(lim)} N"><i style="width:${visto?Math.min(100,F/tope*100):0}%"></i><b style="left:50%"></b></div><p>Límite: ${N(lim)} N</p>`;
  if(hist.length)h+=hist.map(s=>`<p>${s}</p>`).join('');
  const e=$('cuentas');if(e.innerHTML!==h)e.innerHTML=h};
/* número y unidad juntos, y ninguna cuenta partida de línea */
const junta=t=>t.replace(/(\d) (cm|N|m\/s|m|kg|s)(?![\wáéíóú])/g,'$1\u00a0$2').replace(/ ([·=+−]) /g,'\u00a0$1\u00a0');
const di=(s,c)=>{s=junta(s);const e=$('fb');if(e.textContent!==s)e.textContent=s;e.className=c||''};

/* ---------- mandos y retos ---------- */
const nav=()=>{$('retos').innerHTML=R_.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const jugando=()=>R_[r].libre||pred!==null;
const mandos=()=>{const x=R_[r];
  for(const k of['v','m','ts']){const i=$('i'+k),fijo=k in x.f||(k==='ts'&&!E.cin),val=k==='ts'?FA.ts(E):E[k];
    i.value=val;i.disabled=fijo||!jugando();$('l'+k).classList.toggle('fijo',fijo);i.nextElementSibling.textContent=k==='v'?val+'\u00a0m/s':k==='m'?val+'\u00a0kg':nf(val/100)+'\u00a0s';i.setAttribute('aria-valuetext',i.nextElementSibling.textContent)}
  document.querySelectorAll('[data-c]').forEach(b=>{b.setAttribute('aria-pressed',!!+b.dataset.c===E.cin);b.disabled='cin'in x.f||!jugando()});
  document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===vista));
  document.querySelector('footer').classList.toggle('espera',!jugando())};
/* la escena vuelve al principio: el resultado se oculta */
const vuelve=()=>{u=0;anda=false;visto=false;lanzado=false;sucio=true;mandos()};
const reto=i=>{r=i;hecho=false;pred=null;V={};hist=[];primero=true;const x=R_[i];Object.assign(E,{cin:true},x.ini,x.f);vista=i===0?0:1;nav();
  $('que').textContent=junta(x.libre?x.h:x.q);$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  $('rt').classList.remove('falta');di(x.libre?'':'Elige tu hipótesis: ¿qué crees que pasará? Después lo compruebas.');$('aviso').textContent=AVISO+(i>=2?REAL:'');
  history.replaceState(null,'',i<4?'#r'+(i+1):location.pathname);vuelve()};
/* se llama una vez, cuando acaba la animación de un choque */
const acaba=()=>{lanzado=false;visto=true;primero=false;const x=R_[r];V[E.cin?'con':'sin']=1;
  const dato=(r===1?'t = '+nf(E.ts/100)+' s':r===2?'v = '+E.v+' m/s':r===0?(E.cin?'con':'sin')+' cinturón':'v = '+E.v+' m/s, t = '+nf(FA.ts(E)/100)+' s')+': F = '+N(FA.F(E))+' N';
  hist=[dato,...hist.filter(s=>s!==dato)].slice(0,3);
  if(x.libre||hecho)return;
  if(x.ok(E,V)){hecho=true;hechos.add(r);nav();di('¡Conseguido! '+x.fin+(pred===x.b?' Tu predicción era correcta.':' Habías dicho «'+x.o[pred]+'». '+x.c[pred]),'ok');
    $('ops').innerHTML=`<button type="button" data-s="${r+1}">Siguiente: ${R_[r+1].n}</button>`}
  else di(x.pista(E,V),r===0?'':'no')};
/* sin hipótesis, tocar los mandos no juega: señala las opciones */
const avisa=()=>{const e=$('rt');e.classList.remove('falta');di('');void e.offsetWidth;e.classList.add('falta');di('Antes de empezar, elige una de estas tres hipótesis.');e.scrollIntoView({block:'nearest'})};
document.querySelector('footer').onclick=()=>{if(!jugando())avisa()};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);$('ops').querySelector('button')?.focus();return}
  $('rt').classList.remove('falta');pred=+b.dataset.o;$('que').textContent=junta(R_[r].h);$('ops').innerHTML='';di('Tu predicción: '+R_[r].o[pred]+'.');if(r===0)vista=1;mandos();sucio=true;$('go').focus()};
for(const k of['v','m','ts'])$('i'+k).oninput=e=>{E[k]=+e.target.value;vuelve()};
$('cint').onclick=e=>{const b=e.target.closest('button');if(b){E.cin=!!+b.dataset.c;vuelve()}};
$('go').onclick=()=>{if(!jugando())return;if(anda)anda=false;else{if(u>=1||!lanzado&&u===0){u=0;lanzado=true;dur=primero?8:4}
    if(quieto()){u=1;if(lanzado)acaba()}else anda=true}sucio=true};
$('t').oninput=e=>{anda=false;u=e.target.value/1000;sucio=true;if(u>=1&&lanzado)acaba()};
$('vistas').onclick=e=>{const b=e.target.closest('button');if(b){vista=+b.dataset.v;mandos();sucio=true}};
const volver=()=>{if(parent!==self)parent.postMessage({tipo:'recurso-volver'},location.origin);else location.href='../'};
$('volver').onclick=volver;addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();volver()}});
addEventListener('hashchange',()=>{const i=+location.hash.slice(2)-1;if(i>=0&&i<4&&i!==r)reto(i)});

/* ---------- dibujo ---------- */
const mueve=o=>{const t=tiempo(),[X]=coche(t),[B]=cuerpo(t),rel=B-X,apl=t>0?X:0;
  o.auto.position.x=X;o.morro.scale.x=1-apl/1.2;o.rue[2].position.x=o.rue[3].position.x=Math.min(1.72-.1*apl/.45,2.1-apl);o.rue.forEach(w=>w.rotation.z=-X/.33);
  const kc=E.cin?.3:.75;o.cad.position.set(-.02+kc*rel,.66,Mz);o.tor.rotation.z=.1-Math.asin(Math.max(-.95,Math.min(.95,(1-kc)*rel/.45)));
  o.salp.position.x=.95+(E.cin?0:Math.max(0,rel-FA.HUECO));o.cinta.visible=E.cin;if(E.cin)ponCinta(o);o.auto.updateMatrixWorld(true);ch=o.tor.localToWorld(v3(0,.45,0))};
let ch=v3(0,1,0);const papel=[];
const atras=()=>{/* colinas y casas lejanas, quietas */
  const h=(y,al,c,k)=>{g2.fillStyle=c;g2.beginPath();g2.moveTo(0,H);for(let i=0;i<=W+20;i+=20){const q=(i-ox)/esU;g2.lineTo(i,oy-(y+al*(Math.sin(q*.55+k)+.5*Math.sin(q*1.17+k*2)))*esU)}g2.lineTo(W,H);g2.fill()};
  h(1.9,.2,'#4a2a78',1);g2.fillStyle='#5b338a';[-6.6,-4.7,-2.6,-.5,1.7,3.9,6].forEach((x,i)=>{const w=1.5+i%2*.3,y=1.75+i*7%4*.17,a=P(x,y,Mz),b=P(x+w,.2,Mz),m=P(x+w/2,y+.55,Mz);g2.beginPath();g2.moveTo(a[0]-.1*esU,a[1]);g2.lineTo(...m);g2.lineTo(b[0]+.1*esU,a[1]);g2.lineTo(b[0],a[1]);g2.lineTo(b[0],b[1]);g2.lineTo(a[0],b[1]);g2.lineTo(a[0],a[1]);g2.fill()});
  h(.85,.05,'#6a3f9c',3);g2.fillStyle='#170c33';g2.fillRect(0,P(0,-.4,1.5)[1],W,H)};
/* flechas y rótulos: desde dentro no se enseñan, para que primero se piense */
const capa=()=>{if(mez[0]>.05)return;const t=tiempo(),[X,vx]=coche(t),[B,vb,F]=cuerpo(t),A=(x,y)=>P(x,y,Mz);
  for(const[y,v,n]of[[2.02,vx,'coche'],[2.02+Math.max(.42,f*1.6/esU),vb,'maniquí']]){const x=(n==='coche'?X:B)-.35,a=A(x,y);if(v>0)flecha(a,A(x+v*.06,y),CVE,1);texto([[n+': '+N(v)+' m/s',CVE]],a[0]-f*.4,a[1],{al:'right'})}
  if(F){const L=Math.min(F,50000)/9000*.42,a=A(ch.x-.1,ch.y),b=A(ch.x-.1-L,ch.y);flecha(a,b,CF);
    if(F>50000)for(const d of[-.35,.1]){const x=(a[0]+b[0])/2+d*f;recta([x-f*.2,a[1]+f*.45],[x+f*.2,a[1]-f*.45],'#fff',f*.2)}/* flecha cortada: no cabe entera */
    texto([[(E.cin?'F del cinturón = ':'F del salpicadero = ')+N(F)+' N',CF]],a[0],a[1]+f*1.5,{al:W<600?'center':'right'})}};
/* encuadres: desde dentro (va con el coche), desde la acera y esquema: centro x, centro y, ancho y alto */
const marco=()=>{const as=esc.clientWidth/esc.clientHeight,C=[[.42+coche(tiempo())[0],1.18,2,1.95],[-.1,1.24,6.6,3.5],[.1,1.24,6.4,3.5]];let c=[0,0,0,0];C.forEach((q,i)=>c=c.map((x,j)=>x+mez[i]*q[j]));const[x,y,w,h]=c,a=Math.max(h,w/as);return[x-w/2,x+w/2,y-h/2,y-h/2+a]};
const anim={contorno:.022,letra:.2,oblicua:[.34,.32,Mz],crea:S=>crea(S),mueve,atras,capa,capaEsq:capa,marco,esquema(S,v){const o=crea(S,v?'v':'h');papel.push(o);mueve(o)}};
let dibuja;try{dibuja=juego(anim)}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
const pinta=()=>{const t=tiempo(),q=mez[2]>.5;anim.pasos[0].esq=q;esc.className=q?'esquema':'';if(q)papel.forEach(mueve);dibuja();
  $('t').value=Math.round(u*1000);$('t').disabled=!visto;$('reloj').textContent=t<0?'Antes del choque':t.toFixed(2).replace('.',',')+' s desde el choque';
  $('go').textContent=anda?'Pausa':u>0&&u<1?'Seguir':visto?'Chocar otra vez':'Chocar';
  const verTxt=jugando()&&(r!==0||u>0);$('txt').hidden=!verTxt;if(verTxt){const s=nom();if($('txt').textContent!==s)$('txt').textContent=s}
  cuentas()};
new ResizeObserver(()=>{sucio=true}).observe(esc);
let ant=0;
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;
  if(anda){u=Math.min(1,u+dt/dur);if(u>=1){anda=false;if(lanzado)acaba()}sucio=true}
  const ya=quieto();mez=mez.map((k,i)=>{const m=+(i===vista);if(k===m)return k;sucio=true;const n=ya?m:k+(m-k)*(1-Math.exp(-dt*3.6));return Math.abs(n-m)<.003?m:n});
  if(sucio){sucio=false;pinta()}requestAnimationFrame(bucle)};
self.juego={E,reto,corre(){u=1;anda=false;if(lanzado)acaba();sucio=true},hechos,fb:()=>$('fb').textContent,pon(o){if('u'in o){u=o.u;anda=false}sucio=true}};
const h0=+location.hash.slice(2)-1;reto(h0>=0&&h0<4?h0:0);requestAnimationFrame(bucle);
