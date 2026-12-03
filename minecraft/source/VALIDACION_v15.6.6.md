# Validación 15.6.6 — PR #235

Fecha: 3 de diciembre de 2026.

## Comprobaciones ejecutadas

- `npm ci`: correcto.
- `npm test`: 637 pruebas, 637 satisfactorias, sin omisiones.
- `npm run build`: correcto con Vite 4.4.9. Persiste el aviso de bundles mayores de 500 kB; no se ha medido el rendimiento gráfico.
- `git diff --check`: correcto.
- Excavación lateral bajo techo, suelo retirado antes y después de adoptar depósitos antiguos, paredes cerradas y nuevas, conservación de masa y ausencia de activación en depósitos alejados.
- Guardado inmediato antes de la adopción, recarga de celdas y fuentes finitas, exportación/importación JSON con validación de activaciones y geometría observada; lectura del formato 27 sin mutarlo.
- Caída profunda entre chunks con el receptor descargado; continuidad del suministro finito y persistencia de la geometría por JSON. Se invalida la observación al editar; no se interpreta terreno desconocido como aire.
- Contacto con agua usando el débito y balance reales del solver: conversión efectiva a obsidiana y ausencia de consumo si falla la colocación. La prueba reproduce la reconstrucción síncrona de la columna al colocar roca.
- Integración con World/WorldChunk/Three reales: depósito generado con perfil volcánico antiguo, excavación mediante World.removeBlock, guardado inmediato/recarga, descenso del líquido y presencia de malla de lava. Solo se simula la carga de imágenes: no equivale a renderizado GPU.
- La suite mantiene las comprobaciones de protección de mundos y evolución voluntaria sobre partidas sintéticas. No se accede a Samuland ni a otras partidas reales.

## Correcciones añadidas durante la revisión

1. Persistencia de la cola de adopción antes del siguiente paso de simulación, incluso sin hidrografía híbrida.
2. Separación de capacidad de almacenamiento y altura de la abertura observada para las caídas profundas remotas.
3. Débito de agua después de la reconstrucción de la columna provocada por la solidificación.
4. Formato 28 para los nuevos datos persistentes, con lectura de formatos 1–27.

## Pendientes y límites

No se ha podido arrancar Chromium en este entorno (falta su binario interno). Pendientes inspección visual, FPS y prueba táctil en PC/móvil. La distribución es una versión para pruebas, sin declarar finalizado todo el vulcanismo o la hidrografía. Los cierres totalmente sellados retienen el volumen desplazado hasta que se abra espacio; los chunks de geometría no observada permanecen cerrados. No se inicia la versión de ecosistemas.
