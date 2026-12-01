# 11.9.9.4 — Continuidad hidráulica

- Las columnas hidráulicas ya conocidas conservan sus huecos, reservas y conexiones aunque se descargue el chunk gráfico. Se liberan referencias al terreno y no se generan mallas remotas. El solver mantiene sus límites anteriores de 4096 columnas y 16384 nodos; si se satura, las regiones alejadas vuelven al estado aparcado conservativo.
- Los manantiales declarados y las entradas de río natural previamente verificadas permanecen activas sin renderizado. Un vecino finito, gestionado o aparcado nunca se convierte en una fuente artificial; tampoco se inventan entradas en vecinos descargados no verificados. Las paredes y los cauces se revalidan al cargar o editar.
- El balance conserva las transferencias entre regiones descargadas y activas. La topología conocida se guarda como metadatos opcionales, con validación de límites; las partidas antiguas siguen cargando y reconstruyen su topología al explorar.
- Diagnóstico de columnas desacopladas, suministro, evaporación, infiltración y descarga.
- Alcance: no es aún una simulación global de toda la red no explorada ni una garantía de continuidad a cualquier distancia cuando se agota el presupuesto de nodos. Se prioriza conservación y no generar agua ficticia.
