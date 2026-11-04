# PLAN: estado del proyecto

Última actualización: 2026-11-02. Las decisiones tomadas están en `CLAUDE.md` (sección "Decisiones"); este archivo guarda el estado y lo que sigue.

## Estado actual
- **Fase 0 (elegir nicho a mano).** Criterios definidos el 2026-11-01. Embudo en curso: lista amplia, filtro A, filtro B y tabla con pesos hechos. Idioma provisional: español (revisable en N = 15). Siguiente: prueba de rentabilidad para #4 Historia y #2 Divulgación (ver "Siguiente paso").
- No hay código. Elegir nicho no se convierte en software: es una decisión que se toma una vez, y automatizarla cuesta más que tomarla.

## Fases
| Fase | Qué es | Criterio de aceptación |
|---|---|---|
| 0. Nicho a mano | Aplicar los criterios de `docs/analisis/criterios-nicho.md` | 2-3 finalistas con tabla llena y prueba de rentabilidad hecha; nicho, idioma y formato registrados en "Decisiones" de `CLAUDE.md` |
| 1. Producir 3-5 videos casi a mano | Con herramientas existentes; anotar cada paso | Registro de tiempo y costo por paso de cada video |
| 2. Automatizar paso a paso | Empezar por el paso más repetido o más costoso según el registro de la fase 1 | Cada etapa automatizada funciona y se prueba por separado |
| 3. Orquestador | Un agente que encadena las etapas | Solo cuando las etapas funcionan por separado |

Regla: no se automatiza un paso que no se haya hecho a mano varias veces.

## Arquitectura propuesta (no confirmada)
Un solo proyecto con etapas independientes que se pasan archivos:

```
tema/       → tema-NNN.md (ángulo, fuentes, por qué este tema)
guion/      → guion-NNN.md
produccion/ → video-NNN.mp4
publicar/   → revisión humana + subida
metricas/   → resultados que alimentan la elección del siguiente tema
```

Por qué: las etapas comparten datos (no son dos programas), y separarlas por archivos permite probar cada una sola y cambiar la herramienta de producción sin tocar el resto.

## Siguiente paso: embudo para investigar nichos
Del filtro más barato al más caro:
1. **Lista amplia (10-15 candidatos)**: nichos con RPM alto según estimaciones de terceros [F17, F18, F19] [volátil], cruzados con la restricción de formato (explicable con gráficos/diagramas/imágenes + voz, formato largo). Cada candidato es "nicho + idioma" (ES y EN cuentan por separado).
2. **Filtro A** (riesgo de política): revisión rápida.
3. **Filtro B** (prueba de los 20 títulos con fuente): solo para los que pasen A.
4. **Tabla 1-3 con pesos** para los supervivientes.
5. **Prueba de rentabilidad** para 2-3 finalistas.

Reparto: Claude hace búsquedas web (RPM, outliers, Google Trends si puede leerlo). Si Claude no puede leer bien vistas y canales de YouTube, el usuario lo revisa a mano con una guía de qué anotar.

Resultados: `docs/analisis/nichos-candidatos.md`.

### Estado del embudo (2026-11-02)
| Paso | Estado |
|---|---|
| 1. Lista amplia | Hecho: 14 candidatos. |
| 2. Filtro A | Hecho. #13 y #14 descartados (primer canal sin temas sensibles); #11 y #12 siguen en versión recortada. |
| 3. Filtro B | Hecho (2026-11-02). Pasan 12: EN #1, #3, #5*, #6 (+#8 como subtema), #9, #10, #11 recortado*; ES #2, #4, #7, #9-es, #10-es. *Con condición. No pasan: #8 (fusionado en #6) y #12 recortado (descartado). |
| Idioma | Decidido (2026-11-02): español, provisional, revisable en N = 15. Las versiones EN quedan fuera mientras tanto. |
| 4. Tabla con pesos | Hecho (2026-11-02), con hueco con fecha. Totales sobre 24: #4 Historia 18-24 · #2 Divulgación 18 (dudoso por hueco) · #9-es 14-17 (dudoso por demanda) · #10-es 14 (dudoso por hueco) · #7 11 (dudoso por ingresos y demanda). Finalistas: #4 y #2. Detalle en `nichos-candidatos.md`, "Paso 4". |
| 5. Prueba de rentabilidad | Siguiente. |

**Siguiente acción: paso 5, prueba de rentabilidad** (`criterios-nicho.md`: ¿costo por video < ingreso esperado por video?) para:
- #4 Historia · ES
- #2 Divulgación científica · ES

**Tiempo por video:** el usuario no lo sabe aún (2026-11-03). No preguntarlo otra vez. Calcular el pago por hora con 5, 10 y 20 horas por video (supuestos de sensibilidad) y recalcular con las horas reales al terminar el primer video de la fase 1.

Qué calcular:
1. **Costo en dinero por video.** Fuentes: `formato-imagenes-fijas.md` y `02-panorama.md` (costos [volátil]: reverificar). El render con Remotion sigue abierto (ver "Puntos abiertos" de `CLAUDE.md`).
2. **RPM en español**, con dos escenarios de audiencia y el factor idioma de `nichos-candidatos.md` ("Factor idioma"): "como España" (entre 3,5 y 5 veces menos que EE. UU.) y "como México" (entre 16 y 20 veces menos). Cifras base de AIR: #2 → $10,22; #4 → los dos extremos, Entertainment $2,43 y Education & Science $10,22, porque Historia no tiene RPM con método.
3. **Vistas de equilibrio por video:** `costo en dinero ÷ (RPM ÷ 1.000)`, para cada nicho y escenario. Resultado secundario (ver "Supuestos y avisos").
4. **Pago por hora (resultado principal):** `(vistas × RPM ÷ 1.000 − costo en dinero) ÷ horas por video`, para cada combinación de:
   - nicho: #4 con los dos extremos de RPM; #2 con $10,22;
   - audiencia: "como España" y "como México";
   - horas por video: 5, 10 y 20. Son **supuestos de sensibilidad, no estimaciones**.

   No se estiman vistas esperadas: se usan las que logran los canales pequeños (< 50k suscriptores, desde 2024-11-01) en el CSV del paso 4 (ruta en `nichos-candidatos.md`, "Paso 4"). El usuario decide si el pago por hora le compensa.
5. **Lectura:** si un nicho solo sale bien con el extremo alto de RPM o solo con audiencia "como España", se dice así; no cuenta como aprobado sin más.

Supuestos y avisos:
- Duración asumida: **10 minutos** (formato largo provisional). Es un supuesto; el formato no está decidido.
- Con voz propia e imágenes libres, el costo en dinero probablemente es cercano a cero [Inferencia]. Por eso las vistas de equilibrio calculadas solo con dinero no distinguen entre nichos, y el resultado principal es el pago por hora.
- Antes de entrar al YPP (1.000 suscriptores y 8.000 horas en 365 días [volátil]) el ingreso por video es **cero**. La prueba mide la etapa ya monetizada. Hay que relacionar el resultado con las ≈ 120.000 vistas en 12 meses que calcula `criterios-nicho.md` ("Umbrales de monetización y formato").

Archivos a leer: `docs/analisis/criterios-nicho.md` (prueba de rentabilidad y umbrales), `docs/analisis/nichos-candidatos.md` (factor idioma y paso 4), `docs/analisis/formato-imagenes-fijas.md` (costos) y `docs/investigacion/youtube-contenido-ia/02-panorama.md` (costos [volátil]).

Otras notas:
- Pendiente opcional para #4: la señal de patrocinio en las descripciones de sus 25 videos (método en `nichos-candidatos.md`). Es una señal indirecta; no bloquea la prueba.
- Si los dos finalistas fallan, los siguientes a revisar son #10-es y #9-es (no compiten entre sí: solo comparten el canal AdifEsp).

## Preguntas abiertas
- Punto de revisión del nicho: **N = 15 videos publicados** (decidido el 2026-11-01). Sin confirmar por el usuario: si es un único punto de revisión que juzga a la vez costo, proceso y nicho.
- Métricas de N = 15 y valor que obliga a cambiar de nicho: se definen **al cerrar la fase 1**, con datos reales de tiempo y costo. No resolverlo antes.
- Formato: **candidato, no decidido** (imágenes fijas + narración propia, preferencia provisional por formato largo).
- Arquitectura: **propuesta, no confirmada**.
- Presupuesto mensual: sin fijar; se estima tras la prueba de rentabilidad.
- Ver también "Puntos abiertos" en `CLAUDE.md`.

## Qué leer según la tarea
- Investigar o comparar nichos → `docs/analisis/criterios-nicho.md`
- Prueba de rentabilidad → `docs/analisis/criterios-nicho.md`, `docs/analisis/nichos-candidatos.md` (factor idioma y paso 4), `docs/analisis/formato-imagenes-fijas.md`, `docs/investigacion/youtube-contenido-ia/02-panorama.md`
- Decidir formato o fuentes de imagen → `docs/analisis/formato-imagenes-fijas.md`
- Elegir herramienta de producción → `docs/analisis/herramientas-evaluadas.md`
