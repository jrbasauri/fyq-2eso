/* Se carga al principio de cada juego. Como pantalla de la sesión (?pantalla, en un iframe): sin «Volver» ni Escape; AvPág y RePág pasan la página de la app.
   Abierto desde un botón de la app, «Volver» y Escape avisan a la página que lo abrió. */
(function(){
if(parent===window)return;
const dice=m=>parent.postMessage(m,location.origin);
if(new URLSearchParams(location.search).has('pantalla')){document.documentElement.classList.add('pantalla');
  addEventListener('keydown',e=>{const pag=e.key==='PageDown'||e.key==='PageUp';if(!pag&&e.key!=='Escape')return;e.preventDefault();e.stopImmediatePropagation();if(pag)dice({tipo:'anim-tecla',key:e.key})},true)}
else{addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();dice({tipo:'recurso-volver'})}});
  addEventListener('DOMContentLoaded',()=>{document.getElementById('volver').onclick=e=>{e.preventDefault();dice({tipo:'recurso-volver'})}})}
})();
