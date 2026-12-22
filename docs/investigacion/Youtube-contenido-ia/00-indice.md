# Contenido generado con IA en YouTube: dossier de contexto

Fecha de corte: 2026-11-01 · Perfil: proyecto · Modo: directo

## Instrucciones para la IA que lee este dossier
- Las etiquetas [Hecho], [Inferencia], [Hipótesis], [Opinión] y [Especulación] indican el nivel de certeza. Respétalas al responder y no subas el nivel de una afirmación.
- Antes de basar una decisión en algo marcado [volátil], reverifícalo: puede haber cambiado desde la fecha de corte.
- Si una pregunta no está cubierta por el dossier, dilo. No presentes como parte del dossier algo que no está en él.
- Este dossier describe el dominio. Las decisiones del proyecto están en los archivos del proyecto.

## Alcance
- Incluye: políticas de monetización y divulgación de YouTube para contenido con IA; qué influye en vistas (Shorts); generación de ideas y validación de temas; herramientas de producción con IA (guion, voz, imagen/video, edición); automatización con la API de YouTube y con Claude Code; economía (RPM/CPM, umbrales de monetización). Mercados: español e inglés.
- Excluye: estrategias de nicho específico, derechos de autor por tema, TikTok/Instagram salvo comparaciones puntuales, contenido para niños, anuncios de pago.
- Arranque y crecimiento de un canal de video largo: dossier `docs/investigacion/calentamiento-canal-youtube/00-indice.md`. Reparto entre dossiers: `docs/investigacion/INDICE.md`.

## Tesis principales
1. YouTube niega monetización al contenido producido en masa, repetitivo o hecho con plantillas con poca variación, y lo hace sin distinguir si se usó IA; la regla ya existía y se renombró como "inauthentic content" el 2025-07-15. [Hecho][F1, F32]
2. En julio de 2026 YouTube aclaró tres categorías no monetizables: genérico o repetitivo, insatisfactorio o perturbador, y personas de IA que dan consejos en temas sensibles (salud, legal, finanzas, política). Se presentó como aclaración, no como regla nueva. [Hecho][F6, F7]
3. La aplicación es real y a escala de canal: en enero de 2026 se terminaron o vaciaron 16 canales con 35M de suscriptores y 4.700M de vistas. [Hecho][F8][fuente única]
4. Un pipeline totalmente automático con tema libre, plantilla fija y mismo formato en cada video es el patrón que describen esas políticas. [Inferencia][F1, F6, F7]
5. Contenido sintético realista debe declararse; hacerlo no limita alcance ni elegibilidad de ingresos. Guiones, ideas y subtítulos automáticos no requieren declaración. [Hecho][F2, F13]
6. Para entrar al programa de ingresos, desde 2027-02-01 los nuevos solicitantes necesitarán 1.000 suscriptores y 8.000 horas públicas (365 días) o 20M de vistas de Shorts (90 días); hoy son 4.000 h o 10M. [Hecho][F3, F4][volátil]
7. El ingreso por vista de Shorts es muy bajo comparado con el largo según estimaciones de terceros (orden de centavos por 1.000 vistas). [Inferencia][F17, F18][volátil]
8. YouTube no ha publicado las señales ni pesos del algoritmo de Shorts. [Hecho][F14] Las reglas numéricas que circulan son de blogs y se contradicen entre sí. [Hipótesis][F15, F16]
9. Desde 2026-10-01 Shorts prioriza contenido original y reduce el alcance de re-subidas sin aportes propios; los Shorts no originales no cuentan para el reparto de ingresos. [Hecho][F10, F11, F12]
10. La API de subida (videos.insert) documenta 100 llamadas/día con costo de 1 unidad en un bucket propio y permite declarar contenido sintético; fuentes secundarias contradicen el estado de la restricción a "privado" para proyectos no verificados. [Hecho][F5][volátil]

## Mapa conceptual
- Elegibilidad de monetización → originalidad (política) → umbrales (YPP) → ingresos (RPM/CPM por formato e idioma).
- Distribución → Shorts (prueba con audiencia semilla, visto vs deslizado) · largo (en el dossier `calentamiento-canal-youtube`).
- Producción → idea → guion → voz → imagen/video → edición → subida → medición.
- Automatización → API de subida y Analytics · renderizado por código (Remotion) · agentes (Claude Code).
- Cumplimiento → divulgación sintética · originalidad · derechos de música/clips.

## Huecos y desacuerdos abiertos
- Estado real de la restricción a privado para proyectos API no auditados: documentación oficial (2026-10-15) dice que no aplica; blogs afirman que sí.
- Cómo interactúa la licencia gratuita de Remotion con renderizado automatizado (el FAQ habla de comprar "Renders" para automatizaciones).
- Si el algoritmo penaliza canales sin rostro: solo hay reportes de creadores; YouTube dice que la etiqueta de IA no penaliza.
- Pesos del algoritmo de Shorts y umbrales de retención: sin dato oficial.
- Detalle del "Shorts Creator Pool" y su umbral de 10M vistas en 90 días: una sola fuente, redacción ambigua.
- No hay evidencia independiente de que la validación por "outliers" mejore resultados; las guías son de vendors.
- No se midió tasa de éxito de canales con IA que cumplen la política (no hay datos).
- No se determinó si para conservar el umbral de 4.000 horas cuenta la fecha de solicitud o la de aprobación.
- La copia de la política de monetización [F1] consultada el 2026-12-22 muestra como última actualización julio de 2025, pero la prensa reporta una reorganización en julio de 2026 [F6]. Abrir la página vigente.

## Anexos (leer bajo demanda)
- `docs/investigacion/Youtube-contenido-ia/01-conocimiento.md`: léelo cuando necesites definiciones, cómo funciona algo, heurísticas, criterios de decisión o errores comunes.
- `docs/investigacion/Youtube-contenido-ia/02-panorama.md`: léelo cuando necesites opciones concretas, herramientas, costos, restricciones o riesgos.
- `docs/investigacion/Youtube-contenido-ia/fuentes.md`: léelo cuando necesites comprobar una referencia [Fn].

## Historial
- 2026-11-01: versión inicial.
- 2026-12-22: entran F37 y F38 (requisitos del programa de ingresos y etiquetas de IA) desde `calentamiento-canal-youtube`; sale hacia él la recomendación del video largo. Lo añadido tiene fecha 2026-12-22; el resto conserva la fecha de corte.
