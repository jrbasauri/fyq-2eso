/* Vía de montaña rusa y vagoneta, comunes a la animación y al juego.
   perfil: nodos [x, altura, pendiente] unidos por cúbicas; cada tramo se lleva roz[i] kJ, repartidos por igual en su recorrido.
   viaje: sale en reposo con 20 kJ por cada metro de altura; la velocidad sale de la cinética en cada punto. */
import {T,pieza,grupo,caj,cil,GR} from './arena.js';
export const KJM=20,MASA=KJM*1000/9.8;
export const perfil=(nodos,roz=[])=>{const D=[];let s=0,te=0;for(let i=0;i<nodos.length-1;i++){const[a,ya,ma]=nodos[i],[b,yb,mb]=nodos[i+1],l=b-a,N=600,Q=[];let L=0;
    for(let j=0;j<=N;j++){const u=j/N,u2=u*u,u3=u2*u,y=(2*u3-3*u2+1)*ya+(u3-2*u2+u)*l*ma+(3*u2-2*u3)*yb+(u3-u2)*l*mb,x=a+u*l;if(j)L+=Math.hypot(x-Q[j-1][0],y-Q[j-1][1]);Q.push([x,y,L])}
    Q.forEach(([x,y,q],j)=>{if(i&&!j)return;D.push([x,y,s+q,te+(roz[i]||0)*q/L,i])});s+=L;te+=roz[i]||0}
  return{D,nodos,en(x){let i=0,j=D.length-1;x=Math.max(D[0][0],Math.min(D[j][0],x));while(j-i>1){const n=(i+j)>>1;D[n][0]<=x?i=n:j=n}const p=D[i],q=D[j],u=(x-p[0])/(q[0]-p[0]);return{y:p[1]+(q[1]-p[1])*u,s:p[2]+(q[2]-p[2])*u,a:Math.atan2(q[1]-p[1],q[0]-p[0])}}}};
/* [t, x, térmica, cinética]; alto: índice del punto en que se para y retrocede */
export const viaje=(pf,E,vuelve=()=>false)=>{const D=pf.D,R=[[0,D[0][0],0,E-KJM*D[0][1]]],v=c=>Math.sqrt(2*Math.max(c,0)*1000/MASA);let t=0,te=0,c=R[0][3],s=1,i=0,alto=-1;
  for(;;){const j=i+s;if(j<0||j>=D.length)break;const te2=te+Math.abs(D[j][3]-D[i][3]),c2=E-te2-KJM*D[j][1];
    if(c2<=0&&!(i===0&&s>0)){if(alto>=0)break;alto=R.length-1;R[alto][3]=0;s=-1;c=0;if(vuelve(D[i])||i===0)break;/* vuelve por donde ha subido */const k=i-1,cc=E-te-Math.abs(D[k][3]-D[i][3])-KJM*D[k][1];if(cc<=0)break;continue}
    t+=2*(Math.abs(D[j][2]-D[i][2]))/((v(c)+v(c2))||1e-6);te=te2;c=c2;i=j;R.push([t,D[i][0],te,c]);if(s<0&&vuelve(D[i]))break}
  return{R,t,alto,E,en(x){if(x>=t)return R.at(-1);let a=0,b=R.length-1;while(b-a>1){const n=(a+b)>>1;R[n][0]<=x?a=n:b=n}const p=R[a],q=R[b],u=(x-p[0])/((q[0]-p[0])||1);return p.map((z,k)=>z+(q[k]-z)*u)},cuando(x){return R.find(r=>r[1]>=x)?.[0]}}};
export const partes=(pf,V,[,x,te,c])=>[['potencial',V.E-te-c],['cinética',c],['térmica',te]];
/* dibuja la vía sobre un grupo; se puede volver a llamar para rehacerla */
export const hazVia=(g,pf,x0,pilar='metal')=>{const D=pf.D,pts=[];if(x0<D[0][0])for(let x=x0;x<D[0][0]-.2;x+=.5)pts.push([x,D[0][1]]);let l=-1;for(const d of D)if(d[2]-l>.28){pts.push([d[0],d[1]]);l=d[2]}
  for(const z of[-.42,.42]){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1]-.09,z)));pieza(new T.TubeGeometry(c,pts.length*2,.09,8,false),'metal',g,0,0,0,GR*.8)}
  let u=-9;for(const p of pts)if(Math.hypot(p[0]-u[0],p[1]-u[1])>.95||u===-9){const q=pts[Math.min(pts.length-1,pts.indexOf(p)+1)],o=pieza(caj(.22,.12,1.15,.04),'madera',g,p[0],p[1]-.24,0,GR*.6);o.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0])||0;u=p}
  let w=-9;for(const p of pts)if(p[0]-w>1.75&&p[1]>.7){for(const z of[-.45,.45])pieza(cil(.085,p[1]-.3,.02),pilar,g,p[0],(p[1]-.3)/2-.12,z,GR*.7);w=p[0]}return g};
export const hazVagon=(S,k=1)=>{const g=grupo(S),e=grupo(g);e.scale.setScalar(k);for(const x of[-.5,.5])for(const z of[-.42,.42]){const r=pieza(cil(.17,.12,.03),'oscuro',e,x,.17,z,GR*.7);r.rotation.x=Math.PI/2}
  pieza(caj(1.6,.55,.95,.05),'rojo',e,0,.55,0);pieza(caj(.3,.32,.97,.05),'rojo',e,-.65,.95,0);pieza(caj(1.62,.12,.97,.04),'cinta',e,0,.5,0,GR*.5);
  pieza(caj(.62,.56,.6,.16),'claro',e,.12,1.12,0);pieza(caj(.42,.3,.08,.035),'oscuro',e,.22,1.14,.29,GR*.4);for(const x of[.13,.32])pieza(caj(.07,.15,.04,.018),'ojo',e,x,1.15,.335,0);pieza(cil(.025,.16,.008),'oscuro',e,0,1.47,0,GR*.5);
  /* las cuatro ruedas tocan la vía */
  const x1=pf=>pf.D[0][0],alt=(pf,x)=>x<x1(pf)?pf.D[0][1]:pf.en(x).y;
  return{g,pon(pf,x){let a=0;for(let i=0;i<4;i++){const d=.5*k*Math.cos(a);a=Math.atan2(alt(pf,x+d)-alt(pf,x-d),2*d)}const d=.5*k*Math.cos(a);g.position.set(x,(alt(pf,x+d)+alt(pf,x-d))/2,0);g.rotation.z=a}}};
