# Minecraft.js 11.9.9.15.6.5 — Drenaje compartido y balances regionales

**Checkpoint de desarrollo. Mantener el PR #234 en borrador; no fusionar a main ni publicar. No se inicia 15.7.**

## Activación y protección

La nueva topología se identifica con `watershedVersion: 1` y `processVersion: 3`, manteniendo el lector de hidrografía anterior. Se ofrece al crear un mundo regional o al elegir explícitamente «Evolucionar sistemas». Una partida de 15.6.4 no cambia de generador al cargarla o importarla.

La evolución conservadora guarda el perfil anterior dentro del territorio protegido. Sus voxels y columnas de agua se han comparado byte a byte. El experimento integral se realiza en una copia independiente. No se ha abierto ni modificado ninguna partida real, incluida Samuland.

## Red de drenaje

- Nueva red determinista sobre una retícula de 24 bloques: cada vértice tiene una salida compartida de menor altura o menor rango de desempate. No hay ciclos ni enlaces dependientes del orden de carga.
- Los afluentes coincidentes comparten el recorrido posterior. Los mínimos cerrados forman lagos; los vértices costeros tienen salida al mar. No se fuerza que una cuenca endorreica atraviese una cordillera para alcanzar el océano.
- Ríos, lagos, bancos, direcciones y cascadas se generan con el mismo relieve regional y el mismo sampler usado por el mapa y las entradas remotas.
- La estimación visual de acumulación tiene un horizonte de ocho enlaces y limita el ancho de los ríos; no equivale a calcular toda el área contribuyente del planeta.
- Cachés acotadas: 8192 vértices por red, 32768 resultados de acumulación y hasta tres redes recientes. La red se reconstruye de forma determinista tras retirar caché.

## Agua regional finita

- Distritos persistentes con reservas separadas de superficie, suelo, acuífero, nieve y agua pendiente de encaminamiento.
- Entradas explícitas de lluvia y nieve; transferencias de deshielo, infiltración, recarga y caudal base; pérdidas por evaporación y salidas al océano. La reserva inicial de acuífero es finita y se registra una sola vez según la porosidad regional.
- Flujo superficial entre distritos siguiendo la red y flujo subterráneo entre distritos permeables. Los lagos cerrados solo descargan por un rebosadero conocido cuando la altura almacenada supera su umbral.
- El exceso sin salida o sin capacidad se conserva como reserva pendiente. No se dibuja como una lámina global de inundación.
- Hasta 4096 distritos, 32 actualizaciones de distrito por turno de un segundo y dos registros automáticos nuevos por turno. El solver local también puede registrar los distritos que necesita dentro de sus propios límites.
- Las fuentes locales de los nuevos territorios descuentan el agua realmente admitida de la reserva regional. La infiltración del solver se devuelve al acuífero admitente; si no cabe, permanece en la superficie.
- Manantiales, galerías porosas y descargas geotérmicas consumen agua subterránea finita. Se comprueba la geometría real del techo; una construcción impermeable cierra la descarga. Hasta 16 galerías atendidas por paso del solver, con inspección acotada.
- En estos territorios se desactiva la recarga local duplicada por lluvia/deshielo y la reinicialización automática de agua natural en cuevas secas. La nieve de detalle y la humedad visual del suelo conservan su representación local; el presupuesto regional lleva la masa agregada.

## Persistencia y diagnóstico

Formato de guardado **27**, con lectura de formatos 1–26. Exporta/importa perfiles, reservas, tiempos y libro de entradas/salidas; rechaza distritos duplicados, cantidades fuera de rango y balances alterados. El diagnóstico incluye reservas, balance, entradas y salidas, distritos atendidos, galerías y límites alcanzados.

## Validación realizada

- Base 15.6.4: 613 pruebas satisfactorias.
- **625 pruebas completas pasadas, 0 fallidas, 0 omitidas. Vite correcto; git diff --check correcto.**
- Confluencias, descenso, ausencia de ciclos y resultados independientes del orden de consulta.
- Lagos cerrados, rebosaderos, salidas al mar, secuencias húmedas/secas largas y conservación tras infiltración, evaporación y transferencias subterráneas.
- Fuentes locales debitadas del presupuesto regional; techo poroso que admite agua y cierre impermeable que la detiene.
- Importación independiente y rechazo de un libro de agua manipulado; persistencia conjunta con HydrologyEngine.
- World/WorldChunk y geometrías Three.js reales sin GPU: nueva generación húmeda, mallas de río/lago y preservación exacta del territorio anterior.

## Límites pendientes antes de main

- No se han realizado pruebas visuales, de shaders/GPU ni mediciones en dispositivos PC/móvil. Los presupuestos de trabajo no certifican FPS.
- La simulación regional es una aproximación agregada: cada distrito se atiende por turnos y usa el tiempo transcurrido y una muestra climática. El balance de las cantidades admitidas se conserva; la integración temporal del clima no es exacta.
- La red topológica se puede consultar fuera de los chunks cargados, pero no se materializan todos los distritos del mundo ni se simula el océano completo. Al alcanzar límites se retienen las reservas.
- Los territorios preservados mantienen sus condiciones de frontera anteriores. El libro regional corresponde al sistema nuevo; no es una auditoría de toda el agua histórica de la partida.
- El volumen detallado de ríos/cuevas y el agregado regional tienen libros separados con intercambios explícitos. Falta validar en una partida real su presentación conjunta, las transiciones y la representación de grandes rebosamientos lejanos.
- Sigue pendiente extender la lava por geometría nunca observada y comprobar el recorrido de descarga/selección de archivos en la interfaz real.

La siguiente comprobación es visual en una copia de otra partida, seguida de rendimiento PC/móvil. No usar Samuland para estas pruebas.
