/* UD4 FyQ · express.js · «Repaso exprés». Rondas de 3 ejercicios mixtos + 1 reto, con reloj; un ejercicio por pantalla (rediseño 10/12 tarde); al acabar el tiempo sale la corrección paso a paso, de uno en uno.
   Se hace en el CUADERNO (como la guardia del 9/12): no se escribe nada en pantalla. Reutiliza los tipos de banco.js (UDH.XP.EXT: gen → q() y pasos()), números nuevos cada vez.
   Se abre desde «Preparar el examen» (se envuelve XP.examen). No toca motor.js. Tiempos por tipo = estimación [VERIFICAR con clase real]. */
(function(){
'use strict';
if(!window.UDH||!UDH.XP||!UDH.XP.EXT)return;
const XP=UDH.XP;
/* tipo: [nivel 1-3, segundos para resolver, segundos para corregir] */
const TM={
 tipos:[1,60,25],defor:[1,60,25],hooke_p:[1,60,25],hooke_t:[1,60,25],res_s:[1,60,25],res:[1,60,25],din_F:[1,60,25],peso_P:[1,60,25],roz:[1,60,25],roz_v:[1,60,25],pal_t:[1,60,25],teoria:[1,60,25],
 hooke_k:[2,110,35],hooke_x:[2,110,35],hooke_F:[2,110,35],hooke_g:[2,110,35],din_a:[2,110,35],din_m:[2,110,35],din_p:[2,110,35],peso_m:[2,110,35],equil:[2,110,35],polea:[2,110,35],pal_F:[2,110,35],pal_d:[2,110,35],
 hooke_L:[3,150,45],din_2f:[3,150,45],roz_a:[3,150,45],pal_2:[3,150,45],pal_b:[3,150,45]};
/* composición de cada ronda (nivel de cada ejercicio y del reto): sube la dificultad de una ronda a la siguiente */
const RONDAS=[[1,1,1,2],[1,2,1,3],[1,2,2,3],[2,2,3,3],[2,3,3,3]];
const RETO_S=60,RETO_C=25;
const rnd=()=>Math.random();
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const seed=()=>(rnd()*1e9)|0;
const rng=UDH.RNG||function(s){let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
const tipo=id=>XP.EXT.find(t=>t.id===id);
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

/* Construye una ronda: 3 ejercicios + reto, sin repetir tipo dentro de la ronda y evitando los ya usados en la sesión mientras queden */
/* Núcleo (las dos primeras rondas, sin reto): resultante, ley de Hooke, segunda ley, peso, rozamiento y palanca. Con 15 min solo se hace esto. */
const NUCLEO=[['res_s','hooke_p','din_F'],['peso_P','roz','pal_F']];
function armaRonda(k,usados){
  if(k<NUCLEO.length){const ids=NUCLEO[k].filter(id=>tipo(id)),otros=shuf(Object.keys(TM).filter(id=>TM[id][0]<3&&tipo(id)&&usados.indexOf(id)<0&&NUCLEO[0].indexOf(id)<0&&NUCLEO[1].indexOf(id)<0));while(ids.length<3&&otros.length)ids.push(otros.shift());ids.forEach(id=>usados.push(id));return ids}
  const cfg=RONDAS[Math.min(k,RONDAS.length-1)],sel=[],en=new Set();
  const cand=niv=>{const L=Object.keys(TM).filter(id=>TM[id][0]===niv&&tipo(id)&&!en.has(id));const nuevos=L.filter(id=>usados.indexOf(id)<0);return shuf(nuevos.length?nuevos:L)};
  cfg.forEach(niv=>{let c=cand(niv);if(!c.length)c=cand(niv===1?2:niv-1);if(!c.length)c=cand(3);const id=c[0];if(!id)return;en.add(id);usados.push(id);sel.push(id)});
  return sel;
}
const durRonda=ids=>Math.max(120,ids.slice(0,3).reduce((a,id)=>a+TM[id][1],0))+ids.slice(0,3).reduce((a,id)=>a+TM[id][2],0)+(ids[3]?RETO_C:0);
/* Plan de la sesión según los minutos elegidos: rondas hasta llenar el tiempo (se admite pasarse 1 min); si la última no cabe con reto, se prueba sin él */
function armaPlan(min){const us=[],plan=[];let t=0;const B=min*60+90;
  for(let k=0;k<12;k++){let ids=armaRonda(k,us),d=durRonda(ids);
    if(plan.length&&t+d>B&&ids.length>3){ids=ids.slice(0,3);d=durRonda(ids)}
    if(plan.length&&t+d>B&&ids.length>2){ids=ids.slice(0,2);d=durRonda(ids)}
    if(plan.length&&t+d>B)break;plan.push(ids);t+=d}
  return{plan:plan,seg:t}}
function genera(id){const t=tipo(id);return{id:id,nom:t.nom,ex:XP.gen1?XP.gen1(t):t.gen(rng(seed()))}}

/* Enunciado en papel: el cuaderno no tiene botones, así que las opciones se escriben en el enunciado */
const LET='ABCDEFGH';
function enunciado(it,cor){const ex=it.ex;let h=ex.q();if(cor&&ex.kind!=='multi')return h;
  if(ex.kind==='opc'&&ex.opts)h+='<ol class="xp-ops" type="A">'+ex.opts.map(o=>'<li>'+o+'</li>').join('')+'</ol>';
  else if(ex.kind==='multi'&&ex.rows)h+='<ol class="xp-ops'+(ex.rows.some(w=>w.svg)?' xp-gf':'')+'" type="a">'+ex.rows.map(w=>'<li>'+(w.svg?w.svg+'<span class="xp-m">'+(w.ops||[]).join(' / ')+'</span>':w.txt.replace(/^[a-d]\) /,'')+(cor?'':'<span class="xp-m"> — '+(w.ops||[]).join(' / ')+'</span>'))+'</li>').join('')+'</ol>';
  return h}
const solucion=it=>{const P=it.ex.pasos();let r=-1;P.forEach((p,i)=>{if(/^Resultado/.test(p.que||''))r=i});if(P.length<2)r=-1;
  const C=r<0?P:P.slice(0,r),D=r<0?[]:P.slice(r+1);
  return '<ol class="xp-steps">'+C.map((p,i)=>'<li><span class="n">'+(r<0?'•':i+1)+'</span><span>'+p.L+'</span></li>').join('')+'</ol>'+(r<0?'':'<div class="xp-res"><small>RESULTADO</small>'+P[r].L+'</div>')+(D.length?'<div class="xp-ext">'+D.map(p=>'<div>'+p.que+'</div>').join('')+'</div>':'')};
const tSol=it=>TM[it.id][1],tCor=it=>TM[it.id][2];

const CSS=
'.xp-ov{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:var(--bg);color:var(--fg);font-family:var(--font);line-height:1.3;font-size:clamp(15px,min(1.5vw,2.6vh),30px)}'+
'.xp-body{flex:1;min-height:0;overflow:auto;padding:.7em 1.2em;display:flex;flex-direction:column;gap:.7em}'+
'.xp-body h1{margin:0;font-size:1.5em}.xp-body p{margin:0}.xp-m{color:var(--muted)}'+
'.xp-fase{display:inline-block;padding:.1em .7em;border-radius:1em;background:var(--band);color:var(--band-fg);font-size:.8em;margin-right:.5em}'+
'.xp-fase.c{background:#15803d}'+
'.xp-body.fix{padding:0;overflow:hidden;gap:0}'+
'.xp-top{flex:none;display:flex;align-items:center;gap:.5em;padding:.5em 1.2em;border-bottom:1px solid var(--rule);flex-wrap:wrap}'+
'.xp-tt{font-size:1em}'+
'.xp-tabs{margin-left:auto;display:flex;gap:.4em}'+
'.xp-tab{min-width:48px;min-height:max(48px,2.2em);padding:0 .5em;border-radius:1.5em;border:2px solid var(--band);background:var(--bg);color:var(--band);font:inherit;font-weight:700;cursor:pointer}'+
'.xp-tab.on{background:var(--band);color:var(--band-fg)}.xp-tab.ok{border-color:#15803d;color:#15803d}.xp-tab.reto{border-style:dashed}'+
'.xp-tab.mok{border-color:#15803d;color:#15803d}.xp-tab.mok::after{content:" ✓"}.xp-tab.mko{border-color:#b91c1c;color:#b91c1c}.xp-tab.mko::after{content:" ✗"}'+
'.xp-tab.on.mok{background:#15803d;color:#fff}.xp-tab.on.mko{background:#b91c1c;color:#fff}'+
'.xp-main{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;padding:.6em 2em}'+
'.xp-ex{margin:auto 0;display:flex;flex-direction:column;gap:.7em;max-width:46em;width:100%}.xp-ex:has(.xp-q>svg):not(.cor){max-width:none}'+
'.xp-ex.cor{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);grid-template-areas:"q s" "m s";gap:.8em 2em;max-width:none;align-items:start}'+
'.xp-qa{grid-area:q;display:flex;flex-direction:column;gap:.5em;min-width:0}.xp-sa{grid-area:s;min-width:0}.xp-ma{grid-area:m;display:flex;flex-direction:column;gap:.5em}'+
'.xp-h{font-weight:700;color:var(--muted);font-size:.95em}'+
'.xp-q{font-size:1.35em;line-height:1.35;min-width:0}.xp-ex.cor .xp-q{font-size:1.1em}'+
'.xp-ov .xp-q p.exq,.xp-ov .xp-q p{font-size:1em;line-height:inherit;margin:0 0 .4em}.xp-ov .xp-q svg,.xp-q img{display:block;width:min(100%,26em,37vh)!important;max-width:none!important;height:auto!important;margin:.4em 0}.xp-ov .xp-ex.cor .xp-q svg{width:min(100%,20em,30vh)!important}.xp-ext svg{width:min(100%,20em,26vh)!important;max-width:none!important;height:auto!important}.xp-q table{max-width:100%}.xp-q p{overflow-wrap:anywhere}'+
'.xp-ov .xp-q .xp-gf svg{width:min(100%,13em,23vh)!important;margin:.2em 0!important}.xp-gf li{margin:.4em 0}.xp-gf .xp-m{display:block}@media (min-width:900px){.xp-gf{display:grid;grid-template-columns:1fr 1fr;column-gap:2.5em}}'+
'.xp-ops{margin:.3em 0 0;padding-left:1.6em}.xp-ops li{margin:.2em 0}'+
'.xp-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.35em;font-size:1.2em}'+
'.xp-steps li{display:grid;grid-template-columns:1.5em minmax(0,1fr);gap:.3em;align-items:baseline;overflow-wrap:anywhere}.xp-steps .n{color:var(--muted);font-weight:700}'+
'.xp-res{margin-top:.5em;padding:.4em .8em;border:3px solid #15803d;background:#ecfdf3;color:#14532d;border-radius:.5em;font-size:1.3em;font-weight:700;overflow-wrap:anywhere}.xp-res small{display:block;font-size:.55em;letter-spacing:.05em;color:#15803d}'+
'.xp-ext{margin-top:.6em;font-size:1em;color:var(--muted)}.xp-marks{display:flex;gap:.6em;flex-wrap:wrap}'+
'.xp-mk{min-height:56px;padding:.3em 1.4em;font:inherit;font-size:1.15em;border-radius:.6em;border:3px solid;background:var(--bg);cursor:pointer}'+
'.xp-mk.y{border-color:#15803d;color:#15803d}.xp-mk.n{border-color:#b91c1c;color:#b91c1c}.xp-mk.y.on{background:#15803d;color:#fff}.xp-mk.n.on{background:#b91c1c;color:#fff}'+
'.xp-nav{flex:none;display:flex;align-items:center;gap:.6em;padding:.4em 1.2em .6em}.xp-cnt{flex:1;text-align:center;color:var(--muted);font-weight:700}'+
'.xp-nav .xp-b{border-color:var(--band);color:var(--band);background:var(--bg)}.xp-nav .xp-b.pri{background:var(--band);color:var(--band-fg)}.xp-nav .xp-b:disabled{opacity:.35;cursor:default}'+
'.xp-prog{position:relative}.xp-tk{position:absolute;top:0;bottom:0;width:3px;margin-left:-1px;background:rgba(0,0,0,.55)}'+
'.xp-aviso{background:var(--surface);border-left:.35em solid #15803d;padding:.4em .8em;border-radius:.3em}'+
'.xp-bar{flex:none;display:flex;align-items:center;gap:.6em;padding:.45em 1em;padding-bottom:max(.45em,env(safe-area-inset-bottom));background:var(--band);color:var(--band-fg)}'+
'.xp-clk{font-size:1.9em;font-weight:700;font-variant-numeric:tabular-nums;min-width:3.1em}.xp-clk.rojo{color:#fecaca}'+
'.xp-sp{flex:1}'+
'.xp-b{min-height:48px;min-width:48px;padding:.3em 1.1em;font-size:1.05em;border-radius:.5em;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer}'+
'.xp-b.pri{background:var(--band-fg);color:var(--band);font-weight:700}'+
'.xp-prog{flex:none;height:.5em;background:var(--rule)}.xp-prog>i{display:block;height:100%;background:#22c55e;width:0}'+
'.xp-ini{display:flex;gap:.6em;flex-wrap:wrap;align-items:center}'+
'.xp-ini .xp-b{border-color:var(--band);color:var(--band)}.xp-ini .xp-b.on{background:var(--band);color:var(--band-fg)}'+
'@media (min-width:900px){.xp-ex:not(.cor) .xp-q:has(>svg){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);column-gap:2em;align-items:start}.xp-ex:not(.cor) .xp-q:has(>svg)>*{grid-column:1}.xp-ex:not(.cor) .xp-q:has(>svg)>svg{grid-column:2;grid-row:1/span 8;width:min(100%,36em,60vh)!important;margin:0}}'+
'@media (max-width:900px){.xp-ex.cor{grid-template-columns:minmax(0,1fr);grid-template-areas:"q" "s" "m"}.xp-ma{position:sticky;bottom:0;background:var(--bg);padding:.4em 0}}'+
'@media (max-width:700px){.xp-main{padding:.8em}.xp-q{font-size:1.2em}.xp-steps{font-size:1.1em}.xp-top{padding:.4em .6em}.xp-nav{padding:.3em .6em .5em}.xp-nav .xp-b{padding:.3em .6em}.xp-ov{font-size:16px}.xp-body{padding:.6em .8em}.xp-bar{gap:.4em;padding:.4em .6em}.xp-clk{font-size:1.5em;min-width:2.8em}.xp-b{padding:.3em .7em}.xp-b .xp-t{display:none}}';

function abre(){
  const st=document.createElement('style');st.textContent=CSS;
  const ov=document.createElement('div');ov.className='xp-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Repaso exprés');
  ov.innerHTML='<div class="xp-body" id="xp-body"></div><div class="xp-prog"><i id="xp-pr"></i></div><div class="xp-bar"><span class="xp-clk" id="xp-clk" aria-live="off">--:--</span><span class="xp-sp"></span>'+
   '<button type="button" class="xp-b" id="xp-pausa" aria-label="Pausa">⏸<span class="xp-t"> Pausa</span></button>'+
   '<button type="button" class="xp-b pri" id="xp-sig" aria-label="Siguiente">⏭<span class="xp-t"> Siguiente</span></button>'+
   '<button type="button" class="xp-b" id="xp-salir" aria-label="Salir">✕<span class="xp-t"> Salir</span></button></div>';
  document.head.appendChild(st);document.body.appendChild(ov);
  const $=s=>ov.querySelector(s),prog=$('.xp-prog'),body=$('#xp-body'),clk=$('#xp-clk'),pr=$('#xp-pr'),bPausa=$('#xp-pausa'),bSig=$('#xp-sig');
  let tick=null,fin=0,total=0,rest=0,pausado=false,onFin=null,wl=null,enEj=false;
  const para=()=>{if(tick){clearInterval(tick);tick=null}};
  const cierra=()=>{para();try{wl&&wl.release&&wl.release()}catch(e){}ov.remove();st.remove();document.removeEventListener('keydown',tecla)};
  function crono(seg,cb,tk){para();prog.querySelectorAll('.xp-tk').forEach(e=>e.remove());(tk||[]).forEach(p=>{const e=document.createElement('b');e.className='xp-tk';e.style.left=p+'%';prog.appendChild(e)});total=seg;fin=Date.now()+seg*1000;pausado=false;onFin=cb;bPausa.firstChild.textContent='⏸';
    const f=()=>{if(!document.body.contains(ov))return para();if(pausado)return;const r=(fin-Date.now())/1000;rest=r;clk.textContent=fmt(r);clk.classList.toggle('rojo',r<=15);pr.style.width=Math.min(100,(1-r/total)*100)+'%';if(r<=0){para();cb&&cb()}};
    f();tick=setInterval(f,250)}
  function pausa(){if(!tick)return;if(!pausado){pausado=true;rest=Math.max(0,(fin-Date.now())/1000);bPausa.firstChild.textContent='▶'}else{pausado=false;fin=Date.now()+rest*1000;bPausa.firstChild.textContent='⏸'}}
  function sig(){if(onFin){const c=onFin;para();c()}}
  function tecla(e){if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key===' '){e.preventDefault();pausa()}else if(e.key==='ArrowRight'){mueve(1)}else if(e.key==='ArrowLeft'){mueve(-1)}else if(e.key==='n'||e.key==='N'){sig()}else if(e.key==='Escape'){cierra()}}
  bPausa.onclick=pausa;bSig.onclick=sig;$('#xp-salir').onclick=cierra;document.addEventListener('keydown',tecla);
  try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(x=>{wl=x}).catch(()=>{})}catch(e){}

  let min=30,nR=0,plan=[],pl=null,k=0,hist=[],cur=0,fase='w',its=[],marks=[],seen=[],tot={ok:0,ko:0};
  function inicio(){
    para();onFin=null;enEj=false;body.classList.remove('fix');prog.querySelectorAll('.xp-tk').forEach(e=>e.remove());clk.textContent='';clk.classList.remove('rojo');pr.style.width='0';bSig.hidden=true;bPausa.hidden=true;
    body.innerHTML='<h1>Repaso exprés · UD4</h1><p>Rondas de <b>3 ejercicios y un reto</b>, de todo lo visto en la unidad. Se hacen en el <b>cuaderno</b>, con una línea por paso (datos, fórmula, sustituir, resolver, unidad). Verás <b>un ejercicio cada vez</b>: cambia con las fichas de arriba o con ◀ ▶. El reloj es de toda la ronda y las rayitas de la barra marcan el ritmo sugerido. Cuando acaba el tiempo sale la corrección: <b>corrige con otro color</b>.</p>'+
     '<p class="xp-m">Cada ronda dura entre 6 y 9 minutos (4-6 de trabajo y 2 de corrección). Empiezas por lo esencial y la dificultad va subiendo. Si terminas antes, haz el reto.</p>'+
     '<p><b>¿Cuánto tiempo quieres practicar?</b></p><div class="xp-ini" id="xp-n">'+[[15,'15 min · lo esencial'],[30,'30 min'],[45,'45 min'],[60,'1 hora']].map(x=>'<button type="button" class="xp-b'+(x[0]===min?' on':'')+'" data-n="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><p class="xp-m" id="xp-info"></p>'+
     '<div class="xp-ini"><button type="button" class="xp-b pri" id="xp-go" style="background:var(--band);color:var(--band-fg);font-size:1.3em;padding:.4em 1.6em">▶ Empezar</button></div>';
    const info=()=>{const p=pl=armaPlan(min);$('#xp-info').textContent=(min===15?'Solo lo esencial: '+[['res_s','resultante'],['hooke_p','ley de Hooke'],['din_F','F = m × a'],['peso_P','peso'],['roz','rozamiento'],['pal_F','palanca']].filter(x=>tipo(x[0])).map(x=>x[1]).join(', ')+'. ':'')+'Unas '+p.plan.length+' rondas, en torno a '+Math.round(p.seg/60)+' minutos.'};info();
    body.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{min=+b.dataset.n;body.querySelectorAll('[data-n]').forEach(x=>x.classList.toggle('on',x===b));info()});
    $('#xp-go').onclick=()=>{plan=(pl||armaPlan(min)).plan;nR=plan.length;k=0;hist=[];tot={ok:0,ko:0};ronda()}}
  const setSig=t=>{bSig.innerHTML='⏭<span class="xp-t"> '+t+'</span>';bSig.setAttribute('aria-label',t)};
  const ritmo=(arr,seg)=>{let c=0;return arr.slice(0,-1).map(x=>{c+=x;return Math.min(99,c/seg*100)})};
  function mueve(d){if(!enEj)return;const n=cur+d;if(n<0||n>=its.length)return;cur=n;pantalla()}
  function pantalla(){
    enEj=true;body.classList.add('fix');seen[cur]=true;
    const it=its[cur],reto=cur===3,last=cur===its.length-1,c=fase==='c',m=marks[cur];
    const tit=(reto?'Reto · ':'Ejercicio '+(k+1)+'.'+(cur+1)+' · ')+it.nom;
    const tabs=its.map((x,i)=>'<button type="button" class="xp-tab'+(i===cur?' on':'')+(i===3?' reto':'')+(!c&&seen[i]&&i!==cur?' ok':'')+(c&&marks[i]===true?' mok':c&&marks[i]===false?' mko':'')+'" data-i="'+i+'" aria-label="'+(i===3?'Reto':'Ejercicio '+(i+1))+'"'+(i===cur?' aria-current="step"':'')+'>'+(i===3?'★':i+1)+'</button>').join('');
    let h='<div class="xp-top"><span class="xp-fase'+(c?' c':'')+'">'+(c?'Corrección':'Ronda '+(k+1)+' de '+nR)+'</span><b class="xp-tt">'+(c?'Ronda '+(k+1)+' de '+nR+' · otro color':'A resolver en el cuaderno')+'</b><span class="xp-tabs">'+tabs+'</span></div><div class="xp-main"><div class="xp-ex'+(c?' cor':'')+'">';
    if(!c)h+='<div class="xp-h">'+tit+'</div><div class="xp-q">'+enunciado(it,false)+'</div>';
    else h+='<div class="xp-qa"><div class="xp-h">'+tit+'</div><div class="xp-q">'+enunciado(it,true)+'</div></div><div class="xp-sa">'+solucion(it)+'</div>'+
      '<div class="xp-ma"><div class="xp-marks"><button type="button" class="xp-mk y'+(m===true?' on':'')+'" data-m="1">✓ Bien</button><button type="button" class="xp-mk n'+(m===false?' on':'')+'" data-m="0">✗ Corrijo</button></div>'+(k===0&&cur===0?'<p class="xp-m">Con otro color: ✓ si está bien; si está mal, ✗ y escribe al lado el paso o el resultado correcto.</p>':'')+'</div>';
    const nx=last?(c?(k+1>=nR?'Terminar':'Siguiente ronda'):'Siguiente'):'Siguiente';
    h+='</div></div><div class="xp-nav"><button type="button" class="xp-b" id="xp-pv"'+(cur?'':' disabled')+'>◀ Anterior</button><span class="xp-cnt">'+(reto?'Reto':'Ejercicio '+(cur+1)+' de 3'+(its[3]?' + reto':''))+'</span><button type="button" class="xp-b pri" id="xp-nx"'+(last&&!c?' disabled':'')+'>'+nx+' ▶</button></div>';
    body.innerHTML=h;
    body.querySelectorAll('.xp-tab').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;pantalla()});
    body.querySelectorAll('.xp-mk').forEach(b=>b.onclick=()=>{marks[cur]=b.dataset.m==='1';if(cur<its.length-1)cur++;pantalla()});
    $('#xp-pv').onclick=()=>mueve(-1);$('#xp-nx').onclick=()=>{if(last){if(c)sig()}else mueve(1)};
    const mn=body.querySelector('.xp-main');if(mn)mn.scrollTop=0}
  function ronda(){
    bSig.hidden=false;bPausa.hidden=false;
    const ids=plan[k],gs=ids.map(genera),ej=gs.slice(0,3),rt=gs[3]||null;
    hist.push({ej:ej,rt:rt});its=ej.concat(rt?[rt]:[]);marks=its.map(()=>null);seen=[];cur=0;fase='w';
    const seg=Math.max(120,ej.reduce((a,x)=>a+tSol(x),0));
    setSig('Ir a corrección');pantalla();crono(seg,()=>corrige(ej,rt),ritmo(ej.map(tSol),seg))}
  function corrige(ej,rt){
    const arr=ej.map(tCor).concat(rt?[RETO_C]:[]),seg=arr.reduce((a,x)=>a+x,0);
    fase='c';cur=0;seen=[];setSig(k+1>=nR?'Terminar':'Siguiente ronda');pantalla();
    crono(seg,()=>{marks.forEach(m=>{if(m===true)tot.ok++;else if(m===false)tot.ko++});k++;if(k>=nR)final();else ronda()},ritmo(arr,seg))}
  function final(){
    para();onFin=null;enEj=false;body.classList.remove('fix');prog.querySelectorAll('.xp-tk').forEach(e=>e.remove());bSig.hidden=true;bPausa.hidden=true;clk.textContent='';pr.style.width='100%';
    const n=tot.ok+tot.ko;
    body.innerHTML='<h1>Fin del repaso</h1>'+(n?'<p>Has marcado <b>'+tot.ok+' ✓</b> y <b>'+tot.ko+' ✗</b>. Apunta la cifra en el cuaderno.</p>':'<p><b>Cuenta tus ✓</b> y apunta la cifra en el cuaderno.</p>')+'<p>Ahora elige un ejercicio marcado con ✗ y <b>rehazlo sin mirar la solución</b>. Si no tienes ninguno, haz un reto.</p>'+
     '<div class="xp-ini"><button type="button" class="xp-b pri" id="xp-otra" style="background:var(--band);color:var(--band-fg)">Otra tanda</button><button type="button" class="xp-b" id="xp-fuera" style="border-color:var(--band);color:var(--band)">Salir</button></div>';
    $('#xp-otra').onclick=inicio;$('#xp-fuera').onclick=cierra}
  inicio();
  return{ov,cierra};
}
XP.express=abre;

/* Entrada: tarjeta en «Preparar el examen», antes de «Practica por tipo» */
const o=XP.examen;
XP.examen=function(){const r=o.apply(this,arguments);
  try{const app=document.getElementById('app');if(app&&!app.querySelector('#xp-entra')){
    const h=[...app.querySelectorAll('h2')].find(x=>/Practica por tipo/.test(x.textContent));
    const d=document.createElement('div');d.className='card stack';d.id='xp-entra';
    d.innerHTML='<h2>Repaso exprés</h2><p>Rondas de 3 ejercicios mezclados y un reto, con reloj y corrección paso a paso. Se hace en el cuaderno. Tú eliges la duración: 15, 30, 45 o 60 min.</p><p class="presets"><button type="button" class="btn pri" id="xp-abre">Empezar repaso exprés</button></p>';
    if(h)h.parentNode.insertBefore(d,h);else app.appendChild(d);
    d.querySelector('#xp-abre').onclick=abre}}catch(e){try{console.error('express',e)}catch(_){}}
  return r};
})();
