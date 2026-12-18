# Rolando Castañón

Sistema de diseño personal de Rolando Castañón: ingeniero, emprendedor y conferencista. Es geek y juguetón, pero sigue siendo profesional. Toma los colores de sus fotos de estudio (el azul marino del saco y la madera cálida) y les agrega los gustos que lo definen: el cubo Rubik, los videojuegos (God of War, Metal Gear Solid), la terminal y el pixel art.

Es independiente de Nova Code. Nova aparece en la historia y como **un solo guiño** visual (el token `nova-wink`), nada más.

## Personalidad

- **Geek, no infantil.** Los guiños de videojuego y código acompañan al contenido, no lo sustituyen. Un CV real contado como si fuera la ficha de un personaje.
- **Cercano y directo.** Primera persona, frases cortas, datos concretos.
- **Juguetón con medida.** Cada sección elige **un** motivo dominante (cubo, HUD, terminal o pixel). Nunca los cuatro juntos.

## Voz y texto

- Sentence case en títulos. Sin signos de exclamación y sin emojis.
- Las etiquetas HUD numeran como un juego: "Misión 03 · Eventos", "Nivel 04 · Meta". Las cifras salen siempre del CV real.
- Frases firma permitidas: "No es magia, es JavaScript.", "Player 1", "Nivel 13" (13 años en tecnología).
- Fechas en DD/MM/AAAA y cifras con separador de miles con coma (70,000).

## Color

| Rol | Token | Uso |
| --- | --- | --- |
| Fondo | `surface-100` | Crema `#fbf7f0` en claro; azul marino `#0b1630` en las secciones oscuras (`data-theme="dark"`). |
| Alterno | `surface-200`, `surface-card` | Secciones alternas y tarjetas. |
| Texto | `ink`, `ink-muted` | Texto principal y secundario (16:1 y 7:1 sobre crema). |
| Marca | `navy` | Bloques grandes, secciones oscuras y la sombra pixelada. |
| Acento | `orange` | Botón principal, barras XP, centro del cubo. Es un fondo: el texto sobre él usa `on-orange`. |
| Texto naranja | `orange-text` | Enlaces y etiquetas HUD (5.1:1 sobre crema). |
| Cubo | `cube-red`, `cube-green`, `cube-yellow`, `cube-blue`, `cube-white` | Solo decorativos: cubo, pixel art y la barra de la terminal. Nunca para texto ni para estados. |
| Nova | `nova-wink` | Una sola vez por página: el punto junto a "Nova Code" en la trayectoria. |

Reglas:

- El fondo es claro y las secciones oscuras dan ritmo: hero claro, "Historia" o "TDA" oscura, y así.
- El naranja nunca es color de texto sobre crema: para eso existe `orange-text`.
- Nada de degradados de colores. Las únicas "texturas" son los segmentos pixelados de `orange`.

## Tipografía

| Familia | Fuente | Para qué |
| --- | --- | --- |
| `display` | Space Grotesk 500/700 | Títulos. Tracking negativo en tamaños grandes. |
| `body` | IBM Plex Sans 400/500/600 | Texto corrido, botones, chips. |
| `mono` | JetBrains Mono 400/600 | Etiquetas HUD (`hud-label`), terminal, cifras. |
| `pixel` | Silkscreen 400 | Etiquetas de 8 bits (`pixel-tag`): máximo tres palabras, 14px o más. |

Todas son de Google Fonts (licencia OFL). Carga solo los pesos listados, con `display=swap`.

## Forma

- **Cuadrado por defecto** (`radius-0`), como el cubo. Solo los chips de hobbies son pill (`radius-pill`) y las fotos grandes usan `radius-md`.
- **Esquinas recortadas tipo HUD** (`cut-sm`, `cut-md`) en botones y tarjetas: arriba a la derecha y abajo a la izquierda.
- **Sombra pixelada** (`shadow-pixel`): desplazamiento duro de 4px sin desenfoque, `navy` en claro y `orange` en oscuro. Nunca sombras difusas.
- **Cuadrícula de 8px** (`space-*`), la misma lógica del cubo 3×3.

## Motivos

1. **Cubo Rubik**: el monograma RC (`RubikMark`), separadores de 3×3 y el gran momento wow: un cubo revuelto que se resuelve con el scroll.
2. **HUD de videojuego**: etiquetas "Misión"/"Nivel", barras XP con cifras reales, esquinas recortadas, conteos tipo marcador.
3. **Terminal y código**: `> rolando --about` con efecto de escritura en el hero, cifras en mono.
4. **Pixel art de 8 bits**: etiquetas Silkscreen, la escalera de píxeles naranjas como divisor y el cursor que parpadea.

## Movimiento

Mucho movimiento, con momentos wow, siempre como mejora progresiva:

- El cubo se resuelve ligado al scroll (`animation-timeline: view()` dentro de `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`). Sin soporte, se muestra resuelto.
- La terminal escribe letra por letra; los contadores del HUD suben al entrar en pantalla.
- Hover de botones con `steps()`: se mueven "a saltos", como sprites.
- Duraciones: `dur-fast` (120ms), `dur-base` (280ms), `dur-cube` (900ms).
- **`prefers-reduced-motion: reduce`**: todo queda en su estado final, sin escritura ni parpadeo y con el cubo resuelto.

## Fotografía

- Las fotos de estudio con la pared de madera son la base: combinan con la paleta crema, marino y naranja.
- El retrato del hero lleva `shadow-pixel-lg`.
- Fotos con otras personas solo con su consentimiento.

## Accesibilidad

- Texto de 4.5:1 o más en ambos temas (los pares están en el `usage` de cada token).
- Foco visible: anillo `focus` de 3px con separación de 3px.
- Objetivos táctiles de 44px o más; los botones miden 48px.
- La información nunca depende solo del color ni de la animación.

## No hacer

- No usar morado, lavanda ni cian de Nova como colores del sistema.
- No mezclar los cuatro motivos geek en una misma sección.
- No usar degradados, emojis, tarjetas con borde izquierdo de color ni sombras difusas.
- No escribir párrafos en Silkscreen ni texto naranja (`orange`) sobre crema.
