# Validación 11.9.9.15.6.3 — 3 de diciembre de 2026

Resultado: **602 pruebas pasadas, 0 fallidas, 0 omitidas**. Suite Node completa en 7,66 s. Compilación Vite 4.4.9 correcta en 3,21 s. `git diff --check` correcto. Vite avisa de bundles mayores de 500 kB; no se ha ocultado el aviso.

La versión de partida 15.6.1 pasó 583 pruebas y Vite. El checkpoint 15.6.2 pasó 592 pruebas y Vite.

La suite incluye los nuevos módulos de evolución, entorno regional, lava e integración real de World/WorldChunk/Three.js. La integración usa un stub de carga de imágenes, sin GPU; **no equivale a validación visual**. JSON formato 25, importación en slot independiente y conservación de versiones y registros regionales están cubiertos por pruebas.

Benchmark sintético de agua (4096 columnas, 8192 nodos, 100 pasos, entorno Node):

| Referencia | Publicación inicial | Actualización media | Reconstrucciones |
| --- | ---: | ---: | ---: |
| Estable 15.5 (`51b73f48`) | 51,58 ms | 18,21 ms | 28 |
| Código 15.6.3 | 21,71 ms | 16,93 ms | 28 |

Ambas ejecuciones terminan con el mismo volumen: 8189,023200000724. Una sola ejecución secuencial no permite concluir una mejora general: influyen el calentamiento de JIT y la máquina. Estos tiempos tampoco certifican rendimiento móvil; el coste del caso sintético sigue siendo significativo.

Reproducción desde `minecraft/source`:

```sh
npm ci
npm test
npm run build
node benchmarks/waterPerformance.mjs
```

Compilación generada en `dist/`; la distribución alojada no se actualiza. No se ha abierto, importado ni modificado ninguna partida real. Las pruebas utilizan fixtures y mundos sintéticos.

**Publicación bloqueada.** Faltan pruebas visuales, PC/móvil reales, continuidad física de lava desde chunks no cargados, balance hídrico regional completo, conexión global de cuencas y acuíferos, variación visible en todos los ríos y recorrido completo de exportación/importación en la interfaz. Lista y alcance completos en `NOVEDADES_v15.6.3.md`. PR #234 debe permanecer como borrador; no iniciar 15.7.
