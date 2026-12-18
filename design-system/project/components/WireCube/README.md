# WireCube
Cubo Rubik 3D hecho con CSS: seis caras de 3×3 con línea fina rosa, una celda rellena. Gira una vuelta cada 60 segundos.

- Úsalo como máximo dos veces en una página: hero y contacto.
- Decorativo: `aria-hidden="true"`, sin texto dentro.
- Se pausa fuera de pantalla y con la pestaña oculta (clase `.is-paused` desde JS). Con movimiento reducido queda quieto en su ángulo.
- Funciona mejor sobre negro; en papel, la línea pasa a `ink` al 38%.
- Easter egg: con la clase `.is-solving` da un giro completo en 1.6s; con `.is-solved` todas las celdas se llenan de `accent`.
