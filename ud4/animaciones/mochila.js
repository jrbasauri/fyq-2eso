import {T,M,lim,mez,suave,TIN,CF,pieza,grupo,caj,cil,muelle,sombra,P,recta,flecha,texto,g2,f,gr,esU,W,H} from './arena.js';
/* ========== La mochila en la Luna ==========
   m = 5 kg. P = m · g: 5 · 9,8 = 49 N y 5 · 1,6 = 8 N. El dinamómetro se alarga EN unidades por newton en los dos sitios. */
const PN=[49,8],G=['9,8','1,6'],DONDE=['En la Tierra','En la Luna'],EN=.045,L0=.9,FY=-5.35,HM=1.56,XM=.35,FN=40; /* FN: newtons por unidad de flecha */
M.hierba=['#7ccf86',.88];M.regolito=['#c3c8d6',.88];M.crater=['#9aa1b6',.72];
const alto=()=>W<H*1.05;
const hazMochila=p=>{const g=grupo(p);pieza(caj(1.2,1.3,.72,.26),'rojo',g,0,.67,0);pieza(caj(1.24,.46,.78,.18),'rojo',g,0,1.1,0);pieza(caj(.86,.5,.2,.09),'cinta',g,0,.38,.4);pieza(caj(.16,.3,.08,.03),'oscuro',g,0,.86,.42,.015);const a=pieza(new T.TorusGeometry(.17,.045,12,32),'oscuro',g,0,1.35,0,.015);a.geometry.computeVertexNormals();return g};
/* dinamómetro: tablero con la escala, muelle y gancho */
const hazDina=p=>{const g=grupo(p);pieza(caj(.18,5.2,.2,.04),'oscuro',g,1.35,FY/2-.05,-.55);pieza(caj(3,.26,.7,.04),'oscuro',g,0,.13,0);pieza(caj(2,3.35,.06,.029),'claro',g,-.05,-1.78,-.42,.02).receiveShadow=false;const m=muelle(g,XM,0,8,.27,.045,L0),e=grupo(g,XM);pieza(cil(.36,.07,.03),'rojo',e,0,-.035,0,.02);pieza(cil(.035,.2,.01),'metal',e,0,-.14,0,.015);
  return{g,pon(x){const y=-(L0+x);m.geometry.userData.largo(-y);m.position.y=y;e.position.y=y;return y-.19-HM+.05}}};
const hazBalanza=p=>{const g=grupo(p),Y=FY+1.75,B=1.45;pieza(cil(.62,.16,.06),'oscuro',g,0,FY+.08,0);pieza(cil(.085,1.7,.02),'metal',g,0,FY+.95,0);const b=grupo(g,0,Y);pieza(caj(2*B+.2,.15,.16,.04),'oscuro',b,0,0,.02);const e=pieza(cil(.12,.24,.03),'rojo',g,0,Y,.1);e.rotation.x=Math.PI/2;
  const pl=[-1,1].map(()=>{const q=grupo(g);pieza(cil(.05,.24,.01),'metal',q,0,.12,0,.015);pieza(cil(.74,.1,.04),'metal',q,0,.27,0);return q});
  const w=grupo(g);for(let k=0;k<5;k++)pieza(cil(.44,.2,.04),'pesa',w,0,.1+k*.215,0,.02);pieza(cil(.06,.16,.02),'oscuro',w,0,1.13,0,.015);
  return{g,w,pl,pon(an){b.rotation.z=an;pl.forEach((q,i)=>{const s=i?1:-1;q.position.set(s*B*Math.cos(an),Y+s*B*Math.sin(an),0)});return Y-B*Math.sin(an)+.32},yp:an=>Y+B*Math.sin(an)+.32,B}};
const hazSuelo=(p,i,w)=>{const g=grupo(p,0,FY);pieza(new T.BoxGeometry(w,.3,2),i?'regolito':'hierba',g,0,-.15,-.1,0).castShadow=false;pieza(new T.BoxGeometry(w,.42,.04),i?'crater':'madera',g,0,-.21,.92,0).castShadow=false;if(i)[[-.36,.6,.2,.3],[.4,-.55,.26,.25],[.12,.62,.13,.4],[-.12,-.7,.16,.3]].forEach(([x,z,a,b])=>{const c=pieza(new T.CircleGeometry(1,32),'crater',g,x*w,.006,z*.9,0);c.rotation.x=-Math.PI/2;c.scale.set(a*1.4,b*.9,1);c.castShadow=false});return g};
/* sitio de cada mundo: en vertical, la balanza va una encima de otra y lo demás en dos columnas */
const sitio=(v,n,i)=>!v?[i?4:-4,0]:n<2?[0,i?-5.15:0]:[i?1.62:-1.62,0];
const escala=(x,y)=>{for(let k=0;k<=50;k+=2){const d=k%10===0,h=P(0,y-L0-k*EN)[1];recta([P(x-(d?.62:.5),0)[0],h],[P(x-.3,0)[0],h],gr?'#333':TIN,d?2.2:1);if(d)texto([[''+k,TIN]],P(x-.68,0)[0],h,{al:'right',fondo:false,z:Math.min(f*.85,esU*EN*9.5)})}texto('N',P(x-.62,0)[0],P(0,y-L0+.32)[1],{fondo:false,z:f*.8})};
const peso=(x,y,i,yb,v)=>{const p=P(x+XM,y+yb+.66,.5),q=P(x+XM,y+yb+.66-PN[i]/FN,.5);flecha(p,q,CF);/* en vertical, la etiqueta no puede salirse de su mitad */v?texto([['P = '+PN[i]+' N',CF]],i?p[0]:P(x+XM-.72,0)[0],i?P(0,y+yb-.3)[1]:p[1]+f*.5,{al:i?'center':'right',z:f*1.1}):texto([['P = '+PN[i]+' N',CF]],P(x+XM+.72,0)[0],p[1]+(i?0:f*.5),{al:'left',z:f*1.1})};
export default {nombre:'Mochila',titulo:'La mochila en la Luna',letra:.26,contorno:.026,alt:'La misma mochila en la Tierra y en la Luna: la balanza da 5 kilogramos en los dos sitios; el dinamómetro marca 49 newtons y 8 newtons',oblicua:[0,.24,0],
  pasos:[
   {txt:'La misma mochila, en la Tierra y en la Luna. ¿Qué cambia en la Luna: la masa, el peso o los dos?',a:0,b:0,d:0},
   {txt:'La balanza compara la mochila con 5 pesas de 1 kg. Queda equilibrada en los dos sitios: la masa es la misma.',a:0,b:1,d:4},
   {txt:'El dinamómetro mide el peso. En la Luna se alarga menos: marca 8 N en vez de 49 N.',a:0,b:1,d:4.5},
   {txt:'La masa no cambia de un sitio a otro. El peso sí, porque depende de g.',esq:1}],
  crea(S){return{m:[0,1].map(i=>{const g=grupo(S),su=hazSuelo(g,i,7.96),d=hazDina(g),b=hazBalanza(g),mo=hazMochila(g),so=sombra(g,0,.75,.45,FY+.006),br=grupo(g,XM);pieza(caj(1.1,.12,.8,.05),'rojo',br,0,-.06,0);const v=pieza(cil(.06,1,.02),'metal',g,XM,0,0,.015),va=pieza(cil(.05,1,.02),'metal',g,0,0,0,.015),pi=pieza(cil(.13,.14,.03),'rojo',g,0,0,0,.015);return{g,su,d,b,mo,so,br,v,va,pi}})}},
  marco(v,q,s){if(q)return v?[-3.2,3.2,-7.7,1]:[-6,6,-6.85,.95];if(!v)return[-7.9,7.9,-7.15,.95];return s.n<2?[-2.75,2.75,-11.75,-.95]:[-3.2,3.2,-7.6,1.1]},
  mueve(o,s){const v=alto(),bal=s.n===1,din=s.n===2,p=s.t;o.m.forEach((m,i)=>{const[x,y]=sitio(v,s.n,i);m.g.position.set(x,y,0);m.su.scale.x=v?(din?.385:.69):1;m.d.g.visible=m.br.visible=m.v.visible=din;m.b.g.visible=bal;m.va.visible=m.pi.visible=false;m.so.visible=s.n===0;m.mo.position.set(0,FY,0);
      if(bal){/* bajan las pesas (0-0,45), la cruz se iguala (0,45-0,8) y se retira la varilla */
        const A=.235,an=A*(1-suave((p-.45)/.35)),yp=m.b.yp(an),top=v?-1.05:1.6,cae=p<.45?mez(top-1.2-yp,0,suave(p/.45)):0,yw=yp+cae;m.mo.position.set(-m.b.B*Math.cos(an),m.b.pon(an),0);m.b.w.position.set(m.b.B*Math.cos(an),yw,0);
        const yv=p<.8?yw+1.2:mez(yw+1.2,top+.3,suave((p-.8)/.2)),l=top-yv;m.pi.visible=m.va.visible=l>.05;m.pi.position.set(m.b.B*Math.cos(an),yv+.05,0);m.va.position.set(m.b.B*Math.cos(an),yv+l/2,0);m.va.scale.y=Math.max(.01,l)}
      if(din){/* las dos bandejas bajan a la vez; cada mochila se queda colgada cuando el muelle equilibra su peso */
        const y0=-(L0+.19+HM-.05),yf=FY+.13,baja=(y0-yf)*lim(p),x=Math.min(PN[i]*EN,baja),yb=m.d.pon(x);m.mo.position.set(XM,yb,0);const yt=y0-baja;m.br.position.y=yt;const h=Math.max(.02,yt-.12-FY);m.v.scale.y=h;m.v.position.y=FY+h/2;m.v.visible=h>.03}})},
  esquema(S,v){[0,1].forEach(i=>{const g=grupo(S,v?(i?1.62:-1.62):i?3:-3),d=hazDina(g),mo=hazMochila(g);mo.position.set(XM,d.pon(PN[i]*EN),0)})},
  atras(s){/* cielo de cada mundo: la Luna vista desde la Tierra y al revés */
    const v=alto(),ap=v&&s.n<2,X=ap?0:P(0,0)[0],Y=ap?P(0,-6.1)[1]:0;const mitad=(i,fn)=>{g2.save();g2.beginPath();ap?g2.rect(0,i?Y:0,W,i?H:Y):g2.rect(i?X:0,0,i?W:X,H);g2.clip();fn();g2.restore()};
    const est=(n,k,c)=>{g2.fillStyle=c;for(let j=0;j<n;j++){const a=(j*.754877+k)%1,b=(j*.569841+k)%1;g2.beginPath();g2.arc(a*W,b*H,1+(j%3)*.6,0,7);g2.fill()}};
    const suelo=i=>P(0,sitio(v,s.n,i)[1]+FY,-1.1)[1];
    mitad(0,()=>{est(40,.2,'#b9a6dd');const h=suelo(0);for(const[al,c,k]of[[.55,'#3f2f7a',1],[.3,'#3a4a80',4]]){g2.fillStyle=c;g2.beginPath();g2.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g2.lineTo(x,h-(al+.35*Math.sin(x/esU*.8+k)*al+.2*Math.sin(x/esU*1.7+k))*esU);g2.lineTo(W+20,H);g2.fill()}});
    mitad(1,()=>{g2.fillStyle='#120b28';g2.fillRect(0,0,W,H);est(110,.45,'#cfc8e6');const h=suelo(1);g2.fillStyle='#4b4a66';g2.beginPath();g2.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g2.lineTo(x,h-(.22+.12*Math.sin(x/esU*.9))*esU);g2.lineTo(W+20,H);g2.fill()});
    const astro=(x,y,r,i)=>{g2.save();g2.beginPath();g2.arc(x,y,r,0,7);g2.fillStyle=i?'#3f86d6':'#cfd3e2';g2.fill();g2.clip();g2.fillStyle=i?'#5fae6e':'#aab0c6';for(const[a,b,c,d]of i?[[-.4,-.3,.45,.3],[.35,.3,.4,.42],[-.35,.6,.25,.2]]:[[-.3,-.3,.24,.22],[.35,.1,.3,.28],[-.2,.5,.18,.16]]){g2.beginPath();g2.ellipse(x+a*r,y+b*r,c*r,d*r,.4,0,7);g2.fill()}g2.restore()};
    if(v)[0,1].forEach(i=>{const[x,y]=sitio(v,s.n,i);ap&&astro(P(x+2.15,0)[0],P(0,y-1.65)[1],(i?.36:.26)*esU,i)});else{astro(P(-7,0)[0],P(0,-1)[1],.4*esU,0);astro(P(7,0)[0],P(0,-1.1)[1],.6*esU,1)}
    g2.strokeStyle='#fff';g2.lineWidth=3;g2.beginPath();if(ap){g2.moveTo(0,Y);g2.lineTo(W,Y)}else{g2.moveTo(X,0);g2.lineTo(X,H)}g2.stroke()},
  capa(s){const v=alto(),din=s.n===2,fin=s.u===1;[0,1].forEach(i=>{const[x,y]=sitio(v,s.n,i),m=s.o.m[i],ca=(k,t,z)=>texto(t,P(x,0)[0],P(0,y+FY-.42,.92)[1]+f*(1+k*1.5),{z:f*(z||1)});
      if(v&&!din)texto(DONDE[i],P(x-2.6,0)[0],P(0,y-1.4)[1],{al:'left',z:f*1.15});else if(din)texto(DONDE[i],P(x,0)[0],P(0,y+.68)[1],{z:f*1.15});else texto(DONDE[i],P(x,0)[0],P(0,y+.1)[1],{z:f*1.25});
      if(s.n===1){const w=m.b.w.position;for(let k=0;k<5;k++)texto([['1 kg','#fff']],P(x+w.x,0)[0],P(0,y+w.y+.09+k*.215,.44)[1],{fondo:false,z:Math.min(f*.7,esU*.17)});if(fin)v?texto('masa = 5 kg',P(x,0)[0],P(0,y+FY-.21,.92)[1],{z:f*1.05}):ca(0,'masa = 5 kg',1.1)}
      if(din){escala(x,y);if(fin){const e=-(L0+PN[i]*EN);recta(P(x-.62,y+e),P(x+XM,y+e),CF,3);peso(x,y,i,m.mo.position.y,v);ca(0,'masa = 5 kg');if(v){ca(1,'g = '+G[i]+' m/s²');ca(2,[['P = 5 · '+G[i]+' = '+PN[i]+' N',CF]])}else{ca(1,[['P = m · g = 5 · '+G[i]+' = '+PN[i]+' N',CF]]);texto('g = '+G[i]+' m/s²',P(x-1.75,0)[0],P(0,y-3.9)[1],{al:'right'})}}}})},
  capaEsq(v){[0,1].forEach(i=>{const x=v?(i?1.62:-1.62):i?3:-3,yb=-(L0+PN[i]*EN+.19+HM-.05);escala(x,0);recta(P(x-.62,-(L0+PN[i]*EN)),P(x+XM,-(L0+PN[i]*EN)),'#111',3);peso(x,0,i,yb,v);const c=(k,t,z)=>texto(t,P(x,0)[0],P(0,-5.8)[1]+k*f*1.45,{z:f*(z||1)});texto(DONDE[i],P(x,0)[0],P(0,.68)[1],{z:f*1.2});
      c(0,'masa = 5 kg',1.1);c(1,'g = '+G[i]+' m/s²');c(2,[['P = '+(v?'':'m · g = ')+'5 · '+G[i]+' = '+PN[i]+' N',CF]],1.1)})}};
