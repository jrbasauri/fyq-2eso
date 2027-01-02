(function(){
'use strict';
const UDH=window.UDH=window.UDH||{};UDH.init=[];const REG=UDH.REG={};UDH.reg=o=>Object.assign(REG,o);UDH.marcaCod=p=>p.marca!==undefined?p.marca:p.acs;UDH.marcaUmbral=p=>p.marca!==undefined?(p.marcaR!==undefined?p.marcaR:(p.cuad?(p.rev?p.rev.length:0)+1:0)):(p.acsR||0);
const SESIONES=UDH.SESIONES=[],DEBERES=UDH.DEBERES=[];
/* Valores por defecto del registro (una unidad sin datos arranca con estos) */
Object.assign(REG,{PLAN:{act:'',ori:'',dias:{}},CAL:{act:'',f:{v:0.37,f:0.65,p:0.74,c:1.23},real:{}},QUEDA:{act:'',g:{}}});
/* Funciones de registro del puente (brief §4.3) */
/* APP.cmin (opcional): {def: minutos de copia de una pantalla con cuad y sin cmin, sesion: techo de minutos de copia por parte (aviso en el guion)} */
UDH.bloque=o=>{const K=window.APP&&APP.cmin;if(K&&K.def!=null)(o.pantallas||[]).forEach(p=>{if(p.cuad&&p.cmin==null)p.cmin=K.def});SESIONES.push(o);return o};UDH.PG={mapa:()=>pgMapa(),de:(a,b,c)=>pgDe(a,b,c),busca:n=>pgBusca(n)};UDH.apartado=(n,f)=>{UDH.AP[n]=f};UDH.tipo=d=>(UDH.XP.EXT.push(d),d);UDH.deber=d=>(DEBERES.push(d),d);
UDH.plan=o=>Object.assign(REG,o);UDH.simulacro=o=>Object.assign(REG,o);

/* ================= 0. CONFIGURACIÓN DE LA UNIDAD (lo único que cambia al copiar la app a otra UD) ================= */

const ID=APP.id;
/* Modo prueba (#test, portado de Matemáticas): funciones del docente con datos aparte (prefijo <ID>-test:), reloj simulado
   (una franja de 50 min desde que se entra) y sin envíos. Se mantiene mientras la pestaña esté abierta; #notest lo quita. No toca el registro real ni el enlace del alumnado. */
let TEST=false;try{const hs=(location.hash||'').slice(1).toLowerCase(),K=ID+'-test';if(hs==='notest')sessionStorage.removeItem(K);
  else{TEST=hs==='test'||sessionStorage.getItem(K)==='1';if(TEST){sessionStorage.setItem(K,'1');if(!sessionStorage.getItem(K+'-ini'))sessionStorage.setItem(K+'-ini',String(Date.now()))}}}catch(e){}
const NS=TEST?ID+'-test:':'';
if(TEST){const RD=Date;let off=0;try{off=+sessionStorage.getItem(ID+'-test-off')||0}catch(e){}
  class TD extends RD{constructor(...a){if(a.length)super(...a);else super(RD.now()+off)}static now(){return RD.now()+off}}
  window.Date=TD;window.__testOff=x=>{off+=x;try{sessionStorage.setItem(ID+'-test-off',String(off))}catch(e){}}}

/* ================= 1. MOTOR DE LA MATERIA (cálculos propios de la unidad; no tocar al añadir bloques) ================= */
const M={
  gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
};
const nf=n=>n>=10000?String(n).replace(/\B(?=(\d{3})+$)/g,' '):String(n);
const dec=x=>String(x).replace('.',',');
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a[a.length-1];

/* ================= 2. COMPONENTES COMUNES ================= */
const $=(s,r)=>(r||document).querySelector(s);
let MODO='repaso', activo=null, NAV=null, hookPaso=null, AJUSTA=null;
addEventListener('resize',()=>{if(AJUSTA)AJUSTA()});
/* Animación de la pantalla en curso: función de parada que devuelve el campo opcional anim de una pantalla. Sin anim, siempre null */
let ANIMP=null;const animPara=()=>{if(!ANIMP)return;const f=ANIMP;ANIMP=null;try{f()}catch(e){}};
try{const m=localStorage.getItem(ID+'-modo');if(m==='clase'||m==='repaso')MODO=m}catch(e){}

/* Caja de explicación de cada paso. Cada paso declara su tipo t:
   'c' concepto   → ver · sig · nom · esc   (LO QUE VEMOS / LO QUE SIGNIFICA / SE LLAMA / SE ESCRIBE ASÍ)
   'p' procedimiento → que (la acción) · por (solo si hay una razón real)   (PASO n / POR QUÉ)
   'k' comprobación → que · por   (COMPROBAMOS)
   'x' casos → caso · ent   (¿QUÉ CASO ES? / ENTONCES)
   ojo (en cualquier tipo): el error que el propio paso invita a cometer.
   Sin t: formato antiguo «Qué hago / Por qué» (no usarlo en visores nuevos). */
/* GUÍA PARA ESCRIBIR LAS CAJAS (la misma que en la app de Matemáticas; leerla antes de crear cualquier visor)
   1. Persona: primera del plural («vemos», «medimos», «comprobamos»). Nunca «hago» ni impersonal.
   2. Una idea por campo y una frase por campo. Los números y unidades del texto son los mismos que se ven dibujados en ese paso.
   3. Cada paso del array es una pulsación: el número de pasos y su orden deben coincidir con lo que pinta draw(w,i).
   4. Elegir el tipo por lo que hace el paso, no por costumbre:
      'c' CONCEPTO — cuando aparece algo nuevo que hay que entender. Primero se construye y al final se nombra:
          ver = lo concreto que se ve en pantalla · sig = qué significa · esc = cómo se escribe (símbolo, unidad) · nom = el término, solo cuando ya se ha entendido.
          Ej.: {t:'c',ver:'El rayo llega al espejo y sale en otra dirección.',sig:'La luz rebota y sigue en el mismo medio.',nom:'reflexión'}
      'p' PROCEDIMIENTO — una acción con los datos reales. «por» solo si hay una razón que el alumno no vería solo; si no, se omite.
          Se numeran solos («Paso 1, 2…»). Si hay un segundo camino, su primer paso lleva rs:true para volver a empezar en «Paso 1».
          Ej.: {t:'p',que:'Medimos el ángulo entre el rayo y la normal: 35°.',por:'Los ángulos de la luz se miden siempre desde la normal.'}
      'k' COMPROBAMOS — el cierre de un cálculo o una medida: una comprobación que el alumno pueda repetir (otra vía, orden de magnitud, unidades).
          Ej.: {t:'k',que:'El ángulo de reflexión también mide 35°.',por:'En la reflexión, el ángulo de incidencia y el de reflexión son iguales.'}
      'x' CASOS — cuando lo que pasa depende de una condición. caso = la condición que se observa · ent = la consecuencia.
          Ej.: {t:'x',caso:'El rayo pasa del aire al agua con un ángulo inclinado.',ent:'Cambia de medio y se desvía: es una refracción.'}
   5. «Ojo» (campo ojo, en cualquier tipo): el error que ESE paso invita a cometer, en una frase y con un contraejemplo si cabe.
      Solo con errores que recoja el libro o las notas del docente. Si se sospecha un error típico no documentado, pasar antes la skill de
      conocimiento didáctico del contenido (pedagogical-content-knowledge-developer). No poner «Ojo» en todos los pasos: pierde fuerza.
      (Los ejemplos de esta guía son ilustrativos: el contenido real sale del libro de la unidad.)
   6. Física y Química: siempre número y unidad, con espacio y coma decimal (3,0 · 10⁸ m/s; 35°). Si el paso usa una magnitud, «esc» da su símbolo y su unidad.
   7. Colores con significado: verde solo para lo correcto o verdadero; rojo solo para lo incorrecto o falso.
   8. Antes de publicar un visor, recorrer todos sus ejemplos y comprobar que las cuentas y las unidades son correctas. */
function cajaHTML(s){
  const R=(l,t,c)=>t?'<b'+(c?' class="'+c+'"':'')+'>'+l+'</b><span'+(c?' class="'+c+'"':'')+'>'+t+'</span>':'';
  let h;
  if(s.t==='c')h=R('Lo que vemos',s.ver)+R('Lo que significa',s.sig)+R('Se escribe así',s.esc)+(s.nom?R('Se llama','<strong class="nm">'+s.nom+'</strong>'):'');
  else if(s.t==='p')h=R('Paso '+s.n,'<span class="acc">'+s.que+'</span>')+R('Por qué',s.por);
  else if(s.t==='k')h=R('Comprobamos','<span class="acc">'+s.que+'</span>')+R('Por qué',s.por);
  else if(s.t==='x')h=R('¿Qué caso es?',s.caso)+R('Entonces',s.ent);
  else h=R('Qué hago',s.que)+R('Por qué',s.por);
  return h+R('Ojo',s.ojo,'ojo');
}
/* Visor paso a paso: steps=[{t,…}], draw(work,i) pinta el estado completo del paso i */
function Player(host,steps,draw){
  let np=0;steps.forEach(s=>{if(s.t==='p'){if(s.rs)np=0;s.n=++np}});
  host.innerHTML='<div class="work"></div>'+
    '<div class="explain"></div>'+
    '<div class="bar"><span class="grp"><button type="button" class="btn" data-a="prev">◀ Anterior</button><button type="button" class="btn pri" data-a="next">Siguiente ▶</button></span>'+
    '<span class="prog" aria-live="polite"></span><button type="button" class="btn" data-a="reset">↺ Reiniciar</button></div>';
  const work=$('.work',host),box=$('.explain',host),prog=$('.prog',host);
  const bp=$('[data-a=prev]',host),bn=$('[data-a=next]',host),N=steps.length;let i=0;
  function show(){draw(work,i);if(steps[i].nom)work.insertAdjacentHTML('beforeend','<p class="term">'+steps[i].nom+'</p>');box.innerHTML=cajaHTML(steps[i]);
    prog.textContent=steps[0].t?(i+1)+' de '+N:'Paso '+(i+1)+' de '+N;bp.disabled=i===0;bn.disabled=i===N-1;if(hookPaso)hookPaso()}
  const api={next(){if(i<N-1){i++;show()}},prev(){if(i>0){i--;show()}},reset(){i=0;show()},
    atEnd:()=>i===N-1,atStart:()=>i===0,pos:()=>i,len:()=>N,toEnd(){i=N-1;show()}};
  bp.onclick=api.prev;bn.onclick=api.next;$('[data-a=reset]',host).onclick=api.reset;
  activo=api;show();return api;
}
/* Pizarra fija para explicaciones teóricas. cfg={q:'pregunta que queda fija',lista:[[[códigos],'texto literal que se copia'],…],
   steps:[{c:'1a',t:'c'|'x',pasa,por | si,ent, ojo, nom}], svg:i=>'svg completo del estado i (misma estructura en todos los pasos)'}.
   Panel: 'c' → QUÉ PASA / POR QUÉ · 'x' → SI… / ENTONCES · 'p' → QUÉ HAGO / POR QUÉ · lista es opcional (se omite si la pizarra ya es el texto que se copia) · ojo (solo preconcepciones documentadas en la ficha PCK). */
function pzPanel(s){
  const R=(l,t,c)=>t?'<p'+(c?' class="'+c+'"':'')+'><b>'+l+'</b><span>'+t+'</span></p>':'';
  return'<p class="pzh"><span class="pzc">'+s.c+'</span>'+(s.nom?'<span class="pznom">'+s.nom+'</span>':'')+'</p>'+
    (s.t==='x'?R('Si…',s.si)+R('Entonces',s.ent):s.t==='p'?R('Qué hago',s.hago)+R('Por qué',s.por):R('Qué pasa',s.pasa)+R('Por qué',s.por))+R('Ojo',s.ojo,'ojo')}
function Pizarra(host,cfg){
  const steps=cfg.steps,N=steps.length,cod=steps.map(x=>x.c);
  host.innerHTML='<div class="work"></div>'+
    '<div class="bar"><span class="grp"><button type="button" class="btn" data-a="prev">◀ Anterior</button><button type="button" class="btn pri" data-a="next">Siguiente ▶</button></span>'+
    '<span class="prog" aria-live="polite"></span><button type="button" class="btn" data-a="reset">↺ Reiniciar</button></div>';
  const work=$('.work',host),prog=$('.prog',host),bp=$('[data-a=prev]',host),bn=$('[data-a=next]',host);let i=0,abierto=false;
  /* Modo «una línea» (cfg.una): cada paso lleva l = la línea que se proyecta (se sustituye al pasar al siguiente). Sin lista ni panel. */
  function showUna(){
    const s=steps[i],pant=host.closest('.pant');if(pant)pant.classList.add('una');
    const mas=(MODO==='repaso'&&ruta.ap!=='guion'&&ruta.ap!=='clase')?'<details class="pzmas"'+(abierto?' open':'')+'><summary>ⓘ Qué pasa y por qué</summary><aside class="pzpan">'+pzPanel(s)+'</aside></details>':'';
    work.innerHTML='<div class="pz una'+(cfg.cls?' '+cfg.cls:'')+'">'+(cfg.q?'<p class="preg"'+(i?' style="visibility:hidden"':'')+'>'+cfg.q+'</p>':'')+
      '<p class="pzline" aria-live="polite"><span class="pzc">'+s.c+'</span><span>'+(s.l||(s.t==='x'?s.si+' '+s.ent:s.t==='p'?s.hago:s.pasa))+'</span></p>'+mas+'<div class="pzsv">'+cfg.svg(i)+'</div></div>';
    const d=$('.pzmas',work);if(d)d.addEventListener('toggle',()=>{abierto=d.open})}
  function lista(){return'<ol class="pzlis" aria-label="Lo que se copia">'+cfg.lista.map(l=>{const k=Math.min(...l[0].map(c=>cod.indexOf(c)));
    const st=l[0].indexOf(cod[i])>=0?'act':k<=i?'past':'fut';
    return'<li class="'+st+'"><span class="pzc">'+l[0].join(', ')+'</span><span>'+l[1]+'</span></li>'}).join('')+'</ol>'}
  function show(){
    if(true)showUna();else
    work.innerHTML='<div class="pz">'+(cfg.q?'<p class="preg">'+cfg.q+'</p>':'')+'<div class="pzg"><div class="pzl">'+(cfg.lista?lista():'')+'<div class="pzsv">'+cfg.svg(i)+'</div></div>'+
      '<aside class="pzpan" aria-live="polite">'+pzPanel(steps[i])+'</aside></div></div>';
    prog.textContent=(i+1)+' de '+N+', '+cod[i];bp.disabled=i===0;bn.disabled=i===N-1;if(hookPaso)hookPaso()}
  const api={next(){if(i<N-1){i++;show()}},prev(){if(i>0){i--;show()}},reset(){i=0;show()},
    atEnd:()=>i===N-1,atStart:()=>i===0,pos:()=>i,len:()=>N,toEnd(){i=N-1;show()}};
  bp.onclick=api.prev;bn.onclick=api.next;$('[data-a=reset]',host).onclick=api.reset;
  activo=api;show();return api;
}
/* Utilidades comunes de las pizarras fijas. st = índice de la pulsación (0..N-1).
   V: pieza reservada (ocupa su sitio aunque no se vea) · O: opacidad · et: etiqueta con código (activa en azul y negrita, terminada en gris) ·
   fl/pl: flecha y píldora, solo en el paso activo. */
function pzK(st){
  const f=n=>(+n).toFixed(1),V=c=>c?'':' visibility="hidden"',O=x=>' opacity="'+x+'"';
  const MK='<defs><marker id="fpz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--a)"/></marker></defs>';
  const et=(x,y,code,t,act,anc,sz,vis)=>'<text x="'+x+'" y="'+y+'" font-size="'+(sz||23)+'"'+(anc?' text-anchor="'+anc+'"':'')+' fill="'+(st===act?'var(--a)':'var(--muted)')+'"'+V(st>=(vis===undefined?act:vis))+'><tspan font-weight="700">'+code+'</tspan>: <tspan font-weight="'+(st===act?700:400)+'">'+t+'</tspan></text>';
  const fl=(x1,y1,x2,y2,on)=>'<line x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'" stroke="var(--a)" stroke-width="3" marker-end="url(#fpz)"'+V(on)+'/>';
  const pl=(t,cx,cy,on,sz)=>{sz=sz||18;const w=t.length*sz*.545+26,hh=(sz+10)/2;return'<g'+V(on)+'><rect x="'+f(cx-w/2)+'" y="'+f(cy-hh)+'" width="'+f(w)+'" height="'+(sz+10)+'" rx="'+hh+'" fill="var(--bg)" stroke="var(--a)" stroke-width="2"/>'+
      '<text x="'+cx+'" y="'+f(cy+sz*.33)+'" text-anchor="middle" font-size="'+sz+'" font-weight="700" fill="var(--a)">'+t+'</text></g>'};
  return{f,V,O,MK,et,fl,pl}}

/* REGISTRO: solo en el navegador del aula marcado como del docente (se activa con el enlace #docente o en el Guion del docente). El alumnado no mide ni guarda nada. */
let REGISTRO=false;try{REGISTRO=localStorage.getItem(ID+'-docente')==='1'}catch(e){}
if(TEST){REGISTRO=true;MODO='clase'}
/* Enlace del docente: abrir la app con #docente (o ?docente) activa el registro en este navegador, lo deja guardado y entra en modo Clase;
   #nodocente lo desactiva. El enlace del alumnado (sin nada al final) no cambia nada. */
(()=>{try{const hs=(location.hash||'').slice(1).toLowerCase(),qs=(location.search||'').toLowerCase();
  const on=hs==='docente'||/[?&]docente(=|&|$)/.test(qs),off=hs==='nodocente';
  if(on||off){REGISTRO=on;try{localStorage.setItem(ID+'-docente',on?'1':'0')}catch(e){}
    if(on){MODO='clase';try{localStorage.setItem(ID+'-modo','clase')}catch(e){}}
    if(hs==='docente'||hs==='nodocente'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}}}catch(e){}})();
/* Temporizador de «Al cuaderno». Un único reloj para toda la app; vive fuera de las pantallas, así no se pierde al pulsar «Siguiente».
   Guarda la hora de fin (no resta segundos), de modo que no se retrasa. Mide el tiempo real en marcha y lo guarda en este dispositivo (clave <ID>-crono). */
const TM=(()=>{
  let s=null,ctx=null,timer=null,ac=null,hook=null;
  const now=()=>Date.now();
  const lee=()=>LS.get(ID+'-crono',{}) ;
  const left=()=>!s?0:s.run?Math.max(0,s.end-now()):s.left;
  const real=()=>!s?0:s.acum+(s.run?now()-s.last:0);
  const fmt=ms=>{const t=Math.ceil(ms/1000),m=Math.floor(t/60),z=t%60;return m+':'+(z<10?'0':'')+z};
  function commit(){if(!s||!REGISTRO)return;const r=real(),d=r-s.com;if(d<=0)return;s.com=r;
    const o=lee(),x=o[s.key]||(o[s.key]={n:0,ms:0});x.ms+=d;const pr=!s.cnt;if(!s.cnt){x.n++;s.cnt=1}LS.set(ID+'-crono',o);if(hook)hook(s.key,d,pr)}
  function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    [0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);
      const T=ac.currentTime+t;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.35,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+.25);o.start(T);o.stop(T+.3)})}catch(e){}}
  function corner(){let c=document.getElementById('tmr');if(!c){c=document.createElement('div');c.id='tmr';c.hidden=true;document.body.appendChild(c)}return c}
  const ctl=()=>'<button type="button" class="btn" data-tm="pp" aria-label="Pausa o reanudar"></button><button type="button" class="btn" data-tm="mas">+1 min</button><button type="button" class="btn" data-tm="rs">↺ Reiniciar</button>';
  function paint(){
    const L=left(),txt=s&&s.done?'Tiempo':fmt(L);
    document.querySelectorAll('.tm-t').forEach(e=>{e.textContent=txt;e.classList.toggle('fin',!!(s&&s.done))});
    document.querySelectorAll('[data-tm=pp]').forEach(b=>{b.textContent=s&&s.run?'⏸ Pausa':'▶ Seguir';b.disabled=!!(s&&s.done)});
  }
  function view(){
    const c=corner(),here=s&&ctx===s.key;
    document.querySelectorAll('.tmin').forEach(e=>{const k=e.dataset.key;
      e.innerHTML=s&&s.key===k?'<span class="tm-t big"></span>'+ctl()+'<button type="button" class="btn" data-tm="x" aria-label="Cerrar temporizador">✕</button>':
        '<button type="button" class="btn pri" data-tm="go" data-key="'+k+'" data-min="'+e.dataset.min+'">⏱ '+e.dataset.min+' min: pulsa para empezar</button>'});
    c.hidden=!s||here;
    if(!s||here)c.innerHTML='';
    if(s&&!here)c.innerHTML='<span class="tm-t"></span>'+ctl()+'<button type="button" class="btn" data-tm="x" aria-label="Cerrar temporizador">✕</button>';
    paint();
  }
  function tick(){if(!s)return;if(s.run&&s.end-now()<=0){s.acum+=s.end-s.last;s.last=s.end;s.run=false;s.left=0;s.done=1;commit();beep();view()}paint()}
  function stop(){commit();s=null;if(timer){clearInterval(timer);timer=null}view()}
  function act(a,el){
    if(a==='go'){if(s)commit();const m=+el.dataset.min;s={key:el.dataset.key,min:m,run:1,end:now()+m*60000,left:m*60000,acum:0,last:now(),com:0,cnt:0,done:0};
      try{ac=ac||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
      if(!timer)timer=setInterval(tick,250);view();return}
    if(!s)return;
    if(a==='pp'){if(s.done)return;if(s.run){s.acum+=now()-s.last;s.left=Math.max(0,s.end-now());s.run=0}else{s.end=now()+s.left;s.last=now();s.run=1}}
    else if(a==='mas'){if(s.done){s.done=0;s.run=1;s.end=now()+60000;s.last=now();s.left=60000}else if(s.run)s.end+=60000;else s.left+=60000}
    else if(a==='rs'){commit();s.acum=0;s.com=0;s.cnt=0;s.last=now();s.run=0;s.done=0;s.left=s.min*60000}
    else if(a==='x'){stop();return}
    paint();
  }
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tm]');if(b){act(b.dataset.tm,b);b.blur()}});
  return{
    /* Pantalla visible con «Al cuaderno»: key o null */
    mira(k){ctx=k;view()},
    close:stop,
    onCommit(f){hook=f},
    html:(k,m)=>'<span class="tmin" data-key="'+k+'" data-min="'+m+'"></span>',
    stat:k=>{const x=lee()[k];return x&&x.n?{n:x.n,min:x.ms/x.n/60000}:null}
  };
})();

/* Registro de uso en clase. Solo funciona en el navegador marcado como del docente (<ID>-docente = 1; se activa en el Guion del docente).
   Cada clase = un registro local (<ID>-reg) por fecha_grupo: sigue aunque se cambie de bloque ese día. Claves: <bloque>_<id de pantalla>_<fase>.
   Cada ordenador guarda lo suyo (un ordenador por grupo es lo normal); cada uno envía sus clases.
   Se envía a mano al formulario de Google FORM_REG (una fila por clase). Si una clase ya enviada sigue, vuelve a quedar pendiente y se reenvía: vale la última fila de cada id.
   Formato del resumen: R3*id*grupo*bloques(+)*HHMM inicio*HHMM fin*nEnvío ~ F|bloque (B0, B1…)|epígrafe|pantalla|fases alcanzadas|s de copia (punto final) ~ P|hasta:<pág.>|sigue:<pág.>|ult:<pág.>|tot:<págs.> (página absoluta de la unidad: la más alta con ≥10 s, la siguiente, la última vista y el total; P|- si ninguna) ~ bloque|epígrafe|pantalla|<fase>:<segundos>[!] ~ … ~ t|bloque|epígrafe|pantalla:<segundos>/<usos> ~ suma
   fases: e explicación · r respuestas · c copia · k comprobación · i interrupción · «!» = tramo de más de 15 min sin pulsar nada (dudoso). */
/* Formulario único de registro de tiempos (Matemáticas y FyQ, una sola hoja). entry.668325703 = App · entry.880561680 = resumen R3*, que la app añade al final.
   El código de App sale solo de APP.id: 'fq-ud2' → Fq_UD2. Al copiar la app a otra UD basta con cambiar APP.id. */
const COD_REG=(()=>{const m=/^([a-z]+)-ud(\d+)$/i.exec(ID);return m?m[1][0].toUpperCase()+m[1].slice(1).toLowerCase()+'_UD'+m[2]:ID})();
const FORM_REG='https://docs.google.com/forms/d/e/1FAIpQLScvhivJ2GiLLZYQ6a7ZGIeX0VBVXw4BKiABQDFub-LEsHM2Mg/viewform?usp=pp_url&entry.668325703='+encodeURIComponent(COD_REG)+'&entry.880561680=';
/* Franjas de clase del centro (horario 26/27). El reloj de clase cuenta lo que falta para el final de la franja en curso. Cambiar aquí si cambia el timbre. */
const FRANJAS=[['8:30','9:20'],['9:25','10:15'],['10:35','11:25'],['11:30','12:20'],['12:40','13:30'],['13:35','14:25']];
/* En prueba: una sola franja de 50 min que empieza al entrar en el modo prueba */
if(TEST){try{const d=new Date(+sessionStorage.getItem(ID+'-test-ini')),e=new Date(d.getTime()+50*60000),z=x=>String(x).padStart(2,'0');
  FRANJAS.length=0;FRANJAS.push([d.getHours()+':'+z(d.getMinutes()),e.getHours()+':'+z(e.getMinutes())])}catch(_){}}
/* Epígrafe e identificador fijo de cada pantalla (para el registro y la temporización).
   ep: se toma de p.ep si existe; si no, del rótulo superior (kick): «Punto 2.1 · …» → 2.1 · «R4 · …» → R4 · «Bloque 1 · 2.2» → 2.2.
   «Antes de empezar…» y «Para terminar…» → '-' (general). Sin epígrafe en el rótulo → hereda el de la pantalla anterior.
   id: p.id si existe; si no, sale del título. Si se cambia el título de una pantalla ya dada en clase, poner id:'<id anterior>' para no romper el historial. */
const EPS={};
function infoPant(sid){if(EPS[sid])return EPS[sid];const s=SESIONES.find(x=>x.id===sid),ep=[],pid=[],vis={};let cur='-';
  (s?s.pantallas:[]).forEach(p=>{let e=p.ep||null,m;const k=String(p.kick||'');
    if(!e){if(/^(Antes de empezar|Para terminar)/.test(k))e='-';else if((m=/Punto\s+(\d+(?:\.\d+)*)/.exec(k)))e=m[1];else if((m=/\b(R\d+)\b/.exec(k)))e=m[1];else if((m=/·\s*(\d+(?:\.\d+)*)\s*$/.exec(k)))e=m[1]}
    if(!e)e=cur;else if(e!=='-')cur=e;ep.push(e);
    const b=String(p.id||p.titulo||'').replace(/<[^>]+>/g,'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'p';
    let q=b,n=2;while(vis[q])q=b+'-'+n++;vis[q]=1;pid.push(q)});
  return EPS[sid]={ep,pid}}
const RG=(()=>{
  const MAXT=15*60000,CAD=30000,FL={exp:'e',resp:'r',copia:'c',comp:'k',interr:'i'};
  let S=null,tr=null,pgt=null,timer=null,clk=null,cb=null,ult=null,ultCur=null,ultPg=0,cerrada=false;
  const hoy=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
  const hm=ms=>{const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getHours())+z(d.getMinutes())};
  const gid=g=>String(g||'sin').replace(/[^A-Za-z0-9]/g,'');
  const grupoGuardado=()=>{const o=LS.get(ID+'-grupo',null);return o&&o.g&&Date.now()-o.t<30*60000?o.g:null};
  const tocaG=()=>{if(S&&S.grupo)LS.set(ID+'-grupo',{g:S.grupo,t:Date.now()})};
  const mkId=s=>s.fecha+'_'+gid(s.grupo);
  const lee=()=>LS.get(ID+'-reg',{});
  const pend=d=>!d.envAt||d.mod>d.envAt;
  function paintE(){if(cb)cb()}
  function suma(a,b){Object.keys(b||{}).forEach(k=>{a[k]=(a[k]||0)+b[k]})}
  function cierra(){if(!tr)return;const ms=Date.now()-tr.t0,k=S.ses+'_'+(infoPant(S.ses).pid[tr.i]||('p'+tr.i))+'_'+tr.f;tr=null;if(ms<=0)return;
    S.ag[k]=(S.ag[k]||0)+ms;if(ms>MAXT)S.dud[k]=(S.dud[k]||0)+ms;S.sucio=1}
  /* Páginas absolutas: tiempo por página de la unidad (S.pg[n] en ms) y última página vista (S.pgU) */
  function cierraPg(){if(!pgt)return;const ms=Date.now()-pgt.t0,n=pgt.n;pgt=null;if(ms<=0||!S)return;S.pg[n]=(S.pg[n]||0)+ms;S.sucio=1}
  function mueve(i,f){if(tr&&tr.i===i&&tr.f===f)return;cierra();tr={i,f,t0:Date.now()}}
  function carga(s){const ex=s.grupo?lee()[s.id]:null;
    if(ex){suma(s.ag,ex.ag);suma(s.dud,ex.dud);Object.keys(ex.tm||{}).forEach(k=>{const t=s.tm[k]||(s.tm[k]={ms:0,n:0});t.ms+=ex.tm[k].ms;t.n+=ex.tm[k].n});s.ini=Math.min(s.ini,ex.ini||s.ini);suma(s.pg,ex.pg);if(!s.pgU)s.pgU=ex.pgU||0;(ex.blq||[]).forEach(b=>{if(s.blq.indexOf(b)<0)s.blq.unshift(b)})}}
  function flush(){if(!S||!S.grupo||!S.sucio)return;S.sucio=0;const o=lee(),prev=o[S.id]||{};
    o[S.id]={v:3,id:S.id,fecha:S.fecha,grupo:S.grupo,blq:S.blq,ini:S.ini,fin:Date.now(),ag:S.ag,dud:S.dud,tm:S.tm,pg:S.pg,pgU:S.pgU,mod:Date.now(),envAt:prev.envAt||0,nEnv:prev.nEnv||0,rp:prev.rp||[],rps:prev.rps||[]};
    LS.set(ID+'-reg',o);tocaG();paintE()}
  function tick(){if(!S)return;if(tr&&!document.hidden){const{i,f}=tr;cierra();tr={i,f,t0:Date.now()}}if(pgt&&!document.hidden){const n=pgt.n;cierraPg();pgt={n,t0:Date.now()}}flush()}
  function fin(){if(!S)return;cierra();cierraPg();flush()}
  document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden)fin();else{if(S.cur)mueve(S.cur.i,S.int?'interr':S.cur.f);if(S.pgU&&!pgt)pgt={n:S.pgU,t0:Date.now()}}});
  window.addEventListener('pagehide',fin);
  /* Clave de tiempo: <bloque>_<id pantalla>_<fase> · de tiempos del temporizador: <bloque>_<id pantalla> */
  const pk=k=>{const m=/^([^_]+)_(.+?)(?:_(exp|resp|copia|comp|interr))?$/.exec(k);if(!m)return null;const I=infoPant(m[1]),j=I.pid.indexOf(m[2]);
    return{b:m[1],pid:m[2],f:m[3],j,ep:j<0?'?':I.ep[j],bi:SESIONES.findIndex(x=>x.id===m[1])}};
  /* Código de bloque de la temporización (B0, B1…) sacado de la etiqueta «Bloque n · …»; si no la hay, el id interno */
  const bc=s=>{const x=SESIONES.find(z=>z.id===s),m=x&&/Bloque\s+(\d+)/.exec(x.etq||'');return m?'B'+m[1]:s};
  const ord=(a,b)=>{const x=pk(a),y=pk(b);return x.bi!==y.bi?x.bi-y.bi:x.j-y.j};
  /* Punto final: la pantalla más avanzada (orden del bloque) con al menos 10 s de trabajo; qué fases tuvo y cuánto se copió */
  function frontera(d){const T={};Object.keys(d.ag).forEach(k=>{const m=pk(k);if(!m||!m.f||m.f==='interr'||m.j<0)return;const z=m.b+'_'+m.pid;(T[z]||(T[z]={m,ms:0,f:{}})).ms+=d.ag[k];T[z].f[m.f]=(T[z].f[m.f]||0)+d.ag[k]});
    const c=Object.values(T).filter(x=>x.ms>=10000).sort((a,b)=>a.m.bi!==b.m.bi?a.m.bi-b.m.bi:a.m.j-b.m.j).pop();
    return c?{b:c.m.b,ep:c.m.ep,pid:c.m.pid,fases:['exp','resp','copia','comp'].filter(f=>(c.f[f]||0)>=2000).map(f=>FL[f]).join(''),copia:Math.round((c.f.copia||0)/1000)}:null}
  /* Página absoluta donde se quedó la clase: la más alta con al menos 10 s; «sigue» = la siguiente (propuesta: si en «hasta» quedó la copia a medias, se repite esa) */
  function pgFr(d){const o=d&&d.pg||{},ns=Object.keys(o).filter(n=>o[n]>=10000).map(Number).filter(n=>n>0);if(!ns.length)return null;
    const h=Math.max.apply(null,ns),tot=pgMapa().tot;return{hasta:h,sigue:Math.min(h+1,tot),ult:d.pgU||h,tot}}
  function texto(d){const sg=ms=>Math.round(ms/1000);
    const fil=Object.keys(d.ag).filter(k=>d.ag[k]>=1000&&pk(k)&&pk(k).f).sort(ord).map(k=>{const m=pk(k);return[bc(m.b),m.ep,m.pid,FL[m.f]+':'+sg(d.ag[k])+(d.dud&&d.dud[k]?'!':'')].join('|')});
    const tms=Object.keys(d.tm||{}).filter(pk).sort(ord).map(k=>{const m=pk(k);return['t',bc(m.b),m.ep,m.pid+':'+sg(d.tm[k].ms)+'/'+d.tm[k].n].join('|')});
    const fr=frontera(d),pf=pgFr(d);
    const s=[['R3',d.id,d.grupo,(d.blq||[]).map(bc).join('+'),hm(d.ini),hm(d.fin),'n'+((d.nEnv||0)+1)].join('*'),'F|'+(fr?[bc(fr.b),fr.ep,fr.pid,fr.fases,fr.copia].join('|'):'-'),'P|'+(pf?['hasta:'+pf.hasta,'sigue:'+pf.sigue,'ult:'+pf.ult,'tot:'+pf.tot].join('|'):'-')].concat(fil,tms,(d.rp||[]).map(r=>['p',r.ep,r.tp,r.c,(r.n||[]).join('/'),r.pr,r.s,(r.o||[]).join(',')].concat(r.pv!=null?[r.pv,r.rx||0]:[]).join('|')),(d.rps||[]).map(x=>['pq',x.pb,x.t,x.rx,x.sk,x.n].concat(x.d!=null?[x.d]:[]).join('|'))).join('~');
    return s+'~'+DEB.sum(s)}
  return{
    set cb(f){cb=f;paintE()},
    begin(ses){this.stop();cerrada=false;ult=ses;if(!REGISTRO)return;S={fecha:hoy(),grupo:grupoGuardado(),ses,blq:[ses],ini:Date.now(),ag:{},dud:{},tm:{},pg:{},pgU:0,cur:null,int:0,sucio:0};S.id=mkId(S);carga(S);timer=setInterval(tick,CAD);clk=setInterval(paintE,10000);paintE()},
    stop(){if(!S)return;fin();clearInterval(timer);clearInterval(clk);timer=null;clk=null;S=null;tr=null;pgt=null;paintE()},
    fase(i,f){if(!S)return;S.cur={i,f};if(!S.int)mueve(i,f)},
    /* Página absoluta en pantalla (la llama prog() en cada pulsación) */
    pag(n){if(!S||!(n>0))return;S.pgU=n;if(pgt&&pgt.n===n)return;cierraPg();pgt={n,t0:Date.now()};S.sucio=1},
    /* Página «hasta» de la clase en curso (incluye el tramo abierto) */
    pgHasta(){if(!S)return 0;const o=Object.assign({},S.pg);if(pgt)o[pgt.n]=(o[pgt.n]||0)+Date.now()-pgt.t0;const f=pgFr({pg:o,pgU:S.pgU});return f?f.hasta:0},
    inter(on){if(!S||!S.cur)return;S.int=on?1:0;mueve(S.cur.i,on?'interr':S.cur.f)},
    enInter:()=>!!(S&&S.int),
    grupo:()=>S?S.grupo:null,
    setGrupo(g){if(!S&&ult&&REGISTRO){this.begin(ult);if(ultCur){S.cur=ultCur;mueve(ultCur.i,ultCur.f)}if(ultPg)this.pag(ultPg)}if(!S||S.grupo===g){paintE();return}const cur=S.cur,it=S.int,pu=S.pgU;
      if(!S.grupo){S.grupo=g;S.id=mkId(S);carga(S)}
      else{const ses=S.ses;this.stop();this.begin(ses);S.grupo=g;S.id=mkId(S);S.ag={};S.dud={};S.tm={};S.pg={};S.pgU=0;carga(S);if(cur){S.cur=cur;S.int=it;mueve(cur.i,it?'interr':cur.f)}if(pu)this.pag(pu)}
      S.sucio=1;flush()},
    tm(key,d,primera){if(!S)return;const q=String(key).split('-'),k=q[0]+'_'+(infoPant(q[0]).pid[+q[1]]||('p'+q[1])),t=S.tm[k]||(S.tm[k]={ms:0,n:0});t.ms+=d;if(primera)t.n++;S.sucio=1},
    actual:()=>S?S.id:null,
    /* ms de la pantalla i en las fases fs dentro de la clase en curso (incluye el tramo abierto) */
    msPant(i,fs){if(!S)return 0;const pid=infoPant(S.ses).pid[i];let t=0;fs.forEach(f=>{t+=S.ag[S.ses+'_'+pid+'_'+f]||0});if(tr&&tr.i===i&&fs.indexOf(tr.f)>=0)t+=Date.now()-tr.t0;return t},
    /* Reloj de clase: hora actual y minutos que faltan para el final de la franja en curso (null fuera de franja) */
    reloj(){if(!S||!S.grupo)return null;const d=new Date(),z=x=>String(x).padStart(2,'0'),ahora=d.getHours()*60+d.getMinutes()+d.getSeconds()/60,mm=t=>{const a=t.split(':');return +a[0]*60+ +a[1]};
      const f=FRANJAS.find(x=>ahora>=mm(x[0])&&ahora<mm(x[1]));return{hora:d.getHours()+':'+z(d.getMinutes()),quedan:f?Math.ceil(mm(f[1])-ahora):null,fin:f?f[1]:null}},
    cerrada:()=>cerrada,
    /* Cierra el registro de la clase en curso (al enviarla): deja de contar hasta que se vuelva a pulsar un grupo */
    terminar(){if(!S)return;ultCur=S.cur;ultPg=S.pgU;this.stop();cerrada=true;paintE()},
    pendientes(){if(S&&tr){const{i,f}=tr;cierra();tr={i,f,t0:Date.now()}}flush();return Object.values(lee()).filter(pend).sort((a,b)=>a.ini-b.ini)},
    enviadas:()=>Object.values(lee()).filter(d=>!pend(d)).length,
    texto,frontera,pgFr,
    enlace:d=>FORM_REG&&!TEST?FORM_REG+encodeURIComponent(texto(d)):'',
    marcaEnviado(id){const o=lee();if(!o[id])return;o[id].envAt=Date.now();o[id].nEnv=(o[id].nEnv||0)+1;LS.set(ID+'-reg',o);paintE()},
    async todos(){return{fuente:'local',docs:Object.values(lee())}}
  };
})();
TM.onCommit((k,d,p)=>RG.tm(k,d,p));
const gidQ=g=>String(g).replace(/[^A-Za-z0-9]/g,'');
function quedaGet(g){const l=LS.get(ID+'-q-'+gidQ(g),null),x=REG.QUEDA.g[g];return l&&(!x||l.t>=x.t)?l:(x||null)}
const PROG=(()=>{
  const K=15;let fac=null;
  const tipo=p=>p.visor?'v':/^(Ahora vosotros|Práctica|Practica)/.test(p.kick||'')?'p':'f';
  const hoy=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())};
  const fF=s=>s.split('-').reverse().slice(0,2).join('/');
  function factores(){if(fac)return fac;const f=Object.assign({},REG.CAL.f),sr={v:0,f:0,p:0,c:0},se={v:0,f:0,p:0,c:0};
    try{Object.values(LS.get(ID+'-reg',{})).forEach(d=>{if(!d||!d.ag||!(d.fecha>REG.CAL.act))return;const fr=RG.frontera(d),T={};
      Object.keys(d.ag).forEach(k=>{const m=/^([^_]+)_(.+?)_(exp|resp|copia|comp|interr)$/.exec(k);if(!m)return;const z=m[1]+'|'+m[2];(T[z]||(T[z]={}))[m[3]]=(T[z][m[3]]||0)+d.ag[k]});
      Object.keys(T).forEach(z=>{const q=z.split('|'),sid=q[0],pid=q[1];if(fr&&fr.b===sid&&fr.pid===pid)return;const t=T[z];if(t.interr)return;
        const S=SESIONES.find(x=>x.id===sid);if(!S)return;const j=infoPant(sid).pid.indexOf(pid);if(j<0)return;const p=S.pantallas[j];
        const nc=((t.exp||0)+(t.resp||0)+(t.comp||0))/60000,c=(t.copia||0)/60000;
        if(p.min&&nc>0.2){const y=tipo(p);sr[y]+=nc;se[y]+=p.min}
        if(p.cuad&&p.cmin&&c>1){sr.c+=c;se.c+=p.cmin}})})}catch(e){}
    Object.keys(f).forEach(y=>{if(se[y])f[y]=(sr[y]+K*REG.CAL.f[y])/(se[y]+K)});
    return fac=f}
  function est(sid,j){const S=SESIONES.find(x=>x.id===sid),p=S.pantallas[j],R=REG.CAL.real[sid+'|'+infoPant(sid).pid[j]]||{},f=factores();
    const nc=R.e!=null?R.e:Math.max(0.4,(p.min||0.5)*f[tipo(p)]),c=p.cuad?(R.c!=null?R.c:(p.cmin||3)*f.c):0;
    return{nc,c,t:tipo(p),tot:nc+c,med:R.e!=null}}
  function objetivo(sid,g){const man=LS.get(ID+'-obj-'+hoy()+'_'+g,null);let o=null,src='';
    if(man&&man.ses===sid){o=man;src='fijado a mano hoy'}
    else{const D=(REG.PLAN.dias||{})[g]||{};let f=hoy(),d=D[f];
      if(!d&&TEST){f=Object.keys(D).sort().find(x=>x>=hoy())||Object.keys(D).sort().pop();d=f?D[f]:null}
      if(Array.isArray(d))d=d.find(x=>x.ses===sid)||null; /* un día puede abarcar varios bloques */
      if(d&&d.ses===sid){o=d;src='plan del '+fF(REG.PLAN.act)+(f!==hoy()?', prueba con el día '+fF(f):'')}}
    if(!o)return null;const I=infoPant(sid),j=o.hasta?I.pid.indexOf(o.hasta):o.ep?I.ep.lastIndexOf(o.ep):-1;return j<0?null:{j,src,salta:(o.salta||[]).map(x=>I.pid.indexOf(x)).filter(k=>k>=0)}}
  function minsTimbre(){const d=new Date(),a=d.getHours()*60+d.getMinutes()+d.getSeconds()/60,mm=t=>{const x=t.split(':');return +x[0]*60+ +x[1]};
    const f=FRANJAS.find(x=>a>=mm(x[0])&&a<mm(x[1]));return f?mm(f[1])-a:null}
  return{est,objetivo,minsTimbre,factores,hoy,tipo,reset(){fac=null}};
})();

document.addEventListener('keydown',e=>{
  const nv=NAV||activo;if(!nv||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();nv.next()}
  if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();nv.prev()}
  if(e.key==='ArrowDown'&&nv.pasoN){e.preventDefault();nv.pasoN()}
  if(e.key==='ArrowUp'&&nv.pasoP){e.preventDefault();nv.pasoP()}
});

/* Controles de números: campos + ejemplos preparados */
function Controls(host,id,fields,presets,onChange,fmt){
  host.innerHTML='<form class="ctl" novalidate>'+fields.map((f,k)=>
    '<label>'+f.label+'<input id="'+id+'-n'+k+'" type="number" inputmode="numeric" min="'+f.min+'" max="'+f.max+'" value="'+f.val+'"></label>').join('')+
    '<button class="btn pri" type="submit">Usar '+(fields.length>1?'estos números':'este número')+'</button>'+
    '<span class="presets">Ejemplos: '+presets.map((p,k)=>'<button type="button" class="btn" data-p="'+k+'">'+(fmt?fmt(p):[].concat(p).join(' y '))+'</button>').join('')+'</span>'+
    '<p class="err" hidden></p></form>';
  const form=$('form',host),err=$('.err',host),ins=[...host.querySelectorAll('input')];
  form.addEventListener('submit',e=>{e.preventDefault();const v=[];
    for(let k=0;k<ins.length;k++){const x=Number(ins[k].value),f=fields[k];
      if(!Number.isInteger(x)||x<f.min||x>f.max){err.textContent='Escribe un número entero entre '+f.min+' y '+f.max+'.';err.hidden=false;return}v.push(x)}
    err.hidden=true;ins.forEach(x=>x.blur());onChange(v)});
  host.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const p=[].concat(presets[+b.dataset.p]);
    p.forEach((x,k)=>ins[k].value=x);err.hidden=true;onChange(p)});
}
function shell(host){host.innerHTML='<div class="stack"><div class="c"></div><div class="p stack"></div></div>';return[$('.c',host),$('.p',host)]}


/* ================= 3. APARTADOS (uno por función; se reutilizan entre bloques) ================= */
const AP={};

/* Práctica: tipos de ejercicio. Cada tipo = {q(it) enunciado, campos(it) [{l:etiqueta,w:1 si es texto}], ok(it,valores) '' si acierta o mensaje de error, pista(it), sol(it)}.
   Estos dos son genéricos; los propios de la unidad se añaden debajo. */
const numUd=t=>{const m=/^\s*(-?[\d.,]+)\s*(.*)$/.exec(String(t));if(!m)return null;const s=m[1].replace(',','.');return s!==''&&isFinite(s)?[Number(s),m[2]]:null};
const udNorm=u=>String(u||'').toLowerCase().replace(/\s/g,'').replace(/[·*]/g,'.').replace(/²/g,'2').replace(/³/g,'3').replace(/\^/g,'');
const udOk=(it,u)=>!it.u||[].concat(it.u).some(x=>udNorm(x)===udNorm(u));
const numOk=(it,v)=>Math.abs(v-it.sol)<=(it.tol||0)+1e-9;

/* ================= 3b. PIEZAS DE LAS PANTALLAS DE CLASE ================= */
/* Bloque «Copiar al cuaderno»: C(título del punto o subpunto, [[nombre o '', [líneas]], …], ejemplo en HTML).
   Estructura implícita: el título y el nombre NOMBRAN; las líneas de la llave DESCRIBEN e INTERPRETAN; el ejemplo va rotulado y visual. */
const C=(t,g,e,o)=>({t,g,e,o});
/* Copia de algoritmo (portada de Mt): CP(título, [[paso, extra HTML], …], ejemplo, pregunta final). Pasos numerados, nunca llave. */
const CP=(t,s,e,x)=>({t,g:[],s,e,x});
const cpAlgoritmoHTML=c=>'<ol class="pasos">'+c.s.map((x,i)=>'<li><span class="pn">'+(i+1)+'</span><div class="pt"><p>'+x[0]+'</p>'+(x[1]||'')+'</div></li>').join('')+'</ol>'+(c.x?'<p class="pq">'+c.x+'</p>':'');
function cuadHTML(c){return'<p class="ct">'+c.t+'</p><div class="esq'+(c.o&&c.o.abajo?' abajo':'')+(c.o&&c.o.arriba?' arr':'')+'"><div class="eg">'+(c.s?cpAlgoritmoHTML(c):c.g.map(x=>'<div class="g'+(x[0]?'':' solo')+'">'+(x[0]?'<p class="k">'+x[0]+'</p>':'')+
  '<div class="ll">'+x[1].map(l=>'<p>'+(/^\d/.test(l)?'':'• ')+l+'</p>').join('')+'</div></div>').join(''))+'</div>'+
  '<div class="ej">'+(c.o&&c.o.regla?c.o.regla:'')+'<p class="ejt">EJEMPLO:</p>'+c.e+'</div></div>'}
const palabras=c=>(c.t+' '+c.g.map(x=>x[0]+' '+x[1].join(' ')).join(' ')+' '+(c.s?c.s.map(x=>x[0]+' '+(x[1]||'')).join(' ')+' '+(c.x||'')+' ':'')+c.e).replace(/<[^>]+>/g,' ').split(/\s+/).filter(w=>/[0-9A-Za-zÀ-ÿ]/.test(w)).length;
const vf=(fr,r)=>'<p class="preg">¿Verdadero o falso?</p><ol class="ops" type="a">'+fr.map(x=>'<li>'+x[0]+(r?' <span class="sol'+(/^Falso/.test(x[1])?' no':'')+'">'+x[1]+'</span>':'')+'</li>').join('')+'</ol>';
AP.cuaderno=function(host,ses){
  host.innerHTML='<div class="card cuaderno stack"><p class="muted">Así debe quedar tu cuaderno. Compáralo con el tuyo y completa lo que falte.</p>'+
    ses.pantallas.filter(p=>p.cuad).map(p=>'<div class="blq">'+cuadHTML(p.cuad)+'</div>').join('')+'</div>';
};

/* Portadas de bloque. B=[[código, nombre, [puntos]], …] con la numeración del libro. idxB pinta el índice (cur=-1: todos iguales); PB crea la pantalla de portada del punto n */
const idxB=(B,cur)=>'<ul class="bloqs">'+B.map((b,j)=>'<li class="'+(cur<0?'':j===cur?'act':'off')+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+
  (j===cur?'<ul>'+b[2].map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>').join('')+'</ul>';
const PB=(B,parte,n,kick)=>({parte,ep:B[n][0],kick:kick+', '+B[n][0],titulo:B[n][0]+'. '+B[n][1],cuerpo:idxB(B,n),
  nota:'Portada de bloque. Escriben el título «'+B[n][0]+'. '+B[n][1]+'» en el cuaderno y sitúan el punto dentro del tema.'});
const FORM_DEB=APP.formDeberes;
const LS={get(k,d){try{const v=localStorage.getItem(NS+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v))}catch(e){}}};
let ALU=LS.get(ID+'-alumno',null),EST=LS.get(ID+'-deb',null);
if(!ALU||typeof ALU!=='object')ALU={n:'',g:''};
/* Protección de datos: el nombre no se pide ni se guarda en el dispositivo (se escribe en el formulario). Borra el que hubiera quedado de versiones anteriores. */
if(ALU.n){ALU={n:'',g:ALU.g||''};LS.set(ID+'-alumno',ALU)}
if(!EST||typeof EST!=='object')EST={};
const conReg=d=>!d.sinReg;
/* Registro de los deberes (resumen F2). Solo funciona mientras esos deberes están abiertos en pantalla y no ve nada de lo que pasa fuera de la página.
   Tiempo activo: página visible y con el foco; a partir de 5 min sin tocar nada deja de sumar (y cuenta una pausa).
   Salidas: pérdida de foco de 5 s o más (bc/bs) y página oculta (hc/hs); se anotan en el siguiente apartado que se comprueba.
   Copiar: en el apartado donde está lo seleccionado. Pegar: en el apartado donde se pega, con el tipo de lo pegado (N número · F fracción · L fórmula · T texto).
   Además: táctil, mínima zona visible de la ventana (% de ancho x % de alto de la pantalla), pantalla siempre encendida (wake lock) y pausas de más de 5 min. */
const RNG=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
const DT={e:null,L:null,on:false,s0:0,li:0,off0:0,b0:0,h0:0,foc:true,vis:true,wl:null,
  start(e,L){DT.stop();DT.e=e;DT.L=L;const now=Date.now();
    if(!e.tp)e.tp={bc:0,bs:0,hc:0,hs:0,cp:0};
    try{e.tc=matchMedia('(pointer:coarse)').matches?1:0}catch(_){e.tc=0}
    DT.vis=document.visibilityState!=='hidden';DT.foc=true;DT.on=DT.vis;DT.s0=now;DT.li=now;DT.b0=0;DT.h0=0;DT.zona();DT.lock()},
  stop(){if(!DT.e)return;DT.upd();DT.guarda();try{if(DT.wl)DT.wl.release()}catch(_){}DT.wl=null;DT.e=null;DT.L=null},
  guarda(){LS.set(ID+'-deb',EST)},
  upd(){const e=DT.e;if(!e)return;const now=Date.now();if(DT.on){const f=Math.min(now,DT.li+300000);if(f>DT.s0)e.act=(e.act||0)+(f-DT.s0)}DT.s0=now},
  cambia(){const on=DT.foc&&DT.vis,now=Date.now();if(on===DT.on)return;DT.upd();
    if(!on)DT.off0=now;else{if(DT.off0&&now-DT.off0>300000)DT.e.pz=(DT.e.pz||0)+1;DT.li=now}DT.on=on;DT.s0=now},
  zona(){const e=DT.e;if(!e)return;try{const sw=screen.width||innerWidth,sh=screen.height||innerHeight,w=Math.min(100,Math.round(100*innerWidth/sw)),h=Math.min(100,Math.round(100*innerHeight/sh));
    e.zw=e.zw===undefined?w:Math.min(e.zw,w);e.zh=e.zh===undefined?h:Math.min(e.zh,h)}catch(_){}},
  lock(){try{if(navigator.wakeLock&&document.visibilityState==='visible')navigator.wakeLock.request('screen').then(l=>{if(!DT.e){try{l.release()}catch(_){}return}DT.wl=l;DT.e.wl=1;DT.guarda()},()=>{})}catch(_){}},
  /* Al comprobar un apartado: recibe lo acumulado desde el último «Comprobar»; en el primer intento, también el tiempo activo que ha llevado (s) */
  marca(e,x){DT.upd();const p=e.tp||{};['bc','bs','hc','hs'].forEach(k=>{x[k]=(x[k]||0)+(p[k]||0)});if(p.cp)x.cp=1;
    if(x.n===1){x.ta=Math.round(((e.act||0)-(e.la||0))/1000);e.la=e.act||0}e.tp={bc:0,bs:0,hc:0,hs:0,cp:0}},
  cat(t){t=String(t||'').trim();if(!t)return'';if(/^[-−]?\d+([.,]\d+)?\s*[a-zA-Zµ°º/·.²³\-]*$/.test(t))return'N';if(/^[-−]?\s*\d+\s*\/\s*\d+$/.test(t))return'F';if(/\\|\$|\^|=|frac/.test(t))return'L';return'T'},
  item(n){try{const s=n&&(n.nodeType===1?n:n.parentNode),sec=s&&s.closest?s.closest('.item'):null;if(!sec||!DT.L)return null;
    const it=DT.L[+sec.dataset.k];return it?(DT.e.it[it.id]||(DT.e.it[it.id]={n:0,f:0})):null}catch(_){return null}}
};
window.addEventListener('blur',()=>{if(!DT.e)return;DT.foc=false;DT.b0=Date.now();DT.cambia()});
window.addEventListener('focus',()=>{if(!DT.e)return;const now=Date.now();if(DT.b0){const t=now-DT.b0;if(t>=5000){DT.e.tp.bc++;DT.e.tp.bs+=t/1000}DT.b0=0}DT.foc=true;DT.cambia();DT.guarda()});
document.addEventListener('visibilitychange',()=>{if(!DT.e)return;const now=Date.now();
  if(document.visibilityState==='hidden'){DT.vis=false;DT.h0=now;DT.cambia();DT.guarda()}
  else{if(DT.h0){DT.e.tp.hc++;DT.e.tp.hs+=(now-DT.h0)/1000;DT.h0=0}DT.vis=true;DT.cambia();DT.lock();DT.guarda()}});
['pointerdown','keydown','input','scroll'].forEach(t=>window.addEventListener(t,()=>{if(!DT.e||!DT.on)return;const now=Date.now();
  if(now-DT.li>300000)DT.e.pz=(DT.e.pz||0)+1;DT.upd();DT.li=now},{passive:true,capture:true}));
document.addEventListener('copy',()=>{if(!DT.e)return;const a=document.activeElement;if(a&&a.id==='deb-cod')return;
  let x=null;try{x=DT.item(getSelection().anchorNode)}catch(_){}if(x)x.cp=1;else DT.e.tp.cp=1;DT.guarda()});
document.addEventListener('paste',ev=>{if(!DT.e)return;let t='';try{t=(ev.clipboardData||window.clipboardData).getData('text')}catch(_){}
  const c=DT.cat(t),x=DT.item(ev.target);if(x&&c){if((x.pg||'').indexOf(c)<0)x.pg=(x.pg||'')+c;DT.guarda()}},true);
window.addEventListener('resize',()=>{if(DT.e)DT.zona()});
window.addEventListener('pagehide',()=>{if(DT.e){DT.upd();DT.guarda()}});
/* Números de cada alumno: genera los apartados con su clave (0 si todavía no ha escrito su nombre) */
function debSemilla(d){if(!d.gen)return;const sd=(EST[d.id]||{}).sd||0;if(d._sd===sd&&d.items&&d.items.length)return;const g=d.gen(sd);d.items=g.items;d.gems=g.gems||[];d._sd=sd}
UDH.init.push(()=>{DEBERES.forEach(d=>{if(!d.items)d.items=[];debSemilla(d)});});
/* Cajitas y opciones. frac → numerador sobre denominador (neg: botón ± delante) · opc → elegir una opción. CAJA.leer() devuelve texto («3/5») o el índice elegido. */
const CAJA={
  inp(cls,lab){return'<input type="text" autocomplete="off" class="'+cls+'" aria-label="'+lab+'">'},
  html(tipo,o){o=o||{};
    if(tipo==='frac'){const fr='<span class="cj cj-frac">'+CAJA.inp('cj-n','Numerador')+'<span class="cj-bar"></span>'+CAJA.inp('cj-d','Denominador')+'</span>';
      return o.neg?'<span class="cj-sgw"><button type="button" class="btn cj-sg" data-cjsg title="Cambiar el signo" aria-label="Cambiar el signo del numerador">±</button>'+fr+'</span>':fr}
    if(tipo==='mult')return'<span class="opc mult" role="group">'+o.ops.map((t,i)=>'<label class="op"><input type="checkbox" name="mu-'+o.id+'" value="'+i+'"><span>'+t+'</span></label>').join('')+'</span>';
    if(tipo==='orden')return'<span class="ord" data-n="'+o.ops.length+'"><span class="ord-seq" aria-live="polite"></span><span class="ord-pool">'+(o.vista||o.ops.map((_,i)=>i)).map(i=>'<button type="button" class="btn ord-b" data-i="'+i+'">'+o.ops[i]+'</button>').join('')+'</span><button type="button" class="btn ord-x">↺ Empezar de nuevo</button></span>';
    if(tipo==='opc')return'<span class="opc'+(o.dib?' dib':'')+'" role="radiogroup">'+o.ops.map((t,i)=>'<label class="op"><input type="radio" name="op-'+o.id+'" value="'+i+'"><span>'+t+'</span></label>').join('')+'</span>';
    return''},
  bind(root){root.querySelectorAll('.ord').forEach(w=>{const seq=$('.ord-seq',w),v=[];
      const pinta=()=>{seq.innerHTML=v.length?v.map((i,k)=>'<span class="chip a">'+(k+1)+'. '+$('.ord-b[data-i="'+i+'"]',w).textContent+'</span>').join(''):'Toca las ondas, una a una, en orden.';
        w.querySelectorAll('.ord-b').forEach(b=>{b.disabled=v.indexOf(+b.dataset.i)>=0||w.querySelector('.ord-x').disabled});w.dataset.v=v.join(',')};
      w.querySelectorAll('.ord-b').forEach(b=>b.onclick=()=>{v.push(+b.dataset.i);pinta()});$('.ord-x',w).onclick=()=>{v.length=0;pinta()};pinta()});
    root.querySelectorAll('[data-cjsg]').forEach(b=>b.onclick=()=>{const n=b.parentNode.querySelector('.cj-n'),v=n.value.trim().replace(/[−–]/g,'-');
      n.value=v.charAt(0)==='-'?v.slice(1):'-'+v;n.focus();n.dispatchEvent(new Event('input',{bubbles:true}))})},
  /* Devuelve '' si no hay nada y null si falta una casilla imprescindible */
  leer(root){
    if(root.querySelector('.mult'))return[...root.querySelectorAll('.mult input:checked')].map(z=>z.value).join(',');
    const od=root.querySelector('.ord');if(od){const v=od.dataset.v||'',k=v?v.split(',').length:0;return!k?'':k<+od.dataset.n?null:v}
    if(root.querySelector('.opc')){const r=root.querySelector('.opc input:checked');return r?r.value:''}
    const fr=root.querySelector('.cj-frac');
    if(fr){const n=$('.cj-n',fr).value.trim(),d=$('.cj-d',fr).value.trim();if(!n&&!d)return'';if(!n||!d)return null;return n+'/'+d}
    const i=root.querySelector('input');return i?i.value:''}
};
const DEB={
  num(t){const s=String(t).trim().replace(/\s/g,'').replace(',','.');return s!==''&&isFinite(s)?Number(s):null},
  frac(t){t=String(t).replace(/[−–]/g,'-');const m=/^\s*(-?\d+)\s*\/\s*(-?\d+)\s*$/.exec(t);if(m)return +m[2]===0?null:[+m[1],+m[2]];const n=DEB.num(t);return n!==null&&Number.isInteger(n)?[n,1]:null},
  /* 'ok' · código de aviso (DEB.casi: cuenta como intento, no como fallo) · código de error (msg del ítem: cuenta como fallo) · 'mal' · 'fmt' (no se entiende: no cuenta como intento) */
  /* Número con unidad. Un punto es separador de millares solo si lo siguen exactamente tres cifras («1.280» = 1280; «1.28» = 1,28). Notación científica: 5,7·10^-6 · 5,7e-6 · 5,7x10-6 · 5,7·10⁻⁶ */
  parseNum(t){let T=String(t).replace(/[−–]/g,'-').trim();
    const SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
    const m=/^(-?\d+(?:[.,]\d+)?)\s*(?:[·x×*]\s*10\s*\^?|e)\s*([-⁻]?(?:\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+))\s*(.*)$/i.exec(T);
    if(m){let ex=m[2],neg=false;if(ex.charAt(0)==='-'||ex.charAt(0)==='⁻'){neg=true;ex=ex.slice(1)}
      ex=ex.split('').map(c=>c in SUP?SUP[c]:c).join('');const v=Number(m[1].replace(',','.'))*Math.pow(10,(neg?-1:1)*Number(ex));return isFinite(v)?[v,m[3]]:null}
    T=T.replace(/^(-?\d{1,3})((?:\.\d{3})+)(?=(?:,\d+)?(?:\s|[^\d.,]|$))/,(a,b,c)=>b+c.replace(/\./g,''));
    return numUd(T)},
  check(it,t){
    if(it.tipo==='num'){const x=DEB.parseNum(t);if(!x)return'fmt';
      if(!numOk(it,x[0])){for(const[a,c,tl]of(it.trn||[]))if(Math.abs(x[0]-a)<=(tl!==undefined?tl:(it.tol||0))+1e-9)return c;return'mal'}
      return udOk(it,x[1])?'ok':'unidad'}
    if(it.tipo==='mult'){const q=String(t).split(',').filter(z=>z!=='').map(Number);if(!q.length)return'fmt';
      const a=[...new Set(q)].sort((p,r)=>p-r),b=[...new Set(it.sol)].sort((p,r)=>p-r);
      if(a.length===b.length&&a.every((v,j)=>v===b[j]))return'ok';
      for(const v of a)if(b.indexOf(v)<0&&it.oe&&it.oe[v])return it.oe[v];
      return a.every(v=>b.indexOf(v)>=0)&&it.msg&&it.msg.falta?'falta':'mal'}
    if(it.tipo==='orden'){const q=String(t).trim();if(!q)return'fmt';if(q===it.sol.join(','))return'ok';for(const[z,c]of(it.tr||[]))if(z===q)return c;return'mal'}
    if(it.tipo==='opc'){const v=parseInt(t,10);if(isNaN(v))return'fmt';return v===it.sol?'ok':(it.oe&&it.oe[v])||'mal'}
    if(it.tipo==='frac'){const f=DEB.frac(t);if(!f)return'fmt';
      if(f[0]*it.sol[1]!==f[1]*it.sol[0]){for(const[a,b,c]of(it.tr||[]))if(f[0]*b===f[1]*a&&a*it.sol[1]!==b*it.sol[0])return c;return'mal'}
      if(it.neg&&f[1]<0)return'denneg';
      return it.irr&&(f[1]<0||M.gcd(Math.abs(f[0]),Math.abs(f[1]))!==1)?'casi':'ok'}
    if(it.tipo==='sino'){const s=String(t).trim().toLowerCase();if(!/^[sn]/.test(s))return'fmt';return(/^s/.test(s))===!!it.sol?'ok':'mal'}
    if(it.tipo==='lista'){const x=(String(t).match(/-?\d+/g)||[]).map(Number);if(!x.length)return'fmt';
      const a=[...new Set(x)].sort((p,q)=>p-q),b=[...new Set(it.sol)].sort((p,q)=>p-q);return a.length===b.length&&a.every((v,j)=>v===b[j])?'ok':'mal'}
    return'fmt'},
  fmt:{mult:'Marca al menos una afirmación.',orden:'Toca todas las ondas, en orden, antes de comprobar.',opc:'Elige una de las opciones.',num:'Escribe el número y, si la tiene, su unidad. Por ejemplo: 25 °C.',frac:'Rellena las dos cajas: el numerador arriba y el denominador abajo.',sino:'Escribe sí o no.',lista:'Escribe los números separados por comas.'},
  /* Respuestas a medio camino: cuentan como intento, pero no como fallo (no llevan al procedimiento) */
  casi:{unidad:'El número es correcto. Revisa la unidad: falta o no es la que se pide.',
    casi:'Es equivalente, pero todavía se puede simplificar más.',
    denneg:'Es equivalente, pero el signo menos se escribe en el numerador, no en el denominador.'},
  /* Mensaje propio de una respuesta: primero el del ítem (msg), después los avisos generales */
  msg(it,u){return(it.msg&&it.msg[u])||DEB.casi[u]||''},
  esFallo(it,r){return r==='mal'||!!(it.msg&&it.msg[r])},
  campo:{num:'Resultado (con su unidad)',frac:'Fracción (ejemplo: 3/5)',sino:'Escribe sí o no',lista:'Números, separados por comas'},
  limpia:t=>String(t).trim().replace(/[−–]/g,'-').replace(/\s/g,'').replace(/\//g,'_').replace(/,/g,'.').replace(/\^/g,'e').replace(/·/g,'x').replace(/[^0-9A-Za-z_.\-]/g,'').slice(0,16),
  hora(ms){const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getMonth()+1)+z(d.getDate())+z(d.getHours())+z(d.getMinutes())},
  sum(s){let h=5381;s=ID+s;for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)},
  /* Clave de los números propios: semilla aleatoria de 32 bits (crypto.getRandomValues + hora), generada al primer uso y guardada en este dispositivo. No depende del nombre. nueva() la crea; lee(t) valida una clave escrita en base 36 (0 si no vale) */
  nueva(){let r=0;try{const a=new Uint32Array(1);crypto.getRandomValues(a);r=a[0]}catch(_){r=Math.floor(Math.random()*4294967296)}return((r^(Date.now()>>>0))>>>0)||1},
  lee(t){t=String(t||'').trim().toLowerCase();if(!/^[0-9a-z]{1,7}$/.test(t))return 0;const v=parseInt(t,36);return v>=1&&v<=4294967295?v:0},
  /* Resumen F2 (con registro): F2*<app>.<deberes>*grupo*clave*inicio*fin*segundos activos*táctil/wake lock (T/-, W/-)*zona mínima %ancho x %alto*pausas >5 min
     ~ ítem!intentos!marcas!s hasta la 1.ª respuesta!focos perdidos ≥5 s.segundos!ocultaciones.segundos!pegado (N/F/L/T o -)!primera respuesta fallada ~ … ~ código
     modelo: ítem!0!M (comparado) o MB/MH/MN (autoevaluación Bien / A medias / Mal, solo con auto:1).
     marcas: A acierto a la primera · R resuelto después · X sin resolver · P ha visto el procedimiento · C copió texto de ese apartado · S «estoy seguro» / D «lo dudo» (solo si el deberes lo pide; se anota con el primer intento). Primera respuesta fallada (último campo): opción elegida, empezando en 0; en ordenar y casillas, la lista separada por puntos. Gemelos: ítem + «g». Fechas: MMDDhhmm */
  resumen2(d,alu,e,corto,par){const I=e.it||{},z=v=>v===undefined||v===null?'-':v;
    const filas=d.items.concat(d.gems||[]).map(it=>{const x=I[it.id];if(!x)return'';
      if(it.tipo==='modelo')return x.m?it.id+'!0!M'+(x.a||''):'';
      if(!x.n)return'';
      return[it.id,x.n,(x.ok1?'A':x.ok?'R':'X')+(x.p?'P':'')+(x.cp?'C':'')+(x.cf||''),z(x.ta),(x.bc||0)+'.'+Math.round(x.bs||0),(x.hc||0)+'.'+Math.round(x.hs||0),x.pg||'-'].concat(!corto&&x.r?[x.r]:[]).join('!')}).filter(Boolean);
    const s=[['F2',ID+'.'+d.id,String(alu.g||'').replace(/[^A-Za-z]/g,'').slice(-1)||'-',e.sd?e.sd.toString(36):'-',e.ini?DEB.hora(e.ini):'-',e.fin?DEB.hora(e.fin):'-',
      Math.round((e.act||0)/1000),(e.tc?'T':'-')+(e.wl?'W':'-'),z(e.zw)+'x'+z(e.zh),e.pz||0].concat(par?['P']:[]).join('*')].concat(filas).join('~');
    return s+'~'+DEB.sum(s)},
  /* Resumen F1 (sin registro): F1*<app>.<deberes>*grupo*-*inicio*fin ~ ítem!intentos!marcas!primera respuesta fallada ~ … ~ código */
  resumen(d,alu,e,corto,par){
    e=e||{it:{}};
    if(conReg(d))return DEB.resumen2(d,alu,e,corto,par);
    const filas=d.items.map(it=>{const x=(e.it||{})[it.id];if(!x)return'';
      if(it.tipo==='modelo')return x.m?it.id+'!0!M'+(x.a||''):'';
      if(!x.n)return'';
      return it.id+'!'+x.n+'!'+(x.ok1?'A':x.ok?'R':'X')+(x.p?'P':'')+(x.cf||'')+(!corto&&x.r?'!'+x.r:'')}).filter(Boolean);
    const s=[['F1',ID+'.'+d.id,String(alu.g||'').replace(/[^A-Za-z]/g,'').slice(-1)||'-',e.sd?e.sd.toString(36):'-',e.ini?DEB.hora(e.ini):'-',e.fin?DEB.hora(e.fin):'-'].concat(par?['P']:[]).join('*')].concat(filas).join('~');
    return s+'~'+DEB.sum(s)},
  enlace(d,alu,e,par){if(!FORM_DEB)return'';let u=FORM_DEB+encodeURIComponent(DEB.resumen(d,alu,e,false,par));if(u.length>1900)u=FORM_DEB+encodeURIComponent(DEB.resumen(d,alu,e,true,par));return u}
};
const debHechos=d=>{const e=EST[d.id];return e&&e.it?d.items.filter(it=>{const x=e.it[it.id];return x&&(x.n||x.m)}).length:0};
function identHTML(){return'<form class="ident" novalidate>'+
  '<label for="deb-grupo">Grupo<select id="deb-grupo"><option value="">Elige tu grupo</option>'+APP.grupos.map(x=>'<option>'+x+'</option>').join('')+'</select></label></form>'}
function identBind(alCambiar){const g=$('#deb-grupo');g.value=ALU.g||'';
  const f=()=>{ALU={n:'',g:g.value};LS.set(ID+'-alumno',ALU);if(alCambiar)alCambiar()};
  g.addEventListener('change',f);$('.ident').addEventListener('submit',ev=>ev.preventDefault())}

/* Un día de deberes con «grupos:[…]» solo se ve en esos grupos; con «grupos:[]» está preparado pero sin publicar */
const debVisibles=()=>DEBERES.filter(x=>(!x.grupos||x.grupos.includes(ALU.g))&&(!x.desde||TEST||REGISTRO||Date.now()>=new Date(x.desde).getTime()));
/* Plazo y soluciones. El reloj es el del dispositivo. Las soluciones se abren al vencer el plazo, para todos.
   La app no guarda marca de entrega: la prueba de entrega es el correo de confirmación que manda el formulario. */
const DIAS=['dom','lun','mar','mié','jue','vie','sáb'],MESES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const debF=ms=>{const d=new Date(ms);return DIAS[d.getDay()]+' '+d.getDate()+' '+MESES[d.getMonth()]};
const debH=ms=>{const d=new Date(ms),z=x=>String(x).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())};
const debTiene=d=>!!(d.plazo||d.legado);
const debPlazoMs=d=>d.plazo?new Date(d.plazo).getTime():0;
const debVencido=d=>!!d.legado||(!!d.plazo&&Date.now()>=debPlazoMs(d));
function debEst(d){
  if(debVencido(d))return{k:'venc'};
  return{k:'ab'}}
function debQuedan(d){const m=Math.floor((debPlazoMs(d)-Date.now())/60000);if(m<=0)return'';
  return m>=2880?Math.floor(m/1440)+' días':m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'}
function debChip(d,s){const t={ab:'PLAZO ABIERTO',venc:'VENCIDO'}[s.k];
  return'<span class="dchip '+s.k+'">'+t+'</span>'}
function debPlazoHTML(d,s){if(!d.plazo&&!d.mandado)return'';
  const q=s&&s.k==='ab'?debQuedan(d):'',man=d.mandado?debF(new Date(d.mandado+'T12:00').getTime()):'';
  return'<span class="dplz '+(s?s.k:'')+'">'+(man?'<span><small>MANDADOS</small><b>'+man+'</b></span>':'<span></span>')+'<span class="dar" aria-hidden="true">→</span>'+
    (d.plazo?'<span class="lim"><small>PLAZO MÁXIMO</small><b>'+debF(debPlazoMs(d))+', '+debH(debPlazoMs(d))+'</b>'+(q?'<em>Quedan '+q+'</em>':'')+'</span>':'<span></span>')+'</span>'}
/* Aviso «solo para un grupo»: d.solo='2ºB'. Visible para todos; cambia el texto según el grupo elegido */
function debSolo(d,corto){if(!d.solo)return'';const g=ALU.g,otros=['2ºA','2ºB','2ºC'].filter(x=>x!==d.solo).join(' y ');
  const t=g&&g!==d.solo?'NO ES PARA TU GRUPO ('+g+')':'SOLO PARA '+d.solo.toUpperCase();
  return'<span class="dsolo'+(g&&g!==d.solo?' no':'')+'" role="note">⚠ '+t+(corto?'':'<small>Estos deberes son solo para '+d.solo+'. '+otros+' no tienen que hacerlos.</small>')+'</span>'}
function debCard(x){const s=debEst(x),v=debVencido(x);
  return'<div class="card sesion dcard '+s.k+'" data-d="'+x.id+'" role="button" tabindex="0"><span class="dtop"><span class="f">'+x.titulo+'</span>'+debChip(x,s)+'</span>'+
    (v?'<button type="button" class="dsol" data-sol="'+x.id+'">VER SOLUCIONES</button>':'')+
    '<span class="t">'+x.ref+'</span>'+debSolo(x)+debPlazoHTML(x,s)+
    '<span class="muted">'+debHechos(x)+' de '+x.items.length+' apartados comprobados</span></div>'}
const debFec=d=>d.desde||d.mandado||'';const debRec=V=>V.filter(debTiene).sort((a,b)=>debFec(b).localeCompare(debFec(a)))[0];
function debHomeCard(){const V=debVisibles(),d=debRec(V);
  if(!d)return'<button type="button" class="card sesion" data-deb><span class="f">Para casa</span><span class="t">Deberes</span><span class="muted">'+(V.length?'Comprueba tus resultados y entrega los deberes. Últimos: '+V[V.length-1].titulo+'.':'Todavía no hay deberes. Aquí aparecerán por fecha cuando se manden en clase.')+'</span></button>';
  const s=debEst(d),v=debVencido(d);
  return'<div class="card sesion dcard dhome '+s.k+'" data-deb role="button" tabindex="0"><span class="dtop"><span class="f">Para casa'+(s.k==='ab'?'<span class="dnuevo">NUEVO</span>':'')+'</span>'+debChip(d,s)+'</span><span class="t">Deberes</span>'+debSolo(d,1)+
    (v?'<button type="button" class="dsol" data-dsol="'+d.id+'">VER SOLUCIONES</button>':'')+debPlazoHTML(d,s)+'</div>'}
const debFr=v=>v[1]===1?String(v[0]).replace('-','−'):(v[0]<0?'−':'')+Math.abs(v[0])+'/'+v[1];
function debSolTxt(it){const t=it.tipo,v=it.sol;if(it.solT)return it.solT;if(t==='mult')return v.map(i=>String.fromCharCode(97+i)).join(', ');if(t==='orden')return v.map(i=>it.ops[i]).join(' → ');
  if(t==='num')return(Number.isInteger(v)?nf(v):dec(v))+(it.u?' '+[].concat(it.u)[0]:'');
  if(t==='opc')return it.ops[v];
  if(t==='frac')return debFr(v);
  if(t==='sino')return v?'Sí':'No';
  if(t==='lista')return v.join(', ');
  return''}
function deberes(did,sub){
  const d=debVisibles().find(x=>x.id===did);if(d)return sub==='sol'?deberesSol(d):deberesDia(d);
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes');
  const V=debVisibles();
  app.innerHTML='<h1>Deberes</h1>'+
   '<div class="card stack"><h2>Cómo funciona</h2><ol class="uso"><li>Los cálculos, hazlos antes en tu cuaderno, a mano.</li><li>Escribe o elige aquí cada respuesta y pulsa «Comprobar». Si hay dos botones, «estoy seguro» y «lo dudo», pulsa el que diga cómo te sientes.</li>'+
   (V.some(x=>x.gen)?'<li>En los deberes con «Ver mis deberes», la app te da una clave y cada alumno tiene números distintos. Apunta tu clave: si cambias de dispositivo, la escribes y te salen los mismos.</li>':'')+
   '<li>Si fallas, sale una pista. Si vuelves a fallar, sale el procedimiento: repítelo en tu cuaderno.</li><li>Al terminar, pulsa «Empezar entrega». Se abre un formulario con tu resumen: escribe tu nombre y primer apellido y pulsa «Enviar». La entrega se hace al pulsar «Enviar». Si tienes que irte antes de terminar, usa «Empezar entrega parcial»: entrega lo que llevas hecho y después puedes seguir y entregarlo todo.</li><li>Cuando termina el plazo, se abren las soluciones.</li></ol></div>'+
   '<div class="card stack"><h2>Tu grupo</h2>'+identHTML()+'<p class="muted">Se guarda solo en este dispositivo. Tu nombre no se guarda: lo escribes en el formulario al entregar.</p></div>'+
   '<h2>Deberes por fecha</h2>'+
   (V.length?'<div class="sesiones">'+V.slice().sort((a,b)=>debFec(b).localeCompare(debFec(a))).map(x=>debTiene(x)?debCard(x):'<button type="button" class="card sesion" data-d="'+x.id+'"><span class="f">'+x.titulo+'</span><span class="t">'+x.ref+'</span><span class="muted">'+debHechos(x)+' de '+x.items.length+' apartados comprobados</span></button>').join('')+'</div>'
    :'<div class="card stack"><p><b>Todavía no hay deberes.</b></p><p class="muted">Cuando se manden en clase aparecerán aquí, ordenados por fecha, con una casilla para comprobar cada resultado.</p></div>');
  identBind(()=>{const g=ALU.g;if(g!==ultG){ultG=g;deberes()}});let ultG=ALU.g;
  app.querySelectorAll('[data-d]').forEach(b=>{b.onclick=ev=>{if(ev.target.closest('[data-sol]'))return;deberes(b.dataset.d)};
    b.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target===b){ev.preventDefault();deberes(b.dataset.d)}}});
  app.querySelectorAll('[data-sol]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();deberes(b.dataset.sol,'sol')});
}

function deberesDia(d){
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes-'+d.id);
  const e=EST[d.id]||(EST[d.id]={ini:0,fin:0,it:{}});if(!e.it)e.it={};
  if(d.gen&&!e.sd){e.sd=DEB.nueva();LS.set(ID+'-deb',EST)}
  debSemilla(d);
  const L=[];d.items.forEach(it=>{L.push(it);(d.gems||[]).filter(g=>g.par===it.id).forEach(g=>L.push(g))});
  const conClave=!d.gen||!!e.sd,verG=g=>{const x=e.it[g.par];return!!(x&&x.p)},reg=conReg(d);
  if(reg)DT.start(e,L);
  const BTXT='Empezar desde cero (borrar todas las respuestas)',BORRA='<button type="button" class="btn dborra" data-borra>'+BTXT+'</button>';
  const AVT='<p class="muted">Mientras tienes abiertos estos deberes, la pantalla no se apaga y la app anota cuánto tardas en cada apartado y si sales de esta página (no ve lo que haces fuera). Esos datos van en tu resumen al entregar.</p>';
  app.innerHTML='<div><p class="muted">Deberes: '+d.titulo+'</p><h1>'+d.ref+'</h1>'+debSolo(d)+'<div id="deb-top" class="stack"></div></div>'+
   '<p class="presets"><button type="button" class="btn" id="deb-volver">◀ Todos los deberes</button>'+BORRA+'</p>'+
   '<div class="card stack"><h2>Tu grupo</h2>'+identHTML()+(d.solo?'<p class="dsolo no" role="note">⚠ Estos deberes son solo para '+d.solo+'. Si no eres de '+d.solo+', no los hagas.</p>':'')+'</div>'+
   (d.gen?'<div class="card stack" id="deb-clave"></div>':'<div class="card stack">'+(d.intro||'<p><b>Hazlos en tu cuaderno.</b> Después escribe aquí cada resultado y pulsa «Comprobar».</p>')+(reg?AVT:'')+'</div>')+
   (conClave?'<div class="stack">'+L.map((it,k)=>'<section class="card item'+(it.par?' dgem':'')+'" data-k="'+k+'"'+(it.par?' data-par="'+it.par+'"'+(verG(it)?'':' hidden'):'')+'>'+
     (it.par?'<p class="dgt">Otro igual, con datos nuevos. Hazlo en tu cuaderno sin mirar el procedimiento de arriba.</p>':'')+(it.enun?'<p class="enun">'+it.enun+'</p>':'')+(it.et?'<p class="q">'+it.et+'</p>':'')+
     (it.tipo==='modelo'?'<div><button type="button" class="btn" data-ver>'+(it.auto?'Ya lo he hecho en la hoja: ver la solución':'Ver solución')+'</button></div><div class="fb sol" hidden>'+(it.proc||'')+(it.auto?'<div class="aut" role="group" aria-label="¿Cómo te ha salido?"><p class="autq"><b>¿Cómo te ha salido en la hoja?</b>'+(it.autT?'<br><span class="autt">'+it.autT+'</span>':'')+'</p><span class="presets"><button type="button" class="btn" data-a="B">Bien</button><button type="button" class="btn" data-a="H">A medias</button><button type="button" class="btn" data-a="N">Mal</button></span></div>':'<label class="chk"><input id="deb-'+d.id+'-'+it.id+'" type="checkbox" data-m> La he comparado con la mía</label>')+'</div>'
      :'<form novalidate>'+(CAJA.html(it.tipo,it)?'<div class="cjw"><span>Tu respuesta</span>'+CAJA.html(it.tipo,it)+'</div>':'<label>'+(it.u||it.tipo!=='num'?DEB.campo[it.tipo]:'Resultado')+'<input id="deb-'+d.id+'-'+it.id+'" type="text" autocomplete="off"></label>')+(d.conf?'<span class="cfb"><button class="btn pri" type="submit" data-cf="S">Comprobar: estoy seguro</button><button class="btn" type="submit" data-cf="D">Comprobar: lo dudo</button></span><button class="btn pri cfs" type="submit" hidden>Comprobar</button>':'<button class="btn pri" type="submit">Comprobar</button>')+'</form><div class="fb" hidden></div>')+
     '</section>').join('')+'</div>'
    :'<div class="card"><p><b>Escribe tu nombre arriba, en «Ver mis deberes», para ver tus ejercicios.</b></p></div>')+
   '<div class="card stack"><h2>Entrega</h2>'+(d.solo?'<p class="dsolo" role="note">⚠ Recuerda: solo entregan los de '+d.solo+'.</p>':'')+'<p id="deb-estado"></p>'+
   '<p class="presets"><a class="btn pri" id="deb-enviar" target="_blank" rel="noopener">Empezar entrega</a><a class="btn" id="deb-parcial" target="_blank" rel="noopener">Empezar entrega parcial</a><button type="button" class="btn" id="deb-copiar">Copiar resumen</button></p><p id="deb-aviso" class="dfalta" hidden></p>'+
   '<p class="muted">Estos botones <b>no entregan nada</b>: abren un formulario con tu resumen ya escrito. La entrega se hace cuando escribes tu nombre y primer apellido y pulsas «Enviar»; te llegará una copia a tu correo. «Empezar entrega parcial» es para cuando tengas que irte sin terminar: entrega lo que llevas hecho. Si el resumen sale vacío, pulsa «Copiar resumen» y pégalo tú.</p>'+
   '<label class="lab" for="deb-cod">Tu resumen<input id="deb-cod" class="cod" type="text" readonly></label></div>'+
   '<p class="presets">'+BORRA+'</p>';
  const aviso=t=>{const a=$('#deb-aviso');a.textContent=t;a.hidden=!t};
  let falta='',modoP=false;
  const pintaTop=()=>{const te=$('#deb-top');if(!debTiene(d)){te.hidden=true;return}
    const s=debEst(d),v=debVencido(d);
    te.innerHTML='<span class="dfila">'+debChip(d,s)+'</span>'+debPlazoHTML(d,s)+(v?'<button type="button" class="dsol" id="deb-vs">VER SOLUCIONES</button>':'');
    const b=$('#deb-vs');if(b)b.onclick=()=>deberes(d.id,'sol')};
  /* Clave de los números propios: la app la genera al primer uso (e.sd) y se guarda solo en este dispositivo; hasta el primer «Comprobar» se puede escribir otra (la de otro dispositivo) */
  function pintaClave(){const c=$('#deb-clave');if(!c||!e.sd)return;
    const lock=debHechos(d)>0;
    c.innerHTML='<h2>Ver mis deberes</h2><p>Cada alumno tiene datos distintos. Los tuyos ya están puestos. Tu clave es <b>'+e.sd.toString(36)+'</b>: apúntala.</p>'+
      '<p class="muted">Si cambias de dispositivo, escribe esta misma clave en los deberes y te saldrán los mismos datos.'+(lock?' Ya has empezado: los datos no se pueden cambiar.':'')+'</p>'+
      (lock?'':'<form class="dclave" id="deb-nf" novalidate><label for="deb-nom">¿Vienes de otro dispositivo? Escribe aquí tu clave<input id="deb-nom" type="text" autocomplete="off" autocapitalize="none" spellcheck="false"></label><button class="btn" type="submit">Usar esta clave</button></form><p id="deb-nmsg" class="dfalta" hidden></p>')+(reg?AVT:'');
    const f=$('#deb-nf');if(f)f.addEventListener('submit',ev=>{ev.preventDefault();if(debHechos(d)>0)return;const i=$('#deb-nom'),m=$('#deb-nmsg'),v=DEB.lee(i.value);
      if(!v){m.textContent='Esa clave no es válida. Escríbela tal como te salió (letras y números).';m.hidden=false;return}
      e.sd=v;LS.set(ID+'-deb',EST);deberesDia(d)})}
  function estado(){const h=debHechos(d);pintaTop();if(e.sd)pintaClave();
    falta=!ALU.g?'Falta elegir tu grupo (arriba, en «Tu grupo»).':!conClave?'Falta escribir tu nombre (arriba, en «Ver mis deberes») para ver tus ejercicios.':!h?'Falta pulsar «Comprobar» en los apartados que hayas hecho (al menos uno).':!FORM_DEB?'Todavía no hay formulario de entrega: pulsa «Copiar resumen».':'';
    $('#deb-estado').textContent='Has comprobado '+h+' de '+d.items.length+' apartados.'+(falta?' '+falta:'');
    const a=$('#deb-enviar'),b=$('#deb-parcial');if(falta){a.removeAttribute('href');b.removeAttribute('href')}else{a.href=DEB.enlace(d,ALU,e);b.href=DEB.enlace(d,ALU,e,true)}a.removeAttribute('aria-disabled');b.removeAttribute('aria-disabled');
    $('#deb-estado').className=falta?'dfalta':'';
    $('#deb-cod').value=!ALU.g||!conClave||!h?'':DEB.resumen(d,ALU,e,false,modoP)}
  function pinta(sec,it,x){const fb=$('.fb',sec);fb.hidden=false;
    const cfb=$('.cfb',sec),cfs=$('.cfs',sec);if(cfb&&x.n){cfb.hidden=true;cfs.hidden=false}
    if(x.ok){fb.className='fb good';fb.innerHTML='Correcto.'+(it.ex?'<span class="dex">'+it.ex+'</span>':'');sec.querySelectorAll('form input,form button').forEach(z=>z.disabled=true);return}
    const cs=DEB.msg(it,x.u),fa=DEB.esFallo(it,x.u),m=cs?(fa?'<b class="cno">'+cs+'</b>':cs):'<b class="cno">No es correcto.</b>';
    fb.className='fb '+(x.p?'sol':cs&&!fa?'casi':'hint');
    const sg=x.n===1&&x.cf==='S'&&fa?'<b class="cno">Ibas seguro y no era: ahí se aprende más.</b> ':'',cal=it.tipo==='num';
    fb.innerHTML=sg+m+(x.p?(cal?' Procedimiento:':' Explicación:')+'<br>'+(it.proc||'')+'<br><span class="muted">'+(cal?'Repítelo en tu cuaderno y vuelve a probar.':'Ahora vuelve a elegir.')+'</span>':fa&&it.pista?' Pista: '+it.pista:'');
    if(x.p&&!it.par)app.querySelectorAll('.dgem[data-par="'+it.id+'"]').forEach(g=>{g.hidden=false})}
  const toca=()=>{const now=Date.now();if(!e.ini)e.ini=now;e.fin=now};
  app.querySelectorAll('.item').forEach(sec=>{const it=L[+sec.dataset.k],fb=$('.fb',sec);
    if(it.tipo==='modelo'&&it.auto){const bv=$('[data-ver]',sec),bs=[...sec.querySelectorAll('[data-a]')];
      const marca=a=>bs.forEach(b=>{const on=b.dataset.a===a;b.classList.toggle('pri',on);b.setAttribute('aria-pressed',on?'true':'false')});
      const y=e.it[it.id];if(y&&y.m){fb.hidden=false;marca(y.a)}
      bv.onclick=()=>{fb.hidden=false};
      bs.forEach(b=>b.onclick=()=>{const x=e.it[it.id]||(e.it[it.id]={});x.m=1;x.a=b.dataset.a;marca(x.a);toca();LS.set(ID+'-deb',EST);estado()});return}
    if(it.tipo==='modelo'){const ck=$('[data-m]',sec),bv=$('[data-ver]',sec);
      if(e.it[it.id]&&e.it[it.id].m){fb.hidden=false;ck.checked=true}
      bv.onclick=()=>{fb.hidden=false};
      ck.onchange=()=>{(e.it[it.id]||(e.it[it.id]={})).m=ck.checked?1:0;toca();LS.set(ID+'-deb',EST);estado()};return}
    const x0=e.it[it.id];if(x0&&x0.n)pinta(sec,it,x0);
    CAJA.bind(sec);
    sec.querySelectorAll('[data-cf]').forEach(b=>b.addEventListener('click',()=>{sec._cf=b.dataset.cf}));
    $('form',sec).addEventListener('keydown',ev=>{if(ev.key!=='Enter'||ev.target.tagName!=='INPUT'||!d.conf)return;const y=e.it[it.id];if(y&&y.n)return;
      ev.preventDefault();fb.hidden=false;fb.className='fb hint';fb.textContent='Pulsa «Comprobar: estoy seguro» o «Comprobar: lo dudo».'});
    $('form',sec).addEventListener('submit',ev=>{ev.preventDefault();const v=CAJA.leer($('form',sec));
      if(v===null){fb.hidden=false;fb.className='fb hint';fb.textContent=DEB.fmt[it.tipo]||'Revisa lo que has escrito.';return}
      if(!String(v).trim()){fb.hidden=false;fb.className='fb hint';fb.textContent=it.tipo==='opc'?DEB.fmt.opc:'Escribe tu respuesta antes de comprobar.';return}
      const r=DEB.check(it,v);if(r==='fmt'){fb.hidden=false;fb.className='fb hint';fb.textContent=DEB.fmt[it.tipo]||'Revisa lo que has escrito.';return}
      const x=e.it[it.id]||(e.it[it.id]={n:0,f:0});if(x.ok)return;
      x.n=(x.n||0)+1;x.u=r;if(x.n===1&&sec._cf)x.cf=sec._cf;sec._cf='';if(reg)DT.marca(e,x);
      if(r==='ok'){x.ok=1;if(x.n===1)x.ok1=1}
      else{if(!x.r)x.r=DEB.limpia(v);if(DEB.esFallo(it,r)){x.f=(x.f||0)+1;if(x.f>=2)x.p=1}}
      toca();LS.set(ID+'-deb',EST);pinta(sec,it,x);estado()})});
  $('#deb-volver').onclick=()=>deberes();
  /* Empezar desde cero: borra intentos, respuestas, tiempos y registro de ESTOS deberes en este dispositivo (lo ya entregado en el formulario no se toca). Conserva la clave de «Ver mis deberes». Primer toque avisa; el segundo, en 5 s, borra. */
  app.querySelectorAll('[data-borra]').forEach(b=>{let t=0;b.onclick=()=>{
    if(!b.hasAttribute('data-ok')){b.setAttribute('data-ok','');b.textContent='¿Seguro? Pulsa otra vez para borrarlo todo';clearTimeout(t);t=setTimeout(()=>{b.removeAttribute('data-ok');b.textContent=BTXT},5000);return}
    clearTimeout(t);DT.stop();const sd=e.sd;EST[d.id]=sd?{ini:0,fin:0,it:{},sd:sd}:{ini:0,fin:0,it:{}};LS.set(ID+'-deb',EST);deberesDia(d);
    try{scrollTo(0,0)}catch(_){}const a=$('#deb-aviso');if(a){a.textContent='Respuestas borradas. Puedes empezar de nuevo.';a.hidden=false}}});
  [['#deb-enviar',false],['#deb-parcial',true]].forEach(([sel,par])=>$(sel).addEventListener('click',ev=>{const nom=par?'Empezar entrega parcial':'Empezar entrega';modoP=par;
    if(falta){ev.preventDefault();aviso(falta+(ALU.g?(conClave&&FORM_DEB?' Pulsa «Comprobar» en cada apartado que hayas rellenado y vuelve a pulsar «'+nom+'».':''):' Elígelo y vuelve a pulsar «'+nom+'».'));
      const t=!ALU.g?$('#deb-grupo'):!conClave?$('#deb-nom'):!FORM_DEB?$('#deb-copiar'):([...app.querySelectorAll('.item')].find(s=>!s.hidden&&!s.querySelector('[disabled]')&&[...s.querySelectorAll('input')].some(i=>i.value.trim()||i.checked))||app.querySelector('.item'));
      if(t)try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(_){t.scrollIntoView()}return}
    if(reg)DT.upd();ev.currentTarget.href=DEB.enlace(d,ALU,e,par);$('#deb-cod').value=DEB.resumen(d,ALU,e,false,par);
    aviso((par?'Entrega PARCIAL (lo que llevas hecho hasta ahora). Se abre el formulario: ':'Se abre el formulario: ')+'escribe tu nombre y primer apellido en el formulario y pulsa «Enviar».'+(par?' Cuando termines, usa «Empezar entrega» para entregarlo todo.':'')+' Si no se ha abierto, pulsa «Copiar resumen» y pégalo tú.')}));
  $('#deb-copiar').onclick=()=>{const c=$('#deb-cod');if(reg&&c.value){DT.upd();c.value=DEB.resumen(d,ALU,e,false,modoP)}if(!c.value){aviso(falta);return}
    const manual=()=>{c.focus();c.select();aviso('No se ha podido copiar: selecciona el texto de «Tu resumen» y cópialo a mano.')};
    try{navigator.clipboard.writeText(c.value).then(()=>aviso('Resumen copiado.'),manual)}catch(_){manual()}};
  pintaClave();identBind(estado);estado();
}

function deberesSol(d){
  if(!debVencido(d))return deberesDia(d);
  limpia();ruta={ses:null,ap:'deberes'};setHash('deberes-'+d.id+'-sol');
  debSemilla(d);
  const s=debEst(d),e=EST[d.id]||{},I=e.it||{};
  const L=[];d.items.forEach(it=>{L.push(it);(d.gems||[]).filter(g=>g.par===it.id&&I[g.id]&&I[g.id].n).forEach(g=>L.push(g))});
  app.innerHTML='<div><p class="muted">Soluciones: '+d.titulo+'</p><h1>'+d.ref+'</h1><div class="stack"><span class="dfila">'+debChip(d,s)+'</span>'+debPlazoHTML(d,s)+'</div></div>'+
   '<p class="presets"><button type="button" class="btn" id="sol-dia">◀ Volver a los deberes de este día</button><button type="button" class="btn" id="sol-todos">◀ Todos los deberes</button></p>'+
   '<div class="card"><p>Compara con tu cuaderno. Pulsa cada apartado para ver el procedimiento. Si tu resultado no coincide, busca en qué paso cambia.</p>'+
   (d.gen?(e.sd?'<p class="muted">Son las soluciones de tus datos.</p>':'<p class="muted"><b>Estos no son tus datos.</b> Para ver las soluciones de los tuyos, entra primero en los deberes (en este dispositivo, o con tu clave en «Ver mis deberes»).</p>'):'')+'</div>'+
   '<div class="stack dsols">'+L.map((it,k)=>(it.enun?'<p class="enun">'+it.enun+'</p>':'')+'<details class="dsl" data-k="'+k+'"><summary><span>'+(it.par?'Otro igual: ':'')+(it.et||'Respuesta')+'</span>'+(debSolTxt(it)?'<span class="ans">= '+debSolTxt(it)+'</span>':'')+'</summary><div class="dpr"></div></details>').join('')+'</div>';
  $('#sol-dia').onclick=()=>deberesDia(d);$('#sol-todos').onclick=()=>deberes();
  app.querySelectorAll('.dsl').forEach(dt=>{const it=L[+dt.dataset.k],box=$('.dpr',dt);let hecho=false;
    dt.addEventListener('toggle',()=>{if(!dt.open||hecho)return;hecho=true;box.innerHTML=it.proc||'<p class="muted">Sin procedimiento escrito.</p>'})});
}

/* ================= 5. NAVEGACIÓN ================= */
const app=$('#app');let ruta={ses:null,ap:null};let XSEC=null;
function setHash(h){try{history.replaceState(null,'','#'+h)}catch(e){try{location.hash=h}catch(_){}}}
function limpia(){animPara();DT.stop();CH.espera();activo=null;NAV=null;hookPaso=null;AJUSTA=null;document.documentElement.classList.remove('enpant');TM.close();RG.stop();XSEC=null;XP.pinta()}
/* Leyenda de la portada: APP.leyenda=[['posicion','posición'],…] con los colores de APP.colores. Sin APP.leyenda, nada. */
function leyendaHTML(){const L=APP.leyenda;if(!Array.isArray(L)||!L.length)return'';const K=APP.colores||{};
  return'<p class="legend ud-ley">'+L.map(x=>'<span class="chip" style="color:'+(K[x[0]]||'inherit')+';border-color:'+(K[x[0]]||'currentColor')+'">'+UDH.T(x[1])+'</span>').join('')+'</p>'}
function home(){
  limpia();ruta={ses:null,ap:null};setHash('');
  app.innerHTML=(TEST?'<p class="card"><b>Modo prueba.</b> Funciones del docente con datos aparte, reloj simulado (una franja de 50 min desde que entraste) y sin envíos. Entra en un bloque y elige grupo. Para salir: botón «Salir» en clase o cierra la pestaña.</p>':'')+'<h1>'+APP.titulo+'</h1>'+
   '<div class="inicio"><div class="card stack"><h2>Cómo se usa</h2><ol class="uso"><li>Elige un bloque y después un apartado.</li><li>Avanza paso a paso con «Siguiente». Lee siempre el recuadro de explicación: dice qué vemos, qué hacemos y por qué.</li><li>Compara tu cuaderno con la pestaña «Cuaderno» y termina en «Práctica».</li></ol>'+leyendaHTML()+'</div>'+
   debHomeCard()+'</div>'+
   '<div class="sesiones"><button type="button" class="card sesion" data-exa><span class="f">Para el examen</span><span class="t">Preparar el examen</span><span class="muted">El cuaderno completo, práctica por tipo con números nuevos cada vez y los visores paso a paso.</span></button></div>'+
   '<h2>Bloques</h2>'+(SESIONES.length?'<div class="sesiones">'+SESIONES.map((s,k)=>'<button type="button" class="card sesion" data-s="'+s.id+'"><span class="f">'+(s.etq||'Bloque '+(k+1))+', '+s.fecha+'</span><span class="t">'+s.titulo+'</span><span class="muted">'+s.resumen+'</span></button>').join('')+'</div>'
    :'<div class="card stack vacio"><p><b>Todavía no hay bloques.</b></p><p class="muted">Cada bloque del tema aparecerá aquí cuando se dé en clase.</p></div>')+
   '<p class="muted">Los visores y «Práctica» no guardan tus respuestas. En «Deberes», tus intentos se quedan en este dispositivo y solo se envían cuando empiezas la entrega y pulsas «Enviar» en el formulario. Modo Repaso: cuaderno, visores y práctica para casa. Modo Clase: las pantallas de la clase, una detrás de otra; se avanza con las flechas del teclado.</p>'+
   '<p class="presets">'+SESIONES.map((s,k)=>'<button type="button" class="btn" data-g="'+s.id+'">Guion del docente: '+(s.etq||'bloque '+(k+1))+'</button>').join('')+'</p>';
  $('[data-exa]',app).onclick=()=>XP.examen();
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>abrir(b.dataset.s));
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>abrir(b.dataset.g,'guion'));
  $('[data-deb]',app).onclick=ev=>{if(ev.target.closest('[data-dsol]'))return;deberes()};
  app.querySelectorAll('[data-dsol]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();deberes(b.dataset.dsol,'sol')});
  {const c=$('[data-deb]',app);c.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target===c){ev.preventDefault();deberes()}}}
}
function abrir(sid,aid){
  const k=SESIONES.findIndex(s=>s.id===sid);if(k<0)return home();
  const ses=SESIONES[k];
  if(aid==='guion')return guion(ses);
  if(MODO==='clase')return clase(ses);
  const ap=ses.apartados.find(a=>a[0]===aid)||ses.apartados[0];
  limpia();ruta={ses:ses.id,ap:ap[0]};setHash(ses.id+'-'+ap[0]);
  app.innerHTML='<div class="sestitle"><p class="muted">'+(ses.etq||'Bloque '+(k+1))+', '+ses.fecha+'</p><h1>'+ses.titulo+'</h1></div>'+
   '<div class="tabs" role="tablist">'+ses.apartados.map(a=>'<button type="button" role="tab" aria-selected="'+(a[0]===ap[0])+'" data-a="'+a[0]+'">'+a[1]+'</button>').join('')+'</div><section id="vista"></section>';
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>abrir(ses.id,b.dataset.a));
  AP[ap[0]]($('#vista'),ses);
}

/* ================= PÁGINAS ABSOLUTAS =================
   Cada pulsación de «Siguiente» = 1 página, numerada en toda la unidad (bloques en el orden de carga, sin 'rp').
   Una pantalla ocupa (visor ? nº de pasos : 1) + revelados + copia + «después de copiar» páginas; los «Paso ▶» de los ejercicios no cuentan.
   Solo depende de la estructura (rev, cuad, tras, visor), idéntica en es y uk: monitor y tableta numeran igual. */
let ENT=null;
const SUBN={portada:{es:'Portada'},practica:{es:'Práctica'},cierre:{es:'Cierre'}};
const subKey=p=>p.sub||(/-portada$/.test(p.id||'')?'portada':/-practica$/.test(p.id||'')?'practica':/-cierre$/.test(p.id||'')?'cierre':'');
function pgLen(ses,p){
  if(!p.visor)return 1;
  if(p.__pgLen)return p.__pgLen;
  let n=1;const sv=activo;
  try{const h=document.createElement('div');AP[p.visor[0]](h,ses,p.visor[1]||{});if(activo&&activo.len)n=activo.len()}catch(_){}
  activo=sv;p.__pgLen=n;return n}
function pgMapa(){
  if(pgMapa.m)return pgMapa.m;
  const B=[];let t=0;
  SESIONES.forEach(s=>{if(s.id==='rp'||!s.pantallas)return;const ini=t+1;
    const S=s.pantallas.map(p=>{const n=pgLen(s,p)+(p.rev?p.rev.length:0)+(p.cuad?1:0)+(p.tras?1:0),o={p:t+1,n};t+=n;return o});
    B.push({id:s.id,ses:s,ini,fin:t,S})});
  return pgMapa.m={B,tot:t}}
const pgDe=(sid,j,k)=>{const b=pgMapa().B.find(x=>x.id===sid);return b&&b.S[j]?b.S[j].p+(k||0):0};
function pgBusca(n){const m=pgMapa();n=Math.max(1,Math.min(m.tot,n|0));
  for(const b of m.B)if(n<=b.fin)for(let j=0;j<b.S.length;j++){const x=b.S[j];if(n<x.p+x.n)return{sid:b.id,j,k:n-x.p}}
  return null}
/* Índice de toda la unidad: bloque → subpuntos (grupos de pantallas seguidas con el mismo `sub`), cada uno con su página de inicio */
function pgIndice(){
  const m=pgMapa(),L=UDH.T;
  let h='<form class="pgir"><label>'+L({es:'Ir a la página'})+' <input type="number" inputmode="numeric" min="1" max="'+m.tot+'" class="pgin"></label> <span class="muted">1–'+m.tot+'</span> <button type="submit" class="btn pri">'+L({es:'Ir'})+'</button></form>';
  m.B.forEach(b=>{const s=b.ses;
    h+='<p class="pgb"><span class="pgr-n">'+b.ini+'</span><b>'+(s.fecha?s.fecha+', ':'')+s.titulo+'</b></p>';
    let ant=null;
    s.pantallas.forEach((p,j)=>{const k=subKey(p)||('#'+j);if(k===ant)return;ant=k;
      const cod=SUBN[k]||k.charAt(0)==='#'?'':'<b>'+k+'</b> ',nom=SUBN[k]?L(SUBN[k]):k.charAt(0)==='#'?p.titulo:((s.subs&&s.subs[k])||'');
      h+='<button type="button" class="btn pgrow" data-pg="'+b.S[j].p+'"><span class="pgr-n">'+b.S[j].p+'</span><span class="pgr-t">'+cod+nom+'</span></button>'})});
  return h}

/* Modo Clase: secuencia lineal de pantallas. Cada pulsación avanza: pasos del visor → revelados → «Copiar al cuaderno» → pantalla siguiente */
/* Chuleta del docente (../chuleta.js y ../chuleta.html): solo con REGISTRO. Sin ese archivo, no hace nada */
const CH=window.CHU?CHU({nom:ID+(TEST?'-test':'')+'-chuleta',on:()=>REGISTRO,nav:()=>NAV}):{di(){},espera(){},abre(){}};
const CASA={};UDH.casa=o=>Object.assign(CASA,o);
function clase(ses){
  const P=ses.pantallas,N=P.length;let i=0,r=0,pl=null,enIr=false,pgRef=null,ejS=null,ejTxt='';
  /* Barra de 4 botones (Ant. · ◀ Paso · Paso ▶ · Sig.) solo en las apps nuevas (UD3+: config con colores o idiomas) o si el bloque tiene ejercicios por pasos */
  const NV4=!!(APP.colores||APP.idiomas)||P.some(p=>p.ej);
  try{const g=+localStorage.getItem(NS+ID+'-pos-'+ses.id);if(g>0&&g<N)i=g}catch(e){}
  const ent=ENT;ENT=null;if(ent&&ent.i>=0&&ent.i<N)i=ent.i;
  limpia();ruta={ses:ses.id,ap:'clase'};setHash(ses.id);RG.begin(ses.id);document.documentElement.classList.add('enpant');
  app.innerHTML='<section class="pant"><header><p class="kick"><button type="button" class="pgn" aria-label="Página" title="Ir a una página"></button><span class="kt"></span></p><h1></h1><span class="acs" hidden></span></header>'+
   '<div class="pidx card" hidden></div><div class="regpan card stack" hidden></div>'+(REGISTRO?'<div class="objpan card stack" hidden></div><div class="quedapan card" hidden></div>':'')+(TEST?'<div class="quedapan card testpan"><b>Modo prueba</b><span class="muted">franja simulada '+FRANJAS[0].join('-')+'</span><button type="button" class="btn" data-t="1">+1 min</button><button type="button" class="btn" data-t="5">+5 min</button><button type="button" class="btn" data-t="r">Reiniciar prueba</button><button type="button" class="btn" data-t="x">Salir</button></div>':'')+
   '<div class="pbody"><div class="pmain"><div class="pcuerpo stack"></div><div class="prevs stack"></div></div><aside class="pcuad" hidden></aside><div class="ptras stack" hidden></div>'+(REGISTRO?'':'<aside class="pcasa" aria-label="Explicación" hidden></aside>')+'</div>'+
   (REGISTRO?'<div class="plbar" hidden></div>':'')+'<footer class="pnav">'+(NV4?'<span class="grp navg"><button type="button" class="btn" data-n="prev">◀ <span class="lg">Anterior</span><span class="sh">Ant.</span></button><button type="button" class="btn ps-b" data-e="p" style="display:none">◀ Paso</button><button type="button" class="btn ps-b ps-n" data-e="n" style="display:none">Paso ▶</button><button type="button" class="btn pri" data-n="next"><span class="lg">Siguiente</span><span class="sh">Sig.</span> ▶</button></span>'
    :'<span class="grp"><button type="button" class="btn" data-n="prev">◀ Anterior</button><button type="button" class="btn pri" data-n="next">Siguiente ▶</button></span>')+
   '<button type="button" class="btn mmenu" data-n="mm" aria-label="Más opciones" title="Más opciones" aria-expanded="false">⋯</button>'+
   '<span class="pcen"><span class="pprog" aria-live="polite"></span>'+
   (REGISTRO?'<span class="rgst" aria-live="polite"></span>':'')+
   '<button type="button" class="btn" data-n="swap" title="Intercambiar de lado los botones inferiores (para monitores con otra orientación)" aria-label="Intercambiar de lado los botones inferiores">⇄</button></span>'+
   '<span class="grp">'+(REGISTRO?'<span class="plchip" hidden></span><span class="rgclk" title="Hora actual y minutos hasta el timbre" hidden></span><span class="gsel" role="group" aria-label="Grupo">'+APP.grupos.map(g=>'<button type="button" class="btn" data-gr="'+g+'">'+g+'</button>').join('')+'</span>'+
   '<button type="button" class="btn" data-n="chu" title="Chuleta: abre en otra ventana lo que hay que explicar en cada página (con la pantalla en «Extender»)" aria-label="Abrir la chuleta">📋</button><button type="button" class="btn" data-n="obj" title="Objetivo del día y previsión" aria-label="Objetivo del día">🎯</button><button type="button" class="btn" data-n="int" title="Interrupción: aparta del tiempo de la pantalla lo que dure" aria-label="Interrupción">⚑</button><button type="button" class="btn" data-n="reg" title="Registro de tiempos: enviar las clases al formulario">📤</button>':'')+
   '<button type="button" class="btn ico" data-n="ini" title="Volver a la primera pantalla de la clase" aria-label="Volver a la primera pantalla">⇤</button>'+
   '<button type="button" class="btn ico" data-n="home" aria-label="Salir a la portada de la app" title="Salir a la portada de la app">⌂</button>'+
   '<button type="button" class="btn" data-n="idx" title="Ir a una pantalla" aria-label="Índice">☰</button></span></footer></section>';
  const e={k:$('.kick .kt',app),g:$('.pgn',app),h:$('.pant h1',app),b:$('.pbody',app),c:$('.pcuerpo',app),v:$('.prevs',app),a:$('.pcuad',app),p:$('.pprog',app),x:$('.pidx',app),
    bp:$('[data-n=prev]',app),bn:$('[data-n=next]',app),s:$('.acs',app),t:$('.ptras',app),q:$('.pcasa',app)};
  /* en una animación 3D, la explicación es la del paso que se ve */
  const pasoV=()=>vis()&&P[i].visor[0]==='anim3d'?activo.pos():0;let casaV='';
  /* Explicación para casa: texto de CASA[id][pulsación], solo sin modo docente. Plegada, queda una barra */
  function casa(){const q=e.q;if(!q)return;const h=(CASA[P[i].id]||[])[r||pasoV()]||'',ab=LS.get(ID+'-casa',1)===1;q.hidden=!h;e.b.classList.toggle('concasa',!!h&&ab);if(!h)return;
    q.innerHTML='<button type="button" class="pcasa-t" aria-expanded="'+ab+'">Explicación <span>'+(ab?'ocultar':'mostrar')+'</span></button>'+(ab?'<p>'+h+'</p>':'');
    $('.pcasa-t',q).onclick=()=>{LS.set(ID+'-casa',ab?0:1);casa();ajusta()}}
  const R=()=>(P[i].rev?P[i].rev.length:0)+(P[i].cuad?1:0)+(P[i].tras?1:0);
  const vis=()=>P[i].visor&&activo;
  /* Página actual (absoluta) y paso a otro bloque de la unidad */
  function pgActual(){const m=pgMapa(),b=m.B.find(x=>x.id===ses.id);if(!b)return 0;const L=pgLen(ses,P[i]);
    return b.S[i].p+kAct(L)}
  /* Pulsación en curso dentro de la pantalla: el mismo índice que usa el guion (g) */
  const kAct=L=>P[i].visor?(r>0?L-1+r:(activo?activo.pos():0)):r;
  function chuleta(pg,tp){if(!REGISTRO)return;const p=P[i],L=pgLen(ses,p),k=kAct(L);let q=p,k2=k+1;
    if(k2>=L+R()){const j=otra(1);k2=0;if(j>=0)q=P[j];else{const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id),y=x>=0&&m.B[x+1];q=y?y.ses.pantallas.find(z=>!soloAlu(z)):null}}
    CH.di({id:p.id,k,pg,tp,tit:p.titulo,paso:ejTxt,g:(p.g||[])[k]||'',ej:!!p.ej,sig:q?{tit:q===p?'':q.titulo,g:(q.g||[])[k2]||''}:null})}
  const vecinoHay=d=>{const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id);return x>=0&&!!m.B[x+d]};
  /* alu:1: pantalla solo alumno; con REGISTRO (docente) Siguiente/Anterior la saltan. pgMapa la sigue contando */
  const soloAlu=p=>REGISTRO&&!!(p&&p.alu),otra=d=>{let j=i+d;while(j>=0&&j<N&&soloAlu(P[j]))j+=d;return j>=0&&j<N?j:-1};
  function vecino(d){const m=pgMapa(),x=m.B.findIndex(b=>b.id===ses.id),y=m.B[x+d];if(x<0||!y)return false;
    const Q=y.ses.pantallas;let j0=d>0?0:Q.length-1;while(j0>=0&&j0<Q.length&&soloAlu(Q[j0]))j0+=d;if(j0<0||j0>=Q.length)j0=d>0?0:Q.length-1;
    ENT=d>0?{i:j0}:{i:j0,fin:true};try{localStorage.setItem(NS+ID+'-pos-'+y.id,ENT.i)}catch(_){}abrir(y.id);return true}
  function salta(j,k){ir(j);if(P[j].visor){for(let q=0;q<k;q++)NAV.next()}else if(k>0){r=k;pinta();prog()}}
  function irPg(n){const t=pgBusca(n);if(!t)return;e.x.hidden=true;
    if(t.sid!==ses.id){ENT={i:t.j,k:t.k};try{localStorage.setItem(NS+ID+'-pos-'+t.sid,t.j)}catch(_){}abrir(t.sid);return}
    salta(t.j,t.k)}
  function pintaIdx(){e.x.innerHTML=pgIndice();const pg=pgActual();let act=null;
    e.x.querySelectorAll('[data-pg]').forEach(b=>{b.onclick=()=>irPg(+b.dataset.pg);if(+b.dataset.pg<=pg)act=b});if(act)act.classList.add('act');
    const f=$('.pgir',e.x);f.onsubmit=ev=>{ev.preventDefault();const v=parseInt($('.pgin',f).value,10);if(v>0)irPg(v)};
    /* F4e: el campo «Ir a la página» queda fijo arriba y la fila actual se centra dentro del panel (sin mover la página) */
    f.style.cssText='position:sticky;top:-1px;z-index:1;width:100%;box-sizing:border-box;background:'+getComputedStyle(e.x).backgroundColor+';padding:.3rem 0';
    if(act)requestAnimationFrame(()=>{if(e.x.hidden)return;e.x.scrollTop+=act.getBoundingClientRect().top-e.x.getBoundingClientRect().top-f.offsetHeight-(e.x.clientHeight-f.offsetHeight)/3})}
  function prog(){
    if(vis()&&activo!==pl){pl=activo;if(!enIr&&r>0){r=0;pinta();return}}
    const pg=pgActual(),tp=pgMapa().tot;RG.pag(pg);e.g.textContent=pg||'RP';e.g.hidden=false;
    e.p.textContent=[REGISTRO&&pg?'pág. '+pg+' / '+tp:'',REGISTRO?(i+1)+' / '+N:'',vis()?'paso '+(activo.pos()+1)+'/'+activo.len():'',ejTxt].filter(Boolean).join(', ');e.p.title='Pantalla '+(i+1)+' de '+N;
    e.bp.disabled=otra(-1)<0&&r===0&&(!vis()||activo.atStart())&&!vecinoHay(-1);
    e.bn.disabled=otra(1)<0&&r===R()&&(!vis()||activo.atEnd())&&!vecinoHay(1);
    ajusta();plan();chuleta(pg,tp);
  }
  /* Barra del día: desde la pantalla con la que empezó hoy el grupo hasta el objetivo. Estás · deberías · timbre */
  function plan(){
    if(!REGISTRO)return;const bar=$('.plbar',app),ch=$('.plchip',app);if(!bar||!ch)return;const g=RG.grupo();
    if(!g){bar.hidden=true;ch.hidden=true;return}
    const trab=k=>RG.msPant(k,['exp','resp','copia','comp']);
    if(ses.id!=='rp'&&trab(i)>=10000)LS.set(ID+'-q-'+gidQ(g),{ses:ses.id,pid:infoPant(ses.id).pid[i],pg:RG.pgHasta()||pgActual(),t:Date.now()});
    const ob=PROG.objetivo(ses.id,g);let J,src;const SK=ob&&ob.salta?ob.salta:[];
    if(ob){J=ob.j;src=ob.src}else{const pa=P[i].parte;J=P.reduce((m,p,k)=>p.parte===pa?k:m,i);src='sin plan para hoy: fin de la parte '+pa}
    const qt=PROG.minsTimbre(),qd=qt===null?null:qt-2,now=Date.now();
    /* La barra se congela cuando la clase arranca de verdad: primera pantalla con 10 s de trabajo. Hasta entonces, provisional */
    const key=ID+'-dia-'+PROG.hoy()+'_'+gidQ(g)+'_'+ses.id;let A=LS.get(key,null);
    const tramo=(i0,j1)=>{const s=[];for(let k=i0;k<=j1;k++){if(SK.indexOf(k)>=0){s.push([k,0,0,'f']);continue}const e=PROG.est(ses.id,k);s.push([k,+e.nc.toFixed(2),+e.c.toFixed(2),e.t])}return s};
    if(!A&&trab(i)>=10000){const ya=trab(i)/60000;A={i0:i,t0:now-trab(i),disp:(qd===null?45:qd)+ya,J,seg:tramo(i,Math.max(i,J))};LS.set(key,A)}
    else if(A&&A.J!==J){A.J=J;A.seg=tramo(A.i0,Math.max(A.i0,J));LS.set(key,A)}
    const prov=!A,seg=A?A.seg:tramo(i,Math.max(i,J)),k0=seg[0][0],kN=seg[seg.length-1][0];
    const T=seg.reduce((s,x)=>s+x[1]+x[2],0)||1;
    /* Dónde estás: pantallas anteriores completas + avance dentro de la actual (pulsaciones o tiempo, lo que vaya más adelantado) */
    let est;
    if(i<k0)est=0;else if(i>kN)est=T;
    else{let st=0,x=null;for(const s of seg){if(s[0]===i){x=s;break}st+=s[1]+s[2]}
      const nr=P[i].rev?P[i].rev.length:0,vl=vis()?activo.len():0,u=(vl||1)+nr,d=(vl?activo.pos():0)+Math.min(r,nr);
      const tN=RG.msPant(i,['exp','resp','comp'])/60000,tC=RG.msPant(i,['copia'])/60000,enC=!!P[i].cuad&&r>=nr+1;
      const fN=enC?1:Math.max(d/u,Math.min(.95,x[1]?tN/x[1]:1)),fC=x[2]?(enC?Math.min(1,tC/x[2]):(r>nr?1:0)):0;
      est=st+x[1]*fN+x[2]*fC}
    const falta=Math.max(0,T-est),pc=v=>Math.max(0,Math.min(100,v/T*100)).toFixed(2)+'%';
    let hh='<div class="pl-tr">'+seg.map(s=>'<span class="pl-'+s[3]+'" style="flex:'+Math.max(.15,s[1])+'"></span>'+(s[2]?'<span class="pl-c" style="flex:'+s[2]+'"></span>':'')+'<i class="pl-sep"></i>').join('')+'</div>';
    hh+='<div class="pl-h" style="width:'+pc(est)+'"></div><span class="pl-ini">'+(k0+1)+'</span><span class="pl-fl">⚑ '+(J+1)+'</span>';
    if(qd!==null&&!prov){const fr=Math.min(1,(now-A.t0)/60000/Math.max(1,A.disp));hh+='<div class="pl-d" style="left:'+pc(T*fr)+'"><b>ritmo</b></div>'}
    if(qd!==null){const tb=est+qd;hh+='<div class="pl-t'+(tb>=T?' ok':'')+'" style="left:'+pc(tb)+'"><b>timbre</b></div>'}
    hh+='<div class="pl-m" style="left:'+pc(est)+'"><b>ahora</b></div>';
    bar.innerHTML=hh;bar.hidden=false;bar.classList.toggle('prov',prov);
    let lleg='';if(qd!==null){let acc=falta+0,k=J;if(qd>=falta){lleg=qd-falta<1?'justo al objetivo':'al objetivo con '+Math.round(qd-falta)+' min de margen'}
      else{let rest=qd,pos=est,st=0;for(const s of seg){const t=s[1]+s[2];if(st+t>pos+rest){k=s[0];break}st+=t}lleg=(k+1)+'. '+P[k].titulo}}
    const dif=qd===null?null:qd-falta,cl=i>J?'v':dif===null?'a':dif>=0?'v':dif>=-5?'a':'r';
    ch.className='plchip '+cl;ch.hidden=false;
    ch.textContent=i>J?'🎯 objetivo cumplido':'🎯 '+(J+1)+', faltan '+Math.round(falta)+(qd===null?', fuera de franja':', '+(dif>=0?'+':'−')+Math.abs(Math.round(dif)));
    ch.title='Objetivo: '+(J+1)+'. '+P[J].titulo+' ('+src+')'+(SK.length?', se saltan: '+SK.map(k=>k+1).join(', '):'')+(lleg?', Al timbre: '+lleg:'')+(prov?', barra provisional hasta que empiece la clase':'');
    const op=$('.objpan',app);if(op&&!op.hidden)panelObj(J,src,falta,qd,lleg,A||{disp:qd===null?45:qd},T,SK);
  }
  /* Oferta al elegir grupo: seguir donde lo dejamos y, antes, el repaso de inicio de la última copia hecha */
  function ofrecer(){const qp=$('.quedapan',app);if(!qp)return;const g=RG.grupo(),q=g?quedaGet(g):null;
    if(!q){qp.hidden=true;return}const S=SESIONES.find(x=>x.id===q.ses);if(!S){qp.hidden=true;return}
    const I=infoPant(q.ses),j=I.pid.indexOf(q.pid);if(j<0){qp.hidden=true;return}
    const aqui=q.ses===ses.id&&j===i,fe=new Date(q.t),fd=fe.getDate()+'/'+(fe.getMonth()+1);
    let rpj=-1;if(ses.id!=='rp'){const RP=SESIONES.find(x=>x.id==='rp');let c=null;for(let k=j-1;k>=0;k--){if(S.pantallas[k].cuad){c=S.pantallas[k].cuad.t;break}}
      if(RP&&c)rpj=RP.pantallas.findIndex(x=>x.kick==='Repaso de inicio · '+c)}
    if(aqui&&rpj<0&&!(q.pg>pgActual())){qp.hidden=true;return}
    const va=(sid,k)=>{try{localStorage.setItem(NS+ID+'-pos-'+sid,k)}catch(_){}qp.hidden=true;if(sid===ses.id)ir(k);else abrir(sid)};
    qp.innerHTML='<b>'+g+'</b>'+(rpj>=0?'<button type="button" class="btn" data-q="rp">Antes, repaso de inicio: '+SESIONES.find(x=>x.id==='rp').pantallas[rpj].kick.replace('Repaso de inicio · ','')+'</button>':'')+
      (aqui&&!(q.pg>pgActual())?'':'<button type="button" class="btn pri" data-q="s">▶ Aquí nos quedamos ('+fd+'): '+(q.pg?'pág. '+q.pg+', ':(j+1)+'. ')+S.pantallas[j].titulo+'</button>')+
      '<button type="button" class="btn" data-q="x" aria-label="Cerrar">✕</button>';
    qp.hidden=false;
    const b1=$('[data-q=rp]',qp),b2=$('[data-q=s]',qp);if(b1)b1.onclick=()=>va('rp',rpj);if(b2)b2.onclick=()=>{if(q.pg){qp.hidden=true;irPg(q.pg)}else va(q.ses,j)};$('[data-q=x]',qp).onclick=()=>{qp.hidden=true}}
  function panelObj(J,src,falta,qd,lleg,A,T,SK){const op=$('.objpan',app),f=PROG.factores(),n2=x=>x.toFixed(2).replace('.',','),g=RG.grupo();
    op.innerHTML='<p><b>Objetivo de hoy, '+g+'</b>: '+(J+1)+'. '+P[J].titulo+' <span class="muted">('+src+')</span></p>'+
      '<p>Falta de plan: <b>'+Math.round(falta)+' min</b>'+(qd===null?', fuera de franja de clase':', quedan <b>'+Math.round(qd)+' min</b> útiles (timbre − 2)')+'</p>'+
      (lleg?'<p>Al timbre, a este ritmo: <b>'+lleg+'</b></p>':'')+
      (SK&&SK.length?'<p>Hoy se saltan: <b>'+SK.map(k=>(k+1)+'. '+P[k].titulo).join('; ')+'</b></p>':'')+
      '<p class="muted">Plan del día al empezar: '+Math.round(T)+' min de pantallas para '+Math.round(A.disp)+' min disponibles'+(T>A.disp?' → <b class="cno">no cabía</b>':'')+'.</p>'+
      '<p class="muted">Factores real / estimado: visor '+n2(f.v)+', fija '+n2(f.f)+', práctica '+n2(f.p)+', copia '+n2(f.c)+'. Las pantallas ya dadas por algún grupo usan su tiempo real.</p>'+
      '<p class="muted">Cambiar el objetivo solo para hoy:</p><div class="pidx">'+P.map((p,k)=>'<button type="button" class="btn'+(k===J?' pri':'')+'" data-oj="'+k+'">'+(k+1)+'. '+p.titulo+' <span class="muted">('+p.kick+')</span></button>').join('')+'</div>'+
      '<p><button type="button" class="btn" data-oj="-1">Volver al plan</button></p>';
    op.querySelectorAll('[data-oj]').forEach(b=>b.onclick=()=>{const k=+b.dataset.oj,kk=ID+'-obj-'+PROG.hoy()+'_'+g;
      if(k<0){try{localStorage.removeItem(NS+kk)}catch(e){}}else LS.set(kk,{ses:ses.id,hasta:infoPant(ses.id).pid[k]});op.hidden=true;plan()})}
  /* Encaja el contenido en el alto disponible: si sobra sitio, amplía hasta 1,3 (no en los visores, para que no cambie de tamaño a cada paso);
     si no cabe, reduce de 0,05 en 0,05 hasta que no desborde (mínimo 0,6) */
  function ajusta(){const b=e.b,q=e.q&&!e.q.hidden?e.q:null,mov=!!q&&innerWidth<1000,mn=mov?.8:.6;if(q)q.classList.add('mide');const cabe=()=>b.scrollHeight<=b.clientHeight+2,pon=x=>b.style.setProperty('--fit',String(x));pon(1);b.style.overflowY='hidden';let f=1;
    if(cabe()&&!(P[i].visor&&r===0)){while(f<1.3){const g=Math.round((f+0.05)*100)/100;pon(g);if(!cabe()){pon(f);break}f=g}}
    while(!cabe()&&f>mn){f=Math.round((f-0.05)*100)/100;pon(f)}
    if(q)q.classList.remove('mide');if(q)q.style.setProperty('--alto',q.offsetHeight+'px');if(b.scrollHeight>b.clientHeight+2)b.style.overflowY='auto'}
  AJUSTA=ajusta;
  function pinta(){
    const p=P[i],nr=p.rev?p.rev.length:0;animPara();
    if(!p.visor)e.c.innerHTML=typeof p.cuerpo==='function'?p.cuerpo(r,ejS):(p.cuerpo||'');
    /* Campo opcional anim:(el,r,st)=>parar: se llama tras pintar el cuerpo; la parada, al repintar, cambiar de pantalla o salir */
    if(p.anim&&!p.visor){try{const f=p.anim(e.c,r,ejS);if(typeof f==='function')ANIMP=f}catch(er){console.error(er)}}
    /* Ejercicios paso a paso (portado de Mt): ej:[{q,pasos:[…]}], ejHasta (última pulsación con botones de paso), ejR (primera) */
    const ocPaso=!p.ej||r<(p.ejR||0)||(p.ejHasta!=null&&r>p.ejHasta);ejTxt='';
    if(NV4){const g=$('.navg',app);if(g)g.classList.toggle('cuatro',!ocPaso);app.querySelectorAll('.pnav [data-e]').forEach(b=>{b.style.display=ocPaso?'none':''})}
    if(p.ej&&ejS){e.c.querySelectorAll('[data-ek]').forEach(li=>li.onclick=()=>{ejS.cur=+li.dataset.ek;ejS.nuevo=null;pinta()});
      const k=ejS.cur,L=p.ej,tot=L.every((x,j)=>ejS.n[j]>=x.pasos.length);
      if(!ocPaso)ejTxt=tot?'todo corregido':'abcdefgh'[k]+') paso '+ejS.n[k]+'/'+L[k].pasos.length;
      if(ejS.nuevo)ejS.nuevo=null}
    e.v.innerHTML=(p.rev||[]).slice(0,Math.min(r,nr)).map(h=>'<div class="rev">'+h+'</div>').join('');
    $('.pmain',app).classList.toggle('dos',!p.visor&&!p.solo&&!p.ej&&nr>0&&r>0&&r<=nr);
    const cu=!!p.cuad&&r===nr+1,tr=!!p.tras&&r===nr+(p.cuad?2:1);e.a.hidden=!cu;e.t.hidden=!tr;e.b.classList.toggle('con-cuad',cu||tr);e.b.parentNode.classList.toggle('copia',cu);
    if(cu){const ce=false;
      e.a.innerHTML='<p class="alc"><span>✎ '+(ses.etqCopia||'Copiar al cuaderno')+'</span>'+TM.html(ses.id+'-'+i,p.cmin)+'</p>'+cuadHTML(p.cuad)}
    if(tr)e.t.innerHTML=p.tras;
    e.s.hidden=!UDH.marcaCod(p)||r<UDH.marcaUmbral(p);
    RG.fase(i,tr?'comp':cu?'copia':(r>0||(ejS&&ejS.n.some(x=>x>0)))?'resp':'exp');
    TM.mira(cu?ses.id+'-'+i:null);
    if(window.RECS)RECS.pon($('.pant header',app),p.id,window.RECURSOS,r);
    casa();prog();if(e.b.dataset.k!==i+'-'+r){e.b.dataset.k=i+'-'+r;e.b.scrollTop=0}
  }
  function ir(j,fin){
    i=j;r=0;const p=P[i];ejS=p.ej?{n:p.ej.map(()=>0),cur:0,nuevo:null}:null;try{localStorage.setItem(NS+ID+'-pos-'+ses.id,i)}catch(_){}
    $('.pant',app).classList.remove('una');
    e.k.textContent=p.kick;e.h.innerHTML=p.titulo;e.c.classList.toggle('visor',!!p.visor);e.x.hidden=true;activo=null;e.s.textContent=UDH.marcaCod(p)||'';
    if(p.visor){enIr=true;e.c.innerHTML='';AP[p.visor[0]](e.c,ses,p.visor[1]||{});if(fin&&activo)activo.toEnd();enIr=false}
    if(fin)r=R();pinta();try{window.scrollTo(0,0)}catch(_){}
  }
  NAV={next(){if(vis()&&!activo.atEnd())activo.next();else if(r<R()){r++;pinta()}else{const j=otra(1);if(j>=0)ir(j);else if(vecino(1))return}prog()},
       prev(){if(r>0){r--;pinta()}else if(vis()&&!activo.atStart())activo.prev();else{const j=otra(-1);if(j>=0)ir(j,true);else if(vecino(-1))return}prog()}};
  if(P.some(p=>p.ej)){
    const okP=()=>ejS&&r>=(P[i].ejR||0)&&!(P[i].ejHasta!=null&&r>P[i].ejHasta);
    NAV.pasoN=()=>{if(!okP())return;const L=P[i].ej;let k=ejS.cur;
      if(ejS.n[k]>=L[k].pasos.length){const nk=L.findIndex((x,j)=>j>k&&ejS.n[j]<x.pasos.length);if(nk<0)return;k=nk;ejS.cur=k}
      ejS.n[k]++;ejS.nuevo={k,n:ejS.n[k]};pinta()};
    NAV.pasoP=()=>{if(!okP())return;let k=ejS.cur;if(ejS.n[k]===0){let pk=-1;for(let j=k-1;j>=0;j--)if(ejS.n[j]>0){pk=j;break}if(pk<0)return;k=pk;ejS.cur=k}
      ejS.n[k]--;ejS.nuevo=null;pinta()};
    $('[data-e=n]',app).onclick=NAV.pasoN;$('[data-e=p]',app).onclick=NAV.pasoP}
  hookPaso=()=>{prog();const z=i+'-'+pasoV();if(!enIr&&vis()&&z!==casaV){casaV=z;casa();ajusta()}};
  e.bp.onclick=()=>NAV.prev();e.bn.onclick=()=>NAV.next();
  /* F4e: el índice ocupa toda la pantalla (oculta el cuerpo y el título) y su lista tiene scroll propio; al cerrarlo se recalcula el ajuste */
  new MutationObserver(()=>{const a=!e.x.hidden;e.b.hidden=a;e.h.hidden=a;e.x.style.maxHeight=a?'none':'';e.x.style.flex=a?'1 1 auto':'';e.x.style.minHeight=a?'0':'';if(!a)try{ajusta()}catch(_){}}).observe(e.x,{attributes:true,attributeFilter:['hidden']});
  $('[data-n=idx]',app).onclick=()=>{e.x.hidden=!e.x.hidden;if(!e.x.hidden)pintaIdx();const q=$('.regpan',app);if(q)q.hidden=true};
  e.g.onclick=()=>{e.x.hidden=!e.x.hidden;if(!e.x.hidden){pintaIdx();const q=$('.regpan',app);if(q)q.hidden=true;const f=$('.pgin',e.x);if(f)try{f.focus()}catch(_){}}};
  $('[data-n=ini]',app).onclick=()=>ir(0);$('[data-n=home]',app).onclick=home;
  {const pn=$('.pnav',app),sw=$('[data-n=swap]',app);pn.classList.toggle('inv',LS.get(ID+'-inv',0)===1);
   sw.onclick=()=>{const on=!pn.classList.contains('inv');pn.classList.toggle('inv',on);LS.set(ID+'-inv',on?1:0);sw.blur()}}
  {const mm=$('[data-n=mm]',app),pa=$('.pant',app);mm.onclick=()=>{const on=pa.classList.toggle('menu');mm.setAttribute('aria-expanded',on?'true':'false');mm.blur();ajusta()}}
  if(REGISTRO){const pr=$('.regpan',app),cb=$('[data-n=chu]',app);cb.onclick=()=>{CH.abre(cb);cb.blur()};
    const pintaG=()=>{app.querySelectorAll('[data-gr]').forEach(b=>b.classList.toggle('pri',b.dataset.gr===RG.grupo()));const bi=$('[data-n=int]',app);bi.classList.toggle('pri',RG.enInter());bi.textContent=RG.enInter()?'⚑ Fin':'⚑';bi.title=RG.enInter()?'Pulsa para terminar la interrupción':'Interrupción: aparta del tiempo de la pantalla lo que dure';
      const ck=$('.rgclk',app),rl=RG.reloj();if(ck){ck.hidden=!rl;if(rl){ck.textContent=rl.hora+(rl.quedan!==null?', quedan '+rl.quedan+' min':'');ck.title=rl.fin?'Hora actual y minutos hasta el timbre de las '+rl.fin:'Hora actual (fuera de franja de clase)';ck.classList.toggle('ya',rl.quedan!==null&&rl.quedan<=5)}}const st=$('.rgst',app);if(st){st.textContent=RG.grupo()?'':RG.cerrada()?'⏹ Registro cerrado: pulsa el grupo para seguir':'⚠ Elige grupo';st.hidden=!!RG.grupo()}
      const n=RG.pendientes().filter(d=>d.id!==RG.actual()).length,br=$('[data-n=reg]',app);br.textContent=n?'📤 '+n:'📤';br.title=n?n+(n===1?' clase anterior sin enviar':' clases anteriores sin enviar'):'Registro de tiempos'};
    const nom=s=>{const x=SESIONES.find(z=>z.id===s);return x?(x.etq||s):s},noms=d=>(d.blq||[d.ses]).map(nom).join(' + ');
    const fecha=f=>f.split('-').reverse().slice(0,2).join('/');
    const mins=d=>Math.round(Object.keys(d.ag).filter(k=>!/_interr$/.test(k)).reduce((a,k)=>a+d.ag[k],0)/60000);
    function panel(){const P=RG.pendientes();
      pr.innerHTML='<p><b>Registro de tiempos de este navegador</b></p>'+
        (TEST?'<p class="muted"><b>Modo prueba</b>: no se envía nada al formulario y estos tiempos no se mezclan con los reales.</p>':FORM_REG?'':'<p class="muted">Todavía no hay formulario conectado: de momento puedes copiar el resumen. Nada se pierde: queda guardado aquí hasta que lo envíes.</p>')+
        (P.length?P.map(d=>'<div class="regrow"><span><b>'+fecha(d.fecha)+', '+d.grupo+'</b>: '+noms(d)+', '+mins(d)+' min'+(()=>{const f=RG.frontera(d);const p=RG.pgFr(d);return(p?', <b>pág. '+p.hasta+'</b> → sigue en '+p.sigue:'')+(f?', Ep. '+f.ep+(f.fases.indexOf('c')>=0?' (copia)':''):'')})()+(d.id===RG.actual()?' <span class="muted">(en curso)</span>':'')+(d.nEnv?' <span class="muted">(reenvío)</span>':'')+'</span>'+
          '<span class="grp">'+(FORM_REG&&!TEST?'<a class="btn pri" target="_blank" rel="noopener" data-rs="'+d.id+'" href="'+RG.enlace(d)+'">'+(d.id===RG.actual()?'Terminar y enviar':'Enviar al formulario')+'</a>':'<button type="button" class="btn" disabled title="Falta el enlace del formulario">Enviar al formulario</button>')+
          '<button type="button" class="btn" data-rc="'+d.id+'">'+(d.id===RG.actual()?'Terminar y copiar':'Copiar')+'</button></span><span class="rgok" data-rq="'+d.id+'" hidden>¿Se ha enviado bien? <button type="button" class="btn pri" data-rok="'+d.id+'">Sí</button><button type="button" class="btn" data-rno="'+d.id+'">Todavía no</button></span></div>').join('')
          :'<p class="muted">No hay clases pendientes de enviar.</p>')+
        '<p class="muted">Enviadas desde este navegador: '+RG.enviadas()+'.</p><textarea class="regtxt" readonly rows="3" hidden></textarea>';
      const lista=Object.fromEntries(P.map(d=>[d.id,d]));
      pr.querySelectorAll('[data-rs]').forEach(a=>a.addEventListener('click',()=>{if(a.dataset.rs===RG.actual())RG.terminar();const q=pr.querySelector('[data-rq="'+a.dataset.rs+'"]');if(q)q.hidden=false}));
      pr.querySelectorAll('[data-rok]').forEach(b=>b.onclick=()=>{RG.marcaEnviado(b.dataset.rok);panel();pintaG()});
      pr.querySelectorAll('[data-rno]').forEach(b=>b.onclick=()=>{b.parentNode.hidden=true});
      pr.querySelectorAll('[data-rc]').forEach(b=>b.onclick=()=>{if(b.dataset.rc===RG.actual()){RG.terminar();const o=LS.get(ID+'-reg',{});if(o[b.dataset.rc])lista[b.dataset.rc]=o[b.dataset.rc]}const t=RG.texto(lista[b.dataset.rc]),ta=$('.regtxt',pr);ta.value=t;ta.hidden=false;
        const ok=()=>{b.textContent='Copiado';const q=pr.querySelector('[data-rq="'+b.dataset.rc+'"]');if(q)q.hidden=false};
        try{navigator.clipboard.writeText(t).then(ok,()=>{ta.focus();ta.select()})}catch(_){ta.focus();ta.select()}});
    }
    $('[data-n=reg]',app).onclick=()=>{pr.hidden=!pr.hidden;if(!pr.hidden){e.x.hidden=true;panel()}};
    app.querySelectorAll('[data-gr]').forEach(b=>b.onclick=()=>{RG.setGrupo(b.dataset.gr);pintaG();ofrecer()});
    $('[data-n=int]',app).onclick=()=>{RG.inter(!RG.enInter());pintaG()};
    $('[data-n=obj]',app).onclick=()=>{const op=$('.objpan',app);op.hidden=!op.hidden;if(!op.hidden){e.x.hidden=true;pr.hidden=true;if(!RG.grupo()){op.innerHTML='<p class="muted">Elige primero el grupo ('+APP.grupos.join(', ')+') para ver el objetivo del día.</p>'}else plan()}};
    RG.cb=()=>{if($('[data-n=reg]',app)){pintaG();plan()}};pgRef=pintaG;PROG.reset();}
  if(REGISTRO&&RG.grupo())ofrecer();
  if(TEST)app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;
    if(t==='1'||t==='5'){window.__testOff(+t*60000);if(pgRef)pgRef();prog();return}
    RG.stop();
    try{Object.keys(localStorage).filter(k=>k.indexOf(ID+'-test:')===0).forEach(k=>localStorage.removeItem(k));[ID+'-test-ini',ID+'-test-off'].forEach(k=>sessionStorage.removeItem(k));if(t==='x')sessionStorage.removeItem(ID+'-test')}catch(_){}
    try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}location.reload()});
  ir(i,!!(ent&&ent.fin));if(ent&&ent.k>0){if(P[i].visor){for(let q=0;q<ent.k;q++)NAV.next()}else{r=ent.k;pinta();prog()}}
}

/* Guion del docente: todas las pantallas con minutos, notas y lo que se copia */
function medida(k){if(!REGISTRO)return'';const m=TM.stat(k);return m?'; medido: '+m.min.toFixed(1).replace('.',',')+' min de media ('+m.n+(m.n===1?' uso':' usos')+')':''}
function guion(ses){
  limpia();ruta={ses:ses.id,ap:'guion'};setHash(ses.id+'-guion');
  const tot={};
  /* Estados que se ven en clase en cada pulsación: pasos del visor, respuestas, «Copiar al cuaderno», «después de copiar» */
  function estados(p){const L=[];
    if(p.visor){const h=document.createElement('div');AP[p.visor[0]](h,ses,p.visor[1]||{});const a=activo;
      for(let k=0;k<a.len();k++){if(k)a.next();const w=$('.work',h);L.push({et:'Paso '+(k+1)+' de '+a.len(),html:'<div class="work">'+w.innerHTML+'</div>'})}activo=null}
    else L.push({et:(p.rev&&p.rev.length)?'Pregunta':'Pantalla',html:typeof p.cuerpo==='function'?p.cuerpo(0):(p.cuerpo||'')});
    (p.rev||[]).forEach((x,k)=>{const cu=typeof p.cuerpo==='function'?p.cuerpo(k+1):(p.cuerpo||'');
      L.push({et:'Respuesta'+(p.rev.length>1?' '+(k+1):''),html:p.visor?x:'<div class="dos"><div class="stack">'+cu+'</div><div class="stack">'+(p.rev.slice(0,k+1).map(z=>'<div class="rev">'+z+'</div>').join(''))+'</div></div>'})});
    if(p.cuad)L.push({et:'Copiar al cuaderno: '+p.cmin+' min',cu:1,html:'<div class="pcuad"><p class="alc"><span>✎ Copiar al cuaderno</span></p>'+cuadHTML(p.cuad)+'</div>'});
    if(p.tras)L.push({et:'Después de copiar',html:p.tras});
    return L}
  const bloques=ses.pantallas.map((p,j)=>{const w=p.cuad?palabras(p.cuad):0;const t=tot[p.parte]||(tot[p.parte]={m:0,w:0});t.m+=p.min||0;t.w+=w;t.c=(t.c||0)+(p.cmin||0);
    const E=estados(p),g=p.g||[];
    return'<section class="card gscr"><div><p class="muted">'+p.kick+(p.alu?', <b>solo alumno</b> (en modo docente, Siguiente y Anterior la saltan)':'')+'</p><h2>'+(j+1)+'. '+p.titulo+'</h2><p class="muted">'+(p.min||'')+' min'+(p.cuad?' + '+p.cmin+' min de copia ('+w+' palabras)'+medida(ses.id+'-'+j):'')+' <span class="real" data-j="'+j+'"></span></p></div>'+
      E.map((x,k)=>'<div class="grow"><div class="mini"><div class="mi">'+(k===0||x.cu?'':'')+'<p class="kick">'+p.kick+'</p>'+(x.cu?'':'<h1>'+p.titulo+'</h1>')+x.html+'</div></div>'+
        '<div class="gtxt"><span class="gq">'+(pgDe(ses.id,j,k)?'Pág. '+pgDe(ses.id,j,k)+', ':'')+'Pulsación '+(k+1)+': '+x.et+'</span><p>'+(g[k]||'<span class="muted">Sin texto de guion para esta pulsación.</span>')+'</p>'+((CASA[p.id]||[])[k]?'<p class="muted"><b>En casa:</b> '+CASA[p.id][k]+'</p>':'')+'</div></div>').join('')+
      (p.nota?'<p class="muted gnota"><b>Notas de diseño:</b> '+p.nota+'</p>':'')+'</section>'}).join('');
  app.innerHTML='<div><p class="muted">Guion del docente</p><h1>'+ses.titulo+'</h1></div>'+
   '<p>'+Object.keys(tot).map(k=>'<b>Parte '+k+'</b>: '+tot[k].m+' min estimados, '+tot[k].w+' palabras al cuaderno, '+tot[k].c+' min de copia de media'+(APP.cmin&&APP.cmin.sesion!=null&&tot[k].c>APP.cmin.sesion?' <b class="no">⚠ supera el techo de copia de la app ('+APP.cmin.sesion+' min)</b>':'')).join(' &nbsp;|&nbsp; ')+'</p>'+
   '<p class="muted">Cada fila es una pulsación de «Siguiente» en modo Clase: a la izquierda, lo que se proyecta; a la derecha, lo que se dice en ese momento. En clase se proyecta la pizarra fija de cada visor, con su panel «Qué pasa / Por qué / Ojo» (o «Qué hago / Por qué» en el cálculo). En «Eclipses» y «¿Qué es la luz?» una franja superior muestra lo que se copia. «Sombras y penumbras» y «Espectro» (19.10.26) son distintos: se proyecta solo una línea con el paso actual y el dibujo, sin panel ni franja (en «Sombras y penumbras», además, una fila de botones para encender o apagar cada linterna y ocultar el haz o los rayos); lo que dices de viva voz está en el texto de cada pulsación.</p>'+
   '<p class="muted">Registro de tiempos de clase en este navegador: <b>'+(REGISTRO?'activado':'desactivado')+'</b>. <button type="button" class="btn" id="reg-doc">'+(REGISTRO?'Desactivar':'Activar (solo en el ordenador del aula)')+'</button></p><p class="muted" id="reg-fuente"></p>'+
   '<div class="stack">'+bloques+'</div>';
  const escala=()=>app.querySelectorAll('.mini').forEach(m=>{const i=m.firstChild;i.style.transform='scale('+(m.clientWidth/i.offsetWidth)+')'});
  escala();AJUSTA=escala;
  if(REGISTRO)RG.todos().then(({fuente,docs})=>{const pre=ses.id+'_',PID=infoPant(ses.id).pid,D=docs.filter(d=>d&&d.ag&&Object.keys(d.ag).some(k=>k.indexOf(pre)===0));if(!D.length)return;
    const f1=$('#reg-fuente');if(f1)f1.textContent='Tiempos reales registrados en este navegador: '+D.length+(D.length===1?' clase':' clases')+'. Cada pantalla: tiempo medio por grupo, sin contar interrupciones.';
    const FS=['exp','resp','copia','comp'],mn=x=>(x/60000).toFixed(1).replace('.',',');
    app.querySelectorAll('.real').forEach(el=>{const j=+el.dataset.j,por={},ints=[];
      D.forEach(d=>{const t=FS.reduce((a,f)=>a+(d.ag[pre+PID[j]+'_'+f]||0),0),it=d.ag[pre+PID[j]+'_interr']||0;
        if(t||it){(por[d.grupo]||(por[d.grupo]=[])).push({t,f:FS.map(f=>d.ag[pre+PID[j]+'_'+f]||0)});if(it)ints.push(it)}});
      const gs=Object.keys(por).sort();if(!gs.length)return;
      el.textContent='real: '+gs.map(g=>mn(por[g].reduce((a,x)=>a+x.t,0)/por[g].length)+' ('+g+')').join(', ')+(ints.length?'; ⚑ '+mn(ints.reduce((a,x)=>a+x,0)/ints.length):'');
      el.title=gs.map(g=>g+': '+FS.map((f,k)=>f+' '+mn(por[g].reduce((a,x)=>a+x.f[k],0)/por[g].length)).join(', ')).join('  |  ')})});
  $('#reg-doc').onclick=()=>{if(TEST)return;REGISTRO=!REGISTRO;try{localStorage.setItem(ID+'-docente',REGISTRO?'1':'0')}catch(e){}guion(ses)};
}
/* ================= 4c. EXAMEN: Cuaderno, Preparar el examen y Practica por tipo ================= */
const XP={EXT:[]};
XP.R=(r,a,b)=>a+Math.floor(r()*(b-a+1));
XP.pick=(r,a)=>a[Math.floor(r()*a.length)];
XP.sh=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
XP.cl=v=>+(+v).toPrecision(12);
XP.F=v=>{v=XP.cl(v);return Number.isInteger(v)?nf(v):dec(v)};
XP.eq=(a,b,t)=>Math.abs(a-b)<=Math.max(t||0,Math.abs(b)*1e-9)+1e-12;
/* Errores reconocibles: se descartan los que coinciden con la solución o entre sí */
XP.errs=(sol,L)=>{const o=[];L.forEach(e=>{if(!isFinite(e.v)||XP.eq(e.v,sol)||o.some(z=>XP.eq(z.v,e.v)))return;o.push(e)});return o};
/* Unidades admitidas: el factor lleva el valor escrito a la unidad base del ejercicio (m → km: ×0,001) */
XP.UD={km:{km:1,kilometros:1,'kilómetros':1,m:.001,metros:.001},s:{s:1,seg:1,segundo:1,segundos:1},kms:{'km/s':1,'kms':1,'km/seg':1,'m/s':.001},m:{m:1,metro:1,metros:1},g:{'°':1,'º':1,grado:1,grados:1}};
XP.steps=(da,fo,su,re,fi,porSus)=>[
 {t:'p',que:'Datos: '+da,por:'Antes de operar hay que ver qué nos dan y qué nos piden.',L:'Datos: '+da},
 {t:'p',que:'Fórmula: '+fo,L:'Fórmula: '+fo},
 {t:'p',que:'Sustituimos: '+su,por:porSus,L:su},
 {t:'p',que:'Resolvemos: '+re,L:re},
 {t:'p',que:'Resultado con su unidad: '+fi,por:'Un resultado sin unidad está incompleto.',L:fi}];
XP.num=o=>({kind:'num',tipo:o.id,sol:o.sol,ud:o.ud?XP.UD[o.ud]:null,u:o.u||'',errs:XP.errs(o.sol,o.errs),q:()=>'<p class="exq">'+o.q+'</p>',pasos:()=>o.pasos});
/* Lectura y comprobación de una respuesta escrita (número con unidad) */
XP.parse=t=>{const T=String(t).replace(/[−–]/g,'-').replace(/ /g,' ').trim(),SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
  let m=/^(-?\d+(?:[.,]\d+)?)\s*(?:[·x×*]\s*10\s*\^?|e)\s*([-⁻]?(?:\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+))\s*(.*)$/i.exec(T);
  if(m){let ex=m[2],ng=false;if(ex.charAt(0)==='-'||ex.charAt(0)==='⁻'){ng=true;ex=ex.slice(1)}
    ex=ex.split('').map(c=>c in SUP?SUP[c]:c).join('');const v=Number(m[1].replace(',','.'))*Math.pow(10,(ng?-1:1)*Number(ex));return isFinite(v)?[v,m[3]]:null}
  m=/^(-?\d{1,3}(?:[. ]\d{3})+(?:,\d+)?|-?\d+(?:[.,]\d+)?)\s*(.*)$/.exec(T);if(!m)return null;
  let n=m[1];if(/^-?\d{1,3}(?:[. ]\d{3})+(?:,\d+)?$/.test(n))n=n.replace(/[. ]/g,'');
  const v=Number(n.replace(',','.'));return isFinite(v)?[v,m[2]]:null};
XP.un=u=>String(u).toLowerCase().replace(/[\s.]/g,'');
XP.check=(ex,raw)=>{
  if(ex.kind==='multi'){const bad=[];ex.rows.forEach((w,i)=>{if(String(raw[i])!==String(w.sol))bad.push(ex.labs[i])});return bad.length?{st:'mal',m:'Revisa: '+bad.join(', ')+'.'}:{st:'ok'}}
  if(ex.kind==='opc'){const v=parseInt(raw,10);if(isNaN(v))return{st:'fmt'};return v===ex.sol?{st:'ok'}:{st:'mal',m:ex.msgs[v]||''}}
  const x=XP.parse(raw);if(!x)return{st:'fmt'};
  let f=1,uok=true;const u=XP.un(x[1]);
  if(ex.ud){if(Object.prototype.hasOwnProperty.call(ex.ud,u))f=ex.ud[u];else uok=false}
  const v=x[0]*f;
  if(XP.eq(v,ex.sol))return uok?{st:'ok'}:{st:'casi',m:'El número es correcto. Revisa la unidad: falta o no es la que se pide ('+ex.u+').'};
  const e=ex.errs.find(z=>XP.eq(v,z.v)||XP.eq(x[0],z.v));return{st:'mal',m:e?e.m:''}};

/* ---------- Interfaz ---------- */
XP.K=ID+'-ex';
XP.pinta=()=>{const c=MODO==='clase';$('#modo-clase').setAttribute('aria-pressed',c);$('#modo-cuaderno').setAttribute('aria-pressed',!c&&XSEC==='cuaderno');$('#modo-examen').setAttribute('aria-pressed',!c&&XSEC==='examen')};
XP.salir=()=>{if(MODO==='clase'){MODO='repaso';try{if(!TEST)localStorage.setItem(ID+'-modo','repaso')}catch(e){}}document.documentElement.classList.remove('clase')};
XP.tit=c=>String((c&&c.t)||'').replace(/<[^>]*>/g,'');
XP.busca=rx=>{for(const s of SESIONES){if(s.id==='rp')continue;for(let j=0;j<s.pantallas.length;j++){const c=s.pantallas[j].cuad;if(c&&rx.test(XP.tit(c)))return{sid:s.id,j}}}return null};
XP.visor=L=>{for(const id of L)for(const s of SESIONES)if(id!=='cuaderno'&&s.apartados.some(a=>a[0]===id))return{sid:s.id,ap:id};return null};
/* Estado de cada tipo: ⚪ sin empezar · 🟡 en marcha · 🟢 dominado (3 seguidos bien) · 🔴 último intento mal */
XP.est=id=>{const p=(LS.get(XP.K,{}))[id]||{};return p.b>=3?'ok':p.l==='mal'?'mal':p.n?'ing':'no'};
XP.DOT={no:'⚪',ing:'🟡',ok:'🟢',mal:'🔴'};
XP.ET={no:'Sin empezar',ing:'En marcha',ok:'Dominado (3 seguidos)',mal:'Último intento mal'};
/* Cuaderno: todas las copias de la unidad, en orden */
XP.cuaderno=(foco,j)=>{
  XP.salir();limpia();XSEC='cuaderno';ruta={ses:foco&&SESIONES.some(s=>s.id===foco)?foco:null,ap:'cuaderno'};setHash('cuaderno'+(foco?'-'+foco:''));XP.pinta();
  const S=SESIONES.filter(s=>s.id!=='rp'&&s.pantallas.some(p=>p.cuad));
  app.innerHTML='<div class="sestitle"><p class="muted">'+APP.sub+'</p><h1>Cuaderno</h1></div>'+
   '<p>Esto es lo que tiene que haber en tu cuaderno, en este orden. Compáralo con el tuyo y completa lo que falte. Los ejemplos se hacen en el cuaderno, pero no hace falta copiarlos tal cual.</p>'+
   '<p class="presets">Ir a: '+S.map(s=>'<button type="button" class="btn" data-go="'+s.id+'">'+(s.etq||s.titulo)+'</button>').join('')+'</p>'+
   '<div class="stack">'+S.map(s=>'<section class="card cuaderno stack" id="cq-'+s.id+'"><h2>'+(s.etq?s.etq+': ':'')+s.titulo+'</h2>'+s.pantallas.map((p,k)=>p.cuad?'<div class="blq" id="cb-'+s.id+'-'+k+'">'+cuadHTML(p.cuad)+'</div>':'').join('')+'</section>').join('')+'</div>';
  const ir=e=>{if(e)try{e.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){e.scrollIntoView()}};
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>ir($('#cq-'+b.dataset.go)));
  if(foco){const e=j!==undefined?$('#cb-'+foco+'-'+j):$('#cq-'+foco);if(e)setTimeout(()=>{try{e.scrollIntoView({block:'start'})}catch(_){}},0)}
};
/* Preparar el examen: entrada */
XP.examen=()=>{
  XP.salir();limpia();XSEC='examen';ruta={ses:null,ap:'examen'};setHash('examen');XP.pinta();
  const E=SESIONES.map(s=>({s,ap:s.apartados.filter(a=>a[0]!=='cuaderno')})).filter(x=>x.ap.length),P=LS.get(XP.K,{});
  app.innerHTML='<div class="sestitle"><p class="muted">'+APP.sub+'</p><h1>Preparar el examen</h1></div>'+
   '<div class="card stack"><p><b>¿No sabes por dónde empezar?</b> Entra en «Practica por tipo» y empieza por un tipo sin empezar o en rojo. Haz siempre los ejercicios <b>en el cuaderno</b>, con una línea para cada paso, y escribe aquí solo el resultado, con su unidad. Tu progreso se guarda solo en este dispositivo y no cuenta para nota.</p></div>'+(XP.simGen?XP.simCard():'')+
   '<h2>Practica por tipo</h2><div class="sesiones">'+XP.EXT.map(t=>{const e=XP.est(t.id),p=P[t.id]||{};
     return'<button type="button" class="card sesion" data-ex="'+t.id+'"><span class="f"><span aria-hidden="true">'+XP.DOT[e]+'</span> '+XP.ET[e]+'</span><span class="t">'+t.nom+'</span><span class="muted">'+(p.s?'Racha actual: '+p.s:'Ejercicios con números nuevos cada vez')+'</span></button>'}).join('')+'</div>'+
   '<h2>Entender</h2><p class="muted">Visores paso a paso y práctica de cada bloque.</p><div class="sesiones">'+E.map(x=>'<div class="card stack"><span class="t">'+(x.s.etq?x.s.etq+': ':'')+x.s.titulo+'</span><span class="presets">'+x.ap.map(a=>'<button type="button" class="btn" data-ab="'+x.s.id+'|'+a[0]+'">'+a[1]+'</button>').join('')+'</span></div>').join('')+'</div>';
  app.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>XP.tipo(b.dataset.ex));XP.simBind();
  app.querySelectorAll('[data-ab]').forEach(b=>b.onclick=()=>{const z=b.dataset.ab.split('|');abrir(z[0],z[1])});
};
/* Paso a paso de un ejercicio dentro de un contenedor */
XP.pasosTo=(w,ex)=>{w.innerHTML='<h3>Paso a paso</h3><div class="pasos"></div>';const st=ex.pasos();
  Player($('.pasos',w),st,(wk,i)=>{wk.innerHTML=st.slice(0,i+1).map(s=>'<p class="res">'+s.L+'</p>').join('')})};
/* Visor paso a paso genérico: resuelve un ejercicio GEMELO (otros números/elementos), nunca el que tiene delante el alumno */
XP.gemelo=(T,ex)=>{const sig=e=>e.q()+'|'+e.pasos().map(s=>s.L).join('|'),s0=sig(ex);let g,k=0;do{g=T.gen(RNG((Math.random()*1e9)|0));k++}while(sig(g)===s0&&k<40);return g};
XP.visorEj=(w,T,ex)=>{const g=XP.gemelo(T,ex),st=g.pasos().map(s=>Object.assign({},s));
  if(g.kind==='num')(g.errs||[]).slice(0,2).forEach(e=>{const i=/dividido|multiplicado|fórmula/i.test(e.m)?1:2;if(st[i]&&!st[i].ojo)st[i].ojo=e.m});
  w.innerHTML='<h3>Visor paso a paso</h3><p class="muted">Un ejercicio parecido al tuyo, resuelto con otros datos. Después, haz el tuyo en el cuaderno.</p><div class="card stack">'+g.q()+'<div class="pasos"></div></div>';
  Player($('.pasos',w),st,(wk,i)=>{wk.innerHTML=st.slice(0,i+1).map(z=>'<p class="res">'+z.L+'</p>').join('')})};
/* Ejercicio nuevo de un tipo sin repetir ninguno de los últimos 6 que ha visto el alumno */
XP.sig=e=>{try{if(e.chk&&/^(kmh2ms|ms2kmh|div|mul)$/.test(e.chk.k))return e.tipo+'|'+JSON.stringify(e.chk);return String(e.q())+'|'+e.sol+'|'+(e.rows?e.rows.map(w=>w.txt).join('/'):'')}catch(_){return String(Math.random())}};
XP.gen1=T=>{const A=XP._rec||(XP._rec={}),L=A[T.id]||(A[T.id]=[]);let e,n=0;do{e=T.gen(RNG((Math.random()*1e9)|0))}while(L.indexOf(XP.sig(e))>=0&&++n<40);L.push(XP.sig(e));if(L.length>6)L.shift();return e};
/* Practica de un tipo: ejercicio con números nuevos, comprobación y pasos */
XP.tipo=id=>{
  const T=XP.EXT.find(t=>t.id===id);if(!T)return XP.examen();
  XP.salir();limpia();XSEC='examen';ruta={ses:null,ap:'examen'};setHash('examen-'+id);XP.pinta();
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen: Practica por tipo</p><h1>'+T.nom+'</h1></div>'+
   '<p><button type="button" class="btn" id="ex-atras">← Todos los tipos</button></p><div class="stack" id="ex-zona"></div>';
  $('#ex-atras').onclick=XP.examen;
  const zona=$('#ex-zona'),cq=T.cq?XP.busca(T.cq):null,vz=XP.visor(T.vis);let ex,ints,hecho,vistos;
  const racha=()=>{const p=(LS.get(XP.K,{}))[id]||{};return'Racha: <b>'+(p.s||0)+'</b> bien seguidos'+(p.b?', mejor: '+p.b:'')+'. Hazlo en el cuaderno y escribe aquí el resultado.'};
  const guarda=f=>{const o=LS.get(XP.K,{}),p=o[id]||(o[id]={n:0,b:0,s:0,l:''});f(p);LS.set(XP.K,o)};
  function nuevo(){ex=XP.gen1(T);ints=0;hecho=false;vistos=false;pinta()}
  function pinta(){
    const cqs=ex.tipo==='teoria'?[...new Set(ex.rows.map(w=>w.blq))].sort().map(n=>{const S=SESIONES.find(z=>z.id==='b'+n),j=S?S.pantallas.findIndex(p=>p.cuad):-1;return S&&j>=0?{sid:S.id,j,lab:S.etq||S.titulo}:null}).filter(Boolean):(cq?[cq]:[]);
    zona.innerHTML='<section class="card stack exc item"><p class="muted" id="ex-r">'+racha()+'</p>'+ex.q()+
     '<form novalidate class="stack">'+(ex.kind==='multi'?ex.rows.map((w,i)=>'<div class="mrow">'+(w.svg?'<div class="mfig">'+w.svg+'<details class="mdesc"><summary>Ver descripción</summary>'+w.txt+'</details></div>':'<span>'+w.txt+'</span>')+'<select data-m="'+i+'" aria-label="'+XP.esc(w.txt)+'"><option value="">—</option>'+w.ops.map((o,j)=>'<option value="'+j+'">'+o+'</option>').join('')+'</select></div>').join(''):ex.kind==='opc'?'<div class="cjw"><span>Elige una</span>'+CAJA.html('opc',{id:'ex',ops:ex.opts})+'</div>'
      :'<label class="exnum">Tu respuesta <input type="text" id="ex-in" autocomplete="off" aria-label="Tu respuesta"></label><p class="muted">'+(ex.ud?'Escribe el resultado con su unidad ('+ex.u+').':'Escribe solo el número.')+'</p>')+
     '<p class="presets"><button type="submit" class="btn pri">Comprobar</button></p></form>'+
     '<div class="fb" id="ex-fb" hidden></div><div id="ex-pasos" class="stack expz" hidden></div>'+
     '<p class="presets"><button type="button" class="btn" id="ex-ver" hidden>Ver los pasos</button><button type="button" class="btn" id="ex-otro">Otro igual</button>'+'<button type="button" class="btn" id="ex-how">¿Cómo se hacía?</button></p>'+
     '<div id="ex-como" class="card stack" hidden><p><b>¿Cómo se hacía?</b></p><p class="presets">'+cqs.map((c,i)=>'<button type="button" class="btn ex-cq" data-i="'+i+'">Ver la copia del cuaderno'+(cqs.length>1?': '+c.lab:'')+'</button>').join('')+'<button type="button" class="btn" id="ex-c2">Ver el visor paso a paso</button></p><div id="ex-visor" class="stack expz" hidden></div></div></section>';
    CAJA.bind(zona);
    const fb=$('#ex-fb'),form=$('form',zona),ver=$('#ex-ver');
    const msg=(c,h)=>{fb.hidden=false;fb.className='fb '+c;fb.innerHTML=h};
    form.addEventListener('submit',ev=>{ev.preventDefault();if(hecho)return;
      let v;
      if(ex.kind==='multi'){v=[...form.querySelectorAll('select[data-m]')].map(s=>s.value);if(v.some(x=>x==='')){msg('hint','Responde a todas las filas antes de comprobar.');return}}else if(ex.kind==='opc'){v=CAJA.leer(form);if(v===''||v===null){msg('hint','Elige una de las opciones.');return}}
      else{v=$('#ex-in').value.trim();if(!v){msg('hint','Escribe tu respuesta antes de comprobar.');return}}
      const r=XP.check(ex,v);
      if(r.st==='fmt'){msg('hint','No se entiende la respuesta. Escribe un número y su unidad, por ejemplo: 25 °C.');return}
      if(r.st==='ok'){hecho=true;form.querySelectorAll('input,button,select').forEach(x=>x.disabled=true);
        guarda(p=>{p.n++;p.l='ok';if(!vistos){p.s++;p.b=Math.max(p.b,p.s)}});
        msg('good','🟢 Correcto.'+(ints?'':' A la primera.'));$('#ex-r').innerHTML=racha();ver.hidden=false;ver.textContent='Ver cómo se hace';return}
      if(r.st==='casi'){msg('casi','🟡 '+r.m);return}
      ints++;guarda(p=>{p.n++;p.l='mal';if(ints>=2)p.s=0});
      msg('hint','🔴 <b class="cno">'+(r.m||'No es correcto. Revisa tus pasos.')+'</b>'+(ints>=2?' Mira los pasos y repítelo en tu cuaderno.':' Inténtalo otra vez.'));
      if(ints>=2){ver.hidden=false;$('#ex-r').innerHTML=racha()}});
    ver.onclick=()=>{const w=$('#ex-pasos');if(!w.hidden){w.hidden=true;return}vistos=true;w.hidden=false;XP.pasosTo(w,ex)};
    $('#ex-otro').onclick=nuevo;
    const hw=$('#ex-how');if(hw)hw.onclick=()=>{$('#ex-como').hidden=!$('#ex-como').hidden};
    zona.querySelectorAll('.ex-cq').forEach(b=>b.onclick=()=>{const c=cqs[+b.dataset.i];XP.cuaderno(c.sid,c.j)});
    const c2=$('#ex-c2');if(c2)c2.onclick=()=>{if(vz)return abrir(vz.sid,vz.ap);const v=$('#ex-visor');if(!v.hidden){v.hidden=true;return}v.hidden=false;XP.visorEj(v,T,ex)};
  }
  nuevo();
};

/* ========== SIMULACRO (estructura B: mismos bloques y reparto de puntos parecido al examen V2; los números cambian) ========== */
XP.SIMDUR=45*60000;
XP.SIMVIDA=4*3600000;
XP.hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
XP.codigo=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=A.charAt(Math.floor(Math.random()*A.length));return s};
XP.norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
XP.pf=v=>String(+(+v).toFixed(3)).replace('.',',');
XP.esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- Simulacro: estado, tarjeta de entrada y páginas ---------- */
XP.KS=ID+'-sim';
XP.simLoad=()=>{const S=LS.get(XP.KS,null);return S&&S.c&&S.i&&Date.now()-S.i<=XP.SIMVIDA?S:null};
XP.simSave=S=>LS.set(XP.KS,S);
XP.simDel=()=>LS.set(XP.KS,null);
XP.fmtT=ms=>{const s=Math.floor(Math.abs(ms)/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
XP.pn=n=>(+n).toFixed(1).replace('.',',');
XP.simCard=()=>{const S=XP.simLoad();let h='<div class="card stack"><h2>Simulacro de examen</h2>';
  if(!S)h+='<p>45 minutos, como el examen real: los mismos bloques y un reparto de puntos parecido, con números distintos. Lo haces en el cuaderno, sin apuntes y con calculadora, y vas escribiendo aquí cada respuesta según la terminas; al contestarlo todo ves una nota orientativa. No cuenta para nota.</p><p class="presets"><button type="button" class="btn pri" id="sim-go">Hacer el simulacro</button></p>';
  else if(!S.k)h+='<p>Tienes un simulacro en marcha (código <b>'+S.c+'</b>).</p><p class="presets"><button type="button" class="btn pri" id="sim-go">Continuar</button><button type="button" class="btn" id="sim-nuevo">Empezar otro</button></p>';
  else h+='<p>Último simulacro (código <b>'+S.c+'</b>): <b>'+XP.pn(XP.simNota(XP.simGen(S.c),S.r).nota)+' / 10</b>.</p><p class="presets"><button type="button" class="btn pri" id="sim-go">Ver el resultado</button><button type="button" class="btn" id="sim-nuevo">Hacer otro</button></p>';
  return h+'</div>'};
XP.simBind=()=>{const g=$('#sim-go');if(g)g.onclick=()=>XP.sim();const n=$('#sim-nuevo');if(n)n.onclick=()=>{XP.simDel();XP.sim()}};
XP.pita=()=>{try{const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.4)}catch(e){}};
XP.simClock=S=>{clearInterval(XP._iv);if(!$('#sim-t'))return;
  if(S.f){const u=S.f-S.i;$('#sim-t').textContent='Tiempo usado: '+XP.fmtT(u)+(u>XP.SIMDUR?' (de ellos, '+XP.fmtT(u-XP.SIMDUR)+' de tiempo extra)':'');return}
  let pitado=XP.SIMDUR-(Date.now()-S.i)<0;
  const t=()=>{const e=$('#sim-t');if(!e){clearInterval(XP._iv);return}const q=XP.SIMDUR-(Date.now()-S.i);
    if(q>=0){e.textContent=XP.fmtT(q);e.classList.remove('ext')}else{e.textContent='Tiempo extra +'+XP.fmtT(q);e.classList.add('ext');if(!pitado){pitado=true;XP.pita()}}};
  t();XP._iv=setInterval(t,1000)};
XP.sim=cod=>{
  XP.salir();limpia();XSEC='examen';ruta={ses:null,ap:'examen'};XP.pinta();
  cod=XP.norm(cod);const S=XP.simLoad();
  if(!S||(cod&&S.c!==cod))return XP.simEntrada(cod,S);
  setHash('examen-sim-'+S.c);XP.simVista(S)};
XP.simEntrada=(cod,viejo)=>{setHash('examen-sim'+(cod?'-'+cod:''));
  app.innerHTML='<div class="sestitle"><p class="muted">Preparar el examen</p><h1>Simulacro de examen</h1></div>'+
   '<div class="card stack"><p><b>45 minutos</b>, como en el examen real: los mismos bloques y un reparto de puntos parecido; los números cambian.</p>'+
   '<ul class="stack"><li>Hazlo en el cuaderno o en folios, sin apuntes. Calculadora permitida.</li><li>Escribe en cada cálculo los datos, la fórmula, la sustitución y el resultado con su unidad.</li><li>Según terminas cada apartado en el cuaderno, escribe aquí su respuesta. No verás si está bien hasta el final.</li><li>Al contestarlo todo, pulsa «Ver mi nota»: el reloj se para y ves tu nota.</li><li>Los dibujos y la argumentación los corriges tú con la solución.</li></ul>'+
   '<label class="exnum">Código del simulacro (opcional) <input type="text" id="sim-cod" maxlength="8" value="'+XP.esc(cod)+'" autocomplete="off" autocapitalize="characters"></label>'+
   '<p class="muted">Si tu profesor te da un código, escríbelo: todos tendréis el mismo simulacro. Si lo dejas vacío, se genera uno.</p>'+
   (viejo?'<p class="fb hint">Tienes un simulacro en marcha (código '+viejo.c+'). Si empiezas otro, se pierde. <button type="button" class="btn" id="sim-sigue">Continuar el que tengo</button></p>':'')+
   '<p class="presets"><button type="button" class="btn pri" id="sim-ini">Empezar: el reloj arranca ya</button><button type="button" class="btn" id="ex-atras">← Preparar el examen</button></p></div>';
  $('#ex-atras').onclick=XP.examen;
  const sg=$('#sim-sigue');if(sg)sg.onclick=()=>XP.sim(viejo.c);
  $('#sim-ini').onclick=()=>{const c=XP.norm($('#sim-cod').value)||XP.codigo();XP.simSave({c,i:Date.now(),f:null,k:null,r:{}});XP.sim(c)}};
/* Una página del simulacro según la fase: ex (haciendo el examen) · resp (escribiendo respuestas) · res (resultado) */
XP.simVista=S=>{
  const sim=XP.simGen(S.c),fase=S.k?'res':'ex',N=fase==='res'?XP.simNota(sim,S.r):null,E={ok:'🟢',casi:'🟡',mal:'🔴',vacio:'⚪',fmt:'⚪'},pt=v=>XP.pf(v)+(v===1?' punto':' puntos');
  const sq=q=>q.replace(/<\/?p[^>]*>/g,'');
  const gs=a=>{const v=S.r[a.id];return' <span class="muted" id="g-'+a.id+'">'+(v!==undefined&&String(v).trim()!==''?'✓ guardada':'')+'</span>'};
  const ctl=a=>{const v=S.r[a.id];
    if(a.k==='self')return'<label class="exnum"><input type="checkbox" data-d="'+a.id+'"'+(S.d&&S.d[a.id]?' checked':'')+'> Hecho en el cuaderno</label>';
    if(a.k==='sel')return'<select data-a="'+a.id+'" aria-label="Tu respuesta"><option value="">—</option>'+a.opts.map((o,j)=>'<option value="'+j+'"'+(String(v)===String(j)?' selected':'')+'>'+o+'</option>').join('')+'</select>'+gs(a);
    return'<label class="exnum">Tu respuesta <input type="text" data-a="'+a.id+'" value="'+XP.esc(v||'')+'" autocomplete="off"></label>'+gs(a)};
  const res=a=>{if(a.k==='self')return'<div class="card stack"><p><b>Para corregir tú</b>: '+pt(a.pts)+'</p><p>'+a.expl+'</p></div>';
    const d=N.det[a.id],raw=S.r[a.id],bl=raw===undefined||String(raw).trim()==='',tu=bl?'(en blanco)':a.k==='sel'?a.opts[raw]:XP.esc(raw),ok=a.k==='sel'?a.opts[a.sol]:XP.simOk(a);
    let h='<p class="fb '+(d.st==='ok'?'good':d.st==='casi'?'casi':'hint')+'">'+E[d.st]+' Tu respuesta: <b>'+tu+'</b>'+(d.st==='ok'?'':'. Correcta: <b>'+XP.esc(ok)+'</b>')+'; '+XP.pf(d.p)+' de '+XP.pf(a.pts)+'</p>';
    if(d.st==='casi')h+='<p class="muted">El número está bien, pero falta la unidad: se restan 0,1 puntos.</p>';
    if(a.k==='sel'&&d.st!=='ok')h+='<p class="muted">'+a.expl+'</p>';
    if(a.k==='num'&&d.st!=='ok'){const c=bl?{}:XP.check(a.ex,String(raw));if(c.m&&d.st==='mal')h+='<p class="muted">'+c.m+'</p>';h+='<p><button type="button" class="btn" data-pa="'+a.id+'">Ver los pasos</button></p><div class="stack expz" id="pa-'+a.id+'" hidden></div>'}
    return h};
  let h='<div class="sestitle"><p class="muted">Preparar el examen: Simulacro</p><h1>Simulacro de examen</h1></div>'+
   '<div class="card simbar"><span class="simt" id="sim-t"></span><span class="muted">Código: <b>'+S.c+'</b></span>'+
   (fase==='ex'?'<span class="muted" id="sim-pg"></span>':'')+'</div>';
  if(fase==='ex')h+='<div class="card stack"><p><b>Hazlo en el cuaderno.</b> Calculadora permitida. Escribe en cada cálculo los datos, la fórmula, la sustitución y el resultado con su unidad. Si falta la unidad del resultado final, se restan 0,1 puntos.</p><p>Escribe cada respuesta aquí según la termines en el cuaderno. No verás si está bien hasta el final. En los dibujos y la argumentación, marca «Hecho en el cuaderno». Cuando lo hayas contestado todo, pulsa «Ver mi nota»: el reloj se para y ves tu nota.</p><p class="muted">Fórmulas útiles: n = c / v; v = c / n; t = d / v; c = 300 000 km/s.</p><div class="fb hint" id="sim-av" hidden></div></div>';
  if(fase==='res'){const tp=[];sim.aps.forEach(a=>{if(a.k!=='self'&&N.det[a.id].st!=='ok'&&a.tipo&&tp.indexOf(a.tipo)<0&&XP.EXT.some(t=>t.id===a.tipo))tp.push(a.tipo)});
    h+='<div class="card stack"><p class="muted">Tu nota orientativa</p><p class="simnota">'+XP.pn(N.nota)+' <span class="muted">/ 10</span></p>'+
     '<p>Has sumado '+XP.pf(N.pts)+' de '+XP.pf(N.max)+' puntos corregibles aquí. La nota se calcula solo sobre esa parte y se lleva a 10. Los dibujos y la argumentación ('+XP.pf(sim.pself)+' puntos del examen real) los corriges tú con las soluciones de abajo.</p>'+
     '<p class="muted">'+(S.f-S.i>XP.SIMDUR?'Has usado '+XP.fmtT(S.f-S.i-XP.SIMDUR)+' de tiempo extra sobre los 45 minutos.':'Has terminado dentro de los 45 minutos.')+'</p>'+
     (tp.length?'<p><b>Para practicar:</b></p><p class="presets">'+tp.map(t=>'<button type="button" class="btn" data-pt="'+t+'">'+XP.EXT.find(x=>x.id===t).nom+'</button>').join('')+'</p>':'<p><b>Todo correcto en lo que se corrige aquí.</b></p>')+
     '<p class="presets"><button type="button" class="btn" id="sim-otro">Hacer otro simulacro</button><button type="button" class="btn" id="ex-atras">← Preparar el examen</button></p></div>'}
  h+='<div class="stack">'+sim.ej.map(e=>'<section class="card stack"><h2>Ejercicio '+e.n+': '+e.t+' <span class="muted">('+pt(e.pts)+')</span></h2>'+(e.intro?'<p>'+XP.esc(e.intro)+'</p>':'')+
    e.aps.map(a=>'<div class="simap" id="ap-'+a.id+'"><div><b>'+a.lab+'</b>'+sq(a.q)+(fase==='res'&&a.k==='self'?'':' <span class="muted">('+pt(a.pts)+')</span>')+'</div>'+(fase==='ex'?ctl(a)+'<p class="fb hint" id="w-'+a.id+'" hidden></p>':fase==='res'?res(a):'')+'</div>').join('')+'</section>').join('')+'</div>';
  if(fase==='ex')h+='<p class="presets"><button type="button" class="btn" id="sim-calc2">Ver mi nota con respuestas en blanco</button></p>';
  app.innerHTML=h;XP.simClock(S);
  if(fase==='ex'){
    const done=a=>a.k==='self'?!!(S.d&&S.d[a.id]):(v=>v!==undefined&&v!==null&&String(v).trim()!=='')(S.r[a.id]);
    const bad=a=>a.k==='num'&&done(a)&&XP.check(a.ex,String(S.r[a.id])).st==='fmt';
    let rev=0;const prog=()=>{const n=sim.aps.filter(a=>done(a)&&!bad(a)).length,t=sim.aps.length,p=$('#sim-pg');
      if(p){if(n===t){p.innerHTML=(rev?'Contestadas: '+n+' / '+t+' ':'Todo contestado. ')+'<button type="button" class="btn pri" id="sim-ver">Ver mi nota</button>'+(rev?'':' <button type="button" class="btn" id="sim-rev">Seguir revisando</button>');$('#sim-ver').onclick=()=>calc();const q=$('#sim-rev');if(q)q.onclick=()=>{rev=1;prog()}}else p.textContent='Contestadas: '+n+' / '+t}return n};
    prog();
    app.querySelectorAll('[data-a]').forEach(x=>{const a=sim.aps.find(z=>z.id===x.dataset.a),w=$('#w-'+a.id),g=$('#g-'+a.id);
      x.addEventListener('input',()=>{S.r[a.id]=x.value;XP.simSave(S)});
      x.addEventListener('change',()=>{S.r[a.id]=x.value;XP.simSave(S);const b=bad(a);w.hidden=!b;if(b)w.textContent='No se entiende la respuesta. Escribe un número con su unidad, por ejemplo 25 °C, o déjala en blanco.';
        if(g)g.textContent=done(a)&&!b?'✓ guardada':'';prog()})});
    app.querySelectorAll('[data-d]').forEach(x=>x.addEventListener('change',()=>{S.d=S.d||{};S.d[x.dataset.d]=x.checked;XP.simSave(S);prog()}));
    const calc=()=>{const mal=sim.aps.filter(a=>a.k==='num'&&S.r[a.id]&&String(S.r[a.id]).trim()&&XP.check(a.ex,String(S.r[a.id])).st==='fmt');
      if(mal.length){const av=$('#sim-av');av.hidden=false;av.textContent='No se entiende la respuesta de: '+mal.map(a=>a.lab+'(ejercicio '+sim.ej.find(e=>e.aps.indexOf(a)>=0).n+')').join(', ')+'. Escribe un número con su unidad, por ejemplo 25 °C, o déjala en blanco.';
        try{$('#ap-'+mal[0].id).scrollIntoView({block:'center'})}catch(e){}return}
      S.f=S.f||Date.now();S.k=Date.now();XP.simSave(S);XP.simVista(S);try{window.scrollTo(0,0)}catch(e){}};
    $('#sim-calc2').onclick=e=>{const b=e.currentTarget;if(b.dataset.s){calc();return}b.dataset.s='1';b.textContent='¿Seguro? Lo que está en blanco puntúa 0. Pulsa otra vez';setTimeout(()=>{delete b.dataset.s;b.textContent='Ver mi nota con respuestas en blanco'},4000)}}
  if(fase==='res'){
    $('#sim-otro').onclick=()=>{XP.simDel();XP.sim()};$('#ex-atras').onclick=XP.examen;
    app.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>XP.tipo(b.dataset.pt));
    app.querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>{const w=$('#pa-'+b.dataset.pa);if(!w.hidden){w.hidden=true;return}w.hidden=false;XP.pasosTo(w,sim.aps.find(a=>a.id===b.dataset.pa).ex)})}
};
function setModo(m){
  if(m==='clase'){MODO='clase';try{if(!TEST)localStorage.setItem(ID+'-modo','clase')}catch(e){}
    document.documentElement.classList.add('clase');
    if(ruta.ses&&ruta.ap!=='guion')abrir(ruta.ses);else home();return}
  if(m==='cuaderno')XP.cuaderno(ruta.ses||undefined);else XP.examen()}
$('#btn-home').textContent='⌂ '+APP.titulo;$('.top .sub').textContent=APP.sub;document.title=APP.titulo;
$('#modo-clase').onclick=()=>setModo('clase');$('#modo-cuaderno').onclick=()=>setModo('cuaderno');$('#modo-examen').onclick=()=>setModo('examen');$('#btn-home').onclick=home;
document.documentElement.classList.toggle('clase',MODO==='clase');XP.pinta();
/* ===== IDIOMA: ELIMINADO. La app es solo en español. UDH.T se conserva como identidad por compatibilidad con textos {es}. ===== */
(()=>{UDH.lang='es';UDH.T=o=>o==null?'':typeof o!=='object'?o:o.es;UDH.K=es=>es})();

/* ===== LIBRERÍA DE PANTALLAS UD (portada de Mt, canon v2). Solo añade: no cambia nada de UD2. =====
   El contenido la usa con: const {L1,hid,tb,idxB,col,mag,ES,PS,lista,tarjetas}=UDH.L;
   Colores con significado: APP.colores = {nombre:'#hex'} (UD3 FyQ: posicion azul, tiempo naranja, velocidad morado).
   Adaptado a FyQ: sin pot/potC/fac (propios de potencias); mag(nombre, html) = col() con nombre de magnitud. */
UDH.L=(()=>{
  const L1=h=>'<p class="xl">'+h+'</p>';
  const hid=(v,h)=>v?h:'<span style="visibility:hidden">'+h+'</span>';
  const tb=rows=>'<div class="scroll"><table class="t">'+rows.map(r=>'<tr>'+r.join('')+'</tr>').join('')+'</table></div>';
  const idxB=(L,cur,off)=>'<ul class="bloqs w">'+L.concat(off||[]).map((b,j)=>{const of=j>=L.length;
    return'<li class="'+(of?'off':cur<0?'':j===cur?'act':'off')+'"><span class="rn">'+b[0]+'</span><span>'+b[1]+(!of&&j===cur?'<ul>'+b[2].map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'</span></li>'}).join('')+'</ul>';
  const col=(n,h)=>'<b style="color:'+((APP.colores||{})[n]||'inherit')+'">'+h+'</b>';
  const mag=col;
  /* Pasos: ES(L,k,r,st) → {n visibles, ok hecho, act en curso}; «Siguiente» (r ≥ 1) destapa todo */
  const ES=(L,k,r,st)=>{const tot=L[k].pasos.length,n=r>=1?tot:(st?st.n[k]:0);return{n,ok:n>=tot,act:!!st&&r<1&&st.cur===k&&st.n[k]>0}};
  const PS=(it,e)=>it.pasos.slice(0,e.n).map((h,j)=>'<span class="ud-p'+(e.act&&j===e.n-1?' ud-new':'')+'">'+h+'</span>').join('');
  /* Lista de ejercicios con los pasos en la misma línea (pocos pasos cortos) */
  const lista=(L,r,st,pre)=>(pre?'<p class="preg">'+pre+'</p>':'')+L.map((it,k)=>{const e=ES(L,k,r,st);
    return'<p class="xl ud-it'+(e.act?' ud-hl':'')+'" data-ek="'+k+'">'+(L.length>1?'<b>'+'abcdefgh'[k]+')</b> ':'')+it.q+PS(it,e)+'</p>'}).join('');
  /* Tarjetas: una por apartado; cada paso en su línea con su número en un círculo; resultado junto al enunciado al terminar */
  const tarjetas=(L,r,st)=>'<div class="ud-cards">'+L.map((it,k)=>{const e=ES(L,k,r,st);
    return'<div class="ud-card'+(e.act?' ud-hl':'')+'" data-ek="'+k+'"><div class="ud-q"><b>'+'abcdefgh'[k]+')</b> '+it.q+(e.ok&&it.fin!=null?' = <b>'+it.fin+'</b>':'')+'</div>'+
      it.pasos.map((h,j)=>'<div class="ud-st'+(e.n>j?'':' ud-oc')+(e.act&&e.n===j+1?' ud-new':'')+'"><span class="ud-n">'+(j+1)+'</span><span class="ud-sx">'+h+'</span></div>').join('')+'</div>'}).join('')+'</div>';
  return{L1,hid,tb,idxB,col,mag,ES,PS,lista,tarjetas};
})();
/* ===== ANIMACIONES DE PANTALLA · UDH.A (diseño B2 UD3 FyQ §5). Solo añade: sin anim en las pantallas, no actúa.
   Uso en un bloque: const {A}=window.UDH;  pantalla: anim:(el,r,st)=>A.corre('id-pantalla',v,v=>tramo)  (v = estado: pasos dados o revelados).
   Reglas: el cuerpo trae dibujado el fotograma final del estado (mejora progresiva: sin animación se ve la figura fija correcta);
   cada pulsación hacia delante reproduce UN tramo (5-15 s) y para; nunca bucles; volver atrás o repintar no reproduce;
   prefers-reduced-motion o navegador sin requestAnimationFrame: salta al final. */
UDH.A=(()=>{
  const SVGNS='http://www.w3.org/2000/svg';
  const quieto=()=>{try{return typeof requestAnimationFrame!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(_){return false}};
  /* ¿Ha avanzado una pulsación el estado de esta pantalla? (repintar, volver atrás o entrar desde otra pantalla: no) */
  let mem={k:null,v:null};
  const avanza=(k,v)=>{const ok=mem.k===k&&typeof mem.v==='number'&&v===mem.v+1;mem={k,v};return ok};
  /* Número con formato español: d decimales como máximo, sin ceros finales, coma decimal y punto de millares desde 10 000 */
  const n=(x,d)=>{d=d==null?1:d;let s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');
    if(s==='-0')s='0';const neg=s.charAt(0)==='-';if(neg)s=s.slice(1);let p=s.split('.'),e=p[0];
    if(e.length>4)e=e.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(neg?'−':'')+e+(p[1]?','+p[1]:'')};
  /* Duración en h, min y s (segundos enteros a partir de 1 min). U = rótulos de las unidades, p. ej. {h:'h',min:'min',s:'s'} */
  const hms=(seg,U,d)=>{U=U||{};const h=U.h||'h',mi=U.min||'min',sg=U.s||'s';if(seg<60)return n(seg,d==null?1:d)+' '+sg;
    let t=Math.round(seg);const H=Math.floor(t/3600);t-=H*3600;const M=Math.floor(t/60),S=t-M*60;
    return[H?H+' '+h:'',M?M+' '+mi:'',S?S+' '+sg:''].filter(Boolean).join(' ')||'0 '+sg};
  /* Reloj de un tramo: o={dur (ms), de, a, cada(x,u), ease, fin}. Recorre x de «de» a «a» y para en «a». Devuelve parar(alFinal) */
  const reloj=o=>{const de=o.de||0,a=o.a==null?1:o.a,dur=Math.max(1,o.dur||1000);let id=0,vivo=true,t0=null;
    const fin=()=>{if(!vivo)return;vivo=false;try{o.cada(a,1)}catch(e){console.error(e)}if(o.fin)try{o.fin()}catch(e){console.error(e)}};
    const parar=alFinal=>{if(alFinal)fin();vivo=false;try{cancelAnimationFrame(id)}catch(_){}};
    if(quieto()){fin();return parar}
    try{o.cada(de,0)}catch(e){console.error(e);fin();return parar}
    const paso=ts=>{if(!vivo)return;if(t0===null)t0=ts;const u=Math.min(1,(ts-t0)/dur);if(u>=1){fin();return}
      try{o.cada(de+(a-de)*(o.ease?o.ease(u):u),u)}catch(e){console.error(e);vivo=false;return}id=requestAnimationFrame(paso)};
    id=requestAnimationFrame(paso);return parar};
  /* Varios tramos seguidos dentro de una misma pulsación (con pausa opcional entre ellos, ms). Devuelve parar(alFinal) */
  const tramos=(L,pausa)=>{let k=0,cur=null,tm=0,vivo=true;
    const sig=()=>{if(!vivo||k>=L.length)return;const o=L[k++];cur=reloj(Object.assign({},o,{fin:()=>{if(o.fin)o.fin();if(k<L.length){if(quieto())sig();else tm=setTimeout(sig,pausa||0)}}}))};
    sig();return alFinal=>{vivo=false;clearTimeout(tm);if(cur)cur(false);if(alFinal)L.slice(Math.max(0,k-1)).forEach(o=>{try{o.cada(o.a==null?1:o.a,1)}catch(_){}})}};
  /* Lo normal en una pantalla: si el estado avanzó, reproduce el tramo que devuelve f(v) (objeto de reloj o lista de tramos) */
  const corre=(k,v,f)=>{if(!avanza(k,v))return null;const o=f(v);if(!o)return null;return Array.isArray(o)?tramos(o,o.pausa):reloj(o)};
  /* Ejes SVG: o={x0,y0 (origen en px), w,h, xmax,ymax, xs,ys (marcas), xl,yl (rótulos), c (color), fs}. Devuelve {s, X(x), Y(y)} */
  const ejes=o=>{const c=o.c||'#475569',fs=o.fs||14,X=x=>o.x0+x/o.xmax*o.w,Y=y=>o.y0-y/o.ymax*o.h;
    let s='<line x1="'+o.x0+'" y1="'+o.y0+'" x2="'+(o.x0+o.w+12)+'" y2="'+o.y0+'" stroke="'+c+'" stroke-width="2"/><line x1="'+o.x0+'" y1="'+o.y0+'" x2="'+o.x0+'" y2="'+(o.y0-o.h-12)+'" stroke="'+c+'" stroke-width="2"/>';
    (o.xs||[]).forEach(x=>{s+='<line x1="'+X(x)+'" y1="'+o.y0+'" x2="'+X(x)+'" y2="'+(o.y0+5)+'" stroke="'+c+'"/><text x="'+X(x)+'" y="'+(o.y0+fs+6)+'" font-size="'+fs+'" text-anchor="middle" fill="'+c+'">'+n(x,2)+'</text>'});
    (o.ys||[]).forEach(y=>{s+='<line x1="'+(o.x0-5)+'" y1="'+Y(y)+'" x2="'+o.x0+'" y2="'+Y(y)+'" stroke="'+c+'"/><text x="'+(o.x0-8)+'" y="'+(Y(y)+fs/3)+'" font-size="'+fs+'" text-anchor="end" fill="'+c+'">'+n(y,2)+'</text>'});
    if(o.xl)s+='<text x="'+(o.x0+o.w+14)+'" y="'+(o.y0+fs+6)+'" font-size="'+fs+'" text-anchor="end" fill="'+c+'">'+o.xl+'</text>';
    if(o.yl)s+='<text x="'+(o.x0+6)+'" y="'+(o.y0-o.h-16)+'" font-size="'+fs+'" text-anchor="start" fill="'+c+'">'+o.yl+'</text>';
    return{s,X,Y}};
  /* Trazo de una curva en vivo: f(t) → [x, y] en px; devuelve el atributo d desde t0 hasta t con N segmentos */
  const trazo=(f,t0,t,N)=>{N=N||60;let d='';for(let k=0;k<=N;k++){const q=f(t0+(t-t0)*k/N);d+=(k?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}return d};
  /* Estela de posiciones: añade un círculo al grupo SVG g */
  const estela=(g,x,y,o)=>{o=o||{};const c=document.createElementNS(SVGNS,'circle');c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1));c.setAttribute('r',o.r||5);c.setAttribute('fill',o.c||'#111827');if(o.op!=null)c.setAttribute('opacity',o.op);g.appendChild(c);return c};
  /* Aguja de velocímetro: ángulo en grados alrededor de (cx, cy); rot() da la misma cadena para el SVG fijo */
  const rot=(ang,cx,cy)=>'rotate('+ang.toFixed(2)+' '+cx+' '+cy+')';
  const aguja=(el,ang,cx,cy)=>{if(el)el.setAttribute('transform',rot(ang,cx,cy))};
  const txt=(el,s)=>{if(el&&el.textContent!==s)el.textContent=s};
  const pon=(el,o)=>{if(el)for(const k in o)el.setAttribute(k,o[k])};
  return{quieto,avanza,n,hms,reloj,tramos,corre,ejes,trazo,estela,rot,aguja,txt,pon};
})();
UDH.arranca=function(){UDH.init.forEach(f=>f());const h0=(location.hash||'').slice(1).split('-');
if(h0[0]==='deberes')deberes(h0[1],h0[2]);
else if(h0[0]==='ep'){const e=(location.hash||'').slice(4),al=(APP.irEp||{})[e];let s,i=-1;
  for(s of SESIONES){i=s.pantallas.findIndex(p=>al?p.id===al:String(p.ep)===e);if(i>=0)break}
  if(i<0)home();else{MODO='clase';document.documentElement.classList.add('clase');XP.pinta();ENT={i};abrir(s.id)}}
else if(h0[0]==='cuaderno')XP.cuaderno(h0[1]);
else if(h0[0]==='examen'){if(h0[1]==='sim')XP.sim(h0[2]);else if(h0[1]&&XP.EXT.some(t=>t.id===h0[1]))XP.tipo(h0[1]);else XP.examen()}
else if(h0[0]&&SESIONES.some(s=>s.id===h0[0])){if(h0[1]==='cuaderno'&&MODO!=='clase')XP.cuaderno(h0[0]);else abrir(h0[0],h0[1])}
else home();};
Object.assign(UDH,{$,AP,C,CP,cuadHTML,Controls,DEBERES,PB,Pizarra,RNG,SESIONES,XP,numOk,numUd,palabras,pzK,pzPanel,shell,udOk});UDH.vars={get MODO(){return MODO},set MODO(x){MODO=x},get activo(){return activo},set activo(x){activo=x},get hookPaso(){return hookPaso},set hookPaso(x){hookPaso=x},get ruta(){return ruta},set ruta(x){ruta=x}};
function exBeep(){try{const ac=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);
  const T=ac.currentTime+t;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(.35,T+.02);g.gain.exponentialRampToValueAtTime(.0001,T+.25);o.start(T);o.stop(T+.3)})}catch(e){}}
/* Puente para rp_motor.js: solo las piezas que usa */
(()=>{const H={},T=(k,f)=>{try{H[k]=f()}catch(e){(H.miss=H.miss||[]).push(k)}};
  T('LS',()=>LS);T('TEST',()=>TEST);T('RG',()=>RG);T('exBeep',()=>exBeep);
  H.getReg=()=>REGISTRO&&!TEST;
  window.__FPP_H=H})();

})();
