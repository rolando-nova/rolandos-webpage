# Button
Píldora con borde fino. Sin sombras ni esquinas recortadas: la seguridad se transmite con calma.

- **Principal** (`.rc-btn--primary`): fondo `accent`, texto `on-accent` (5.5:1). Uno por vista, para la acción que más importa ("Invítame a tu evento").
- **Secundario** (`.rc-btn`): fondo transparente, borde `ink` al 28%; al pasar el puntero, borde `ink` completo.
- **Enlace** (`.rc-link`): `accent-text` subrayado, para acciones dentro de texto.
- La flecha (`.rc-btn__arrow`, `aria-hidden`) solo en la acción principal; se desplaza 3px al pasar el puntero.
- Alto mínimo de 48px (44px en `--sm`). Foco: anillo `focus` de 2px.
- Texto en sentence case, sin signos de exclamación.
