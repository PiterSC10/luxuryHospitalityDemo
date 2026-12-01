# Auditoría pública de Meraki Hospitality

**Fecha de revisión** 1 de diciembre de 2026  
**Sitio** [merakihospitality.es](https://merakihospitality.es/)

## Arquitectura comercial

Meraki presenta servicios de hospitality en Ibiza. La portada conecta la propuesta con casas, barcos, eventos, vuelos y concierge. La navegación combina categorías de negocio con una llamada general a consultar. El cliente puede caracterizar su petición antes de contactar, lo que reduce la ambigüedad sobre zona, tamaño del grupo, fecha y servicio.

| Superficie | Confirmado en el contenido público | Aplicación en MAISON |
|---|---|---|
| Inicio | Titular editorial, vídeo, CTA de consulta, escaparates de casas y barcos, mapa por zonas, bloques de servicio | Portada propia, dos CTAs principales, vídeo licenciado y presentación geográfica del Mediterráneo |
| Casas | Catálogo de nueve registros visibles, capacidad y zona. Interfaz de filtro por personas, zona, presupuesto semanal y mes | Doce fichas ficticias, precios nocturnos orientativos, filtros por fechas, equipamiento y precio |
| Barcos | Catálogo de siete registros visibles, tipo de barco, puerto, eslora y grupo. Controles por personas y duración | Doce embarcaciones ficticias con filtros por presupuesto, capacidad, tipo y eslora |
| Eventos | Propuesta de bodas, cumpleaños y cenas, galería editorial y CTA | Galería y formulario de solicitud local |
| Jets | Fotografía editorial, destinos de origen y duraciones aproximadas hacia Ibiza, CTA de solicitud | Simulación de itinerario, pasajeros, fechas, tipo de trayecto y aeronave |
| Servicios | Reservas de mesa y club, traslados y seguridad, con enlaces de solicitud. Contacto público por teléfono, correo y WhatsApp | Concierge con seis servicios, asistente guiado y solicitudes de ejemplo |

Fuentes: [Inicio](https://merakihospitality.es/), [Casas](https://merakihospitality.es/casas), [Barcos](https://merakihospitality.es/barcos), [Eventos](https://merakihospitality.es/eventos), [Jets](https://merakihospitality.es/jets), [Servicios](https://merakihospitality.es/servicios).

## Implementación pública visible

- **Vídeo.** El HTML declara autoplay silenciado, reproducción en línea, precarga de metadatos y poster WebP. Incluye fuentes verticales 9:16 hasta 767 px y horizontales 16:9, con alternativas WebM y MP4. Existe un control de pausa visible en el contenido accesible. La reproducción y las transiciones exactas no se pudieron observar en el navegador de esta auditoría.
- **Dirección visual.** El CSS público declara azul marino, crema, tinta y arena, junto con Switzer, Playfair Display y Cormorant. El catálogo usa fotografía editorial y encabezados breves. El CSS contiene media queries, scroll-snap, clipping, reglas para movimiento reducido y keyframes. La presencia de estas reglas no confirma cómo se ejecuta cada efecto ni el uso de una biblioteca de animación determinada.
- **SEO.** Se observaron títulos y descripciones por página, Open Graph, una imagen social, hreflang ES/EN y tipos de datos estructurados como TravelAgency y WebSite.
- **Cartografía y contacto.** La portada presenta selección por zonas con atribución a OpenStreetMap. Las páginas publican contacto directo y enlaces a WhatsApp. No se enviaron formularios ni se probaron flujos de reserva reales.
- **Límites de verificación.** El HTML y CSS públicos se recuperaron correctamente. El navegador de pruebas no logró abrir el sitio de referencia. Los márgenes renderizados, el comportamiento de menús, galerías, fichas individuales, controles de filtro, formularios, parallax, consola y tiempos reales de carga de Meraki quedan sin verificar. No se midió su accesibilidad con herramientas automáticas. No se reutilizó su código, texto, imagen, vídeo ni marca.

## Decisiones de diseño de MAISON

La demo usa verde bosque, marfil y champán, tipografía editorial, fotografía a sangre y un montaje propio de 24 s. Se mantienen los conceptos transferibles de la referencia, como ofrecer distintas vías de entrada al catálogo, vídeo adaptado a la orientación y una solicitud clara en cada servicio. La información de negocio se simula de forma local para comunicar al cliente el funcionamiento sin recopilar información real.
