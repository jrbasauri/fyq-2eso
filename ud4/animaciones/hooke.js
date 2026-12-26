import {lim,mez,suave,TIN,CF,CX,LINEA,pieza,grupo,caj,cil,muelle,P,recta,flecha,texto,tin,hazRobot,g2,f,gr,esU,W,H} from './arena.js';
/* ========== Las puntas dibujan la gráfica ==========
   k = 200 N/m = 2 N por cada cm; 12 cm sin estirar. Cada balda está a una altura proporcional a su fuerza y el alargamiento
   va hacia la derecha desde la línea de reposo: la punta de cada muelle ya es el punto (x, F) de la gráfica. */
const U=.6,X0=12*U,R=.85,N=[0,1,2,3,4,5],F=i=>2*i,ESC=.34,EJE=.77*ESC,MANO=.13*ESC,CB=11.35,CX2=12.45;
const px=x=>X0+x*U;
/* alargamiento de la fila i: la fuerza crece a la vez en todas y cada robot se para al llegar a la suya */
const alarga=(i,t)=>t<=1?(i===1?lim(t):0):t<=2?(i===1?1:Math.min(i,5*(t-1))):Math.max(0,i-5*lim((t-2.2)/.45));
const hazFila=(p,i,b,l=px(5)+.75)=>{const g=grupo(p,0,i*R);pieza(caj(l,.07,.5,.02),'madera',g,l/2,-EJE-.045,0,b).castShadow=false;/* sin sombra: apagaría al robot de abajo */const m=muelle(g,0,0,17,.17,.032,X0);m.rotation.z=-Math.PI/2;
  const a=pieza(cil(.045,.42,.015),'rojo',g,X0,0,0,b);a.rotation.x=Math.PI/2;return{g,m,a}};
const pared=(p,b)=>pieza(caj(.24,5*R+.75,.6,.04),'oscuro',p,-.12,2.5*R-.02,0,b);
const pon=(q,x)=>{q.m.geometry.userData.largo(px(x));q.a.position.x=px(x)};
/* ---------- gráfica: de los sitios de las puntas (m = 0) a la forma de la página (m = 1) ---------- */
const marcoG=m=>{const a=P(X0,0),b=P(px(5),5*R),v=W<H*1.05,w=v?W*.68:Math.min(W*.45,H*1.0),h=w*(v?.85:240/340),x=v?W*.2:W*.12,y=v?H*.88:H*.5+h/2;
  return{x0:mez(a[0],x,m),y0:mez(a[1],y,m),w:mez(b[0]-a[0],w,m),h:mez(a[1]-b[1],h,m)}};
const G=m=>{const r=marcoG(m);return{...r,X:x=>r.x0+x/5*r.w,Y:n=>r.y0-n/10*r.h}};
const tablero=m=>{if(gr&&W<H*1.05)return;const r=marcoG(m),a=P(-.45,0),b=P(CX2+.75,0),t=P(0,5*R+.8)[1],e=P(0,-.98)[1];
  const x1=mez(a[0],r.x0-f*2.6,m),x2=mez(b[0],r.x0+r.w+f*1.4,m),y1=mez(t,r.y0-r.h-f*2.4,m),y2=mez(e,r.y0+f*3.2,m);
  g2.fillStyle=gr?'#fff':'#f3effa';g2.strokeStyle=gr?'#777':LINEA;g2.lineWidth=gr?1.5:4;g2.beginPath();g2.roundRect(x1,y1,x2-x1,y2-y1,f*.4);g2.fill();g2.stroke()};
const rejilla=(g,al)=>{g2.save();g2.globalAlpha=al;for(const i of N){recta([g.X(i),g.y0],[g.X(i),g.Y(10)],gr?'#c4c4c4':'#bdb2d8',1.4);recta([g.x0,g.Y(2*i)],[g.X(5),g.Y(2*i)],gr?'#c4c4c4':'#bdb2d8',1.4)}g2.restore()};
const ejes=(g,al,z=f)=>{g2.save();g2.globalAlpha=al;recta([g.x0,g.y0],[g.X(5)+f*.5,g.y0],TIN,3);recta([g.x0,g.y0],[g.x0,g.Y(10)-f*.5],TIN,3);g2.restore();const o={fondo:false,z:z*.95,alfa:al};
  for(const i of N){if(i)texto([[''+i,CX]],g.X(i),g.y0+f*.85,o);if(i)texto([[''+2*i,CF]],g.x0-f*.45,g.Y(2*i),{...o,al:'right'})}texto('0',g.x0-f*.45,g.y0+f*.75,{...o,al:'right'});
  texto([['x (cm)',CX]],(g.x0+g.X(5))/2,g.y0+f*2.1,o);texto([['F (N)',CF]],g.x0,g.Y(10)-f*1.4,o)};
const punto=(x,y,al=1)=>{g2.save();g2.globalAlpha=al;g2.beginPath();g2.arc(x,y,f*.3,0,7);g2.fillStyle=tin(CF);g2.strokeStyle='#fff';g2.lineWidth=f*.14;g2.stroke();g2.fill();g2.restore()};
const reposo=()=>recta(P(X0,-.55),P(X0,5*R+.42),gr?'#111':TIN,2.5,[9,6]);
const cabeza=()=>{const y=P(0,5*R+.52)[1];texto([['F',CF]],P(CB,0)[0],y,{fondo:false,z:f*1.05});texto([['x',CX]],P(CX2,0)[0],y,{fondo:false,z:f*1.05})};
const datos=(i,x,ver)=>{const y=P(0,i*R)[1];texto([[F(i)+' N',CF]],P(CB,0)[0],y,{fondo:false,z:f*1.05});texto(ver==='?'?'?':[[ver?x+' cm':'',CX]],P(CX2,0)[0],y,{fondo:false,z:f*1.05})};
const cota=(i,x)=>{const y=i*R+.27;if(x>.05)flecha(P(X0,y),P(px(x),y),CX)};
export default {nombre:'Hooke',titulo:'Las puntas dibujan la gráfica',fondoEsquema:1,letra:.24,contorno:.055,oblicua:[0,.2,0],
  alt:'Seis muelles iguales en baldas, estirados con 0, 2, 4, 6, 8 y 10 newtons. Sus puntas forman la recta de la gráfica de la fuerza frente al alargamiento',
  pasos:[
   {txt:'Seis muelles iguales, sin estirar. La línea de trazos marca dónde acaban. Si tiramos cada vez más fuerte, ¿dónde quedarán las puntas?',a:0,b:0,d:0},
   {txt:'Un robot tira con 2 N. Su muelle se alarga 1 cm desde la línea.',a:0,b:1,d:2},
   {txt:'Cada robot tirará con 2 N más que el de abajo. ¿Dónde quedará la punta de cada muelle? Piénsalo antes de seguir.',a:1,b:1,d:0,duda:1},
   {txt:'Por cada 2 N más, 1 cm más. Fíjate en las puntas.',a:1,b:2,d:4},
   {txt:'Marcamos cada punta con un punto y los robots aflojan. Los muelles vuelven a la línea; los puntos se quedan.',a:2,b:3,d:4},
   {txt:'Quitamos los muelles y ponemos los ejes. Hacia la derecha, el alargamiento x. Hacia arriba, la fuerza F.',a:3,b:4,d:4},
   {txt:'Los puntos están en una recta que sale del cero: el alargamiento es proporcional a la fuerza. Es la ley de Hooke.',a:4,b:5,d:3},
   {txt:'Cada muelle da un punto de la gráfica: su alargamiento x y su fuerza F. La recta empieza donde acaba el muelle sin estirar.',esq:1}],
  crea(S){const r=grupo(S);pared(r,.022);const fs=N.map(i=>hazFila(r,i,.018));const rb=N.slice(1).map(i=>{const b=hazRobot(S,0);b.g.scale.set(-ESC,ESC,ESC);b.g.position.y=i*R-EJE;return b});return{r,fs,rb}},
  esquema(S){pared(S,.02);N.forEach(i=>pon(hazFila(S,i,.016,px(i)+.12),i))},
  /* en móvil se acerca a las puntas; el primer paso y el esquema enseñan el muelle entero */
  marco(v,q,s){const y=[-1.05,5*R+.88];if(!v)return[-.6,CX2+.9,...y];if(q)return[-.35,px(5)+.55,...y];const k=s.n?1:0;return[mez(-.5,4.6,k),CX2+.85,...y]},
  mueve(o,s){const t=s.t;N.forEach(i=>pon(o.fs[i],alarga(i,t)));const va=lim((t-2.65)/.35),fuera=suave(lim((t-3)/.4));
    o.r.position.x=-fuera*(px(5)+3);o.r.visible=fuera<1;
    o.rb.forEach((b,j)=>{const x=px(alarga(j+1,t))+MANO+va*8;b.g.position.x=x;b.g.visible=va<1;b.ru.forEach(e=>e.rotation.z=(x-X0)/(.27*ESC))})},
  atras(s){const m=s.p.esq?0:suave(lim((s.t-3.45)/.55));tablero(m);if(s.p.esq)return rejilla(G(0),1);if(s.t>3)rejilla(G(m),lim((s.t-3.3)/.3))},
  capa(s){const t=s.t,m=suave(lim((t-3.45)/.55)),g=G(m),va=1-lim((t-3)/.3);
    if(va===1){reposo();if(s.n)cabeza();N.forEach(i=>{const x=alarga(i,t),q=t>=2||(i===1?t===1||t>1:i===0||(t>1&&x>=i-1e-9));if(t<=2)cota(i,x);if(s.n>1||(s.n===1&&i<2))datos(i,i,s.p.duda&&i>1?'?':q)})}
    if(t>3)ejes(g,lim((t-3.3)/.3));
    if(t>4){const u=lim(t-4),q=lim((t-4.75)/.25);recta([g.x0,g.y0],[g.X(5*lim(u/.75)),g.Y(10*lim(u/.75))],CF,Math.max(3,f*.18));if(q){const v=W<H*1.05,cx=v?W/2:(g.X(5)+W)/2+f*.7,cy=v?H*.1:H*.36,z=f*(v?1.25:1.35),e=z*(v?1.75:2);
      texto([['F',CF],[' = k · ',TIN],['x',CX]],cx,cy,{z:z*1.5,alfa:q});texto([['2 N',CF],[' por cada ',TIN],['1 cm',CX]],cx,cy+e*1.15,{z,alfa:q});texto('k = 200 N/m',cx,cy+e*2.1,{z,alfa:q})}}
    if(t>=2)N.forEach(i=>punto(g.X(i),g.Y(2*i),s.n===3?0:1))},
  capaEsq(v){const g=G(0);if(!v){cabeza();N.forEach(i=>datos(i,i,1))}
    recta([g.x0,g.y0],[g.X(5),g.Y(10)],'#fff',Math.max(7,f*.4));recta([g.x0,g.y0],[g.X(5),g.Y(10)],'#111',Math.max(2.5,f*.16));
    recta([g.x0,g.y0],[g.X(5)+f*.5,g.y0],'#111',2.5);recta([g.x0,g.y0],[g.x0,g.Y(10)-f*.7],'#111',2.5);
    N.forEach(i=>{if(i)texto(''+2*i,g.x0-f*.3,g.Y(2*i),{al:'right',z:f*.9});texto(''+i,g.X(i),g.y0+f*2,{fondo:false,z:f*.9});punto(g.X(i),g.Y(2*i))});
    texto('x (cm)',(g.x0+g.X(5))/2,g.y0+f*3.2,{fondo:false});texto('F (N)',g.x0,g.Y(10)-f*1.7,{})}};
