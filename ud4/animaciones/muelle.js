import {lim,mez,suave,coma,TIN,CF,CX,LINEA,pieza,grupo,caj,cil,muelle,P,recta,flecha,texto,tin,g2,f,gr,esU} from './arena.js';
/* ========== 2. Tres muelles iguales ==========
   k = 200 N/m, 12 cm sin peso. 6 N alargan 3 cm; 18 N, 9 cm. 1 cm = 0,2 unidades. */
const U=.2,L0=12,COL=[0,3.1,6.2],XF=[0,3,9],NP=[0,1,3],HP=.32;
const hazMuelle=(S,i,L)=>{const x=COL[i],o={i};pieza(caj(.9,.2,.5,.04),'oscuro',S,x,.12,0);o.m=muelle(S,x,0,9,.34,.05,L0*U);o.w=grupo(S,x);if(NP[i]){pieza(cil(.045,.22,.02),'oscuro',o.w,0,-.09,0,.015);for(let k=0;k<NP[i];k++)pieza(cil(.5,HP-.03,.06),'pesa',o.w,0,-.2-HP/2-k*HP,0,.022)}return o};
const ponMuelle=(o,x)=>{const L=(L0+x)*U;o.m.geometry.userData.largo(L);o.m.position.y=-L;o.w.position.y=-L};
const cuadro=(a,b)=>{const p=P(a,.0),q=P(b,-24*U),x=p[0],y=P(0,.42)[1];g2.fillStyle=gr?'#fff':'#f3effa';g2.strokeStyle=gr?'#777':LINEA;g2.lineWidth=gr?1.5:4;g2.beginPath();g2.roundRect(x,y,q[0]-x,q[1]-y+f*.5,f*.4);g2.fill();g2.stroke();
  for(let c=0;c<=24;c++){const h=P(0,-c*U)[1],d=c%2===0;recta([p[0]+(d?f*1.5:f*1.5),h],[q[0]-f*.4,h],gr?(d?'#c4c4c4':'#e4e4e4'):d?'#bdb2d8':'#ddd5ee',d?1.6:1)}};
const numeros=a=>{for(let c=0;c<=24;c+=2)texto([[''+c,TIN]],P(a,0)[0]+f*1.25,P(0,-c*U)[1],{al:'right',fondo:false,z:Math.min(f*.8,esU*U*1.7)});texto('cm',P(a,0)[0]+f*.75,P(0,.27)[1],{fondo:false,z:f*.7})};
const medida=(i,x,fin)=>{const c=COL[i],a=P(c-.55,-L0*U),b=P(c-.55,-(L0+x)*U);if(x>.05){recta(P(c-.75,-(L0+x)*U),P(c+.5,-(L0+x)*U),tin(CX),2.5);flecha(a,b,CX);if(fin)texto([['x = '+coma(x,0)+' cm',CX]],a[0]-f*.45,(a[1]+b[1])/2,{al:'right'})}
  if(fin){const y=P(0,-6.2)[1],q=P(c,0)[0];texto([[NP[i]?NP[i]*6+' N':'sin peso',NP[i]?CF:TIN]],q,y,{z:f*1.15});texto(NP[i]?[['12 cm + ',TIN],[x.toFixed(0)+' cm',CX],[' = '+(12+x)+' cm',TIN]]:'12 cm',q,y+f*1.55,{z:f*.95})}};
const reposo=()=>{recta(P(-1.0,-L0*U),P(7.3,-L0*U),gr?'#111':TIN,2.5,[9,6])};
export default {nombre:'Muelle',titulo:'Tres muelles iguales',fondoEsquema:1,letra:.27,alt:'Tres muelles iguales: sin peso, con 6 newtons y con 18 newtons',pitch:0,oblicua:[0,.24,0],
  pasos:[
   {txt:'Tres muelles iguales. Sin peso, cada uno mide 12 cm.',a:0,b:0,d:0},
   {txt:'Al segundo le colgamos 6 N. Se alarga 3 cm y mide 15 cm.',a:0,b:1,d:2.6},
   {txt:'Al tercero le colgaremos 18 N, el triple. ¿Cuánto medirá? Piénsalo antes de seguir.',a:1,b:1,d:0,duda:1},
   {txt:'El triple de peso, el triple de alargamiento: 3 · 3 cm = 9 cm. Mide 12 cm + 9 cm = 21 cm.',a:1,b:2,d:3.4},
   {txt:'La fuerza es proporcional al alargamiento x, que se mide desde la línea de trazos (el muelle sin peso). No es proporcional a la longitud total.',esq:1}],
  crea(S){pieza(caj(8.3,.24,.7,.04),'oscuro',S,3.3,.34,0);const ms=[0,1,2].map(i=>hazMuelle(S,i));pieza(caj(9.4,.22,1,.04),'madera',S,3,-5.72,0);const b=[1,2].map(i=>{const g=grupo(S,COL[i]);pieza(caj(1.15,.12,.8,.05),'rojo',g,0,-.06,0);const v=pieza(cil(.06,1,.02),'metal',S,COL[i],0,-.1,.015);return{g,v}});return{ms,b}},
  esquema(S){pieza(caj(8.3,.24,.7,.04),'oscuro',S,3.3,.34,0);[0,1,2].forEach(i=>ponMuelle(hazMuelle(S,i),XF[i]))},
  marco(){return[-1.95,7.95,-7.2,.75]},
  mueve(o,s){[0,1,2].forEach(i=>{const p=i?lim(s.t-(i-1)):0;/* sube la bandeja con el peso (0-0,3), baja sujetándolo (0,3-0,85) y se aparta */
      const sub=lim(p/.3),x=XF[i]*lim((p-.3)/.55),q=lim((p-.85)/.15);ponMuelle(o.ms[i],x);if(!i)return;const alto=.2+NP[i]*HP,enc=-(L0+x)*U-alto,ab=-5.5,b=o.b[i-1],y=p<.3?mez(ab,-L0*U-alto,suave(sub)):p<.85?enc:mez(enc,ab,suave(q));
      o.ms[i].w.position.y=p<.3?y+alto:-(L0+x)*U;o.ms[i].w.visible=p>0||(i===2&&s.n===2);b.g.position.y=y;b.g.visible=b.v.visible=p>0&&p<1||(i===2&&s.n===2);const h=Math.max(.02,y-.12-ab+.05);b.v.scale.y=h;b.v.position.y=y-.12-h/2})},
  atras(){cuadro(-1.75,7.75)},
  capa(s){numeros(-1.75);reposo();medida(0,0,true);for(const i of[1,2]){const p=lim(s.t-(i-1));if(p>0)medida(i,XF[i]*lim((p-.3)/.55),p===1)}
    if(s.p.duda){texto([['18 N',CF]],P(COL[2],0)[0],P(0,-6.2)[1],{z:f*1.15});texto('¿cuánto medirá?',P(COL[2],0)[0],P(0,-6.2)[1]+f*1.55,{z:f*.95})}
    this.pesas(s.o.ms)},
  pesas(ms){ms.forEach(m=>{if(m.w.visible)for(let k=0;k<NP[m.i];k++)texto([['6 N','#fff']],P(COL[m.i],0)[0],P(0,m.w.position.y-.2-HP/2-k*HP-.02,.5)[1],{fondo:false,z:Math.min(f*.85,HP*esU*.74)})})},
  capaEsq(){numeros(-1.75);reposo();[0,1,2].forEach(i=>medida(i,XF[i],true));this.pesas([1,2].map(i=>({i,w:{visible:1,position:{y:-(L0+XF[i])*U}}})))}};
