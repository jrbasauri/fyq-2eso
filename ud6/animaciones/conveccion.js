import {T,CVE,lim,mez,pieza,grupo,caj,cil,P,flecha,recta,texto,f,W,H,LINEA} from './arena.js';
import {azar,gotas,anillo,claro,aviso,llama} from './granos.js';
/* ========== El agua que da la vuelta ==========
   Una corriente de convección con las líneas de un rodillo: psi = sen(pi·x/L)·sen(pi·y/H). Cada gota de colorante y la porción marcada siguen su línea (Runge-Kutta 4).
   Es un dibujo simplificado del movimiento: ni la rapidez ni la dilatación de la porción están a escala. */
const L=6,HA=3.6,FO=1.5,Q=Math.PI,vert=()=>W<H*1.05;
const campo=([x,y])=>[-Math.sin(Q*x/L)*Math.cos(Q*y/HA)*L/Q,Math.cos(Q*x/L)*Math.sin(Q*y/HA)*HA/Q].map((c,i)=>c*(i?1/HA*HA/L*2:1/L*2)*.62);
const DT=.02,camino=(p,T)=>{const C=[p];for(let i=0;i<T/DT;i++){const s=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k],a=campo(p),b=campo(s(p,a,DT/2)),c=campo(s(p,b,DT/2)),d=campo(s(p,c,DT));p=[0,1].map(j=>p[j]+DT/6*(a[j]+2*b[j]+2*c[j]+d[j]));C.push(p)}return C},en=(C,t)=>{const i=Math.max(0,Math.min(C.length-1,t/DT)),a=Math.floor(i),b=Math.min(C.length-1,a+1),u=i-a;return[mez(C[a][0],C[b][0],u),mez(C[a][1],C[b][1],u)]};
const PO=camino([1.15,.62],60),K=(fn,i0=0)=>{for(let i=i0;i<PO.length;i++)if(fn(PO[i]))return i*DT;return 60};
const tA=K(p=>p[1]>HA-.95),tB=K(p=>p[0]>L-1.1&&p[1]<.95,tA/DT|0),tC=K(p=>p[0]<1.15&&p[1]<.9,tB/DT|0),tD=tC*1.7;
const rnd=azar(12),NG=110,GO=Array.from({length:NG},()=>{let q;do q=[.95+.55*(rnd()+rnd()-1),.13+.75*rnd()**1.4];while(q[0]<.3);return{c:camino(q,tD+8),q,s:rnd()*2.4}});
/* la porción marcada: se calienta abajo, junto a la llama, y cede energía arriba */
const caliente=t=>t<tA?lim(t/(tA*.45)):1-lim((t-tA)/((tB-tA)*.55)),RP=.33,GR10=[[0,0],[.5,.1],[-.5,-.08],[.12,.52],[-.3,.45],[.42,-.42],[-.12,-.52],[-.62,.3],[.62,.48],[-.5,-.52]];
const tanque=(S,modo,papel)=>{const g=grupo(S);pieza(caj(L+.3,.16,FO+.2,.04),'claro',g,L/2,-.1,0);for(const x of[-.08,L+.08])pieza(caj(.12,HA+.75,FO+.1,.04),'claro',g,x,HA/2+.3,0);
  claro(g,new T.BoxGeometry(L,HA,FO),'#58b4ea',.8,.4,L/2,HA/2,-.05,papel);const l=pieza(caj(L,.03,.04,.012),'claro',g,L/2,HA,FO/2,.01);
  for(const x of[.1,L-.1])pieza(caj(.18,1.5,.8,.04),'oscuro',g,x,-.93,-.1);pieza(caj(L+2,.22,2.2,.05),papel?'suelo':'suelo2',g,L/2,-1.78,0);
  if(modo==='abajo'){pieza(cil(.36,.2,.05),'oscuro',g,1.05,-1.57,0);pieza(cil(.16,.35,.04),'metal',g,1.05,-1.32,0);llama(g,1.05,-.2,1)}
  else{pieza(cil(.09,1.25,.03),'oscuro',g,.75,HA+.3,.1);const r=pieza(new T.CapsuleGeometry(.1,1.1,6,14),'acero',g,1.2,HA-.42,.1);r.rotation.z=Math.PI/2;pieza(caj(.5,.32,.4,.06),'caja',g,.75,HA+.95,.1)}
  return{g,d:gotas(g,NG,.085,papel,.74)}};
const pos2=v=>v?[0,-7.7]:[L+2.3,0];
const VU=[[.62,1.25,.62,2.35],[2.1,HA-.55,3.9,HA-.55],[L-.62,2.35,L-.62,1.25],[3.9,.5,2.1,.5]];
const vuelta=(x,y,k=1)=>VU.forEach(([a,b,c,d])=>flecha(P(x+a,y+b),P(x+c,y+d),CVE,1,k));
const porcion=(t)=>{const[x,y]=en(PO,t),k=caliente(t),r=RP*(1+.28*k),c=P(x,y),R=P(r,0)[0]-P(0,0)[0];return{x,y,k,r,c,R}};
export default {nombre:'Convección',titulo:'El agua que da la vuelta',letra:.24,contorno:.026,oblicua:[.3,.3,.75],alt:'Un recipiente con agua se calienta por una esquina de abajo. El agua de esa esquina, teñida, sube, se aleja por arriba, baja por el otro lado y vuelve. Si se calienta por arriba, el color se queda abajo',
  pasos:[
   {txt:'Calentamos el agua por una esquina, donde hay unos cristales de colorante. ¿Por dónde irá el color?',a:0,b:0,d:0},
   {txt:'El agua de esa esquina se calienta y se dilata. El mismo volumen pesa menos que el del agua que la rodea: sube.',a:0,b:tA,d:6},
   {txt:'Arriba se aleja y cede energía. Vuelve a ocupar menos, es más densa y baja por el otro lado.',a:tA,b:tB,d:6},
   {txt:'La misma porción de agua ha dado la vuelta entera: es una corriente. Aquí sí se mueve la materia.',a:tB,b:tC,d:5},
   {txt:'El otro recipiente se calienta por arriba. El agua caliente ya está arriba y se queda allí: el color sigue abajo.',a:0,b:tD,d:9},
   {txt:'Calentada por abajo, el agua da la vuelta. Calentada por arriba, no.',esq:1}],
  crea(S){return{a:tanque(S,'abajo'),b:tanque(S,'arriba')}},
  marco(v,q,s){const dos=q||s.n===4;return dos?(v?[-1.3,7.5,-10.1,5.4]:[-1.3,L+2.3+7.6,-2.25,5.5]):v?[-1.3,7.5,-2.6,6]:[-3.6,9.8,-2.1,4.9]},
  mueve(o,s){const v=vert(),b=s.n===4,[x,y]=pos2(v);o.b.g.visible=b;o.b.g.position.set(x,y,0);o.a.d.pon(i=>{const g=GO[i],t=Math.max(0,s.t-g.s);return en(g.c,t)});o.b.d.pon(i=>GO[i].q)},
  capa(s){const v=vert();if(s.n===4){const[x,y]=pos2(v);if(s.u===1)vuelta(0,0);texto('calentada por abajo',...P(L/2,HA+.95),{z:f});texto('calentada por arriba',...P(x+L/2+.5,y+HA+.95),{z:f});texto('calentador',...P(x+2.55,y+HA-.42),{z:f*.9});return}
    if(s.n>0){const p=porcion(s.t),ctx=flechaCtx();ctx.save();ctx.fillStyle='rgba(255,255,255,.72)';ctx.beginPath();ctx.arc(...p.c,p.R,0,7);ctx.fill();const q=(P(.075,0)[0]-P(0,0)[0]);for(const[a,b]of GR10){ctx.beginPath();ctx.arc(p.c[0]+a*p.R*.95,p.c[1]-b*p.R*.95,q,0,7);ctx.fillStyle='#93a1b8';ctx.fill();ctx.strokeStyle=LINEA;ctx.lineWidth=2;ctx.stroke()}ctx.restore();anillo(p.x,p.y,p.r/1.28)}
    if(s.n===3&&s.u===1)vuelta(0,0);if(s.n===0)texto('colorante',...P(2.55,.42),{z:f});if(s.n)aviso('misma porción de agua; dilatación exagerada',v?7.2:9.4,v?-2.35:-1.85)},
  esquema(S,v){const a=tanque(S,'abajo',1),b=tanque(S,'arriba',1),[x,y]=pos2(v);b.g.position.set(x,y,0);a.d.pon(i=>en(GO[i].c,Math.max(0,tD-GO[i].s)));b.d.pon(i=>GO[i].q)},
  capaEsq(v){const[x,y]=pos2(v);vuelta(0,0);texto('sube',...P(1.35,1.8),{z:f});texto('baja',...P(L-1.35,1.8),{z:f});texto('Calentada por abajo',...P(L/2,HA+.95),{fondo:false,z:f*1.1});texto('Calentada por arriba',...P(x+L/2+.6,y+HA+.95),{fondo:false,z:f*1.1});texto('el agua caliente',...P(x+L/2,y+2.35),{z:f});texto('se queda arriba',...P(x+L/2,y+1.95),{z:f})}};
import {g2} from './arena.js';const flechaCtx=()=>g2;
