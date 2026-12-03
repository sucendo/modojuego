# 15.6.8 — Costras y persistencia ambiental
- Costras regionales fraccionarias: selección por caja real, colisión parcial, retirada con pico y contabilidad exacta. Los datos antiguos se leen sin cambiar el formato 29. No se entrega un bloque entero por una fracción; bloques de basalto y obsidiana completos mantienen sus herramientas y drops existentes.
- Cámaras naturales calientes de procesos 2/3: no se solidifican por reposo y las fracciones antiguas en su interior pueden recalentarse cuando no hay agua. Se mantiene la recarga profunda finita de procesos 3. No se perforan volcanes antiguos automáticamente: evolución por mundo sigue siendo explícita.
- Agua ambiental y nieve: capacidad de historial 65536 cada una, preservando registros secos y nieve remota. Suelo/acuífero/ceniza conservan límites anteriores. No se eliminan marcadores de cavidades secas; esto amplía capacidad, no comprime los datos ni garantiza una mejora de FPS. En el nuevo límite no se admiten más registros hasta liberar capacidad.
- Pendiente validar GPU/móvil y una copia de partida real. No se ha modificado la partida original.

- Índice espacial de nieve y ceniza por chunk: solo se consultan los cargados para construir mallas; diagnóstico de ocupación y número de registros secos/costras. La partida exportada no se incorpora al repositorio.
