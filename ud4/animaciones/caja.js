import {T,mez,suave,coma,TIN,CF,CX,CVE,pieza,grupo,P,recta,flecha,texto,desplaza,hazRobot,PALMA,hazCaja,hazSuelo,g2,f,esU,W,H,ox,oy,sp,kx} from './arena.js';
/* ========== 1. La caja que se suelta ==========
   30 kg; empuje 120 N; rozamiento 60 N: gana 2 m/s cada segundo durante 2 s y pierde 2 m/s cada segundo hasta pararse. */
const cajaEst=t=>t<=2?{x:t*t,v:2*t}:{x:4+4*(t-2)-(t-2)**2,v:4-2*(t-2)};
const F1=120,FR=60,EN=60,EV=2; /* newtons y m/s por metro de flecha */
const fuerzasCaja=(x,o)=>{const y0=.72;
  if(o.F>0){const a=P(x-.5,y0,.5),b=P(x-.5+F1/EN,y0,.5);flecha(a,b,CF,0,o.F);texto([[(W<600?'':'empuje ')+'F = '+F1+' N',CF]],b[0]+f*.4,b[1],{al:'left',alfa:o.F})}
  if(o.R){const a=P(x-.5,.02,.62),b=P(x-.5-FR/EN,.02,.62);flecha(a,b,CF);texto([[(W<600?'':'rozamiento ')+'F_r = '+FR+' N',CF]],b[0]-f*.4,b[1],{al:'right'})}
  if(o.v>0){const a=P(x,1.62,.5),b=P(x+o.v/EV,1.62,.5);flecha(a,b,CVE,1);texto([['velocidad v = '+coma(o.v,Number.isInteger(+o.v.toFixed(6))?0:1)+' m/s',CVE]],a[0]-f*.3,a[1]-f*1.35,{al:'left'})}};
export default {nombre:'Caja',titulo:'La caja que se suelta',letra:.23,contorno:.032,alt:'Un robot empuja una caja y la suelta; el rozamiento la frena',pitch:0,oblicua:[.34,.32,.5],
  pasos:[
   {txt:'El robot empuja la caja durante 2 s y la suelta. Cuando ya nadie la toca, ¿qué fuerza horizontal actúa sobre ella?',a:0,b:0,d:0},
   {txt:'Empuja con más fuerza que el rozamiento: la caja va cada vez más deprisa.',a:0,b:2,d:4},
   {txt:'La suelta. El empuje desaparece en ese instante; la velocidad, no.',a:2,b:2,d:1.6,suelta:1},
   {txt:'Solo queda el rozamiento, hacia atrás. La caja avanza, pero cada vez más despacio.',a:2,b:3,d:2},
   {txt:'Se para. En cada segundo recorrió 1 m, 3 m, 3 m y 1 m: primero ganó velocidad y luego la perdió.',a:3,b:4,d:2,marcas:1},
   {txt:'En los dos dibujos va igual de deprisa. Cambian las fuerzas: al soltarla no queda ninguna hacia delante. (No se dibujan las verticales, que se compensan.)',esq:1}],
  crea(S){hazSuelo(S,-6,13);return{c:hazCaja(S,0),r:hazRobot(S,-PALMA(0))}},
  esquema(S,v){const L=v?[[0,0],[0,-4.5]]:[[0,0],[7.4,0]];L.forEach(([x,y],i)=>{const g=grupo(S,x,y);for(let k=-3;k<3;k++)pieza(new T.BoxGeometry(1,.02,2.2),k&1?'suelo':'suelo2',g,k+.5,-.012,-.25,0);pieza(new T.BoxGeometry(6,.12,.04),'canto',g,0,-.08,.85,0);hazCaja(g,0);if(!i)hazRobot(g,-PALMA(0))})},
  marco(v,q,est){if(q)return v?[-3.3,3.9,-6,3.1]:[-3.3,11.3,-1.4,3.1];if(!v)return[-2.9,9.9,-1.75,2.9];const x=cajaEst(est.t).x,c=Math.max(-.2,Math.min(5.6,x));const k=est.p.marcas?suave(est.u*1.6-.6):0,j=(a,b)=>mez(a,b,k);/* al final se ve todo el recorrido */return[j(c-3.1,-1),j(c+3.9,9.4),-2,3.2]},
  mueve(o,s){const e=cajaEst(s.t);o.c.position.x=e.x;const q=s.t<=2?e.x:4+.5*(1-Math.exp(-8*(s.t-2)));const em=s.n===1?1:s.n===2?1-suave(s.u*1.6):0;o.r.t.rotation.z=-.07*em;/* la palma queda justo en la cara trasera de la caja */o.r.g.position.x=q-PALMA(em);for(const b of o.r.bs)b.rotation.z=s.n===0||s.n===1?0:s.n===2?.6*suave(s.u*1.6-.3):.6;o.r.ru.forEach(w=>w.rotation.z=-q/.27)},
  atras(s){/* colinas quietas y huella de la caja en cada segundo */
    const h=(y,al,c,k)=>{g2.fillStyle=c;g2.beginPath();g2.moveTo(0,H);for(let i=0;i<=W+20;i+=20){const u=(i-ox)/esU;g2.lineTo(i,oy-(y+al*(Math.sin(u*.55+k)+.5*Math.sin(u*1.17+k*2)))*esU)}g2.lineTo(W,H);g2.fill()};h(1.15,.28,'#4a2a78',1);h(.72,.18,'#5b338a',4);g2.fillStyle='#170c33';g2.fillRect(0,P(0,-.4,0.87)[1],W,H);},
  capa(s){for(let i=0;i<=10;i+=1){const[a,b]=P(i,-.27,0.87);if(a<f||a>W-f)continue;texto([[i+(i%2||esU<60?'':' m'),'#fff']],a,b,{fondo:false,z:f*.82})}
    const e=cajaEst(s.t);if(s.n>0)for(let k=0;k<=Math.floor(s.t+1e-6);k++){const x=cajaEst(k).x,a=P(x,0,.5),b=P(x,1,.5),l=.5*esU,dx=kx*esU,dy=-sp*esU;if(Math.abs(x-e.x)>(s.p.marcas&&s.u===1?.9:1.3)&&Math.abs(x-s.o.r.g.position.x+.55)>1.15){/* huella solo donde no pisa la caja ni el robot */g2.strokeStyle='#fff';g2.lineWidth=2.5;g2.globalAlpha=.85;g2.setLineDash([7,6]);g2.beginPath();g2.rect(a[0]-l,b[1],2*l,a[1]-b[1]);g2.moveTo(a[0]-l,b[1]);g2.lineTo(a[0]-l+dx,b[1]+dy);g2.lineTo(a[0]+l+dx,b[1]+dy);g2.lineTo(a[0]+l+dx,a[1]+dy);g2.lineTo(a[0]+l,a[1]);g2.moveTo(a[0]+l,b[1]);g2.lineTo(a[0]+l+dx,b[1]+dy);g2.stroke();g2.setLineDash([]);g2.globalAlpha=1}
      const q=P(x,-.75,0.87);g2.fillStyle='#fff';g2.beginPath();g2.arc(q[0],q[1],f*.2,0,7);g2.fill();if(!s.p.marcas)texto([[k+' s','#fff']],q[0],q[1]+f*.85,{fondo:false,z:f*.82})}
    if(s.p.marcas&&s.u===1)for(let k=0;k<4;k++){const a=P(cajaEst(k).x,-.75,0.87),b=P(cajaEst(k+1).x,-.75,0.87);recta([a[0]+f*.3,a[1]],[b[0]-f*.3,b[1]],'#fff',2.5);texto([[(k%3?3:1)+' m',CX]],(a[0]+b[0])/2,a[1]+f*.95,{z:f*.9})}
    fuerzasCaja(e.x,{F:s.n===1?(s.u>0?1:0):s.n===2?1-suave(s.u*1.6-.3):0,R:s.n>0&&e.v>0||s.n===1,v:s.n>0?e.v:0});
    if(s.n===1||s.n>2)texto([['a cámara lenta: '+coma(s.t)+' s',TIN]],W-f*.6,f*1.1,{al:'right',z:f*.8})},
  capaEsq(v){const L=v?[[0,0],[0,-4.5]]:[[0,0],[7.4,0]];L.forEach(([x,y],i)=>{desplaza(y,()=>{
      if(!i){const a=P(x-.5,.72,.5),b=P(x+1.5,.72,.5);flecha(a,b,CF);texto([['F',CF]],b[0]+f*.3,b[1],{al:'left'})}
      const a=P(x-.5,.02,.62),b=P(x-1.5,.02,.62);flecha(a,b,CF);texto([['F_r',CF]],b[0]-f*.3,b[1],{al:'right'});const p=P(x,1.62,.5),q=P(x+1,1.62,.5);flecha(p,q,CVE,1);texto([['v',CVE]],q[0]+f*.3,q[1],{al:'left'});
      texto(i?'Ya suelta':'Mientras la empuja',P(x,0,.5)[0],P(x,2.85)[1],{z:f*1.15});texto(i?'La velocidad disminuye':'La velocidad aumenta',P(x,0)[0],P(x,-.95,1)[1])})});
    }};
