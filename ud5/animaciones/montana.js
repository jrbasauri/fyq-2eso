import {T,TIN,CX,pieza,grupo,caj,P,recta,texto,g2,f,gr,W,H,esU} from './arena.js';
import {barras,zona} from './barras.js';
import {perfil,viaje,partes,hazVia,hazVagon,KJM} from './via.js';
/* ========== La montaña rusa ==========
   Sale en reposo a 10 m con 200 kJ (20 kJ por metro). El rozamiento es el mismo en cada metro de vía: 20 kJ hasta el valle y 15 kJ más hasta la cima de 6 m.
   Los anchos de las subidas se calculan para que salgan esas cuentas. En la cima de 11 m, la vagoneta se para a 8 m: 160 + 40 kJ. */
const XV=7,arco=(n,h)=>{const p=perfil(n),d=p.D.filter(q=>q[0]>=n[0][0]);const k=h==null?d.at(-1):d.find(q=>q[1]>=h);return k[2]},A1=arco([[0,10,-.35],[XV,0,0]]);
const busca=(fn,meta,a,b)=>{for(let i=0;i<40;i++){const m=(a+b)/2;fn(m)<meta?a=m:b=m}return(a+b)/2};
const X6=XV+busca(w=>arco([[0,0,0],[w,6,0]]),A1*.75,2,14),X11=XV+busca(w=>arco([[0,0,0],[w,11,0]],8),A1,2,22);
const R1=20/A1,PB=perfil([[0,10,-.35],[XV,0,0],[X6,6,0],[X6+3.2,3.4,0]],[20,15,8]),A11=arco([[XV,0,0],[X11,11,0]]),PA=perfil([[0,10,-.35],[XV,0,0],[X11,11,0],[X11+1.6,10.4,0]],[20,A11*R1,4]);
const VB=viaje(PB,200),VA=viaje(PA,200,d=>d[1]<=4&&d[0]>XV),TV=VB.cuando(XV),TC=VB.cuando(X6),TOP=VA.R[VA.alto];
export const datos={X6,X11,VB,VA,TV,TC,TOP,A1,PB,PA};
const E0=-2.3,XF=X11+1.6,K=1.35,vert=()=>W<H*1.05;
const hazSuelo=S=>{for(let i=0;i<8;i++){const w=(XF-E0+1)/8;pieza(new T.BoxGeometry(w,.06,3),i&1?'suelo':'suelo2',S,E0-.5+w*(i+.5),-.34,0,0).castShadow=false}pieza(new T.BoxGeometry(XF-E0+1,.6,.04),'canto',S,(E0+XF)/2,-.64,1.5,0).castShadow=false};
const zb=v=>v?zona(E0-.2,XF+.2,-20.6,-1.9):zona(XF+1.2,XF+12.6,-.8,12.9);
const FO=['potencial','cinética','térmica'],SAL={n:'salida',p:[['potencial',200]]},VAL={n:'valle',p:partes(PB,VB,VB.en(TV))},CIM={n:['cima','de 6 m'],p:partes(PB,VB,VB.en(TC))},ALT={n:['punto','más alto'],p:[['potencial',160],['cinética',0],['térmica',40]]};
const alt=(x,y,t,dx=0,dy=0)=>{const p=P(x,y);texto([[t,CX]],p[0]+dx*f,p[1]+dy*f,{z:f*1.05})};
const nivel=()=>{const a=P(1,10),b=P(XF,10);recta(a,b,gr?'#111':'#fff',2,[9,6])};
/* silueta de la vagoneta en otro momento */
const fant=(pf,x)=>{const q=pf.en(x);if(x<=0)q.a=Math.atan((pf.en(.65).y-10)/1.3);const c=Math.cos(q.a),s=Math.sin(q.a),pt=(u,v)=>P(x+(u*c-v*s)*K,q.y+(u*s+v*c)*K);g2.save();g2.setLineDash([6,5]);g2.lineWidth=2.5;g2.strokeStyle=gr?'#111':'#fff';g2.fillStyle=gr?'#ddd':'rgba(255,255,255,.22)';g2.beginPath();[[-.82,.2],[.82,.2],[.82,.86],[.46,.86],[.46,1.42],[-.2,1.42],[-.2,.86],[-.5,1.12],[-.82,1.12]].forEach((q,i)=>g2[i?'lineTo':'moveTo'](...pt(...q)));g2.closePath();g2.fill();g2.stroke();g2.restore()};
const curva=(pf,x0,c)=>{g2.save();g2.strokeStyle=c;g2.lineWidth=3;g2.setLineDash([9,7]);g2.beginPath();let i=0;for(let x=x0;x<=pf.D.at(-1)[0];x+=.2)g2[i++?'lineTo':'moveTo'](...P(x,pf.en(x).y));g2.stroke();g2.restore()};
export default {nombre:'Montaña',titulo:'La montaña rusa',letra:.62,contorno:.055,oblicua:[.25,.26,0],alt:'Una vagoneta sale en reposo a 10 metros de altura, pasa por el valle y por una cima de 6 metros. No puede superar una cima de 11 metros. Las barras suman siempre 200 kilojulios',
  pasos:[
   {txt:'La vagoneta sale sin empujón desde 10\u00a0m, con 200\u00a0kJ. ¿Podría la segunda cima ser más alta que la salida?',a:0,b:0,d:0},
   {txt:'A cámara lenta. En el valle no le queda potencial: 180\u00a0kJ son cinética y 20\u00a0kJ han pasado a térmica en los raíles, las ruedas y el aire.',a:0,b:TV,d:5},
   {txt:'En la cima de 6\u00a0m quedan 45\u00a0kJ de cinética: la pasa. La térmica no baja nunca, y el total sigue en 200\u00a0kJ.',a:TV,b:TC,d:4},
   {txt:'Con una cima de 11\u00a0m se para antes, a 8\u00a0m, y retrocede. Llegar arriba pediría 220\u00a0kJ, y solo hay 200\u00a0kJ.',a:0,b:VA.t,d:9,alta:1},
   {txt:'Sin empujón, la vagoneta solo pasa cimas más bajas que la salida. (Potencial: 20\u00a0kJ por cada metro de altura.)',esq:1}],
  crea(S){hazSuelo(S);const vb=hazVia(grupo(S),PB,E0),va=hazVia(grupo(S),PA,E0),cu=pieza(caj(.3,.42,1,.04),'caja',S,1.62,9.45,0);return{vb,va,cu,v:hazVagon(S,K)}},
  marco(v){return v?[E0-.6,XF+.6,-21,13.4]:[E0-.7,XF+13,-1.2,13.3]},
  mueve(o,s){const al=!!s.p.alta,pf=al?PA:PB,V=al?VA:VB,x=V.en(s.t)[1];o.vb.visible=!al;o.va.visible=al;o.v.pon(pf,x);o.cu.visible=s.n===0;const q=pf.en(1.08);o.cu.position.set(1.08+.2*Math.sin(-q.a),q.y+.2*Math.cos(q.a),0);o.cu.rotation.z=q.a},
  esquema(S){hazSuelo(S);hazVia(grupo(S),PB,E0);hazVagon(S,K).pon(PB,X6)},
  capa(s){const v=vert(),fin=s.u===1,al=!!s.p.alta;nivel();alt(-1.1,10,'10 m',0,1.9);
    const c=[SAL];if(al){curva(PB,XV,'rgba(255,255,255,.55)');alt(X11,11,'11 m',0,-1.1);const ya=s.t>=TOP[0];if(ya){fant(PA,TOP[1]);const h=P(TOP[1],8);if(fin)texto([['se para a 8\u00a0m',CX]],h[0]-f*.6,h[1]-f*(v?3.4:3.6),{al:'right',z:f*1.05});c.push(ALT)}
      if(!fin)c.push({n:'ahora',p:partes(PA,VA,VA.en(s.t)),num:false})}
    else{alt(X6,6,'6 m',0,v?2.3:2);if(s.n)fant(PB,0);if(s.n===2){fant(PB,XV);c.push(VAL)}if(s.n)c.push(fin?s.n===1?VAL:CIM:{n:'ahora',p:partes(PB,VB,VB.en(s.t)),num:false})}
    barras({r:zb(v),casos:c,n:3,dos:1,total:200,u:'kJ',formas:FO})},
  capaEsq(v){nivel();curva(PA,XV,'#777');fant(PB,0);fant(PB,XV);alt(-1.1,10,'10 m',0,1.9);alt(X6,6,'6 m',0,v?2.3:2);texto('aquí no llega',P(X11,0)[0],P(0,11)[1]-f*1.1,{z:f*1.05});barras({r:zb(v),casos:[SAL,VAL,CIM],n:3,dos:1,total:200,u:'kJ',formas:FO})}};
