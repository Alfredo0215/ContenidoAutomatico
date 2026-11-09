# PLAN: estado del proyecto

Última actualización: 2026-11-08. Las decisiones tomadas están en `CLAUDE.md` (sección "Decisiones"); este archivo guarda el estado y lo que sigue.

## Estado actual
- **Fase 0 cerrada (2026-11-03).** Nicho: #4 Historia · ES. Formato: largo de 8-12 min, imágenes fijas y voz propia. Idioma provisional: español. Todo se revisa en N = 15.
- **Fase 1: plan aceptado (2026-11-05), sin empezar.** Producir y publicar 3-5 videos casi a mano, anotando tiempo y costo de cada paso. Primera acción: revisar los dos canales de la hipótesis (ver "Siguiente paso").
- El único código del proyecto es `Info-youtube/Script.py` (toma de datos del paso 4). Elegir nicho no se convierte en software: es una decisión que se toma una vez, y automatizarla cuesta más que tomarla.

## Fases
| Fase | Qué es | Criterio de aceptación |
|---|---|---|
| 0. Nicho a mano | Aplicar los criterios de `docs/analisis/criterios-nicho.md` | 2-3 finalistas con tabla llena y prueba de rentabilidad hecha; nicho, idioma y formato registrados en "Decisiones" de `CLAUDE.md` |
| 1. Producir 3-5 videos casi a mano | Con herramientas existentes; anotar cada paso | Registro de tiempo y costo por paso de cada video |
| 2. Automatizar paso a paso | Empezar por el paso más repetido o más costoso según el registro de la fase 1 | Cada etapa automatizada funciona y se prueba por separado |
| 3. Orquestador | Un agente que encadena las etapas | Solo cuando las etapas funcionan por separado |

Regla: no se automatiza un paso que no se haya hecho a mano varias veces.

## Arquitectura
Carpetas confirmadas por el usuario (2026-11-05). Un solo proyecto con etapas independientes que se pasan archivos:

```
tema/       → tema-NNN.md (ángulo, fuentes, por qué este tema)
guion/      → guion-NNN.md
produccion/ → video-NNN.mp4
publicar/   → revisión humana + subida
metricas/   → resultados que alimentan la elección del siguiente tema
```

Por qué: las etapas comparten datos (no son dos programas), y separarlas por archivos permite probar cada una sola y cambiar la herramienta de producción sin tocar el resto.

## Siguiente paso
**Fase 0 cerrada (2026-11-03).** Resultados:
- Embudo de nichos (lista amplia, filtros A y B, tabla con pesos): `docs/analisis/nichos-candidatos.md`.
- Prueba de rentabilidad, con su método y fórmulas: `docs/analisis/prueba-rentabilidad.md`.
- Decisiones (nicho, idioma, formato, desempate): "Decisiones" de `CLAUDE.md`.

**Siguiente acción: fase 1**, con el plan de abajo. La primera tarea es comprobar la hipótesis de Historia.

Notas que siguen vigentes:
- **Tiempo por video:** el usuario no lo sabe aún (2026-11-03). No preguntarlo otra vez. Al terminar el primer video de la fase 1, recalcular el pago por hora con las horas reales (fórmula en `prueba-rentabilidad.md`, "Método").
- **Nichos de reserva:** #2 Divulgación, #10-es y #9-es (detalle en `nichos-candidatos.md`, "Finalistas para el paso 5").
- **Pendiente opcional para #4:** la señal de patrocinio en las descripciones de sus 25 videos (método en `nichos-candidatos.md`). Es indirecta y no bloquea nada.

## Plan de la fase 1 (aceptado el 2026-11-05)
Se hace un video completo, se revisa el registro y solo después se empieza el siguiente. Los 3-5 videos se publican. Criterio de aceptación: registro de tiempo y costo por paso de cada video.

### Antes del primer video: comprobar la hipótesis de Historia
**Hipótesis:** parte de la demanda medida viene de contenido de misterio o hecho en masa con IA, no de divulgación con fuentes.
1. Fijar antes las categorías: divulgación con fuentes, misterio o sensacionalista, posible producción masiva e institucional.
2. Revisar primero Secretos del Pasado y Crónicas en Documental, los dos únicos que sostienen el 3 en hueco. Si uno no es comparable, hueco baja a 2. Si ninguno lo es, baja a 1 y #4 queda dudoso.
3. Señales que hay que mirar a mano (indicios, no pruebas): frecuencia de subida, voz sintética, videos casi idénticos y fuentes en la descripción.
4. Clasificar los 25 videos de #4 de `Info-youtube/datos_youtube.csv` y recalcular la mediana sin los que no sean comparables. Si queda casi sin muestra, no hay base para esperar 8.056 vistas.
5. Comparar los resultados de los videos publicados con esa mediana corregida.

El resultado no cambia el nicho antes de la fase 1: los 3-5 videos se hacen igual, porque sus datos de tiempo y costo sirven con cualquier nicho. Si el hueco baja a 1 y #4 queda dudoso, el nicho se reabre **al cerrar la fase 1**, sin esperar a N = 15 (regla fijada el 2026-11-08, antes de ver el resultado). Si el hueco queda en 2 o 3, el resultado se usa en la revisión de N = 15. Límites: la clasificación es subjetiva, la muestra es pequeña y 3-5 videos de un canal nuevo no confirman la hipótesis.

### Pasos de un video
| # | Paso | Resultado | Carpeta |
|---|---|---|---|
| 1 | Elegir tema y ángulo propio | `tema-NNN.md`: ángulo, fuentes, por qué este tema | `tema/` |
| 2 | Investigar y verificar cada dato en su fuente | Notas con fuentes | `tema/` |
| 3 | Escribir el guion (unas 1.000-1.800 palabras [Inferencia]; medir el ritmo real al grabar) | `guion-NNN.md` | `guion/` |
| 4 | Planear las imágenes y verificar derechos | Lista: imagen, qué explica, origen, licencia | `produccion/` |
| 5 | Crear mapas, líneas de tiempo y diagramas | Imágenes | `produccion/` |
| 6 | Grabar la voz | Audio | `produccion/` |
| 7 | Editar y exportar con CapCut | `video-NNN.mp4` | `produccion/` |
| 8 | Título, miniatura y descripción con fuentes | Ficha de subida | `publicar/` |
| 9 | **Revisión humana** con la lista de abajo | Aprobado o corregir | `publicar/` |
| 10 | Subir a mano desde YouTube Studio | Video publicado | `publicar/` |
| 11 | Anotar resultados a los 7 y 28 días | Vistas, CTR, duración media vista | `metricas/` |

Si la IA ayuda con el guion, cada dato se verifica en la fuente y el ángulo es una decisión del usuario. Crear el canal se hace una sola vez y se anota aparte.

### Tabla de registro (una por video)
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
- Sin evaluar: grabación de voz, creación de mapas y gráficos, y bancos de imágenes.

### Lista de revisión antes de publicar
- [ ] Cada imagen explica algo; ninguna es decoración.
- [ ] La estructura es distinta a la de los videos anteriores, y no solo cambia la superficie.
- [ ] El movimiento de cámara no se usa como única variación.
- [ ] Regla 1: el ángulo o la investigación se distingue de los demás videos.
- [ ] Regla 3: cada imagen o audio ajeno tiene los derechos verificados y anotados. Una obra antigua puede ser libre, pero la foto o el escaneo pueden tener su propia licencia.
- [ ] Regla 4: si hay imágenes realistas generadas con IA de personas, lugares o eventos, se declara como contenido sintético al subir. Las claramente ilustrativas no lo exigen [F2, F13].
- [ ] Regla 5: el usuario aprueba el video antes de publicarlo.

### Puntos abiertos según la fase
- Fase 1: costo real por video frente al ingreso (la fase lo mide) y camino a los umbrales de monetización (empieza a dar datos, no lo resuelve).
- Solo fase 2: restricción a "privado" en subidas por API y licencia de Remotion.

## Tareas de mantenimiento pendientes (las hace el usuario)
- **`requirements.txt`: hecho (2026-11-08).** Para regenerarlo, usa `Info-youtube\.venv\bin\python.exe -m pip freeze`: este `.venv` usa `bin\`, no `Scripts\`.
- **Copia de seguridad: definida (2026-11-08; ver "Decisiones" de `CLAUDE.md`).** Se hace a mano en un disco externo o USB, tras el paso 6 (grabar la voz) y tras el paso 7 (exportar). `.gitignore` deja fuera `*.mp4`, `*.wav` y `*.mp3`, así que Git no los protege. Antes del primer video: tener listo el disco y localizar dónde guarda CapCut sus proyectos.

## Preguntas abiertas
- Punto de revisión del nicho: **N = 15 videos publicados** (decidido el 2026-11-01). Sin confirmar por el usuario: si es un único punto de revisión que juzga a la vez costo, proceso y nicho.
- Métricas de N = 15 y valor que obliga a cambiar de nicho: se definen **al cerrar la fase 1**, con datos reales de tiempo y costo. No resolverlo antes.
- Formato: **decidido** (2026-11-03): largo de 8-12 min, imágenes fijas y voz propia, sin Shorts en la fase 1 (ver `CLAUDE.md`).
- Arquitectura: carpetas **confirmadas** (2026-11-05). Se prueban al usarlas en la fase 1.
- Presupuesto mensual: sin fijar; se estima tras la prueba de rentabilidad.
- Ver también "Puntos abiertos" en `CLAUDE.md`.

## Qué leer según la tarea
- Investigar o comparar nichos → `docs/analisis/criterios-nicho.md`
- Prueba de rentabilidad → `docs/analisis/criterios-nicho.md`, `docs/analisis/nichos-candidatos.md` (factor idioma y paso 4), `docs/analisis/formato-imagenes-fijas.md`, `docs/investigacion/Youtube-contenido-ia/02-panorama.md`
- Decidir formato o fuentes de imagen → `docs/analisis/formato-imagenes-fijas.md`
- Elegir herramienta de producción → `docs/analisis/herramientas-evaluadas.md`
