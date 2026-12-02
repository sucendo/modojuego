# 11.9.9.14.2 — Optimización hidráulica y ambiental
- Acceso a los registros de agua por índice de columna, sin reconstruir el índice global durante la activación cuando ya está disponible.
- Cachés temporales de consultas de chunks, ríos naturales y velocidades compartidas durante una sola pasada. No retienen datos entre pasos y no invalidan la continuidad de las fuentes.
- Las entradas de nieve se agrupan cada 0,45 s en condiciones normales. Las ediciones y la carga/descarga de chunks mantienen prioridad; el aplazamiento frente al agua se limita para evitar inanición.
- Sin cambios en la frecuencia del solver, geometría del terreno, volúmenes guardados, datos de continuidad ni calidad de las cascadas.
- Tres pruebas unitarias adicionales. Referencia Samuland v11.9.9.12: 22,43 FPS, p95 91,5 ms y 53 parones >100 ms; pendiente comparación en el mismo equipo y recorrido.
- La división del solver en tareas, la reducción de nodos físicos y la optimización del snapshot quedan pendientes. No se eliminan registros vacíos.
