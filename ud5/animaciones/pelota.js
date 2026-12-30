import {T,TIN,CX,coma,pieza,grupo,caj,cil,esf,sombra,P,recta,texto,g2,f,gr,W,H} from './arena.js';
import {barras,zona,hazPie} from './barras.js';
/* ========== La pelota que bota ==========
   Se suelta a 1,6 m (punto más bajo del balón). 5 J por metro: 8 J arriba, 6 J a 1,2 m y 4,5 J a 0,9 m. El choque dura un instante: la térmica crece de golpe.
   Entre botes, caída libre con g = 9,8 m/s²: h = v0·t − g·t²/2. */
const G=9.8,HM=[1.6,1.2,.9],JM=5,R=.13,t1=Math.sqrt(2*HM[0]/G),sube=h=>Math.sqrt(2*h/G),T1=t1+sube(HM[1]),T2=T1+sube(HM[1])+sube(HM[2]);
const alt=t=>{if(t<=t1)return[HM[0]-G*t*t/2,0];const a=t1+2*sube(HM[1]);if(t<=a){const q=t-T1;return[HM[1]-G*q*q/2,1]}const q=t-a-sube(HM[2]);return[HM[2]-G*q*q/2,2]};
const reparto=t=>{const[h,b]=alt(t),p=JM*Math.max(0,h),te=JM*(HM[0]-HM[b]);return[['potencial',p],['cinética',Math.max(0,8-te-p)],['térmica',te]]};
const quieta=b=>[['potencial',JM*HM[b]],['cinética',0],['térmica',8-JM*HM[b]]];
const NOM=['al soltarlo',['tras el','bote 1'],['tras el','bote 2']];
const vert=()=>W<H*1.05,XR=.42;
const hazBalon=p=>{const g=grupo(p);pieza(esf(R),'pesa',g,0,R,0,.012);for(const a of[0,Math.PI/2]){const o=pieza(new T.TorusGeometry(R*1.005,.007,8,48),'blanco',g,0,R,0,0);o.rotation.y=a}return g};
const escena=S=>{for(let i=0;i<4;i++)pieza(new T.BoxGeometry(.68,.04,1),i&1?'suelo':'suelo2',S,-1.02+i*.68,-.02,-.1,0);pieza(new T.BoxGeometry(2.72,.16,.04),'canto',S,0,-.1,.4,0);
  pieza(caj(.13,1.86,.05,.02),'claro',S,XR,.93,-.03,.012);pieza(caj(.7,1,.62,.04),'madera',S,-.62,.5,0,.014);pieza(caj(.72,.12,.64,.04),'cinta',S,-.62,.86,0,.008);const r=hazPie(S,-.55);r.g.position.y=1;return r};
/* u: 0 sujeta el balón entre las dos manos; 1 las ha abierto */
const brazos=(r,u)=>r.br.forEach((b,i)=>b.rotation.set(0,(i?1:-1)*(.17-.5*u),.2,'YZX'));
const regla=()=>{for(let k=0;k<=18;k++){const y=k/10,g=k%5===0;recta(P(XR-.065,y,0),P(XR-(g?-.02:.02),y,0),TIN,g?2.4:1.3);if(g)texto([[coma(y),TIN]],P(XR+.09,y,0)[0],P(XR,y,0)[1],{al:'left',fondo:!gr,z:f*.85})}texto('m',P(XR,0,0)[0],P(XR,1.96,0)[1],{z:f*.85})};
const marca=(b,txt)=>{const y=HM[b];recta(P(-.16,y,0),P(XR-.07,y,0),gr?'#111':'#fff',2,[7,5]);const p=P(XR+.32,y,0);texto([[txt,CX]],p[0],p[1],{al:'left',z:f*1.05})};
const fant=b=>{const c=P(0,HM[b]+R),k=P(R,0)[0]-P(0,0)[0];g2.save();g2.setLineDash([6,5]);g2.lineWidth=2.5;g2.strokeStyle=gr?'#111':'#fff';g2.fillStyle=gr?'#ddd':'rgba(255,255,255,.22)';g2.beginPath();g2.arc(c[0],c[1],k,0,7);g2.fill();g2.stroke();g2.restore()};
const zb=v=>v?zona(-1.28,1.28,-2.05,-.22):zona(1.45,3.75,-.14,2.42);
const MED=['1,6 m','1,2 m','0,9 m'];
export default {nombre:'Pelota',titulo:'La pelota que bota',letra:.1,contorno:.014,pitch:10,alt:'Un balón cae desde 1,6 metros y sube a 1,2 y luego a 0,9 metros. Al lado, barras de energía de 8 julios: la potencial baja y la térmica crece',
  pasos:[
   {txt:'El robot suelta el balón a 1,6\u00a0m, sin empujarlo. ¿Volverá a la misma altura después de botar?',a:0,b:0,d:0},
   {txt:'A cámara lenta. En el bote, 2\u00a0J pasan a térmica del balón, el suelo y el aire. Con los 6\u00a0J que quedan solo sube a 1,2\u00a0m.',a:0,b:T1,d:4.5},
   {txt:'En el segundo bote, otros 1,5\u00a0J pasan a térmica. Ahora sube a 0,9\u00a0m. El total sigue siendo 8\u00a0J.',a:T1,b:T2,d:4},
   {txt:'La altura que falta no es energía perdida: está en la térmica. (Barras: 5\u00a0J por cada metro de altura.)',esq:1}],
  crea(S){const r=escena(S);return{r,b:hazBalon(S),s:sombra(S,0,R*1.1,R*.8,.006)}},
  marco(v){return v?[-1.35,1.35,-2.1,2.5]:[-1.4,3.8,-.22,2.5]},
  mueve(o,s){const h=Math.max(0,alt(s.t)[0]);o.b.position.y=h;brazos(o.r,s.n?Math.min(1,s.t/.18):0)},
  esquema(S){brazos(escena(S),1);const b=hazBalon(S);b.position.y=HM[2]},
  capa(s){const v=vert(),fin=s.u===1;regla();for(let b=0;b<s.n;b++)fant(b);if(s.n===0)marca(0,MED[0]);else for(let b=0;b<=s.n;b++)if(b<s.n||fin)marca(b,MED[b]);
    const c=[];for(let b=0;b<s.n;b++)c.push({n:NOM[b],p:quieta(b)});c.push(fin?{n:NOM[s.n],p:quieta(s.n)}:{n:'ahora',p:reparto(s.t),num:false});
    barras({r:zb(v),casos:c,n:3,dos:1,total:8,u:'J',formas:['potencial','cinética','térmica']})},
  capaEsq(v){regla();fant(0);fant(1);MED.forEach((t,b)=>marca(b,t));barras({r:zb(v),casos:[0,1,2].map(b=>({n:NOM[b],p:quieta(b)})),n:3,dos:1,total:8,u:'J',formas:['potencial','cinética','térmica']})}};
