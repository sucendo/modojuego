# 11.9.9.15.6.3 — Integración conservadora y validación automatizada

**Estado: borrador de desarrollo. No publicar. Vulcanismo e hidrografía todavía no cerrados. No se inicia 15.7.**

Continúa el checkpoint 15.6.2. El código de ambas versiones está en la rama del PR #234. El contenido alojado en `minecraft/` no se sustituye.

## Cambios

- Lava superficial y subterránea independiente en una misma coordenada. Las cámaras y los cráteres de mundos con procesos v2 se incorporan una sola vez al dominio finito; su inicialización se conserva por chunk.
- Coladas con cortinas de caída recortadas por geometría sólida, persistencia de la altura de caída, interacción térmica agua/lava, vapor y solidificación en basalto u obsidiana. El agua de contacto se debita antes de colocar la roca.
- Los volúmenes retirados de chunks se aparcan y se presentan nuevamente al recargarlos. No se reinicializan las reservas consumidas.
- Hasta 4096 celdas de lava, 4096 registros de inicialización y 1024 fuentes con reserva finita. Como máximo 96 celdas y dos mallas por paso; corte temporal cooperativo de 2 ms para la iteración de lava. Una generación de malla indivisible puede superar ese tiempo.
- Intercambio de acuíferos limitado a 64 columnas por paso, mediante iterador persistente; no se copia todo el mapa de acuíferos en cada paso.
- Ceniza sobre materiales naturales nuevos; retirada por lluvia y escoba. Destrucción gradual de vegetación natural expuesta al calor, limitada a un bloque por paso y con exclusión de bloques colocados por el jugador. La recuperación de hierba conserva las reglas del suelo existentes; no incorpora ecosistemas nuevos.
- Restauración reversible con recuperación de la transacción si falla la aplicación del mundo. El experimento integral reinicia la selección de generación en su propia copia, manteniendo los datos del jugador y una zona de aparición protegida.
- Guardado formato **25**: lector compatible con formatos 1–24, perfiles anteriores por territorio, capas de lava, memoria de inicialización, reserva de fuentes, acuíferos y ceniza. Una versión antigua debe rechazar este nuevo formato en lugar de omitir sus datos.
- Diagnósticos separados de balances de cuenca y lava, tiempos de actualización de lava, reservas, acuíferos y ceniza.

## Validación realizada

- Base 15.6.1: 583/583 pruebas y compilación Vite satisfactorias.
- Checkpoint 15.6.2: 592/592 pruebas y compilación Vite satisfactorias.
- Checkpoint 15.6.3: 602/602 pruebas, compilación Vite y `git diff --check` satisfactorios; detalles en `VALIDACION_v15.6.3.md`.
- Pruebas nuevas con transferencia conservadora entre chunks cargados, puentes, diques, aparcado/recarga JSON, múltiples capas y cortinas de lava.
- Generador World/WorldChunk real y geometrías Three.js: cámara líquida, mallas, recarga y ausencia de reinicialización duplicada. Solo se omite la descarga de texturas; esta prueba no valida shaders, GPU ni apariencia.
- Comparación byte a byte de voxels y columnas de agua dentro del territorio protegido antes/después de evolucionar.
- Actualización de una partida inactiva sin cambiar la activa, copia experimental independiente, fallo por cuota sin cambios parciales, restauración y lectura/importación del nuevo formato en un slot separado.
- Acuíferos conservadores y barreras impermeables; acumulación, lavado y barrido de ceniza; vegetación natural y protección de vegetación colocada.

## Bloqueos y trabajo pendiente

| Requisito | Estado real |
| --- | --- |
| Validación visual de cámaras, cascadas, coladas, vapor, fumarolas y géiseres | Pendiente. Chromium local no funcional; la descarga del navegador falla y el navegador remoto no alcanza el servidor local. |
| Rendimiento PC y móvil | Pendiente de mediciones en navegador/dispositivos reales. Los presupuestos de trabajo no equivalen a una certificación de FPS o memoria. |
| Continuidad y suministro desde chunks no cargados | La hidrología existente conserva entradas de frontera y estados aparcados. La lava regional conserva volumen, pero su transferencia y emisión requieren chunks cargados; no hay balance físico completo de la colada a distancia. |
| Cuencas regionales globalmente conectadas | Hay rutas adaptadas al relieve, lagos y afluentes deterministas; no se conectan globalmente todas las rutas independientes. Los recorridos siguen teniendo límites espaciales. |
| Acuíferos regionales a larga distancia | Intercambio poroso y descarga finita locales. Falta un balance regional persistente para acuíferos fuera del dominio activo. |
| Caudal climático visible en toda la red | La variación climática actúa en fuentes de cuencas gestionadas. La geometría de todos los ríos naturales alejados no cambia visiblemente con el caudal. |
| Conservación global del agua | Se verifican balances de dominios finitos y transferencias nuevas. Las condiciones de frontera naturales siguen siendo tasas prescritas; falta la contabilidad regional completa de precipitación, océano, nieve, suelo y acuíferos. |
| Geotermia y temperatura de aguas termales | Descargas locales finitas y señales de gas/chorro implementadas. Falta validar visualmente su aspecto y resolver/validar una temperatura física específica del agua. |
| Enfriamiento de cráteres antiguos | Los procesos v2 usan reservas finitas. Los territorios preservados mantienen el sistema anterior; no se les convierte automáticamente. |
| Lagos, sequía, desbordamiento, presas y canales | El solver conservador existente mantiene su cobertura automatizada. Falta un escenario visual regional de extremo a extremo y larga duración. |
| Exportación/importación en la interfaz real | Normalización/importación JSON y persistencia verificadas por código. Falta verificar descarga, selección de archivo e interfaz en navegador. |
| Transiciones entre perfiles | Generación anterior exacta en territorio protegido y banda de mezcla implementadas; falta inspección visual amplia de uniones de cauces en los cuatro bordes. |

Estas limitaciones impiden considerar terminadas 15.6.2/15.6.3 como entregas publicables. Mantener el PR en borrador y no actualizar Samuland ni ninguna partida de usuario para realizar estas pruebas.
