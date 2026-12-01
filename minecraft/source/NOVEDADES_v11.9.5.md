# 11.9.5 — Reconstrucción progresiva

- Preparación de geometrías de agua en pasos de 16 cavidades y 32 superficies; cola de sectores con presupuesto orientativo de 4 ms y publicación conjunta de fronteras conectadas. Se conserva la geometría anterior hasta publicar.
- Reutilización de mallas y atributos si coincide el número de vértices; nuevas asignaciones cuando cambia la topología.
- Corrige evolveSnow(null) al cambiar la altura del soporte. Diagnóstico con stack y contadores de cola/buffers.
- No cambia física ni almacenamiento. La planificación, la construcción individual de nieve y la publicación de grupos conectados aún pueden superar el presupuesto.
