# Apex v0.15.4 — Barreras 3D y pit wall
- Perfiles volumétricos compartidos por Canvas y WebGL2: hormigón, Tecpro, SAFER, Armco, neumáticos apilados con anillos huecos, PIT_WALL, PIT_WALL_STAND e IMPACT_ATTENUATOR.
- Muros WALL existentes: coronación y cara posterior de medio espesor hacia el exterior, sin mover el plano de publicidad ni la colisión.
- Detalle hasta 110 m móvil / 190 m escritorio; neumáticos anulares sólo hasta 24/42 m, después bandas de bajo coste. Caché independiente por detalle. Culling con margen de volumen.
- Roles SVG: pit-wall, pit-wall-stand e impact-attenuator. Los puestos son decorativos; las protecciones de morro añadidas sobre el muro existente no cambian su colisión. Los SVG de Melbourne y Madrid contienen elementos modelados a partir de sus muros y carriles, no levantamientos topográficos. Se omiten stands sin margen estimado; no se generan en zonas sin geometría autorizada.
- La física, guardados, datos JSON y trazados originales se conservan. Se añaden únicamente elementos SVG decorativos.
- Prueba: node apex/tests/barrier-profiles-v154.cjs. Se ejecutaron comprobaciones aisladas sobre funciones reales de geometría, caché/LOD y volumen de WALL. Falta validación en navegador, FPS y comprobación visual en los circuitos. No equivale a homologación real.
