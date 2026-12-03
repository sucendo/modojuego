# 11.9.9.15.6.2 — Evolución voluntaria y primeros procesos integrados

Estado: desarrollo en borrador, sin publicación. No certifica completado el vulcanismo ni la hidrografía.

- Gestor por partida desde «Evolucionar sistemas»: versiones instaladas, actualización del territorio nuevo, copia experimental integral y restauración reversible.
- Copia completa y actualización en una única transacción IndexedDB. La copia experimental tiene identidad independiente y no cambia la partida activa.
- Eliminadas las migraciones automáticas heredadas al cargar/importar. Las partidas mantienen su generación hasta una acción explícita.
- Perfil anterior persistente por territorio; protección rectangular de exploración, modificaciones, cauces, estaciones, marcadores y aparición, con margen y transición de 96 bloques.
- Cámaras huecas y chimeneas con reserva inicial finita; memoria persistente de inicialización y presupuesto finito de fisuras.
- Acuíferos locales conectados por materiales porosos; descargas geotérmicas debitadas del agua almacenada; geometría de vapor, fumarolas y chorros en validación.
- Extracciones regionales debitadas del solver finito; nieve desplazada/eliminada no se interpreta como deshielo.
- Diagnóstico de lava, acuíferos, ceniza, balances y presupuestos.

Validación inicial: las 583 pruebas de 15.6.1 y Vite pasaban antes de los cambios; 592 pruebas pasan en este checkpoint. Vite compila. La prueba visual no pudo ejecutarse: Chromium no está instalado funcionalmente y el navegador remoto no accede al servidor local. Sin mediciones en PC/móvil reales.

Pendientes de cierre: balance regional completo a larga distancia; cuencas independientes conectadas; acuíferos fuera del dominio local; caudal visible en todos los ríos; agotamiento/enfriamiento de los lagos de cráter antiguos; cascadas de lava y límites entre chunks; validación visual, exportación/importación real en navegador y rendimiento móvil. No se inicia 15.7.
