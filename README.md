# NOVAK3D — Web estática multipágina (`novak3d.tech`)

Web estática para GitHub Pages (sin build ni dependencias externas), con paleta oscura y acento morado Uva (`#4F2A93` / `#5E36A8` / `#AB98DA`), SEO local/orgánico estructurado (`LocalBusiness`, `Service`, `BreadcrumbList` y `FAQPage` en JSON-LD), versiones ES/EN sin cookies (español canónico por defecto) y analítica ligera mediante **GoatCounter** (`https://novak3d.goatcounter.com/count`).

## Estructura de `web/`

```text
web/
├── index.html            # Portada general (muestra + 4 servicios + pasos + FAQ + LocalBusiness JSON-LD)
├── proyectos/index.html  # Impresión 3D por encargo, modelado CAD, TFGs, PCBs, series cortas y resina
├── repuestos/index.html  # Reparación, copia CAD y fabricación de repuestos para piezas rotas
├── magic/index.html      # Deck Boxes Magic / TCG (desde unos 9 €), miniaturas en resina e insertos
├── regalos/index.html    # Regalos en 3D: trofeos, lámparas con foto (litofanías), placas y llaveros
├── aviso-legal.html      # Aviso legal y privacidad (noindex, follow)
├── 404.html              # Página de error personalizada (noindex)
├── CNAME / .nojekyll / .gitignore / robots.txt / sitemap.xml
└── assets/
    ├── brand/            # icon.svg, apple-touch-icon.png (180×180), og-image.png (1200×630)
    ├── catalogo/         # Fotos .webp del catálogo (1080×1440 px, proporción 3:4)
    ├── css/style.css     # Estilos compartidos
    ├── fonts/            # Space Grotesk y JetBrains Mono locales (.woff2)
    └── js/main.js        # Selector ES/EN bajo demanda (?lang=en), resaltado ?ref=, copiar correo y lightbox
```

## Galerías y fotos

- La primera imagen superior de cada galería usa `fetchpriority="high"` para optimizar el LCP y el resto `loading="lazy"` nativo, con ampliación en `<dialog id="lightbox">` al pulsarlas.
- Para añadir nuevas fotos, guárdalas en formato `.webp` (`1080×1440 px` en proporción `3:4`) dentro de `assets/catalogo/` y añade su `<figure class="work-card">` en la página correspondiente (con `alt` en español y `data-alt-en` en inglés).
