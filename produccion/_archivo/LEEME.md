# Archivo de producción

Pruebas y versiones descartadas. Nada de aquí hace falta para producir un video. Archivado el 2026-12-22.

| Carpeta | Qué es | ¿Se puede volver a generar? |
|---|---|---|
| `scripts-voz/` | `narrar.py` (Kokoro), `prueba_gemini.py` y sus dependencias. Sustituidos por `produccion/voz.py`. No funcionan desde aquí: las rutas eran las de `produccion/` | Están en Git |
| `001/voz-kokoro/` | Narración completa con Kokoro (`v1`) y una prueba de un párrafo (`v1.1`) | Parecida, no idéntica garantizada |
| `001/voz-gemini-prueba/` | 3 párrafos repetidos para comprobar que la voz era constante | No igual |
| `001/planos-v1/` | Primeras imágenes fijas | Sí, están en Git |
| `001/planos-v2/` | Rondas 1 y 2 de la sección 5, y copia de las piezas de la ronda 2 | Los `.mp4` no: las piezas comunes cambiaron |
| `001/planos-v3-muestras/` | Muestras fijas de la ronda 3 | Sí, están en Git |
| `001/notebooklm/` | Fuente y prompt de la comparación con NotebookLM | Están en Git |
