# 11.9.9.5 — Reactivación hidráulica anticipada

- Las columnas aparcadas conocidas de chunks cargados se preparan hasta 96 bloques del jugador, sin ampliar la distancia de renderizado. Se priorizan las inmediatas, después la dirección de avance y las conexiones conocidas.
- La carga de un chunk con una reserva aparcada muestra su volumen guardado y encola la recuperación física, incluso cuando el jugador todavía está lejos. La cola no inventa agua ni activa terreno desconocido.
- Presupuesto adaptativo de 4–20 reactivaciones por paso hidráulico según el tiempo medio de fotograma. Comparte el límite de 24 altas con la expansión local y reserva capacidad para nuevas excavaciones. Las regiones más lejanas se aparcan primero al acercarse a los límites.
- Se preservan las transiciones visuales anteriores y la contabilidad de volumen. No hay teletransporte de caudal ni simulación retroactiva del tiempo aparcado.
- Diagnóstico de cola, presupuesto y reactivaciones. No se altera el formato de guardado.
- Alcance: las columnas aparcadas necesitan que su chunk físico esté cargado para reconstruir geometría. Las conexiones conocidas que siguen activas sin mallas conservan el comportamiento de 11.9.9.4. No se garantiza el equilibrio instantáneo ni la continuidad de redes arbitrariamente grandes.
