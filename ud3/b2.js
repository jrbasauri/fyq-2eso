/* UD3 FyQ — Bloque 2 — La velocidad (epígrafes 3, 3.1, 3.2 y 3.3 del libro, págs. 153-154) — 16/11/2026
   Diseño cerrado: diseño interno Tres sesiones en este archivo: B2a (parte 1), B2b (parte 2, p. 154: unidades, factores de conversión; 35 + 3 min de copia) y B2c (parte 3, pp. 153-154: horas y minutos, velocidad media de un recorrido; 34 + 3 min de copia). B2b y B2c añadidas el 16/11/2026; B2a sin cambios.
   B2a — Velocidad media e instantánea (p. 153): 10 pantallas, 33 min + 4 min de copia (3.1.1, cmin 4: supera el techo APP.cmin.sesion, aceptado por M4 §7.2).
   Colores: tiempo naranja (APP.colores.tiempo), velocidad morado (APP.colores.velocidad), distancia recorrida s en negro; posición azul solo si aparece; verde/rojo solo para correcto/incorrecto.
   Animaciones (ruta 2): campo anim de pantalla + UDH.A del motor. A1 (pantallas 3 y 4), A2 (pantalla 6, velocímetro), A3 (bisagra). Cada pulsación reproduce un tramo y para;
   el SVG del cuerpo trae dibujado el fotograma final de cada estado (sin animación, figura fija correcta).
   Guion (g) y notas, solo en español. Cuentas: cálculos de la unidad, sección B2. */
(function(){
'use strict';
const {C,CP,T,A}=window.UDH;
const {L1,tb,idxB,mag,ES,tarjetas}=UDH.L;
const K=(window.APP&&APP.colores)||{};
const CT=K.tiempo||'#c2410c',CV=K.velocidad||'#7e22ce',NG='#000',GR='#cbd5e1',AX='#475569',TX='#334155',OSC='#111827';
/* espacio duro entre número y unidad dentro de las magnitudes (F4, 12/12/2026): evita «400» / «m» en dos líneas */
const nb=h=>h.replace(/(\d) (?=(?:km\/h|m\/s|km|min|cm|h|s|m|g|kg)(?![\wáéíóúñ]))/g,'$1\u00a0');
const pos=h=>mag('posicion',nb(h)),tt=h=>mag('tiempo',nb(h)),vv=h=>mag('velocidad',nb(h)),ss=h=>'<b style="color:'+NG+'">'+nb(h)+'</b>';
const VM='v<sub>m</sub>';
const U=k=>k;
const UH=()=>({h:U('h'),min:U('min'),s:U('s')});
const N=A.n;
/* bloque oculto pero con su sitio reservado (la maquetación no salta) */
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const tarjN=(L,r,st,n)=>tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+n+',minmax(0,1fr))"');
const tarj1=(L,r,st)=>tarjN(L,r,st,1);
/* figura a la izquierda y texto a la derecha; en móvil, una debajo de otra */
const dos=(fig,txt,fb)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div style="flex:'+(fb||'0 1 auto')+';max-width:100%">'+fig+'</div><div style="flex:1 1 300px;min-width:260px">'+txt+'</div></div>';
const svg=(w,h,inner,lab,mh)=>'<div class="fgm"><svg class="ud-an" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" preserveAspectRatio="xMinYMid meet" style="display:block;width:100%;max-width:'+Math.round(w*1.3)+'px;max-height:'+(mh||50)+'vh;height:auto">'+inner+'</svg></div>';
const txt=(x,y,t,o)=>{o=o||{};return'<text'+(o.k?' class="'+o.k+'"':'')+' x="'+x+'" y="'+y+'" font-size="'+(o.s||15)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||TX)+'"'+(o.b?' font-weight="700"':'')+(o.v===false?' visibility="hidden"':o.v===true?' visibility="visible"':'')+'>'+t+'</text>'};
const lin=(x1,y1,x2,y2,c,w,extra)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(extra||'')+'/>';
const q=(el,s)=>el.querySelector(s);
/* Estado de una pantalla con pasos: pasos dados (todos si ya se pulsó «Siguiente») */
const est=(L,r,st)=>r>=1?L.reduce((a,x)=>a+x.pasos.length,0):(st?st.n.reduce((a,x)=>a+x,0):0);

/* ---------- A1 — tramo 1 (pantalla 3): mismo tiempo, 12 min = 1/5 h. Guepardo 100 km/h, caracol 55 m/h ---------- */
const A1X0=225,A1X1=610,A1Y=[135,250];
const a1=th=>{const u=th/0.2;return{t:'t = '+A.hms(th*3600,UH(),0),xg:(A1X0+(A1X1-A1X0)*u).toFixed(1),xc:(A1X0+(A1X1-A1X0)*0.04*u).toFixed(1),
  sg:'s = '+N(100*th,1)+' '+U('km'),sc:'s = '+N(55*th,1)+' '+U('m')}};
function carril(y,nom,cls,x,sv){return txt(14,y-12,nom,{a:'start',s:27,b:1,c:TX})+txt(14,y+30,sv,{a:'start',s:27,b:1,c:NG,k:cls+'-s'})+
  lin(A1X0,y,A1X1,y,GR,10,' stroke-linecap="round"')+lin(A1X0,y-20,A1X0,y+20,AX,3)+
  '<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="16" fill="'+OSC+'"/>'}
function figA1(th){const o=a1(th);
  return svg(640,330,txt(14,44,o.t,{a:'start',s:34,b:1,c:CT,k:'a1-t'})+
    carril(A1Y[0],'Guepardo','a1-g',o.xg,o.sg)+carril(A1Y[1],'Caracol','a1-c',o.xc,o.sc)+
    txt(14,318,'⚠ Escala no realista: con la real, el caracol no se movería.',{a:'start',s:19,c:'#64748b'}),
    'Guepardo y caracol durante el mismo tiempo',52)}
const a1Pon=(el,th)=>{const o=a1(th);A.txt(q(el,'.a1-t'),o.t);A.pon(q(el,'.a1-g'),{cx:o.xg});A.pon(q(el,'.a1-c'),{cx:o.xc});A.txt(q(el,'.a1-g-s'),o.sg);A.txt(q(el,'.a1-c-s'),o.sc)};

/* ---------- A1 — tramo 2 (pantalla 4): misma distancia, 100 m. p de 0 a 1: guepardo (3,6 s); p de 1 a 2: caracol en cámara rápida (20/11 h) ---------- */
const TG=3.6,TC=100/55*3600,B2X0=170,B2X1=440;
const a1b=p=>{const t=p<=1?TG*p:TG+(TC-TG)*(p-1),fx=m=>(B2X0+(B2X1-B2X0)*Math.min(100,m)/100).toFixed(1);
  return{t:'t = '+A.hms(t,UH(),1),xg:fx(100/TG*t),xc:fx(55*t/3600),vg:p>=1,vc:p>=2,ff:p>1&&p<2}};
function figA1b(p){const o=a1b(p),fin=B2X1;
  const carr=(y,nom,cls,x,lab,vis)=>txt(14,y+9,nom,{a:'start',s:27,b:1,c:TX})+lin(B2X0,y,B2X1,y,GR,10,' stroke-linecap="round"')+lin(B2X0,y-20,B2X0,y+20,AX,3)+
    '<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="16" fill="'+OSC+'"/>'+txt(fin+28,y+10,lab,{a:'start',s:27,b:1,c:CT,k:cls+'-l',v:vis});
  return svg(700,340,txt(14,44,o.t,{a:'start',s:34,b:1,c:CT,k:'a1b-t'})+txt(14,84,'⏩ cámara rápida',{a:'start',s:24,b:1,c:'#64748b',k:'a1b-ff',v:o.ff})+
    lin(fin,108,fin,285,NG,3,' stroke-dasharray="8 6"')+txt(fin,320,'100 '+U('m'),{s:25,b:1,c:NG})+txt(B2X0,320,'0 '+U('m'),{s:25,c:NG})+
    carr(150,'Guepardo','a1b-g',o.xg,A.hms(TG,UH(),1),o.vg)+carr(245,'Caracol','a1b-c',o.xc,A.hms(TC,UH(),1),o.vc),
    'Guepardo y caracol recorriendo 100 m',46)}
const a1bPon=(el,p)=>{const o=a1b(p);A.txt(q(el,'.a1b-t'),o.t);A.pon(q(el,'.a1b-g'),{cx:o.xg});A.pon(q(el,'.a1b-c'),{cx:o.xc});
  A.pon(q(el,'.a1b-g-l'),{visibility:o.vg?'visible':'hidden'});A.pon(q(el,'.a1b-c-l'),{visibility:o.vc?'visible':'hidden'});A.pon(q(el,'.a1b-ff'),{visibility:o.ff?'visible':'hidden'})};

/* ---------- A2 (pantalla 6): viaje de 33 km en 30 min con una parada. t en min, v en km/h (cálculos de la unidad, VIAJE) ---------- */
const VIAJE=[[0,2,0,90],[2,12,90,90],[12,14,90,0],[14,18,0,0],[18,20,0,90],[20,28,90,90],[28,30,90,0]];
const vV=t=>{for(const x of VIAJE)if(t<=x[1])return x[2]+(x[3]-x[2])*(t-x[0])/(x[1]-x[0]);return 0};
const sV=t=>{let s=0;for(const x of VIAJE){if(t<=x[0])break;const d=Math.min(t,x[1])-x[0];s+=(x[2]*d+(x[3]-x[2])/(2*(x[1]-x[0]))*d*d)/60}return s};
const DX=300,DY=330,DR=215,RX0=70,RX1=530;
const a2=t=>{const v=vV(t),s=sV(t);return{ang:-90+180*v/120,v:N(v,0)+' '+U('km/h'),t:'t = '+A.hms(t*60,UH(),0),s:'s = '+N(s,1)+' '+U('km'),
  vm:t>0?N(s/(t/60),1)+' '+U('km/h'):'—',xc:(RX0+(RX1-RX0)*s/33-22).toFixed(1)}};
function figA2(t){const o=a2(t);let d='';
  d+=lin(RX0,40,RX1,40,'#94a3b8',12,' stroke-linecap="round"')+txt(RX0,80,'salida',{s:20,c:'#64748b'})+txt(RX1,80,'llegada',{s:20,c:'#64748b'})+
    '<rect class="a2-car" x="'+o.xc+'" y="27" width="44" height="26" rx="7" fill="'+OSC+'"/>';
  d+='<path d="M'+(DX-DR)+' '+DY+' A'+DR+' '+DR+' 0 0 1 '+(DX+DR)+' '+DY+'" fill="none" stroke="'+AX+'" stroke-width="5"/>';
  for(let v=0;v<=120;v+=10){const th=Math.PI-Math.PI*v/120,c=Math.cos(th),sn=Math.sin(th),m=v%30===0,r1=DR-(m?30:16);
    d+=lin((DX+DR*c).toFixed(1),(DY-DR*sn).toFixed(1),(DX+r1*c).toFixed(1),(DY-r1*sn).toFixed(1),AX,m?4:2);
    if(m)d+=txt((DX+(DR-62)*c).toFixed(1),(DY-(DR-62)*sn+9-(v%120===0?30:0)).toFixed(1),v,{s:27,c:TX})}
  d+='<line class="a2-ag" x1="'+DX+'" y1="'+DY+'" x2="'+DX+'" y2="'+(DY-DR+40)+'" stroke="'+CV+'" stroke-width="9" stroke-linecap="round" transform="'+A.rot(o.ang,DX,DY)+'"/>';
  d+='<circle cx="'+DX+'" cy="'+DY+'" r="15" fill="'+CV+'"/>'+txt(DX,DY-60,'velocímetro',{s:20,c:'#64748b'})+txt(DX,DY+54,o.v,{s:40,b:1,c:CV,k:'a2-v'});
  d+=txt(30,452,o.t,{a:'start',s:34,b:1,c:CT,k:'a2-t'})+txt(330,452,o.s,{a:'start',s:34,b:1,c:NG,k:'a2-s'})+
    '<text x="30" y="512" font-size="34" font-weight="700" fill="'+CV+'">v<tspan font-size="22" dy="8">m</tspan><tspan dy="-8"> = s / t = </tspan><tspan class="a2-vm">'+o.vm+'</tspan></text>';
  return svg(600,530,d,'Velocímetro y velocidad media durante un viaje en coche',54)}
const a2Pon=(el,t)=>{const o=a2(t);A.aguja(q(el,'.a2-ag'),o.ang,DX,DY);A.txt(q(el,'.a2-v'),o.v);A.txt(q(el,'.a2-t'),o.t);A.txt(q(el,'.a2-s'),o.s);A.txt(q(el,'.a2-vm'),o.vm);A.pon(q(el,'.a2-car'),{x:o.xc})};
const A2T=[0,12,18,30];

/* ---------- A3 (bisagra): corredor 1 a 18 km/h; corredor 2, 5 s a 9 km/h y 5 s a 27 km/h. Coinciden en los 50 m a los 10 s ---------- */
const B0=175,B1=455,BY=[150,275],GX=545,GR3=46;
const x3=[t=>5*t,t=>t<=5?2.5*t:12.5+7.5*(t-5)],v3=[t=>t<=0?0:18,t=>t<=0?0:t<5?9:27];
const a3=t=>[0,1].map(k=>{const v=v3[k](t);return{x:(B0+(B1-B0)*x3[k](t)/50).toFixed(1),ang:-90+180*v/30,v:N(v,0)+' '+U('km/h')}}).concat([{t:'t = '+N(t,1)+' '+U('s')}]);
function figA3(t){const o=a3(t);let d=txt(14,42,o[2].t,{a:'start',s:34,b:1,c:CT,k:'a3-t'})+txt(B0,92,'0 '+U('m'),{s:24,c:NG})+txt(B1,92,'50 '+U('m'),{s:24,b:1,c:NG})+lin(B1,104,B1,320,NG,3,' stroke-dasharray="8 6"');
  [0,1].forEach(k=>{const y=BY[k];
    d+=txt(14,y+9,('Corredor '+(k+1)),{a:'start',s:25,b:1,c:TX})+lin(B0,y,B1,y,GR,10,' stroke-linecap="round"')+
      '<g class="a3-r'+k+'" transform="translate('+o[k].x+' '+y+')"><circle r="17" fill="'+OSC+'"/>'+txt(0,7,k+1,{s:20,b:1,c:'#fff'})+'</g>'+
      '<path d="M'+(GX-GR3)+' '+(y+4)+' A'+GR3+' '+GR3+' 0 0 1 '+(GX+GR3)+' '+(y+4)+'" fill="none" stroke="'+AX+'" stroke-width="4"/>'+
      '<line class="a3-g'+k+'" x1="'+GX+'" y1="'+(y+4)+'" x2="'+GX+'" y2="'+(y+4-GR3+8)+'" stroke="'+CV+'" stroke-width="6" stroke-linecap="round" transform="'+A.rot(o[k].ang,GX,y+4)+'"/>'+
      txt(GX,y+36,o[k].v,{s:24,b:1,c:CV,k:'a3-v'+k})});
  return svg(600,340,d,'Dos corredores que coinciden en la marca de los 50 m',50)}
const a3Pon=(el,t)=>{const o=a3(t);[0,1].forEach(k=>{A.pon(q(el,'.a3-r'+k),{transform:'translate('+o[k].x+' '+BY[k]+')'});A.aguja(q(el,'.a3-g'+k),o[k].ang,GX,BY[k]+4);A.txt(q(el,'.a3-v'+k),o[k].v)});A.txt(q(el,'.a3-t'),o[2].t)};

/* ---------- B2b — B2c — ayudantes de conversión de unidades (16/11/2026) ---------- */
const kmU=U('km'),mU=U('m'),hU=U('h'),sU=U('s'),minU=U('min'),kmhU=U('km/h'),msU=U('m/s'),cmU='cm';
const X=h=>'<s style="text-decoration-thickness:.08em">'+h+'</s>';                       /* unidad tachada */
const xu=(u,k)=>k?X(u):u;
const fr=(a,b)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+a+'</span><span style="padding:0 .3em">'+b+'</span></span>';
/* número en formato español con punto de millares desde 1.000 (decisión del docente para exámenes y diapositivas) */
const Z=(x,d)=>{d=d||0;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');const p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return p.join(',')};
/* fracciones con color: distancia (negro) arriba y tiempo (naranja) abajo */
const fV=(a,b)=>fr(ss(a),tt(b)),fD=(a,b)=>fr(ss(a),ss(b)),fT=(a,b)=>fr(tt(a),tt(b));
const V1=(n,k)=>fV(n+' '+xu(kmU,k),'1 '+xu(hU,k)),V2=(n,k)=>fV(n+' '+xu(mU,k),'1 '+xu(sU,k));
const FKM=k=>fD('1.000 '+mU,'1 '+xu(kmU,k)),FH=k=>fT('1 '+xu(hU,k),'3.600 '+sU),FMK=k=>fD('1 '+kmU,'1.000 '+xu(mU,k)),FSH=k=>fT('3.600 '+xu(sU,k),'1 '+hU);
/* cadena de factores: d = 'a' (km/h → m/s) o 'b' (m/s → km/h); k = true: con las unidades tachadas */
const cadena=(n,d,k)=>d==='a'?V1(Z(n),k)+' × '+FKM(k)+' × '+FH(k):V2(Z(n),k)+' × '+FMK(k)+' × '+FSH(k);
const aprox=(x,dec)=>Math.abs(x-Math.round(x*Math.pow(10,dec))/Math.pow(10,dec))>1e-9;
function opera(n,d,dec){const res=d==='a'?n/3.6:n*3.6,sg=aprox(res,dec)?' ≈ ':' = ';
  return d==='a'?fV(Z(n)+' × 1.000 '+mU,'3.600 '+sU)+' = '+fV(Z(n*1000)+' '+mU,'3.600 '+sU)+sg+vv(Z(res,dec)+' '+msU)
                :fV(Z(n)+' × 3.600 '+kmU,'1.000 '+hU)+' = '+fV(Z(n*3600)+' '+kmU,'1.000 '+hU)+sg+vv(Z(res,dec)+' '+kmhU)}
function comprueba(n,d,dec){const res=d==='a'?n/3.6:n*3.6,ig=aprox(res,dec)?'≈':'=';
  return d==='a'?'el número baja'+' ('+Z(n)+' → '+Z(res,dec)+') ✔; '+Z(n)+' : 3,6 '+ig+' '+Z(res,dec)
                :'el número sube'+' ('+Z(n)+' → '+Z(res,dec)+') ✔; '+Z(n)+' × 3,6 '+ig+' '+Z(res,dec)}
/* pasos de una conversión completa (3 pasos): escribo y tacho — opero — compruebo */
const pConv=(n,d,dec)=>['escribo y tacho: '+vv(Z(n)+' '+(d==='a'?kmhU:msU))+' = '+cadena(n,d,true),
  'opero: '+opera(n,d,dec),
  'compruebo: '+comprueba(n,d,dec)];
const rojo=h=>'<b style="color:#b91c1c">'+h+'</b>',verde=h=>'<b style="color:var(--ok,#15803d)">'+h+'</b>';

/* ---------- A4 (B2b, pantalla 3): 20 m/s = 20 m cada segundo. Cinta de 100 m; un tic por segundo, un bloque de 20 m por tic ---------- */
const R4X0=50,R4W=125;
const a4=x=>{const n=Math.min(5,Math.floor(x+1e-6));return{n,t:'t = '+n+' '+U('s'),s:'s = '+(n*20)+' '+U('m'),xc:(R4X0+R4W*n).toFixed(1)}};
function figA4(n){const o=a4(n);
  let d=txt(14,44,o.t,{a:'start',s:34,b:1,c:CT,k:'a4-t'})+txt(250,44,o.s,{a:'start',s:34,b:1,c:NG,k:'a4-s'})+txt(486,44,'v = 20 '+U('m/s'),{a:'start',s:34,b:1,c:CV});
  for(let i=0;i<5;i++){const on=i<n,x=R4X0+R4W*i,cx=x+R4W/2;
    d+='<rect class="a4-b'+i+'" x="'+x+'" y="108" width="'+R4W+'" height="62" fill="'+(on?'#cbd5e1':'#f1f5f9')+'" stroke="'+AX+'" stroke-width="2"/>'+
      txt(cx,148,'20 '+U('m'),{s:25,b:1,c:NG,k:'a4-l'+i,v:on})+
      '<circle class="a4-d'+i+'" cx="'+cx+'" cy="246" r="26" fill="'+(on?CT:'#fff')+'" stroke="'+CT+'" stroke-width="3"/>'+
      txt(cx,255,(i+1),{s:27,b:1,c:on?'#fff':CT,k:'a4-dn'+i})}
  for(let k=0;k<=5;k++)d+=txt(R4X0+R4W*k,198,(20*k)+(k===0?' '+U('m'):''),{s:22,c:NG});
  d+='<circle class="a4-c" cx="'+o.xc+'" cy="88" r="16" fill="'+OSC+'"/>';
  d+=txt(R4X0,300,'Cada segundo, 20 m más: 20 m/s = 20 metros cada segundo.',{a:'start',s:22,b:1,c:CV});
  return svg(700,320,d,'Un coche a 20 m/s avanza 20 m cada segundo',50)}
const a4Pon=(el,x)=>{const o=a4(x);A.txt(q(el,'.a4-t'),o.t);A.txt(q(el,'.a4-s'),o.s);A.pon(q(el,'.a4-c'),{cx:o.xc});
  for(let i=0;i<5;i++){const on=i<o.n;A.pon(q(el,'.a4-b'+i),{fill:on?'#cbd5e1':'#f1f5f9'});A.pon(q(el,'.a4-l'+i),{visibility:on?'visible':'hidden'});A.pon(q(el,'.a4-d'+i),{fill:on?CT:'#fff'});A.pon(q(el,'.a4-dn'+i),{fill:on?'#fff':CT})}};

/* ---------- A2b (B2c, pantalla 5): 1 h a 10 km/h y 9 h a 90 km/h; barra de tiempo proporcional y aguja de la velocidad media (acaba en 82, no en 50) ---------- */
const BX0=40,BW=600,GCX=340,GCY=410,GR2=190;
const sB=t=>t<=1?10*t:10+90*(t-1);
const a2b=t=>{const s=sB(t),vm=t>0?s/t:0;return{t:'t = '+A.n(t,1)+' '+U('h'),s:'s = '+A.n(s,0)+' '+U('km'),vm:t>0?A.n(vm,1)+' '+U('km/h'):'—',ang:-90+180*vm/100,px:(BX0+BW*t/10).toFixed(1),w:(BW*t/10).toFixed(1),fin:t>=10}};
function figA2b(t){const o=a2b(t);let d='';
  d+=txt(14,40,o.t,{a:'start',s:34,b:1,c:CT,k:'a2b-t'})+txt(250,40,o.s,{a:'start',s:34,b:1,c:NG,k:'a2b-s'});
  d+='<rect x="'+BX0+'" y="70" width="'+(BW/10)+'" height="44" fill="#fed7aa" stroke="'+AX+'" stroke-width="2"/><rect x="'+(BX0+BW/10)+'" y="70" width="'+(BW*0.9)+'" height="44" fill="#ffedd5" stroke="'+AX+'" stroke-width="2"/>';
  d+='<rect class="a2b-p" x="'+BX0+'" y="70" width="'+o.w+'" height="44" fill="'+CT+'" opacity="0.45"/><line class="a2b-mk" x1="'+o.px+'" y1="58" x2="'+o.px+'" y2="126" stroke="'+CT+'" stroke-width="5"/>';
  d+=txt(BX0,150,'1 '+U('h')+' — 10 '+U('km/h'),{a:'start',s:22,b:1,c:TX})+txt(BX0+BW*0.55,150,'9 '+U('h')+' — 90 '+U('km/h'),{s:22,b:1,c:TX});
  d+='<path d="M'+(GCX-GR2)+' '+GCY+' A'+GR2+' '+GR2+' 0 0 1 '+(GCX+GR2)+' '+GCY+'" fill="none" stroke="'+AX+'" stroke-width="5"/>';
  for(let v=0;v<=100;v+=10){const th=Math.PI-Math.PI*v/100,c=Math.cos(th),sn=Math.sin(th),m=v%20===0,r1=GR2-(m?28:15);
    d+=lin((GCX+GR2*c).toFixed(1),(GCY-GR2*sn).toFixed(1),(GCX+r1*c).toFixed(1),(GCY-r1*sn).toFixed(1),AX,m?4:2);
    if(m)d+=txt((GCX+(GR2-58)*c).toFixed(1),(GCY-(GR2-58)*sn+9).toFixed(1),v,{s:26,c:TX})}
  d+=lin(GCX,GCY-GR2-4,GCX,GCY-GR2-34,o.fin?'#b91c1c':'#94a3b8',5,' class="a2b-mt" stroke-dasharray="6 4"');
  d+=txt(GCX,GCY-GR2-44,o.fin?'(10 + 90) / 2 = 50 ✗':'(10 + 90) / 2 = 50 ?',{s:21,b:1,c:o.fin?'#b91c1c':'#64748b',k:'a2b-ml'});
  d+='<line class="a2b-ag" x1="'+GCX+'" y1="'+GCY+'" x2="'+GCX+'" y2="'+(GCY-GR2+38)+'" stroke="'+CV+'" stroke-width="9" stroke-linecap="round" transform="'+A.rot(o.ang,GCX,GCY)+'"/><circle cx="'+GCX+'" cy="'+GCY+'" r="15" fill="'+CV+'"/>';
  d+=txt(GCX,GCY+50,'aguja = velocidad media',{s:20,c:'#64748b'});
  d+='<text x="30" y="500" font-size="34" font-weight="700" fill="'+CV+'">v<tspan font-size="22" dy="8">m</tspan><tspan dy="-8"> = s / t = </tspan><tspan class="a2b-vm">'+o.vm+'</tspan></text>';
  return svg(680,520,d,'Barra de tiempo de un viaje de 10 horas y aguja de la velocidad media',54)}
const a2bPon=(el,t)=>{const o=a2b(t);A.txt(q(el,'.a2b-t'),o.t);A.txt(q(el,'.a2b-s'),o.s);A.txt(q(el,'.a2b-vm'),o.vm);A.aguja(q(el,'.a2b-ag'),o.ang,GCX,GCY);
  A.pon(q(el,'.a2b-p'),{width:o.w});A.pon(q(el,'.a2b-mk'),{x1:o.px,x2:o.px});
  A.pon(q(el,'.a2b-mt'),{stroke:o.fin?'#b91c1c':'#94a3b8'});A.pon(q(el,'.a2b-ml'),{fill:o.fin?'#b91c1c':'#64748b'});A.txt(q(el,'.a2b-ml'),o.fin?'(10 + 90) / 2 = 50 ✗':'(10 + 90) / 2 = 50 ?')};

/* ---------- Figuras de las copias (F4, 12/12/2026; canon M4 §7.2: toda copia lleva un ejemplo visual) ---------- */
/* 3.1.1: recta de 0 a 42 km, 2,5 h encima, 42 km debajo */
function figCop311(){const X0=50,X1=590,Y=95;
  let d=lin(X0,Y,X1,Y,AX,5,' stroke-linecap="round"')+lin(X0,Y-14,X0,Y+14,AX,4)+lin(X1,Y-14,X1,Y+14,AX,4)+
    lin(X0+4,Y-40,X1-4,Y-40,CT,4,' stroke-linecap="round"')+lin(X0+4,Y-48,X0+4,Y-32,CT,4)+lin(X1-4,Y-48,X1-4,Y-32,CT,4)+
    txt((X0+X1)/2,Y-56,'t = 2,5 '+hU,{s:32,b:1,c:CT})+
    txt(X0,Y+44,'0',{s:27,b:1,c:NG})+txt(X1,Y+44,'42 '+kmU,{s:27,b:1,c:NG})+
    txt((X0+X1)/2,Y+44,'s = 42 '+kmU,{s:32,b:1,c:NG});
  return svg(640,160,d,'Recta de 0 a 42 km recorrida en 2,5 horas',24)}
/* 3.3.1: km/h y m/s, flechas y qué pasa con el número (no se enseña ÷ 3,6 de memoria) */
function figCop331(){const bx=(x,t)=>'<rect x="'+x+'" y="22" width="130" height="54" rx="12" fill="#fff" stroke="'+CV+'" stroke-width="4"/>'+txt(x+65,60,t,{s:28,b:1,c:CV});
  const fl=(x1,x2,y)=>lin(x1,y,x2,y,AX,4,' stroke-linecap="round"')+'<path d="M'+x2+' '+y+' l'+(x2>x1?-13:13)+' -9 v18z" fill="'+AX+'"/>';
  let d=bx(8,kmhU)+bx(402,msU)+fl(158,392,36)+fl(392,158,62)+
    txt(275,26,'el número baja',{s:23,b:1,c:TX})+txt(275,92,'el número sube',{s:23,b:1,c:TX});
  return svg(540,104,d,'km/h a m/s: el número baja; m/s a km/h: el número sube',16)}
/* 3.1.2: barra de 10 h con los dos tramos a escala de tiempo (1 h y 9 h) */
function figCop312(){const X0=40,X1=600,XM=X0+(X1-X0)/10,Y=52,H=40;
  let d='<rect x="'+X0+'" y="'+Y+'" width="'+(XM-X0)+'" height="'+H+'" fill="none" stroke="'+AX+'" stroke-width="4"/><rect x="'+XM+'" y="'+Y+'" width="'+(X1-XM)+'" height="'+H+'" fill="none" stroke="'+AX+'" stroke-width="4"/>'+
    txt((X0+XM)/2,Y-12,'1 '+hU,{s:27,b:1,c:CT})+txt((XM+X1)/2,Y-12,'9 '+hU,{s:27,b:1,c:CT})+
    txt(X0,Y+H+36,'10 '+kmhU,{s:27,b:1,c:CV,a:'start'})+txt(X0,Y+H+70,'10 '+kmU,{s:27,b:1,c:NG,a:'start'})+
    txt((XM+X1)/2,Y+H+36,'90 '+kmhU,{s:27,b:1,c:CV})+txt((XM+X1)/2,Y+H+70,'810 '+kmU,{s:27,b:1,c:NG});
  return svg(640,190,d,'Barra de 10 horas: 1 hora a 10 km/h y 9 horas a 90 km/h',26)}

/* ---------- textos comunes ---------- */
const K3='3. La velocidad',K31='3.1. Velocidad media',K32='3.2. Velocidad instantánea';
const FVM=()=>vv(VM)+' = '+ss('s')+' / '+tt('t');
const BLQ2=[['3','La velocidad',['3.1.1 Velocidad media e instantánea','3.3.1 Cambio de unidades de velocidad','3.1.2 Velocidad media de un recorrido']]];
const OFF2=[['4','El movimiento rectilíneo uniforme',[]],['5-6','La aceleración y el MRUA',[]],['—','Consolidación',[]]];
/* método de 4 pasos: datos, fórmula, sustituir, resolver (con unidades) */
const P4=(s,t,v)=>['datos: '+ss('s = '+s[0]+' '+U(s[1]))+' ; '+tt('t = '+t[0]+' '+U(t[1])),
  'fórmula: '+FVM(),
  'sustituir: '+vv(VM)+' = '+ss(s[0]+' '+U(s[1]))+' / '+tt(t[0]+' '+U(t[1])),
  'resolver: '+vv(VM+' = '+v+' '+U('km/h'))];

UDH.bloque({id:'b2',etq:'Bloque 2 — La velocidad',etqCopia:'Al cuaderno',fecha:'Punto 3',titulo:'La velocidad',
 resumen:'Qué es la velocidad, cómo se calcula la velocidad media (vₘ = s / t), qué marca el velocímetro y cómo se cambian las unidades de velocidad.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'3':'La velocidad','3.1':'Velocidad media','3.2':'Velocidad instantánea','3.3':'Unidades de la velocidad'},
 pantallas:[
  /* ===================== B2a — Velocidad media e instantánea (p. 153) — parte 1 ===================== */
  {id:'b2-portada',sub:'portada',ep:'-',parte:1,kick:'UD3 — El movimiento de los cuerpos',titulo:'Bloque 2. La velocidad',min:1,
   g:['Página nueva en el cuaderno con el título «Bloque 2. La velocidad». Hoy: qué es la velocidad, cómo se calcula la velocidad media y qué marca el velocímetro. Bolígrafo en la mesa hasta «Al cuaderno»: hoy copiamos una sola vez, tres minutos.'],
   cuerpo:idxB(BLQ2,0,OFF2)+'<p class="muted">'+'En el libro: punto 3 (págs. 153 y 154). Hoy, pág. 153: velocidad media e instantánea.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 1</b> (libro, págs. 153, 154 y 162): actividades 7, 10, 30 y 31.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 2</b> (libro, págs. 154 y 162): actividades 9 d), 34 y 35.'+'</p>'+'<p class="box">'+'<b>Deberes · parte 3</b> (libro, págs. 154 y 162): Q154.1 (maratón de Viena), actividades 32 b), c) y d), y 33.'+'</p>',
   nota:'Portada del bloque 2 (ep. 3, 3.1, 3.2 y 3.3; págs. 153-154), según el diseño cerrado con el docente el 16/11 (diseño interno). Tres sesiones: B2a (esta, parte 1), B2b unidades y B2c refuerzo de unidades y velocidad media por tramos. Bloques siguientes apagados: B3 El MRU (ep. 4-4.2), B4 Aceleración y MRUA (ep. 5-6), B5 Consolidación. ⚠ El índice apagado de b1.js todavía muestra la estructura antigua (3 La velocidad, 4 MRU, 5 La aceleración, 6 Gráficas del MRUA); no se ha tocado b1.js por instrucción del docente. B2a: 33 min de pantallas + 3 min de copia = 36 min nominales (≈ 40 reales).'},


  (()=>{const L=[
     {q:'¿Qué distancia recorre cada uno en 12 min?',pasos:[('guepardo '+ss('20 km')+'; caracol '+ss('11 m'))]},
     {q:'¿Quién se mueve <b>más rápido</b>?',pasos:[('el <b>guepardo</b>: recorre más distancia en el mismo '+tt('tiempo'))],fin:'el guepardo'}];
   return{id:'b2-quien',sub:'3',ep:'3',parte:1,kick:K3,titulo:'¿Quién es más rápido?',min:4,solo:1,ej:L,ejHasta:0,
   g:['Recuadro inicial del libro (Q153.1): un guepardo recorre 100 km en una hora y un caracol, 55 m en una hora. Pregunta: en 12 minutos, ¿cuánto recorre cada uno? ¿Quién es más rápido? Que lo predigan antes de ver nada (a mano alzada o en la libreta). Después, «Paso ▶»: el reloj corre 12 min y los contadores suben a la vez. Avisa de que la escala no es real.',
      'Los dos resultados: en el mismo tiempo, el guepardo recorre 20 km y el caracol 11 m. Más distancia en el mismo tiempo = más rápido. Cómo salen 20 y 11 lo calculamos en la práctica.'],
   cuerpo:(r,st)=>{const v=est(L,r,st);
     return dos(figA1(v>=1?0.2:0),'<p class="preg">'+'Un <b>guepardo</b> recorre 100 km en 1 h; un <b>caracol</b>, 55 m en 1 h.'+'</p>'+tarj1(L,r,st),'0 1 640px')},
   anim:(el,r,st)=>A.corre('b2-quien',est(L,r,st),v=>v===1?{dur:8000,de:0,a:0.2,cada:x=>a1Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: en 12 min = 1/5 h, guepardo 100 × 1/5 = 20 km y caracol 55 × 1/5 = 11 m (cálculos de la unidad, B2). Q153.1 a) y b) del libro. Animación A1, tramo 1 (Paso ▶ de a): reloj de 0 a 12 min en 8 s; contadores s en negro, t en naranja. La figura fija ya trae el fotograma final (20 km y 11 m). Escala no realista avisada en pantalla: con la escala real, los 11 m del caracol serían 0,05 % del carril; se dibuja al 4 %. F3, incidencia 8: un guepardo no sostiene 100 km/h durante una hora (simplificación del libro, los datos se usan tal cual). Error típico (F4): «va más rápido porque está más lejos»; aquí los dos salen a la vez, así que la comparación es limpia.'}})(),

  (()=>{const L=[
     {q:('<b>Misma distancia</b> (100 m): ¿cuánto '+tt('tarda')+' cada uno?'),pasos:[('guepardo: '+tt(A.hms(TG,UH(),1))),('caracol: '+tt(A.hms(TC,UH(),1)))]}];
   return{id:'b2-comparar',sub:'3',ep:'3',parte:1,kick:K3,titulo:'Dos maneras de comparar',min:3,solo:1,ej:L,ejHasta:0,
   g:['Antes comparamos con el mismo tiempo: gana quien recorre más. Ahora, al revés: los ponemos en la misma salida y cronometramos lo que tardan en recorrer 100 m (lo propone el libro en la p. 153). «Paso ▶»: corre el guepardo. Otro «Paso ▶»: el caracol, en cámara rápida. Que predigan antes cuánto tardará el caracol.',
      'Gana quien tarda menos. Para comparar la rapidez de dos cuerpos hay que mirar dos magnitudes: la distancia y el tiempo. Definición del libro: la velocidad es la rapidez con la que un cuerpo cambia de posición. Una frase en voz alta, sin evaluarla: el libro distingue «rapidez» (solo cuánto recorre) y «velocidad» (también hacia dónde); en este curso calculamos con la distancia recorrida.'],
   cuerpo:(r,st)=>{const v=est(L,r,st);
     return dos(figA1b(v),'<p class="muted">'+'<b>Mismo tiempo</b> (12 min): gana quien recorre más → guepardo 20 km, caracol 11 m.'+'</p>'+tarj1(L,r,st)+
       oc(r>=1,'<p class="box" style="font-size:1.45rem">'+('Para comparar: '+ss('distancia')+' y '+tt('tiempo')+'. La '+vv('velocidad')+' es la rapidez con la que un cuerpo cambia de '+pos('posición')+'.')+'</p>'),'0 1 700px')},
   anim:(el,r,st)=>A.corre('b2-comparar',est(L,r,st),v=>v===1?{dur:4000,de:0,a:1,cada:x=>a1bPon(el,x)}:v===2?{dur:8000,de:1,a:2,cada:x=>a1bPon(el,x)}:null),
   rev:[''],
   nota:'Verificado: guepardo 100 km/h → 100 m en 0,1/100 h = 0,001 h = 3,6 s; caracol 55 m/h → 100 m en 100/55 = 20/11 h = 6545,45 s = 1 h 49 min 5 s (cálculos de la unidad, B2). Animación A1, tramo 2: Paso ① el guepardo (reloj 0 → 3,6 s en 4 s, escala real); Paso ② el caracol en cámara rápida (rótulo «⏩ cámara rápida» solo mientras corre; reloj hasta 1 h 49 min 5 s en 8 s). Definición del recuadro de la p. 153. Rapidez/velocidad (margen de la p. 153, F3 incidencia 2, F5 §4): se dice en una frase, no se evalúa. Dónde es fácil equivocarse al explicar: definir la velocidad como vectorial y luego calcular solo con s/t sin avisar.'}})(),

  (()=>{const L=[{q:'Una corredora de maratón recorre 42 km en 2,5 h. ¿Cuál es su velocidad media?',pasos:P4(['42','km'],['2,5','h'],'16,8'),fin:vv('16,8 '+U('km/h'))}];
   return{id:'b2-media',sub:'3.1',ep:'3.1',parte:1,kick:K31,titulo:'Velocidad media',min:4,solo:1,ej:L,ejHasta:0,
   g:['Definición del libro: la velocidad media es la distancia recorrida entre el tiempo empleado. s en negro, t en naranja y la velocidad en morado: así siempre. Ejemplo de la p. 153, con el método de siempre: datos, fórmula, sustituir y resolver. Con «Paso ▶», un paso cada vez; antes de cada uno, que digan qué toca.',
      'Resultado con su unidad: 16,8 km/h, kilómetros entre horas. Insiste: sin unidades, el número no dice nada. Ojo: la vₘ no dice si la corredora fue siempre igual de deprisa; eso lo vemos en la pantalla siguiente.'],
   cuerpo:(r,st)=>'<p class="box" style="font-size:1.45rem">'+('La <b>velocidad media</b> ('+vv(VM)+') es la '+ss('distancia recorrida')+' entre el '+tt('tiempo empleado')+'.')+'</p>'+
     '<p class="xl" style="font-size:2.4rem;text-align:center">'+FVM()+'</p>'+tarj1(L,r,st)+
     oc(r>=1,'<p class="muted">'+'Siempre con unidades: km / h → km/h.'+'</p>'),
   rev:[''],
   nota:'Verificado: 42 / 2,5 = 16,8 km/h (cálculos de la unidad, B2). Ejemplo del libro (p. 153) y definición del recuadro de 3.1. Método de 4 pasos del proyecto (datos, fórmula, sustituir, resolver, con unidades); sin triángulo mágico (F4: representación a evitar). Notación: vₘ = s/t con s = distancia recorrida (rapidez media; F3 incidencia 2). Dónde es fácil equivocarse al explicar: escribir el resultado sin unidades o decir «16,8» a secas. Es el ejemplo de la copia 2.1.1.'}})(),

  (()=>{const L=[{q:'Un viaje en coche: 33 km en 30 min, con una parada.',pasos:[
       ('arranca y va por la autovía (12 min): aguja '+vv('90 km/h')+'; '+vv(VM+' = 82,5 km/h')),
       ('frena y para 4 min (18 min): aguja '+vv('0')+'; '+vv(VM+' = 60 km/h')),
       ('arranca y llega (30 min): aguja '+vv('0')+'; '+vv(VM+' = 33 km / 0,5 h = 66 km/h'))]}];
   return{id:'b2-velocimetro',sub:'3.2',ep:'3.2',parte:1,kick:K32,titulo:'El velocímetro',min:5,solo:1,ej:L,ejHasta:0,
   g:['Pregunta del libro (Q153.2): cuando vas en coche, el velocímetro te dice la velocidad en todo momento. ¿De qué velocidad te informa? Que lo piensen. Después, el viaje en tres tramos: cada «Paso ▶» reproduce uno. Mirad las dos cosas a la vez: la aguja (morado) y la vₘ de abajo, que se recalcula con s y t. Antes de cada tramo, que predigan qué hará la aguja.',
      'La aguja sube y baja (de 0 a 90 y otra vez a 0); la vₘ apenas se mueve y acaba en 66 km/h. El velocímetro marca la velocidad instantánea, la de cada instante. Solo coincide con la media si el movimiento es uniforme, siempre a la misma velocidad. Aviso: el libro la llama vᵢ; no usamos ese símbolo porque en el punto 5 vᵢ será la velocidad inicial.'],
   cuerpo:(r,st)=>{const v=est(L,r,st);
     return dos(figA2(A2T[Math.min(3,v)]),'<p class="preg">'+'¿De qué velocidad te informa el <b>velocímetro</b>?'+'</p>'+tarj1(L,r,st)+
       oc(r>=1,'<p class="box">'+'El velocímetro marca la <b>velocidad instantánea</b>: la que lleva en cada instante. Coincide con la media solo si el movimiento es <b>uniforme</b> (siempre a la misma velocidad).'+'</p>'),'0 1 600px')},
   anim:(el,r,st)=>A.corre('b2-velocimetro',est(L,r,st),v=>v>=1&&v<=3?{dur:v===2?6000:9000,de:A2T[v-1],a:A2T[v],cada:x=>a2Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: viaje de 7 tramos (0-2 min acelera de 0 a 90 km/h; 2-12 a 90; 12-14 frena; 14-18 parado; 18-20 acelera; 20-28 a 90; 28-30 frena): s(12) = 16,5 km y vₘ = 82,5 km/h; s(18) = 18 km y vₘ = 60 km/h; s(30) = 33 km en 0,5 h → vₘ = 66 km/h exacta. Desde el minuto 2, la vₘ solo se mueve entre 45 y 82,6 km/h, mientras la aguja va de 0 a 90 (cálculos de la unidad, B2, VIAJE). Animación A2 (la principal): tres tramos, uno por Paso ▶ (9 s, 6 s y 9 s); aguja morada, s en negro, t en naranja. La figura fija de cada estado es el último fotograma del tramo. Q153.2 y recuadro de 3.2 del libro. [CORREGIDO-IA] El libro escribe vᵢ para la instantánea y también para la inicial (p. 159); aquí «v instantánea» sin símbolo (F3, incidencia 1). Dónde es fácil equivocarse al explicar: decir que la media es «la velocidad normal» o que el velocímetro da la media. Error típico (F4): media de velocidades; aquí no se calcula, se ve.'}})(),

  {id:'b2-copia1',sub:'3.2',ep:'3.2',parte:1,kick:'3.1-3.2. Al cuaderno',titulo:'Velocidad media e instantánea',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar: qué es la velocidad, cómo se calcula la media y qué marca el velocímetro.',
      'Al cuaderno: la copia 3.1.1, tres definiciones y el ejemplo de la maratón. Tres minutos. Colores: s en negro, t en naranja y la velocidad en morado (pueden usar dos bolígrafos). Lo demás está en pantalla y en el libro.'],
   cuerpo:'<p class="xl" style="font-size:2.6rem;text-align:center">'+FVM()+'</p>'+
     '<p class="xl" style="text-align:center">'+ss('s')+': distancia recorrida<br>'+tt('t')+': tiempo empleado'+'</p>'+
     '<p class="muted" style="text-align:center">'+'Velocímetro → velocidad instantánea.'+'</p>',
   cmin:4,
   cuad:C('3.1.1 Velocidad media e instantánea',[
       [vv('Velocidad'),['rapidez con la que un cuerpo cambia de posición']],
       [vv('Velocidad media'),[FVM(),ss('s')+': distancia recorrida',tt('t')+': tiempo empleado']],
       [vv('Velocidad instantánea'),['la que lleva en un instante; la marca el velocímetro']]],
     figCop311()+'<p class="xl">'+vv(VM)+' = '+ss('42 km')+' / '+tt('2,5 h')+'</p><p class="xl">'+vv(VM)+' = '+vv('16,8 km/h')+'</p>'),
   nota:'Verificado: 42 / 2,5 = 16,8 km/h; cuadros del alumno con traducción: 120/2 = 60, 45/3 = 15 y 300/2,5 = 120 km/h (cálculos de la unidad, B2). Copia 3.1.1 (esquema C, diseño §3): tres conceptos + ejemplo con recta de 0 a 42 km y t = 2,5 h (visual añadido el 12/12/2026, canon M4 §7.2); cmin 4 (antes 3; +1 por la recta, estimación [INFERENCIA]) supera el techo (APP.cmin.sesion), aceptado; el docente fija el valor con tiempo real. Única copia de B2a. Pantalla de copia propia, como pide el diseño (min 0 + cmin 3: los 3 min del diseño son los de la copia). Colores con significado también en la copia.'},

  (()=>{const L=[
     {q:'(p. 153) Guepardo: 100 km en 1 h. Caracol: 55 m en 1 h. ¿Cuánto recorre cada uno en 12 min?',
      pasos:[(tt('12 min')+' = '+tt('1/5 de hora')),('guepardo: 1/5 de 100 km = '+ss('20 km')),('caracol: 1/5 de 55 m = '+ss('11 m'))],fin:'20 km y 11 m'}];
   return{id:'b2-resuelto',sub:'3',ep:'3',parte:1,kick:K3,titulo:'Resuelto paso a paso',min:2,solo:1,ej:L,ejHasta:0,
   g:['Primera vez que se calcula esto: cómo salen los 20 km y los 11 m de la pantalla del guepardo (Q153.1 del libro). Sin fórmula todavía: 12 min es la quinta parte de una hora, así que recorren la quinta parte. Con «Paso ▶», un paso cada vez; antes de cada uno, que digan qué toca.',
      'Resultado con su unidad: 20 km y 11 m. A velocidad constante, en una fracción de hora recorren esa fracción de lo que recorren en 1 h. La fórmula s = v × t llega en el ep. 4.1; aquí solo proporcionalidad.'],
   cuerpo:(r,st)=>tarj1(L,r,st),
   rev:[''],
   nota:'Verificado: 12 min = 1/5 h; 100 / 5 = 20 km y 55 / 5 = 11 m (cálculos de la unidad, B2). Pantalla creada en F3b (12/12/2026): primera vez que se resuelve este procedimiento (b2-quien deja «cómo salen 20 y 11 lo calculamos en la práctica»), por eso es ejemplo canónico y la ven los dos modos (sin alu). Antes era el primer ejercicio de b2-practica. Q153.1 a) por proporcionalidad (aún no se ha visto s = v × t, que es del ep. 4.1).'}})(),

  (()=>{const L=[
     {q:'Act. 10 (p. 154). Un ciclista recorre 10 km en 2 h. ¿Cuál es su velocidad media?',pasos:P4(['10','km'],['2','h'],'5'),fin:vv('5 '+U('km/h'))},
     {q:'Act. 30 (p. 162). Recorréis 150 km en hora y media. ¿A qué velocidad media habéis ido?',pasos:P4(['150','km'],['1,5','h'],'100'),fin:vv('100 '+U('km/h'))}];
   return{id:'b2-practica',sub:'practica',ep:'3.1',parte:1,kick:'3.1. Práctica',titulo:'Práctica paso a paso',min:5,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Solo alumnado (en modo docente se salta). Dos ejercicios, uno a uno con «Paso ▶», con los cuatro pasos: datos, fórmula, sustituir, resolver. Antes de cada paso, que lo escriban en la libreta; luego lo destapas. En b), «hora y media» es 1,5 h. (El del guepardo ya se resolvió en la pantalla anterior.)',
      'Los dos resultados con su unidad: 5 km/h; 100 km/h. Si alguien ha escrito 1,30 h en la b), corrígelo ya: hora y media es 1,5 h, no 1,30 (volverá en B2c con 2 h 20 min).'],
   cuerpo:(r,st)=>tarjN(L,r,st,2),
   rev:[''],
   nota:'Verificado: A154.10: 10/2 = 5 km/h; A162.30: 150/1,5 = 100 km/h (cálculos de la unidad, B2). F3b: el ejercicio del guepardo pasó a b2-resuelto (ejemplo canónico). A154.10: solo la primera pregunta; la segunda («cuántos metros cada segundo», 1,39 m) queda para casa. Trampa: «hora y media» = 1,30 h (F4: 2 h 20 min ≠ 2,20 h). ⚠ A154.10 y A162.30 también figuran en los deberes del diseño (§4); se mantiene tal cual [VERIFICAR con el docente si la idea es repetirlos en casa o era un descuido].'}})(),

  {id:'b2-bisagra',sub:'3.2',ep:'3.2',parte:1,kick:'3.2. ¿Seguimos?',titulo:'Dos corredores en los 50 m',min:4,solo:1,
   g:['Pregunta bisagra, a mano alzada: dos corredores salen juntos y pasan a la vez por la marca de los 50 m. ¿Qué podemos asegurar? Opciones A, B y C. Que piensen antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Ahora lo vemos: salen juntos, el 1 va siempre igual y el 2 empieza despacio y luego acelera. Llegan a la vez a los 50 m, pero los velocímetros marcan 18 y 27 km/h.',
      'Respuesta B: han tardado lo mismo en recorrer lo mismo, así que llevan la misma velocidad media; en ese instante, cada uno lleva la suya. Quien ha elegido A confunde «estar en el mismo sitio» con «ir igual de rápido». Si muchos han fallado, repetir la idea con el velocímetro antes de cerrar.'],
   cuerpo:r=>dos(figA3(r>=1?10:0),'<p class="preg">'+'Dos corredores salen <b>juntos</b> y pasan <b>a la vez</b> por la marca de los <b>50 m</b>. ¿Qué podemos asegurar?'+'</p>'+
     '<p class="xl" style="font-size:1.4rem"><b>A)</b> '+'En ese instante van igual de rápido.'+'</p>'+
     '<p class="xl" style="font-size:1.4rem">'+(r>=2?'<span style="color:var(--ok,#15803d)"><b>B)</b> ':'<b>B)</b> ')+'Hasta ahí llevan la misma velocidad media; en ese instante pueden ir a distinta velocidad.'+(r>=2?' ✔</span>':'')+'</p>'+
     '<p class="xl" style="font-size:1.4rem"><b>C)</b> '+'No se puede decir nada de su velocidad.'+'</p>'+
     oc(r>=2,'<p class="box">'+('Mismo '+ss('s')+' (50 m) en el mismo '+tt('t')+' (10 s) → misma '+vv(VM)+'. El velocímetro de cada uno marca su <b>velocidad instantánea</b>.')+'</p>'),'0 1 620px'),
   anim:(el,r)=>A.corre('b2-bisagra',r,v=>v===1?{dur:10000,de:0,a:10,cada:x=>a3Pon(el,x)}:null),
   rev:['',''],
   nota:'Verificado: corredor 1 a 18 km/h = 5 m/s → 50 m a los 10 s; corredor 2, 5 s a 9 km/h (12,5 m) y 5 s a 27 km/h (37,5 m) → 50 m a los 10 s; los dos, vₘ = 50 m / 10 s = 5 m/s = 18 km/h; instantáneas 18 y 27 km/h (cálculos de la unidad, B2). Velocímetros en km/h porque el m/s se ve en B2b. Animación A3: se reproduce al pulsar «Siguiente» después de votar (10 s, tiempo real); la respuesta B, en otra pulsación. Los cambios de velocidad del corredor 2 son bruscos (simplificación). Bisagra del diseño (§4): A delata «misma posición = misma velocidad» (F4, persistencia alta); C, no relacionar s y t con la media. Formativa: no se registra.'},


  /* ===================== B2b — Unidades de la velocidad (p. 154) — parte 2 ===================== */

  (()=>{const L=[{q:('Un esquiador se desliza por una ladera a '+vv('7 m/s')+' y un ciclista circula a '+vv('25 km/h')+'. ¿Quién es más rápido?'),pasos:[
       'con estos números no se puede decir: <b>7 y 25 están en unidades distintas</b> (m/s y km/h)',
       'hay que poner las dos en la <b>misma unidad</b>: lo hacemos con factores que valen 1']}];
   return{id:'b2b-quien',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Unidades',titulo:'¿Quién gana?',min:2,solo:1,ej:L,ejHasta:0,
   g:['Actividad 11 del libro (p. 154), sin calcular nada: ¿quién es más rápido, el esquiador a 7 m/s o el ciclista a 25 km/h? Votación a mano alzada: esquiador, ciclista o empate. Después, «Paso ▶» (flecha ↓).',
      'No se pueden comparar 7 y 25: uno son metros cada segundo y el otro, kilómetros cada hora. El resultado lo calculamos en la práctica de hoy (sale muy ajustado). Ahora, cómo cambiar de unidad.'],
   cuerpo:(r,st)=>tarj1(L,r,st)+oc(r>=1,'<p class="box" style="font-size:1.45rem">'+'Solo se pueden comparar velocidades escritas en la <b>misma unidad</b>.'+'</p>'),
   rev:[''],
   nota:'Verificado: A154.11, 7 m/s = 25,2 km/h frente a 25 km/h (cálculos de la unidad, B2b); el resultado se ve en la práctica. Aquí no se calcula: la intención es que el alumnado note que comparar 7 con 25 no tiene sentido. Error típico (F4): «25 es más que 7, gana el ciclista». Predecir antes de ver. F3, incidencia 12: resultado muy ajustado; el redondeo no debe cambiar la conclusión.'}})(),

  (()=>{const L=[{q:('Un coche va a '+vv('20 m/s')+'. ¿Qué significa?'),pasos:[
       (vv('20 m/s')+' se lee «20 metros por segundo»: recorre '+ss('20 m')+' en cada '+tt('segundo')),
       ('en '+tt('5 s')+' ha recorrido '+ss('100 m')+': 20 m más cada segundo'),
       (vv('72 km/h')+' = '+ss('72 km')+' cada '+tt('hora')+'. ¡Es la <b>misma velocidad</b> que 20 m/s! ¿Cómo pasar de una unidad a la otra?')]}];
   return{id:'b2b-metros',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Unidades',titulo:'Metros por cada segundo',min:3,solo:1,ej:L,ejHasta:0,
   g:['Cómo se lee una velocidad en m/s (margen de la p. 154): «metros por segundo», aunque sea una división, porque son los metros que se recorren en cada segundo. Antes de pulsar, que predigan: si un coche va a 20 m/s, ¿cuántos metros habrá recorrido a los 5 segundos? Después, «Paso ▶»: corre el reloj, un tic por segundo, y la cinta avanza 20 m en cada tic.',
      'Resumen: m/s son metros cada segundo; km/h, kilómetros cada hora. Y 72 km/h es esa misma velocidad escrita con otras unidades (se comprueba en las pantallas siguientes: no lo des por hecho sin cuenta).'],
   cuerpo:(r,st)=>{const v=est(L,r,st);
     return dos(figA4(v>=1?5:0),tarj1(L,r,st)+oc(r>=1,'<p class="box">'+'<b>m/s</b>: metros en cada segundo; <b>km/h</b>: kilómetros en cada hora (se leen «por», pero son una división).'+'</p>'),'0 1 700px')},
   anim:(el,r,st)=>A.corre('b2b-metros',est(L,r,st),v=>v===1?{dur:5000,de:0,a:5,cada:x=>a4Pon(el,x)}:null),
   rev:[''],
   nota:'Verificado: 20 m/s = 20 m en cada s → 100 m en 5 s; 20 m/s = 72 km/h (cálculos de la unidad, B2b). Animación A4 (ruta 1, CSS/SVG con UDH.A): un tic por segundo, un bloque de 20 m por tic; reloj de 0 a 5 s en 5 s reales, posición a saltos (20 m por tic); t naranja, s negro, v morado; la figura fija ya trae el fotograma final (100 m). Margen de la p. 154 (lectura de m/s). La pulsación 3 anuncia 72 km/h = 20 m/s sin demostrarlo; se demuestra en «De km/h a m/s». Error típico (F4): leer m/s como una multiplicación.'}})(),

  (()=>{const L=[
     {q:('¿Cuántos <b>metros</b> son '+ss('3 km')+'?'),pasos:[
       ('multiplico por el factor que vale 1: '+ss('3 '+kmU)+' × '+fD('1.000 '+mU,'1 '+kmU)),
       ('tacho la unidad que se repite: '+ss('3 '+X(kmU))+' × '+fD('1.000 '+mU,'1 '+X(kmU))),
       ('opero: '+ss('3 × 1.000 '+mU+' = 3.000 '+mU))],fin:ss('3.000 '+mU)},
     {q:('¿Cuántos <b>segundos</b> son '+tt('2 h')+'?'),pasos:[
       ('multiplico por el factor que vale 1: '+tt('2 '+hU)+' × '+fT('3.600 '+sU,'1 '+hU)),
       ('tacho la unidad que se repite: '+tt('2 '+X(hU))+' × '+fT('3.600 '+sU,'1 '+X(hU))),
       ('opero: '+tt('2 × 3.600 '+sU+' = 7.200 '+sU))],fin:tt('7.200 '+sU)}];
   return{id:'b2b-factor',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Unidades',titulo:'Un factor que vale 1',min:5,solo:1,ej:L,ejHasta:0,
   g:['Parte de cero: nadie ha visto factores de conversión. Idea: 1 km y 1.000 m son la misma distancia; por eso la fracción 1.000 m entre 1 km vale 1 (arriba y abajo hay lo mismo). Multiplicar por 1 no cambia la cantidad, solo la unidad en que se escribe. Lo mismo con 1 h y 3.600 s. Después, «Paso ▶» (flecha ↓) en a): ¿cuántos metros son 3 km? Antes de cada paso, que lo digan.',
      'Regla de las dos pantallas siguientes: la unidad que quieres quitar va en el lado contrario del factor, y se tacha. En a) quitamos los km (arriba), así que van abajo en el factor. Ojo: 3 km = 3.000 m es la misma distancia, no «más» distancia; solo cambia la unidad.'],
   cuerpo:(r,st)=>'<p class="box" style="font-size:1.4rem">'+('Un <b>factor de conversión</b> es una fracción que <b>vale 1</b>: arriba y abajo hay la misma cantidad.<br>'+fD('1.000 '+mU,'1 '+kmU)+' = 1 &nbsp;(1 km = 1.000 m); '+fT('3.600 '+sU,'1 '+hU)+' = 1 &nbsp;(1 h = 3.600 s)<br>Multiplicar por 1 no cambia la cantidad: solo cambia la unidad.')+'</p>'+
     tarjN(L,r,st,2)+oc(r>=1,'<p class="muted">'+'La unidad que quieres quitar va en el lado contrario del factor, y se tacha.'+'</p>'),
   rev:[''],
   nota:'Verificado: 3 km × 1.000 m/1 km = 3.000 m y 2 h × 3.600 s/1 h = 7.200 s (cálculos de la unidad, B2b). Decisión del docente (16/11): el alumnado NO ha visto factores de conversión, así que se introducen desde cero y con un solo método (factores encadenados, tachando unidades), en las dos direcciones. Colores: distancia en negro, tiempo en naranja; las unidades tachadas conservan su color. Dónde es fácil equivocarse al explicar: poner el factor «al revés» (1 km arriba) y que la unidad no se tache; que el alumno crea que 3.000 m es una distancia mayor que 3 km. Números de cuatro cifras con punto de millares (criterio del docente para exámenes y diapositivas).'}})(),

  (()=>{const L=[{q:('Un coche va a '+vv('72 km/h')+'. ¿A cuántos <b>m/s</b> equivale?'),pasos:[
       ('la velocidad es una fracción: '+vv('72 km/h')+' = '+V1('72')),
       ('factores que valen 1 (1 km = 1.000 m; 1 h = 3.600 s): '+FKM()+' y '+FH()),
       ('multiplico y tacho: '+V1('72',true)+' × '+FKM(true)+' × '+FH(true)),
       'opero: '+opera(72,'a',0),
       'compruebo: '+comprueba(72,'a',0)],fin:vv('20 '+msU)}];
   return{id:'b2b-kmh-ms',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Unidades',titulo:'De km/h a m/s',min:5,solo:1,ej:L,ejHasta:0,
   g:['Ejercicio resuelto del libro (R154.I, p. 154), pero con factores y paso a paso. Antes de pulsar, que digan: ¿el número saldrá mayor o menor que 72? Con «Paso ▶»: 1) la velocidad como fracción, 72 km entre 1 h; 2) los dos factores que valen 1; 3) los multiplico y tacho (los km arriba y abajo, las h arriba y abajo); 4) opero; 5) compruebo.',
      'Resultado: 72 km/h = 20 m/s. El número baja. Comprobación rápida: 72 entre 3,6 da 20; pero ese 3,6 sale de los dos factores, no se aprende de memoria: 3.600 entre 1.000. Si preguntan «¿y por qué 3,6?», es la respuesta.'],
   cuerpo:(r,st)=>tarj1(L,r,st)+oc(r>=1,'<p class="box">'+'Se tachan los <b>km</b> (arriba y abajo) y las <b>h</b> (arriba y abajo): solo quedan <b>m</b> y <b>s</b>.'+'</p>'),
   rev:[''],
   nota:'Verificado: 72 × 1.000 / 3.600 = 72.000 / 3.600 = 20 m/s; 72 / 3,6 = 20 (cálculos de la unidad, B2b). R154.I del libro (p. 154) con el método único de factores encadenados; el «÷ 3,6» solo como comprobación, nunca como regla (decisión del docente, 16/11; F4: «multiplicar por 3,6» sin sentido es el error persistente). El libro escribe 720 m/36 s en el penúltimo paso; aquí se deja 72.000 m/3.600 s para no introducir una simplificación nueva. Dónde es fácil equivocarse al explicar: tachar mal (la h de abajo del dato con la h de abajo del factor, que no se cancelan: hay que poner la h arriba en el segundo factor).'}})(),

  (()=>{const L=[{q:('Y al revés: un coche va a '+vv('20 m/s')+'. ¿A cuántos <b>km/h</b> equivale?'),pasos:[
       ('escribo la fracción y los factores: '+vv('20 m/s')+' = '+V2('20')+' ; '+FMK()+' y '+FSH()),
       ('multiplico y tacho: '+V2('20',true)+' × '+FMK(true)+' × '+FSH(true)),
       'opero: '+opera(20,'b',0),
       'compruebo: '+comprueba(20,'b',0)],fin:vv('72 '+kmhU)}];
   return{id:'b2b-ms-kmh',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Unidades',titulo:'Y al revés',min:4,solo:1,ej:L,ejHasta:0,
   g:['Mismo método, dirección contraria: de m/s a km/h. Que digan antes: ¿el número saldrá mayor o menor que 20? Con «Paso ▶»: 1) la fracción y los factores (ahora quitamos m y s, así que van en el lado contrario: 1 km entre 1.000 m y 3.600 s entre 1 h); 2) multiplico y tacho; 3) opero; 4) compruebo.',
      'Resultado: 20 m/s = 72 km/h, la misma velocidad de antes. Ahora el número sube. Un solo método para las dos direcciones: la unidad que quieres quitar, en el lado contrario y tachada. Si alguien pregunta por el ×3,6: es solo comprobación.'],
   cuerpo:(r,st)=>tarj1(L,r,st)+oc(r>=1,'<p class="box">'+'Las dos direcciones, <b>el mismo método</b>: la unidad que quieres quitar va en el lado contrario del factor y se tacha.'+'</p>'),
   rev:[''],
   nota:'Verificado: 20 × 3.600 / 1.000 = 72.000 / 1.000 = 72 km/h; 20 × 3,6 = 72 (cálculos de la unidad, B2b). Cierra el círculo con el dato de «Metros por cada segundo» y el R154.I. Un solo método en las dos direcciones; el ×3,6 solo como comprobación (decisión del docente, 16/11). Error típico (F4): multiplicar en vez de dividir por 3,6; con factores se ve porque el número tiene que subir. Dónde es fácil equivocarse al explicar: invertir los dos factores a la vez (unidades que no se cancelan).'}})(),

  {id:'b2b-copia',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. Al cuaderno',titulo:'Cambio de unidades de velocidad',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar: tres pasos (escribir la velocidad, multiplicar por factores que valen 1 tachando unidades, operar y comprobar) y los dos ejemplos de hoy.',
      'Al cuaderno: la copia 3.3.1, los tres pasos y el ejemplo en las dos direcciones. Tres minutos. Colores: distancia en negro, tiempo en naranja y velocidad en morado (pueden usar dos bolígrafos).'],
   cuerpo:'<p class="xl" style="font-size:1.6rem">'+vv('72 '+kmhU)+' = '+cadena(72,'a',true)+' = '+vv('20 '+msU)+'</p>'+
     '<p class="xl" style="font-size:1.6rem">'+vv('20 '+msU)+' = '+cadena(20,'b',true)+' = '+vv('72 '+kmhU)+'</p>'+
     '<p class="muted" style="text-align:center">'+'km/h → m/s: el número baja<br>m/s → km/h: el número sube.'+'</p>',
   cmin:3,
   cuad:CP('3.3.1 Cambio de unidades de velocidad',[
       ['Escribe la velocidad con sus unidades.'],
       ['Multiplica por factores que valen 1.','<p>'+fD('1.000 '+mU,'1 '+kmU)+'</p><p>'+fT('1 '+hU,'3.600 '+sU)+'</p><p>'+'La unidad que quieres quitar va en el lado contrario y se tacha.'+'</p>'],
       ['Opera y comprueba.',figCop331()]],
     '<p class="xl">'+V1('72',true)+' × '+FKM(true)+' × '+FH(true)+' = '+vv('20 '+msU)+'</p><p class="xl">'+V2('20',true)+' × '+FMK(true)+' × '+FSH(true)+' = '+vv('72 '+kmhU)+'</p>'),
   nota:'Verificado: 72 km/h = 20 m/s y 20 m/s = 72 km/h; cuadros del alumno con traducción: 18 km/h = 5 m/s, 8 m/s = 28,8 km/h, 180 km/h = 50 m/s y 4 m/s = 14,4 km/h (cálculos de la unidad, B2b). Copia 3.3.1 (algoritmo CP, diseño §3): tres pasos + ejemplo en las dos direcciones; visual (12/12/2026, canon M4 §7.2): en el paso 3, esquema km/h ⇄ m/s con «el número baja / sube» en lugar de las dos líneas de texto (no se enseña ÷ 3,6 de memoria). cmin 3 = techo de la app (APP.cmin.sesion), sin aviso; el esquema sustituye texto, no suma. Única copia de B2b. Pantalla de copia propia (min 0 + cmin 3: los 3 min del diseño son los de la copia). Coste de copia real: fracciones apiladas en el cuaderno, a la baja si cuesta más de 3 min [VERIFICAR con el registro de tiempos]. Colores con significado también en la copia.'},

  (()=>{const L=[
     {q:('Act. 9 a) (p. 154). Pasa '+vv('36 km/h')+' a m/s.'),pasos:pConv(36,'a',0),fin:vv('10 '+msU)},
     {q:('Act. 9 b). Pasa '+vv('40 m/s')+' a km/h.'),pasos:pConv(40,'b',0),fin:vv('144 '+kmhU)},
     {q:('Act. 9 c). Pasa '+vv('25 m/s')+' a km/h.'),pasos:pConv(25,'b',0),fin:vv('90 '+kmhU)},
     {q:('Act. 11. ¿Quién es más rápido: el esquiador a '+vv('7 m/s')+' o el ciclista a '+vv('25 km/h')+'?'),pasos:[
       ('paso el esquiador a km/h: '+vv('7 m/s')+' = '+cadena(7,'b',true)),
       'opero: '+opera(7,'b',1),
       'comparo: <b>25,2 &gt; 25</b>, gana el esquiador, por muy poco'],fin:'el esquiador'}];
   return{id:'b2b-practica',sub:'practica',ep:'3.3',parte:2,kick:'3.3. Práctica',titulo:'Práctica paso a paso',min:8,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Cuatro ejercicios, uno a uno con «Paso ▶»: a), b) y c) son la actividad 9 del libro; d) es la actividad 11 que dejamos sin calcular al principio. En cada uno: escribo y tacho, opero, compruebo. Antes de cada paso, que lo escriban en la libreta; luego lo destapas. Pregunta fija en cada ejercicio: ¿el número tiene que subir o bajar?',
      'Resultados con su unidad: 10 m/s; 144 km/h; 90 km/h; y el esquiador gana (25,2 frente a 25 km/h). La d) está muy ajustada: si alguien redondea 25,2 a 25, dirá «empate»; no cambia el resultado si no redondea antes de comparar. La 9 d) queda para casa.'],
   cuerpo:(r,st)=>tarjN(L,r,st,2),
   rev:[''],
   nota:'Verificado: 36 km/h = 10 m/s; 40 m/s = 144 km/h; 25 m/s = 90 km/h; 7 m/s = 25,2 km/h > 25 km/h (6,94 m/s < 7 m/s) (cálculos de la unidad, B2b). A154.9 a-c (el d queda para casa) y A154.11 (F3). A154.11: resultado muy ajustado (F3, incidencia 12): no redondear 25,2 a 25 antes de comparar. Cada ejercicio, 3 pasos: escribo y tacho, opero, compruebo; la comprobación usa ÷ 3,6 o × 3,6 solo como contraste. Dónde es fácil equivocarse al explicar: explicar la b) y la c) con el factor del a) (hay que invertirlos). Tiempo: 4 ejercicios × 3 pasos en 8 min nominales es ajustado; si hace falta, la c) puede hacerse sin pasos.'}})(),

  {id:'b2b-bisagra',sub:'3.3',ep:'3.3',parte:2,kick:'3.3. ¿Seguimos?',titulo:'54 km/h en m/s',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: 54 km/h, ¿cuántos m/s son? Opciones A, B, C y D. Que piensen y escriban la cuenta en la libreta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta B, 15 m/s. Distractores: A, 194,4, es multiplicar por 3,6 (el número tenía que bajar); C, 54.000, es pasar solo los km a m y dejar la h; D, 0,9, es dividir entre 60 (creer que 1 h son 60 s). Quien elija A o C: volver a los factores, con las unidades tachadas. Si muchos han fallado, repetir antes de la próxima sesión.'],
   cuerpo:r=>'<p class="preg">'+'<b>54 km/h</b> equivalen a…'+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>A)</b> 194,4 '+msU+'</p>'+
     '<p class="xl" style="font-size:1.5rem">'+(r>=1?'<span style="color:var(--ok,#15803d)"><b>B)</b> 15 '+msU+' ✔</span>':'<b>B)</b> 15 '+msU)+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>C)</b> 54.000 '+msU+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>D)</b> 0,9 '+msU+'</p>'+
     oc(r>=1,'<p class="box">'+vv('54 '+kmhU)+' = '+cadena(54,'a',true)+' = '+vv('15 '+msU)+'</p>'),
   rev:[''],
   nota:'Verificado: 54 km/h = 54 × 1.000 / 3.600 = 15 m/s; 54 × 3,6 = 194,4; 54 × 1.000 = 54.000; 54 / 60 = 0,9 (cálculos de la unidad, B2b). Bisagra del diseño (§4): A = multiplicar por 3,6 (F4, error persistente); C = convertir solo la distancia y olvidar el tiempo; D = tomar 1 h = 60 s (mezcla con el reloj sexagesimal). Formativa: no se registra. Si más de un tercio elige A o C, repasar los factores antes de seguir a B2c.'},


  /* ===================== B2c — Refuerzo de unidades y velocidad media por tramos (pp. 153-154) — parte 3 ===================== */

  (()=>{const mk=(n,dem,res)=>['escribo y tacho: '+tt(n+' '+X(minU))+' × '+fT('1 '+hU,'60 '+X(minU)),'opero: '+fr(tt(n+' '+hU),'60')+' = '+tt(res+' '+hU)];
   const L=[
     {q:('¿Cuántas horas son '+tt('30 min')+'?'),pasos:mk('30',60,'0,5'),fin:tt('0,5 '+hU)},
     {q:('¿Y '+tt('15 min')+'?'),pasos:mk('15',60,'0,25'),fin:tt('0,25 '+hU)},
     {q:('¿Y '+tt('45 min')+'?'),pasos:mk('45',60,'0,75'),fin:tt('0,75 '+hU)},
     {q:('¿Y '+tt('20 min')+'?'),pasos:['escribo y tacho: '+tt('20 '+X(minU))+' × '+fT('1 '+hU,'60 '+X(minU)),
       'opero: '+fr(tt('20 '+hU),'60')+' = '+fr(tt('1 '+hU),'3')+' ≈ '+tt('0,33 '+hU),
       ('entonces '+tt('2 h 20 min')+' = 2 + 1/3 = '+tt('7/3 h ≈ 2,33 h'))],fin:tt('1/3 '+hU)}];
   return{id:'b2c-horas',sub:'3.3',ep:'3.3',parte:3,kick:'3.3. Horas y minutos',titulo:'¿2 h 20 min = 2,20 h?',min:5,solo:1,ej:L,ejHasta:0,
   g:['Pregunta a mano alzada antes de calcular: ¿2 h 20 min es lo mismo que 2,20 h? Que voten sí o no; no digas nada. Después, con «Paso ▶» (flecha ↓): el mismo método de los factores, ahora con 1 h = 60 min. a) 30 min a horas; antes de pulsar, que digan cuánto saldrá; luego b) y c).',
      'La d): 20 min son 20/60 = 1/3 de hora, 0,33 h, no 0,20. Así que 2 h 20 min son 2 + 1/3 = 7/3 h ≈ 2,33 h. Los minutos no son centésimas de hora: 60 min = 1 h, no 100. En la práctica usamos la fracción 7/3 para no redondear antes de tiempo.'],
   cuerpo:(r,st)=>'<p class="preg" style="font-size:1.5rem">'+('¿Es '+tt('2 h 20 min')+' lo mismo que '+tt('2,20 h')+'?')+'</p>'+
     '<p class="muted">'+('Factor: '+fT('1 '+hU,'60 '+minU)+' = 1 &nbsp;(1 h = 60 min)')+'</p>'+tarjN(L,r,st,4)+
     oc(r>=1,'<p class="box" style="font-size:1.4rem">'+('<b>No.</b> '+tt('2 h 20 min')+' = '+tt('7/3 h ≈ 2,33 h')+'. Los minutos no son centésimas: 60 min = 1 h, no 100.')+'</p>'),
   rev:[''],
   nota:'Verificado: 30 min = 0,5 h; 15 min = 0,25 h; 45 min = 0,75 h; 20 min = 1/3 h ≈ 0,33 h; 2 h 20 min = 7/3 h ≈ 2,33 h, no 2,20 (cálculos de la unidad, B2c). Diseño B2c §2 (pantalla 2): predecir; mismo método de factores con 1 h / 60 min. Error típico (F4): 2 h 20 min = 2,20 h (alta persistencia; afecta a A154.12 y Q154.1). Dónde es fácil equivocarse al explicar: redondear 20/60 a 0,3 y arrastrar el error a la velocidad (con t = 2,33 h, A154.12 da 202,58 en vez de 202,29; F3). Los minutos se tratan en horas; los segundos (40 s de Q154.1) usan el factor 1 h / 3.600 s de B2b.'}})(),

  (()=>{const L=[
     {q:'Act. 12 (p. 154). El tren AVE tarda 2 h 20 min en recorrer los 472 km Madrid–Sevilla. ¿Cuál es su velocidad media en km/h y en m/s?',pasos:[
       ('datos: '+ss('s = 472 km')+' ; '+tt('t = 2 h 20 min = 2 + 20/60 = 7/3 h')),
       ('fórmula y sustituir: '+vv(VM)+' = '+fV('472 '+kmU,'7/3 '+hU)),
       ('resolver: '+fV('472 × 3 '+kmU,'7 '+hU)+' = '+fV('1.416 '+kmU,'7 '+hU)+' ≈ '+vv('202,3 '+kmhU)),
       ('a m/s: '+vv('202,3 km/h')+' → ')+opera(202.3,'a',1)],fin:vv('202,3 '+kmhU+' ≈ 56,2 '+msU)},
     {q:'Act. 32 a) (p. 162). Un caracol recorre 50 m cada hora. ¿Cuál es su velocidad en cm/s?',pasos:[
       'escribo y tacho (1 m = 100 cm): '+vv('50 '+mU+'/'+hU)+' = '+fV('50 '+X(mU),'1 '+X(hU))+' × '+fD('100 '+cmU,'1 '+X(mU))+' × '+fT('1 '+X(hU),'3.600 '+sU),
       'opero: '+fV('50 × 100 '+cmU,'3.600 '+sU)+' = '+fV('5.000 '+cmU,'3.600 '+sU)+' ≈ '+vv('1,39 '+cmU+'/'+sU),
       'compruebo: muy lento, poco más de 1 cm cada segundo ✔'],fin:vv('1,39 '+cmU+'/'+sU)}];
   return{id:'b2c-mixta',sub:'3.3',ep:'3.3',parte:3,kick:'3.3. Práctica mixta',titulo:'Velocidad media y unidades',min:7,solo:1,ej:L,ejHasta:0,
   g:['Dos ejercicios, uno a uno con «Paso ▶». a) es la actividad 12 del libro: método de 4 pasos (datos, fórmula, sustituir, resolver) y después a m/s con los factores. Ojo con el tiempo: 2 h 20 min son 7/3 h, no 2,20; trabajamos con la fracción. Que digan qué toca antes de cada paso. b) es la 32 a): un factor nuevo, 1 m = 100 cm; mismo método.',
      'Resultados: 202,3 km/h y 56,2 m/s; 1,39 cm/s. En a) hay dos pasos de unidades seguidos: primero la velocidad media en km/h y después el cambio a m/s. No se redondea el tiempo antes de dividir: con 2,33 h saldría 202,58.'],
   cuerpo:(r,st)=>tarjN(L,r,st,2),
   rev:[''],
   nota:'Verificado: A154.12, t = 7/3 h, vₘ = 472 / (7/3) = 1.416/7 = 202,29 km/h = 56,19 m/s (202,3 y 56,2 al redondear); con t = 2,33 h saldría 202,58 (F3). A162.32 a): 50 m/h = 5.000 cm / 3.600 s = 1,39 cm/s (cálculos de la unidad, B2c). El paso a m/s de la a) parte de 202,3 km/h (ya redondeado a 1 decimal) y da el mismo 56,2 que con la fracción exacta. Dónde es fácil equivocarse al explicar: dejar 2,20 h o 2,33 h; olvidar que el caracol de A162.32 es otro (50 m/h) que el de la p. 153 (55 m/h). El factor 100 cm / 1 m es nuevo: se avisa al decirlo. Es la práctica con más pasos de la sesión; si el tiempo aprieta, la b) puede quedar para casa (ya está en los deberes con b-d).'}})(),

  (()=>{const L=[
     {q:('Un ciclista pedalea a '+vv('300 km/h')+'. ¿Es razonable?'),pasos:[
       '<b>no</b>: 300 km/h son unos 83 m/s, más del doble que un coche en autovía (120 km/h)']},
     {q:('Un ciclista pedalea a '+vv('5 m/s')+'. ¿Es razonable?'),pasos:[
       'paso a km/h: '+opera(5,'b',0),
       '<b>sí</b>: 18 km/h es una velocidad habitual en bicicleta']},
     {q:'Act. 8 (p. 154). ¿Qué unidad usarías: m/s, mm/s o km/h? Un tren, una hormiga, el sonido.',pasos:[
       'tren → <b>km/h</b>; hormiga → <b>mm/s</b>; sonido → <b>m/s</b>',
       'regla: la unidad que da un número cómodo, ni diminuto ni enorme']}];
   return{id:'b2c-razonable',sub:'3.3',ep:'3.3',parte:3,kick:'3.3. Unidades',titulo:'¿Es razonable?',min:3,solo:1,ej:L,ejHasta:0,
   g:['Sentido común con las unidades. a) Un ciclista a 300 km/h: ¿razonable? Que respondan a mano alzada antes de «Paso ▶». b) Otro a 5 m/s: aquí el número parece pequeño, pero al pasarlo a km/h son 18. c) Actividad 8 del libro: elegir la unidad que da un número cómodo.',
      'Idea: antes de dar un resultado, preguntarse si el número tiene sentido; y elegir la unidad para que el número no sea ni diminuto ni enorme. Esto sirve de comprobación en los problemas de hoy.'],
   cuerpo:(r,st)=>tarjN(L,r,st,3),
   rev:[''],
   nota:'Verificado: 300 km/h = 83,3 m/s; 5 m/s = 18 km/h (cálculos de la unidad, B2c). F4 §5: comprobar si el orden de magnitud es plausible. A154.8 a-c (tren, hormiga, sonido; solucionario F3: km/h, mm/s, m/s). d), e) y f) de la 8 no se usan aquí (sin respuesta única en d y f; F3). «Habitual» y «más del doble que un coche en autovía» son apreciaciones de orden de magnitud, no datos del libro.'}})(),

  (()=>{const L=[{q:('Un viaje de '+tt('10 h')+': <b>1 h</b> en atasco a '+vv('10 km/h')+' y <b>9 h</b> por autopista a '+vv('90 km/h')+'. ¿Cuál es su velocidad media?'),pasos:[
       ('la 1.ª hora: '+ss('10 km')+' en '+tt('1 h')+' → '+vv(VM+' = 10 km/h')),
       ('las 9 h a 90 km/h: '+ss('810 km')+' (90 km cada hora). Total: '+ss('820 km')+' en '+tt('10 h')+' → '+vv(VM+' = 820 km / 10 h = 82 km/h'))],fin:vv('82 '+kmhU)}];
   return{id:'b2c-media',sub:'3.1',ep:'3.1',parte:3,kick:K31,titulo:'¿Media de las velocidades?',min:5,solo:1,ej:L,ejHasta:0,
   g:['La pantalla principal de la sesión. Lectura: un viaje de 10 horas, 1 hora en atasco a 10 km/h y 9 horas por autopista a 90 km/h. Antes de pulsar, que predigan la velocidad media: ¿50, más o menos? (la barra de tiempo es proporcional: la 1.ª hora ocupa una décima parte). Con «Paso ▶» (flecha ↓): primero la hora de atasco (3 s); después las 9 horas (9 s). Mirad la aguja: es la velocidad media, no la que marca el velocímetro.',
      'La aguja acaba en 82, no en 50. La media de las velocidades da 50, pero casi todo el tiempo va a 90, así que la velocidad media tiene que estar cerca de 90. La media de verdad es distancia total entre tiempo total: 820 km entre 10 h. Dilo con las dos palabras: «total».'],
   cuerpo:(r,st)=>{const v=est(L,r,st);
     return dos(figA2b(v>=2?10:v===1?1:0),tarj1(L,r,st)+oc(r>=1,'<p class="box">'+('<b>No</b> es la media de las velocidades: '+rojo('(10 + 90) / 2 = 50 ✗')+'.<br>La '+vv(VM)+' es la '+ss('distancia total')+' entre el '+tt('tiempo total')+'.')+'</p>'),'0 1 680px')},
   anim:(el,r,st)=>A.corre('b2c-media',est(L,r,st),v=>v===1?{dur:3000,de:0,a:1,cada:x=>a2bPon(el,x)}:v===2?{dur:9000,de:1,a:10,cada:x=>a2bPon(el,x)}:null),
   rev:[''],
   nota:'Verificado: 1 h a 10 km/h = 10 km; 9 h a 90 km/h = 810 km; total 820 km en 10 h → vₘ = 82 km/h; la media de las velocidades, (10 + 90)/2 = 50 (cálculos de la unidad, B2c). Animación A2b con UDH.A.corre, sin tocar el motor: dos tramos, uno por Paso ▶ (de 0 a 1 h en 3 s; de 1 a 10 h en 9 s). La barra de tiempo es proporcional (la 1.ª hora = 10 % del ancho); el reloj de la animación NO lo es (3 s para 1 h, 9 s para 9 h), simplificación. Aguja morada = vₘ = s/t en cada instante (no el velocímetro): pasa por 50 a t = 2 h y acaba en 82. s negro, t naranja; el 50 (marca fija, gris con «?») se vuelve rojo con ✗ al terminar. «90 km cada hora, 9 horas» se razona sin la fórmula s = v × t (que es del epígrafe 4.1, B3). Error típico (F4, persistencia alta): la media de velocidades es la velocidad media. Contraste del proyecto: datos exagerados.'}})(),

  {id:'b2c-copia',sub:'3.1',ep:'3.1',parte:3,kick:'3.1. Al cuaderno',titulo:'Velocidad media de un recorrido',min:0,solo:1,
   g:['Resumen en voz alta antes de copiar: dos maneras de «hacer la media» y solo una vale. La velocidad media de un recorrido es la distancia total entre el tiempo total; no es la media de las velocidades de cada tramo.',
      'Al cuaderno: la copia 3.1.2, la regla, el aviso y el ejemplo del viaje de 10 horas con sus cuentas (10 km + 810 km = 820 km en 1 h + 9 h = 10 h), con su 82 y no 50. Tres minutos.'],
   cuerpo:'<p class="xl" style="text-align:center">'+tt('1 '+hU)+' '+'a'+' '+vv('10 '+kmhU)+' → '+ss('10 '+kmU)+'</p>'+
     '<p class="xl" style="text-align:center">'+tt('9 '+hU)+' '+'a'+' '+vv('90 '+kmhU)+' → 9 × 90 = '+ss('810 '+kmU)+'</p>'+
     '<p class="xl" style="text-align:center">'+ss('distancia total')+' = 10 + 810 = '+ss('820 '+kmU)+'</p>'+
     '<p class="xl" style="text-align:center">'+tt('tiempo total')+' = 1 + 9 = '+tt('10 '+hU)+'</p>'+
     '<p class="xl" style="font-size:2.2rem;text-align:center">'+rojo('✗ (10 + 90) / 2 = 50 '+kmhU)+'</p>'+
     '<p class="xl" style="font-size:2.2rem;text-align:center">'+verde('✔')+' '+vv(VM)+' = '+ss('820 '+kmU)+' / '+tt('10 '+hU)+' = '+vv('82 '+kmhU)+'</p>',
   cmin:3,
   cuad:C('3.1.2 Velocidad media de un recorrido',[
       [vv('Velocidad media'),[vv(VM)+' = '+ss('distancia total')+' / '+tt('tiempo total')]],
       ['Ojo',['no es la media de las velocidades de cada tramo',rojo('(10 + 90) / 2 = 50 km/h ✗')]]],
     figCop312()+'<p class="xl">'+ss('distancia total')+' = 10 + 810 = '+ss('820 '+kmU)+'</p><p class="xl">'+tt('tiempo total')+' = 1 + 9 = '+tt('10 '+hU)+'</p><p class="xl">'+vv(VM)+' = '+ss('820 '+kmU)+' / '+tt('10 '+hU)+' = '+vv('82 '+kmhU)+'</p>'),
   nota:'Verificado: 820 / 10 = 82 km/h frente a 50; cuadros del alumno con traducción: 90/4 = 22,5 (frente a 25), 30/3 = 10 (frente a 12,5), 300/5 = 60 (frente a 75) (cálculos de la unidad, B2c). Copia 3.1.2 (esquema de contraste C, diseño §3): el ejemplo es el contraste completo (canon §7.2) y ahora lleva barra de 10 h a escala (1 h a 10 km/h y 9 h a 90 km/h; visual añadido el 12/12/2026, M4 §7.2); la barra sustituye las dos líneas de los tramos, y el contraste (10 + 90) / 2 = 50 ✗ pasa a «Ojo». cmin 3 = techo de la app, sin aviso. Única copia de B2c. Pantalla de copia propia (min 0 + cmin 3). Colores con significado también en la copia; rojo solo para el 50, verde solo para el 82.'},

  (()=>{const L=[
     {q:('Etapa 1: '+ss('9 km')+' en '+tt('1,5 h')),pasos:[(vv(VM)+' = '+ss('9 km')+' / '+tt('1,5 h')+' = '+vv('6 km/h'))],fin:vv('6 '+kmhU)},
     {q:('Etapa 2: '+ss('15 km')+' en '+tt('2 h')),pasos:[(vv(VM)+' = '+ss('15 km')+' / '+tt('2 h')+' = '+vv('7,5 km/h'))],fin:vv('7,5 '+kmhU)},
     {q:('Etapa 3: '+ss('10 km')+' en '+tt('2 h')),pasos:[(vv(VM)+' = '+ss('10 km')+' / '+tt('2 h')+' = '+vv('5 km/h'))],fin:vv('5 '+kmhU)},
     {q:'Todo el recorrido',pasos:[
       ('totales: '+ss('s = 9 + 15 + 10 = 34 km')+' ; '+tt('t = 1,5 + 2 + 2 = 5,5 h')),
       ('sustituir: '+vv(VM)+' = '+ss('34 km')+' / '+tt('5,5 h')),
       ('resolver: '+vv('6,18 '+kmhU)+'; y no 6,17, que es la media de 6; 7,5 y 5')],fin:vv('6,18 '+kmhU)}];
   return{id:'b2c-practica',sub:'practica',ep:'3.1',parte:3,kick:'3.1. Práctica',titulo:'Práctica paso a paso',min:6,solo:1,alu:1,ej:L,ejHasta:0,
   g:['Actividad 13 del libro (p. 154): una ciclista hace tres etapas: 9 km en 1,5 h, 15 km en 2 h y 10 km en 2 h. Pregunta 1: la velocidad en cada etapa. Pregunta 2: la velocidad media de todo el recorrido. Uno a uno con «Paso ▶»: a), b) y c) con el método de siempre (datos, fórmula, sustituir, resolver; dilos en voz alta); la d) es la del contraste: distancia total entre tiempo total. Que predigan: ¿6,17 o algo más?',
      'Resultados: 6; 7,5 y 5 km/h por etapa; 6,18 km/h en total. Ojo: 6,17 es la media de las tres velocidades; el error de hoy. Con redondeos estrictos, 68/11 = 6,18; el contraste es corto (6,18 y 6,17), así que insistir en el método, no en el decimal.'],
   cuerpo:(r,st)=>'<p class="muted" style="font-size:1.1rem">'+'Act. 13 (p. 154). Una ciclista hace tres etapas: 9 km en 1,5 h, 15 km en 2 h y 10 km en 2 h. ¿Su velocidad en cada etapa? ¿Y su velocidad media en todo el recorrido?'+'</p>'+tarjN(L,r,st,2),
   rev:[''],
   nota:'Verificado: etapas 9/1,5 = 6; 15/2 = 7,5; 10/2 = 5 km/h; total 34 km en 5,5 h → 68/11 = 6,18 km/h; media de las tres velocidades (6 + 7,5 + 5)/3 = 6,17 (cálculos de la unidad, B2c). A154.13 (F3). Dónde es fácil equivocarse al explicar: presentar 6,17 como correcto o discutir un 0,01; el 6,18 frente a 6,17 es una diferencia pequeña a propósito (F3 la marca como error típico): el criterio es el método (total entre total), no el decimal. Las etapas a-c se resuelven en un paso (datos en el enunciado de la tarjeta; fórmula, sustitución y resultado juntos): el método de 4 pasos se dice en voz alta. Tiempo: 4 tarjetas, 6 min nominales.'}})(),

  {id:'b2c-bisagra',sub:'3.1',ep:'3.1',parte:3,kick:'3.1. ¿Seguimos?',titulo:'Ida a 10 km/h y vuelta a 20 km/h',min:3,solo:1,
   g:['Pregunta bisagra, a mano alzada: una persona va y vuelve por el mismo camino, a 10 km/h a la ida y a 20 km/h a la vuelta. ¿Cuál es su velocidad media en el viaje completo? Opciones A, B, C y D. Que piensen y hagan la cuenta en la libreta antes de levantar la mano; cuenta las manos de cada opción. No reveles nada todavía.',
      'Respuesta B, 13,3 km/h. Con un camino de 20 km: ida, 2 h; vuelta, 1 h; en total 40 km en 3 h. Tarda más en la ida (más lenta), así que la media tiene que ser menor que 15. Distractores: A, 15, es la media de las velocidades; C, 30, suma las dos; D, 20, se queda con la rápida. Si muchos eligen A, repetir con las dos palabras: «total».'],
   cuerpo:r=>'<p class="preg">'+'Ida a <b>10 km/h</b> y vuelta a <b>20 km/h</b> por el mismo camino. ¿Velocidad media del viaje completo?'+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>A)</b> 15 '+kmhU+'</p>'+
     '<p class="xl" style="font-size:1.5rem">'+(r>=1?'<span style="color:var(--ok,#15803d)"><b>B)</b> 13,3 '+kmhU+' ✔</span>':'<b>B)</b> 13,3 '+kmhU)+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>C)</b> 30 '+kmhU+'</p>'+
     '<p class="xl" style="font-size:1.5rem"><b>D)</b> 20 '+kmhU+'</p>'+
     oc(r>=1,'<p class="box">'+('Con 20 km de camino: ida '+tt('2 h')+', vuelta '+tt('1 h')+'. '+vv(VM)+' = '+ss('40 km')+' / '+tt('3 h')+' ≈ '+vv('13,3 km/h'))+'</p>'),
   rev:[''],
   nota:'Verificado: camino de 20 km: ida 20/10 = 2 h, vuelta 20/20 = 1 h; vₘ = 40/3 = 13,33 km/h; la fórmula general 2/(1/10 + 1/20) = 13,33 no depende del camino (cálculos de la unidad, B2c). Bisagra del diseño (§4): A = media de velocidades (F4, persistencia alta); C = sumar; D = quedarse con la mayor. El caso del camino de 20 km es un ejemplo para la explicación, no un dato del enunciado. Formativa: no se registra. Si más de un tercio elige A, repetir el contraste antes de B3.'},

 ]});
})();
