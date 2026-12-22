# PLAN: estado del proyecto

Última actualización: 2026-12-22. Las decisiones vigentes están resumidas en `CLAUDE.md` ("Decisiones vigentes") y el historial completo en `docs/decisiones.md`; este archivo guarda el estado y lo que sigue.

## Estado actual
- **Fase 0 cerrada (2026-11-03).**
- **Fase 1: plan aceptado (2026-11-05), video 001 en curso (paso 3 cerrado el 2026-12-17).** Producir y publicar 3-5 videos casi a mano, anotando tiempo y costo de cada paso.
- **Siguiente acción (Claude, cuando el usuario lo pida): escribir el guion visual de la sección 1 (Gancho) en `produccion/guion-visual-001-s1.md`.** El usuario lo revisa antes de dibujar. Quedan 6 secciones: 1, 2, 3, 4, 6 y 7. Pasos 3 y 6 cerrados.
- **En paralelo (usuario): crear el canal antes de la primera subida.** Falta confirmar cuenta (recomendado: canal nuevo dentro de la cuenta de Google actual), nombre y tono (serio o cercano). Con el tono, Claude propone nombres.
- Código del proyecto: `Info-youtube/Script.py` (toma de datos del paso 4), `produccion/prueba_gemini.py` (paso 6, voz con Gemini; el que se usa) y `produccion/narrar.py` (Kokoro; queda hasta la migración). Uso: `produccion\.venv\Scripts\python produccion\prueba_gemini.py 001 [num_secciones] [vN para continuar]`; necesita la variable `GEMINI_API_KEY`. Nivel gratuito: 3 llamadas/min y 10/día [volátil]; un guion = 1 llamada por sección. Animación y montaje (adoptado para el video 001): `produccion/animacion/`, uso en su `LEEME.md`; necesita Edge, Node.js y FFmpeg.

## Fases
| Fase | Qué es | Criterio de aceptación |
|---|---|---|
| 0. Nicho a mano | Aplicar los criterios de `docs/analisis/criterios-nicho.md` | 2-3 finalistas con tabla llena y prueba de rentabilidad hecha; nicho, idioma y formato registrados en `docs/decisiones.md` |
| 1. Producir 3-5 videos casi a mano | Con herramientas existentes; anotar cada paso | Registro de tiempo y costo por paso de cada video |
| 2. Automatizar paso a paso | Empezar por el paso más repetido o más costoso según el registro de la fase 1 | Cada etapa automatizada funciona y se prueba por separado |
| 3. Orquestador | Un agente que encadena las etapas | Solo cuando las etapas funcionan por separado |

Regla: no se automatiza un paso que no se haya hecho a mano varias veces.

## Arquitectura
Carpetas confirmadas por el usuario (2026-11-05). Un solo proyecto con etapas independientes que se pasan archivos:

```
tema/       → tema-NNN.md (ángulo, fuentes, por qué este tema)
guion/      → guion-NNN.md
produccion/ → video-NNN.mp4 · prueba_gemini.py, narrar.py + .venv/ (Python 3.12) · prueba-gemini-NNN/vN/ (un .wav por sección y narracion-NNN.wav)
              animacion/ (común a todos los videos) · guion-visual-NNN.md · imagenes-NNN/ (planos .html y .mp4) · notebooklm-NNN/
publicar/   → revisión humana + subida
metricas/   → registro-NNN.md (tiempo y costo por paso, y resultados a 7 y 28 días)
```

Por qué: las etapas comparten datos (no son dos programas), y separarlas por archivos permite probar cada una sola y cambiar la herramienta de producción sin tocar el resto.

## Siguiente paso
**Video 001 (1816, el año sin verano): paso 4.** Empezado el 2026-12-12; registro en `metricas/registro-001.md`.
- Paso 1 cerrado (2026-12-12): `tema/tema-001.md`, ángulo "¿Fue culpa del volcán? Del frío, casi seguro; de la lluvia, solo en parte."
- Paso 2 cerrado (2026-12-12): 4 fuentes leídas (Schurer 2019, Trigo 2009, Zerefos 2007, Barquín Gil 1999) y diferencia con los dos videos más vistos confirmada. Detalle en la ficha.
- Paso 3 cerrado (2026-12-17): guion v1 aceptado sin cambios para el piloto, 15 min de lectura. Hay puntos conocidos sin corregir (lista en `docs/decisiones.md`, 2026-12-17); el paso 9 decide si la lectura cuenta como la lectura contra la ficha que exige la condición 3 del 2026-12-13.
- Paso 6 cerrado (2026-12-17): audio `produccion/prueba-gemini-001/v2` revisado entero y con copia de seguridad. Unas 5 h en total: al menos 30 min de generar y revisar el audio (paso 6) y unos 270 de montar el entorno, que se anotan como coste de una sola vez (ver `metricas/registro-001.md`).
1. Pasos 4, 5 y 7, sección por sección: guion visual → revisión del usuario → planos → sección montada → revisión. Fuera solo hay que buscar el cuadro de la IMG 7 y verificar sus derechos. La estructura visual cambia entre secciones: no se copia la de la sección 5.

**Prueba de montaje por código: cerrada y adoptada (2026-12-22).** Razones en `docs/decisiones.md`; resultados en `produccion/guion-visual-001-s5.md`. Sección 5 terminada: `produccion/imagenes-001/v3/seccion-5.mp4`. Lo común está en `produccion/animacion/` (empezar por su `LEEME.md`).

Pendientes que se resuelven antes del paso indicado (no bloquean el inicio):
- Antes del paso 7: el usuario elige la música y se verifica su licencia.
- Al cerrar el video 001: repartir en `metricas/registro-001.md` las 3-4 h de la prueba entre coste de una sola vez y trabajo del video.
- Migración (fase D del plan de voz): pasar la síntesis de Gemini a `narrar.py` y retirar Kokoro. Claude propone el código; se hace cuando el usuario lo pida, no bloquea el video 001.
- Antes del paso 7: reverificar costo y condiciones de CapCut [volátil] y localizar dónde guarda sus proyectos.
- Antes del plano de la sección 1: leer los criterios sobre los primeros 30 segundos en `docs/investigacion/calentamiento-canal-youtube/01-conocimiento.md`.
- Antes del paso 10: canal creado, teléfono verificado (sin eso, máximo 15 min por video, y el guion 001 ronda los 15) y verificación en dos pasos activa en la cuenta de Google [volátil].

Notas que siguen vigentes:
- **Tiempo por video:** el usuario no lo sabe aún (2026-11-03). No preguntarlo otra vez. Al terminar el primer video de la fase 1, recalcular el pago por hora con las horas reales (fórmula en `prueba-rentabilidad.md`, "Método"). Para las vistas se usan las del propio video, porque la mediana de 8.056 ya no sirve. Los minutos del registro son los del usuario; el trabajo de Claude (búsqueda y lectura de fuentes) no se cuenta. El pago por hora calculado con ellos mide el proceso asistido, no el hecho a mano.
- **Nichos de reserva:** #2 Divulgación, #10-es y #9-es (detalle en `nichos-candidatos.md`, "Finalistas para el paso 5").
- **Pendiente opcional para #4:** la señal de patrocinio en las descripciones de sus 25 videos (método en `nichos-candidatos.md`). Es indirecta y no bloquea nada.

## Plan de la fase 1 (aceptado el 2026-11-05)
Se hace un video completo hasta el paso 10 (publicado), se revisa el registro y solo después se empieza el siguiente. El paso 11 (métricas a 7 y 28 días) no bloquea: se anota mientras ya se trabaja en el siguiente video. Los 3-5 videos se publican. Criterio de aceptación: registro de tiempo y costo por paso de cada video.

### Hipótesis de Historia (cerrada)
**Cerrada el 2026-11-08:** el hueco de #4 bajó de 3 a 2 y la mediana quedó "sin base"; la referencia de vistas son los propios videos publicados. Método, categorías y tablas: `docs/analisis/hipotesis-historia.md`.

### Pasos de un video
| # | Paso | Resultado | Carpeta |
|---|---|---|---|
| 1 | Elegir tema y ángulo propio | `tema-NNN.md`: ángulo, fuentes, por qué este tema | `tema/` |
| 2 | Investigar y verificar cada dato en su fuente | Notas con fuentes | `tema/` |
| 3 | Escribir el guion (unas 1.000-1.800 palabras [Inferencia]; medir el ritmo real al grabar) | `guion-NNN.md` | `guion/` |
| 4 | Planear las imágenes y verificar derechos | Lista: imagen, qué explica, origen, licencia | `produccion/` |
| 5 | Crear mapas, líneas de tiempo y diagramas | Imágenes | `produccion/` |
| 6 | Generar la voz con Gemini TTS, escucharla entera (nombres y cifras) y cerrarla de una vez | Audio | `produccion/` |
| 7 | Montar por código; música y ensamblado final en CapCut | `video-NNN.mp4` | `produccion/` |
| 8 | Título, miniatura y descripción con fuentes | Ficha de subida | `publicar/` |
| 9 | **Revisión humana** con la lista de abajo | Aprobado o corregir | `publicar/` |
| 10 | Subir a mano desde YouTube Studio | Video publicado | `publicar/` |
| 11 | Anotar resultados a los 7 y 28 días (en paralelo con el siguiente video) | Vistas, CTR, duración media vista | `metricas/registro-NNN.md` |

Orden real: 1, 2, 3, 6 y luego 4, 5 y 7 sección por sección. La voz va antes que las imágenes porque los planos se ajustan a sus tiempos.

Si la IA ayuda con el guion, cada dato se verifica en la fuente y el ángulo es una decisión del usuario. Crear el canal se hace una sola vez y se anota aparte.

### Tabla de registro (una por video, en `metricas/registro-NNN.md`)
| Paso | Minutos | Costo US$ | Herramienta | Qué tardó más | ¿Se repite igual en cada video? |
|---|---|---|---|---|---|
| 1. Tema y ángulo | | | | | |
| … | | | | | |
| 11. Métricas | | | | | |
| **Total** | | | | | |

La última columna prepara la fase 2. Una suscripción mensual se reparte entre los videos de ese mes.

### Herramientas
- Editor: CapCut, gratis para edición manual según `02-panorama.md` [volátil]: reverificar al empezar.
- Descript (~US$24/mes [volátil]): solo si el registro muestra que la edición es el paso más lento.
- AS Video Studio: no encaja [Inferencia]; impone animación narrada y voz de Cartesia.
- Voz: Gemini 3.8 Flash TTS, voz `Charon`, por API (2026-12-17; antes Kokoro-82M). Precio y límites [volátil]: reverificar antes de pagar o si falla una ejecución.
- Sin evaluar: creación de mapas y gráficos, y bancos de imágenes.

### Lista de revisión antes de publicar
- [ ] Cada imagen explica algo; ninguna es decoración.
- [ ] La estructura es distinta a la de los videos anteriores, y no solo cambia la superficie.
- [ ] El movimiento de cámara no se usa como única variación.
- [ ] Regla 1: el ángulo o la investigación se distingue de los demás videos.
- [ ] Regla 3: cada imagen o audio ajeno tiene los derechos verificados y anotados. Una obra antigua puede ser libre, pero la foto o el escaneo pueden tener su propia licencia.
- [ ] Regla 4: si hay imágenes realistas generadas con IA de personas, lugares o eventos, se declara como contenido sintético al subir. Las claramente ilustrativas no lo exigen [F2, F13].
- [ ] Regla 4 (voz): comprobado en [F2, F13] si la narración con TTS (Gemini) obliga a declarar contenido sintético, y aplicado.
- [ ] Regla 5: el usuario aprueba el video antes de publicarlo.

### Puntos abiertos según la fase
- Fase 1: costo real por video frente al ingreso (la fase lo mide) y camino a los umbrales de monetización (empieza a dar datos, no lo resuelve).
- Solo fase 2: restricción a "privado" en subidas por API.

## Tareas de mantenimiento pendientes (las hace el usuario)
- **`requirements.txt`: hecho (2026-11-08).** Para regenerarlo, usa `Info-youtube\.venv\bin\python.exe -m pip freeze`: este `.venv` usa `bin\`, no `Scripts\`.
- **Copia de seguridad: definida (2026-11-08; ver `docs/decisiones.md`).** Se hace a mano en un disco externo o USB, tras el paso 6 (grabar la voz) y tras el paso 7 (exportar). `.gitignore` deja fuera `*.mp4`, `*.wav` y `*.mp3`, así que Git no los protege. Tener listo el disco y localizar los proyectos de CapCut figuran como pendientes en "Siguiente paso" (antes de los pasos 6 y 7).

- **`Script.py`, línea 80:** el mensaje dice `datos_youtube.csv`, pero el archivo se guarda como `temas_medidos.csv` (línea 75). No rompe nada; el mensaje engaña.

## Preguntas abiertas
- Punto de revisión del nicho: **N = 15 videos publicados** (decidido el 2026-11-01). Sin confirmar por el usuario: si es un único punto de revisión que juzga a la vez costo, proceso y nicho.
- Métricas de N = 15 y valor que obliga a cambiar de nicho: se definen **al cerrar la fase 1**, con datos reales de tiempo y costo. No resolverlo antes.
- Formato: **decidido** (2026-11-03): largo de 8-12 min, planos animados por código (video 001) y voz sintética (Gemini desde 2026-12-17), sin Shorts en la fase 1 (ver `docs/decisiones.md`).
- Arquitectura: carpetas **confirmadas** (2026-11-05). Se prueban al usarlas en la fase 1.
- En la revisión de N = 15 hay que volver a mirar que Historia sigue sin una vista esperada medida. Si entonces se compara con otro nicho, falta aplicar a #2 la misma corrección de canales que a #4.
- Presupuesto mensual: sin fijar. La prueba de rentabilidad ya se hizo y supuso $0 por video en la fase 1. Falta que el usuario decida si lo fija con el registro de costos real.
- Ver también "Puntos abiertos" en `CLAUDE.md`.

## Qué leer según la tarea
- Investigar o comparar nichos → `docs/analisis/criterios-nicho.md`
- Prueba de rentabilidad → `docs/analisis/criterios-nicho.md`, `docs/analisis/nichos-candidatos.md` (factor idioma y paso 4), `docs/analisis/formato-imagenes-fijas.md`, `docs/investigacion/Youtube-contenido-ia/02-panorama.md`
- Decidir formato o fuentes de imagen → `docs/analisis/formato-imagenes-fijas.md`
- Elegir herramienta de producción → `docs/analisis/herramientas-evaluadas.md`
- Razón o fecha de una decisión pasada → `docs/decisiones.md`
- Método y resultado de la hipótesis de Historia (categorías, canales clasificados) → `docs/analisis/hipotesis-historia.md`
- Publicar, titular o medir un video, o buscar qué dossier cubre un tema → `docs/investigacion/INDICE.md`
