# 11.9.6 — Consolidación del agua (candidata)

- La cuenca completamente seca evita el cálculo del grafo; una fuente o un nuevo aporte la reactiva en el siguiente paso.
- Se omiten aristas sin volumen disponible. No se modifican las ecuaciones de caudal, las pérdidas, los límites del mar ni la propiedad de las cascadas bajo puentes.
- El agua desplazada atrapada conserva su volumen sin reconstruir mallas idénticas. Sólo se marca una columna si realmente recibe agua.
- Regresiones añadidas: reactivación, agua desplazada, cascadas alimentadas durante cinco minutos y cierre de fuente en las cuatro combinaciones de cubierta.
- El formato de guardado y la generación del mundo no cambian. Publicación condicionada a pruebas y compilación.
