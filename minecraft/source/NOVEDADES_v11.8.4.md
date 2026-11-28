# 11.8.4 — Salto y creación de mundos

- Salto táctil inmediato al pulsar, sin esperar a soltar ni duplicar el clic.
- Crear mundo requiere un solo toque y muestra progreso/error persistente. El mundo actual sigue guardándose primero.
- Se distinguen cuota agotada, almacenamiento bloqueado y límite de 50 mundos. No se eliminan partidas automáticamente.
- Se muestra el tamaño estimado de los datos del juego y se permite exportar cada mundo sin cambiar de partida.
- No se migra todavía a IndexedDB; el formato 19 sigue intacto. La causa del fallo del dispositivo debe confirmarse mediante el mensaje.
