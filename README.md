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

## Paquetes web de YourDesignGPT

Cada paquete tiene un **pago único de desarrollo** y una **cuota anual fija**. Importes sin IVA.

| Paquete | Desarrollo | Cuota anual | Qué incluye |
|---|---:|---:|---|
| **Esencial** | **899 €** | **120 €/año** | Hasta 5 páginas en español, diseño móvil, galería, formulario, enlace a WhatsApp y SEO básico. La cuota cubre el dominio, el servidor y los servicios incluidos en la web. |
| **Profesional** | **1.499 €** | **199 €/año** | Todo lo de Esencial, más versión en inglés, vídeo de portada montado a medida y catálogo con filtros de hasta 12 fichas iniciales. La cuota cubre el dominio, el servidor y los servicios del catálogo y los formularios. |
| **Premium** | **1.999 €** | **299 €/año** | Todo lo de Profesional, más hasta 24 fichas iniciales, favoritos, mapa, panel de edición y solicitudes con fechas y preferencias. La cuota cubre el dominio, el servidor, la base de datos del catálogo y los servicios incluidos. |

La cuota anual se aplica desde el primer año y cubre la infraestructura que necesita cada paquete. Las integraciones a medida, como reservas en tiempo real, pagos y sincronización con un CRM externo, se presupuestan aparte.

### ¿Cuánto valdría MAISON?

**MAISON encaja en el paquete Premium: 1.999 € de desarrollo + 299 €/año. El total del primer año sería 2.298 € sin IVA.**

El vídeo cinematográfico de 24 segundos se montó para la demo con clips licenciados y tiene versiones adaptadas a escritorio y móvil. El vídeo a medida entra desde Profesional. MAISON encaja en Premium porque también incluye 24 fichas de villas y embarcaciones, dos idiomas, filtros, favoritos, mapa, asistente concierge y panel de edición.

La demo publicada usa datos ficticios y guarda los cambios del panel en el navegador. La base de datos y el acceso seguro al panel corresponden a la implementación Premium para el cliente.

## Archivos complementarios

- `AUDITORIA.md` — referencia, decisiones y límites de verificación.
- `RECURSOS.md` — inventario de medios, fuentes y licencias.
- `PRUEBAS.md` — resultados reproducibles y cuestiones pendientes.
- `scripts/check.py` — prueba de navegador con Playwright para Python. Requiere Chromium. Se puede indicar el binario con `MAISON_CHROME`.
- `scripts/montage.sh` — montaje reproducible si se descargan previamente los MP4 de origen con los nombres indicados.
