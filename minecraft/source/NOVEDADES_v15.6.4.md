# Minecraft.js 11.9.9.15.6.4 — Continuidad remota acotada

Estado: checkpoint de desarrollo, PR #234 en borrador. No fusionar a main ni publicar todavía. No se inicia 15.7.

## Cambios

- La lava conserva observaciones hidráulicas compactas independientes de los chunks: suelo, capacidad, terreno original, material del fondo y presencia de agua. Puede transferir volumen por estos pasos aunque los chunks estén descargados, sin generar voxels ni mallas remotas.
- Se conservan diques, techos y pasos bajo puentes observados. Una edición invalida únicamente los registros de su columna. El terreno desconocido o una columna remota con agua permanecen cerrados; el contacto térmico requiere el dominio de agua disponible.
- Las fisuras ya registradas continúan produciendo desde su reserva geológica finita cuando el jugador se aleja. La producción se calcula integrando el ciclo eruptivo sobre el calendario guardado; no depende del número de veces que se atiende una fuente.
- La emisión bloqueada se almacena en la propia fuente. El volumen pendiente participa en el balance y se exporta/importa junto con la reserva restante y el instante de cálculo. No se duplica producción al repetir una actualización o recargar.
- Se reserva trabajo para lava cercana y remota, con turnos alternos y hasta 96 celdas por paso; las fuentes cercanas tienen prioridad dentro de un máximo de ocho fuentes por paso. Se mantiene el corte cooperativo de 2 ms para la iteración y el máximo de dos reconstrucciones de malla por paso. Esto no es un límite duro de tiempo de GPU/mallas.
- El agua regional puede verificar una entrada natural desde un chunk anterior que nunca llegó a cargarse. Utiliza el mismo generador que el terreno real, comprueba la dirección del río, los bloques guardados, el suelo y la abertura hidráulica.
- Las columnas de agua finita, aparcadas o pendientes de adopción no se convierten en fuentes nuevas. Un puente por encima de la corriente conserva el paso; un muro guardado que cierra la abertura lo anula.
- El muestreo remoto del agua tiene un presupuesto de cuatro posiciones nuevas por paso, caché de 512 muestras naturales y una cola de hasta 4096 solicitudes para evitar que las primeras entradas monopolicen el presupuesto. Los bloques modificados se verifican de nuevo aunque la muestra natural esté en caché.
- Memoria de lava limitada a 16384 observaciones hidráulicas, 4096 celdas y 1024 fuentes. Al alcanzar un límite se cierra el paso desconocido y se conserva la reserva; no se carga terreno para sortearlo.
- Guardado formato **26**, con lectura de formatos 1–25. Incluye geometría observada, reservas, emisión pendiente y calendario de las fuentes. Las partidas no reciben una actualización automática del generador.
- Diagnóstico ampliado: trabajo cercano/remoto, geometría almacenada, consultas sin geometría, límites alcanzados y emisión pendiente.

## Validación

- Suite completa: **613 pruebas pasadas, 0 fallidas, 0 omitidas**; Vite correcto y `git diff --check` correcto.
- Nuevas pruebas de suministro de lava desde un donante descargado hacia un receptor cargado; transferencia y recarga JSON sin ningún chunk presente y sin acceso a bloques remotos; cierre ante geometría desconocida y diques guardados.
- Reserva finita, emisión bloqueada, conservación de volumen incluyendo buffers, ausencia de producción duplicada e integral eruptiva contrastada con integración numérica y particiones del calendario.
- Verificación de límites de memoria e invalidación por columna; calentamiento justo de múltiples entradas de agua sin superar cuatro muestras nuevas por paso.
- Generador World/WorldChunk real: entrada de río desde un chunk nunca cargado; persistencia y recarga de la entrada; puente que conserva el paso y muro guardado que lo cierra; no se crean chunks adicionales para resolver la entrada.
- Importación independiente de geometría, reservas y marcadores del calendario; restauración conjunta en HydrologyEngine con balance correcto.

Las pruebas del generador omiten únicamente la descarga de imágenes. No validan GPU, shaders ni apariencia. No se ha abierto ni modificado ninguna partida real, incluida Samuland.

## Pendiente antes de main

- Conectar globalmente las cuencas y acuíferos, con balances regionales de precipitación, nieve, suelo y almacenamiento.
- Propagar lava por territorio cuya geometría nunca se ha observado mediante un modelo regional verificable. Esta versión no presupone que los chunks desconocidos estén vacíos.
- Resolver balances agregados cuando las redes superen los límites de celdas; las columnas de agua aparcadas por presión de memoria conservan volumen pero no equivalen a una red global ilimitada.
- Validación visual y mediciones PC/móvil. Siguen sin realizarse en este entorno; tampoco se ha comprobado el recorrido de descarga/selección de archivos en la interfaz real.
- Las fuentes naturales de agua siguen siendo condiciones de frontera explícitas contabilizadas por el solver, no un balance hídrico cerrado de toda la región.

Prueba recomendada: abrir la compilación en un origen de pruebas, importar otra partida y elegir su copia experimental desde «Evolucionar sistemas». Mantener Samuland fuera de las pruebas.
