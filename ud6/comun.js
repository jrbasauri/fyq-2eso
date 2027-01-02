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
H.nb=h=>h.replace(/(\d) (?=(?:kWh|Wh|kcal|cal|kJ|J|°C|°F|K|km\/h|m\/s|km|min|mm|cm|h|s|m|g|kg)(?![\wáéíóúñ]))/g,'$1 ');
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
