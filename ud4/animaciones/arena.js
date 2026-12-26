/* Motor «Arena de dibujos»: estilo, piezas y pasos de las animaciones 3D. Sin nada de ninguna unidad.
   Cada animación es un archivo aparte que exporta un objeto por defecto; la lista de campos está en LEEME.md. */
import * as T from './three.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),lim=u=>Math.max(0,Math.min(1,u)),mez=(a,b,u)=>a+(b-a)*lim(u),suave=u=>{u=lim(u);return u*u*(3-2*u)};
/* ---------- estilo ---------- */
const TIN='#14213d',CF='#c2410c',CX='#1d4ed8',CVE='#7e22ce',CA='#0e7490',LINEA='#1d1430';
/* material: color en pantalla y gris en el papel (1 = blanco) */
const M={caja:['#ffc400',.80],cinta:['#fff3d0',.96],rojo:['#ff3f5e',.60],claro:['#eef2f6',.93],oscuro:['#6b7fa6',.50],canto:['#3a4a68',.42],alambre:['#dfe7f0',.92],metal:['#ccd6e2',.86],ojo:['#7ff0ff',1],pesa:['#1fa2ff',.70],madera:['#d98436',.72],plast:['#e0609f',.64],vidrio:['#4fb3f0',.84],suelo:['#8fd3f2',.90],suelo2:['#74c2e8',.80],blanco:['#ffffff',1]};
const rampa=(()=>{const n=64,d=new Uint8Array(n);for(let i=0;i<n;i++){const x=i/(n-1);d[i]=255*(.26+.30*T.MathUtils.smoothstep(x,.46,.5)+.44*T.MathUtils.smoothstep(x,.74,.78))}const t=new T.DataTexture(d,n,1,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
const mc={},mg={},color=n=>mc[n]??=n==='ojo'||n==='blanco'?new T.MeshBasicMaterial({color:M[n][0]}):new T.MeshToonMaterial({color:M[n][0],gradientMap:rampa,vertexColors:n==='alambre'});
const gris=n=>mg[n]??=new T.ShaderMaterial({vertexColors:n==='alambre',uniforms:{g:{value:M[n][1]},p:{value:n==='ojo'||n==='blanco'?0:1}},vertexShader:'varying vec3 n;varying float q;void main(){q=1.;\n#ifdef USE_COLOR\nq=color.r;\n#endif\nn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float g,p;varying vec3 n;varying float q;void main(){float d=dot(normalize(n),normalize(vec3(-.36,.85,.43)));float a=fwidth(d)+.004;float k=.56+.24*smoothstep(-.04-a,-.04+a,d)+.20*smoothstep(.52-a,.52+a,d);gl_FragColor=vec4(vec3(g*q*mix(1.,k,p)),1.);}'});
const bordes={},borde=g=>bordes[g]??=(()=>{const m=new T.MeshBasicMaterial({color:LINEA,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normalize(normal)*${g.toFixed(4)};`)};m.customProgramCacheKey=()=>'b'+g;return m})();
let PZ=[],GR=.03;/* GR: grosor del contorno */
const LIN=new T.MeshBasicMaterial({color:LINEA});
/* aristas que miran al alumno: sin ellas, en una pantalla con poco contraste una caja parece un rectángulo */
const aristas=(o,c,b)=>{if(!c)return;const g=b*.42,put=(m,x,y,z)=>{m.position.set(x,y,z);o.add(m)};if(c.r2){const m=new T.Mesh(new T.TorusGeometry(c.r2-c.b*.3,g,6,56),LIN);m.rotation.x=Math.PI/2;put(m,0,c.h/2-c.b*.3,0);return}
  const k=.29*c.r,[X,Y,Z]=[c.w/2-k,c.h/2-k,c.d/2-k],t=l=>new T.Mesh(new T.CapsuleGeometry(g,l,4,8),LIN);let m=t(2*X-c.r*.6);m.rotation.z=Math.PI/2;put(m,-c.r*.1,Y,Z);put(t(2*Y-c.r*.6),X,-c.r*.1,Z);m=t(2*Z-c.r*.6);m.rotation.x=Math.PI/2;put(m,X,Y,-c.r*.1)};
const pieza=(g,n,p,x=0,y=0,z=0,b=GR)=>{const o=new T.Mesh(g,color(n));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(b)o.add(new T.Mesh(g,borde(b)));p.add(o);PZ.push([o,n]);if(b)aristas(o,g.userData.c,b);return o};
const grupo=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
/* formas con normales suaves, para que el contorno no se rompa en las aristas */
const caj=(w,h,d,r)=>{r=Math.min(r,w*.49,h*.49,d*.49);const n=14,g=new T.BoxGeometry(1,1,1,n,n,n),p=g.attributes.position,q=g.attributes.normal,k=.5-5/n;for(let i=0;i<p.count;i++){const c=[p.getX(i),p.getY(i),p.getZ(i)],s=c.map(v=>v<0?-1:1),v=V(...c.map((x,j)=>Math.max(0,Math.abs(x)-k)*s[j]));if(v.lengthSq()<1e-9)v.set(...c.map(x=>Math.abs(x)>.499?x:0));const e=v.clone().normalize();q.setXYZ(i,e.x,e.y,e.z);const D=[w,h,d],b=c.map((x,j)=>Math.abs(x)>k?(D[j]/2-r)*s[j]:x/k*(D[j]/2-r));p.setXYZ(i,b[0]+e.x*r,b[1]+e.y*r,b[2]+e.z*r)}if(r<.15&&Math.min(w,h,d)>.11)g.userData.c={w,h,d,r};return g};
const cil=(r,h,b=.05)=>{b=Math.min(b,h*.49,r*.49);const P=[new T.Vector2(0,-h/2)];for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI/2;P.push(new T.Vector2(r-b+Math.cos(a)*b,-h/2+b+Math.sin(a)*b))}for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;P.push(new T.Vector2(r-b+Math.cos(a)*b,h/2-b+Math.sin(a)*b))}P.push(new T.Vector2(0,h/2));const g=new T.LatheGeometry(P,44);if(r>.2)g.userData.c={r2:r,b,h};return g};
const esf=r=>new T.SphereGeometry(r,48,32);
const helice=(vueltas,Rr,w)=>{const N=vueltas*40,K=12,g=new T.BufferGeometry(),P=new Float32Array((N+1)*K*3+6),Q=new Float32Array(P.length),C=new Float32Array(P.length).fill(1),ix=[],c0=(N+1)*K,c1=c0+1;
  for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=i*K+j,b=i*K+(j+1)%K;ix.push(a,b,a+K,b,b+K,a+K)}for(let j=0;j<K;j++){ix.push(c0,(j+1)%K,j,c1,N*K+j,N*K+(j+1)%K)}
  for(let i=0;i<=N;i++)for(let j=0;j<K;j++)C.fill(Math.sin(i/N*vueltas*2*Math.PI+Math.PI/2)<-.05?.5:1,(i*K+j)*3,(i*K+j)*3+3);g.setIndex(ix);g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,3));
  g.userData.largo=L=>{const y=t=>{const u=t*vueltas,d=w*2.02,s=(L-2*w-2*d)/(vueltas-2);return w+(u<1?u*d:u>vueltas-1?L-2*w-(vueltas-u)*d:d+(u-1)*s)};
    for(let i=0;i<=N;i++){const t=i/N,a=t*vueltas*2*Math.PI+Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);for(let j=0;j<K;j++){const f=j/K*2*Math.PI,c=Math.cos(f),s=Math.sin(f),q=(i*K+j)*3;Q.set([ca*c,s,sa*c],q);P.set([ca*(Rr+c*w),y(t)+s*w,sa*(Rr+c*w)],q)}}
    for(const[k,i]of[[c0,0],[c1,N]]){const a=i/N*vueltas*2*Math.PI+Math.PI/2,s=k===c0?-1:1;P.set([Math.cos(a)*Rr,y(i/N),Math.sin(a)*Rr],k*3);Q.set([-Math.sin(a)*s,0,Math.cos(a)*s],k*3)}
    g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true};g.userData.largo(1);return g};
const muelle=(p,x,y,v,r,w,L)=>{const o=pieza(helice(v,r,w),'alambre',p,x,y,0,GR*.7);o.frustumCulled=false;o.scale.z=.55;o.children[0].frustumCulled=false;o.geometry.userData.largo(L);return o};
/* sombra de apoyo, para que nada parezca flotar */
const sombra=(p,x,rx,rz,y=.004)=>{const m=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:'#20143f',transparent:true,opacity:.3,depthWrite:false}));m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);m.position.set(x,y,0);p.add(m);return m};
const luz=S=>{S.add(new T.HemisphereLight('#fff4ff','#a894dc',1.0));const s=new T.DirectionalLight('#fff6e6',2.9);s.position.set(-4.2,10,5);s.castShadow=true;s.shadow.mapSize.set(2048,2048);s.shadow.bias=-.0006;s.shadow.normalBias=.03;Object.assign(s.shadow.camera,{left:-12,right:14,top:12,bottom:-10,far:40});S.add(s)};

/* ---------- dibujo 2D: lo que se mide va siempre nítido ---------- */
let g2,f=20,gr=false,esU=100,W=1,H=1,ox=0,oy=0,cp=1,sp=0,kx=0,z0=0;
const P=(x,y,z=0)=>[ox+(x-kx*(z-z0))*esU,oy-(y*cp-z*sp)*esU],fu=z=>`700 ${z}px Calibri,Carlito,sans-serif`,tin=c=>gr?(c===CVE?'#3a3a3a':'#111'):c;
const recta=(a,b,c,w,raya)=>{g2.strokeStyle=c;g2.lineWidth=w;g2.lineCap='butt';g2.setLineDash(raya||[]);g2.beginPath();g2.moveTo(...a);g2.lineTo(...b);g2.stroke();g2.setLineDash([])};
const flecha=(a,b,c,raya,al=1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<4||al<=0)return;const u=[(b[0]-a[0])/L,(b[1]-a[1])/L],w=f*.32,p=Math.min(w*3.1,L*.7),h=p*.56,q=[b[0]-u[0]*p*.92,b[1]-u[1]*p*.92];g2.save();g2.globalAlpha=al;g2.lineJoin='round';
  for(const[co,e]of[['#fff',w*.8],[tin(c),0]]){recta([a[0]-u[0]*e/2,a[1]-u[1]*e/2],q,co,w+e,e||!raya?null:[w*1.7,w*1.1]);g2.fillStyle=g2.strokeStyle=co;g2.beginPath();g2.moveTo(...b);g2.lineTo(b[0]-u[0]*p-u[1]*h,b[1]-u[1]*p+u[0]*h);g2.lineTo(b[0]-u[0]*p+u[1]*h,b[1]-u[1]*p-u[0]*h);g2.closePath();if(e){g2.lineWidth=e;g2.stroke()}g2.fill()}g2.restore()};
/* texto con trozos de color: [['12 cm + ',TIN],['2 cm',CX]]; «_r» hace subíndice */
const texto=(tr,x,y,{al='center',fondo=true,z=f,alfa=1}={})=>{if(alfa<=0)return;if(typeof tr==='string')tr=[[tr,TIN]];const pz=[];for(const[s,c]of tr)s.split(/(_\w)/).forEach(q=>q&&pz.push(q[0]==='_'?[q[1],c,1]:[q,c,0]));let w=0;for(const q of pz){g2.font=fu(q[2]?z*.7:z);q[3]=g2.measureText(q[0]).width;w+=q[3]}
  const m=fondo?z*.32:0;let i=al==='left'?x:al==='right'?x-w-2*m:x-w/2-m;if(fondo)i=Math.max(3,Math.min(W-w-2*m-3,i));g2.save();g2.globalAlpha=alfa;if(fondo){g2.fillStyle='#fff';g2.beginPath();g2.roundRect(i,y-z*.66,w+2*m,z*1.32,z*.22);g2.fill()}i+=m;g2.textAlign='left';g2.textBaseline='middle';for(const q of pz){g2.font=fu(q[2]?z*.7:z);g2.fillStyle=q[1]==='#fff'?(gr?'#111':'#fff'):tin(q[1]);g2.fillText(q[0],i,y+(q[2]?z*.26:z*.05));i+=q[3]}g2.restore()};
const coma=(x,d=1)=>x.toFixed(d).replace('.',',');
const desplaza=(dy,fn)=>{const o=oy;oy-=dy*cp*esU;fn();oy=o};/* dibuja el 2D de un panel situado dy por encima */
/* ---------- objetos ya hechos ---------- */
const hazRobot=(S,x)=>{const g=grupo(S,x),c=grupo(g),ru=[];for(const q of[-.98,-.36]){const r=pieza(cil(.27,.5,.07),'oscuro',g,q,.27,.08);r.rotation.x=Math.PI/2;const e=pieza(caj(.3,.06,.1,.02),'metal',g,q,.27,.34,0);ru.push(e)}
  pieza(caj(1,.2,.62,.09),'oscuro',g,-.67,.47,0);const t=grupo(c,-.68,.55);pieza(caj(.58,.56,.62,.16),'rojo',t,0,.28,0);const k=grupo(t,.03,.56);pieza(caj(.8,.64,.76,.2),'claro',k,0,.36,0);pieza(caj(.56,.38,.1,.05),'oscuro',k,.13,.36,.36,.012);for(const q of[0,.26])pieza(caj(.1,.18,.04,.019),'ojo',k,q,.38,.42,0);
  pieza(cil(.03,.2,.01),'oscuro',k,-.1,.76,0,.015);pieza(esf(.085),'rojo',k,-.1,.9,0,.02);const bs=[-.36,.4].map(z=>{const b=grupo(t,.1,.22,z);pieza(caj(.68,.15,.15,.07),'claro',b,.3,0,0);pieza(caj(.13,.3,.24,.06),'oscuro',b,.645,0,0);return b});return{g,t,bs,ru}};
const hazCaja=(S,x)=>{const g=grupo(S,x);pieza(caj(1,1,1,.05),'caja',g,0,.5,0);pieza(caj(.2,1.015,1.015,.05),'cinta',g,0,.5,0,.01);sombra(g,.05,.62,.62);return g};
const hazSuelo=(S,a,b)=>{for(let i=a;i<b;i++)pieza(new T.BoxGeometry(1,.02,2.4),i&1?'suelo':'suelo2',S,i+.5,-.012,-.35,0);const o=pieza(new T.BoxGeometry(b-a,.5,.04),'canto',S,(a+b)/2,-.27,.85,0);return o};
const PALMA=em=>{const a=-.07*em;return .53-.68+.81*Math.cos(a)-.22*Math.sin(a)};
/* bola que se aplasta con caras planas y sin perder volumen */
const bola=()=>{const g=esf(1),b=g.attributes.position.array.slice();g.userData.alto=h=>{const e=mez(.5,1,(h-.55)/.65);let k=0;for(let i=0;i<60;i++)k+=(1-((i+.5)/60)**(2/e))**e/60;const a=Math.sqrt(.144/(k*h/2)),B=h/2,p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){const x=b[3*i],y=b[3*i+1],z=b[3*i+2],c=Math.hypot(x,z)||1e-9,q=c**e/c*a,m=V(x/c*c**(2-e)/a,Math.sign(y)*Math.abs(y)**(2-e)/B,z/c*c**(2-e)/a).normalize();p.setXYZ(i,x*q,B+Math.sign(y)*Math.abs(y)**e*B,z*q);n.setXYZ(i,m.x,m.y,m.z)}p.needsUpdate=n.needsUpdate=true;return a};g.userData.alto(1.2);return g};

/* ---------- motor de pasos ---------- */
const $=i=>document.getElementById(i);
let R,cam,E,n=0,u=1,ant=0;const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,paso=()=>E.pasos[n];
const escEsq=v=>E.q[v]??=(()=>{GR=E.contorno*.93;PZ=[];const S=new T.Scene();E.esquema(S,v);PZ.forEach(([o,n])=>o.material=gris(n));return S})();
const nbsp=t=>t.replace(/(\d) (cm|N\/m|N|m\/s²|m\/s|m|s|kg|g)(?![\wáéíóú\/])/g,'$1\u00a0$2').replace(/ ([·=+−]) /g,'\u00a0$1\u00a0');
const pinta=()=>{const p=paso(),q=!!p.esq,v=$('esc').clientWidth<$('esc').clientHeight*1.05,e=E;W=$('esc').clientWidth;H=$('esc').clientHeight;gr=q;if(!W||!H)return;
  const t=q?0:mez(p.a,p.b,u),s={n,u,t,p,o:e.o};
  /* oblicua [kx,ky,z0]: perspectiva caballera, lo que está en z0 se mide de frente sin deformar. pitch: vista inclinada en grados */
  const an=(e.pitch||0)*Math.PI/180,ob=e.oblicua;kx=ob?ob[0]:0;z0=ob?ob[2]:0;cp=ob?1:Math.cos(an);sp=ob?ob[1]:Math.sin(an);
  const m=e.marco(v,q,s);esU=Math.min(W/(m[1]-m[0]),H/(m[3]-m[2]));ox=W/2-(m[0]+m[1])/2*esU;oy=H/2+(m[2]+m[3])/2*esU;f=Math.max(12,Math.min(q?40:34,esU*(e.letra||.25)));if(W<600)f=Math.max(12.5,Math.min(f,17));
  if(R.tam!==W+'x'+H){R.tam=W+'x'+H;R.setSize(W,H,false)}Object.assign(cam,{left:-ox/esU,right:(W-ox)/esU,top:oy/esU,bottom:-(H-oy)/esU});cam.position.set(0,Math.sin(an)*60,Math.cos(an)*60);cam.lookAt(0,0,0);cam.updateProjectionMatrix();
  if(ob){cam.projectionMatrix.multiply(new T.Matrix4().set(1,0,-kx,-kx*(60-z0),0,1,-sp,-sp*60,0,0,1,0,0,0,0,1));cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
  if(!q)e.mueve(e.o,s);R.render(q?escEsq(v):e.S,cam);
  for(const id of['atras','capa']){const c=$(id),z=Math.min(devicePixelRatio,2);if(c.width!==Math.round(W*z)||c.height!==Math.round(H*z)){c.width=Math.round(W*z);c.height=Math.round(H*z)}g2=c.getContext('2d');g2.setTransform(z,0,0,z,0,0);g2.clearRect(0,0,W,H);
    if(id==='atras'){if(e.atras&&(!q||e.fondoEsquema))e.atras(s)}else if(q)e.capaEsq(v);else e.capa(s)}};
const rotula=()=>{$('esc').className=paso().esq?'esquema':'';$('txt').textContent=nbsp(paso().txt);$('num').textContent=(n+1)+' de '+E.pasos.length;$('ant').disabled=n===0;$('sig').disabled=n===E.pasos.length-1;$('rep').disabled=!paso().d;$('capa').setAttribute('aria-label',E.alt)};
/* index.html?pantalla dentro de la app: es una pantalla de la sesión. Los pasos los pide la app con sus botones y aquí solo se le dice en cuál está y si aún se mueve (RECS.visor, en recursos.js) */
const PANT=parent!==self&&new URLSearchParams(location.search).has('pantalla');let oida=false;
const dice=m=>{if(PANT)parent.postMessage(m,location.origin)},estado=()=>{if(oida)dice({tipo:'anim-estado',n,mueve:u<1})};
const va=(k,corre)=>{n=Math.max(0,Math.min(E.pasos.length-1,k));u=corre&&paso().d&&!quieto?0:1;rotula();estado()};
const acaba=()=>{if(u<1){u=1;estado()}};
/* si aún se mueve, «Siguiente» termina el paso en vez de saltárselo */
const sig=()=>{if(u<1)acaba();else if(n<E.pasos.length-1)va(n+1,true)};
const vuelve=()=>{if(parent!==self)parent.postMessage({tipo:'recurso-volver'},location.origin);else location.href='../index.html'};
/* «De seguido»: todos los pasos sin pulsar. seg: 0 apagado, 1 en marcha, 2 en pausa; espera: segundos quieto antes del paso siguiente.
   Lo justo para leer el texto: así una pregunta se queda en pantalla antes de que se vea la respuesta. */
let seg=0,espera=0;
const modo=v=>{seg=v;const b=$('seg');if(b)b.textContent=['▶ De seguido','❚❚ Pausa','▶ Seguir'][v]};
const reposa=()=>{const p=paso(),leer=2+p.txt.length/16;espera=p.d&&!quieto?Math.max(2.5,leer-p.d):leer;if(n===E.pasos.length-1)modo(0)};
const entra=k=>{va(k,true);reposa()};
/* al pulsar tiene que pasar algo ya: si el dibujo está quieto, se va directo al paso siguiente (desde el último, se repite desde el primero con movimiento) */
const seguido=()=>{if(seg===1)modo(2);else if(seg===2){modo(1);if(u===1)espera=0}else{modo(1);if(u<1)reposa();else entra(n<E.pasos.length-1?n+1:1)}};
const mano=f=>()=>{modo(0);f()};/* cualquier botón de paso corta el modo seguido */
const bucle=ms=>{const dt=Math.min(.05,(ms-ant)/1000);ant=ms;if(seg!==2){if(u<1){u=Math.min(1,u+dt/paso().d);if(u===1)estado()}else if(seg&&(espera-=dt)<=0)entra(n+1)}pinta();requestAnimationFrame(bucle)};
const monta=()=>{R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,0);cam=new T.OrthographicCamera(-1,1,1,-1,.1,200)};
const construye=anim=>{E=anim;E.contorno||=.026;if(!E.S){GR=E.contorno;PZ=[];E.q={};E.S=new T.Scene();luz(E.S);E.o=E.crea(E.S)}};
/* para un juego: sin pasos ni botones. Devuelve la función que dibuja un fotograma */
export function juego(anim){monta();n=0;anim.pasos=[{a:0,b:0}];construye(anim);return pinta}
export function arranca(anim){const nueva=!R;
  if(nueva){monta();
    $('sig').onclick=mano(sig);$('ant').onclick=mano(()=>va(n-1,false));$('rep').onclick=mano(()=>va(n,true));if($('seg'))$('seg').onclick=seguido;$('vol').onclick=vuelve;
    if(PANT){addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent||!e.data)return;const d=e.data;if(d.tipo==='anim-paso'){oida=true;mano(()=>va(d.n,d.corre))()}else if(d.tipo==='anim-termina')mano(acaba)()});
      addEventListener('keydown',e=>{if(/^(Arrow(Left|Right)|Page(Up|Down))$/.test(e.key)){e.preventDefault();dice({tipo:'anim-tecla',key:e.key})}})}
    else addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();mano(sig)()}if(e.key==='ArrowLeft'){e.preventDefault();mano(()=>va(n-1,false))()}if(e.key==='Escape')vuelve()})}
  construye(anim);document.title=E.titulo;
  modo(0);va(0);if(nueva)requestAnimationFrame(bucle);dice({tipo:'anim-lista',pasos:E.pasos.length})}
/* para las capturas: prueba.pon(paso, avance de 0 a 1) */
self.prueba={pon(k,c=1){va(k);u=c;pinta();u=c},para(){paso().d=1e9},limpio(b){document.body.classList.toggle('limpio',b)},get pasos(){return E.pasos.length}};
export {T,V,lim,mez,suave,coma,TIN,CF,CX,CVE,CA,LINEA,M,pieza,grupo,caj,cil,esf,helice,muelle,bola,sombra,P,recta,flecha,texto,tin,desplaza,hazRobot,PALMA,hazCaja,hazSuelo,g2,f,gr,esU,W,H,ox,oy,cp,sp,kx,z0,GR};
