/* UD4 · figuras.js · Figuras comunes: UDH.F4[nombre](d) devuelve HTML con un SVG. Se carga tras unidad.js.
   Solo line, rect, circle, text y g (el simulacro del motor borra toda etiqueta que empiece por <p).
   La figura muestra datos, nunca la respuesta, salvo con ver:1 o res:1.
   Fuerzas: naranja, desde el cuerpo que las recibe, a escala (la mayor mide 150 px). Longitudes: azul. Velocidad: morado discontinuo. */
(function(){
'use strict';
const H=UDH.H,K=APP.colores,FZ=K.fuerza,DI=K.distancia,VE=K.velocidad,INK='currentColor',FS=19,MAX=150,G=9.8;
const F4=UDH.F4={};

/* ---------- utilidades ---------- */
/* número con coma decimal y punto de millares */
const num=x=>{const p=String(Math.round(Math.abs(x)*100)/100).split('.');return(x<0?'−':'')+p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(p[1]?','+p[1]:'')};
const un=(x,u)=>num(x)+'\u00a0'+u,N=x=>un(x,'N'),CM=x=>un(x,'cm');
const has=x=>x!==undefined&&x!==null;
const r1=x=>Math.round(x*10)/10;
const attr=o=>{let s='';for(const k in o)if(has(o[k]))s+=' '+k+'="'+(typeof o[k]==='number'?r1(o[k]):o[k])+'"';return s};
const ln=(x1,y1,x2,y2,c,w,e)=>'<line'+attr(Object.assign({x1,y1,x2,y2,stroke:c||INK,'stroke-width':w||2},e))+'/>';
const rc=(x,y,width,height,e)=>'<rect'+attr(Object.assign({x,y,width,height,rx:4,stroke:INK,'stroke-width':2.5,style:'fill:var(--surface,#eaf2fb)'},e))+'/>';
const ci=(cx,cy,r,e)=>'<circle'+attr(Object.assign({cx,cy,r},e))+'/>';
const tx=(x,y,t,o)=>{o=o||{};return'<text'+attr({x,y,'font-size':o.s||FS,'text-anchor':o.a||'middle',fill:o.c||INK,'font-weight':o.b===0?null:700,opacity:o.op,class:o.k})+'>'+t+'</text>'};
/* flecha: trazo de (x1,y1) a (x2,y2) con la punta hecha con dos líneas */
const flecha=(x1,y1,x2,y2,c,w,e)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx),h=Math.min(L,6+w*1.3),
  p=s=>ln(x2,y2,x2-h*Math.cos(a+s),y2-h*Math.sin(a+s),c,w,{'stroke-linecap':'round'});
  return ln(x1,y1,x2,y2,c,w,e)+p(.55)+p(-.55)};
/* escala: la mayor mide 150 px; una fuerza muy pequeña frente a otra conserva 7 px para que se vea */
const escala=L=>{const m=Math.max.apply(null,L.map(Math.abs).concat(1e-9));return v=>v?Math.max(7,Math.abs(v)/m*MAX):0};
const vel=(x1,y1,x2,y2)=>flecha(x1,y1,x2,y2,VE,3,{'stroke-dasharray':'7 5'});
/* cota horizontal o vertical con topes */
const cotaH=(xa,xb,y,t,W)=>{const m=Math.max(t.length*5.2,14);return ln(xa,y,xb,y,DI,2.5)+ln(xa,y-7,xa,y+7,DI,2.5)+ln(xb,y-7,xb,y+7,DI,2.5)+tx(Math.min(W-m-2,Math.max(m+2,(xa+xb)/2)),y-12,t,{c:DI})};
const cotaV=(ya,yb,x,t,izq)=>ln(x,ya,x,yb,DI,2.5)+ln(x-7,ya,x+7,ya,DI,2.5)+ln(x-7,yb,x+7,yb,DI,2.5)+tx(x+(izq?-10:10),(ya+yb)/2+6,t,{c:DI,a:izq?'end':'start'});
const techo=(x1,x2,y)=>{let s=ln(x1,y,x2,y,INK,3);for(let x=x1+4;x<x2-6;x+=14)s+=ln(x,y,x+9,y-9,INK,1.5);return s};
const svg=(w,h,inner,lab,mh)=>H.svgF(w,Math.round(h),inner,lab,mh);

/* ---------- caja sobre el suelo: F:[+derecha, −izquierda], m, mov (1 derecha, −1 izquierda), n:[nombres], res, vel, op:[opacidad de cada fuerza] ---------- */
F4.caja=d=>{const F=d.F||[],W=440,cx=220,tres=[1,-1].some(g=>F.filter(v=>v*g>0).length>2),T=(d.mov?46:24)+(tres?16:0),suma=Math.round(F.reduce((a,b)=>a+b,0)*100)/100,
  L=escala(F.concat(suma)),POS={1:[36],2:[22,54],3:[-2,30,62]};
  let s=ln(20,T+65,W-20,T+65,INK,2.5)+rc(cx-45,T,90,64);
  if(has(d.m))s+=tx(cx,T+39,un(d.m,'kg'));
  [1,-1].forEach(sg=>{const idx=F.map((v,i)=>i).filter(i=>F[i]*sg>0),x0=cx+45*sg,ys=POS[idx.length]||idx.map((_,k)=>12+k*24);
    idx.forEach((i,k)=>{const y=T+ys[k],nom=d.n&&d.n[i];
      const f=flecha(x0,y,x0+sg*L(F[i]),y,FZ,6)+tx(x0+sg*8,y-12,(nom?nom+' = ':'')+N(Math.abs(F[i])),{c:FZ,a:sg>0?'start':'end',s:18});
      s+=d.op&&d.op[i]<1?'<g opacity="'+d.op[i]+'">'+f+'</g>':f})});
  if(d.mov){const sg=d.mov<0?-1:1,y=T-24;s+=vel(cx-32*sg,y,cx+32*sg,y)+tx(cx+40*sg,y+6,'v'+(d.vel?' = '+d.vel:''),{c:VE,a:sg>0?'start':'end'})}
  if(d.res){const y=T+96;
    if(suma){const sg=suma>0?1:-1;s+=flecha(cx,y,cx+sg*L(suma),y,FZ,10);s+=tx(cx,y+32,'resultante = '+N(Math.abs(suma)),{c:FZ})}
    else s+=tx(cx,y+14,'resultante = 0\u00a0N',{c:FZ})}
  return svg(W,T+(d.res?140:78),s,'Caja sobre el suelo'+(has(d.m)?' de '+d.m+' kg':'')+(F.length?'. Fuerzas: '+F.map(v=>N(Math.abs(v))+(v>0?' a la derecha':' a la izquierda')).join(', '):'')+(d.res?'. Resultante: '+N(Math.abs(suma)):''))};

/* ---------- una flecha sobre cuadrícula: F (con signo: + derecha o arriba), dir 'h'|'v', esc (N por cuadro), foco 1-4 (solo en color fuerte longitud, línea, punta u origen; lo demás, atenuado) ---------- */
F4.flecha=d=>{const F=d.F,A=Math.abs(F),V=d.dir==='v',sg=F<0?-1:1;let e=d.esc||Math.pow(10,Math.floor(Math.log10(A/3||1)));
  if(!d.esc)e=[1,2,5,10].map(k=>k*e).find(k=>A/k<=6);
  while(A/e>15)e*=2;
  const c=MAX/(A/e),W=440,ox=V?110:(sg>0?145:295),oy=V?(sg>0?200:50):80,gx0=20,gx1=V?200:420,gy0=V?20:20,gy1=V?230:140,
    fo=d.foco||0,op=k=>fo&&fo!==k?.2:null,sen=V?(sg>0?'hacia arriba':'hacia abajo'):(sg>0?'hacia la derecha':'hacia la izquierda');
  let s='';const g={'stroke-opacity':fo>1?.1:.22};
  for(let x=ox-Math.floor((ox-gx0)/c)*c;x<=gx1+.1;x+=c)s+=ln(x,gy0,x,gy1,INK,1,g);
  for(let y=oy-Math.floor((oy-gy0)/c)*c;y<=gy1+.1;y+=c)s+=ln(gx0,y,gx1,y,INK,1,g);
  const x2=V?ox:ox+sg*MAX,y2=V?oy-sg*MAX:oy;
  /* de menos a más importante, para que lo atenuado nunca tape lo resaltado */
  const ux=V?0:sg,uy=V?-sg:0,cap={'stroke-linecap':'round'},gr=(o,h)=>'<g'+attr({opacity:o})+'>'+h+'</g>',
    cue=ln(ox,oy,x2,y2,FZ,7),pun=[1,-1].map(k=>ln(x2,y2,x2-ux*13+uy*k*8,y2-uy*13+ux*k*8,FZ,fo===3?10:7,cap)).join('');
  if(fo===1){const bx=V?-22:0,by=V?0:22,k=A/e;s+=ln(ox+bx,oy+by,x2+bx,y2+by,INK,2.5);  /* regla con una marca por cuadro */
    for(let i=0;i<=k+.01;i++){const x=ox+ux*c*i+bx,y=oy+uy*c*i+by;s+=V?ln(x-6,y,x+6,y,INK,2.5):ln(x,y-6,x,y+6,INK,2.5)}}
  if(fo===2)s+=V?ln(ox,gy0,ox,gy1,FZ,3,{'stroke-dasharray':'8 7'}):ln(gx0,oy,gx1,oy,FZ,3,{'stroke-dasharray':'8 7'});
  const pt=gr(op(4),ci(ox,oy,fo===4?11:7,{fill:INK})),cu=gr(fo>2?.2:null,cue),pu=gr(op(3),pun);
  s+=fo===2||fo===1?pt+pu+cu:cu+pt+pu;
  const ve=k=>has(d.n)&&k>d.n?0:op(k);
  const val=N(A),dir='dirección: '+(V?'vertical':'horizontal'),sent='sentido: '+sen,pa='punto de aplicación';
  if(V){s+=tx(ox+16,(oy+y2)/2+6,val,{c:FZ,a:'start',op:ve(1),s:22})+tx(215,oy+6,pa,{a:'start',op:ve(4)})+tx(215,100,dir,{a:'start',op:ve(2)})+tx(215,140,sent,{a:'start',op:ve(3)})}
  else{s+=tx((ox+x2)/2,oy-14,val,{c:FZ,op:ve(1),s:22})+tx(ox,oy+36,pa,{op:ve(4)})+tx(120,170,dir,{op:ve(2),s:18})+tx(320,170,sent,{op:ve(3),s:18})}
  s+=tx(W/2,V?256:200,'cada cuadro: '+N(e),{b:0,s:17,op:op(1)});
  return svg(W,V?266:212,s,'Fuerza de '+val+', '+dir+', '+sent)};

/* ---------- muelle colgado: x (alargamiento, cm), F (N), L0 (cm), dos (añade el muelle sin carga), ver ----------
   Sin L0 se acota x con su valor. Con L0 se acotan L0 y la longitud con carga (datos) y x queda sin valor; con ver:1, «x = … cm». */
F4.muelle=d=>{const x=d.x,L0=d.L0,con=has(L0),top=24,s0=con?190/(L0+x):0,nat=con?Math.max(64,L0*s0):84,ext=con?Math.max(30,x*s0):Math.min(110,Math.max(34,x*12)),
  a=150,b=d.dos?290:150,yN=top+nat,yE=yN+ext,cx1=b+46,cx2=b+178,W=con?b+282:b+170;
  const zig=(cx,y0,y1)=>{const n=10,p=(y1-y0-16)/n;let s=ln(cx,y0,cx,y0+8),px=cx,py=y0+8;
    for(let i=1;i<=n;i++){const qx=i===n?cx:cx+(i%2?15:-15),qy=y0+8+(i-.5)*p+(i===n?p/2:0);s+=ln(px,py,qx,qy);px=qx;py=qy}return s+ln(cx,y1-8,cx,y1)};
  let s=techo(d.dos?a-36:b-36,b+36,top)+zig(b,top,yE)+rc(b-33,yE,66,40,{stroke:FZ})+tx(b,yE+26,N(d.F),{c:FZ,s:18});
  if(d.dos)s+=zig(a,top,yN)+ci(a,yN+5,5,{fill:'none',stroke:INK,'stroke-width':2})+tx(a,yN+32,'sin carga',{b:0,s:17});
  s+=ln(d.dos?a+10:b-44,yN,cx1+8,yN,INK,1.5,{'stroke-dasharray':'6 5'})+ln(b+33,yE,con?cx2+8:cx1+8,yE,INK,1.5,{'stroke-dasharray':'6 5'});
  s+=cotaV(yN,yE,cx1,con?(d.ver?'x = '+CM(x):'x'):'x = '+CM(x));
  if(con){s+=cotaV(top,yN,(d.dos?a:b)-42,'L₀ = '+CM(L0),1)+cotaV(top,yE,cx2,CM(L0+x))}
  return svg(W,yE+52,s,'Muelle colgado con una pesa de '+N(d.F)+(con?'. Sin carga mide '+CM(L0)+' y con carga '+CM(L0+x):'. Se alarga '+CM(x)))};

/* En las dos figuras siguientes: l acorta las flechas y hueco:1 guarda su sitio antes de dibujarlas. */
/* ---------- cuerpo sobre una mesa: m, P, ver ---------- */
F4.mesa=d=>{const W=360,cx=180,l=d.l||MAX,alto=d.ver||d.hueco,T=alto?Math.max(20,l-30):20,mid=T+28,P=has(d.P)?d.P:(has(d.m)?d.m*G:null),val=has(P)?' = '+N(P):'';
  let s=ln(50,T+57,310,T+57,INK,5)+ln(70,T+58,70,T+130)+ln(290,T+58,290,T+130)+ln(30,T+130,330,T+130,INK,2)+rc(cx-56,T,112,56);
  const t=has(d.m)?un(d.m,'kg'):(has(d.P)&&!d.ver?'P = '+N(d.P):'');if(t)s+=tx(d.ver?cx-34:cx,mid+7,t,{s:17});
  /* la fuerza de la mesa sale de donde se apoya el cuerpo; el peso, de su centro */
  if(d.ver)s+=flecha(cx-12,T+56,cx-12,T+56-l,FZ,6)+tx(cx-24,T+56-l+20,'F'+val,{c:FZ,a:'end',s:24})+
    flecha(cx+12,mid,cx+12,mid+l,FZ,6)+ci(cx+12,mid,5,{fill:INK})+tx(cx+24,mid+l-4,'P'+val,{c:FZ,a:'start',s:24});
  return svg(W,alto?Math.max(T+142,mid+l+18):T+142,s,'Cuerpo apoyado sobre una mesa'+(has(d.m)?', '+d.m+' kg':'')+(d.ver?'. Peso hacia abajo y fuerza de la mesa hacia arriba, iguales':''))};

/* ---------- cuerpo colgado de un cable: m, mov (1 sube, −1 baja), ver, F (tensión), P ---------- */
F4.colgado=d=>{const W=380,cx=170,l=d.l||MAX,alto=d.ver||d.hueco,P=has(d.P)?d.P:(has(d.m)?d.m*G:null),Fa=has(d.F)?d.F:P,L=escala([P||1,Fa||1]),
  k=v=>(has(P)?L(v):MAX)*l/MAX,up=d.ver?k(Fa):0,dn=d.ver?k(P):0,T=alto?Math.max(96,(d.ver?up:l)+24):100,mid=T+28;
  let s=techo(cx-50,cx+50,16)+ln(cx,16,cx,T)+rc(cx-56,T,112,56);
  const t=has(d.m)?un(d.m,'kg'):(has(d.P)&&!d.ver?'P = '+N(d.P):'');if(t)s+=tx(d.ver?cx-30:cx-6,mid+7,t,{s:d.ver?16:17});
  if(d.mov){const sg=d.mov<0?-1:1;s+=vel(cx-86,mid+30*sg,cx-86,mid-30*sg)+tx(cx-100,mid+6,'v',{c:VE,a:'end'})}
  /* la tensión sale de donde está atado el cable; el peso, del centro del cuerpo */
  if(d.ver)s+=flecha(cx,T,cx,T-up,FZ,6)+tx(cx+14,T-up+22,'T'+(has(Fa)?' = '+N(Fa):''),{c:FZ,a:'start',s:24})+
    flecha(cx,mid,cx,mid+dn,FZ,6)+ci(cx,mid,5,{fill:INK})+tx(cx+14,mid+dn-4,'P'+(has(P)?' = '+N(P):''),{c:FZ,a:'start',s:24});
  return svg(W,alto?Math.max(T+72,mid+(d.ver?dn:l)+18):T+72,s,'Cuerpo colgado de un cable'+(has(d.m)?', '+d.m+' kg':'')+(d.mov?(d.mov<0?', bajando':', subiendo'):''))};

/* ---------- palanca: g 1|2|3, F2 o m (resistencia), d2, d1, tr (tramo resistencia-fuerza; también t si es un número), total (barra), F1, ver, sin (solo nombres) ---------- */
F4.palanca=d=>{const g=d.g||1,d2=d.d2,tr=has(d.tr)?d.tr:(typeof d.t==='number'?d.t:null),d1=has(d.d1)?d.d1:(has(tr)?d2+tr:(has(d.total)?d.total-d2:d2)),
  len=g===1?(has(d.total)?d.total:d1+d2):Math.max(d1,d2),W=520,x0=80,k=360/len,
  xf=g===1?x0+d2*k:x0,xl=g===1?x0:x0+d2*k,xF=g===1?x0+len*k:x0+d1*k,
  F2=has(d.F2)?d.F2:(has(d.m)?d.m*G:null),F1=has(d.F1)?d.F1:(d.ver&&has(F2)?F2*d2/d1:null),
  fle=has(F1)&&has(F2)&&!d.sin,L=fle?escala([F1,F2]):null,l1=fle?L(F1):56,l2=fle?L(F2):0,
  up=g===1?0:l1,dn=Math.max(g===1?l1:0,l2,36),Y=Math.max(92,up+34),
  lab1=d.sin?'F₁':'F₁ = '+(has(F1)?N(Math.round(F1*10)/10):'?'),lab2=d.sin?'F₂':(has(F2)&&(fle||has(d.F2))?'F₂ = '+N(F2):''),
  clx=(x,t)=>Math.min(W-t.length*5.4-2,Math.max(t.length*5.4+2,x));
  let s=ln(x0,Y,x0+len*k,Y,INK,8,{'stroke-linecap':'round'});
  s+=ln(xf,Y+5,xf-20,Y+36,INK,3)+ln(xf,Y+5,xf+20,Y+36,INK,3)+ln(xf-26,Y+36,xf+26,Y+36,INK,3);
  s+=rc(xl-32,Y-44,64,40);if(has(d.m)&&!d.sin)s+=tx(xl,Y-18,un(d.m,'kg'),{s:17});
  if(fle)s+=flecha(xl,Y,xl,Y+l2,FZ,6)+tx(clx(xl,lab2),Y+Math.max(l2,34)+22,lab2,{c:FZ});
  else if(lab2)s+=tx(clx(xl,lab2),Y-52,lab2,{c:FZ});
  if(g===1)s+=flecha(xF,Y,xF,Y+l1,FZ,6)+tx(clx(xF,lab1),Y+Math.max(l1,34)+22,lab1,{c:FZ});
  else s+=flecha(xF,Y,xF,Y-l1,FZ,6)+tx(clx(xF,lab1),Y-l1-10,lab1,{c:FZ});
  let y=Y+Math.max(dn,36)+56;const cota=(a,b,t)=>{s+=cotaH(Math.min(a,b),Math.max(a,b),y,t,W);y+=38};
  cota(xf,xl,d.sin?'d₂':'d₂ = '+CM(d2));
  if(has(tr)&&!d.sin){cota(xl,xF,CM(tr));if(d.ver)cota(xf,xF,'d₁ = '+CM(d1))}
  else if(has(d.total)&&!d.sin){cota(x0,x0+len*k,'barra: '+CM(d.total));if(d.ver)cota(xf,xF,'d₁ = '+CM(d1))}
  else cota(xf,xF,d.sin?'d₁':'d₁ = '+CM(d1));
  return svg(W,y-22,s,'Palanca de '+g+'.º grado'+(d.sin?'':'. Brazo de la resistencia: '+CM(d2)),56)};

/* ---------- balancín: F2 a d2 (izquierda) y F1 a d1 (derecha); null = «?» ---------- */
F4.balancin=d=>{const W=480,cx=240,Y=100,HB=180,u1=has(d.d1),u2=has(d.d2),m=Math.max(u1?d.d1:0,u2?d.d2:0),
  x2=cx-(u2?(u1?d.d2/m*170:110):170),x1=cx+(u1?(u2?d.d1/m*170:110):170);
  let s=ln(cx-HB-20,Y,cx+HB+20,Y,INK,8,{'stroke-linecap':'round'})+ln(cx,Y+5,cx-22,Y+40,INK,3)+ln(cx,Y+5,cx+22,Y+40,INK,3)+ln(cx-30,Y+40,cx+30,Y+40,INK,3);
  /* sin distancia, la caja queda en el aire: su sitio es la incógnita */
  const caja=(x,F,known)=>{const y=known?Y-48:Y-92;return rc(x-36,y,72,44,{stroke:FZ,'stroke-dasharray':known?null:'7 5'})+tx(x,y+28,has(F)?N(F):'?',{c:FZ,s:17})};
  s+=caja(x2,d.F2,u2)+caja(x1,d.F1,u1);
  s+=cotaH(x2,cx,Y+78,'d₂ = '+(u2?CM(d.d2):'?'),W)+cotaH(cx,x1,Y+116,'d₁ = '+(u1?CM(d.d1):'?'),W);
  return svg(W,Y+132,s,'Balancín con dos cajas. A la izquierda, '+(has(d.F2)?N(d.F2):'una caja de peso desconocido')+' a '+(u2?CM(d.d2):'una distancia desconocida')+'. A la derecha, '+(has(d.F1)?N(d.F1):'una caja de peso desconocido')+' a '+(u1?CM(d.d1):'una distancia desconocida'))};

/* ---------- polea fija: m, ver ---------- */
F4.polea=d=>{const W=400,cx=200,Y=78,xa=cx-44,xb=cx+44,yb=190,P=has(d.m)?d.m*G:null,val=has(P)?' = '+N(P):'';
  let s=techo(cx-60,cx+60,14)+ln(cx,14,cx,Y,INK,5)+ci(cx,Y,44,{stroke:INK,'stroke-width':4,style:'fill:var(--surface,#eaf2fb)'})+ci(cx,Y,6,{fill:INK});
  s+=ln(xa,Y,xa,yb,INK,3)+ln(xb,Y,xb,yb,INK,3)+rc(xa-44,yb,88,54)+ci(xb,yb+12,14,{stroke:INK,'stroke-width':2.5,style:'fill:var(--surface,#eaf2fb)'})+tx(xb+24,yb+18,'mano',{a:'start',b:0,s:17});
  if(has(d.m))s+=tx(xa+6,yb+34,un(d.m,'kg'),{s:17});
  if(d.ver)s+=flecha(xa-32,yb+27,xa-32,yb+27+MAX,FZ,6)+tx(xa-42,yb+23+MAX,'P'+val,{c:FZ,a:'end'})+
    flecha(xb,yb+27,xb,yb+27+MAX,FZ,6)+tx(xb+10,yb+23+MAX,'F'+val,{c:FZ,a:'start'});
  return svg(W,d.ver?yb+45+MAX:yb+68,s,'Polea fija: carga'+(has(d.m)?' de '+d.m+' kg':'')+' a un lado y una mano que tira hacia abajo al otro')};

/* ---------- gráfica F-x: k (N/m), xmax y paso (cm), px (cm del punto marcado) ---------- */
F4.grafFx=d=>{const k=d.k,xmax=d.xmax,p=d.paso||1,F=x=>k*x/100,x0=66,y0=290,w=340,h=240,xs=[],ys=[];
  for(let i=1;i*p<=xmax+1e-9;i++){xs.push(i*p);ys.push(Math.round(F(i*p)*100)/100)}
  const e=UDH.A.ejes({x0,y0,w,h,xmax,ymax:F(xmax),xs,ys,c:INK,fs:17});
  let s='';xs.forEach(x=>s+=ln(e.X(x),y0,e.X(x),y0-h,INK,1,{'stroke-opacity':.16}));ys.forEach(y=>s+=ln(x0,e.Y(y),x0+w,e.Y(y),INK,1,{'stroke-opacity':.16}));
  s+=e.s+tx(x0-8,y0+23,'0',{a:'end',b:0,s:17})+tx(x0+w/2,y0+50,'x (cm)')+tx(x0-30,y0-h-22,'F (N)',{a:'start'});
  s+=ln(x0,y0,e.X(xmax),e.Y(F(xmax)),FZ,4.5,{class:'f4-recta'});
  if(has(d.px)){const X=e.X(d.px),Y=e.Y(F(d.px)),g={'stroke-dasharray':'7 5'};s+=ln(X,y0,X,Y,INK,2,g)+ln(x0,Y,X,Y,INK,2,g)+ci(X,Y,7,{fill:FZ})}
  return svg(430,y0+60,s,'Gráfica de la fuerza (N) frente al alargamiento (cm): una recta que pasa por el origen',56)};
})();
