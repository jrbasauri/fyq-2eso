/* UD5 FyQ · Bloque 1 · Qué hace cambiar la materia. Contenido pendiente. */
(function(){
'use strict';
const {indice}=UDH.U5;
UDH.bloque({id:'b1',etq:'Bloque 1 — Qué hace cambiar la materia',etqCopia:'Al cuaderno',fecha:'Punto 1',titulo:'Qué hace cambiar la materia',
 resumen:'En preparación.',
 apartados:[['cuaderno','Cuaderno']],
 pantallas:[
  {id:'b1-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 1',titulo:'Qué hace cambiar la materia',min:1,cuerpo:()=>indice('b1',[])},
  {id:'b1-pendiente',ep:'1',parte:1,kick:'Bloque 1',titulo:'En preparación',min:1,cuerpo:()=>'<p class="preg">Este bloque todavía no está.</p>'}
 ]});
})();
