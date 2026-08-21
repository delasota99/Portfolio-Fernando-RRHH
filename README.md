# Portfolio de Fernando de la Sota Escriche

Sitio estático (HTML/CSS/JS puro, sin dependencias ni build). Se puede publicar
gratis con **GitHub Pages** en unos 5 minutos.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `portfolio` (puede ser público).
2. Sube estos tres elementos manteniendo la misma estructura de carpetas:
   - `index.html`
   - `css/style.css`
   - `js/data.js`
   - `js/script.js`
   - `README.md` (opcional, no afecta a la web)
3. En el repositorio, ve a **Settings → Pages**.
4. En "Build and deployment" → "Source", elige **Deploy from a branch**.
5. En "Branch", selecciona `main` y la carpeta `/ (root)`. Guarda.
6. Espera 1-2 minutos. GitHub te dará una URL del tipo:
   `https://tu-usuario.github.io/portfolio/`

Si más adelante quieres un dominio propio (ej. `fernandodelasota.com`), en el
mismo apartado "Pages" hay un campo "Custom domain" — pero no es necesario
para empezar.

## Cómo editar el contenido

Todo el texto editable está en **`js/data.js`**, separado del diseño y de la
lógica. No hace falta tocar HTML ni CSS para:

- Añadir o modificar una experiencia → edita el array `TIMELINE`.
- Añadir o modificar un proyecto → edita el array `PROJECTS`.
- Ajustar las etiquetas de especialización → edita `SKILL_TAGS_BY_ROLE`.

Cada objeto tiene comentarios explicando qué es cada campo. Guarda el archivo,
haz commit y push, y GitHub Pages se actualiza solo en 1-2 minutos.

## Contenido y enlaces — ya cerrados y verificados contigo

- CV en PDF, LinkedIn e Instagram: enlaces reales, confirmados.
- Trayectoria, proyectos y la sección "Trayectoria en Igualdad": contenido
  verificado contigo entrada por entrada (fechas, cifras, simultaneidad
  Liptosa/AFTOS, cierre concursal de Small World, etc.).
- Las únicas cifras con margen de aproximación son las que tú mismo marcaste
  como tal: "cerca de 200 personas" en el cierre de Small World y "cerca de
  30 clientes" en Business Consulting Siglo XXI — están redactadas así a
  propósito, sin fingir una precisión que no tienes.

Si en el futuro cambias de empresa o quieres afinar alguna cifra, recuerda
que todo el contenido editable vive en `js/data.js` (ver más abajo).

## Estructura de archivos

```
portfolio/
├── index.html          → estructura y textos fijos (hero, sobre mí, contacto)
├── css/
│   └── style.css        → todo el diseño visual
├── js/
│   ├── data.js          → contenido editable (trayectoria, proyectos, tags)
│   └── script.js        → lógica: filtros, animaciones, contadores
└── README.md
```
