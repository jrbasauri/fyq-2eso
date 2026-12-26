/* Vídeos, animaciones y juegos de la UD4, por identificador de pantalla (formato en ../recursos.js).
   Vídeos de 720p o más. Antes de cambiar uno, comprobar que i.ytimg.com/vi/ID/maxres1.jpg mide 1280 × 720. */
(function(){
const video=(id,titulo,pregunta,aviso)=>({url:'https://www.youtube.com/watch?v='+id,titulo,pregunta,aviso});
const trineo=(reto,pregunta)=>({url:'juegos/trineo.html#r'+reto,titulo:'El trineo de Newton',pregunta});
const anim=(nombre,titulo,pregunta)=>({url:'animaciones/index.html#'+nombre,titulo,pregunta});
window.RECURSOS={
  'b2-abre':{anim:anim('prensa','Aprieta y suelta','¿Qué queda cuando apartas la prensa?')},
  'b2-hookeabre':{anim:anim('muelle','Tres muelles iguales','Con el triple de peso, ¿cuánto medirá?')},
  'b4-abre':{anim:anim('caja','La caja que se suelta','¿Qué desaparece al soltar la caja?')},
  'b1-efectos':{video:video('iZG4teqlmI0','Golpe a una pelota de golf, a cámara lenta','¿Se deforma una pelota tan dura?')},
  'b2-hooke':{juego:{url:'juegos/muelle.html',titulo:'El muelle',pregunta:'¿Cuánto se alarga y cuánto mide?'}},
  'b2-dinam':{video:video('cZtZgvpFcHA','Un dinamómetro en marcha','¿Qué marcará si tiro el doble?')},
  'b3-abre':{video:video('0apKtEMcFKg','Un carril de aire, con y sin rozamiento','Si quito el rozamiento, ¿se parará el carrito?','El vídeo está en inglés: basta con mirarlo, sin sonido.'),juego:trineo(1,'Reto 1: consigue que no se pare.')},
  'b3-segabre':{anim:anim('carros','Tres carros','Si cambia la fuerza o la masa, ¿cuál acelera más?'),video:video('l93Xrb9sZAE','Un carrito con ventilador y masas','Mismo ventilador y más masa: ¿qué cambia?'),juego:trineo(3,'Reto 3: acelera a 3 m/s².')},
  'b3-peso':{anim:anim('mochila','La mochila en la Luna','¿Qué cambia en la Luna: la masa, el peso o los dos?')},
  'b3-cinturon':{video:video('9_Af8w2SAT4','Choque con cinturón y sin él','¿Quién empuja al maniquí?','Es una prueba de choque con maniquíes.'),juego:{url:'juegos/frenazo.html',titulo:'El frenazo',pregunta:'El coche choca y se para. ¿Quién empuja al maniquí?'}},
  'b4-bis1':{tras:1,juego:trineo(2,'Reto 2: que vaya siempre a la misma velocidad.')},
  'b4-amigo':{video:video('ObwkVxMdYRA','Un coche sobre hielo','Pisa el freno y gira el volante. ¿Por qué el coche no obedece?','Los rótulos están en japonés: se ve sin sonido.')},
  'b4-mesa':{anim:anim('mesa','¿La mesa hace fuerza?','¿Qué le pasa a lo que sostiene un libro?'),video:video('1Sn_AjdAso0','Una regla que se comba','¿Por qué se comba la regla?')}
};
})();
