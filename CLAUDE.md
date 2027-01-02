# App de Física y Química de 2.º ESO

Sitio estático, sin compilar. Fusionar en `main` publica al momento, así que solo se fusiona con el visto bueno del responsable.

## Dónde está cada cosa
- `index.html`: portada. `ud3/`, `ud4/`, `ud5/`, `ud6/`: una carpeta por unidad, con su `config.js`, su contenido (`bN.js`, `banco.js`), su `motor.js` y su `motor.css`.
- `actual.js`: resalta la unidad que se está dando y avisa en las que no se han empezado (ver `README.md`).
- En la raíz: `formulas.js`, `chuleta.js` y `chuleta.html`, comunes e idénticos en las apps de FyQ y Matemáticas. Si cambias uno, cambia el otro.
- `ud4/unidad.js`, `ud4/figuras.js` y `ud4/plantillas.js`: piezas, dibujos y problemas propios de la UD4. La UD5 y la UD6 tienen los suyos.
- `ud6/anima2d.js`, `ud6/animaciones/` y `ud6/juegos/`: animaciones 2D y 3D y juegos de la UD6, que van como pantallas de la sesión.
- Diseño: lee `DESIGN.md` antes de crear o cambiar una pantalla. Protección de datos: `README.md`.

## Leer sin gastar de más
`motor.js` pasa de 150 KB y tiene líneas muy largas, igual que `ud3/banco.js`: localiza con `grep -n` y lee solo ese rango. Edita con cambios exactos, sin reescribir archivos.

## Probar
- `python3 pruebas/basico.py --base origin/main`: segundos, siempre.
- `python3 pruebas/ud4.py b3 /tmp/s --capturas`: el bloque tocado, a 1905 y 393 px. Con `ud5.py` y `ud6.py`, igual para sus unidades; `--alumno` recorre también las pantallas de alumno. Mira las capturas: la prueba no ve títulos cortados ni dibujos mal colocados.
- El recorrido completo lo pasa GitHub en cada propuesta (`pruebas/ud4.py todos`, y lo mismo con `ud5.py` y `ud6.py`); no hace falta repetirlo.
- La UD3 no tiene recorrido automático: comprueba a mano la pantalla tocada.

## Reglas
- Al cambiar un `.js` o `.css`, sube su `?v=` en cada página que lo carga; si no, el navegador sigue con el antiguo.
- Si algo falla tres veces seguidas, para y explica qué has probado.
- No cambies `pruebas/` en la misma propuesta que el código que evalúa, ni añadas avisos a `pruebas/conocidos.txt` para que pase.
- Di en la propuesta qué has comprobado y qué no.
- El repositorio es público: ni datos de alumnado, ni nombres reales, ni enlaces a conversaciones de Claude en archivos, commits o propuestas.
