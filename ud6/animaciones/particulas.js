import {T,LINEA,lim,pieza,grupo,caj,cil,esf,sombra,P,recta,texto,f,gr,W,H} from './arena.js';
import {nube,rastro,ventana,lupa,termo,claro,aviso,dtReal} from './granos.js';
/* ========== Las partículas nunca están quietas ==========
   Agua a 5 °C y a 75 °C: las mismas partículas, más deprisa. Cuchara de acero a 5 °C: vibran en su sitio.
   Rapidez exagerada: la real solo sube un 12 % (raíz de 348/278). */
const R=.27,B=[-1,6,.2,4.6],A1=[-1,2.25,.2,4.6],A2=[2.75,6,.2,4.6],N=72,NM=33,PASO=.72;
const vel=t=>.75+1.65*(t-5)/70,temp=t=>5+70*lim((t-1)/.5)*(t<=2?1:0);
const red=(c,p)=>{const L=[],nx=Math.floor((c[1]-c[0]-2*R)/p+1.001),ny=Math.floor((c[3]-c[2]-2*R)/p+1.001),x0=(c[0]+c[1])/2-(nx-1)*p/2,y0=(c[2]+c[3])/2-(ny-1)*p/2;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)L.push([x0+i*p,y0+j*p]);return L};
const vert=()=>W<H*1.05;
const vaso=(S,papel)=>{const g=grupo(S);pieza(cil(2,.22,.08),papel?'suelo':'suelo2',g,0,-.12,0);const s=sombra(g,.1,1.25,1.05,.01);
  const cu=grupo(g,.1,.3,0);cu.rotation.z=-.3;pieza(caj(.13,3.5,.09,.04),'metal',cu,0,1.9,0);const ce=pieza(esf(.3),'metal',cu,0,.12,0);ce.scale.set(.85,1.25,.5);
  claro(g,new T.CylinderGeometry(1,1,2.1,48),'#58b4ea',.75,.5,0,1.1,0,papel);claro(g,new T.CylinderGeometry(1.08,1.08,3,48,1,true),'#dff3ff',.9,.22,0,1.5,0,papel);
  for(const[y,r,q]of[[3,1.08,.045],[2.15,1,.022],[.03,1.05,.05]]){const t=pieza(new T.TorusGeometry(r,q,8,56),'claro',g,0,y,0,.014);t.rotation.x=Math.PI/2}return{g,cu}};
const lados=(x,y)=>{for(const s of[-1,1]){recta(P(x+s*1.1,y+.05),P(x+s*1.1,y+3),LINEA,4);recta(P(x+s*1.1,y+.05),P(x+s*1.1,y+3),'#fff',1.6)}};
const sitio=v=>v?[1.1,6.1]:[-3.6,1];
const ra=rastro(5),rb=rastro(5),I=27,J=11,K=12;
export default {nombre:'Partículas',titulo:'Las partículas nunca se paran',letra:.27,contorno:.028,pitch:13,alt:'Un vaso de agua con un termómetro y, ampliadas, sus partículas. A 75 grados son las mismas que a 5, pero van más deprisa. En una cuchara de acero vibran sin dejar su sitio',
  pasos:[
   {txt:'Agua a 5\u00a0°C. En la ventana, sus partículas. Si la calentamos a 75\u00a0°C, ¿qué cambiará aquí dentro?',a:0,b:0,d:0},
   {txt:'Están juntas, pero se deslizan y cambian de sitio, unas más deprisa que otras. Sigue a la marcada: no se para.',a:0,b:1,d:6},
   {txt:'A 75\u00a0°C son las mismas partículas: igual número e igual tamaño. Van más deprisa.',a:1,b:2,d:8},
   {txt:'Una cuchara de acero, también a 5\u00a0°C. En el sólido las partículas vibran sin dejar su sitio. Tampoco se paran.',a:2.01,b:3,d:7},
   {txt:'A más temperatura, las partículas van más deprisa. Ni crecen ni aparecen más.',esq:1}],
  crea(S){const v=vaso(S);return{v,a:nube(S,{tipo:'l',n:N,r:R,mat:'grano',caja:B,semilla:3}).asienta(()=>vel(5),3),b:nube(S,{tipo:'l',n:NM,r:R,mat:'grano',caja:A1,semilla:5}).asienta(()=>vel(5),3),c:nube(S,{tipo:'s',r:R,mat:'acero',sitios:red(A2,PASO),paso:PASO,w:11,semilla:9}).asienta(()=>vel(5),2)}},
  marco(v,q){return q?(v?[-1.3,6.3,-1,11.6]:[-1.3,13.9,-.9,5.4]):v?[-1.4,6.4,-.5,10.3]:[-6.4,6.4,-.6,5.6]},
  mueve(o,s){const v=vert(),[x,y]=sitio(v),dt=dtReal(),m=s.n===3;o.v.g.position.set(x,y,0);o.v.cu.visible=m;o.a.ver(!m);o.b.ver(m);o.c.ver(m);const q=vel(temp(s.t));
    if(m){o.b.vive(()=>vel(5),dt,s.n);o.c.vive(()=>vel(5),dt,s.n);ra.mira(o.b,J,dt,'m');rb.mira(o.c,K,dt,'m')}else{o.a.vive(()=>q,dt,s.n);ra.mira(o.a,I,dt,s.n+(s.n===2&&temp(s.t)<75?'x':''))}},
  atras(s){if(s.p.esq){const d=vert()?[0,5.9]:[7.6,0];ventana(...B);ventana(B[0]+d[0],B[1]+d[0],B[2]+d[1],B[3]+d[1])}else if(s.n===3){ventana(...A1);ventana(...A2)}else ventana(...B)},
  capa(s){const v=vert(),[x,y]=sitio(v),t=temp(s.t),m=s.n===3;lados(x,y);
    if(v)lupa(x+(m?.6:.3),y+1.1,.26,[B[0]+.2,B[3]],[B[1]-.2,B[3]]);else lupa(x+(m?.35:.5),y+1.1,.26,[B[0],B[3]-.1],[B[0],B[2]+.1]);
    termo(v?x+2:x-1.85,y+.75,2.1,t,-10,90,v?'left':'left');
    if(m){ra.pinta(s.o.b,J);rb.pinta(s.o.c,K);texto('agua',...P((A1[0]+A1[1])/2,4.98),{z:f});texto('acero de la cuchara',...P((A2[0]+A2[1])/2,4.98),{z:f*(v?.88:1)})}
    else if(s.n)ra.pinta(s.o.a,I);
    aviso('rapidez exagerada',v?6.3:6.2,-.2)},
  esquema(S,v){const d=v?[0,5.9]:[7.6,0];[[5,0,0],[75,...d]].forEach(([t,x,y])=>{const c=[B[0]+x,B[1]+x,B[2]+y,B[3]+y];nube(S,{tipo:'l',n:N,r:R,mat:'grano',gris:1,caja:c,semilla:3}).asienta(()=>vel(t),5)})},
  capaEsq(v){const d=v?[0,5.9]:[7.6,0];[[5,0,0],[75,...d]].forEach(([t,x,y])=>{texto(t+'\u00a0°C',...P(2.5+x,4.95+y),{fondo:false,z:f*1.3})});
    const L=[N+' partículas en cada recuadro.','Estela más larga: más rápida. Rapidez exagerada.'];if(v)L.forEach((q,i)=>texto(q,...P(2.5,-.25-.42*i),{fondo:false,z:f*.95}));else texto(L.join(' '),...P(6.3,-.4),{fondo:false,z:f*.95})},
  fondoEsquema:1};
