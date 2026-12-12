/* Deberes de la UD3 «El movimiento de los cuerpos» (FyQ 2.º ESO). Deberes 1 (d1): Ep. 1, 2, 2.1, 3, 3.1, 3.2 y 3.3.
   Diseño: claude/FQ_UD3_Deberes1_26.11.26.md. Cifras: solucionario F3 (A154.9, A162.28, A162.30, A162.31, A162.32 a) y pruebas node.
   Opción B (25/11/2026): el motor no admite tipos propios en los deberes, así que este archivo deja que el motor pinte la página
   de los deberes d1 y sustituye la parte de los apartados y la entrega por la suya (tipo «conv», intentos, «No lo sé» y resumen F1*).
   No toca motor.js. Todo el CSS va con prefijo «d1». La corrección (D1.corrige*) es pura y se prueba en node. */
(function(){
'use strict';

/* ================= 1. NÚCLEO PURO (sin DOM) ================= */
const BASE={mm:.001,cm:.01,m:1,km:1000,s:1,min:60,h:3600};
const MAG={mm:'L',cm:'L',m:'L',km:'L',s:'T',min:'T',h:'T'};
const UDS=['mm','cm','m','km','s','min','h'];
/* Número escrito por el alumno: coma o punto decimal; punto de millares solo si lo siguen grupos de tres cifras (36.000) */
function num(t){let s=String(t==null?'':t).trim().replace(/\s/g,'').replace(/[−–]/g,'-');if(!s)return null;
  if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');
  else{if((s.match(/[.,]/g)||[]).length>1)return null;s=s.replace(',','.')}
  if(!/^-?(\d+\.?\d*|\.\d+)$/.test(s))return null;const v=Number(s);return isFinite(v)?v:null}
/* Formato de salida: punto de millares y coma decimal */
function nf(x,d){if(d==null)d=2;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
  let [e,f]=s.split('.');const neg=e.charAt(0)==='-';if(neg)e=e.slice(1);if(e.length>=4)e=e.replace(/\B(?=(\d{3})+$)/g,'.');return(neg?'−':'')+e+(f?','+f:'')}
/* Tachado: recorre los factores en orden. Un factor tacha si su unidad de abajo anula una de arriba que quede, o su unidad de arriba una de abajo.
   Devuelve las unidades que quedan (N arriba, D abajo), las claves tachadas ('d.n', 'f0.d'…) y si cada factor ha tachado algo */
function cancela(dato,fs){const N=[{u:dato.nu,k:'d.n'}],D=[{u:dato.du,k:'d.d'}],st=[],can=[];
  fs.forEach((f,i)=>{let c=false;const iN=f.du?N.findIndex(x=>x.u===f.du):-1;
    if(iN>=0){st.push(N[iN].k,'f'+i+'.d');N.splice(iN,1);if(f.nu)N.push({u:f.nu,k:'f'+i+'.n'});c=true}
    else{const iD=f.nu?D.findIndex(x=>x.u===f.nu):-1;
      if(iD>=0){st.push(D[iD].k,'f'+i+'.n');D.splice(iD,1);if(f.du)D.push({u:f.du,k:'f'+i+'.d'});c=true}
      else{if(f.nu)N.push({u:f.nu,k:'f'+i+'.n'});if(f.du)D.push({u:f.du,k:'f'+i+'.d'})}}
    can.push(c)});
  return{N:N.map(x=>x.u),D:D.map(x=>x.u),st,can}}
const igual1=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(Math.abs(a),Math.abs(b),1e-300);
/* Corrección de una cadena «conv». ex={dato:{v,nu,du},meta:{nu,du},exacto}; r={f:[{nv,nu,dv,du}],r:{v,nu,du}} (textos tal cual).
   Códigos por casilla: f0…fN (E3 mezcla magnitudes; E1 no se tacha; E2 no vale 1), cad (E5: la cadena no deja la unidad pedida),
   rn (E4: unidades bien, cuenta mal), ru (E5: número bien, unidad mal). El resultado solo se juzga si todos los factores son válidos. */
function corrige(ex,r){
  const fs=r.f.map(f=>({nv:num(f.nv),nu:f.nu||'',dv:num(f.dv),du:f.du||''}));
  const rv=num(r.r.v),rnu=r.r.nu||'',rdu=r.r.du||'';
  if(!fs.length||fs.some(f=>f.nv===null||f.dv===null||!f.nu||!f.du)||rv===null||!rnu||!rdu)return{fmt:true};
  const k=cancela(ex.dato,fs),cas={};
  fs.forEach((f,i)=>{let c=null;
    if(!MAG[f.nu]||!MAG[f.du]||MAG[f.nu]!==MAG[f.du])c='E3';
    else if(!k.can[i])c='E1';
    else if(!(f.dv>0)||!igual1(f.nv*BASE[f.nu],f.dv*BASE[f.du]))c='E2';
    if(c)cas['f'+i]=c});
  const fOk=!Object.keys(cas).length,X=ex.exacto;
  const nOk=Math.abs(rv-X)<=0.01+1e-12||Math.abs(rv-X)<=0.005*Math.abs(X);
  const uOk=rnu===ex.meta.nu&&rdu===ex.meta.du;
  const cadOk=k.N.length===1&&k.D.length===1&&k.N[0]===ex.meta.nu&&k.D[0]===ex.meta.du;
  if(fOk){if(!cadOk)cas.cad='E5';if(!nOk)cas.rn='E4';if(!uOk)cas.ru='E5'}
  const ok=fOk&&cadOk&&nOk&&uOk,codes=[];Object.keys(cas).forEach(c=>{if(codes.indexOf(cas[c])<0)codes.push(cas[c])});
  return{ok,cas,codes,cod:ok?'ok':codes[0],st:k.st}}
/* Ejercicio en cuatro pasos (A6, A7). ex={s,su,t,tu,ru,v,mult}; r={sv,su,tv,tu,f,nv,dv,rv,ru}. f: 0 = v = s/t. Códigos: M multiplica; D datos; F fórmula; S sustitución; R resultado; U unidad */
/* 26/11/2026: número con su unidad detrás («150km», «1,5 h», «340 m/s»). Devuelve {v,u}; u='' si no hay unidad; v=null si no se entiende */
function numU(t){const s=String(t==null?'':t).trim();const m=/^(.*?)\s*(km\/h|m\/s|mm|cm|km|min|m|s|h)\.?$/.exec(s);
  if(m&&m[1]!==''){const v=num(m[1]);if(v!==null)return{v,u:m[2]}}return{v:num(s),u:''}}
function corrigePasos(ex,r){const S=numU(r.sv),Ti=numU(r.tv),Nu=numU(r.nv),Du=numU(r.dv),Ru=numU(r.rv);
  const sv=S.v,tv=Ti.v,nv=Nu.v,dv=Du.v,rv=Ru.v;
  if([sv,tv,nv,dv,rv].some(x=>x===null)||!r.su||!r.tu||r.f===''||r.f==null||!r.ru)return{fmt:true};
  const eq=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),cas={};
  if(eq(rv,ex.mult))cas.rv='M';
  if(!eq(sv,ex.s)||r.su!==ex.su||!eq(tv,ex.t)||r.tu!==ex.tu)cas.da='D';
  if(+r.f!==0)cas.fo='F';
  if(!eq(nv,ex.s)||!eq(dv,ex.t)||(Nu.u&&Nu.u!==ex.su)||(Du.u&&Du.u!==ex.tu))cas.su='S';
  if((S.u&&S.u!==ex.su)||(Ti.u&&Ti.u!==ex.tu))cas.da='D';
  if(!cas.rv&&Math.abs(rv-ex.v)>1e-9*Math.max(1,ex.v))cas.rv='R';
  if(r.ru!==ex.ru||(Ru.u&&Ru.u!==ex.ru))cas.ru='U';
  const codes=[];['rv','da','fo','su','ru'].forEach(c=>{if(cas[c]&&codes.indexOf(cas[c])<0)codes.push(cas[c])});
  const ok=!codes.length;return{ok,cas,codes,cod:ok?'ok':codes[0]}}
/* Opción única: devuelve 'ok' o el código del distractor */
function corrigeOpc(it,v){if(v===''||v==null)return{fmt:true};const o=it.ops[+v];if(!o)return{fmt:true};return o.ok?{ok:true,cod:'ok',codes:[]}:{ok:false,cod:o.c,codes:[o.c]}}
/* Varios desplegables (A2, A3): cada uno con su opción correcta y códigos de distractor */
function corrigeSel(it,r){const cas={};for(const s of it.sels){const v=r[s.k];if(v===''||v==null)return{fmt:true};const o=s.ops[+v];if(!o)return{fmt:true};if(!o.ok)cas[s.k]=o.c}
  const codes=[];Object.keys(cas).forEach(k=>{if(codes.indexOf(cas[k])<0)codes.push(cas[k])});const ok=!codes.length;return{ok,cas,codes,cod:ok?'ok':codes[0]}}
/* Resumen F1*fq-ud3.d1*grupo*-*inicio*fin ~ ítem!1.er intento!seguridad!2.º intento!No lo sé ~ … ~ código. Predicción: ítemp!ok|x */
const hora=ms=>{const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getMonth()+1)+z(d.getDate())+z(d.getHours())+z(d.getMinutes())};
const suma=(ID,s)=>{let h=5381;s=ID+s;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)};
function resumen(ID,did,orden,grupo,E,par){const z=v=>v==null||v===''?'-':v;
  const f=[];orden.forEach(o=>{if(o.p){const x=E.p[o.id];if(x&&x.v)f.push(o.id+'p!'+(x.ok?'ok':'x'));return}
    const x=E.it[o.id];if(!x||!x.n)return;f.push([o.id,x.c1,z(x.cf),z(x.c2),x.ns?'N':'-'].join('!'))});
  const s=[['F1',ID+'.'+did,String(grupo||'').replace(/[^A-Za-z]/g,'').slice(-1)||'-','-',E.ini?hora(E.ini):'-',E.fin?hora(E.fin):'-'].concat(par?['P']:[]).join('*')].concat(f).join('~');
  return s+'~'+suma(ID,s)}

/* ================= 2. CONTENIDO ================= */
const FR=(a,b)=>'<span class="d1fr"><span>'+a+'</span><span>'+b+'</span></span>';
const T=u=>'<span class="d1u d1t">'+u+'</span>';
/* --- Parte A --- */
const A=[
 {id:'A1',k:'opc',ep:'Ep. 1',q:'Vas sentado en el autobús, que circula por la calle. ¿Estás en reposo o en movimiento?',
  ops:[{t:'Siempre en movimiento',c:'x1'},{t:'Depende de la velocidad del autobús',c:'x3'},{t:'En reposo respecto al asiento y en movimiento respecto a la acera',ok:1},{t:'Siempre en reposo',c:'x2'}],
  pis:{x1:'¿Cambia tu posición respecto a tu asiento?',x2:'¿Y respecto a la acera? Mira por la ventanilla.',x3:'No depende de lo rápido que vaya: depende de respecto a qué lo miras.'},
  sol:'<b>En reposo respecto al asiento y en movimiento respecto a la acera.</b> Estar en reposo o en movimiento depende del sistema de referencia: respecto al asiento tu posición no cambia; respecto a la acera, sí.',solT:'En reposo respecto al asiento y en movimiento respecto a la acera'},
 {id:'A2',k:'sel',ep:'Ep. 2',q:'Mira la cuadrícula. El origen es O y cada cuadro mide 1. ¿Cuál es la posición de A y la de B?',fig:'grid',
  sels:[{k:'a',lab:'Posición de A',ops:[{t:'(5, 2)',c:'inv'},{t:'(2, 5)',ok:1},{t:'A 5 cuadros del origen',c:'dist'}]},
        {k:'b',lab:'Posición de B',ops:[{t:'(6, 1)',ok:1},{t:'A 6 cuadros del origen',c:'dist'},{t:'(1, 6)',c:'inv'}]}],
  pis:{inv:'La primera coordenada se cuenta en horizontal (x) y la segunda en vertical (y).',dist:'Con una distancia no basta: hay muchos puntos a esa distancia. Hacen falta dos coordenadas (x, y).'},
  sol:'<b>A (2, 5) y B (6, 1).</b> Desde O, primero se cuentan los cuadros en horizontal (x) y después en vertical (y).',solT:'A (2, 5); B (6, 1)'},
 {id:'A3',k:'sel',ep:'Ep. 2.1',q:'Empareja cada palabra con su definición (A162.27).',
  sels:[{k:'des',lab:'Desplazamiento',ops:[{t:'El camino que sigue el móvil',c:'cruz'},{t:'El segmento en línea recta desde la posición inicial hasta la final',ok:1},{t:'La longitud del camino que ha seguido',c:'cruz'}]},
        {k:'tra',lab:'Trayectoria',ops:[{t:'El camino que sigue el móvil',ok:1},{t:'El segmento en línea recta desde la posición inicial hasta la final',c:'cruz'},{t:'La longitud del camino que ha seguido',c:'cruz'}]},
        {k:'dis',lab:'Distancia recorrida',ops:[{t:'El camino que sigue el móvil',c:'cruz'},{t:'El segmento en línea recta desde la posición inicial hasta la final',c:'cruz'},{t:'La longitud del camino que ha seguido',ok:1}]}],
  pis:{cruz:'Una es un camino, otra es una línea recta entre la salida y la llegada, y otra es un número de metros.'},
  sol:'<b>Desplazamiento:</b> el segmento en línea recta desde la posición inicial hasta la final. <b>Trayectoria:</b> el camino que sigue el móvil. <b>Distancia recorrida:</b> la longitud de ese camino.',solT:'Desplazamiento: segmento inicial-final; Trayectoria: camino; Distancia recorrida: longitud del camino'},
 {id:'A4',k:'opc',ep:'Ep. 2.1',q:'Una pista circular tiene 100 m de diámetro. Das una vuelta completa y terminas donde empezaste (A162.28 a). ¿Cuánto valen el desplazamiento y la distancia recorrida?',
  ops:[{t:'Desplazamiento ≈ 314 m; distancia recorrida ≈ 314 m',c:'x1'},{t:'Desplazamiento 0 m; distancia recorrida 0 m',c:'x2'},{t:'Desplazamiento 0 m; distancia recorrida ≈ 314 m',ok:1},{t:'Desplazamiento 100 m; distancia recorrida ≈ 314 m',c:'x3'}],
  pis:{x1:'Si sales y llegas al mismo punto, ¿cuánto mide la línea recta de la salida a la llegada?',x2:'Aunque vuelvas a la salida, has ido recorriendo la pista: la distancia recorrida no es 0.',x3:'Los 100 m son el diámetro. Al dar la vuelta completa, ¿dónde terminas?'},
  sol:'<b>Desplazamiento 0 m</b>: la posición final es la inicial. <b>Distancia recorrida ≈ 314 m</b>: la longitud de la circunferencia, π × 100 m ≈ 314 m.',solT:'Desplazamiento 0 m; distancia recorrida ≈ 314 m'},
 {id:'A5',k:'opc',ep:'Ep. 3.1-3.2',q:'En un viaje de 300 km que dura 3 h, el velocímetro del coche marca 110 km/h en un momento. Si divides 300 km entre 3 h, salen 100 km/h. ¿Qué es cada cosa?',
  ops:[{t:'El velocímetro marca la velocidad media; 100 km/h es la velocidad instantánea',c:'x1'},{t:'El velocímetro marca la velocidad instantánea; 100 km/h es la velocidad media',ok:1}],
  pis:{x1:'El velocímetro cambia a cada momento. ¿Cuál de las dos velocidades sale de todo el viaje?'},
  sol:'<b>110 km/h es la velocidad instantánea</b> (la de ese momento, la que marca el velocímetro). <b>100 km/h es la velocidad media</b>: distancia total entre tiempo total, 300 km entre 3 h.',solT:'Velocímetro: instantánea; 100 km/h: media'},
 {id:'A6',k:'pasos',ep:'Ep. 3.1',q:'Un coche recorre 150 km en 1,5 h (A162.30). ¿Cuál es su velocidad media? Hazlo en los cuatro pasos.',
  ex:{s:150,su:'km',t:1.5,tu:'h',ru:'km/h',v:100,mult:225},
  sol:'① Datos: s = 150 km; t = 1,5 h. ② Fórmula: v = '+FR('s','t')+'. ③ Sustitución: v = '+FR('150 km','1,5 h')+'. ④ Resultado: <b>v = 100 km/h</b>.',solT:'v = 100 km/h'},
 {id:'A7',k:'pasos',ep:'Ep. 3.1',q:'El sonido recorre 1.700 m en 5 s (A162.31). ¿Cuál es su velocidad? Hazlo en los cuatro pasos.',
  ex:{s:1700,su:'m',t:5,tu:'s',ru:'m/s',v:340,mult:8500},
  sol:'① Datos: s = 1.700 m; t = 5 s. ② Fórmula: v = '+FR('s','t')+'. ③ Sustitución: v = '+FR('1.700 m','5 s')+'. ④ Resultado: <b>v = 340 m/s</b>.',solT:'v = 340 m/s'},
 {id:'A8',k:'opc',ep:'Ep. 3',q:'Dos corredores cruzan la meta en el mismo instante. En ese momento, ¿van igual de rápido?',
  ops:[{t:'Sí, porque están en el mismo sitio',c:'x1'},{t:'No necesariamente',ok:1}],
  pis:{x1:'Estar en el mismo sitio es tener la misma posición. ¿Dice eso lo rápido que va cada uno?'},
  sol:'<b>No necesariamente.</b> Estar en el mismo sitio es tener la misma posición, no la misma velocidad: uno puede llegar esprintando y el otro frenando.',solT:'No necesariamente'}];
/* --- Parte B: cadenas «conv». Cada casilla: v (número) o u (unidad); fija si trae valor, editable si es null --- */
const B=[
 {id:'B1',q:'Pasa 36 km/h a m/h. Los números del factor ya están puestos: elige las unidades del factor y las del resultado.',
  dato:{v:36,nu:'km',du:'h'},meta:{nu:'m',du:'h'},exacto:36000,f:[{nv:'1000',dv:'1'}],r:{v:'36000'},
  sol:[[{nv:1000,nu:'m',dv:1,du:'km'}],36000]},
 {id:'B2',q:'Pasa 36.000 m/h a m/s. Las unidades ya están puestas: escribe los números del factor y el del resultado.',
  dato:{v:36000,nu:'m',du:'h'},meta:{nu:'m',du:'s'},exacto:10,f:[{nu:'h',du:'s'}],r:{nu:'m',du:'s'},
  sol:[[{nv:1,nu:'h',dv:3600,du:'s'}],10]},
 {id:'B3',q:'Pasa 90 km/h a m/s con dos factores.',pred:'baja',
  dato:{v:90,nu:'km',du:'h'},meta:{nu:'m',du:'s'},exacto:25,f:[{},{}],r:{},
  sol:[[{nv:1000,nu:'m',dv:1,du:'km'},{nv:1,nu:'h',dv:3600,du:'s'}],25]},
 {id:'B4',q:'Pasa 15 m/s a km/h con dos factores.',pred:'sube',
  dato:{v:15,nu:'m',du:'s'},meta:{nu:'km',du:'h'},exacto:54,f:[{},{}],r:{},
  sol:[[{nv:1,nu:'km',dv:1000,du:'m'},{nv:3600,nu:'s',dv:1,du:'h'}],54]},
 {id:'B5',q:'Pasa 108 km/h a m/s (A154.9 d).',
  dato:{v:108,nu:'km',du:'h'},meta:{nu:'m',du:'s'},exacto:30,f:[{},{}],r:{},
  sol:[[{nv:1000,nu:'m',dv:1,du:'km'},{nv:1,nu:'h',dv:3600,du:'s'}],30]},
 {id:'B6',q:'Un caracol avanza a 50 m/h. Pásalo a cm/s (A162.32 a). Monta tú la cadena: añade o quita factores con los botones.',libre:1,
  dato:{v:50,nu:'m',du:'h'},meta:{nu:'cm',du:'s'},exacto:50*100/3600,f:[{}],r:{},
  sol:[[{nv:100,nu:'cm',dv:1,du:'m'},{nv:1,nu:'h',dv:3600,du:'s'}],50*100/3600]}];
const PIS_B={E1:'¿Se puede tachar? La unidad que quieres quitar va en el lado contrario.',
  E2L:'Arriba y abajo tiene que haber la misma cantidad: ¿cuántos m tiene 1 km?',E2T:'Arriba y abajo tiene que haber la misma cantidad: ¿cuántos s tiene 1 h?',
  E3:'Un factor solo cambia una unidad: longitud con longitud, tiempo con tiempo.',
  E4:'Repasa la operación: multiplica arriba y divide entre lo de abajo.',E5:'¿Qué unidades han quedado sin tachar?'};
const PIS_P={M:'Has multiplicado. La velocidad se calcula dividiendo la distancia entre el tiempo.',D:'Revisa los datos: ¿cuál es la distancia y cuál el tiempo? Cada uno con su unidad.',
  F:'La velocidad es la distancia que recorre entre el tiempo que tarda.',S:'Sustituye en la fórmula: la distancia arriba y el tiempo abajo.',R:'Repasa la división.',
  U:'El número está bien. ¿Qué unidad sale al dividir la unidad de la distancia entre la del tiempo?'};
const ORDEN=A.map(x=>({id:x.id})).concat([{id:'B1'},{id:'B2'},{id:'B3',p:1},{id:'B3'},{id:'B4',p:1},{id:'B4'},{id:'B5'},{id:'B6'}]);
const PRED={sube:'Subirá',baja:'Bajará',igual:'Se quedará igual'};

/* Solución de una cadena, con las unidades tachadas */
function cadSol(ex,fs,res){const st=cancela(ex.dato,fs).st,t=(k,u)=>'<span class="d1u'+(st.indexOf(k)>=0?' d1tach':'')+'">'+u+'</span>';
  let s='<span class="d1cad d1fija"><span class="d1p">'+FR(nf(ex.dato.v)+' '+t('d.n',ex.dato.nu),t('d.d',ex.dato.du))+'</span>';
  fs.forEach((f,i)=>{s+='<span class="d1p"><span class="d1op">×</span>'+FR(nf(f.nv)+' '+t('f'+i+'.n',f.nu),nf(f.dv)+' '+t('f'+i+'.d',f.du))+'</span>'});
  return s+'<span class="d1p"><span class="d1op">=</span>'+FR('<b>'+nf(res,2)+' '+ex.meta.nu+'</b>','<b>'+ex.meta.du+'</b>')+'</span></span>'}
function solB(ex){const[fs,res]=ex.sol;let arr=nf(ex.dato.v),abj=[];fs.forEach(f=>{if(f.nv!==1)arr+=' × '+nf(f.nv);if(f.dv!==1)abj.push(nf(f.dv))});
  return cadSol(ex,fs,res)+'<p class="d1op2">Operación: '+(abj.length?FR(arr,abj.join(' × ')):arr)+' = '+(ex.id==='B6'?nf(Math.floor(res*1e4)/1e4,4)+'… ≈ '+nf(res,2):nf(res,2))+'</p>'+
    '<p class="muted">Recuerda: la unidad que quieres quitar va en el lado contrario del factor y se tacha.</p>'}
B.forEach(b=>{b.solT=nf(b.exacto,2)+' '+b.meta.nu+'/'+b.meta.du});

const D1={BASE,MAG,num,numU,nf,cancela,corrige,corrigePasos,corrigeOpc,corrigeSel,resumen,suma,hora,A,B,ORDEN,PIS_B,PIS_P};
if(typeof module!=='undefined'&&module.exports)module.exports=D1;
if(typeof window==='undefined'||!window.UDH)return;

/* ================= 3. REGISTRO EN EL MOTOR =================
   El motor ve un día de deberes normal (lista, plazo, tarjeta de la portada y soluciones al vencer). Sus apartados son solo
   la ficha para la vista de soluciones; la página de trabajo la sustituye este archivo (sección 4). sinReg: sin registro F2. */
const UDH=window.UDH,APP=window.APP||{},ID=APP.id||'fq-ud3';
const procA=it=>'<p>'+it.sol+'</p>',procB=b=>solB(b);
const ITEMS=A.map(it=>({id:it.id,tipo:'num',et:it.id+'. '+it.q,solT:it.solT,proc:procA(it)}))
  .concat(B.map(b=>({id:b.id,tipo:'num',et:b.id+'. '+b.q,solT:b.solT,proc:procB(b)})));
const INTRO='<p><b>Unos 25 minutos.</b> Parte A: conceptos (unos 10 min). Parte B: cambios de unidades con factores de conversión (unos 14 min).</p>'+
 '<p>Haz las cuentas en tu cuaderno. Después contesta aquí y pulsa «Comprobar: estoy seguro» o «Comprobar: lo dudo». Si fallas, sale una pista y tienes otro intento; si vuelves a fallar, sale la solución.</p>'+
 '<p><b>Cuenta que lo intentes, no que aciertes.</b> Solo resta dejar apartados sin intentar.</p>';
UDH.deber({id:'d1',titulo:'Jueves 26 de noviembre',ref:'El movimiento: Deberes 1 (posición, velocidad y factores de conversión)',
  mandado:'2026-11-26',desde:'2026-11-25T00:00',plazo:'2026-11-29T23:59',sinReg:1,intro:INTRO,items:ITEMS});

/* ================= 4. PÁGINA DE TRABAJO ================= */
let TEST=false;try{TEST=sessionStorage.getItem(ID+'-test')==='1'||(location.hash||'').toLowerCase()==='#test'}catch(e){}
const KEY=(TEST?ID+'-test:':'')+ID+'-d1v';
const lee=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object'&&v.it)return v}catch(e){}return{ini:0,fin:0,it:{},p:{}}};
let E=lee();if(!E.p)E.p={};
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(E))}catch(e){}};
const borraTodo=()=>{try{localStorage.removeItem(KEY)}catch(e){}return{ini:0,fin:0,it:{},p:{}}};
const grupo=()=>{const g=document.getElementById('deb-grupo');if(g)return g.value;try{return(JSON.parse(localStorage.getItem((TEST?ID+'-test:':'')+ID+'-alumno'))||{}).g||''}catch(e){return''}};
const hechos=()=>A.concat(B).filter(x=>E.it[x.id]&&E.it[x.id].n).length;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const CSS=`
.d1raiz{display:flex;flex-direction:column;gap:.9rem}
.d1h{margin:.4rem 0 0}
.d1it{display:flex;flex-direction:column;gap:.6rem;min-width:0}
.d1it .d1q{font-size:1.08rem;font-weight:700;margin:0}
.d1ep{font-size:.8rem;color:var(--muted);font-weight:700;letter-spacing:.03em}
.d1ops{display:flex;flex-direction:column;gap:.4rem}
.d1ops label{display:flex;gap:.6rem;align-items:flex-start;border:1px solid var(--line);border-radius:.5rem;padding:.45rem .6rem;background:var(--bg);cursor:pointer;font-size:1.02rem}
.d1ops input{margin-top:.25rem;flex:0 0 auto}
.d1sels{display:flex;flex-direction:column;gap:.55rem}
.d1sels label{display:flex;flex-direction:column;gap:.2rem;font-weight:700}
.d1it select,.d1it input[type=text]{font:inherit;font-size:1.02rem;padding:.3rem .4rem;border:1px solid var(--rule);border-radius:.4rem;background:var(--bg);color:var(--fg);max-width:100%;min-width:0}
.d1sels select{width:100%}
.d1n{width:4.6rem;text-align:center;font-weight:700}
.d1mal{outline:3px solid var(--no);outline-offset:1px}
.d1btns{display:flex;flex-wrap:wrap;gap:.5rem}
.d1fb{border-radius:.5rem;padding:.5rem .7rem}
.d1fb.ok{background:var(--ok-bg);color:var(--ok);font-weight:700}
.d1fb.pis{background:var(--surface);border:2px solid var(--b,#9A5B00)}
.d1fb.sol{background:var(--bg);border:2px solid var(--line)}
.d1fb.av{background:var(--surface);border:1px dashed var(--rule)}
.d1fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.15;margin:0 .15rem}
.d1fr>span{padding:.1rem .25rem;display:inline-flex;align-items:center;gap:.25rem}
.d1fr>span:first-child{border-bottom:.14rem solid currentColor}
.d1fig{max-width:20rem;width:100%;height:auto;display:block}
.d1pasos{display:flex;flex-direction:column;gap:.55rem}
.d1paso{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem}
.d1paso>b:first-child{min-width:7.5rem}
.d1fo{display:flex;flex-wrap:wrap;gap:.4rem}
.d1fo label{display:inline-flex;align-items:center;gap:.35rem;border:1px solid var(--line);border-radius:.5rem;padding:.25rem .55rem;background:var(--bg);cursor:pointer}
.d1cad{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .5rem;font-size:1.1rem}
.d1p{display:inline-flex;align-items:center;gap:.35rem}
.d1op{font-size:1.35rem;font-weight:800}
.d1u{position:relative;display:inline-flex;align-items:center}
.d1u.d1tach::after{content:"";position:absolute;left:-.15rem;right:-.15rem;top:50%;border-top:.16rem solid var(--no);transform:rotate(-18deg);pointer-events:none}
.d1cad select{padding:.2rem .15rem;font-size:1rem}
.d1fija .d1fr{font-size:1.05rem}
.d1op2{margin:.4rem 0 0}
.d1pred{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
.d1cadw[disabled]{opacity:.45}
.d1cadw{border:0;margin:0;padding:0;min-width:0}
.d1fac{display:flex;gap:.5rem;flex-wrap:wrap}
.d1cod{width:100%;font-family:monospace;font-size:.85rem}
.d1borra{border:2px solid var(--no);background:var(--surface)}
.d1borra .btn{border:2px solid var(--no);color:var(--no);font-weight:800}
.d1borra .btn.d1conf{background:var(--no);color:#fff}
@media (max-width:639.98px){
 .d1cad{flex-direction:column;align-items:flex-start}
 .d1paso>b:first-child{min-width:0;width:100%}
}`;
estiloPronto();function estiloPronto(){try{if(document.head)estilo()}catch(e){}}
function estilo(){if(document.getElementById('d1css'))return;const s=document.createElement('style');s.id='d1css';s.textContent=CSS;document.head.appendChild(s)}

/* Cuadrícula de A2 */
function grid(){const o=30,c=32,y0=o+7*c,X=x=>o+x*c,Y=y=>y0-y*c;let s='<svg class="d1fig" viewBox="0 0 290 290" role="img" aria-label="Cuadrícula con el origen O y los puntos A y B">';
  for(let i=0;i<=7;i++){s+='<line x1="'+X(i)+'" y1="'+Y(0)+'" x2="'+X(i)+'" y2="'+Y(7)+'" stroke="#BBD6EF"/><line x1="'+X(0)+'" y1="'+Y(i)+'" x2="'+X(7)+'" y2="'+Y(i)+'" stroke="#BBD6EF"/>';
    if(i)s+='<text x="'+X(i)+'" y="'+(Y(0)+18)+'" font-size="13" text-anchor="middle" fill="#55626C">'+i+'</text><text x="'+(X(0)-9)+'" y="'+(Y(i)+4)+'" font-size="13" text-anchor="end" fill="#55626C">'+i+'</text>'}
  s+='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+(X(7)+12)+'" y2="'+Y(0)+'" stroke="#1A2733" stroke-width="2"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+(Y(7)-12)+'" stroke="#1A2733" stroke-width="2"/>';
  s+='<text x="'+(X(7)+14)+'" y="'+(Y(0)-6)+'" font-size="14" text-anchor="end" font-weight="700">x</text><text x="'+(X(0)+6)+'" y="'+(Y(7)-4)+'" font-size="14" font-weight="700">y</text>';
  s+='<circle cx="'+X(0)+'" cy="'+Y(0)+'" r="5" fill="#1A2733"/><text x="'+(X(0)-8)+'" y="'+(Y(0)+18)+'" font-size="15" font-weight="700" text-anchor="end">O</text>';
  [['A',2,5],['B',6,1]].forEach(p=>{s+='<circle cx="'+X(p[1])+'" cy="'+Y(p[2])+'" r="6" fill="#1d4ed8"/><text x="'+(X(p[1])+8)+'" y="'+(Y(p[2])-8)+'" font-size="17" font-weight="800" fill="#1d4ed8">'+p[0]+'</text>'});
  return s+'</svg>'}

const selU=(cls,v,lab,lista)=>'<select class="'+cls+'" aria-label="'+lab+'"><option value="">—</option>'+(lista||UDS).map(u=>'<option'+(u===v?' selected':'')+'>'+u+'</option>').join('')+'</select>';
const inpN=(cls,v,lab)=>'<input type="text" inputmode="decimal" autocomplete="off" class="d1n '+cls+'" aria-label="'+lab+'" value="'+esc(v)+'">';

/* --- Cuerpo de cada tipo --- */
function cuerpoOpc(it,v){return'<div class="d1ops" role="radiogroup">'+it.ops.map((o,i)=>'<label><input type="radio" name="d1-'+it.id+'" value="'+i+'"'+(v&&+v.o===i?' checked':'')+'><span>'+o.t+'</span></label>').join('')+'</div>'}
function cuerpoSel(it,v){return(it.fig==='grid'?grid():'')+'<div class="d1sels">'+it.sels.map(s=>'<label>'+s.lab+'<select data-s="'+s.k+'"><option value="">Elige…</option>'+s.ops.map((o,i)=>'<option value="'+i+'"'+(v&&v[s.k]!==undefined&&+v[s.k]===i&&v[s.k]!==''?' selected':'')+'>'+o.t+'</option>').join('')+'</select></label>').join('')+'</div>'}
function cuerpoPasos(it,v){v=v||{};const U1=['mm','cm','m','km','s','min','h'],U2=['km/h','m/s','km','m','h','s'];
  return'<div class="d1pasos">'+
   '<div class="d1paso" data-c="da"><b>① Datos</b><span>s =</span>'+inpN('d1-sv',v.sv,'Distancia')+selU('d1-su',v.su,'Unidad de la distancia',U1)+'<span>t =</span>'+inpN('d1-tv',v.tv,'Tiempo')+selU('d1-tu',v.tu,'Unidad del tiempo',U1)+'</div>'+
   '<div class="d1paso" data-c="fo"><b>② Fórmula</b><span class="d1fo">'+[FR('s','t'),'s × t',FR('t','s')].map((f,i)=>'<label><input type="radio" name="d1f-'+it.id+'" value="'+i+'"'+(v.f!==undefined&&v.f!==''&&+v.f===i?' checked':'')+'>v = '+f+'</label>').join('')+'</span></div>'+
   '<div class="d1paso" data-c="su"><b>③ Sustitución</b><span>v =</span>'+FR(inpN('d1-nv',v.nv,'Arriba'),inpN('d1-dv',v.dv,'Abajo'))+'</div>'+
   '<div class="d1paso" data-c="rv"><b>④ Resultado</b><span>v =</span>'+inpN('d1-rv',v.rv,'Resultado')+selU('d1-ru',v.ru,'Unidad del resultado',U2)+'</div></div>'}
/* Cadena editable */
function celda(k,val,uni,lab,v){const n=val!=null?'<span class="d1fv">'+nf(num(val))+'</span>':inpN('d1-'+k+'v',v&&v[k+'v'],lab+' (número)');
  const u=uni!=null?'<span class="d1u" data-k="'+k+'">'+uni+'</span>':'<span class="d1u" data-k="'+k+'">'+selU('d1-'+k+'u',v&&v[k+'u'],lab+' (unidad)')+'</span>';return n+' '+u}
function cuerpoConv(b,v){v=v||{};const nF=b.libre?Math.max(1,Math.min(4,v.nf||b.f.length)):b.f.length;
  let s='<div class="d1cad"><span class="d1p">'+FR(nf(b.dato.v)+' <span class="d1u" data-k="d.n">'+b.dato.nu+'</span>','<span class="d1u" data-k="d.d">'+b.dato.du+'</span>')+'</span>';
  for(let i=0;i<nF;i++){const f=b.f[i]||{};s+='<span class="d1p" data-c="f'+i+'"><span class="d1op">×</span>'+FR(celda('f'+i+'.n',f.nv,f.nu,'Factor '+(i+1)+', arriba',v),celda('f'+i+'.d',f.dv,f.du,'Factor '+(i+1)+', abajo',v))+'</span>'}
  const r=b.r;s+='<span class="d1p" data-c="r"><span class="d1op">=</span>'+FR(
    (r.v!=null?'<span class="d1fv">'+nf(num(r.v))+'</span>':inpN('d1-rv',v.rv,'Resultado (número)'))+' '+(r.nu!=null?'<span>'+r.nu+'</span>':selU('d1-rnu',v.rnu,'Unidad del resultado, arriba')),
    r.du!=null?'<span>'+r.du+'</span>':selU('d1-rdu',v.rdu,'Unidad del resultado, abajo'))+'</span></div>';
  if(b.libre)s+='<p class="d1fac"><button type="button" class="btn" data-fac="+">+ factor</button><button type="button" class="btn" data-fac="-">− factor</button></p>';
  return s}

/* --- Lectura de respuestas --- */
const val=(sec,sel)=>{const e=sec.querySelector(sel);return e?e.value:''};
function leeResp(it,sec){
  if(it.k==='opc'){const r=sec.querySelector('input[type=radio]:checked');return{o:r?r.value:''}}
  if(it.k==='sel'){const o={};sec.querySelectorAll('select[data-s]').forEach(s=>{o[s.dataset.s]=s.value});return o}
  if(it.k==='pasos'){const f=sec.querySelector('input[name="d1f-'+it.id+'"]:checked');return{sv:val(sec,'.d1-sv'),su:val(sec,'.d1-su'),tv:val(sec,'.d1-tv'),tu:val(sec,'.d1-tu'),f:f?f.value:'',nv:val(sec,'.d1-nv'),dv:val(sec,'.d1-dv'),rv:val(sec,'.d1-rv'),ru:val(sec,'.d1-ru')}}
  const v={nf:sec.querySelectorAll('[data-c^="f"]').length};
  sec.querySelectorAll('input.d1n,select').forEach(e=>{const m=/d1-([\w.]+)/.exec(e.className);if(m)v[m[1]]=e.value});return v}
function aConv(b,v){const f=[];for(let i=0;i<v.nf;i++){const F=b.f[i]||{};
    f.push({nv:F.nv!=null?F.nv:v['f'+i+'.nv'],nu:F.nu!=null?F.nu:v['f'+i+'.nu'],dv:F.dv!=null?F.dv:v['f'+i+'.dv'],du:F.du!=null?F.du:v['f'+i+'.du']})}
  return{f,r:{v:b.r.v!=null?b.r.v:v.rv,nu:b.r.nu!=null?b.r.nu:v.rnu,du:b.r.du!=null?b.r.du:v.rdu}}}
function califica(it,v){if(it.k==='opc')return corrigeOpc(it,v.o);if(it.k==='sel')return corrigeSel(it,v);if(it.k==='pasos')return corrigePasos(it.ex,v);return corrige(it,aConv(it,v))}
function pista(it,res){if(it.k==='opc'||it.k==='sel')return it.pis[res.cod];if(it.k==='pasos')return PIS_P[res.cod];
  if(res.cod==='E2'){const c=Object.keys(res.cas).find(k=>res.cas[k]==='E2'),i=+c.slice(1),f=aConv(it,lastV).f[i];return MAG[f.nu]==='T'?PIS_B.E2T:PIS_B.E2L}
  return PIS_B[res.cod]}
let lastV=null;

/* Tachado en directo */
function tachaVivo(b,sec){const v=leeResp(b,sec),c=aConv(b,v),st=cancela(b.dato,c.f.map(f=>({nu:f.nu||'',du:f.du||''}))).st;
  sec.querySelectorAll('.d1cad .d1u[data-k]').forEach(e=>e.classList.toggle('d1tach',st.indexOf(e.dataset.k)>=0))}

function marcaMal(it,sec,res){sec.querySelectorAll('.d1mal').forEach(e=>e.classList.remove('d1mal'));if(!res||!res.cas)return;
  Object.keys(res.cas).forEach(k=>{let el=null;
    if(it.k==='sel')el=sec.querySelector('select[data-s="'+k+'"]');
    else if(it.k==='pasos')el=sec.querySelector('[data-c="'+k+'"]');
    else if(k==='rn')el=sec.querySelector('.d1-rv');else if(k==='ru')el=sec.querySelector('[data-c="r"] .d1fr>span:last-child')||sec.querySelector('[data-c="r"]');
    else if(k==='cad')el=sec.querySelector('[data-c="r"]');else el=sec.querySelector('[data-c="'+k+'"]');
    if(el)el.classList.add('d1mal')})}

function pintaItem(it,sec){const x=E.it[it.id]||{},fb=sec.querySelector('.d1fb'),bt=sec.querySelector('.d1btns'),fin=x.ok||x.n>=2;
  const cuerpo=sec.querySelector('.d1cu');
  if(fin){cuerpo.querySelectorAll('input,select,button').forEach(e=>e.disabled=true)}
  if(!x.n){bt.innerHTML='<button type="button" class="btn pri" data-a="S">Comprobar: estoy seguro</button><button type="button" class="btn" data-a="D">Comprobar: lo dudo</button>';fb.hidden=true}
  else if(x.ok){bt.innerHTML='';fb.hidden=false;fb.className='d1fb ok';fb.innerHTML='Correcto.'}
  else if(x.n>=2){bt.innerHTML='';fb.hidden=false;fb.className='d1fb sol';fb.innerHTML=(x.ns?'<b>Aquí tienes la solución.</b>':'<b class="cno">No es correcto.</b> Solución:')+'<div>'+(it.k==='conv'?solB(it):it.sol)+'</div><p class="muted">Repásala en tu cuaderno.</p>'}
  else{bt.innerHTML='<button type="button" class="btn pri" data-a="2">Comprobar</button><button type="button" class="btn" data-a="NS">No lo sé, necesito ayuda</button>';
    fb.hidden=false;fb.className='d1fb pis';fb.innerHTML='<b class="cno">No es correcto.</b> Pista: '+(x.pis||'')}
  if(it.pred){const p=E.p[it.id]||{},w=sec.querySelector('.d1cadw'),pr=sec.querySelector('.d1pred');w.disabled=!p.v||fin;
    if(fin)w.disabled=false,cuerpo.querySelectorAll('input,select,button').forEach(e=>e.disabled=true);
    pr.innerHTML='<b>Antes de empezar: ¿el número subirá o bajará?</b>'+(p.v?' <span>Has dicho: <b>'+PRED[p.v]+'</b>.'+(fin?(p.ok?' <span class="cok">Acertaste.</span>':' <span class="cno">No: '+PRED[it.pred].toLowerCase()+'.</span>'):' Ahora haz la cadena.')+'</span>'
      :Object.keys(PRED).map(k=>'<button type="button" class="btn" data-pr="'+k+'">'+PRED[k]+'</button>').join(''));
    pr.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{E.p[it.id]={v:b.dataset.pr,ok:b.dataset.pr===it.pred?1:0};toca();guarda();pintaItem(it,sec);estado()})}}

function toca(){const n=Date.now();if(!E.ini)E.ini=n;E.fin=n}
function montaItem(it,sec){const x=E.it[it.id]||{},v=x.v;
  const html=it.k==='opc'?cuerpoOpc(it,v):it.k==='sel'?cuerpoSel(it,v):it.k==='pasos'?cuerpoPasos(it,v):cuerpoConv(it,v);
  sec.querySelector('.d1cu').innerHTML=html;
  if(it.k==='conv'){const go=()=>tachaVivo(it,sec);sec.querySelector('.d1cu').addEventListener('input',go);sec.querySelector('.d1cu').addEventListener('change',go);go();
    sec.querySelectorAll('[data-fac]').forEach(b=>b.onclick=()=>{const vv=leeResp(it,sec);vv.nf=Math.max(1,Math.min(4,vv.nf+(b.dataset.fac==='+'?1:-1)));
      (E.it[it.id]||(E.it[it.id]={})).v=vv;guarda();montaItem(it,sec)})}
  if(x.n&&!x.ok&&x.n<2&&x.res)marcaMal(it,sec,x.res);
  pintaItem(it,sec)}

function accion(it,sec,a){const x=E.it[it.id]||(E.it[it.id]={});if(x.ok||x.n>=2)return;const fb=sec.querySelector('.d1fb');
  if(a==='NS'){x.n=2;x.c2='NS';x.ns=1;toca();guarda();pintaItem(it,sec);marcaMal(it,sec,null);estado();return}
  const v=leeResp(it,sec);lastV=v;const res=califica(it,v);
  if(res.fmt){fb.hidden=false;fb.className='d1fb av';fb.textContent='Hay casillas vacías o con algo que no es un número. Escribe en cada casilla un número (puedes poner la unidad detrás, por ejemplo 150 km).';return}
  x.v=v;const cod=res.ok?'ok':res.codes.join('.');
  if(!x.n){x.n=1;x.c1=cod;x.cf=a}else{x.n=2;x.c2=cod}
  if(res.ok)x.ok=1;else{x.pis=pista(it,res);x.res={cas:res.cas}}
  toca();guarda();if(it.k!=='conv')montaItem(it,sec);else{pintaItem(it,sec)}
  if(!res.ok&&x.n<2)marcaMal(it,sec,res);else marcaMal(it,sec,null);estado()}

let EL=null;
function estado(){if(!EL)return;const g=grupo(),h=hechos(),tot=A.length+B.length;
  const falta=!g?'Falta elegir tu grupo (arriba, en «Tu grupo»).':!h?'Falta comprobar al menos un apartado.':!APP.formDeberes?'Todavía no hay formulario: pulsa «Copiar resumen».':'';
  EL.est.textContent='Has intentado '+h+' de '+tot+' apartados.'+(h<tot?' Los que dejes sin intentar restan.':'')+(falta?' '+falta:'');EL.est.classList.toggle('dfalta',!!falta);
  const r=g&&h?resumen(ID,'d1',ORDEN,g,E):'',rp=g&&h?resumen(ID,'d1',ORDEN,g,E,true):'';EL.cod.value=EL.modoP?rp:r;
  if(!falta&&r){EL.env.href=APP.formDeberes+encodeURIComponent(r);EL.par.href=APP.formDeberes+encodeURIComponent(rp)}else{EL.env.removeAttribute('href');EL.par.removeAttribute('href')}EL.falta=falta}

function transforma(app){
  estilo();
  const stk=[...app.querySelectorAll(':scope > .stack')].find(s=>s.querySelector('section.item'));
  const ent=(app.querySelector('#deb-enviar')||{}).closest?app.querySelector('#deb-enviar').closest('.card'):null;
  if(!stk||!ent)return;
  stk.hidden=true;ent.hidden=true;app.querySelectorAll('[data-borra]').forEach(b=>b.hidden=true);
  const raiz=document.createElement('div');raiz.className='d1raiz';
  const sec=(it,n)=>'<section class="card d1it" data-id="'+it.id+'"><span class="d1ep">'+it.id+' — '+(it.ep||'Ep. 3.3')+'</span><p class="d1q">'+it.q+'</p>'+
    (it.pred?'<div class="d1pred"></div>':'')+(it.pred?'<fieldset class="d1cadw"><div class="d1cu"></div></fieldset>':'<div class="d1cu"></div>')+'<div class="d1btns"></div><div class="d1fb" hidden aria-live="polite"></div></section>';
  B.forEach(b=>{b.k='conv'});
  raiz.innerHTML='<div class="card d1borra"><p><b>¿Otra persona ha hecho ya los deberes en este ordenador o móvil?</b> Pulsa el botón para borrar todas las respuestas y empezar de cero. No se puede deshacer. Comprueba también que arriba está elegido tu grupo.</p><p><button type="button" class="btn d1bor">🗑 BORRAR TODAS LAS RESPUESTAS</button></p></div>'+
    '<h2 class="d1h">Parte A. Conceptos (unos 10 min)</h2>'+A.map(sec).join('')+
    '<h2 class="d1h">Parte B. Factores de conversión (unos 14 min)</h2><div class="card"><p><b>Recuerda:</b> la unidad que quieres quitar va en el lado contrario del factor y se tacha. Las unidades que se anulan se tachan solas al elegirlas.</p></div>'+B.map(sec).join('')+
    '<div class="card stack"><h2>Entrega</h2><p class="d1est"></p><p class="presets"><a class="btn pri d1env" target="_blank" rel="noopener">Empezar entrega</a><a class="btn d1par" target="_blank" rel="noopener">Empezar entrega parcial</a><button type="button" class="btn d1cop">Copiar resumen</button></p><p class="dfalta d1av" hidden></p>'+
    '<p class="muted">Estos botones <b>no entregan nada</b>: abren un formulario con tu resumen ya escrito. La entrega se hace cuando escribes tu nombre y primer apellido y pulsas «Enviar». «Empezar entrega parcial» es para cuando tengas que irte sin terminar: entrega lo que llevas hecho. Si el resumen sale vacío, pulsa «Copiar resumen» y pégalo tú.</p>'+
    '<label class="lab">Tu resumen<input class="cod d1cod" type="text" readonly></label></div>';
  stk.parentNode.insertBefore(raiz,stk);
  EL={est:raiz.querySelector('.d1est'),env:raiz.querySelector('.d1env'),par:raiz.querySelector('.d1par'),cod:raiz.querySelector('.d1cod'),av:raiz.querySelector('.d1av')};
  A.concat(B).forEach(it=>{const s=raiz.querySelector('.d1it[data-id="'+it.id+'"]');montaItem(it,s);
    s.querySelector('.d1btns').addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(b)accion(it,s,b.dataset.a)})});
  const av=t=>{EL.av.textContent=t;EL.av.hidden=!t};
  [[EL.env,false],[EL.par,true]].forEach(([b,p])=>b.addEventListener('click',ev=>{EL.modoP=p;estado();if(EL.falta){ev.preventDefault();av(EL.falta);return}
    av((p?'Entrega PARCIAL (lo que llevas hecho hasta ahora). Se abre el formulario: ':'Se abre el formulario: ')+'escribe tu nombre y primer apellido en el formulario y pulsa «Enviar».'+(p?' Cuando termines, usa «Empezar entrega» para entregarlo todo.':''))}));
  raiz.querySelector('.d1cop').onclick=()=>{estado();if(!EL.cod.value){av(EL.falta);return}const man=()=>{EL.cod.focus();EL.cod.select();av('Selecciona el texto de «Tu resumen» y cópialo a mano.')};
    try{navigator.clipboard.writeText(EL.cod.value).then(()=>av('Resumen copiado.'),man)}catch(e){man()}};
  const g=document.getElementById('deb-grupo');if(g)g.addEventListener('change',estado);
  /* 26/11/2026: borrar todas las respuestas (dos pulsaciones, sin confirm() del navegador) */
  const bor=raiz.querySelector('.d1bor');let tBor=0;
  bor.onclick=()=>{if(!bor.classList.contains('d1conf')){bor.classList.add('d1conf');bor.textContent='¿Seguro? Pulsa otra vez para BORRAR TODO';clearTimeout(tBor);
      tBor=setTimeout(()=>{bor.classList.remove('d1conf');bor.textContent='🗑 BORRAR TODAS LAS RESPUESTAS'},6000);return}
    clearTimeout(tBor);E=borraTodo();raiz.remove();EL=null;transforma(app);try{window.scrollTo(0,0)}catch(e){}
    const nr=app.querySelector('.d1raiz .d1borra p');if(nr)nr.insertAdjacentHTML('afterend','<p class="d1fb ok">Respuestas borradas. Puedes empezar de cero.</p>')};
  estado()}

function revisa(){const app=document.getElementById('app');if(!app)return;const h=(location.hash||'').slice(1);
  if(h==='deberes-d1'&&!app.querySelector('.d1raiz')){E=lee();if(!E.p)E.p={};transforma(app)}
  else if(h==='deberes'){const c=app.querySelector('[data-d="d1"]');if(c){const m=[...c.querySelectorAll('.muted')].pop(),t=hechos()+' de '+(A.length+B.length)+' apartados comprobados';if(m&&m.textContent!==t)m.textContent=t}}
  if(h!=='deberes-d1')EL=null}
UDH.D1=D1;
const app0=document.getElementById('app');
if(app0)try{new MutationObserver(revisa).observe(app0,{childList:true})}catch(e){}
})();
