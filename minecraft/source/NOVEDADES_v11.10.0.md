# 11.10.0 — Rendimiento PC y móvil

- Generación de terreno cooperativa por columnas y lotes de matrices, con presupuesto objetivo de 4–5 ms por oportunidad de ejecución.
- Chunk oculto hasta finalizar; se conserva generación síncrona del chunk que sostiene al jugador.
- Recorrido directo de arrays tipados para ocultación de bloques, preservando geometría y transparencia.
- Cancelación de generación parcial al cambiar de mundo o descargar chunks.
- Diagnóstico F3: tiempo por etapa y número de chunks en construcción.
- Sin cambios de calidad gráfica, semilla, física del agua ni formato de guardado.
- Algunas etapas (geometría de agua, reconciliación hidráulica y chunk central) siguen siendo atómicas.
