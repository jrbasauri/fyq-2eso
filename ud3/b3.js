/* UD3 FyQ — Bloque 3 — El movimiento rectilíneo uniforme (epígrafes 4, 4.1 y 4.2 del libro, págs. 155-158) — 17/11/2026
   Diseño cerrado: diseño interno Tres sesiones en este archivo: B3a (parte 1, pp. 155-156: qué es un MRU y su ecuación; 35 + 3 min de copia),
   B3b (parte 2, p. 157 y A158.19: la gráfica s-t; 35 + 3 min de copia) y B3c (parte 3, p. 158 y A162.36: la gráfica v-t) — B3c generada el 19/11/2026 (F1).
   Colores: distancia recorrida s en negro (también el eje s de las gráficas), tiempo naranja (APP.colores.tiempo), velocidad morado (APP.colores.velocidad);
   posición azul solo cuando la magnitud es la posición (A162.36 en B3c); verde/rojo solo para correcto/incorrecto.
   Animaciones (UDH.A del motor, sin cambios en el motor): A5 estroboscópica (B3a), A6 la gráfica s-t se dibuja y A8 pendiente = velocidad (B3b). A7 es de B3c.
   Ayudantes copiados de b2.js (fracciones, tachado, miles, unidades, svg, txt, dos, est…): se moverán a UDH.L al cerrar la UD3 (habrá que repetir el arnés).
   tarjE: copia local de UDH.L.tarjetas con rótulos propios (para respetar las letras del libro) y columnas por clase CSS (en móvil, 1 columna).
   Guion (g) y notas, solo en español. Cuentas: cálculos de la unidad, sección B3 y «cifras de pantalla añadidas al generar b3.js». */
(function(){
'use strict';
const {C,CP,T,A}=window.UDH;
const {tb,idxB,mag,ES}=UDH.L;
const K=(window.APP&&APP.colores)||{};
const CT=K.tiempo||'#c2410c',CV=K.velocidad||'#7e22ce',NG='#000',GR='#cbd5e1',AX='#475569',TX='#334155',OSC='#111827',GB='#64748b';
/* espacio duro entre número y unidad dentro de las magnitudes (F4, 12/12/2026): evita «400» / «m» en dos líneas */
const nb=h=>h.replace(/(\d) (?=(?:km\/h|m\/s|km|min|cm|h|s|m|g|kg)(?![\wáéíóúñ]))/g,'$1\u00a0');
const pos=h=>mag('posicion',nb(h)),tt=h=>mag('tiempo',nb(h)),vv=h=>mag('velocidad',nb(h)),ss=h=>'<b style="color:'+NG+'">'+nb(h)+'</b>';
const VM='v<sub>m</sub>';
const U=k=>k;
const N=A.n;
const kmU=U('km'),mU=U('m'),cmU=U('cm'),hU=U('h'),sU=U('s'),minU=U('min'),kmhU=U('km/h'),msU=U('m/s'),cmsU=U('cm/s'),kmminU=U('km/min');
/* bloque oculto pero con su sitio reservado (la maquetación no salta) */
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
/* figura a la izquierda y texto a la derecha; en móvil, una debajo de otra */
const dos=(fig,txt,fb)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:'+(fb||'0 1 auto')+';max-width:100%">'+fig+'</div><div style="flex:1 1 300px;min-width:260px">'+txt+'</div></div>';
const svg=(w,h,inner,lab,mh)=>'<div class="fgm"><svg class="ud-an" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" preserveAspectRatio="xMinYMid meet" style="display:block;width:100%;max-width:'+Math.round(w*1.3)+'px;max-height:'+(mh||50)+'vh;height:auto">'+inner+'</svg></div>';
const txt=(x,y,t,o)=>{o=o||{};return'<text'+(o.k?' class="'+o.k+'"':'')+' x="'+x+'" y="'+y+'" font-size="'+(o.s||15)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||TX)+'"'+(o.b?' font-weight="700"':'')+(o.v===false?' visibility="hidden"':o.v===true?' visibility="visible"':'')+'>'+t+'</text>'};
const lin=(x1,y1,x2,y2,c,w,extra)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(extra||'')+'/>';
const q=(el,s)=>el.querySelector(s);
/* Estado de una pantalla con pasos: pasos dados (todos si ya se pulsó «Siguiente») */
const est=(L,r,st)=>r>=1?L.reduce((a,x)=>a+x.pasos.length,0):(st?st.n.reduce((a,x)=>a+x,0):0);
/* pasos dados en el ejercicio k */
const nk=(L,k,r,st)=>ES(L,k,r,st).n;
const X=h=>'<s style="text-decoration-thickness:.08em">'+h+'</s>';                       /* unidad tachada */
const fr=(a,b)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+a+'</span><span style="padding:0 .3em">'+b+'</span></span>';
/* número en formato español con punto de millares desde 1.000 (decisión del docente para exámenes y diapositivas) */
const Z=(x,d)=>{d=d||0;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');const p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return p.join(',')};
const fV=(a,b)=>fr(ss(a),tt(b)),fD=(a,b)=>fr(ss(a),ss(b)),fT=(a,b)=>fr(tt(a),tt(b));
const V1=(n,k)=>fV(n+' '+(k?X(kmU):kmU),'1 '+(k?X(hU):hU)),V2=(n,k)=>fV(n+' '+(k?X(mU):mU),'1 '+(k?X(sU):sU));
const FKM=k=>fD('1.000 '+mU,'1 '+(k?X(kmU):kmU)),FH=k=>fT('1 '+(k?X(hU):hU),'3.600 '+sU),FMK=k=>fD('1 '+kmU,'1.000 '+(k?X(mU):mU)),FSH=k=>fT('3.600 '+(k?X(sU):sU),'1 '+hU);
/* cadena de factores: d = 'a' (km/h → m/s) o 'b' (m/s → km/h); k = true: con las unidades tachadas */
const cadena=(n,d,k)=>d==='a'?V1(Z(n),k)+' × '+FKM(k)+' × '+FH(k):V2(Z(n),k)+' × '+FMK(k)+' × '+FSH(k);
const aprox=(x,dec)=>Math.abs(x-Math.round(x*Math.pow(10,dec))/Math.pow(10,dec))>1e-9;
function opera(n,d,dec){const res=d==='a'?n/3.6:n*3.6,sg=aprox(res,dec)?' ≈ ':' = ';
  return d==='a'?fV(Z(n)+' × 1.000 '+mU,'3.600 '+sU)+' = '+fV(Z(n*1000)+' '+mU,'3.600 '+sU)+sg+vv(Z(res,dec)+' '+msU)
                :fV(Z(n)+' × 3.600 '+kmU,'1.000 '+hU)+' = '+fV(Z(n*3600)+' '+kmU,'1.000 '+hU)+sg+vv(Z(res,dec)+' '+kmhU)}
const rojo=h=>'<b style="color:#b91c1c">'+h+'</b>',verde=h=>'<b style="color:var(--ok,#15803d)">'+h+'</b>';
const OK=(v,h)=>v?verde(h+' ✔'):h;
/* Fórmulas con color */
const FS=()=>ss('s')+' = '+vv('v')+' × '+tt('t'),FT=()=>tt('t')+' = '+ss('s')+' / '+vv('v'),FVV=()=>vv('v')+' = '+ss('s')+' / '+tt('t');

/* ---------- tarjE: tarjetas paso a paso con rótulo propio (lab[k]; null = sin rótulo) y n columnas por clase (2 en tableta, 1 en móvil) ---------- */
(()=>{if(document.getElementById('b3css'))return;const s=document.createElement('style');s.id='b3css';
  s.textContent='.ud-cards.b3g1{grid-template-columns:minmax(0,1fr)}.ud-cards.b3g2{grid-template-columns:repeat(2,minmax(0,1fr))}.ud-cards.b3g3{grid-template-columns:repeat(3,minmax(0,1fr))}.ud-cards.b3g4{grid-template-columns:repeat(4,minmax(0,1fr))}'+
  '@media (max-width:1000px){.ud-cards.b3g3,.ud-cards.b3g4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:700px){.ud-cards.b3g2,.ud-cards.b3g3,.ud-cards.b3g4{grid-template-columns:minmax(0,1fr)}}'+
  '.b3t td,.b3t th{font-size:1.55rem;padding:.25rem .7rem;text-align:center}.b3t td.b3l{text-align:left;font-size:1.3rem}'+
  '@media (max-width:700px){.b3sc{overflow-x:auto}.pant .b3sc svg{width:820px!important;min-width:820px!important;max-width:none!important;max-height:none!important}}.b3p{text-align:center;font-size:2rem;min-height:2.6em;margin:.5rem 0 0}.b3rows{display:flex;flex-direction:column;gap:.7rem}.b3r{display:grid;grid-template-columns:minmax(0,260px) minmax(0,1.3fr) auto minmax(0,1fr);gap:1rem;align-items:center;font-size:1.7rem}.b3rg svg{width:100%;height:auto;max-height:17vh;display:block}.b3ra{font-size:2rem;color:#475569}.b3rk,.b3rv{font-weight:600}@media (max-width:700px){.b3r{grid-template-columns:minmax(0,40%) minmax(0,1fr);font-size:1.25rem}.b3ra{display:none}.b3rv{grid-column:2}}';
  (document.head||document.documentElement).appendChild(s)})();
const tarjE=(L,r,st,n,lab,ks)=>'<div class="ud-cards b3g'+(n||3)+'">'+L.map((it,k)=>{if(ks&&ks.indexOf(k)<0)return'';const E=ES(L,k,r,st),l=lab?lab[k]:'abcdefgh'[k]+')';
  return'<div class="ud-card'+(E.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q">'+(l?'<b>'+l+'</b> ':'')+it.q+(E.ok&&it.fin!=null?' = <b>'+it.fin+'</b>':'')+'</div>'+
    it.pasos.map((h,j)=>'<div class="ud-st'+(E.n>j?'':' ud-oc')+(E.act&&E.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'}).join('')+'</div>';
/* celda de tabla con el resaltado del ejercicio en curso */
const tdk=(E,k,h,cls)=>'<td data-ek="'+k+'" class="'+(E.act?'ud-hl ':'')+(cls||'')+'">'+h+'</td>';

/* ---------- ejes de gráfica con rótulos de color (UDH.A.ejes + rótulos propios) ---------- */
const rotT=u=>'<tspan fill="'+CT+'" font-weight="700">t ('+u+')</tspan>',rotS=u=>'<tspan fill="'+NG+'" font-weight="700">s ('+u+')</tspan>';
/* UDH.A.ejes sin sus rótulos (el de abscisas se monta sobre la última marca) + rótulos propios: t a la derecha de la flecha, s encima del eje */
const ejesST=(o)=>{const xl=o.xl,yl=o.yl,fs=o.fs||28,E=A.ejes(Object.assign({c:AX},o,{fs,xl:null,yl:null}));
  E.s+='<text x="'+(o.x0+o.w+20)+'" y="'+(o.y0+8)+'" font-size="'+(fs+4)+'" text-anchor="start">'+xl+'</text><text x="'+(o.x0-12)+'" y="'+(o.y0-o.h-26)+'" font-size="'+(fs+4)+'" text-anchor="start">'+yl+'</text>';return E};
/* guía de lectura de un punto: vertical (tiempo, naranja) y horizontal (distancia, negro), discontinuas */
const guia=(E,t,s,cls,vis)=>'<g'+(cls?' class="'+cls+'"':'')+(vis===false?' visibility="hidden"':'')+'>'+lin(E.X(t),E.Y(0),E.X(t),E.Y(s),CT,3,' stroke-dasharray="7 5"')+lin(E.X(t),E.Y(s),E.X(0),E.Y(s),NG,3,' stroke-dasharray="7 5"')+'<circle cx="'+E.X(t)+'" cy="'+E.Y(s)+'" r="9" fill="#f2b705" stroke="'+OSC+'" stroke-width="2"/></g>';

/* ---------- A5 (B3a, pantalla 3): estroboscópica de Q155.1. 6 imágenes, una cada 0,3 s, 3 cm entre imágenes; regla de 0 a 15 cm ---------- */
const X5=c=>50+44*c,Y5=150;
const a5=x=>({t:'t = '+N(0.3*x,2)+' '+sU,s:'s = '+N(3*x,1)+' '+cmU,xb:X5(3*x).toFixed(1),n:Math.floor(x+1e-9)});
function figA5(n){const o=a5(n);
  let d=txt(14,40,o.t,{a:'start',s:30,b:1,c:CT,k:'a5-t'})+txt(300,40,o.s,{a:'start',s:30,b:1,c:NG,k:'a5-s'});
  d+='<rect x="'+X5(0)+'" y="190" width="'+(X5(15)-X5(0))+'" height="28" fill="#f8fafc" stroke="'+AX+'" stroke-width="2"/>';
  for(let c=0;c<=15;c++){const m=c%3===0;d+=lin(X5(c),190,X5(c),190+(m?20:11),AX,m?3:1.5);if(m)d+=txt(X5(c),246,c+(c===15?' '+cmU:''),{s:21,b:1,c:NG})}
  for(let k=1;k<=5;k++){const x0=X5(3*k-3)+3,x1=X5(3*k)-3,vis=k<=n;
    d+='<g class="a5-c'+k+'" visibility="'+(vis?'visible':'hidden')+'">'+lin(x0,100,x1,100,NG,2)+lin(x0,93,x0,107,NG,2)+lin(x1,93,x1,107,NG,2)+txt((x0+x1)/2,88,'3 '+cmU,{s:19,b:1,c:NG})+'</g>'}
  for(let k=0;k<=5;k++)d+='<circle class="a5-i'+k+'" cx="'+X5(3*k)+'" cy="'+Y5+'" r="19" fill="'+OSC+'" opacity=".35" visibility="'+(k<=n?'visible':'hidden')+'"/>';
  d+='<circle class="a5-b" cx="'+o.xb+'" cy="'+Y5+'" r="19" fill="'+OSC+'"/>';
  return svg(760,262,d,'Fotografía estroboscópica: una pelota fotografiada cada 0,3 s sobre una regla de 15 cm',34)}
const a5Pon=(el,x)=>{const o=a5(x);A.txt(q(el,'.a5-t'),o.t);A.txt(q(el,'.a5-s'),o.s);A.pon(q(el,'.a5-b'),{cx:o.xb});
  for(let k=0;k<=5;k++)A.pon(q(el,'.a5-i'+k),{visibility:k<=o.n?'visible':'hidden'});for(let k=1;k<=5;k++)A.pon(q(el,'.a5-c'+k),{visibility:k<=o.n?'visible':'hidden'})};

/* ---------- A6 (B3b, pantalla 3): Q157.1, tren a 90 km/h; arriba la vía (0-360 km), abajo la gráfica s-t (0-4 h). Vía y gráfica con la misma escala horizontal ---------- */
const E6=ejesST({x0:110,y0:550,w:500,h:360,xmax:4,ymax:360,xs:[0,1,2,3,4],ys:[0,90,180,270,360],xl:rotT(hU),yl:rotS(kmU)});
const TRY=78;
const f6=t=>[E6.X(t),E6.Y(90*t)];
const a6=p=>({t:'t = '+N(p,1)+' '+hU,s:'s = '+N(90*p,0)+' '+kmU,x:E6.X(p).toFixed(1),d:A.trazo(f6,0,Math.max(p,1e-6),60),y:E6.Y(90*p).toFixed(1)});
function figA6(p,o){o=o||{};const a=a6(p);
  let d=txt(14,36,a.t,{a:'start',s:28,b:1,c:CT,k:'a6-t'})+txt(250,36,a.s,{a:'start',s:28,b:1,c:NG,k:'a6-s'});
  d+=lin(E6.X(0)-14,TRY,E6.X(4)+14,TRY,GR,9,' stroke-linecap="round"');
  for(let k=0;k<=4;k++)d+=lin(E6.X(k),TRY+8,E6.X(k),TRY+16,AX,2)+txt(E6.X(k),TRY+40,(90*k)+(k===4?' '+kmU:''),{s:25,b:1,c:NG});
  if(o.via)d+=txt(E6.X(0)-12,TRY-22,'← '+'vía recta y horizontal'+' →',{a:'start',s:21,b:1,c:GB});
  d+=E6.s;
  for(let k=1;k<=4;k++)d+=lin(E6.X(0),E6.Y(90*k),E6.X(4),E6.Y(90*k),'#eef2f7',1.5)+lin(E6.X(k),E6.Y(0),E6.X(k),E6.Y(360),'#eef2f7',1.5);
  d+='<line class="a6-g" x1="'+a.x+'" y1="'+(TRY+46)+'" x2="'+a.x+'" y2="'+a.y+'" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>';
  d+='<path class="a6-tr" d="'+a.d+'" fill="none" stroke="'+OSC+'" stroke-width="5" stroke-linecap="round"/>';
  for(let k=0;k<=4;k++)d+='<circle class="a6-p'+k+'" cx="'+E6.X(k)+'" cy="'+E6.Y(90*k)+'" r="8" fill="'+OSC+'" visibility="'+(k<=p+1e-9?'visible':'hidden')+'"/>';
  (o.guias||[]).forEach(g=>{d+=guia(E6,g[0],g[1])});
  d+='<g class="a6-tren" transform="translate('+a.x+' '+TRY+')"><rect x="-56" y="-30" width="56" height="24" rx="5" fill="'+OSC+'"/><rect x="-48" y="-25" width="11" height="9" fill="#e2e8f0"/><rect x="-32" y="-25" width="11" height="9" fill="#e2e8f0"/><circle cx="-44" cy="-4" r="5" fill="'+AX+'"/><circle cx="-12" cy="-4" r="5" fill="'+AX+'"/></g>';
  return svg(720,590,d,'Un tren a 90 km/h por una vía recta y, debajo, su gráfica distancia-tiempo',o.mh||58)}
const a6Pon=(el,p)=>{const a=a6(p);A.txt(q(el,'.a6-t'),a.t);A.txt(q(el,'.a6-s'),a.s);A.pon(q(el,'.a6-tren'),{transform:'translate('+a.x+' '+TRY+')'});
  A.pon(q(el,'.a6-tr'),{d:a.d});A.pon(q(el,'.a6-g'),{x1:a.x,x2:a.x,y2:a.y});for(let k=0;k<=4;k++)A.pon(q(el,'.a6-p'+k),{visibility:k<=p+1e-9?'visible':'hidden'})};

/* ---------- R157.III (B3b, pantalla 5): recta s-t por (10 s, 625 m); lectura con dos puntos ---------- */
const ER=ejesST({x0:100,y0:430,w:460,h:360,xmax:10,ymax:750,xs:[0,2,4,6,8,10],ys:[0,125,250,375,500,625,750],xl:rotT(sU),yl:rotS(mU),fs:27});
function figR(g1,g2){let d=ER.s;
  for(let k=1;k<=6;k++)d+=lin(ER.X(0),ER.Y(125*k),ER.X(10),ER.Y(125*k),'#eef2f7',1.5);
  d+=lin(ER.X(0),ER.Y(0),ER.X(10),ER.Y(625),OSC,5,' stroke-linecap="round"');
  for(let k=0;k<=10;k+=2)d+='<circle cx="'+ER.X(k)+'" cy="'+ER.Y(62.5*k)+'" r="6" fill="'+OSC+'"/>';
  d+=guia(ER,10,625,'',g1)+guia(ER,4,250,'',g2);
  d+=txt(ER.X(10)-14,ER.Y(625)-20,'(10 '+sU+', 625 '+mU+')',{a:'end',s:27,b:1,c:NG,v:g1})+txt(ER.X(4)+14,ER.Y(250)+30,'(4 '+sU+', 250 '+mU+')',{a:'start',s:27,b:1,c:NG,v:g2});
  return svg(680,470,d,'Gráfica distancia-tiempo de un móvil: recta que pasa por (10 s, 625 m)',54)}

/* ---------- A8 (B3b, pantalla 6): A158.19, trenes A (90 km/h) y B (45 km/h) desde el origen; triángulos de pendiente de 1 h ---------- */
const E8=ejesST({x0:100,y0:430,w:460,h:360,xmax:4,ymax:360,xs:[0,1,2,3,4],ys:[0,90,180,270,360],xl:rotT(hU),yl:rotS(kmU),fs:27});
const fA=t=>[E8.X(t),E8.Y(90*t)],fB=t=>[E8.X(t),E8.Y(45*t)];
const tri=(nom,t0,s0,ds,qq,c)=>{const h=Math.min(1,2*qq),v=Math.max(0,2*qq-1);
  return lin(E8.X(t0),E8.Y(s0),E8.X(t0+h),E8.Y(s0),CT,4,' class="a8-h'+nom+'"'+(qq>0?'':' visibility="hidden"'))+
    lin(E8.X(t0+1),E8.Y(s0),E8.X(t0+1),E8.Y(s0+ds*v),NG,4,' class="a8-v'+nom+'"'+(qq>0.5?'':' visibility="hidden"'))+
    txt(E8.X(t0+0.5),E8.Y(s0)+(nom==='A'?-12:30),'1 '+hU,{s:27,b:1,c:CT,k:'a8-th'+nom,v:qq>=1})+txt(E8.X(t0+1)+10,E8.Y(s0+ds/2)+8,ds+' '+kmU,{a:'start',s:27,b:1,c:NG,k:'a8-tv'+nom,v:qq>=1})};
const a8=p=>({dA:A.trazo(fA,0,Math.max(p,1e-6),40),dB:A.trazo(fB,0,Math.max(p,1e-6),40),xA:(E8.X(p)+10).toFixed(1),yA:(E8.Y(90*p)+6).toFixed(1),yB:(E8.Y(45*p)+6).toFixed(1),vis:p>0.05?'visible':'hidden'});
function figA8(p,qq){const a=a8(p);let d=E8.s;
  for(let k=1;k<=8;k++)d+=lin(E8.X(0),E8.Y(45*k),E8.X(4),E8.Y(45*k),'#eef2f7',1.5);for(let k=1;k<=4;k++)d+=lin(E8.X(k),E8.Y(0),E8.X(k),E8.Y(360),'#eef2f7',1.5);
  d+='<path class="a8-A" d="'+a.dA+'" fill="none" stroke="'+OSC+'" stroke-width="5" stroke-linecap="round"/><path class="a8-B" d="'+a.dB+'" fill="none" stroke="'+GB+'" stroke-width="5" stroke-dasharray="12 7" stroke-linecap="round"/>';
  d+=txt(a.xA,a.yA,'tren A',{a:'start',s:26,b:1,c:OSC,k:'a8-lA',v:a.vis==='visible'})+txt(a.xA,a.yB,'tren B',{a:'start',s:26,b:1,c:GB,k:'a8-lB',v:a.vis==='visible'});
  d+='<g class="a8-tri">'+tri('A',1,90,90,qq,OSC)+tri('B',2,90,45,qq,GB)+'</g>';
  return svg(700,470,d,'Gráfica distancia-tiempo de dos trenes, A a 90 km/h y B a 45 km/h',54)}
const a8Pon=(el,p,qq)=>{const a=a8(p);A.pon(q(el,'.a8-A'),{d:a.dA});A.pon(q(el,'.a8-B'),{d:a.dB});
  A.pon(q(el,'.a8-lA'),{x:a.xA,y:a.yA,visibility:a.vis});A.pon(q(el,'.a8-lB'),{x:a.xA,y:a.yB,visibility:a.vis});
  if(qq!=null){const g=q(el,'.a8-tri');if(g)g.innerHTML=tri('A',1,90,90,qq,OSC)+tri('B',2,90,45,qq,GB)}};

/* ---------- ejes vacíos (B3b, pantalla 2) y bisagra de B3b ---------- */
function figEjes(n){let d=lin(110,330,600,330,AX,3)+lin(110,330,110,40,AX,3)+'<path d="M600 322L616 330L600 338z" fill="'+AX+'"/><path d="M102 40L110 24L118 40z" fill="'+AX+'"/>';
  d+=txt(600,368,'eje horizontal (abscisas)',{a:'end',s:19,c:GB})+txt(124,30,'eje vertical (ordenadas)',{a:'start',s:19,c:GB});
  d+=txt(600,306,'t ('+hU+') — '+'tiempo',{a:'end',s:26,b:1,c:CT,v:n>=1})+txt(130,72,'s ('+kmU+') — '+'distancia recorrida',{a:'start',s:26,b:1,c:NG,v:n>=2});
  return svg(640,380,d,'Dos ejes vacíos: ¿qué magnitud va en cada uno?',46)}
const EB=ejesST({x0:100,y0:410,w:440,h:330,xmax:3,ymax:150,xs:[0,1,2,3],ys:[0,30,60,90,120,150],xl:rotT(hU),yl:rotS(kmU),fs:27});
function figBis(){let d=EB.s;for(let k=1;k<=5;k++)d+=lin(EB.X(0),EB.Y(30*k),EB.X(3),EB.Y(30*k),'#eef2f7',1.5);
  d+=lin(EB.X(0),EB.Y(0),EB.X(2),EB.Y(120),OSC,5,' stroke-linecap="round"')+lin(EB.X(0),EB.Y(0),EB.X(3),EB.Y(150),GB,5,' stroke-dasharray="12 7" stroke-linecap="round"');
  d+=guia(EB,2,120)+guia(EB,3,150);
  d+=txt(EB.X(2)-14,EB.Y(120)-16,'tren 1',{a:'end',s:28,b:1,c:OSC})+txt(EB.X(3)-14,EB.Y(150)-16,'tren 2',{a:'end',s:28,b:1,c:GB});
  return svg(660,460,d,'Dos rectas desde el origen: el tren 1 llega a 120 km en 2 h y el tren 2 a 150 km en 3 h',52)}

/* ---------- figuras y ayudantes de B3c (19/11/2026): A7, v-t, trampa de la horizontal, A162.36, bisagra, filas de la copia 4.2.2 ---------- */
const AZ=K.posicion||'#1d4ed8',AMA='#f2b705';
const rotV=u=>'<tspan fill="'+CV+'" font-weight="700">v ('+u+')</tspan>';
const rotP=u=>'<tspan fill="'+AZ+'" font-weight="700">'+'posición'+' ('+u+')</tspan>';
/* svg centrado en su caja */
const svgC=(w,h,inner,lab,mh)=>svg(w,h,inner,lab,mh).replace('xMinYMid','xMidYMid').replace('display:block;','display:block;margin:0 auto;');
const stS=()=>ss('s')+'-'+tt('t'),vtT=()=>vv('v')+'-'+tt('t');
const capST='<tspan fill="'+NG+'">s</tspan>-<tspan fill="'+CT+'">t</tspan>',capVT='<tspan fill="'+CV+'">v</tspan>-<tspan fill="'+CT+'">t</tspan>';
/* una sola línea con el paso actual (sin caja lateral): pre = antes del primer paso; fin = tras «Siguiente» */
const linea=(L,r,st,pre,fin)=>{const n=nk(L,0,r,st),h=r>=1&&fin?fin:(n?L[0].pasos[n-1]:pre);return'<p class="b3p">'+h+'</p>'};
/* cuadrícula suave: x en xs hasta ye, y en ys hasta xe */
const rej=(E,xs,ys,xe,ye)=>{let d='';xs.forEach(x=>{d+=lin(E.X(x),E.Y(0),E.X(x),E.Y(ye),'#eef2f7',1.5)});ys.forEach(y=>{d+=lin(E.X(0),E.Y(y),E.X(xe),E.Y(y),'#eef2f7',1.5)});return d};
const pie=(E,x,y,t,o)=>txt(x,y,t,Object.assign({s:28,b:1,c:TX},o||{}));

/* ---------- A7 (pantalla 3): el mismo tren a 90 km/h en la s-t (sube) y en la v-t (horizontal, morado) ---------- */
const E7s=ejesST({x0:120,y0:455,w:480,h:340,xmax:4,ymax:360,xs:[0,1,2,3,4],ys:[0,90,180,270,360],xl:rotT(hU),yl:rotS(kmU),fs:27});
const E7v=ejesST({x0:840,y0:455,w:480,h:340,xmax:4,ymax:120,xs:[0,1,2,3,4],ys:[0,30,60,90,120],xl:rotT(hU),yl:rotV(kmhU),fs:27});
const f7s=t=>[E7s.X(t),E7s.Y(90*t)],f7v=t=>[E7v.X(t),E7v.Y(90)];
const a7=p=>({t:'t = '+N(p,1)+' '+hU,s:'s = '+N(90*p,0)+' '+kmU,v:'v = 90 '+kmhU,ds:A.trazo(f7s,0,Math.max(p,1e-6),40),dv:A.trazo(f7v,0,Math.max(p,1e-6),4),
  xs:E7s.X(p).toFixed(1),ys:E7s.Y(90*p).toFixed(1),xv:E7v.X(p).toFixed(1),yv:E7v.Y(90).toFixed(1)});
function figA7(p){const a=a7(p);
  let d=txt(14,40,a.t,{a:'start',s:30,b:1,c:CT,k:'a7-t'})+txt(340,40,a.s,{a:'start',s:30,b:1,c:NG,k:'a7-s'})+txt(720,40,a.v,{a:'start',s:30,b:1,c:CV,k:'a7-v'});
  d+=rej(E7s,[1,2,3,4],[90,180,270,360],4,360)+rej(E7v,[1,2,3,4],[30,60,90,120],4,120)+E7s.s+E7v.s;
  d+='<path class="a7-ts" d="'+a.ds+'" fill="none" stroke="'+OSC+'" stroke-width="6" stroke-linecap="round"/><path class="a7-tv" d="'+a.dv+'" fill="none" stroke="'+CV+'" stroke-width="7" stroke-linecap="round"/>';
  for(let k=0;k<=4;k++){const v=k<=p+1e-9?'visible':'hidden';d+='<circle class="a7-ps'+k+'" cx="'+E7s.X(k)+'" cy="'+E7s.Y(90*k)+'" r="8" fill="'+OSC+'" visibility="'+v+'"/><circle class="a7-pv'+k+'" cx="'+E7v.X(k)+'" cy="'+E7v.Y(90)+'" r="8" fill="'+CV+'" visibility="'+v+'"/>'}
  d+='<circle class="a7-ms" cx="'+a.xs+'" cy="'+a.ys+'" r="12" fill="'+AMA+'" stroke="'+OSC+'" stroke-width="3"/><circle class="a7-mv" cx="'+a.xv+'" cy="'+a.yv+'" r="12" fill="'+AMA+'" stroke="'+OSC+'" stroke-width="3"/>';
  d+=pie(E7s,360,535,'Gráfica '+capST)+pie(E7v,1080,535,'Gráfica '+capVT);
  return svgC(1440,555,d,'El mismo tren a 90 km/h en dos gráficas: la s-t sube en una recta y la v-t es una recta horizontal',60)}
const a7Pon=(el,p)=>{const a=a7(p);A.txt(q(el,'.a7-t'),a.t);A.txt(q(el,'.a7-s'),a.s);A.pon(q(el,'.a7-ts'),{d:a.ds});A.pon(q(el,'.a7-tv'),{d:a.dv});A.pon(q(el,'.a7-ms'),{cx:a.xs,cy:a.ys});A.pon(q(el,'.a7-mv'),{cx:a.xv,cy:a.yv});
  for(let k=0;k<=4;k++){const v=k<=p+1e-9?'visible':'hidden';A.pon(q(el,'.a7-ps'+k),{visibility:v});A.pon(q(el,'.a7-pv'+k),{visibility:v})}};

/* ---------- v-t del tren a 90 km/h (pantalla 2): n = 0 ejes; 1 puntos; 2 recta ---------- */
const EV=ejesST({x0:140,y0:450,w:820,h:350,xmax:4,ymax:120,xs:[0,1,2,3,4],ys:[0,30,60,90,120],xl:rotT(hU),yl:rotV(kmhU),fs:28});
function figVT(n){let d=rej(EV,[1,2,3,4],[30,60,90,120],4,120)+EV.s;
  if(n>=2)d+=lin(EV.X(0),EV.Y(90),EV.X(4),EV.Y(90),CV,7,' stroke-linecap="round"');
  if(n>=1){for(let k=0;k<=4;k++)d+='<circle cx="'+EV.X(k)+'" cy="'+EV.Y(90)+'" r="10" fill="'+CV+'"/>';d+=txt(EV.X(4)+2,EV.Y(90)-24,'v = 90 '+kmhU,{a:'end',s:30,b:1,c:CV})}
  return svgC(1100,525,d,'Ejes de la gráfica velocidad-tiempo del tren a 90 km/h',56)}

/* ---------- la trampa de la horizontal (pantalla 4): n = 0 las dos; 1 resalta la s-t; 2 resalta la v-t ---------- */
const EHs=ejesST({x0:120,y0:455,w:480,h:340,xmax:4,ymax:90,xs:[0,1,2,3,4],ys:[0,30,60,90],xl:rotT(hU),yl:rotS(kmU),fs:27});
const EHv=ejesST({x0:840,y0:455,w:480,h:340,xmax:4,ymax:90,xs:[0,1,2,3,4],ys:[0,30,60,90],xl:rotT(hU),yl:rotV(kmhU),fs:27});
function figH(n){let d='';
  if(n===1)d+='<rect x="10" y="62" width="710" height="490" rx="16" fill="#fff4c2" stroke="'+AMA+'" stroke-width="3"/>';
  if(n===2)d+='<rect x="730" y="62" width="700" height="490" rx="16" fill="#fff4c2" stroke="'+AMA+'" stroke-width="3"/>';
  d+=rej(EHs,[1,2,3,4],[30,60,90],4,90)+rej(EHv,[1,2,3,4],[30,60,90],4,90)+EHs.s+EHv.s;
  d+='<path d="M'+EHs.X(0)+' '+EHs.Y(0)+'L'+EHs.X(1)+' '+EHs.Y(60)+'L'+EHs.X(4)+' '+EHs.Y(60)+'" fill="none" stroke="'+OSC+'" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>';
  d+=lin(EHv.X(0),EHv.Y(60),EHv.X(4),EHv.Y(60),CV,7,' stroke-linecap="round"');
  d+='<circle cx="'+EHs.X(1)+'" cy="'+EHs.Y(60)+'" r="8" fill="'+OSC+'"/>';for(let k=0;k<=4;k++)d+='<circle cx="'+EHv.X(k)+'" cy="'+EHv.Y(60)+'" r="8" fill="'+CV+'"/>';
  d+=txt(EHs.X(2.5),EHs.Y(60)-22,'parado',{s:32,b:1,c:NG,v:n===1})+txt(EHv.X(2),EHv.Y(60)-22,'se mueve a 60 km/h',{s:32,b:1,c:CV,v:n===2});
  d+=pie(EHs,360,535,'Gráfica '+capST)+pie(EHv,1080,535,'Gráfica '+capVT);
  return svgC(1440,555,d,'Dos gráficas con una recta horizontal: en la s-t el móvil está parado y en la v-t se mueve a velocidad constante',60)}

/* ---------- A162.36 (pantallas 6 y 7): ciclista, gráfica posición-tiempo (eje vertical azul). figura [VERIFICAR]: A en (1 h, 9 km) ---------- */
const ECb=ejesST({x0:160,y0:480,w:900,h:390,xmax:4.5,ymax:30,xs:[0,1,2,3,4],ys:[],xl:rotT(hU),yl:rotP(kmU),fs:28});
const PC=[[0,0],[1,9],[2,25],[2.5,25],[4,0]];
const pc=k=>[ECb.X(PC[k][0]),ECb.Y(PC[k][1])];
const segD=(i,j)=>'M'+pc(i)[0]+' '+pc(i)[1]+'L'+pc(j)[0]+' '+pc(j)[1];
/* n: tramo en curso (1 OA, 2 AB, 3 BC; 0 ninguno). modo 'tramos': triángulos de lectura; modo 'media': distancias por tramo (n>=1) y tiempo total (n>=2) */
function figCic(n,modo){let d=rej(ECb,[1,2,3,4],[5,10,15,20,25,30],4.5,30)+ECb.s;
  d+=lin(ECb.X(0),ECb.Y(0),ECb.X(0),ECb.Y(30)-12,AZ,4);
  for(let y=0;y<=30;y+=5)d+=lin(ECb.X(0)-7,ECb.Y(y),ECb.X(0),ECb.Y(y),AZ,3)+txt(ECb.X(0)-12,ECb.Y(y)+9,y,{a:'end',s:27,c:AZ,b:1});
  if(modo==='tramos'&&n>=1&&n<=3)d+='<path d="'+segD(n-1,n)+'" fill="none" stroke="'+AMA+'" stroke-width="22" stroke-linecap="round" opacity=".6"/>';
  d+='<path d="'+segD(0,1)+'L'+pc(2)[0]+' '+pc(2)[1]+'L'+pc(3)[0]+' '+pc(3)[1]+'L'+ECb.X(4)+' '+ECb.Y(0)+'" fill="none" stroke="'+OSC+'" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>';
  for(let k=0;k<=3;k++)d+='<circle cx="'+pc(k)[0]+'" cy="'+pc(k)[1]+'" r="9" fill="'+OSC+'"/>';
  d+=txt(pc(0)[0]+22,pc(0)[1]-14,'O',{a:'start',s:30,b:1,c:OSC})+txt(pc(1)[0]-18,pc(1)[1]-14,'A',{a:'end',s:30,b:1,c:OSC})+txt(pc(2)[0]-18,pc(2)[1]-14,'B',{a:'end',s:30,b:1,c:OSC})+txt(pc(3)[0]+20,pc(3)[1]-14,'C',{a:'start',s:30,b:1,c:OSC});
  if(modo==='tramos'){
    if(n>=1)d+=lin(ECb.X(0),ECb.Y(0),ECb.X(1),ECb.Y(0),CT,6)+lin(ECb.X(1),ECb.Y(0),ECb.X(1),ECb.Y(9),NG,6,' stroke-dasharray="9 6"')+txt(ECb.X(0.5),ECb.Y(0)-16,'1 '+hU,{s:28,b:1,c:CT})+txt(ECb.X(1)+14,ECb.Y(4.5)+9,'9 '+kmU,{a:'start',s:28,b:1,c:NG});
    if(n>=2)d+=lin(ECb.X(1),ECb.Y(9),ECb.X(2),ECb.Y(9),CT,6)+lin(ECb.X(2),ECb.Y(9),ECb.X(2),ECb.Y(25),NG,6,' stroke-dasharray="9 6"')+txt(ECb.X(1.5),ECb.Y(9)+34,'1 '+hU,{s:28,b:1,c:CT})+txt(ECb.X(2)+14,ECb.Y(17)+9,'16 '+kmU,{a:'start',s:28,b:1,c:NG});
    if(n>=3)d+=lin(ECb.X(2),ECb.Y(25),ECb.X(2.5),ECb.Y(25),CT,8)+txt(ECb.X(2.25),ECb.Y(25)+40,'0,5 '+hU,{s:28,b:1,c:CT})}
  if(modo==='media'){
    if(n>=1)d+=txt(pc(0)[0]+(pc(1)[0]-pc(0)[0])/2-18,pc(0)[1]+(pc(1)[1]-pc(0)[1])/2-6,'9 '+kmU,{a:'end',s:28,b:1,c:NG})+txt(pc(1)[0]+(pc(2)[0]-pc(1)[0])/2-18,pc(1)[1]+(pc(2)[1]-pc(1)[1])/2-6,'16 '+kmU,{a:'end',s:28,b:1,c:NG})+
      txt(ECb.X(2.25),ECb.Y(25)+40,'0 '+kmU,{s:28,b:1,c:NG})+txt(ECb.X(3.25)+22,ECb.Y(12.5)-6,'25 '+kmU,{a:'start',s:28,b:1,c:NG});
    if(n>=2)d+=lin(ECb.X(0),ECb.Y(29),ECb.X(4),ECb.Y(29),CT,5)+lin(ECb.X(0),ECb.Y(29)-9,ECb.X(0),ECb.Y(29)+9,CT,5)+lin(ECb.X(4),ECb.Y(29)-9,ECb.X(4),ECb.Y(29)+9,CT,5)+txt(ECb.X(2),ECb.Y(29)-16,'4 '+hU,{s:30,b:1,c:CT})}
  return svgC(1220,590,d,'Gráfica posición-tiempo de un ciclista: sube hasta el punto A, sigue subiendo hasta B, está parado de B a C y vuelve al origen',60)}

/* ---------- bisagra: v-t horizontal a 20 m/s durante 5 s ---------- */
const EBc=ejesST({x0:110,y0:420,w:540,h:300,xmax:6,ymax:30,xs:[0,1,2,3,4,5,6],ys:[0,10,20,30],xl:rotT(sU),yl:rotV(msU),fs:27});
function figBisC(){let d=rej(EBc,[1,2,3,4,5,6],[10,20,30],6,30)+EBc.s+lin(EBc.X(0),EBc.Y(20),EBc.X(5),EBc.Y(20),CV,7,' stroke-linecap="round"');
  for(let k=0;k<=5;k++)d+='<circle cx="'+EBc.X(k)+'" cy="'+EBc.Y(20)+'" r="9" fill="'+CV+'"/>';
  return svg(720,470,d,'Gráfica velocidad-tiempo: recta horizontal en 20 m/s entre 0 y 5 s',52)}

/* ---------- mini gráficas de las filas de la copia 4.2.2 ---------- */
function miniG(tipo){const vt=tipo==='vH',c=vt?CV:NG;
  let d=lin(40,170,290,170,AX,3)+lin(40,170,40,20,AX,3)+'<path d="M290 162L306 170L290 178z" fill="'+AX+'"/><path d="M32 22L40 6L48 22z" fill="'+AX+'"/>';
  d+=txt(304,216,'t',{s:64,b:1,c:CT,a:'end'})+txt(60,56,vt?'v':'s',{s:64,b:1,c:c,a:'start'});
  const P={sI:'M40 170L260 50',sH:'M40 170L110 100L270 100',vH:'M40 100L270 100'}[tipo];
  d+='<path d="'+P+'" fill="none" stroke="'+c+'" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>';
  return'<svg viewBox="0 0 320 224" role="img" aria-label="'+tipo+'" style="display:block;width:100%;height:auto;max-height:17vh">'+d+'</svg>'}
/* Copias con ejemplo visual (regla 10/12/2026) */
const mg=(t,txt)=>'<span style="display:flex;align-items:center;gap:.8rem;white-space:nowrap"><span style="display:block;width:6.6rem;flex:none">'+miniG(t)+'</span><span style="font-size:1.2rem">'+txt+'</span></span>';
function figCopS(){let d=E8.s+lin(E8.X(0),E8.Y(0),E8.X(4),E8.Y(360),OSC,6,' stroke-linecap="round"')+guia(E8,4,360)+txt(E8.X(4)-24,E8.Y(360)-18,'(4 '+hU+', 360 '+kmU+')',{a:'end',s:27,b:1,c:NG});
  return svg(680,470,d,'Gráfica distancia-tiempo: recta por el origen y por (4 h, 360 km)',36)}
function figCopA(){const X=k=>40+k*2.2;let d=lin(X(0),90,X(250),90,AX,5,' stroke-linecap="round"');
  [[0,'0'],[100,'1 '+hU],[200,'2 '+hU],[250,'2,5 '+hU]].forEach(a=>{d+=lin(X(a[0]),76,X(a[0]),104,AX,4)+txt(X(a[0]),62,a[1],{s:26,b:1,c:CT})+txt(X(a[0]),142,a[0]+(a[0]===250?' '+kmU:''),{s:26,b:1,c:NG})});
  d+=txt(X(125),30,'v = 100 '+kmhU,{s:26,b:1,c:CV});
  return svg(640,170,d,'Recta con marcas: 100 km cada hora; 250 km en 2,5 h',22)}
/* Copia 4.2.2 para 16:9 (10/12/2026): regla en caja, línea, y ejemplo del tren con s-t y v-t */
const REGLA3='Mira los ejes antes de decidir';
const cajaRegla=(ext)=>'<p style="margin:0;padding:.35rem 1rem;border:.2rem solid #0f2a4a;border-radius:.7rem;background:#fff;color:#0f2a4a;font-size:1.55rem;font-weight:800;line-height:1.15;text-align:center;width:100%;box-sizing:border-box">'+REGLA3+'</p>'+(ext||'');
const lineaRegla='<hr style="width:100%;border:0;border-top:.17rem solid var(--cu);margin:.5rem 0 .3rem">';
function figCopTren(){
  const Es=ejesST({x0:120,y0:310,w:270,h:200,xmax:4,ymax:360,xs:[0,2,4],ys:[0,180,360],xl:rotT(hU),yl:rotS(kmU),fs:32});
  const Ev=ejesST({x0:580,y0:310,w:270,h:200,xmax:4,ymax:120,xs:[0,2,4],ys:[0,90],xl:rotT(hU),yl:rotV(kmhU),fs:32});
  let d=Es.s+Ev.s+lin(Es.X(0),Es.Y(0),Es.X(4),Es.Y(360),OSC,9,' stroke-linecap="round"')+'<circle cx="'+Es.X(4)+'" cy="'+Es.Y(360)+'" r="12" fill="'+OSC+'"/>'+
    lin(Ev.X(0),Ev.Y(90),Ev.X(4),Ev.Y(90),CV,10,' stroke-linecap="round"')+'<circle cx="'+Ev.X(4)+'" cy="'+Ev.Y(90)+'" r="12" fill="'+CV+'"/>'+
    txt(Ev.X(2),Ev.Y(90)-28,'90 '+kmhU,{s:36,b:1,c:CV})+txt(0,38,'Tren a 90 '+kmhU,{a:'start',s:38,b:1,c:TX})+
    txt(Es.X(2),398,'Gráfica '+capST,{s:36,b:1,c:TX})+txt(Ev.X(2),398,'Gráfica '+capVT,{s:36,b:1,c:TX});
  return svg(940,412,d,'Tren a 90 km/h: la gráfica s-t es una recta inclinada que llega a 360 km en 4 h; la v-t es una recta horizontal en 90 km/h',46)}
const ejTren=()=>figCopTren();
const filaC=(tipo,k,v)=>'<div class="b3r"><div class="b3rg">'+miniG(tipo)+'</div><span class="b3rk">'+k+'</span><span class="b3ra">→</span><span class="b3rv">'+v+'</span></div>';

/* ---------- textos comunes ---------- */
const K4='4. Movimiento rectilíneo uniforme',K41='4.1. Ecuación del MRU',K42='4.2. Gráficas del MRU';
const MRU='MRU';
const BLQ3=[['4','El movimiento rectilíneo uniforme',['4.1.1 El movimiento rectilíneo uniforme (MRU)','4.2.1 La gráfica s-t del MRU','4.2.2 s-t frente a v-t']]];
const OFF3=[['5-6','La aceleración y el MRUA',[]],['—','Consolidación',[]]];
/* método de 4 pasos para el tiempo (t = s / v) */
const P4t=(s,v,t)=>['datos: '+vv('v = '+v)+' ; '+ss('s = '+s)+' ; '+tt('t = ?'),
  'fórmula: '+FT(),
  'sustituir: '+tt('t')+' = '+ss(s)+' / '+vv(v),
  'resolver: '+tt('t = '+t)];

UDH.bloque({id:'b3',etq:'Bloque 3 — El MRU',etqCopia:'Al cuaderno',fecha:'Punto 4',titulo:'El movimiento rectilíneo uniforme',
 resumen:'Qué es un movimiento rectilíneo uniforme (MRU), su ecuación (s = v × t y t = s / v) y cómo se lee su gráfica distancia-tiempo: una recta cuya inclinación es la velocidad.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'4':'Movimiento rectilíneo uniforme','4.1':'Ecuación del MRU','4.2':'Interpretación gráfica del MRU'},
 pantallas:[
  /* ===================== B3a — ¿Qué es un MRU? Su ecuación (pp. 155-156) — parte 1 ===================== */
  {id:'b3-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 — El movimiento de los cuerpos',titulo:'Bloque 3. El movimiento rectilíneo uniforme',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 3. El movimiento rectilíneo uniforme». Hoy: qué es un MRU y cómo se calcula la distancia que recorre y el tiempo que tarda. Bolígrafo en la mesa hasta «Al cuaderno»: hoy copiamos una vez, tres minutos.'],
   cuerpo:idxB(BLQ3,0,OFF3)+'<p class="muted">'+'En el libro: punto 4 (págs. 155 a 158). Hoy, págs. 155 y 156: qué es un MRU y su ecuación.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 1</b> (libro, p. 156): actividades 16 y 18 a).'+'</p>'+'<p class="box">'+'<b>Deberes · parte 2</b> (libro, p. 158): actividad 21. Gráfica a mano alzada en el cuaderno (sin papel milimetrado).'+'</p>'+'<p class="box">'+'<b>Deberes · parte 3</b> (libro, p. 158): actividad 20 b) y c), sin dibujar la gráfica. Ojo: la carrera de Ana es de 100 m, pero la ecuación también sirve para tiempos mayores.'+'</p>',
   nota:'Portada del bloque 3 (ep. 4, 4.1 y 4.2; págs. 155-158), según el diseño cerrado con el docente el 17/11 (diseño interno). Tres sesiones: B3a (esta, parte 1), B3b la gráfica s-t (parte 2) y B3c la gráfica v-t y lectura por tramos (parte 3). Bloques siguientes apagados: B4 Aceleración y MRUA (ep. 5-6) y B5 Consolidación (con los encuentros R158.IV y A162.38). B3a: 35 min de pantallas + 3 min de copia = 38 min nominales (≈ 42 reales). B3c: 31 min de pantallas + 3 min de copia = 34 min nominales.'},


  (()=>{const L=[
     {q:('Una imagen cada '+tt('0,3 s')+'. ¿Dónde estará la siguiente?'),pasos:[1,2,3,4,5].map(k=>tt('t = '+N(0.3*k,1)+' '+sU)+' → '+ss('s = '+(3*k)+' '+cmU))},
     {q:'¿A qué velocidad, en cm/s, se desplaza la pelota?',pasos:[('entre imagen e imagen: '+ss('3 cm')+' en '+tt('0,3 s')),vv('v')+' = '+ss('3 '+cmU)+' / '+tt('0,3 '+sU)+' = '+vv('10 '+cmsU)],fin:vv('10 '+cmsU)},
     {q:'¿Recorre la misma distancia en el mismo intervalo de tiempo?',pasos:[('sí: siempre '+ss('3 cm')+' cada '+tt('0,3 s'))]},
     {q:'¿Qué nombre le darías a este movimiento?',pasos:['en línea recta (<b>rectilíneo</b>) y siempre igual de rápido (<b>uniforme</b>)']}];
   const n0=(r,st)=>nk(L,0,r,st);
   return{id:'b3-estrobo',sub:'4',ep:'4',parte:1,kick:K4,titulo:'¿Distancias iguales?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Recuadro inicial del libro (Q155.1): una fotografía estroboscópica, con un flash cada 0,3 s, de una pelota que rueda sobre una regla en centímetros. Antes del primer paso, que predigan en la libreta: ¿dónde estará la pelota en la siguiente imagen? Cada «Paso ▶» añade una imagen y el reloj avanza 0,3 s. Después, las preguntas a), b) y c) del libro, cada una con su «Paso ▶».',
      'Respuestas: a) 3 cm cada 0,3 s → 10 cm/s; b) sí, la misma distancia en tiempos iguales; c) un movimiento en línea recta y siempre igual de rápido. Ese movimiento tiene nombre: es lo que vemos en la pantalla siguiente.'],
   cuerpo:(r,st)=>{const lb=[null,'a)','b)','c)'];return dos(figA5(n0(r,st)),tarjE(L,r,st,1,lb,[0]),'0 1 980px')+'<div style="margin-top:.8rem">'+tarjE(L,r,st,3,lb,[1,2,3])+'</div>'},
   anim:(el,r,st)=>A.corre('b3-estrobo',n0(r,st),v=>v>=1&&v<=5?{dur:1500,de:v-1,a:v,cada:x=>a5Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: 6 imágenes en 0, 3, 6, 9, 12 y 15 cm, una cada 0,3 s (de 0 a 1,5 s); 3 cm / 0,3 s = 10 cm/s; 15 cm / 1,5 s = 10 cm/s (cálculos de la unidad, B3a y «cifras de pantalla»). [VERIFICAR figura: Q155.1] los 3 cm entre imágenes salen de la transcripción (6 posiciones entre 0 y 15 cm), sin cotejar con la foto; de ello dependen esta pantalla y la siguiente (tabla de s = v × t). Animación A5: cada Paso ▶ de la primera tarjeta mueve la pelota 3 cm en 1,5 s (cámara lenta: el intervalo real es 0,3 s), deja la imagen y la cota de 3 cm; el fotograma final es la figura fija (6 imágenes y 5 cotas). La primera tarjeta no lleva letra para que a), b) y c) coincidan con el libro. Representación de la capa didáctica (F4 §4): con pocos puntos parece que la pelota «salta»; decir que entre flash y flash sigue rodando.'}})(),

  (()=>{const L=[
     {q:'a) mesa de hockey de aire',pasos:[(verde('sí')+': recta y casi sin rozamiento')]},
     {q:'b) pelota con trayectoria curva',pasos:[(rojo('no')+': la trayectoria es curva')]},
     {q:'c) los planetas',pasos:[(rojo('no')+': sus órbitas son curvas (elipses)')]},
     {q:'d) curling',pasos:['casi: va recta, pero el rozamiento la frena poco a poco']}];
   return{id:'b3-mru',sub:'4',ep:'4',parte:1,kick:K4,titulo:'El MRU',min:2,solo:1,ej:L,ejHasta:0,
   g:['Definición del libro (p. 155): un movimiento rectilíneo uniforme, MRU, tiene trayectoria recta y recorre distancias iguales en tiempos iguales: la velocidad es constante. Casi no existe, porque el rozamiento frena; sí se acercan el control de crucero de un coche (p. 156), el sonido en el aire (340 m/s) y la luz. Actividad 14, oral y rápida: mirad las cuatro fotos de la p. 155; uno a uno con «Paso ▶».',
      'Solo la a) es MRU de verdad; la d) solo de forma aproximada. Idea que se queda: para que sea MRU hacen falta las dos cosas, recta y siempre igual de rápido.'],
   cuerpo:(r,st)=>'<p class="box" style="font-size:1.5rem">'+('Un <b>movimiento rectilíneo uniforme (MRU)</b> tiene trayectoria <b>recta</b> y recorre <b>distancias iguales en tiempos iguales</b>: la '+vv('velocidad')+' es <b>constante</b>.')+'</p>'+
     '<p class="muted" style="font-size:1.2rem">'+('Casi no existe: el <b>rozamiento</b> frena. Muy cerca: el control de crucero de un coche, el sonido en el aire ('+vv('340 m/s')+') y la luz.')+'</p>'+
     '<p class="preg">'+'Act. 14 (p. 155). ¿En qué fotos hay un MRU?'+'</p>'+tarjE(L,r,st,4,[null,null,null,null]),
   rev:[''],
   nota:'Verificado: sin cuentas (definición del recuadro de la p. 155; 340 m/s y la luz, del libro). A155.14 [VERIFICAR figura: A155.14] solo cualitativa (F3): a) MRU (rozamiento mínimo, recta); b) y c) no (trayectorias curvas); d) aproximado (el rozamiento frena la piedra). Las letras van dentro del enunciado para que coincidan con las fotos del libro. Dónde es fácil equivocarse al explicar: presentar el MRU como frecuente en la vida real (F4 §B: casi no lo hay) o aceptar «es MRU porque va recto» sin la velocidad constante. Control de crucero: margen de la p. 156.'}})(),

  (()=>{const L=[
     {q:tt('t = 0,3 '+sU),pasos:[ss('3 '+cmU)],cm:'10 cm cada segundo, durante 0,3 s'},
     {q:tt('t = 0,6 '+sU),pasos:[ss('6 '+cmU)],cm:'el doble de tiempo → el doble de distancia'},
     {q:tt('t = 1,5 '+sU),pasos:[ss('15 '+cmU)],cm:'5 veces 0,3 s → 5 veces 3 cm'}];
   return{id:'b3-distancia',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'¿Cuánto recorre?',min:4,solo:1,ej:L,ejHasta:0,
   g:['La pelota va a 10 cm/s: 10 centímetros cada segundo. ¿Cuánto recorre en 0,3 s? ¿Y en 0,6 s? ¿Y en 1,5 s? Fila a fila con «Paso ▶»; antes de cada una, que lo digan en voz alta. Comprobad con la foto: las imágenes estaban en 3, 6 y 15 cm.',
      'La regla: el doble de tiempo, el doble de distancia (la distancia es proporcional al tiempo). Por eso la distancia recorrida es la velocidad por el tiempo: s = v × t. En un MRU la velocidad es siempre la misma, así que la media y la instantánea coinciden: la llamamos v, sin más.'],
   cuerpo:(r,st)=>'<p class="preg">'+('La pelota va a '+vv('10 cm/s')+'. ¿Cuánto recorre en…?')+'</p>'+
     '<div class="ud-tab b3t" style="max-width:900px">'+tb([['<th>'+tt('tiempo'+' t')+'</th><th>'+ss('distancia'+' s')+'</th><th>'+'¿cómo?'+'</th>']].concat(L.map((it,k)=>{const E=ES(L,k,r,st);
       return[tdk(E,k,it.q),tdk(E,k,E.n?it.pasos[0]:'<span style="visibility:hidden">'+it.pasos[0]+'</span>'),tdk(E,k,E.n?it.cm:'<span style="visibility:hidden">'+it.cm+'</span>','b3l')]})))+'</div>'+
     oc(r>=1,'<div style="display:flex;gap:1.4rem;flex-wrap:wrap;align-items:center;margin-top:.6rem"><p class="xl" style="font-size:2.6rem;margin:0;flex:0 0 auto">'+FS()+'</p><p class="box" style="font-size:1.35rem;flex:1 1 320px;margin:0">'+(ss('distancia recorrida')+' = '+vv('velocidad')+' × '+tt('tiempo')+'. En un MRU, '+vv(VM)+' = '+vv('v')+': siempre la misma.')+'</p></div>'),
   rev:[''],
   nota:'Verificado: 10 cm/s × 0,3 s = 3 cm; × 0,6 s = 6 cm; × 1,5 s = 15 cm (cálculos de la unidad, B3a); coinciden con las imágenes de la foto (Q155.1, [VERIFICAR figura]). La ecuación s = v × t se obtiene razonando con la proporcionalidad (decisión del docente, diseño §1); el libro la despeja de vₘ = s/t (p. 156) y escribe vᵢ = vₘ = v en el margen: aquí se dice sin el símbolo vᵢ (F3, incidencia 1). Tabla de 3 columnas: sin versión estrecha. Representación de F4 §4: la tabla de movimiento hace aparecer s = v × t a mano. Dónde es fácil equivocarse al explicar: dar s = v × t como fórmula a memorizar antes de que vean que la distancia es proporcional al tiempo.'}})(),

  (()=>{const L=[{q:('Recorro '+vv('8 m cada segundo')+'. ¿Cuántos segundos necesito para '+ss('960 m')+'?'),pasos:[
       ('cada segundo, '+ss('8 m')+': ¿cuántas veces caben 8 m en 960 m?'),
       '960 : 8 = 120',
       tt('t = 120 '+sU)],fin:tt('120 '+sU)}];
   return{id:'b3-tiempo',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'¿Cuánto tarda?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Ahora al revés: sé la distancia y la velocidad y quiero el tiempo. Si recorro 8 m cada segundo, ¿cuántos segundos necesito para 960 m? Que lo piensen sin fórmula; con «Paso ▶», paso a paso: cuántas veces caben 8 m en 960 m.',
      'Hemos dividido la distancia entre la velocidad: t = s / v. Es lo que hicisteis en casa con el caracol (act. 32 c): 8 m a 50 m cada hora, 8 : 50 = 0,16 h) y con el atleta (act. 33: 1.500 m a 520 m cada minuto, 2,88 min). Dos fórmulas que salen de la misma idea; nada de triángulos para taparlas.'],
   cuerpo:(r,st)=>tarjE(L,r,st,1)+
     oc(r>=1,'<p class="xl" style="font-size:2.6rem;text-align:center;margin:.6rem 0 .2rem">'+FT()+'</p><p class="box" style="font-size:1.3rem">'+('Lo mismo que en los deberes: act. 32 c) (8 m a 50 m cada hora → 8 : 50 = '+tt('0,16 h')+') y act. 33 (1.500 m a 520 m cada minuto → '+tt('2,88 min')+').')+'</p>'),
   rev:[''],
   nota:'Verificado: 960 / 8 = 120 s; A162.32 c) 8 / 50 = 0,16 h (= 9,6 min); A162.33 1.500 / 520 = 2,88 min (cálculos de la unidad, B2c y B3a). t = s/v por proporcionalidad (decisión del docente, diseño §1; F4: el triángulo mágico es representación a evitar). ⚠ Los datos (960 m a 8 m/s) son los de A156.15, que vuelve en la práctica de hoy: allí el foco es el método de 4 pasos y el paso a minutos [VERIFICAR con el docente si prefiere otros datos aquí, p. ej. 800 m → 100 s]. Enlaza con los deberes de B2c que ya pedían t = s/v por proporcionalidad.'}})(),

  (()=>{const L=[{q:('R156.II. Un coche va a '+vv('100 km/h')+' constantes. ¿Cuánto tarda en recorrer los '+ss('250 km')+' que le separan de la costa?'),pasos:[
       'datos: '+vv('v = 100 '+kmhU)+' ; '+ss('s = 250 '+kmU)+' ; '+tt('t = ?'),
       'fórmula: '+FT(),
       'sustituir: '+tt('t')+' = '+fr(ss('250 '+X(kmU)),vv('100 '+X(kmU)+'/'+hU)),
       'resolver: '+tt('t = 2,5 '+hU)],fin:tt('2,5 '+hU)}];
   return{id:'b3-resuelto',sub:'4.1',ep:'4.1',parte:1,kick:K41,titulo:'Resuelto paso a paso',min:3,solo:1,ej:L,ejHasta:0,
   g:['Ejercicio resuelto II del libro (p. 156), con el método de siempre: datos, fórmula, sustituir y resolver. Antes de cada «Paso ▶», que digan qué toca. En los datos, la incógnita con interrogación: t = ?',
      'Resultado: 2,5 h. Fijaos en las unidades: km entre km/h; los km se tachan y queda h. Por eso no hace falta cambiar unidades: van a juego (km, km/h y h). Si una viniera en m y otra en km/h, habría que pasar antes.'],
   cuerpo:(r,st)=>tarjE(L,r,st,1)+oc(r>=1,'<p class="box" style="font-size:1.35rem">'+('Unidades a juego: '+ss('km')+' con '+vv('km/h')+' → '+tt('h')+'; '+ss('m')+' con '+vv('m/s')+' → '+tt('s')+'.')+'</p>'),
   rev:[''],
   nota:'Verificado: 250 / 100 = 2,5 h (cálculos de la unidad, control R156.II). Ejemplo de la copia 3.1.1. Método de 4 pasos del proyecto, igual que el libro (datos, fórmula, operaciones). Las unidades se tachan en la fracción (km/km). Error típico (F4): mezclar unidades (m con km/h); dar 2,5 sin unidad. Dónde es fácil equivocarse al explicar: decir que 2,5 h son 2 h 50 min (son 2 h 30 min; enlaza con B2c).'}})(),

  {id:'b3-copia1',sub:'4.1',ep:'4.1',parte:1,kick:'4-4.1. Al cuaderno',titulo:'El movimiento rectilíneo uniforme',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar: qué es un MRU, cómo se calcula la distancia y cómo el tiempo, y por qué las unidades tienen que ir a juego.',
      'Al cuaderno: la copia 4.1.1, tres líneas y el ejemplo del coche. Tres minutos. Colores: distancia en negro, tiempo en naranja y velocidad en morado (pueden usar dos bolígrafos). Lo demás está en pantalla y en el libro.'],
   cuerpo:'<p class="xl" style="font-size:2.6rem;text-align:center">'+FS()+'&emsp;&emsp;'+FT()+'</p>'+
     '<p class="xl" style="text-align:center">'+MRU+': trayectoria recta y velocidad constante'+'</p>'+
     '<p class="muted" style="text-align:center">'+'km con km/h y h<br>m con m/s y s'+'</p>',
   cmin:4,
   cuad:C('4.1.1 El movimiento rectilíneo uniforme (MRU)',[
       ['MRU',['trayectoria recta',(vv('velocidad constante')+' (distancias iguales en tiempos iguales)')]],
       ['Ecuación',[ss('distancia')+': '+FS(),tt('tiempo')+': '+FT()]],
       ['Unidades a juego',['km con km/h y h','m con m/s y s']]],
     figCopA()+'<p class="xl" style="font-size:1.7rem">'+vv('v = 100 '+kmhU)+', '+ss('s = 250 '+kmU)+' → '+tt('t')+' = '+ss('250 '+kmU)+' / '+vv('100 '+kmhU)+' = '+tt('2,5 '+hU)+'</p>'),
   nota:'Verificado: 250 / 100 = 2,5 h; cuadros del alumno con traducción: 5 × 12 = 60 m; 100 / 50 = 2 h; 1.500 / 3 = 500 s; 200 / 25 = 8 m/s (cálculos de la unidad, B3a). Copia 4.1.1 (esquema C, diseño §3): tres conceptos + ejemplo; cmin 3 = techo de la app (APP.cmin.sesion), sin aviso. Única copia de B3a. Pantalla de copia propia (min 0 + cmin 3). Colores con significado también en la copia. En la 3.ª fila de cuadEj, el paso 1,5 km = 1.500 m va delante a propósito (unidades a juego).'},

  (()=>{const L=[
     {q:('Act. 15 (p. 156). Un atleta corre a '+vv('8 m/s')+'. ¿Cuánto tarda en recorrer '+ss('960 m')+'? En segundos y en minutos.'),
      pasos:P4t('960 '+mU,'8 '+msU,'120 '+sU).concat([('en minutos: '+tt('120 s')+' : 60 = '+tt('2 min'))]),fin:tt('120 '+sU+' = 2 '+minU)},
     {q:('Act. 17 (p. 156). Luis está a '+ss('0,5 km')+' de su hermana. ¿Cuánto tarda en oír su grito? (sonido: '+vv('340 m/s')+')'),
      pasos:[('unidades a juego: '+ss('0,5 km = 500 m')),
        'fórmula: '+FT(),
        'sustituir: '+tt('t')+' = '+ss('500 '+mU)+' / '+vv('340 '+msU),
        'resolver: '+tt('t ≈ 1,47 '+sU)],fin:tt('≈ 1,47 '+sU)}];
   return{id:'b3-practica',sub:'practica',ep:'4.1',parte:1,kick:'4.1. Práctica',titulo:'Práctica paso a paso',min:8,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Dos actividades del libro, una a una con «Paso ▶». a) La 15: con los cuatro pasos y, al final, a minutos (1 min = 60 s). b) La 17: antes de la fórmula, mirad las unidades: la distancia viene en km y la velocidad en m/s. Antes de cada paso, que lo escriban en la libreta; luego lo destapas.',
      'Resultados con su unidad: 120 s = 2 min; ≈ 1,47 s. En la b), quien haya hecho 0,5 / 340 tiene 0,0015 «algo»: unidades que no van a juego. El sonido tarda menos de un segundo y medio en recorrer medio kilómetro: ¿razonable? Sí.'],
   cuerpo:(r,st)=>tarjE(L,r,st,2),
   rev:[''],
   nota:'Verificado: A156.15 960 / 8 = 120 s = 2 min; A156.17 500 / 340 = 25/17 ≈ 1,47 s (cálculos de la unidad, B3a). Las dos son t = s/v; la b) obliga a poner unidades a juego (0,5 km = 500 m, error típico de F4: mezclar m y km). Método de 4 pasos; en la b) el paso de datos se sustituye por «unidades a juego» (los datos están en el enunciado). Tiempo: 2 tarjetas × 5 y 4 pasos en 8 min nominales. A156.16 (115 km/h durante 500 m) queda para casa: necesita pasar km/h a m/s antes.'}})(),

  {id:'b3-bisagra',sub:'4.1',ep:'4.1',parte:1,kick:'4.1. ¿Seguimos?',titulo:'60 m en 10 s',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: un cuerpo con MRU recorre 60 m en 10 s. ¿Cuánto recorre en 30 s? Opciones A, B, C y D. Que piensen y hagan la cuenta en la libreta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta C, 180 m: va a 6 m/s y en 30 s recorre 6 × 30 = 180 m; o, sin fórmula, el triple de tiempo, el triple de distancia. Distractores: A, 6 m, da la velocidad y no la distancia; B, 2 m, divide 60 entre 30; D, 90 m, suma 60 + 30. Si muchos fallan, volver a la tabla de la pelota antes de cerrar.'],
   cuerpo:r=>'<p class="preg">'+'Un cuerpo con MRU recorre <b>60 m en 10 s</b>. ¿Cuánto recorre en <b>30 s</b>?'+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>A)</b> 6 '+mU+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>B)</b> 2 '+mU+'</p>'+
     '<p class="xl" style="font-size:1.5rem">'+OK(r>=1,'<b>C)</b> 180 '+mU)+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>D)</b> 90 '+mU+'</p>'+
     oc(r>=1,'<p class="box">'+vv('v')+' = '+ss('60 '+mU)+' / '+tt('10 '+sU)+' = '+vv('6 '+msU)+' → '+ss('s')+' = '+vv('6 '+msU)+' × '+tt('30 '+sU)+' = '+ss('180 '+mU)+'; el triple de tiempo, el triple de distancia'+'</p>'),
   rev:[''],
   nota:'Verificado: v = 60/10 = 6 m/s; 6 × 30 = 180 m; distractores 6 (la velocidad), 60/30 = 2, 60 + 30 = 90 (cálculos de la unidad, B3a). Bisagra del diseño (§4). A delata confundir velocidad y distancia; B, invertir la proporción; D, sumar datos sin modelo. Formativa: no se registra. Si más de un tercio falla, repetir la tabla de «¿Cuánto recorre?» al empezar B3b.'},


  /* ===================== B3b — La gráfica s-t (p. 157 y A158.19) — parte 2 ===================== */

  (()=>{const L=[{q:'Q157.1 a). ¿Qué magnitud va en cada eje?',pasos:[
       ('horizontal (abscisas): el '+tt('tiempo t')+', la variable independiente: pasa solo'),
       ('vertical (ordenadas): la '+ss('distancia recorrida s')+', que depende del tiempo')]}];
   return{id:'b3b-ejes',sub:'4.2',ep:'4.2',parte:2,kick:K42,titulo:'¿Qué va en cada eje?',min:3,solo:1,ej:L,ejHasta:0,
   g:['Recuadro inicial del libro (Q157.1): un tren va a 90 km/h constantes y apuntamos la distancia que lleva recorrida cada hora. Antes de dibujar: ¿qué magnitud va en el eje horizontal y cuál en el vertical? Que lo decidan por parejas, 30 segundos. «Paso ▶»: el horizontal. Otro «Paso ▶»: el vertical.',
      'El tiempo pasa solo: no depende de nada, es la variable independiente, y va en horizontal. La distancia depende del tiempo y va en vertical. Siempre con la unidad en el eje: t (h), s (km).'],
   cuerpo:(r,st)=>{const n=nk(L,0,r,st);return dos(figEjes(n),tarjE(L,r,st,1,[null])+
     '<div class="ud-tab b3t" style="margin-top:.6rem">'+tb([['<th>'+tt('t ('+hU+')')+'</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td>'],['<th>'+ss('s ('+kmU+')')+'</th><td>0</td><td>90</td><td>180</td><td>270</td><td>360</td>']])+'</div>'+
     oc(r>=1,'<p class="box" style="font-size:1.3rem">'+'Horizontal = abscisas = variable independiente. Vertical = ordenadas = variable dependiente. Siempre con unidades.'+'</p>'),'0 1 560px')},
   rev:[''],
   nota:'Verificado: tabla de Q157.1 (0, 90, 180, 270 y 360 km a 0-4 h; 90 × t) (cálculos de la unidad, B3b). Q157.1 a) y margen de la p. 157 (abscisas = variable independiente). Tabla de 6 columnas en horizontal porque solo tiene 2 filas: en móvil cabe a 360 px (comprobado en la prueba del 17/11). Error típico (F4): poner el tiempo en vertical o ejes sin unidades. Dónde es fácil equivocarse al explicar: decir «la x y la y» sin nombrar la magnitud.'}})(),

  (()=>{const L=[{q:'Q157.1 b) y c). Predice: ¿qué forma tendrá la gráfica?',pasos:[
       'se dibuja: el tren avanza y el punto deja el trazo',
       'una <b>recta que sale del origen</b> (0, 0)']}];
   const p=(r,st)=>nk(L,0,r,st)>=1?4:0;
   return{id:'b3b-dibuja',sub:'4.2',ep:'4.2',parte:2,kick:K42,titulo:'La gráfica se dibuja',min:5,solo:1,ej:L,ejHasta:0,
   g:['Q157.1 b) y c). Antes de nada, que dibujen en la libreta, a mano alzada, cómo creen que será la gráfica con los puntos de la tabla. Después, «Paso ▶»: el tren avanza por la vía (arriba) y, a la vez, la gráfica se dibuja (abajo); cada hora aparece un punto de la tabla. Mirad que el tren y el punto van siempre a la misma altura… del eje horizontal.',
      'Sale una recta que pasa por el origen. ¿Por qué recta? Porque recorre distancias iguales en tiempos iguales: cada hora, 90 km más. ¿Por qué por el origen? Porque a las 0 h lleva 0 km. La gráfica s-t de un MRU es siempre una recta.'],
   cuerpo:(r,st)=>dos(figA6(p(r,st)),tarjE(L,r,st,1,[null])+
     '<div class="ud-tab b3t" style="margin-top:.6rem">'+tb([['<th>'+tt('t ('+hU+')')+'</th>'].concat([0,1,2,3,4].map(k=>'<td>'+k+'</td>')),['<th>'+ss('s ('+kmU+')')+'</th>'].concat([0,1,2,3,4].map(k=>'<td>'+(90*k)+'</td>'))])+'</div>'+
     oc(r>=1,'<p class="box" style="font-size:1.3rem">'+('La gráfica '+ss('s')+'-'+tt('t')+' de un MRU es una <b>recta</b>: la distancia es proporcional al tiempo.')+'</p>'),'0 1 780px'),
   anim:(el,r,st)=>A.corre('b3b-dibuja',p(r,st)?1:0,v=>v===1?{dur:9000,de:0,a:4,cada:x=>a6Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: (0, 0), (1, 90), (2, 180), (3, 270), (4, 360): s = 90 × t (cálculos de la unidad, B3b). Animación A6, la de más valor de la unidad (diseño §5): un tramo de 9 s con el primer Paso ▶; el tren arriba y el trazo abajo comparten la escala horizontal (el tren está encima del punto de la gráfica). El fotograma final es la figura fija (recta con los 5 puntos de la tabla), la misma que ven Cuaderno y Examen. Eje s en negro (distancia recorrida, diseño §1). Representación de F4 §4: tabla → puntos → recta. Dónde es fácil equivocarse al explicar: decir «la gráfica sube porque el tren sube»; aquí la vía es horizontal (pantalla siguiente).'}})(),

  (()=>{const L=[
     {q:'La vía es recta y horizontal, y la gráfica «sube». ¿Sube el tren una cuesta?',pasos:[(rojo('no')+': lo que sube es la '+ss('distancia recorrida')+', que crece con el '+tt('tiempo'))]},
     {q:('¿Cuánto ha recorrido a las '+tt('2 h')+'?'),pasos:[('desde '+tt('2 h')+' subo a la recta y miro el eje vertical: '+ss('180 km'))],fin:ss('180 '+kmU)},
     {q:('¿Cuándo lleva '+ss('270 km')+'?'),pasos:[('desde '+ss('270 km')+' voy a la recta y bajo al eje horizontal: '+tt('3 h'))],fin:tt('3 '+hU)}];
   return{id:'b3b-camino',sub:'4.2',ep:'4.2',parte:2,kick:K42,titulo:'¿Es el dibujo del camino?',min:3,solo:1,ej:L,ejHasta:0,
   g:['La trampa de las gráficas: la vía es recta y horizontal, pero la gráfica «sube». ¿El tren sube una cuesta? Que lo piensen. «Paso ▶» en a). Después, leer la gráfica punto a punto: b) a las 2 h; c) ¿cuándo lleva 270 km? Con el dedo en el monitor: del eje a la recta y de la recta al otro eje.',
      'Una gráfica no es una foto del camino: cada punto dice cuánto ha recorrido el tren en un instante. Para leerla, primero los ejes: qué hay en cada uno y en qué unidad.'],
   cuerpo:(r,st)=>{const g=[];if(nk(L,1,r,st))g.push([2,180]);if(nk(L,2,r,st))g.push([3,270]);
     return dos(figA6(4,{via:1,guias:g,mh:56}),tarjE(L,r,st,1)+oc(r>=1,'<p class="box" style="font-size:1.3rem;margin-top:.5rem">'+'La gráfica <b>no</b> es el dibujo del camino. Antes de leerla, mira qué hay en cada eje.'+'</p>'),'0 1 760px')},
   rev:[''],
   nota:'Verificado: a las 2 h, 90 × 2 = 180 km; 270 km a 270 / 90 = 3 h (cálculos de la unidad, «cifras de pantalla»). Concepción errónea de persistencia alta (F4): «la gráfica es un dibujo del camino»; remedio de F4: leer punto a punto («¿cuánto ha recorrido?»). Se pregunta «cuánto ha recorrido» y no «dónde está» porque el eje es la distancia recorrida (negro), no la posición (diseño §1). Guías de lectura: vertical en naranja (tiempo) y horizontal en negro (distancia). Figura fija, sin animación.'}})(),

  (()=>{const L=[
     {q:('R157.III. Con el punto '+ss('(10 s, 625 m)')+', ¿qué velocidad lleva?'),pasos:['leo: '+ss('s = 625 '+mU)+' ; '+tt('t = 10 '+sU),FVV()+' = '+ss('625 '+mU)+' / '+tt('10 '+sU)+' = '+vv('62,5 '+msU)],fin:vv('62,5 '+msU)},
     {q:('¿Y con el punto '+ss('(4 s, 250 m)')+'?'),pasos:['leo: '+ss('s = 250 '+mU)+' ; '+tt('t = 4 '+sU),FVV()+' = '+ss('250 '+mU)+' / '+tt('4 '+sU)+' = '+vv('62,5 '+msU)+': ¡lo mismo!'],fin:vv('62,5 '+msU)}];
   return{id:'b3b-velocidad',sub:'4.2',ep:'4.2',parte:2,kick:K42,titulo:'La velocidad en la gráfica',min:4,solo:1,ej:L,ejHasta:0,
   g:['Ejercicio resuelto III del libro (p. 157): ¿se puede calcular la velocidad con la gráfica? a) Leemos un punto: 625 m a los 10 s; v = s / t. b) Otro punto de la misma recta: 250 m a los 4 s. Antes de destapar la b), que apuesten: ¿saldrá más, menos o lo mismo?',
      'Lo mismo: 62,5 m/s. En un MRU, cualquier punto de la recta da la misma velocidad, porque la distancia es proporcional al tiempo. Truco práctico: elegir un punto que caiga justo en un cruce de la cuadrícula.'],
   cuerpo:(r,st)=>dos(figR(nk(L,0,r,st)>0,nk(L,1,r,st)>0),tarjE(L,r,st,1)+oc(r>=1,'<p class="box" style="font-size:1.3rem">'+('En un MRU, '+FVV()+' con <b>cualquier punto</b> de la recta: sale siempre la misma.')+'</p>'),'0 1 740px'),
   rev:[''],
   nota:'Verificado: 625/10 = 250/4 = 375/6 = 125/2 = 62,5 m/s (cálculos de la unidad, B3b). R157.III del libro (figura s-t de 0 a 10 s y 0 a 750 m, transcrita). El libro lo resuelve con un solo punto y dice que «cualquier intervalo» da lo mismo; la b) lo comprueba. Dónde es fácil equivocarse al explicar: leer el valor del eje en una marca que no cae en la recta. Error típico (F4): calcular la velocidad con la distancia de un punto y el tiempo de otro.'}})(),

  (()=>{const L=[{q:'Act. 19 c) (p. 158). ¿Qué representa la inclinación (pendiente) de cada recta?',pasos:[
       'se dibujan las dos: salen juntos del origen',
       ('en '+tt('1 h')+': el A sube '+ss('90 km')+' y el B, '+ss('45 km')),
       ('la pendiente es la '+vv('velocidad')+': más inclinada, más rápido')]}];
   const sv=(r,st)=>nk(L,0,r,st);
   return{id:'b3b-pendiente',sub:'4.2',ep:'4.2',parte:2,kick:K42,titulo:'Más inclinada, más rápido',min:5,solo:1,ej:L,ejHasta:0,
   g:['Actividad 19 del libro: dos trenes, A y B. Antes del primer paso: ¿cuál creen que irá más inclinado? «Paso ▶»: se dibujan las dos rectas a la vez. Otro «Paso ▶»: en una hora, cuánto sube cada una (los triángulos). El tercero: la conclusión.',
      'La inclinación, la pendiente, es lo que sube la recta en cada hora: la velocidad. A: 90 km cada hora, 90 km/h. B: 45 km cada hora, 45 km/h. Más inclinada, más rápido. Ojo: no es «más alta», es «más inclinada»; lo veremos en la bisagra.'],
   cuerpo:(r,st)=>{const v=sv(r,st);return dos(figA8(v>=1?4:0,v>=2?1:0),tarjE(L,r,st,1,[null])+
     oc(r>=1,'<p class="box" style="font-size:1.3rem">'+('La <b>pendiente</b> de la recta '+ss('s')+'-'+tt('t')+' es la '+vv('velocidad')+'. A: '+vv('90 km/h')+'; B: '+vv('45 km/h')+'.')+'</p>'),'0 1 760px')},
   anim:(el,r,st)=>A.corre('b3b-pendiente',sv(r,st),v=>v===1?{dur:8000,de:0,a:4,cada:x=>a8Pon(el,x,null)}:v===2?{dur:3000,de:0,a:1,cada:x=>a8Pon(el,4,x)}:null),
   rev:[''],
   nota:'Verificado: A 90 × t, B 45 × t; a las 4 h, 360 y 180 km; en 1 h, 90 y 45 km → 90 y 45 km/h (cálculos de la unidad, B3b y «cifras de pantalla»). [VERIFICAR figura: A158.19] rectas leídas de la transcripción (A por (4, 360), B por (4, 180)). Animación A8: tramo 1 (8 s) dibuja las dos rectas a la vez; tramo 2 (3 s) los triángulos de 1 h (A entre 1 y 2 h; B entre 2 y 3 h). Colores: el libro pinta A en rojo y B en azul; aquí A negro continuo y B gris discontinuo, porque el rojo es «incorrecto» y el azul es la posición (regla de colores). Dónde es fácil equivocarse al explicar: decir «más alta = más rápida» (la bisagra lo pone a prueba).'}})(),

  {id:'b3b-copia',sub:'4.2',ep:'4.2',parte:2,kick:'4.2. Al cuaderno',titulo:'La gráfica s-t del MRU',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar: qué va en cada eje, qué forma tiene la gráfica de un MRU y cómo se saca la velocidad.',
      'Al cuaderno: la copia 4.2.1, tres líneas y el ejemplo del tren de 90 km/h. Tres minutos. Si quieren, un dibujo pequeño de la recta al lado, a mano alzada. Colores: distancia en negro, tiempo en naranja, velocidad en morado.'],
   cuerpo:dos(figA6(4,{mh:44}),'<p class="xl" style="text-align:center">'+tt('t')+' en horizontal<br>'+ss('s')+' en vertical'+'</p>'+
     '<p class="xl" style="font-size:2.2rem;text-align:center">'+FVV()+'</p><p class="muted" style="text-align:center">'+'con cualquier punto de la recta'+'</p>','0 1 560px'),
   cmin:4,
   cuad:C('4.2.1 La gráfica s-t del MRU',[
       ['Ejes',[(tt('tiempo')+' en el eje horizontal'),(ss('distancia recorrida')+' en el eje vertical')]],
       ['MRU',['una recta que sale del origen']],
       [vv('Velocidad'),[FVV()+' con cualquier punto de la recta','más inclinada = más rápido']]],
     figCopS()+'<p class="xl" style="font-size:1.7rem">'+'la recta pasa por '+'('+tt('4 '+hU)+', '+ss('360 '+kmU)+') → '+vv('v')+' = '+ss('360 '+kmU)+' / '+tt('4 '+hU)+' = '+vv('90 '+kmhU)+'</p>'),
   nota:'Verificado: 360 / 4 = 90 km/h; cuadros del alumno con traducción: 40 / 5 = 8 m/s y 150 / 2 = 75 km/h (cálculos de la unidad, B3b). Copia 4.2.1 (esquema C, diseño §3): tres conceptos + ejemplo; cmin 3 = techo de la app (APP.cmin.sesion), sin aviso. Única copia de B3b. Pantalla de copia propia (min 0 + cmin 3). La figura de la pantalla es el fotograma final de A6 (sin animación aquí). El 4.º cuadEj (recta horizontal = parado) adelanta la copia 4.2.2 de B3c, como pide el diseño.'},

  (()=>{const L=[
     {q:('Act. 18 b) (p. 156). Luis apunta: '+ss('30 km')+' en '+tt('20 min')+', 60 km en 40 min… 150 km en 100 min. ¿Velocidad media, en km/h?'),pasos:[
       ('leo un punto de la tabla: '+ss('30 km')+' en '+tt('20 min')),
       FVV()+' = '+ss('30 '+kmU)+' / '+tt('20 '+minU)+' = '+vv('1,5 '+kmminU),
       'paso a km/h: '+fr(ss('1,5 '+kmU),tt('1 '+X(minU)))+' × '+fT('60 '+X(minU),'1 '+hU)+' = '+vv('90 '+kmhU)],fin:vv('90 '+kmhU)},
     {q:'Act. 19 a), b) y d) (p. 158). Trenes A y B de la gráfica.',pasos:[
       ('a) a las '+tt('2 h')+': A '+ss('180 km')+'; B '+ss('90 km')),
       'b) el A: en el mismo tiempo recorre más (su recta está más inclinada)',
       ('d) A: '+ss('360 km')+' / '+tt('4 h')+' = '+vv('90 km/h')+'; B: '+ss('180 km')+' / '+tt('4 h')+' = '+vv('45 km/h'))],fin:'A 90 y B 45 km/h'}];
   return{id:'b3b-practica',sub:'practica',ep:'4.2',parte:2,kick:'4.2. Práctica',titulo:'Práctica paso a paso',min:7,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Dos actividades, una a una con «Paso ▶». a) La 18 b) de los deberes: de paso corregimos la a): cada 20 minutos, 30 km más, así que sí es uniforme. Se toma un punto de la tabla y v = s / t; sale en km/min y lo pasamos a km/h con un factor (1 h = 60 min). b) La 19 a), b) y d), con la gráfica de los dos trenes (la del libro y la de la pantalla).',
      'Resultados: 90 km/h; A 180 y B 90 km a las 2 h; el A es más rápido; 90 y 45 km/h. Fijaos: la 18 y la 19 dan el mismo tren de 90 km/h, uno con tabla y otro con gráfica.'],
   cuerpo:(r,st)=>dos(figA8(4,0),tarjE(L,r,st,1,[null,null]),'0 1 600px'),
   rev:[''],
   nota:'Verificado: A156.18 b) 30/20 = 1,5 km/min = 90 km/h (también 150 km en 100 min y 120 km en 80 min dan 90 km/h); A158.19 a) 180 y 90 km, b) A, d) 360/4 = 90 y 180/4 = 45 km/h (cálculos de la unidad, B3b y «cifras de pantalla»). [VERIFICAR figura: A158.19]. La corrección de A156.18 a) (deberes de B3a) va dentro de esta pantalla (diseño §4). El paso de km/min a km/h usa un factor con minutos tachados (método de B2b). Figura: fotograma final de A8 sin triángulos (A negro continuo, B gris discontinuo). Tiempo: 2 tarjetas × 3 pasos en 7 min nominales.'}})(),

  {id:'b3b-bisagra',sub:'4.2',ep:'4.2',parte:2,kick:'4.2. ¿Seguimos?',titulo:'¿Cuál va más rápido?',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: dos trenes salen del origen. El tren 1 llega a 120 km en 2 h y el tren 2, a 150 km en 3 h. ¿Cuál va más rápido? Opciones A, B, C y D. Que piensen y hagan la cuenta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta B: el tren 1 va a 60 km/h y el 2, a 50 km/h. Su recta es más inclinada, aunque la del 2 acabe más arriba. Quien ha elegido A lee la gráfica como un dibujo («más alto = más rápido»); C confunde «recta» con «misma velocidad»; D no sabe sacar v de la s-t. Si muchos eligen A, volver a los triángulos de 1 h antes de cerrar.'],
   cuerpo:r=>dos(figBis(),'<p class="preg">'+'¿Cuál de los dos trenes va <b>más rápido</b>?'+'</p>'+
     '<p class="xl" style="font-size:1.4rem"><b>A)</b> '+'El tren 2, porque su recta acaba más arriba.'+'</p>'+
     '<p class="xl" style="font-size:1.4rem">'+OK(r>=1,'<b>B)</b> '+'El tren 1 (60 km/h frente a 50 km/h).')+'</p>'+
     '<p class="xl" style="font-size:1.4rem"><b>C)</b> '+'Van igual, porque las dos son rectas.'+'</p>'+
     '<p class="xl" style="font-size:1.4rem"><b>D)</b> '+'No se puede saber sin la gráfica v-t.'+'</p>'+
     oc(r>=1,'<p class="box">'+'Tren 1: '+ss('120 '+kmU)+' / '+tt('2 '+hU)+' = '+vv('60 '+kmhU)+'; '+'tren 2: '+ss('150 '+kmU)+' / '+tt('3 '+hU)+' = '+vv('50 '+kmhU)+'. '+'Más inclinada, más rápido; no «más alta».'+'</p>'),'0 1 600px'),
   rev:[''],
   nota:'Verificado: 120/2 = 60 km/h y 150/3 = 50 km/h (cálculos de la unidad, B3b). Bisagra del diseño (§4) con un cambio de nombre: el diseño llama A y B a los trenes; aquí «tren 1» y «tren 2» para que no se confundan con las letras de las opciones (la correcta es B = el tren 1). A delata «la gráfica es el dibujo» y «más alto = más rápido» (F4, persistencia alta); C, «recta = misma velocidad»; D, no relacionar pendiente y velocidad. Formativa: no se registra.'},

  /* ===================== B3c — La gráfica v-t y lectura por tramos (p. 158 y A162.36) — parte 3 (19/11/2026; diseño §2; A7) ===================== */

  (()=>{const L=[{q:'Predice: el tren va siempre a 90 km/h. ¿Qué forma tendrá su gráfica v-t?',pasos:[
       ('a las 0, 1, 2, 3 y 4 horas la velocidad es '+vv('90 km/h')+': cinco puntos a la misma altura'),
       'los cinco puntos están alineados: una <b>recta horizontal</b>']}];
   const pre=('Predice: el tren va siempre a '+vv('90 km/h')+'. ¿Qué forma tendrá su gráfica '+vtT()+'?');
   const fin=('La gráfica '+vtT()+' de un MRU es una <b>recta horizontal</b>: la velocidad no cambia.');
   return{id:'b3c-forma',sub:'4.2',ep:'4.2',parte:3,kick:K42,titulo:'¿Qué forma tendrá?',min:3,solo:1,ej:L,ejHasta:0,
   g:['Gráfica velocidad-tiempo (p. 158). Primero los ejes: el tiempo, en horizontal; la velocidad, en vertical (el eje, en morado). Que dibujen en la libreta cómo creen que será la gráfica de un tren que va siempre a 90 km/h; que alguien explique su dibujo. «Paso ▶»: aparecen los cinco puntos (cada hora, 90 km/h). Otro «Paso ▶»: la recta.',
      'Una recta horizontal: la velocidad no cambia, así que la altura es siempre la misma. Ojo: no es el dibujo del camino (la vía sigue siendo recta y horizontal). Si alguien ha dibujado una recta que sube, ha dibujado la s-t: pregúntale qué hay en cada eje.'],
   cuerpo:(r,st)=>'<div class="b3sc">'+figVT(nk(L,0,r,st))+'</div>'+linea(L,r,st,pre,fin),
   rev:[''],
   nota:'Verificado: velocidad 90 km/h en cada instante: puntos (0, 90), (1, 90), (2, 90), (3, 90) y (4, 90); eje vertical de 0 a 120 km/h (cálculos de la unidad, B3c). Predecir antes de ver (canon §4). Eje v en morado y t en naranja. Figura fija por pasos, sin animación. Error típico (F4): dibujar la v-t como una recta que sube (confundirla con la s-t). Dónde es fácil equivocarse al explicar: pasar de la s-t a la v-t sin decir que cambia el eje vertical.'}})(),

  (()=>{const L=[{q:'El mismo tren, en las dos gráficas.',pasos:[
       ('el tren avanza: la '+stS()+' sube y la '+vtT()+' se queda horizontal'),
       ('en la '+stS()+' la recta sube '+ss('90 km')+' cada hora; en la '+vtT()+' la velocidad vale '+vv('90 km/h')+' siempre'),
       ('libro, p. 158: con '+vv('60 m/s')+' la '+vtT()+' es una horizontal en 60; recorre '+ss('60 m')+' cada segundo')]}];
   const pre=('El mismo tren a '+vv('90 km/h')+', dibujado en dos gráficas. ¿Qué cambia en cada una?');
   const fin=('Un MRU: la '+stS()+' es una recta inclinada y la '+vtT()+' es una recta horizontal.');
   const p=(r,st)=>nk(L,0,r,st)>=1?4:0;
   return{id:'b3c-dos',sub:'4.2',ep:'4.2',parte:3,kick:K42,titulo:'Las dos gráficas a la vez',min:5,solo:1,ej:L,ejHasta:0,
   g:['El mismo tren de antes, a 90 km/h, en dos gráficas a la vez. Pregunta previa: ¿qué creéis que cambia de una a otra? «Paso ▶»: el tren avanza (9 s). Mirad las dos a la vez: la de la izquierda sube y la de la derecha se queda a la misma altura. Segundo «Paso ▶»: qué mide cada una. Tercer «Paso ▶»: el ejemplo del libro, 60 m/s.',
      'La misma velocidad constante se ve de dos formas: en la s-t, la inclinación de la recta es la velocidad; en la v-t, la altura de la recta es la velocidad. Por eso la v-t del MRU es horizontal. Con 60 m/s, la v-t es una horizontal en 60 y cada segundo se recorren 60 m.'],
   cuerpo:(r,st)=>'<div class="b3sc">'+figA7(p(r,st)?4:0)+'</div>'+linea(L,r,st,pre,fin),
   anim:(el,r,st)=>A.corre('b3c-dos',p(r,st)?1:0,v=>v===1?{dur:9000,de:0,a:4,cada:x=>a7Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: s = 90 × t da 45, 135, 225 y 360 km a 0,5; 1,5; 2,5 y 4 h; v = 90 km/h en todo instante; 60 m/s → 60 m cada segundo y 240 m en 4 s (cálculos de la unidad, B3c). Animación A7 (diseño §5): un tramo de 9 s con el primer Paso ▶. Las dos gráficas van en la misma SVG (s-t a la izquierda, v-t a la derecha) con dos llamadas a UDH.A.ejes: no hizo falta tocar el motor. Eje v en morado; el punto amarillo recorre las dos rectas a la vez. El fotograma final es la figura fija. El ejemplo del libro (60 m/s) va solo en el tercer paso, para no cambiar la figura. Dónde es fácil equivocarse al explicar: decir que «las dos rectas son la misma»; una sube y la otra es horizontal, y la velocidad es lo que las une.'}})(),

  (()=>{const L=[{q:'Dos rectas horizontales.',pasos:[
       ('en la '+stS()+' la horizontal es <b>reposo</b>: la distancia no cambia mientras pasa el tiempo'),
       ('en la '+vtT()+' la horizontal es <b>MRU</b>: la velocidad es constante y el móvil sí se mueve')]}];
   const pre='Las dos gráficas tienen una recta horizontal. ¿Significan lo mismo?';
   const fin='';
   return{id:'b3c-trampa',sub:'4.2',ep:'4.2',parte:3,kick:K42,titulo:'La trampa de la horizontal',min:4,solo:1,ej:L,ejHasta:0,
   g:['Dos gráficas con una recta horizontal. Pregunta: ¿significan lo mismo? Que lo decidan por parejas, 20 segundos; cuenta las manos de «sí» y de «no» antes de destapar nada. «Paso ▶»: se resalta la de la izquierda (s-t): el móvil sube 60 km en la primera hora y luego se queda parado; la distancia no cambia. Otro «Paso ▶»: la de la derecha (v-t): la velocidad es 60 km/h en todo momento; el móvil sí se mueve.',
      'La misma forma, horizontal, significa cosas distintas según el eje: en la s-t, parado; en la v-t, MRU. Por eso, siempre, antes de leer una gráfica, mirad qué hay en cada eje. Esta es la concepción errónea más persistente de la unidad.'],
   cuerpo:(r,st)=>'<div class="b3sc">'+figH(r>=1?0:nk(L,0,r,st))+'</div>'+(r>=1?'<div style="max-width:46rem;margin:.6rem auto 0">'+cajaRegla()+'</div>':linea(L,r,st,pre,fin)),
   rev:[''],
   nota:'Verificado: s-t, 60 km en 1 h (60 km/h) y parado hasta las 4 h; v-t horizontal en 60 km/h; con ese valor, en 4 h serían 240 km (cálculos de la unidad, B3c). Concepción errónea F4: «recta horizontal = no se mueve», también en v-t (persistencia media). Se pone el mismo valor (60) en las dos para que se vea que la forma es igual y el significado, distinto. La s-t no es una horizontal pura desde el origen: sube 1 h y se para, porque la distancia recorrida no puede valer 60 km en el instante 0. Resaltado amarillo = gráfica en curso. Figura fija, sin animación. Dónde es fácil equivocarse al explicar: decir «horizontal = parado» sin nombrar el eje.'}})(),

  {id:'b3c-copia',sub:'4.2',ep:'4.2',parte:3,kick:'4.2. Al cuaderno',titulo:'s-t frente a v-t',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar, fila a fila: s-t inclinada, MRU; s-t horizontal, parado; v-t horizontal, MRU, y el móvil sí se mueve. Y la regla, arriba a la derecha: mirad los ejes antes de decidir.',
      'Al cuaderno: la copia 4.2.2, cada caso en su renglón, y el ejemplo del tren con sus dos gráficas (la s-t sube hasta 360 km en 4 h; la v-t es horizontal en 90 km/h). Siete minutos. Colores: s en negro, t en naranja y v en morado. Las gráficas, a mano alzada.'],
   cuerpo:(()=>{const f=(t,k,v)=>'<div style="display:flex;align-items:center;gap:1.4rem;white-space:nowrap">'+mg(t,k)+'<span style="font-size:1.6rem;color:#475569">→</span><span style="font-size:1.2rem;font-weight:700">'+v+'</span></div>';
     return'<div class="b3c2" style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);column-gap:2rem;align-items:start"><div style="display:flex;flex-direction:column;gap:.6rem">'+f('sI',stS()+', recta inclinada',MRU)+f('sH',stS()+', recta horizontal','parado')+f('vH',vtT()+', recta horizontal',MRU+': sí se mueve')+'</div><div style="display:flex;flex-direction:column;align-items:stretch;padding-top:.3rem">'+cajaRegla()+'</div></div>'})(),
   cmin:7,
   cuad:C('4.2.2 s-t frente a v-t',[
       [mg('sI',stS()+', recta inclinada'),['<span style="font-size:1.2rem;font-weight:700">'+MRU+'</span>']],
       [mg('sH',stS()+', recta horizontal'),['<span style="font-size:1.2rem;font-weight:700">parado</span>']],
       [mg('vH',vtT()+', recta horizontal'),['<span style="font-size:1.2rem;font-weight:700">'+MRU+'</span>','<span style="font-size:1.2rem;font-weight:700">sí se mueve</span>']]],
     ejTren(),{regla:cajaRegla(lineaRegla),arriba:1}),
   nota:'Verificado: cuadEj del alumno con traducción: 30 × 3 = 90 m y 12 × 2,5 = 30 m (cálculos de la unidad, B3c). Copia 4.2.2 (esquema C, diseño §3), contraste completo en tres filas paralelas, una por caso (decisión del docente, 19/11); el ejemplo es el tren de 90 km/h en las dos gráficas. Única copia de B3c. Pantalla de copia propia (min 0 + cmin 7). Cada fila de la pantalla lleva su mini gráfica con los ejes rotulados (s negro, v morado, t naranja). Rediseño 16:9 (10/12/2026, a petición del docente): la regla «Mira los ejes antes de decidir» va en caja, arriba a la derecha, separada por una línea del ejemplo (o.regla en cuadHTML); el ejemplo del tren (90 km/h, 4 h = 360 km) lleva sus dos gráficas, s-t y v-t. cmin 7 (antes 5; +2 por las dos gráficas) supera el techo (APP.cmin.sesion), aceptado (M4 §7.2); estimación [INFERENCIA]: 5 gráficas a mano alzada ≈ 0,75 min cada una más el texto; el docente fija el valor con tiempo real. La pantalla 127 muestra la misma regla.'},

  (()=>{const L=[{q:'A162.36 a), b) y c). Lectura por tramos.',pasos:[
       '<b>OA</b>: MRU. '+vv('v')+' = '+fV('9 '+kmU,'1 '+hU)+' = '+vv('9 '+kmhU),
       '<b>AB</b>: MRU, más inclinado. '+vv('v')+' = '+fV('16 '+kmU,'1 '+hU)+' = '+vv('16 '+kmhU),
       '<b>BC</b>: parado. '+vv('v = 0 '+kmhU)+' durante '+tt('0,5 '+hU)]}];
   const pre=('Un ciclista; en el eje vertical va su '+pos('posición')+'. ¿Qué hace en cada tramo?');
   const fin='Tramo inclinado: MRU (más inclinado, más rápido). Tramo horizontal: parado.';
   return{id:'b3c-tramos',sub:'4.2',ep:'4.2',parte:3,kick:'4.2. Leer por tramos',titulo:'Leer una gráfica por tramos',min:7,solo:1,ej:L,ejHasta:0,
   g:['A162.36 del libro (p. 162): la gráfica posición-tiempo de un ciclista. Primero los ejes, que lo digan ellos: horizontal, el tiempo; vertical, la posición, en azul (aquí el eje no es la distancia recorrida). El punto A está aproximadamente en (1 h, 9 km) [VERIFICAR figura: A162.36]. «Paso ▶», a): tramo OA, recta inclinada, MRU; sube 9 km en 1 h, v = 9 km/h. Siguiente paso, b): tramo AB, sube 16 km en 1 h: 16 km/h; más inclinado, más rápido. Siguiente paso, c): tramo BC, horizontal: parado durante 0,5 h (de 2 h a 2,5 h).',
      'Solo en voz alta, sin escribirlo: el tramo final, de vuelta, baja 25 km en 1,5 h; son unos 16,7 km/h de rapidez (no usamos el signo). Lo que se lee: tramo inclinado, MRU; tramo horizontal, parado. Siempre con el dedo en el monitor: del tramo a los dos ejes.'],
   cuerpo:(r,st)=>'<div class="b3sc">'+figCic(r>=1?4:nk(L,0,r,st),'tramos')+'</div>'+linea(L,r,st,pre,fin),
   rev:[''],
   nota:'Verificado: OA 9 km / 1 h = 9 km/h; AB 16 km / 1 h = 16 km/h; BC, horizontal de 2 h a 2,5 h: 0,5 h parado; vuelta (solo oral) 25 km / 1,5 h ≈ 16,7 km/h (cálculos de la unidad, B3c). [VERIFICAR figura: A162.36]: el punto A se lee ≈ (1 h, 9 km) en la transcripción; de él dependen los resultados de a) y b) (9 y 16 km/h), no el de d) (pantalla siguiente). Eje vertical en azul #1d4ed8: aquí la magnitud es la posición (diseño §1) y no la distancia recorrida; el libro lo rotula s. Resaltado amarillo = tramo en curso; triángulos de lectura con el tiempo en naranja y la distancia en negro. Figura fija. Es la pantalla más exigente de lectura (7 min nominales). Dónde es fácil equivocarse al explicar: decir que «BC es MRU» (la velocidad es 0: está parado) o leer el tiempo de BC como 2,5 h en vez de 0,5 h.'}})(),

  (()=>{const L=[{q:'A162.36 d). Velocidad media de todo el recorrido.',pasos:[
       'distancia total: '+ss('9 + 16 + 0 + 25 = 50 '+kmU)+' (ida y vuelta)',
       'tiempo total: '+tt('4 '+hU)+' (de 0 h a 4 h)',
       vv(VM)+' = '+fr(ss('50 '+kmU),tt('4 '+hU))+' = '+vv('12,5 '+kmhU)]}];
   const pre=('La '+vv('velocidad media')+' de todo el recorrido: ¿cuánto recorre en total y cuánto tarda?');
   const fin=('Velocidad media del recorrido: distancia total entre tiempo total, '+vv('12,5 km/h')+'.');
   return{id:'b3c-media',sub:'4.2',ep:'4.2',parte:3,kick:'4.2. Velocidad media',titulo:'Velocidad media del recorrido',min:4,solo:1,ej:L,ejHasta:0,
   g:['A162.36 d): la velocidad media en todo el recorrido. Recordad la copia 3.1.2: distancia total entre tiempo total; no la media de las velocidades de los tramos. «Paso ▶»: en la gráfica aparece la distancia de cada tramo (9, 16, 0 y 25 km) y sumamos 50 km (25 km de ida y 25 de vuelta). Otro «Paso ▶»: el tiempo total, 4 h. Tercero: la división.',
      'Resultado: 50 km / 4 h = 12,5 km/h. Ojo: el desplazamiento sería 0 (vuelve al punto de partida), pero la distancia recorrida es 50 km: aquí se usa la distancia, como en la copia 2.3.1. Y el resultado no depende del valor exacto de A: OA + AB siempre suman 25 km (hasta B).',
      'Al cuaderno: la copia 4.2.3, la gráfica de la página con sus cinco puntos (O, A, B, C y el final), los tres pasos y el resultado. La gráfica, a mano alzada; los números, en su color. Cinco minutos. Para decir en voz alta, sin escribirlo: no se hace la media de las velocidades de los tramos.'],
   cuerpo:(r,st)=>'<div class="b3sc">'+figCic(r>=1?3:nk(L,0,r,st),'media')+'</div>'+linea(L,r,st,pre,fin),
   rev:[''],
   cmin:5,
   cuad:CP('4.2.3 Velocidad media desde la gráfica',[
       ['Suma las distancias de todos los tramos.','<p>'+ss('9 + 16 + 0 + 25 = 50 '+kmU)+'</p>'],
       ['Lee el tiempo total en el eje t.','<p>'+tt('4 '+hU)+'</p>'],
       ['Divide: distancia total entre tiempo total.','<p>'+vv(VM)+' = '+fr(ss('50 '+kmU),tt('4 '+hU))+' = '+vv('12,5 '+kmhU)+'</p>']],
     figCic(2,'media')),
   nota:'Verificado: 9 + 16 + 0 + 25 = 50 km; tiempo total 4 h; 50 / 4 = 12,5 km/h; no depende de A porque OA + AB = 25 km (cálculos de la unidad, B3c). [VERIFICAR figura: A162.36]: d) no depende del punto A. Se usa la distancia recorrida (50 km), no el desplazamiento (0), como en la copia 3.1.2 y en el bloque 1. Error típico (F4): hacer la media de las velocidades de los tramos o dividir 25 km entre 4 h. Dónde es fácil equivocarse al explicar: llamar «velocidad media» a 0 km/h (desplazamiento entre tiempo). Copia 4.2.3 (10/12/2026, a petición del docente): ejemplo resuelto de esta pantalla (algoritmo CP, tres pasos + la gráfica de la página con O, A, B, C y el final); cmin 5 supera el techo (APP.cmin.sesion), aceptado (M4 §7.2); estimación [INFERENCIA]: gráfica con cinco puntos y rótulos ≈ 3 min más tres líneas ≈ 2 min.'}})(),

  {id:'b3c-bisagra',sub:'4.2',ep:'4.2',parte:3,kick:'4.2. ¿Seguimos?',titulo:'¿Qué hace el coche?',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: la gráfica v-t de un coche es una recta horizontal en 20 m/s durante 5 s. ¿Qué hace el coche? Opciones A, B, C y D. Que piensen y hagan la cuenta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta B: va a 20 m/s constantes y recorre 100 m. Quien elige A confunde la v-t con la s-t («horizontal = parado»): pregúntale qué hay en cada eje. C y D: en la gráfica la velocidad no cambia, así que ni frena ni acelera. Si muchos eligen A, volver a la pantalla de la trampa antes de cerrar.'],
   cuerpo:r=>dos('<div class="b3sc">'+figBisC()+'</div>','<p class="preg">'+('La gráfica '+vtT()+' de un coche es una recta horizontal en '+vv('20 m/s')+' durante '+tt('5 s')+'. ¿Qué hace el coche?')+'</p>'+
     '<p class="xl" style="font-size:2rem"><b>A)</b> '+'Está parado.'+'</p>'+
     '<p class="xl" style="font-size:2rem">'+OK(r>=1,'<b>B)</b> '+'Va a 20 m/s constantes y recorre 100 m.')+'</p>'+
     '<p class="xl" style="font-size:2rem"><b>C)</b> '+'Frena.'+'</p>'+
     '<p class="xl" style="font-size:2rem"><b>D)</b> '+'Acelera.'+'</p>'+
     oc(r>=1,'<p class="box" style="font-size:1.7rem">'+('Horizontal en la '+vtT()+': velocidad constante (MRU). ')+ss('s')+' = '+vv('20 '+msU)+' × '+tt('5 '+sU)+' = '+ss('100 '+mU)+'.</p>'),'0 1 640px'),
   rev:[''],
   nota:'Verificado: 20 × 5 = 100 m (cálculos de la unidad, B3c). Bisagra del diseño (§4). A delata la concepción errónea «recta horizontal = no se mueve» (F4, persistencia media); C y D, no leer el eje de velocidad. Sirve como modelo del ítem de argumentación del examen (regla 6.7): una afirmación de un compañero ficticio («la recta es horizontal, luego el coche está parado») y la justificación con el modelo. Formativa: no se registra.'},

 ]});
})();
