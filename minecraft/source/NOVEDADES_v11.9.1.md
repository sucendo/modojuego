# 11.9.1 — Fiabilidad de guardado

- Diagnóstico persistente de la fase y error real de guardado y fecha del último guardado correcto.
- Reintento de IndexedDB ante cierre o aborto transitorio; no se reintenta cuota ni permisos.
- Exportación de emergencia del mundo activo sin bloqueo de escritura ni comprobación de índice.
- Se separa confirmación de persistencia del refresco de interfaz.
- Limita los avisos repetidos del autoguardado; mantiene el error visible en el menú.
- Conserva partidas y formato. No borra localStorage ni IndexedDB.
