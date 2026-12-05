# Invitación digital de XV años premium · MSTech Digital

Demostración para el Salón La Ezcondida. Sitio estático: HTML5, CSS3 y JavaScript puro, sin backend, sin base de datos y sin dependencias.

## Estructura

```
index.html            Estructura (orden de las secciones y pestañas)
config.js             ← TODO lo personalizable
assets/css/styles.css Diseño
assets/js/app.js      Lógica (sobre, partículas, música, anillos, carrusel, confirmación)
assets/fonts/         Tipografías locales (licencia SIL OFL)
assets/audio/         Música original
assets/img/           Favicon e imágenes locales
vercel.json           Caché para Vercel
.htaccess             Caché y compresión para Hostinger (Apache)
```

## Crear una nueva invitación

Edita solo `config.js`:

| Qué cambiar | Clave |
|---|---|
| Nombre, título e inicial del sello | `quinceanera` |
| Fecha y hora (cuenta regresiva) | `fecha`, `fechaTexto`, `fechaCorta` |
| Colores | `colores` |
| Foto principal | `portada.foto` |
| Mensaje de bienvenida | `bienvenida` |
| Agradecimiento a los papás y padrinos | `padres` |
| Galería | `galeria` |
| Ceremonia religiosa y recepción (+ Google Maps) | `ceremonia`, `recepcion` |
| Itinerario | `itinerario` (iconos: church, glasses, crown, dinner, cake, music) |
| Código de vestimenta | `vestimenta` |
| Sugerencia de regalos | `regalos.opciones` |
| WhatsApp para confirmar | `rsvp.whatsapp` (ej. `5213312345678`) |
| Música | `musica.archivo` |

- Si un bloque queda vacío, su sección se oculta automáticamente.
- La barra inferior se arma con las secciones que tienen `data-nav` en `index.html`.
- Con `demo: false` desaparece la etiqueta de demostración.

### Fotografías

Las fotos de la demo son de Unsplash (licencia de Unsplash, uso comercial permitido) y se sirven optimizadas desde su CDN.
Para una clienta real, coloca sus fotos en `assets/img/` (WebP, 1600 px de lado mayor, calidad 75–80) y usa la ruta en `config.js`.
Si una foto no carga, se muestra un fondo rosado con la inicial en su lugar.

### Ubicación del Salón La Ezcondida

La dirección oficial no está incluida. `recepcion.mapa` abre por ahora una búsqueda en Google Maps; reemplázala por el enlace oficial cuando se confirme.

### Confirmación por WhatsApp

Con `rsvp.whatsapp` vacío (modo demo) no se envía a ningún número: WhatsApp pide elegir el contacto.

### Música

`assets/audio/vals-de-cristal.mp3` es un vals original (celesta y piano) compuesto y sintetizado para MSTech Digital, sin muestras de terceros, así que se puede usar libremente.

## Publicar

**Vercel:** arrastra la carpeta a vercel.com/new, o ejecuta `npx vercel` dentro de ella (Framework: *Other*, sin compilación).
**Hostinger:** sube el contenido de la carpeta a `public_html`.

---
Diseñado y desarrollado por **MSTech Digital** · https://mstech-digital.com
