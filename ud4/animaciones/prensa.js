import {T,lim,mez,suave,CF,pieza,grupo,caj,cil,esf,muelle,bola,sombra,P,flecha,texto,g2,f,gr,esU,cp} from './arena.js';
/* ========== 3. La prensa ========== */
const XP=[-2.9,0,2.9],H0=[1.2,1.3,1],HA=[.55,.72,1],NOM=['Plastilina','Muelle','Canica'],TIPO=['plástica','elástico','rígida'];
const cosa=(S,i,x)=>{const g=grupo(S,x),s=sombra(g,.05,.62,.5);let o;if(i===0)o=pieza(bola(),'plast',g,0,0,0);else if(i===1)o=muelle(g,0,0,6,.46,.062,1.3);else{o=pieza(esf(.5),'vidrio',g,0,.5,0);const b=pieza(new T.CircleGeometry(.1,24),'blanco',g,-.2,.72,.5,0);b.scale.set(1.3,.8,1);b.rotation.z=.6;b.castShadow=false}
  return h=>{if(i===0){const a=o.geometry.userData.alto(h);s.scale.set(a*.95,a*.8,1)}else if(i===1)o.geometry.userData.largo(h)}};
const plato=(S,x,y=0)=>{const g=grupo(S,x,y);pieza(cil(.85,.2,.08),'rojo',g,0,.1,0);return g};
const alt=(i,ap,su)=>i===0?mez(H0[0],HA[0],ap):i===1?mez(H0[1],HA[1],ap-su):H0[2];
const silueta=(i,x,y,z=0)=>{g2.strokeStyle=gr?'#111':'#fff';g2.lineWidth=2.5;g2.setLineDash([7,6]);const a=P(x,y,z),h=H0[i]*esU*cp,w=(i?.53:.6)*esU;g2.beginPath();if(i===1)g2.roundRect(a[0]-w,a[1]-h,2*w,h,4);else g2.ellipse(a[0],a[1]-h/2,w,h/2+.0,0,0,7);g2.stroke();g2.setLineDash([])};
const REJ=2.35;
export default {nombre:'Prensa',titulo:'Aprieta y suelta',letra:.27,contorno:.024,alt:'Una prensa aprieta con la misma fuerza plastilina, un muelle y una canica, y luego los suelta',pitch:15,
  pasos:[
   {txt:'Vamos a apretar los tres objetos con la misma fuerza y a soltarlos. ¿Cuáles acabarán como al principio?',a:0,b:0,d:0},
   {txt:'Al apretar: la plastilina y el muelle cambian de forma. La canica, tan poco que no se aprecia.',a:0,b:1,d:2.4},
   {txt:'Al soltar: el muelle recupera su forma. La plastilina se queda aplastada.',a:1,b:2,d:2.4},
   {txt:'Para clasificarlos, compara «antes» con «después»: plástico si no recupera la forma, elástico si la recupera y rígido si no se aprecia que cambie.',esq:1}],
  crea(S){pieza(caj(9,.3,1.9,.04),'madera',S,0,-.15,0);pieza(caj(9,.3,.8,.04),'oscuro',S,0,3.15,-.3);return{c:XP.map((x,i)=>cosa(S,i,x)),p:XP.map(x=>plato(S,x)),v:XP.map(x=>pieza(cil(.11,1,.01),'metal',S,x,0,0,.02))}},
  esquema(S){[0,1,2].forEach(r=>[0,1,2].forEach(i=>{const g=grupo(S,XP[i],-r*REJ);pieza(caj(2.3,.12,1.2,.05),'madera',g,0,-.06,0,.02);cosa(g,i,0)(alt(i,r?1:0,r===2?1:0));if(r===1)plato(g,0,HA[i]).scale.setScalar(.92)}))},
  marco(v,q){return q?[-5.9,4.4,-2*REJ-1.15,2.55]:[-4.9,4.9,-1.35,3.6]},
  mueve(o,s){const ap=suave(lim(s.t)/.92),su=suave(lim(s.t-1)/.5),sube=suave(lim(s.t-1));XP.forEach((x,i)=>{const h=alt(i,ap,su),arr=2.15;let y;if(s.t<=1){const u=lim(s.t/.92);y=Math.max(h,arr-(arr-HA[i])*suave(u));/* el plato manda: el objeto cede cuando lo toca */const hh=i===2?H0[2]:Math.min(H0[i],y);o.c[i](hh);y=Math.max(y,i===2?H0[2]:0)}else{y=mez(HA[i],arr,sube);o.c[i](i===0?HA[0]:i===1?Math.min(H0[1],y):H0[2])}
      o.p[i].position.y=y;const l=3.05-y-.2;o.v[i].scale.y=l;o.v[i].position.y=y+.2+l/2})},
  atras(){},
  capa(s){XP.forEach((x,i)=>{const a=P(x,-.15,.95);texto(NOM[i],a[0],P(x,-.62,.95)[1]);if(s.t>.35)if(i!==2&&!(i===1&&s.t>=1.99)&&s.t<2.01)silueta(i,x,0);
      if(s.n===1&&s.u===1){const y=(i===2?H0[2]:HA[i])+.24,p=P(x+.52,y+.85),q=P(x+.52,y);flecha(p,q,CF);texto([['F',CF]],p[0]+f*.45,(p[1]+q[1])/2-f*.1,{al:'left'})}});
    if(s.t>=1){const a=P(XP[0]-.72,1.1);texto('antes',a[0],a[1],{al:'right',z:f*.85})}
    if(s.n===2&&s.u===1)['no recupera la forma','recupera la forma','no se aprecia cambio'].forEach((q,i)=>texto(q,P(XP[i],0)[0],P(0,-.62,.95)[1]+f*1.5,{z:f*.85}))},
  capaEsq(){['antes','apretando','después'].forEach((q,r)=>texto(q,P(-4.45,0)[0],P(0,-r*REJ+.55)[1],{al:'right'}));NOM.forEach((q,i)=>{texto(q,P(XP[i],0)[0],P(0,2.15)[1],{z:f*1.15});texto(TIPO[i],P(XP[i],0)[0],P(0,-2*REJ-.72)[1],{z:f*1.1})});
    XP.forEach((x,i)=>{const y=-REJ+HA[i]+.2,p=P(x,y+.75),q=P(x,y+.02);flecha(p,q,CF);texto([['F',CF]],p[0]+f*.5,p[1]+f*.35,{al:'left'});if(i===0)silueta(0,x,-2*REJ)})}};
