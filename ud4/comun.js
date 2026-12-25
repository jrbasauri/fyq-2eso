/* Ayudantes comunes de los bloques b1-b4 (extraídos de cada archivo). Se carga tras motor.js y antes de b1.js.
   Producen exactamente el mismo HTML que las copias locales que sustituyen. Los bloques nuevos los usan con UDH.H. */
(function(){
'use strict';
const H=window.UDH.H={};
/* espacio duro entre número y unidad: evita «400» / «m» en dos líneas */
/* colores de acierto/error en línea */
H.rojo=h=>'<b style="color:#b91c1c">'+h+'</b>';
H.verde=h=>'<b style="color:var(--ok,#15803d)">'+h+'</b>';
/* true si x tiene más de dec decimales (para avisar de redondeos) */
H.aprox=(x,dec)=>Math.abs(x-Math.round(x*Math.pow(10,dec))/Math.pow(10,dec))>1e-9;
/* identidad: marca las constantes de unidad (kmU=U('km')) */
H.U=k=>k;
H.nb=h=>h.replace(/(\d) (?=(?:km\/h|m\/s|km|min|cm|h|s|m|g|kg)(?![\wáéíóúñ]))/g,'$1 ');
/* contenido oculto sin quitar su hueco */
H.oc=(v,h)=>'<div'+(v?'':' style="visibility:hidden"')+'>'+h+'</div>';
/* idea clave de 3 a 7 palabras: solo tras destapar la respuesta (v). Con izq, a su derecha y en la misma línea, para no gastar alto */
H.clave=(v,h,izq)=>{const c='<p class="box" style="margin:0;padding:.1rem .7rem;line-height:1.35;font-size:1.45rem'+(v?'':innerWidth>700?';visibility:hidden':';display:none')+'">'+h+'</p>';return izq?'<div style="display:flex;flex-wrap:wrap;gap:.3rem 1.8rem;align-items:center">'+izq+c+'</div>':c};
H.lin=(x1,y1,x2,y2,c,w,extra)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(extra||'')+'/>';
/* texto SVG: TX = color por defecto, def = tamaño por defecto */
H.txt=(TX,def)=>(x,y,t,o)=>{o=o||{};return'<text'+(o.k?' class="'+o.k+'"':'')+' x="'+x+'" y="'+y+'" font-size="'+(o.s||def)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||TX)+'"'+(o.b?' font-weight="700"':'')+(o.v===false?' visibility="hidden"':o.v===true?' visibility="visible"':'')+'>'+t+'</text>'};
/* figura a la izquierda y texto a la derecha; en móvil, una debajo de otra. al = alineación vertical; fb0 = base fija (si no, se puede pasar fb) */
H.dos=(al,fb0)=>(fig,txt,fb)=>'<div style="display:flex;gap:1.6rem;flex-wrap:wrap;align-items:'+al+'"><div style="flex:'+(fb0||fb||'0 1 auto')+';max-width:100%">'+fig+'</div><div style="flex:1 1 300px;min-width:260px">'+txt+'</div></div>';
/* figura con envoltorio .fgm (deslizable en móvil) */
H.svgF=(w,h,inner,lab,mh)=>'<div class="fgm"><svg class="ud-an" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+lab+'" preserveAspectRatio="xMinYMid meet" style="display:block;width:100%;max-width:'+Math.round(w*1.3)+'px;max-height:'+(mh||50)+'vh;height:auto">'+inner+'</svg></div>';
/* magnitudes con color: posición, tiempo, velocidad; ss = valor en negro (NG) */
H.mags=(mag,NG)=>({pos:h=>mag('posicion',H.nb(h)),tt:h=>mag('tiempo',H.nb(h)),vv:h=>mag('velocidad',H.nb(h)),ss:h=>'<b style="color:'+NG+'">'+H.nb(h)+'</b>'});
})();
/* Fórmulas enteras: ninguna se parte en dos líneas. Se envuelve cada «a = b · c» en un tramo sin saltos;
   si no cabe en su caja (móvil), se permite saltar solo delante de un «=». La fracción (.fr4) cuenta como un término. */
(function(){
const T='[^\\s=·+−]+(?:[ \\u00a0](?:N|kg|g|cm|m|s|m/s²|m/s|N/m|N/cm|km/h)(?![\\wáéíóúñ/²]))?';
const RE=new RegExp(T+'(?:[ \\u00a0]*[=·+−][ \\u00a0]*'+T+')+','g');
const enLinea=e=>e.closest('.fr4,.fq-f,svg,script,style,textarea,select')?null:e;
/* nada salta por encima de una caja propia, un dibujo o un control: ahí se corta el texto */
const CORTE='svg,script,style,textarea,select,button,a,input,label,[id],[onclick],.fq-f';
function bloqueDe(n){let e=n.parentElement;while(e&&e!==document.body&&/^(inline|inline-block|contents)$/.test(getComputedStyle(e).display))e=e.parentElement;return e}
function trozos(raiz){const G=new Map(),w=document.createTreeWalker(raiz,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  const mete=(b,x)=>{let g=G.get(b);if(!g)G.set(b,g=[]);g.push(x)};
  while(n=w.nextNode()){
    if(n.nodeType===1){const p=n.parentElement;if(!p||p.closest('.fr4,.fq-f,svg'))continue;
      if(!n.matches('.fr4,br')&&(n.matches(CORTE)||!/^(inline|contents)$/.test(getComputedStyle(n).display)))mete(bloqueDe(n),{t:'\n'});
      if(n.matches('.fr4'))mete(bloqueDe(n),{el:n,t:'Ƒ'});else if(n.tagName==='BR')mete(bloqueDe(n),{t:'\n'});continue}
    if(n.data&&n.parentElement&&enLinea(n.parentElement))mete(bloqueDe(n),{n:n,t:n.data})}
  return G}
/* punto del DOM antes (fin=false) o después (fin=true) del carácter i de la pieza, subiendo mientras toque el borde de su etiqueta */
function punto(x,i,fin,b){let c,o;if(x.el){c=x.el.parentNode;o=[...c.childNodes].indexOf(x.el)+(fin?1:0)}else{c=x.n;o=i+(fin?1:0)}
  while(c!==b&&c.parentNode&&o===(fin?(c.nodeType===3?c.data.length:c.childNodes.length):0)){const p=c.parentNode;o=[...p.childNodes].indexOf(c)+(fin?1:0);c=p}
  return[c,o]}
function envuelve(b,P,a,z){const loc=i=>{for(const x of P){if(i<x.t.length)return[x,i];i-=x.t.length}};
  const A=loc(a),Z=loc(z-1);if(!A||!Z)return null;
  const r=document.createRange();r.setStart(...punto(A[0],A[1],false,b));r.setEnd(...punto(Z[0],Z[1],true,b));
  const s=document.createElement('span');s.className='fq-f';s.style.whiteSpace='nowrap';s.appendChild(r.extractContents());r.insertNode(s);return s}
function junta(){
  let n_=0;
  /* número y unidad, juntos también cuando vienen sueltos en el texto */
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest('svg,script,style,textarea,select'))continue;
    const v=n.data.replace(/(\d) (?=(?:N\/m|N|kg|g|cm|m\/s²|m\/s|m|km\/h|min|s)(?![\wáéíóúñ²]))/g,'$1\u00a0');if(v!==n.data)n.data=v}
  for(const [b,P] of trozos(document.body)){if(!b||!b.getClientRects().length)continue;
    const t=P.map(x=>x.t).join(''),M=[...t.matchAll(RE)];
    /* de atrás hacia delante: partir un nodo no mueve las posiciones anteriores */
    for(const m of M.reverse()){const a=m.index,z=a+m[0].length,s=envuelve(b,P,a,z);if(!s)continue;n_++;
      /* la caja que manda: la propia puede encoger hasta su contenido (celdas y columnas automáticas) */
      const caja=b.closest('.ud-card,.box,.card,.ud-q,.gtxt,.pbody')||document.body;
      const r=s.getBoundingClientRect(),c=caja.getBoundingClientRect();
      if(r.width>c.width-8||r.right>c.right-8){
        const u=s.textContent;s.style.whiteSpace='normal';
        s.querySelectorAll('.fq-f').forEach(e=>e.style.whiteSpace='nowrap');
        const Q=[...trozosDe(s)],q=Q.map(x=>x.t).join(''),cortes=[0];for(let i=1;i<q.length;i++)if(q[i]==='=')cortes.push(i);cortes.push(q.length);
        for(let k=cortes.length-2;k>=0;k--){let f=cortes[k+1];while(/[ \u00a0]/.test(q[f-1]))f--;/* el espacio duro de delante del «=» pasa a normal para que ahí sí pueda saltar */
          if(k){let i=cortes[k]-1;for(const x of Q){if(i<x.t.length){if(x.n&&x.n.data[i]==='\u00a0'){x.n.replaceData(i,1,' ');x.t=x.n.data}break}i-=x.t.length}}
          const h=envuelve(s,Q,cortes[k],f);}
      }
    }
  }
  /* las fórmulas enteras ocupan algo más: que el motor vuelva a ajustar la página */
  if(n_)window.dispatchEvent(new Event('resize'))}
function trozosDe(s){const L=[],w=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.nodeType===1){if(n.matches('.fr4')&&!n.parentElement.closest('.fr4'))L.push({el:n,t:'Ƒ'});continue}
    if(!n.parentElement.closest('.fr4'))L.push({n:n,t:n.data})}
  return L}
let pend=false;const mo=new MutationObserver(()=>{if(pend)return;pend=true;queueMicrotask(()=>{pend=false;mo.disconnect();try{junta()}finally{mira()}})});
const mira=()=>mo.observe(document.body,{childList:true,subtree:true,characterData:true});
if(window.MutationObserver&&document.body){junta();mira()}
})();
