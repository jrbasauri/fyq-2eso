/* RP de inicio · banco FyQ UD3 «El movimiento de los cuerpos» · F2a+F2b (20/11/2026): epígrafes 1, 2, 2.1, 3, 3.1, 3.2, 3.3, 4, 4.1, 4.2, 5, 5.1, 5.2 y 6.
   Formato del ítem (patrón rp_mod.js de Mt UD2): {ep, tp, q, o:[{h, p, c, w, ok}×3], pasos, chk}. chk = datos para la prueba independiente (no se muestra).
   Notación de b1–b3: posición azul, tiempo naranja, velocidad morado, distancia recorrida s en negro; × para multiplicar; punto de millares desde 1.000; coma decimal.
   Fuentes: FQ_UD3_Ref1_10.11.26_F3 (solucionario, incidencias), F4 (errores típicos), F5, cálculos de la unidad (B1–B4), Diseno_B4, b1–b4.js. Sin UD1, UD2 ni epígrafes R*. */
(function(root){
'use strict';

/* ================= utilidades (de rp_mod.js de Mt UD2) ================= */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a};
const strip=h=>String(h).replace(/<span class="rpf"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,(m,x,y)=>{const f=z=>/[ +−×]/.test(z.replace(/<[^>]+>/g,''))?'('+z+')':z;return f(x)+'/'+f(y)}).replace(/<[^>]+>/g,'');
/* Opción: h = html, p = texto plano (lo que verifica la prueba), c = código de error, w = por qué está mal, v = valor para exigir que no coincidan */
const TO=(h,c,w,v)=>({h:String(h),p:strip(h),c:c,w:w,v:v!=null?String(v):strip(h)});
/* Crea el ítem. ok = opción correcta, ds = dos distractores. Devuelve null si las tres opciones no son distintas. */
function mk(ep,tp,q,ok,ds,pasos,chk){
  const all=[ok].concat(ds);
  if(all.length!==3||all.some(x=>!x))return null;
  if(new Set(all.map(x=>x.p)).size!==3||new Set(all.map(x=>x.v)).size!==3)return null;
  const o=shuf(all.map((x,i)=>({h:x.h,p:x.p,c:i===0?'ok':x.c,w:i===0?'':x.w,ok:i===0})));
  return{ep:ep,tp:tp,q:q,o:o,pasos:pasos,chk:chk};
}

/* ================= notación de b1–b3 ================= */
const K=(root.APP&&root.APP.colores)||{};
const CP=K.posicion||'#1d4ed8',CT=K.tiempo||'#c2410c',CV=K.velocidad||'#7e22ce',NG='#000';
const pos=h=>'<b style="color:'+CP+'">'+h+'</b>',tt=h=>'<b style="color:'+CT+'">'+h+'</b>',
      vv=h=>'<b style="color:'+CV+'">'+h+'</b>',ss=h=>'<b style="color:'+NG+'">'+h+'</b>';
const VM='v<sub>m</sub>';
const fr=(a,b)=>'<span class="rpf"><i>'+a+'</i><i>'+b+'</i></span>';
/* número en formato español (punto de millares desde 1.000, como Z de b2) */
const Z=(x,d)=>{d=d||0;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');const p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return p.join(',')};
const exacto=(x,d)=>Math.abs(x*Math.pow(10,d)-Math.round(x*Math.pow(10,d)))<1e-9;
const ZA=(x,d)=>(exacto(x,d)?'':'≈ ')+Z(x,d);          /* distractores con redondeo */
const gcd=(a,b)=>{while(b){const t=a%b;a=b;b=t}return a};
const frT=(n,d)=>{const g=gcd(n,d);return fr(n/g,d/g)};   /* fracción reducida, sin color */
const NOMS=['Ana','Luis','Marta','Pablo','Elena','Hugo','Lucía','Daniel'];

/* ================= banco por epígrafe ================= */
const EPS=['1','2','2.1','3','3.1','3.2','3.3','4','4.1','4.2','5','5.1','5.2','6'];
const ETQ={'1':'reposo y movimiento','2':'la posición','2.1':'desplazamiento, trayectoria y distancia','3':'la velocidad','3.1':'velocidad media','3.2':'velocidad instantánea','3.3':'unidades de velocidad',
  '4':'MRU','4.1':'ecuación del MRU','4.2':'gráficas del MRU','5':'la aceleración','5.1':'cálculo de la aceleración','5.2':'problemas con aceleración','6':'gráficas del MRUA'};
const GEN={};
const reg=(ep,tp,f)=>{(GEN[ep]=GEN[ep]||[]).push({tp:tp,f:f})};

/* ---------- 1. Reposo y movimiento (p. 150): depende de la referencia ---------- */
const VEH=[{v:'un autobús',r:'el autobús',s:'la acera'},{v:'un tren',r:'el tren',s:'el andén'},{v:'un coche',r:'el coche',s:'la carretera'}];
const aR=r=>r.indexOf('el ')===0?'al '+r.slice(3):'a '+r;   /* «respecto al coche», «respecto a la acera» */
reg('1','ref',()=>{const x=pick(VEH),aVeh=Math.random()<0.5,R=aVeh?x.r:x.s,AR=aR(R);
  const rep=TO('En reposo','sinref','Estás quieto respecto '+aR(x.r)+', pero tu posición respecto '+aR(x.s)+' cambia: te mueves.'),
        mov=TO('En movimiento','absoluto','Tu posición respecto '+aR(x.r)+' no cambia: estás en reposo respecto a él, aunque te muevas respecto '+aR(x.s)+'.'),
        dep=TO('Depende de lo rápido que vaya','veloc','La rapidez no decide: lo que cuenta es si tu posición cambia respecto a la referencia elegida.');
  return mk('1','ref','Viajas en '+x.v+' en marcha, sin moverte del asiento. Respecto '+AR.replace(/^(al|a) /,'$1 <b>')+'</b>, ¿estás en reposo o en movimiento?',
    aVeh?rep:mov,[aVeh?mov:rep,dep],
    'Fija la referencia: ¿cambia tu posición respecto '+AR+'? Si cambia, estás en movimiento; si no, en reposo.',{k:'ref',aVeh:aVeh})});

reg('1','rel',()=>{const x=pick(VEH),o2=pick([['los árboles','quietos'],['las casas','quietas'],['las farolas','quietas']]),obj=o2[0];
  return mk('1','rel','Desde '+x.v+' en marcha, una pasajera dice que '+obj+' se mueven hacia atrás. ¿Tiene razón?',
    TO('Sí, respecto '+aR(x.r)),
    [TO('No: '+obj+' nunca se mueven','absoluto','Respecto al suelo están '+o2[1]+', pero respecto '+aR(x.r)+' su posición cambia: se mueven.'),
     TO('No: el único que se mueve es '+x.r,'unico','Que '+x.r+' se mueva respecto al suelo no impide que, respecto a él, '+obj+' cambien de posición.')],
    'Reposo y movimiento dependen de la referencia: respecto '+aR(x.r)+', la posición de '+obj+' cambia.',{k:'rel',r:x.r})});

/* ---------- 2. La posición (p. 151): origen y dos coordenadas (F3, incidencia 4) ---------- */
reg('2','coord',()=>mk('2','coord','En un plano, ¿qué hace falta para dar la <b>posición</b> de un punto?',
  TO('Un origen y dos coordenadas'),
  [TO('Solo su distancia al origen','dist','Muchos puntos están a la misma distancia del origen; con la distancia sola no se sabe cuál es.'),
   TO('Un origen y una coordenada','uno','Una coordenada solo sirve sobre una recta; en un plano hacen falta dos: (x, y).')],
  'Se elige un origen y se dan dos coordenadas: (x, y).',{k:'coord'}));

reg('2','misma',()=>{const a=rnd(1,8),b=pick([1,2,3,4,5,6,7,8].filter(z=>z!==a));
  return mk('2','misma','P está en '+pos('('+a+', '+b+')')+' y Q en '+pos('('+b+', '+a+')')+'. Los dos están a la misma distancia del origen. ¿Tienen la misma posición?',
    TO('No: sus coordenadas son distintas'),
    [TO('Sí: están a la misma distancia del origen','dist','La distancia al origen no basta: P y Q son puntos distintos del plano.'),
     TO('Sí: usan los mismos números','nums','El orden importa: ('+a+', '+b+') es x = '+a+', y = '+b+'; ('+b+', '+a+') es otro punto.')],
    'Compara coordenada a coordenada: x '+a+' frente a '+b+'. Si alguna cambia, la posición es otra.',{k:'misma',a:a,b:b})});

reg('2','leer',()=>{const x=rnd(1,8),y=pick([1,2,3,4,5,6,7,8].filter(z=>z!==x));
  return mk('2','leer','Desde el origen, un punto está '+x+' cuadros a la derecha y '+y+' hacia arriba. ¿Cuál es su posición?',
    TO(pos('('+x+', '+y+')')),
    [TO(pos('('+y+', '+x+')'),'orden','Primero va la x (derecha) y después la y (arriba): ('+x+', '+y+'), no al revés.'),
     TO('A '+(x+y)+' cuadros del origen','suma','Sumar los cuadros da la longitud de un camino, no la posición. Hacen falta las dos coordenadas.')],
    'Primero x (a la derecha) y luego y (hacia arriba): ('+x+', '+y+').',{k:'leer',x:x,y:y})});

/* ---------- 2.1. Desplazamiento, trayectoria y distancia recorrida (p. 152) ---------- */
const DEF={tray:['el camino que sigue un cuerpo al moverse','Trayectoria','La trayectoria es el camino entero, no un segmento ni una longitud.'],
           despl:['el segmento que une la posición inicial con la final','Desplazamiento','El desplazamiento es el segmento de inicio a fin, aunque el camino sea otro.'],
           dist:['la longitud del camino que ha seguido un cuerpo','Distancia recorrida','La distancia recorrida es una longitud: la de la trayectoria.']};
reg('2.1','def',()=>{const k=pick(['tray','despl','dist']),otros=['tray','despl','dist'].filter(z=>z!==k);
  return mk('2.1','def','¿Cómo se llama '+DEF[k][0]+'?',TO(DEF[k][1]),otros.map(z=>TO(DEF[z][1],z,DEF[z][2])),
    'Trayectoria: el camino. Desplazamiento: segmento de inicio a fin. Distancia recorrida: longitud del camino.',{k:'def',d:k})});

const LIN=(d,s)=>'Desplazamiento '+Z(d)+' m · distancia '+ss(Z(s)+' m');
reg('2.1','vuelta',()=>{const N=rnd(1,3),L=pick([200,250,300,400]),T=N*L;
  const ds=[TO(LIN(T,T),'igual','Acaba donde salió: inicio y final coinciden y el desplazamiento es 0 m. La que suma es la distancia.'),
            TO(LIN(0,0),'dist0','La distancia recorrida es la longitud del camino: '+N+' × '+L+' = '+Z(T)+' m, aunque vuelva al inicio.')];
  if(N>1)ds.push(TO(LIN(0,L),'unavuelta','Has contado una sola vuelta: son '+N+', así que '+N+' × '+L+' = '+Z(T)+' m.'));
  return mk('2.1','vuelta','Una corredora da '+N+(N>1?' vueltas completas':' vuelta completa')+' a una pista de '+L+' m y acaba donde salió. ¿Desplazamiento y distancia recorrida?',
    TO(LIN(0,T)),shuf(ds).slice(0,2),
    'Datos: '+N+' × '+L+' m; inicio = final. Desplazamiento = 0 m. Distancia: '+ss('s = '+N+' × '+L+' m = '+Z(T)+' m')+'.',{k:'vuelta',N:N,L:L})});

reg('2.1','ida',()=>{const a=50*rnd(4,18),b=50*rnd(2,a/50-2);
  const ds=[TO(LIN(a+b,a+b),'igual','El desplazamiento va de la salida a la llegada: '+a+' − '+b+' = '+(a-b)+' m. Solo la distancia suma la vuelta.'),
            TO(LIN(a+b,a-b),'cruza','Están al revés: la distancia recorrida suma todo lo andado y el desplazamiento solo mide de salida a llegada.'),
            TO(LIN(a-b,a-b),'resta','La distancia recorrida suma ida y vuelta: '+a+' + '+b+' = '+Z(a+b)+' m.')];
  return mk('2.1','ida','Andas '+a+' m en línea recta y vuelves '+b+' m por el mismo camino. ¿Desplazamiento y distancia recorrida?',
    TO(LIN(a-b,a+b)),shuf(ds).slice(0,2),
    'Desplazamiento (salida → llegada): '+a+' − '+b+' = '+(a-b)+' m. Distancia: '+ss('s = '+a+' + '+b+' = '+Z(a+b)+' m')+'.',{k:'ida',a:a,b:b})});

/* ---------- 3. La velocidad (p. 153): comparar rapidez ---------- */
reg('3','pos',()=>{const x=pick(['Dos ciclistas','Dos coches','Dos corredoras']);
  return mk('3','pos',x+' pasan a la vez por el mismo punto. ¿Van igual de rápido?',
    TO('No se sabe: hay que ver cuánto recorre cada uno en un tiempo'),
    [TO('Sí: están en el mismo sitio','pos','Estar en el mismo punto es tener la misma posición, no la misma velocidad.'),
     TO('Sí, si van en el mismo sentido','sentido','El sentido no dice nada de la rapidez: uno puede ir mucho más deprisa que el otro.')],
    'La velocidad compara distancia y tiempo: hay que saber cuánto recorre cada uno en el mismo tiempo.',{k:'pos'})});

reg('3','mismaD',()=>{const n=shuf(NOMS),t1=rnd(8,30),t2=t1+rnd(2,10),aPrim=Math.random()<0.5;
  const A=aPrim?n[0]:n[1],B=aPrim?n[1]:n[0],tA=aPrim?t1:t2,tB=aPrim?t2:t1,rap=aPrim?A:B,len=aPrim?B:A;
  return mk('3','mismaD',A+' tarda '+tt(tA+' min')+' y '+B+' '+tt(tB+' min')+' en hacer el mismo recorrido. ¿Quién va más rápido?',
    TO(rap),
    [TO(len,'mastiempo','Si el recorrido es el mismo, quien tarda menos es más rápido: '+rap+' ('+t1+' min).'),
     TO('Los dos igual','mismad','Recorren lo mismo, pero en tiempos distintos: no van igual de rápido.')],
    'Misma distancia: es más rápido quien emplea menos tiempo ('+t1+' min frente a '+t2+' min).',{k:'mismaD',rap:rap})});

const ESC=[{q:'Una persona camina',v:[4,5,6],t:[2,3]},{q:'Un ciclista va',v:[12,15,16,18,20],t:[2,3]},{q:'Un coche va',v:[60,80,90,100,110],t:[2,3,4]}];
reg('3','enT',()=>{const e=pick(ESC),v=pick(e.v),t=pick(e.t),s=v*t;
  return mk('3','enT',e.q+' a '+vv(v+' km/h')+' durante '+tt(t+' h')+'. ¿Qué distancia recorre?',
    TO(ss(Z(s)+' km')),
    [TO(ss(ZA(v/t,1)+' km'),'divide','A '+v+' km/h recorre '+v+' km en cada hora: en '+t+' h, '+t+' veces más. Se multiplica.',v/t),
     TO(ss(Z(v+t)+' km'),'suma','No se suman km/h y h: son magnitudes distintas. Se multiplica: '+v+' × '+t+'.')],
    'Datos: v = '+vv(v+' km/h')+', t = '+tt(t+' h')+'. Fórmula: s = v × t. Sustituir y resolver: '+ss('s')+' = '+v+' × '+t+' = '+ss(Z(s)+' km')+'.',{k:'enT',v:v,t:t})});

/* ---------- 3.1. Velocidad media (p. 153): vm = s / t; no es la media de las velocidades ---------- */
const ESCM=[{q:'Una persona camina',v:[4,5,6]},{q:'Un ciclista recorre',v:[12,14,16,18,20,24]},{q:'Un coche recorre',v:[60,70,80,90,100,120]}];
reg('3.1','vm',()=>{const e=pick(ESCM),v=pick(e.v),t=pick(v%2?[2,3,4]:[1.5,2,2.5,3,4]),s=v*t;
  return mk('3.1','vm',e.q+' '+ss(Z(s)+' km')+' en '+tt(Z(t,1)+' h')+'. ¿Cuál es su velocidad media?',
    TO(vv(Z(v)+' km/h')),
    [TO(vv(ZA(t/s,3)+' km/h'),'ts','Has dividido el tiempo entre la distancia. Es al revés: '+VM+' = s / t.',t/s),
     TO(vv(Z(s*t,1)+' km/h'),'mult','Multiplicar distancia por tiempo no da una velocidad. Se divide: s / t.')],
    'Datos: '+ss('s = '+Z(s)+' km')+', '+tt('t = '+Z(t,1)+' h')+'. '+VM+' = '+fr(ss('s'),tt('t'))+' = '+fr(ss(Z(s)+' km'),tt(Z(t,1)+' h'))+' = '+vv(Z(v)+' km/h')+'.',{k:'vm',s:s,t:t})});

reg('3.1','tramos',()=>{const car=Math.random()<0.5,L=car?[40,50,60,80,90,100,120]:[10,12,15,18,20,24];
  let v1,v2,t1,t2,s,T,vm,n=0;
  do{v1=pick(L);v2=pick(L);t1=rnd(1,4);t2=rnd(1,4);s=v1*t1+v2*t2;T=t1+t2;vm=s/T}while((v1===v2||t1===t2||!exacto(vm,1))&&++n<80);
  if(n>=80)return null;
  const h=n=>n+(n===1?' hora':' horas');
  return mk('3.1','tramos',(car?'Un coche':'Un ciclista')+' va '+tt(h(t1))+' a '+vv(v1+' km/h')+' y luego '+tt(h(t2))+' a '+vv(v2+' km/h')+'. ¿Cuál es su velocidad media?',
    TO(vv(Z(vm,1)+' km/h')),
    [TO(vv(Z((v1+v2)/2,1)+' km/h'),'media','Eso es la media de las velocidades. Con tiempos distintos no vale: distancia total entre tiempo total.'),
     TO(vv(Z(s/2,1)+' km/h'),'ntramos','Has dividido entre los 2 tramos; hay que dividir entre el tiempo total: '+T+' h.')],
    ss('s = '+v1+' × '+t1+' + '+v2+' × '+t2+' = '+Z(s)+' km')+'; '+tt('t = '+t1+' + '+t2+' = '+T+' h')+'. '+VM+' = '+fr(ss(Z(s)+' km'),tt(T+' h'))+' = '+vv(Z(vm,1)+' km/h')+'.',
    {k:'tramos',v1:v1,t1:t1,v2:v2,t2:t2})});

reg('3.1','concep',()=>mk('3.1','concep','¿Cómo se calcula la <b>velocidad media</b> de un viaje?',
  TO('Distancia total entre tiempo total'),
  [TO('Sumando las velocidades y dividiendo entre su número','media','Eso es la media de las velocidades; solo coincide si todos los tramos duran lo mismo.'),
   TO('Tiempo total entre distancia total','ts','Está al revés: la velocidad media es distancia entre tiempo, '+VM+' = s / t.')],
  VM+' = '+fr(ss('s total'),tt('t total'))+', con s en km y t en h (o s en m y t en s).',{k:'concep'}));

/* ---------- 3.2. Velocidad instantánea (p. 153) ---------- */
reg('3.2','velo',()=>mk('3.2','velo','¿Qué velocidad marca el <b>velocímetro</b> de un coche?',
  TO('La instantánea: la de cada momento'),
  [TO('La media del viaje','media','La media se calcula al final con s / t; la aguja marca la velocidad de cada instante.'),
   TO('La distancia recorrida','cuenta','La distancia la marca el cuentakilómetros, no el velocímetro.')],
  'El velocímetro da la velocidad instantánea; la media se calcula: '+VM+' = s / t.',{k:'velo'}));

reg('3.2','coinc',()=>mk('3.2','coinc','¿Cuándo coinciden la velocidad <b>media</b> y la <b>instantánea</b>?',
  TO('Cuando la velocidad no cambia en todo el recorrido'),
  [TO('Siempre: son lo mismo','siempre','Si el móvil acelera, frena o para, la instantánea cambia y deja de ser igual a la media.'),
   TO('Nunca','nunca','Si la velocidad es constante, la aguja marca siempre lo mismo y eso coincide con la media.')],
  'Solo coinciden si la velocidad es constante (movimiento uniforme).',{k:'coinc'}));

const VIA=[[33,30],[45,30],[40,30],[60,45],[50,40],[35,30],[30,20]];
reg('3.2','viaje',()=>{const x=pick(VIA),s=x[0],tm=x[1],vm=s/(tm/60);if(!exacto(vm,0))return null;
  return mk('3.2','viaje','Un coche hace '+ss(s+' km')+' en '+tt(tm+' min')+' con una parada. Su velocidad media es '+vv(Z(vm)+' km/h')+'. ¿Fue siempre a esa velocidad?',
    TO('No: la instantánea cambió; '+Z(vm)+' km/h es la media'),
    [TO('Sí: la media es su velocidad todo el rato','cte','En la parada su velocidad instantánea fue 0. La media no es la velocidad de cada instante.'),
     TO('No: nunca pasó de '+Z(vm)+' km/h','nunca','Si paró un rato, para tener una media de '+Z(vm)+' km/h tuvo que ir más rápido en otros momentos.')],
    'La media resume el viaje ('+VM+' = s / t); la instantánea cambia: en la parada vale 0.',{k:'viaje',s:s,tm:tm})});

/* ---------- 3.3. Unidades de velocidad (p. 154): factores de conversión; horas y minutos ---------- */
const CHAIN_A=n=>vv(Z(n)+' km/h')+' × '+fr('1.000 m','1 km')+' × '+fr('1 h','3.600 s');
reg('3.3','kmh2ms',()=>{const v=pick([18,36,54,72,90,108]),r=v/3.6,quien=v<=36?'Un ciclista':'Un coche';
  return mk('3.3','kmh2ms',quien+' va a '+vv(v+' km/h')+'. ¿Cuál es su velocidad en <b>m/s</b>?',
    TO(vv(Z(r)+' m/s')),
    shuf([TO(vv(Z(v*3.6,1)+' m/s'),'x36','Has multiplicado por 3,6, que es de m/s a km/h. De km/h a m/s se divide entre 3,6.'),
          TO(vv(Z(v*1000)+' m/s'),'solo1000','Has pasado los km a m, pero faltan las horas a segundos: hay que dividir entre 3.600.'),
          TO(vv(ZA(v/60,2)+' m/s'),'div60','Una hora no son 60 s, son 3.600 s. Y falta pasar los km a m (× 1.000).',v/60)]).slice(0,2),
    CHAIN_A(v)+' = '+fr(Z(v*1000)+' m','3.600 s')+' = '+vv(Z(r)+' m/s')+'.',{k:'kmh2ms',v:v})});

reg('3.3','ms2kmh',()=>{const e=pick([{q:'Una corredora va',v:[3,4,5,6]},{q:'Un ciclista va',v:[5,6,7,8,10]},{q:'Un coche va',v:[15,20,25,30,35]}]),v=pick(e.v),r=v*3.6;
  return mk('3.3','ms2kmh',e.q+' a '+vv(v+' m/s')+'. ¿Cuál es su velocidad en <b>km/h</b>?',
    TO(vv(Z(r,1)+' km/h')),
    [TO(vv(ZA(v/3.6,2)+' km/h'),'div36','Has dividido entre 3,6, que es de km/h a m/s. De m/s a km/h se multiplica por 3,6.',v/3.6),
     TO(vv(Z(v*60)+' km/h'),'x60','Solo has pasado los segundos a minutos. Una hora tiene 3.600 s y un km, 1.000 m: se multiplica por 3,6.')],
    vv(v+' m/s')+' × '+fr('1 km','1.000 m')+' × '+fr('3.600 s','1 h')+' = '+fr(Z(v*3600)+' km','1.000 h')+' = '+vv(Z(r,1)+' km/h')+'.',{k:'ms2kmh',v:v})});

reg('3.3','hmin',()=>{const car=Math.random()<0.5;
  let h,m,v,M,n=0;
  do{h=car?rnd(1,2):1;m=pick([15,20,30,40,45]);v=car?pick([60,72,80,90,100,120]):pick([12,15,16,18,20,24]);M=60*h+m}while((v*M)%60&&++n<80);
  if(n>=80)return null;const s=v*M/60,tH=M/60,g=gcd(M,60);
  const tTxt=exacto(tH,2)?Z(tH,2)+' h':fr(M/g,60/g)+' h';
  const ds=[TO(vv(ZA(s/(h+m/100),1)+' km/h'),'hdec','Has escrito '+h+' h '+m+' min como '+h+','+m+' h. Los minutos se dividen entre 60: '+m+' min = '+frT(m,60)+' h.',s/(h+m/100)),
            TO(vv(ZA(s/M,2)+' km/h'),'enmin','Has dividido entre '+M+' min: así no sale en km/h. Pasa antes el tiempo a horas.',s/M),
            TO(vv(ZA(s/h,1)+' km/h'),'sinmin','Te has olvidado de los '+m+' min: el tiempo es '+h+' h y '+m+' min, no '+h+' h.',s/h)];
  return mk('3.3','hmin',(car?'Un coche':'Un ciclista')+' recorre '+ss(Z(s)+' km')+' en '+tt(h+' h '+m+' min')+'. ¿Cuál es su velocidad media?',
    TO(vv(Z(v)+' km/h')),shuf(ds).slice(0,2),
    tt('t = '+h+' + '+frT(m,60)+' = '+tTxt)+'. '+VM+' = '+(exacto(tH,2)?fr(ss(Z(s)+' km'),tt(tTxt)):ss(Z(s)+' km')+' : '+tt(tTxt)+' = '+fr(Z(s)+' × '+(60/g),String(M/g)))+' = '+vv(Z(v)+' km/h')+'.',{k:'hmin',s:s,h:h,m:m})});

reg('3.3','sign',()=>{const e=pick([{q:'Una persona camina',v:[1,2]},{q:'Un ciclista va',v:[4,5,6,7,8]}]),v=pick(e.v),mU=v===1?'metro':'metros';
  return mk('3.3','sign',e.q+' a '+vv(v+' m/s')+'. ¿Qué significa?',
    TO('Recorre '+v+' '+mU+' en cada segundo'),
    [TO('Tarda '+v+(v===1?' segundo':' segundos')+' en cada metro','inv','Está al revés: m/s son metros en cada segundo, no segundos por metro.'),
     TO('Ha recorrido '+v+' '+mU+' en total','total','La velocidad no dice lo recorrido en total, sino cuánto recorre en cada segundo.')],
    v+' m/s = '+v+' m en cada segundo: en 10 s recorre '+ss(Z(10*v)+' m')+'.',{k:'sign',v:v})});

/* ================= F2b (20/11/2026): epígrafes 4, 4.1, 4.2, 5, 5.1, 5.2 y 6 ================= */
/* Notación de b4.js: aceleración en cian #0e7490 (letra a, valor y m/s²), v₀ y v en morado, t en naranja, s en negro; fracción apilada; signo menos «−» */
const CA=K.aceleracion||'#0e7490';
const aa=h=>'<b style="color:'+CA+'">'+h+'</b>';
const ZM=(x,d)=>(x<0?'−':'')+Z(Math.abs(x),d);                 /* con signo menos tipográfico */
const ZAM=(x,d)=>(exacto(Math.abs(x),d)?'':'≈ ')+ZM(x,d);
const aU=(x,d)=>aa(ZM(x,d)+' m/s²'),aUA=(x,d)=>aa(ZAM(x,d)+' m/s²');
const V0=vv('v₀'),VF=vv('v'),TT=tt('t'),AA=aa('a');
const FA=AA+' = '+fr(VF+' − '+V0,TT);                              /* a = (v − v₀) / t */
/* dos distractores distintos de la correcta y entre sí, elegidos al azar de un conjunto */
const dsDe=(ok,pool)=>{const vis=new Set([ok.v,ok.p]),out=[];shuf(pool).forEach(d=>{if(out.length<2&&!vis.has(d.v)&&!vis.has(d.p)){vis.add(d.v);vis.add(d.p);out.push(d)}});return out};
const mk2=(ep,tp,q,ok,pool,pasos,chk)=>mk(ep,tp,q,ok,dsDe(ok,pool),pasos,chk);
const CH=n=>n===0?vv('0 m/s'):CHAIN_A(n)+' = '+vv(Z(n/3.6)+' m/s');   /* km/h → m/s con factores */

/* ---------- 4. MRU (p. 155): trayectoria recta y velocidad constante. Sin «MRUA» ni «aceleración» (aún no se han dado) ---------- */
reg('4','def',()=>mk('4','def','¿Qué es un <b>MRU</b>?',
  TO('Un movimiento en línea recta con velocidad constante'),
  [TO('Un movimiento en línea recta con velocidad cada vez mayor','mayor','Si la velocidad va aumentando, el movimiento no es uniforme. En el MRU la velocidad no cambia.'),
   TO('Un movimiento con velocidad constante, aunque la trayectoria sea curva','curva','El MRU es rectilíneo: además de velocidad constante, la trayectoria tiene que ser una recta.')],
  'MRU = movimiento rectilíneo uniforme: trayectoria recta y velocidad constante.',{k:'def4'}));

reg('4','estro',()=>{const uni=Math.random()<0.5,x=uni?pick([2,3,4,5,6,8]):pick([1,2]),d=uni?[x,x,x,x]:[x,3*x,5*x,7*x],
  lst=ss(d.map(z=>z+' m').join(', ').replace(/, (\d+ m)$/,' y $1')),
  A='Constante (MRU): recorre lo mismo cada segundo',B='Va aumentando: recorre más cada segundo';
  return mk('4','estro','Un móvil deja una imagen cada segundo. Entre imágenes seguidas hay '+lst+'. ¿Cómo es su velocidad?',
    TO(uni?A:B),
    uni?[TO(B,'aum','Si la velocidad aumentara, las distancias irían creciendo. Aquí son iguales: la velocidad es constante.'),
         TO('Es cero: está en reposo','reposo','En reposo no cambia de posición. Aquí avanza '+x+' m cada segundo.')]
        :[TO(A,'mru','En un MRU las distancias serían iguales. Aquí crecen: la velocidad aumenta.'),
          TO('Va disminuyendo: recorre menos cada segundo','dism','Las distancias crecen, no disminuyen: el móvil gana velocidad.')],
    uni?'Distancias iguales en tiempos iguales: velocidad constante, MRU.':'Las distancias crecen en tiempos iguales: la velocidad aumenta, no es un MRU.',{k:'estro',d:d})});

const MRU_OK=['Un coche por una autopista recta a 100 km/h constantes','Un tren por una vía recta a 90 km/h sin cambiar de velocidad','Una cinta transportadora recta a velocidad constante'];
const MRU_CV=['Un coche dando vueltas a una rotonda a 30 km/h constantes','Una moto en una curva cerrada a 50 km/h constantes'];
const MRU_VA=['Un coche que arranca en un semáforo','Una piedra que cae desde un balcón','Un autobús que frena para parar en la estación'];
reg('4','ejem',()=>{const ok=pick(MRU_OK);
  return mk('4','ejem','¿Cuál de estos movimientos es un <b>MRU</b>?',TO(ok),
    [TO(pick(MRU_CV),'curva','La trayectoria es curva: el MRU es en línea recta, aunque la rapidez no cambie.'),
     TO(pick(MRU_VA),'varia','Su velocidad cambia: no es uniforme. En el MRU la velocidad es constante.')],
    'MRU: línea recta y velocidad constante. Comprueba las dos cosas.',{k:'ejem',ok:ok})});

/* ---------- 4.1. Ecuación del MRU (p. 156): s = v × t; t = s / v ---------- */
const TRI={si:{u:'m',tu:'s',vu:'m/s',F:[['Una moto',[10,15,20,25]],['Un ciclista',[5,6,8,10]],['Un tren',[20,25,30,40]]],ts:[4,5,8,10,12]},
           km:{u:'km',tu:'h',vu:'km/h',F:[['Un coche',[60,80,90,100,120]],['Un tren',[60,80,90,100,120]],['Un ciclista',[12,15,20,24]]],ts:[1.5,2,2.5,3,4]}};
reg('4.1','tiempo',()=>{const S=TRI[pick(['si','km'])],e=pick(S.F),v=pick(e[1]),t=pick(S.ts),s=v*t;
  return mk('4.1','tiempo',e[0]+' va en MRU a '+vv(Z(v)+' '+S.vu)+' y recorre '+ss(Z(s,1)+' '+S.u)+'. ¿Cuánto tiempo tarda?',
    TO(tt(Z(t,1)+' '+S.tu)),
    [TO(tt(Z(s*v,1)+' '+S.tu),'mult','Multiplicar s por v no da un tiempo. El tiempo es la distancia entre la velocidad: t = s / v.'),
     TO(tt(ZA(v/s,3)+' '+S.tu),'inv','Has dividido al revés: v / s. El tiempo es s / v.',v/s)],
    'Datos: '+vv('v = '+Z(v)+' '+S.vu)+', '+ss('s = '+Z(s,1)+' '+S.u)+'. Fórmula: '+TT+' = '+fr(ss('s'),vv('v'))+'. Sustituir: '+TT+' = '+fr(ss(Z(s,1)+' '+S.u),vv(Z(v)+' '+S.vu))+'. Resolver: '+tt('t = '+Z(t,1)+' '+S.tu)+'.',
    {k:'t41',v:v,s:s,u:S.tu})});

reg('4.1','dist',()=>{const e=pick([['Un tren',[20,25,30,40]],['Una moto',[10,15,20,25]],['Un ciclista',[5,6,8,10]],['Un coche',[10,15,20,25,30]]]),v=pick(e[1]),t=pick([5,10,12,20,30,40]),s=v*t;
  return mk('4.1','dist',e[0]+' va en MRU a '+vv(v+' m/s')+' durante '+tt(t+' s')+'. ¿Qué distancia recorre?',
    TO(ss(Z(s)+' m')),
    [TO(ss(ZA(v/t,2)+' m'),'divide','A '+v+' m/s recorre '+v+' m en cada segundo: en '+t+' s, '+t+' veces más. Se multiplica.',v/t),
     TO(ss(Z(v+t)+' m'),'suma','No se suman m/s y s: son magnitudes distintas. Se multiplica: '+v+' × '+t+'.')],
    'Datos: '+vv('v = '+v+' m/s')+', '+tt('t = '+t+' s')+'. Fórmula: '+ss('s')+' = '+vv('v')+' × '+TT+'. Sustituir: '+ss('s')+' = '+vv(v+' m/s')+' × '+tt(t+' s')+'. Resolver: '+ss('s = '+Z(s)+' m')+'.',
    {k:'d41',v:v,t:t})});

reg('4.1','total',()=>{const v=pick([60,80,90,100,120]),t1=pick([1,1.5,2,2.5]),t2=pick([0.5,1,1.5,2].filter(z=>z!==t1));
  const s1=v*t1,s2=v*t2,s=s1+s2,t=t1+t2;
  return mk('4.1','total',pick(['Un tren','Un coche'])+' va en MRU a '+vv(v+' km/h')+'. Recorre '+ss(Z(s1,1)+' km')+' y después '+ss(Z(s2,1)+' km')+' más. ¿Cuánto tarda en total?',
    TO(tt(Z(t,1)+' h')),
    [TO(tt(Z(t1,1)+' h'),'primero','Eso es solo el primer tramo. Suma las dos distancias, '+Z(s1,1)+' + '+Z(s2,1)+' = '+Z(s,1)+' km, y divide entre v.'),
     TO(tt(Z(s*v)+' h'),'mult','Multiplicar la distancia por la velocidad no da un tiempo. El tiempo es s / v.')],
    'Datos: '+vv('v = '+v+' km/h')+'; '+ss('s = '+Z(s1,1)+' + '+Z(s2,1)+' = '+Z(s,1)+' km')+'. Fórmula: '+TT+' = '+fr(ss('s'),vv('v'))+'. Sustituir: '+TT+' = '+fr(ss(Z(s,1)+' km'),vv(v+' km/h'))+'. Resolver: '+tt('t = '+Z(t,1)+' h')+'.',
    {k:'tot41',v:v,s1:s1,s2:s2})});

reg('4.1','form',()=>{const dist=Math.random()<0.5;
  if(dist)return mk('4.1','form','¿Qué fórmula da la <b>distancia</b> recorrida en un MRU?',
    TO(ss('s')+' = '+vv('v')+' × '+TT),
    [TO(ss('s')+' = '+fr(vv('v'),TT),'divide','Dividir v entre t no da una distancia. Con 10 m/s y 2 s son 20 m: se multiplica.'),
     TO(ss('s')+' = '+vv('v')+' + '+TT,'suma','No se suman m/s y s. Con 10 m/s y 2 s la distancia son 20 m = v × t.')],
    'En un MRU la distancia es proporcional al tiempo: '+ss('s')+' = '+vv('v')+' × '+TT+'.',{k:'form',d:1});
  return mk('4.1','form','¿Qué fórmula da el <b>tiempo</b> en un MRU?',
    TO(TT+' = '+fr(ss('s'),vv('v'))),
    [TO(TT+' = '+ss('s')+' × '+vv('v'),'mult','Con s = 100 m y v = 10 m/s el tiempo son 10 s, no 1.000: se divide.'),
     TO(TT+' = '+fr(vv('v'),ss('s')),'inv','Con s = 100 m y v = 10 m/s saldría 0,1: el tiempo es s / v = 10 s.')],
    'Se despeja el tiempo de '+ss('s')+' = '+vv('v')+' × '+TT+': '+TT+' = '+fr(ss('s'),vv('v'))+'.',{k:'form',d:0})});

reg('4.1','prop',()=>{const k=pick([2,3]),W=k===2?['duplica','la mitad']:['triplica','la tercera parte'];
  return mk('4.1','prop','En un MRU, si el tiempo se '+W[0]+', ¿qué pasa con la distancia recorrida?',
    TO('Se '+W[0]+': s es proporcional a t'),
    [TO('Se reduce a '+W[1],'inv','Con más tiempo y la misma velocidad recorre más, no menos: s = v × t crece con t.'),
     TO('No cambia','igual','La velocidad es la misma, pero con más tiempo recorre más distancia: s = v × t.')],
    'La distancia es proporcional al tiempo: s = v × t. Si t se '+W[0]+', s también.',{k:'prop',n:k})});

/* ---------- 4.2. Gráficas del MRU (pp. 157-158): s-t recta inclinada, v-t recta horizontal, pendiente = velocidad ---------- */
reg('4.2','forma',()=>{const st=Math.random()<0.5;
  if(st)return mk('4.2','forma','Un móvil va en MRU. ¿Cómo es su gráfica <b>s-t</b>?',
    TO('Una recta inclinada'),
    [TO('Una recta horizontal','hor','La horizontal en la s-t es reposo: la posición no cambia. Con velocidad constante, s crece con t en línea recta.'),
     TO('Una curva','curva','En un MRU la distancia crece lo mismo cada segundo: la s-t es una recta, no una curva.')],
    'v constante: s crece lo mismo en cada segundo, así que la s-t es una recta inclinada.',{k:'forma42',ax:'st'});
  return mk('4.2','forma','Un móvil va en MRU. ¿Cómo es su gráfica <b>v-t</b>?',
    TO('Una recta horizontal'),
    [TO('Una recta inclinada','incl','La v-t inclinada es de un movimiento que cambia de velocidad. En el MRU la velocidad es siempre la misma.'),
     TO('Una curva','curva','En la v-t del MRU la velocidad no cambia: no hay curva, sino una recta horizontal.')],
    'v constante: la v-t es una recta horizontal, a la altura de la velocidad.',{k:'forma42',ax:'vt'})});

reg('4.2','pend',()=>{const si=Math.random()<0.5,S=si?{u:'m',tu:'s',vu:'m/s',V:[2,3,4,5,6,8,10],T:[2,3,4,5]}:{u:'km',tu:'h',vu:'km/h',V:[30,40,50,60,90],T:[2,3,4]},v=pick(S.V),t=pick(S.T),s=v*t;
  return mk('4.2','pend','En un MRU, la gráfica s-t es una recta por el origen y por el punto ('+tt(t+' '+S.tu)+', '+ss(s+' '+S.u)+'). ¿Qué velocidad lleva?',
    TO(vv(Z(v)+' '+S.vu)),
    [TO(vv(Z(s)+' '+S.vu),'lee',s+' es la distancia (eje s), no la velocidad. La velocidad es la pendiente: s / t.'),
     TO(vv(ZA(t/s,3)+' '+S.vu),'inv','Has dividido al revés. La pendiente de la s-t es s / t.',t/s)],
    'Datos: '+tt('t = '+t+' '+S.tu)+', '+ss('s = '+s+' '+S.u)+'. Fórmula: '+vv('v')+' = '+fr(ss('s'),TT)+' (pendiente). Sustituir: '+vv('v')+' = '+fr(ss(s+' '+S.u),tt(t+' '+S.tu))+'. Resolver: '+vv('v = '+Z(v)+' '+S.vu)+'.',
    {k:'pend42',s:s,t:t,u:S.vu})});

reg('4.2','horiz',()=>{const st=Math.random()<0.5,v=pick([4,5,6,8,10,12,15,20]);
  if(!st)return mk('4.2','horiz','En una gráfica <b>v-t</b> hay una recta horizontal a '+vv(v+' m/s')+'. ¿Qué hace el móvil?',
    TO('Va con velocidad constante de '+v+' m/s'),
    [TO('Está parado','reposo','Parado sería v = 0. Aquí la velocidad es '+v+' m/s y no cambia: avanza con velocidad constante.'),
     TO('Va cada vez más rápido','mas','Si fuera cada vez más rápido, la recta subiría. Horizontal: la velocidad no cambia.')],
    'En la v-t, la altura es la velocidad: horizontal = velocidad constante (MRU).',{k:'horiz',ax:'vt',v:v});
  return mk('4.2','horiz','En una gráfica <b>s-t</b> hay una recta horizontal. ¿Qué hace el móvil?',
    TO('Está en reposo: su posición no cambia'),
    [TO('Va con velocidad constante','mru','Con velocidad constante la recta de la s-t sube. Horizontal: la posición no cambia.'),
     TO('Va cada vez más rápido','mas','Si fuera cada vez más rápido, la s-t se curvaría hacia arriba. Horizontal: no se mueve.')],
    'En la s-t, la altura es la posición: horizontal = la posición no cambia, reposo.',{k:'horiz',ax:'st'})});

/* ---------- 5. Aceleración (p. 159): concepto, unidad y signo (solo m/s) ---------- */
reg('5','def',()=>mk('5','def','¿Qué mide la <b>aceleración</b>?',
  TO('Lo rápido que cambia la velocidad'),
  [TO('Lo rápido que va el móvil','veloc','Eso es la velocidad. La aceleración mide cuánto cambia la velocidad en cada segundo.'),
   TO('La distancia que recorre en cada segundo','dist','Eso es la velocidad (m/s). La aceleración mide cuánto cambia la velocidad.')],
  'La aceleración es el cambio de velocidad en cada segundo.',{k:'def5'}));

reg('5','unid',()=>mk('5','unid','En el SI, ¿en qué unidad se mide la <b>aceleración</b>?',
  TO(aa('m/s²')),
  [TO(vv('m/s'),'vel','m/s es la unidad de la velocidad. La aceleración es cuánto cambia esa velocidad en cada segundo: m/s².'),
   TO('s/m²','inv','Está al revés: son metros por segundo en cada segundo, m/s².')],
  'Aceleración = (m/s) en cada segundo = m/s².',{k:'unid5'}));

reg('5','signif',()=>{const a=pick([2,3,4,5]);
  return mk('5','signif','Un coche tiene una aceleración de '+aa(a+' m/s²')+'. ¿Qué significa?',
    TO('Su velocidad cambia '+a+' m/s en cada segundo'),
    [TO('Recorre '+a+' metros en cada segundo','vel','Eso sería una velocidad de '+a+' m/s. Con '+a+' m/s² la velocidad cambia '+a+' m/s cada segundo.'),
     TO('Va a '+a+' m/s','cte',a+' m/s² no es una velocidad: indica cuánto cambia la velocidad en cada segundo.')],
    a+' m/s² = la velocidad cambia '+a+' m/s en cada segundo: de 0 a '+a+' m/s en 1 s, a '+(2*a)+' m/s en 2 s.',{k:'signif',a:a})});

reg('5','cero',()=>{const V=pick([90,100,120]);
  return mk('5','cero','Un coche va por una autopista recta a '+vv(V+' km/h')+' constantes. ¿Cuál es su aceleración?',
    TO('0: su velocidad no cambia'),
    [TO('Muy grande, porque va muy rápido','rapido','La aceleración no mide lo rápido que va, sino cuánto cambia la velocidad. Aquí no cambia.'),
     TO('0, porque está parado','parado','No está parado: va a '+V+' km/h. La aceleración es 0 porque su velocidad no cambia.')],
    'Velocidad constante: no cambia, así que la aceleración vale 0, vaya rápido o despacio.',{k:'cero'})});

reg('5','signo',()=>{const P=pick([[10,20],[5,15],[8,14],[12,24]]),acelera=Math.random()<0.5,v0=acelera?P[0]:P[1],v=acelera?P[1]:P[0];
  return mk('5','signo','Un coche avanza y su velocidad pasa de '+vv(v0+' m/s')+' a '+vv(v+' m/s')+'. ¿Cómo es su aceleración?',
    TO(acelera?'Positiva: gana velocidad':'Negativa: pierde velocidad'),
    [TO(acelera?'Negativa: pierde velocidad':'Positiva: gana velocidad','signo',acelera?'Negativa sería perder velocidad. Aquí la velocidad sube: aceleración positiva.':'Positiva sería ganar velocidad. Aquí la velocidad baja: aceleración negativa.'),
     TO('Cero','cero','La velocidad cambia (de '+v0+' a '+v+' m/s), así que la aceleración no es 0.')],
    acelera?'La velocidad aumenta: a > 0 (acelera).':'La velocidad disminuye: a < 0 (frena).',{k:'signo5',v0:v0,v:v})});

/* ---------- 5.1. a = (v − v₀) / t (p. 159) ---------- */
reg('5.1','formula',()=>mk('5.1','formula','¿Cuál es la fórmula de la <b>aceleración</b>?',
  TO(FA),
  [TO(AA+' = '+fr(VF,TT),'sinv0','Falta restar la velocidad inicial: la aceleración es el cambio de velocidad, v − v₀, entre el tiempo.'),
   TO(AA+' = '+fr(VF+' + '+V0,TT),'suma','La aceleración es cuánto cambia la velocidad: se resta, v − v₀, no se suma.')],
  FA+', con v₀ la velocidad inicial y v la final.',{k:'formula'}));

const V51=[{q:'Un coche',v0:[0,5,10,15],a:[1,1.5,2,2.5,3],t:[4,5,6,8,10],max:30},{q:'Una moto',v0:[0,5,10],a:[2,2.5,3,4],t:[3,4,5,6],max:30},{q:'Un ciclista',v0:[0,2,4,5],a:[0.5,1,1.5,2],t:[3,4,5,6],max:12}];
reg('5.1','acel',()=>{let e,v0,a,t,v,n=0;
  const mal=()=>!Number.isInteger(v)||v>e.max;
  do{e=pick(V51);v0=pick(e.v0);a=pick(e.a);t=pick(e.t);v=v0+a*t}while(mal()&&++n<200);
  if(mal())return null;
  const pool=[TO(aUA((v-v0)*t,1),'mult','Has multiplicado por t. La aceleración se obtiene dividiendo: (v − v₀) / t.'),
              TO(aU(-a,1),'signo','Has restado al revés (v₀ − v). Si gana velocidad, la aceleración es positiva.')];
  if(v0>0){pool.push(TO(aUA(v/t,1),'sinv0','Has dividido solo v entre t y has olvidado v₀. Hay que restar: v − v₀.'));
           pool.push(TO(aUA((v+v0)/t,1),'suma','No se suman las velocidades: la aceleración usa su diferencia, v − v₀.'))}
  return mk2('5.1','acel',e.q+(v0===0?' arranca y alcanza '+vv(v+' m/s'):' pasa de '+vv(v0+' m/s')+' a '+vv(v+' m/s'))+' en '+tt(t+' s')+'. ¿Qué aceleración tiene?',
    TO(aU(a,1)),pool,
    'Datos: '+vv('v₀ = '+v0+' m/s')+', '+vv('v = '+v+' m/s')+', '+tt('t = '+t+' s')+'. Fórmula: '+FA+'. Sustituir: '+AA+' = '+fr(vv(v+' m/s')+' − '+vv(v0+' m/s'),tt(t+' s'))+'. Resolver: '+aU(a,1)+'.',
    {k:'acel',v0:v0,v:v,t:t})});

const F51=[{q:'Un coche',a:[1.5,2,2.5,3,4,5],t:[2,3,4,5,6],v:[0,0,5,8],max:30},{q:'Una moto',a:[2,2.5,3,4],t:[3,4,5],v:[0,0,4],max:30},{q:'Un ciclista',a:[0.5,1,1.5,2],t:[2,3,4,5],v:[0,0,2],max:12}];
reg('5.1','frena',()=>{let e,v0,a,t,v,n=0;
  const mal=()=>!Number.isInteger(v0)||v0>e.max;
  do{e=pick(F51);a=pick(e.a);t=pick(e.t);v=pick(e.v);v0=v+a*t}while(mal()&&++n<200);
  if(mal())return null;
  const pool=[TO(aU(a,1),'signo','Si frena, pierde velocidad y la aceleración es negativa. Has dado el signo contrario.'),
              TO(aUA(v/t,1),'sinv0','Has usado solo v y has olvidado v₀. Hay que restar: v − v₀.'),
              TO(aUA((v+v0)/t,1),'suma','No se suman las velocidades: la aceleración usa su diferencia, v − v₀.')];
  return mk2('5.1','frena',e.q+' va a '+vv(v0+' m/s')+' y frena '+(v===0?'hasta parar':'hasta '+vv(v+' m/s'))+' en '+tt(t+' s')+'. ¿Qué aceleración tiene?',
    TO(aU(-a,1)),pool,
    'Datos: '+vv('v₀ = '+v0+' m/s')+', '+vv('v = '+v+' m/s')+', '+tt('t = '+t+' s')+'. Fórmula: '+FA+'. Sustituir: '+AA+' = '+fr(vv(v+' m/s')+' − '+vv(v0+' m/s'),tt(t+' s'))+'. Resolver: '+aU(-a,1)+' (negativa: pierde velocidad).',
    {k:'acel',v0:v0,v:v,t:t})});

reg('5.1','tabla',()=>{const st=pick([1,2,3,4,5]),sg=Math.random()<0.5?1:-1,v0=sg>0?pick([0,2,4,6,8,10]):pick([16,18,20,22,24,26]),L=[0,1,2,3].map(k=>v0+sg*st*k),a=sg*st;
  const pool=[TO(vv(st+' m/s'),'unid','m/s es unidad de velocidad. La aceleración (cambio de velocidad en cada segundo) se da en m/s².'),
              TO(aU(L[3],0),'leev','Has leído la última velocidad como aceleración. Hay que ver cuánto cambia la velocidad en cada segundo.'),
              TO(aU(-a,0),'signo','El signo está al revés: si la velocidad sube, la aceleración es positiva; si baja, negativa.')];
  return mk2('5.1','tabla','El velocímetro marca '+vv(L.slice(0,3).join(', ')+' y '+L[3]+' m/s')+' en segundos seguidos. ¿Qué aceleración tiene?',
    TO(aU(a,0)),pool,
    'Datos: '+vv('v₀ = '+L[0]+' m/s')+', '+vv('v = '+L[3]+' m/s')+', '+tt('t = 3 s')+' (de la primera a la última lectura hay 3 s). Fórmula: '+FA+'. Sustituir: '+AA+' = '+fr(vv(L[3]+' m/s')+' − '+vv(L[0]+' m/s'),tt('3 s'))+'. Resolver: '+aU(a,0)+'.',
    {k:'tabla',vs:L})});

/* ---------- 5.2. Problemas con aceleración (p. 160): km/h → m/s antes de dividir entre segundos ---------- */
reg('5.2','kmh',()=>{let i,j,t,a,n=0;
  const mal=()=>i===j||!exacto(a,1);
  do{i=rnd(0,6);j=rnd(0,6);t=pick([2,4,5,10]);a=5*(j-i)/t}while(mal()&&++n<300);
  if(mal())return null;
  const V0=18*i,V=18*j;
  const pool=[TO(aUA((V-V0)/t,1),'mezcla','Has dividido km/h entre s sin pasar a m/s: sale km/h por segundo, no m/s². Convierte antes.'),
              TO(aUA(3.6*(V-V0)/t,1),'x36','Has multiplicado por 3,6, que es de m/s a km/h. De km/h a m/s se divide entre 3,6.'),
              TO(aU(-a,1),'signo','Revisa el signo: si gana velocidad es positiva y si pierde, negativa.')];
  if(V0>0)pool.push(TO(aUA(V/3.6/t,1),'sinv0','Falta restar v₀: la aceleración usa v − v₀.'));
  return mk2('5.2','kmh','Un coche '+(V0===0?'arranca y alcanza '+vv(V+' km/h'):'pasa de '+vv(V0+' km/h')+' a '+vv(V+' km/h'))+' en '+tt(t+' s')+'. ¿Qué aceleración tiene, en m/s²?',
    TO(aU(a,1)),pool,
    'Datos: '+vv('v₀')+' = '+CH(V0)+'; '+VF+' = '+CH(V)+'; '+tt('t = '+t+' s')+'. Fórmula: '+FA+'. Sustituir: '+AA+' = '+fr(vv(Z(V/3.6)+' m/s')+' − '+vv(Z(V0/3.6)+' m/s'),tt(t+' s'))+'. Resolver: '+aU(a,1)+'.',
    {k:'kmh52',V0:V0,V:V,t:t})});

reg('5.2','frenaV',()=>{let V0,t,n=0,a;
  const mal=()=>!exacto(a,1);
  do{V0=pick([36,54,72,90,108]);t=pick([2,3,4,5,6,8,10]);a=V0/3.6/t}while(mal()&&++n<300);
  if(mal())return null;
  const pool=[TO(aU(a,1),'signo','Si frena, pierde velocidad: la aceleración es negativa. Has dado el signo contrario.'),
              TO(aUA(-V0/t,1),'mezcla','Has dividido km/h entre s sin pasar a m/s. Pasa antes '+V0+' km/h a '+Z(V0/3.6)+' m/s.'),
              TO(aUA(-3.6*V0/t,1),'x36','Has multiplicado por 3,6, que es de m/s a km/h. De km/h a m/s se divide entre 3,6.')];
  return mk2('5.2','frenaV','Un coche circula a '+vv(V0+' km/h')+' y frena hasta parar en '+tt(t+' s')+'. ¿Qué aceleración tiene, en m/s²?',
    TO(aU(-a,1)),pool,
    'Datos: '+vv('v₀')+' = '+CH(V0)+'; '+vv('v = 0 m/s')+' (se para); '+tt('t = '+t+' s')+'. Fórmula: '+FA+'. Sustituir: '+AA+' = '+fr(vv('0 m/s')+' − '+vv(Z(V0/3.6)+' m/s'),tt(t+' s'))+'. Resolver: '+aU(-a,1)+' (negativa: frena).',
    {k:'frenaV',V0:V0,t:t})});

reg('5.2','conv',()=>mk('5.2','conv','Para dar la aceleración en <b>m/s²</b>, con v en km/h y t en s, ¿qué haces primero?',
  TO('Pasar las velocidades de km/h a m/s'),
  [TO('Nada: km/h entre s ya da m/s²','mezcla','km/h entre s da km/h por segundo, no m/s². Hay que pasar antes las velocidades a m/s.'),
   TO('Pasar los segundos a horas','horas','Saldría en km/h², no en m/s². Lo que se convierte son las velocidades, a m/s.')],
  'Antes de dividir: km/h → m/s con factores de conversión (÷ 3,6). Después, a = (v − v₀) / t.',{k:'conv'}));

reg('5.2','plaus',()=>{let V,t,n=0,a;
  const mal=()=>!exacto(a,1);
  do{V=pick([36,72,108]);t=pick([4,5,10]);a=V/3.6/t}while(mal()&&++n<100);
  if(mal())return null;
  return mk('5.2','plaus','Un coche pasa de 0 a '+vv(V+' km/h')+' en '+tt(t+' s')+'. Un alumno obtiene '+aa(Z(V/t,1)+' m/s²')+'. ¿Qué ha hecho mal?',
    TO('No pasó km/h a m/s: la correcta es '+aU(a,1)),
    [TO('Nada: '+Z(V)+' / '+t+' = '+Z(V/t,1)+' m/s² está bien','nada','Falta convertir: '+V+' km/h son '+Z(V/3.6)+' m/s. Dividir km/h entre s no da m/s².'),
     TO('Debía multiplicar por '+t+', no dividir','mult','La aceleración es un cambio de velocidad entre el tiempo: se divide. El fallo es no convertir antes km/h a m/s.')],
    CH(V)+'; '+AA+' = '+fr(vv(Z(V/3.6)+' m/s'),tt(t+' s'))+' = '+aU(a,1)+'.',{k:'plaus',V:V,t:t})});

/* ---------- 6. Gráficas del MRUA (p. 161): v-t recta inclinada, s-t curva; pendiente de la v-t = aceleración ---------- */
reg('6','forma',()=>{const st=Math.random()<0.5;
  if(st)return mk('6','forma','Un coche arranca con aceleración constante. ¿Cómo es su gráfica <b>s-t</b>?',
    TO('Una curva'),
    [TO('Una recta inclinada','recta','La recta inclinada en la s-t es de velocidad constante (MRU). Si la velocidad aumenta, la s-t se curva.'),
     TO('Una recta horizontal','hor','La horizontal en la s-t es reposo. Este coche se mueve cada vez más deprisa: la s-t se curva.')],
    'Con aceleración constante, la s-t es una curva (parábola) que sube cada vez más.',{k:'forma6',ax:'st'});
  return mk('6','forma','Un coche arranca con aceleración constante. ¿Cómo es su gráfica <b>v-t</b>?',
    TO('Una recta inclinada'),
    [TO('Una recta horizontal','hor','La v-t horizontal es velocidad constante (MRU). Aquí la velocidad aumenta: la recta sube.'),
     TO('Una curva','curva','Con aceleración constante la velocidad crece lo mismo cada segundo: la v-t es una recta inclinada.')],
    'Con aceleración constante, la v-t es una recta inclinada: su pendiente es la aceleración.',{k:'forma6',ax:'vt'})});

reg('6','pend',()=>{let v0,a,t,v,n=0;
  const mal=()=>!Number.isInteger(v)||v<0||v>60;
  do{const dec=Math.random()<0.25;a=pick([1,2,2.5,3,4,5])*(dec?-1:1);t=pick([2,4,5,6,8]);v0=dec?pick([20,25,30,35,40]):pick([0,0,2,4,6]);v=v0+a*t}while(mal()&&++n<300);
  if(mal())return null;
  const pool=[TO(aa(Z(v)+' m/s²'),'lee','Has leído la velocidad final como aceleración. La aceleración es la pendiente: (v − v₀) / t.'),
              TO(aUA(t/(v-v0),2),'inv','Has dividido al revés. La pendiente es (v − v₀) / t.'),
              TO(aU(-a,1),'signo','Revisa el signo: si la recta sube, la aceleración es positiva; si baja, negativa.')];
  if(v0>0)pool.push(TO(aUA(v/t,1),'sinv0','Has dividido solo v entre t y has olvidado v₀. Hay que restar: v − v₀.'));
  return mk2('6','pend','En una gráfica v-t, una recta va de ('+tt('0 s')+', '+vv(v0+' m/s')+') a ('+tt(t+' s')+', '+vv(v+' m/s')+'). ¿Qué aceleración tiene?',
    TO(aU(a,1)),pool,
    'Datos: '+vv('v₀ = '+v0+' m/s')+', '+vv('v = '+v+' m/s')+', '+tt('t = '+t+' s')+'. Fórmula: '+FA+' (pendiente de la v-t). Sustituir: '+AA+' = '+fr(vv(v+' m/s')+' − '+vv(v0+' m/s'),tt(t+' s'))+'. Resolver: '+aU(a,1)+'.',
    {k:'pend6',v0:v0,v:v,t:t})});

reg('6','mas',()=>{const N=pick([['A','B'],['P','Q']]),r=Math.random()<0.5,A=N[0],B=N[1],rap=r?A:B,len=r?B:A;
  return mk('6','mas','Dos motos salen del reposo. En la gráfica v-t, la recta de '+A+' está '+(r?'más':'menos')+' inclinada que la de '+B+'. ¿Cuál acelera más?',
    TO(rap+': su recta es más inclinada'),
    [TO(len+': su recta es menos inclinada','inv','La pendiente de la v-t es la aceleración: a más inclinación, más aceleración.'),
     TO('Las dos igual: las dos son rectas','igual','Que sean rectas dice que la aceleración es constante, no que sea igual. La más inclinada tiene más.')],
    'Pendiente de la v-t = aceleración: la recta más inclinada acelera más.',{k:'mas',rap:rap})});

reg('6','estela',()=>{const ar=Math.random()<0.5;
  return mk('6','estela',ar?'Un coche arranca con aceleración constante y deja una imagen cada segundo. ¿Cómo es la distancia entre imágenes?'
                          :'Un coche frena con aceleración constante hasta parar y deja una imagen cada segundo. ¿Cómo es la distancia entre imágenes?',
    TO(ar?'Cada vez mayor':'Cada vez menor'),
    [TO(ar?'Cada vez menor':'Cada vez mayor',ar?'menor':'mayor',ar?'Disminuiría si frenase. Al arrancar gana velocidad: recorre más cada segundo.':'Aumentaría si acelerase. Al frenar pierde velocidad: recorre menos cada segundo.'),
     TO('Siempre la misma','igual','Eso ocurre con velocidad constante (MRU). Aquí la velocidad cambia, y la distancia entre imágenes también.')],
    ar?'Acelera: la velocidad aumenta y recorre más en cada segundo.':'Frena: la velocidad disminuye y recorre menos en cada segundo.',{k:'estela',ar:ar})});

/* ===== Clasificación para el modelo de tiempo del motor (rec / c1 / c2). Lo no listado cuenta como c1 ===== */
const TCLS={'1|ref':'rec','1|rel':'rec','2|coord':'rec','2|misma':'rec','2|leer':'rec','2.1|def':'rec','3|pos':'rec','3|mismaD':'rec',
  '3.1|concep':'rec','3.2|velo':'rec','3.2|coinc':'rec','3.2|viaje':'rec','3.3|sign':'rec',
  '2.1|vuelta':'c1','2.1|ida':'c1','3|enT':'c1','3.1|vm':'c1','3.3|kmh2ms':'c1','3.3|ms2kmh':'c1',
  '3.1|tramos':'c2','3.3|hmin':'c2',
  '4|def':'rec','4|estro':'rec','4|ejem':'rec','4.1|tiempo':'c1','4.1|dist':'c1','4.1|total':'c2','4.1|form':'rec','4.1|prop':'rec',
  '4.2|forma':'rec','4.2|pend':'c1','4.2|horiz':'rec','5|def':'rec','5|unid':'rec','5|signif':'rec','5|cero':'rec','5|signo':'rec',
  '5.1|formula':'rec','5.1|acel':'c1','5.1|frena':'c1','5.1|tabla':'c1','5.2|kmh':'c2','5.2|frenaV':'c2','5.2|conv':'rec','5.2|plaus':'rec',
  '6|forma':'rec','6|pend':'c1','6|mas':'rec','6|estela':'rec'};

const API={EPS:EPS,ETQ:ETQ,GEN:GEN,TCLS:TCLS,pick:pick,shuf:shuf};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
