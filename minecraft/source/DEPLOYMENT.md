# Publicación de Minecraft.js

El sitio completo del repositorio debe utilizar **Settings → Pages → Build and deployment → Source: GitHub Actions**, no Deploy from a branch.

El workflow `.github/workflows/static.yml` compila y valida Minecraft, copia la distribución recién generada al sitio completo, comprueba que main no haya avanzado, publica el artefacto y compara el HTML y los recursos de entrada servidos públicamente con los bytes de esa compilación.

Cuando Pages utiliza Actions, no se crea una rama de sincronización de archivos compilados; el código fuente es la única fuente de la compilación publicada. Si Pages sigue configurado desde rama o no se puede comprobar el modo, el workflow conserva la rama de recuperación y emite una advertencia. En ese caso no se garantiza que una publicación antigua no sustituya la nueva.

Las modificaciones de los ajustes de Pages requieren permisos administrativos o de mantenimiento. No cambiar el directorio ni el dominio del sitio. No borrar las partidas almacenadas en el navegador para actualizar el juego.
