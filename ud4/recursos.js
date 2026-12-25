/* Vídeos y juegos de la UD4, por identificador de pantalla (formato en ../recursos.js).
   Vídeos de 720p o más. Antes de cambiar uno, comprobar que i.ytimg.com/vi/ID/maxres1.jpg mide 1280 × 720. */
(function(){
const video=(id,titulo,pregunta,aviso)=>({url:'https://www.youtube.com/watch?v='+id,titulo,pregunta,aviso});
window.RECURSOS={
  'b1-efectos':{video:video('iZG4teqlmI0','Golpe a una pelota de golf, a cámara lenta','¿Se deforma una pelota tan dura?')},
  'b2-dinam':{video:video('cZtZgvpFcHA','Un dinamómetro en marcha','¿Qué marcará si tiro el doble?')},
  'b3-abre':{video:video('0apKtEMcFKg','Un carril de aire, con y sin rozamiento','Si quito el rozamiento, ¿se parará el carrito?','El vídeo está en inglés: basta con mirarlo, sin sonido.')},
  'b3-segabre':{video:video('l93Xrb9sZAE','Un carrito con ventilador y masas','Mismo ventilador y más masa: ¿qué cambia?')},
  'b3-cinturon':{video:video('9_Af8w2SAT4','Choque con cinturón y sin él','¿Quién empuja al maniquí?','Es una prueba de choque con maniquíes.')},
  'b4-amigo':{video:video('ObwkVxMdYRA','Un coche sobre hielo','Pisa el freno y gira el volante. ¿Por qué el coche no obedece?','Los rótulos están en japonés: se ve sin sonido.')},
  'b4-mesa':{video:video('1Sn_AjdAso0','Una regla que se comba','¿Por qué se comba la regla?')}
};
})();
