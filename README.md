# VELORA AI — prototipo inicial

Este paquete contiene la primera interfaz instalable tipo PWA de VELORA AI.

## Qué funciona en este prototipo
- Interfaz adaptable a teléfonos Android.
- Navegación entre descubrir, conversaciones y crear personaje.
- Crear personajes y guardar sus perfiles en el almacenamiento local del navegador.
- Conversación de demostración y almacenamiento local del historial.
- Manifest y service worker para instalación como aplicación web progresiva.

## Qué todavía NO está implementado
- No hay conexión real a un modelo de inteligencia artificial: las respuestas del chat son simuladas.
- No hay generación real de imágenes.
- No hay sincronización entre dispositivos ni memoria semántica avanzada.
- No es un APK nativo; es una PWA que se puede instalar desde el navegador una vez publicada con HTTPS.

## Publicar desde el teléfono
Puedes subir los archivos de esta carpeta a un repositorio GitHub y activar GitHub Pages desde Settings > Pages, seleccionando Deploy from a branch y la rama principal con carpeta /(root). Abre la URL HTTPS que GitHub Pages te proporcione en Chrome Android y usa el menú ⋮ > Añadir a pantalla de inicio / Instalar aplicación.

La integración de IA local y de proveedores externos se debe añadir en una fase posterior. No introduzcas claves privadas de API en archivos públicos ni en el código del navegador.
