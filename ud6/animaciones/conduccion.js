import {T,LINEA,lim,mez,pieza,grupo,caj,cil,esf,sombra,P,recta,texto,f,W,H} from './arena.js';
import {nube,rastro,ventana,claro,energia,anillo,aviso,llama,dtReal} from './granos.js';
/* ========== La varilla de cobre ==========
   Avanza la vibración, no la partícula. Varilla larga con un extremo en la llama: T(x,t) = erfc(x / (2 · raíz(D · t))), en unidades de escena y sin contar lo que pasa al aire.
   La cera se ablanda siempre a la misma temperatura, así que el tiempo crece con el cuadrado de la distancia. Sin números en pantalla: rapidez y tiempos no están a escala. */
const R=.2,A=.6,NX=15,NY=3,LB=NX*A,Y0=2.55,YB=.95,SU=-2.1,BX=[3,5,7],BR=.23,UMB=.35;
const erfc=x=>{const t=1/(1+.3275911*x);return((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x)};
const temp=(x,t)=>t<=0?0:erfc(x/(2*Math.sqrt(t))),z0=(()=>{let a=0,b=3;for(let i=0;i<50;i++){const m=(a+b)/2;erfc(m)>UMB?a=m:b=m}return a})(),cae=x=>(x/(2*z0))**2;
const t2=2.1,t3=cae(BX[0])-.15,t4=cae(BX[2])+3,vel=q=>.6+2.3*q,MAR=NX+2,vert=()=>W<H*1.05;
const RIT=(t4-t3)/9;/* unidades de tiempo de la fórmula por segundo real, en el paso de las bolitas */
const sitios=(x0,y0)=>{const L=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)L.push([x0+A*(i+.5),y0+A*(j+.5)]);return L};
const escena=(S,suelo=1)=>{const g=grupo(S);if(suelo)pieza(caj(11.4,.3,2,.05),'suelo2',g,4.7,SU-.15,0);
  pieza(caj(LB+.55,.3,.3,.04),'cobre',g,LB/2+.2,YB,0);pieza(caj(.2,YB-SU+.5,.24,.04),'oscuro',g,LB+.25,(YB+SU)/2+.2,-.3);pieza(caj(.42,.5,.5,.05),'rojo',g,LB+.25,YB,0);
  pieza(cil(.42,.16,.05),'oscuro',g,.12,SU+.08,0);pieza(cil(.15,YB-SU-1.2,.04),'metal',g,.12,(YB-SU-1.2)/2+SU+.08,0);llama(g,.12,YB-.13,1.25);
  const b=BX.map(x=>{const c=pieza(cil(.12,.12,.04),'cera',g,x,YB-.2,0),e=pieza(esf(BR),'pesa',g,x,YB-.25-BR,0);return{x,c,e}});return{g,b}};
/* cobre y madera de pie en agua caliente, con la bolita pegada arriba con cera */
const dos=(S,papel)=>{const g=grupo(S);pieza(caj(6.4,.3,4.2,.05),papel?'suelo':'suelo2',g,0,SU-.15,0);const x=[-.75,.75],b=x.map((q,i)=>{const v=pieza(cil(.15,5,.04),i?'palo':'cobre',g,q,SU+2.62,0);const e=pieza(esf(BR),'pesa',g,q+(i?1:-1)*(.15+.06+BR),SU+4.7,0);pieza(cil(.09,.12,.03),'cera',g,q+(i?1:-1)*.19,SU+4.7,0).rotation.z=Math.PI/2;return e});
  claro(g,new T.CylinderGeometry(1.7,1.7,2,56),'#58b4ea',.75,.5,0,SU+1.05,0,papel);claro(g,new T.CylinderGeometry(1.78,1.78,2.7,56,1,true),'#dff3ff',.9,.2,0,SU+1.4,0,papel);for(const[y,r,q]of[[2.75,1.78,.045],[2.05,1.7,.022],[.05,1.75,.05]]){const t=pieza(new T.TorusGeometry(r,q,8,64),'claro',g,0,SU+y,0,.014);t.rotation.x=Math.PI/2}return{g,b}};
const lados=(x,y)=>{for(const s of[-1,1]){recta(P(x+s*1.8,y+.05),P(x+s*1.8,y+2.75),LINEA,4);recta(P(x+s*1.8,y+.05),P(x+s*1.8,y+2.75),'#fff',1.6)}};
const ra=rastro(5),guias=()=>{for(const x of[0,LB])for(const[c,w]of[[LINEA,5],['#fff',2.5]])recta(P(x,YB+.16),P(x,Y0-.05),c,w,[8,6])};
/* caída libre desde que se ablanda la cera, en segundos reales */
const alto=(q,h0)=>Math.max(SU+BR,h0-4.9*Math.max(0,q)**2);
const TC=.55,DUR=7;
export default {nombre:'Conducción',titulo:'Qué viaja por la varilla',letra:.26,contorno:.026,oblicua:[0,.22,0],alt:'Una varilla de cobre con un extremo en una llama y tres bolitas pegadas con cera. Arriba, sus partículas: la vibración avanza de una a otra sin que ninguna cambie de sitio, y las bolitas caen de la más cercana a la más lejana',
  pasos:[
   {txt:'Tres bolitas pegadas con cera a una varilla de cobre. ¿Cuál caerá antes? ¿Y qué habrá viajado por la varilla?',a:0,b:0,d:0},
   {txt:'Dentro de la varilla: junto a la llama, las partículas vibran más. Chocan con sus vecinas y les pasan energía.',a:0,b:t2,d:6},
   {txt:'Sigue a la marcada: vibra más que antes, pero no se ha movido de su sitio.',a:t2,b:t3,d:6},
   {txt:'La vibración llega más lejos y la cera se ablanda: caen por orden, de la más cercana a la más lejana.',a:t3,b:t4,d:9},
   {txt:'Dos varillas iguales en agua caliente. La de cobre suelta pronto su bolita. La de madera tardará mucho más.',a:0,b:1,d:DUR},
   {txt:'Pasa la energía, no la materia. El cobre la deja pasar deprisa; la madera, despacio.',esq:1}],
  crea(S){const e=escena(S),d=dos(S);d.g.position.x=4.6;return{e,d,n:nube(S,{tipo:'s',r:R,mat:'cobre',sitios:sitios(0,Y0),paso:A,w:17,plana:1,caja:[0,LB,Y0,Y0+NY*A],semilla:8}).asienta(()=>vel(0),2)}},
  marco(v,q,s){return q?(v?[-.9,9.9,-9.8,8]:[-.8,17,-2.6,6]):s.n===4?(v?[1.2,8,-3,6]:[-1.4,10.6,-2.6,3.9]):v?[-.8,10,-3.6,6.4]:[-2.6,11.6,-3,5.2]},
  mueve(o,s){const dt=dtReal(),u=s.n===4,t=s.t;o.e.g.visible=!u;o.n.ver(!u);o.d.g.visible=u;
    if(u){const q=(t-TC)*DUR;o.d.b[0].position.y=alto(q,SU+4.7);o.d.b[0].position.x=-.75-(.21+BR)-Math.min(1.45,Math.max(0,q)*1.9);return}
    o.e.b.forEach(b=>{const q=(t-cae(b.x))/RIT;b.e.position.y=alto(q,YB-.25-BR);b.c.scale.y=q>0?.55:1;b.c.position.y=YB-(q>0?.18:.2)});
    const c=Array.from({length:NX},(_,i)=>vel(temp(A*(i+.5),t)));o.n.vive(i=>c[i%NX],dt,s.n);ra.mira(o.n,MAR,dt,s.n)},
  atras(s){if(s.n===4)return;if(s.p.esq){ventana(0,LB,Y0,Y0+NY*A);return}guias();ventana(0,LB,Y0,Y0+NY*A)},fondoEsquema:1,
  capa(s){if(s.n===4){lados(4.6,SU);texto('cobre',...P(3.85-.0,3.42),{z:f});texto('madera',...P(5.35,3.42),{z:f});texto('agua caliente',...P(4.6,SU+1.05),{z:f*.9});return}
    if(s.n>=2)ra.pinta(s.o.n,MAR);if(s.n===0)texto('cera',...P(BX[0]-.85,YB-.24),{z:f*.9});texto('dentro de la varilla',...P(LB/2,Y0+NY*A+.32),{z:f});aviso('sin contar lo que pasa al aire; vibración exagerada',LB/2+.3,SU-.62,'center')},
  esquema(S,v){escena(S).b.forEach((b,i)=>{if(!i)b.e.position.y=SU+BR});const d=dos(S,1);d.g.position.set(v?4.5:13.6,v?-7.2:0,0);d.b[0].position.set(-2.2,SU+BR,0);const n=nube(S,{tipo:'s',r:R,mat:'cobre',gris:1,sitios:sitios(0,Y0),paso:A,w:17,plana:1,caja:[0,LB,Y0,Y0+NY*A],semilla:8});n.asienta(i=>vel(temp(A*(i%NX+.5),7)),3);this.fin=n},
  capaEsq(v){const n=this.fin;anillo(n.x[2*MAR],n.x[2*MAR+1],R);energia(P(1.4,Y0+NY*A+.55),P(7.2,Y0+NY*A+.55),.45,'la energía avanza',-1.3);texto('esta sigue en su sitio',...P(1.75,Y0-.42),{al:'left',fondo:false,z:f*.95});
    const x=v?4.5:13.6,y=v?-7.2:0;texto('cobre',...P(x-.85,y+3.35),{fondo:false,z:f});texto('madera',...P(x+.95,y+3.35),{fondo:false,z:f});texto('agua caliente',...P(x,y+SU+1.05),{z:f*.95})}};
