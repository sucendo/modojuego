# 11.9.4 — Agua subterránea y nieve sectorizadas

- Sectores visuales de 16×16, con dependencias de un bloque en los bordes, alturas compartidas y transiciones comunes. No cambia ninguna ecuación física ni los datos guardados.
- Conserva mallas no modificadas, elimina las descargadas, reutiliza muestras de columnas durante cada revisión. Nieve e hielo conservan supresión de caras internas y formas de construcción.
- Histéresis exclusivamente visual de hasta 4 mm (menor en volúmenes pequeños); se preservan cambios de estado seco/mojado y contacto con el techo.
- Diagnóstico incluye sectores y reconstrucciones. No se impone aún presupuesto de tiempo por fotograma; la primera carga o cambios masivos pueden seguir provocando tirones.
