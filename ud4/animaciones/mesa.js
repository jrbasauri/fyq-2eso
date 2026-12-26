import {T,lim,mez,suave,TIN,CF,LINEA,pieza,grupo,caj,cil,muelle,sombra,P,recta,flecha,texto,g2,f,gr,esU,W,H,GR} from './arena.js';
/* ========== ¿La mesa hace fuerza? ==========
   El mismo libro de 8 N sobre un muelle, una regla y una mesa. En reposo, cada apoyo empuja con 8 N. */
const Y0=1.45,BAJA=[.62,.36,0],NOM=['Muelle','Regla','Mesa'],QUE=['se aplasta mucho','se comba','parece igual'],HL=.34,FN=8,SEP=4.95,RH=3.55,VANO=1.72; /* FN: newtons por unidad de flecha; RH: fila en vertical */
const alto=()=>W<H*1.05,sitio=(v,i)=>v?[0,-i*RH]:[(i-1)*SEP,0];
/* flecha de una regla apoyada en los extremos y cargada en el centro; pasado el apoyo, sigue recta */
const curva=(x,h)=>{const k=Math.abs(x)/VANO;return-h*(k<1?1-1.5*k*k+.5*k**3:-1.5*(k-1))};
const hazLibro=p=>{const g=grupo(p);pieza(caj(1.5,.08,1,.03),'pesa',g,0,.04,0,.022);pieza(caj(1.42,.2,.92,.02),'claro',g,.02,.17,-.01,.015);pieza(caj(1.5,.08,1,.03),'pesa',g,0,.3,0,.022);pieza(caj(.1,.34,1,.045),'pesa',g,-.72,.17,0,.022);return g};
const hazApoyo=(p,i)=>{if(i===0){pieza(cil(.85,.14,.04),'oscuro',p,0,.07,0);const m=muelle(p,0,.14,5,.62,.075,1.17),t=grupo(p);pieza(cil(.85,.14,.04),'metal',t,0,.07,0);return h=>{const L=Y0-h-.28;m.geometry.userData.largo(L);t.position.y=.14+L}}
  if(i===1){for(const s of[-1,1])pieza(caj(.42,Y0-.1,.9,.04),'oscuro',p,s*(VANO+.2),(Y0-.1)/2,0);const b=GR*.8,gs=[[4.3,.1,.62,0,0],[4.3+2*b,.1+2*b,.62+2*b,0,0],[4.3,.02,.02,.05,.31]].map(([w,h,d,y,z])=>{const g=new T.BoxGeometry(w,h,d,48,1,1);g.translate(0,Y0-.05+y,z);g.userData.b=g.attributes.position.array.slice();return g});
    pieza(gs[0],'caja',p,0,0,0,0);p.add(new T.Mesh(gs[1],new T.MeshBasicMaterial({color:LINEA,side:T.BackSide})),new T.Mesh(gs[2],new T.MeshBasicMaterial({color:LINEA})));
    return h=>gs.forEach(g=>{const q=g.attributes.position,b=g.userData.b;for(let k=0;k<q.count;k++)q.setY(k,b[3*k+1]+curva(b[3*k],h));q.needsUpdate=true;g.computeVertexNormals()})}
  pieza(caj(3.3,.2,1.3,.04),'madera',p,0,Y0-.1,0);for(const x of[-1.45,1.45])for(const z of[-.48,.48])pieza(caj(.18,Y0-.2,.18,.04),'madera',p,x,(Y0-.2)/2,z);return()=>{}};
const base=(p,w)=>pieza(caj(w,.24,1.9,.04),'canto',p,0,-.12,0).castShadow=false;
const yLibro=(i,h)=>i===1?Y0+curva(.7,h):Y0-h;
const antes=(x,y,i)=>{const p=P(x-(i===0?1:2.1),y+Y0,.5),q=P(x+(i===0?1:2.1),y+Y0,.5);recta(p,q,gr?'#111':'#fff',2.5,[8,6])};
const flechas=(x,y,i,h)=>{const b=yLibro(i,h),d=.2,L=8/FN;flecha(P(x-d,y+b,.5),P(x-d,y+b+L,.5),CF);flecha(P(x+d,y+b+HL/2,.5),P(x+d,y+b+HL/2-L,.5),CF);const a=P(x-d,y+b+L,.5),c=P(x+d,y+b+HL/2-L,.5);texto([['F = 8 N',CF]],a[0]-f*.5,a[1]+f*.35,{al:'right'});texto([['P = 8 N',CF]],c[0]+f*.5,c[1]-f*.35,{al:'left'})};
/* lupa: la tabla de la mesa, con la deformación muy aumentada */
const lupa=(x,y,k,une)=>{if(k<=0)return;const R=1.2*k*esU,c=P(x,y+3.85,.5),t=P(x,y+Y0-.1,.65),r=.42*esU;g2.save();g2.strokeStyle='#fff';g2.lineWidth=2.5;if(une&&k>.6){g2.beginPath();g2.arc(...t,r,0,7);g2.moveTo(t[0]-r,t[1]);g2.lineTo(c[0]-R,c[1]);g2.moveTo(t[0]+r,t[1]);g2.lineTo(c[0]+R,c[1]);g2.stroke()}
  g2.beginPath();g2.arc(...c,R,0,7);g2.fillStyle='#efe8fb';g2.fill();g2.save();g2.clip();const X=u=>c[0]+u*R,Y=u=>c[1]-u*R,s=u=>-.36*(1-1.5*(u/1.25)**2+.5*Math.abs(u/1.25)**3),N=40,li=(a,b)=>{for(let j=0;j<=N;j++){const u=(b?1:-1)*(1.15-2.3*j/N);g2.lineTo(X(u),Y(s(u)+a))}};
  const banda=(a,b,co)=>{g2.beginPath();li(a,0);li(b,1);g2.closePath();g2.fillStyle=co;g2.fill();g2.strokeStyle=LINEA;g2.lineWidth=f*.13;g2.lineJoin='round';g2.stroke()};banda(.2,0,'#f0a04e');banda(0,-.24,'#c06c26');
  const w=.5,yb=s(w)+.06,caja=(x0,y0,x1,y1,co)=>{g2.beginPath();g2.rect(X(x0),Y(y1),(x1-x0)*R,(y1-y0)*R);g2.fillStyle=co;g2.fill();g2.stroke()};caja(-w,yb,w,yb+.32,'#1fa2ff');caja(-w+.12,yb+.07,w+.01,yb+.25,'#fff');
  g2.setLineDash([8,6]);g2.lineWidth=2.5;g2.strokeStyle=TIN;g2.beginPath();g2.moveTo(X(-1),Y(.06));g2.lineTo(X(-w-.04),Y(.06));g2.moveTo(X(w+.04),Y(.06));g2.lineTo(X(1),Y(.06));g2.stroke();g2.setLineDash([]);g2.restore();
  g2.strokeStyle=LINEA;g2.lineWidth=f*.5;g2.beginPath();g2.arc(...c,R,0,7);g2.stroke();g2.strokeStyle='#ccd6e2';g2.lineWidth=f*.26;g2.stroke();g2.restore();return[c,R]};
export default {nombre:'Mesa',titulo:'¿La mesa hace fuerza?',letra:.25,contorno:.028,alt:'El mismo libro sobre un muelle, una regla y una mesa: los tres se deforman y lo empujan hacia arriba con 8 newtons',oblicua:[0,.26,.5],
  pasos:[
   {txt:'Vamos a dejar el mismo libro, de 8 N, sobre un muelle, una regla y una mesa. ¿Cuáles lo empujarán hacia arriba?',a:0,b:0,d:0},
   {txt:'El muelle se aplasta mucho y la regla se comba. La mesa parece igual que antes.',a:0,b:1,d:4},
   {txt:'La mesa también se comba, pero tan poco que no se ve. En la lupa está muy aumentado.',a:0,b:1,d:1.6},
   {txt:'Los tres se deforman y empujan el libro hacia arriba con 8 N, lo mismo que pesa. Por eso el libro se queda quieto.',a:1,b:1,d:0},
   {txt:'Lo que sostiene un objeto se deforma, aunque no se note, y lo empuja hacia arriba. Peso y empuje se compensan: 8 N y 8 N.',esq:1}],
  crea(S){return{a:[0,1,2].map(i=>{const g=grupo(S);base(g,4.6);sombra(g,.05,i?1.6:.95,.7);return{g,ap:hazApoyo(g,i),l:hazLibro(g),z:pieza(caj(.5,.14,.5,.05),'rojo',g,0,0,0),v:pieza(cil(.06,1,.02),'metal',g,0,0,0,.015)}})}},
  marco(v,q,s){if(q)return v?[-2.5,2.5,-2*RH-1.05,3.1]:[-7.6,7.6,-1.75,3.35];if(!v)return[-7.6,7.6,-1.35,5.3];const a=[-2.45,2.45,-2*RH-1,3.05],b=[-2.45,2.45,-2*RH-1,-2*RH+5.9],k=s.n===2?suave(s.u*2.2):0;return a.map((x,j)=>mez(x,b[j],k))},
  mueve(o,s){const v=alto(),p=s.n===0?0:s.n===1?s.t:1,top=v?2.62:6;o.a.forEach((a,i)=>{const[x,y]=sitio(v,i);a.g.position.set(x,y,0);const arr=v?.6:1.35,cae=(arr+BAJA[0])*lim(p/.72),fin=yLibro(i,BAJA[i]);
      /* los tres libros bajan a la vez; cada uno se queda donde su apoyo lo equilibra */
      const yb=Math.max(fin,Y0+arr-cae),h=i===1?lim((Y0-yb)/(Y0-fin))*BAJA[1]:Math.max(0,Y0-yb);a.ap(h);a.l.position.y=yb;
      const yz=p<.76?yb+HL+.07:mez(yb+HL+.07,top+.2,suave((p-.76)/.24)),l=top-yz-.07;a.z.visible=a.v.visible=l>.02;a.z.position.y=yz;a.v.position.y=yz+.07+l/2;a.v.scale.y=Math.max(.01,l)})},
  esquema(S,v){[0,1,2].forEach(i=>{const g=grupo(S,...sitio(v,i));base(g,4.6);hazApoyo(g,i)(BAJA[i]);hazLibro(g).position.y=yLibro(i,BAJA[i])})},
  atras(){},
  rotulos(v,i,q){const[x,y]=sitio(v,i),b=P(x,y-.24,.95);texto(q?[[NOM[i]+': '+q,TIN]]:NOM[i],b[0],b[1]+f*.95)},
  capa(s){const v=alto(),fin=s.n>1||s.n===1&&s.u===1;[0,1,2].forEach(i=>{const[x,y]=sitio(v,i);if(s.n===1&&s.t>.3||s.n===2&&i<2){antes(x,y,i);if(i<2)texto('antes',P(x-(i?v?1.55:2.18:1.05),0)[0],P(0,y+Y0,.5)[1]+(i&&v?f*1.2:0),{al:'right',z:f*.8})}
      this.rotulos(v,i,s.n===3&&i===2?'se comba, sin que se note':fin?QUE[i]:'');if(s.n===3)flechas(x,y,i,BAJA[i])});
    if(s.n===2||s.n===3&&!v){const[x,y]=sitio(v,2),k=s.n===3?1:v?suave(s.u*2-1):suave(s.u*1.5),L=(v&&k>0&&(g2.fillStyle=`rgba(43,24,86,${.9*k})`,g2.fillRect(0,0,W,P(0,y+2.35)[1])),lupa(x,y,k,s.n===2));if(L&&k===1){const[c,R]=L;if(v)texto('deformación muy aumentada',c[0],c[1]-R-f*1.2);else{texto('la mesa, con lupa:',c[0]-R-f*.7,c[1]-f*.8,{al:'right'});texto('deformación muy aumentada',c[0]-R-f*.7,c[1]+f*.8,{al:'right'})}}}},
  capaEsq(v){[0,1,2].forEach(i=>{const[x,y]=sitio(v,i);antes(x,y,i);this.rotulos(v,i,['se aplasta mucho','se comba','se comba, sin que se note'][i]);flechas(x,y,i,BAJA[i])})}};
