/* Botón de vídeo y juego en la cabecera de una página. Sin nada de ninguna asignatura.
   RECS.pon(cabecera, id, lista, paso), con lista={id:{video:{url,titulo,pregunta,inicio,aviso},juego:{url,titulo,pregunta},tras}}.
   Con «tras», el botón sale a partir de ese paso de la página (para no adelantar la respuesta).
   El vídeo se abre en otra pestaña. El juego, en un <iframe> que se cierra cuando la página del juego envía {tipo:'recurso-volver'}. */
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
   '.rec-juego iframe{display:block;width:100%;height:100%;border:0}';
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
  [['video',r.video],['juego',r.juego]].forEach(([tipo,x])=>{if(!x)return;
    const s=el('section');s.appendChild(el('h2','',x.titulo));if(x.pregunta)s.appendChild(el('p','rec-q',x.pregunta));if(x.aviso)s.appendChild(el('p','',x.aviso));
    if(tipo==='video'){const a=el('a','btn pri','Ver en YouTube');a.href=x.url+(x.inicio?'&t='+x.inicio+'s':'');a.target='_blank';a.rel='noopener noreferrer';s.appendChild(a)}
    else s.appendChild(boton('btn pri','Jugar',()=>{d.close();juego(x,vuelta)}));
    d.appendChild(s)});
  d.appendChild(boton('btn','Cerrar',()=>d.close()));d.showModal();
}
/* Idempotente: solo toca la cabecera cuando cambia la página o la visibilidad */
function pon(cab,id,lista,paso){
  if(!cab)return;const x=lista&&lista[id],r=x&&!(x.tras&&paso<x.tras)&&x,v=cab.querySelector('.rec-btn');
  if(!r||(!r.video&&!r.juego)){if(v)v.remove();return}
  if(v){if(v.dataset.rec===id)return;v.remove()}
  estilo();
  const b=boton('btn rec-btn',r.video&&r.juego?'▶ Vídeo y juego':r.video?'▶ Ver vídeo':'🎮 Juega',()=>{b.blur();if(r.juego&&!r.video)juego(r.juego,b);else panel(r,b)});
  b.dataset.rec=id;cab.appendChild(b);
}
window.RECS={pon};
})();
