# 21.8.4.2 — Registro regional de fuentes luminosas

Esta fase añade una consulta independiente del render y del bucle de juego.
`collectVoxelLightSources(world, bounds)` devuelve una fotografía actual del
registro en coordenadas mundiales enteras, con límites inclusivos. El tamaño
máximo es de 65 536 celdas (igual que el núcleo 21.8.4.1); se omiten chunks
no cargados y niveles fuera de la altura del mundo. No se crean chunks.

- Antorchas: ID 21, leído directamente del voxel aunque no tenga malla.
- Lava clásica: columnas líquidas reales; se excluye lava enfriada.
- Lava regional: capas estáticas que no pertenecen al runtime y capas
  dinámicas (incluidas las apiladas y caídas); se excluyen costras y bandas
  inválidas. Solo se registran celdas con más de 0,025 de intervalo líquido
  no cubierto por agua y compatibles con la apertura del motor (IDs 0, 9, 21).
- Cavidades del modelo ambiental: se consulta el volumen líquido actual de lava,
  solo si pertenece al chunk cargado, sin cambiar el modelo.
- Una entrada por coordenada, con `key, x, y, z, kinds, rgb, intensity`.
  La deduplicación combina máximos por canal y la intensidad es el canal
  máximo. RGB son niveles enteros 0–15 compatibles con el núcleo existente,
  no intensidades físicas de Three.js. Paleta inicial ajustable en la fase
  visual posterior.
- Resultados ordenados de forma determinista. Cada llamada reconstruye
  únicamente la región solicitada, sin cachés persistentes ni estado obsoleto.

Pruebas: detección de antorchas y lava clásica/regional, coordenadas negativas,
capas, cascadas, deduplicación, exclusión de sólidos, agua, costras y chunks no
cargados, límites, cambios entre consultas y compatibilidad con el propagador.

Fuera de alcance: conexión al bucle de juego, invalidación incremental,
propagación entre chunks, materiales, iluminación solar, cuevas y versión
pública. No hay cambios en el aspecto del juego. La siguiente fase utilizará
esta consulta como entrada del motor e integrará la política de bloques.
