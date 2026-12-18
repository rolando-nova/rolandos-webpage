# Button
Botón cuadrado con esquina recortada y sombra pixelada que se "presiona" al hacer clic.

- **Principal** (`.rc-btn--primary`): fondo `orange`, texto `on-orange`. Uno por vista, para la acción que más importa ("Hablemos").
- **Secundario** (`.rc-btn--secondary`): borde `ink`, fondo `surface-100` (opaco, para que la sombra no duplique el texto).
- **Enlace** (`.rc-link`): `orange-text` subrayado, para acciones dentro de texto.
- Envuelve el botón en `.rc-btn-wrap` para la sombra pixelada (`drop-shadow`, porque `clip-path` recorta un `box-shadow`).
- Alto mínimo de 48px; foco con anillo `focus` de 3px.
- Texto en sentence case, sin signos de exclamación. La flecha → solo en la acción principal.
