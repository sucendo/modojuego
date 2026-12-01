# 11.9.5.4 — Agua bajo puentes

- Las caídas de una galería cubierta hacia un cauce abierto se publican en el sector receptor. Las cuatro combinaciones cubierto/abierto se distinguen únicamente para asignar un propietario de la malla, no para calcular caudal.
- El receptor exterior aporta sólo la información de la cascada; el agua y su superficie siguen perteneciendo al chunk. Se evita una segunda lámina exterior en la transición inversa.
- Se conserva la memoria visual y se descarta la caída si se bloquea la abertura. Pruebas de puente, las cuatro combinaciones y balance físico. Sin cambios de ecuaciones o formato de guardado.
