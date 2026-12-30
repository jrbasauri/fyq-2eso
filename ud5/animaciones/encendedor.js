import {T,M,TIN,lim,pieza,grupo,caj,cil,esf,sombra,P,recta,texto,g2,f,gr,W,H} from './arena.js';
import {barras,zona} from './barras.js';
/* ========== El encendedor en cadena ==========
   Una bola baja rodando por una rampa, golpea la rueda de aspas y se queda parada; la rueda lleva una cerilla que roza la lija y prende.
   Rodadura sin deslizar: a = 5/7·g·sen α. La rueda se frena solo por el roce con la lija. No se dibuja la térmica de la rampa ni la del golpe. */
M.lija=['#a5673f',.6];M.llama=['#ff8a1f',.75];M.llama2=['#ffe066',.97];
const G=9.8,AL=38*Math.PI/180,R=.3,XF=-.95,XK=XF+R*Math.tan(AL/2),D=2.1,CX0=.95,CY0=1.42,RA=1.2,XC=CX0-.07-R,a=5/7*G*Math.sin(AL),t1=Math.sqrt(2*D/a),v=a*t1,XP=XC-.45,tp=t1+(XP-XK)/v,tc=t1+(XC-XK)/v;
const GR=Math.PI/180,w=1.4*v/1.1,Q1=22*GR,Q2=57*GR,tl=tc+Q1/w,tf=tl+2*(Q2-Q1)/w,TF=tf+.22;/* tl: la cerilla toca la lija; tf: la rueda se para; TF: llama entera */
const bola=t=>{const s=D-Math.min(D,a*t*t/2);return t<t1?[XK-s*Math.cos(AL),R+s*Math.sin(AL)]:[Math.min(XC,XK+v*(t-t1)),R]};
const giro=t=>t<tc?0:t<tl?w*(t-tc):t<tf?Q1+w*(t-tl)-w*w/(4*(Q2-Q1))*(t-tl)**2:Q2;
const QUI=1.5,QU=.85;/* tamaño de los tramos: sin escala */
const estado=t=>{if(t<tc){const p=1-lim(a*t*t/2/D);return[['potencial',p,'bola'],['cinética',1-p,'bola'],['química',QUI,'cerilla']]}
  const c=1-lim((giro(t)-Q1)/(Q2-Q1)),q=lim((t-tf)/(TF-tf))*QU;return[['cinética',c,'rueda'],['térmica',1-c,'lija y cerilla'],['química',QUI-q,'cerilla'],['radiante',q*.45,'llama'],['térmica',q*.55,'llama']]};
const vert=()=>W<H*1.05;
const hazTodo=S=>{for(let i=0;i<6;i++)pieza(new T.BoxGeometry(1,.05,2),i&1?'suelo':'suelo2',S,-2.85+i,-.025,-.1,0).castShadow=false;pieza(new T.BoxGeometry(6,.3,.04),'canto',S,-.35,-.17,.91,0);
  const L=D+.75,ca=Math.cos(AL),sa=Math.sin(AL),ram=pieza(caj(L,.12,.95,.04),'madera',S,XF-L/2*ca-.06*sa,L/2*sa-.06*ca,0);ram.rotation.z=-AL;for(const x of[-2.75,-1.85])for(const z of[-.35,.35])pieza(cil(.06,(XF-x)*Math.tan(AL)-.12,.02),'metal',S,x,((XF-x)*Math.tan(AL)-.16)/2,z,.02);
  const tope=pieza(caj(.1,.3,.8,.04),'cinta',S,0,0,0);tope.rotation.z=-AL;const b0=bola(0);tope.position.set(b0[0]+(R+.05)*ca-.12*sa,b0[1]-(R+.05)*sa-.12*ca,0);
  const b=grupo(S);pieza(esf(R),'pesa',b);const ar=pieza(new T.TorusGeometry(R*1.005,.014,8,48),'blanco',b,0,0,0,0);const so=sombra(S,0,.3,.22,.008);
  pieza(caj(.2,CY0+.1,.16,.04),'oscuro',S,CX0,CY0/2,-.62);const r=grupo(S,CX0,CY0);for(const g of[-90,30,150]){const e=grupo(r);e.rotation.z=g*GR;pieza(caj(RA-.1,.13,.72,.04),'caja',e,RA/2+.05,0,0)}
  const h=pieza(cil(.2,.86,.05),'rojo',r);h.rotation.x=Math.PI/2;const e=grupo(r);e.rotation.z=30*GR;const pa=pieza(cil(.045,.56,.015),'cinta',e,RA+.2,0,0,.02);pa.rotation.z=Math.PI/2;const ca2=pieza(esf(.095),'rojo',e,RA+.48,0,0,.02);
  const li=pieza(new T.TorusGeometry(RA+.48+.095+.07,.07,10,30,32*GR),'lija',S,CX0,CY0,0,.02);li.rotation.z=52*GR;li.scale.z=4.5;const RL=RA+.645,xl=CX0+RL*Math.cos(52*GR),yl=CY0+RL*Math.sin(52*GR);pieza(caj(.16,yl,.16,.04),'oscuro',S,xl+.07,yl/2-.02,0);
  const ll=grupo(S),con=(k,n,z)=>pieza(new T.LatheGeometry([[0,-.09],[.1,-.05],[.16,.06],[.15,.18],[.09,.36],[.03,.5],[0,.56]].map(q=>new T.Vector2(q[0]*k,q[1]*k)),24),n,ll,0,0,z,n==='llama'?.022:0);con(1.15,'llama',0);const c2=con(.6,'llama2',.16);
  const ang=30*GR+Q2;ll.position.set(CX0+(RA+.5)*Math.cos(ang),CY0+(RA+.5)*Math.sin(ang)+.08,.05);
  return{b,so,r,tope,ll,pon(t,sin){const[x,y]=bola(t);b.position.set(x,y,0);const rod=t<t1?-a*t*t/2/R:-(D+bola(t)[0]-XK)/R;b.rotation.z=rod;so.position.x=x;so.visible=x>XF;r.rotation.z=giro(t);tope.visible=t===0&&!sin;const k=lim((t-tf)/(TF-tf));ll.visible=k>0;ll.scale.setScalar(Math.max(.01,k))}}};
const NOM=['arriba','abajo',['tras','el golpe'],['cerilla','encendida']],TE=[0,tp,tl,TF];
const zb=vv=>vv?zona(-3.2,2.5,-6.1,-.55):zona(2.95,8.55,-.2,4.15);
const CARTEL=[null,[['potencial → cinética','se transforma']],[['pasa de la bola a la rueda','se transfiere']],[['cinética → térmica','se transforma'],['química → radiante + térmica','se transforma']]];
const cartel=n=>(CARTEL[n]||[]).forEach(([t,q],i)=>{const p=P(-3.1,4.05),y=p[1]+f*(.5+i*3.1);texto(q.toUpperCase(),p[0],y,{al:'left',z:f*1.08});texto(t,p[0],y+f*1.4,{al:'left',z:f})});
const num=(n,x,y)=>{const p=P(x,y),r=f*.72;g2.save();g2.fillStyle='#111';g2.beginPath();g2.arc(p[0],p[1],r,0,7);g2.fill();g2.font=`700 ${f}px Calibri,Carlito,sans-serif`;g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(n,p[0],p[1]+f*.06);g2.restore();return p};
const LISTA=[['La bola baja','potencial → cinética','SE TRANSFORMA'],['Golpea la rueda','cinética de la bola → cinética de la rueda','SE TRANSFIERE'],['La cerilla roza la lija','cinética → térmica','SE TRANSFORMA'],['La cerilla arde','química → radiante + térmica','SE TRANSFORMA']];
const flechaG=(x,y,X,Y)=>{const p=P(x,y),q=P(X,Y),L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],h=f*.5;recta(p,[q[0]-u[0]*h,q[1]-u[1]*h],'#333',2.5,[7,5]);g2.fillStyle='#333';g2.beginPath();g2.moveTo(...q);g2.lineTo(q[0]-u[0]*h*1.3-u[1]*h*.6,q[1]-u[1]*h*1.3+u[0]*h*.6);g2.lineTo(q[0]-u[0]*h*1.3+u[1]*h*.6,q[1]-u[1]*h*1.3-u[0]*h*.6);g2.fill()};
export default {nombre:'Encendedor',titulo:'El encendedor en cadena',letra:.175,contorno:.026,pitch:13,alt:'Una bola baja por una rampa y golpea una rueda de aspas; la rueda lleva una cerilla que roza una lija y se enciende. Las barras muestran quién tiene la energía y de qué forma',
  pasos:[
   {txt:'¿Cómo llega la energía de la bola hasta la cerilla? Fíjate en quién la tiene y de qué forma es.',a:0,b:0,d:0},
   {txt:'La bola baja y gana velocidad. La energía sigue siendo de la bola, pero cambia de forma: se transforma.',a:0,b:tp,d:4},
   {txt:'La bola golpea la rueda y se queda parada. La energía sigue siendo cinética, pero ahora es de la rueda: se transfiere.',a:tp,b:tl,d:3},
   {txt:'La cerilla roza la lija y se calienta. Eso inicia su reacción: la llama sale de la energía química que la cerilla ya tenía.',a:tl,b:TF,d:5},
   {txt:'Transferir es pasar de un cuerpo a otro. Transformar es cambiar de forma. (Sin contar la térmica de la rampa y del golpe.)',esq:1}],
  crea:hazTodo,
  marco(vv){return vv?[-3.4,2.7,-6.3,4.35]:[-3.4,8.7,-.42,4.35]},
  mueve(o,s){o.pon(s.t)},
  esquema(S){const o=hazTodo(S);o.pon(TF)},
  capa(s){const vv=vert(),fin=s.u===1;if(fin)cartel(s.n);const c=[];for(let k=0;k<s.n;k++)c.push({n:NOM[k],p:estado(TE[k])});c.push({n:fin?NOM[s.n]:'ahora',p:estado(fin?TE[s.n]:s.t)});
    if(s.n===0){texto('lija',P(CX0+.85,0)[0],P(0,CY0+2.05)[1],{z:f*.95});texto('cerilla',P(CX0+1.32,0)[0],P(0,CY0+.42)[1],{z:f*.95})}
    barras({r:zb(vv),casos:c,n:4,dos:1,libre:1,total:1+QUI,rot:'total: siempre el mismo (dibujo sin escala)',sinLeyenda:1,ancha:.86})},
  capaEsq(vv){const b=bola(0),c=P(...b),r=P(R,0)[0]-P(0,0)[0];g2.save();g2.setLineDash([6,5]);g2.lineWidth=2.5;g2.strokeStyle='#111';g2.fillStyle='#e4e4e4';g2.beginPath();g2.arc(...c,r,0,7);g2.fill();g2.stroke();g2.restore();flechaG(b[0]+.42,b[1]+.12,XF+.1,1.02);
    num(1,-1.35,1.75);num(2,XC-.62,.42);num(3,CX0+.62,CY0+1.2);num(4,.62,CY0+2.05);
    const[x,y,w,h]=zb(vv),z=Math.max(12.5,Math.min(f*1.02,w/23)),p=h/4;LISTA.forEach((l,i)=>{const Y=y+p*(i+.5),X=x+z*3;g2.save();g2.fillStyle='#111';g2.beginPath();g2.arc(x+z*1.4,Y,z*.9,0,7);g2.fill();g2.font=`700 ${z*1.2}px Calibri,Carlito,sans-serif`;g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(i+1,x+z*1.4,Y+z*.07);g2.restore();
      texto(l[0]+': '+l[2],X,Y-z*.7,{al:'left',fondo:false,z:z*1.05});texto(l[1],X,Y+z*.7,{al:'left',fondo:false,z});if(i)recta([x,y+p*i],[x+w,y+p*i],'#999',1.5)})}};
