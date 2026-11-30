# 11.9.0 — IndexedDB

- Migración atómica de mundos localStorage a IndexedDB, sin borrar originales. Formato de exportación 19.
- Escrituras y lecturas asíncronas; índice y alta/baja/guardado de mundos en una transacción.
- Guardado cada 15 segundos y al ocultar pestaña (el cierre inmediato no garantiza finalizar una escritura).
- Se mantiene JSON completo por mundo en esta fase; guardado por regiones pendiente.
- Se corrige la altura inicial en mundos híbridos.
- No se sincronizan dispositivos. Exportar copias sigue siendo recomendable.
