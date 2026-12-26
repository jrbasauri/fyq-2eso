/* Botón de vídeo, animación y juego en la cabecera de una página, y animación como pantalla propia (RECS.visor). Sin nada de ninguna asignatura.
   RECS.pon(cabecera, id, lista, paso), con lista={id:{video:{url,titulo,pregunta,inicio,aviso},juego:{url,titulo,pregunta},anim:{url,titulo,pregunta},tras}}.
   Con «tras», el botón sale a partir de ese paso de la página (para no adelantar la respuesta).
   El vídeo se abre en otra pestaña. El juego y la animación, en un <iframe> que se cierra cuando su página envía {tipo:'recurso-volver'}. */
(function(){
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const boton=(cls,txt,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
function estilo(){
  if(document.getElementById('rec-css'))return;const s=el('style');s.id='rec-css';
  s.textContent='.rec-btn{grid-column:2;grid-row:1 / span 2;justify-self:end;min-height:44px;white-space:nowrap}'+
   '.pant header .acs{grid-column:3}'+
   '@media(max-width:700px){.pant header:has(.rec-btn) .kick{grid-column:1 / -1}.rec-btn{grid-row:2}}'+
   '.rec-dlg{box-sizing:border-box;width:min(34rem,calc(100vw - 2rem));max-height:calc(100dvh - 2rem);padding:1.1rem;background:var(--bg);color:var(--fg);border:1px solid var(--rule);border-radius:.7rem}'+
   '.rec-dlg::backdrop{background:rgba(0,0,0,.55)}'+
   '.rec-dlg section{margin:0 0 1.2rem}.rec-dlg h2{font-size:1rem;margin:0 0 .35rem}.rec-dlg p{margin:0 0 .75rem}.rec-dlg .rec-q{font-size:1.35rem;font-weight:700;line-height:1.25}'+
   '.rec-dlg .btn{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}'+
   '.rec-juego{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--bg)}'+
   '.rec-juego iframe{display:block;width:100%;height:100%;border:0}'+
   /* animación como pantalla: ocupa todo el hueco entre la cabecera y los botones */
   '.pant .pbody:has(.rec-pant){grid-template-rows:minmax(0,1fr);align-content:stretch;align-items:stretch}.pbody:has(.rec-pant)>.pmain{height:100%;gap:0}.pbody:has(.rec-pant) .pcuerpo{height:100%}'+
   '@media(min-width:701px){.pant:has(.rec-pant) header h1{grid-column:2;grid-row:1}}@media(max-width:700px){.pant:has(.rec-pant) header h1{font-size:1.25rem}}'+ /* título junto al epígrafe: más alto para la escena */
   '.pant .rec-pant{display:block;height:100%;min-height:0}.rec-pant iframe{display:block;box-sizing:border-box;width:100%;height:100%;border:1px solid var(--line);border-radius:.7rem;background:#fff}';
  document.head.appendChild(s);
}
/* Diálogo modal: las teclas no llegan a la app (que pasa de página con las flechas) y al cerrar se quita del documento */
function dialogo(cls,vuelta,alCerrar){
  const d=el('dialog',cls);d.addEventListener('keydown',e=>e.stopPropagation());
  d.addEventListener('close',()=>{if(alCerrar)alCerrar();d.remove();if(vuelta&&vuelta.isConnected)vuelta.focus()});
  document.body.appendChild(d);return d;
}
function juego(j,vuelta){
  const f=el('iframe');f.title=j.titulo||'Juego';f.src=j.url;
  const msg=e=>{if(e.origin===location.origin&&e.source===f.contentWindow&&e.data&&e.data.tipo==='recurso-volver')d.close()};
  const d=dialogo('rec-juego',vuelta,()=>removeEventListener('message',msg));
  d.setAttribute('aria-label',f.title);addEventListener('message',msg);f.onload=()=>f.focus();d.appendChild(f);d.showModal();
}
function panel(r,vuelta){
  const d=dialogo('rec-dlg',vuelta);
  [['anim',r.anim],['video',r.video],['juego',r.juego]].forEach(([tipo,x])=>{if(!x)return;
    const s=el('section');s.appendChild(el('h2','',x.titulo));if(x.pregunta)s.appendChild(el('p','rec-q',x.pregunta));if(x.aviso)s.appendChild(el('p','',x.aviso));
    if(tipo==='video'){const a=el('a','btn pri','Ver en YouTube');a.href=x.url+(x.inicio?'&t='+x.inicio+'s':'');a.target='_blank';a.rel='noopener noreferrer';s.appendChild(a)}
    else s.appendChild(boton('btn pri',tipo==='anim'?'Ver animación':'Jugar',()=>{d.close();juego(x,vuelta)}));
    d.appendChild(s)});
  d.appendChild(boton('btn','Cerrar',()=>d.close()));d.showModal();
}
/* Idempotente: solo toca la cabecera cuando cambia la página o la visibilidad */
function pon(cab,id,lista,paso){
  if(!cab)return;const x=lista&&lista[id],r=x&&!(x.tras&&paso<x.tras)&&x,v=cab.querySelector('.rec-btn');
  if(!r||(!r.video&&!r.juego&&!r.anim)){if(v)v.remove();return}
  if(v){if(v.dataset.rec===id)return;v.remove()}
  estilo();
  const solo=!r.video&&!(r.juego&&r.anim)&&(r.anim||r.juego); /* un único recurso en <iframe>: se abre sin panel */
  const txt=r.video&&r.juego&&r.anim?'▶ Ver y jugar':r.anim?(r.video?'▶ Vídeo y animación':r.juego?'▶ Animación y juego':'▶ Animación'):r.video&&r.juego?'▶ Vídeo y juego':r.video?'▶ Ver vídeo':'🎮 Juega';
  const b=boton('btn rec-btn',txt,()=>{b.blur();if(solo)juego(solo,b);else panel(r,b)});
  b.dataset.rec=id;cab.appendChild(b);
}
/* Animación como pantalla de la sesión: los pasos los lleva la app con sus propios botones.
   o={url,titulo,pasos}; avisa() se llama cuando la animación cambia de paso o termina de moverse. Devuelve {next,prev,reset,toEnd,atStart,atEnd,pos,len}.
   La página de la animación contesta con {tipo:'anim-lista'|'anim-estado'|'anim-error'|'anim-tecla'} y recibe {tipo:'anim-paso',n,corre} o {tipo:'anim-termina'}.
   Fuera del documento (guion, recuento de páginas) no se carga nada: solo el nombre y el paso. */
function visor(host,o,avisa){
  const w=el('div','work rec-pant'),N=o.pasos,vivo=host.isConnected;let i=0,mueve=false,roto=false,pul=0,f=null;host.appendChild(w);
  const manda=m=>{if(f&&f.contentWindow)f.contentWindow.postMessage(m,location.origin)};
  const pinta=()=>{if(!vivo){w.textContent='';w.appendChild(el('p','preg',o.titulo+': paso '+(i+1)+' de '+N))}};
  const va=(k,corre)=>{i=Math.max(0,Math.min(N-1,k));mueve=false;manda({tipo:'anim-paso',n:i,corre:!!corre});pinta();avisa()};
  if(vivo){estilo();f=el('iframe');f.title=o.titulo;
    const msg=e=>{if(!f.isConnected){removeEventListener('message',msg);return}
      if(e.origin!==location.origin||e.source!==f.contentWindow||!e.data)return;const d=e.data;
      if(d.tipo==='anim-lista'){if(d.pasos!==N)console.error('Animación con '+d.pasos+' pasos y '+N+' en la app: '+o.titulo);manda({tipo:'anim-paso',n:i,corre:false})}
      else if(d.tipo==='anim-estado'){i=Math.max(0,Math.min(N-1,d.n));mueve=!!d.mueve;avisa()}
      else if(d.tipo==='anim-error'){roto=true;avisa()}
      else if(d.tipo==='anim-tecla')document.dispatchEvent(new KeyboardEvent('keydown',{key:d.key,bubbles:true,cancelable:true}))};
    addEventListener('message',msg);f.src=o.url;w.appendChild(f)}
  pinta();
  /* si aún se mueve, «Siguiente» termina el paso en vez de saltárselo */
  return{next(){w.dataset.pul=++pul;if(mueve){mueve=false;manda({tipo:'anim-termina'})}else if(i<N-1)va(i+1,true)},
    prev(){if(i>0)va(i-1,false)},reset(){va(0,false)},toEnd(){va(N-1,false)},
    atStart:()=>i===0,atEnd:()=>roto||(i===N-1&&!mueve),pos:()=>i,len:()=>N};
}
window.RECS={pon,visor};
})();
