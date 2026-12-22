# Prueba de rentabilidad (Fase 0, paso 5)

Fecha: 2026-11-03. Finalistas: #4 Historia · ES y #2 Divulgación científica · ES. Todas las cifras de RPM son [volátil] y de terceros (ver `nichos-candidatos.md`, "Cómo leer las cifras").

> **Nota del 2026-11-08:** la mediana de #4 (8.056 vistas) ya no se sostiene tras la revisión de canales: de sus 7 videos, solo 1 es de un canal comparable (ver `docs/analisis/hipotesis-historia.md`). Por eso pierden apoyo la victoria de #4 sobre #2 y el cálculo de "unos 15 videos" para llegar a 120.000 vistas. A #2 no se le aplicó esta corrección, así que esto no indica que #2 sea mejor. Las tablas de abajo se conservan como registro de su fecha.

## Regla de desempate (fijada antes de calcular)
Decisión del usuario (2026-11-03): si la prueba no separa a los nichos, gana el que tenga mejor pago por hora en el **peor escenario**: RPM bajo, audiencia "como México" y 20 h por video.
"Separa" significa que un nicho gana en todas las combinaciones. Si el orden cambia según el escenario, se aplica el desempate.

## Método
- **Vistas de equilibrio por video:** `costo en dinero ÷ (RPM ÷ 1.000)`. Resultado secundario: con un costo cercano a $0 no distingue entre nichos.
- **Pago por hora (resultado principal):** `(vistas × RPM ÷ 1.000 − costo en dinero) ÷ horas por video`. Las horas (5, 10 y 20) son supuestos de sensibilidad, no estimaciones. Se recalcula con las horas reales al terminar el primer video de la fase 1.
- **Regla de lectura:** si un nicho solo sale bien con el extremo alto de RPM o solo con audiencia "como España", se dice así; no cuenta como aprobado sin más.

## Datos de entrada
- **Vistas:** del CSV del paso 4 (`tema/medicion/nichos-2026-11-02.csv`), solo videos de canales con < 50k suscriptores publicados desde el 2024-11-01. Aquí no se aplica el corte de 100k vistas.

  | Nicho | Videos que cumplen | Mediana de vistas | Máximo |
  |---|---|---|---|
  | #2 | 4 de 25 | 746 | 11.614 (Umbral Cuántico) |
  | #4 | 7 de 25 | 8.056 | 882.917 (Secretos del Pasado) |

- **RPM base (AIR) [volátil]:** #2 → $10,22. #4 → extremos $2,43 (Entertainment) y $10,22 (Education & Science).
- **Factor idioma:** "como España", RPM entre 3,5 y 5 veces menor; "como México", entre 16 y 20 veces menor.
- **Costo en dinero:** $0 por video en la fase 1 (voz propia, imágenes libres o hechas por uno mismo, edición a mano) [Inferencia]. Remotion "Automators" (mínimo US$100/mes [F25] [volátil]) solo cuenta cuando se automatice el render. Con costo $0, las vistas de equilibrio son 0 en todos los casos y no aportan nada.

## Resultado: pago por hora (US$/h) con la mediana de vistas
Cada celda es un rango por el factor idioma. Antes del YPP, el ingreso es $0.

| Nicho / RPM | Audiencia | Ingreso por video | 5 h | 10 h | 20 h |
|---|---|---|---|---|---|
| #2 ($10,22) | España | 1,52-2,18 | 0,30-0,44 | 0,15-0,22 | 0,08-0,11 |
| #2 ($10,22) | México | 0,38-0,48 | 0,08-0,10 | 0,04-0,05 | 0,02 |
| #4 alto ($10,22) | España | 16,47-23,52 | 3,29-4,70 | 1,65-2,35 | 0,82-1,18 |
| #4 alto ($10,22) | México | 4,12-5,15 | 0,82-1,03 | 0,41-0,51 | 0,21-0,26 |
| #4 bajo ($2,43) | España | 3,92-5,59 | 0,78-1,12 | 0,39-0,56 | 0,20-0,28 |
| #4 bajo ($2,43) | México | 0,98-1,22 | 0,20-0,24 | 0,10-0,12 | 0,05-0,06 |

Con el máximo en lugar de la mediana, #4 llega a cientos de dólares por video, pero ese máximo es un solo video. #2 llega a $6-34 por video.

## Lectura
1. **La prueba separa a los nichos: #4 gana en todas las combinaciones** [Hecho, con estos datos]. Su mediana de vistas es unas 11 veces la de #2, y eso supera la desventaja máxima de RPM (≈ 4,2 veces). No hace falta el desempate. Si se aplicara, el resultado sería el mismo: $0,05/h para #4 frente a $0,02/h para #2.
2. **Los dos nichos pagan muy poco con vistas típicas.** El mejor caso con la mediana es #4 con RPM alto, audiencia "como España" y 5 h por video: $3-5 por hora. Según la regla de lectura (ver "Método"), #4 solo pasa de ~$1/h con el RPM alto y audiencia "como España", o con 5 h y RPM bajo. No cuenta como aprobado sin más; el usuario decide si le compensa.
3. **La comparación más útil es con el umbral del YPP** [Inferencia]. Para llegar a ≈ 120.000 vistas en 12 meses hacen falta unos **15 videos de #4** con su mediana, frente a **≈ 161 videos de #2**. Con #2, el canal casi no tiene vía realista hacia la monetización si rinde como sus canales pequeños.

## Límites (pueden cambiar el resultado)
- **Muestras muy pequeñas:** 4 videos para #2 (dos con menos de 40 vistas) y 7 para #4. Un video más o menos mueve mucho la mediana.
- **Las vistas son de toda la vida del video**, no de 12 meses. Los videos tienen entre 0 y 24 meses, así que la comparación con la ventana del YPP es aproximada.
- **Sesgo de la búsqueda:** la API ordena por relevancia, que tiende a mostrar videos con éxito. Es probable que las medianas estén sobreestimadas [Inferencia].
- **Canales que no son comparables:** el Museo Arqueológico Nacional (#4) y el Planetario de Madrid (#2) son instituciones, no creadores. Algunos canales de #4 parecen de misterio o de IA en masa ("El Archivo Tartario", "ChronoVerse AI", y la hipótesis sobre Secretos del Pasado del paso 4). Si su audiencia es de contenido de misterio, la mediana de #4 no representa al formato del proyecto [Hipótesis, no comprobado].
- **Mezcla de audiencia desconocida:** "España" y "México" son escenarios, no una predicción.
- Duración asumida: 10 min (el formato de 8-12 min se decidió ese mismo día).
- **Supuestos que cambiaron después:** la voz es Gemini TTS y los planos se animan por código, no son voz propia ni imágenes fijas. El costo en dinero sigue en $0 mientras se use el nivel gratuito [volátil].
