# Minecraft.js 11.9.9.15.6 — Hidrografía regional (fase inicial)
 
- Nuevos mundos regionales: la red de ríos desciende por el relieve regional, con densidad de nacimientos, anchura, afluentes y tamaños de lagos distintos según región.
- La semilla y el perfil versionado identifican la caché; el mapa, el muestreo remoto y los chunks reutilizan el mismo generador.
- Se conserva el motor hidráulico dinámico anterior. No se altera la red de las partidas antiguas ni se activa automáticamente al ampliar Samuland.
- Se añaden pruebas de determinismo, descenso, soporte, compatibilidad del perfil y protección del terreno.
- Pendiente: migración optativa de partidas antiguas con continuidad comprobada en los límites; balance estacional, acuíferos regionales, caudal dinámico por precipitación y validación de rendimiento real.
