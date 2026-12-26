import {T,coma,TIN,CF,CVE,CA,pieza,grupo,caj,cil,sombra,P,flecha,texto,desplaza,hazRobot,g2,f,esU,W,H} from './arena.js';
/* ========== Tres carros ==========
   Sin rozamiento. a = F/m, x = a·t²/2, v = a·t, durante 2 s. Fase 0: 10 kg con 10, 20 y 40 N. Fase 1: 40 N con 10, 20 y 40 kg.
   La posición se lee en la punta delantera del carro. */
const FA=[[10,20,40],[40,40,40]],MA=[[10,10,10],[10,20,40]],ac=(q,i)=>FA[q][i]/MA[q][i];
const LC=1.3,ER=.8,NF=35,NV=6.5,YF=.62; /* largo del carro, tamaño del robot, newtons y m/s por unidad de flecha, altura del empuje */
const alto=()=>W<H*1.05,K=()=>alto()?.45:1,PASO=()=>alto()?3.75:2.62; /* en vertical se encoge la regla, no los objetos */
const hazCarro=(S,x,y)=>{const g=grupo(S,x,y),ru=[],B=.03;pieza(caj(LC,.12,.72,.04),'oscuro',g,-LC/2,.36,0,B);pieza(caj(.1,.72,.72,.04),'rojo',g,-LC+.05,.66,0,B);
  for(const q of[-.28,-1.02])for(const z of[-.3,.3]){const r=pieza(cil(.17,.1,.03),'metal',g,q,.17,z,B);r.rotation.x=Math.PI/2;pieza(caj(.2,.04,.06,.015),'oscuro',r,0,.03,0,0);ru.push(r)}
  const bl=[0,1,2,3].map(()=>pieza(caj(.5,.44,.58,.05),'caja',g,0,0,0,B));sombra(g,-LC/2+.04,.72,.4);
  return{g,ru,carga(n){bl.forEach((b,k)=>{b.visible=k<n;b.position.set(n===1?-.62:k%2?-.33:-.86,.645+(k>>1)*.455,0)})}}};
const FIN=9;
const carril=(S,y)=>{const g=grupo(S,0,y),e=grupo(g);for(let i=-3;i<FIN+1;i++){const o=pieza(new T.BoxGeometry(1,.02,1),i&1?'suelo':'suelo2',e,i+.5,-.012,-.08,0);o.castShadow=false}const c=pieza(new T.BoxGeometry(FIN+4,.4,.04),'canto',e,(FIN-2)/2,-.21,.42,0);c.castShadow=false;return{g,e}};
const datos=(q,i,v,ver)=>{const L=[[['F = '+FA[q][i]+' N',CF]],[['m = '+MA[q][i]+' kg',TIN]],[['a = '+ac(q,i)+' m/s²',CA]]].slice(0,ver?3:2);
  if(v){let x=P(-2.62,0)[0];const y=P(0,2.12)[1];L.forEach(t=>{g2.font=`700 ${f}px Calibri,Carlito,sans-serif`;const w=g2.measureText(t[0][0]).width+f*.64;texto(t,x,y,{al:'left'});x+=w+f*.45})}
  else L.forEach((t,k)=>texto(t,P(-5.55,0)[0],P(0,1.32)[1]+k*f*1.55,{al:'left',z:f*1.1}))};
export default {nombre:'Carros',titulo:'Tres carros',letra:.25,contorno:.036,alt:'Tres robots iguales empujan tres carros: primero cambia la fuerza y después cambia la masa',oblicua:[.34,.32,.42],
  pasos:[
   {txt:'Tres carros iguales, de 10 kg en total, sin rozamiento. Los empujan con 10 N, 20 N y 40 N. ¿Cuál irá más deprisa a los 2 s?',a:0,b:0,d:0,q:0},
   {txt:'Cada segundo, el primero gana 1 m/s; el segundo, 2 m/s, y el tercero, 4 m/s. Doble de fuerza, doble de aceleración.',a:0,b:2,d:5,q:0},
   {txt:'Ahora todos empujan con 40 N y cambia la masa: 10 kg, 20 kg y 40 kg. ¿Cuál irá más deprisa a los 2 s?',a:0,b:0,d:0,q:1},
   {txt:'Cada segundo, el primero gana 4 m/s; el segundo, 2 m/s, y el tercero, 1 m/s. Doble de masa, mitad de aceleración.',a:0,b:2,d:5,q:1},
   {txt:'Más fuerza da más aceleración. Más masa, con la misma fuerza, da menos. (Sin rozamiento y sin dibujar las fuerzas verticales, que se compensan.)',esq:1}],
  crea(S){return{l:[0,1,2].map(()=>{const l=carril(S,0),c=hazCarro(l.g,0,0),r=hazRobot(l.g,0);r.g.scale.setScalar(ER);return{...l,c,r}})}},
  marco(v,q){if(q)return v?[-3.7,2.9,-13.2,2.2]:[-3.7,10.4,-5.05,2.25];return v?[-2.75,5.35,-2*3.75-.95,2.75]:[-5.75,10.75,-2*2.62-.85,1.95]},
  mueve(o,s){const k=K();o.l.forEach((l,i)=>{const d=ac(s.p.q,i)*s.t*s.t/2,x=d*k;l.g.position.y=-i*PASO();l.e.scale.x=k;l.c.g.position.x=x;l.c.carga(MA[s.p.q][i]/10);l.c.ru.forEach(r=>r.rotation.y=-x/.17);
      l.r.g.position.x=x-LC-.165*ER;l.r.ru.forEach(w=>w.rotation.z=-x/.27/ER);l.r.t.rotation.z=0})},
  atras(){},
  capa(s){const v=alto(),k=K(),q=s.p.q;[0,1,2].forEach(i=>desplaza(-i*PASO(),()=>{const a=ac(q,i),x=a*s.t*s.t/2*k,V=a*s.t;
      for(let m=0;m<=8;m+=v?2:1){const p=P(m*k,-.21,.42);texto([[m+(m%2||m===0&&v?'':' m'),'#fff']],p[0],p[1],{fondo:false,z:Math.min(f*.85,esU*.32)})}
      if(s.t>0)for(let t=0;t<=Math.floor(s.t+1e-6);t++){const X=a*t*t/2*k,p=P(X,-.56,.42);g2.fillStyle='#fff';g2.beginPath();g2.arc(p[0],p[1],f*.17,0,7);g2.fill();if(!(v&&t===1&&a<4))texto([[t+' s','#fff']],p[0]+f*(t?.35:-.35),p[1],{al:t?'left':'right',fondo:false,z:f*.75})}
      const b=P(x-LC,YF,.42);flecha(b,P(x-LC+FA[q][i]/NF,YF,.42),CF);
      if(V>0){const p=P(x+.12,.78,.42),r=P(x+.12+V/NV,.78,.42);flecha(p,r,CVE,1);if(s.u===1)texto([['v = '+V+' m/s',CVE]],p[0],p[1]-f*1.2,{al:'left',z:f*.95})}
      datos(q,i,v,s.t>0&&s.u===1)}));
    if(s.t>0)texto([['a cámara lenta: '+coma(s.t)+' s',TIN]],W-f*.6,v?H-f*.9:f*1.1,{al:'right',z:f*.8})},
  /* dos paneles de tres filas: cambia la fuerza, cambia la masa */
  sitio(v,q,i){return v?[0,-q*7.6-i*2.05]:[q*7.5,-i*2.05]},
  esquema(S,v){for(const q of[0,1])for(const i of[0,1,2]){const[x,y]=this.sitio(v,q,i),g=grupo(S,x,y);for(let k=-2;k<1;k++)pieza(new T.BoxGeometry(1,.02,1),k&1?'suelo':'suelo2',g,k+.5,-.012,-.08,0);pieza(new T.BoxGeometry(3,.1,.04),'canto',g,-.5,-.07,.42,0);hazCarro(g,0,0).carga(MA[q][i]/10)}},
  capaEsq(v){for(const q of[0,1]){const[x0,y0]=this.sitio(v,q,0),m=x0-.35;texto(q?'Cambia la masa':'Cambia la fuerza',P(m,0)[0],P(0,y0+1.92)[1],{z:f*1.2});
      for(const i of[0,1,2]){const[x,y]=this.sitio(v,q,i),b=P(x-LC,y+YF,.42),a=ac(q,i);flecha(b,P(x-LC+FA[q][i]/NF,y+YF,.42),CF);
        const p=P(x+.35,y+.3,.42);flecha(p,P(x+.35+a*.42,y+.3,.42),CA,1);texto([['a = '+a+' m/s²',CA]],p[0],P(0,y+.72)[1],{al:'left'});
        texto([[q?'m = '+MA[q][i]+' kg':'F = '+FA[q][i]+' N',q?TIN:CF]],P(x-1.62,0)[0],P(0,y+.72)[1],{al:'right'})}
      texto(q?'Siempre F = 40 N':'Siempre m = 10 kg',P(m,0)[0],P(0,y0+1.46)[1]);texto(q?'Doble de masa, mitad de aceleración':'Doble de fuerza, doble de aceleración',P(m,0)[0],P(0,y0-4.72)[1])}}};
