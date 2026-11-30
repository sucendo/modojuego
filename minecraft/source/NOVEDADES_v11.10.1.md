# 11.10.1 — Sombras y agua

- Conserva generación progresiva de 11.10.0. El mapa de sombras mantiene su resolución y se reutiliza hasta un cambio de geometría, luz o animación. Las sombras animadas se refrescan a 12/8/6 Hz según calidad.
- Agua: evita trabajo en chunks secos, usa índices directos para columnas interiores, reutiliza comprobación de cara superior y omite consultas de cavidades en aristas conectadas. No modifica la simulación ni la geometría resultante.
- Corrección de acceso a chunks aún no cargados al editar sus vecinos.
- El reloj del mundo cuenta el tiempo activo sin el límite de física por fotograma.
- F3 muestra recuento de pases de sombras. No se modifican distancia, calidad, partidas ni formato.
- La reducción de triángulos del terreno mediante mallas de caras visibles sigue pendiente.
