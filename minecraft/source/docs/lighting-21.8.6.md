# 21.8.6 · Candidato de estabilización de iluminación

La versión pública y el formato de partidas no cambian en esta fase. El modo
tradicional sigue siendo la referencia predeterminada hasta aceptar una prueba
visual en el volcán, las galerías y Samuland.

## Modos de comparación
- Sin parámetros: iluminación tradicional, sin coste del atlas.
- `?voxelLight=1`: tradicional más contribución regional moderada (ganancia 0,12).
- `?voxelLight=stable` (alias compatible: `?voxelLight=only`): iluminación
  regional en lugar de las luces puntuales de lava y antorchas, ganancia 0,28.
  Usa atlas 24³ cuando lo soporta la GPU; `&voxelLightWide=0` fuerza 16³.
- `&voxelLightFlat=1`: muestreo plano de respaldo.

Los parámetros anteriores no se escriben en las partidas. Los colores
originales, el sol, la niebla y el material emisivo de la lava no se sustituyen.
El modo regional se aplica al terreno opaco Lambert compatible, no a animales,
muebles, agua, vegetación transparente ni otros materiales no compatibles.

## Estabilidad
- Las publicaciones de fluidos marcan las regiones como pendientes de revisión.
  La firma discreta exacta de las fuentes evita repetir propagación por cambios
  de volumen que no alteran las celdas luminosas.
- Si la emisión cambia, la región conserva su iluminación hasta obtener un
  resultado nuevo y mezcla RGB durante 280 ms. La ocupación no se interpola.
- Alterar la opacidad, retirar/colocar una antorcha, descargar un chunk o
  reiniciar el mundo invalida inmediatamente RGB y ocupación antigua, incluso
  si otra consulta reconstruyó antes el caché. Los cambios de roca a roca
  no vuelven a invalidar el campo.
- Al desplazar el atlas, las regiones coincidentes retienen sus bytes y su
  progreso temporal. Los nuevos bordes se atenúan en dos celdas.
- Los valores cálidos se suavizan y la contribución híbrida tiene menos ganancia
  para evitar saturación. La propagación seis-conexa y su alcance físico
  permanecen iguales.

## Presupuesto y limitaciones
Se conserva un máximo de una consulta/reconstrucción regional por cada 100 ms.
Los campos faltantes cercanos al jugador tienen prioridad y los pendientes se
atienden por turno. Con 27 regiones y todas pendientes simultáneamente, el turno
de una región puede tardar hasta aproximadamente 2,7 s una vez cubierta la zona,
más la transición RGB. Los cambios de geometría son conservadores: pueden
oscurecer momentáneamente regiones difíciles de reconstruir, pero no conservar
luz antigua detrás de una pared recién colocada. El atlas ampliado utiliza tres
buffers RGBA8 de 54 KiB (162 KiB para la transición), más caché de campos y firmas.
El modo tradicional/híbrido conserva las limitaciones de las luces puntuales
existentes (no son sombras por superficie); el candidato exclusivo evita esas
luces puntuales. Los bordes y el aspecto estético todavía requieren aprobación
visual real. No se asigna una mejora de FPS móvil sin medición en dispositivo.

## Validación
Ejecutar pruebas del paquete, compilación, verificación de versión, arranque
Chromium en los modos tradicional, híbrido, regional amplio y respaldo plano,
fixture de GPU con lectura real de píxel (bloqueo, transición, extinción y
edición dura) y migración de partidas de la versión anterior.

Revisar el mismo volcán/antorchas desde la misma posición en ambos modos.
No fusionar ni desplegar automáticamente hasta la aceptación visual.
