/* Unidad que se está dando. El número sale de «actual» en tempo/data/indice.json, que se genera con la temporización: aquí no se escribe nunca.
   En la portada resalta su tarjeta. Dentro de una unidad posterior, avisa de que aún no se ha empezado y deja entrar.
   No avisa en el navegador del docente (#docente) ni en unidades ya dadas. Si el dato no llega, no hace nada. */
(()=>{'use strict';
const raiz=new URL('.',document.currentScript.src),m=location.pathname.match(/\/ud(\d+)\/(?:index\.html)?$/),ud=m?+m[1]:0;
const docente=()=>{try{return localStorage.getItem(window.APP.id+'-docente')==='1'}catch(e){return false}};
fetch(new URL('tempo/data/indice.json',raiz),{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(({actual,uds})=>{
  if(!Number.isInteger(actual))return;
  if(ud){if(ud>actual&&!docente())aviso(actual,(uds||[]).find(u=>u.n===actual)||{});return}
  const n=[...document.querySelectorAll('.u .num')].find(x=>+x.textContent===actual);if(!n)return;
  const t=n.parentElement,s=document.createElement('small');s.className='aqui';s.textContent='Estamos en esta unidad';t.classList.add('hoy');t.append(s);
}).catch(()=>{});
function aviso(n,u){
  const d=document.createElement('dialog'),app=/^ud\d+\/$/.test(u.app||'')?u.app:'';
  d.className='avud';d.setAttribute('aria-labelledby','avud-t');
  d.innerHTML='<style>.avud{width:min(34rem,calc(100vw - 2rem));padding:1.4rem;border:3px solid var(--a);border-radius:.7rem;background:var(--bg);color:var(--fg)}.avud::backdrop{background:rgba(11,37,69,.6)}'+
    '.avud h2{margin:0 0 .75rem;font-size:1.5rem;line-height:1.2}.avud p{margin:0 0 1.4rem;font-size:1.2rem}.avud div{display:flex;flex-wrap:wrap;gap:.75rem}.avud .btn{flex:1 1 14rem;min-height:44px;padding:.6rem .75rem;text-align:center}</style>'+
    '<h2 id="avud-t">Todavía no hemos empezado la unidad '+ud+'</h2><p>Ahora estamos en la <b>unidad '+n+'</b><span></span>.</p>'+
    '<div><a class="btn pri" autofocus>'+(app?'Ir a la unidad '+n:'Ver todas las unidades')+'</a><button type="button" class="btn">Entrar en la unidad '+ud+'</button></div>';
  if(u.titulo)d.querySelector('span').textContent=', «'+u.titulo+'»';
  d.querySelector('a').href=new URL(app,raiz).href;d.querySelector('button').onclick=()=>d.close();
  d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('close',()=>d.remove());
  document.body.append(d);d.showModal();
}})();
