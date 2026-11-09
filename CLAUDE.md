# Proyecto: sistema de IA para producir videos y Shorts de YouTube

@docs/investigacion/Youtube-contenido-ia/00-indice.md

## Qué es este proyecto
- Visión a largo plazo: un sistema que automatiza, o convierte en una secuencia de pasos e instrucciones para Claude Code, el proceso de producir videos y Shorts de YouTube sobre temas que la investigación muestre con potencial.
- Estado: fase 0 cerrada; fase 1 con plan aceptado el 2026-11-05 y sin empezar. Idioma de los videos: español, provisional. Nicho: #4 Historia (decidido el 2026-11-03). Formato: largo de 8-12 min con imágenes fijas y voz propia (ver "Decisiones"). El único código es `Info-youtube/Script.py`, de toma de datos. El stack de producción sigue sin definir, salvo CapCut como editor: no lo asumas; si una tarea depende de él, pregunta o declara el supuesto.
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
- Si la licencia gratuita de Remotion cubre el renderizado automatizado o requiere comprar "Renders".
- Cuánto cuesta producir un video en el stack elegido frente al ingreso esperado por vista (Shorts paga muy poco por 1.000 vistas según estimaciones de terceros).
- Cómo se alcanzarán los umbrales de monetización (1.000 suscriptores y 8.000 horas o 20M de vistas de Shorts en 90 días para nuevos solicitantes desde 2027-02-01).
- Nicho y formato: decididos el 2026-11-03 (ver "Decisiones"). Se revisan en N = 15 videos publicados.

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
- Registra en este archivo, en una sección "Decisiones", cada decisión que el usuario tome (nicho, idioma, stack, límites), con fecha.

## Decisiones
### 2026-11-01 — Fase 0: criterios para elegir nicho
- Prioridad del proyecto: monetizar.
- Sin carga semanal ni fecha de fin. Punto de revisión por datos: ver "Embudo de nichos" (N = 15).
- Presupuesto: sin fijar. El costo por video se estima para cada nicho finalista y se compara con el ingreso esperado por video.
- Selección de nicho sin intereses personales. El aporte propio de cada video sale de investigación verificable (filtro B reformulado).
- Voz: propia. Rostro: solo si la idea lo justifica.
- Criterios: filtros eliminatorios (riesgo de política; material para ángulo propio) + tabla 1-3 con pesos ingresos ×3, demanda ×2, hueco ×2, costo ×1. Un 1 en demanda, hueco o ingresos marca el nicho como dudoso.
- Formato candidato (no decidido): imágenes fijas con narración propia; preferencia provisional por formato largo para la vía de 8.000 horas.

### 2026-11-01 — Fase 0: embudo de nichos
- Filtro A, pregunta 1: se evalúa sobre el guion que escribe la IA, sin importar quién lo lea. Es una regla interna, más estricta que la política de YouTube.
- Primer canal sin salud, finanzas, temas legales ni política. #13 y #14 quedan descartados; #11 y #12 siguen solo en su versión recortada.
- Candidatos en español de temas que ya pasaron el filtro B en inglés: solo se comprueba si hay fuentes en español, sin repetir la prueba de 20 títulos.
- #8 se fusiona como subtema de #6, con dos límites: como máximo 1 de cada 5 videos de #6, y cada uno con un ángulo distinto (para no repetir el esquema por el que #8 falló el filtro B).
- Se añaden versiones en español de #9 y #10. #10-es solo se prueba si #10 pasa en inglés.
- #11 y #12 recortados entran en la tanda 2 del filtro B con la prueba completa de 20 títulos.
- Punto de revisión: N = 15 videos publicados.

### 2026-11-02 — Fase 0: resultado del filtro B e idioma
- #12 recortado queda descartado: 14 de 20 títulos repetían el mismo esquema ("estudio famoso → réplica → no se sostiene").
- Idioma del primer canal: **español**, decisión provisional del usuario. Se revisa en el punto de N = 15 videos publicados. Quedan fuera las versiones en inglés (#1, #3, #5, #6 con #8, #9, #10 y #11 recortado).
- Pasan al paso 4 (tabla con pesos): #2 Divulgación científica, #4 Historia, #7 Software/IA, #9-es Ingeniería y #10-es Transporte, todos en español.
- Nota (sin efecto mientras el idioma sea español): #5 pasó el filtro B con la condición de alternar casos que no sean caídas y no publicar dos fraudes seguidos; #11 recortado, con la condición de que el guion no valore políticas públicas. Si se vuelve al inglés, estas condiciones siguen valiendo (sin confirmar por el usuario).
- Criterios del filtro B aceptados por el usuario:
  - Prueba barata en español: pasa si al menos 3 de 5 títulos de muestra tienen fuente en español y existe material propio en español.
  - "Mismo esquema": se mide por la estructura narrativa del título, no por el tema; el corte está en unos 11 de 20 títulos.

### 2026-11-02 — Fase 0: tabla con pesos y finalistas
- Cortes de la tabla 1-3 aceptados por el usuario (detalle en `docs/analisis/nichos-candidatos.md`, "Paso 4"). Demanda y hueco se miden con 5 temas por nicho y la YouTube Data API.
- Regla de hueco **con fecha**: un tema cuenta solo si tiene un video publicado desde el 2024-11-01, con ≥ 100k vistas, en un canal de < 50k suscriptores.
- RPM de Historia: sin cifra con método; se queda en el rango 1-3.
- Finalistas para la prueba de rentabilidad: **#4 Historia** y **#2 Divulgación científica**, en español. #10-es y #9-es quedan como reserva; #7 queda fuera.

### 2026-11-03 — Fase 0: regla de desempate del paso 5
- Si la prueba de rentabilidad no separa a los finalistas, gana el que tenga mejor pago por hora en el peor escenario: RPM bajo, audiencia "como México" y 20 h por video. Se fijó antes de ver los números.
- Resultado del paso 5: `docs/analisis/prueba-rentabilidad.md`. No hizo falta aplicar el desempate.

### 2026-11-03 — Fase 0: formato
- Formato de la fase 1: **solo videos largos de 8-12 min**, con imágenes fijas que explican y narración con voz propia. Sin Shorts en la fase 1, para no mezclar los datos de tiempo y costo. Los Shorts recortados de los largos se pueden reconsiderar después.
- Condiciones obligatorias (`docs/analisis/formato-imagenes-fijas.md`): las imágenes explican y no decoran; la estructura cambia entre videos; mover la cámara no cuenta como variación.
- Se revisa en el punto de N = 15 videos publicados.

### 2026-11-03 — Fase 0 cerrada: nicho
- Nicho del primer canal: **#4 Historia, en español**, confirmado por el usuario. Ganó la prueba de rentabilidad en todas las combinaciones (`docs/analisis/prueba-rentabilidad.md`); el pago por hora es bajo y la muestra es pequeña.
- #2 Divulgación queda como reserva junto con #10-es y #9-es.
- Se revisa en el punto de N = 15 videos publicados.

### 2026-11-05 — Fase 1: plan aceptado
- Los 3-5 videos de la fase 1 **se publican**.
- La hipótesis sobre la demanda de Historia (misterio o producción masiva con IA) se revisa **antes del primer video**, al menos en los dos canales que sostienen el hueco. El resultado no cambia el nicho ahora; se usa en la revisión de N = 15.
- Editor de la fase 1: **CapCut**. Costo y condiciones [volátil]: reverificar al empezar.
- Carpetas confirmadas: `tema/`, `guion/`, `produccion/`, `publicar/` y `metricas/`.
- Pasos de producción, tabla de registro y lista de revisión: aceptados (ver `PLAN.md`).

### 2026-11-08 — Fase 1: qué pasa si el hueco de Historia baja a 1
- Regla fijada antes de ver el resultado: si la revisión de la hipótesis baja el hueco a 1 y #4 queda dudoso, el nicho se reabre **al cerrar la fase 1**, sin esperar a N = 15.
- Los 3-5 videos de la fase 1 se hacen igual, porque sus datos de tiempo y costo sirven con cualquier nicho.

### 2026-11-08 — Fase 1: copia de seguridad de videos y audio
- Destino: disco externo o USB. Protege si falla el disco del PC; no protege si se pierden ambos a la vez (por ejemplo, por robo o incendio).
- Qué incluye: audio (`*.wav`, `*.mp3`), imágenes creadas, proyecto de CapCut y video final (`*.mp4`).
- Cuándo: a mano, en cada video, tras el paso 6 (grabar la voz) y tras el paso 7 (exportar).
- Sin automatizar: el usuario casi nunca hace copias a mano, así que primero se crea el hábito dentro del proceso de cada video.
