# Verificación de MAISON

**Fecha:** 1 de diciembre de 2026  
**Entorno:** aplicación compilada, servidor HTTP local, Chromium Headless, escritorio 1440 × 900 y móvil emulado 390 × 844.

## Pruebas ejecutadas

| Prueba | Resultado |
|---|---|
| Compilación y rutas HTTP | 41 documentos HTML. Las rutas publicadas por el compilador devolvieron HTTP 200 en el entorno local y mostraron un encabezado. La plantilla 404 se comprobó directamente. El HTTP 404 del proveedor queda pendiente de un despliegue. |
| Vídeo | Reproducción MP4 real, pausa y reanudación, 24 s en ambos tamaños. 1280 × 720 y 540 × 960. En móvil, movimiento reducido dejó el vídeo en pausa. |
| Navegación | Menú, cierre con Escape, catálogos y fichas directas. |
| Catálogos | Doce fichas de cada clase, filtro Ibiza y filtro Superyate. Los demás filtros comparten el predicado de catálogo. |
| Galería y favoritos | Cambio de foto y persistencia de favorito después de recargar. |
| Formularios | Solicitud de villa y vuelo con datos de prueba. Los resúmenes confirmaron que no se enviaba ninguna comunicación. |
| Idiomas | Cambio de español a inglés y persistencia al recargar. |
| Concierge | Tres sugerencias de catálogo con los valores iniciales de prueba. |
| Administración | Alta de ficha, persistencia, navegación a la ficha creada y restauración del catálogo. |
| Mapas | Selección de Ibiza, Leaflet con seis marcadores y retorno al listado. Las teselas se sustituyeron por imágenes locales durante la prueba automatizada. |
| Responsive | Seis rutas sin desbordamiento horizontal en la emulación de 390 × 844. |
| Consola | Sin errores en el recorrido de pruebas en escritorio. |
| Capturas | Portada real en escritorio y móvil con el vídeo en reproducción, incluidas en la entrega. |

## Lighthouse

Lighthouse 13.6.0 en **portada local**, perfil móvil y limitación simulada. Son mediciones de laboratorio y pueden variar según dispositivo, red y alojamiento.

| Métrica | Resultado |
|---|---:|
| Rendimiento | 94/100 |
| Accesibilidad | 100/100 |
| Buenas prácticas | 100/100 |
| FCP | 1,11 s |
| LCP | 3,08 s |
| CLS | 0,00 |
| TBT | 10 ms |

El LCP quedó por encima del objetivo orientativo de 2,5 s. INP de campo requiere tráfico real. Una puntuación automatizada de accesibilidad no equivale a una auditoría WCAG completa.

## Límites de la entrega

- Se optó por JavaScript modular, CSS y APIs del navegador. La compilación no necesita React, TypeScript, Tailwind ni GSAP. La entrada tiene revelado de titular, animaciones por scroll, menú animado y galería horizontal. El parallax avanzado, las transiciones completas entre páginas y el cursor personalizado quedan fuera de esta versión.
- El contenido interactivo requiere JavaScript. Cada ruta conserva título, información introductoria y enlaces principales como alternativa estática.
- Parte de las imágenes ilustrativas y de las descripciones se comparten entre fichas. El panel gestiona imágenes incluidas y servicios de ejemplo. La gestión operativa de solicitudes, la subida de archivos y la traducción automática quedan para la ampliación.
- Se comprobó Chromium. Queda verificar Safari y Firefox en dispositivos reales, la entrega de teselas externas y el WebM como alternativa bajo un servidor público. Los enlaces a fichas nuevas del panel dependen del catálogo almacenado en el navegador que las creó.
- El repositorio remoto, el dominio de demostración y el acceso restringido quedan pendientes de autenticación en GitHub y Cloudflare. El sitio compilado aplica noindex. No incluye una protección de acceso del proveedor.
- **Gasto adicional de esta ejecución: 0 €.** Las operaciones realizadas consistieron en desarrollo, compilación y pruebas locales, y en descargas de recursos disponibles sin compra. No hubo pagos, altas de planes ni dominios registrados.
