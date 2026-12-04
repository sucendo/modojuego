# Apex v0.15.4 — Barreras 3D (primera fase)
- Geometría visual compartida para Canvas y WebGL2; no se modifican los SVG, JSON ni colisiones existentes.
- Hormigón con grosor y juntas; Tecpro con módulos; SAFER con perfiles metálicos; guardarraíl con tres perfiles y soportes; neumáticos con bandas y juntas estilizadas; PIT_WALL con cuerpo de hormigón sin juntas modulares.
- Los perfiles se generan cerca de cámara (110 m móvil / 190 m escritorio) y se cachean por tramo; a distancia permanece la representación ligera. Las uniones siguen normales de las polilíneas.
- PIT_WALL puede indicarse con data-apex-type="barrier" y data-apex-barrier="PIT_WALL". No se inventan ubicaciones. Las estructuras pit wall stand y los neumáticos cilíndricos detallados quedan pendientes.
- Prueba: node apex/tests/barrier-profiles-v154.cjs. Pendiente comprobar render real, FPS, reversión de contexto WebGL y coherencia de colisiones/anchura visual. No es una certificación de protecciones reales.
