/* RP de inicio · banco FyQ UD6 «Calor y temperatura». En preparación: sin preguntas. */
(function(root){
'use strict';
const API={EPS:[],ETQ:{},GEN:{},TCLS:{},pick:a=>a[Math.floor(Math.random()*a.length)],shuf:a=>a.slice()};
root.RPREG=Object.assign(root.RPREG||{},API);
if(typeof module!=='undefined'&&module.exports)module.exports=API;
})(typeof window!=='undefined'?window:globalThis);
