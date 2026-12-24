# Minecraft.js 21.8.7.1 — Auditoría física y térmica de la lava

Base exacta: `93b29b3f61884762762a1cbe0ad71d8bcaf22c87` (21.8.7 fusionada).

## Objetivo y alcance

No duplicar ni sustituir el motor. Determinar si el material magmático alimenta
las coladas, aumenta su nivel y extensión y acaba conservado en lava, costra o
roca. Esta PR añade únicamente una auditoría ejecutable, contratos y este
informe; no cambia el juego, la iluminación tradicional, la versión pública,
el esquema de guardado ni Samuland.

El modelo opera en unidades de volumen de vóxel (1 vóxel de 1 m de lado =
1 m³ en la escala del juego) y segundos simulados. Sus temperaturas, presión,
caudales y conductividad son parámetros jugables, no un modelo geológico CFD.

## Reproducción

Desde `minecraft/source`:

```sh
node benchmarks/regionalLavaAudit.mjs
node --test tests/regionalLavaAudit.test.mjs
npm test
```

El ejecutable consulta el **RegionalLavaRuntime real**, las funciones de
presión, tránsito, temperatura, contacto con agua, validación de partidas y
geometría. Las consultas de terreno usan escenarios sintéticos de 32×32
vóxeles, en torno a un volcán activo reproducible (semilla 42, centro redondeado
-353,124); no son medidas de una partida del usuario. La prueba de reserva
conectada usa el despachador real `supply`, un pozo con obstrucción natural y
un conducto verificado. La prueba de cráter antiguo usa
`legacyCraterSupply` real con calendario común para las dos geometrías.

Se fija exclusivamente el reloj de presupuesto de CPU en los experimentos
para eliminar variación de máquina: **no es un benchmark de FPS**. El tiempo
físico, calendario, caudal, enfriamiento, almacenamiento, remapeo y publicación
los ejecuta el motor. En las dos cubetas se usa ambiente sintético de 1200 °C
para aislar el límite geométrico del enfriamiento. En el conducto conectado, la
solidificación y las pruebas de carga se usan 15 °C. La comprobación de
guardado usa las funciones reales de serialización/validación/restauración de
los dominios de lava; reconstruye los campos de reserva según el esquema del
HydrologyEngine, no importa un archivo de Samuland ni recrea el proceso
completo de IndexedDB. La suite general contiene esas regresiones.

## Resultado central: el volumen sí aumenta, pero existe un límite artificial

Ambas cubetas reciben el mismo aporte del cráter antiguo durante 180 segundos
simulados. Reserva inicial: 256 m³. Aporte profundo nuevo: 4,4875 m³.
Producción bruta transferida de la reserva al búfer: 63,8010 m³.

| Medición al terminar | Salida baja (desnivel 2 m) | Borde a 5 m |
|---|---:|---:|
| Volumen de material líquido en la cubeta/colada | 26,7196 | 5,0000 |
| Pendiente en búfer | 37,0814 | 58,8010 |
| Reserva aún no emitida | 196,6865 | 196,6865 |
| Volumen más allá del borde | 21,7563 | 0 |
| Columnas con lava | 9 | 1 |
| Altura de lava en el emisor (suelo a 20,5) | 25,4633 | 25,5000 |
| Error máximo del balance interno | 9,24e-14 | 1,42e-14 |
| Material total, contando toda la reserva | 260,4875 | 260,4875 |

Volumen líquido visible a intervalos de 30 s:

| Tiempo (s) | Borde bajo | Borde alto |
|---:|---:|---:|
| 30 | 9,1545 | 5,0000 |
| 60 | 14,4710 | 5,0000 |
| 90 | 18,4114 | 5,0000 |
| 120 | 21,6196 | 5,0000 |
| 150 | 24,3529 | 5,0000 |
| 180 | 26,7196 | 5,0000 |

El balance numérico cierra, pero no garantiza una evolución física correcta:
`LAVA_DEPTH=5`, `column`, `add`, la validación de filas y la caché remota
usan un almacenamiento limitado a cinco vóxeles por span. Al alcanzar la
altura del borde, no queda diferencia de carga para desbordarlo. El motor
conserva el excedente en el búfer, de modo que no desaparece pero deja de
materializarse. El estado `source.blocked` del cráter legado sigue en
`false`: la geometría de salida está abierta aunque esté saturada.

No basta aumentar indiscriminadamente una constante: revisar simultáneamente
capacidad real, alturas, reservas/transporte, ocupación vertical, memoria
remota, validación de guardados, colisión y publicación.

## Cámara, conducto, acumulación y regiones

En el volcán conectado, cámara inicial de 5 m³ y reserva inicial de 256 m³,
el primer flujo alcanza el exterior a los 10 s; no teletransporta el magma.
Durante 180 s:

- Entrada bruta acumulada al conducto: 42,1524 m³.
- Entrega **bruta** del conducto: 38,6817 m³.
- Tránsito aún en el conducto: 3,4707 m³ (diferencia entrada-salida).
- Material almacenado en columnas de superficie (fondo >= 28): 16,8102 m³.
  Crece de 1,5412 a 16,8102 m³ entre 30 y 180 s. La entrega bruta es
  acumulación de transferencias internas, no producción neta: no se debe
  sumar a la reserva ni confundirla con el material que permanece arriba.
- Material líquido en todas las celdas: 6,2714 m³; celdas frías: 13,5004 m³;
  reserva restante: 242,2325 m³.
- Generación profunda: 4,4750 m³. Material total: 265,4750 m³, consistente
  con 256 + 5 + 4,475. Error máximo de balance: 8,64e-12 m³.
- Reconstrucción de dominios a los 60 s: 262,475 m³ antes/después;
  1,7094 m³ en tránsito antes/después.

Con 2 m³ iniciales y ambos chunks descargados, la abertura previamente
observada permite cruzar 0,8536 m³ en 10 s sin pérdida. Sin observación de
la abertura, la frontera queda cerrada: 0 m³ cruzados, 2 m³ conservados.
El comportamiento es deliberadamente conservador en terreno desconocido.

La producción de fuente conectada tiene recarga por puerto acotada a
0,035 m³/s, generación profunda activa a 0,025 m³/s y pasos de tránsito
limitados por movilidad y disponibilidad. La fuente antigua tiene su
propio calendario y búfer. No se recomienda aumentar caudales hasta
corregir la saturación y comprobar la evolución de una partida real.

## Temperatura, fases y material

Con la misma carga (2 m³, receptor vacío al mismo nivel, paso 0,5 s):

| Temperatura | Movilidad relativa | Transferencia (m³/paso) | Banda visual |
|---:|---:|---:|---:|
| 1200 | 1 | 0,125 | 3 |
| 1100 | 0,64 | 0,080 | 3 |
| 950 | 0,25 | 0,03125 | 2 |
| 800 | 0,04 | 0,005 | 1 |
| 701 | 0,000004 | 0,0000005 | 0 |
| 700 | 0 | 0 | costra |
| 85 | 0 | 0 | costra fría |

El motor sí tiene una función de movilidad dependiente de temperatura,
cuatro bandas molten, una capa superficial independiente, temperatura de
base y calor de roca. No son seis motores ni seis fluidos diferentes.
La costra actual requiere soporte lateral: puede dejar lava debajo,
enfriarse y refundirse, pero **no hay placas flotantes transportadas**.

Pruebas de material real:
- 2,4 m³ fríos -> 2 bloques de basalto (ID 19) + 0,4 m³ de costra
  fraccionaria. El volumen se conserva.
- 2 m³ a 1100 °C con base a 650 °C -> 1 bloque de roca caliente (ID 61)
  + 1 m³ de lava a 1093,53 °C sobre el nuevo suelo. El crecimiento basal
  ya está implementado.
- 1,2 m³ de lava a 720 °C en contacto con 1,5 m³ de agua de cavidad ->
  1 bloque de obsidiana (ID 60), 0,2 m³ fríos, 0,04509 m³ de agua
  evaporada y un evento de vapor. El balance de agua y lava cierra por
  separado. No contar agua evaporada como lava perdida.

La prueba de caída confirma que una transferencia gravitacional de
0,2421875 m³ genera `fallTop=27,2578` sobre el receptor cuya superficie
física está en 20,7422 y seis vértices marcados como flujo descendente.
Es una cortina visual sobre el transporte del volumen finito, no una
segunda reserva física.

## Incidencias abiertas reproducibles

Los contratos TODO ejecutan la condición deseada y en la base fallan de
forma documentada. No se cuentan como aprobados. No ocultar su existencia
tras un resultado verde de CI.

| ID | Prioridad | Evidencia y consecuencia |
|---|---|---|
| LV-A01 | P0 | Cupo 5 m³/span: excedente 58,8010 m³ en búfer sin desbordar el borde alto. |
| LV-A02 | P0 | Fuente antigua declara desbloqueada una salida saturada. Falta contrapresión/estado de saturación, sin atribuir el mismo diagnóstico a todo el transporte conectado. |
| LV-A03 | P0 | Al quitar el único apoyo a una costra de 0,16 m³, desaparece; el líquido queda en 2,24 m³ de 2,4 iniciales. `ledger.solidified` suma 0,16 aunque no se crea roca, partícula física, ni material recuperado. El error interno es casi cero y enmascara la pérdida material. |
| LV-A04 | P1 | Adopción sintética con conflicto de ocupación entre un pool generado de 2 m³ y un segmento magmático de 0,2 m³: se admiten 1 m³, se marca todo como runtime-owned y el volumen original restante queda oculto. Reproducible, no confirma que ocurra en Samuland. La adopción debe ser transaccional o retener explícitamente la fracción no admitida. |
| LV-A05 | P1 | Tras los mismos 10 s simulados, una celda aislada baja de 1200 a 1015,25 °C; 144 celdas aisladas tienen media 1073,40 °C (1067,43–1076,38). Incluso suprimiendo el corte de tiempo CPU, el límite de 96 celdas por paso aplica solo 0,5 s por visita. El tiempo térmico efectivo depende de la carga. |

Otras limitaciones observadas en código (no se marcan como fallo ejecutado):
- `total()` cuenta la reserva profunda solamente en fuentes conectadas; en
  fuentes antiguas la entrada `ledger.supplied` significa producción del
  búfer, no generación profunda. Para comparar, la auditoría suma todas
  las reservas, material almacenado y bloques físicamente formados.
- `ledger.solidified` combina roca colocada, extracción explícita y pérdida
  de soporte. Al recargar se reinicia la historia de ese contador (2 -> 0
  en la prueba de basalto), aunque los bloques son datos de terreno
  separados y el volumen fraccionario sí se restaura. No es un balance
  histórico persistente de la masa.
- Se publican bandas térmicas discretas y `fallTop`, no una velocidad o
  caudal por vértice calculados por el transporte. La dirección superficial
  se infiere de pendientes: no es medición del flujo. Una banda común para
  1100–1200 °C oculta diferencias de movilidad y el tiempo del shader no
  está ligado al caudal. `riseTop` es consumido por el renderer y limpiado
  por runtime, pero no se identificó un productor en la base.
- Las costras ancladas no equivalen a las placas móviles solicitadas. Las
  cascadas tienen una duración visual, no el caudal continuo del conducto.
  La auditoría no valida su aspecto en una partida real ni los FPS.

## Secuencia de corrección propuesta, antes de la 21.9

1. **21.8.7.2 — balance material y capacidad vertical.** Definir inventarios
   disjuntos (reserva, pendiente, conducto, lava, costra, roca, extraído),
   conservar el excedente en spans verticales sin invadir sólidos o techos,
   cerrar adopción parcial y caída de costra, actualizar estado de
   saturación y validar compatibilidad de partidas. Prueba de aceptación:
   los cinco contratos de incidencias pasan, o LV-A05 se segrega en fase
   consecutiva explícita sin dar la física por cerrada.
2. **21.8.7.3 — tiempo físico y estados visuales.** Integrar elapsed por
   celda con subpasos acotados, sin saltos al recargar ni explosión de coste;
   exportar temperatura/movilidad/caudal reales al material; placas
   superficiales conservativas y animación de coladas, fuentes y caídas.
3. **21.8.7.4 — validación en mundo real y rendimiento.** Medir caudal neto y
   volumen en un volcán de prueba y copia autorizada de Samuland, comparar
   FPS en las mismas condiciones, no tocar partidas originales.
4. **21.8.8 — interfaz usuario final/desarrollo.** Ocultar FPS y Luces por
   defecto, dejar controles técnicos opt-in.
5. **21.9 — cierre estable** únicamente con criterios satisfechos.

No se debe afirmar que el motor físico está terminado por tener todos los
tests antiguos verdes. Esta auditoría delimita lo que funciona y lo que
debemos corregir antes de terminar el acabado gráfico.
