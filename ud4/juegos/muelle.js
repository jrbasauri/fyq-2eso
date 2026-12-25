/* El muelle: peso, constante y longitud sin carga. Longitudes en cm; antes de usar k se pasan a m.
   Datos, física, condiciones y pistas: comprobados aparte; no cambiarlos sin volver a comprobar los retos. */
import * as T from '../../lib/three-0.188.0.min.js';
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


/* ---------- escena: 1 unidad = 5 cm; el cero de la regla, en el enganche (y = 0) ---------- */
const esc=$('esc');
/* en el móvil, las cuentas van debajo de la escena para no tapar el muelle */
const estrecho=matchMedia('(max-width:700px)'),coloca=()=>{const c=$('cuentas'),d=$('datos');if(estrecho.matches)esc.after(d,c);else{$('arriba').prepend(c);esc.append(d)}};estrecho.addEventListener('change',coloca);coloca();
let R;
try{R=new T.WebGLRenderer({antialias:true})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
R.setPixelRatio(Math.min(devicePixelRatio,2));esc.prepend(R.domElement);R.domElement.setAttribute('role','img');R.domElement.setAttribute('aria-label','Muelle colgado junto a una regla');$('msj').remove();R.shadowMap.enabled=true;
const S=new T.Scene();S.background=new T.Color('#dcebf5');const cam=new T.PerspectiveCamera(14,1,1,400);
S.add(new T.HemisphereLight('#ffffff','#b3bfc9',2.1));const sol=new T.DirectionalLight('#fff2dc',2.2);sol.position.set(-5,4,8);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-8,right:8,top:6,bottom:-12,far:35});S.add(sol);
const mat=(c,r=.7,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o}),pon=(g,m,p,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},caja=(w,h,d)=>new T.BoxGeometry(w,h,d);
const Y=cm=>-cm/5;
/* pared, soporte y regla de 0 a 50 cm */
pon(caja(40,30,.2),mat('#eaf2fb',.95),S,0,-6,-1.4).receiveShadow=false;
pon(caja(3.4,.35,1.2),mat('#0b2545'),S,-.3,.35,-.4);pon(new T.TorusGeometry(.14,.045,10,20),mat('#8b97a3',.35),S,0,.04,0);
const RX=-1.45;pon(caja(.85,10.4,.12),mat('#f4d58d',.8),S,RX,-5,-.25);
for(let c=0;c<=50;c++){const g=c%5===0;pon(caja(g?.36:.18,g?.035:.018,.02),mat('#1a2733'),S,RX+.42-(g?.18:.09),Y(c),-.18).castShadow=false}
/* marcas: sin carga (cinta), meta del reto y límite elástico */
const raya=(c,alto,disc)=>{const g=new T.Group(),m=mat(c,.6);if(disc)for(let i=0;i<9;i++)pon(caja(.18,alto,.04),m,g,-1.2+i*.3,0,0);else pon(caja(2.6,alto,.04),m,g,0,0,0);g.position.set(.15,0,-.12);S.add(g);return g};
const cinta=raya('#1b4f72',.05),meta=raya('#1a2733',.07),lim=raya('#b3261e',.05,true);
/* muelle: un tubo en hélice que se rehace al cambiar de largo */
class Helice extends T.Curve{constructor(l,rad,x){super();this.l=l;this.rad=rad;this.x=x}
  getPoint(s,t=new T.Vector3()){const a=s*Math.PI*2*12,k=Math.min(1,Math.min(s,1-s)*25);return t.set(this.x+Math.cos(a)*this.rad*k,-s*this.l,Math.sin(a)*this.rad*k)}}
const acero=mat('#6f7d8b',.3,{metalness:.55}),muelle=pon(new T.BufferGeometry(),acero,S,0,0,0);
const silueta=pon(new T.BufferGeometry(),mat('#8b97a3',.8,{transparent:true,opacity:.35}),S,0,0,0);silueta.castShadow=false;
let largo=-1,grosor=0,sil=-1;
const tubo=(o,l,x,r)=>{o.geometry.dispose();o.geometry=new T.TubeGeometry(new Helice(l,.34,x),420,r,8)};
/* pesas: de 5 N (gruesas) y de 1 N (finas), colgadas de una varilla */
const pesas=new T.Group();S.add(pesas);const hierro=mat('#33414f',.4,{metalness:.4}),laton=mat('#c99a3f',.35,{metalness:.5});
const varilla=pon(new T.CylinderGeometry(.035,.035,1,8),hierro,pesas,0,-.5,0);
const G5=Array.from({length:4},()=>pon(new T.CylinderGeometry(.46,.46,.34,32),hierro,pesas,0,0,0)),G1=Array.from({length:4},()=>pon(new T.CylinderGeometry(.34,.34,.11,32),laton,pesas,0,0,0));
/* mano de robot: sostiene el peso y lo baja despacio */
const mano=new T.Group();S.add(mano);const gr=mat('#dfe5ea',.4),rj=mat('#d64b2f',.4);
pon(caja(1.1,.16,.8),gr,mano,.05,-.08,0);pon(caja(.14,.3,.8),gr,mano,.55,.05,0);pon(caja(1.6,.22,.35),rj,mano,1.35,-.1,0);
/* flechas y cotas */
const flecha=(c,rr)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c,depthTest:false,transparent:true}),s=new T.Mesh(new T.CylinderGeometry(rr,rr,1,12),m),p=new T.Mesh(new T.ConeGeometry(rr*3,rr*6.5,20),m),b=new T.Mesh(caja(rr*8,rr*1.2,rr),m);s.renderOrder=p.renderOrder=b.renderOrder=9;g.add(s,p,b);S.add(g);
  /* de y0 hacia abajo una longitud L */
  return(x,y0,L,cota)=>{g.visible=L>.02;g.position.set(x,y0,.2);const h=Math.min(rr*6.5,L*.6);p.scale.y=h/(rr*6.5);p.rotation.z=Math.PI;const q=Math.max(.001,L-h);s.scale.y=q;s.position.y=-q/2;p.position.y=-q-h/2;b.visible=!!cota}};
const fP=flecha('#c2410c',.055),cS=flecha('#1b4f72',.03),cX=flecha('#1b4f72',.03);

/* ---------- estado ---------- */
const E={F:8,k:200,L0:14};
/* fase: listo (la mano sostiene), baja, colgado, sube, deformado (ya sin peso) */
let r=0,pred=null,hecho=false,fase='listo',s=0,roto=false,puntos=[],sucio=true,cae=32;
const R_=MUELLE.retos,hechos=new Set(),quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const q=(a,b)=>`<span class="q"><span>${a}</span><span>${b}</span></span>`;
const di=(t,c)=>{const e=$('fb');if(e.textContent!==t)e.textContent=t;e.className=c||''};
const AVISO='Modelo simplificado: el muelle no pesa y el peso se cuelga despacio. Cada muelle real tiene su propio límite elástico.',LIBRE=' Aquí k y la longitud sin carga se eligen por separado. En un muelle real, k también depende de cuántas vueltas tiene.';
const jugando=()=>R_[r].libre||pred!==null;
const nav=()=>{$('retos').innerHTML=R_.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const mandos=()=>{const x=R_[r];for(const[k,u]of[['F','N'],['k','N/m'],['L0','cm']]){const i=$('i'+k),fijo=k in x.f;i.value=E[k];i.disabled=fijo||!jugando()||roto&&fase!=='listo';$('l'+k).classList.toggle('fijo',fijo);i.nextElementSibling.textContent=E[k]+'\u00a0'+u;i.setAttribute('aria-valuetext',E[k]+' '+u)}
  const b=$('go');b.textContent=fase==='colgado'?'Quitar el peso':fase==='deformado'?'Muelle nuevo':fase==='baja'?'Colgando…':fase==='sube'?'Quitando…':'Colgar';b.disabled=!jugando()||fase==='baja'||fase==='sube'};
const vuelve=()=>{fase='listo';s=0;roto=false;sucio=true;mandos()};
const reto=i=>{r=i;hecho=false;pred=null;puntos=[];const x=R_[i];Object.assign(E,x.ini,x.f);nav();
  $('que').textContent=x.libre?x.h:x.q;$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  di(x.libre?'':'Primero elige qué crees que pasará. Luego lo compruebas.');$('aviso').textContent=AVISO+(x.libre?LIBRE:'');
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
$('go').onclick=()=>{if(fase==='listo'){fase='baja';s=0;if(quieto()){s=1;colgado()}else mandos()}
  else if(fase==='colgado'){fase='sube';s=1;if(quieto()){s=0;arriba()}else mandos()}
  else if(fase==='deformado')vuelve();sucio=true};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);$('ops').querySelector('button')?.focus();return}
  pred=+b.dataset.o;$('que').textContent=R_[r].h;$('ops').innerHTML='';di('Tu predicción: '+R_[r].o[pred]+'.');mandos();sucio=true;$('go').focus()};
for(const k of['F','k','L0'])$('i'+k).oninput=e=>{E[k]=+e.target.value;vuelve()};
const volver=()=>{if(parent!==self)parent.postMessage({tipo:'recurso-volver'},location.origin);else location.href='../'};
$('volver').onclick=volver;addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();volver()}});
addEventListener('hashchange',()=>{const i=+location.hash.slice(2)-1;if(i>=0&&i<4&&i!==r)reto(i)});

/* ---------- dibujo ---------- */
const nums=Array.from({length:11},(_,i)=>{const e=document.createElement('span');e.className='eti n';e.textContent=i*5;$('nums').appendChild(e);return e});
const eti=(e,t,x,y,ver,ancla=0)=>{if(typeof e==='string')e=$(e);if(!ver){e.style.visibility='hidden';return}if(t!==null&&e.textContent!==t)e.textContent=t;const c=new T.Vector3(x,y,0).project(cam),W=esc.clientWidth,H=esc.clientHeight,w=e.offsetWidth,h=e.offsetHeight,px=(c.x+1)/2*W-w*ancla,py=(1-c.y)/2*H-h/2;
  if(py>H-h-2||py<0){e.style.visibility='hidden';return}e.style.visibility='visible';e.style.transform=`translate(${Math.max(2,Math.min(W-w-2,px))}px,${py}px)`};
const cuentas=()=>{const c=$('cuentas');c.hidden=fase!=='colgado'||roto;if(c.hidden)return;
  const xm=E.F/E.k,h=`<p>x = ${q('F','k')} = ${q(E.F+' N',E.k+' N/m')} = ${nf(xm,3)} m = ${nf(xm*100)} cm</p>`;if(c.innerHTML!==h)c.innerHTML=h};
const graf=()=>{const c=$('graf');c.hidden=!R_[r].libre;if(c.hidden)return;const k=Math.min(devicePixelRatio,2),W=c.clientWidth,H=c.clientHeight,g=c.getContext('2d');if(c.width!==Math.round(W*k)){c.width=Math.round(W*k);c.height=Math.round(H*k)}
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);const fs=Math.max(11,W*.05),x0=fs*2,y0=H-fs*2.5,w=W-x0-fs,h=y0-fs*1.7,xm=Math.max(10,Math.ceil(Math.max(0,...puntos.map(p=>p.x))/5)*5);
  g.font=`700 ${fs}px Calibri,Carlito,sans-serif`;g.fillStyle='#c2410c';g.textAlign='left';g.fillText('F (N)',fs*.3,fs*1.1);g.fillStyle='#1b4f72';g.textAlign='right';g.fillText('alargamiento x (cm)',W-fs*.3,H-fs*.35);
  g.fillStyle='#1a2733';g.textAlign='right';g.fillText('20',x0-4,y0-h+fs*.35);g.fillText('0',x0-4,y0+fs*.3);g.textAlign='center';for(let i=0;i<=xm;i+=5)g.fillText(i,x0+i/xm*w,y0+fs*1.1);
  g.strokeStyle='#1a2733';g.lineWidth=1.5;g.beginPath();g.moveTo(x0,y0-h);g.lineTo(x0,y0);g.lineTo(x0+w,y0);g.stroke();
  g.fillStyle='#c2410c';for(const p of puntos){g.beginPath();g.arc(x0+p.x/xm*w,y0-p.F/20*h,fs*.28,0,7);g.fill()}};
const pinta=()=>{
  const sube=fase==='sube',t=s*s*(3-2*s),libre=fase==='listo'||fase==='deformado';
  const p=FB.p(E),base=sube||fase==='deformado'?E.L0+p:E.L0,L=base+(FB.L(E)-base)*(libre?0:t);
  const gr=E.k<=100?.045:.035+E.k/10000;
  if(Math.abs(L-largo)>.001||gr!==grosor){largo=L;grosor=gr;tubo(muelle,L/5,0,gr)}
  const roto2=roto&&(fase==='colgado'||fase==='sube'||fase==='deformado');silueta.visible=roto2;if(roto2&&sil!==E.L0){sil=E.L0;tubo(silueta,E.L0/5,.95,.04)}
  /* pesas */
  const n5=Math.floor(E.F/5),n1=E.F%5;let y=-.3;G5.forEach((m,i)=>{m.visible=i<n5;if(i<n5){m.position.y=y-.17;y-=.37}});G1.forEach((m,i)=>{m.visible=i<n1;if(i<n1){m.position.y=y-.055;y-=.13}});
  const alto=-y+.05;varilla.scale.y=alto;varilla.position.y=-alto/2;
  const colg=fase!=='listo'&&fase!=='deformado';pesas.visible=E.F>0;pesas.position.set(0,Y(L),0);
  /* la mano: bajo las pesas mientras las sostiene; después se retira hacia un lado */
  const retira=fase==='colgado'?1:fase==='baja'||sube?Math.max(0,(s-.8)*5):0;mano.position.set(retira*2.4,Y(L)-alto,0);mano.visible=E.F>0&&retira<1;
  if(!colg){pesas.position.set(-2.8,Y(base)-.2,0);mano.visible=false}
  /* marcas */
  const M=jugando()?R_[r].M:0;meta.visible=!!M;if(M)meta.position.y=Y(M);cinta.position.y=Y(E.L0);lim.position.y=Y(E.L0+XL);
  /* cotas: cuánto mide sin carga y cuánto se ha alargado */
  const ver=fase==='colgado'||fase==='deformado',x=fase==='deformado'?p:FB.x(E);
  cS(.72,0,E.L0/5,1);cX(1.05,Y(E.L0),ver?x/5:0,1);fP(.66,Y(L)-.2,fase==='colgado'?.35+E.F/14:0);
  /* cámara: de frente, para que la regla se lea sin engaño */
  cae+=(Math.max(32,Math.ceil(L+9))-cae)*(quieto()?1:.12);if(Math.abs(cae-Math.max(32,Math.ceil(L+9)))>.05)sucio=true;
  const W=esc.clientWidth,H=esc.clientHeight,as=W/H,alt=Math.max(cae/5+1.9,6.2/as),D=alt/2/Math.tan(cam.fov*Math.PI/360),cy=.55-alt/2;
  cam.aspect=as;cam.position.set(.1,cy,D);cam.lookAt(.1,cy,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  nums.forEach((e,i)=>eti(e,null,RX-.12,Y(i*5),true,1));
  eti('eC','cinta',1.5,Y(E.L0),W>=600&&fase!=='deformado');eti('eM','marca: '+M+' cm',1.5,Y(M),!!M&&M!==E.L0);eti('eL','límite elástico',1.5,Y(E.L0+XL),M!==E.L0+XL||W>=600);
  eti('eS','sin carga: '+E.L0+' cm',1.2,Y(E.L0/2),true);
  eti('eX',(fase==='deformado'?'queda: ':'se ha alargado: ')+(ver?nf(x)+' cm':'?'),1.45,Y(E.L0+(ver?x/2:2.5)),fase!=='baja'&&!sube&&!(fase==='deformado'&&!p));
  eti('eP','peso = '+E.F+' N',0,Y(L)-alto-.45,fase==='colgado'&&E.F>0,.5);
  R.render(S,cam);
  const dat=fase==='deformado'?[`Sin carga, antes: ${E.L0} cm`,`Ahora mide: ${nf(FB.Lsin(E))} cm`]:[`Sin carga: ${E.L0} cm`,`Se ha alargado: ${fase==='colgado'?nf(FB.x(E))+' cm':'?'}`,`Mide: ${fase==='colgado'?nf(FB.L(E))+' cm':'?'}`];
  const h=dat.map(d=>`<span>${d}</span>`).join('');if($('datos').innerHTML!==h)$('datos').innerHTML=h;
  cuentas();graf()};
new ResizeObserver(()=>{R.setSize(esc.clientWidth,esc.clientHeight,false);sucio=true}).observe(esc);
let ant=0;
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;
  if(fase==='baja'){s=Math.min(1,s+dt/1.3);sucio=true;if(s>=1)colgado()}
  else if(fase==='sube'){s=Math.max(0,s-dt/1.1);sucio=true;if(s<=0)arriba()}
  if(sucio){sucio=false;pinta()}requestAnimationFrame(bucle)};
self.juego={E,reto,corre(){if(fase==='baja'){s=1;colgado()}else if(fase==='sube'){s=0;arriba()}sucio=true},hechos,fb:()=>$('fb').textContent,fase:()=>fase};
const h0=+location.hash.slice(2)-1;reto(h0>=0&&h0<4?h0:0);requestAnimationFrame(bucle);
