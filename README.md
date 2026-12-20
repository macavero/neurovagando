# Neurovagando

Sitio estático bilingüe (ES/EN) de divulgación científica. No requiere Node, una base de datos, dependencias externas ni un dominio comprado. Funciona en GitHub Pages.

## Vista previa
Abre `index.html` en un navegador. Conserva todos los archivos y la carpeta `assets` en la misma ubicación.

## Publicar gratis en GitHub Pages

1. Inicia sesión en GitHub como `macavero`.
2. Crea un repositorio **público** llamado `neurovagando`. Si ya existe, no lo sobrescribas: revisa su contenido primero.
3. Descomprime el ZIP. Sube a la raíz del repositorio **el contenido** de la carpeta, incluyendo `index.html`, `styles.css`, `content.js`, `app.js`, `.nojekyll`, `README.md` y `assets/` con sus imágenes. No subas el ZIP como un único archivo.
4. En la pestaña **Settings > Pages**, selecciona **Deploy from a branch**, rama **main** y carpeta **/(root)**. Guarda.
5. Espera a que el estado del despliegue sea correcto. GitHub mostrará la dirección pública. Con el repositorio `neurovagando` del usuario `macavero`, normalmente será `https://macavero.github.io/neurovagando/`.

Si prefieres publicar en la raíz `https://macavero.github.io/`, el repositorio debe llamarse exactamente `macavero.github.io`. Comprueba que no exista antes.

Documentación oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Actualizar el contenido
Todos los textos modificables están en `content.js`. Los enlaces de contacto se editan en la sección `contact`; por ejemplo, puedes incorporar un correo público, Calendly o WhatsApp en los campos vacíos. No incluyas datos privados.

- **Artículos:** en `posts`, duplica el objeto de un artículo y asigna un ID único. Escribe los títulos, resúmenes, categorías y cuerpos en español (`es`) e inglés (`en`). El cuerpo admite párrafos separados por líneas en blanco y subtítulos mediante `## Título`. Usa `draft: true` cuando aún esté en revisión (será visible con etiqueta Borrador); cuando quieras ocultar una entrada, retírala del arreglo hasta que esté lista.
- **Galería:** agrega la imagen en `assets/` y una entrada en `gallery` con nombre de archivo, título, descripción y texto alternativo en cada idioma.
- **Servicios:** edita el arreglo `services`. Son descripciones informativas con enlaces a la página de contacto; el sitio no procesa pagos.
- **Recursos:** edita `resources` con enlaces y descripciones.
- **Textos generales e interfaz:** están en el objeto de traducción de `app.js`.
- **Diseño:** los colores, tamaños, espaciados y distribución están en `styles.css`.

GitHub Pages vuelve a publicar automáticamente cuando se guardan cambios en la fuente de publicación.

## Antes de publicar
- Revise biografía, servicios y texto del primer artículo (borrador de demostración) y las dos ilustraciones.
- Las ilustraciones actuales contienen etiquetas en español; sus descripciones y textos alternativos están traducidos.
- Los enlaces de Instagram, YouTube y LinkedIn fueron proporcionados por Camila. No se ha añadido correo o teléfono.
- Evita publicar datos privados. La web y el repositorio son públicos. GitHub Pages está pensado principalmente para portafolios y proyectos de contenido, y restringe sitios destinados principalmente a transacciones comerciales. No se procesa ningún pago en Neurovagando.
- Las ilustraciones se mantienen como archivos propios del proyecto; no se concede automáticamente una licencia de reutilización comercial a visitantes.
