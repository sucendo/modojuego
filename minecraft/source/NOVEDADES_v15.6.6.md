# 15.6.6 — Lava reactiva a excavaciones (distribución de pruebas)
- Se activa un lago regional antiguo al editar su borde o suelo, sin regenerar el territorio. Se registra su volumen inicial una sola vez; los chunks activados se conservan al guardar y volver a cargar.
- Las aberturas laterales se buscan en la geometría real al nivel del líquido; se permiten galerías bajo techos y caídas a pisos inferiores. La excavación bajo un depósito permite drenar por gravedad en la misma columna.
- Se mantienen los límites existentes de volumen y trabajo; las zonas editadas tienen prioridad, y los terrenos remotos desconocidos siguen cerrados.
- No se cambia el generador ni se activa automáticamente una partida existente. Una piscina antigua sin editar permanece estática. Los mundos exclusivamente de lava siguen usando su solver anterior.
- Se añaden pruebas de regresión: 637 pruebas Node satisfactorias y compilación Vite correcta. El contacto y la geometría se comprueban automáticamente; quedan pendientes la inspección visual con GPU y los FPS en PC y móvil. Límites: desplazamiento por construcciones totalmente selladas conserva volumen hasta reabrir una ruta; no se simula geometría remota no observada.

- La solidificación comprueba la capacidad de la capa superior y combina volúmenes si ya existe una celda; el agua se debita tras una conversión efectiva.

- La activación pendiente se conserva al guardar inmediatamente después de excavar, también en perfiles volcánicos anteriores sin hidrografía híbrida.
- Se conserva la altura de los pozos observados para que las caídas profundas sigan recibiendo lava tras descargar el chunk receptor. Una edición invalida esa observación y los espacios desconocidos permanecen cerrados.
- El agua finita se retira de la columna reconstruida tras solidificar; si no se puede colocar la roca no se consume agua.
- Formato de guardado 28, compatible con lectura de formatos 1–27. Conserva activaciones y pozos al exportar/importar. Las versiones anteriores del juego no deben sobrescribir un guardado de formato 28.
- Ninguna partida real se ha abierto ni evolucionado durante la validación. No se inicia el desarrollo de ecosistemas.
