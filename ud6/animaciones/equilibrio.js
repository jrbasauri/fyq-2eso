import {T,lim,mez,pieza,caj,cil,P,recta,texto,f,W,H,g2,gr} from './arena.js';
import {nube,ventana,termo,energia,aviso,dtReal} from './granos.js';
/* ========== Dos bloques que se juntan ==========
   Dos bloques de hierro iguales, a 60 °C y 20 °C, aislados del aire. Solución exacta de la conducción entre dos piezas iguales:
   la media de cada bloque es 40 ± D(tau), con D = 20 · suma de 8/(n·pi)² · exp(−n²·tau), n impar. Rapidez de las partículas exagerada. */
const R=.22,A=.66,NX=6,NY=4,BW=NX*A,BH=NY*A,FO=1.1,SEP=1.15;
const D=u=>{let s=0;for(let n=1;n<400;n+=2)s+=8/(n*n*Math.PI**2)*Math.exp(-n*n*u);return 20*s};
const busca=d=>{let a=0,b=20;for(let i=0;i<60;i++){const m=(a+b)/2;D(m)>d?a=m:b=m}return a};
const T1=busca(17),T2=busca(10),T3=busca(.05),TOCA=.3;
/* temperatura en el punto x (contacto en x=0) */
const temp=(x,u)=>{if(u<1e-6)return x<0?60:20;let s=0;for(let n=1;n<120;n+=2)s+=4/(n*Math.PI)*Math.sin(n*Math.PI*x/(2*BW))*Math.exp(-n*n*u);return 40-20*s};
const tau=t=>t<TOCA?0:t<=1?T1*(t-TOCA)/(1-TOCA):t<=2?mez(T1,T2,t-1):mez(T2,T3,t-2);
const sep=t=>{const u=1-lim(t/TOCA);return SEP*u};
const vel=c=>.6+2*(c-20)/40,vert=()=>W<H*1.05;
const sitios=(nx,ny,x0,y0)=>{const L=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)L.push([x0+A*(i+.5),y0+A*(j+.5)]);return L};
const bloque=(S,x)=>{const g=pieza(caj(BW,BH,FO,.04),'hierro',S,x,BH/2,-FO/2-.3);const p=new T.Mesh(new T.PlaneGeometry(BW-.09,BH-.09),new T.MeshBasicMaterial({color:'#f1eef9'}));p.position.set(0,0,FO/2+.012);g.add(p);return g};
/* chispas de choque en la frontera: dónde se pasa la energía */
const choque=(x,y,k)=>{const c=P(x,y),a=f*.34,b=f*(.34+.5*k);g2.save();g2.lineCap='round';for(let i=0;i<8;i++){const q=i*Math.PI/4+.39;for(const[co,w]of[['#fff',f*.2],['#8a6a00',f*.11]]){g2.strokeStyle=co;g2.lineWidth=w;g2.beginPath();g2.moveTo(c[0]+a*Math.cos(q),c[1]+a*Math.sin(q));g2.lineTo(c[0]+b*Math.cos(q),c[1]+b*Math.sin(q));g2.stroke()}}g2.restore()};
const golpes=new Array(NY).fill(0);
export default {nombre:'Equilibrio',titulo:'Dos bloques que se juntan',letra:.26,contorno:.028,oblicua:[.3,.3,0],alt:'Dos bloques de hierro iguales, a 60 y a 20 grados, se juntan. En la zona de contacto las partículas chocan y pasa energía del primero al segundo, hasta que los dos marcan 40 grados. Las partículas no se paran',
  pasos:[
   {txt:'Dos bloques de hierro iguales, a 60\u00a0°C y a 20\u00a0°C. Los juntamos. ¿Qué marcará cada termómetro al final?',a:0,b:0,d:0},
   {txt:'Al tocarse, las partículas rápidas chocan con las lentas y les ceden energía. Mira la zona de contacto.',a:0,b:1,d:7},
   {txt:'Uno baja y el otro sube lo mismo: 50\u00a0°C y 30\u00a0°C. Con menos diferencia, la energía pasa más despacio.',a:1,b:2,d:6},
   {txt:'Los dos marcan 40\u00a0°C: ya no pasa energía de uno a otro. Pero las partículas no se paran.',a:2,b:3,d:7},
   {txt:'La energía pasa del que está a más temperatura al otro, hasta igualarse. Sale 40\u00a0°C, la media, porque los bloques son iguales.',esq:1}],
  crea(S){const a=bloque(S,-BW/2),b=bloque(S,BW/2),q=sitios(2*NX,NY,-BW,0);const n=nube(S,{tipo:'s',r:R,mat:'grano',sitios:q,paso:A,w:17,plana:1,caja:[-99,99,0,BH],semilla:4,z:.03});n.asienta(i=>vel(i%(2*NX)<NX?60:20),2);return{a,b,n,s:0}},
  marco(v,q){return q?(v?[-3.4,3.4,-1,13]:[-2.4,12.4,-1.4,4.1]):v?[-5.5,5.6,-2.6,8]:[-6.6,6.6,-.75,5.6]},
  mueve(o,s){const d=sep(s.t),u=tau(s.t),dt=dtReal();o.a.position.x=-BW/2-d;o.b.position.x=BW/2+d;const q=d-o.s;if(q){for(let i=0;i<o.n.N;i++)o.n.lleva(i,i%(2*NX)<NX?-q:q);o.s=d}
    const c=Array.from({length:2*NX},(_,i)=>vel(temp(A*(i+.5)-BW,u)));o.n.vive(i=>c[i%(2*NX)],dt,s.n);
    for(let j=0;j<NY;j++){const i=j*2*NX+NX-1,x=o.n.x,l=Math.hypot(x[2*i]-x[2*i+2],x[2*i+1]-x[2*i+3]);golpes[j]=l<2*R+.015&&d<.01?1:Math.max(0,golpes[j]-dt*3.2)}},
  capa(s){const v=vert(),d=sep(s.t),u=tau(s.t),e=D(u),y=BH+(v?1.1:.75),toca=d<.01&&s.t>0;
    termo(-BW-d+.55,y,1.35,40+e,0,80);termo(BW+d-1.35,y,1.35,40-e,0,80);
    if(toca){golpes.forEach((k,j)=>{if(k>.05&&e>1){const i=j*2*NX+NX-1,x=s.o.n.x;choque((x[2*i]+x[2*i+2])/2,(x[2*i+1]+x[2*i+3])/2,k)}});if(e>.5)energia(P(-1.05,y+.45),P(1.15,y+.45),e/20,'energía',-1.6)}
    if(v){aviso('sin contar lo que pasa al aire',0,-.6,'center');aviso('rapidez exagerada',0,-1.25,'center')}else aviso('sin contar lo que pasa al aire; rapidez exagerada',0,-.42,'center')},
  esquema(S,v){[0,1,2].forEach(k=>{const x=v?0:5*k,y=v?9.2-4.6*k:0,e=[20,10,0][k];nube(S,{tipo:'s',r:R,mat:'grano',gris:1,sitios:sitios(6,3,x-3*A,y),paso:A,w:17,plana:1,semilla:4+k}).asienta(i=>vel(i%6<3?40+e:40-e),3)})},
  atras(s){if(!s.p.esq)return;const v=vert();[0,1,2].forEach(k=>{const x=v?0:5*k,y=v?9.2-4.6*k:0;ventana(x-3*A,x,y,y+3*A);ventana(x,x+3*A,y,y+3*A)})},fondoEsquema:1,
  capaEsq(v){[0,1,2].forEach(k=>{const x=v?0:5*k,y=v?9.2-4.6*k:0,e=[20,10,0][k];texto((40+e)+'\u00a0°C',...P(x-1.35,y+2.35),{fondo:false,z:f*1.15});texto((40-e)+'\u00a0°C',...P(x+1.35,y+2.35),{fondo:false,z:f*1.15});if(e)energia(P(x-.62,y+2.95),P(x+.62,y+2.95),e/20,'energía',-1.75);else texto('no pasa energía',...P(x,y+3),{fondo:false,z:f});
      texto(['1. Al juntarlos','2. A medio camino','3. Al final'][k],...P(x,y-.42),{fondo:false,z:f*1.05})});if(!v)texto('Sin contar lo que pasa al aire. En los tres dibujos las partículas vibran.',...P(5,-1.02),{fondo:false,z:f*.95})}};
