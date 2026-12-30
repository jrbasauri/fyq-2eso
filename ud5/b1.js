/* UD5 FyQ · Bloque 1 · Qué hace cambiar la materia (pp. 214-216) · ep 1, 1.1, 1.2 · 1 sesión.
   Figuras de UDH.F5; las locales usan solo line, rect, circle, text y g. */
(function(){
'use strict';
const {C,A}=window.UDH,{tarjetas,ES}=UDH.L,H=UDH.H,F5=UDH.F5,U=UDH.U5,{en,nb}=U;
const K1='1. Transformaciones y sistemas',K11='1.1. Calor y trabajo',K12='1.2. La energía';
const EN='#8a6b00',NA='#c2410c',AZ='#1d4ed8';

/* ---------- maquetación ---------- */
const oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
const si=(v,h)=>'<span'+(v?'':' style="visibility:hidden"')+'>'+h+'</span>';
const movil=()=>innerWidth<=700;
const rej=(n,h,gap,cl)=>'<div'+(cl?' class="'+cl+'"':'')+' style="display:grid;gap:'+(gap||'1rem')+';grid-template-columns:repeat('+(movil()?1:n)+',minmax(0,1fr));align-items:start">'+h+'</div>';
const dos=(fig,txt,base,cl)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start"><div'+(cl?' class="'+cl+'"':'')+' style="flex:1 1 '+(base||460)+'px;min-width:0">'+fig+'</div><div style="flex:1 1 340px;min-width:0">'+txt+'</div></div>';
const caja=(h,t)=>'<p class="box" style="font-size:'+(t||1.5)+'rem">'+h+'</p>';
const ancho=(w,h)=>'<div style="width:'+w+';max-width:100%;margin:0 auto">'+h+'</div>';
const si_=ok=>'<b style="color:var('+(ok?'--ok,#15803d':'--no,#b91c1c')+')">'+(ok?'✓ Sí':'✗ No')+'</b>';

/* ---------- dibujo ---------- */
const svg=(w,h,s,lab,max)=>H.svgF(w,h,s,lab,60).replace(/max-width:\d+px/,'max-width:'+(max||'100%'));
const ln=(x1,y1,x2,y2,c,w,ex)=>H.lin(x1,y1,x2,y2,c||'currentColor',w||2.5,' stroke-linecap="round"'+(ex||''));
const rc=(x,y,w,h,ex,rx)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?4:rx)+'" stroke="currentColor" stroke-width="2.5" style="fill:var(--surface,#eaf2fb)"'+(ex||'')+'/>';
const ci=(x,y,r,ex)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="2.5"'+(ex||'')+'/>';
const tx=(x,y,t,s,c,a)=>'<text x="'+x+'" y="'+y+'" font-size="'+(s||19)+'" font-weight="700" text-anchor="'+(a||'middle')+'" fill="'+(c||'currentColor')+'">'+t+'</text>';
const fl=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=8+(w||3),r=v=>Math.round(v*10)/10;
  return ln(x1,y1,x2,y2,c,w||3)+[.5,-.5].map(s=>ln(x2,y2,r(x2-h*Math.cos(a+s)),r(y2-h*Math.sin(a+s)),c,w||3)).join('')};
/* recorta el lienzo de una figura al dibujo, para que se vea grande */
const recorta=(h,vb)=>h.replace(/viewBox="[^"]*"/,'viewBox="'+vb+'"').replace(/max-width:\d+px/,'max-width:100%');
const calor=h=>recorta(h,'30 16 360 186');
const cruz=(x,y,c)=>ln(x-8,y-8,x+8,y+8,c,3)+ln(x-8,y+8,x+8,y-8,c,3);

/* ---- animaciones 2D ----
   El cuerpo dibuja siempre el fotograma final del estado; cada pulsación hacia delante reproduce su tramo, y «Repetir», todos. */
U.seg=(u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
U.rep=v=>'<p style="text-align:center;margin:.3rem 0 0"><button type="button" class="btn" data-rep aria-label="Repetir la animación" style="white-space:nowrap;min-height:'+(innerWidth>700?44:56)+'px'+(v?'':';visibility:hidden')+'">↻ Repetir</button></p>';

/* Dos vasos con hielo sobre balanzas. t: de 0 a 1 funde el hielo; de 1 a 2 pasa un día y el vaso sin tapa pierde agua.
   aire: rotula dónde están los gramos que faltan. */
const figVasos=(t,aire)=>{const m=U.seg(t,0,1),d=U.seg(t,1,2),hielo=(x,y,a,g)=>a>1?'<g transform="rotate('+g+' '+x+' '+y+')">'+rc(x-a/2,y-a/2,a,a,'',5)+'</g>':'';
  let s=tx(300,26,t<=0?'Al principio':t<=1?(t<1?'El hielo se funde…':'El hielo se ha fundido'):(t<2?'Pasan las horas…':'Al día siguiente'),24);
  [[150,0],[450,1]].forEach(([cx,tapa])=>{const agua=72*m-(tapa?0:16*d),base=270,g=tapa?320:Math.round(320-15*d),a=46*(1-m);
    if(agua>0.5)s+='<rect x="'+(cx-58)+'" y="'+(base-agua)+'" width="116" height="'+agua+'" fill="currentColor" fill-opacity=".2"/>'+ln(cx-58,base-agua,cx+58,base-agua,null,2);
    if(!tapa&&d>0)s+=ln(cx-58,base-72,cx+58,base-72,null,1.5,' stroke-dasharray="5 5"');
    const yh=base-Math.max(a/2+2,agua*.85);
    s+=hielo(cx-28,yh,a,-8)+hielo(cx+26,yh,a,10)+hielo(cx,yh-a*.9,a,4);
    s+=ln(cx-60,130,cx-60,base,null,3.5)+ln(cx+60,130,cx+60,base,null,3.5)+ln(cx-60,base,cx+60,base,null,3.5);
    if(tapa)s+=rc(cx-70,116,140,14)+rc(cx-16,106,32,10);
    s+=rc(cx-88,273,176,10)+rc(cx-100,283,200,56,'',8)+rc(cx-62,292,124,38,'',4)+tx(cx,320,g+'\u00a0g',27)+tx(cx,368,tapa?'tapado':'sin tapa',23);
    if(!tapa&&aire)s+=[[-40,100],[-14,76],[16,98],[40,70],[4,52]].map(p=>ci(cx+p[0],p[1],6,' stroke-dasharray="3 3"')).join('')+tx(cx+56,56,'15\u00a0g en el aire',21,null,'start');});
  return svg(600,378,s,t<=0?'Dos vasos iguales con hielo sobre balanzas, uno sin tapa y otro tapado: los dos marcan 320 g'
    :t<=1?'El hielo se ha fundido y las dos balanzas siguen en 320 g':'Al día siguiente, el vaso tapado marca 320 g y el vaso sin tapa marca 305 g'+(aire?': los 15 g que faltan están en el aire':''))};

/* recipientes de sistema: cazo sin tapa, botella tapada y termo, centrados en (cx, y) y de 130 de alto */
const RECIP={cazo:(cx,y)=>rc(cx-48,y+55,96,62)+ln(cx+48,y+68,cx+96,y+58,null,8)+ln(cx-18,y+40,cx-24,y+22,null,2)+ln(cx+4,y+44,cx+10,y+20,null,2)+ln(cx+24,y+40,cx+22,y+24,null,2),
  botella:(cx,y)=>rc(cx-32,y+40,64,92,'',12)+rc(cx-14,y+20,28,24)+'<rect x="'+(cx-18)+'" y="'+(y+6)+'" width="36" height="16" rx="3" fill="currentColor"/>'+ln(cx-32,y+78,cx+32,y+78,null,2),
  termo:(cx,y)=>rc(cx-36,y+28,72,104,'',14)+rc(cx-24,y+40,48,80,' stroke-dasharray="5 4"',8)+'<rect x="'+(cx-28)+'" y="'+(y+6)+'" width="56" height="24" rx="5" fill="currentColor"/>'};
const figRecip=(k,lab)=>'<div style="width:'+(movil()?'5rem':'9rem')+';max-width:100%;margin:0 auto">'+svg(200,140,RECIP[k](k==='cazo'?84:100,2),lab)+'</div>';

/* copia 1: los tres sistemas y qué atraviesa sus paredes */
const figCopia1=()=>{let s='';[['cazo','sin tapa',[1,1]],['botella','tapado',[0,1]],['termo','termo',[0,0]]].forEach(([k,n,p],i)=>{const cx=70+i*150;
    s+=RECIP[k](k==='cazo'?cx-14:cx,60)+fl(cx-20,62,cx-20,26)+(p[0]?'':cruz(cx-20,44))+fl(cx+68,150,cx+38,150,EN)+(p[1]?'':cruz(cx+56,150,EN))+tx(cx,220,n,20)});
  return svg(450,250,s+tx(120,20,'materia',18)+tx(225,246,'flecha dorada: energía',18,EN),'Cazo sin tapa: pasan materia y energía. Botella tapada: pasa energía y no materia. Termo: no pasa materia y casi no pasa energía')};

/* copia 1.1: calor entre dos bloques y trabajo sobre una caja */
const figCopia11=()=>{let s=rc(20,44,110,80,'',0)+rc(130,44,110,80,'',0)+tx(75,92,'80\u00a0°C',22)+tx(185,92,'20\u00a0°C',22)+fl(80,30,180,30,EN,5)+tx(130,156,'calor',22);
  s+=ln(270,124,500,124)+rc(300,64,60,60,' stroke-dasharray="5 4"')+rc(400,64,60,60)+fl(362,94,398,94,NA,4)+tx(380,82,'F',20,NA)+fl(320,40,440,40,AZ)+tx(380,28,'se desplaza',18,AZ)+tx(385,156,'trabajo',22);
  return svg(520,166,s,'Calor: la energía pasa del bloque a 80 °C al bloque a 20 °C. Trabajo: una fuerza empuja una caja y la caja se desplaza')};

/* radiador y manos que se frotan */
const mano=(x,y)=>rc(x,y,100,28,'',14)+rc(x+100,y+2,42,24,'',2)+ln(x+44,y+28,x+70,y+40,null,8);
const figRadiador=()=>{let s='';for(let i=0;i<6;i++)s+=rc(40+i*30,48,22,130,'',10);
  s+=ln(30,70,226,70,null,4)+ln(30,158,226,158,null,4)+ln(52,178,52,196)+ln(204,178,204,196)+mano(268,90);
  return svg(440,200,s,'Una mano cerca de un radiador encendido','26rem')};
const figFrotar=()=>svg(440,200,mano(80,66)+mano(130,108)+fl(140,40,290,40,AZ)+fl(290,170,140,170,AZ)+tx(220,24,'van',19,AZ)+tx(215,196,'y vienen',19,AZ),'Dos manos que se frotan moviéndose en sentidos contrarios','26rem');

/* café y cucharilla cuando ya están a la misma temperatura (sin inventar cuál) */
const figIguales=()=>svg(420,216,rc(40,88,170,104,'',0)+rc(210,88,170,104,'',0)+tx(125,128,'café',20)+tx(295,128,'cucharilla',20)+tx(125,166,'igual',20)+tx(295,166,'igual',20)+tx(210,54,'misma temperatura',20),
  'El café y la cucharilla a la misma temperatura: ya no pasa energía');

/* goma estirada y bolita de papel. f: la goma ya la ha lanzado */
const figGoma=(f,corta)=>{const p=f?70:150;let s=rc(58,30,14,60)+rc(58,140,14,60)+ln(65,34,p,115,null,4)+ln(65,196,p,115,null,4)+ln(65,200,65,226,null,8);
  const bx=f?380:164;s+=ci(bx,115,16)+ln(bx-9,110,bx+3,122,null,1.5)+ln(bx-4,124,bx+9,108,null,1.5);
  if(f)s+=[-10,2,14].map((d,i)=>ln(280-i*8,115+d,348,115+d,null,2,' stroke-dasharray="8 6"')).join('');
  s+=tx(110,250,f?'goma floja':'goma estirada',20)+(f?tx(bx,160,'bolita de papel',20):tx(bx+26,121,'bolita de papel',20,null,'start'));
  const h=svg(460,262,s,f?'La goma, ya floja, ha lanzado la bolita de papel':'Una goma estirada con una bolita de papel apoyada','34rem');
  return corta?recorta(h,'30 20 310 242'):h};

/* bañera y taza */
const figBanera=()=>{let s='<rect x="34" y="84" width="312" height="78" fill="currentColor" fill-opacity=".2"/>'+ln(20,66,40,164,null,4)+ln(40,164,340,164,null,4)+ln(340,164,360,66,null,4)+ln(34,84,346,84,null,2)+ln(70,164,62,186,null,6)+ln(310,164,318,186,null,6);
  s+=tx(190,128,'35\u00a0°C',28)+tx(190,218,'bañera',23);
  s+='<rect x="440" y="132" width="56" height="42" fill="currentColor" fill-opacity=".2"/>'+ln(438,122,442,176,null,3.5)+ln(442,176,494,176,null,3.5)+ln(494,176,498,122,null,3.5)+ci(510,146,13)+tx(468,102,'90\u00a0°C',28)+tx(468,218,'taza',23);
  return svg(540,230,s,'Una bañera llena de agua a 35 °C y una taza de agua a 90 °C','44rem')};

const pantallas=[];

/* 1. PORTADA */
pantallas.push({id:'b1-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 1',titulo:'Qué hace cambiar la materia',min:1,solo:1,
 g:['Presenta el bloque: qué cambia en la materia, cómo pasa la energía de un cuerpo a otro y qué es la energía. Señala los deberes.'],
 cuerpo:()=>U.indice('b1',[['1',K1],['1.1',K11],['1.2',K12]])+
  '<p class="box" style="max-width:36em;font-size:1.25rem"><b>Libro, pp. 214-216.</b><br>En clase: actividades 3 y 4.<br>Deberes: actividad 6 (p. 215).</p>',
 nota:'Verificado: sin cuentas. Deberes: actividad 6 de la p. 215. En clase: actividades 3 y 4.'});

/* 2. LOS DOS VASOS (apertura) */
pantallas.push({id:'b1-vasos',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué marcará cada balanza?',min:4,solo:1,
 g:['Que voten antes de nada, a mano alzada: igual, más o menos, para cada vaso. Apunta los votos en la pizarra.',
  'El hielo se funde y las dos balanzas no cambian: cambia el estado, pero no ha entrado ni salido materia.',
  'Al día siguiente solo ha bajado la del vaso sin tapa. Pregunta adónde han ido esos gramos.',
  'El agua no desaparece: se ha evaporado y está en el aire. Lo que distingue a los vasos es si puede salir materia.'],
 cuerpo:r=>dos('<div data-vasos>'+figVasos(Math.min(r,2),r>=3)+'</div>'+U.rep(r>=1),
   '<p class="preg">Dos vasos iguales con hielo. ¿Qué marcará mañana cada balanza?</p>'+
   '<div style="display:flex;gap:.8rem;flex-wrap:wrap">'+['Igual','Más','Menos'].map(t=>'<span class="box" style="font-size:1.6rem;margin:0;padding:.3rem 1.2rem">'+t+'</span>').join('')+'</div>'+
   oc(r>=1,'<p class="xl">Fundido el hielo: las dos en '+nb('320 g')+'.</p>')+
   oc(r>=2,'<p class="xl">Al día siguiente: tapado '+nb('320 g')+', sin tapa '+nb('305 g')+'.</p>')+
   oc(r>=3,caja('Los '+nb('15 g')+' que faltan son <b>agua que está ahora en el aire</b>.'))),
 anim:(el,r)=>{const g=el.querySelector('[data-vasos]'),b=el.querySelector('[data-rep]'),n=Math.min(r,2),
    o=(de,a)=>({dur:(a-de)*4000,de,a,cada:t=>{g.innerHTML=figVasos(t,r>=3&&t>=2)}});
  let parar=A.corre('b1-vasos',r,()=>r===1||r===2?o(r-1,r):null);
  if(b)b.onclick=ev=>{if(parar)parar(false);parar=A.reloj(o(0,n));if(ev.detail)b.blur()};
  return f=>{if(parar)parar(f)}},
 rev:['','',''],
 nota:'Verificado: 320 − 305 = 15 g. En el experimento real, secar por fuera el vaso tapado antes de pesarlo: se condensa agua del aire y la balanza sube. Fácil equivocarse: hablar de «frío que entra» o decir que el agua «desaparece».'});

/* 3. SISTEMAS */
{const S=[['cazo','Cazo sin tapa',['✓ Sí',1],['✓ Sí',1],'Abierto'],['botella','Botella tapada',['✗ No',0],['✓ Sí',1],'Cerrado'],['termo','Termo',['✗ No',0],['Casi no',2],'Casi aislado']];
const res=x=>x[1]===2?'<b>'+x[0]+'</b>':'<b style="color:var('+(x[1]?'--ok,#15803d':'--no,#b91c1c')+')">'+x[0]+'</b>';
pantallas.push({id:'b1-sistemas',sub:'1',ep:'1',parte:1,kick:K1,titulo:'¿Qué puede entrar y salir?',min:5,solo:1,cmin:3,
 g:['Sistema es el trozo de materia que estudiamos. Para cada recipiente, pregunta primero por la materia y después por la energía.',
  'Cazo sin tapa: sale vapor y entra energía del fuego. Pasan las dos: sistema abierto.',
  'Botella tapada: no sale agua, pero se calienta o se enfría. Sistema cerrado.',
  'El termo frena mucho el paso de energía, pero al cabo de horas el café se enfría: ninguno real es perfecto.',
  'Al cuaderno: transformación, los tres sistemas y el dibujo. Tres minutos.'],
 cuerpo:r=>'<p class="preg">Una <b>transformación</b> es un cambio en las propiedades de la materia. En cada <b>sistema</b>, ¿qué pasa a través de sus paredes?</p>'+
  '<div class="scroll"><table class="t wrap" style="width:100%;table-layout:fixed;font-size:'+(movil()?.9:1.6)+'rem"><tr><th class="l" style="width:'+(movil()?24:22)+'%;min-width:0"></th>'+S.map(x=>'<th style="min-width:0">'+figRecip(x[0],x[1])+x[1]+'</th>').join('')+'</tr>'+
  [['¿Pasa materia?',2],['¿Pasa '+en('energía')+'?',3],['Sistema',4]].map(f=>'<tr><td class="l" style="min-width:0;white-space:normal"><b>'+f[0]+'</b></td>'+S.map((x,k)=>'<td style="min-width:0">'+si(r>=k+1,f[1]===4?'<b>'+x[4]+'</b>':res(x[f[1]]))+'</td>').join('')+'</tr>').join('')+'</table></div>'+
  oc(r>=3,caja('<b>Aislado</b> sería no dejar pasar nada: <b>ningún recipiente real es perfecto</b>.')),
 rev:['','',''],
 cuad:C(K1,[['Transformación',['cambio en las propiedades de la materia']],['Sistema abierto',['intercambia materia y energía']],['Cerrado',['solo energía']],['Aislado',['nada']]],ancho('30rem',figCopia1())),
 nota:'Verificado: sin cuentas. Fácil equivocarse: decir que el vaso o la botella tapados están aislados; solo están cerrados.'});}

/* 4. MANOS FRÍAS */
pantallas.push({id:'b1-manos',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'Tienes las manos frías',min:3,solo:1,
 g:['Lluvia de ideas. Apunta todas las maneras sin corregir y después agrúpalas en dos montones.',
  'Dos ejemplos: acercarlas a un radiador y frotarlas. Pregunta qué hay de distinto entre los dos.',
  'Nombres: calor, si la energía viene de un cuerpo más caliente; trabajo, si hay una fuerza y un movimiento. Son dos maneras de transferir energía.'],
 cuerpo:r=>'<p class="preg">¿De cuántas maneras puedes calentarlas sin guantes?</p>'+
  rej(2,[[figRadiador,'Junto a un radiador','Hay un cuerpo <b>más caliente</b>','Calor'],[figFrotar,'Frotándolas','Hay <b>fuerza</b> y <b>movimiento</b>','Trabajo']]
   .map(x=>'<div style="text-align:center">'+oc(r>=1,ancho('32rem',x[0]())+'<p class="xl" style="margin:.4rem 0">'+x[1]+'</p>')+oc(r>=2,'<p class="xl" style="margin:.4rem 0">'+x[2]+'</p>'+caja('<b>'+x[3]+'</b>',2))+'</div>').join(''),'2rem')+
  oc(r>=2,caja('Calor y trabajo: dos maneras de <b>transferir '+en('energía')+'</b>.')),
 rev:['',''],
 nota:'Verificado: sin cuentas. Si dicen «agentes», aclarar que son maneras de transferir energía, no cosas que haya dentro de un cuerpo.'});

/* 5. CALOR */
pantallas.push({id:'b1-calor',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'Una cucharilla en el café',min:6,solo:1,cmin:4,
 g:['Antes de descubrir: ¿qué le pasa a la cucharilla?, ¿y al café? Que digan qué pasa y de dónde a dónde.',
  'La energía pasa del café, más caliente, a la cucharilla. El café se enfría un poco y la cucharilla se calienta.',
  'Se para cuando los dos están a la misma temperatura. Calor es esa energía mientras pasa: ningún cuerpo «tiene calor».',
  'Al cuaderno: calor, trabajo y el dibujo. El trabajo se practica en la página siguiente. Cuatro minutos.'],
 cuerpo:r=>'<p class="preg">¿Qué pasa entre el café y la cucharilla? ¿Hasta cuándo?</p>'+
  rej(2,'<div style="text-align:center"><p class="xl" style="margin:.2rem 0">Al principio</p>'+ancho('24rem',calor(F5.calor({a:{n:'café',T:80},b:{n:'cucharilla',T:20},ver:r>=1})))+
    oc(r>=1,'<p class="xl">La '+en('energía')+' pasa del café a la cucharilla.</p>')+'</div>'+
   '<div style="text-align:center">'+oc(r>=2,'<p class="xl" style="margin:.2rem 0">Al cabo de un rato</p>'+ancho('24rem',calor(figIguales()))+'<p class="xl">A la misma temperatura, se para.</p>')+'</div>')+
  oc(r>=2,caja('<b>Calor</b>: '+en('energía')+' que pasa de un cuerpo a otro que está a menor temperatura.')+'<div style="margin-top:.5rem">'+H.clave(1,'<b>El calor pasa; no se tiene</b>')+'</div>'),
 rev:['',''],
 cuad:C(K11,[['Calor',['energía que pasa de un cuerpo a otro que está a menor temperatura']],['Trabajo',['energía que se transfiere cuando una fuerza actúa sobre un cuerpo que se desplaza en su dirección, del todo o en parte']]],ancho('30rem',figCopia11())),
 nota:'Verificado: sin cuentas; la temperatura final no se calcula y queda entre 20 °C y 80 °C. Fácil equivocarse: hablar de «frío que entra» en la cucharilla o de «el calor del café».'});

/* 6. TRABAJO */
{const L=[['avanza','Empujas una caja y avanza',1,'Fuerza y desplazamiento'],['pared','Empujas una pared',0,'No se desplaza'],['quieto','Sostienes una caja quieta',0,'No se desplaza'],['sube','Subes una caja',1,'Fuerza y desplazamiento']];
pantallas.push({id:'b1-trabajo',sub:'1.1',ep:'1.1',parte:1,kick:K11,titulo:'¿Se hace trabajo sobre la caja?',min:4,solo:1,
 g:['Que voten los cuatro casos antes de descubrir ninguno. En la pared, la pregunta es sobre la pared.',
  'Sí: hay fuerza y la caja se desplaza en la dirección de la fuerza.',
  'No: por mucho que empujes, la pared no se desplaza.',
  'No: la sostienes con una fuerza, pero la caja no se mueve. Aquí suele haber discusión: te cansas igual.',
  'Sí: la fuerza va hacia arriba y la caja se desplaza hacia arriba. Cierra: cansarse no es hacer trabajo.'],
 cuerpo:r=>'<p class="preg">¿Se hace trabajo <b>sobre la caja</b> (o sobre la pared)?</p>'+
  rej(4,L.map((x,k)=>'<div class="u5-tr"><p class="xl" style="margin:0"><b>'+'abcd'[k]+')</b> '+x[1]+'</p>'+
    recorta(F5.trabajo({c:x[0],ver:r>k?1:0}),'95 60 390 210')+oc(r>k,'<p class="xl" style="margin:0">'+si_(x[2])+': '+x[3].toLowerCase()+'.</p>')+'</div>').join(''),'.6rem','u5-t4')+
  oc(r>=4,caja('<b>Cansarse no es hacer trabajo.</b>')),
 rev:['','','',''],
 nota:'Verificado: sin cuentas. En «sostienes» y «pared» no hay desplazamiento. Fácil equivocarse: usar «trabajo» como en el habla diaria.'});}

/* 7. ENERGÍA */
pantallas.push({id:'b1-energia',sub:'1.2',ep:'1.2',parte:1,kick:K12,titulo:'¿Qué tiene la goma estirada?',min:5,solo:1,cmin:2,
 g:['Enseña una goma floja y otra estirada con una bolita de papel. Que contesten con sus palabras.',
  'Estirada puede mover la bolita: tiene energía. La energía no se ve dentro de la goma; se nota en lo que puede hacer.',
  'El café también: puede calentar la cucharilla. Poder transferir calor o hacer trabajo es tener energía.',
  'Definición y unidades. Pide dónde han visto cada una: etiquetas de comida y factura de la luz.',
  'Al cuaderno: definición, unidades y el dibujo. Dos minutos.'],
 cuerpo:r=>'<p class="preg">¿Qué tiene la goma estirada que no tiene la floja?</p>'+
  dos(figGoma(r>=1),oc(r>=1,'<p class="xl">Puede mover la bolita: tiene '+en('energía')+'.</p>')+
   oc(r>=2,'<p class="xl">El café puede calentar la cucharilla: también tiene '+en('energía')+'.</p>')+
   oc(r>=3,caja('<b>Energía</b>: capacidad para transferir calor o realizar trabajo.')+
    [['julio (J)','en ciencia'],['kilocaloría (kcal)','en las etiquetas de comida'],['kW·h','en la factura de la luz']].map(f=>'<p class="xl" style="margin:.2rem 0"><b>'+f[0]+'</b>: '+f[1]+'.</p>').join('')+
    '<p class="xl">El kW, sin la h, <b>no</b> es una unidad de energía.</p>'),420,'u5-fig'),
 rev:['','',''],
 cuad:C(K12,[['Energía',['capacidad para transferir calor o realizar trabajo']],['Unidades',['se mide en julios (J)','también en calorías y en kW·h']]],ancho('15rem',figGoma(false,true))),
 nota:'Verificado: julio, unidad del Sistema Internacional; kcal y kW·h son unidades de energía; el kW lo es de potencia. No se convierten unas en otras. Fácil equivocarse: decir «kW» por «kW·h».'});

/* 8. BISAGRA */
{const O=['El agua da frío a la lata.','La lata cede energía al agua hasta que están a la misma temperatura.','La lata cede energía hasta que se queda sin calor.','Las dos se enfrían.'],
 W=['El frío no pasa: lo que pasa es energía, de la lata al agua.','Correcta.','El calor no se tiene: se para cuando se igualan las temperaturas.','La energía que cede la lata la recibe el agua, que se calienta.'];
pantallas.push({id:'b1-bisagra',sub:'1.1',ep:'1.1',parte:1,kick:'1.1. ¿Seguimos?',titulo:'Una lata en agua fría',min:3,solo:1,
 g:['Todos a la vez, con los dedos: A, B, C o D. No corrijas todavía.',
  'La correcta es B. Si falla más de un tercio, repetid con dos termómetros: uno en la lata y otro en el agua.',
  'Cada opción delata una idea: pide que expliquen por qué no valen A, C y D.'],
 cuerpo:r=>'<p class="preg">Metes una lata a '+nb('25 °C')+' en agua a '+nb('5 °C')+'. ¿Qué ocurre?</p>'+
  dos(calor(F5.calor({a:{n:'lata',T:25},b:{n:'agua',T:5},ver:r>=1})),O.map((o,k)=>'<p class="xl" style="margin:.5rem 0'+(r>=1&&k===1?';color:var(--ok,#15803d);font-weight:700':'')+'">'+'ABCD'[k]+') '+o+(r>=1&&k===1?' ✓':'')+
   '<span style="display:block;font-size:.8em;font-weight:400;color:var('+(k===1?'--ok,#15803d':'--no,#b91c1c')+')'+(r>=2?'':';visibility:hidden')+'">'+(k===1?'':'✗ ')+W[k]+'</span></p>').join(''),380,'u5-fig'),
 rev:['',''],
 nota:'Verificado: la energía pasa de 25 °C a 5 °C. A y C: tratan el frío o el calor como algo que se tiene. D: no hay quien reciba la energía. Formativa: no se registra.'});}

/* 9-10. PRÁCTICA (solo alumno) */
{const prac=(o,L)=>pantallas.push({id:o.id,sub:o.sub,ep:o.sub,parte:1,alu:1,kick:o.kick,titulo:o.titulo,min:3,solo:1,ej:L,ejHasta:0,
  g:['Primero decide en el cuaderno y comprueba con «Paso ▶».','Resuelto.'],
  cuerpo:(r,st)=>'<p class="preg">'+o.preg+'</p>'+tarjetas(L,r,st).replace('class="ud-cards"','class="ud-cards" style="grid-template-columns:repeat('+(movil()?1:2)+',minmax(0,1fr))"'),
  rev:[''],nota:o.nota});
prac({id:'b1-prac1',sub:'1',kick:'1. Practica',titulo:'¿Abierto, cerrado o aislado?',preg:'Clasifica cada sistema.',nota:'Verificado: sin cuentas. La nevera portátil frena la energía, pero no del todo.'},
 [['Olla a presión cerrada, antes de que salga vapor','No sale materia; entra '+en('energía')+' del fuego','<b>Cerrado</b>'],
  ['Un ser vivo','Come, respira y suda; intercambia '+en('energía'),'<b>Abierto</b>'],
  ['Nevera portátil cerrada','No pasa materia; la '+en('energía')+' pasa muy despacio','<b>Casi aislado</b>'],
  ['Taza sin tapa','Sale vapor y cede '+en('energía'),'<b>Abierto</b>']].map(x=>({q:x[0],pasos:[x[1],x[2]]})));
prac({id:'b1-prac2',sub:'1.1',kick:'1.1. Practica',titulo:'¿Calor o trabajo?',preg:'¿Cómo pasa la '+en('energía')+' en cada caso?',nota:'Verificado: sin cuentas. Al lijar, la madera se calienta, pero la causa es una fuerza con desplazamiento, no un cuerpo más caliente.'},
 [['Un hielo en un refresco','Del refresco, más caliente, al hielo','<b>Calor</b>'],
  ['Lijar madera','Una fuerza y la lija se desplaza','<b>Trabajo</b>'],
  ['La plancha sobre una camisa','De la plancha, más caliente, a la tela','<b>Calor</b>'],
  ['Inflar una rueda con una bomba de mano','Una fuerza y el émbolo se desplaza','<b>Trabajo</b>']].map(x=>({q:x[0],pasos:[x[1],x[2]]})));}

/* 11. BAÑERA Y TAZA */
pantallas.push({id:'b1-banera',sub:'1.1',ep:'1.1',parte:1,alu:1,kick:'1.1. Piensa',titulo:'La bañera y la taza',min:3,solo:1,
 g:['Decide antes de mirar la respuesta y di por qué.',
  'La energía térmica depende de la temperatura y también de cuánta materia hay.'],
 cuerpo:r=>'<p class="preg">¿Cuál tiene más '+en('energía')+' térmica?</p>'+figBanera()+
  oc(r>=1,'<p class="xl">La <b>bañera</b>: tiene muchísima más agua.</p>'+caja('<b>La temperatura no es la '+en('energía')+' térmica.</b>')),
 rev:[''],
 nota:'Verificado: sin cuentas; con cientos de veces más agua, la bañera tiene más energía térmica aunque esté a menor temperatura. Fácil equivocarse: responder «la taza» porque quema.'});

/* Vídeos, juegos y animaciones 3D: en este bloque no hay ninguno previsto; si se añade alguno, va junto a su pantalla. */
UDH.bloque({id:'b1',etq:'Bloque 1 — Qué hace cambiar la materia',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué hace cambiar la materia',
 resumen:'Qué puede entrar y salir de un sistema, cómo se transfiere la energía y qué es.',
 apartados:[['cuaderno','Cuaderno']],
 subs:{'1':'Transformaciones y sistemas','1.1':'Calor y trabajo','1.2':'La energía'},
 pantallas});
})();
