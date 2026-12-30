/* UD5 FyQ · Bloque 3 · Se conserva, pero se degrada. Contenido pendiente. */
(function(){
'use strict';
const {indice}=UDH.U5;
UDH.bloque({id:'b3',etq:'Bloque 3 — Se conserva, pero se degrada',etqCopia:'Al cuaderno',fecha:'Puntos 2.2 y 2.3',titulo:'Se conserva, pero se degrada',
 resumen:'En preparación.',
 apartados:[['cuaderno','Cuaderno']],
 pantallas:[
  {id:'b3-portada',sub:'portada',ep:'-',parte:1,kick:'Bloque 3',titulo:'Se conserva, pero se degrada',min:1,cuerpo:()=>indice('b3',[])},
  {id:'b3-pendiente',ep:'2.2',parte:1,kick:'Bloque 3',titulo:'En preparación',min:1,cuerpo:()=>'<p class="preg">Este bloque todavía no está.</p>'}
 ]});
})();
