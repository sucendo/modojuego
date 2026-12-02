# 11.9.9.14 — Humedad y evolución del suelo

- Corrige la fachada de pruebas de orientación de bloques de 11.9.9.13.
- Cuatro niveles visuales de humedad para los materiales naturales expuestos. El color por instancia se asigna de forma perezosa, no crea nuevas mallas, materiales o draw calls. Solo se suben cambios de color; se mantienen al crecer, intercambiar o reconstruir instancias.
- Aprovecha el escaneo existente de 48 columnas por cada 0,25 s y el límite de 16384 registros de suelo; poda acotada al moverse cerca del límite.
- Retención, drenaje y evaporación diferenciados según material. Tierra saturada puede convertirse en barro; barro seco vuelve a tierra. Máximo una transformación con invalidación hidráulica por ciclo. La hierba conserva su evolución.
- Formato de guardado de suelo de seis campos sin cambios; no se altera el generador ni la simulación de lava. Roca volcánica construible sigue fría.
- No añade todavía coberturas de ceniza, geología nueva, ni erosión. Pendiente verificar FPS en dispositivo real.
