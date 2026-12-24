# NOVAK3D — Web estática multipágina (`novak3d.tech`)

Web estática para GitHub Pages (sin build ni dependencias externas), con paleta oscura y acento morado Uva (`#4F2A93` / `#5E36A8` / `#AB98DA`), versiones ES/EN sin cookies y analítica ligera mediante **GoatCounter** (`https://novak3d.goatcounter.com/count`).

## Estructura de `web/`

```text
web/
├── index.html            # Portada general (muestra de trabajos + 4 accesos + pasos + FAQ)
├── proyectos/index.html  # Impresión 3D, Diseño CAD, PCBs y Resina
├── repuestos/index.html  # Reparación y réplica de piezas de plástico rotas
├── magic/index.html      # Deck Boxes Magic / TCG (desde 8,99 €) y Rol
├── regalos/index.html    # Regalos a medida, trofeos, placas, lámparas y litofanías
├── aviso-legal.html      # Aviso legal y privacidad
├── 404.html              # Página de error personalizada
├── CNAME / .nojekyll / robots.txt / sitemap.xml
└── assets/
    ├── brand/            # icon.svg, apple-touch-icon.png, og-image.png
    ├── catalogo/         # Fotos .webp del catálogo (carga diferida nativa con loading="lazy")
    ├── css/style.css     # Estilos compartidos
    ├── fonts/            # Space Grotesk y JetBrains Mono locales (.woff2)
    └── js/main.js        # Selector ES/EN, resaltado ?ref=, botón copiar correo y lightbox
```

## Galerías y fotos

- Las fotos del catálogo se muestran directamente debajo de la entradilla de cada página con `loading="lazy"` nativo y ampliación en `<dialog id="lightbox">` al pulsarlas.
- Para añadir nuevas fotos, guárdalas en formato `.webp` (`1080×1440 px` en proporción `3:4`) dentro de `assets/catalogo/` y añade su `<figure class="work-card">` en la página correspondiente.
