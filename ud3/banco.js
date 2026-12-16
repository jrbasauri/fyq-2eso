/* UD3 FyQ · banco.js · Modo Examen: «Practica por tipo» (19 tipos) y «Simulacro» (10 ejercicios, 10 puntos, 45 min) — 05/12/2026; ampliado 08/12/2026
   Entra: B1–B4 (epígrafes 1 a 6 del libro). NO entran los encuentros (antiguo B5, se dan en enero).
   Criterios del docente: unos pocos tipos más de los que salen en el examen y mezclados con otros conceptos del tema, para que
   estudiar la app no desbloquee el examen; método fijo datos → fórmula ya despejada → sustituir → resolver → unidades;
   tiempos SIEMPRE en segundos (sin conversiones de tiempo); unidad que falta en el resultado = −0,1 (estado «casi» del motor).
   Números: se reutilizan los rangos y los errores típicos de rp_banco.js (F2a/F2b), con resultados exactos.
   Colores del bloque: posición/distancia, tiempo naranja, velocidad morado, aceleración cian oscuro (#0e7490 de b4.js).
   chk = datos para la prueba independiente (no se muestran). No toca motor.js ni rp_*.js. */
(function(){
'use strict';
const XP=UDH.XP,RNG=UDH.RNG;
const K=(window.APP&&APP.colores)||{};
const CP=K.posicion||'#1d4ed8',CT=K.tiempo||'#c2410c',CV=K.velocidad||'#7e22ce',CA='#0e7490';
const cs=(c,h)=>'<strong style="color:'+c+'">'+h+'</strong>';
const tt=h=>cs(CT,h),vv=h=>cs(CV,h),aa=h=>cs(CA,h),ss=h=>'<strong>'+h+'</strong>',pp=h=>cs(CP,h);
const fr=(a,b)=>'<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.3;margin:0 .2em"><span style="padding:0 .3em;border-bottom:.1em solid currentColor">'+a+'</span><span style="padding:0 .3em">'+b+'</span></span>';
/* Número en formato español: punto de millares desde 1.000, coma decimal */
const Z=x=>{x=+(+x).toPrecision(12);const ng=x<0;let s=String(Math.abs(x));const p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(ng?'−':'')+p.join(',')};
const ex1=x=>Math.abs(x*10-Math.round(x*10))<1e-9;
const R=XP.R,pick=XP.pick,sh=XP.sh;
/* WIDE (15/12/2026): solo en «Practica por tipo» y Repaso exprés (UDH.tipo). Amplía los conjuntos de números y contextos de los tipos cortos.
   El simulacro llama a los generadores con WIDE = false: sus códigos dan el mismo resultado que antes. */
let WIDE=false;

/* Unidades admitidas (solo la que se pide). El valor escrito se multiplica por el factor. */
Object.assign(XP.UD,{
  ms:{'m/s':1,'ms':1,'m/seg':1,'m·s-1':1},
  kmh:{'km/h':1,'kmh':1,'km/hora':1},
  ms2:{'m/s²':1,'m/s2':1,'m/s^2':1,'ms2':1,'m/s/s':1,'ms²':1},
  m:{m:1,metro:1,metros:1},
  s:{s:1,seg:1,segundo:1,segundos:1}});

/* Pasos del método fijo: datos → fórmula (ya despejada) → sustituir → resolver → resultado con unidad */
const ST=(da,fo,su,re,fi,porSus)=>{const D='Datos: ',F='Fórmula: ';return[
 {t:'p',que:D+da,por:'Antes de operar, miramos qué nos dan y qué nos piden.',L:D+da},
 {t:'p',que:F+fo,L:F+fo},
 {t:'p',que:'Sustituimos: '+su,por:porSus,L:su},
 {t:'p',que:'Resolvemos: '+re,L:re},
 {t:'p',que:'Resultado con su unidad: '+fi,por:'Sin unidad, el resultado está incompleto: en el examen se resta 0,1.',L:fi}]};
/* Ejercicio numérico (formato XP.num del motor, con pasos propios traducidos) */
const NUM=o=>({kind:'num',tipo:o.id,sol:o.sol,ud:o.ud?XP.UD[o.ud]:null,u:o.u||'',errs:XP.errs(o.sol,o.errs||[]),chk:o.chk,qh:o.q,q:()=>'<p class="exq">'+o.q+'</p>',pasos:()=>o.pasos});
const E=(v,es)=>({v,m:es});
const PIDE={ms:' Da el resultado en m/s, con su unidad.',kmh:' Da el resultado en km/h, con su unidad.',
  ms2:' Da el resultado en m/s², con su unidad.',m:' Da el resultado en metros, con su unidad.',s:' Da el resultado en segundos, con su unidad.'};

/* ================= B1 · Reposo y movimiento; desplazamiento y distancia ================= */
const VEH=[
 {es:['Ana va sentada en un tren en marcha','el tren','el andén']},
 {es:['Luis va sentado en un autobús en marcha','el autobús','la parada']},
 {es:['Marta va en el asiento de atrás de un coche en marcha','el coche','un árbol de la carretera']},
 {es:['Un pasajero va sentado en un avión en vuelo','el avión','la pista del aeropuerto']},
 {es:['Una turista va sentada en un barco que navega','el barco','el puerto']}];
const VEHX=[
 {es:['Pablo va sentado en un metro en marcha','el vagón','el andén']},
 {es:['Una pasajera va sentada en un ferri que navega','el ferri','el muelle']},
 {es:['Un conductor va al volante de un camión en marcha','el camión','una señal de la carretera']},
 {es:['Una niña va sentada en la cabina de un teleférico en marcha','la cabina','la estación']},
 {es:['Un ciclista pedalea por un camino recto','su bicicleta','un árbol del camino']},
 {es:['Un piloto va sentado en la cabina de una avioneta en vuelo','la avioneta','el aeródromo']},
 {es:['Un pasajero va de pie en un tranvía en marcha','el tranvía','una farola de la calle']},
 {es:['Una esquiadora sube sentada en una telesilla en marcha','la telesilla','la base de la montaña']},
 {es:['Un excursionista va en un funicular en marcha','el funicular','la estación de abajo']},
 {es:['Una pasajera viaja sentada en un tren de alta velocidad','el tren','un poste de la vía']}];
const gRef=(r,ins)=>{const x=pick(r,WIDE?VEH.concat(VEHX):VEH),i=ins===undefined?r()<.5:ins,ES=x.es;
  const q=(ES[0]+'. Respecto '+RA(i?ES[1]:ES[2])+', ¿está en reposo o en movimiento?');
  const opts=['En reposo','En movimiento'],sol=i?0:1;
  const why=i?('Su posición respecto '+RA(ES[1])+' no cambia: está en reposo respecto a él.')
             :('Su posición respecto '+RA(ES[2])+' cambia con el tiempo: está en movimiento respecto a eso.');
  const msgs={};msgs[1-sol]='Depende del sistema de referencia: mira si cambia la posición respecto a lo que te dicen. '+why;
  return{kind:'opc',tipo:'ref',sol,opts,msgs,qh:q,why,chk:{k:'ref',i},q:()=>'<p class="exq">'+q+'</p>',
    pasos:()=>[{t:'p',que:'Elegimos el sistema de referencia: '+(i?ES[1]:ES[2])+'.',L:'Referencia: '+(i?ES[1]:ES[2])},
      {t:'p',que:why,L:why},{t:'p',que:'Resultado: '+opts[sol]+'.',L:opts[sol]}]}};

/* Ida y vuelta en línea recta (a hacia delante, b de vuelta) o vueltas completas a una pista */
const gDespl=(r,kind,qk)=>{const pista=kind===undefined?r()<.4:kind==='pista',dist=qk===undefined?r()<.5:qk==='dist';
  const DES='desplazamiento',DIS='distancia recorrida';
  if(!pista){const a=50*R(r,4,18),b=50*R(r,2,a/50-2);
    const q=('Andas '+Z(a)+' m en línea recta y vuelves '+Z(b)+' m por el mismo camino. ¿Cuál es '+(dist?'la distancia recorrida':'el desplazamiento')+'?')+PIDE.m;
    const sol=dist?a+b:a-b;
    return NUM({id:'despl',ud:'m',u:'m',sol,q,chk:{k:'ida',a,b,dist},
      errs:dist?[E(a-b,'Eso es el desplazamiento (de la salida a la llegada). La distancia recorrida suma todo lo andado: ida + vuelta.'),E(a,'Te falta sumar la vuelta.')]
                :[E(a+b,'Eso es la distancia recorrida. El desplazamiento solo mide de la salida a la llegada: '+Z(a)+' − '+Z(b)+'.'),E(a,'Esa es solo la ida: al volver te acercas otra vez a la salida.')],
      pasos:dist?ST('ida '+Z(a)+' m · '+'vuelta '+Z(b)+' m',ss('s')+' = '+'ida + vuelta',ss('s')+' = '+Z(a)+' m + '+Z(b)+' m',ss('s = '+Z(a+b)),ss(Z(a+b)+' m'),'La distancia recorrida es la longitud de todo el camino.')
                 :ST('ida '+Z(a)+' m · '+'vuelta '+Z(b)+' m',DES+' = '+'ida − vuelta (de la salida a la llegada)',DES+' = '+Z(a)+' m − '+Z(b)+' m',DES+' = '+Z(a-b),Z(a-b)+' m','El desplazamiento solo tiene en cuenta dónde empiezas y dónde acabas.')})}
  const N=R(r,1,3),Lp=pick(r,[200,250,300,400]),Tt=N*Lp;
  const q=('Una corredora da '+N+(N>1?' vueltas completas':' vuelta completa')+' a una pista de '+Z(Lp)+' m y acaba donde salió. ¿Cuál es '+(dist?'la distancia recorrida':'el desplazamiento')+'?')+PIDE.m;
  return NUM({id:'despl',ud:'m',u:'m',sol:dist?Tt:0,q,chk:{k:'pista',N,Lp,dist},
    errs:dist?[E(0,'Ese es el desplazamiento: acaba donde salió. La distancia recorrida es la longitud del camino.'),E(Lp,'Has contado una sola vuelta: son '+N+'.')]
              :[E(Tt,'Esa es la distancia recorrida. Si acaba donde salió, el desplazamiento es 0 m.'),E(Lp,'El desplazamiento va de la salida a la llegada, que coinciden.')],
    pasos:dist?ST(N+' × '+Z(Lp)+' m',ss('s')+' = '+'número de vueltas × longitud de la pista',ss('s')+' = '+N+' × '+Z(Lp)+' m',ss('s = '+Z(Tt)),ss(Z(Tt)+' m'))
               :ST('salida = llegada',DES+' = '+'de la salida a la llegada',DES+' = 0 m',DES+' = 0','0 m','Inicio y final coinciden: no hay desplazamiento, aunque haya recorrido mucho.')})};

/* ================= B2 · Velocidad media y cambio de unidades ================= */
const ESCV=[['Una corredora',[3,4,5,6],[20,30,40,50,60,80,100]],['Un ciclista',[5,6,8,10,12],[20,30,40,50,60,90]],['Un coche',[15,20,25,30],[10,12,20,30,40]]];
const ESCVW=[['Un patinador',[4,5,6,8,10],[10,20,30,40,60]],['Una moto',[10,15,20,25,30],[10,20,30,40,60]],['Un tren',[20,25,30,40],[20,30,50,60]],['Un patinete',[2,3,4,5],[10,20,30,40,60]]];
const gVm=r=>{const e=pick(r,WIDE?ESCV.concat(ESCVW):ESCV),v=pick(r,e[1]),t=pick(r,e[2]),s=v*t;
  const q=e[0]+(' recorre '+Z(s)+' m en '+t+' s. ¿Cuál es su velocidad media?')+PIDE.ms;
  return NUM({id:'vm',ud:'ms',u:'m/s',sol:v,q,chk:{k:'div',a:s,b:t},
    errs:[E(t/s,'Has dividido al revés: velocidad media = distancia / tiempo.'),E(s*t,'Has multiplicado. La velocidad media se obtiene dividiendo: s / t.')],
    pasos:ST(ss('s = '+Z(s)+' m')+' · '+tt('t = '+t+' s'),vv('v<sub>m</sub>')+' = '+fr(ss('s'),tt('t')),vv('v<sub>m</sub>')+' = '+fr(ss(Z(s)+' m'),tt(t+' s')),vv('v<sub>m</sub> = '+Z(v)),vv(Z(v)+' m/s'),'m entre s da m/s.')})};
const KMH=[18,36,54,72,90,108,126,144];
const KMHW=[9,18,27,36,45,54,63,72,81,90,99,108,117,126,135,144,153,162];
const SK=v=>v<=27?['Un ciclista','Una patinadora','Un barco']:v<=54?['Un ciclista','Una moto','Un autobús urbano']:v<=108?['Un coche','Un tren','Una moto','Un autobús']:['Un coche','Un tren'];
const gKmh2ms=(r,V)=>{const v=V||pick(r,WIDE?KMHW:KMH),res=v/18*5;
  const q=(WIDE?pick(r,SK(v)):v<=36?'Un ciclista':'Un coche')+(' va a '+v+' km/h. ¿Cuál es su velocidad en m/s?')+PIDE.ms;
  return NUM({id:'kmh2ms',ud:'ms',u:'m/s',sol:res,q,chk:{k:'kmh2ms',v},
    errs:[E(v*3.6,'Has multiplicado por 3,6, que es de m/s a km/h. De km/h a m/s: × 1.000 m/km y ÷ 3.600 s/h.'),
          E(v*1000,'Has pasado los km a m, pero faltan las horas a segundos: hay que dividir entre 3.600.'),
          E(v/60,'Una hora no son 60 s, son 3.600 s. Y falta pasar los km a m.')],
    pasos:ST(vv(v+' km/h')+' · 1 km = 1.000 m · 1 h = 3.600 s','factores de conversión: '+fr('1.000 m','1 km')+' · '+fr('1 h','3.600 s'),vv(v+' km/h')+' × '+fr('1.000 m','1 km')+' × '+fr('1 h','3.600 s'),fr(Z(v*1000)+' m','3.600 s')+' = '+vv(Z(res)),vv(Z(res)+' m/s'),'Se tachan km con km y h con h: queda m/s.')})};
const MS=[3,4,5,6,8,10,15,20,25,30];
const MSW=[2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,22,24,25,28,30,35,40];
const SM=v=>v<=6?['Una corredora','Una patinadora','Un ciclista']:v<=12?['Un ciclista','Una velocista','Un patinador']:['Un coche','Un tren','Una moto'];
const gMs2kmh=(r,V)=>{const v=V||pick(r,WIDE?MSW:MS),res=v*36/10;
  const q=(WIDE?pick(r,SM(v)):v<=6?'Una corredora':v<=10?'Un ciclista':'Un coche')+(' va a '+v+' m/s. ¿Cuál es su velocidad en km/h?')+PIDE.kmh;
  return NUM({id:'ms2kmh',ud:'kmh',u:'km/h',sol:res,q,chk:{k:'ms2kmh',v},
    errs:[E(v/3.6,'Has dividido entre 3,6, que es de km/h a m/s. De m/s a km/h: × 3.600 s/h y ÷ 1.000 m/km.'),
          E(v*60,'Una hora tiene 3.600 s, no 60. Y falta pasar los m a km.'),E(v*3600,'Falta pasar los metros a kilómetros: ÷ 1.000.')],
    pasos:ST(vv(v+' m/s')+' · 1 km = 1.000 m · 1 h = 3.600 s','factores de conversión: '+fr('1 km','1.000 m')+' · '+fr('3.600 s','1 h'),vv(v+' m/s')+' × '+fr('1 km','1.000 m')+' × '+fr('3.600 s','1 h'),fr(Z(v*3600)+' km','1.000 h')+' = '+vv(Z(res)),vv(Z(res)+' km/h'),'Se tachan m con m y s con s: queda km/h.')})};
/* Velocidad media de un recorrido en dos tramos (distancia total / tiempo total), todo en m y s */
const gTramos=r=>{let v1,v2,t1,t2,s1,s2,vm,n=0;
  do{v1=R(r,2,12);v2=R(r,2,12);t1=10*R(r,2,12);t2=10*R(r,2,12);s1=v1*t1;s2=v2*t2;vm=(s1+s2)/(t1+t2)}
  while((v1===v2||t1===t2||!ex1(vm)||Math.abs(vm-(v1+v2)/2)<1e-9)&&++n<400);
  const q=('Un ciclista recorre '+Z(s1)+' m en '+t1+' s y después '+Z(s2)+' m en '+t2+' s. ¿Cuál es su velocidad media en todo el recorrido?')+PIDE.ms;
  return NUM({id:'tramos',ud:'ms',u:'m/s',sol:vm,q,chk:{k:'tramos',s1,t1,s2,t2},
    errs:[E((v1+v2)/2,'Esa es la media de las velocidades de los tramos. Con tiempos distintos no vale: distancia total / tiempo total.'),
          E(t1/s1+t2/s2,'Has dividido al revés en cada tramo. Velocidad media = distancia total / tiempo total.'),E(s1/t1,'Esa es solo la velocidad del primer tramo.')],
    pasos:ST(ss('s = '+Z(s1)+' m + '+Z(s2)+' m = '+Z(s1+s2)+' m')+' · '+tt('t = '+t1+' s + '+t2+' s = '+(t1+t2)+' s'),vv('v<sub>m</sub>')+' = '+fr(ss('distancia total'),tt('tiempo total')),vv('v<sub>m</sub>')+' = '+fr(ss(Z(s1+s2)+' m'),tt((t1+t2)+' s')),vv('v<sub>m</sub> = '+Z(vm)),vv(Z(vm)+' m/s'),'No se hace la media de las velocidades: se suman distancias y tiempos.')})};

/* ================= B3 · MRU: ecuación y gráficas ================= */
const ESCM=[['Un tren',[20,25,30,40]],['Una moto',[10,15,20,25]],['Un ciclista',[5,6,8,10]],['Un coche',[10,15,20,25,30]]];
const gMruS=r=>{const e=pick(r,ESCM),v=pick(r,e[1]),t=pick(r,[5,8,10,12,15,20,30,40,60]),s=v*t;
  const q=e[0]+(' va en MRU a '+v+' m/s durante '+t+' s. ¿Qué distancia recorre?')+PIDE.m;
  return NUM({id:'mru_s',ud:'m',u:'m',sol:s,q,chk:{k:'mul',a:v,b:t},
    errs:[E(v/t,'A '+v+' m/s recorre '+v+' m en cada segundo: en '+t+' s, '+t+' veces más. Se multiplica.'),E(v+t,'No se suman m/s y s: son magnitudes distintas. Se multiplica.')],
    pasos:ST(vv('v = '+v+' m/s')+' · '+tt('t = '+t+' s'),ss('s')+' = '+vv('v')+' × '+tt('t'),ss('s')+' = '+vv(v+' m/s')+' × '+tt(t+' s'),ss('s = '+Z(s)),ss(Z(s)+' m'),'m/s por s da m.')})};
const gMruT=r=>{const e=pick(r,ESCM),v=pick(r,e[1]),t=pick(r,[10,20,30,40,50,60,80,90,120]),s=v*t;
  const q=e[0]+(' va en MRU a '+v+' m/s. ¿Cuánto tiempo tarda en recorrer '+Z(s)+' m?')+PIDE.s;
  return NUM({id:'mru_t',ud:'s',u:'s',sol:t,q,chk:{k:'div',a:s,b:v},
    errs:[E(s*v,'Multiplicar distancia por velocidad no da un tiempo. t = s / v.'),E(v/s,'Has dividido al revés: t = s / v.')],
    pasos:ST(vv('v = '+v+' m/s')+' · '+ss('s = '+Z(s)+' m'),tt('t')+' = '+fr(ss('s'),vv('v')),tt('t')+' = '+fr(ss(Z(s)+' m'),vv(v+' m/s')),tt('t = '+Z(t)),tt(Z(t)+' s'),'m entre m/s da s.')})};
/* Gráfica de una recta (16/12/2026) para «Gráfica s-t: velocidad» y «Gráfica v-t: aceleración»: estilo de GSVG, solo <line>, <circle> y <text>.
   m:'st' recta desde el origen que pasa por (t, y1) y sigue; m:'vt' segmento de (0, y0) a (t, y1). Punto marcado con guías discontinuas hasta los ejes. */
const RSVG=(m,t,y0,y1)=>{const ox=46,oy=138,pw=176,ph=108,ym=Math.max(y0,y1)||1,X=x=>ox+x/t*.8*pw,Y=v=>oy-v/ym*.8*ph,
  L=(a,b,c,e,s)=>'<line x1="'+a.toFixed(1)+'" y1="'+b.toFixed(1)+'" x2="'+c.toFixed(1)+'" y2="'+e.toFixed(1)+'" '+s+'/>',T=(x,y,s,a)=>'<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'"'+(a?' '+a:'')+'>'+s+'</text>',
  GR='stroke="currentColor" stroke-opacity=".22" stroke-width="1"',AX='stroke="currentColor" stroke-width="2"',LN='stroke="currentColor" stroke-width="3.5" stroke-linecap="round"',DS='stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"';
  let h='<svg class="rsvg" viewBox="0 0 240 170" role="img" aria-label="Gráfica '+(m==='st'?'s-t':'v-t')+'" style="width:100%;max-width:300px;height:auto;display:block;margin:.4em 0" font-family="system-ui,sans-serif" font-size="14" fill="currentColor">';
  for(let c=1;c<=5;c++)h+=L(ox+c*pw/5,oy,ox+c*pw/5,oy-ph,GR);
  for(let k=1;k<=5;k++)h+=L(ox,oy-k*ph/5,ox+pw,oy-k*ph/5,GR);
  h+=L(ox,oy,ox+pw+12,oy,AX)+L(ox,oy,ox,oy-ph-12,AX)+T(4,14,m==='st'?'s (m)':'v (m/s)','font-weight="700"')+T(236,164,'t (s)','text-anchor="end" font-weight="700"')+(([m==='vt'?y0:0,y1].some(v=>v>0&&oy-Y(v)<20))?T(ox-4,oy+17,'0','text-anchor="end"'):T(ox-6,oy+5,'0','text-anchor="end"'));
  const px=X(t),py=Y(y1);
  h+=m==='st'?L(X(0),Y(0),X(1.25*t),Y(1.25*y1),LN):L(X(0),Y(y0),px,py,LN);
  if(y1>0)h+=L(px,py,ox,py,DS);
  h+=L(px,py,px,oy,DS)+'<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="4.5"/>'+T(px,oy+17,t,'text-anchor="middle"');
  if(m==='vt'&&y0>0)h+=T(ox-6,Y(y0)+5,y0,'text-anchor="end"');
  if(y1>0)h+=((m==='vt'&&y0>0&&Math.abs(Y(y1)-Y(y0))<15)||oy-py<12)?T(px+8,py-8,y1):T(ox-6,py+5,y1,'text-anchor="end"');
  return h+'</svg>'};
const gPendSt=r=>{const v=pick(r,WIDE?[2,3,4,5,6,8,10,12,15,18,20,24,25]:[2,3,4,5,6,8,10,12,15]),t=pick(r,WIDE?[2,3,4,5,6,8,10,12]:[2,3,4,5,8,10]),s=v*t;
  const SJ=WIDE?pick(r,['un ciclista','un patinete','un tren','una moto','un robot','una corredora']):'',pl=WIDE?r()<.5:false;
  const q=(WIDE?(pl?'La gráfica s-t muestra el MRU de '+SJ+'.'+RSVG('st',t,0,s)+'Lee en la gráfica el punto marcado. ¿Qué velocidad lleva?':SJ.charAt(0).toUpperCase()+SJ.slice(1)+' va en MRU. Esta es su gráfica s-t:'+RSVG('st',t,0,s)+'¿Cuál es su velocidad?'):'Esta es la gráfica s-t de un MRU.'+RSVG('st',t,0,s)+'¿Qué velocidad lleva?')+PIDE.ms;
  return NUM({id:'pend_st',ud:'ms',u:'m/s',sol:v,q,chk:{k:'div',a:s,b:t},
    errs:[E(s,'Esa es la distancia (eje vertical), no la velocidad. La velocidad es la pendiente: s / t.'),E(t/s,'Has dividido al revés. La pendiente de la s-t es s / t.')],
    pasos:ST('En la gráfica: '+tt('t = '+t+' s')+' · '+ss('s = '+Z(s)+' m'),vv('v')+' = '+fr(ss('s'),tt('t'))+' (pendiente de la s-t)',vv('v')+' = '+fr(ss(Z(s)+' m'),tt(t+' s')),vv('v = '+Z(v)),vv(Z(v)+' m/s'))})};
/* Gráficas: ¿qué movimiento muestran? (s-t y v-t, MRU y MRUA) */
const GCAT=['está parado','MRU','MRUA: acelera','MRUA: frena'];
/* Dibujo simplificado de cada gráfica (16/12/2026): mismo estilo que las del examen V2 (cuadrícula, ejes negros, s (m)/v (m/s) arriba, t (s) abajo a la derecha).
   Solo <line> y <text> (nada que empiece por «p»). Rejilla 10×5: columna c → x = 36+15c, fila r → y = 118−18r. g = {m:'st'|'vt', p:[[c,r],…] tramos, y:[fila,'valor'] opcional, k: clave de dibujo repetido} */
const GX=c=>36+15*c,GY=r=>118-18*r,GPAR=[0,1,2,3,4,5,6,7,8,9,10].map(c=>[c,+(0.045*c*c).toFixed(3)]);
const GSVG=(g,lt)=>{const L=(a,b,c,d,s)=>'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" '+s+'/>',T=(x,y,t,s)=>'<text x="'+x+'" y="'+y+'"'+(s?' '+s:'')+'>'+t+'</text>',
  GR='stroke="currentColor" stroke-opacity=".22" stroke-width="1"',AX='stroke="currentColor" stroke-width="2"',LN='stroke="currentColor" stroke-width="3.5" stroke-linecap="round"';
  let h='<svg class="gsvg" viewBox="0 0 210 150" width="210" height="150" aria-hidden="true" focusable="false" font-family="system-ui,sans-serif" font-size="14" fill="currentColor">';
  for(let c=1;c<=10;c++)h+=L(GX(c),GY(0),GX(c),GY(5),GR);
  for(let r=1;r<=5;r++)h+=L(GX(0),GY(r),GX(10),GY(r),GR);
  h+=L(GX(0),GY(0),200,GY(0),AX)+L(GX(0),GY(0),GX(0),24,AX);
  h+=T(6,16,g.m==='st'?'s (m)':'v (m/s)','font-weight="700"')+T(204,140,'t (s)','text-anchor="end" font-weight="700"')+T(30,134,'0','text-anchor="end"');
  if(g.y)h+=T(30,GY(g.y[0])+5,g.y[1],'text-anchor="end"');
  if(lt)h+=T(204,16,lt+')','text-anchor="end" font-weight="700"');
  for(let i=1;i<g.p.length;i++)h+=L(GX(g.p[i-1][0]),GY(g.p[i-1][1]),GX(g.p[i][0]),GY(g.p[i][1]),LN);
  return h+'</svg>'};
const GPOOL=[
 ['s-t: recta horizontal',0,'la distancia recorrida no cambia: está parado',1,{m:'st',p:[[0,3],[10,3]]}],
 ['v-t: recta horizontal sobre el eje (v = 0)',0,'la velocidad es siempre 0',1,{m:'vt',p:[[0,0],[10,0]],k:'vt0'}],
 ['s-t: recta inclinada que sale del origen',1,'recorre la misma distancia en cada segundo',1,{m:'st',p:[[0,0],[10,4]]}],
 ['v-t: recta horizontal por encima del eje',1,'la velocidad no cambia y no es 0: se mueve con MRU',1,{m:'vt',p:[[0,3],[10,3]]}],
 ['v-t: recta inclinada que sube',2,'la velocidad aumenta lo mismo cada segundo',2,{m:'vt',p:[[0,1.5],[10,4.5]]}],
 ['s-t: curva cada vez más inclinada',2,'cada segundo recorre más distancia: acelera',2,{m:'st',p:GPAR}],
 ['v-t: recta inclinada que baja',3,'la velocidad disminuye lo mismo cada segundo',2,{m:'vt',p:[[0,4],[10,1]]}]];
const GPOOLX=[
 ['v-t: recta inclinada que sale del origen',2,'la velocidad aumenta lo mismo cada segundo desde 0: acelera',2,{m:'vt',p:[[0,0],[10,4]]}],
 ['v-t: recta inclinada que baja hasta tocar el eje horizontal',3,'la velocidad disminuye hasta 0: frena hasta pararse',2,{m:'vt',p:[[0,4],[8,0]]}],
 ['v-t: recta horizontal en 20 m/s',1,'la velocidad es constante y distinta de 0: MRU',1,{m:'vt',p:[[0,4],[10,4]],y:[4,'20']}],
 ['s-t: recta horizontal a 50 m del origen',0,'la posición no cambia: está parado',1,{m:'st',p:[[0,3],[10,3]],y:[3,'50']}],
 ['s-t: recta inclinada que no sale del origen',1,'recorre la misma distancia en cada segundo: MRU',1,{m:'st',p:[[0,2],[10,5]]}],
 ['v-t: recta inclinada que sube desde 10 m/s',2,'la velocidad aumenta lo mismo cada segundo: acelera',2,{m:'vt',p:[[0,1],[10,4]],y:[1,'10']}],
 ['v-t: recta horizontal pegada al eje de tiempos',0,'la velocidad vale 0 todo el rato: está parado',1,{m:'vt',p:[[0,0],[10,0]],k:'vt0'}],
 ['s-t: recta muy inclinada que sale del origen',1,'recorre mucha distancia en cada segundo, siempre la misma: MRU rápido',1,{m:'st',p:[[0,0],[4,5]]}]];
const gGraf=r=>{let sel,k=0;const PL=WIDE?GPOOL.concat(GPOOLX):GPOOL;
  do{sel=sh(r,PL).slice(0,4);k++}while(!(sel.some(x=>x===GPOOL[0]||x===GPOOL[3])&&new Set(sel.map(x=>x[1])).size>=3&&new Set(sel.map(x=>x[4].k||x[0])).size===4)&&k<60);
  return{kind:'multi',tipo:'graficas',rows:sel.map((x,i)=>({txt:x[0],svg:GSVG(x[4],'abcd'[i]),ops:GCAT,sol:x[1],why:x[2],blq:x[3]===1?3:4})),labs:sel.map((x,i)=>'gráfica '+'abcd'[i]),chk:{k:'graf',ids:sel.map(x=>GPOOL.indexOf(x))},
    q:()=>'<p class="exq">'+'¿Qué movimiento muestra cada gráfica? Antes de leerla, mira los ejes.'+'</p>',
    pasos:()=>sel.map((x,i)=>({t:'p',que:'abcd'[i]+') '+x[0]+' → '+GCAT[x[1]],por:'Porque '+x[2]+'.',L:'abcd'[i]+') '+x[0]+' → '+GCAT[x[1]]}))}};

/* ================= B4 · Aceleración ================= */
const FA=aa('a')+' = '+fr(vv('v')+' − '+vv('v₀'),tt('t'));
const SUSA=(v,v0,t)=>aa('a')+' = '+fr(vv(Z(v)+' m/s')+' − '+vv(Z(v0)+' m/s'),tt(t+' s'));
const V51=[['Un coche',[0,0,5,10],[1.5,2,2.5,3,4,5],[2,3,4,5,6,8],40],['Una moto',[0,0,4,6],[2,2.5,3,4],[3,4,5],40],['Un ciclista',[0,0,2],[0.5,1,1.5,2],[2,3,4,5],12]];
const gAcel=(r,z,nz)=>{let e,v0,a,t,v,n=0;do{e=pick(r,V51);v0=z?0:nz?pick(r,e[1].filter(x=>x>0)):pick(r,e[1]);a=pick(r,e[2]);t=pick(r,e[3]);v=v0+a*t}while((!Number.isInteger(v)||v>e[4])&&++n<300);
  const q=e[0]+(v0===0?(' arranca y alcanza '+v+' m/s en '+t+' s.'):(' pasa de '+v0+' m/s a '+v+' m/s en '+t+' s.'))+' ¿Qué aceleración tiene?'+PIDE.ms2;
  const er=[E((v-v0)*t,'Has multiplicado por t. La aceleración se obtiene dividiendo: (v − v₀) / t.'),E(-a,'Has restado al revés (v₀ − v). Si gana velocidad, la aceleración es positiva.')];
  if(v0>0)er.push(E(v/t,'Has olvidado v₀: hay que restar v − v₀ antes de dividir.'),E((v+v0)/t,'No se suman las velocidades: la aceleración usa su diferencia, v − v₀.'));
  return NUM({id:'acel',ud:'ms2',u:'m/s²',sol:a,q,chk:{k:'acel',v0,v,t},errs:er,
    pasos:ST(vv('v₀ = '+v0+' m/s')+' · '+vv('v = '+v+' m/s')+' · '+tt('t = '+t+' s')+(v0===0?' (arranca: v₀ = 0)':''),FA,SUSA(v,v0,t),aa('a = '+Z(a)),aa(Z(a)+' m/s²'),'Primero la resta de arriba; después se divide.')})};
const F51=[['Un coche',[1.5,2,2.5,3,4,5],[2,3,4,5,6],[0,0,5,8],40],['Una moto',[2,2.5,3,4],[3,4,5],[0,0,4],40],['Un ciclista',[0.5,1,1.5,2],[2,3,4,5],[0,0,2],12]];
const gFrena=r=>{let e,v0,a,t,v,n=0;do{e=pick(r,F51);a=pick(r,e[1]);t=pick(r,e[2]);v=pick(r,e[3]);v0=v+a*t}while((!Number.isInteger(v0)||v0>e[4]||v0<4)&&++n<300);
  const q=e[0]+(' va a '+v0+' m/s y frena '+(v===0?'hasta parar':'hasta '+v+' m/s')+' en '+t+' s. ¿Qué aceleración tiene?')+PIDE.ms2;
  return NUM({id:'frena',ud:'ms2',u:'m/s²',sol:-a,q,chk:{k:'acel',v0,v,t},
    errs:[E(a,'Si frena, pierde velocidad y la aceleración es negativa. Revisa el signo.'),E(v/t,'Has olvidado v₀: hay que restar v − v₀.'),E((v+v0)/t,'No se suman las velocidades: la aceleración usa su diferencia, v − v₀.'),E((v-v0)*t,'Has multiplicado por t: hay que dividir.')],
    pasos:ST(vv('v₀ = '+v0+' m/s')+' · '+vv('v = '+v+' m/s')+(v===0?' (se para)':'')+' · '+tt('t = '+t+' s'),FA,SUSA(v,v0,t),aa('a = '+Z(-a)),aa(Z(-a)+' m/s²'),'v es menor que v₀: la resta sale negativa porque frena.')})};
/* km/h y segundos: primero la velocidad a m/s (múltiplos de 18 km/h = 5 m/s, resultados exactos) */
const CHk=V=>V===0?vv('0 m/s'):vv(V+' km/h')+' × '+fr('1.000 m','1 km')+' × '+fr('1 h','3.600 s')+' = '+vv(Z(V/18*5)+' m/s');
const gAcelKmh=(r,modo)=>{let i,j,t,a,n=0;const fren=modo===undefined?r()<.4:modo==='frena';
  do{i=R(r,0,7);j=fren?0:R(r,1,8);t=pick(r,[2,4,5,10]);a=5*(j-i)/t}while((i===j||!ex1(a)||(fren&&i<2)||(!fren&&j<=i))&&++n<400);
  const V0=18*i,V=18*j,v0=5*i,v=5*j;
  const q=(fren?('Un coche circula a '+V0+' km/h y frena hasta parar en '+t+' s.')
               :('Un coche '+(V0===0?'arranca y alcanza '+V+' km/h':'pasa de '+V0+' km/h a '+V+' km/h')+' en '+t+' s.'))+' ¿Qué aceleración tiene, en m/s²?'+PIDE.ms2;
  const er=[E((V-V0)/t,'Has dividido km/h entre s sin pasar a m/s. Convierte antes la velocidad a m/s.'),
            E(3.6*(V-V0)/t,'Has multiplicado por 3,6, que es de m/s a km/h. De km/h a m/s se divide entre 3,6.'),E(-a,'Revisa el signo: si gana velocidad es positiva y si pierde, negativa.')];
  return NUM({id:'acel_kmh',ud:'ms2',u:'m/s²',sol:a,q,chk:{k:'acelkmh',V0,V,t},errs:er,
    pasos:ST(vv('v₀')+' = '+CHk(V0)+' · '+vv('v')+' = '+CHk(V)+' · '+tt('t = '+t+' s'),FA,SUSA(v,v0,t),aa('a = '+Z(a)),aa(Z(a)+' m/s²'),'Con km/h y segundos, primero se pasa la velocidad a m/s.')})};
const gPendVt=r=>{let v0,a,t,v,n=0;do{const dec=r()<.3;a=pick(r,[1,2,2.5,3,4,5])*(dec?-1:1);t=pick(r,[2,4,5,6,8]);v0=dec?pick(r,[20,25,30,35,40]):pick(r,[0,0,2,4,6]);v=v0+a*t}while((!Number.isInteger(v)||v<0||v>60)&&++n<300);
  const q=('La gráfica v-t muestra cómo cambia la velocidad de '+['un coche','una moto','un ciclista','un tren'][(v0+t)%4]+'.'+RSVG('vt',t,v0,v)+'¿Qué aceleración tiene?')+PIDE.ms2;
  const er=[E(v,'Has leído la velocidad final como aceleración. La aceleración es la pendiente: (v − v₀) / t.'),E(t/(v-v0),'Has dividido al revés. La pendiente es (v − v₀) / t.'),E(-a,'Revisa el signo: si la recta sube, la aceleración es positiva; si baja, negativa.')];
  if(v0>0)er.push(E(v/t,'Has olvidado v₀: hay que restar v − v₀.'));
  return NUM({id:'pend_vt',ud:'ms2',u:'m/s²',sol:a,q,chk:{k:'acel',v0,v,t},errs:er,
    pasos:ST('En la gráfica: '+vv('v₀ = '+v0+' m/s')+' · '+vv('v = '+v+' m/s')+' · '+tt('t = '+t+' s'),FA+' (pendiente de la v-t)',SUSA(v,v0,t),aa('a = '+Z(a)),aa(Z(a)+' m/s²'))})};

/* ================= Teoría V/F (mezcla de todo el tema): [afirmación, verdadera, razón, bloque] ================= */
const TEO=[
 ['Un mismo objeto puede estar en reposo respecto a un sistema de referencia y en movimiento respecto a otro.',true,'El movimiento es relativo: depende del sistema de referencia.',1],
 ['Si vuelves al punto de partida, la distancia recorrida es 0.',false,'Lo que vale 0 es el desplazamiento. La distancia recorrida es la longitud de todo el camino.',1],
 ['La trayectoria es la línea que dibuja el móvil al moverse.',true,'Es el camino que sigue el móvil.',1],
 ['La distancia recorrida nunca es menor que el desplazamiento.',true,'Como mucho son iguales: cuando el móvil va en línea recta y sin volver atrás.',1],
 ['El velocímetro de un coche marca la velocidad media del viaje.',false,'Marca la velocidad instantánea, la de cada momento.',2],
 ['La velocidad media es la distancia total dividida entre el tiempo total.',true,'vm = s / t, con s y t de todo el recorrido.',2],
 ['La velocidad media de un viaje es siempre la media de las velocidades de cada tramo.',false,'Solo si los tramos duran lo mismo. En general: distancia total / tiempo total.',2],
 ['La unidad de velocidad en el Sistema Internacional es el km/h.',false,'Es el m/s.',2],
 ['Para pasar de km/h a m/s se divide entre 3,6.',true,'× 1.000 m/km y ÷ 3.600 s/h equivale a ÷ 3,6.',2],
 ['En un MRU el móvil recorre distancias iguales en tiempos iguales.',true,'Su velocidad es constante.',3],
 ['En un MRU la velocidad media y la instantánea coinciden.',true,'La velocidad no cambia, así que en cada momento es la misma que la media.',3],
 ['La gráfica s-t de un MRU es una recta horizontal.',false,'Es una recta inclinada. Horizontal en la s-t significa que está parado.',3],
 ['En una gráfica s-t, cuanto más inclinada es la recta, más rápido va el móvil.',true,'La pendiente de la s-t es la velocidad.',3],
 ['Si la gráfica s-t sube, el móvil está subiendo una cuesta.',false,'La gráfica no es el dibujo del camino: sube la distancia recorrida, no la altura.',3],
 ['La aceleración mide lo rápido que cambia la velocidad.',true,'a = (v − v₀) / t: el cambio de velocidad en cada segundo.',4],
 ['Si la aceleración es 0, el móvil está parado.',false,'Con a = 0 la velocidad no cambia: puede ir a 120 km/h constantes (MRU).',4],
 ['Un coche que va muy rápido tiene siempre mucha aceleración.',false,'Velocidad y aceleración son distintas: si va rápido pero constante, a = 0.',4],
 ['La unidad de aceleración en el Sistema Internacional es el m/s².',true,'Metros por segundo, cada segundo.',4],
 ['Cuando un coche frena, su aceleración es negativa.',true,'Pierde velocidad: v − v₀ sale negativo.',4],
 ['En un MRUA la gráfica v-t es una recta horizontal.',false,'Es una recta inclinada; la horizontal en la v-t es un MRU.',4],
 ['En un MRUA la gráfica s-t es una curva.',true,'Cada segundo recorre una distancia distinta: la s-t es una curva (parábola).',4],
 ['La pendiente de la gráfica v-t es la aceleración.',true,'Pendiente = (v − v₀) / t = a.',4]];
const VF=['Verdadero','Falso'];
const gTeoria=r=>{const V=sh(r,TEO.filter(x=>x[1])),F=sh(r,TEO.filter(x=>!x[1])),sel=sh(r,V.slice(0,2).concat(F.slice(0,2)));
  return{kind:'multi',tipo:'teoria',rows:sel.map(x=>({txt:x[0],ops:VF,sol:x[1]?0:1,why:x[2],blq:x[3]})),labs:sel.map((x,i)=>'abcd'[i]+')'),chk:{k:'teo',n:sel.length},
    q:()=>'<p class="exq">'+'¿Verdadero o falso? Piensa por qué antes de elegir.'+'</p>',
    pasos:()=>sel.map(x=>({t:'p',que:x[0]+' → '+(x[1]?VF[0]:VF[1]),por:x[2],L:x[0]+' → '+(x[1]?VF[0]:VF[1])}))}};

/* ================= AMPLIACIÓN 08/12/2026: figuras SVG y cuatro tipos nuevos =================
   plano (coordenadas y desplazamiento en cuadrícula) · tabla_st (tabla y gráfica s-t) · tramos_vt (dos tramos dados en v y t) · vt_tramos (v-t por tramos).
   Solo español (el ucraniano se retiró). Las figuras son SVG en línea; la respuesta numérica se comprueba con el motor. */
const RA=s=>/^el /.test(s)?'al '+s.slice(3):'a '+s;
const G0='#334155',GL='#cbd5e1';
const SV=(w,h,b,alt)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+alt+'" style="width:100%;max-width:'+w+'px;height:auto;display:block;margin:.4em 0;background:#fff;border:1px solid '+GL+';border-radius:6px">'+b+'</svg>';
const TX=(x,y,t,o)=>{o=o||{};return'<text x="'+x+'" y="'+y+'" font-size="'+(o.s||11)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||G0)+'"'+(o.b?' font-weight="700"':'')+'>'+t+'</text>'};
const LN=(x1,y1,x2,y2,c,w,d)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="4 3"':'')+'/>';
/* Segmentos <line> en lugar de <polyline>: el simulacro quita las etiquetas que empiezan por «<p» (sq del motor) */
const PL=(P,c,w)=>P.slice(1).map((p,i)=>'<line x1="'+P[i][0]+'" y1="'+P[i][1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>').join('');
const DOT=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+c+'"/>';
const QP=h=>'<p class="exq">'+h+'</p>';
const E1=(v,m)=>({v,m});
const PLG=(P)=>{const W=10,H=7,c=26,m=26,w=m+W*c+14,h=12+H*c+24,X=x=>m+x*c,Y=y=>12+(H-y)*c;let b='';
  for(let i=0;i<=W;i++){b+=LN(X(i),Y(0),X(i),Y(H),GL,1);if(i)b+=TX(X(i),Y(0)+14,i,{s:10})}
  for(let j=0;j<=H;j++){b+=LN(X(0),Y(j),X(W),Y(j),GL,1);if(j)b+=TX(m-7,Y(j)+3.5,j,{s:10,a:'end'})}
  b+=LN(X(0),Y(0),X(W),Y(0),G0,1.6)+LN(X(0),Y(0),X(0),Y(H),G0,1.6)+TX(X(0)-9,Y(0)+14,'O',{b:1});
  const Q=P.map(p=>[X(p[0]),Y(p[1])]),A=Q[0],B=Q[Q.length-1];
  b+=PL(Q,CP,2.5)+DOT(A[0],A[1],CP)+DOT(B[0],B[1],CP)+TX(A[0]-10,A[1]+5,'A',{b:1,c:CP,s:13})+TX(B[0]+11,B[1]+5,'B',{b:1,c:CP,s:13});
  return SV(w,h,b,'Cuadrícula con el origen O y la trayectoria de A a B')};

/* ---- Posición en el plano: coordenadas de B, distancia recorrida o desplazamiento (cada cuadro = 1 m) ---- */
const plDat=(r,eq)=>{const x0=R(r,1,3),y0=R(r,1,2),w=R(r,3,7),u=R(r,2,4),U=eq||r()<.6;let d=u;
  if(U&&!eq){let n=0;do{d=R(r,1,u+y0-1)}while(d===u&&r()<.7&&++n<20)}
  return{x0,y0,w,u,d,U}};
const gPlano=(r,ask,pdat)=>{const a=ask||pick(r,["xB","yB","dist","despl"]),{x0,y0,w,u,d,U}=pdat||plDat(r,a==='despl');
  const P=U?[[x0,y0],[x0,y0+u],[x0+w,y0+u],[x0+w,y0+u-d]]:[[x0,y0],[x0+w,y0],[x0+w,y0+u]],B=P[P.length-1],dist=U?u+w+d:w+u;
  const head='Cada cuadro mide 1 m y O es el origen. '+(U?'Un robot sale del punto A, sube '+u+' m, avanza '+w+' m hacia la derecha y baja '+d+' m hasta el punto B.'
    :'Un robot sale del punto A, avanza '+w+' m hacia la derecha y sube '+u+' m hasta el punto B.'),fig=PLG(P);
  const mov=U?'sube '+u+' · derecha '+w+' · baja '+d:'derecha '+w+' · sube '+u;
  const Q={xB:'¿Cuál es la coordenada x del punto B? Escribe solo el número.',yB:'¿Cuál es la coordenada y del punto B? Escribe solo el número.',
    dist:'¿Qué distancia ha recorrido el robot?'+PIDE.m,despl:'¿Cuánto mide el desplazamiento del robot (de A a B)?'+PIDE.m}[a];
  const dat=pp('A = ('+x0+', '+y0+')')+' · '+mov;
  let sol,errs,pasos,ud=null,u_='';
  if(a==='xB'){sol=B[0];errs=[E1(B[1],'Has dado la coordenada y. Se escribe (x, y): la x es la columna, contando desde el origen hacia la derecha.'),E1(w,'Esa es solo la distancia hacia la derecha; falta sumar la x de A ('+x0+').')];
    pasos=ST(dat,'x de B = x de A + metros hacia la derecha','x = '+x0+' + '+w,'x = '+B[0],'x de B = '+B[0],'Solo avanzar a derecha o izquierda cambia la x; subir o bajar cambia la y.')}
  else if(a==='yB'){sol=B[1];errs=[E1(B[0],'Has dado la coordenada x. La y es la fila, contando desde el origen hacia arriba.'),E1(U?u-d:u,'Falta sumar la y de A ('+y0+').')];
    pasos=ST(dat,'y de B = y de A '+(U?'+ lo que sube − lo que baja':'+ lo que sube'),'y = '+y0+' + '+u+(U?' − '+d:''),'y = '+B[1],'y de B = '+B[1],'Solo subir o bajar cambia la y.')}
  else if(a==='dist'){sol=dist;ud='m';u_='m';errs=[E1(w,U&&d===u?'Eso es el desplazamiento (de A a B). La distancia recorrida suma todos los tramos del camino.':'Solo has contado el tramo horizontal: la distancia recorrida suma todos los tramos.'),E1(Math.abs(B[0]-P[0][0])+Math.abs(B[1]-P[0][1]),'Has contado de A a B en línea directa; la distancia recorrida es la longitud de todo el camino.')];
    pasos=ST(dat,ss('s')+' = '+'suma de todos los tramos',ss('s')+' = '+(U?u+' m + '+w+' m + '+d+' m':w+' m + '+u+' m'),ss('s = '+dist),ss(dist+' m'),'La distancia recorrida es la longitud de todo el camino, tramo a tramo.')}
  else{sol=w;ud='m';u_='m';errs=[E1(dist,'Esa es la distancia recorrida: suma todos los tramos. El desplazamiento solo va de A a B.'),E1(u,'Esa es lo que sube; A y B están a la misma altura, así que el desplazamiento es horizontal.')];
    pasos=ST(dat+' (A y B quedan a la misma altura)','desplazamiento = de A a B, en línea recta','A está en x = '+x0+' · B en x = '+B[0],'desplazamiento = '+B[0]+' − '+x0,w+' m','Subir y volver a bajar lo mismo no cambia la altura: solo cuenta lo que avanzas hacia la derecha.')}
  const ex=NUM({id:'plano',ud,u:u_,sol,q:head+' '+Q,chk:{k:'plano',a,x0,y0,w,u,d,U},errs,pasos});
  ex.q=()=>QP(head)+fig+QP(Q);ex.head=head;ex.fig=fig;ex.qq=Q;return ex};

/* ---- Tabla y gráfica s-t de un MRU (completar la tabla; calcular la velocidad; la gráfica se dibuja en el cuaderno) ---- */
const stSVG=(ts,ss_)=>{const W=300,H=210,mx=40,my=18,pw=W-mx-16,ph=H-my-34,tM=ts[ts.length-1],sM=ss_[ss_.length-1],X=t=>mx+t/tM*pw,Y=s=>my+ph-s/sM*ph;let b='';
  ts.forEach(t=>{b+=LN(X(t),Y(0),X(t),Y(sM),GL,1)+TX(X(t),Y(0)+14,t,{s:10,c:CT})});
  ss_.forEach(s=>{b+=LN(X(0),Y(s),X(tM),Y(s),GL,1)+TX(mx-5,Y(s)+3.5,s,{s:10,a:'end'})});
  b+=LN(X(0),Y(0),X(tM),Y(0),G0,1.6)+LN(X(0),Y(0),X(0),Y(sM),G0,1.6)+TX(mx+pw/2,H-6,'t (s)',{c:CT,b:1})+TX(mx+4,11,'s (m)',{a:'start',b:1});
  b+=PL(ts.map((t,i)=>[X(t),Y(ss_[i])]),G0,2.4)+ts.map((t,i)=>DOT(X(t),Y(ss_[i]),G0)).join('');
  return SV(W,H,b,'Gráfica s-t: recta que sale del origen y pasa por los puntos de la tabla')};
const TD='style="border:1px solid #94a3b8;padding:.25em .7em;text-align:center"';
const tablaST=(ts,ss_,miss)=>'<table style="border-collapse:collapse;margin:.4em 0"><tr><th '+TD+'>'+tt('t (s)')+'</th>'+ts.map(t=>'<td '+TD+'>'+t+'</td>').join('')+'</tr><tr><th '+TD+'>s (m)</th>'+ss_.map((s,i)=>'<td '+TD+'>'+(miss.indexOf(i)>=0?'<b>?</b>':s)+'</td>').join('')+'</tr></table>';
const tabFig=(r,fac,dif)=>{const D=fac?5:dif?pick(r,[3,4,6]):pick(r,[3,4,5,6]),v=fac?pick(r,[2,4,5]):dif?pick(r,[3,6,8]):pick(r,[2,3,4,5,6,8]),ts=[0,1,2,3,4].map(i=>i*D),ss_=ts.map(t=>v*t);
  const a=R(r,1,4);let b;do{b=R(r,1,4)}while(b===a);const m=[Math.min(a,b),Math.max(a,b)];
  return{D,v,ts,ss:ss_,miss:m,tab:tablaST(ts,ss_,m),svg:stSVG(ts,ss_)}};
const gTabla=(r,ask,fig)=>{const f=fig||tabFig(r),a=ask||pick(r,['falta1','falta2','vel']),{D,v,ts,ss:ss_,miss}=f;
  const kn=[1,2,3,4].find(i=>miss.indexOf(i)<0),head='Un patinete se mueve en MRU. Esta es la tabla de su movimiento: la distancia recorrida desde el origen.';
  const draw='En el cuaderno: marca en la cuadrícula los puntos (t, s) de la tabla ya completa y únelos con una recta que salga del origen.'+stSVG(ts,ss_);
  let Q,sol,ud,u_,errs,pasos;
  if(a==='vel'){Q='Calcula su velocidad.'+PIDE.ms;sol=v;ud='ms';u_='m/s';
    errs=[E1(ss_[kn],'Esa es la distancia de la tabla. La velocidad es s / t.'),E1(ts[kn]/ss_[kn],'Has dividido al revés: v = s / t.'),E1(ss_[kn]-ts[kn],'No se restan: la velocidad es el cociente s / t.')];
    pasos=ST(ss('s = '+ss_[kn]+' m')+' · '+tt('t = '+ts[kn]+' s')+' (una columna que ya está completa)',vv('v')+' = '+fr(ss('s'),tt('t')),vv('v')+' = '+fr(ss(ss_[kn]+' m'),tt(ts[kn]+' s')),vv('v = '+v),vv(v+' m/s'),'Se usa una columna de la tabla que tenga los dos datos.')}
  else{const i=a==='falta1'?miss[0]:miss[1];Q='¿Cuánto vale s cuando t = '+ts[i]+' s?'+PIDE.m;sol=ss_[i];ud='m';u_='m';
    errs=[E1(v,'Esa es la velocidad (m/s). La distancia es s = v · t.'),E1(ss_[kn],'Esa es la distancia de otra columna: busca la de t = '+ts[i]+' s.')];
    pasos=ST(tt('t = '+ts[i]+' s')+' · '+ss('s = '+ss_[kn]+' m')+' cuando '+tt('t = '+ts[kn]+' s'),vv('v')+' = '+fr(ss('s'),tt('t'))+' ; '+ss('s')+' = '+vv('v')+' · '+tt('t'),vv('v')+' = '+fr(ss(ss_[kn]+' m'),tt(ts[kn]+' s'))+' = '+vv(v+' m/s')+' ; '+ss('s')+' = '+vv(v+' m/s')+' · '+tt(ts[i]+' s'),ss('s = '+sol),ss(sol+' m'),'En un MRU la velocidad es la misma en toda la tabla: primero se calcula con la columna completa.')}
  pasos=pasos.concat([{t:'p',que:draw,L:'Gráfica'}]);
  const ex=NUM({id:'tabla_st',ud,u:u_,sol,q:head+' '+Q,chk:{k:'tabla',a,D,v,miss},errs,pasos});
  ex.q=()=>QP(head)+f.tab+QP(Q);ex.head=head;ex.tab=f.tab;ex.qq=Q;ex.fig=f;return ex};

/* ---- Recorrido en dos tramos dados en velocidad y tiempo ---- */
const tr2=(r,fac,dif)=>{let v1,v2,t1,t2,s1,s2,vm,n=0;const M=fac?6:12;
  do{v1=R(r,2,M);v2=R(r,2,M);t1=10*R(r,2,M);t2=10*R(r,2,M);s1=v1*t1;s2=v2*t2;vm=(s1+s2)/(t1+t2)}
  while((v1===v2||t1===t2||!ex1(vm)||Math.abs(vm-(v1+v2)/2)<1e-9||(dif&&(Number.isInteger(vm)||Math.abs(t1-t2)<40||Math.abs(vm-(v1+v2)/2)<1)))&&++n<400);
  return{v1,v2,t1,t2,s1,s2,vm,S:s1+s2,T:t1+t2}};
const gTramos2=(r,ask,d)=>{d=d||tr2(r);const a=ask||pick(r,['dist','vm']),{v1,v2,t1,t2,s1,s2,vm,S,T}=d;
  const head='Un patinador va a '+v1+' m/s durante '+t1+' s y después a '+v2+' m/s durante '+t2+' s.';
  const dat=vv('v₁ = '+v1+' m/s')+' · '+tt('t₁ = '+t1+' s')+' · '+vv('v₂ = '+v2+' m/s')+' · '+tt('t₂ = '+t2+' s');
  let Q,ex;
  if(a==='dist'){Q='¿Qué distancia total recorre?'+PIDE.m;
    ex=NUM({id:'tramos_vt',ud:'m',u:'m',sol:S,q:head+' '+Q,chk:{k:'tr2',a,v1,t1,v2,t2},
      errs:[E1(s1,'Solo has calculado el primer tramo. Falta sumar el segundo.'),E1(s2,'Solo has calculado el segundo tramo. Falta sumar el primero.'),E1(v1*(T),'Has usado la velocidad del primer tramo para todo el tiempo: cada tramo lleva la suya.'),E1((v1+v2)*T/2,'La velocidad media no es la media de las dos velocidades cuando los tiempos son distintos.')],
      pasos:ST(dat,ss('s')+' = '+vv('v₁')+' · '+tt('t₁')+' + '+vv('v₂')+' · '+tt('t₂'),ss('s')+' = '+vv(v1+' m/s')+' · '+tt(t1+' s')+' + '+vv(v2+' m/s')+' · '+tt(t2+' s'),ss('s = '+Z(s1)+' m + '+Z(s2)+' m = '+Z(S)),ss(Z(S)+' m'),'Primero la distancia de cada tramo (s = v · t) y después se suman.')})}
  else{Q='¿Cuál es su velocidad media en todo el recorrido?'+PIDE.ms;
    ex=NUM({id:'tramos_vt',ud:'ms',u:'m/s',sol:vm,q:head+' '+Q,chk:{k:'tr2',a,v1,t1,v2,t2},
      errs:[E1((v1+v2)/2,'Esa es la media de las dos velocidades. Con tiempos distintos no vale: distancia total / tiempo total.'),E1(S,'Esa es la distancia total: falta dividirla entre el tiempo total.'),E1(S/t1,'Has dividido entre un solo tiempo: hay que usar el tiempo total ('+T+' s).')],
      pasos:ST(dat,vv('v')+'ₘ = '+fr(ss('s total'),tt('t total')),vv('v')+'ₘ = '+fr(ss(Z(s1)+' m + '+Z(s2)+' m'),tt(t1+' s + '+t2+' s')),vv('vₘ = '+Z(vm)),vv(Z(vm)+' m/s'),'La distancia de cada tramo sale de s = v · t; luego, total entre total.')})}
  ex.q=()=>QP(head+' '+Q);ex.head=head;ex.qq=Q;ex.dat=d;return ex};

/* ---- Gráfica v-t por tramos: qué hace el móvil en cada tramo y su aceleración (con signo) ---- */
const VTN=['está parado','va con MRU','acelera','frena'];
const VTW=['La velocidad es 0 en todo el tramo: la línea va pegada al eje horizontal.','La velocidad no cambia y no es 0: línea horizontal por encima del eje (MRU).','La velocidad aumenta: la línea sube.','La velocidad disminuye: la línea baja.'];
const vtSVG=(P,TR)=>{const W=330,H=210,mx=42,my=20,pw=W-mx-14,ph=H-my-34,tM=P[P.length-1][0],vM=Math.max.apply(null,P.map(p=>p[1])),sv=vM<=10?1:vM<=20?2:5,vT=Math.ceil(vM/sv)*sv,X=t=>mx+t/tM*pw,Y=v=>my+ph-v/vT*ph;let b='';
  for(let t=0;t<=tM;t++){b+=LN(X(t),Y(0),X(t),Y(vT),GL,1)+TX(X(t),Y(0)+13,t,{s:9,c:CT})}
  for(let v=0;v<=vT;v+=sv){b+=LN(X(0),Y(v),X(tM),Y(v),GL,1)+TX(mx-5,Y(v)+3.5,v,{s:10,a:'end'})}
  TR.forEach((q,i)=>{if(i<TR.length-1)b+=LN(X(q.t1),Y(0),X(q.t1),Y(vT),G0,1,1);b+=TX((X(q.t0)+X(q.t1))/2,my-5,String(i+1),{b:1,s:12})});
  b+=LN(X(0),Y(0),X(tM),Y(0),G0,1.6)+LN(X(0),Y(0),X(0),Y(vT),G0,1.6)+TX(mx+pw/2,H-5,'t (s)',{c:CT,b:1})+TX(mx-30,11,'v (m/s)',{a:'start',c:CV,b:1});
  b+=PL(P.map(p=>[X(p[0]),Y(p[1])]),CV,2.8);
  return SV(W,H,b,'Gráfica v-t de un móvil en cuatro tramos numerados del 1 al 4')};
const vtFig=r=>{for(let n=0;n<800;n++){
  const sh=pick(r,['A','C','G']),a1=pick(r,[1,2,3,4]),d1=pick(r,[2,3,4,5]),v1=a1*d1,dp=pick(r,[2,3,4]),dm=pick(r,[3,4,5,6]),a2=pick(r,[1,2,3,4]),d2=pick(r,[2,3,4,5]),v2=a2*d2,
    dfs=[2,3,4,5,6].filter(x=>v1%x===0&&v1/x!==a1&&v1/x<=6);
  if(!dfs.length||(sh!=='A'&&a1===a2))continue;
  const df=pick(r,dfs);let seq,t=0,v=0;
  if(sh==='A')seq=[[0,dp,0],[2,d1,v1],[1,dm,v1],[3,df,0]];
  else if(sh==='C'){seq=[[1,dm,v1],[3,df,0],[0,dp,0],[2,d2,v2]];v=v1}
  else seq=[[2,d1,v1],[1,dm,v1],[3,df,0],[2,d2,v2]];
  const P=[[0,v]],TR=[];seq.forEach(s=>{const q={k:s[0],t0:t,t1:t+s[1],v0:v,v1:s[2]};t+=s[1];v=s[2];P.push([t,v]);TR.push(q)});
  if(t>20)continue;
  return{P,TR,svg:vtSVG(P,TR)}}};
const gVt=(r,ask,fig,idx)=>{const f=fig||vtFig(r),a=ask||pick(r,['clas','a','af']),head='La gráfica v-t muestra el movimiento de un ciclista en cuatro tramos, numerados del 1 al 4.';
  const TA=f.TR.filter(q=>q.k===2),TF=f.TR.filter(q=>q.k===3);
  if(a==='clas'){const i=idx===undefined?R(r,0,3):idx,q=f.TR[i],sol=q.k,why=VTW[sol],msgs={};
    for(let k=0;k<4;k++)if(k!==sol)msgs[k]='Mira cómo va la línea en el tramo '+(i+1)+': '+why;
    const Q='¿Qué hace el ciclista en el tramo '+(i+1)+'?',opts=VTN.map(x=>x),ex={kind:'opc',tipo:'vt_tramos',sol,opts,msgs,qh:head+' '+Q,why,chk:{k:'vt',a,i,sol},
      q:()=>QP(head)+f.svg+QP(Q),
      pasos:()=>[{t:'p',que:'Miramos el tramo '+(i+1)+': de '+q.t0+' s a '+q.t1+' s, la velocidad va de '+q.v0+' m/s a '+q.v1+' m/s.',L:'Tramo '+(i+1)},{t:'p',que:why,L:why},{t:'p',que:'Resultado: '+VTN[sol]+'.',L:VTN[sol]}]};
    ex.head=head;ex.fig=f;ex.qq=Q;ex.i=i;return ex}
  const q=(a==='a'?(idx===undefined?pick(r,TA):TA.find(z=>f.TR.indexOf(z)===idx)||TA[0]):(idx===undefined?TF[0]:TF.find(z=>f.TR.indexOf(z)===idx)||TF[0])),i=f.TR.indexOf(q),dt=q.t1-q.t0,sol=(q.v1-q.v0)/dt;
  const Q='Calcula la aceleración en el tramo '+(i+1)+'.'+PIDE.ms2;
  const ex=NUM({id:'vt_tramos',ud:'ms2',u:'m/s²',sol,q:head+' '+Q,chk:{k:'vtacel',a,i,v0:q.v0,v:q.v1,t0:q.t0,t1:q.t1},
    errs:[E1(q.v1,'Has leído la velocidad final como aceleración. La aceleración es la pendiente del tramo: (v − v₀) / t.'),E1(q.v1/q.t1,'Has dividido entre el instante final ('+q.t1+' s). El tiempo es lo que dura el tramo: t final − t inicial.'),E1(-sol,a==='af'?'El signo: si frena, la velocidad baja y la aceleración es negativa.':'Revisa el signo: si gana velocidad, la aceleración es positiva.'),E1(q.v1-q.v0,'Falta dividir entre el tiempo que dura el tramo.')],
    pasos:ST(vv('v₀ = '+q.v0+' m/s')+' · '+vv('v = '+q.v1+' m/s')+' · '+tt('t = '+q.t1+' s − '+q.t0+' s = '+dt+' s')+(' (tramo '+(i+1)+')'),FA,aa('a')+' = '+fr(vv(q.v1+' m/s')+' − '+vv(q.v0+' m/s'),tt(dt+' s')),aa('a = '+Z(sol)),aa(Z(sol)+' m/s²'),a==='af'?'Sale negativa porque frena: pierde '+Z(-sol)+' m/s cada segundo.':'El tiempo es lo que dura el tramo: t final − t inicial.')});
  ex.q=()=>QP(head)+f.svg+QP(Q);ex.head=head;ex.fig=f;ex.qq=Q;ex.i=i;return ex};

/* ================= Tipos («Practica por tipo»). cq: número de la copia del cuaderno que lo explica ================= */
[
 ['ref','Reposo o movimiento',gRef,/^1\.1\.1/],
 ['despl','Desplazamiento y distancia recorrida',gDespl,/^1\.1\.1/],
 ['quebrada','Trayectoria con cinco tramos',(r)=>gQuebrada(r),/^1\.1\.1/],
 ['plano','Posición en el plano',(r)=>gPlano(r),/^1\.1\.1/],
 ['vm','Velocidad media',gVm,/^2\.1\.1/],
 ['kmh2ms','De km/h a m/s',gKmh2ms,/^2\.2\.1/],
 ['ms2kmh','De m/s a km/h',gMs2kmh,/^2\.2\.1/],
 ['tramos','Velocidad media de un recorrido',gTramos,/^2\.3\.1/],
 ['tramos_vt','Recorrido en dos tramos (v y t)',(r)=>gTramos2(r),/^2\.3\.1/],
 ['mru_s','MRU: distancia recorrida',gMruS,/^3\.1\.1/],
 ['mru_t','MRU: tiempo',gMruT,/^3\.1\.1/],
 ['pend_st','Gráfica s-t: velocidad',gPendSt,/^3\.2\.1/],
 ['tabla_st','Tabla y gráfica s-t',(r)=>gTabla(r),/^3\.2\.1/],
 ['graficas','¿Qué movimiento muestra la gráfica?',gGraf,/^3\.3\.1/],
 ['acel','Aceleración: gana velocidad',gAcel,/^4\.1\.1/],
 ['frena','Aceleración: frena',gFrena,/^4\.1\.1/],
 ['acel_kmh','Aceleración con km/h',gAcelKmh,/^4\.1\.1/],
 ['pend_vt','Gráfica v-t: aceleración',gPendVt,/^4\.2\.1/],
 ['vt_tramos','Gráfica v-t por tramos',(r)=>gVt(r),/^4\.2\.1/],
 ['teoria','Teoría: verdadero o falso',gTeoria,null]
].forEach(x=>UDH.tipo({id:x[0],nom:x[1],gen:r=>{WIDE=true;try{return x[2](r)}finally{WIDE=false}},cq:x[3],vis:[]}));

/* ---- Trayectoria quebrada de 5 tramos (16/12/2026): misma geometría que el ej. 1 de Tipo examen V2; desplazamiento, distancia o coordenadas de B ---- */
const gQuebrada=(r,ask)=>{const a=ask||pick(r,['despl','dist','dist','xB']),N=pick(r,['Lucía','Irene','Marcos','Nora','Pablo','Hugo','Sara']);
  const x0=R(r,1,2),y0=R(r,3,4),d1=R(r,1,2),y1=y0-d1,u=R(r,Math.max(3,d1+1),Math.min(5,6-y1)),d3=u-d1,h1=R(r,2,4),h2=R(r,2,4),xB=x0+h1+h2,
    P=[[x0,y0],[x0,y1],[x0+h1,y1],[x0+h1,y1+u],[xB,y1+u],[xB,y0]],dist=d1+h1+u+h2+d3,des=h1+h2,dat=pp('A = ('+x0+', '+y0+')')+' · '+pp('B = ('+xB+', '+y0+')');
  const head='Cada cuadro mide 1 m y O es el origen. '+N+' va del punto A al punto B por el camino del dibujo.'+PLG(P);
  if(a==='xB')return NUM({id:'quebrada',ud:null,u:'',sol:xB,q:head+'Escribe la coordenada x del punto B. Escribe solo el número.',chk:{k:'v2x',P},
    errs:[E(y0,'Has dado la coordenada y. Se escribe (x, y): la x es la columna, contando desde el origen hacia la derecha.'),E(x0,'Esa es la x de A, no la de B.')],
    pasos:ST(dat,'x de B = columna en la que está B','x de B = '+xB,'x = '+xB,'x de B = '+xB,'La x se lee en el eje horizontal.')});
  if(a==='despl')return NUM({id:'quebrada',ud:'m',u:'m',sol:des,q:head+'¿Cuánto mide el desplazamiento de '+N+' (de A a B)?'+PIDE.m,chk:{k:'v2des',P},
    errs:[E(dist,'Esa es la distancia recorrida: suma todos los tramos. El desplazamiento solo va de A a B.'),E(h1,'Solo has contado el primer tramo horizontal: mide de A a B, en línea recta.')],
    pasos:ST(dat+' (A y B están a la misma altura)','desplazamiento = de A a B, en línea recta','A en x = '+x0+' · B en x = '+xB,'desplazamiento = '+xB+' − '+x0,des+' m','Los tramos de subir y bajar se compensan: solo cuenta lo que avanzas hacia la derecha.')});
  return NUM({id:'quebrada',ud:'m',u:'m',sol:dist,q:head+'¿Qué distancia ha recorrido '+N+'?'+PIDE.m,chk:{k:'v2dis',P},
    errs:[E(des,'Eso es el desplazamiento (de A a B). La distancia recorrida suma todos los tramos del camino.'),E(dist-d1,'Falta un tramo: cuenta los cinco, uno a uno.')],
    pasos:ST(dat+' · tramos: '+[d1,h1,u,h2,d3].join(' · '),ss('s')+' = suma de todos los tramos',ss('s')+' = '+d1+' + '+h1+' + '+u+' + '+h2+' + '+d3,ss('s = '+dist),ss(dist+' m'),'La distancia recorrida es la longitud de todo el camino, tramo a tramo.')})};

/* ================= SIMULACRO: 10 ejercicios, 10 puntos, 45 min (B1–B4; sin encuentros) ================= */
/* ---- Reto (nivel 3): ejercicios propios para los apartados 1, 2, 5, 9 y 10 (15/12/2026). Solo se usan con prefijo «3». ---- */
const VEHR=[
 ['El coche de Lucía y el de Pablo circulan por la misma autopista, en el mismo sentido y a 90 km/h. Fíjate en el coche de Lucía','el coche de Pablo','un radar de la carretera'],
 ['Dos ciclistas, Ana y Marcos, pedalean uno al lado del otro y a la misma velocidad. Fíjate en Ana','Marcos','un banco del parque'],
 ['Dos paracaidistas caen juntos, uno al lado del otro y a la misma velocidad. Fíjate en uno de ellos','el otro paracaidista','el suelo'],
 ['Un barco y una lancha navegan juntos, con la misma velocidad y en la misma dirección. Fíjate en el barco','la lancha','el faro de la costa'],
 ['Una pasajera lee un libro sentada en un autobús en marcha. Fíjate en el libro','la pasajera','la parada del autobús'],
 ['Dos patinadores se deslizan en fila, uno detrás de otro, a la misma velocidad y en línea recta. Fíjate en el patinador de delante','el patinador de detrás','un árbol del parque'],
 ['Dos corredores van uno al lado del otro, a la misma velocidad, por una pista recta. Fíjate en el primer corredor','el segundo corredor','la grada del estadio'],
 ['Dos camiones circulan en convoy por la misma carretera, a 80 km/h y en el mismo sentido. Fíjate en el camión de delante','el camión de detrás','una gasolinera de la carretera'],
 ['Una niña va en una silla de la telesilla junto a su padre, en la silla de al lado. Fíjate en la niña','su padre','un abeto de la ladera'],
 ['Dos aviones vuelan en formación, a la misma velocidad y en la misma dirección. Fíjate en el avión de la izquierda','el avión de la derecha','la torre de control']];
const plDatR=r=>{const dn=r()<.5,y0=dn?R(r,2,3):R(r,1,2),x0=R(r,1,3),w=R(r,3,6),u=dn?R(r,1,y0-1):R(r,2,4);return{x0,y0,w,u,dn}};
/* Recorrido de ida, subida (o bajada) y vuelta: B queda justo encima (o debajo) de A, así que el desplazamiento es vertical */
const gPlanoR=(r,a,pd)=>{const{x0,y0,w,u,dn}=pd,sg=dn?-1:1,P=[[x0,y0],[x0+w,y0],[x0+w,y0+sg*u],[x0,y0+sg*u]],B=P[3],dist=2*w+u,fig=PLG(P);
  const head='Cada cuadro mide 1 m y O es el origen. Un robot sale del punto A, avanza '+w+' m hacia la derecha, '+(dn?'baja ':'sube ')+u+' m y vuelve '+w+' m hacia la izquierda hasta el punto B.';
  const Q={xB:'¿Cuál es la coordenada x del punto B? Escribe solo el número.',yB:'¿Cuál es la coordenada y del punto B? Escribe solo el número.',
    dist:'¿Qué distancia ha recorrido el robot?'+PIDE.m,despl:'¿Cuánto mide el desplazamiento del robot (de A a B)?'+PIDE.m}[a];
  const dat=pp('A = ('+x0+', '+y0+')')+' · derecha '+w+' · '+(dn?'baja ':'sube ')+u+' · izquierda '+w;
  let sol,errs,pasos,ud=null,u_='';
  if(a==='xB'){sol=B[0];errs=[E1(x0+w,'Esa es la x del punto donde el robot gira. Después vuelve '+w+' m a la izquierda y la x disminuye.'),E1(B[1],'Has dado la coordenada y. Se escribe (x, y): la x es la columna.')];
    pasos=ST(dat,'x de B = x de A + derecha − izquierda','x = '+x0+' + '+w+' − '+w,'x = '+B[0],'x de B = '+B[0],'Avanzar y volver lo mismo a la izquierda deja la x como al principio.')}
  else if(a==='yB'){sol=B[1];errs=[E1(B[0],'Has dado la coordenada x. La y es la fila, contando desde el origen hacia arriba.'),E1(y0,'Falta '+(dn?'restar lo que baja':'sumar lo que sube')+'.')];
    pasos=ST(dat,'y de B = y de A '+(dn?'− lo que baja':'+ lo que sube'),'y = '+y0+(dn?' − ':' + ')+u,'y = '+B[1],'y de B = '+B[1],'Solo subir o bajar cambia la y.')}
  else if(a==='dist'){sol=dist;ud='m';u_='m';errs=[E1(u,'Eso es el desplazamiento (de A a B). La distancia recorrida suma todos los tramos del camino.'),E1(w+u,'Falta el tramo de vuelta hacia la izquierda: son tres tramos.')];
    pasos=ST(dat,ss('s')+' = suma de todos los tramos',ss('s')+' = '+w+' m + '+u+' m + '+w+' m',ss('s = '+dist),ss(dist+' m'),'La distancia recorrida cuenta cada tramo, también el de vuelta.')}
  else{sol=u;ud='m';u_='m';errs=[E1(dist,'Esa es la distancia recorrida: suma todos los tramos. El desplazamiento solo va de A a B.'),E1(w,'Solo has mirado el tramo horizontal. B está justo '+(dn?'debajo':'encima')+' de A: el desplazamiento es vertical.')];
    pasos=ST(dat+' (B queda justo '+(dn?'debajo':'encima')+' de A)','desplazamiento = de A a B, en línea recta','A está en y = '+y0+' · B en y = '+B[1],'desplazamiento = '+u+' m',u+' m','Ir a la derecha y volver lo mismo a la izquierda no cambia la posición: solo cuenta lo que '+(dn?'baja':'sube')+'.')}
  const ex=NUM({id:'plano',ud,u:u_,sol,q:head+' '+Q,chk:{k:'planoR',a,x0,y0,w,u,dn},errs,pasos});
  ex.q=()=>QP(head)+fig+QP(Q);ex.head=head;ex.fig=fig;ex.qq=Q;return ex};
const TEOR=[
 ['Un coche que frena con aceleración −2 m/s² se está moviendo hacia atrás.',false,'El signo negativo indica que pierde velocidad, no que vaya hacia atrás: mientras su velocidad sea mayor que 0, sigue avanzando.',4],
 ['Dos coches que van a 90 km/h por la misma carretera y en el mismo sentido están en reposo uno respecto al otro.',true,'Su posición relativa no cambia: respecto al otro coche, cada uno está en reposo.',1],
 ['Un coche que pasa de 10 a 20 m/s en 5 s y otro que pasa de 0 a 10 m/s en 5 s tienen la misma aceleración.',true,'En los dos, a = 10 m/s / 5 s = 2 m/s². Importa cuánto cambia la velocidad, no los valores de partida.',4],
 ['Si recorres 100 m en 10 s y otros 100 m en 20 s, tu velocidad media es 7,5 m/s (la media de 10 m/s y 5 m/s).',false,'La velocidad media es distancia total / tiempo total: 200 m / 30 s ≈ 6,7 m/s.',2],
 ['72 km/h y 20 m/s son la misma velocidad.',true,'72 km/h ÷ 3,6 = 20 m/s.',2],
 ['En una gráfica s-t, una recta horizontal indica que el móvil va con velocidad constante distinta de cero.',false,'Horizontal en la s-t significa que la posición no cambia: el móvil está parado.',3],
 ['En una gráfica v-t, una recta que baja hasta tocar el eje horizontal indica que el móvil acaba parándose.',true,'La velocidad disminuye hasta valer 0: el móvil frena hasta detenerse.',4],
 ['Un móvil que sale del reposo con a = 3 m/s² alcanza 9 m/s a los 3 s.',true,'v = v₀ + a · t = 0 + 3 · 3 = 9 m/s.',4],
 ['Si un móvil se para a mitad del camino, el tiempo de la parada no cuenta para la velocidad media.',false,'El tiempo total incluye las paradas: parar hace que la velocidad media baje.',2],
 ['Un corredor da una vuelta completa a una pista y llega al punto de salida: su desplazamiento es 0 aunque haya recorrido una distancia.',true,'Desplazamiento = de la posición inicial a la final. Si coinciden, vale 0; la distancia es la longitud de la vuelta.',1],
 ['Si dos móviles recorren la misma distancia, han tardado lo mismo.',false,'El tiempo depende también de la velocidad: a más velocidad, menos tiempo para la misma distancia (t = s / v).',2],
 ['Si la gráfica s-t es una recta que sube, la aceleración del móvil es 0.',true,'Recta en la s-t = velocidad constante (MRU), así que la velocidad no cambia y a = 0.',3]];
const ARGR=[
 ['Si un coche frena, su velocidad es negativa.','el signo de la aceleración al frenar',
  'No tiene razón. Al frenar la velocidad sigue siendo positiva, pero disminuye. Lo que sale negativo es la aceleración: a = (v − v₀) / t con v menor que v₀.'],
 ['Un coche que pasa de 0 a 100 km/h en 10 s y una moto que pasa de 0 a 100 km/h en 5 s aceleran igual, porque llegan a la misma velocidad.','de qué depende la aceleración',
  'No tiene razón. Llegan a la misma velocidad, pero la moto lo hace en la mitad de tiempo: su aceleración (v / t) es el doble.'],
 ['Un ciclista dice: «Voy a 36 km/h, o sea, a 36 m/s».','cómo se cambian las unidades de velocidad',
  'No tiene razón. Hay que usar los factores de conversión: 36 km/h × 1.000 m/1 km × 1 h/3.600 s = 10 m/s. Los km/h y los m/s no son el mismo número.'],
 ['Si voy a 100 km/h a la ida y a 50 km/h a la vuelta del mismo recorrido, mi velocidad media es 75 km/h.','cómo se calcula la velocidad media',
  'No tiene razón. La velocidad media no es la media de las velocidades. Con 100 km de ida: 1 h a la ida y 2 h a la vuelta; vm = 200 km / 3 h ≈ 67 km/h, porque se tarda más en el tramo lento.'],
 ['Si la gráfica v-t de un coche baja, el coche va marcha atrás.','cómo se lee una gráfica v-t',
  'No tiene razón. Si la v-t baja, la velocidad disminuye: el coche frena, pero sigue avanzando mientras la velocidad sea mayor que 0.'],
 ['En la gráfica s-t, la recta más inclinada es la del móvil que ha recorrido más distancia.','qué indica la inclinación de una gráfica s-t',
  'No tiene razón. Más inclinada significa más velocidad (la pendiente de la s-t es la velocidad), no más distancia. La distancia total depende también de cuánto tiempo se mueva.'],
 ['Un coche pasa de 20 a 30 m/s en 5 s y una moto pasa de 0 a 10 m/s en 5 s: el coche acelera más porque va más rápido.','la diferencia entre velocidad y aceleración',
  'No tiene razón. Los dos cambian su velocidad en 10 m/s en 5 s, así que a = 10 / 5 = 2 m/s² en ambos. La aceleración depende de cuánto cambia la velocidad, no de lo grande que sea.'],
 ['Un tren recorre 90 km en 1 hora, así que su velocidad es 90 m/s.','cómo se cambian las unidades de velocidad',
  'No tiene razón. 90 km en 1 h son 90 km/h, y 90 km/h × 1.000 m/1 km × 1 h/3.600 s = 25 m/s. Son números distintos porque las unidades son distintas.'],
 ['Si en la gráfica v-t de un ciclista la recta es horizontal en 8 m/s, el ciclista tiene una aceleración de 8 m/s².','cómo se lee una gráfica v-t',
  'No tiene razón. Horizontal en la v-t significa que la velocidad no cambia: a = 0 y se mueve con MRU a 8 m/s. El 8 es la velocidad, no la aceleración.']];
const ARG=[
 ['Si la aceleración de un coche es 0, es que está parado.','qué mide la aceleración',
  'No tiene razón. La aceleración mide cuánto cambia la velocidad en cada segundo. Si a = 0, la velocidad no cambia, pero puede ser grande: un coche a 120 km/h constantes tiene a = 0 (MRU).'],
 ['La moto que va a 120 km/h acelera más que el coche que está arrancando.','la diferencia entre velocidad y aceleración',
  'No tiene razón: confunde velocidad con aceleración. Si la moto va a 120 km/h constantes, su velocidad no cambia y a = 0. El coche que arranca gana velocidad cada segundo: tiene aceleración positiva.'],
 ['En la gráfica s-t de mi viaje la línea sube, así que fui subiendo una cuesta.','qué representa una gráfica s-t',
  'No tiene razón. La gráfica s-t no es el dibujo del camino: en el eje vertical está la distancia recorrida, no la altura. Que suba significa que cada vez ha recorrido más distancia.'],
 ['Si la gráfica v-t de un coche es una recta horizontal, el coche está parado.','cómo se lee una gráfica v-t',
  'No tiene razón (salvo que la recta esté en v = 0). En la v-t, horizontal significa que la velocidad no cambia: se mueve con MRU. Quien está parado tiene horizontal la gráfica s-t.'],
 ['Si un ciclista va a 10 m/s durante 60 s y luego a 20 m/s durante 20 s, su velocidad media es 15 m/s.','cómo se calcula la velocidad media',
  'No tiene razón. La velocidad media no es la media de las velocidades: es la distancia total entre el tiempo total. s = 600 m + 400 m = 1.000 m; t = 80 s; vm = 1.000 m / 80 s = 12,5 m/s.']];
/* Ampliación 15/12/2026 (solo «Con ayudas»): más afirmaciones V/F y argumentaciones. Tipo examen conserva TEO y ARG tal cual. */
const TEOX=[
 ['La velocidad se mide en el Sistema Internacional en m/s.',true,'Es la unidad del SI: metros por segundo.',2],
 ['Para pasar de m/s a km/h se multiplica por 3,6.',true,'× 3.600 s/h y ÷ 1.000 m/km equivale a × 3,6.',2],
 ['Si un móvil va en línea recta y siempre en el mismo sentido, la distancia recorrida y el desplazamiento valen lo mismo.',true,'El camino y la línea recta de A a B coinciden.',1],
 ['La velocidad media se calcula multiplicando la distancia por el tiempo.',false,'Se divide: vm = s / t.',2],
 ['En un MRU la velocidad cambia en cada segundo.',false,'En el MRU la velocidad es constante.',3],
 ['Si la gráfica s-t es una recta que sube, el móvil se mueve con velocidad constante.',true,'Recta inclinada en la s-t = MRU.',3],
 ['En la gráfica s-t, cuanto más pendiente tiene la recta, menor es la velocidad.',false,'Más pendiente significa más velocidad: recorre más distancia en cada segundo.',3],
 ['Un coche que sale del reposo y gana 3 m/s cada segundo tiene una aceleración de 3 m/s².',true,'a = cambio de velocidad / tiempo = 3 m/s en cada segundo.',4],
 ['La aceleración se mide en m/s.',false,'Se mide en m/s²: metros por segundo, cada segundo.',4],
 ['Dos personas sentadas en el mismo tren en marcha están en reposo una respecto a la otra.',true,'Su posición relativa no cambia.',1],
 ['Si un objeto está en reposo respecto a un sistema de referencia, está en reposo respecto a cualquier otro.',false,'Depende del sistema: un pasajero está en reposo respecto al tren y en movimiento respecto al andén.',1],
 ['Un coche que va a 36 km/h va a 10 m/s.',true,'36 km/h ÷ 3,6 = 10 m/s.',2]];
const ARGX=[
 ['Un coche que pasa de 0 a 20 m/s en 10 s tiene una aceleración de 20 m/s².','cómo se calcula la aceleración',
  'No tiene razón. a = (v − v₀) / t = (20 − 0) / 10 = 2 m/s². Hay que dividir el cambio de velocidad entre el tiempo, no quedarse con la velocidad final.'],
 ['Un coche va a 72 km/h, así que va a 72 m/s.','cómo se cambian las unidades de velocidad',
  'No tiene razón. 72 km/h × 1.000 m/1 km × 1 h/3.600 s = 20 m/s. Los km/h y los m/s no son el mismo número.'],
 ['Si un coche recorre más distancia que otro, siempre va más rápido.','la relación entre velocidad, distancia y tiempo',
  'No tiene razón. La velocidad es distancia entre tiempo: puede haber recorrido más distancia tardando mucho más. Por ejemplo, 100 m en 5 s (20 m/s) es más rápido que 200 m en 20 s (10 m/s).'],
 ['Una persona que da una vuelta completa a una pista de 400 m ha recorrido 0 m.','la diferencia entre distancia y desplazamiento',
  'No tiene razón. Ha recorrido 400 m (la distancia es el camino). Lo que vale 0 es el desplazamiento, porque acaba donde salió.']];
/* ================= NIVELES DEL SIMULACRO (15/12/2026): 1 · Con ayudas · 2 · Tipo examen · 3 · Reto =================
   El nivel va en el código: «1» o «3» delante de un código de 6 o más caracteres; el resto (los códigos de siempre) = Tipo examen.
   Los 10 ejercicios y los puntos son los mismos en los tres niveles. Nivel 1: números más sencillos, sin el paso trampa
   (v₀ = 0, sin frenada en km/h, aviso del signo), una pista desplegable por apartado y resultado cualitativo.
   Nivel 2: la secuencia aleatoria de siempre (los códigos ya repartidos dan el mismo simulacro). Nivel 3: conversiones con
   decimales, v₀ distinta de 0, frenada en km/h, tramos con tiempos muy distintos y tabla con números menos redondos. */
const NIV=c=>{c=String(c||'');return c.length>=6&&c.charAt(0)==='1'?1:c.length>=6&&c.charAt(0)==='3'?3:2};
const NIVN=['','Con ayudas','Tipo examen','Reto'];
const PIS=t=>'<details class="simpista"><summary>💡 Pista</summary><div>'+t+'</div></details>';
const pFor=a=>{try{const st=a.ex&&a.ex.pasos&&a.ex.pasos();const f=st&&st[1]&&st[1].que;return f&&/^Fórmula/.test(f)?f:''}catch(e){return''}};
const pistas=(ej,G)=>{
  const LEY=VTN.map((x,i)=>'<b>'+x+'</b>: '+VTW[i]).join('<br>');
  const PR1='Pregúntate: ¿cambia la posición respecto a ese objeto? Si no cambia, está en reposo respecto a él; si cambia, está en movimiento.';
  const T={1:[PR1,PR1],
   2:['Cuenta los cuadros desde O: primero en horizontal (x) y luego en vertical (y). Cada cuadro mide 1 m.','Cuenta los cuadros desde O: primero en horizontal (x) y luego en vertical (y). Cada cuadro mide 1 m.',
      'El desplazamiento es la línea recta que va de A a B, aunque el robot dé rodeos.','La distancia recorrida es todo el camino del robot: suma lo que sube, lo que avanza y lo que baja.'],
   4:['Calcula la distancia de cada tramo con s = v · t y súmalas.','vₘ = distancia total / tiempo total. No hagas la media de las dos velocidades.'],
   6:['Calcula v = s / t con una fila completa (que no sea la del 0) y después s = v · t para la casilla que falta.','Calcula v = s / t con una fila completa (que no sea la del 0) y después s = v · t para la casilla que falta.',
      'Pon t en el eje horizontal y s en el vertical, cada eje con su escala. Marca cada punto (t, s) y únelos con una regla.','v = s / t con cualquier fila de la tabla (que no sea la del 0).'],
   7:[LEY,LEY,'',' Si la velocidad baja, v − v₀ es negativo.'],
   8:['','Primero pasa v₀ y v a m/s con factores de conversión.'],
   9:['Busca un ejemplo concreto de lo que dice la frase. Si encuentras uno que la contradiga, es falsa.','Explícalo con la definición de la magnitud que sale en la frase y un ejemplo.'],
   10:['Empieza así: «Sí / No tiene razón, porque…» y explica '+G[1]+'. Termina con un ejemplo: una situación o unos números.']};
  ej.forEach(e=>e.aps.forEach((a,i)=>{const t=(T[e.n]||[])[i]||'',f=pFor(a);
    const h=t&&f?f+'<br>'+t.replace(/^ /,''):(t||f);if(h)a.q=(a.q||'')+PIS(h)}))};
XP.simNiv=NIV;
XP.simGen=code=>{
  const r=RNG(XP.hash(code)),ej=[],niv=NIV(code),fac=niv===1,dif=niv===3;let k=0;
  const A=o=>Object.assign({id:'a'+(++k),pts:0},o);
  const sel=o=>{const sh2=o.fijo?o.opts:sh(r,o.opts),ok=o.opts[o.sol];return A({k:'sel',q:o.q,pts:o.pts,opts:sh2,sol:sh2.indexOf(ok),expl:o.expl,tipo:o.tipo||'teoria'})};
  const num=(ex,pts,q,tipo)=>A({k:'num',q:q===undefined?ex.q():q,pts,ex,tipo:tipo||ex.tipo});
  const self=(q,pts,expl)=>A({k:'self',q,pts,expl});
  /* Reto · 1: reposo y movimiento con dos móviles que van juntos, en orden aleatorio */
  const ej1R=()=>{const x=pick(r,VEHR),o=r()<.5,
    ap=(i)=>i?sel({q:('Respecto '+RA(x[2])+', ¿está en reposo o en movimiento?'),pts:.25,opts:['en reposo','en movimiento'],sol:1,fijo:true,tipo:'ref',expl:('Respecto '+RA(x[2])+' su posición cambia: está en movimiento. El movimiento depende del sistema de referencia.')})
      :sel({q:('Respecto '+RA(x[1])+', ¿está en reposo o en movimiento?'),pts:.25,opts:['en reposo','en movimiento'],sol:0,fijo:true,tipo:'ref',expl:('Respecto '+RA(x[1])+' su posición no cambia: está en reposo, porque se mueven juntos.')});
    return{n:1,t:'Reposo y movimiento',intro:x[0]+'.',aps:o?[ap(1),ap(0)]:[ap(0),ap(1)]}};
  /* Reto · 5: MRU con la velocidad en km/h (hay que pasarla a m/s con factores de conversión) */
  const ej5R=()=>{const k=pick(r,[2,3,4,5,6]),v=18*k,vm=5*k,t1=pick(r,[10,20,30,40,60]),tB=pick(r,[10,20,30,40,50,60,80,90].filter(z=>z!==t1)),sA=vm*t1,sB=vm*tB,X5=pick(r,['Un tren','Un coche','Una moto']);
    const CF=vv(v+' km/h')+' × '+fr('1.000 m','1 km')+' × '+fr('1 h','3.600 s')+' = '+vv(vm+' m/s');
    const exA=NUM({id:'mru_s',ud:'m',u:'m',sol:sA,q:'',chk:{k:'mul',a:vm,b:t1},
      errs:[E(v*t1,'Has multiplicado km/h por s sin convertir. Antes hay que pasar la velocidad a m/s (÷ 3,6).'),E(vm/t1,'Se multiplica: s = v · t.'),E(sA*10/36,'Has convertido al revés: de km/h a m/s se divide entre 3,6, no se multiplica.')],
      pasos:ST(CF+' · '+tt('t = '+t1+' s'),ss('s')+' = '+vv('v')+' × '+tt('t')+' (con v en m/s)',ss('s')+' = '+vv(vm+' m/s')+' × '+tt(t1+' s'),ss('s = '+Z(sA)),ss(Z(sA)+' m'),'Primero se pasa la velocidad a m/s con factores de conversión; después, m/s por s da m.')});
    const exB=NUM({id:'mru_t',ud:'s',u:'s',sol:tB,q:'',chk:{k:'div',a:sB,b:vm},
      errs:[E(sB/v,'Has dividido entre los km/h sin convertir. Antes hay que pasar la velocidad a m/s (÷ 3,6).'),E(sB*vm,'Multiplicar distancia por velocidad no da un tiempo. t = s / v.'),E(vm/sB,'Has dividido al revés: t = s / v.')],
      pasos:ST(CF+' · '+ss('s = '+Z(sB)+' m'),tt('t')+' = '+fr(ss('s'),vv('v'))+' (con v en m/s)',tt('t')+' = '+fr(ss(Z(sB)+' m'),vv(vm+' m/s')),tt('t = '+tB),tt(tB+' s'),'Primero se pasa la velocidad a m/s con factores de conversión; después, m dividido entre m/s da s.')});
    return{n:5,t:'Movimiento rectilíneo uniforme',intro:(X5+' va en MRU a '+v+' km/h.'),aps:[num(exA,.5,('¿Qué distancia recorre en '+t1+' s?')+PIDE.m),num(exB,.5,('¿Cuánto tarda en recorrer '+Z(sB)+' m?')+PIDE.s)]}};
  /* 1 · Reposo y movimiento (0,5) */
  const X=pick(r,fac?VEH.concat(VEHX):VEH);
  ej.push(dif?ej1R():{n:1,t:'Reposo y movimiento',intro:(X.es[0]+'.'),aps:[
   sel({q:('Respecto '+RA(X.es[1])+', ¿está en reposo o en movimiento?'),pts:.25,opts:['en reposo','en movimiento'],sol:0,fijo:true,tipo:'ref',expl:('Respecto '+RA(X.es[1])+' su posición no cambia: está en reposo.')}),
   sel({q:('Respecto '+RA(X.es[2])+', ¿está en reposo o en movimiento?'),pts:.25,opts:['en reposo','en movimiento'],sol:1,fijo:true,tipo:'ref',expl:('Respecto '+RA(X.es[2])+' su posición cambia: está en movimiento. El movimiento depende del sistema de referencia.')})]});
  /* 2 · Posición en el plano (1): coordenadas de B, desplazamiento y distancia recorrida (mismo dibujo en los cuatro apartados) */
  const pd=plDat(r,true),pdR=dif?plDatR(r):null,p2=['xB','yB','despl','dist'].map(k=>dif?gPlanoR(r,k,pdR):gPlano(r,k,pd));
  ej.push({n:2,t:'Posición en el plano',intro:'',aps:[num(p2[0],.25),num(p2[1],.25,p2[1].qq),num(p2[2],.25,p2[2].qq),num(p2[3],.25,p2[3].qq)]});
  /* 3 · Cambio de unidades (1) */
  const e3a=gKmh2ms(r,dif?pick(r,[27,45,63,81,99]):undefined),e3b=gMs2kmh(r,fac?pick(r,[5,10,15,20,25,30]):dif?pick(r,[3,4,6,7,8,9]):undefined);ej.push({n:3,t:'Cambio de unidades',intro:'Escribe los factores de conversión.',aps:[num(e3a,.5),num(e3b,.5)]});
  /* 4 · Recorrido en dos tramos dados en velocidad y tiempo (1) */
  const d4=tr2(r,fac,dif),e4a=gTramos2(r,'dist',d4),e4b=gTramos2(r,'vm',d4);
  ej.push({n:4,t:'Recorrido en dos tramos',intro:'',aps:[num(e4a,.5),num(e4b,.5,e4b.qq)]});
  /* 5 · MRU (1): un mismo móvil, distancia y tiempo */
  const e6s=gMruS(r),v6=e6s.chk.a,t6=e6s.chk.b,tB=pick(r,[10,20,30,40,50,60,80,90,120].filter(z=>z!==t6)),sB=v6*tB;
  const e6t=NUM({id:'mru_t',ud:'s',u:'s',sol:tB,q:'',chk:{k:'div',a:sB,b:v6},
    errs:[E(sB*v6,'Multiplicar distancia por velocidad no da un tiempo. t = s / v.'),E(v6/sB,'Has dividido al revés: t = s / v.')],
    pasos:ST(vv('v = '+v6+' m/s')+' · '+ss('s = '+Z(sB)+' m'),tt('t')+' = '+fr(ss('s'),vv('v')),tt('t')+' = '+fr(ss(Z(sB)+' m'),vv(v6+' m/s')),tt('t = '+Z(tB)),tt(Z(tB)+' s'))});
  ej.push(dif?ej5R():{n:5,t:'Movimiento rectilíneo uniforme',intro:('Un tren va en MRU a '+v6+' m/s.'),aps:[
   num(e6s,.5,('¿Qué distancia recorre en '+t6+' s?')+PIDE.m),num(e6t,.5,('¿Cuánto tarda en recorrer '+Z(sB)+' m?')+PIDE.s)]});
  /* 6 · Tabla y gráfica s-t (1,5): completar la tabla, dibujar y leer la velocidad */
  const tf=tabFig(r,fac,dif),t6a=gTabla(r,'falta1',tf),t6b=gTabla(r,'falta2',tf),t6c=gTabla(r,'vel',tf);
  const solG='Puntos: '+tf.ts.map((t,i)=>'('+t+' s, '+tf.ss[i]+' m)').join(' · ')+'. Todos están en una recta que sale del origen (0, 0).'+tf.svg+
    '<br><b>'+'Autoevaluación'+':</b> 0,5 = puntos bien situados y recta por el origen · 0,25 = puntos bien pero unidos con quiebros, o la recta no pasa por el origen · 0 = otra cosa.';
  ej.push({n:6,t:'Tabla y gráfica s-t',intro:'',aps:[
   num(t6a,.25),num(t6b,.25,t6b.qq),self('Dibuja la gráfica s-t en el cuaderno, con la tabla ya completa, usando una cuadrícula.',.5,solG),num(t6c,.5,'Calcula la velocidad del patinete.'+PIDE.ms)]});
  /* 7 · Gráfica v-t por tramos (1,5): qué hace en dos tramos y aceleración (con signo) de uno que acelera y otro que frena */
  const vf=vtFig(r),ix=sh(r,[0,1,2,3]).slice(0,2),vh='La gráfica v-t muestra el movimiento de un ciclista en cuatro tramos, numerados del 1 al 4.';
  const selVt=(i,first)=>sel({q:(first?vh+vf.svg:'')+('¿Qué hace el ciclista en el tramo '+(i+1)+'?'),pts:.25,opts:VTN.map(x=>x),sol:vf.TR[i].k,fijo:true,tipo:'vt_tramos',expl:('En el tramo '+(i+1)+': '+VTW[vf.TR[i].k])});
  const v7a=gVt(r,'a',vf),v7f=gVt(r,'af',vf);
  ej.push({n:7,t:'Gráfica v-t por tramos',intro:'',aps:[selVt(ix[0],true),selVt(ix[1],false),num(v7a,.5,v7a.qq),num(v7f,.5,v7f.qq+(fac?' Escribe el signo: al frenar, la aceleración sale negativa.':' Escribe el signo.'))]});
  /* 8 · Aceleración (1) */
  const e8a=gAcel(r,fac,dif),e8c=gAcelKmh(r,fac?'acel':dif?'frena':r()<.5?'frena':'acel');
  ej.push({n:8,t:'La aceleración',intro:'',aps:[num(e8a,.5),num(e8c,.5)]});
  /* 9 · Verdadero o falso razonado (0,5) */
  const T9=dif?pick(r,TEOR):pick(r,fac?TEO.concat(TEOX):TEO);
  ej.push({n:9,t:'Verdadero o falso razonado',intro:'«'+T9[0]+'»',aps:[
   sel({q:'¿Es verdadera o falsa?',pts:.25,opts:VF,sol:T9[1]?0:1,fijo:true,expl:T9[2]}),self('Explica por qué.',.25,T9[2])]});
  /* 10 · Argumentación (1): regla 6.7, afirmación de un compañero con un error típico del tema */
  const G=dif?pick(r,ARGR):pick(r,fac?ARG.concat(ARGX):ARG);
  ej.push({n:10,t:'Argumentación',intro:'Un compañero dice: «'+G[0]+'»',aps:[self('¿Tiene razón? Justifícalo explicando '+G[1]+'.',1,G[2]+' <br><b>'+'Autoevaluación'+':</b> '+'0 = no identificas el error o no justificas · 1 = identificas el error, pero la justificación es incompleta o tiene fallos · 2 = identificas el error y lo justificas bien con el concepto correcto. (Equivale a 0 · 0,5 · 1 punto.)')]});
  if(niv===1)pistas(ej,G);
  const aps=[];ej.forEach(e=>{e.pts=e.aps.reduce((a,x)=>a+x.pts,0);e.aps.forEach((x,i)=>{x.lab=e.aps.length>1?'abcdefghij'.charAt(i)+') ':'';aps.push(x)})});
  return{code,niv,ej,aps,max:aps.filter(x=>x.k!=='self').reduce((a,x)=>a+x.pts,0),pself:aps.filter(x=>x.k==='self').reduce((a,x)=>a+x.pts,0)}};
/* Corrección (como UD2): unidad que falta o equivocada con el número bien = −0,1 */
XP.simNota=(sim,resp)=>{let p=0,max=0;const det={};
  sim.aps.forEach(a=>{if(a.k==='self')return;const m=Math.round(a.pts*1000);max+=m;const raw=resp[a.id],vacio=raw===undefined||raw===null||String(raw).trim()==='';let st,q=0;
   if(vacio)st='vacio';
   else if(a.k==='sel'){st=String(raw)===String(a.sol)?'ok':'mal';if(st==='ok')q=m}
   else{const c=XP.check(a.ex,String(raw));st=c.st;if(st==='ok')q=m;else if(st==='casi')q=Math.max(0,m-100)}
   p+=q;det[a.id]={st,p:q/1000}});
  return{pts:p/1000,max:max/1000,nota:Math.round(p*100/max)/10,det}};
XP.simOk=a=>a.k==='sel'?String(a.sol):Z(a.ex.sol)+(a.ex.u?' '+a.ex.u:'');
/* El motor trae de UD2 la línea «Fórmulas útiles» de la luz: se sustituye por la de esta unidad al pintar el simulacro */
const FU='Fórmulas útiles: vm = s / t · s = v · t · t = s / v · a = (v − v₀) / t · 1 km = 1.000 m · 1 h = 3.600 s.';
const sv=XP.simVista;XP.simVista=S=>{sv(S);try{document.querySelectorAll('#app p.muted').forEach(p=>{if(/^(Fórmulas útiles)/.test(p.textContent.trim())||/n = c \/ v/.test(p.textContent))p.textContent=FU})}catch(e){}};
/* ================= TIPO EXAMEN V2 (15/12/2026): igual que el examen V2 del 14/12 =================
   Código con «2» delante (6 o más caracteres) = este simulacro. Los códigos de 5 letras de siempre siguen dando el simulacro anterior.
   9 ejercicios, 10 puntos, mismo orden y reparto que el examen V2: 1 posición y desplazamiento (trayectoria quebrada de 5 tramos, sin describir, y reposo) · 2 velocidad media
   y unidades (m/s, km/h, m/min) · 3 dos tramos · 4 MRU · 5 tabla con un solo dato, gráfica y tipo de movimiento · 6 v-t con los 4 tramos y el signo ·
   7 aceleración con km/h sin pista de la unidad · 8 V/F razonado · 9 argumentación. */
const V2=c=>{c=String(c||'');return c.length>=6&&c.charAt(0)==='2'};
const TEOV=[
 ['Un ciclista que va a 36 km/h recorre 10 m cada segundo.',true,'36 km/h ÷ 3,6 = 10 m/s: son 10 m en cada segundo.',2],
 ['Dos móviles con la misma velocidad media han recorrido siempre la misma distancia.',false,'Hace falta que también hayan tardado el mismo tiempo: s = v · t.',2],
 ['Si un coche recorre 100 m en 10 s y otro 100 m en 20 s, la velocidad media del segundo es la mitad que la del primero.',true,'10 m/s frente a 5 m/s: el segundo tarda el doble para la misma distancia.',2],
 ['Un coche que pasa de 0 a 100 km/h en 10 s y otro que pasa de 0 a 100 km/h en 20 s tienen la misma aceleración.',false,'El primero cambia su velocidad en la mitad de tiempo: su aceleración es el doble.',4],
 ['En una gráfica v-t, una recta horizontal por encima del eje indica que el móvil acelera.',false,'Horizontal significa que la velocidad no cambia: es un MRU, con aceleración 0.',4],
 ['Si la gráfica s-t de un móvil es una recta inclinada que sale del origen, su velocidad no cambia.',true,'Recta inclinada en la s-t = MRU: recorre la misma distancia en cada segundo.',3]];
const ARGV=[
 ['Un coche que va a 100 km/h siempre recorre 100 km.','qué mide la velocidad',
  'No tiene razón. 100 km/h significa que recorre 100 km en una hora; la distancia depende del tiempo: s = v · t. En media hora recorre 50 km.'],
 ['El coche que más distancia ha recorrido es el que ha ido más rápido.','qué mide la velocidad',
  'No tiene razón. La velocidad es la distancia recorrida en cada unidad de tiempo (v = s / t). Puede haber recorrido más distancia porque ha tardado mucho más tiempo.'],
 ['Si un coche acelera, siempre va rápido.','la diferencia entre velocidad y aceleración',
  'No tiene razón. La aceleración mide cuánto cambia la velocidad cada segundo, no lo grande que es. Un coche que sale del reposo acelera y al principio va muy despacio.']];
const genV2=code=>{
  const r=RNG(XP.hash(code)),ej=[];let k=0;
  const A=o=>Object.assign({id:'a'+(++k),pts:0},o);
  const sel=o=>{const sh2=o.fijo?o.opts:sh(r,o.opts),ok=o.opts[o.sol];return A({k:'sel',q:o.q,pts:o.pts,opts:sh2,sol:sh2.indexOf(ok),expl:o.expl,tipo:o.tipo||'teoria'})};
  const num=(ex,pts,q,tipo)=>A({k:'num',q:q===undefined?ex.q():q,pts,ex,tipo:tipo||ex.tipo});
  const self=(q,pts,expl)=>A({k:'self',q,pts,expl});
  const RM=['en reposo','en movimiento'];
  /* 1 · Posición y desplazamiento (1): trayectoria quebrada de 5 tramos, sin describir; A y B a la misma altura */
  const PE=pick(r,[['Lucía','La mochila que lleva Lucía','un banco del parque'],['Irene','El gorro que lleva Irene','una fuente'],['Marcos','La bufanda que lleva Marcos','una farola'],['Nora','La botella que lleva Nora','un árbol del patio'],['Pablo','El balón que lleva Pablo','la portería']]);
  const x0=R(r,1,2),y0=R(r,3,4),d1=R(r,1,2),y1=y0-d1,u=R(r,Math.max(3,d1+1),Math.min(5,6-y1)),d3=u-d1,h1=R(r,2,4),h2=R(r,2,4),xB=x0+h1+h2,
    P1=[[x0,y0],[x0,y1],[x0+h1,y1],[x0+h1,y1+u],[xB,y1+u],[xB,y0]],dist1=d1+h1+u+h2+d3,des1=h1+h2;
  const head1='Cada cuadro mide 1 m y O es el origen. '+PE[0]+' va del punto A al punto B por el camino del dibujo.';
  const fig1=PLG(P1),dat1=pp('A = ('+x0+', '+y0+')')+' · '+pp('B = ('+xB+', '+y0+')');
  const e1x=NUM({id:'plano',ud:null,u:'',sol:xB,q:'',chk:{k:'v2x'},errs:[E(y0,'Has dado la coordenada y. Se escribe (x, y): la x es la columna, contando desde el origen hacia la derecha.'),E(x0,'Esa es la x de A, no la de B.')],
    pasos:ST(dat1,'x de B = columna en la que está B','x de B = '+xB,'x = '+xB,'x de B = '+xB,'La x se lee en el eje horizontal.')});
  const e1y=NUM({id:'plano',ud:null,u:'',sol:y0,q:'',chk:{k:'v2y'},errs:[E(xB,'Has dado la coordenada x. La y es la fila, contando desde el origen hacia arriba.'),E(y1+u,'Esa es la altura más alta del camino, no la de B.')],
    pasos:ST(dat1,'y de B = fila en la que está B','y de B = '+y0,'y = '+y0,'y de B = '+y0,'La y se lee en el eje vertical.')});
  const e1d=NUM({id:'plano',ud:'m',u:'m',sol:des1,q:'',chk:{k:'v2des'},errs:[E(dist1,'Esa es la distancia recorrida: suma todos los tramos. El desplazamiento solo va de A a B.'),E(h1,'Solo has contado el primer tramo horizontal: mide de A a B, en línea recta.')],
    pasos:ST(dat1+' (A y B están a la misma altura)','desplazamiento = de A a B, en línea recta','A en x = '+x0+' · B en x = '+xB,'desplazamiento = '+xB+' − '+x0,des1+' m','Los tramos de subir y bajar se compensan: solo cuenta lo que avanzas hacia la derecha.')});
  const e1s=NUM({id:'plano',ud:'m',u:'m',sol:dist1,q:'',chk:{k:'v2dis'},errs:[E(des1,'Eso es el desplazamiento (de A a B). La distancia recorrida suma todos los tramos del camino.'),E(dist1-d1,'Falta un tramo: cuenta los cinco, uno a uno.')],
    pasos:ST(dat1+' · tramos: '+[d1,h1,u,h2,d3].join(' · '),ss('s')+' = suma de todos los tramos',ss('s')+' = '+d1+' + '+h1+' + '+u+' + '+h2+' + '+d3,ss('s = '+dist1),ss(dist1+' m'),'La distancia recorrida es la longitud de todo el camino, tramo a tramo.')});
  ej.push({n:1,t:'Posición y desplazamiento',intro:'',aps:[
    num(e1x,.125,head1+fig1+'Escribe la coordenada x del punto B. Escribe solo el número.'),num(e1y,.125,'Escribe la coordenada y del punto B. Escribe solo el número.'),
    num(e1d,.25,'¿Cuánto mide el desplazamiento de '+PE[0]+' (de A a B)?'+PIDE.m),num(e1s,.25,'¿Qué distancia ha recorrido?'+PIDE.m),
    sel({q:PE[1]+', ¿está en reposo o en movimiento respecto a '+PE[0]+'?',pts:.125,opts:RM,sol:0,fijo:true,tipo:'ref',expl:'No cambia de posición respecto a '+PE[0]+': está en reposo respecto a ella.'}),
    sel({q:'¿Y respecto a '+PE[2]+'?',pts:.125,opts:RM,sol:1,fijo:true,tipo:'ref',expl:'Respecto a '+PE[2]+' su posición cambia: está en movimiento. Depende del sistema de referencia.'})]});
  /* 2 · Velocidad media y unidades (1,5): v media desde s y t, paso a km/h y m/min → m/s con comparación */
  const v2=pick(r,[6,8,9,10,12,15]),t2=pick(r,[200,250,300,400]),s2=v2*t2,kh2=v2*3.6;
  let w2;do{w2=60*pick(r,[3,4,5,6,7,8,9,10,11,12,14,15,16,18])/(r()<.5?1:2)}while(w2/60===v2);
  const wm=w2/60,rapido=wm>v2?1:0,SU=pick(r,[['Un ciclista','el ciclista'],['Una ciclista','la ciclista'],['Una corredora','la corredora']]),OT=pick(r,[['Un patinador','el patinador'],['Una moto','la moto'],['Una bici','la bici']]);
  const e2a=NUM({id:'vm',ud:'ms',u:'m/s',sol:v2,q:'',chk:{k:'div',a:s2,b:t2},errs:[E(t2/s2,'Has dividido al revés: velocidad media = distancia / tiempo.'),E(s2*t2,'Has multiplicado. La velocidad media se obtiene dividiendo: s / t.')],
    pasos:ST(ss('s = '+Z(s2)+' m')+' · '+tt('t = '+t2+' s'),vv('v<sub>m</sub>')+' = '+fr(ss('s'),tt('t')),vv('v<sub>m</sub>')+' = '+fr(ss(Z(s2)+' m'),tt(t2+' s')),vv('v<sub>m</sub> = '+Z(v2)),vv(Z(v2)+' m/s'),'m entre s da m/s.')});
  const e2b=NUM({id:'ms2kmh',ud:'kmh',u:'km/h',sol:kh2,q:'',chk:{k:'ms2kmh',v:v2},errs:[E(v2/3.6,'Has dividido entre 3,6, que es de km/h a m/s. De m/s a km/h: × 3.600 s/h y ÷ 1.000 m/km.'),E(v2*60,'Una hora tiene 3.600 s, no 60. Y falta pasar los m a km.'),E(v2*3600,'Falta pasar los metros a kilómetros: ÷ 1.000.')],
    pasos:ST(vv(Z(v2)+' m/s')+' · 1 km = 1.000 m · 1 h = 3.600 s','factores de conversión: '+fr('1 km','1.000 m')+' · '+fr('3.600 s','1 h'),vv(Z(v2)+' m/s')+' × '+fr('1 km','1.000 m')+' × '+fr('3.600 s','1 h'),fr(Z(v2*3600)+' km','1.000 h')+' = '+vv(Z(kh2)),vv(Z(kh2)+' km/h'),'Se tachan m con m y s con s: queda km/h.')});
  const e2c=NUM({id:'kmh2ms',ud:'ms',u:'m/s',sol:wm,q:'',chk:{k:'v2mmin',w:w2},errs:[E(w2,'Falta pasar los minutos a segundos: 1 min = 60 s.'),E(w2*60,'Has multiplicado por 60: un minuto tiene 60 s, así que hay que dividir.'),E(w2/3.6,'Los 3,6 son de km/h a m/s. Aquí es de m/min a m/s: ÷ 60.')],
    pasos:ST(vv(Z(w2)+' m/min')+' · 1 min = 60 s','factor de conversión: '+fr('1 min','60 s'),vv(Z(w2)+' m/min')+' × '+fr('1 min','60 s'),fr(Z(w2)+' m','60 s')+' = '+vv(Z(wm)),vv(Z(wm)+' m/s'),'Se tachan los min: queda m/s.')});
  const cmp=[SU[1],OT[1]];
  ej.push({n:2,t:'Velocidad media y unidades',intro:SU[0]+' recorre '+Z(s2)+' m en '+t2+' s.',aps:[
    num(e2a,.5,'Calcula su velocidad media en m/s.'+PIDE.ms),num(e2b,.5,'Pasa esa velocidad a km/h.'+PIDE.kmh),
    num(e2c,.25,OT[0]+' va a '+Z(w2)+' m/min. Pásalo a m/s.'+PIDE.ms),
    sel({q:'Comparando las dos velocidades en las mismas unidades, ¿quién va más rápido?',pts:.25,opts:cmp.map(x=>x.charAt(0).toUpperCase()+x.slice(1)),sol:rapido,fijo:true,tipo:'vm',expl:'Hay que compararlas en la misma unidad: '+SU[1]+' va a '+Z(v2)+' m/s y '+OT[1]+' a '+Z(wm)+' m/s.'})]});
  /* 3 · Dos tramos (1) */
  const d3_=tr2(r,false,false),e3a=gTramos2(r,'dist',d3_),e3b=gTramos2(r,'vm',d3_);
  ej.push({n:3,t:'Un recorrido con dos tramos',intro:'',aps:[num(e3a,.5),num(e3b,.5,e3b.qq)]});
  /* 4 · MRU (1) */
  const e4s=gMruS(r),v4=e4s.chk.a,t4=e4s.chk.b,tB4=pick(r,[10,20,30,40,50,60,80,90,120].filter(z=>z!==t4)),sB4=v4*tB4;
  const e4t=NUM({id:'mru_t',ud:'s',u:'s',sol:tB4,q:'',chk:{k:'div',a:sB4,b:v4},errs:[E(sB4*v4,'Multiplicar distancia por velocidad no da un tiempo. t = s / v.'),E(v4/sB4,'Has dividido al revés: t = s / v.')],
    pasos:ST(vv('v = '+v4+' m/s')+' · '+ss('s = '+Z(sB4)+' m'),tt('t')+' = '+fr(ss('s'),vv('v')),tt('t')+' = '+fr(ss(Z(sB4)+' m'),vv(v4+' m/s')),tt('t = '+Z(tB4)),tt(Z(tB4)+' s'))});
  ej.push({n:4,t:'Movimiento rectilíneo uniforme',intro:pick(r,['Un dron','Un autobús','Un barco','Un tren'])+' va en MRU a '+v4+' m/s.',aps:[num(e4s,.5,('¿Qué distancia recorre en '+t4+' s?')+PIDE.m),num(e4t,.5,('¿Cuánto tarda en recorrer '+Z(sB4)+' m?')+PIDE.s)]});
  /* 5 · Tabla con un solo dato además del 0, gráfica, velocidad y tipo de movimiento (1,5) */
  const v5=pick(r,[2,3,4,5,6]),ts5=[0,2,4,6,8],ss5=ts5.map(t=>v5*t),miss5=sh(r,[2,3,4]);
  const f5={D:2,v:v5,ts:ts5,ss:ss5,miss:miss5,tab:tablaST(ts5,ss5,miss5),svg:stSVG(ts5,ss5)};
  const t5a=gTabla(r,'falta1',f5),t5b=gTabla(r,'falta2',f5),t5c=gTabla(r,'vel',f5);
  const solG='Puntos: '+ts5.map((t,i)=>'('+t+' s, '+ss5[i]+' m)').join(' · ')+'. Todos están en una recta que sale del origen (0, 0).'+f5.svg+
    '<br><b>Autoevaluación:</b> 0,5 = puntos bien situados y recta por el origen · 0,25 = puntos bien pero unidos con quiebros, o la recta no pasa por el origen · 0 = otra cosa.';
  const solT='Es un MRU: la gráfica s-t es una recta inclinada que sale del origen, porque recorre la misma distancia en cada segundo (la velocidad no cambia).';
  ej.push({n:5,t:'Tabla y gráfica s-t',intro:'',aps:[
    num(t5a,.125),num(t5b,.125,t5b.qq),self('Dibuja la gráfica s-t en el cuaderno, con la tabla ya completa, usando una cuadrícula.',.5,solG),num(t5c,.5,'Calcula la velocidad del patinete a partir de la gráfica.'+PIDE.ms),
    sel({q:'¿Qué tipo de movimiento es?',pts:.125,opts:['MRU','MRUA: acelera','Está parado','MRUA: frena'],sol:0,fijo:true,tipo:'tabla_st',expl:solT}),
    self('¿Cómo lo sabes por la forma de la gráfica? Escríbelo en el cuaderno.',.125,solT+'<br><b>Autoevaluación:</b> 0,125 si dices que es una recta inclinada que sale del origen.')]});
  /* 6 · Gráfica v-t con los cuatro tramos distintos (1,5) */
  let vf,nv=0;do{vf=vtFig(r)}while(vf&&new Set(vf.TR.map(q=>q.k)).size<4&&++nv<60);
  const vh='La gráfica v-t muestra el movimiento de un ciclista en cuatro tramos, numerados del 1 al 4.';
  const selVt=i=>sel({q:(i===0?vh+vf.svg:'')+('¿Qué hace el ciclista en el tramo '+(i+1)+'?'),pts:.125,opts:VTN.map(x=>x),sol:vf.TR[i].k,fijo:true,tipo:'vt_tramos',expl:('En el tramo '+(i+1)+': '+VTW[vf.TR[i].k])});
  const v6a=gVt(r,'a',vf),v6f=gVt(r,'af',vf);
  ej.push({n:6,t:'Gráfica v-t por tramos',intro:'',aps:[selVt(0),selVt(1),selVt(2),selVt(3),num(v6a,.5,v6a.qq),num(v6f,.25,v6f.qq+' Escribe el signo.'),
    sel({q:'¿Qué significa el signo de esa aceleración?',pts:.25,opts:['Pierde velocidad: frena','Va marcha atrás','Gana velocidad cada segundo','Está parado'],sol:0,fijo:true,tipo:'vt_tramos',expl:'Negativa porque la velocidad disminuye: el móvil frena. No va marcha atrás.'})]});
  /* 7 · Aceleración con km/h (1): sin pista de la unidad; los dos datos en km/h */
  let kv0,kv1,t7,a7,n7=0;do{kv0=pick(r,[18,36,54,72]);kv1=kv0+pick(r,[36,54,72,90]);t7=pick(r,[4,5,6,8,10]);a7=(kv1-kv0)/3.6/t7}while((!Number.isInteger(Math.round(a7*100))||Math.abs(a7*100-Math.round(a7*100))>1e-9||kv1>126||a7>6)&&++n7<300);
  const v0s=kv0/3.6,v1s=kv1/3.6;
  const e7=NUM({id:'acel_kmh',ud:'ms2',u:'m/s²',sol:a7,q:'',chk:{k:'v2acel',kv0,kv1,t7},errs:[E((kv1-kv0)/t7,'No has pasado los km/h a m/s. En el SI la velocidad va en m/s: ÷ 3,6 (o × 1.000 m/km × 1 h/3.600 s).'),E((v1s-v0s)*t7,'Has multiplicado. La aceleración es el cambio de velocidad dividido entre el tiempo.'),E((v1s-v0s)/3.6/t7,'Has dividido entre 3,6 dos veces: la diferencia de velocidades ya estaba en m/s.')],
    pasos:ST(vv('v₀ = '+kv0+' km/h')+' · '+vv('v = '+kv1+' km/h')+' · '+tt('t = '+t7+' s')+' · SI: m/s','factores de conversión: '+fr('1.000 m','1 km')+' · '+fr('1 h','3.600 s')+' · '+FA,vv(kv0+' km/h')+' = '+vv(Z(v0s)+' m/s')+' · '+vv(kv1+' km/h')+' = '+vv(Z(v1s)+' m/s')+' · '+aa('a')+' = '+fr(vv(Z(v1s)+' m/s')+' − '+vv(Z(v0s)+' m/s'),tt(t7+' s')),aa('a = '+Z(a7)),aa(Z(a7)+' m/s²'),'Primero se pasan las dos velocidades a m/s; después, m/s entre s da m/s².')});
  ej.push({n:7,t:'La aceleración',intro:pick(r,['Un coche','Una furgoneta','Una moto'])+' pasa de '+kv0+' km/h a '+kv1+' km/h en '+t7+' s.',aps:[num(e7,1,'Calcula su aceleración en la unidad del Sistema Internacional.')]});
  /* 8 · V/F razonado (0,5) */
  const T8=pick(r,TEO.filter(x=>x[3]>=2).concat(TEOV));
  ej.push({n:8,t:'Verdadero o falso razonado',intro:'«'+T8[0]+'»',aps:[sel({q:'¿Es verdadera o falsa?',pts:.25,opts:VF,sol:T8[1]?0:1,fijo:true,expl:T8[2]}),self('Explica por qué.',.25,T8[2])]});
  /* 9 · Argumentación (1) */
  const G9=pick(r,ARG.concat(ARGV));
  ej.push({n:9,t:'Argumentación',intro:'Un compañero dice: «'+G9[0]+'»',aps:[self('¿Tiene razón? Justifícalo explicando '+G9[1]+'.',1,G9[2]+' <br><b>Autoevaluación:</b> 0 = no identificas el error o no justificas · 1 = identificas el error, pero la justificación es incompleta o tiene fallos · 2 = identificas el error y justificas con el modelo correcto.')]});
  const aps=[];ej.forEach(e=>{e.pts=e.aps.reduce((a,x)=>a+x.pts,0);e.aps.forEach((x,i)=>{x.lab=e.aps.length>1?'abcdefghij'.charAt(i)+') ':'';aps.push(x)})});
  return{code,niv:2,v2:true,ej,aps,max:aps.filter(x=>x.k!=='self').reduce((a,x)=>a+x.pts,0),pself:aps.filter(x=>x.k==='self').reduce((a,x)=>a+x.pts,0)}};
const sg0=XP.simGen;XP.simGen=code=>V2(code)?genV2(code):sg0(code);
/* ---- Niveles: pantalla de entrada, barra, resultado y tarjeta de inicio (sin tocar motor.js) ---- */
const KN=()=>XP.KS+'-niv';
const getN=()=>{try{const v=+localStorage.getItem(KN());return v>=1&&v<=3?v:0}catch(e){return 0}};
const setN=n=>{try{localStorage.setItem(KN(),String(n))}catch(e){}};
const NDES=['','Los mismos 10 ejercicios, con números más sencillos y una 💡 pista en cada apartado. Al final no hay nota: te dice si ya puedes pasar a Tipo examen.',
  'Como el examen real: los mismos ejercicios, con números y trampas de examen. Nota orientativa.',
  'Más difícil que el examen, a propósito: contextos nuevos, la velocidad en km/h dentro del MRU, decimales, frenadas en km/h y afirmaciones trampa. Para cuando Tipo examen ya te sale bien.'];
const AVISO='<p class="fb hint simaviso">El examen real será como el nivel <b>Tipo examen</b>: mezcla ejercicios sencillos, medios y difíciles. Empieza donde estés y ve subiendo: Con ayudas → Tipo examen → Reto.</p>';
(function(){const st=document.createElement('style');st.textContent=
 '.simpista{margin:.45em 0}.simpista>summary{cursor:pointer;color:#0e7490;font-weight:600}.simpista>div{margin-top:.3em;padding:.35em .7em;border-left:3px solid #0e7490;background:rgba(14,116,144,.07)}'+
 '#sim-niv .presets .btn{min-width:9.5em}';document.head.appendChild(st)})();
const se=XP.simEntrada;XP.simEntrada=(cod,viejo)=>{se(cod,viejo);
  const lab=document.querySelector('#app label.exnum'),ini=document.getElementById('sim-ini');if(!lab||!ini)return;
  let n=cod&&(NIV(XP.norm(cod))!==2||V2(XP.norm(cod)))?NIV(XP.norm(cod)):getN();
  const box=document.createElement('div');box.id='sim-niv';box.className='stack';
  box.innerHTML='<p><b>Elige el nivel</b></p><p class="presets">'+[1,2,3].map(i=>'<button type="button" class="btn" data-niv="'+i+'">'+i+' · '+NIVN[i]+'</button>').join('')+'</p><p class="muted" id="sim-niv-d"></p>'+AVISO;
  lab.parentNode.insertBefore(box,lab);
  const pinta=()=>{box.querySelectorAll('[data-niv]').forEach(b=>{const on=+b.dataset.niv===n;b.className='btn'+(on?' pri':'');b.setAttribute('aria-pressed',on?'true':'false')});
    document.getElementById('sim-niv-d').textContent=n?NDES[n]:'Elige un nivel para empezar.';ini.disabled=!n};
  box.querySelectorAll('[data-niv]').forEach(b=>b.onclick=()=>{n=+b.dataset.niv;pinta()});pinta();
  ini.onclick=()=>{if(!n)return;const c0=XP.norm(document.getElementById('sim-cod').value);let c;
    if(V2(c0))n=2;const pf=String(n);if(!c0)c=pf+XP.codigo();else if(NIV(c0)!==2||V2(c0))c=c0;else c=(n===2?'':pf)+c0;
    setN(NIV(c));XP.simSave({c,i:Date.now(),f:null,k:null,r:{}});XP.sim(c)}};
const sv2=XP.simVista;XP.simVista=S=>{sv2(S);try{if(V2(S.c))document.querySelectorAll('#app p.muted').forEach(e=>{if(/^Fórmulas útiles/.test(e.textContent.trim()))e.remove()})}catch(e){}try{
  const n=NIV(S.c),bar=document.querySelector('#app .simbar');
  if(bar){const sp=document.createElement('span');sp.className='muted';sp.innerHTML='Nivel <b>'+n+' · '+NIVN[n]+'</b>';bar.appendChild(sp)}
  const sn=document.querySelector('#app p.simnota');if(!S.k||!sn)return;
  const N=XP.simNota(XP.simGen(S.c),S.r),pc=N.max?Math.round(N.pts*100/N.max):0,card=sn.parentNode,lb=sn.previousElementSibling,ex=sn.nextElementSibling;
  const sube=(m,t)=>{const p=document.createElement('p');p.className='presets';p.innerHTML='<button type="button" class="btn pri" id="sim-sube">'+t+'</button>';card.insertBefore(p,document.getElementById('sim-otro')?document.getElementById('sim-otro').parentNode:null);
    document.getElementById('sim-sube').onclick=()=>{setN(m);XP.simDel();XP.sim()}};
  if(n===1){if(lb)lb.textContent='Tu resultado · nivel 1 · Con ayudas';
    const ok=pc>=80,med=pc>=50;sn.className='simnota simcual';sn.style.fontSize='1.35em';
    sn.innerHTML=ok?'🟢 Dominas este nivel: ya puedes pasar a <b>Tipo examen</b>.':med?'🟡 Vas bien, pero todavía no: repite <b>Con ayudas</b> fijándote en tus fallos.':'🔴 Todavía no: practica en «Practica por tipo» los ejercicios en rojo y vuelve a este nivel.';
    if(ex)ex.textContent='Has acertado '+pc+' % de los puntos que se corrigen aquí (para subir de nivel hace falta un 80 %). Los dibujos y la argumentación los corriges tú con las soluciones de abajo.';
    if(ok)sube(2,'Hacer un simulacro Tipo examen')}
  else if(n===2){if(lb)lb.textContent='Tu nota orientativa · nivel 2 · Tipo examen';
    if(N.nota>=7){const p=document.createElement('p');p.className='fb hint';p.innerHTML='Con esta nota, prueba el <b>Reto</b>: es más difícil que el examen y te ayuda a no confiarte.';card.insertBefore(p,ex||null);sube(3,'Probar el Reto')}}
  else{if(lb)lb.textContent='Tu nota orientativa · nivel 3 · Reto';
    const p=document.createElement('p');p.className='fb hint';p.innerHTML='El Reto es <b>más difícil que el examen a propósito</b>. No compares esta nota con la del examen: úsala para ver qué te falta todavía. Lo que falles aquí, repásalo en «Practica por tipo».';card.insertBefore(p,ex||null)}
 }catch(e){}};
const sc=XP.simCard;XP.simCard=()=>{let h=sc();try{const S=XP.simLoad();if(!S)return h.replace('</h2>','</h2>'+AVISO);const n=NIV(S.c);
  h=h.replace('(código <b>'+S.c+'</b>)','(código <b>'+S.c+'</b>, nivel '+n+' · '+NIVN[n]+')');
  if(n===1&&S.k){const N=XP.simNota(XP.simGen(S.c),S.r),pc=N.max?Math.round(N.pts*100/N.max):0;h=h.replace(/<b>[^<]*\/ 10<\/b>/,'<b>'+(pc>=80?'🟢 listo para pasar a Tipo examen':pc>=50?'🟡 casi: repite este nivel':'🔴 todavía no')+'</b>')}
 }catch(e){}return h};
/* Para la prueba automática (no se usa en la app) */
XP._ud3={gens:{gRef,gDespl,gVm,gKmh2ms,gMs2kmh,gTramos,gMruS,gMruT,gPendSt,gGraf,gAcel,gFrena,gAcelKmh,gPendVt,gTeoria},TEO,GPOOL,ARG};
})();
