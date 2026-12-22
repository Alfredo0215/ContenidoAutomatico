# PLAN: estado del proyecto

Última actualización: 2026-12-22. Aquí van el estado y lo que sigue. Las decisiones vigentes están en `CLAUDE.md` y su historial en `docs/decisiones.md`.

## Estado y siguiente paso
- **Fase 1 en curso, video 001** (1816, el año sin verano). Ángulo: "¿Fue culpa del volcán? Del frío, casi seguro; de la lluvia, solo en parte."
- **Cerrados:** pasos 1, 2, 3 y 6 (tema, investigación, guion y voz). El audio dura 10:45 y está en `produccion/001/voz/`.
- **En marcha:** pasos 4, 5 y 7, sección por sección: guion visual → revisión del usuario → planos → sección montada → revisión. Hecha la sección 5 (`produccion/001/s5/`). **Quedan 6: 1, 2, 3, 4, 6 y 7.** La estructura visual cambia entre secciones: no se copia la de la 5.
- **Siguiente acción (Claude, cuando el usuario lo pida):** escribir el guion visual de la sección 1 (Gancho) en `produccion/001/s1/guion-visual.md`. Antes, leer los criterios sobre los primeros 30 segundos en `docs/investigacion/arranque-de-canal/01-conocimiento.md`.
- **En paralelo (usuario):** crear el canal antes de la primera subida. Falta confirmar cuenta (recomendado: canal nuevo dentro de la cuenta de Google actual), nombre y tono (serio o cercano). Con el tono, Claude propone nombres.

### Pendientes del video 001
- **Sección 3:** buscar el cuadro de la IMG 7 y verificar sus derechos.
- **Antes de la música y el ensamblado:** el usuario elige la música y se verifica su licencia; reverificar costo y condiciones de CapCut [volátil]; localizar dónde guarda sus proyectos, para la copia de seguridad.
- **Paso 9:** decidir si la lectura del guion del 2026-12-17 cuenta como la lectura contra la ficha que exige la condición 3 del 2026-12-13. Los puntos conocidos sin corregir están en `docs/decisiones.md`, 2026-12-17.
- **Antes del paso 10:** canal creado, teléfono verificado (hace falta para miniatura propia o videos de más de 15 min) y verificación en dos pasos activa [volátil].
- **Al cerrar el video:** repartir en `metricas/registro-001.md` las 3-4 h de la prueba de la sección 5 entre coste de una sola vez y trabajo del video. Recalcular el pago por hora con las horas y vistas reales (fórmula en `docs/analisis/prueba-rentabilidad.md`, "Método"); mide el proceso asistido, porque solo cuenta los minutos del usuario.

## Fases
| Fase | Qué es | Criterio de aceptación |
|---|---|---|
| 0. Nicho a mano | **Cerrada (2026-11-03)** | — |
| 1. Producir 3-5 videos casi a mano | Con herramientas existentes; anotar cada paso | Registro de tiempo y costo por paso de cada video |
| 2. Automatizar paso a paso | Empezar por el paso más repetido o más costoso según el registro de la fase 1 | Cada etapa automatizada funciona y se prueba por separado |
| 3. Orquestador | Un agente que encadena las etapas | Solo cuando las etapas funcionan por separado |

Regla: no se automatiza un paso que no se haya hecho a mano varias veces. Excepción aceptada: la animación por código (2026-12-22).

Se hace un video completo hasta el paso 10 (publicado), se revisa el registro y solo después se empieza el siguiente. El paso 11 no bloquea.

## Carpetas y scripts
```
tema/
  tema-NNN.md ángulo, fuentes, por qué este tema
  medicion/   común: medir_temas.py (API de YouTube) y los .csv medidos, con su fecha en el nombre
guion/        guion-NNN.md
produccion/
  voz.py      común: guion → audio (Gemini TTS)
  animacion/  común: motor, piezas, tipos de plano, exportar y unir (empezar por su LEEME.md)
  NNN/voz/    un .wav por sección y narracion-NNN.wav
  NNN/sN/     guion-visual.md, planos (.html y .mp4), montaje.json y seccion-N.mp4
  NNN/        video-NNN.mp4 (final)
  _archivo/   pruebas y versiones descartadas (ver su LEEME.md)
publicar/     ficha de subida y revisión (se crea en el paso 8)
metricas/     registro-NNN.md (tiempo, costo y resultados)
docs/         decisiones.md, analisis/ (nicho, imágenes y herramientas) e investigacion/ (dossiers)
```
Las etapas se pasan archivos: así cada una se prueba sola y se puede cambiar una herramienta sin tocar el resto.

- **Voz:** `produccion\.venv\Scripts\python produccion\voz.py 001`; `--solo N` para probar y `--rehacer 3 5` para repetir secciones. Necesita `GEMINI_API_KEY`. Nivel gratuito: 3 llamadas/min y 10/día [volátil]; una llamada por sección. No regenera las secciones que ya tienen `.wav`.
- **Animación:** necesita Edge, Node.js y FFmpeg.

Salidas y versiones (lo vigente nunca lleva número; un `-vN` en `_archivo/` es una versión anterior, y `v1` es la más antigua):

| Genera | Salida vigente | Al generar otra vez |
|---|---|---|
| `voz.py` | `produccion/NNN/voz/sN.wav` | La anterior pasa a `_archivo/NNN/voz/sN-v1.wav` |
| `voz.py` | `narracion-NNN.wav`, en la misma carpeta | Se rehace uniendo las secciones vigentes |
| `exportar.mjs` | `produccion/NNN/sN/plano.mp4` | Se sustituye: sale de su `.html`, que está en Git |
| `unir.mjs` | `produccion/NNN/sN/seccion-N.mp4` | La anterior pasa a `_archivo/NNN/sN/seccion-N-v1.mp4`, solo si cambió |
| CapCut (a mano) | `produccion/NNN/video-NNN.mp4` | Mueve antes la anterior a `_archivo/NNN/video-NNN-v1.mp4` |
| `medir_temas.py` | `tema/medicion/NOMBRE-fecha.csv` | Se conservan todas: `-v2`, `-v3` si es el mismo día |

- **Medir temas:** `tema\medicion\.venv\bin\python.exe tema\medicion\medir_temas.py` (este entorno usa `bin\`, no `Scripts\`). Necesita `YOUTUBE_API_KEY`. Antes de usarlo, cambia `BUSQUEDAS` y `NOMBRE`.
- Git no guarda `.mp4`, `.wav` ni `.mp3`: solo los protege la copia de seguridad a mano. Para un video, basta copiar `produccion/NNN/` y el proyecto de CapCut.

## Pasos de un video
| # | Paso | Resultado | Carpeta |
|---|---|---|---|
| 1 | Elegir tema y ángulo propio | `tema-NNN.md` | `tema/` |
| 2 | Investigar y verificar cada dato en su fuente | Notas con fuentes | `tema/` |
| 3 | Escribir el guion: 1.180-1.760 palabras para 8-12 min (147 por minuto, medido en el 001) | `guion-NNN.md` | `guion/` |
| 4 | Guion visual de la sección y derechos de cada imagen ajena | `guion-visual.md` | `produccion/NNN/sN/` |
| 5 | Crear los planos | `.html` y `.mp4` | `produccion/NNN/sN/` |
| 6 | Generar la voz, escucharla entera (nombres y cifras) y cerrarla | Audio | `produccion/NNN/voz/` |
| 7 | Montar cada sección por código; música y ensamblado final en CapCut | `video-NNN.mp4` | `produccion/NNN/` |
| 8 | Título, miniatura y descripción con fuentes | Ficha de subida | `publicar/` |
| 9 | **Revisión humana** con la lista de abajo | Aprobado o corregir | `publicar/` |
| 10 | Subir a mano desde YouTube Studio | Video publicado | — |
| 11 | Anotar resultados a los 7 y 28 días | Vistas, CTR, duración media vista | `metricas/` |

Orden real: 1, 2, 3, 6 y luego 4, 5 y 7 sección por sección. La voz va antes porque los planos se ajustan a sus tiempos.

El ángulo es una decisión del usuario. El registro se hace copiando las tablas de `metricas/registro-001.md`; su última columna ("¿Se repite igual en cada video?") prepara la fase 2. Crear el canal se anota aparte, como coste de una sola vez.

### Lista de revisión antes de publicar
- [ ] Cada imagen explica algo; ninguna es decoración.
- [ ] La estructura es distinta a la de los videos anteriores, y no solo cambia la superficie ni el movimiento de cámara.
- [ ] Regla 1: el ángulo o la investigación se distingue de los demás videos.
- [ ] Regla 3: cada imagen o audio ajeno tiene los derechos verificados y anotados. Una obra antigua puede ser libre, pero la foto o el escaneo pueden tener su propia licencia.
- [ ] Regla 4: si hay imágenes realistas generadas con IA de personas, lugares o eventos, se declara contenido sintético. Las claramente ilustrativas no lo exigen [F2, F13].
- [ ] Regla 4 (voz): comprobado en [F2, F13] si la narración con TTS obliga a declararlo, y aplicado.
- [ ] La descripción aclara los símbolos que parecen datos (en el 001: los óvalos de presión).
- [ ] Regla 5: el usuario aprueba el video.

## Preguntas abiertas
- **Al cerrar la fase 1, no antes:** qué métricas se miran en N = 15 y qué valor obliga a cambiar de nicho. Sin confirmar si N = 15 juzga a la vez costo, proceso y nicho.
- **En N = 15:** Historia sigue sin una vista esperada medida. Si se compara con #2, falta aplicarle la misma corrección de canales.
- **Presupuesto mensual:** sin fijar; se decide con el registro de costos real.
- **Costo por video frente al ingreso, y camino a los umbrales de monetización:** la fase 1 mide lo primero y empieza a dar datos de lo segundo.
- **Solo fase 2:** restricción a "privado" en subidas por API; las fuentes se contradicen. Hacer una subida de prueba antes de diseñar ese paso.
- **Opcional para #4:** señal de patrocinio en las descripciones de sus 25 videos (método en `docs/analisis/nichos-candidatos.md`).
- **Tiempo por video:** el usuario no lo sabe aún; no preguntarlo otra vez, sale del registro.

## Qué leer según la tarea
- Animar o montar → `produccion/animacion/LEEME.md`; ejemplo terminado: `produccion/001/s5/guion-visual.md`
- Publicar, titular, medir, monetizar o consultar políticas → `docs/investigacion/INDICE.md`
- Derechos según el origen de una imagen → `docs/analisis/imagenes-condiciones-y-derechos.md`
- Razón o fecha de una decisión → `docs/decisiones.md`
- Reabrir el nicho (N = 15) → `docs/analisis/criterios-nicho.md`, `nichos-candidatos.md`, `prueba-rentabilidad.md` e `hipotesis-historia.md`
- Herramientas ya descartadas → `docs/analisis/herramientas-evaluadas.md`
