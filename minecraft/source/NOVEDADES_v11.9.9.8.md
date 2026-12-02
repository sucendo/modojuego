# 11.9.9.8 — Optimización hidráulica conservativa

- El solver conserva exactamente el mismo paso de 0,1 s, orden de aristas, límites de caudal y contabilidad. Sustituye mapas y objetos temporales de cada propuesta por buffers numéricos reutilizables, indexados al reconstruir la topología.
- Las ocho iteraciones de presión sólo recorren cavidades llenas; la relajación de lagos se omite si no hay agua de tipo lago u oasis. Historial de cascadas a cero no mantiene activa una cuenca seca.
- Las columnas descargadas sin entradas conocidas dejan de asignar arrays vacíos en cada paso. Se evita un recorrido redundante para contarlas. Se cachean consultas de agua superficial durante un paso de cavidades y patrones visuales de goteo por emisor.
- Diagnóstico desglosado: basinDiscovery, basinTopologySources, basinSolve, basinPresentation. Los tiempos se solapan con basinStep.
- Sin cambios de guardado, frecuencia de simulación, límites de nodos, fuentes, filtraciones ni distancia gráfica. La simulación por niveles temporales y una optimización de geometría quedan pendientes: se prioriza una optimización equivalente antes de cambiar la dinámica del agua.
