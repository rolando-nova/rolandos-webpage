# Rolando Castañón · RC Keynote

Sistema de diseño personal de Rolando Castañón: ingeniero, emprendedor y conferencista. Sustituye a la primera versión (geek y juguetona, con pixel art y HUD de videojuego).

## La idea, en una frase

**Geek sofisticado.** Se ve como el sitio de un conferencista de tecnología: editorial, sobrio y con aplomo. Lo geek no se grita, se descubre en los detalles: etiquetas en mono, coordenadas, claves tipo código y un cubo Rubik de alambre que gira despacio.

## Por qué cambió

La versión juguetona funcionaba como CV, pero restaba autoridad frente a organizadores de eventos, medios y clientes enterprise. Lo que se conserva: azul medianoche + naranja, el cubo Rubik y el guiño de ingeniero. Lo que sale: pixel art, "Player 1", misiones, niveles, barras de XP, sombras duras y fotos inclinadas.

## Principios

1. **Calma antes que ruido.** Líneas de 1px, sin sombras, mucho aire. La jerarquía sale del tamaño y del contraste entre papel y medianoche.
2. **Un acento por vista.** Un botón naranja, una palabra en serif, una celda resuelta del cubo.
3. **Lo geek es tipográfico.** Mono para etiquetas, metadatos y claves; nunca para párrafos.
4. **La foto manda.** Los retratos sobre fondo negro se funden con el medianoche del hero; nada de marcos ni recortes decorativos.
5. **Movimiento con propósito.** Entradas suaves, scroll que revela y un cubo que gira lento. Todo respeta el movimiento reducido y lo que se repite se pausa fuera de pantalla.

## Color

| Token | Papel | Medianoche | Uso |
|---|---|---|---|
| `surface-100` | #f5f3ee | #07090f | Fondo |
| `surface-200` | #ebe7de | #0d1222 | Secciones alternas |
| `surface-card` | #ffffff | #121a2e | Tarjetas |
| `ink` | #0b1220 | #f3f0ea | Texto (16.9:1 / 17.5:1) |
| `ink-muted` | #4a5162 | #a7afc2 | Texto secundario (≥ 6.4:1) |
| `line` | #d9d3c7 | #262f47 | Líneas finas |
| `accent` | #e8622c | #e8622c | Botón principal, puntos, cubo |
| `accent-text` | #ad4116 | #ff8a57 | Texto naranja (≥ 4.8:1) |

Ritmo del sitio: hero, historia, highlight reel, TDA, contacto y pie en medianoche; el resto en papel. Nunca fondos con degradados multicolor.

## Tipografía

- **Geist** 400/500: títulos y texto. Títulos en 500 con interletra negativa (-0.04 a -0.05em).
- **Geist Mono** 400/500: etiquetas de sección (`03 — Eventos`), nav, metadatos, coordenadas, claves (`equipo.personas`).
- **Instrument Serif** itálica: la palabra acento ("IA", "Aprendo escuchando") y la frase de filosofía.

## Forma

Radios de 6px (chips de certificación), 14px (tarjetas y fotos), 22px (bloques grandes) y píldora (botones y gustos). Borde de 1px `line`. Sin sombras.

## Motivos geek

- **Monograma CubeMark**: cubo isométrico de línea con una celda naranja.
- **WireCube**: cubo Rubik 3D de alambre, en hero y contacto.
- **Cuadrícula de plano**: líneas de 1px cada 48 o 64px, desvanecidas con una máscara radial, solo sobre medianoche.
- **Coordenadas y ficha técnica**: `19.43° N, 99.13° W`, `Fig. 01`, `JPG · 3072 × 4608 px`.

## Voz

Primera persona, directa, sin humo. Fechas en DD/MM/YYYY, montos en MXN. Sentence case en botones, sin signos de exclamación.

## Accesibilidad

Contraste AA o mejor en todos los pares de texto. Objetivos táctiles de 44px o más. Foco visible de 2px. Las animaciones (entrada del hero, línea de trayectoria, galería, cubo, marquesina) se apagan con `prefers-reduced-motion`.
