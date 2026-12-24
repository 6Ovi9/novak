# NOVAK3D — Web estática multipágina (`novak3d.tech`)

Web estática ultrarrápida para GitHub Pages (sin build ni dependencias externas), en español e inglés (`EN`/`ES` sin cookies) y con analítica ligera **GoatCounter** (`https://novak3d.goatcounter.com/count`) integrada en todas las páginas.

## Estructura limpia de `web/`

```text
web/
├── index.html            # Portada general (escaparate con las 4 puertas + cómo pedir + FAQ)
├── proyectos/index.html  # Subpágina 01: Impresión 3D, Diseño CAD, PCBs y Resina
├── repuestos/index.html  # Subpágina 02: Reparación y réplica de piezas de plástico rotas
├── magic/index.html      # Subpágina 03: Deck Boxes Magic / TCG (desde 8,99 €) y Rol
├── regalos/index.html    # Subpágina 04: Regalos a medida, trofeos, placas, lámparas y litofanías
├── aviso-legal.html      # Aviso legal y privacidad
├── 404.html              # Página de error personalizada
├── CNAME / .nojekyll / robots.txt / sitemap.xml
└── assets/
    ├── brand/            # icon.svg, banner.svg, banner-movil.svg, apple-touch-icon.png, og-image.png
    ├── catalogo/         # Fotos .webp editadas del catálogo real
    ├── css/style.css     # Estilos compartidos
    ├── fonts/            # Space Grotesk y JetBrains Mono locales (.woff2)
    └── js/main.js        # Idioma, lightbox y carga diferida bajo demanda de galerías
```

## Galerías desplegables bajo demanda (0 bytes hasta abrir)

- Las imágenes de las galerías usan `data-src` en lugar de `src`: **no se descarga ni un solo byte de fotos al abrir la página** (~40 KB de carga inicial instantánea).
- Solo cuando el visitante pulsa **`+ Ver fotos...`**, `assets/js/main.js` descarga esa galería en concreto (en lotes automáticos de 8 fotos, mostrando botón *«Cargar más fotos»* si en el futuro añades decenas de imágenes en una misma categoría).
- **Cómo activar las galerías cuando termines de editar las fotos:**
  1. Guarda tus `.webp` editados en `web/assets/catalogo/` siguiendo `../fotos/instrucciones_edicion.txt`.
  2. Abre `web/assets/js/main.js` y en la **línea 3** cambia `const FOTOS_ACTIVAS = false;` por **`const FOTOS_ACTIVAS = true;`**. *(Para previsualizarlas antes sin activarlas en público, añade `?proyectos=1` a cualquier URL).*
