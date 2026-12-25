/* El frenazo con mandos y retos. Metros y segundos. t = 0: el parachoques toca el muro.
   Datos, física, condiciones y pistas: comprobados aparte; no cambiarlos sin volver a comprobar los retos. */
import * as T from '../../lib/three-0.188.0.min.js';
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


/* ---------- escena ---------- */
const esc=$('esc');
let R;
try{R=new T.WebGLRenderer({antialias:true})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));esc.prepend(R.domElement);$('msj').remove();
R.shadowMap.enabled=true;R.domElement.setAttribute('role','img');R.domElement.setAttribute('aria-label','Coche con un maniquí que choca contra un muro');
const S=new T.Scene(),cam=new T.PerspectiveCamera(),cielo=new T.Color('#cfe3f2'),blanco=new T.Color('#ffffff');S.background=cielo.clone();
S.add(new T.HemisphereLight('#ffffff','#b9ad98',2.1));
const sol=new T.DirectionalLight('#fff2dc',2.4);sol.position.set(-3,7,6);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-8,right:8,top:6,bottom:-4,far:25});S.add(sol);

/* Cada pieza sabe pasar a dibujo plano: color a celeste, aristas a negro. fondo:1 desaparece en el esquema. */
const mats=[],TINTA='#0b1f3a',PLANO=new T.Color('#eaf2fb');
const malla=(g,color,p,o={})=>{const m=new T.MeshStandardMaterial({color,roughness:o.r??.75,metalness:o.m??0,transparent:true,opacity:o.op??1,side:o.dos?T.DoubleSide:T.FrontSide,map:o.map||null}),
  x=new T.Mesh(g,m);x.castShadow=!o.op;x.receiveShadow=true;p.add(x);
  let l=null;if(!o.fondo&&!o.lisa){l=new T.LineSegments(new T.EdgesGeometry(g,28),new T.LineBasicMaterial({color:TINTA,transparent:true,opacity:0}));x.add(l)}
  mats.push({m,l,x,c:new T.Color(color),op:o.op??1,fondo:o.fondo,map:o.map,fin:o.fin??1});return x};
const caja=(w,h,d,c,p,x,y,z,o)=>{const m=malla(new T.BoxGeometry(w,h,d),c,p,o);m.position.set(x,y,z);return m};

/* calle */
const calle=new T.Group();S.add(calle);
caja(60,.1,30,'#7d8288',calle,0,-.05,12.9,{fondo:1});caja(60,.16,2,'#d9cfbd',calle,0,-.02,-3.1,{fondo:1});caja(60,.1,30,'#a9bd86',calle,0,-.08,-19,{fondo:1});
for(let i=-14;i<8;i++)caja(.5,.012,.1,'#ffffff',calle,i*1.5,.004,1.6,{fondo:1});
[['#dcc8a2',-9,3.6],['#cdb48c',-5.6,4.5],['#e4d5b5',-2.2,3.4],['#d2bd98',1.3,4.8],['#e0ceaa',5,3.7],['#cbb48e',8.6,4.3]].forEach(([c,x,h],i)=>{
  caja(3.3,h,3,c,calle,x,h/2,-6,{fondo:1});
  const t=malla(new T.CylinderGeometry(.01,2.5,.9,4,1),'#b0603c',calle,{fondo:1});t.rotation.y=Math.PI/4;t.position.set(x,h+.45,-6);
  for(const a of[-.85,.85]){caja(.62,.9,.06,'#5d5147',calle,x+a,h-1,-4.49,{fondo:1})}
  caja(.8,1.7,.06,i%2?'#6b4a2f':'#41644f',calle,x,.85,-4.49,{fondo:1})});
const muro=new T.Group();S.add(muro);
for(let f=0;f<5;f++)for(let k=0;k<4;k++)caja(.55,.31,.72,['#b98a6a','#c59a7a','#ad7d5e'][(f+k*2)%3],muro,2.45+.28,.16+f*.32,-1.3+k*.74+(f%2?.18:0),{});
caja(12,.02,.02,TINTA,S,0,.0,.9,{fin:1,lisa:1}).material.opacity=0;const suelo=mats.at(-1);suelo.op=0;

/* coche: se corta el lado cercano para ver dentro */
const auto=new T.Group();S.add(auto);const ROJO='#c43c35',Z=.78;
const sil=new T.Shape();[[-1.75,.3],[-1.8,.95],[-1.45,1.62],[.7,1.62],[1.25,1.02],[1.25,.3]].forEach(([x,y],i)=>i?sil.lineTo(x,y):sil.moveTo(x,y));
const vent=(...p)=>{const h=new T.Path();p.forEach(([x,y],i)=>i?h.lineTo(x,y):h.moveTo(x,y));sil.holes.push(h)};
vent([-1.55,1],[-1.32,1.52],[-.5,1.52],[-.5,1]);vent([-.4,1],[-.4,1.52],[.62,1.52],[1.08,1]);
const lado=malla(new T.ExtrudeGeometry(sil,{depth:.05,bevelEnabled:false}),ROJO,auto,{r:.35,m:.1});lado.position.z=-Z;
caja(3,.06,2*Z,'#3b3f45',auto,-.25,.3,0);caja(3,.17,.05,ROJO,auto,-.25,.38,Z,{r:.35});
caja(2.15,.05,1,ROJO,auto,-.37,1.62,-Z+.5,{r:.35});caja(.05,.68,2*Z,ROJO,auto,-1.77,.64,0,{r:.35});
const luna=malla(new T.PlaneGeometry(.82,1.3),'#bfe0ee',auto,{op:.28,dos:1,lisa:1,fin:.0});luna.rotation.set(0,Math.PI/2,0);luna.rotation.order='ZYX';luna.rotation.z=.74;luna.position.set(.975,1.32,-.1);
const pilar=caja(.05,.82,.05,ROJO,auto,.975,1.32,-Z+.06);pilar.rotation.z=.742;
const morro=new T.Group();morro.position.x=1.25;auto.add(morro);
const mo=new T.Shape();[[0,.3],[0,1.02],[.95,.9],[1.2,.72],[1.2,.3]].forEach(([x,y],i)=>i?mo.lineTo(x,y):mo.moveTo(x,y));
const mg=new T.ExtrudeGeometry(mo,{depth:2*Z,bevelEnabled:false,steps:1});malla(mg,ROJO,morro,{r:.35,m:.1}).position.z=-Z;
for(const z of[-.55,.55])caja(.05,.14,.26,'#fff3c4',morro,1.19,.6,z,{lisa:1});
const rueda=(p,x,z)=>{const g=new T.Group();g.position.set(x,.33,z);p.add(g);
  const a=malla(new T.CylinderGeometry(.33,.33,.2,32),'#23262a',g);a.rotation.x=Math.PI/2;const b=malla(new T.CylinderGeometry(.18,.18,.22,6),'#c9ced3',g,{m:.4,r:.4});b.rotation.x=Math.PI/2;return g};
const ruedas=[rueda(auto,-1.15,Z-.05),rueda(auto,-1.15,-Z),rueda(auto,1.72,Z-.05),rueda(auto,1.72,-Z)];
const asiento=z=>{caja(.55,.14,.5,'#39506b',auto,.0,.5,z);const r=caja(.13,.75,.5,'#39506b',auto,-.32,.9,z);r.rotation.z=.12;caja(.1,.2,.26,'#39506b',auto,-.38,1.4,z)};
asiento(-.32);
const salp=caja(.5,.22,1.15,'#2f343a',auto,.95,.93,-.14);

/* maniquí */
const man=new T.Group();auto.add(man);const Mz=-.32,PIEL='#e9b44c';
const cadera=new T.Group();man.add(cadera);const tor=new T.Group();cadera.add(tor);
const caps=(r,l,c,p,a,b)=>{const m=malla(new T.CapsuleGeometry(r,l,8,20),c,p,{lisa:0,r:.55});const d=new T.Vector3().subVectors(b,a);m.position.addVectors(a,b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
const v3=(x,y,z)=>new T.Vector3(x,y,z);
const pecho=malla(new T.CapsuleGeometry(.13,.36,8,24),PIEL,tor,{r:.55});pecho.scale.z=1.35;pecho.position.y=.3;
malla(new T.CylinderGeometry(.05,.05,.12,16),'#4a4f55',tor).position.y=.6;
for(const s of[-1,1]){caps(.075,.32,PIEL,cadera,v3(.02,0,s*.1),v3(.42,.05,s*.1));caps(.06,.32,PIEL,cadera,v3(.44,.03,s*.1),v3(.52,-.33,s*.1));caja(.22,.07,.1,'#33383e',cadera,.6,-.37,s*.1);
  caps(.05,.22,PIEL,tor,v3(0,.48,s*.2),v3(.12,.25,s*.22));caps(.045,.2,PIEL,tor,v3(.13,.24,s*.22),v3(.36,.2,s*.18))}
/* cabeza con la diana de los maniquíes de choque */
const cv=document.createElement('canvas');cv.width=512;cv.height=256;const cx=cv.getContext('2d');cx.fillStyle=PIEL;cx.fillRect(0,0,512,256);
for(const X of[128,384]){for(let q=0;q<4;q++){cx.fillStyle=q%2?'#fff':'#111';cx.beginPath();cx.moveTo(X,128);cx.arc(X,128,42,q*Math.PI/2,(q+1)*Math.PI/2);cx.fill()}}
const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
const cab=malla(new T.SphereGeometry(.135,40,28),'#ffffff',tor,{map:tx,r:.5});cab.position.y=.76;cab.scale.set(1,1.12,.95);
/* contorno de las piezas redondas en el esquema */
const cont=[];
const contorno=(m,k)=>{const h=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:TINTA,side:T.BackSide,transparent:true,opacity:0}));h.scale.setScalar(k);m.add(h);cont.push(h.material)};
man.traverse(o=>{if(o.isMesh&&/Capsule|Sphere/.test(o.geometry.type))o.userData.c=1});
const redondas=[];man.traverse(o=>{if(o.userData.c)redondas.push(o)});redondas.forEach(m=>contorno(m,m===cab?1.09:1.1));

/* cinturón */
const cinta=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({color:'#1f2937',roughness:.6,side:T.DoubleSide}));cinta.castShadow=true;auto.add(cinta);
const pt=(x,y,z)=>tor.localToWorld(v3(x,y,z));
const ponCinta=()=>{auto.updateMatrixWorld(true);const P=[v3(-.36,1.5,-.62),...[pt(-.05,.6,-.14),pt(.13,.5,-.08),pt(.175,.34,.02),pt(.17,.16,.12),pt(.1,.04,.215)].map(p=>auto.worldToLocal(p)),v3(-.08,.52,-.04)];
  const c=new T.CatmullRomCurve3(P,false,'centripetal'),n=60,pos=[],idx=[],w=v3(-.35,.75,.75).normalize().multiplyScalar(.032);
  for(let i=0;i<=n;i++){const p=c.getPoint(i/n);pos.push(p.x-w.x,p.y-w.y,p.z-w.z,p.x+w.x,p.y+w.y,p.z+w.z);if(i<n){const a=2*i;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  cinta.geometry.dispose();const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();cinta.geometry=g};

const flecha=(c,r,disc)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c,depthTest:false,transparent:true}),seg=[];for(let i=0;i<(disc?4:1);i++){const s=new T.Mesh(new T.CylinderGeometry(r,r,1,12),m);s.rotation.z=Math.PI/2;s.renderOrder=9;g.add(s);seg.push(s)}
  const p=new T.Mesh(new T.ConeGeometry(r*3.2,r*7,20),m);p.renderOrder=9;g.add(p);S.add(g);
  return{g,pon(x,y,z,L){g.visible=Math.abs(L)>.02;g.position.set(x,y,z);const s=Math.sign(L)||1,q=Math.max(.001,Math.abs(L)-r*7),n=seg.length;
    seg.forEach((e,i)=>{const l=q/n*(disc?.62:1);e.scale.y=l;e.position.x=s*(q/n*i+l/2)});p.rotation.z=-s*Math.PI/2;p.position.x=s*(q+r*3.5)}}};
const fC=flecha('#7e22ce',.02,1),fP=flecha('#7e22ce',.02,1),fF=flecha('#c2410c',.035);
const CAM=[{o:v3(.32,1.05,-.3),d:v3(-.75,.32,1.25),w:2,h:1.35,f:48,co:1},{o:v3(-.1,1,0),d:v3(-.22,.2,1),w:6.6,h:2.9,f:30,co:0},{o:v3(.35,1.08,0),d:v3(0,0,1),w:5.4,h:2.75,f:3,co:0}];
/* marca de corte en la flecha cuando la fuerza es demasiado grande para dibujarla entera */
const corte=new T.Group();S.add(corte);for(const d of[-.04,.04]){const m=new T.Mesh(new T.BoxGeometry(.04,.22,.02),new T.MeshBasicMaterial({color:'#ffffff',depthTest:false,transparent:true}));m.position.x=d;m.rotation.z=-.5;m.renderOrder=10;corte.add(m)}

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
const di=(s,c)=>{const e=$('fb');if(e.textContent!==s)e.textContent=s;e.className=c||''};

/* ---------- mandos y retos ---------- */
const nav=()=>{$('retos').innerHTML=R_.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const jugando=()=>R_[r].libre||pred!==null;
const mandos=()=>{const x=R_[r];
  for(const k of['v','m','ts']){const i=$('i'+k),fijo=k in x.f||(k==='ts'&&!E.cin),val=k==='ts'?FA.ts(E):E[k];
    i.value=val;i.disabled=fijo||!jugando();$('l'+k).classList.toggle('fijo',fijo);i.nextElementSibling.textContent=k==='v'?val+'\u00a0m/s':k==='m'?val+'\u00a0kg':nf(val/100)+'\u00a0s';i.setAttribute('aria-valuetext',i.nextElementSibling.textContent)}
  document.querySelectorAll('[data-c]').forEach(b=>{b.setAttribute('aria-pressed',!!+b.dataset.c===E.cin);b.disabled='cin'in x.f||!jugando()});
  document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===vista));
  $('go').disabled=!jugando()};
/* la escena vuelve al principio: el resultado se oculta */
const vuelve=()=>{u=0;anda=false;visto=false;lanzado=false;sucio=true;mandos()};
const reto=i=>{r=i;hecho=false;pred=null;V={};hist=[];primero=true;const x=R_[i];Object.assign(E,{cin:true},x.ini,x.f);vista=i===0?0:1;nav();
  $('que').textContent=x.libre?x.h:x.q;$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  di(x.libre?'':'Primero elige qué crees que pasará. Luego lo compruebas.');$('aviso').textContent=AVISO+(i>=2?REAL:'');
  history.replaceState(null,'',i<4?'#r'+(i+1):location.pathname);vuelve()};
/* se llama una vez, cuando acaba la animación de un choque */
const acaba=()=>{lanzado=false;visto=true;primero=false;const x=R_[r];V[E.cin?'con':'sin']=1;
  const dato=(r===1?'t = '+nf(E.ts/100)+' s':r===2?'v = '+E.v+' m/s':r===0?(E.cin?'con':'sin')+' cinturón':'v = '+E.v+' m/s, t = '+nf(FA.ts(E)/100)+' s')+': F = '+N(FA.F(E))+' N';
  hist=[dato,...hist.filter(s=>s!==dato)].slice(0,3);
  if(x.libre||hecho)return;
  if(x.ok(E,V)){hecho=true;hechos.add(r);nav();di('¡Conseguido! '+x.fin+(pred===x.b?' Tu predicción era correcta.':' Habías dicho «'+x.o[pred]+'». '+x.c[pred]),'ok');
    $('ops').innerHTML=`<button type="button" data-s="${r+1}">Siguiente: ${R_[r+1].n}</button>`}
  else di(x.pista(E,V),r===0?'':'no')};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);$('ops').querySelector('button')?.focus();return}
  pred=+b.dataset.o;$('que').textContent=R_[r].h;$('ops').innerHTML='';di('Tu predicción: '+R_[r].o[pred]+'.');if(r===0)vista=1;mandos();sucio=true;$('go').focus()};
for(const k of['v','m','ts'])$('i'+k).oninput=e=>{E[k]=+e.target.value;vuelve()};
$('cint').onclick=e=>{const b=e.target.closest('button');if(b){E.cin=!!+b.dataset.c;vuelve()}};
$('go').onclick=()=>{if(anda)anda=false;else{if(u>=1||!lanzado&&u===0){u=0;lanzado=true;dur=primero?8:4}
    if(quieto()){u=1;if(lanzado)acaba()}else anda=true}sucio=true};
$('t').oninput=e=>{anda=false;u=e.target.value/1000;sucio=true;if(u>=1&&lanzado)acaba()};
$('vistas').onclick=e=>{const b=e.target.closest('button');if(b){vista=+b.dataset.v;mandos();sucio=true}};
const volver=()=>{if(parent!==self)parent.postMessage({tipo:'recurso-volver'},location.origin);else location.href='../'};
$('volver').onclick=volver;addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();volver()}});
addEventListener('hashchange',()=>{const i=+location.hash.slice(2)-1;if(i>=0&&i<4&&i!==r)reto(i)});

/* ---------- dibujo ---------- */
const eti=(id,t,p,ver,ab=0)=>{const e=$(id);if(!ver){e.style.visibility='hidden';return}e.textContent=t;const c=p.clone().project(cam),W=esc.clientWidth,H=esc.clientHeight,w=e.offsetWidth,h=e.offsetHeight;
  e.style.visibility='visible';e.style.transform=`translate(${Math.max(4,Math.min(W-w-4,(c.x+1)/2*W-(ab?w/2:w)))}px,${Math.max(4,Math.min(H-h-4,(1-c.y)/2*H-(ab?0:h)))}px)`};
const pinta=()=>{
  const t=tiempo(),[X,vx]=coche(t),[B,vb,F]=cuerpo(t),rel=B-X;
  auto.position.x=X;const apl=t>0?X:0;morro.scale.x=1-apl/1.2;
  ruedas[2].position.x=ruedas[3].position.x=Math.min(1.72-.1*apl/.45,2.1-apl);ruedas.forEach(w=>w.rotation.z=-X/.33);
  const kc=E.cin?.3:.75;cadera.position.set(-.02+kc*rel,.66,Mz);tor.rotation.z=.1-Math.asin(Math.max(-.95,Math.min(.95,(1-kc)*rel/.45)));
  salp.position.x=.95+(E.cin?0:Math.max(0,rel-FA.HUECO));cinta.visible=E.cin;if(E.cin)ponCinta();
  /* cámara: deja sitio arriba y abajo para los paneles */
  const o=v3(0,0,0),d=v3(0,0,0);let w=0,h=0,lf=0;CAM.forEach((c,i)=>{const k=mez[i];if(!k)return;o.addScaledVector(c.o,k);o.x+=k*c.co*X;d.addScaledVector(c.d.clone().normalize(),k);w+=k*c.w;h+=k*c.h;lf+=k*Math.log(c.f)});
  const W=esc.clientWidth,H=esc.clientHeight,as=W/H,f=Math.exp(lf);h=Math.max(h*1.4,w/as);const D=h/2/Math.tan(f*Math.PI/360);o.y+=h*.04;
  cam.fov=f;cam.aspect=as;cam.near=Math.max(.05,D-9);cam.far=D+60;cam.position.copy(o).addScaledVector(d.normalize(),D);cam.lookAt(o);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  /* de escena a esquema */
  const p=mez[2];S.background.copy(cielo).lerp(blanco,p);calle.visible=p<.98;R.shadowMap.enabled=p<.5;sol.castShadow=p<.5;
  for(const q of mats){q.m.opacity=q.fondo?1-p:q.op+(q.fin-q.op)*p;q.m.depthWrite=q.m.opacity>.5;if(q===suelo){q.m.color.set('#000');q.m.emissive.set(TINTA);continue}
    if(q.fondo)continue;q.m.color.copy(q.c).multiplyScalar(1-p);q.m.emissive.copy(PLANO).multiplyScalar(p);if(q.map&&(p>.5)===!!q.m.map){q.m.map=p>.5?null:q.map;q.m.needsUpdate=true}if(q.l){q.l.material.opacity=p;q.l.visible=p>.02}}
  cont.forEach(m=>{m.opacity=p;m.visible=p>.02});
  /* flechas y rótulos: desde dentro no se enseñan, para que primero se piense */
  const ver=mez[0]<.05,EV=.06;fC.g.visible=fP.g.visible=fF.g.visible=corte.visible=false;
  const yC=1.9,yP=2.3,ch=pt(.0,.45,0);
  if(ver){fC.pon(X-.4,yC,0,vx*EV);fP.pon(X+rel-.4,yP,0,vb*EV);
    if(F){const L=Math.min(F,50000)/9000*.42,s=Math.min(1,L/.3);fF.g.scale.set(1,1,1);fF.pon(ch.x,ch.y,ch.z,-L/s);fF.g.scale.set(s,s,s);if(F>50000){corte.visible=true;corte.position.set(ch.x-L*.45,ch.y,ch.z)}}}
  eti('ec','coche: '+N(vx)+' m/s',v3(X-.5,yC-.09,0),ver);eti('ep','maniquí: '+N(vb)+' m/s',v3(X-.5,yP-.09,0),ver);
  eti('ef',(E.cin?'F del cinturón = ':'F del salpicadero = ')+N(F)+' N',v3(ch.x-(E.cin?.5:1.1),W<600?-.15:ch.y-.16,ch.z),ver&&F>0,1);
  R.render(S,cam);
  $('t').value=Math.round(u*1000);$('t').disabled=!visto;$('reloj').textContent=t<0?'Antes del choque':t.toFixed(2).replace('.',',')+' s desde el choque';
  $('go').textContent=anda?'Pausa':u>0&&u<1?'Seguir':visto?'Chocar otra vez':'Chocar';
  const verTxt=jugando()&&(r!==0||u>0);$('txt').hidden=!verTxt;if(verTxt){const s=nom();if($('txt').textContent!==s)$('txt').textContent=s}
  cuentas()};
new ResizeObserver(()=>{R.setSize(esc.clientWidth,esc.clientHeight,false);sucio=true}).observe(esc);
let ant=0;
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;
  if(anda){u=Math.min(1,u+dt/dur);if(u>=1){anda=false;if(lanzado)acaba()}sucio=true}
  const ya=quieto();mez=mez.map((k,i)=>{const m=+(i===vista);if(k===m)return k;sucio=true;const n=ya?m:k+(m-k)*(1-Math.exp(-dt*3.6));return Math.abs(n-m)<.003?m:n});
  if(sucio){sucio=false;pinta()}requestAnimationFrame(bucle)};
self.juego={E,reto,corre(){u=1;anda=false;if(lanzado)acaba();sucio=true},hechos,fb:()=>$('fb').textContent,pon(o){if('u'in o){u=o.u;anda=false}sucio=true}};
const h0=+location.hash.slice(2)-1;reto(h0>=0&&h0<4?h0:0);requestAnimationFrame(bucle);
