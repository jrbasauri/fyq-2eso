/* Barras de energía y robot de pie, comunes a las escenas y a los juegos de la UD5.
   La altura total de una barra es siempre la misma: la energía cambia de forma o de cuerpo, pero no de cantidad. */
import {T,TIN,pieza,grupo,caj,cil,esf,P,texto,g2,gr,W} from './arena.js';
export const ORO='#8a6a00';
/* relleno, tinta del número y relleno en el papel. El orden es fijo en toda la unidad */
const EST={potencial:[ORO,'#fff','#6a6a6a'],'cinética':['#fff',ORO,'#fff'],'térmica':['#d9c98a','#14213d','#cfcfcf'],'química':['#e5e7eb','#14213d','#ececec'],radiante:['#fff','#14213d','#fff']};
const ORDEN=Object.keys(EST),r1=(n,d)=>String(+n.toFixed(d)).replace('.',',');
const linea=(x,y,X,Y,c,w,r)=>{g2.save();g2.strokeStyle=c;g2.lineWidth=w;g2.setLineDash(r||[]);g2.beginPath();g2.moveTo(x,y);g2.lineTo(X,Y);g2.stroke();g2.restore()};
const caja=(x,y,w,h,k,raya)=>{const e=EST[k];g2.save();g2.fillStyle=gr?e[2]:e[0];g2.fillRect(x,y,w,h);if(raya&&h>2){g2.beginPath();g2.rect(x,y,w,h);g2.clip();for(let i=-h;i<w;i+=9)linea(x+i,y+h,x+i+h,y,gr?'#777':ORO,1.6)}g2.restore();g2.save();g2.strokeStyle=gr?'#222':ORO;g2.lineWidth=2;g2.strokeRect(x,y,w,h);g2.restore()};
const ancho=(t,z)=>{g2.font=`700 ${z}px Calibri,Carlito,sans-serif`;return g2.measureText(t).width};
/* px de un rectángulo de la escena [x0,x1,y0,y1] */
export const zona=(a,b,c,d)=>{const p=P(a,d),q=P(b,c);return[p[0],p[1],q[0]-p[0],q[1]-p[1]]};
/* o={r:[x,y,ancho,alto] en px, dos: reserva dos líneas de rótulo; casos:[{n:'rótulo' o ['dos','líneas'],p:[[forma,valor,de quién?]],num:¿con números?}], n: sitios, total, u, tope: valor que llena la altura, d: decimales, tit} */
export const barras=o=>{const[x,y,w,h]=o.r,N=o.n||o.casos.length,usa=ORDEN.filter(k=>o.formas?o.formas.includes(k):o.casos.some(c=>c.p.some(q=>q[0]===k))),leg=!o.sinLeyenda;
  let z=Math.max(12.5,Math.min(30,w/(N*4.9),h*.062));const dob=o.dos||o.casos.some(c=>Array.isArray(c.n)),m=z*.7;
  if(!gr){g2.save();g2.fillStyle='#fff';g2.beginPath();g2.roundRect(x,y,w,h,Math.min(14,z));g2.fill();g2.restore()}
  /* leyenda en una o dos filas */
  const wl=k=>ancho(k,z*.95)+z*2.1;let filas=[[]],s=0;if(leg)for(const k of usa){if(s+wl(k)>w-2*m&&filas.at(-1).length){filas.push([]);s=0}filas.at(-1).push(k);s+=wl(k)}
  const hl=leg?filas.length*z*1.45:0,top=y+z*(o.tit?3.3:2.1),base=y+h-m-hl-z*(dob?2.5:1.4),H=base-top,e=H/(o.tope||o.total),paso=(w-2*m)/N,bw=Math.min(paso*(o.ancha||.52),z*(o.ancha?9:4.6)),off=o.ancha?0:-z*.45;
  /* la unidad va en todos los números o en ninguno; si no cabe, queda en el total */
  const uni=o.casos.every(c=>c.num===false||c.p.every(q=>q[1]*e<z*1.3||ancho(r1(q[1],o.d??2)+'\u00a0'+o.u,z)<=bw-5))&&paso>z*4.2?'\u00a0'+o.u:'';
  if(o.tit)texto(o.tit,x+w/2,y+z*1.05,{fondo:false,z:z*1.05});
  const yt=base-o.total*e;linea(x+m,base,x+w-m,base,gr?'#222':TIN,2);
  o.casos.forEach((c,i)=>{const cx=x+m+paso*(i+.5)+off,x0=cx-bw/2;let a=base;const lado=[];
    const P0=o.libre?c.p:[...c.p].sort((p,q)=>ORDEN.indexOf(p[0])-ORDEN.indexOf(q[0]));
    P0.forEach(([k,v,de])=>{if(v*e<.6)return;const hh=v*e;a-=hh;caja(x0,a,bw,hh,k,k==='radiante');
      if(de){const L=[k,de],zz=Math.max(Math.min(12,bw/5.6),Math.min(z,bw/6.2));if(hh>zz*2.4){L.forEach((t,j)=>texto([[t,EST[k][1]==='#fff'&&!gr?'#fff':gr&&k==='potencial'?'#fff':EST[k][1]]],cx,a+hh/2+(j-.5)*zz*1.1,{fondo:k==='radiante',z:zz}))}else if(hh>zz*1.15)texto([[k,EST[k][1]]],cx,a+hh/2,{fondo:k==='radiante',z:zz*.95})}
      else if(c.num!==false){const t=r1(v,o.d??2)+uni;if(hh>z*1.3){if(k==='potencial'){g2.save();g2.font=`700 ${z}px Calibri,Carlito,sans-serif`;g2.fillStyle='#fff';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(t,cx,a+hh/2+z*.05);g2.restore()}else texto([[t,EST[k][1]]],cx,a+hh/2,{fondo:false,z})}
        else{lado.push([a+hh/2,t])}}});
    /* números de los tramos estrechos: al lado, de arriba abajo y sin tocarse */
    let u=yt-z*.35;for(const[q,t]of lado.reverse()){u=Math.max(q,u+z*1.1);texto([[t,TIN]],x0+bw+z*.25,u,{al:'left',fondo:false,z:z*.95})}
    (Array.isArray(c.n)?c.n:[c.n]).forEach((t,j)=>texto(t,cx,base+z*(.85+j*1.05),{fondo:false,z:z*.95}))});
  linea(x+m,yt,x+w-m,yt,gr?'#222':'#475569',2,[7,5]);texto(o.rot||('total: '+r1(o.total,o.d??2)+'\u00a0'+o.u),x+m,yt-z*.75,{al:'left',fondo:false,z});
  filas.forEach((f,j)=>{let X=x+(w-f.reduce((q,k)=>q+wl(k),0)+z*.6)/2;const Y=y+h-m-hl+z*(j*1.45+.75);if(leg)f.forEach(k=>{caja(X,Y-z*.45,z*.9,z*.9,k,k==='radiante');texto(k,X+z*1.2,Y,{al:'left',fondo:false,z:z*.95});X+=wl(k)})})};
/* Robot de pie, mirando a la derecha. Origen en los pies. La punta de la nariz queda en (NARIZ[0],NARIZ[1])·escala */
export const NARIZ=[.33,.98];
export const hazPie=(S,x,k=1)=>{const g=grupo(S,x);g.scale.setScalar(k);for(const z of[-.13,.13]){pieza(cil(.055,.3,.02),'oscuro',g,0,.2,z,.014);pieza(caj(.27,.1,.17,.045),'rojo',g,.04,.05,z,.014)}
  pieza(caj(.36,.4,.36,.1),'rojo',g,0,.52,0,.017);pieza(caj(.2,.13,.05,.02),'cinta',g,.02,.54,.17,.008);const c=grupo(g,0,.74);pieza(caj(.46,.42,.42,.12),'claro',c,0,.23,0,.017);pieza(caj(.32,.24,.06,.028),'oscuro',c,.07,.25,.2,.008);for(const q of[.01,.15])pieza(caj(.055,.11,.03,.014),'ojo',c,q,.26,.235,0);
  const n=pieza(cil(.04,.12,.02),'pesa',c,.27,.24,0,.012);n.rotation.z=Math.PI/2;pieza(cil(.017,.12,.005),'oscuro',c,-.04,.49,0,.01);pieza(esf(.05),'rojo',c,-.04,.57,0,.012);
  const br=[-.23,.23].map(z=>{const b=grupo(g,.02,.64,z);pieza(caj(.32,.085,.085,.04),'claro',b,.14,0,0,.013);pieza(caj(.11,.13,.13,.05),'oscuro',b,.33,0,0,.013);return b});return{g,c,br}};
export {EST};
