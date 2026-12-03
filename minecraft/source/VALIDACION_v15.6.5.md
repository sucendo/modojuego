# Validación 11.9.9.15.6.5

- 625 pruebas completas pasadas, 0 fallidas, 0 omitidas; referencia Node: 7,73 s.
- Vite 4.4.9: compilación correcta en 3,33 s. Persiste el aviso de bundles mayores de 500 kB.
- `git diff --check`: correcto.
- Base 15.6.4: 613 pruebas pasadas antes de comenzar.

Comprobaciones nuevas: drenaje compartido y sin ciclos, confluencias, lagos y rebosaderos, balances húmedos/secos, conexión de acuíferos, fuentes locales con débito regional, descarga de galerías y cierre impermeable, límites de trabajo, guardado/importación y rechazo de masa manipulada. La prueba con World/WorldChunk comprueba generación de geometría y la preservación byte a byte del territorio anterior; solo omite la descarga de imágenes, sin ejecutar GPU.

Reproducción desde minecraft/source:

```sh
npm ci
npm test
npm run build
node --test tests/regionalWatersheds.test.mjs tests/regionalWorldIntegration.test.mjs
```

No se certifican apariencia, FPS ni funcionamiento móvil. No se han abierto partidas reales. La distribución alojada y main permanecen sin actualizar. Alcance y límites físicos en NOVEDADES_v15.6.5.md; mantener el PR en borrador.
