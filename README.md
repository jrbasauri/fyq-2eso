# Física y Química 2.º ESO

Sitio estático (sin build). `index.html` es el portal; cada unidad vive en su carpeta (`ud3/`, `ud4/`, …) con su propio motor y contenido.

Para añadir una unidad: copiar `ud3/` como `udN/`, sustituir `config.js` y los bloques, y añadir una entrada en `index.html`.
Para dejar fuera un epígrafe en la UD4, añadir su código a `APP.fuera` en `ud4/config.js` (p. ej. `'1.4'`); desaparecen sus pantallas, copias, práctica y preguntas.
Al cambiar archivos de una unidad, subir el parámetro `?v=` de sus etiquetas de script y de hoja de estilos para evitar la caché.

Prueba local: `python3 -m http.server` en esta carpeta.

## Temporización (`tempo/`)

`tempo/index.html` no contiene datos. Lee `tempo/data/indice.json` y un `tempo/data/udN.json` por unidad, con una lista cerrada de campos.
Dos vistas: «Día a día» (`#ud4`) y «Calendario» (`#ud4-calendario`, o `#calendario` para la última unidad).
La unidad que se está dando es `actual`, en `tempo/data/indice.json`: `actual.js` la resalta en la portada y avisa al entrar en una posterior. Cada `udN/index.html` nueva debe cargar `../actual.js` al final.

Los archivos de `tempo/data/` se generan fuera de este repositorio y pasan un control de datos personales antes de subirse: no se editan a mano.

## Protección de datos

- No escribir en el código, comentarios ni mensajes de commit nombres de alumnado ni datos contextuales (sanciones, idioma materno, adaptaciones, ausencias). Para ejercicios usar nombres ficticios que no coincidan con alumnado real.
- Los deberes nuevos llevan `sinReg:1` (resumen F1, sin telemetría de conducta). No usar el resumen F2 con alumnado sin informarlo por escrito.
- Las páginas nuevas llevan `<meta name="robots" content="noindex,nofollow">`.
- Si una pantalla nueva recoge o envía datos, actualizar `privacidad/index.html` y su fecha.
