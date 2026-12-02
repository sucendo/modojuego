# 11.9.9.9 — Contacto real con lava

- Elimina la muerte por cota global del jugador. La colisión letal comprueba el cilindro del cuerpo contra los volúmenes de lava de chunks cargados, con clipping por bloques sólidos y losetas.
- Los volúmenes volcánicos conservan su fondo físico original al construir un puente, una pared o un techo. Los mundos modernos no reciben lava nueva sólo por estar a baja cota. Las antiguas láminas globales de lava se convierten en columnas de líquido explícitas sobre el terreno original, no en cuevas secas bajo él.
- Las mallas de lava se actualizan por la cola de trabajo existente al modificar bloques. Las columnas estáticas se recortan por los sólidos reales. Los guardados conservan sus bloques y generador.
- No se activa todavía la dinámica hidráulica de lava: siguen pendientes viscosidad física, desviación de lava por cauces, enfriamiento, solidificación, calor, luz dinámica y reacción agua/lava. La corrección prioriza evitar muertes sin contacto y preservar la estabilidad.
