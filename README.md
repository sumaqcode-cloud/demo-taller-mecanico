# Plantilla de taller mecánico

Landing page estática para GitHub Pages, desarrollada con HTML, CSS y JavaScript puro.

## Personalización rápida

1. Abre `config/site-config.js` y cambia los datos de AUTO SERVICE: nombre, teléfono, WhatsApp, correo, dirección, textos, servicios y galería.
2. En `config/site-config.js`, pega en `mapEmbedUrl` el enlace de **insertar mapa** de Google Maps con la ubicación real del taller (se muestra en la sección "Ubicación").
3. Coloca las fotos dentro de `asset/images/` usando las rutas escritas en `gallery`.
4. Para reemplazar los bloques principales, agrega estas imágenes y cambia en CSS el fondo de `.hero-art` y `.about-image`:
   - `asset/images/hero/hero.jpg`
   - `asset/images/about/workshop.jpg`
5. Abre `index.html` con Live Server para una vista previa local.

## Publicar en GitHub Pages

Sube estos archivos a un repositorio de GitHub. En **Settings → Pages**, selecciona la rama principal y la carpeta `/ (root)`. GitHub mostrará la dirección pública al terminar el despliegue.

No requiere compilación, frameworks ni backend. El formulario abre WhatsApp con los datos del cliente.
