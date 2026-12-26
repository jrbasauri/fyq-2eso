/* El trineo de Newton. Unidades del SI. La resultante es F − rozamiento; a = resultante / m.
   Parado, el rozamiento iguala al empujón hasta su valor máximo. */
import {T,M,mez,TIN,CF,CVE,pieza,grupo,caj,cil,sombra,P,flecha,texto,hazRobot,PALMA,juego,g2,f,esU,W,H,ox,oy} from '../animaciones/arena.js?v=20261226a';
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
/* número y unidad juntos, y ninguna cuenta partida de línea */
const junta=t=>t.replace(/(\d) (cm|N|m\/s²|m\/s|m|kg|s)(?![\wáéíóú])/g,'$1\u00a0$2').replace(/ ([·=+−]) /g,'\u00a0$1\u00a0');
const di=(s,ok)=>{s=junta(s);const e=$('fb');if(e.textContent!==s)e.textContent=s;e.className=ok?'ok':'';avisoT=ok?1e9:E.t+2.5};
const nav=()=>{$('retos').innerHTML=RETOS.map((x,i)=>`<button type="button" data-r="${i}" aria-pressed="${i===r}">${hechos.has(i)?'✓ ':''}${x.n}</button>`).join('');$('retos').children[r].scrollIntoView({block:'nearest',inline:'center'})};
const reinicia=()=>{Object.assign(E,{x:0,v:0,a:0,emp:false,t:0,rob:-1.2});seg=0;avisoT=0;G.length=0;if(!hecho){$('fb').textContent='';$('fb').className=''}};
/* sin hipótesis, los botones se pueden pulsar, pero en vez de empujar señalan las opciones */
const falta=()=>!RETOS[r].libre&&pred===null;
const espera=si=>{for(const id of['emp','rei'])$(id).classList.toggle('espera',si);$('rt').classList.remove('falta')};
const avisa=()=>{const e=$('rt');e.classList.remove('falta');$('fb').textContent='';void e.offsetWidth;e.classList.add('falta');$('fb').textContent='Antes de empezar, elige una de estas tres hipótesis.';e.scrollIntoView({block:'nearest'})};
const reto=i=>{r=i;hecho=false;pred=null;const x=RETOS[i];Object.assign(E,x.ini,x.f);reinicia();nav();
  for(const[k,id]of[['F','lf'],['R','lr'],['m','lm']]){const fi=k in x.f;$(id).classList.toggle('fijo',fi);$(id).querySelector('input').disabled=fi}
  $('que').textContent=junta(x.libre?x.h:x.q);$('ops').innerHTML=x.libre?'':x.o.map((o,j)=>`<button type="button" data-o="${j}">${o}</button>`).join('');
  espera(!x.libre);if(!x.libre)$('fb').textContent='Elige tu hipótesis: ¿qué crees que pasará? Después lo compruebas.';mandos()};
const mandos=()=>{for(const[k,id,u]of[['F','iF','N'],['R','iR','N'],['m','iM','kg']]){$(id).value=E[k];$(id).nextElementSibling.textContent=E[k]+'\u00a0'+u}};
$('retos').onclick=e=>{const b=e.target.closest('button');if(b)reto(+b.dataset.r)};
$('ops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s){reto(+b.dataset.s);return}pred=+b.dataset.o;$('que').textContent=junta(RETOS[r].h);$('ops').innerHTML='';$('fb').textContent='Tu predicción: '+RETOS[r].o[pred]+'.';espera(false);$('emp').focus()};
for(const[k,id]of[['F','iF'],['R','iR'],['m','iM']])$(id).oninput=e=>{E[k]=+e.target.value;mandos()};
$('emp').onclick=()=>{if(falta())avisa();else E.emp=!E.emp};$('rei').onclick=()=>{if(falta())avisa();else reinicia()};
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

/* ---------- escena: motor «Arena de dibujos» de las animaciones ----------
   El trineo está quieto en x = 0 y se mueve el mundo. XT: cara trasera, donde apoya la palma y nace F. */
const az=(n,k=1)=>{const s=Math.sin(n*127.1+k*311.7)*43758.5453;return s-Math.floor(s)},XT=-1.12,movil=()=>W<H*1.6,resto=(x,n)=>((x%n)+n)%n;
Object.assign(M,{pino:['#2f9d78',.5],pino2:['#27876f',.45]});
const cono=(r,h)=>new T.LatheGeometry([[0,0],[r*.9,0],[r,.05],[r*.96,.12],[.07,h-.04],[0,h]].map(q=>new T.Vector2(...q)),20);
const cHielo=new T.Color('#9fdcf4'),cNieve=new T.Color('#e9ecf8'),cTierra=new T.Color('#c99b6c'),M4=new T.Matrix4(),MOT=240,RAY=26;
const crea=S=>{const o={};
  o.pista=pieza(new T.BoxGeometry(60,.02,2.4),'suelo',S,10,-.012,-.35,0);o.pista.material=o.pista.material.clone();pieza(new T.BoxGeometry(60,.5,.04),'canto',S,10,-.27,.85,0);
  const inst=(g,c,n)=>{const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:c}),n);m.frustumCulled=false;S.add(m);return m};
  o.mota=inst(new T.IcosahedronGeometry(.05,0),'#6e4a38',MOT);/* más cuanto más rozamiento */
  o.raya=inst(new T.BoxGeometry(.7,.004,.035),'#ffffff',RAY);/* brillo del hielo */
  o.marca=[...Array(8)].map(()=>pieza(new T.BoxGeometry(.06,.012,2.4),'canto',S,0,.003,-.35,0));
  o.pino=[...Array(12)].map((_,i)=>{const g=grupo(S),c=i%2?'pino':'pino2';pieza(cil(.1,.4,.03),'madera',g,0,.2,0,.02);[[.62,.85,.3],[.48,.75,.8],[.32,.65,1.25]].forEach(([a,h,y])=>pieza(cono(a,h),c,g,0,y,0,.022));return g});
  o.diana=grupo(S);[[6,'rojo'],[4,'cinta'],[2,'rojo']].forEach(([a,c],i)=>pieza(new T.BoxGeometry(a,.012,2.4),c,o.diana,0,.008+i*.008,-.35,0));pieza(cil(.045,2.6,.02),'metal',o.diana,0,1.3,-1.45);pieza(caj(1,.55,.06,.02),'rojo',o.diana,.52,2.3,-1.45);
  /* trineo con cajas de 10 kg */
  const t=o.tri=grupo(S);for(const z of[-.42,.42]){pieza(caj(2.25,.09,.1,.04),'metal',t,.02,.06,z);const c=pieza(new T.TorusGeometry(.24,.05,10,18,Math.PI/2),'metal',t,1.13,.3,z);c.rotation.z=-Math.PI/2;for(const x of[-.75,0,.75])pieza(caj(.09,.26,.09,.03),'metal',t,x,.22,z,.02)}
  pieza(caj(2.2,.12,1,.04),'madera',t,0,.41,0);pieza(caj(.12,.72,1,.04),'madera',t,XT+.06,.78,0);sombra(t,.05,1.35,.7,.02);
  o.cajas=[...Array(9)].map((_,i)=>{const g=grupo(t,-.67+(i%3)*.67,.72+Math.floor(i/3)*.51);pieza(caj(.62,.48,.84,.04),['caja','pesa','caja'][(i+Math.floor(i/3))%3],g);pieza(caj(.14,.495,.855,.04),'cinta',g,0,0,0,.008);return g});
  o.r=hazRobot(S,0);return o};
const mueve=o=>{const k=E.R/100,q=o.pista.material.color;q.copy(k<.5?cHielo:cNieve).lerp(k<.5?cNieve:cTierra,k<.5?k*2:k*2-1);
  const pon=(m,n,F)=>{m.count=n;for(let i=0;i<n;i++)F(i);m.instanceMatrix.needsUpdate=true};
  pon(o.mota,Math.round(MOT*k),i=>{const s=.6+az(i,7);M4.makeScale(s,s*.7,s);M4.setPosition(resto(az(i)*36-E.x,36)-12,.02,az(i,4)*2.3-1.5);o.mota.setMatrixAt(i,M4)});
  pon(o.raya,k<.45?RAY:0,i=>{M4.makeScale(.5+az(i,3),1,1);M4.setPosition(resto(az(i,5)*36-E.x,36)-12,.004,az(i,6)*2.1-1.4);o.raya.setMatrixAt(i,M4)});
  o.marca.forEach((m,j)=>m.position.x=resto(j*5-E.x,40)-15);
  o.pino.forEach((p,j)=>{p.position.set(resto(j*3.4+az(j,8)*2-E.x,40.8)-14,.05,-2.3-az(j,9)*1.3);p.scale.setScalar(.72+az(j,2)*.35)});
  o.diana.visible=!!RETOS[r].diana;o.diana.position.x=D-E.x;
  o.cajas.forEach((c,i)=>c.visible=i<E.m/10-1);o.tri.position.y=E.v>0?Math.sin(E.x*9)*.012*k:0;
  /* em: 1 con la palma en el trineo; al soltar, el robot baja los brazos y se queda atrás */
  const em=E.emp?mez(0,1,1+E.rob*3):0;o.r.t.rotation.z=-.07*em;o.r.g.position.x=XT+.5-PALMA(em)+E.rob;o.r.g.visible=E.rob>-14;const br=E.emp?0:mez(0,.6,-E.rob*1.4);for(const b of o.r.bs)b.rotation.z=br;o.r.ru.forEach(w=>w.rotation.z=-(E.x+E.rob)/.27)};
const atras=()=>{/* colinas: pasan despacio, porque están lejos */
  const h=(y,al,c,k,d)=>{g2.fillStyle=c;g2.beginPath();g2.moveTo(0,H);for(let i=0;i<=W+20;i+=20){const u=(i-ox)/esU+E.x*d;g2.lineTo(i,oy-(y+al*(Math.sin(u*.55+k)+.5*Math.sin(u*1.17+k*2)))*esU)}g2.lineTo(W,H);g2.fill()};
  h(1.75,.32,'#4a2a78',1,.03);h(1.15,.16,'#5b338a',4,.12);g2.fillStyle='#170c33';g2.fillRect(0,P(0,-.4,.87)[1],W,H)};
const capa=()=>{const[F,R]=fuerzas(),m=movil(),EN=m?115:75;/* newtons por metro de flecha */
  for(let k=Math.floor(E.x/5)-3;k<E.x/5+4;k++){const[a,b]=P(k*5-E.x,-.27,.87);if(a>f&&a<W-f)texto([[k*5+' m','#fff']],a,b,{fondo:false,z:f*.82})}
  if(F>0){const a=P(XT,.77,.5),b=P(XT+F/EN,.77,.5);flecha(a,b,CF);texto([[(m?'':'empuje ')+'F = '+F+' N',CF]],b[0]+f*.4,b[1],{al:'left'})}
  if(R>0){const a=P(XT,.04,.62),b=P(XT-R/EN,.04,.62);flecha(a,b,CF);texto([[(m?'':'rozamiento ')+'F_r = '+nf(R)+' N',CF]],b[0]-f*.4,b[1],{al:'right'})}
  const y=Math.max(1.35,.98+Math.ceil((E.m/10-1)/3)*.51)+.3,a=P(XT,y,.5);if(E.v>0)flecha(a,P(XT+E.v*(m?.07:.13),y,.5),CVE,1);texto([['velocidad v = '+nf(E.v,1)+' m/s',CVE]],a[0],a[1]-f*1.3,{al:'left'})};
let dibuja;try{dibuja=juego({contorno:.03,letra:.23,oblicua:[.34,.32,.5],crea,mueve,atras,capa,marco:v=>$('esc').clientWidth<$('esc').clientHeight*1.6?[-3.2,3.5,-.95,5]:[-4.6,8.9,-.75,3.75]})}catch(e){$('msj').textContent='Este equipo no puede mostrar gráficos 3D.';throw e}
$('msj').remove();
const pinta=()=>{const[F,R]=fuerzas();dibuja();graf();
  $('nr').textContent='Resultante = '+nf(F-R)+' N';$('na').textContent='a = '+nf((F-R)/E.m,2)+' m/s²';
  $('emp').textContent=E.emp?'Soltar':'Empujar';$('emp').setAttribute('aria-pressed',E.emp);$('barra').style.width=RETOS[r].s&&!hecho?Math.min(100,seg/RETOS[r].s*100)+'%':0};
let ant=0;const avanza=dt=>{const n=Math.max(1,Math.round(dt/.01));for(let i=0;i<n;i++){if(E.emp||E.v>0)paso(dt/n);arbitro(dt/n)}
  E.rob=E.emp?E.rob+(0-E.rob)*Math.min(1,dt*14):Math.max(-20,E.rob-Math.min(E.v,12)*dt*.9-(E.v>0?.4*dt:0));
  if(E.emp||E.v>0||!G.length){G.push([E.t,E.v]);while(G.length&&G[0][0]<E.t-10)G.shift()}};
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;avanza(dt);pinta();requestAnimationFrame(bucle)};
self.juego={E,reto,predice:i=>$('ops').children[i].click(),corre(s){for(let i=0;i<s*50;i++)avanza(.02)},hechos,fb:()=>$('fb').textContent};
/* El reto inicial va en la dirección: #r1 a #r4 */
const ini=/^#r([1-4])$/.exec(location.hash);reto(ini?ini[1]-1:0);requestAnimationFrame(bucle);
