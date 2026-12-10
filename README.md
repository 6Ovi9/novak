# NOVAK3D — Web estática

Landing estática lista para GitHub Pages (sin build ni dependencias externas). Español como idioma principal y detección automática de inglés cuando el idioma principal del navegador está en inglés (con selector manual `EN`/`ES` en el pie de página, sin cookies ni `localStorage`).

## 1. Activar GitHub Pages

1. Sube el contenido de esta carpeta `web/` a la raíz de la rama `main` del repositorio (`https://github.com/6Ovi9/novak`).
2. En GitHub abre **Settings → Pages → Build and deployment**.
3. En **Source** elige **Deploy from a branch**, selecciona la rama `main` y la carpeta **`/ (root)`**, y guarda.

## 2. Placeholders por rellenar (`<!-- RELLENAR -->`)

- **`index.html` (sección `#proyectos`, 6 figuras)**:
  - `alt="[DESCRIPCIÓN DE LA PIEZA]"`
  - `[TÍTULO DE LA PIEZA]`
  - `[MATERIAL · TIPO]` (por ejemplo, `PETG · MECÁNICA`)
  - Opcional: si quieres traducir al inglés el título y la etiqueta de un proyecto al activar `EN`, añade `data-en="..."` al `<span class="work-title">` y `<span class="work-tag">` correspondientes.

## 3. Cómo añadir una foto en «Proyectos»

1. Guarda las imágenes en `img/` con los nombres exactos:
   - `img/trabajo-1.jpg`
   - `img/trabajo-2.jpg`
   - `img/trabajo-3.jpg`
   - `img/trabajo-4.jpg`
   - `img/trabajo-5.jpg`
   - `img/trabajo-6.jpg`
2. Usa proporción **4:3** (recomendado **1200 × 900 px**, JPG optimizado < 200 KB). Mientras falte una foto, la web muestra automáticamente el recuadro `FOTO PENDIENTE`.
