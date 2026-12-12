/* UD3 FyQ — Bloque 4 — La aceleración y las gráficas con aceleración constante (epígrafes 5, 5.1, 5.2 y 6 del libro, págs. 159-161, más A163.42 y A163.45) — 19/11/2026 (F3)
   Diseño cerrado: claude/Diseno_B4_UD3_FyQ_2026-11-19.md; reglas: claude/Reglas_desatendido_UD3_FyQ_2026-11-19.md. Dos sesiones en este archivo:
   B4a (parte 1, p. 159: la aceleración, sus unidades y su signo, solo con m/s; 35 + 3 min de copia) y B4b (parte 2, pp. 160-161 y A163.45: problemas con cambio de km/h a m/s
   y gráficas del MRUA; 33 + 3 min de copia).
   Colores: aceleración cian oscuro #0e7490 (nuevo, diseño §1: letra a, palabra «aceleración», m/s² y pendiente de la v-t); velocidad morado (v₀ y v); tiempo naranja;
   distancia recorrida s en negro; gris para la recta del MRU de comparación; verde/rojo solo para correcto/incorrecto.
   Notación: v₀ = velocidad inicial y v = velocidad final (el libro escribe vᵢ y v_f; se dice en voz alta en la pantalla de la definición).
   Animaciones (UDH.A del motor, sin cambios en el motor): A11 (dos velocímetros), A12 (velocidad alta y aceleración cero), A13a (estela del MRUA) y A13b (gráficas del MRUA).
   Ayudantes copiados de b3.js (fracciones, tachado, miles, unidades, svg, txt, tarjE, ejesST, linea…), con CSS propio (b4css). Nada del motor se toca.
   Guion (g) y notas, solo en español. Sin marca de adaptaciones (Adap_FyQ_estado.md: marca_significa = ninguno). Cuentas: calculos_UD3.py, sección B4 y «cifras de pantalla de b4.js». */
(function(){
'use strict';
const {C,T,A}=window.UDH;
const {tb,idxB,mag,ES}=UDH.L;
const K=(window.APP&&APP.colores)||{};
const CT=K.tiempo||'#c2410c',CV=K.velocidad||'#7e22ce',CA='#0e7490',NG='#000',AX='#475569',TX='#334155',OSC='#111827',GB='#64748b',GRIS='#94a3b8',AMA='#f2b705';
const tt=h=>mag('tiempo',h),vv=h=>mag('velocidad',h),ss=h=>'<b style="color:'+NG+'">'+h+'</b>',aa=h=>'<b style="color:'+CA+'">'+h+'</b>';
const U=k=>k;
const N=A.n;
const kmU=U('km'),mU=U('m'),hU=U('h'),sU=U('s'),kmhU=U('km/h'),msU=U('m/s'),ms2U=U('m/s²');
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const dos=(fig,txt,fb)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:center"><div style="flex:'+(fb||'0 1 auto')+';max-width:100%">'+fig+'</div><div style="flex:1 1 300px;min-width:260px">'+txt+'</div></div>';
const svg=(w,h,inner,lab,mh)=>'<svg class="ud-an" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" preserveAspectRatio="xMinYMid meet" style="display:block;width:100%;max-width:'+Math.round(w*1.3)+'px;max-height:'+(mh||50)+'vh;height:auto">'+inner+'</svg>';
const svgC=(w,h,inner,lab,mh)=>svg(w,h,inner,lab,mh).replace('xMinYMid','xMidYMid').replace('display:block;','display:block;margin:0 auto;');
const txt=(x,y,t,o)=>{o=o||{};return'<text'+(o.k?' class="'+o.k+'"':'')+' x="'+x+'" y="'+y+'" font-size="'+(o.s||26)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||TX)+'"'+(o.b?' font-weight="700"':'')+(o.v===false?' visibility="hidden"':o.v===true?' visibility="visible"':'')+'>'+t+'</text>'};
const lin=(x1,y1,x2,y2,c,w,extra)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(extra||'')+'/>';
const q=(el,s)=>el.querySelector(s);
const nk=(L,k,r,st)=>ES(L,k,r,st).n;
const X=h=>'<s style="text-decoration-thickness:.08em">'+h+'</s>';
const fr=(a,b)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+a+'</span><span style="padding:0 .3em">'+b+'</span></span>';
const Z=(x,d)=>{d=d||0;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');const p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return p.join(',')};
const fV=(a,b)=>fr(ss(a),tt(b)),fD=(a,b)=>fr(ss(a),ss(b)),fT=(a,b)=>fr(tt(a),tt(b));
const V1=(n,k)=>fV(n+' '+(k?X(kmU):kmU),'1 '+(k?X(hU):hU));
const FKM=k=>fD('1.000 '+mU,'1 '+(k?X(kmU):kmU)),FH=k=>fT('1 '+(k?X(hU):hU),'3.600 '+sU);
/* cadena de factores de km/h a m/s (k = true: con las unidades tachadas) y la operación */
const nw=h=>'<span style="white-space:nowrap">'+h+'</span>',cadena=(n,k)=>V1(Z(n),k)+nw(' × '+FKM(k))+nw(' × '+FH(k));
const aprox=(x,dec)=>Math.abs(x-Math.round(x*Math.pow(10,dec))/Math.pow(10,dec))>1e-9;
const opera=(n,dec)=>{const res=n/3.6;return fV(Z(n*1000)+' '+mU,'3.600 '+sU)+(aprox(res,dec)?' ≈ ':' = ')+vv(Z(res,dec)+'\u00a0'+msU)};
const rojo=h=>'<b style="color:#b91c1c">'+h+'</b>',verde=h=>'<b style="color:var(--ok,#15803d)">'+h+'</b>';
const OK=(v,h)=>v?verde(h+' ✔'):h;
/* magnitudes con unidad */
const V0='v₀',MS=x=>vv(x+'\u00a0'+msU),KH=x=>vv(x+'\u00a0'+kmhU),TS=x=>tt(x+'\u00a0'+sU),AC=x=>aa(x+'\u00a0'+ms2U);
const FA=()=>aa('a')+' = '+fr(vv('v')+' − '+vv(V0),tt('t'));
const SU=(v,v0,t)=>aa('a')+' = '+fr(MS(v)+' − '+(v0==='0'?vv('0'):MS(v0)),TS(t));
/* método de 4 pasos (datos, fórmula, sustituir, resolver) con un paso de unidades opcional */
const P4a=(d,cv,sv,res,sg)=>['datos: '+d].concat(cv?['unidades: '+cv]:[]).concat([
  'fórmula: '+FA(),'sustituir: '+sv,'resolver: '+aa('a')+(sg||' = ')+AC(res)]);
const DAT=(v0,v,t)=>vv(V0+' = '+v0)+' ; '+vv('v = '+v)+' ; '+tt('t = '+t);

/* ---------- CSS propio del bloque (copia de b3css con prefijo b4 y clases nuevas) ---------- */
(()=>{if(document.getElementById('b4css'))return;const s=document.createElement('style');s.id='b4css';
  s.textContent='.ud-cards.b4g1{grid-template-columns:minmax(0,1fr)}.ud-cards.b4g2{grid-template-columns:repeat(2,minmax(0,1fr))}.ud-cards.b4g3{grid-template-columns:repeat(3,minmax(0,1fr))}'+
  '@media (max-width:1000px){.ud-cards.b4g3{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:700px){.ud-cards.b4g2,.ud-cards.b4g3{grid-template-columns:minmax(0,1fr)}}'+
  '@media (max-width:700px){.b4sc{overflow-x:auto}.b4sc::before{content:"\\2194  desliza la figura";display:block;position:sticky;left:0;width:max-content;font-size:1.25rem;color:#475569}.pant :has(>.b4sc){flex:1 1 100%!important}.pant .b4sc svg{width:820px!important;min-width:820px!important;max-width:none!important;max-height:none!important}}'+
  '.b4p{text-align:center;font-size:2rem;min-height:2.6em;margin:.5rem 0 0}'+
  '.b4ch{display:flex;flex-wrap:wrap;gap:.7rem;justify-content:center;margin-top:.6rem}.b4c{border:2px solid #cbd5e1;border-radius:.6rem;padding:.3rem .9rem;text-align:center;font-size:1.75rem;line-height:1.35}.b4c.b4o{visibility:hidden}'+
  '.b4def{font-size:1.8rem;margin:0}.b4f{font-size:2.7rem;text-align:center;margin:.3rem 0}'+
  '.b4rows{display:flex;flex-direction:column;gap:.5rem}.b4r{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1.5fr);gap:1rem;align-items:center;font-size:2.1rem}.b4r>span:first-child{text-align:right;font-weight:700}.b4ra{color:#475569}'+
  '.b4cg{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr);gap:.4rem 1.6rem;align-items:center;font-size:1.9rem}.b4cg .b4h{font-weight:700;text-align:center;font-size:2.1rem}.b4cg .b4m{display:flex;align-items:center;gap:.8rem}.b4cg svg{width:150px;flex:0 0 150px;height:auto}'+
  '.b4two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1.4rem;align-items:start}.b4two .b4r{font-size:1.8rem;grid-template-columns:minmax(0,.5fr) auto minmax(0,1.5fr)}.b4two .b4ch{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:900px){.b4two{grid-template-columns:minmax(0,1fr)}}'+
  '.pbody:has(.b4cq) .esq .eg{gap:.12rem}.pbody:has(.b4cq) .esq .ll{gap:0;padding-top:0;padding-bottom:0}.pbody:has(.b4cq) .ud-cej ol{columns:2;column-gap:2.4rem;margin:.2rem 0}.pbody:has(.b4cq) .ud-cej .preg{margin:.2rem 0 0}'+
  '.b4op{font-size:2.1rem;margin:.15rem 0}.b4big .ud-card{font-size:1.75rem}.b4big .ud-q{font-size:2rem}'+
  '@media (max-width:700px){.b4r{grid-template-columns:minmax(0,1fr);font-size:1.25rem;gap:.1rem}.b4r>span:first-child{text-align:left}.b4ra{display:none}.b4cg{font-size:1.05rem;gap:.3rem .6rem}.b4cg .b4h{font-size:1.15rem}.b4cg svg{width:70px;flex-basis:70px}.b4cg .b4m{flex-wrap:wrap;gap:.2rem}.b4f{font-size:1.6rem}.b4def{font-size:1.2rem}.b4c{font-size:1.05rem}.b4op{font-size:1.2rem}.b4p{font-size:1.2rem}.b4big .ud-card{font-size:1rem}.b4big .ud-q{font-size:1.15rem}}';
  (document.head||document.documentElement).appendChild(s)})();
/* tarjetas paso a paso con rótulo propio (copia de tarjE de b3.js con clases b4g) */
const tarjE=(L,r,st,n,lab,ks)=>'<div class="ud-cards b4g'+(n||3)+'">'+L.map((it,k)=>{if(ks&&ks.indexOf(k)<0)return'';const E=ES(L,k,r,st),l=lab?lab[k]:'abcdefgh'[k]+')';
  return'<div class="ud-card'+(E.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q">'+(l?'<b>'+l+'</b> ':'')+(E.ok&&it.fin!=null?it.q.replace(/\.\s*$/,'')+' → <b>'+it.fin+'</b>':it.q)+'</div>'+
    it.pasos.map((h,j)=>'<div class="ud-st'+(E.n>j?'':' ud-oc')+(E.act&&E.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'}).join('')+'</div>';
/* una sola línea con el paso actual (sin caja lateral) */
const linea=(L,r,st,pre,fin)=>{const n=nk(L,0,r,st),h=r>=1&&fin?fin:(n?L[0].pasos[n-1]:pre);return'<p class="b4p">'+h+'</p>'};
/* velocímetro en fichas: un valor por segundo (vis = cuántos se ven) */
const fichas=(vals,vis,col)=>'<div class="b4ch">'+vals.map((v,k)=>'<div class="b4c'+(k<vis?'':' b4o')+'">'+tt('t = '+k+' '+sU)+'<br>'+(col||vv)(v)+'</div>').join('')+'</div>';

/* ---------- ejes con rótulos de color (UDH.A.ejes + rótulos propios) ---------- */
const rotT=u=>'<tspan fill="'+CT+'" font-weight="700">t ('+u+')</tspan>',rotS=u=>'<tspan fill="'+NG+'" font-weight="700">s ('+u+')</tspan>',rotV=u=>'<tspan fill="'+CV+'" font-weight="700">v ('+u+')</tspan>';
const ejesST=(o)=>{const xl=o.xl,yl=o.yl,fs=o.fs||28,E=A.ejes(Object.assign({c:AX},o,{fs,xl:null,yl:null}));
  E.s+='<text x="'+(o.x0+o.w+20)+'" y="'+(o.y0+8)+'" font-size="'+(fs+4)+'" text-anchor="start">'+xl+'</text><text x="'+(o.x0-12)+'" y="'+(o.y0-o.h-26)+'" font-size="'+(fs+4)+'" text-anchor="start">'+yl+'</text>';return E};
const rej=(E,xs,ys,xe,ye)=>{let d='';xs.forEach(x=>{d+=lin(E.X(x),E.Y(0),E.X(x),E.Y(ye),'#eef2f7',1.5)});ys.forEach(y=>{d+=lin(E.X(0),E.Y(y),E.X(xe),E.Y(y),'#eef2f7',1.5)});return d};
const pie=(x,y,t)=>txt(x,y,t,{s:32,b:1,c:TX});
const capST='<tspan fill="'+NG+'">s</tspan>-<tspan fill="'+CT+'">t</tspan>',capVT='<tspan fill="'+CV+'">v</tspan>-<tspan fill="'+CT+'">t</tspan>';
const stS=()=>ss('s')+'-'+tt('t'),vtT=()=>vv('v')+'-'+tt('t');

/* ---------- velocímetro, coche y carretera (A11 y A12) ---------- */
/* velocímetro semicircular de 0 a max; aguja con clase cls; ang = −90 (0) … +90 (max) */
const angV=(v,max)=>-90+180*v/max;
function velo(cx,cy,R,max,paso,lbl,cls,v){let d='<path d="M'+(cx-R)+' '+cy+' A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+cy+'" fill="#f8fafc" stroke="'+AX+'" stroke-width="5"/>';
  for(let x=0;x<=max+1e-9;x+=paso){const th=Math.PI-Math.PI*x/max,c=Math.cos(th),sn=Math.sin(th);
    const m=Math.abs(x/lbl-Math.round(x/lbl))<1e-9;d+=lin((cx+R*c).toFixed(1),(cy-R*sn).toFixed(1),(cx+(R-(m?26:16))*c).toFixed(1),(cy-(R-(m?26:16))*sn).toFixed(1),AX,m?5:3);if(m)d+=txt((cx+(R-56)*c).toFixed(1),(cy-(R-56)*sn+11).toFixed(1),x,{s:32,c:TX,b:1})}
  d+='<line class="'+cls+'" x1="'+cx+'" y1="'+cy+'" x2="'+cx+'" y2="'+(cy-R+76)+'" stroke="'+CV+'" stroke-width="9" stroke-linecap="round" transform="'+A.rot(angV(v,max),cx,cy)+'"/><circle cx="'+cx+'" cy="'+cy+'" r="14" fill="'+CV+'"/>';
  return d}
const coche=(cls,x,y,fill)=>'<g class="'+cls+'" transform="translate('+x.toFixed(1)+' '+y+')"><rect x="0" y="12" width="120" height="34" rx="10" fill="'+fill+'"/><path d="M22 12 L38 -8 L82 -8 L100 12 Z" fill="'+fill+'"/><path d="M42 -2 L56 -2 L56 10 L32 10 Z M62 -2 L78 -2 L92 10 L62 10 Z" fill="#e0f2fe"/><circle cx="28" cy="48" r="12" fill="'+OSC+'"/><circle cx="92" cy="48" r="12" fill="'+OSC+'"/></g>';
const carretera=(y,x0,x1)=>'<rect x="'+x0+'" y="'+y+'" width="'+(x1-x0)+'" height="80" rx="8" fill="#e5e7eb"/>'+lin(x0+10,y+40,x1-10,y+40,'#fff',4,' stroke-dasharray="26 18"');

/* ---------- A11 (B4a, pantalla 3): Q159.1. Coche A de 0 a 30 km/h; coche B de 50 a 0 km/h, en el mismo tiempo ---------- */
const R11=[{y:70,cx:1410,cy:230},{y:340,cx:1410,cy:500}],XC0=80,XC1=1060;
const a11=x=>({xa:XC0+(XC1-XC0)*x*x,xb:XC0+(XC1-XC0)*(2*x-x*x),va:30*x,vb:50*(1-x),fin:x>=1-1e-9});
function figA11(p){const o=a11(p);let d='';
  [0,1].forEach(k=>{const R=R11[k],v=k?o.vb:o.va;
    d+=txt(XC0-30,R.y+54,k?'B':'A',{s:44,b:1,c:OSC,a:'end'})+carretera(R.y,XC0-10,1200)+coche('a11-c'+k,k?o.xb:o.xa,R.y+14,k?'#64748b':'#334155');
    d+=velo(R.cx,R.cy,150,60,10,20,'a11-g'+k,v)+txt(R.cx,R.cy+52,'v = '+N(v,0)+' '+kmhU,{s:38,b:1,c:CV,k:'a11-v'+k});
    d+=txt(640,R.y+136,(k?'cambia 50 km/h':'cambia 30 km/h'),{s:38,b:1,c:CV,k:'a11-r'+k,v:o.fin})});
  return svgC(1590,575,d,'Dos coches con velocímetro: el coche A pasa de 0 a 30 km/h y el coche B de 50 a 0 km/h en el mismo tiempo',64)}
const a11Pon=(el,x)=>{const o=a11(x);[0,1].forEach(k=>{const R=R11[k],v=k?o.vb:o.va;A.pon(q(el,'.a11-c'+k),{transform:'translate('+(k?o.xb:o.xa).toFixed(1)+' '+(R.y+14)+')'});
  A.aguja(q(el,'.a11-g'+k),angV(v,60),R.cx,R.cy);A.txt(q(el,'.a11-v'+k),'v = '+N(v,0)+' '+kmhU);A.pon(q(el,'.a11-r'+k),{visibility:o.fin?'visible':'hidden'})})};

/* ---------- A12 (B4a, pantalla 8): arriba, autopista a 120 km/h constantes (a = 0); abajo, arranque de 0 a 20 m/s en 5 s (a = 4 m/s²) ---------- */
const R12=[{y:80,cx:1380,cy:250},{y:350,cx:1380,cy:520}];
const a12=x=>({x0:XC0+(XC1-XC0)*x,x1:XC0+(XC1-XC0)*x*x,v1:20*x,t:5*x});
function figA12(p){const o=a12(p);let d='';
  d+=txt(XC0-10,R12[0].y-22,'Autopista',{s:34,b:1,c:TX,a:'start'})+txt(XC0-10,R12[1].y-22,'Arranca en el semáforo',{s:34,b:1,c:TX,a:'start'});
  d+=carretera(R12[0].y,XC0-10,1200)+coche('a12-c0',o.x0,R12[0].y+14,'#334155')+carretera(R12[1].y,XC0-10,1200)+coche('a12-c1',o.x1,R12[1].y+14,'#64748b');
  d+=velo(R12[0].cx,R12[0].cy,150,160,20,40,'a12-g0',120)+txt(R12[0].cx,R12[0].cy+52,'v = 120 '+kmhU,{s:38,b:1,c:CV});
  d+=velo(R12[1].cx,R12[1].cy,150,30,5,10,'a12-g1',o.v1)+txt(R12[1].cx,R12[1].cy+52,'v = '+N(o.v1,0)+' '+msU,{s:38,b:1,c:CV,k:'a12-v1'});
  d+=txt(1560,R12[0].cy-50,'a = 0',{s:48,b:1,c:CA,a:'start'})+txt(1560,R12[0].cy+6,'(33,3 '+msU+')',{s:34,b:1,c:CV,a:'start'});
  d+=txt(1560,R12[1].cy-50,'a = 4 '+ms2U,{s:48,b:1,c:CA,a:'start'})+txt(1560,R12[1].cy+6,'t = '+N(o.t,1)+' '+sU,{s:38,b:1,c:CT,a:'start',k:'a12-t'});
  return svgC(1830,590,d,'Arriba, un coche a 120 km/h constantes con aceleración 0; abajo, un coche que arranca de 0 a 20 m/s en 5 s con aceleración 4 m/s²',64)}
const a12Pon=(el,x)=>{const o=a12(x);A.pon(q(el,'.a12-c0'),{transform:'translate('+o.x0.toFixed(1)+' '+(R12[0].y+14)+')'});A.pon(q(el,'.a12-c1'),{transform:'translate('+o.x1.toFixed(1)+' '+(R12[1].y+14)+')'});
  A.aguja(q(el,'.a12-g1'),angV(o.v1,30),R12[1].cx,R12[1].cy);A.txt(q(el,'.a12-v1'),'v = '+N(o.v1,0)+' '+msU);A.txt(q(el,'.a12-t'),'t = '+N(o.t,1)+' '+sU)};

/* ---------- A13a (B4b, pantalla 4): estela, una imagen por segundo. Arriba, coche que arranca (a = 2 m/s², s = t²); abajo, MRU a 5 m/s ---------- */
const X13=m=>110+62*m,FY=[{b:190,c:160,k:110},{b:450,c:420,k:370}];
const s13=[t=>t*t,t=>5*t];
function figA13a(p){let d='';
  d+='<text x="110" y="52" font-size="36" font-weight="700" fill="'+TX+'">'+'Coche que arranca'+' (<tspan fill="'+CA+'">a = 2 '+ms2U+'</tspan>)</text>';
  d+='<text x="110" y="312" font-size="36" font-weight="700" fill="'+TX+'">'+'MRU'+' (<tspan fill="'+CV+'">v = 5 '+msU+'</tspan>)</text>';
  d+=txt(1660,52,'t = '+N(p,1)+' '+sU,{s:40,b:1,c:CT,a:'end',k:'a13-t'});
  [0,1].forEach(f=>{const Y=FY[f];d+=lin(X13(0),Y.b,X13(25),Y.b,AX,4);
    for(let m=0;m<=25;m++)d+=lin(X13(m),Y.b,X13(m),Y.b+(m%5?10:20),AX,m%5?2:3);
    for(let m=0;m<=25;m+=5)d+=txt(X13(m),Y.b+52,m+(m===25?' '+mU:''),{s:32,b:1,c:NG});
    for(let k=1;k<=5;k++){const a=X13(s13[f](k-1)),b=X13(s13[f](k)),vis=k<=p+1e-9;
      d+='<g class="a13-q'+f+k+'"'+(vis?'':' visibility="hidden"')+'>'+lin(a+3,Y.k,b-3,Y.k,NG,3)+lin(a+3,Y.k-9,a+3,Y.k+9,NG,3)+lin(b-3,Y.k-9,b-3,Y.k+9,NG,3)+txt((a+b)/2,Y.k-14,(s13[f](k)-s13[f](k-1))+' '+mU,{s:30,b:1,c:NG})+'</g>'}
    for(let k=0;k<=5;k++)d+='<circle class="a13-i'+f+k+'" cx="'+X13(s13[f](k))+'" cy="'+Y.c+'" r="15" fill="'+OSC+'"'+(k<=p+1e-9?'':' visibility="hidden"')+'/>';
    d+='<circle class="a13-m'+f+'" cx="'+X13(s13[f](p))+'" cy="'+Y.c+'" r="17" fill="'+AMA+'" stroke="'+OSC+'" stroke-width="3"/>'});
  d+=txt(X13(25),300,'llegan juntos a 25 m',{s:34,b:1,c:NG,a:'end',k:'a13-j',v:p>=5-1e-9});
  return svgC(1720,520,d,'Estela de dos móviles, una imagen por segundo: el coche que arranca recorre 1, 3, 5, 7 y 9 m; el MRU, 5 m cada segundo; los dos llegan a 25 m a los 5 s',62)}
const a13Pon=(el,x)=>{A.txt(q(el,'.a13-t'),'t = '+N(x,1)+' '+sU);[0,1].forEach(f=>{A.pon(q(el,'.a13-m'+f),{cx:X13(s13[f](x)).toFixed(1)});
  for(let k=0;k<=5;k++)A.pon(q(el,'.a13-i'+f+k),{visibility:k<=x+1e-9?'visible':'hidden'});for(let k=1;k<=5;k++)A.pon(q(el,'.a13-q'+f+k),{visibility:k<=x+1e-9?'visible':'hidden'})});
  A.pon(q(el,'.a13-j'),{visibility:x>=5-1e-9?'visible':'hidden'})};

/* ---------- A13b (B4b, pantalla 5): el mismo coche en la v-t (0 a 10 m/s en 5 s) y en la s-t (curva hasta 25 m); MRU a 5 m/s en gris ---------- */
const E13v=ejesST({x0:140,y0:470,w:680,h:340,xmax:5,ymax:12,xs:[0,1,2,3,4,5],ys:[0,2,4,6,8,10,12],xl:rotT(sU),yl:rotV(msU),fs:36});
const E13s=ejesST({x0:990,y0:470,w:680,h:340,xmax:5,ymax:30,xs:[0,1,2,3,4,5],ys:[0,5,10,15,20,25,30],xl:rotT(sU),yl:rotS(mU),fs:36});
const f13v=t=>[E13v.X(t),E13v.Y(2*t)],f13s=t=>[E13s.X(t),E13s.Y(t*t)],g13v=t=>[E13v.X(t),E13v.Y(5)],g13s=t=>[E13s.X(t),E13s.Y(5*t)];
const a13b=p=>({t:'t = '+N(p,1)+' '+sU,v:'v = '+N(2*p,1)+' '+msU,s:'s = '+N(p*p,1)+' '+mU,dv:A.trazo(f13v,0,Math.max(p,1e-6),10),ds:A.trazo(f13s,0,Math.max(p,1e-6),60),
  gv:A.trazo(g13v,0,Math.max(p,1e-6),4),gs:A.trazo(g13s,0,Math.max(p,1e-6),10),xv:E13v.X(p).toFixed(1),yv:E13v.Y(2*p).toFixed(1),xs:E13s.X(p).toFixed(1),ys:E13s.Y(p*p).toFixed(1)});
function figA13b(p,n){const a=a13b(p);n=n||0;
  let d=txt(140,40,a.t,{a:'start',s:36,b:1,c:CT,k:'a13b-t'})+txt(460,40,a.v,{a:'start',s:36,b:1,c:CV,k:'a13b-v'})+txt(990,40,a.s,{a:'start',s:36,b:1,c:NG,k:'a13b-s'});
  d+=rej(E13v,[1,2,3,4,5],[2,4,6,8,10,12],5,12)+rej(E13s,[1,2,3,4,5],[5,10,15,20,25,30],5,30)+E13v.s+E13s.s;
  d+='<path class="a13b-gv" d="'+a.gv+'" fill="none" stroke="'+GRIS+'" stroke-width="5" stroke-linecap="round"/><path class="a13b-gs" d="'+a.gs+'" fill="none" stroke="'+GRIS+'" stroke-width="5" stroke-linecap="round"/>';
  d+='<path class="a13b-dv" d="'+a.dv+'" fill="none" stroke="'+CV+'" stroke-width="7" stroke-linecap="round"/><path class="a13b-ds" d="'+a.ds+'" fill="none" stroke="'+OSC+'" stroke-width="7" stroke-linecap="round"/>';
  for(let k=0;k<=5;k++){const v=k<=p+1e-9?'visible':'hidden';d+='<circle class="a13b-pv'+k+'" cx="'+E13v.X(k)+'" cy="'+E13v.Y(2*k)+'" r="8" fill="'+CV+'" visibility="'+v+'"/><circle class="a13b-ps'+k+'" cx="'+E13s.X(k)+'" cy="'+E13s.Y(k*k)+'" r="8" fill="'+OSC+'" visibility="'+v+'"/>'}
  const fin=p>=5-1e-9;
  d+=txt(E13v.X(5)-6,E13v.Y(5)+38,'MRU',{s:32,b:1,c:GB,a:'end',v:fin})+txt(E13s.X(3.2),E13s.Y(16)-18,'MRU',{s:32,b:1,c:GB,a:'end',v:fin});
  if(n>=2)d+=lin(E13v.X(1),E13v.Y(2),E13v.X(2),E13v.Y(2),CT,6)+lin(E13v.X(2),E13v.Y(2),E13v.X(2),E13v.Y(4),CA,7)+txt(E13v.X(1.5),E13v.Y(2)+34,'1 '+sU,{s:32,b:1,c:CT})+txt(E13v.X(2)+14,E13v.Y(3)+12,'2 '+msU,{s:32,b:1,c:CA,a:'start'});
  if(n>=3)d+='<circle cx="'+E13s.X(5)+'" cy="'+E13s.Y(25)+'" r="20" fill="none" stroke="'+AMA+'" stroke-width="6"/>'+txt(E13s.X(5)-26,E13s.Y(25)+8,'25 '+mU,{s:32,b:1,c:NG,a:'end'});
  d+='<circle class="a13b-mv" cx="'+a.xv+'" cy="'+a.yv+'" r="12" fill="'+AMA+'" stroke="'+OSC+'" stroke-width="3"/><circle class="a13b-ms" cx="'+a.xs+'" cy="'+a.ys+'" r="12" fill="'+AMA+'" stroke="'+OSC+'" stroke-width="3"/>';
  d+=pie(480,560,'Gráfica '+capVT)+pie(1330,560,'Gráfica '+capST);
  return svgC(1760,580,d,'El coche que arranca en dos gráficas: la v-t es una recta inclinada de 0 a 10 m/s en 5 s y la s-t es una curva hasta 25 m; en gris, el MRU a 5 m/s',62)}
const a13bPon=(el,p)=>{const a=a13b(p);A.txt(q(el,'.a13b-t'),a.t);A.txt(q(el,'.a13b-v'),a.v);A.txt(q(el,'.a13b-s'),a.s);
  A.pon(q(el,'.a13b-dv'),{d:a.dv});A.pon(q(el,'.a13b-ds'),{d:a.ds});A.pon(q(el,'.a13b-gv'),{d:a.gv});A.pon(q(el,'.a13b-gs'),{d:a.gs});
  A.pon(q(el,'.a13b-mv'),{cx:a.xv,cy:a.yv});A.pon(q(el,'.a13b-ms'),{cx:a.xs,cy:a.ys});
  for(let k=0;k<=5;k++){const v=k<=p+1e-9?'visible':'hidden';A.pon(q(el,'.a13b-pv'+k),{visibility:v});A.pon(q(el,'.a13b-ps'+k),{visibility:v})}};

/* ---------- A163.45 (B4b, pantalla 6): v-t de las motos A (0 a 40 m/s en 5 s) y B (0 a 25 m/s en 5 s). Figura [VERIFICAR] ---------- */
const E45=ejesST({x0:150,y0:470,w:1150,h:380,xmax:5,ymax:40,xs:[0,1,2,3,4,5],ys:[0,10,20,30,40],xl:rotT(sU),yl:rotV(msU),fs:32});
function fig45(n){let d=rej(E45,[1,2,3,4,5],[10,20,30,40],5,40)+E45.s;
  d+=lin(E45.X(0),E45.Y(0),E45.X(5),E45.Y(40),CV,7,' stroke-linecap="round"')+lin(E45.X(0),E45.Y(0),E45.X(5),E45.Y(25),CV,7,' stroke-linecap="round" stroke-dasharray="18 10"');
  for(let k=0;k<=5;k++)d+='<circle cx="'+E45.X(k)+'" cy="'+E45.Y(8*k)+'" r="8" fill="'+CV+'"/><circle cx="'+E45.X(k)+'" cy="'+E45.Y(5*k)+'" r="8" fill="'+CV+'"/>';
  d+=txt(E45.X(5)+18,E45.Y(40)+10,'A',{s:36,b:1,c:OSC,a:'start'})+txt(E45.X(5)+18,E45.Y(25)+10,'B',{s:36,b:1,c:OSC,a:'start'});
  if(n===1)d+='<path d="M'+E45.X(0)+' '+E45.Y(0)+'L'+E45.X(5)+' '+E45.Y(40)+'" stroke="'+AMA+'" stroke-width="24" opacity=".5" stroke-linecap="round"/>';
  const tri=(v,dx)=>lin(E45.X(0),E45.Y(0)+0,E45.X(5),E45.Y(0),CT,7)+lin(E45.X(5)+dx,E45.Y(0),E45.X(5)+dx,E45.Y(v),CA,7)+txt(E45.X(2.5),E45.Y(0)-14,'5 '+sU,{s:34,b:1,c:CT})+txt(E45.X(5)+dx+(dx<0?-12:14),E45.Y(v/2)+10,v+' '+msU,{s:34,b:1,c:CA,a:dx<0?'end':'start'});
  if(n===2)d+=tri(40,0);
  if(n===3)d+=tri(25,0);
  if(n>=4)d+=lin(E45.X(1),E45.Y(0),E45.X(1),E45.Y(8),CA,6)+txt(E45.X(1)+14,E45.Y(8)-14,'8 '+msU,{s:32,b:1,c:CA,a:'start'})+txt(E45.X(1)+14,E45.Y(5)+34,'5 '+msU,{s:32,b:1,c:CA,a:'start'})+'<circle cx="'+E45.X(1)+'" cy="'+E45.Y(5)+'" r="13" fill="none" stroke="'+AMA+'" stroke-width="5"/><circle cx="'+E45.X(1)+'" cy="'+E45.Y(8)+'" r="13" fill="none" stroke="'+AMA+'" stroke-width="5"/>';
  return svgC(1440,540,d,'Gráfica velocidad-tiempo de dos motos que salen del reposo: A llega a 40 m/s y B a 25 m/s en 5 s',60)}

/* ---------- bisagra de B4b: v-t recta de 0 a 12 m/s en 4 s ---------- */
const EBb=ejesST({x0:110,y0:420,w:520,h:310,xmax:5,ymax:15,xs:[0,1,2,3,4,5],ys:[0,3,6,9,12,15],xl:rotT(sU),yl:rotV(msU),fs:34});
function figBisB(){let d=rej(EBb,[1,2,3,4,5],[3,6,9,12,15],5,15)+EBb.s+lin(EBb.X(0),EBb.Y(0),EBb.X(4),EBb.Y(12),CV,7,' stroke-linecap="round"');
  for(let k=0;k<=4;k++)d+='<circle cx="'+EBb.X(k)+'" cy="'+EBb.Y(3*k)+'" r="9" fill="'+CV+'"/>';
  return svg(770,470,d,'Gráfica velocidad-tiempo: recta que sube de 0 a 12 m/s en 4 s',58)}

/* ---------- mini gráficas de la copia 6.1 ---------- */
function miniG(tipo){const vt=tipo.charAt(0)==='v',c=vt?CV:NG;
  let d=lin(40,170,290,170,AX,3)+lin(40,170,40,20,AX,3)+'<path d="M290 162L306 170L290 178z" fill="'+AX+'"/><path d="M32 22L40 6L48 22z" fill="'+AX+'"/>';
  d+=txt(304,216,'t',{s:64,b:1,c:CT,a:'end'})+txt(60,56,vt?'v':'s',{s:64,b:1,c:c,a:'start'});
  const P={vH:'M40 100L270 100',vI:'M40 170L260 40',sR:'M40 170L260 50',sC:'M40 170Q170 168 260 40',vD:'M40 84L260 152'}[tipo];
  d+='<path d="'+P+'" fill="none" stroke="'+c+'" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>';
  if(tipo==='vI')d+=lin(150,105,215,105,CT,5)+lin(215,105,215,68,CA,6);
  return'<svg viewBox="0 0 320 224" role="img" aria-label="'+tipo+'">'+d+'</svg>'}
/* Copias con ejemplo visual (regla 10/12/2026) */
const mg=t=>'<span style="display:inline-block;width:7rem;vertical-align:middle;margin-right:.7rem">'+miniG(t)+'</span>';
const ECc=ejesST({x0:110,y0:420,w:520,h:310,xmax:5,ymax:20,xs:[0,1,2,3,4,5],ys:[0,5,10,15,20],xl:rotT(sU),yl:rotV(msU),fs:31});
function figCopV(){let d=ECc.s+lin(ECc.X(0),ECc.Y(0),ECc.X(5),ECc.Y(20),CV,7,' stroke-linecap="round"')+lin(ECc.X(5),ECc.Y(0),ECc.X(5),ECc.Y(20),CV,3,' stroke-dasharray="7 5"')+lin(ECc.X(5),ECc.Y(20),ECc.X(0),ECc.Y(20),CV,3,' stroke-dasharray="7 5"')+'<circle cx="'+ECc.X(5)+'" cy="'+ECc.Y(20)+'" r="9" fill="#f2b705" stroke="'+OSC+'" stroke-width="2"/>'+txt(ECc.X(5)-22,ECc.Y(20)-16,'(5 '+sU+', 20 '+msU+')',{a:'end',s:28,b:1,c:OSC});
  for(let k=1;k<=4;k++)d+='<circle cx="'+ECc.X(k)+'" cy="'+ECc.Y(4*k)+'" r="8" fill="'+CV+'"/>'+txt(ECc.X(k)+14,ECc.Y(4*k)+36,4*k,{a:'start',s:29,b:1,c:CV});
  return svg(700,470,d,'Gráfica velocidad-tiempo: recta de 0 a 20 m/s en 5 s, con un punto por segundo (4, 8, 12, 16 y 20 m/s)',34)}
const ECd=ejesST({x0:110,y0:420,w:520,h:310,xmax:5,ymax:12,xs:[0,1,2,3,4,5],ys:[0,2,4,6,8,10,12],xl:rotT(sU),yl:rotV(msU),fs:31});
function figCopV2(){let d=ECd.s+lin(ECd.X(0),ECd.Y(0),ECd.X(5),ECd.Y(10),CV,7,' stroke-linecap="round"')+lin(ECd.X(0),ECd.Y(0),ECd.X(5),ECd.Y(0),CT,7)+lin(ECd.X(5),ECd.Y(0),ECd.X(5),ECd.Y(10),CA,7)+txt(ECd.X(2.5),ECd.Y(0)-16,'5 '+sU,{s:30,b:1,c:CT})+txt(ECd.X(5)-16,ECd.Y(5)+10,'10 '+msU,{a:'end',s:30,b:1,c:CA});
  return svg(700,470,d,'Gráfica velocidad-tiempo: recta de 0 a 10 m/s en 5 s; el triángulo marca 5 s y 10 m/s',34)}
const fila=(k,v)=>'<div class="b4r"><span>'+k+'</span><span class="b4ra">→</span><span>'+v+'</span></div>';

/* ---------- textos comunes ---------- */
const K5='5. La aceleración',K51='5.1. Unidades de la aceleración',K52='5.2. Problemas con aceleración',K6='6. Gráficas del MRUA';
const MRU='MRU',MRUA='MRUA';
const ACE='aceleración';
const BLQ4=[['5-6','La aceleración y el MRUA',['5.1.1 La aceleración','6.1 Las gráficas del MRUA']]];
const OFF4=[['—','Consolidación',[]]];

UDH.bloque({id:'b4',etq:'Bloque 4 — La aceleración',etqCopia:'Al cuaderno',fecha:'Puntos 5 y 6',titulo:'La aceleración y el MRUA',
 resumen:'Qué es la aceleración, en qué unidades se mide (m/s²), qué indica su signo, cómo se resuelven problemas con cambio de km/h a m/s y cómo son las gráficas v-t y s-t de un movimiento con aceleración constante.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'5':'La aceleración','5.1':'Unidades de la aceleración','5.2':'Problemas con aceleración','6':'Gráficas con aceleración constante'},
 pantallas:[
  /* ===================== B4a — La aceleración y sus unidades (p. 159) — parte 1 ===================== */
  {id:'b4-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 — El movimiento de los cuerpos',titulo:'Bloque 4. La aceleración y el MRUA',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 4. La aceleración y el MRUA». Hoy: qué es la aceleración, en qué unidades se mide y qué significa su signo. Todo con velocidades en m/s; el cambio de km/h a m/s, en la próxima sesión. Bolígrafo en la mesa hasta «Al cuaderno»: hoy copiamos una vez, tres minutos.'],
   cuerpo:idxB(BLQ4,0)+'<p class="muted" style="font-size:1.5rem">'+'En el libro: puntos 5 y 6 (págs. 159 a 161). Hoy, pág. 159: la aceleración y sus unidades.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 1</b> (libro, p. 160): actividad 23. Pasa primero 90 km/h a m/s y justifica el signo del resultado.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 2</b> (libro, p. 163): actividad 42. Trabaja con dos decimales al pasar a m/s.'+'</p>',
   nota:'Portada del bloque 4 (ep. 5, 5.1, 5.2 y 6; págs. 159-161, más A163.42 y A163.45), según el diseño de F2 (claude/Diseno_B4_UD3_FyQ_2026-11-19.md). Dos sesiones: B4a (esta, parte 1: concepto, unidades y signo, solo con m/s) y B4b (parte 2: problemas con cambio de km/h a m/s y gráficas del MRUA). Bloque siguiente apagado: B5 Consolidación (repaso de toda la UD y examen del 16-17/12). B4a: 35 min de pantallas + 3 min de copia = 38 min nominales (≈ 42 reales). Color nuevo de la aceleración: cian oscuro #0e7490 (reserva #be185d si en el Newline se confunde con el azul).'},


  (()=>{const L=[{q:'Q159.1. Dos coches, en el mismo tiempo.',pasos:[
       ('a) Coche A: su '+vv('velocidad')+' <b>aumenta</b>, de 0 a 30 km/h.'),
       ('b) Coche B: su '+vv('velocidad')+' <b>disminuye</b>, de 50 a 0 km/h.'),
       'c) Cambia más deprisa la del coche <b>B</b>: 50 km/h frente a 30 km/h.']}];
   const pre=('Predice: ¿qué le pasa a la '+vv('velocidad')+' de cada coche? ¿Cuál cambia más deprisa?');
   const fin='Las dos velocidades cambian; la del coche B cambia más en el mismo tiempo.';
   const p=(r,st)=>nk(L,0,r,st)>=1?1:0;
   return{id:'b4-cambia',sub:'5',ep:'5',parte:1,kick:K5,titulo:'¿Qué cambia más deprisa?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Recuadro inicial del libro (Q159.1): un coche arranca en un semáforo y otro frena hasta pararse, en el mismo tiempo. Antes de destapar nada, que predigan en la libreta: ¿qué le pasa a la velocidad de cada uno? ¿Cuál cambia más deprisa? «Paso ▶»: los dos coches se mueven y las agujas giran (4 s); a) coche A. Otro «Paso ▶», b) coche B. Tercero, c).',
      'Respuestas: a) aumenta; b) disminuye; c) cambia más deprisa la del B, porque cambia 50 km/h y la del A solo 30 km/h, en el mismo tiempo. Lo que mide lo deprisa que cambia la velocidad tiene nombre: la aceleración. Ojo: frenar también es cambiar la velocidad.'],
   cuerpo:(r,st)=>'<div class="b4sc">'+figA11(p(r,st))+'</div>'+linea(L,r,st,pre,fin),
   anim:(el,r,st)=>A.corre('b4-cambia',p(r,st),v=>v===1?{dur:4000,de:0,a:1,cada:x=>a11Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: el coche A cambia 30 − 0 = 30 km/h y el B, 0 − 50 = −50 km/h (cambia 50 km/h) en el mismo tiempo: cambia más deprisa B (calculos_UD3.py, B4a). [VERIFICAR figura: Q159.1] la ilustración de semáforos del libro no está cotejada; el libro no da el tiempo, así que la animación solo compara y no calcula aceleraciones. Animación A11 (diseño §5): un tramo de 4 s con el primer Paso ▶; dos velocímetros de 0 a 60 km/h con UDH.A.aguja; el fotograma final (agujas en 30 y 0, rótulos «cambia 30/50 km/h») es la figura fija. Error típico (F4): pensar que solo «acelera» el que gana velocidad, o que cambia más deprisa el que acaba más rápido (A). Dónde es fácil equivocarse al explicar: decir «B desacelera, así que no tiene aceleración».'}})(),

  (()=>{const L=[{q:('Ejemplo: un coche pasa de '+MS('0')+' a '+MS('20')+' en '+TS('5')+'.'),pasos:[
       'datos: '+DAT('0',MS('20'),TS('5')),
       SU('20','0','5')+' = '+AC('4'),
       ('cada segundo gana '+MS('4')+': 0, 4, 8, 12, 16 y 20 m/s')],fin:AC('4')}];
   return{id:'b4-def',sub:'5',ep:'5',parte:1,kick:K5,titulo:'La aceleración',min:4,solo:1,ej:L,ejHasta:0,
   g:['Definición del libro (p. 159): la aceleración mide lo rápido que cambia la velocidad. Fórmula: a igual a velocidad final menos velocidad inicial, entre el tiempo. Ojo con los nombres: el libro escribe v sub i para la inicial y v sub f para la final; nosotros escribimos v cero y v, porque v sub i ya la usamos para la velocidad instantánea. Ejemplo con «Paso ▶»: datos, sustituir y resolver; después, el velocímetro segundo a segundo.',
      'a = 4 m/s²: cada segundo la velocidad sube 4 m/s, por eso las fichas van de 4 en 4. Que lo digan con palabras: «gana 4 metros por segundo en cada segundo». En la pantalla siguiente, la unidad.'],
   cuerpo:(r,st)=>{const n=nk(L,0,r,st);return'<div class="b4two"><div><p class="b4def box">'+('La <b>'+aa('aceleración')+'</b> mide lo rápido que cambia la '+vv('velocidad')+'.')+'</p>'+
     '<p class="b4f">'+FA()+'</p><div class="b4rows">'+fila(vv(V0),'velocidad inicial')+fila(vv('v'),'velocidad final')+fila(tt('t'),'tiempo')+'</div></div>'+
     '<div>'+tarjE(L,r,st,1,[null])+fichas([0,4,8,12,16,20].map(v=>MS(v)),n>=3?6:0)+'</div></div>'},
   rev:[''],
   nota:'Verificado: a = (20 − 0) / 5 = 4 m/s²; velocímetro 0, 4, 8, 12, 16 y 20 m/s a los 0-5 s (calculos_UD3.py, B4a). Notación v₀ y v (diseño §1, conflicto 2): el libro usa vᵢ y v_f, y vᵢ choca con la velocidad instantánea de B2; se dice en voz alta. Fórmula con fracción apilada, sin triángulo mágico (F4 §4: con un numerador de dos términos falla). Solo m/s en B4a. Dónde es fácil equivocarse al explicar: definir la aceleración como «lo rápido que va» (es lo rápido que cambia la velocidad) o escribir a = v / t (solo vale si v₀ = 0).'}})(),

  (()=>{const L=[{q:('¿Qué unidad tiene la '+aa('aceleración')+'?'),pasos:[
       aa('a')+' = '+fr(vv('m/s'),tt('s'))+' = '+aa('m/s²'),
       'se lee «metros por segundo cada segundo»: lo que gana la velocidad en cada segundo',
       ('con '+AC('2')+': 0, 2, 4, 6, 8 y 10 m/s'),
       'si la aceleración es constante: <b>movimiento uniformemente acelerado</b>']}];
   return{id:'b4-unidad',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'Metros por segundo cada segundo',min:4,solo:1,ej:L,ejHasta:0,
   g:['Unidad de la aceleración en el SI (p. 159). «Paso ▶»: la velocidad, en m/s, entre el tiempo, en s: m/s². Otro «Paso ▶»: cómo se lee; que lo repitan en voz alta, «metros por segundo cada segundo». Tercero: con 2 m/s², las fichas del velocímetro de 2 en 2. Cuarto: el nombre del movimiento si la aceleración no cambia.',
      'Idea que se queda: 2 m/s² quiere decir que la velocidad sube 2 m/s en cada segundo. Si la aceleración es siempre la misma, el movimiento es uniformemente acelerado; en línea recta, MRUA. Lo de «al cuadrado» no se explica más: es la forma de escribir «por segundo, cada segundo».'],
   cuerpo:(r,st)=>{const n=nk(L,0,r,st);return'<div class="b4big">'+tarjE(L,r,st,1,[null])+'</div>'+fichas([0,2,4,6,8,10].map(v=>MS(v)),n>=3?6:0)},
   rev:[''],
   nota:'Verificado: (m/s) / s = m/s²; a = 2 m/s²: 0, 2, 4, 6, 8 y 10 m/s de 0 a 5 s (calculos_UD3.py, B4a). Libro p. 159: «movimiento uniformemente acelerado». Error típico (F4): leer m/s² como «metros por segundo al cuadrado» sin significado, o confundirla con m/s. Dónde es fácil equivocarse al explicar: decir que 2 m/s² es «2 metros cada segundo» (eso es una velocidad).'}})(),

  (()=>{const L=[{q:('Una bici pasa de '+MS('20')+' a '+MS('10')+' en '+TS('5')+'.'),pasos:[
       'datos: '+DAT(MS('20'),MS('10'),TS('5')),
       SU('10','20','5')+' = '+AC('−2'),
       ('cada segundo pierde '+MS('2')+': 20, 18, 16, 14, 12 y 10\u00a0m/s'),
       'aceleración negativa: <b>movimiento uniformemente retardado</b> (frena)'],fin:AC('−2')}];
   return{id:'b4-signo',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'¿Acelera o frena?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Ahora la velocidad baja. Que lo calculen en la libreta antes de destapar: de 20 a 10 m/s en 5 s. «Paso ▶»: datos (v cero es 20, la de antes; v es 10, la de después). Siguiente: sustituir; v menos v cero da 10 − 20, negativo. Siguiente: el velocímetro de 2 en 2 hacia abajo. Último: el nombre del libro.',
      'El signo menos dice que la velocidad disminuye: pierde 2 m/s cada segundo. Regla de hoy, con el coche siempre hacia delante: a positiva, gana velocidad; a negativa, pierde velocidad. Es la del libro: movimiento uniformemente retardado.'],
   cuerpo:(r,st)=>{const n=nk(L,0,r,st);return'<div class="b4two"><div class="b4big">'+tarjE(L,r,st,1,[null])+'</div><div>'+fichas([20,18,16,14,12,10].map(v=>MS(v)),n>=3?6:0)+
     oc(n>=4,'<div class="b4rows" style="margin-top:1rem">'+fila(aa('a > 0'),'gana velocidad (acelera)')+fila(aa('a < 0'),'pierde velocidad (frena)')+'</div>')+'</div></div>'},
   rev:[''],
   nota:'Verificado: a = (10 − 20) / 5 = −2 m/s²; velocímetro 20, 18, 16, 14, 12 y 10 m/s (calculos_UD3.py, B4a). Libro p. 159: aceleración negativa, movimiento uniformemente retardado o desacelerado. Signo (diseño §1; F3, incidencia 6; F4, idea 2): en 2.º ESO siempre con v > 0, por eso «a < 0, pierde velocidad» sin generalizar «negativa = frena» a otros casos. Error típico: restar al revés (v₀ − v) y dar +2. Dónde es fácil equivocarse al explicar: decir que frenar «no es acelerar» (también es aceleración, negativa).'}})(),

  {id:'b4-copia1',sub:'5.1',ep:'5.1',parte:1,kick:'5.1. Al cuaderno',titulo:'La aceleración',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar, renglón a renglón: qué es la aceleración, la fórmula, v cero y v, la unidad y el signo.',
      'Al cuaderno: la copia 5.1.1, cada cosa en su renglón, y el ejemplo del coche con su gráfica v-t (un punto por segundo: 4, 8, 12, 16 y 20 m/s) y la mini gráfica de a < 0. Cuatro minutos. Colores: a en cian (si no tienen, que la rodeen), v cero y v en morado, t en naranja.'],
   cuerpo:'<div class="b4rows">'+fila(aa('Aceleración (a)'),'lo que cambia la velocidad en cada segundo')+
     '<p class="b4f" style="margin:.1rem 0">'+FA()+'</p>'+
     fila(vv(V0),'velocidad inicial')+fila(vv('v'),'velocidad final')+fila('Unidad del SI',aa('m/s²'))+
     fila(aa('a > 0'),'gana velocidad (acelera)')+fila(aa('a < 0'),'pierde velocidad (frena)')+'</div>',
   cmin:4,
   cuad:C('5.1.1 La aceleración',[
       [aa('Aceleración (a)'),['lo que cambia la velocidad en cada segundo']],
       ['',[FA()]],
       [vv(V0),['velocidad inicial']],
       [vv('v'),['velocidad final']],
       ['Unidad del SI',[aa('m/s²')]],
       [aa('a > 0'),['gana velocidad (acelera)']],
       [mg('vD')+aa('a < 0'),['pierde velocidad (frena)']]],
     figCopV()+'<p class="xl b4cq">'+'De 0 a 20 m/s en 5 s:'+'<br>'+aa('a')+' = '+fr(vv('20'),tt('5'))+' = '+AC('4')+'</p>'),
   nota:'Verificado: ejemplo (20 − 0) / 5 = 4 m/s²; cuadEj del alumno con traducción: 12 / 3 = 4; (5 − 20) / 5 = −3; (8 − 8) / 4 = 0 (calculos_UD3.py, B4a; la cuarta del diseño, 30 / 10 = 3, se quita porque repite la práctica y no cabía en ucraniano). Copia 5.1.1 (esquema C, diseño §3): un concepto por renglón y el contraste del signo en dos filas paralelas (reglas §4). cmin 4: supera el techo (APP.cmin.sesion = 3), aceptado por Jon (10/12/2026, regla M4 §7.2). Ejemplo visual: v-t de 0 a 20 m/s en 5 s con un punto por segundo (+4 m/s cada segundo) y mini v-t descendente en la fila a < 0 (con v > 0). Única copia de B4a. Pantalla de copia propia (min 0 + cmin 4). Soluciones de los cuadEj con fracción apilada.'},

  (()=>{const L=[{q:'Dos coches: ¿cuál tiene más aceleración?',pasos:[
       ('Arriba: va muy rápido, pero su velocidad no cambia: '+aa('a = 0')+'.'),
       ('Abajo: en '+tt('t = 0')+' su velocidad es 0, pero ya tiene '+AC('a = 4')+'.')]}];
   const pre=('Predice: ¿qué coche tiene más '+aa('aceleración')+', el de la autopista o el que arranca?');
   const fin='La aceleración no dice lo rápido que vas: dice lo rápido que cambia tu velocidad.';
   const p=(r,st)=>nk(L,0,r,st)>=1?1:0;
   return{id:'b4-rapido',sub:'5.1',ep:'5.1',parte:1,kick:K51,titulo:'¿Rápido = mucha aceleración?',min:3,solo:1,ej:L,ejHasta:0,
   g:['Pregunta antes de destapar: un coche va por la autopista a 120 km/h y otro está parado en un semáforo que se pone en verde. ¿Cuál tiene más aceleración? A mano alzada. «Paso ▶»: los dos coches se mueven 5 s; mirad las agujas. Arriba la aguja no se mueve. Siguiente «Paso ▶»: el de abajo.',
      'El de la autopista va muy rápido, pero su aceleración es 0: su velocidad no cambia. El de abajo empieza con velocidad 0 y ya tiene 4 m/s². Aceleración 0 no es estar parado: es ir a velocidad constante. Esta idea es candidata a la pregunta de argumentación del examen.'],
   cuerpo:(r,st)=>'<div class="b4sc">'+figA12(p(r,st))+'</div>'+linea(L,r,st,pre,fin),
   anim:(el,r,st)=>A.corre('b4-rapido',p(r,st),v=>v===1?{dur:5000,de:0,a:1,cada:x=>a12Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: 120 km/h = 33,3 m/s constantes → a = 0; arranque de 0 a 20 m/s en 5 s → a = 4 m/s² (en t = 0, v = 0) (calculos_UD3.py, B4a). Animación A12 (diseño §5): un tramo de 5 s con el primer Paso ▶; dos velocímetros (arriba 0-160 km/h con la aguja fija en 120; abajo 0-30 m/s, de 0 a 20) con UDH.A.aguja; rótulos de a en cian fijos y contadores de v (morado) y t (naranja). El fotograma final es la figura fija. Concepciones erróneas F4: «aceleración = velocidad» y «si a = 0, está parado». Ítem de argumentación propuesto para el examen (regla 6.7, diseño §4): «si la aceleración de un coche es 0, el coche está parado».'}})(),

  (()=>{const L=[
     {q:('Una moto pasa de '+MS('0')+' a '+MS('30')+' en '+TS('10')+'.'),pasos:P4a(DAT('0',MS('30'),TS('10')),null,SU('30','0','10'),'3'),fin:AC('3')},
     {q:('Una bici pasa de '+MS('8')+' a '+MS('2')+' en '+TS('3')+'.'),pasos:P4a(DAT(MS('8'),MS('2'),TS('3')),null,SU('2','8','3'),'−2').concat(['negativa: pierde velocidad (frena)']),fin:AC('−2')}];
   return{id:'b4-practica',sub:'5.1',ep:'5.1',parte:1,kick:'5.1. Práctica',titulo:'Calcula la aceleración',min:6,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Práctica con el método de siempre: datos, fórmula, sustituir y resolver, con las unidades. Que hagan la a) en la libreta; cuando la mayoría haya terminado, «Paso ▶» uno a uno para corregir. Después la b), igual. Pregunta fija en la b): ¿quién es v cero? La velocidad del principio, 8 m/s.',
      'Resultados: a) 3 m/s²; b) −2 m/s², frena: pierde 2 m/s cada segundo. Si alguien ha puesto +2 en la b), ha restado al revés: siempre la velocidad final menos la inicial. Si ha puesto m/s, le falta dividir entre el tiempo.'],
   cuerpo:(r,st)=>tarjE(L,r,st,2),
   rev:[''],
   nota:'Verificado: a) (30 − 0) / 10 = 3 m/s²; b) (2 − 8) / 3 = −2 m/s² (calculos_UD3.py, B4a). Método de 4 pasos con unidades (área método de resolución de problemas FyQ). Solo m/s: sin cambio de unidades en B4a. Errores típicos (F4): restar al revés (v₀ − v), dividir solo v entre t olvidando v₀, dar la unidad m/s.'}})(),

  {id:'b4-bisagra',sub:'5.1',ep:'5.1',parte:1,kick:'5.1. ¿Seguimos?',titulo:'¿Cuál es su aceleración?',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: una moto pasa de 10 m/s a 4 m/s en 3 s. ¿Cuál es su aceleración? Opciones A, B, C y D. Que hagan la cuenta en la libreta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta B: (4 − 10) / 3 = −2 m/s², frena. A: ha olvidado el signo (no ve que frena). C: ha sumado las velocidades en lugar de restarlas. D: ha restado pero no ha dividido entre el tiempo, y la unidad es de velocidad. Si muchos fallan, repetir la pantalla «¿Acelera o frena?» antes de cerrar.'],
   cuerpo:r=>'<p class="preg" style="font-size:2.2rem">'+('Una moto pasa de '+MS('10')+' a '+MS('4')+' en '+TS('3')+'. ¿Cuál es su '+aa('aceleración')+'?')+'</p>'+
     '<p class="b4op"><b>A)</b> '+AC('2')+'</p><p class="b4op">'+OK(r>=1,'<b>B)</b> '+AC('−2'))+'</p><p class="b4op"><b>C)</b> '+AC('4,7')+'</p><p class="b4op"><b>D)</b> '+MS('−6')+'</p>'+
     oc(r>=1,'<p class="box" style="font-size:1.9rem">'+SU('4','10','3')+' = '+AC('−2')+': pierde 2 m/s cada segundo (frena).'+'</p>'),
   rev:[''],
   nota:'Verificado: (4 − 10) / 3 = −2 m/s² ✔; distractores: 2 m/s² (sin signo), (10 + 4) / 3 ≈ 4,7 m/s² (suma), 4 − 10 = −6 m/s (sin dividir; unidad de velocidad) (calculos_UD3.py, B4a). Bisagra del diseño (§4): comprueba definición, signo y unidad en una sola pregunta. Formativa: no se registra.'},


  /* ===================== B4b — Problemas con aceleración y gráficas del MRUA (pp. 160-161 y A163.45) — parte 2 ===================== */

  (()=>{const L=[{q:('R160.V. Un coche arranca en un semáforo y alcanza '+KH('80')+' en '+TS('5')+'. ¿Aceleración?'),
     pasos:P4a(DAT('0',KH('80'),TS('5')),KH('80')+' = '+opera(80,1)+' (no se mezclan km/h y s)',SU('22,2','0','5'),'4,4',' ≈ '),fin:AC('4,4')}];
   return{id:'b4b-resuelto',sub:'5.2',ep:'5.2',parte:2,kick:K52,titulo:'Resuelto paso a paso',min:4,solo:1,ej:L,ejHasta:0,
   g:['Ejercicio resuelto V del libro (p. 160). Leemos el enunciado y, antes de destapar, pregunta: ¿podemos dividir ya 80 entre 5? «Paso ▶»: datos (v cero es 0 porque está parado en el semáforo). «Paso ▶»: unidades: la velocidad está en km/h y el tiempo en segundos; hay que pasar a m/s, como en el bloque 2. Después, fórmula, sustituir y resolver.',
      'Resultado: unos 4,4 m/s²: gana 4,4 m/s cada segundo. La trampa: 80 / 5 = 16 está mal, porque mezcla km/h con segundos. El otro resuelto del libro (VI, el motorista que frena de 120 a 90 km/h, −2,8 m/s²) lo pueden leer en casa: es el mismo método.'],
   cuerpo:(r,st)=>tarjE(L,r,st,1,[null])+oc(r>=1,'<p class="box" style="font-size:1.8rem">'+rojo('Trampa: ')+aa('a')+' = '+fr(vv('80'),tt('5'))+' = 16 '+rojo('✗')+' mezcla km/h con segundos. Primero, todo en m/s y s.'+'</p>'),
   rev:[''],
   nota:'Verificado: 80 km/h = 200/9 ≈ 22,2 m/s; a = 40/9 ≈ 4,4 m/s² (también con 22,2 redondeado); trampa 80 / 5 = 16 (calculos_UD3.py, B4b). R160.VI: (25 − 33,3) / 3 ≈ −2,8 m/s², solo en el guion y en el libro. El libro pone el paso de unidades entre los datos y la fórmula; aquí es un paso propio del método. Error típico (F4): «mezclar km/h y segundos». Dónde es fácil equivocarse al explicar: escribir «≈ 22,2» y luego usar 22 (sale 4,4 igual, pero hay que mantener un decimal).'}})(),

  (()=>{const L=[
     {q:('A160.22. Una moto pasa de '+KH('104')+' a '+KH('120')+' en '+TS('2')+' para adelantar.'),
      pasos:P4a(DAT(KH('104'),KH('120'),TS('2')),KH('104')+' ≈ '+MS('28,9')+' ; '+KH('120')+' ≈ '+MS('33,3'),SU('33,3','28,9','2'),'2,2',' ≈ '),fin:AC('2,2')},
     {q:('Un patinete va a '+KH('18')+' y frena hasta pararse en '+TS('2')+'.'),
      pasos:P4a(DAT(KH('18'),'0',TS('2')),KH('18')+' = '+MS('5'),SU('0','5','2'),'−2,5').concat(['negativa: frena']),fin:AC('−2,5')}];
   return{id:'b4b-practica',sub:'5.2',ep:'5.2',parte:2,kick:'5.2. Práctica',titulo:'Problemas con cambio de unidades',min:7,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Dos problemas con la velocidad en km/h. a) Actividad 22 del libro: la moto que adelanta; aquí hay dos velocidades que pasar a m/s. b) Un patinete que frena hasta pararse (educación vial: a 18 km/h necesita 2 s para pararse). Que hagan la a) en la libreta, con el método completo; «Paso ▶» uno a uno al corregir. Después la b).',
      'Resultados: a) unos 2,2 m/s²; b) −2,5 m/s², frena. En la a), si alguien ha dividido (120 − 104) / 2 = 8, ha mezclado km/h con segundos. Comprobación rápida del cambio: dividir entre 3,6 da lo mismo que los factores.'],
   cuerpo:(r,st)=>tarjE(L,r,st,2),
   rev:[''],
   nota:'Verificado: A160.22: 104 km/h ≈ 28,9 m/s y 120 km/h ≈ 33,3 m/s; a = 20/9 ≈ 2,2 m/s² (también con los redondeos 33,3 − 28,9 = 4,4 y 4,4 / 2 = 2,2). Patinete: 18 km/h = 5 m/s; a = (0 − 5) / 2 = −2,5 m/s² (calculos_UD3.py, B4b). La conversión va en una línea (resultado redondeado) para que quepa en la tarjeta; el método de factores se ha hecho en el resuelto. Error típico (F4): (120 − 104) / 2 = 8 (mezcla km/h y s). Es la pantalla que más tiempo real consume (diseño §2): si no da tiempo, la b) queda para el inicio de B5.'}})(),

  (()=>{const L=[{q:'Una imagen cada segundo.',pasos:[1,2,3,4,5].map(k=>(tt('t = '+k+' s')+': coche '+ss((k*k)+' m')+' ; MRU '+ss((5*k)+' m')))}];
   const pre='Predice: el coche que arranca, ¿recorre la misma distancia cada segundo?';
   const fin='Con aceleración, cada segundo recorre más que el anterior: 1, 3, 5, 7 y 9 m.';
   const n0=(r,st)=>nk(L,0,r,st);
   return{id:'b4b-estela',sub:'6',ep:'6',parte:2,kick:K6,titulo:'¿Distancias iguales?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Como la foto de la pelota del bloque 3, pero ahora con dos móviles y una imagen cada segundo. Arriba, un coche que arranca con a = 2 m/s²; abajo, un móvil con MRU a 5 m/s. Antes del primer paso, que predigan: ¿el coche de arriba recorre lo mismo cada segundo? Cada «Paso ▶» avanza un segundo y deja una imagen en cada fila.',
      'Abajo, siempre 5 m cada segundo: MRU. Arriba, 1, 3, 5, 7 y 9 m: cada segundo recorre más, porque va cada vez más rápido. Y a los 5 s los dos están en 25 m. La foto de la p. 161 (la pelota que cae) muestra lo mismo: las imágenes se separan cada vez más.'],
   cuerpo:(r,st)=>'<div class="b4sc">'+figA13a(r>=1?5:n0(r,st))+'</div>'+linea(L,r,st,pre,fin),
   anim:(el,r,st)=>A.corre('b4b-estela',n0(r,st),v=>v>=1&&v<=5?{dur:1400,de:v-1,a:v,cada:x=>a13Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: coche con a = 2 m/s² desde el reposo: s = t² → 0, 1, 4, 9, 16 y 25 m (huecos 1, 3, 5, 7 y 9 m); MRU a 5 m/s: 0, 5, 10, 15, 20 y 25 m (huecos de 5 m); coinciden a los 5 s en 25 m (calculos_UD3.py, B4b). La fórmula s = t² no se enseña: solo las posiciones. Animación A13a (diseño §5): cada Paso ▶ avanza 1 s (1,4 s de animación), deja la imagen de cada fila y la cota del hueco; el fotograma final (6 imágenes por fila, cotas y «llegan juntos a 25 m») es la figura fija. Estroboscópica propia (diseño §7, conflicto 3): la foto de Q161.1 solo cualitativa [VERIFICAR figura: Q161.1]. Enlaza con A5 (B3a). Dónde es fácil equivocarse al explicar: decir que el coche de arriba «va más lento» todo el rato (al final va a 10 m/s, el doble que el MRU).'}})(),

  (()=>{const L=[{q:'El mismo coche, en las dos gráficas.',pasos:[
       ('el coche arranca: la '+vtT()+' sube en recta y la '+stS()+' sube en curva'),
       (vtT()+': <b>recta inclinada</b>; cada segundo sube '+MS('2')+'. La pendiente es la '+aa('aceleración')+'.'),
       (stS()+': <b>curva</b> (parábola); el MRU, en gris, es una recta. Llegan juntos a '+ss('25 m')+'.')]}];
   const pre=('El coche que arranca ('+AC('a = 2')+'), dibujado en dos gráficas. ¿Qué forma tendrá cada una?');
   const fin=('MRUA: la '+vtT()+' es una recta inclinada y la '+stS()+' es una curva.');
   const p=(r,st)=>nk(L,0,r,st)>=1?1:0;
   return{id:'b4b-graficas',sub:'6',ep:'6',parte:2,kick:K6,titulo:'Las gráficas del MRUA',min:5,solo:1,ej:L,ejHasta:0,
   g:['Gráficas de un movimiento con aceleración constante (p. 161). El mismo coche de antes, a = 2 m/s². Pregunta previa: ¿qué forma tendrá la v-t? ¿Y la s-t? Que dibujen en la libreta lo que creen. «Paso ▶»: las gráficas se dibujan (9 s); en gris, el MRU a 5 m/s para comparar. Segundo «Paso ▶»: la v-t y su pendiente. Tercero: la s-t.',
      'En la v-t, una recta inclinada: la velocidad sube lo mismo cada segundo (2 m/s), y eso es la aceleración; cuanto más inclinada, más aceleración. En la s-t, una curva: cada segundo recorre más. La recta gris (MRU) llega a los 25 m a la vez. Recordad: horizontal en la v-t, MRU; inclinada en la v-t, MRUA.'],
   cuerpo:(r,st)=>'<div class="b4sc">'+figA13b(p(r,st)?5:0,r>=1?3:nk(L,0,r,st))+'</div>'+linea(L,r,st,pre,fin),
   anim:(el,r,st)=>A.corre('b4b-graficas',p(r,st),v=>v===1?{dur:9000,de:0,a:5,cada:x=>a13bPon(el,x)}:null),
   rev:[''],
   nota:'Verificado: v-t de 0 a 10 m/s en 5 s (2 m/s cada segundo: a = 2 m/s²); s-t 0, 1, 4, 9, 16 y 25 m; MRU a 5 m/s: v-t horizontal en 5, s-t recta hasta 25 m; la curva va por debajo de la recta y se juntan a los 5 s (vₘ del coche = 25 / 5 = 5 m/s) (calculos_UD3.py, B4b). Animación A13b (diseño §5): un tramo de 9 s con el primer Paso ▶; dos UDH.A.ejes en la misma SVG, como A7. Velocidad en morado, pendiente (triángulo 1 s / 2 m/s) en cian, MRU en gris. El fotograma final es la figura fija. Error típico (F4): «la gráfica es el dibujo del camino» y «recta = MRU» sin mirar los ejes. A161.24 y A161.25 (deducir ecuaciones), ampliación.'}})(),

  (()=>{const L=[{q:'A163.45. Dos motos salen del reposo.',pasos:[
       'a) Sin cálculos: <b>A</b>, porque su recta está más inclinada.',
       'b) Moto A: '+SU('40','0','5')+' = '+AC('8'),
       'b) Moto B: '+SU('25','0','5')+' = '+AC('5'),
       ('Con el punto de '+TS('1')+' sale lo mismo: 8 y 5 m/s cada segundo.')]}];
   const pre=('Dos motos, A y B. ¿Cuál lleva más '+aa('aceleración')+'? Decídelo sin hacer cálculos.');
   const fin=('En la '+vtT()+', cuanto más inclinada está la recta, más '+aa('aceleración')+'.');
   return{id:'b4b-pendiente',sub:'6',ep:'6',parte:2,kick:K6,titulo:'La pendiente de la v-t',min:4,solo:1,ej:L,ejHasta:0,
   g:['Actividad 45 de la p. 163. Primero los ejes: velocidad en m/s y tiempo en s. a) Sin cálculos: ¿cuál acelera más? A mano alzada, y que alguien lo justifique. «Paso ▶»: se resalta la recta de A. Siguientes: la aceleración de cada moto con la fórmula, leyendo en la gráfica la velocidad a los 5 s. Último: con el punto de 1 s.',
      'A: 8 m/s²; B: 5 m/s². La más inclinada es la que más acelera. Se puede leer cualquier punto de la recta: a los 5 s, 40 y 25 m/s; a 1 s, 8 y 5 m/s. Sale lo mismo porque la aceleración es constante.'],
   cuerpo:(r,st)=>'<div class="b4sc">'+fig45(r>=1?0:nk(L,0,r,st))+'</div>'+linea(L,r,st,pre,fin),
   rev:[''],
   nota:'Verificado: A: (40 − 0) / 5 = 8 m/s² y 8 / 1 = 8; B: (25 − 0) / 5 = 5 m/s² y 5 / 1 = 5 (calculos_UD3.py, B4b). [VERIFICAR figura: A163.45] puntos de la transcripción: A (0,0), (1,8)…(5,40); B (0,0), (1,5)…(5,25). Moto B en trazo discontinuo para distinguirla sin otro color (las dos son velocidades, morado). Resaltado amarillo = paso en curso; tiempo en naranja y cambio de velocidad en cian. Error típico (F4): leer la velocidad final (40) como aceleración.'}})(),

  {id:'b4b-copia',sub:'6',ep:'6',parte:2,kick:'6. Al cuaderno',titulo:'Las gráficas del MRUA',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar, por filas: MRU y MRUA; la v-t de cada uno; la s-t de cada uno; y la pendiente de la v-t, que es la aceleración.',
      'Al cuaderno: la copia 6.1, cada cosa en su renglón, y el ejemplo. Cinco minutos. Primero las tres mini gráficas y después la v-t del ejemplo con su triángulo (5 s en naranja, 10 m/s en cian): a mano alzada, no hace falta regla.'],
   cuerpo:'<div class="b4rows">'+fila(MRU,'movimiento rectilíneo uniforme')+fila(MRUA,'movimiento rectilíneo uniformemente acelerado')+'</div>'+
     '<div class="b4cg" style="margin-top:.6rem"><span></span><span class="b4h">'+MRU+'</span><span class="b4h">'+MRUA+'</span>'+
       '<span class="b4h">'+vtT()+'</span><span class="b4m">'+miniG('vH')+'recta horizontal'+'</span><span class="b4m">'+miniG('vI')+'recta inclinada'+'</span>'+
       '<span class="b4h">'+stS()+'</span><span class="b4m">'+miniG('sR')+'recta'+'</span><span class="b4m">'+miniG('sC')+'curva (parábola)'+'</span></div>'+
     '<div class="b4rows" style="margin-top:.5rem">'+fila('Pendiente de la '+vtT(),aa(ACE))+'</div>',
   cmin:5,
   cuad:C('6.1 Las gráficas del MRUA',[
       [MRU,['movimiento rectilíneo uniforme']],
       [MRUA,['movimiento rectilíneo uniformemente acelerado']],
       [mg('vH')+vtT()+' del MRU',['recta horizontal']],
       [vtT()+' del MRUA',['recta inclinada']],
       [mg('sR')+stS()+' del MRU',['recta']],
       [mg('sC')+stS()+' del MRUA',['curva (parábola)']],
       ['Pendiente de la '+vtT(),[aa(ACE)]]],
     figCopV2()+'<p class="xl b4cq">'+vtT()+' de 0 a 10 m/s en 5 s:'+'<br>'+aa('a')+' = '+fr(vv('10'),tt('5'))+' = '+AC('2')+'</p>'),
   nota:'Verificado: ejemplo 10 / 5 = 2 m/s²; cuadEj del alumno con traducción: 16 / 4 = 4; horizontal → 0; (0 − 20) / 4 = −5 m/s² (calculos_UD3.py, B4b). Copia 6.1 (esquema C, diseño §3): contraste completo MRU frente a MRUA; en pantalla, filas paralelas con mini gráficas (columnas MRU y MRUA alineadas); en la copia, un concepto por renglón (reglas §4). cmin 5: supera el techo (APP.cmin.sesion = 3), aceptado por Jon (10/12/2026, regla M4 §7.2). Ejemplo visual: v-t de 0 a 10 m/s en 5 s con el triángulo de 5 s (naranja) y 10 m/s (cian) → a = 2 m/s²; tres mini gráficas (v-t del MRU, s-t del MRU y del MRUA); la v-t del MRUA es la del ejemplo. Única copia de B4b. Pantalla de copia propia (min 0 + cmin 5). Abreviatura ucraniana РПРП (рівноприскорений прямолінійний рух) [VERIFICAR con nativo].'},

  {id:'b4b-bisagra',sub:'6',ep:'6',parte:2,kick:'6. ¿Seguimos?',titulo:'¿Qué hace el móvil?',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: la gráfica v-t de un móvil es una recta que sube de 0 a 12 m/s en 4 s. ¿Qué hace el móvil? Opciones A, B, C y D. Primero los ejes; que hagan la cuenta antes de levantar la mano. Cuenta las manos de cada opción; no reveles nada todavía.',
      'Respuesta C: acelera con a = 12 / 4 = 3 m/s². A: cree que la gráfica es el dibujo del camino. B: «recta = MRU» sin mirar que está inclinada y que es una v-t. D: lee la velocidad final como aceleración. Si muchos eligen B, volver a la copia: horizontal en la v-t, MRU; inclinada, MRUA.'],
   cuerpo:r=>dos('<div class="b4sc">'+figBisB()+'</div>','<p class="preg" style="font-size:2rem">'+('La gráfica '+vtT()+' de un móvil es una recta que sube de '+MS('0')+' a '+MS('12')+' en '+TS('4')+'. ¿Qué hace?')+'</p>'+
     '<p class="b4op"><b>A)</b> '+'Sube una cuesta.'+'</p>'+
     '<p class="b4op"><b>B)</b> '+'Va a velocidad constante: la gráfica es una recta.'+'</p>'+
     '<p class="b4op">'+OK(r>=1,'<b>C)</b> '+'Acelera con '+AC('a = 3'))+'</p>'+
     '<p class="b4op"><b>D)</b> '+'Acelera con '+AC('a = 12')+'</p>'+
     oc(r>=1,'<p class="box" style="font-size:1.8rem">'+('Recta inclinada en la '+vtT()+': MRUA. ')+SU('12','0','4')+' = '+AC('3')+'.</p>'),'0 1 min(900px,48%)'),
   rev:[''],
   nota:'Verificado: (12 − 0) / 4 = 3 m/s² ✔; distractor D = 12 (velocidad final leída como aceleración) (calculos_UD3.py, B4b). Bisagra del diseño (§4): las tres concepciones erróneas son de la capa didáctica (F4 §3): gráfica = dibujo del camino (A), recta = MRU sin mirar ejes ni inclinación (B), confundir v con a (D). Formativa: no se registra. Alternativa de ítem de argumentación (regla 6.7): «si la gráfica v-t es una recta, el movimiento es un MRU».'},

 ]});
})();
