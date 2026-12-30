import {T,TIN,CX,lim,pieza,grupo,caj,cil,esf,sombra,P,recta,texto,g2,f,gr,W,H} from './arena.js';
import {barras,zona,hazPie,NARIZ} from './barras.js';
/* ========== El péndulo y la nariz ==========
   Hilo de 2 m, bola que sale 0,5 m por encima del punto más bajo con 20 J de potencial (40 J por metro). El rozamiento se lleva
   lo mismo por cada metro de recorrido, y en total 1 J en una ida y vuelta. La velocidad sale de la cinética en cada punto. */
const L=2,EP=40,m=EP/9.8,H0=.5,A0=Math.acos(1-H0/L),PIV=2.62,R=.16;
/* recorre la ida y la vuelta a pasos iguales de ángulo; k: J por radián. Guarda [t, ángulo, térmica, cinética] */
const viaje=(ec,k)=>{const E=20+ec,D=[[0,-A0,0,ec]];let te=0,a=-A0,t=0,s=1;const da=1e-4,v=c=>Math.sqrt(2*Math.max(c,0)/m)/L;
  const cin=(a,te)=>E-te-EP*L*(1-Math.cos(a));let c=ec,abajo=0;
  for(let q=0;q<2;q++){for(;;){const b=a+s*da,c2=cin(b,te+k*da);if(c2<=0)break;t+=2*da/(v(c)+v(c2));a=b;te+=k*da;c=c2;if(!abajo&&a>=0)abajo=t;D.push([t,a,te,c])}c=0;D.push([t,a,te,0]);s=-1}
  return{D,t,abajo,E,en(x){let i=0,j=D.length-1;if(x>=t)return D[j];while(j-i>1){const n=(i+j)>>1;D[n][0]<=x?i=n:j=n}const p=D[i],q=D[j],u=q[0]>p[0]?(x-p[0])/(q[0]-p[0]):1;return p.map((z,y)=>z+(q[y]-z)*u)}}};
let k0=.35;for(let i=0;i<8;i++)k0/=viaje(0,k0).D.at(-1)[2];/* 1 J justo al volver */
const SUELTA=viaje(0,k0),EMPUJA=viaje(5,k0),altura=a=>L*(1-Math.cos(a));
export const datos={k0,SUELTA,EMPUJA,altura};
const parte=(V,[,a,te,c])=>[['potencial',V.E-te-c],['cinética',c],['térmica',te]];
const X0=-L*Math.sin(A0),Y0=PIV-L*Math.cos(A0),K=Y0/NARIZ[1],XR=X0-R-NARIZ[0]*K;/* la nariz toca la bola */
const vert=()=>W<H*1.05;
const hazEscena=(S)=>{const g=grupo(S);for(let i=0;i<5;i++)pieza(new T.BoxGeometry(.9,.04,1.1),i&1?'suelo':'suelo2',g,-2.18+i*.9,-.02,-.15,0).castShadow=false;pieza(new T.BoxGeometry(4.5,.16,.04),'canto',g,-.38,-.1,.41,0).castShadow=false;
  for(const x of[-.75,.75])pieza(caj(.1,PIV+.1,.1,.03),'oscuro',g,x,PIV/2+.05,-.6,.016);pieza(caj(1.9,.12,.14,.04),'madera',g,0,PIV+.12,-.6,.016);pieza(caj(.12,.1,.72,.03),'madera',g,0,PIV+.07,-.28,.016);
  const pen=grupo(g,0,PIV);pieza(cil(.011,L-R,.004),'cinta',pen,0,-(L-R)/2,0,.007);pieza(cil(.04,.09,.015),'metal',pen,0,-L+R+.02,0,.01);pieza(esf(R),'pesa',pen,0,-L,0,.015);
  const r=hazPie(g,XR,K),so=sombra(g,0,.17,.12,.006);return{g,pen,r,so,pon(a,ab,x=0,av=0){pen.rotation.z=a;so.position.x=L*Math.sin(a);r.g.position.x=XR-x;/* ab: 0 sujeta la bola, 1 brazos abajo */r.br.forEach((b,i)=>b.rotation.set(0,(i?1:-1)*.2*(1-ab),.93-1.75*ab+av,'YZX'))}}};
const cen=(a,dx,dy)=>P(dx+L*Math.sin(a),dy+PIV-L*Math.cos(a));
const circ=(c,r,relleno,raya,w=2.5)=>{g2.save();if(raya)g2.setLineDash([6,5]);g2.lineWidth=w;g2.strokeStyle=gr?'#111':'#fff';g2.beginPath();g2.arc(...c,r,0,7);if(relleno){g2.fillStyle=relleno;g2.fill()}g2.stroke();g2.restore()};
const fant=(a,dx,dy)=>{const p=P(dx,dy+PIV),c=cen(a,dx,dy),r=P(R,0)[0]-P(0,0)[0];g2.save();g2.globalAlpha=.7;recta(p,c,gr?'#111':'#fff',1.6,[6,5]);g2.restore();circ(c,r,null,1)};
/* altura de salida: raya horizontal por el centro de la bola */
const nivel=(dx,dy,con)=>{const a=P(dx+X0,dy+Y0),b=P(dx+1.62,dy+Y0);recta(a,b,gr?'#111':'#fff',2,[8,6]);if(con)texto([['altura de salida',CX]],P(dx+.86,0)[0],a[1]-f*1.05,{z:f*.95})};
/* lupa: nariz y bola a la misma escala, para ver los centímetros que faltan */
const lupa=(dx,dy,z)=>{const a=SUELTA.D.at(-1)[1],n=P(dx+X0-R,dy+Y0),r=z*3.1,C=P(dx-.62,dy+1.93),cx=C[0],cy=C[1],e=r/.13;const bx=L*Math.sin(a)-(X0-R),by=PIV-L*Math.cos(a)-Y0;
  recta(n,[cx-r*.8,cy+r*.6],gr?'#111':'#fff',2);g2.save();g2.beginPath();g2.arc(cx,cy,r,0,7);g2.fillStyle=gr?'#fff':'#efe9fb';g2.fill();g2.clip();
  const ox=cx-.015*e;g2.fillStyle=gr?'#aaa':'#1fa2ff';g2.strokeStyle='#1d1430';g2.lineWidth=3;g2.beginPath();g2.arc(ox+bx*e,cy-by*e,R*e,0,7);g2.fill();g2.stroke();
  g2.fillStyle=gr?'#777':'#1fa2ff';g2.beginPath();g2.roundRect(ox-.2*e,cy-.04*K*e,.2*e,.08*K*e,.02*e);g2.fill();g2.stroke();
  g2.restore();circ([cx,cy],r,null,0,4);const d=Math.hypot(bx,by)-R;recta([ox,cy-z*1.15],[ox+d*e,cy-z*1.15],gr?'#111':CX,3);for(const q of[ox,ox+d*e])recta([q,cy-z*1.45],[q,cy-z*.85],gr?'#111':CX,3);texto([['3\u00a0cm',CX]],ox+d*e/2,cy-z*2.05,{fondo:false,z})};
const DOS=v=>v?[[0,0],[0,-5]]:[[0,0],[7.3,0]];
const FO=['potencial','cinética','térmica'],SAL={n:'al salir',p:[['potencial',20]]},VUE={n:'al volver',p:parte(SUELTA,SUELTA.D.at(-1))},SAL5={n:'al salir',p:[['potencial',20],['cinética',5]]},VUE5={n:'al volver',p:parte(EMPUJA,EMPUJA.D.at(-1))};
const ABA={n:'abajo',p:parte(SUELTA,SUELTA.en(SUELTA.abajo))};
const marco1=v=>v?[-2.68,1.95,-3.25,3.05]:[-2.68,6.4,-.3,3.05],zona1=v=>v?zona(-2.55,1.82,-3.15,-.35):zona(2.15,6.1,-.12,2.95);
const marco2=v=>v?[-2.68,4.75,-5.35,4.5]:[-2.68,12,-.35,3.6],zona2=(v,i)=>{const[x,y]=DOS(v)[i];return v?zona(2,4.65,y-.25,y+4.2):zona(x+1.97,x+4.55,-.12,3.4)};
const TIT=['Sin empujar','Con empujón'];
const doble=(v,ver)=>{DOS(v).forEach(([x,y],i)=>{nivel(x,y);texto(TIT[i],P(x-(v?.3:.2),0)[0],P(0,y+(v?3.35:3.3))[1],{z:f*(v?1:1.15),fondo:!gr});
  barras({r:zona2(v,i),casos:i?ver?[SAL5,VUE5]:[SAL5]:ver?[SAL,VUE]:[SAL],n:2,total:i?25:20,tope:25,u:'J',d:1,formas:FO})})};
/* al empujar, el robot se aparta mientras la bola está al otro lado */
const APARTA=.32,TF=Math.max(SUELTA.t,EMPUJA.t);
export default {nombre:'Péndulo',titulo:'El péndulo y la nariz',letra:.16,contorno:.016,pitch:12,alt:'Un robot suelta una bola colgada pegada a su nariz. Al volver se queda a 3 centímetros. Si la empuja, la bola vuelve más alta y tiene que apartarse',
  pasos:[
   {txt:'La bola toca la nariz del robot. Si la suelta sin empujarla y no se mueve, ¿le dará al volver?',a:0,b:0,d:0},
   {txt:'A cámara lenta, y paramos la imagen abajo: casi toda la potencial es ya cinética, y un poco ha pasado a térmica por el aire.',a:0,b:SUELTA.abajo,d:3},
   {txt:'Va y vuelve. De los 20\u00a0J, 1\u00a0J es ya térmica: con 19\u00a0J no llega tan alto y se queda a 3\u00a0cm de la nariz.',a:SUELTA.abajo,b:SUELTA.t,d:9},
   {txt:'¿Y si la empuja? Sale con 5\u00a0J más, de cinética. Ahora sí vuelve más alto: el robot tiene que apartarse.',a:0,b:TF,d:10,dos:1},
   {txt:'Sin empujón, la bola nunca vuelve más alto que al salir. Para subir más necesita más energía desde el principio.',esq:1}],
  crea(S){return{e:[hazEscena(S),hazEscena(S)]}},
  marco(v,q,s){return q||s.p.dos?marco2(v):marco1(v)},
  mueve(o,s){const D=DOS(vert());o.e[1].g.visible=!!s.p.dos;o.e.forEach((e,i)=>{e.g.position.set(D[i][0],D[i][1],0);const V=i?EMPUJA:SUELTA,q=lim(s.t/.25),x=i?APARTA*lim((s.t-.5)/.6):0;e.pon(V.en(s.t)[1],s.n?q:0,x,i&&s.t<.12?.05:0)})},
  esquema(S,v){DOS(v).forEach(([x,y],i)=>{const e=hazEscena(S);e.g.position.set(x,y,0);e.pon((i?EMPUJA:SUELTA).D.at(-1)[1],1,i?APARTA:0)})},
  capa(s){const v=vert(),fin=s.u===1;if(s.p.dos){if(fin)DOS(v).forEach(([x,y])=>fant(-A0,x,y));doble(v,fin);if(fin)lupa(...DOS(v)[0],f);return}
    nivel(0,0,!s.p.d||fin);if(s.n)fant(-A0,0,0);if(s.n===2&&fin)lupa(0,0,f*1.15);
    const c=[SAL];if(s.n===2)c.push(ABA);if(s.n)c.push(fin?s.n===1?ABA:VUE:{n:'ahora',p:parte(SUELTA,SUELTA.en(s.t)),num:false});
    barras({r:zona1(v),casos:c,n:3,total:20,u:'J',formas:FO})},
  capaEsq(v){DOS(v).forEach(([x,y])=>fant(-A0,x,y));doble(v,1);lupa(...DOS(v)[0],f)}};
