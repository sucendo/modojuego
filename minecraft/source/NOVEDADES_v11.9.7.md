# 11.9.7 — Rendimiento adaptativo

- Modo adaptativo: resolución interna 100/85/70/55 % del perfil elegido; recuperación gradual tras FPS estables. Sombras cercanas y mapas de 768/512 cuando sea necesario. El ajuste manual se conserva.
- Bajo carga intensa el horizonte visual se reduce antes de ajustar el anillo cercano existente, manteniendo su radio mínimo seguro. No cambia la partida guardada.
- Agua subterránea: sólo calcular esquinas de superficies o caras que se dibujan realmente; agrupar actualizaciones rutinarias en intervalos de 0,30 s sin retrasar invalidaciones de geometría, expiraciones ni carga de chunks. No modificar la simulación física ni la propiedad de cascadas.
- Diagnósticos incluyen nivel y escala gráfica efectivos. Pruebas de carga sostenida, recuperación, menú, picos y cavidades selladas.
- Pendiente de medición real en los equipos del usuario. No se modifica la geometría de bloques cercanos ni el formato de guardado.
