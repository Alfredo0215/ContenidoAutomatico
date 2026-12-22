# Nichos candidatos (Fase 0, pasos 1-4: lista amplia, filtro A, filtro B y tabla con pesos)

Fecha: 2026-11-01 (filtro B, tanda 2, y tabla con pesos: 2026-11-02). Criterios en `criterios-nicho.md`. Este archivo recoge la lista amplia, el filtro A, el filtro B (tandas 1 y 2) y la tabla con pesos. La prueba de rentabilidad está en `prueba-rentabilidad.md`. **Es historial de la fase 0:** el resultado vigente está en `docs/decisiones.md`.

Restricción de formato para todos los candidatos: imágenes fijas, gráficos o diagramas + voz propia, formato largo.

## Cómo leer las cifras

- **RPM** = lo que gana el creador por 1.000 vistas, después de la parte de YouTube. **CPM** = lo que paga el anunciante por 1.000 reproducciones con anuncio. Son cosas distintas: el RPM suele ser bastante menor que el CPM, porque YouTube se queda una parte y no todas las vistas llevan anuncio. [Hecho] Por eso las dos columnas no se comparan entre sí.
- Toda cifra de esta página es **[volátil]** y viene de terceros. YouTube no publica RPM por nicho. [Hecho][kineclip, AIR]
- Las fuentes no coinciden. La única con método declarado es **AIR Media-Tech**: medianas de 300 canales, mayo 2025 – mayo 2026, leídas de YouTube Studio. Varias categorías tienen menos de 10 canales. [Hecho][AIR-nichos] Las demás (Virlo, OutlierKit, vidIQ citado por terceros) no declaran método ni tamaño de muestra. [Hecho][OutlierKit-bench]
- Las cifras de vendors salen más altas que las de AIR. Ejemplo: tecnología según vendors, $4–25; según AIR, mediana **$2,33**. [Hecho] Mi lectura: las cifras de vendors sirven como mucho para ordenar nichos, no como estimación de ingresos. [Inferencia]
- Dentro de un mismo nicho, la diferencia entre canales es mayor que la diferencia entre nichos. En Educación y Ciencia, el percentil 25 cobra $2,31 y el 75 cobra $19,50. [Hecho][AIR-nichos]

### Factor idioma: español frente a inglés

No encontré RPM **por nicho** en español con método declarado: **sin dato**. Sí hay datos por país, que sirven para estimar cuánto se pierde con el español:

| Fuente | EE. UU. | España | México | Qué mide |
|---|---|---|---|---|
| AIR (idiomas) [F19] | CPM $14,67 | CPM $2,81 | CPM $0,91 | CPM; no explica periodo ni ponderación |
| Dynamoi | RPM $5,12 | RPM $1,46 | RPM $0,26 | RPM, oct 2025 – oct 2026; canales de una plataforma de promoción musical |

[Hecho, según cada fuente] En las dos fuentes, España está entre 3,5 y 5 veces por debajo de EE. UU., y México entre 16 y 20 veces. [Inferencia] Un canal en español cuya audiencia sea mayoritariamente latinoamericana tendría un RPM bastante menor que la versión en inglés del mismo nicho. Cuánto menor depende de la mezcla de países de la audiencia, que hoy no se conoce. [Hipótesis] Las cifras de Dynamoi pueden estar sesgadas por el contenido musical.

## Lista amplia (14 candidatos)

Cada fila es "nicho + idioma". "Riesgo" es solo una **señal** previa al filtro A, no su aplicación.
Marcados con ⚠: nichos de temas sensibles (salud, finanzas, legal o política) o cercanos a ellos. Los incluyo para que el filtro A los evalúe, no para descartarlos sin revisar.

| # | Candidato | RPM / CPM estimado [volátil] y fuente | Por qué encaja con el formato | Señal de riesgo de política |
|---|---|---|---|---|
| 1 | Divulgación científica (cómo funciona X, con datos y estudios) · EN | RPM mediano **$10,22** (P25–P75: $2,31–$19,50) para "Education & Science" [Hecho][AIR-nichos] | Diagramas, gráficos y fotos de dominio público explican mecanismos sin necesidad de video [Inferencia] | Baja, salvo que derive a salud [Inferencia] |
| 2 | Divulgación científica · ES | Sin dato por nicho en español. Estimación: la cifra del #1 reducida por el factor idioma [Inferencia] | Igual que el #1 | Baja, igual que el #1 |
| 3 | Historia documentada (sucesos, civilizaciones, con fuentes primarias) · EN | Sin dato medido. Kineclip la pone en el nivel 2 de 3, sin cifra [Hecho][kineclip]. Es posible que entre en "Education" de AIR, pero AIR no lo dice [Hipótesis] | Mapas, grabados y documentos de dominio público, líneas de tiempo [Inferencia] | Baja-media: guerras y temas violentos pueden rozar "perturbador"; historia reciente roza la política [Inferencia] |
| 4 | Historia documentada · ES | Sin dato. Mismo nivel cualitativo que el #3, con el factor idioma [Inferencia] | Igual que el #3 | Igual que el #3 |
| 5 | Historia de empresas y casos de negocio (por qué quebró o creció X) · EN | CPM $14–35 para "business and entrepreneurship" (OutlierKit, sin método) [Hecho][OutlierKit-bench]. AIR: "Business & Finance" RPM mediano $2,01, con solo 3 canales [Hecho][AIR-nichos] | Gráficos de ingresos, líneas de tiempo, documentos públicos (informes anuales) [Inferencia] | Media ⚠: cerca de finanzas; el riesgo sube si el video da consejos de inversión [Inferencia] |
| 6 | Software e IA explicados (cómo funciona, comparativas con pruebas) · EN | vidIQ, citado por un agregador: RPM $4–10. AIR: "Gadgets & Tech" RPM mediano **$2,33** (P25–P75 $0,70–$3,71) [Hecho][AIR-nichos] | Capturas de pantalla, diagramas de arquitectura, gráficos de benchmarks [Inferencia] | Baja [Inferencia]. Ojo: es un nicho muy saturado (lo evaluará "hueco") |
| 7 | Software e IA explicados · ES | Sin dato por nicho en español. Factor idioma sobre el #6 [Inferencia] | Igual que el #6 | Baja |
| 8 | Software B2B y herramientas de negocio (comparativas, casos de uso) · EN | Vendors: RPM $10–40 (rangos muy distintos entre fuentes, sin método) [Hecho, según búsqueda; no verificado página por página] | Capturas y tablas comparativas [Inferencia] | Baja. Riesgo de que parezca publicidad encubierta si hay afiliados (fuera del dossier) [Hipótesis] |
| 9 | Ingeniería y "cómo se construye" (puentes, chips, infraestructuras) · EN | Sin dato propio. Nicho cercano: "Education & Science" ($10,22) o "Transport" (RPM $5,69, 7 canales) [Hecho][AIR-nichos] | Diagramas y planos; muy visual sin necesidad de video [Inferencia] | Baja [Inferencia] |
| 10 | Transporte y aviación explicados (por qué los aviones X, historia de trenes) · EN | AIR "Transport": RPM mediano **$5,69** (P25–P75 $3,17–$9,81), menos de 10 canales, solo orientativo [Hecho][AIR-nichos] | Diagramas técnicos, mapas de rutas, fotos de archivo [Inferencia] | Baja; incidentes y accidentes pueden rozar "perturbador" [Inferencia] |
| 11 | Geografía y demografía con datos (por qué X país tiene Y) · EN | Sin dato. Sin categoría equivalente en AIR. Si se acerca a geopolítica, "News & Politics" de AIR da $2,60 (3 canales) [Hecho][AIR-nichos] | Mapas y gráficos son su formato natural [Inferencia] | Media ⚠: la frontera con política es difusa [Inferencia] |
| 12 | Psicología y comportamiento (sesgos, experimentos clásicos) · EN | Sin cifra. Kineclip, nivel 2 de 3 [Hecho][kineclip] | Diagramas de experimentos, gráficos de estudios [Inferencia] | Media ⚠: cerca de salud mental [Inferencia] |
| 13 | Finanzas personales explicadas (cómo funcionan los intereses, la inflación) · EN | Virlo CPM $15–25; OutlierKit CPM $18–45 (sin método) [Hecho][OutlierKit-bench]. AIR "Business & Finance" RPM $2,01 (3 canales) [Hecho][AIR-nichos] | Gráficos y simulaciones numéricas [Inferencia] | Alta ⚠: tema sensible de la política de julio de 2026 [F7]; el dossier prohíbe la persona de IA experta, no el tema [Hecho][F7] |
| 14 | Finanzas personales explicadas · ES | Sin dato por nicho. España CPM $2,81; México CPM $0,91 (todos los nichos) [Hecho][F19] | Igual que el #13 | Alta ⚠, igual que el #13 |

### Lo que la lista deja ver (sin aplicar filtros)

- [Hecho] El único dato con método que separa nichos (AIR) pone "Education & Science" claramente arriba ($10,22 frente a una mediana general de unos $2,30). [Inferencia] Los candidatos 1, 2, 9 y en parte 3 y 4 caben en esa categoría y son de riesgo bajo, así que el filtro A no debería vaciar la lista.
- [Inferencia] Los nichos de RPM alto según vendors (finanzas, B2B) salen bajos en AIR (finanzas $2,01). Con solo 3 canales ese dato no prueba nada, pero sí impide dar por hecho el RPM alto.
- [Inferencia] Cada versión en español parte con desventaja de ingresos (ver "Factor idioma"). Podría compensarse con menos competencia (hueco), pero eso se mide en la tabla, no aquí.

## Filtro A (riesgo de política)

Fecha: 2026-11-01. Definición en `criterios-nicho.md`. Las tres preguntas del filtro:
- **P1:** ¿el contenido típico necesita que la IA hable como experta en salud, finanzas, temas legales o política?
- **P2:** ¿su formato natural son clips ajenos, compilaciones o reacciones?
- **P3:** ¿los canales del nicho viven del shock o de imágenes engañosas?

### Qué dice el dossier y qué es opinión

- **Dossier [Hecho][F6, F7]:** lo no monetizable son las **personas de IA** presentadas como expertas en temas sensibles. El tema en sí no está prohibido, y la lista de temas no es exhaustiva [F7].
- **Criterio del proyecto (lo fijó el usuario el 2026-11-01):** P1 se evalúa sobre el **guion que escribe la IA**, sin importar quién lo lea. Si el guion aconseja en un tema sensible, cuenta como "IA experta" aunque lo narre una persona.
- **Relación con la política:** [Hecho][F6, F7] La categoría del dossier habla de *personas de IA* presentadas como expertas. [Inferencia] YouTube evalúa el video publicado y no ve quién escribió el guion. Por eso este criterio es **más estricto que la política**: es una regla interna del proyecto, no una descripción de cómo actúa YouTube. Su ventaja es que se puede comprobar en la puerta de revisión humana, leyendo el guion antes de grabar.
- **`criterios-nicho.md` [Opinión, no del dossier]:** descartar salud, finanzas, temas legales y política en el primer canal. Cuando se escribió esta tabla no era una decisión; **se adoptó después** (ver `docs/decisiones.md`, 2026-11-01, "embudo de nichos"), y #13 y #14 quedaron descartados. Por eso aquí los candidatos afectados quedan "dudoso" y no "no pasa": eliminarlos depende de que adoptes esa opinión.

### Resultado por candidato

| # | Candidato | P1 consejo sensible | P2 clips ajenos | P3 shock/engaño | Resultado | Justificación y condición |
|---|---|---|---|---|---|---|
| 1 | Divulgación científica · EN | No, salvo si deriva a salud | No | Bajo | **Pasa con condición** | Su formato natural es explicar mecanismos con diagramas [Inferencia]. **Regla para el guion:** el guion no da recomendaciones médicas ni de nutrición al espectador; si toca biología humana, explica el mecanismo y cita el estudio, sin decir qué hacer. |
| 2 | Divulgación científica · ES | Igual que el #1 | No | Bajo | **Pasa con condición** | Igual que el #1. |
| 3 | Historia documentada · EN | No, salvo historia política reciente | No; mapas y documentos de dominio público | Medio: hay canales de historia "oscura" o morbosa [Hipótesis] | **Pasa con condición** | Shock gratuito es categoría no monetizable [Hecho][F6, F7]. **Regla para el guion:** el guion no usa la violencia ni la muerte como gancho del título o de la apertura, y no toma partido en historia política reciente o en disputa. |
| 4 | Historia documentada · ES | Igual que el #3 | No | Igual que el #3 | **Pasa con condición** | Igual que el #3. |
| 5 | Historia de empresas y casos de negocio · EN | Bajo; el formato típico es narrativo, no de consejo [Inferencia] | No | Bajo | **Pasa con condición** | Toca finanzas, pero contar por qué quebró una empresa no es aconsejar [Inferencia]. **Regla para el guion:** el guion no recomienda inversiones, acciones ni decisiones financieras al espectador; cuenta el caso y sus causas documentadas. |
| 6 | Software e IA explicados · EN | No | Riesgo bajo: las reseñas a veces usan demos ajenas [Inferencia] | Medio: hay miniaturas alarmistas del tipo "la IA te reemplazará" [Hipótesis] | **Pasa con condición** | **Regla para el guion:** cada afirmación sobre lo que puede hacer una herramienta lleva su fuente o una prueba propia; el título y la miniatura no prometen lo que el video no demuestra. **Regla de producción:** capturas propias en vez de clips de demos ajenas. |
| 7 | Software e IA explicados · ES | No | Igual que el #6 | Igual que el #6 | **Pasa con condición** | Igual que el #6. |
| 8 | Software B2B y herramientas de negocio · EN | No | No | Bajo | **Pasa** | Ninguna de las tres preguntas aplica [Inferencia]. La declaración de afiliados es un tema aparte que el dossier no cubre. |
| 9 | Ingeniería y "cómo se construye" · EN | No | No | Bajo | **Pasa** | Contenido técnico y explicativo; el formato natural son diagramas [Inferencia]. |
| 10 | Transporte y aviación explicados · EN | No | Medio si cubre accidentes, porque es habitual usar clips de noticias [Inferencia] | Medio en accidentes [Inferencia] | **Pasa con condición** | **Regla para el guion:** si trata accidentes, el guion se centra en las causas técnicas y en los informes oficiales, no en las víctimas. **Regla de producción:** nada de imágenes reales de víctimas ni de clips de noticias ajenos sin transformación [Hecho][F11, F32]. |
| 11 | Geografía y demografía con datos · EN | Probable: el subgénero popular ("por qué el país X…") suele entrar en geopolítica [Hipótesis] | No | Bajo-medio: mapas sacados de contexto [Hipótesis] | **Dudoso** | Política es tema sensible [F7]. Con tu voz no está prohibido [Inferencia], pero choca con la opinión de `criterios-nicho.md`. **Pasaría si** se limita a geografía física, demografía y economía descriptiva, sin conflictos ni elecciones. Falta comprobar si ese recorte deja material suficiente (filtro B). |
| 12 | Psicología y comportamiento · EN | Probable: el contenido típico es del tipo "señales de que tienes ansiedad", o sea salud mental [Hipótesis] | No | Medio: títulos manipuladores ("lo que tu forma de dormir revela") [Hipótesis] | **Dudoso** | Salud es tema sensible [F7]. **Pasaría si** se limita a sesgos cognitivos y experimentos clásicos con su estudio citado, sin diagnóstico ni consejo. |
| 13 | Finanzas personales explicadas · EN | **Sí**: el contenido típico aconseja ("cómo invertir", "qué hacer con tu deuda") [Inferencia] | No | Medio: miniaturas con promesas de dinero [Hipótesis] | **Dudoso** (no pasa si adoptas la opinión) | Con el criterio del guion, un guion que aconseja cuenta como "IA experta" aunque lo leas tú, así que el contenido típico falla P1 [Inferencia]. Solo pasaría un guion que explique mecanismos sin aconsejar, y esa es justo la "frontera ambigua" que la opinión de `criterios-nicho.md` quiere evitar. Sigue dudoso hasta que decidas sobre esa opinión. |
| 14 | Finanzas personales explicadas · ES | Igual que el #13 | No | Igual que el #13 | **Dudoso** (no pasa si adoptas la opinión) | Igual que el #13. Además parte del RPM más bajo del español. |

### Riesgo que afecta a todos, no a un nicho

[Hecho][F6, F7] El dossier pone las **"presentaciones de imágenes"** como ejemplo de la categoría "genérico o repetitivo". Ese es tu formato candidato. El filtro A no lo cubre, porque sus preguntas miran el nicho y no el formato. [Inferencia] El riesgo no depende del tema: depende de que cada video tenga investigación y ángulo propios, y de que la edición no sea la misma plantilla en todos. Eso lo mide el filtro B, y después la variación entre videos. Si el filtro B sale justo en un nicho, este riesgo pesa más.

### Recuento

- **Pasan:** 10. Sin condición: #8 y #9. Con condición: #1, #2, #3, #4, #5, #6, #7 y #10.
  - Inglés: 7 (#1, #3, #5, #6, #8, #9, #10).
  - Español: 3 (#2, #4, #7).
- **Dudosos:** 4 (#11, #12, #13 y #14). Dependen de que adoptes o no la opinión de descartar temas sensibles, y de que la versión recortada tenga material.
- **No pasan:** 0 de forma directa.

## Filtro B (prueba de los 20 títulos con fuente)

Fecha: 2026-11-01. Definición en `criterios-nicho.md`: 20 títulos, cada uno apoyado en una fuente concreta que se pueda nombrar. El nicho no pasa si faltan fuentes o si los títulos son el mismo esquema con un nombre cambiado.

**Tanda 1:** #1, #3, #6, #8 y #9. **Tanda 2** (2026-11-02): pruebas baratas en español para #2, #4, #7 y #9-es; prueba completa para #5, #10, #11 recortado y #12 recortado; #10-es solo si #10 pasa.

### Cómo se verificó (y su límite)

- Cada fuente se comprobó con una búsqueda web el 2026-11-01. El enlace es el que dio la búsqueda.
- [Hecho] **No abrí cada página**: la verificación confirma que la fuente existe y qué dice según el resumen del buscador. Antes de escribir un guion hay que abrir la fuente primaria, porque varios resúmenes mostraban cifras que no coinciden entre fuentes.
- "Débil" = solo encontré fuentes secundarias o Wikipedia, sin la primaria. Cuenta como fuente, pero hay que reforzarla.
- "Esquema" = tipo de estructura del título, para comprobar la variedad.
- Los títulos son borradores para la prueba. No son ganchos optimizados.

### #1 Divulgación científica · EN — **Pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | Cómo se detectó la primera onda gravitacional | Abbott et al. 2016, PRL 116, 061102 · https://arxiv.org/pdf/1602.03837 | Mecanismo |
| 2 | La "foto" de un agujero negro que no es una foto: qué midió el EHT | EHT 2019, ApJL 875 L1 · https://par.nsf.gov/biblio/10094606 | Mito vs. dato |
| 3 | 126 GeV: los números detrás del anuncio del bosón de Higgs | ATLAS 2012, Phys. Lett. B 716 · https://wrap.warwick.ac.uk/52335/ | Cifra |
| 4 | Iridio en Italia, Dinamarca y Nueva Zelanda: la pista del asteroide de los dinosaurios | Alvarez et al. 1980, Science 208 · https://ntrs.nasa.gov/citations/19800051929 | Investigación |
| 5 | AlphaFold: qué resolvió exactamente y qué no | Jumper et al. 2021, Nature 596 · https://pubmed.ncbi.nlm.nih.gov/34265844/ | Límites |
| 6 | Por qué un volcán submarino calentó en vez de enfriar | Millán et al. 2022 (GRL), citado por NOAA · https://repository.library.noaa.gov/view/noaa/54594/noaa_54594_DS1.pdf | Paradoja |
| 7 | Ignición en Livermore: qué significa "más energía de la que entra" y qué no | LLNL · https://annual.llnl.gov/fy-2023/national-ignition-facility-2023 | Matiz |
| 8 | Muon g-2: la anomalía que se diluyó cuando cambió la teoría | CERN Courier · https://cerncourier.com/a/fermilabs-final-word-on-muon-g-2/ | Giro |
| 9 | Un cable suelto y neutrinos "más rápidos que la luz" | Live Science 2012 · https://www.livescience.com/18603-error-faster-light-neutrinos.html | Error famoso |
| 10 | 33 minutos: lo que DART demostró al chocar contra un asteroide | NASA/UMD 2023 · https://www.astro.umd.edu/news-events/news/new-nasa-dart-data-prove-viability-asteroid-deflection-planetary-defense-strategy | Cifra |
| 11 | La "isla de basura" del Pacífico no es una isla | Lebreton et al. 2018, Sci. Rep. · https://theoceancleanup.com/scientific-publications/evidence-that-the-great-pacific-garbage-patch-is-rapidly-accumulating-plastic/ (coautor de The Ocean Cleanup: conflicto de interés) | Mito vs. dato |
| 12 | El día que el kilo dejó de ser un cilindro de metal | Redefinición del SI, 2019 · https://physicsworld.com/a/kilogram-finally-redefined-as-worlds-metrologists-agree-to-new-formulation-for-si-units/ | Narrativa |
| 13 | Cómo un lago puede liberar gas de golpe, y cómo se desactivó | USGS, desgasificación de Nyos · https://usgs.gov/publications/evolution-co2-lakes-monoun-and-nyos-cameroon-and-during-controlled-degassing | Mecanismo + solución |
| 14 | 2024 superó 1,5 °C: por qué eso todavía no rompe el Acuerdo de París | Copernicus 2025 · https://climate.copernicus.eu/copernicus-2024-first-year-exceed-15degc-above-pre-industrial-level | Matiz |
| 15 | La capa de ozono se recupera: qué prevé la evaluación de 2022 | UNEP/WMO 2022 · https://www.csmonitor.com/Environment/2023/0110/Ozone-layer-projected-to-heal-completely-by-2066-says-new-report | Pronóstico |
| 16 | El hallazgo de 1985 que llevó al Protocolo de Montreal | Farman et al. 1985, Nature 315 — **débil** (solo secundarias) | Historia de la ciencia |
| 17 | Un grano de arena a la distancia del brazo: el primer campo profundo de Webb | ESA 2022 · https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_delivers_deepest_image_of_Universe_yet | Escala |
| 18 | ¿Cuándo salió la Voyager 1 del sistema solar? Por qué no había acuerdo | Gurnett et al. 2013 (Science) y NASA · https://science.nasa.gov/missions/voyager-program/voyager-finds-three-surprises-near-our-solar-systems-edge/ | Controversia |
| 19 | CRISPR empezó como el sistema inmune de una bacteria | Jinek et al. 2012, Science 337 · https://gi.cebitec.uni-bielefeld.de/_media/teaching/2016winter/jinek_et_al._-_2012_-_a_programmable_dual-rna_guided.pdf | Origen |
| 20 | 73 contra 67: la discrepancia sobre la expansión del universo | CERN Courier, tensión de Hubble · https://cerncourier.com/a/the-hubble-tension/ | Controversia |

**Resultado: pasa.** [Inferencia] Las 20 fuentes son primarias o de instituciones científicas, y los esquemas varían (mecanismo, mito, cifra, controversia, error famoso). Notas: el #13 implica muertes y el #14 roza la política climática; los dos cumplen la regla del guion solo si se centran en el mecanismo y el dato.

### #3 Historia documentada · EN — **Pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | El "ordenador" griego de Anticitera: qué muestra el modelo de 2021 y qué falta probar | Freeth et al. 2021, Sci. Rep. 11 · https://www.ucl.ac.uk/news/2021/mar/experts-recreate-mechanical-cosmos-worlds-first-computer | Límites |
| 2 | Leer un papiro carbonizado sin abrirlo | Vesuvius Challenge · https://scrollprize.org/grandprize | Método |
| 3 | Lápidas de 1338 y ADN de dientes: dónde empezó la peste negra | Spyrou et al. 2022, Nature · https://uni-tuebingen.de/en/university/news-and-publications/press-releases/archive/archivfullview-press-releases/article/origins-of-the-black-death-identified/ | Investigación |
| 4 | Un rey bajo un aparcamiento: cómo se identificó a Ricardo III | Univ. de Leicester 2013 · https://www.scientificamerican.com/article/confirmed-bones-of-king-richard/ | Hallazgo |
| 5 | 3.008 metros bajo el hielo: cómo se encontró el Endurance | Endurance22, 2022 · https://news.usni.org/2022/03/10/video-wreck-of-antarctic-explorer-shackletons-ship-hms-endurance-discovered | Hallazgo |
| 6 | El buque que se hundió en su viaje inaugural y el juicio que no culpó a nadie | Vasa, 1628 · https://archive.archaeology.org/1207/features/vasa_warship_sweden_stockholm_harbor.html | Caso / juicio |
| 7 | 1816, el año sin verano: cuánto tuvo que ver un volcán | Schurer et al. 2019, ERL · https://ioppublishing.org/news/new-study-investigates-the-important-role-of-tambora-eruption-in-the-1816-year-without-a-summer/ | Causa y efecto |
| 8 | El mapa de 1375 que retrató a Mansa Musa | Atlas catalán, BnF · https://www.bl.uk/stories/blogs/posts/african-kings-on-medieval-and-renaissance-maps | Documento |
| 9 | Qué contaba el censo de 1086 y a quién dejaba fuera | National Archives, Domesday · https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/domesday-book/ | Documento |
| 10 | Young contra Champollion: quién descifró de verdad los jeroglíficos | Britannica, piedra de Rosetta · https://www.britannica.com/print/article/509988 | Rivalidad |
| 11 | Más antiguo que la agricultura: cómo se fecha Göbekli Tepe | DAI · https://www.dainst.blog/the-tepe-telegrams/faq/ | Método |
| 12 | ¿Por qué se hundió el Mary Rose? Las teorías que siguen abiertas | Royal Museums Greenwich · https://www.rmg.co.uk/stories/maritime-history/mary-rose | Misterio abierto |
| 13 | El gran incendio de Londres contado día a día por un testigo | Diario de Pepys, sept. 1666 · https://m.gutenberg.org/ebooks/4167 | Fuente primaria |
| 14 | 30.000 fragmentos en línea: cómo se digitalizaron los manuscritos del mar Muerto | IAA, Leon Levy Digital Library · https://www.deadseascrolls.org.il/about-the-project/the-digital-library | Método |
| 15 | Lo que el carbono 14 descartó sobre el manuscrito Voynich | Univ. de Arizona 2009 · https://www.manufacturing.net/home/news/13135453/mysterious-voynich-manuscript-dates-back-to-early-15th-century-researchers-find | Mito vs. dato |
| 16 | La tablilla que hizo famoso a George Smith en 1872 | British Museum, biblioteca de Asurbanipal · https://www.nationalgeographic.com/history/history-magazine/article/history-gilgamesh-epic-discovery | Personaje |
| 17 | ¿Es Kalkriese el lugar de Teutoburgo? Lo que prueban las monedas y lo que no | Museo de Kalkriese · https://www.historyhit.com/kalkriese-archaeology-teutoburg-forest/ | Evidencia |
| 18 | El tapiz de Bayeux no es un tapiz | Museo de Bayeux · https://bayeuxmuseum.com/en/the-bayeux-tapestry/discover-the-bayeux-tapestry | Mito vs. dato |
| 19 | Menos del 1 %: por qué la tumba del primer emperador sigue cerrada | New World Encyclopedia — **débil** · https://www.newworldencyclopedia.org/entry/Terracotta_Army | Misterio abierto |
| 20 | Cuatro chicos y un perro: el hallazgo de Lascaux y por qué se cerró en 1963 | Ministerio de Cultura de Francia · https://archeologie.culture.gouv.fr/lascaux/en/four-discoverers | Hallazgo |

**Resultado: pasa.** [Inferencia] Hay fuentes primarias o institucionales y bastante variedad. Riesgo: 5 de 20 títulos son del tipo "cómo se encontró X" (#4, #5, #16, #19, #20). No es el mismo esquema con otro nombre, pero no conviene publicarlos seguidos.

### #6 Software e IA explicados · EN — **Pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | El artículo de 2017 que explica la "T" de GPT | Vaswani et al. 2017 · https://arxiv.org/abs/1706.03762 | Origen |
| 2 | 21 campos contra 20: el error exacto que tumbó 8 millones de Windows | CrowdStrike RCA 2024 · https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/ | Anatomía de un fallo |
| 3 | Una conexión SSH lenta y una puerta trasera: el caso xz | CVE-2024-3094 — **débil** (Wikipedia) · https://en.wikipedia.org/wiki/XZ_Utils_backdoor | Investigación |
| 4 | Una línea en un log que daba control del servidor | CVE-2021-44228 · https://www.huntress.com/threat-library/vulnerabilities/cve-2021-44228 | Mecanismo |
| 5 | Heartbleed: el fallo que estuvo dos años en OpenSSL | CVE-2014-0160 · https://www.invicti.com/blog/web-security/the-heartbleed-bug | Anatomía de un fallo |
| 6 | Cómo AlphaGo combinó dos redes neuronales y una búsqueda | Silver et al. 2016, Nature 529 · https://research.google/pubs/mastering-the-game-of-go-with-deep-neural-networks-and-tree-search/ | Mecanismo |
| 7 | Más datos, no más parámetros: lo que cambió Chinchilla | Hoffmann et al. 2022 · https://arxiv.org/abs/2203.15556v1 | Giro |
| 8 | 15,3 % contra 26,2 %: el resultado de 2012 que cambió la visión por computadora | Krizhevsky et al. 2012 · https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html | Cifra |
| 9 | "55,8 % más rápido": qué midió exactamente el experimento de Copilot | Peng et al. 2023 · https://arxiv.org/abs/2302.06590v1 | Límites |
| 10 | Creían ir más rápido e iban 19 % más lento: el estudio de METR | METR 2025 · https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ | Paradoja |
| 11 | Más uso, menos confianza: los desarrolladores y la IA en 2025 | Stack Overflow Survey 2025 · https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/ | Tendencia |
| 12 | Cómo leer el AI Index de Stanford sin exagerar | Stanford HAI 2025 · https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts | Guía de lectura |
| 13 | Qué mide realmente SWE-bench | Jimenez et al. 2023 · https://arxiv.org/abs/2310.06770 | Explicador |
| 14 | 45 minutos y 460 millones: el despliegue que hundió a Knight Capital | Orden de la SEC 2013 · https://www.sec.gov/news/digest/2013/dig101613.htm | Anatomía de un fallo |
| 15 | Un número de 64 bits en una casilla de 16: el error del Ariane 5 | Informe Lions 1996 · https://www.esa.int/Newsroom/Press_Releases/Ariane_501_-_Presentation_of_Inquiry_Board_report | Anatomía de un fallo |
| 16 | Cómo un paquete borrado de npm rompió builds en todo el mundo | left-pad 2016 · https://www.theregister.com/2016/03/23/npm_left_pad_chaos/ | Anatomía de un fallo |
| 17 | Libras contra newtons: el error de unidades que perdió una sonda en Marte | NASA MIB 1999 · https://nssdc.gsfc.nasa.gov/planetary/text/mco_pr_19991110.txt | Anatomía de un fallo |
| 18 | El día que Facebook se borró de internet: BGP y DNS explicados | Meta Engineering 2021 · https://engineering.fb.com/2021/10/05/ | Anatomía de un fallo |
| 19 | Qué significa "1,7 exaflops": cómo se mide la supercomputadora más rápida | TOP500, junio 2025 · https://top500.org/lists/top500/2025/06/highs | Explicador |
| 20 | Una tabla con huecos: el bug de división del Pentium | FDIV 1994 — **débil** (Wikipedia) · https://en.wikipedia.org/wiki/Pentium_FDIV_bug | Anatomía de un fallo |

**Resultado: pasa.** [Inferencia] Sobran fuentes primarias: papers, informes de causa raíz (RCA) y CVE. Riesgo de esquema: **8 de 20 son "anatomía de un fallo"** (#2, #5, #14-#18, #20). Cada uno tiene un mecanismo distinto, así que no es "el mismo guion con otro nombre". Pero publicados en serie se parecerían mucho a una plantilla. Además, #15 y #17 son más de ingeniería aeroespacial que de software.

### #8 Software B2B y herramientas de negocio · EN — **No pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | El 27 % del gasto en la nube se desperdicia: de dónde sale esa cifra | Flexera State of the Cloud 2025 · https://www.flexera.com/about-us/press-center/new-flexera-report-finds-84-percent-of-organizations-struggle-to-manage-cloud-spend | Cifra de informe |
| 2 | Más IA, entregas menos estables: el hallazgo incómodo de DORA 2024 | Google DORA 2024 · https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report | Cifra de informe |
| 3 | El 89 % usa IA y el 24 % diseña APIs para agentes | Postman State of the API 2025 · https://secure.businesswire.com/news/home/20251008162423/en/One-in-Four-Developers-Now-Design-APIs-for-AI-Agents-According-to-Postmans-2025-State-of-the-API-Report | Cifra de informe |
| 4 | Las apps que de verdad usan las empresas, según los inicios de sesión | Okta Businesses at Work 2025 · https://okta.com/businesses-at-work/ | Cifra de informe |
| 5 | 4.830 dólares por empleado en SaaS, y la mitad sin usar | Zylo SaaS Management Index 2025 · https://zylo.com/news/2025-saas-management-index | Cifra de informe |
| 6 | ¿Qué es una "Frontier Firm"? El informe de Microsoft con lupa | Microsoft Work Trend Index 2025 · https://news.microsoft.com/source/asia/2025/04/24/the-2025-annual-work-trend-index-the-frontier-firm-is-born/ | Cifra de informe |
| 7 | Un registro DNS vacío: la caída de AWS de octubre de 2025 paso a paso | AWS post-event summary · https://aws.amazon.com/message/101925 | Anatomía de un fallo |
| 8 | 134 % de retención neta: lo que cuenta el S-1 de Figma sobre cómo crece un SaaS | Figma S-1, SEC 2025 · https://www.sec.gov/Archives/edgar/data/1579878/000162828025033742/figma-sx1.htm | Documento público |
| 9 | El fin de Jira Server: qué perdieron las empresas que no migraron | Atlassian · https://atlassian.com/licensing/server-end-of-support | Caso |
| 10 | Del pago único a la suscripción: el cambio de licencias de VMware | IDC 2024 · https://idc.com/resource-center/blog/vmware-cost-increases-how-broadcom-vmware-product-offerings-are-evolving | Caso |
| 11 | Salir de la nube: las cuentas de 37signals | DCD · https://www.datacenterdynamics.com/en/news/37signals-claims-it-saved-almost-2m-last-year-from-cloud-repatriation | Caso |
| 12 | Cuando las copias de seguridad no restauran: el incidente de GitLab de 2017 | Postmortem de GitLab · https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/ | Anatomía de un fallo |
| 13 | ¿Cuánto usan IA los equipos técnicos? | Retool State of AI 2024 — **débil** · https://codingscape.com/blog/retool-state-of-ai-2024-report-how-people-actually-use-ai | Cifra de informe |
| 14 | Sin MFA y con credenciales de 2020: el robo de datos de clientes de Snowflake | Mandiant 2024 · https://www.securityweek.com/snowflake-attacks-mandiant-links-data-breaches-to-infostealer-infections/ | Anatomía de un fallo |
| 15 | De 28 % a 21 %: cómo se frenó el crecimiento del SaaS en 2023 | OpenView SaaS Benchmarks 2023 · https://www.prnewswire.co.uk/news-releases/saas-market-struggling-but-pockets-of-resilience-remain-finds-new-report-from-openview-and-paddle-301981634.html | Cifra de informe |
| 16 | 24.534 desarrolladores: qué lenguajes suben y cuáles bajan | JetBrains Developer Ecosystem 2025 · https://blog.jetbrains.com/research/2025/10/state-of-developer-ecosystem-2025/ | Cifra de informe |
| 17 | Un archivo HAR con tokens: la brecha de soporte de Okta | Okta RCA 2023 · https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause/ | Anatomía de un fallo |
| 18 | 723.000 millones en nube pública: en qué se gasta | Gartner, nov. 2024 · https://www.gartner.com/en/newsroom/press-releases/2024-11-19-gartner-forecasts-worldwide-public-cloud-end-user-spending-to-total-723-billion-dollars-in-2025 | Cifra de informe |
| 19 | Salesforce compra Slack: los términos del acuerdo y qué cambió | The Register 2021 · https://www.theregister.com/2021/07/22/salesforce_slack_acquisition_closes/ | Caso |
| 20 | 70 % del tiempo sin vender: el dato de Salesforce | Salesforce State of Sales 2024 · https://salesforce.com/news/stories/sales-ai-statistics-2024 | Cifra de informe |

**Resultado: no pasa.** Dos motivos:
1. **Mismo esquema:** 11 de 20 títulos son "[cifra]: lo que dice el informe anual de [empresa]" (#1-#6, #13, #15, #16, #18, #20). [Inferencia] Es el patrón "mismo esquema con un nombre cambiado" que el filtro B debe detectar: cambia el informe, pero la estructura del video es la misma.
2. **Fuentes con interés propio:** [Hecho] varios informes los publican empresas que venden la solución al problema que miden. Flexera y Zylo venden gestión de costos; Postman vende APIs. [Inferencia] Así la "investigación verificable" pierde fuerza: el ángulo propio dependería de cifras de vendors.

Lo que sí tiene material propio (los incidentes #7, #12, #14 y #17 y los casos #9-#11) se solapa con #6. [Inferencia] Encaja mejor como subtema de #6 que como nicho aparte.

### #9 Ingeniería y "cómo se construye" · EN — **Pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | No fue resonancia: por qué cayó de verdad el puente de Tacoma Narrows | Practical Engineering · https://practical.engineering/blog/2019/3/9/why-the-tacoma-narrows-bridge-collapsed | Mito vs. dato |
| 2 | ¿245 o 343 metros? Cómo se mide la altura del viaducto de Millau | Dezeen / Foster + Partners · https://www.dezeen.com/2007/03/21/millau-viaduct-by-foster-partners/ | Medición |
| 3 | El viento, no el peso: cómo se diseñó la forma del Burj Khalifa | Bill Baker (SOM) en Khaleej Times · https://www.khaleejtimes.com/uae/burj-khalifa/burj-khalifa-structural-engineer-bill-baker-on-the-groundbreaking-systems-that-safeguard-the-buildin | Diseño |
| 4 | Gotas de estaño y láseres: cómo se fabrica la luz para hacer chips | ASML · https://www.asml.com/en/discover/hot-machines | Mecanismo |
| 5 | Esclusas más grandes que gastan menos agua | Autoridad del Canal de Panamá · https://pancanal.com/en/inaugural-transit-of-the-expanded-panama-canal-begins/ | Paradoja |
| 6 | 57 km bajo los Alpes: cómo se construyó el túnel ferroviario más largo | Railway Technology · https://www.railway-technology.com/projects/gotthard-base-tunnel/ | Construcción |
| 7 | 125 años para enfriarse: el problema del hormigón de la presa Hoover | U.S. Bureau of Reclamation · https://usbr.gov/lc/hooverdam/history/essays/concrete.html | Problema y solución |
| 8 | El rascacielos que se reforzó en secreto | Citicorp Center 1978 — **débil** (Wikipedia; artículo del New Yorker de 1995 sin abrir) · https://en.wikipedia.org/wiki/Citicorp_Center_engineering_crisis | Caso / ética |
| 9 | Una conexión defectuosa paró el LHC nueve días después de arrancar | CERN 2008 · https://home.cern/cern-releases-analysis-of-lhc-incident/ | Anatomía de un fallo |
| 10 | Por qué el puente entre Dinamarca y Suecia se convierte en túnel | Ramboll, enlace del Øresund · https://www.ramboll.com/en-us/projects/transport/oresund-fixed-link-strengthening-the-ties | Pregunta de diseño |
| 11 | Cómo decide Londres cerrar la barrera del Támesis | Environment Agency · https://www.gov.uk/guidance/the-thames-barrier | Operación |
| 12 | Una noria para barcos que apenas gasta energía | Tony Gee (diseñador), Falkirk Wheel · https://tonygee.com/our-work/falkirk-wheel | Principio físico |
| 13 | El hormigón romano se repara solo: qué descubrió el MIT | Seymour et al. 2023, Sci. Adv. · https://news.mit.edu/2023/roman-concrete-durability-lime-casts-0106 | Hallazgo |
| 14 | Enderezar la torre de Pisa quitando tierra | Burland, Ingenia · https://ingenia.org.uk/articles/the-stabilisation-of-the-leaning-tower-of-pisa/ | Problema y solución |
| 15 | Diseñar para una inundación cada 4.000 años | Rijkswaterstaat, barrera del Escalda Oriental · https://www.rijkswaterstaat.nl/en/projects/iconic-structures/eastern-scheldt-barrier | Criterio de diseño |
| 16 | De 2025 a 2039: por qué se retrasó ITER | Physics World 2024 · https://physicsworld.com/a/iter-fusion-reactor-hit-by-massive-decade-long-delay-and-e5bn-price-hike/ | Gestión de proyecto |
| 17 | El terremoto que alargó un puente un metro | Structurae, puente Akashi Kaikyō · https://structurae.de/fachliteratur/fachartikel/effect-of-the-southern-hyogo-earthquake-on-the-akashi-kaikyo-bridge | Imprevisto |
| 18 | Islas artificiales para meter una autopista bajo el mar | *Engineering* 2018, enlace Hong Kong–Zhuhai–Macao · https://www.engineering.org.cn/en/10.1016/j.eng.2018.11.002 | Construcción |
| 19 | Cómo dos equipos que excavaban desde Inglaterra y Francia se encontraron bajo el mar | History.com, Eurotúnel 1990 · https://www.history.com/this-day-in-history/chunnel-makes-breakthrough | Precisión |
| 20 | ¿De verdad una presa frena la Tierra? Las cuentas sobre Tres Gargantas | Cálculo de B. F. Chao (NASA) — **débil** (no encontré el documento de la NASA) · https://3dvf.com/en/nasa-confirms-this-giant-chinese-dam-is-slowing-earths-rotation-by-microseconds/ | Mito vs. dato |

**Resultado: pasa.** [Inferencia] Es el candidato con más variedad de esquemas (diseño, paradoja, principio físico, gestión, imprevisto, ética). Casi todo tiene fuente institucional o del propio diseñador. Las fuentes de empresas (Ramboll, ASML, SOM) describen sus propias obras: sirven para los datos técnicos, no para valorar la obra.

### Recuento de la tanda 1

- **Pasan:** #1, #3, #6 y #9.
- **No pasa:** #8 (mismo esquema en 11 de 20 títulos y fuentes con interés propio). Su parte útil se solapa con #6.
- **Títulos "sin fuente":** 0 de 100.
- **Fuentes débiles:** 7 de 100 (#1-16, #3-19, #6-3, #6-20, #8-13, #9-8, #9-20).
- **Para la tanda 2:** casi todas las fuentes de esta tanda están en inglés. Es probable que las versiones en español (#2, #4, #7) dependan de ellas [Hipótesis]; se comprobará en la tanda 2.

### Tanda 2, parte 1: pruebas baratas en español (2026-11-02)

**Método** (decisión del 2026-11-01): sin repetir los 20 títulos. Se toman 3-5 títulos de muestra de la versión EN y se busca una fuente en español para cada uno. También se busca si hay instituciones o medios en español con material propio del tema, que darían ángulos que la versión EN no tiene. **Pasa** si al menos 3 de 5 títulos tienen fuente en español y existe ese material propio. Es un criterio que fijé yo, no estaba definido.

**Límite común [Hecho]:** en los temas de investigación internacional, la fuente en español suele ser **prensa que traduce** la fuente primaria en inglés (BBC Mundo, CNN, Xataka). Sirve para el público, pero el guion se apoya igual en la primaria en inglés. Lo que sí aporta un ángulo propio es el **material de origen hispano** (instituciones, archivos, casos locales).

| # | Candidato | Resultado | Fuentes en español encontradas | Material propio en español | Motivo |
|---|---|---|---|---|---|
| 2 | Divulgación científica · ES | **Pasa** | 5 de 5. Ondas gravitacionales: [SINC](https://cdn.agenciasinc.es/print/100667), [UNAM Global](https://unamglobal.unam.mx/global_revista/confirmacion-de-ondas-gravitacionales-proeza-tecnologica/). AlphaFold: [tribuna del CSIC](https://www.csic.es/sites/default/files/d7/noticias/28julio2021tribuna_alphafold.pdf). Iridio y Chicxulub: [Gaceta UNAM](https://www.gaceta.unam.mx/nace-la-unidad-de-estudios-avanzados-del-chicxulub/). Webb: [UPV/EHU](https://www.ehu.eus/es/web/campusa/-/ciencia-vasca-telescopio-james-webb). CRISPR: [Fronteras del Conocimiento](https://www.premiosfronterasdelconocimiento.es/wp-content/uploads/sites/2/2017/05/FOK_IXed_Biomedicina_abrev_tcm269-635211.pdf) | Sí: SINC, CSIC, UNAM. Hay casos de origen hispano, como Mojica y CRISPR o el cráter de Chicxulub. | Hay agencias e instituciones científicas en español que producen material propio. Es el candidato en español más sólido [Inferencia]. |
| 4 | Historia documentada · ES | **Pasa** | 3 de 3. Anticitera: [BBC vía T13](https://www.t13.cl/noticia/tendencias/bbc/mecanismo-de-anticitera-los-cientificos-descifran-el-misterio-de-la-computadora-mas-antigua-del-mundo), [CORDIS es](https://cordis.europa.eu/article/id/429442-trending-science-scientists-solve-mysteries-of-the-world-s-oldest-computer/es). Peste negra: [Público](https://www.publico.es/sociedad/peste-negra-origino-corazon-asia.html), [CNN en Español](https://cnnespanol.cnn.com/2022/06/15/analisis-adn-origenes-peste-negra-trax/). Göbekli Tepe: [Schmidt en el Boletín PUCP](https://revistas.pucp.edu.pe/index.php/boletindearqueologia/article/view/1833) | Sí, y fuerte: [PARES / Archivo de Indias](https://digitalorientalist.com/2024/01/02/el-archivo-de-las-indias-general-archive-of-the-indies-and-the-pares-project-a-brief-introduction-and-review/) (más de 36 millones de imágenes de documentos, según terceros) y el [DB~e de la Real Academia de la Historia](https://www.ui1.es/node/11677) (más de 50.000 biografías). | Las fuentes de los temas internacionales son prensa que traduce. Pero los archivos hispanos dan fuentes primarias que la versión EN no usa [Inferencia]. Muestra pequeña: 3 títulos. |
| 7 | Software e IA explicados · ES | **Pasa** | 4 de 4. Log4Shell: [INCIBE-CERT](https://www.incibe.es/incibe-cert/blog/log4shell-analisis-vulnerabilidades-log4j) (fuente primaria). CrowdStrike: [Computer Weekly es](https://www.computerweekly.com/es/noticias/366599300/CrowdStrike-culpa-a-una-actualizacion-de-la-configuracion-de-contenido-por-interrupcion). METR: [Actuia](https://www.actuia.com/es/news/un-estudio-de-metr-revela-que-la-ia-ralentiza-a-los-desarrolladores-experimentados/) — **débil**. Transformers: [Maldita.es](https://maldita.es/malditatecnologia/20250902/por-que-ia-funciona-transformers-red-neuronal/) | Sí: avisos de INCIBE, [ALIA del BSC](https://bsc.es/news/bsc-news/alia-europes-first-public-open-and-multilingual-ai-infrastructure) (modelo público en español). | Los papers y los RCA están en inglés: en español solo hay prensa. El ángulo propio estaría en seguridad (INCIBE) y en la IA en español (ALIA) [Inferencia]. Las fuentes no coinciden en las cifras de ALIA. |
| 9-es | Ingeniería y "cómo se construye" · ES | **Pasa** | 5 de 5. Esclusas de Panamá: [ACP](https://pancanal.com/acciones-del-canal-para-un-futuro-sostenible-del-agua/) (fuente primaria en español). Revista técnica: [ROP / CEDEX Hispagua](https://hispagua.cedex.es/documentacion/articulo/58429). Variante de Pajares: [eldiario.es](https://www.eldiario.es/economia/anos-variante-pajares_1_3032591.amp.html), [Jornadas técnicas de la Univ. de Oviedo](https://digibuo.uniovi.es/dspace/handle/10651/61478). Hormigón romano: [ABC Paraguay](https://www.abc.com.py/ciencia/2023/01/06/descubren-el-secreto-de-por-que-el-hormigon-de-la-antigua-roma-dura-miles-de-anos/) — **débil**. Tacoma: [Divulgameteo](https://www.divulgameteo.es/archivos/articulos/meteoroteca/Estructuras-efectos-viento.pdf) | Sí, fuerte: la ACP publica en español; la ROP (desde 1853) y CEDEX; obras hispanas con documentación técnica (Pajares). | Las obras del mundo hispano dan temas que la versión EN no cubre. Pajares es un caso polémico: las fuentes locales son críticas y faltan datos oficiales recientes [Hecho]. |

**Recuento de la parte 1:** pasan 4 de 4. **Búsquedas:** 20.

### Tanda 2, parte 2: pruebas completas (2026-11-02)

Mismo método que la tanda 1 (una búsqueda por título; sin abrir la página; "débil" = solo fuentes secundarias). **Criterio de "mismo esquema" aplicado** (lo fijé yo; no estaba definido): cuento la **estructura narrativa** del título, no el tema. El corte de referencia es #8 (11 de 20 con la misma estructura → no pasa).

### #5 Historia de empresas y casos de negocio · EN — **Pasa con condición**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | Menos de 100.000 dólares facturados frente a 100 millones prometidos: la demanda de la SEC contra Theranos | SEC, comunicado 2018-41 · https://www.sec.gov/news/press-release/2018-41 | Fraude documentado |
| 2 | Kodak inventó la cámara digital en 1975 y quebró en 2012 | Kodak / Sasson, vía NPR 2012 · https://www.kunc.org/npr-news/2012-01-06/a-digital-death-why-kodak-stopped-clicking | Oportunidad perdida |
| 3 | 50 millones: el precio al que Netflix se ofreció a Blockbuster en 2000 | Relato de Marc Randolph (libro de 2019), vía Fortune · https://fortune.com/2023/04/14/netflix-cofounder-marc-randolph-recalls-blockbuster-rejecting-chance-to-buy-it | Oportunidad perdida |
| 4 | 9.400 millones y una amortización de 7.500: Microsoft y Nokia | Microsoft, 10-K del ejercicio 2015 (SEC) · https://www.computerworld.com/article/2945371/microsoft-writes-off-76b-admits-failure-of-nokia-acquisition.html | Adquisición fallida |
| 5 | 1.900 millones que probablemente no existían: de la auditoría de KPMG a la quiebra de Wirecard | Cobertura de los informes de KPMG y EY · https://www.irishtimes.com/business/financial-services/wirecard-fights-for-survival-as-it-says-missing-1-9bn-may-not-exist-1.4285198 | Fraude documentado |
| 6 | Comprada con deuda: los 400 millones al año en intereses de Toys "R" Us | Fortune 2017 · https://fortune.com/2017/09/20/toys-r-us-bankruptc-debt-leverage | Deuda / LBO |
| 7 | Lo que el informe del Congreso de EE. UU. encontró sobre la certificación del 737 MAX | Comité de Transporte de la Cámara, 2020 · https://democrats-transportation.house.gov/news/press-releases/after-18-month-investigation-chairs-defazio-and-larsen-release-final-committee-report-on-boeing-737-max | Presión comercial + regulador |
| 8 | De 47.000 millones a retirar la salida a bolsa: qué reveló el S-1 de WeWork | CNBC 2019 · https://www.cnbc.com/2019/09/30/wework-says-it-will-file-request-to-withdraw-its-ipo-prospectus-after-roadshow-management-turmoil.html | Valoración vs. documento |
| 9 | Nintendo nació en 1889 vendiendo naipes (y por qué esa fecha está en duda) | TechRadar sobre el origen — **débil** · https://www.techradar.com/news/nintendo-might-be-younger-than-it-claims-to-be-or-much-older | Origen |
| 10 | Cómo LEGO pasó de perder dinero a recuperarse en 2004 | Entrevista a Knudstorp, BCG 2017 · https://www.bcg.com/publications/2017/people-organization-jorgen-vig-knudstorp-lego-growth-culture-not-kid-stuff | Rescate |
| 11 | 31 millones de frascos retirados: la crisis de Tylenol y el origen del precinto | Retail Brew 2022 · https://retailbrew.com/stories/2022/10/13/total-recall-how-the-tylenol-murders-of-1982-ushered-in-tamper-resistant-packaging | Gestión de crisis |
| 12 | New Coke ganaba las catas a ciegas: por qué fracasó igual | Coca-Cola Company, historia oficial · https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever | Dato contra intuición |
| 13 | Casi 2.000 millones y seis meses: la carta de cierre de Quibi | Cobertura de la carta abierta, 2020 · https://www.thewrap.com/jeffrey-katzenbergs-quibi-confirms-shut-down-will-sell-assets/ | Producto fallido |
| 14 | El exprimidor de 400 dólares que se podía sustituir con las manos | Bloomberg 2017 · https://www.bloomberg.com/news/articles/2017-04-20/juicero-offers-all-customers-a-refund-amid-critical-coverage | Producto fallido |
| 15 | Un estudio universitario de 70.000 dólares destapó el dieselgate | Aviso de infracción de la EPA, 2015 · https://www.epa.gov/archive/epa/newsreleases/epa-california-notify-volkswagen-clean-air-act-violations-carmaker-allegedly-used.html | Investigación externa |
| 16 | Qwikster: el cambio de nombre que Netflix deshizo en tres semanas | NBC 2011 · https://www.nbcnews.com/news/amp/wbna44844946 | Error de estrategia |
| 17 | "Nunca vi un fallo de controles tan completo": la declaración del liquidador de FTX | Declaración de John J. Ray III, vía Axios · https://www.axios.com/2022/11/17/ftx-bankruptcy-sbf-john-ray-declaration | Fraude documentado |
| 18 | ¿Le robó Apple la interfaz gráfica a Xerox? Lo que pasó en la visita de 1979 | Living Computers Museum — **débil** · https://www.livingcomputers.org/Blog/What-Really-Happened-Steve-Jobs-@-Xerox-PARC-79.aspx | Mito vs. dato |
| 19 | 234 vendidos de 1.200 previstos: por qué Airbus dejó de fabricar el A380 | AIN 2019 · https://ainonline.com/aviation-news/air-transport/2019-02-14/airbus-terminates-a380-program | Previsión vs. realidad |
| 20 | 770.000 unidades de 3 millones previstas: el Virtual Boy de Nintendo | Nintendo Life — **débil** · https://www.nintendolife.com/news/2013/05/hardware_classics_nintendo_virtual_boy | Previsión vs. realidad |

**Resultado: pasa con condición.** [Hecho] Hay muchas fuentes primarias: SEC, EPA, informe del Congreso, 10-K, declaración judicial y la historia oficial de la empresa. Ningún esquema de título aparece en más de 3 de 20. **Riesgo [Inferencia]:** 16 de 20 títulos cuentan la caída de una empresa. Cambia el mecanismo (fraude, deuda, regulador, producto), pero el género tiende a la plantilla "auge y caída". **Condición:** alternar con casos de éxito, origen o rescate, y no publicar seguidos dos de fraude. Por las reglas del filtro A, el guion no recomienda inversiones; #1, #7 y #11 implican muertes o salud, así que se cuentan por el documento y el mecanismo, no por las víctimas.

### #10 Transporte y aviación explicados · EN — **Pasa**

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | Sondas congeladas y una pérdida que nadie nombró: el informe final del AF447 | BEA 2012, vía AIN · https://oldain.ainonline.com/aviation-news/business-aviation/2012-07-05/bea-releases-air-france-447-accident-final-report | Anatomía de un incidente |
| 2 | Cuando el TCAS y el controlador dan órdenes opuestas: la regla que cambió en 2003 | BFU AX001-1-2/02, vía ASN — **débil** · https://aviation-safety.net/asndb/323026 | Origen de una regla |
| 3 | El APU que se encendió antes del checklist: lo que el NTSB destacó del vuelo 1549 | NTSB AAR-10/03 (en faa.gov) · https://www.faa.gov/sites/faa.gov/files/2025-04/usairways1549_findings.pdf | Decisión bajo presión |
| 4 | Una celda, un cortocircuito y una flota en tierra: las baterías del 787 | NTSB DCA13IA037 · https://www.ntsb.gov/investigations/Pages/DCA13IA037.aspx | Anatomía de un incidente |
| 5 | El Concorde no se retiró por el accidente | Declaraciones de BA y Airbus, vía AirlineRatings · https://www.airlineratings.com/news/concorde-decision-right-one-says-former-ba-boss/ | Mito vs. dato |
| 6 | Por qué un bimotor puede cruzar el Pacífico: de la regla de los 60 minutos a ETOPS | FAA, AC 120-42B · https://www.faa.gov/documentlibrary/media/advisory_circular/120-42b.pdf | Origen de una regla |
| 7 | Dos prácticos que hablaban en árabe y un puente que no les entendía: el Ever Given | Informe de la Autoridad Marítima de Panamá, 2023 · https://marineindustrynews.co.uk/wp-content/uploads/2023/07/Final-Investigation-Report-Ever-Given-23-March-2021.pdf | Anatomía de un incidente |
| 8 | El ancho de vía no viene de los carros romanos | Skeptoid #818 — **débil** · https://skeptoid.com/episodes/818 | Mito vs. dato |
| 9 | Tres segundos para frenar un Shinkansen antes del terremoto | Gobierno de Japón (Highlighting Japan) · https://www.gov-online.go.jp/video/cao/dl/public_html/gov/pdf/hlj/20130301/08-13.pdf | Mecanismo |
| 10 | De 5,83 dólares a 16 centavos por tonelada: el contenedor de 1956 | Geography of Transport Systems · https://transportgeography.org/contents/chapter1/the-setting-of-global-transportation-systems/idealx-first-containeriship-1956/ | Cifra / origen |
| 11 | El día de los dos mediodías: cómo los trenes inventaron los husos horarios | Biblioteca del Congreso de EE. UU. · https://blogs.loc.gov/law/2024/11/whose-time-is-it-anyway-a-brief-history-of-standardized-time-zones-in-the-united-states/ | Origen |
| 12 | 431 km/h que ya no se usan: por qué el maglev de Shanghái va más lento | Guías de viaje — **débil** · https://www.wanderinchina.com/en/destinations/shanghai/transport/maglev/ | Pregunta de diseño |
| 13 | Nunca vendió un sistema: el cierre de Hyperloop One | Fortune 2023 · https://fortune.com/2023/12/21/hyperloop-one-shut-down-richard-branson-dp-world-transportation | Proyecto fallido |
| 14 | La joroba del 747 existe por una puerta de carga | Air & Space / Smithsonian · https://www.smithsonianmag.com/air-space-magazine/how-the-747-got-its-hump-4578877/ | Diseño |
| 15 | Por qué Heathrow cambia de pista a las 15:00 | Heathrow, alternancia de pistas · https://www.heathrow.com/company/local-community/noise/operations/runway-alternation | Operación |
| 16 | 8.000 pies: el límite que marca la presión dentro de la cabina | 14 CFR 25.841 · https://www.law.cornell.edu/cfr/text/14/25.841 | Regla explicada |
| 17 | 24 segundos de retraso medio: cómo mide JR Central la puntualidad | Nippon.com, citando el informe anual de JR Central · https://www.nippon.com/en/features/h00201/ | Cifra |
| 18 | Sin palanca y con límites: el A320 y el primer fly-by-wire en un avión de pasajeros | Airbus, historia · https://airbus.com/en/our-history/commercial-aircraft-history/fly-by-wire-1980-1987 | Origen |
| 19 | De 33.000 a más de 100.000 millones: el presupuesto del tren de alta velocidad de California | NBC Bay Area · https://www.nbcbayarea.com/news/local/high-speed-rail-cost-triples-to-100-billion/2096045 | Gestión de proyecto |
| 20 | "100 % eólico": qué significa en los trenes neerlandeses | Phys.org 2017 · https://m.phys.org/news/2017-01-dutch-powered-energy.html | Matiz |

**Resultado: pasa.** [Hecho] Hay fuentes primarias de organismos de investigación (BEA, NTSB, Autoridad Marítima de Panamá, FAA) y bastante variedad de esquemas. **Riesgos [Inferencia]:** 3 de 20 son "anatomía de un incidente", y 5 si se suman otros accidentes (#2, #3). Ese esquema ya aparece en #6 y #9, así que los tres nichos se solapan en él. Según la regla del filtro A, los accidentes se cuentan por las causas técnicas y el informe, sin imágenes de víctimas. El #19 roza la política de California: se cuenta solo con datos del presupuesto.

### #11 Geografía y demografía con datos (recortado) · EN — **Pasa con condición**

Recorte: geografía física, demografía y economía descriptiva, sin conflictos, fronteras disputadas ni elecciones.

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | Japón tendría unos 77 millones de habitantes en 2100 según la ONU | Proyección media de WPP 2024, vía agregadores — **débil** · https://www.populationpyramid.net/japan/2100/ | Tendencia demográfica |
| 2 | Dos de cada tres canadienses viven a menos de 100 km de EE. UU. (y no el 90 %) | Statistics Canada, 2017 · https://www150.statcan.gc.ca/n1/daily-quotidien/170208/dq170208a-eng.pdf | Mito vs. dato |
| 3 | 2014: el año en que se secó el lóbulo este del mar de Aral | NASA Earth Observatory · https://earthobservatory.nasa.gov/images/84437/the-aral-sea-loses-its-eastern-lobe | Cambio físico |
| 4 | 8.848,86 m: cómo China y Nepal acordaron la altura del Everest | Anuncio conjunto de 2020, vía CNN · https://edition.cnn.com/travel/article/mount-everest-height-intl-hnk-scli | Medición |
| 5 | Solo 6 países por encima del reemplazo en 2100: la previsión de The Lancet | GBD 2021 Fertility, *Lancet* 403 · https://HealthData.org/research-analysis/library/global-fertility-204-countries-and-territories-1950-2021-forecasts-2100 | Tendencia demográfica |
| 6 | El punto del océano más lejos de tierra, donde caen las naves espaciales | Cálculo de Lukatela, vía Sky at Night — **débil** · https://www.skyatnightmagazine.com/earth-from-space/point-nemo | Lugar extremo |
| 7 | La OMM anuló el récord de calor de Libia: ¿y el del Valle de la Muerte? | Evaluación de la OMM 2012, vía Arizona State University · https://news.asu.edu/20120913_weather_record | Mito vs. dato |
| 8 | Cuánto mide la costa de Gran Bretaña depende de la regla | Mandelbrot 1967, *Science* 156 · https://gis.humboldt.edu/olm/courses/gsp_510/Articles/Mandelbrot1967.pdf | Paradoja |
| 9 | 0,72 hijos por mujer: el récord de Corea del Sur | Statistics Korea, febrero 2024, vía KED · https://amp.kedglobal.com/newsAmp/ked202402280010 | Tendencia demográfica |
| 10 | El lago Chad perdió el 90 %, pero ya no se encoge | adelphi 2019 y altimetría de CNES · https://www.aviso.altimetry.fr/?id=3695 | Mito vs. dato |
| 11 | El 95 % de los egipcios vive en el 5 % del país | CIA World Factbook; FAO AQUASTAT · https://www.fao.org/fileadmin/user_upload/aquastat/pdf_files/EGY_egypt_cp.pdf | Distribución de la población |
| 12 | Kinshasa entre las 10 mayores ciudades del mundo en 2030 | ONU, WUP 2018 · https://population.un.org/wup/publications/Files/WUP2018-KeyFacts.pdf | Tendencia demográfica |
| 13 | 26 %, no 55 %: la corrección sobre cuánto de Países Bajos está bajo el nivel del mar | PBL · https://www.pbl.nl/en/correction-wording-flood-risks-for-the-netherlands-in-ipcc-report | Mito vs. dato |
| 14 | Islandia se separa unos 19 mm al año | Modelo MORVEL, artículos geodésicos · https://pure.psu.edu/en/publications/continuous-subsidence-in-the-thingvellir-rift-graben-iceland-geod/ | Mecanismo |
| 15 | 85 % de los australianos a menos de 50 km del mar | ABS, Year Book 2004 · https://www.abs.gov.au/ausstats/abs@.nsf/0/0ec9360424ea347eca256dea00053a70 | Distribución de la población |
| 16 | El Sahara se vuelve verde cada 21.000 años | Armstrong et al. 2023, *Nat. Commun.* · https://bristol.ac.uk/news/2023/september/sahara-desert-greening.html | Ciclo |
| 17 | 15 de noviembre de 2022: por qué la ONU puso fecha a los 8.000 millones | ONU DESA · https://desapublications.un.org/un-desa-voice/events/november-2022/day-8-billion | Tendencia demográfica |
| 18 | 264 gigatoneladas al año: lo que pesan los satélites GRACE sobre Groenlandia | NASA SVS · https://svs.gsfc.nasa.gov/31156/ | Medición |
| 19 | Groenlandia no es del tamaño de África | NPR 2026 — **débil** (sin fuente cartográfica primaria) · https://npr.org/2026/01/07/nx-s1-5668482/greenland-mercator-map-size-distortion | Mito vs. dato |
| 20 | ¿Nilo o Amazonas? Depende de dónde pongas el nacimiento | NASA Earth Observatory · https://science.nasa.gov/earth/earth-observatory/source-of-the-amazon-river-7823/ | Controversia |

**Resultado: pasa con condición.** [Hecho] Con el recorte sigue habiendo 20 títulos con fuente, de ellas 10 institucionales (NASA, ONU, StatCan, PBL, ABS, OMM, *Science*, *Lancet*). El esquema más repetido es "tendencia demográfica", con 5 de 20 (#1, #5, #9, #12, #17). **Condición [Inferencia]:** los temas de demografía derivan con facilidad hacia la política (natalidad, migración). Regla para el guion: se queda en el dato y su método, sin valorar políticas públicas. El #10 (lago Chad) toca un conflicto armado en la región: se cuenta solo la hidrología. **Límite:** el recorte deja fuera el subgénero popular (geopolítica), así que el hueco y la demanda de esta versión hay que medirlos en la tabla, no suponerlos.

### #12 Psicología y comportamiento (recortado) · EN — **No pasa**

Recorte: sesgos cognitivos y experimentos clásicos con el estudio citado, sin diagnóstico ni consejo.

| # | Título (borrador) | Fuente | Esquema |
|---|---|---|---|
| 1 | Lo que muestran los archivos del experimento de la prisión de Stanford | Le Texier 2019, *Am. Psychol.* 74(7) · https://stafforini.com/works/le-texier-2019-debunking-stanford-prison/ | Estudio famoso revisado |
| 2 | Milgram repetido en 2009: el 70 % siguió después de 150 voltios | Burger 2009, APA Monitor · https://www.apa.org/monitor/2009/03/milgram | Estudio famoso revisado |
| 3 | El test del malvavisco con 918 niños: el efecto se reduce dos tercios | Watts et al. 2018, *Psychol. Sci.* · https://journals.sagepub.com/doi/10.1177/0956797618761661 | Estudio famoso revisado |
| 4 | 23 laboratorios buscaron el "agotamiento del ego": d = 0,04 | Hagger et al. 2016 · https://research.tilburguniversity.edu/en/publications/a-multi-lab-pre-registered-replication-of-the-ego-depletion-effec/ | Estudio famoso revisado |
| 5 | La autora de las "posturas de poder" dice que el efecto no es real | Declaración de Carney, 2016, vía NPR · https://www.vpm.org/npr-news/2016-10-01/power-poses-co-author-i-do-not-believe-the-effects-are-real | Estudio famoso revisado |
| 6 | 100 estudios repetidos, 36 % con resultado significativo | Open Science Collaboration 2015, *Science* 349 · https://osf.io/ezcuj/wiki | Estudio famoso revisado |
| 7 | Una ruleta trucada cambió la estimación de los países africanos en la ONU | Tversky y Kahneman 1974, *Science* — **débil** (solo secundarias) · https://bsp.ucd.ie/wp-content/uploads/2019/11/3.pdf | Experimento clásico |
| 8 | ¿Es el efecto Dunning-Kruger un artefacto estadístico? | Nuhfer 2016; Magnus y Peresetsky 2022 · https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.840180/pdf | Estudio famoso revisado |
| 9 | Los 38 testigos de Kitty Genovese no fueron 38 | Manning et al. 2007, *Am. Psychol.*, vía American Heritage · https://www.americanheritage.com/myths-surrounding-kitty-genoveses-murder | Estudio famoso revisado |
| 10 | "Se estrellaron" frente a "chocaron": cómo un verbo cambia un recuerdo | Loftus y Palmer 1974 — **débil** (solo resúmenes) · https://brainscape.com/flashcards/lofts-and-palmer-reconstruction-of-vehic-2287852/packs/4035153 | Experimento clásico |
| 11 | La línea más corta: qué midió Asch | Asch 1951/1956 — **débil** (guías de estudio) · https://www.tutor2u.net/psychology/reference/conformity-variations-of-asch-1951 | Experimento clásico |
| 12 | Linda, la cajera feminista: la falacia de la conjunción | Tversky y Kahneman 1983, *Psychol. Rev.* 90 · https://pages.ucsd.edu/~mckenzie/TverskyKahneman1983PsychRev.pdf | Experimento clásico |
| 13 | Cuatro cartas y menos del 10 % de aciertos: la tarea de Wason | Wason 1966; Cosmides 1989 · https://www.ling.upenn.edu/courses/hum100/evolutionary_psychology.html | Experimento clásico |
| 14 | La mitad no vio al gorila | Simons y Chabris 1999, *Perception* 28 · https://www.citedrive.com/en/discovery/gorillas-in-our-midst-sustained-inattentional-blindness-for-dynamics-events/ | Experimento clásico |
| 15 | ¿Hubo efecto Hawthorne en Hawthorne? Los datos que se creían perdidos | Levitt y List 2011 (NBER) · https://www.nber.org/papers/w15016 | Estudio famoso revisado |
| 16 | El experimento anterior a Robbers Cave que Sherif no publicó | Perry 2018, *The Lost Boys* · https://media.nature.com/original/magazine-assets/d41586-018-04582-7/d41586-018-04582-7.pdf | Estudio famoso revisado |
| 17 | "Veo un choque de trenes": la carta de Kahneman sobre el priming | Carta de 2012, vía Scientific American · https://www.scientificamerican.com/article/psychology-receives-challenge-to-clean-up-its-act | Estudio famoso revisado |
| 18 | El lápiz en la boca: 17 laboratorios y una sonrisa que no apareció | Wagenmakers et al. 2016 · https://pure.uva.nl/ws/files/14872420/Registered_Replication_Report.pdf | Estudio famoso revisado |
| 19 | ¿Pesan más las pérdidas que las ganancias? La crítica de Gal y Rucker | Gal y Rucker 2018, *J. Consum. Psychol.* 28 · https://papers.ssrn.com/abstract=3049660 | Estudio famoso revisado |
| 20 | La regla de las 10.000 horas frente al metaanálisis | Macnamara et al. 2014 · https://pmc.ncbi.nlm.nih.gov/articles/PMC4101876 | Estudio famoso revisado |

**Resultado: no pasa.** Las fuentes son buenas: artículos con revisión por pares y réplicas multilaboratorio, sin el interés propio que tenían las de #8. Falla por esquema:
1. **14 de 20 títulos tienen la misma estructura:** "el estudio famoso X → la réplica o los archivos → no se sostiene". Es más que los 11 de 20 de #8. Cambia el estudio, pero el video es el mismo.
2. **Los otros 6 también comparten estructura:** "experimento clásico → qué mostró". [Inferencia] El recorte quitó la parte variada del nicho (salud mental, que el filtro A excluye) y dejó dos plantillas.

[Inferencia] Sí tiene un ángulo valioso: la crisis de replicación. Igual que #8 con #6, encajaría mejor como **subtema de #1** (divulgación científica), con un límite de frecuencia, que como nicho aparte. Es una decisión tuya.

### #10-es Transporte y aviación explicados · ES — **Pasa** (prueba barata)

Se hace porque #10 pasó. Mismo método que la parte 1.

| Resultado | Fuentes en español encontradas | Material propio en español | Motivo |
|---|---|---|---|
| **Pasa** | 1 de 1 con título EN (AF447: [El Universo](https://www.eluniverso.com/2011/07/29/1/1361/fallas-piloto-accidente-air-france-2009.html), **débil**) | Fuerte: Spanair JK5022 ([Congreso, dictamen de la comisión](https://www.congreso.es/docu/comisiones/LegXIV/CI_Spanair/152_1_Dictamen.pdf); revisión independiente del [COIAE](https://www.copac.es/wp-content/uploads/2017/08/resumen-ejecutivo-revision-informe-JK5022.pdf)); rodadura desplazable de Talgo ([patentes en la OEPM](https://www.oepm.es/export/sites/oepm/comun/documentos_relacionados/Publicaciones/monografias/LaPropIndusInfluExitoEmpre_Volu2/16_Talgo.pdf)); ancho ibérico ([UI1](https://www.ui1.es/node/11022), **débil**); Línea 12 del Metro de CDMX ([presentación final de DNV](https://www.sinembargo.mx/wp-content/uploads/2022/05/DNV-Presentación-final.pdf?x91281)) | Muestra los títulos EN solo con 1 caso, porque el material propio en español es más fuerte. Lo cuento como pasa por la segunda parte del criterio [Inferencia]. **Riesgo:** la Línea 12 y Spanair tienen disputa política o judicial; el guion se limita a los informes técnicos. Se solapa con #9-es (obras y trenes hispanos). |

### Recuento de la tanda 2

- **Pasan:** #2, #4, #7, #9-es y #10-es (pruebas baratas); #10 (completa).
- **Pasan con condición:** #5 (alternar casos que no sean caídas) y #11 recortado (el guion no valora políticas).
- **No pasa:** #12 recortado (14 de 20 con el mismo esquema). Posible subtema de #1 si lo decides.
- **Fuentes débiles en las pruebas completas:** 12 de 80 (#5: 3 · #10: 3 · #11: 3 · #12: 3).
- **Títulos sin fuente:** 0 de 80.
- **Solapes detectados [Inferencia]:** "anatomía de un fallo o incidente" aparece en #6, #9 y #10; #9-es y #10-es comparten material (obras y trenes del mundo hispano). La tabla de pesos debería tratarlos como posible fusión, no como nichos independientes.
- **Búsquedas:** 105 (20 baratas + 80 completas + 5 de #10-es).
- **Decisión posterior (2026-11-02):** idioma provisional español (revisable en N = 15) y #12 recortado descartado. Siguen al paso 4: #2, #4, #7, #9-es y #10-es.

## Paso 4: tabla con pesos (2026-11-02)

Candidatos: #2, #4, #7, #9-es y #10-es, todos en español. Pesos: ingresos ×3, demanda ×2, hueco ×2, costo ×1 (máximo 24). Regla: un 1 en ingresos, demanda o hueco marca el nicho como **dudoso**.

### Método
- **Demanda y hueco:** script del usuario con la YouTube Data API v3. Por tema: `search.list` (`q`, `type=video`, `maxResults=15`, `relevanceLanguage=es`); `videos.list` para vistas, fecha y duración; `channels.list` para suscriptores. Se quitan los videos de 3 min o menos (Shorts) y se quedan los 5 primeros por relevancia. Resultado: 124 filas (la búsqueda de Talgo devolvió 4). El CSV es `tema/medicion/nichos-2026-11-02.csv`. `medir_temas.py` cambió después (otras búsquedas, 50 resultados y más columnas): ya no reproduce ese archivo.
- **Temas:** 5 por nicho, tomados de las pruebas baratas del filtro B. Para llegar a 5 se añadieron: en #4, "1816 año sin verano" y "Atlas catalán" (de la lista de #3); en #7, "AlphaGo" (de la lista de #6); en #9-es, "acueducto de Segovia" (tema nuevo).
- **Ingresos y costo:** con los datos de AIR de la lista amplia, sin búsquedas nuevas, salvo el RPM de historia (ver abajo).

### Cortes (propuestos por Claude y aceptados por el usuario)
| Criterio | 3 | 2 | 1 |
|---|---|---|---|
| Ingresos | Mediana AIR ≥ $8 | $4–8 | < $4 |
| Demanda | ≥ 4 de 5 temas tienen un video publicado desde el 2024-11-01 con ≥ 100k vistas | 2–3 de 5 | 0–1 de 5 |
| Hueco (con fecha) | ≥ 2 de 5 temas tienen un video publicado desde el 2024-11-01 con ≥ 100k vistas en un canal de < 50k suscriptores | 1 de 5 | 0 de 5 |
| Costo | Imágenes casi todas de dominio público o hechas por uno mismo | Mezcla | Hay que comprar o licenciar imágenes |

- La regla de hueco **con fecha** la eligió el usuario (2026-11-02). La versión sin fecha contaba videos de 2007-2020, que no dicen si un canal nuevo puede entrar hoy.
- Simplificación: un 0 de 5 en hueco da 1 sin comprobar si dominan 2-3 canales grandes, como pedía el corte original.
- Criterio de conteo: la búsqueda "estudio METR IA programadores" devolvió videos de otro tema (cursos de IA). No se cuentan, aunque Gurusup (185k vistas, 21k suscriptores) cumple los números.

### Conteo
| Nicho | Demanda | Temas que cuentan | Hueco (con fecha) | Temas que cuentan |
|---|---|---|---|---|
| #2 Divulgación | 2/5 → **2** | Chicxulub, James Webb | 0/5 → **1** | — |
| #4 Historia | 4/5 → **3** | Anticitera, peste negra, Göbekli Tepe, 1816 | 2/5 → **3** | Peste negra (Secretos del Pasado: 883k vistas, 21,7k suscr., 2025-08); Göbekli Tepe (Crónicas en Documental: 111k, 24,3k, 2025-08) |
| #7 Software/IA | 1/5 → **1** | AlphaGo | 1/5 → **2** | AlphaGo (Cómo Funciona El Mundo: 560k, 9,1k, 2026-10) |
| #9-es Ingeniería | 1/5 → **1** | Acueducto de Segovia | 1/5 → **2** | Acueducto (Despiece Total: 265k, 3,0k, 2026-10) |
| #10-es Transporte | 3/5 → **2** | AF447, Spanair, Línea 12 | 0/5 → **1** | — |

[Hecho, en esta muestra] Los videos en inglés o francés (Log4Shell, Atlas catalán, AlphaFold) no cambiaron ningún conteo, porque eran viejos o no llegaban al corte.

### Totales
| Nicho | Ingresos (×3) | Demanda (×2) | Hueco (×2) | Costo (×1) | Total | Dudoso |
|---|---|---|---|---|---|---|
| #4 Historia | 1 a 3 | 3 | 3 | 3 | **18 a 24** | Solo si los ingresos resultan 1 |
| #2 Divulgación | 3 | 2 | 1 | 3 | **18** | Sí (hueco) |
| #9-es Ingeniería | 2 o 3 | 1 | 2 | 2 | **14 a 17** | Sí (demanda) |
| #10-es Transporte | 2 | 2 | 1 | 2 | **14** | Sí (hueco) |
| #7 Software/IA | 1 | 1 | 2 | 2 | **11** | Sí (ingresos y demanda) |

- Ingresos: #2 Education & Science $10,22; #10-es Transport $5,69 (7 canales); #7 Gadgets & Tech $2,33 [Hecho][AIR-nichos]. #9-es puede caer en Education o en Transport [Hipótesis]. #4: ver la sección siguiente.
- Costo [Inferencia]: #2 y #4 tienen muchas imágenes libres (NASA, diagramas propios; grabados, mapas, PARES). Las capturas de software y las fotos de obras o de aviones suelen tener derechos.
- [Inferencia] **Ningún nicho pasa la tabla sin marca.** #4 es el único que puede no ser dudoso, y depende de su RPM.
- **Actualización 2026-11-08:** tras revisar los canales (ver `docs/analisis/hipotesis-historia.md`), el hueco de #4 baja de 3 a **2** y su total pasa de 18-24 a **16-22**. Las tablas de arriba conservan el valor del 2026-11-02.

### RPM de #4 Historia
Se hicieron 5 consultas (3 búsquedas y 2 páginas leídas):
- [Hecho] La tabla de AIR tiene 13 nichos y ninguno es historia. Los más cercanos son Education & Science ($10,22) y Entertainment ($2,43, 40 canales). AIR no dice dónde clasifica un canal de historia. [AIR-nichos]
- [Hecho] Autonolab da $9,90 para History (50 canales), pero sus cifras son "estimates triangulated from public monetization disclosures" y no declara periodo ni país. [autonolab](https://blog.autonolab.com/blog/2026-09-07-youtube-rpm-by-niche-98-faceless-niches-data/) (consultado 2026-11-02) Por la regla de este archivo, solo sirve para ordenar.
- [Hecho] Incluso para ordenar falla: autonolab pone Technology en $21,20 y AIR pone Gadgets & Tech en $2,33, con el orden invertido frente a Education. [Inferencia] No sirve para ordenar historia frente a los demás.
- [Hecho] Satura AI da $0,10-0,25 para Shorts de historia en inglés, como "planning range" sin método ([Satura](https://saturaai.com/history-military-youtube-shorts-rpm)). No aplica: el formato candidato es largo.
- [Hecho] [OutlierKit](https://outlierkit.com/resources/youtube-rpm-benchmarks/) no tiene cifra de historia ni de educación general. No se encontró ninguna cifra de historia en español.
- **Resultado:** no hay evidencia para fijar un número. **El rango sigue en 1 a 3.** No se inventa una cifra.

**Señal de patrocinio: pendiente.** El CSV no incluye el ID ni la descripción de los videos, y la clave de la API no está disponible en la sesión de Claude. Método propuesto:
- Ampliar el script para guardar `id` y `snippet.description` de los 25 videos de #4.
- Buscar en la descripción: "patrocin", "sponsor", "gracias a", "código", "descuento", "cupón" y enlaces con parámetros de afiliado.
- Límites: da falsos positivos (tienda propia, Patreon, membresías) y falsos negativos (patrocinio dicho en voz y no escrito). [Inferencia] Además, el patrocinio mide el interés de los anunciantes directos, no el RPM de AdSense: es una señal indirecta, no una cifra.

### Solape entre #9-es y #10-es
- [Hecho] De unos 40 canales en sus resultados, solo comparten **AdifEsp**. Este es el canal oficial de Adif (empresa pública), no un creador.
- [Inferencia, muestra pequeña] No compiten por los mismos canales. #9-es se parece más a #4: History Latinoamérica, Historias de la Historia y Descubriendo la Edad Media aparecen en sus resultados. Sesgo posible: dos de sus cinco temas (hormigón romano y acueducto) tienen sabor a historia y los eligió Claude.

### Observaciones cualitativas
- [Hipótesis] La demanda en español premia el tono sensacionalista: títulos de "Atraviesa lo desconocido" sobre el James Webb, Anunnaki, Tartaria o "Alienígenas ancestrales" en historia. Parte de la demanda medida es de contenido de misterio, no de divulgación rigurosa. No se sabe cuánta de esa audiencia vería el formato del proyecto.
- [Hecho] History Latinoamérica (8,26M de suscriptores) aparece en #2, #4 y #9-es.

### Límites de los datos
- 5 temas por nicho: una diferencia de 1 tema cambia un puntaje.
- El orden lo da la API, no la web de YouTube. YouTube no garantiza que coincidan.
- `relevanceLanguage=es` solo da preferencia al español; no excluye otros idiomas.
- `subscriberCount` llega redondeado a 3 cifras significativas.
- Los cortes de 100k vistas, 50k suscriptores y fecha los propuso Claude; no salen del dossier. El dossier advierte que no hay evidencia independiente de que el método de outliers funcione.
- Los temas los eligió Claude.
- [Hipótesis] Los canales pequeños que cuentan como hueco podrían ser canales de producción masiva con IA. Ejemplo: Secretos del Pasado, 883k vistas con 21,7k suscriptores. Si lo son, el puntaje de hueco de Historia estaría inflado: mediría el patrón que la política de YouTube no monetiza, no un hueco para un canal con aporte propio. Comprobado el 2026-11-08 con revisión manual: Secretos del Pasado no es comparable y Crónicas en Documental sí (ver `docs/analisis/hipotesis-historia.md`).

### Finalistas para el paso 5
**#4 Historia y #2 Divulgación científica.**
- #4: es el único nicho con 3 en demanda y 3 en hueco con la regla de fecha. Su peor total (18) empata con el de #2, y su mejor total (24) es el máximo. Su duda es el RPM, y la prueba de rentabilidad la tiene que hacer con los dos extremos del rango.
- #2: tiene el ingreso mejor respaldado ($10,22 en una categoría directa) y 18 puntos. Es dudoso por hueco: ningún canal pequeño reciente pasó de 100k vistas en sus 5 temas.
- #10-es queda fuera: 14 puntos, 4 menos que los finalistas, y dudoso por hueco. Con 5 temas por nicho esa diferencia puede ser ruido; si los dos finalistas fallan la prueba de rentabilidad, es el siguiente a revisar junto con #9-es.

## Datos que faltaron

- RPM por nicho para contenido en español: **sin dato** con método.
- RPM medido de historia, psicología, geografía e ingeniería por separado: **sin dato**. Solo hay órdenes cualitativos o categorías amplias.
- Tamaño de muestra de AIR para "Education & Science" y "Gadgets & Tech": no publicado.
- Si las cifras de AIR mezclan Shorts y formato largo: el artículo no lo aclara.

## Nota sobre N (punto de revisión del nicho)

N es el número de videos publicados tras el cual decides si sigues con el nicho. **Decidido el 2026-11-01: N = 15** (registrado en `docs/decisiones.md`). Falta definir qué métricas se miran en ese punto y qué valor obliga a cambiar de nicho (ver `PLAN.md`). Lo que sigue es el razonamiento que llevó a ese valor.

### De qué depende

> costo de la prueba ≈ N × (costo en dinero por video + horas por video × valor de tu hora)

- **Costo en dinero por video:** con imágenes fijas y tu propia voz, probablemente es bajo, porque no hay video generativo ni voz sintética. [Inferencia] Se estima en la prueba de rentabilidad con los costos de `02-panorama.md`.
- **Horas por video:** probablemente es el costo dominante, porque el aporte propio sale de investigar cada video. [Inferencia] El dossier no lo mide. [Hecho][criterios-nicho.md]
- **Cuántos videos hacen falta para tener datos útiles:** con pocos videos, la diferencia entre un tema y otro tapa la señal del nicho. Un video que funciona o falla no dice si el nicho sirve. [Inferencia]

### Cuándo podrás fijarlo con datos (historial)

> Razonamiento anterior a la decisión N = 15 del 2026-11-01. Se conserva como historial; no es un pendiente.

- **Primera estimación:** en la **prueba de rentabilidad** (paso 5 del embudo), cuando haya costo por video estimado para los finalistas.
- **Dato real:** al terminar la **fase 1** de `PLAN.md` (3-5 videos casi a mano con registro de tiempo y costo). Ahí el costo deja de ser estimado. [Inferencia] Ese es el momento más barato para fijar N, porque ya habrás pagado esos videos de todos modos.

### Rango provisional (historial)

> Razonamiento anterior a la decisión N = 15 del 2026-11-01. Se conserva como historial; no es un pendiente.

**N ≈ 10-15 videos de formato largo. [Hipótesis]** Razones:
- Menos de unos 10 videos deja muy pocas observaciones para separar "el nicho no sirve" de "esos temas no funcionaron". [Hipótesis]
- Más de unos 15 sin señal sería gastar donde el problema tal vez no es el tema sino otra cosa (miniatura, título, guion). [Hipótesis]
- Encaja con tu condición de no producir mucho volumen. Si en la fase 1 el tiempo por video resulta muy alto, conviene bajar al extremo inferior.

Este rango no sale del dossier ni de datos medidos; es un punto de partida para discutir.

## Fuentes de este paso (consultadas 2026-11-01)

- [AIR-nichos] AIR Media-Tech, "YouTube RPM by niche 2026" (actualizado 2026-07-01): https://air.io/en/air-data-findings/which-youtube-niche-makes-the-most-money-in-2026-ranked-by-real-rpm-and-cpm
- [F19] AIR Media-Tech, idiomas en YouTube: https://air.io/en/audience-growth/what-are-the-most-popular-languages-on-youtube
- [OutlierKit-bench] OutlierKit, comparación de rangos publicados (Virlo y OutlierKit): https://outlierkit.com/resources/youtube-rpm-benchmarks/
- [kineclip] Kineclip, RPM por nicho faceless (2026-05-15; solo orden, sin cifras): https://kineclip.com/blog/youtube-rpm-by-niche-faceless/
- [Dynamoi] RPM por país: https://dynamoi.com/data/youtube-adsense-rpm/us · https://dynamoi.com/data/youtube-adsense-rpm/es · https://dynamoi.com/data/youtube-adsense-rpm/mx
- Rangos de vidIQ y de B2B ($4–10; $10–40): vistos en resúmenes de búsqueda, sin abrir la página original. Verificarlos antes de usarlos en la tabla.
