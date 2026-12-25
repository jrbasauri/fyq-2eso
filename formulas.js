/* formulas.js · Fórmulas enteras: ninguna se parte en dos líneas. Archivo común, idéntico en FyQ y Matemáticas.
   Envuelve cada «a = b · c» en un tramo sin saltos; si no cabe en su caja, salta solo delante de «=» o «→»;
   si aun así no cabe, delante de «+» o «−» fuera de paréntesis. La fracción apilada cuenta como un término. */
(function(){
/* fracción apilada: .fr4 en FyQ, .fr en Matemáticas */
const FR='.fr4,.fr';
const T='[−+]?[^\\s=·+−≠≈→]+(?:[ \\u00a0](?:N|kg|g|cm|m|min|s|m/s²|m/s|N/m|N/cm|km/h)(?![\\wáéíóúñ/²]))?';
const RE=new RegExp(T+'(?:(?:[ \\u00a0]*[=·+−≠≈→][ \\u00a0]*|[ \\u00a0]:[ \\u00a0])'+T+')+','g');
const enLinea=e=>e.closest(FR+',.fq-f,svg,script,style,textarea,select')?null:e;
/* nada salta por encima de una caja propia, un dibujo o un control: ahí se corta el texto */
const CORTE='svg,script,style,textarea,select,button,a,input,label,[id],[onclick],.fq-f';
function bloqueDe(n){let e=n.parentElement;while(e&&e!==document.body&&!e.matches(CORTE)&&/^(inline|contents)$/.test(getComputedStyle(e).display))e=e.parentElement;return e}
function trozos(raiz){const G=new Map(),w=document.createTreeWalker(raiz,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  const mete=(b,x)=>{let g=G.get(b);if(!g)G.set(b,g=[]);g.push(x)};
  while(n=w.nextNode()){
    if(n.nodeType===1){const p=n.parentElement;if(!p||p.closest(FR+',.fq-f,svg'))continue;
      if(!n.matches(FR+',br')&&(n.matches(CORTE)||!/^(inline|contents)$/.test(getComputedStyle(n).display)))mete(bloqueDe(n),{t:'\n'});
      if(n.matches(FR))mete(bloqueDe(n),{el:n,t:'Ƒ'});else if(n.tagName==='BR')mete(bloqueDe(n),{t:'\n'});continue}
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
  const nuevas=[];
  /* número y unidad, juntos también cuando vienen sueltos en el texto */
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest('svg,script,style,textarea,select'))continue;
    const v=n.data.replace(/(\d) (?=(?:N\/m|N|kg|g|cm|m\/s²|m\/s|m|km\/h|min|s)(?![\wáéíóúñ²]))/g,'$1\u00a0');if(v!==n.data)n.data=v}
  for(const [b,P] of trozos(document.body)){if(!b||!b.getClientRects().length)continue;
    const t=P.map(x=>x.t).join(''),M=[...t.matchAll(RE)];
    /* de atrás hacia delante: partir un nodo no mueve las posiciones anteriores */
    for(const m of M.reverse()){let a=m.index;const z=a+m[0].length;
      /* la letra del apartado («c) ») no forma parte de la fórmula */
      const et=/^[a-z]\)[ \u00a0]+/.exec(m[0]);if(et)a+=et[0].length;
      if(!/[=·+−≠≈→:]/.test(t.slice(a,z)))continue;
      const s=envuelve(b,P,a,z);if(!s)continue;
      /* la caja que manda: la propia puede encoger hasta su contenido (celdas y columnas automáticas) */
      nuevas.push([s,b.closest('.ud-card,.box,.card,.ud-q,.gtxt,.pbody')||document.body])}
  }
  if(!nuevas.length)return;
  nuevas.forEach(x=>ajustaAncho(...x));
  /* las fórmulas enteras ocupan algo más: que el motor vuelva a ajustar la página, y se repasa con la letra ya ajustada */
  window.dispatchEvent(new Event('resize'));
  nuevas.forEach(x=>ajustaAncho(...x))}
function ajustaAncho(s,caja){
  if(s.style.whiteSpace!=='nowrap'||cabe(s,caja))return;
  /* primero solo delante de «=» o «→»; el tramo que siga sin caber, delante de «+» o «−» */
  for(const h of parte(s,'=→≠≈'))if(!cabe(h,caja))for(const k of parte(h,'+−'))if(!cabe(k,caja))k.style.whiteSpace='normal'}
function cabe(s,caja){const r=s.getBoundingClientRect(),c=caja.getBoundingClientRect();if(!r.width||!c.width)return true;return r.width<=c.width-8&&r.right<=Math.min(c.right,innerWidth)-8}
/* parte el tramo s en tramos sin saltos, con salto posible delante de los signos de ops que no estén entre paréntesis */
function parte(s,ops){const Q=trozosDe(s),q=Q.map(x=>x.t).join(''),cortes=[0],H=[];let d=0;
  for(let i=0;i<q.length;i++){if(q[i]==='(')d++;else if(q[i]===')')d--;else if(i>1&&d<=0&&ops.includes(q[i])&&!/[=·+−:(→≠≈][ \u00a0]*$/.test(q.slice(0,i)))cortes.push(i)}
  if(cortes.length<2)return[s];cortes.push(q.length);s.style.whiteSpace='normal';
  for(let k=cortes.length-2;k>=0;k--){let f=cortes[k+1];while(/[ \u00a0]/.test(q[f-1]))f--;
    if(k){let i=cortes[k]-1;for(const x of Q){if(i<x.t.length){if(x.n&&x.n.data[i]==='\u00a0'){x.n.replaceData(i,1,' ');x.t=x.n.data}break}i-=x.t.length}}
    const h=envuelve(s,Q,cortes[k],f);if(h){H.unshift(h);
      /* punto de salto aunque no haya espacio */
      if(k)h.before(document.createElement('wbr'))}}
  return H}
function trozosDe(s){const L=[],w=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.nodeType===1){if(n.matches(FR)&&!n.parentElement.closest(FR))L.push({el:n,t:'Ƒ'});continue}
    if(!n.parentElement.closest(FR))L.push({n:n,t:n.data})}
  return L}
let pend=false;const mo=new MutationObserver(()=>{if(pend)return;pend=true;queueMicrotask(()=>{pend=false;mo.disconnect();try{junta()}finally{mira()}})});
const mira=()=>mo.observe(document.body,{childList:true,subtree:true,characterData:true});
if(window.MutationObserver&&document.body){junta();mira()}
})();
