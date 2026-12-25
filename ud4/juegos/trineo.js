/* El trineo de Newton. Unidades del SI. La resultante es F − rozamiento; a = resultante / m.
   Parado, el rozamiento iguala al empujón hasta su valor máximo. */
import * as T from '../../lib/three-0.188.0.min.js';
const $=i=>document.getElementById(i),nf=(x,d=0)=>(Math.abs(x)<1e-9?0:x).toFixed(d).replace('.',',').replace('-','−');

/* ---------- física ---------- */
const E={F:100,R:40,m:40,x:0,v:0,a:0,emp:false,t:0,rob:-9};
const fuerzas=()=>{const F=E.emp?E.F:0;if(E.v>1e-6)return[F,E.R];return[F,Math.min(F,E.R)]};
const paso=dt=>{const[F,R]=fuerzas(),n=F-R;E.a=n/E.m;const v=E.v+E.a*dt;if(E.v>0&&n<0&&v<1e-4){E.x+=E.v*dt/2;E.v=0;E.a=0}else{E.x+=(E.v+v)/2*dt;E.v=v}
  E.t+=dt;if(E.v>=40&&E.emp){E.emp=false;di('El robot no puede ir a más de 40 m/s y ha soltado el trineo.')}};

/* ---------- retos: q pregunta, o opciones (la correcta es b), f valores fijos, mide() segundos o condición ---------- */
const D=60,RETOS=[
 {n:'1. Que no se pare',q:'El robot empuja y luego suelta el trineo en un suelo sin rozamiento. ¿Qué hará el trineo?',o:['Se parará poco a poco','Seguirá a la misma velocidad','Irá cada vez más rápido'],b:1,
  h:'Pon el rozamiento que quieras, empuja y suelta. Consigue que siga 5 s a la misma velocidad sin que nadie lo empuje.',f:{m:40},ini:{F:100,R:40},s:5,
  ok:()=>!E.emp&&E.R===0&&E.v>.5,fin:'Nadie lo empuja y no se para: con resultante 0 N, la velocidad no cambia. Es la primera ley de Newton.',
  pista:()=>!E.emp&&E.x>.5&&E.v===0?'Se ha parado. ¿Qué fuerza lo ha frenado?':E.emp&&E.v>6?'Ya va deprisa. Suéltalo y mira qué hace.':''},
 {n:'2. Siempre igual',q:'Hay 40 N de rozamiento. Para que el trineo siga a la misma velocidad, ¿con cuánta fuerza hay que empujar?',o:['Con más de 40 N','Con 40 N','Con menos de 40 N'],b:1,
  h:'Haz que se mueva y, sin dejar de empujar, mantén la misma velocidad 4 s. Puedes cambiar la fuerza en marcha.',f:{R:40,m:40},ini:{F:40},s:4,
  ok:()=>E.emp&&E.v>.5&&E.F===E.R,fin:'Para arrancar hizo falta más de 40 N. Para seguir igual basta con igualar el rozamiento: 40 N − 40 N = 0 N.',
  pista:()=>!E.emp?'':E.v===0?'No arranca: el rozamiento iguala a tu empujón. Hace falta más fuerza.':E.F>E.R?'Cada vez va más rápido: sobra fuerza.':E.F<E.R?'Va frenando: falta fuerza.':''},
 {n:'3. Acelera a 3 m/s²',q:'Trineo de 40 kg con 20 N de rozamiento. ¿Qué fuerza le da una aceleración de 3 m/s²?',o:['60 N','120 N','140 N'],b:2,
  h:'Elige la fuerza y empuja. Tiene que acelerar a 3 m/s² durante 2 s.',f:{R:20,m:40},ini:{F:60},s:2,
  ok:()=>E.emp&&Math.abs(E.a-3)<.001,fin:'Resultante = 40 kg · 3 m/s² = 120 N. Como el rozamiento quita 20 N, hay que empujar con 140 N.',
  pista:()=>E.emp&&E.v>0?(E.a<3?'Acelera menos de 3 m/s²: la resultante es '+nf(E.F-E.R)+' N.':'Acelera más de 3 m/s²: la resultante es '+nf(E.F-E.R)+' N.'):''},
 {n:'4. Para en la diana',q:'Sueltas el trineo antes de la diana y sigue avanzando. ¿Qué fuerza horizontal actúa sobre él?',o:['La que le queda del empujón','Solo el rozamiento','Ninguna'],b:1,
  h:'La diana está a 60 m. Empuja, suelta a tiempo y haz que se pare dentro.',f:{R:40,m:40},ini:{F:140},diana:1,s:0,
  ok:()=>!E.emp&&E.v===0&&Math.abs(E.x-D)<=3,fin:'Al soltarlo solo actúa el rozamiento, hacia atrás. Lo que lleva el trineo es velocidad, no fuerza.',
  pista:()=>!E.emp&&E.x>.5&&E.v===0?'Te has parado en '+nf(E.x)+' m. '+(E.x<D?'Faltan ':'Te has pasado ')+nf(Math.abs(E.x-D))+' m. Reinicia y prueba otra vez.':''},
 {n:'Juego libre',h:'Cambia lo que quieras y mira la gráfica.',f:{},ini:{F:100,R:20,m:40},libre:1}];
let r=0,pred=null,seg=0,hecho=false,avisoT=0;const hechos=new Set();
const di=(s,ok)=>{const e=$('fb');if(e.textContent!==s)e.textContent=s;e.className=ok?'ok':'';avisoT=ok?1e9:E.t+2.5};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const reinicia=()=>{Object.assign(E,{x:0,v:0,a:0,emp:false,t:0,rob:-1.2});seg=0;avisoT=0;G.length=0;if(!hecho){$('fb').textContent='';$('fb').className=''}};
const reto=i=>{r=i;hecho=false;pred=null;const x=RETOS[i];Object.assign(E,x.ini,x.f);reinicia();nav();
  for(const[k,id]of[['F','lf'],['R','lr'],['m','lm']]){const fi=k in x.f;$(id).classList.toggle('fijo',fi);$(id).querySelector('input').disabled=fi}
  $('que').textContent=x.libre?x.h:x.q;$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  $('emp').disabled=$('rei').disabled=!x.libre;if(!x.libre)$('fb').textContent='Primero elige qué crees que pasará. Luego lo compruebas.';mandos()};
const mandos=()=>{for(const[k,id,u]of[['F','iF','N'],['R','iR','N'],['m','iM','kg']]){$(id).value=E[k];$(id).nextElementSibling.textContent=E[k]+'\u00a0'+u}};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);return}pred=+b.dataset.o;$('que').textContent=RETOS[r].h;$('ops').innerHTML='';$('fb').textContent='Tu predicción: '+RETOS[r].o[pred]+'.';$('emp').disabled=$('rei').disabled=false;$('emp').focus()};
for(const[k,id]of[['F','iF'],['R','iR'],['m','iM']])$(id).oninput=e=>{E[k]=+e.target.value;mandos()};
$('emp').onclick=()=>{E.emp=!E.emp};$('rei').onclick=reinicia;
const arbitro=dt=>{const x=RETOS[r];if(x.libre||pred===null||hecho)return;
  if(x.ok()){seg+=dt;if(seg>=x.s){hecho=true;hechos.add(r);nav();const b=pred===x.b;
    di('¡Conseguido! '+x.fin+(b?' Tu predicción era correcta.':' Habías dicho «'+x.o[pred]+'».'),1);
    $('ops').innerHTML=`<button type="button" data-s="${r+1}">Siguiente: ${RETOS[r+1].n}</button>`}}
  else{seg=0;const p=x.pista();if(p)di(p);else if(E.t>avisoT&&avisoT)di('')}};

/* ---------- gráfica v-t ---------- */
const G=[],gc=$('graf').getContext('2d');
const graf=()=>{const c=$('graf'),k=Math.min(devicePixelRatio,2),W=c.clientWidth,H=c.clientHeight;if(c.width!==W*k){c.width=W*k;c.height=H*k}
  gc.setTransform(k,0,0,k,0,0);gc.clearRect(0,0,W,H);const fs=Math.max(12,W*.05),x0=fs*2.1,y0=H-fs*1.7,w=W-x0-fs*.7,h=y0-fs*1.7,t0=Math.max(0,E.t-10),vm=Math.max(10,Math.ceil(Math.max(...G.map(p=>p[1]),0)/10)*10);
  gc.font=`700 ${fs}px Calibri,Carlito,sans-serif`;gc.fillStyle='#7e22ce';gc.textAlign='left';gc.fillText('v (m/s)',fs*.4,fs*1.1);gc.fillStyle='#1a2733';gc.textAlign='right';gc.fillText('t (s)',W-fs*.5,H-fs*.4);gc.fillText(vm,x0-4,fs*1.7+fs*.4);gc.fillText('0',x0-4,y0+fs*.3);
  gc.textAlign='center';for(let s=Math.ceil(t0/5)*5;s<=t0+8;s+=5)if(s>0)gc.fillText(s,x0+(s-t0)/10*w,H-fs*.4);
  gc.strokeStyle='#1a2733';gc.lineWidth=1.5;gc.beginPath();gc.moveTo(x0,y0-h);gc.lineTo(x0,y0);gc.lineTo(x0+w,y0);gc.stroke();
  gc.strokeStyle='#7e22ce';gc.lineWidth=3;gc.lineJoin='round';gc.beginPath();G.forEach((p,i)=>{const X=x0+(p[0]-t0)/10*w,Y=y0-p[1]/vm*h;i?gc.lineTo(X,Y):gc.moveTo(X,Y)});gc.stroke()};

/* ---------- escena ---------- */
let R3;try{R3=new T.WebGLRenderer({antialias:true})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
const esc=$('esc');esc.prepend(R3.domElement);$('msj').remove();R3.setPixelRatio(Math.min(devicePixelRatio,2));R3.shadowMap.enabled=true;
const S=new T.Scene();S.background=new T.Color('#bcd9ec');S.fog=new T.Fog('#d5e6f0',35,120);const cam=new T.PerspectiveCamera(38,1,.1,260);
S.add(new T.HemisphereLight('#ffffff','#a9bccb',2));const sol=new T.DirectionalLight('#fff0d8',2.6);sol.position.set(-6,10,7);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-10,right:12,top:8,bottom:-6,far:35});S.add(sol);
const mat=(c,r=.8)=>new T.MeshStandardMaterial({color:c,roughness:r}),pon=(g,m,p,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},caja=(w,h,d)=>new T.BoxGeometry(w,h,d);
const nieve=pon(new T.PlaneGeometry(300,300),mat('#dde8f0'),S,0,-.02,0);nieve.rotation.x=-Math.PI/2;
const mPista=mat('#9fd0ea',.25),pista=pon(new T.PlaneGeometry(300,4.4),mPista,S,0,0,0);pista.rotation.x=-Math.PI/2;
/* motas: más cuanto más rozamiento */
const MOT=260,mota=new T.InstancedMesh(new T.IcosahedronGeometry(.07,0),mat('#7d6a55'),MOT);mota.castShadow=true;S.add(mota);
const az=(n,k=1)=>{const s=Math.sin(n*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
/* montañas lejanas */
const mon=new T.Group();S.add(mon);for(let i=0;i<14;i++){const h=9+az(i)*12,g=new T.ConeGeometry(h*1.15,h,5+i%3),m=pon(g,new T.MeshStandardMaterial({color:'#8fa9bd',flatShading:true,fog:false}),mon,-78+i*12.5,h/2-1,-62-az(i,2)*14);m.rotation.y=az(i,3)*6;m.castShadow=false;
  const n=pon(new T.ConeGeometry(h*.46,h*.4,5+i%3),new T.MeshStandardMaterial({color:'#f7fbff',flatShading:true,fog:false}),mon,m.position.x,h*.8-.93,m.position.z);n.rotation.y=m.rotation.y;n.castShadow=false}
/* lo que se repite cada 10 m */
const CEL=[];for(let i=0;i<16;i++){const g=new T.Group();S.add(g);const pinos=[];
  for(let j=0;j<4;j++){const p=new T.Group();g.add(p);pon(new T.CylinderGeometry(.13,.18,.8,7),mat('#6a4a33'),p,0,.4,0);[[1.25,1.5,1.3],[.98,1.3,2.1],[.65,1.1,2.9]].forEach(([a,b,y])=>pon(new T.ConeGeometry(a,b,8),mat(j%2?'#2f6b56':'#3b7a5e'),p,0,y,0));pon(new T.ConeGeometry(.42,.62,8),mat('#f7fbff'),p,0,3.22,0);pinos.push(p)}
  pon(caja(.09,1.5,.09),mat('#0b2545'),g,0,.75,-2.7);const c=document.createElement('canvas');c.width=192;c.height=96;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
  pon(caja(1.25,.62,.05),[0,0,0,0,1,0].map(k=>k?new T.MeshStandardMaterial({map:tx}):mat('#0b2545')),g,0,1.6,-2.66);
  pon(caja(.12,.012,4.4),mat('#5f93b5'),g,0,.004,0).castShadow=false;CEL.push({g,pinos,c,tx,k:null})}
const cel=()=>{const k0=Math.floor(E.x/10)-6;for(let j=0;j<16;j++){const k=k0+j,q=CEL[((k%16)+16)%16];q.g.position.x=k*10-E.x;if(q.k!==k){q.k=k;q.pinos.forEach((p,i)=>{p.position.set(az(k,i)*10-5,0,i<3?-5-az(k,i+9)*15:7.5+az(k,i+5)*3);p.scale.setScalar(.8+az(k,i+20)*.7);p.visible=i<3})
    const g=q.c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,192,96);g.fillStyle='#0b2545';g.font='700 62px Calibri,Carlito,sans-serif';g.textAlign='center';g.fillText(k*10+' m',96,69);q.tx.needsUpdate=true}}};
/* diana */
const diana=new T.Group();S.add(diana);[[3,'#c43c35'],[2,'#ffffff'],[1,'#c43c35']].forEach(([a,c],i)=>{const m=pon(caja(a*2,.01,4.3),mat(c),diana,0,.006+i*.006,0);m.castShadow=false});
for(const z of[-2.9]){pon(caja(.07,3.2,.07),mat('#1a2733'),diana,0,1.6,z);pon(caja(1.3,.75,.04),mat('#c43c35'),diana,.65,2.8,z)}
/* trineo con cajas de 10 kg */
const tri=new T.Group();S.add(tri);const mad=mat('#a8703f'),hie=mat('#33414f',.35);
for(const z of[-.5,.5]){pon(caja(2.3,.07,.09),hie,tri,0,.05,z);const c=pon(new T.TorusGeometry(.26,.04,8,16,Math.PI/2),hie,tri,1.15,.3,z);c.rotation.z=-Math.PI/2;for(const x of[-.75,0,.75])pon(caja(.07,.3,.07),hie,tri,x,.22,z)}
for(let i=0;i<5;i++)pon(caja(2.2,.06,.21),mad,tri,-.02,.4,-.48+i*.24);pon(caja(.08,.75,1.1),mad,tri,-1.08,.7,0);
const cajas=[];for(let i=0;i<9;i++){const g=new T.Group();tri.add(g);const c=['#e0a83e','#3f7fa8','#c7583f'][i%3];pon(caja(.6,.5,.9),mat(c),g,0,0,0);pon(caja(.62,.07,.92),mat('#f4ead6'),g,0,0,0);g.position.set(-.66+(i%3)*.66,.69+Math.floor(i/3)*.51,0);cajas.push(g)}
/* robot: toca el trineo solo cuando empuja */
const rob=new T.Group();S.add(rob);const rj=mat('#d64b2f',.4),gr=mat('#dfe5ea',.4),os=mat('#26303a',.5);
pon(caja(.95,.35,.95),os,rob,-.55,.36,0);const rued=[];for(const x of[-.9,-.2])for(const z of[-.5,.5]){const w=pon(new T.CylinderGeometry(.24,.24,.16,12),os,rob,x,.24,z);w.rotation.x=Math.PI/2;const l=pon(caja(.36,.18,.06),gr,w,0,.0,0);l.rotation.x=Math.PI/2;rued.push(w)}
pon(caja(.6,.8,.75),rj,rob,-.6,.95,0);pon(caja(.5,.4,.55),gr,rob,-.55,1.6,0);pon(caja(.04,.17,.42),os,rob,-.29,1.62,0);for(const z of[-.11,.11])pon(new T.SphereGeometry(.05,12,8),new T.MeshBasicMaterial({color:'#7fe3ff'}),rob,-.27,1.62,z);
for(const z of[-.48,.48]){pon(caja(.85,.13,.13),gr,rob,-.38,1.02,z);pon(caja(.1,.3,.24),os,rob,.02,1.02,z)}
/* flechas */
const flecha=(c,rr,disc)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:c,depthTest:false,transparent:true,fog:false}),sg=[];for(let i=0;i<(disc?4:1);i++){const s=new T.Mesh(new T.CylinderGeometry(rr,rr,1,12),m);s.rotation.z=Math.PI/2;s.renderOrder=9;g.add(s);sg.push(s)}const p=new T.Mesh(new T.ConeGeometry(rr*3,rr*6.5,20),m);p.renderOrder=9;g.add(p);S.add(g);
  return(x,y,z,L)=>{g.visible=Math.abs(L)>.01;g.position.set(x,y,z);const s=Math.sign(L)||1,pl=Math.min(rr*6.5,Math.abs(L)*.6);p.scale.y=pl/(rr*6.5);const q=Math.max(.001,Math.abs(L)-pl);sg.forEach((e,i)=>{const l=q/sg.length*(disc?.62:1);e.scale.y=l;e.position.x=s*(q/sg.length*i+l/2)});p.rotation.z=-s*Math.PI/2;p.position.x=s*(q+pl/2)}};
const fF=flecha('#c2410c',.055),fR=flecha('#c2410c',.055),fV=flecha('#7e22ce',.045,1);
const eti=(id,t,x,y,z,ver)=>{const e=$(id);if(!ver){e.style.visibility='hidden';return}if(e.textContent!==t)e.textContent=t;const q=new T.Vector3(x,y,z).project(cam),W=esc.clientWidth,H=esc.clientHeight;e.style.visibility='visible';e.style.transform=`translate(${Math.max(4,Math.min(W-e.offsetWidth-4,(q.x+1)/2*W-e.offsetWidth/2))}px,${Math.max(4,Math.min(H-e.offsetHeight-4,(1-q.y)/2*H-e.offsetHeight/2))}px)`};
const cHielo=new T.Color('#9fd0ea'),cNieve=new T.Color('#e3e9ec'),cTierra=new T.Color('#b59c7c'),M4=new T.Matrix4();
const pinta=()=>{const[F,R]=fuerzas(),W=esc.clientWidth,H=esc.clientHeight,as=W/H;
  cel();const k=E.R/100;mPista.color.copy(k<.5?cHielo:cNieve).lerp(k<.5?cNieve:cTierra,k<.5?k*2:k*2-1);mPista.roughness=.15+k*.8;
  mota.count=Math.round(MOT*k);for(let i=0;i<mota.count;i++){const X=((az(i)*60-E.x)%60+60)%60-20;const s=.5+az(i,7)*1.2;M4.makeScale(s,s*.7,s);M4.setPosition(X,.02,az(i,4)*4-2);mota.setMatrixAt(i,M4)}mota.instanceMatrix.needsUpdate=true;
  diana.visible=!!RETOS[r].diana;diana.position.x=D-E.x;
  cajas.forEach((c,i)=>c.visible=i<E.m/10-1);tri.position.y=E.v>0?Math.sin(E.x*9)*.012*k:0;
  rob.position.x=-1.14+E.rob;rob.visible=E.rob>-14;rued.forEach(w=>w.rotation.y=(E.x+E.rob)/.24);
  /* cámara: tres cuartos; en móvil, más lejos */
  const d=Math.max(1,1.75/as);cam.aspect=as;cam.position.set(-3.2*d,3*d**.8,9.6*d);cam.lookAt(1.1,1.35+(d-1)*1.3,0);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const alto=.5+Math.ceil((E.m/10-1)/3)*.51,yV=Math.max(1.5,alto)+.45;
  fF(1.2,.75,.55,F/75);fR(-1.15,.12,.62,-R/75);fV(-.6,yV,0,E.v*.13);
  eti('eF','F = '+F+' N',1.6+F/150,1.12,.55,F>0);eti('eR','rozamiento = '+nf(R)+' N',-1.5-R/150,-.38,.62,R>0);eti('eV','v = '+nf(E.v,1)+' m/s',-.2,yV+.4,0,true);
  R3.render(S,cam);graf();
  $('nr').textContent='Resultante = '+nf(F-R)+' N';$('na').textContent='a = '+nf((F-R)/E.m,2)+' m/s²';
  $('emp').textContent=E.emp?'Soltar':'Empujar';$('emp').setAttribute('aria-pressed',E.emp);$('barra').style.width=RETOS[r].s&&!hecho?Math.min(100,seg/RETOS[r].s*100)+'%':0};
new ResizeObserver(()=>R3.setSize(esc.clientWidth,esc.clientHeight,false)).observe(esc);
let ant=0;const avanza=dt=>{const n=Math.max(1,Math.round(dt/.01));for(let i=0;i<n;i++){if(E.emp||E.v>0)paso(dt/n);arbitro(dt/n)}
  E.rob=E.emp?E.rob+(0-E.rob)*Math.min(1,dt*14):Math.max(-20,E.rob-Math.min(E.v,12)*dt*.9-(E.v>0?.4*dt:0));
  if(E.emp||E.v>0||!G.length){G.push([E.t,E.v]);while(G.length&&G[0][0]<E.t-10)G.shift()}};
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;avanza(dt);pinta();requestAnimationFrame(bucle)};
self.juego={E,reto,predice:i=>$('ops').children[i].click(),corre(s){for(let i=0;i<s*50;i++)avanza(.02)},hechos,fb:()=>$('fb').textContent};
/* El reto inicial va en la dirección: #r1 a #r4 */
const ini=/^#r([1-4])$/.exec(location.hash);reto(ini?ini[1]-1:0);requestAnimationFrame(bucle);
