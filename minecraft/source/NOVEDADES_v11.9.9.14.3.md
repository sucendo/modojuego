# 11.9.9.14.3 — Corrección del exportador de diagnósticos

El campo gameVersion se obtiene de la versión del paquete compilado por Vite, no de una constante fija. Se añade una prueba de regresión. Los informes anteriores que indiquen 11.9.9.12 pueden corresponder a compilaciones posteriores y no permiten identificar la versión real. No cambia la simulación ni el formato de partidas.
