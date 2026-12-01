# MAISON — Luxury Hospitality

Demostración comercial de YourDesignGPT, con marca y catálogo ficticios. El cliente puede explorar y probar el flujo completo de consulta con datos locales. Desarrollo independiente de las webs existentes.

## Probar, compilar y publicar

1. Necesitas Node.js y, para previsualizar con el comando incluido, Python 3. No hay dependencias de compilación que instalar.
2. Ejecuta `npm run build` y luego `npm run preview`. Abre [localhost:8765](http://localhost:8765/).
3. Para Cloudflare Pages, inicia sesión y crea un proyecto **Pages** con **Direct Upload**. Sube el archivo **MAISON-Cloudflare-Pages.zip** del paquete de entrega. Si partes del código fuente, genera y sube el contenido de `dist/`. La carpeta raíz de despliegue debe contener `index.html`.
4. Usa `luxury-hospitality-demo` como nombre si Cloudflare lo ofrece. Verifica inicio, enlace directo a una ficha, vídeo y cabecera `X-Robots-Tag` en la URL publicada. Para restringir el acceso, configura un control de acceso en el proveedor y pruébalo con una ventana privada antes de compartir el enlace.
5. Para GitHub, crea un repositorio independiente, preferiblemente privado, llamado `yourdesigngpt-luxury-hospitality-demo`. Publica el contenido de esta carpeta fuente, sin `dist/`. El repositorio y el despliegue requieren acceso a las cuentas correspondientes.

Cloudflare Pages Free admite hasta 20.000 archivos y 25 MiB por recurso según la [documentación de límites](https://developers.cloudflare.com/pages/platform/limits/). El alojamiento local, Node.js, Python, FFmpeg y Chromium no han supuesto cargos. No se contrató ningún servicio, dominio o licencia. GitHub y Cloudflare no han registrado acciones de creación o despliegue en esta entrega.

## Lo que se puede enseñar

| Módulo | Funcionamiento |
|---|---|
| Portada | Montaje con clips de costa, arquitectura, piscina, navegación, gastronomía y mesa de celebración. 24 s, vídeo vertical y horizontal, bucle silenciado, pausa y alternativa estática. |
| Catálogos | 12 villas y 12 embarcaciones ficticias. Filtros, ordenación, galerías, fichas, favoritos y enlaces para compartir. |
| Servicios | Aviación privada, eventos, experiencias y concierge. Formulario orientativo de vuelo y solicitudes por servicio. |
| Destinos | Seis zonas, filtrado local y mapa esquemático. Leaflet y OpenStreetMap se cargan al solicitar el mapa cartográfico. |
| Atención | Asistente guiado con propuestas según catálogo, capacidad, presupuesto, destino, fechas y preferencias. |
| Administración | Edición y creación de fichas, precio, publicación e imagen. Eliminación y restauración. Edición local de marca, servicios de ejemplo e idioma. |
| Idiomas | Español e inglés, con preferencia guardada en el navegador. Los servicios introducidos en el panel conservan el idioma en que se hayan escrito. |
| Privacidad | No hay analítica, pagos, cuentas ni almacenamiento de datos del formulario. La demo incluye noindex y avisos legales de muestra. |

## Guía del panel demo

1. Abre `/admin/` desde el pie de la página.
2. En **Nueva ficha**, elige Villas o Yates y completa nombre, ubicación, capacidad, precio, imagen y estado.
3. En **Catálogo y fotografía**, entra en **Editar** para cambiar los campos o ocultar la ficha. Las fotografías se eligen de la colección incluida. **Eliminar** pide confirmar el borrado local.
4. En **Servicios personalizados**, añade un título por línea. Se muestran en la página de Concierge.
5. En **Marca e idioma**, cambia el nombre, el descriptor o el idioma de este navegador.
6. **Restaurar demo** devuelve catálogo, marca y servicios a los valores originales. Las solicitudes que aparecen en el panel son ejemplos fijos.
7. Los cambios se conservan en el mismo navegador y origen. Las fichas creadas localmente solo existen en ese navegador. No uses el panel como almacenamiento de negocio.

## Personalización y producción

- **Marca y colección.** `config.js` define logo de texto, paleta, destinos, configuración de vídeo y catálogo. Sustituye también `mark.svg`, tipografías, poster, metadatos de `index.html` y otros recursos en `media/`. `app.js` contiene la interfaz y las cadenas ES/EN.
- **Solicitudes.** `services.js` ofrece el punto de entrada para sustituir el adaptador local por un endpoint. Añade validación de servidor, límites de frecuencia, tratamiento de datos, gestión de consentimiento cuando corresponda y entrega de correo. La opción de producción falla de forma explícita hasta que exista un adaptador real.
- **Usuarios, catálogos y panel.** Migrar el catálogo y mensajes a CSV/SQL o Supabase. Modelar listado, traducción, imagen, disponibilidad, favorito, usuario y solicitud. Implementar autenticación, permisos por rol, políticas de acceso, almacenamiento privado y copias de seguridad.
- **Reservas y cobros.** Conectar el proveedor elegido y usar su disponibilidad como fuente de verdad. Validar tarifas y disponibilidad en servidor. Para pagos, utilizar un checkout alojado, comprobación de webhooks e idempotencia. Confirmar reglas de cancelación y devoluciones con el negocio.
- **Publicación definitiva.** Sustituir identidad y datos legales, añadir URLs bilingües con canonical y hreflang, sitemap y metadatos absolutos. Retirar noindex solo con autorización. Activar integraciones con credenciales en variables del servidor.

## Precios orientativos de YourDesignGPT

Cada paquete incluye el diseño, la configuración y la puesta en marcha. El desarrollo se paga una sola vez. Los importes son estimaciones, sin IVA, para un proyecto basado en esta demo con textos y material gráfico facilitados por el cliente.

| Paquete | Desarrollo desde | Qué incluye y qué añade |
|---|---:|---|
| **Esencial** | **899 €** | Web corporativa de hasta 5 páginas en español, diseño móvil, galería, formulario de contacto, enlace a WhatsApp y SEO básico. |
| **Profesional** | **1.499 €** | Todo lo anterior, más versión en inglés, vídeo de portada con material disponible y catálogo con filtros de hasta 12 fichas iniciales. |
| **Premium** | **1.999 €** | Todo lo anterior, más hasta 24 fichas iniciales, panel con acceso seguro para editar el catálogo y solicitudes con fechas y preferencias. |

### Coste anual para el cliente

| Paquete | Dominio, alojamiento y servicios estimados | Mantenimiento opcional | Total anual con mantenimiento |
|---|---:|---:|---:|
| Esencial | 15–75 €/año · dominio y alojamiento estático | 180 €/año | **195–255 €/año** |
| Profesional | 60–180 €/año · dominio, alojamiento y servicio de formularios | 300 €/año | **360–480 €/año** |
| Premium | 150–360 €/año · dominio, alojamiento, base de datos y servicios de correo o copias | 540 €/año | **690–900 €/año** |

El mantenimiento cubre revisiones técnicas, actualizaciones y pequeños cambios dentro del alcance acordado. Sin este servicio, se aplica únicamente el coste de infraestructura y servicios contratados. El primer año se suma el desarrollo inicial. Las cifras anuales son supuestos de bajo tráfico y dependen del proveedor y del uso. Las reservas en tiempo real, los pagos, el CRM y la producción audiovisual a medida se presupuestan aparte.

### Coste interno estimado para YourDesignGPT

| Paquete | Tiempo de trabajo al año | Coste interno de mantenimiento |
|---|---:|---:|
| Esencial | 2–3 h | **70–105 €/año** |
| Profesional | 4–6 h | **140–210 €/año** |
| Premium | 7–10 h | **245–350 €/año** |

Cálculo a **35 €/h de coste interno**, con dominio, alojamiento y servicios de terceros facturados aparte al cliente. El cálculo excluye el desarrollo inicial, las incidencias extraordinarias y las ampliaciones de alcance.

## Archivos complementarios

- `AUDITORIA.md` — referencia, decisiones y límites de verificación.
- `RECURSOS.md` — inventario de medios, fuentes y licencias.
- `PRUEBAS.md` — resultados reproducibles y cuestiones pendientes.
- `scripts/check.py` — prueba de navegador con Playwright para Python. Requiere Chromium. Se puede indicar el binario con `MAISON_CHROME`.
- `scripts/montage.sh` — montaje reproducible si se descargan previamente los MP4 de origen con los nombres indicados.
