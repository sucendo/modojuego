# 11.9.9.14.1 — Guardados compactos y estabilidad
- Las exportaciones JSON ya no incluyen sangría: mismos datos y formato, menos bytes. En una partida de referencia de 9,62 MB la reducción fue del 76,4 %.
- Evita serializar dos veces el mismo snapshot al crear/importar un slot IndexedDB.
- Restaura las velocidades establecidas de secado de tierra y hierba para mantener la evolución anterior y corregir la regresión de 11.9.9.14.
- Conserva todos los registros de agua, nieve, humedad y continuidad. No borra cavidades vaciadas ni modifica el generador de mundos.
- Pendiente optimización de registros en memoria y transición regional de clima/geología, que requieren pruebas de recarga y generación determinista. No se afirma una mejora medida de FPS.
