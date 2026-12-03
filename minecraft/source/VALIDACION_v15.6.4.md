# Validación 11.9.9.15.6.4

- 613 pruebas completas pasadas, 0 fallidas y 0 omitidas; ejecución Node de referencia: 7,34 s.
- Compilación Vite 4.4.9 correcta: 3,15 s. Persiste el aviso de bundles mayores de 500 kB.
- `git diff --check` correcto.
- Prueba adicional del generador real tras añadir el ciclo completo guardar/descargar/recargar: 4 pruebas de integración pasadas.
- No se han ejecutado pruebas visuales, GPU ni dispositivos reales; no se consideran validados FPS, aspecto o comportamiento móvil.

Reproducción desde minecraft/source:

```sh
npm ci
npm test
npm run build
node --test tests/regionalRemoteSupply.test.mjs tests/regionalLavaRuntime.test.mjs tests/regionalWorldIntegration.test.mjs
```

La compilación de pruebas procede de `dist/`; la distribución alojada no se sustituye. Alcance y pendientes en NOVEDADES_v15.6.4.md. Mantener el PR #234 en borrador.
