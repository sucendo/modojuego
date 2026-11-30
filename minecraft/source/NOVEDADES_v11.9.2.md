# 11.9.2 — Recuperación de mundos antiguos

- Corrige TypeError al restaurar cuencas de agua en chunks antiguos protegidos sin waterColumns. Se inicializa el buffer de agua sin modificar voxeles, generadores o fuentes naturales.
- Cubre cuencas activas y restauradas alejadas. Conserva los volúmenes existentes.
- Ante un fallo de inicialización no regenera ni inicia autoguardado del mundo parcialmente cargado.
- Mantiene IndexedDB, localStorage de respaldo y formato de partida 19.
