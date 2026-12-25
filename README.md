# Rolando Castañón · perfil público

Sitio estático (HTML, CSS y JS sin dependencias) servido con nginx en Cloud Run.

## Estructura

```
public/         el sitio (todo lo que se publica)
  descargas/    fotos en resolución completa y ZIP para eventos y prensa
  video/        entrevista de ICN News (H.264)
  index.html    contenido y SEO (Open Graph, JSON-LD Person)
  styles.css    estilos con los tokens del Nova Code Design System
  main.js       animaciones: título por palabras, reveal, historia fija, contadores
  img/          fotos en WebP + JPEG (dos tamaños cada una) y og.jpg 1200×630
  brand/        favicon
  robots.txt · sitemap.xml · llms.txt
deploy/         nginx.conf, cabeceras de seguridad y deploy.sh
Dockerfile      nginx-unprivileged en el puerto 8080
```

## Ver en local

```bash
python3 -m http.server 8080 -d src
```

## Desplegar en Cloud Run

```bash
PROJECT_ID=tu-proyecto ./deploy/deploy.sh
```

El script usa `gcloud run deploy --source .` (Cloud Build construye el Dockerfile), región
`northamerica-south1`, `min-instances=0`, `max-instances=3`, `--cpu-boost` y las etiquetas FinOps
de Nova Code (`app`, `environment`, `business-unit`, `owner`, `managed-by`).

Costo esperado: centavos al mes. Con `min-instances=0` solo cobra por peticiones, y el tráfico
de un perfil personal entra en la capa gratuita de Cloud Run.

## Pendientes antes de producción

| Pendiente | Quién |
|---|---|
| Dominio definitivo: reemplazar `SITE_DOMAIN` en `robots.txt`, `sitemap.xml` y `llms.txt`, y poner la URL absoluta en `canonical` y `og:image` de `index.html` | Rolando |
| Mapear el dominio en Cloud Run (`gcloud beta run domain-mappings create`) o con un balanceador | Rolando / Infra |
| Redes adicionales (Instagram, X, YouTube…): agregarlas en el footer y en `sameAs` del JSON-LD | Rolando |
| Confirmar `business-unit=marketing` en `deploy/deploy.sh` | Rolando |
| Presupuesto con alertas en el proyecto de GCP (política FinOps) | Rolando / Finanzas |
| Lighthouse móvil sobre la URL desplegada (LCP, INP, CLS) | Quien despliegue |
| Probar la imagen Docker y las cabeceras de nginx (no había Docker al construirlo) | Quien despliegue |
| Legal: agregar al contrato de empleados una cláusula de uso de imagen. Hasta tenerla, las fotos de grupo (cena del equipo, Google, Media Day con otros ponentes) no se publican | Rolando / Abogados |
| Subtítulos (`.vtt`) para la entrevista de ICN News | Quien tenga la transcripción |
| Versión en mayor resolución de `marvel-run` (hoy 1,000 px) | Rolando |
| Video de 2–3 min con lo mejor de la conferencia de Media Day 2 y testimonio de 2 líneas del organizador (ICN) | Rolando |
| Pedir por escrito a ICN la confirmación de que se puede redistribuir la entrevista (hay autorización verbal) | Rolando |
| Logo de Google News Initiative: Google exige aprobación de su equipo de marca. Pedirla a través del contacto de Google/Marktube; mientras tanto va como texto | Rolando |
| Logo de ICN: el manual de identidad que compartió ICN es confidencial (para la demo de RR. HH.). Pedir permiso y archivo para usarlo en el sitio | Rolando / Vladimir |
| Confirmar el uso de logos con Adcademy y México IA+ (se tomaron de sus sitios oficiales; el de Adcademy se pasó a blanco para el fondo oscuro) | Rolando |

## Notas de marca

- Paleta, sombras, radios, botones y movimiento salen del Nova Code Design System (Web 2026).
- Tipografía: **Onest** (titulares) y **Manrope** (texto), los sustitutos aprobados. Neue Power
  tiene licencia de prueba y el design system indica no usarla en producción.
- El logo es el SVG oficial `nova-lockup-horizontal-white.svg`, sin modificar.
