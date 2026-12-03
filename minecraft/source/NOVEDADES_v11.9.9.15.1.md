# 11.9.9.15.1 — Motor climático regional

- 12 perfiles climáticos: temperatura de referencia, humedad, amplitud térmica y pronósticos deterministas.
- Temperatura según hora, nubosidad y altitud; transiciones suaves de clima de 96 bloques alineadas con provincias de 15.0.
- Precipitación local convertida en lluvia/nieve por temperatura, polvo en climas secos. Humedad y clima en HUD y menú.
- Nieve, deshielo y suelo consultan su propia columna, no el clima del jugador. Sin nuevos bucles, mallas ni datos guardados; 48 columnas por ciclo como antes.
- Mundos sin regiones y territorio protegido mantienen pronóstico original. El interruptor meteorológico desactiva precipitación.
- No se cambia altura, cuevas, hielo generado, ríos, caudal, lava, ni estratos. El deshielo todavía no aporta volumen al río; sigue el modelo anterior. Sin estaciones ni ceniza acumulable en esta fase.
- Formato de guardado v20 sin modificaciones.
