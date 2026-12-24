/* UD4 · banco.js · Tipos de práctica (salen de plantillas.js). Simulacro: pendiente. */
(function(){
'use strict';
/* copia del cuaderno que ayuda en cada tipo, según su epígrafe */
const CQ={'1.1':/^1\.3\.1/,'1.4.1':/^1\.4\.1/,'1.4.2':/^1\.4\.2/,'1.5.1':/^1\.5\.1/,'1.5.3':/^1\.5\.3/,'1.5.4':/^1\.5\.4/,'2':/^2\.1/,'3':/^3\.1/,'4.1':/^4\.1\.1/,'4.2.1':/^4\.2\.1/,'4.2.2':/^4\.2\.2/};
UDH.P4.LISTA.forEach(T=>UDH.tipo({id:T.id,ep:T.ep,nom:T.nom,gen:r=>T.gen(r,{fuera:UDH.fuera}),cq:CQ[T.ep]||null,vis:[]}));
})();
