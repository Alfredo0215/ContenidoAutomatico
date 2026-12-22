# Criterios para elegir nicho (Fase 0)

Fecha: 2026-11-01. Resumen decidido en `docs/decisiones.md`. Aquí está el detalle.
Las cifras del dossier se citan con [Fn]; no se copian sus explicaciones.

## Proceso
1. **Filtros eliminatorios** (A y B). Si un nicho falla uno, sale.
2. **Tabla 1-3 con pesos** para los que pasan.
3. **Prueba de rentabilidad** para 2-3 finalistas.

Por qué filtros y no puntos: en una suma, mucha demanda podría compensar un riesgo de política, pero ese riesgo afecta a todo el canal [F32] y nada lo compensa.

## Filtro A. Riesgo de política
Responder tres preguntas sobre el contenido típico del nicho:
1. ¿Necesita que la IA hable como experto en salud, finanzas, legal o política? [F7]
2. ¿Su formato natural son clips ajenos, compilaciones o reacciones? (contenido reutilizado [F11, F32])
3. ¿Los canales del nicho viven de shock o de imágenes engañosas? (categoría "insatisfactorio" [F6, F7])

Opinión (no del dossier): descartar temas de salud, finanzas, legal y política en el primer canal. El dossier no prohíbe el tema, solo la persona de IA experta, pero la frontera es ambigua y la lista no es exhaustiva [F7].

## Filtro B. Material para un ángulo propio
Mide si cada video puede tener un ángulo distinto que salga de **investigación verificable** (datos públicos, estudios, casos documentados, comparaciones), no de la opinión ni del interés personal. Base: "decisión humana visible" en cada video [F6, F7].

**Prueba de los 20 títulos con fuente** (propuesta propia, no del dossier): escribir 20 títulos; cada uno debe apoyarse en una fuente concreta que se pueda nombrar. El nicho no pasa si faltan fuentes o si los títulos son el mismo esquema con un nombre cambiado.

## Tabla de puntuación (escala 1-3)
| Criterio | Peso | Qué mide | Cómo medirlo | Tipo |
|---|---|---|---|---|
| Ingresos | ×3 | RPM según nicho, idioma y formato | Rangos de terceros [F17, F18, F19] [volátil]; señal propia: patrocinios o anuncios del sector en videos de la competencia | Estimación |
| Demanda | ×2 | Si hay gente viendo/buscando; dirección y estacionalidad | Google Trends [F29]; búsqueda en YouTube de videos recientes con muchas vistas; anotar si el tema es perenne | Dato público + estimación |
| Hueco | ×2 | Si un canal nuevo puede entrar | Outliers de canales pequeños que repiten patrón [F29, F30] (opinión de vendors); a mano o con vidIQ/TubeBuddy/ViewStats (planes gratuitos sin verificar) | Estimación |
| Costo por video | ×1 | Dinero y tiempo en el formato natural del nicho | Costos de `02-panorama.md` [F21, F22, F25, F36] [volátil]; el tiempo propio no está en el dossier | Estimación |

- Escala 1-3 y no 1-10: los datos son estimaciones de rango amplio; más precisión sería falsa.
- **Regla:** un 1 en demanda, hueco o ingresos marca el nicho como **dudoso**, aunque su total sea alto.
- El costo no elimina (no hay presupuesto fijado); se revisa en la prueba de rentabilidad.
- La tabla hace visible el razonamiento; no decide sola.

### Por qué demanda y hueco pesan igual
Modelo propio (no del dossier), multiplicativo:

> vistas alcanzables ≈ demanda × hueco
> ingreso ≈ vistas alcanzables × RPM

Si un factor es casi cero, el resultado es casi cero. Una suma ponderada lo oculta; de ahí la regla del "1 = dudoso".

## Prueba de rentabilidad (finalistas)
> ¿costo por video < ingreso esperado por video?

Es el punto 5 de viabilidad del dossier [F17, F21, F22]. Sirve también para fijar el presupuesto con datos.

## Umbrales de monetización y formato
Cifras: 1.000 suscriptores y 8.000 h públicas en 365 días, o 20M de vistas de Shorts en 90 días, para nuevos solicitantes desde 2027-02-01 [F3, F4] [volátil].

Son **ventanas móviles**: las horas de hace más de 365 días dejan de contar. El proyecto no tiene fecha de fin, pero la métrica sí.

Cálculo (supuestos propios):
- Horas = vistas × duración media vista.
- 8.000 h = 480.000 min. Con 4 min de media por vista (video de 10 min visto al 40 %) → **≈ 120.000 vistas en 12 meses**.
- 20M de vistas de Shorts en 90 días → **≈ 222.000 vistas al día** sostenidas.

Implicación (inferencia): para un canal nuevo, la vía de horas con formato largo parece más alcanzable; además el largo concentra el ingreso por vista y los Shorts sirven para descubrimiento [F17, F18]. Los temas perennes ayudan porque siguen sumando horas dentro de la ventana.

## Supuestos implícitos
- **Juzgar antes de producir:** todo son estimaciones; la decisión es provisional. Punto de revisión: N = 15 videos publicados.
- **Sesgo de supervivencia:** solo se ven los canales que funcionaron.
- **"Nicho + idioma":** el idioma cambia demanda, competencia e ingresos [F19, F20]; cada combinación es un candidato.
- **"Nicho ganador objetivo" no existe del todo:** (1) es el mejor estimado, no un hecho; (2) lo que es atractivo para todos tiende a saturarse, y la validación por outliers falla en nichos saturados (heurísticas de `01-conocimiento.md`).
- **Sin intereses personales:** el criterio humano para el ángulo de cada video se obtiene investigando, lo que cuesta tiempo por video.
- **Canal sin rostro:** el debate de menor alcance es hipótesis [F9]. La voz es sintética desde el 2026-12-13: si obliga a declarar contenido sintético [F2, F13] se comprueba antes de publicar (lista de revisión de `PLAN.md`).
