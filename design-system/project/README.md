# Rolando Castañón · RC Keynote

Sistema de diseño personal de Rolando Castañón: ingeniero, emprendedor y conferencista. Sustituye a la primera versión (geek y juguetona, con pixel art y HUD de videojuego).

## La idea, en una frase

**Geek sofisticado.** Se ve como el sitio de un conferencista de tecnología: editorial, sobrio y con aplomo. Lo geek no se grita, se descubre en los detalles: etiquetas en mono, coordenadas, claves tipo código y un cubo Rubik de alambre que gira despacio.

## Por qué cambió

La versión juguetona funcionaba como CV, pero restaba autoridad frente a organizadores de eventos, medios y clientes enterprise. Lo que se conserva: el cubo Rubik y el guiño de ingeniero. En la versión 3 la paleta pasó de medianoche y naranja a negro, blanco y rosa, elegida entre tres mocks (azul y naranja, verde militar, negro y rosa o rojo). Lo que sale: pixel art, "Player 1", misiones, niveles, barras de XP, sombras duras y fotos inclinadas.

## Principios

1. **Calma antes que ruido.** Líneas de 1px, sin sombras, mucho aire. La jerarquía sale del tamaño y del contraste entre blanco y negro.
2. **Un acento por vista.** Un botón rosa, una palabra en serif, una celda resuelta del cubo.
3. **Lo geek es tipográfico.** Mono para etiquetas, metadatos y claves; nunca para párrafos.
4. **La foto manda.** Los retratos sobre fondo negro se funden con el negro de la portada; nada de marcos ni recortes decorativos.
5. **Movimiento con propósito.** Entradas suaves, scroll que revela y un cubo que gira lento. Todo respeta el movimiento reducido y lo que se repite se pausa fuera de pantalla.

## Color

Negro, blanco y un solo acento rosa. El negro es el mismo de los retratos de estudio, así que la foto se funde con la portada.

| Token | Blanco | Negro | Uso |
|---|---|---|---|
| `surface-100` | #fafafa | #050505 | Fondo |
| `surface-200` | #f0f0f0 | #111111 | Secciones alternas |
| `surface-card` | #ffffff | #161616 | Tarjetas |
| `ink` | #0a0a0a | #fafafa | Texto (17.4:1) |
| `ink-muted` | #525252 | #a3a3a3 | Texto secundario (≥ 6.9:1) |
| `line` | #e2e2e2 | #262626 | Líneas finas |
| `accent` | #ff2d6f | #ff2d6f | Botón principal, puntos, cubo |
| `accent-text` | #c2185b | #ff5c8f | Texto rosa (≥ 5.1:1) |

Ritmo del sitio: portada, historia, highlight reel, TDAH, contacto y pie en negro; el resto en blanco. Nunca fondos con degradados multicolor.

## Tipografía

- **Geist** 400/500: títulos y texto. Títulos en 500 con interletra negativa (-0.04 a -0.05em).
- **Geist Mono** 400/500: etiquetas de sección (`03 — Eventos`), nav, metadatos, coordenadas, claves (`equipo.personas`).
- **Instrument Serif** itálica: la palabra acento ("IA", "Aprendo escuchando") y la frase de filosofía.

## Forma

Radios de 6px (chips de certificación), 14px (tarjetas y fotos), 22px (bloques grandes) y píldora (botones y gustos). Borde de 1px `line`. Sin sombras.

## Motivos geek

- **Monograma CubeMark**: cubo isométrico de línea con una celda rosa.
- **WireCube**: cubo Rubik 3D de alambre, en hero y contacto.
- **Cuadrícula de plano**: líneas de 1px cada 48 o 64px, desvanecidas con una máscara radial, solo sobre negro.
- **Coordenadas y ficha técnica**: `19.43° N, 99.13° W`, `Fig. 01`, `JPG · 3072 × 4608 px`.
- **Rutas en la nav**: al pasar el puntero aparece `/` antes de cada sección.
- **Ficha de compilación en el pie**: `status`, `build`, `uptime` y un `tip`.
- **Easter egg**: escribir `rubik` (o el código Konami) resuelve el cubo de la portada y aparece un aviso que invita a retarlo. Con movimiento reducido, el cubo cambia de estado sin girar.
- **Consola**: un mensaje para quien abre las herramientas de desarrollo.

## Voz

Primera persona, directa, sin humo. Fechas en DD/MM/YYYY, montos en MXN. Sentence case en botones, sin signos de exclamación.

## Accesibilidad

Contraste AA o mejor en todos los pares de texto. Objetivos táctiles de 44px o más. Foco visible de 2px. Las animaciones (entrada del hero, línea de trayectoria, galería, cubo, marquesina) se apagan con `prefers-reduced-motion`.
