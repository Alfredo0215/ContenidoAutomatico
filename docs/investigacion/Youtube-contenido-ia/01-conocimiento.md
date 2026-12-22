# Contenido generado con IA en YouTube: conocimiento

## Fundamentos

**Originalidad vs. herramienta.** La política mira el resultado, no la herramienta: una voz sintética o imágenes generadas no descalifican por sí solas. Lo que descalifica es la producción en masa, las plantillas con poca variación y el contenido fácil de replicar a escala. [Hecho][F1, F6]
- Intuición: "si un espectador puede ver que cada video es distinto y aporta algo, es monetizable".
- Mecanismo: la evaluación es de canal. Un patrón repetido en muchos videos puede quitar la monetización a todo el canal. [Hecho][F32][fuente única]

**Tres categorías (julio 2026).** (1) Genérico o repetitivo: plantillas, presentaciones de imágenes, personajes en la misma situación con el mismo desenlace, contenido generado con poca perspectiva propia. (2) Insatisfactorio o perturbador: fórmulas manipuladoras, shock gratuito, clips sin arco narrativo, imágenes engañosas (p. ej. muerte falsa de una celebridad). (3) Personas de IA como expertos en temas sensibles: salud, legal, finanzas, política. [Hecho][F6, F7]

**Contenido reutilizado.** Es una política separada de la de contenido inauténtico: clips, compilaciones y reacciones se evalúan por el aporte propio (comentario, transformación, valor educativo). [Hecho][F32, F11]

**Divulgación de contenido sintético.** Obligatoria cuando el contenido parece realista y podría confundirse con personas, lugares o eventos reales (rostros o voces sintéticas, voz clonada, música generada, escenas realistas falsas). No se exige para contenido claramente irreal (animación, fantasía) ni para uso de IA en productividad (guiones, ideas, subtítulos, títulos, miniaturas). Divulgar no limita alcance ni ingresos; no divulgar de forma reiterada puede llevar a etiqueta manual o sanciones. [Hecho][F2, F13]

**Cómo recomienda cada formato.**
- Largo: ver `docs/investigacion/calentamiento-canal-youtube/01-conocimiento.md` (migrado el 2026-12-22).
- Shorts: no hay clic; el sistema muestra el video a una audiencia semilla y amplía o frena según vean o deslicen. [Hecho][F14]
- YouTube no ha publicado señales ni pesos para Shorts. [Hecho][F14]

**Umbrales y niveles de monetización.** Para nuevos solicitantes desde 2027-02-01: 1.000 suscriptores y 8.000 horas públicas en 365 días o 20M de vistas de Shorts en 90 días. Hoy: 4.000 horas o 10M. El nivel temprano (500 suscriptores y 3.000 horas o 3M de vistas Shorts) se mantiene. [Hecho][F3, F4][volátil] Otros requisitos del programa: `02-panorama.md`, Restricciones.

## Conceptos derivados y relaciones
- Originalidad → elegibilidad → ingresos. Sin elegibilidad, el RPM es irrelevante.
- Volumen alto + plantilla fija → mayor riesgo de ser clasificado como contenido masivo. [Inferencia][F1, F6, F8]
- Shorts alimentan descubrimiento; el largo concentra ingreso por vista. [Inferencia][F17, F18]
- Idioma → audiencia → CPM: español tiene audiencia grande pero CPM menor que inglés (estimaciones). [Inferencia][F19, F20]

## Límites del modelo
- Los umbrales numéricos de Shorts (p. ej. "70% visto") vienen de blogs; no son parámetros oficiales. [Hipótesis][F15]
- Las cifras de RPM/CPM son estimaciones de terceros con rangos amplios; no sustituyen los datos del propio canal. [Inferencia][F17, F19]
- La política de "personas de IA" apunta a temas sensibles; no hay lista exhaustiva. [Hecho][F7]
- Los casos de terminación (16 canales) son extremos; no definen el umbral exacto de riesgo. [Inferencia][F8]

## Heurísticas de experto
- Regla: que cada video tenga una decisión humana visible (ángulo, investigación, edición) → por qué: es lo que la política premia como valor propio → cuándo falla: si esa decisión es trivial o idéntica en todos los videos. [Inferencia][F6, F7]
- Regla: varía estructura, formato y perspectiva entre videos → por qué: la plantilla idéntica es el criterio de "genérico" → cuándo falla: variar solo la superficie (mismo guion con nombres distintos). [Hecho][F6]
- Regla: mide viewed-vs-swiped y retención por Short, no solo vistas totales → por qué: las vistas incluyen pasadas pasivas → cuándo falla: con muestras pequeñas. [Inferencia][F14, F15]
- Regla: valida un tema con varios canales pequeños que repitan el patrón → por qué: descarta casos de un solo canal → cuándo falla: nichos saturados donde los outliers ya fueron copiados. [Opinión: según vendors de herramientas][F29, F30]

## Criterios de decisión
- Si el video parece realista y usa rostro, voz clonada, música generada o escenas falsas → declara contenido sintético, porque es obligatorio. [Hecho][F2]
- Si el tema es salud, finanzas, legal o política → no uses un "experto" de IA presentado como persona, porque es una categoría no monetizable. [Hecho][F7]
- Si reutilizas clips de otros → añade comentario o transformación sustancial, porque si no no monetiza ni se recomienda. [Hecho][F12, F11]
- Si usas música en Shorts → ten en cuenta que el reparto del fondo contempla costos de licencias musicales; revisa las reglas vigentes antes de elegir pista. [Hecho][F12]
- Si dependes de una API de un proveedor de video generativo → ten alternativa, porque Sora cerró. [Hecho][F23]

## Errores comunes
- Publicar mucho de lo mismo con plantilla → riesgo de clasificación como contenido masivo; se detecta cuando títulos, estructura y miniaturas son casi idénticos. [Inferencia][F6, F8]
- Narrar en voz sintética texto copiado de Reddit o noticias sin aporte → patrón citado como ejemplo de contenido de bajo valor. [Hecho][F6]
- Confiar en reglas numéricas de blogs como si fueran oficiales → decisiones basadas en cifras no verificadas. [Hecho][F14]
- Asumir que cuota de API = ausencia de restricciones → aparte de la cuota existe un límite de subidas por canal. [Hecho][F5]
- Comparar RPM de Shorts y largo sin separar fondos → el modelo de pago es distinto. [Inferencia][F17]

## Debates abiertos
- ¿Los canales sin rostro reciben menos recomendación? Reportes de creadores (Hollywood Reporter) lo sostienen; YouTube afirma que la etiqueta de IA no penaliza. [Hipótesis][F9, F2]
- ¿Qué métrica domina en Shorts: deslizar o tiempo visto? Fuentes divergen; YouTube no lo confirma. [Hipótesis][F15, F16]
- ¿La restricción a privado de proyectos API no auditados sigue vigente? Documentación (2026-10-15) dice que no; blogs dicen que sí. [Hipótesis][F5]
