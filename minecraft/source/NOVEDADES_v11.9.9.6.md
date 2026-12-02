# 11.9.9.6 — Desviación persistente de cauces

- Una edición de cauce activa una exploración dirigida aguas abajo sobre el río natural original, incluso cuando el tramo editado está seco. Cada columna adoptada conserva el volumen real y deja de regenerarse como agua procedural.
- La exploración cruza el radio local, con un máximo de ocho incorporaciones por paso y dentro del presupuesto hidráulico total. Las peticiones de chunks descargados se guardan y reanudan cuando se cargan.
- Una frontera en adopción no actúa como un manantial artificial. Las fuentes reales y las entradas no afectadas siguen funcionando. No se elimina agua arbitrariamente: los charcos y embalses pueden permanecer.
- Diagnóstico de frontera pendiente y columnas adoptadas. Guardados anteriores compatibles; nueva frontera opcional validada.
- Alcance: no se calcula el cauce desconocido sin cargar su geometría ni se elimina todo el río de golpe. Los límites de nodos y peticiones siguen aplicándose; las bifurcaciones o conexiones no identificadas por la dirección procedural pueden requerir descubrimiento local.
