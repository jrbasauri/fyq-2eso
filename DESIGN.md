# Diseño de la app de Física y Química

Guía para pantallas nuevas. No obliga a rehacer las que ya existen. Los valores salen de `:root` en `ud4/motor.css`, que manda si hay diferencia. Mismos apartados en las apps de FyQ y Matemáticas; cambian los colores.

## Dónde se ve
Monitor de aula a 1905×1028, leído desde el fondo de la clase, y móvil a 393×852. Una pantalla cabe entera en el monitor sin desplazarse; si hay que encogerla por debajo del 80 %, sobra contenido.

## Color
Usa las variables, nunca un hexadecimal suelto: así funciona también el modo oscuro.

| Variable | Para qué | Claro | Oscuro |
|---|---|---|---|
| `--bg` | Fondo | #FFFFFF | #12181F |
| `--surface` | Tarjetas | #EAF2FB | #1C2733 |
| `--fg` | Texto | #1A2733 | #EEF2F6 |
| `--muted` | Texto secundario | #55626C | #A3AFBA |
| `--line` | Borde de tarjeta | #BBD6EF | #2F4256 |
| `--rule` | Borde de botón y tabla | #7FA3C4 | #55708C |
| `--band` | Cabecera y botón principal | #0B2545 | #0B2545 |
| `--a` | Primera magnitud o elemento destacado | #1B4F72 | #8FC1EA |
| `--b` | Segunda magnitud | #8A5C1E | #E0B062 |
| `--cu` | «Copiar al cuaderno» | #0E7C7B | #5FD0CD |
| `--ok` | Correcto | #3F7D20 | #9CD67A |
| `--no` | Incorrecto | #B3261E | #F2A199 |

- `--ok` y `--no` solo para correcto e incorrecto, y siempre con una palabra o un signo al lado.
- Colores de contenido, en `ud4/config.js`: fuerza naranja, distancia azul, aceleración turquesa, velocidad morado. El mismo color en fórmula, texto, tabla y dibujo, y para nada más.
- `--cu` sobre `--cu-bg` se queda en 4,4 de contraste: úsalo solo en letra grande o negrita.

## Letra
Calibri (Carlito mide igual). Cinco tamaños:

| Uso | Tamaño |
|---|---|
| Apoyo | `var(--fs-s)` (.85rem) |
| Cuerpo | `var(--fs-m)` (1rem) |
| Destacado | `var(--fs-l)` (1.2rem) |
| Pregunta | `var(--fs-xl)` (1.5rem) |
| Fórmula grande | `var(--fs-xxl)` (2.6rem) |

Siempre en `rem`, porque en clase la base crece con el monitor.

## Espacio y bordes
- Separación: `.35rem` dentro de un elemento, `.75rem` entre elementos, `1.4rem` entre bloques (`--sp-1`, `--sp-2`, `--sp-3`).
- Esquinas: `.3rem` etiqueta, `.45rem` botón, `.7rem` tarjeta (`--r-s`, `--r-m`, `--r-l`). Sin sombras: borde de 1 px `--line`.

## Piezas que ya existen
Reutilízalas antes de crear otra: `.card` (tarjeta), `.btn` y `.btn.pri` (botón y botón principal, uno por pantalla), `.btn.ico` (icono), `.chip` (etiqueta), `.tabs` (pestañas), `.opc` (opción de respuesta), `.fb` (corrección), `table.t` (tabla), `.muted` (texto secundario).

## Fórmulas
Multiplicar con «·», divisiones en vertical, ninguna fórmula partida de línea. Las unidades compuestas llevan barra (N/m).

## Comprobar
- Contraste de 4,5 o más en texto normal, en claro y en oscuro.
- Botones de al menos 44×44 px en el móvil y foco visible con el teclado.
- Captura a 1905 y a 393 px, mirada a tamaño real.
- Las animaciones respetan `prefers-reduced-motion` y no hacen falta para entender la pantalla.
