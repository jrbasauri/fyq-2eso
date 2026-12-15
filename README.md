# Física y Química 2.º ESO

Sitio estático (sin build). `index.html` es el portal; cada unidad vive en su carpeta (`ud3/`, …) con su propio motor y contenido.

Para añadir una unidad: copiar `ud3/` como `udN/`, sustituir `config.js` y los bloques, y añadir una entrada en `index.html`.
Al cambiar archivos de una unidad, subir el parámetro `?v=` de sus etiquetas de script y de hoja de estilos para evitar la caché.

Prueba local: `python3 -m http.server` en esta carpeta.
