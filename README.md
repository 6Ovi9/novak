# NOVAK3D — Web estática (`novak3d.tech`)

Landing estática lista para GitHub Pages (sin build ni dependencias externas). Español como idioma principal (protegido frente a rastreadores como Googlebot) y detección automática de inglés en móviles configurados en inglés, con selector manual `EN`/`ES` en el pie de página sin cookies ni `localStorage`.

## 1. Activar GitHub Pages

1. El contenido de esta carpeta `web/` vive en la raíz de la rama `main` de `https://github.com/6Ovi9/novak` con dominio personalizado `novak3d.tech` (`CNAME`).
2. En **Settings → Pages**: rama `main` / `/ (root)` y **Enforce HTTPS** activado.

## 2. Activar la galería de «Proyectos» cuando tengas las fotos

La sección `#proyectos` y su enlace en la barra superior tienen puesto el atributo `hidden` para no mostrar huecos vacíos en producción. Cuando añadas tus fotos en `img/`:

1. En `index.html`, quita `hidden` del enlace `<a class="nav-link" href="#proyectos" hidden ...>` y de `<section id="proyectos" class="section container" hidden ...>`.
2. En las figuras de `#proyectos`:
  - Cambiar `src="img/trabajo-N.jpg"` por el archivo `.webp` descriptivo (ej. `img/soporte-impresion-3d-pla-cf.webp`).
  - Rellenar `alt` descriptivo (ej. `alt="Soporte técnico impreso en 3D en PLA-CF a medida"`).
  - Rellenar `[TÍTULO DE LA PIEZA]` y `[MATERIAL · TIPO]` (ej. `PLA-CF · MECÁNICA`).
  - Opcional: añadir `data-en="..."` en `.work-title` y `.work-tag` para su traducción al inglés.

## 3. Cómo exportar las fotos (Canon 60D)

1. Exporta en formato **WebP**, proporción **4:3** (**1200 × 900 px**), calidad ~80 % (**< 150–200 KB** por foto).
2. Usa nombres de archivo descriptivos con guiones (nada de `IMG_1234.jpg`) dentro de `img/`. Mientras falte un archivo, la tarjeta muestra `FOTO PENDIENTE`.
