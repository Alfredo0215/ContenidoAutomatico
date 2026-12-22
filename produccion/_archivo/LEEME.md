# Archivo de producción

Pruebas y versiones descartadas. Nada de aquí hace falta para producir un video. Lo de la tabla se archivó el 2026-12-22.

`voz.py` y `unir.mjs` guardan aquí las versiones anteriores: `NNN/voz/sN-v1.wav` y `NNN/sN/seccion-N-v1.mp4`. `v1` es la más antigua; la vigente está en `produccion/NNN/`, sin número.

| Carpeta | Qué es | ¿Se puede volver a generar? |
|---|---|---|
| `scripts-voz/` | `narrar.py` (Kokoro), `prueba_gemini.py` y sus dependencias. Sustituidos por `produccion/voz.py`. No funcionan desde aquí: las rutas eran las de `produccion/` | Están en Git |
| `001/planos-v1/` | Primeras imágenes fijas | Sí, están en Git |
| `001/planos-v2/` | Rondas 1 y 2 de la sección 5, y copia de las piezas de la ronda 2 | Los `.html` están en Git; los `.mp4` se borraron y no saldrían iguales, porque las piezas comunes cambiaron |
| `001/planos-v3-muestras/` | Muestras fijas de la ronda 3 | Sí, están en Git |
| `001/notebooklm/` | Fuente y prompt de la comparación con NotebookLM | Están en Git |

Borrado el 2026-12-22 con el visto bueno del usuario: narraciones de Kokoro, pruebas de voz de Gemini y `.mp4` de `planos-v2/`.
