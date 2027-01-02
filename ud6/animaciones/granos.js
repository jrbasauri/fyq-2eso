/* Partículas de las animaciones de la UD6. Líquido: discos que chocan entre sí (dinámica molecular en 2D). Sólido: cada partícula, atada a su sitio y a sus vecinas.
   Nunca se paran: siguen moviéndose cuando el paso ha terminado. La estela enseña por dónde han pasado: más larga, más rápida. La rapidez está exagerada.
   Con movimiento reducido, o con el botón «Parar», se quedan quietas con su estela. */
import {T,M,TIN,LINEA,lim,P,g2,f,gr,GR,recta,texto,pieza,grupo} from './arena.js';
M.grano=['#93a1b8',.70];M.acero=['#66758f',.52];M.cobre=['#c96a3c',.62];M.palo=['#ecca92',.88];M.hierro=['#7d8ba4',.58];
export const TE='#A8327A',EN='#8a6a00';
export const azar=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const reloj={para:false};
const VIEJO=[2,4,6,8,10,12,14,16],MEM=18,DT=1/240;
const luzG='varying vec3 n;void main(){n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}';
const grisI=k=>new T.ShaderMaterial({uniforms:{g:{value:k}},vertexShader:luzG,fragmentShader:'uniform float g;varying vec3 n;void main(){float d=dot(normalize(n),normalize(vec3(-.36,.85,.43)));float k=.62+.22*smoothstep(-.06,-.02,d)+.16*smoothstep(.5,.54,d);gl_FragColor=vec4(vec3(g*k),1.);}'});
const rampa=(()=>{const d=new Uint8Array(64);for(let i=0;i<64;i++){const x=i/63;d[i]=255*(.42+.25*T.MathUtils.smoothstep(x,.46,.5)+.33*T.MathUtils.smoothstep(x,.74,.78))}const t=new T.DataTexture(d,64,1,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
const instancias=(p,geo,mat,n,orden)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.renderOrder=orden||0;p.add(m);return m};
/* o: {n,r,mat,gris (dibujo para imprimir),z} */
const dibujo=(p,o)=>{const g=new T.Group();p.add(g);g.position.z=o.z||0;const pl=q=>{if(o.plana){const a=q.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)*.12)}return q},e=pl(new T.SphereGeometry(o.r,20,14)),ca=new T.CircleGeometry(o.r*.93,22),b=o.borde||GR*.8;
  const D=VIEJO.map((v,i)=>instancias(g,ca,new T.MeshBasicMaterial({color:o.gris?'#555555':'#3c3563',transparent:true,opacity:.21-.02*i,depthWrite:false}),o.n,1));
  const bo=instancias(g,pl(new T.SphereGeometry(o.r+b,20,14)),new T.MeshBasicMaterial({color:LINEA,side:T.BackSide}),o.n,2),cu=instancias(g,e,o.gris?grisI(M[o.mat][1]):new T.MeshToonMaterial({color:M[o.mat][0],gradientMap:rampa}),o.n,2);
  const m=new T.Matrix4();return{g,pinta(h){for(let i=0;i<o.n;i++){const q=h[0];m.makeTranslation(q[2*i],q[2*i+1],0);cu.setMatrixAt(i,m);bo.setMatrixAt(i,m);VIEJO.forEach((v,k)=>{const w=h[Math.min(v,h.length-1)];m.makeTranslation(w[2*i],w[2*i+1],-o.r*(o.plana?.12:1)-.02-.002*k);D[k].setMatrixAt(i,m)})}[bo,cu,...D].forEach(x=>x.instanceMatrix.needsUpdate=true)}}};
/* o.tipo 'l' (líquido, llena la caja) o 's' (sólido, en filas). o.caja=[x0,x1,y0,y1]; en el sólido, o.sitios=[[x,y],…].
   v(i): rapidez media de la partícula i ahora mismo (función, para poder dar una temperatura distinta en cada sitio). */
export const nube=(p,o)=>{boton();const rnd=azar(o.semilla||7),nor=()=>Math.sqrt(-2*Math.log(1-rnd()))*Math.cos(6.28318*rnd()),r=o.r,liq=o.tipo==='l',c=o.caja;let S=o.sitios;
  if(liq){S=[];const w=c[1]-c[0]-2*r,h=c[3]-c[2]-2*r,nx=Math.round(Math.sqrt(o.n*w/h)),ny=Math.ceil(o.n/nx);for(let i=0;i<o.n;i++)S.push([c[0]+r+w*((i%nx)+.5)/nx,c[2]+r+h*(Math.floor(i/nx)+.5)/ny])}
  const N=S.length,x=new Float64Array(2*N),u=new Float64Array(2*N),a=new Float64Array(2*N);S.forEach((q,i)=>{x[2*i]=q[0];x[2*i+1]=q[1];u[2*i]=nor()*.5;u[2*i+1]=nor()*.5});
  const pares=[];if(!liq)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(Math.hypot(S[i][0]-S[j][0],S[i][1]-S[j][1])<o.paso*1.2)pares.push([i,j]);
  const d=dibujo(p,Object.assign({n:N},o)),hist=[],K=1400,W2=(o.w||13)**2;let v=()=>1,resto=0,nP=-1;
  const fuerza=()=>{a.fill(0);const cho=(i,j)=>{const X=x[2*i]-x[2*j],Y=x[2*i+1]-x[2*j+1],q=X*X+Y*Y;if(q>=4*r*r||q<1e-9)return;const l=Math.sqrt(q),k=K*(2*r-l)/l;a[2*i]+=k*X;a[2*i+1]+=k*Y;a[2*j]-=k*X;a[2*j+1]-=k*Y};
    if(liq){for(let i=0;i<N;i++){for(let j=i+1;j<N;j++)cho(i,j);const X=x[2*i],Y=x[2*i+1],m=r+.09,k=2*K;if(X<c[0]+m)a[2*i]+=k*(c[0]+m-X);if(X>c[1]-m)a[2*i]-=k*(X-c[1]+m);if(Y<c[2]+m)a[2*i+1]+=k*(c[2]+m-Y);if(Y>c[3]-m)a[2*i+1]-=k*(Y-c[3]+m)}}
    else{for(let i=0;i<N;i++){if(c){const X=x[2*i],Y=x[2*i+1],m=r+.02;if(X<c[0]+m)a[2*i]+=K*(c[0]+m-X);if(X>c[1]-m)a[2*i]-=K*(X-c[1]+m);if(Y<c[2]+m)a[2*i+1]+=K*(c[2]+m-Y);if(Y>c[3]-m)a[2*i+1]-=K*(Y-c[3]+m)}a[2*i]-=W2*(x[2*i]-S[i][0]);a[2*i+1]-=W2*(x[2*i+1]-S[i][1])}for(const[i,j]of pares)cho(i,j)}};
  const tic=()=>{for(let i=0;i<2*N;i++){u[i]+=a[i]*DT/2;x[i]+=u[i]*DT}fuerza();for(let i=0;i<2*N;i++)u[i]+=a[i]*DT/2;
    if(liq){let e=0;for(let i=0;i<2*N;i++)e+=u[i]*u[i];const k=1+.02*(v(0)/Math.sqrt(e/N)-1);for(let i=0;i<2*N;i++)u[i]*=k}
    else{const G=2.2,q=Math.exp(-G*DT),b=Math.sqrt(1-q*q);for(let i=0;i<N;i++){const s=v(i)/Math.SQRT2*b;u[2*i]=u[2*i]*q+s*nor();u[2*i+1]=u[2*i+1]*q+s*nor()}}};
  const guarda=()=>{hist.unshift(Float32Array.from(x));if(hist.length>MEM)hist.pop()};
  const corre=s=>{resto+=s;while(resto>=4*DT){resto-=4*DT;for(let k=0;k<4;k++)tic();guarda()}};
  fuerza();const yo={x,S,N,r,hist,
    /* desplaza a la vez el sitio y la partícula (un cuerpo que se mueve entero) */
    lleva(i,dx){S[i][0]+=dx;x[2*i]+=dx;for(const h of hist)h[2*i]+=dx},
    g:d.g,ver(q){d.g.visible=q},
    /* avanza el tiempo real transcurrido y dibuja; n: paso de la animación */
    vive(vel,dt,n){v=vel;if(quieto){if(n!==nP){corre(2);nP=n}}else if(!reloj.para)corre(dt);d.pinta(hist)},
    asienta(vel,s){v=vel;corre(s);d.pinta(hist);return yo}};
  guarda();return yo};
/* botón que detiene todas las partículas para mirarlas con calma */
const boton=()=>{const b=document.getElementById('par');if(b&&!quieto&&b.hidden){b.hidden=false;b.onclick=()=>{reloj.para=!reloj.para;b.textContent=reloj.para?'▶ Mover':'❚❚ Parar';b.setAttribute('aria-pressed',reloj.para)}}};
/* tiempo real entre fotogramas */
let ant=0;export const dtReal=()=>{const h=performance.now(),d=Math.min(.034,(h-ant)/1000);ant=h;return d};
/* rastro de una partícula marcada: los últimos segundos de recorrido */
export const rastro=seg=>{let L=[],cl=null,ac=0;return{mira(q,i,dt,clave){if(clave!==cl){cl=clave;L=[]}if(reloj.para||quieto&&L.length)return;ac+=dt;if(ac<.03&&L.length)return;ac=0;L.push([q.x[2*i],q.x[2*i+1]]);if(L.length>seg/.03)L.shift()},
  pinta(q,i,ver=true){if(ver&&L.length>1){g2.save();g2.lineJoin=g2.lineCap='round';for(const[c,w]of[['#fff',f*.28],['#111',f*.12]]){g2.strokeStyle=c;g2.lineWidth=w;g2.beginPath();L.forEach((z,k)=>g2[k?'lineTo':'moveTo'](...P(z[0],z[1])));g2.stroke()}g2.restore()}anillo(q.x[2*i],q.x[2*i+1],q.r)}}};
export const anillo=(x,y,r)=>{const c=P(x,y),R=(P(r,0)[0]-P(0,0)[0])*1.28;for(const[k,w]of[['#fff',f*.36],['#111',f*.2]]){g2.strokeStyle=k;g2.lineWidth=w;g2.beginPath();g2.arc(c[0],c[1],R,0,7);g2.stroke()}};
/* ventana con lo que se ve «por dentro» */
export const ventana=(x0,x1,y0,y1)=>{const a=P(x0,y1),b=P(x1,y0);g2.fillStyle=gr?'#fff':'#f1eef9';g2.strokeStyle='#1d1430';g2.lineWidth=Math.max(2,f*.14);g2.beginPath();g2.roundRect(a[0],a[1],b[0]-a[0],b[1]-a[1],f*.35);g2.fill();g2.stroke()};
/* lupa: círculo sobre el objeto y líneas hasta la ventana */
export const lupa=(x,y,R,A,B)=>{const c=P(x,y),k=(P(R,0)[0]-P(0,0)[0]);for(const[co,w]of[[gr?'#fff':'#1d1430',5],[gr?'#111':'#fff',2.5]]){g2.strokeStyle=co;g2.lineWidth=w;g2.beginPath();g2.arc(c[0],c[1],k,0,7);g2.stroke();for(const q of[A,B]){const e=P(...q),l=Math.hypot(e[0]-c[0],e[1]-c[1]);recta([c[0]+(e[0]-c[0])*k/l,c[1]+(e[1]-c[1])*k/l],e,co,w,[8,6])}}};
/* termómetro: x, base y altura en unidades de escena. En magenta, el color de la temperatura; nunca rojo ni azul */
export const termo=(x,y,h,t,lo=0,hi=100,al='left')=>{const a=P(x,y),b=P(x,y+h),w=Math.max(9,f*.5),n=a[1]-(a[1]-b[1])*lim((t-lo)/(hi-lo)),c=gr?'#444':TE;g2.save();g2.fillStyle='#fff';g2.strokeStyle='#111';g2.lineWidth=2.5;g2.beginPath();g2.roundRect(a[0]-w/2,b[1]-w/2,w,a[1]-b[1]+w,w/2);g2.fill();g2.stroke();g2.beginPath();g2.arc(a[0],a[1]+w*.5,w*.85,0,7);g2.fill();g2.stroke();
  g2.fillStyle=c;g2.beginPath();g2.arc(a[0],a[1]+w*.5,w*.6,0,7);g2.fill();g2.fillRect(a[0]-w*.24,n,w*.48,a[1]-n+w*.3);g2.restore();if(al)texto([[Math.round(t)+'\u00a0°C',TE]],al==='left'?a[0]+w*1.1:a[0]-w*1.1,b[1]+f*.6,{al,z:f*1.25})};
/* flecha de energía, dorada y maciza; g: grosor de 0 a 1, según la diferencia de temperatura */
export const energia=(a,b,g,rot,dy=-1.35)=>{if(g<=.02)return;const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],w=f*(.12+.62*g),p=Math.min(L*.5,w+f*.75),h=w+f*.38,q=(s,t)=>[a[0]+u[0]*s+n[0]*t,a[1]+u[1]*s+n[1]*t],C=[q(0,-w),q(L-p,-w),q(L-p,-h),q(L,0),q(L-p,h),q(L-p,w),q(0,w)];
  g2.save();g2.lineJoin='round';g2.beginPath();C.forEach((z,i)=>g2[i?'lineTo':'moveTo'](...z));g2.closePath();g2.strokeStyle='#fff';g2.lineWidth=f*.3;g2.stroke();g2.fillStyle=gr?'#cfcfcf':'#e0ab1c';g2.fill();g2.strokeStyle='#1d1430';g2.lineWidth=2.5;g2.stroke();g2.restore();if(rot)texto([[rot,EN]],(a[0]+b[0])/2,(a[1]+b[1])/2+f*dy,{z:f})};
/* vidrio, agua y otros cuerpos que dejan ver lo de dentro */
export const claro=(p,geo,col,gri,op,x=0,y=0,z=0,papel)=>{const m=new T.Mesh(geo,papel?new T.MeshBasicMaterial({color:new T.Color(gri,gri,gri),transparent:true,opacity:op,depthWrite:false}):new T.MeshToonMaterial({color:col,gradientMap:rampa,transparent:true,opacity:op,depthWrite:false}));m.position.set(x,y,z);p.add(m);return m};
export const aviso=(t,x,y,al='right')=>texto(t,...P(x,y),{al,z:Math.max(12.5,f*.85)});
/* gotitas de colorante: q(i) da [x,y] */
export const gotas=(p,n,r,papel,z=0)=>{const a=instancias(p,new T.SphereGeometry(r+GR*.35,14,10),new T.MeshBasicMaterial({color:LINEA,side:T.BackSide}),n,2),b=instancias(p,new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:papel?'#5a5a5a':'#8e3fc0'}),n,2),m=new T.Matrix4();return{pon(q){for(let i=0;i<n;i++){const[x,y]=q(i);m.makeTranslation(x,y,z);a.setMatrixAt(i,m);b.setMatrixAt(i,m)}a.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=true},ver(v){a.visible=b.visible=v}}};
M.llama=['#ff8a1f',.8];M.llama2=['#ffe066',.97];M.cera=['#f7e3a1',.9];
/* llama con la punta en y=0: así toca lo que calienta */
export const llama=(p,x,y,k=1)=>{const g=grupo(p,x,y,0),con=(q,n,z)=>pieza(new T.LatheGeometry([[0,-.09],[.1,-.05],[.16,.06],[.15,.18],[.09,.36],[.03,.5],[0,.56]].map(w=>new T.Vector2(w[0]*q,w[1]*q)),24),n,g,0,-.56*k,z,n==='llama'?GR*.8:0);con(1.45*k,'llama',0);g.children[0].position.y=-.81*k+.0;con(.75*k,'llama2',.25*k);g.children[1].position.y=-.72*k;g.children.forEach(m=>m.receiveShadow=m.castShadow=false);return g};
