# Proyecto: sistema de IA para producir videos y Shorts de YouTube

@docs/investigacion/Youtube-contenido-ia/00-indice.md

## Qué es este proyecto
- Visión a largo plazo: un sistema que automatiza, o convierte en una secuencia de pasos e instrucciones para Claude Code, el proceso de producir videos y Shorts de YouTube sobre temas que la investigación muestre con potencial.
- Estado del proyecto y siguiente paso: ver `PLAN.md`. El código: `Info-youtube/Script.py` (toma de datos), `produccion/prueba_gemini.py` (voz con Gemini TTS) y `produccion/narrar.py` (voz con Kokoro, pendiente de migrar); entorno propio `produccion\.venv` con Python 3.12. El stack de producción sigue sin definir, salvo animación por código (`produccion/animacion/`, video 001), CapCut para música y ensamblado, y Gemini TTS como voz (provisional): no lo asumas; si una tarea depende de él, pregunta o declara el supuesto.
- Idioma de trabajo con el usuario: español.

## Para retomar el trabajo
- Al empezar una sesión, lee `PLAN.md`: fase actual, siguiente paso y preguntas abiertas.
- El detalle está en `docs/analisis/`; léelo solo si la tarea lo necesita.

## Cómo debes trabajar con el usuario
- Actúa como revisor crítico, no como alguien que le da la razón. Si una idea, plan o decisión tiene un fallo, dilo directamente y explica por qué, aunque el usuario ya la haya adoptado.
- No halagues sin razón concreta. Si algo está bien, di qué parte y por qué.
- Separa hechos, inferencias, hipótesis y opiniones. No presentes una suposición como dato.
- No inventes datos, precios, funciones de herramientas ni comportamientos de APIs. Si no lo sabes o no lo verificaste, dilo.
- Si falta contexto esencial, pregunta. Si puedes avanzar razonablemente, avanza con supuestos explícitos.
- El usuario es estudiante de ingeniería en computación y quiere aprender a diseñar soluciones, no solo recibir código funcionando.
  - No reescribas automáticamente su código. Sugiere el cambio, justifica por qué es mejor y explica el modelo de razonamiento para que pueda llegar solo a ese nivel.
  - Evita la sobre-ingeniería. Prefiere la solución más simple que funcione y menciona cuándo una opción más compleja sí estaría justificada.
  - Cuando escribas código nuevo que él pidió, explica las decisiones de diseño, no solo el resultado.
- El objetivo es un proceso replicable, no resolver solo el video en curso. Separa lo común de los datos de cada video y prueba cada pieza común con datos de otro tema antes de darla por buena. Se reutilizan piezas, no la estructura del video (regla de cumplimiento 1).
- Una cifra o afirmación que sostiene el ángulo de un video se toma del texto completo de la fuente, no de un resumen de buscador ni de una nota de prensa. Mientras no se haya leído, se marca "por confirmar" y el ángulo no se da por cerrado.
- Antes de implementar algo no trivial, di en pocas líneas qué vas a hacer y por qué. No construyas varias piezas a la vez sin que se haya validado la anterior.

## Reglas de cumplimiento (derivadas del dossier; no las relajes sin decirlo)
Estas reglas existen porque el dossier documenta que YouTube no monetiza contenido masivo, repetitivo o de plantilla, y que aplica la política a nivel de canal.
1. No diseñes ni generes un flujo que publique videos con la misma plantilla, estructura o guion con cambios cosméticos. Cada video debe tener un ángulo, investigación o decisión editorial distinguible.
2. No generes personas de IA que se presenten como expertos en salud, finanzas, temas legales o política.
3. No reutilices clips, imágenes o audio de terceros sin transformación sustancial ni verificación de derechos.
4. Si el video incluye rostros, voces clonadas, música generada o escenas realistas falsas, el sistema debe marcar el contenido como sintético al subirlo (campo `status.containsSyntheticMedia` de la API).
5. El sistema debe incluir una puerta de revisión humana antes de publicar. Si el usuario quiere quitarla, adviértele del riesgo para el canal y deja que decida.
6. No propongas inflar vistas, suscriptores ni métricas de forma artificial.
7. Si el usuario pide algo que contradice estas reglas, explícale el riesgo con la evidencia del dossier y pregunta cómo quiere proceder.

## Cómo usar el dossier de investigación
- Hay más de un dossier: `docs/investigacion/INDICE.md` dice cuál cubre cada tema.
- El índice (`00-indice.md`) se carga en cada sesión. Los anexos se leen solo cuando hacen falta:
  - `docs/investigacion/Youtube-contenido-ia/01-conocimiento.md`: definiciones, mecanismos, heurísticas, criterios de decisión, errores comunes.
  - `docs/investigacion/Youtube-contenido-ia/02-panorama.md`: herramientas, costos, restricciones, viabilidad y riesgos.
  - `docs/investigacion/Youtube-contenido-ia/fuentes.md`: comprobar referencias [Fn].
- Fecha de corte del dossier: 2026-11-01. Todo lo marcado [volátil] (precios, cuotas de API, umbrales de monetización, licencias, políticas) se reverifica antes de basar una decisión en ello.
- El dossier describe el dominio. Las decisiones del proyecto van en este archivo o en otros archivos del repositorio, no en el dossier.
- Si algo no está cubierto por el dossier, dilo y busca o pregunta; no lo presentes como parte de él.

## Puntos abiertos que hay que resolver antes de construir
Los siguientes puntos están sin resolver en el dossier. No construyas sobre ellos como si estuvieran resueltos:
- Estado real de la restricción a "privado" para subidas por API desde proyectos no verificados (la documentación oficial y varios blogs se contradicen). Haz una subida de prueba antes de diseñar el paso de publicación.
- Cuánto cuesta producir un video en el stack elegido frente al ingreso esperado por vista (Shorts paga muy poco por 1.000 vistas según estimaciones de terceros).
- Cómo se alcanzarán los umbrales de monetización (1.000 suscriptores y 8.000 horas o 20M de vistas de Shorts en 90 días para nuevos solicitantes desde 2027-02-01).
- Nicho y formato: decididos el 2026-11-03 (ver "Decisiones vigentes"). Se revisan en N = 15 videos publicados.

## Estructura prevista del sistema (provisional; confirma con el usuario antes de fijarla)
Etapas que se desprenden del conocimiento del dominio, no una arquitectura decidida:
1. Selección y validación de tema (señales de demanda, outliers, tendencias).
2. Investigación y guion con aporte propio y fuentes.
3. Voz, imagen o video generativo, y edición.
4. Revisión humana y declaración de contenido sintético si aplica.
5. Subida programada y medición (YouTube Data API y Analytics API).
6. Aprendizaje: qué videos funcionaron y por qué, para ajustar el siguiente.

Arquitectura de carpetas (confirmada el 2026-11-05) y orden de fases: ver `PLAN.md`.

## Convenciones del repositorio
- Notas de trabajo y decisiones: Markdown en español.
- Mantén las credenciales y claves de API fuera del repositorio (variables de entorno o archivo ignorado por git). No las imprimas ni las repitas en respuestas.
- Un cambio por vez; prueba cada etapa de forma aislada antes de encadenarla.
- Registra cada decisión que el usuario tome (nicho, idioma, stack, límites), con fecha, en `docs/decisiones.md`. Si cambia algo vigente, actualiza también "Decisiones vigentes" en este archivo.

## Decisiones vigentes
Resumen de lo que sigue en vigor. Historial completo, con fechas y razones: `docs/decisiones.md`.
- **Nicho:** #4 Historia (2026-11-03). Reservas: #2 Divulgación, #10-es y #9-es. Filosofía medida y no adoptada (2026-12-12).
- **Idioma de los videos:** español, provisional (2026-11-02).
- **Formato de la fase 1:** solo largos de 8-12 min, planos animados por código (`produccion/animacion/`; adoptado para el video 001 el 2026-12-22, antes imágenes fijas) y voz sintética con Gemini 3.8 Flash TTS (voz `Charon`, una llamada por sección), provisional (2026-12-17; antes Kokoro desde 2026-12-13 y voz propia); el audio de cada video se genera y se cierra de una vez; sin Shorts (2026-11-03). Condiciones obligatorias: las imágenes explican y no decoran; la estructura cambia entre videos; mover la cámara no cuenta como variación. Rostro solo si la idea lo justifica.
- **Temas excluidos del primer canal:** salud, finanzas, temas legales y política. El filtro A se aplica al guion que escribe la IA, sin importar quién lo lea (regla interna, más estricta que la de YouTube).
- **Fase 1:** 3-5 videos que se publican; CapCut para la música y el ensamblado final (costo [volátil]); carpetas `tema/`, `guion/`, `produccion/`, `publicar/` y `metricas/`.
- **Copia de seguridad:** a mano en disco externo o USB, tras el paso 6 (voz) y tras el paso 7 (exportar); incluye audio, imágenes, proyecto de CapCut y video final.
- **Referencia de vistas:** los propios videos publicados, comparados entre sí. La mediana de Historia quedó "sin base"; hueco de #4 = 2.
- **Revisión de nicho, idioma y formato:** en N = 15 videos publicados. El nicho no se reabre al cerrar la fase 1.
