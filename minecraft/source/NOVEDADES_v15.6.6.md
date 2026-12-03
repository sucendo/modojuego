# 15.6.6 — Lava reactiva a excavaciones (desarrollo)
- Se activa un lago regional antiguo al editar su borde o suelo, sin regenerar el territorio. Se registra su volumen inicial una sola vez; los chunks activados se conservan al guardar y volver a cargar.
- Las aberturas laterales se buscan en la geometría real al nivel del líquido; se permiten galerías bajo techos y caídas a pisos inferiores. La excavación bajo un depósito permite drenar por gravedad en la misma columna.
- Se mantienen los límites existentes de volumen y trabajo; las zonas editadas tienen prioridad, y los terrenos remotos desconocidos siguen cerrados.
- No se cambia el generador ni se activa automáticamente una partida existente. Una piscina antigua sin editar permanece estática. Los mundos exclusivamente de lava siguen usando su solver anterior.
- Se añaden pruebas de regresión. Pendiente ejecutar Node/Vite completos, comprobar contacto, renderizado y FPS reales, y publicar la distribución web. Límites: desplazamiento por construcciones totalmente selladas conserva volumen hasta reabrir una ruta; no se simula geometría remota no observada.

- La solidificación comprueba la capacidad de la capa superior y combina volúmenes si ya existe una celda; el agua se debita tras una conversión efectiva.
