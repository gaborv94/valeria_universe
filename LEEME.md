# Valeria Díaz — Landing page

Abre `index.html` en el navegador (o súbela tal cual a cualquier hosting estático).

## Dónde editar todo → `js/config.js`

| Qué | Dónde en `config.js` |
|---|---|
| Nombre, rol, frase principal, descripción, frase del footer | `nombre`, `rol`, `frasePrincipal`, `descripcion`, `fraseFooter` |
| Texto "Sobre mí" (provisional) | `sobreMi` |
| Redes sociales (6) | `redes` — deja `""` y el botón muestra "Próximamente" |
| Botón de contacto | `contacto.email` (si está vacío, lleva a Instagram) |
| Fotos de portada y retrato | `imagenes.hero`, `imagenes.about` |
| Galería de personajes | `personajes` (foto, categoría, personaje, obra, descripción) |
| Sesiones fotográficas | `sesiones` |
| Detrás de cámaras (scrapbook) | `detras` |

## Cambiar las imágenes provisionales
1. Copia tus fotos a `assets/images/` (JPG/WebP, idealmente de menos de 400 KB cada una).
2. En `config.js` cambia cada `src` por la nueva ruta.
3. Pon `provisional: false` para quitar la etiqueta "Foto provisional".
4. Ajusta `ratio` ("ancho / alto", por ejemplo `"3 / 4"`) para que el recorte respete la foto.

Los personajes y la obra de origen se dejan vacíos a propósito: complétalos solo cuando estén confirmados.

## Archivos
- `css/styles.css` — sistema de diseño y maquetación · `css/animations.css` — movimiento
- `js/effects.js` — partículas y cursor · `js/gallery.js` — galería, filtros, lightbox · `js/main.js` — navegación y contenido
