# Contenido generado con IA en YouTube: panorama (a 2026-11-01)

## Estado actual
- YouTube permite IA y ofrece sus propias herramientas generativas; el filtro es la originalidad y la divulgación. [Hecho][F2, F7]
- Hubo una ola de aplicación en enero de 2026 (16 canales, 35M suscriptores, 4.700M vistas) y una aclaración de categorías en julio de 2026. [Hecho][F8, F6, F7]
- El 2026-10-01 Shorts empezó a priorizar contenido original. [Hecho][F10, F11]
- Anunciado el 2026-08-10: umbrales YPP duplicados para nuevos solicitantes desde 2027-02-01. [Hecho][F3, F4][volátil]
- Las etiquetas de IA fotorrealista pasaron a una posición más visible en 2026. [Hecho][F38][volátil]
- OpenAI cerró la app Sora el 2026-04-26 y programó el cierre de su API para el 2026-09-24; por la fecha de corte debe considerarse no disponible. [Hecho][F23][volátil]
- Hay muchos repositorios abiertos de pipelines de video "faceless" con Claude Code, Remotion y ElevenLabs; no se evaluó su calidad ni su cumplimiento de política. [Hecho][F34]

## Opciones comparadas

### Generación de video (precios aproximados por segundo, USD)
| Opción | Precio aprox. | Audio nativo | Observaciones |
|---|---|---|---|
| Veo 3.1 Lite | ~0.05-0.08 | No | Más barata de la familia Veo [F21, F22] [volátil] |
| Veo 3.1 Fast | ~0.10-0.12 | Sí | [F21, F22] [volátil] |
| Veo 3.1 Standard | ~0.40 | Sí | Costo de 30 s ≈ US$12 [F22] [volátil] |
| Kling 3.0 | ~0.084-0.168 | Según modo | API y créditos de consumidor separados [F21] [volátil] |
| Runway Gen-4.5 | ~0.12 (12 créditos/s a US$0.01) | No indicado | Gen-4 Turbo ~0.05 [F21, F22] [volátil] |
| Sora 2 | — | — | Descontinuado [F23] |

### Voz
| Opción | Precio | Notas |
|---|---|---|
| ElevenLabs | Gratis ~10 min/mes; Starter US$5; Creator US$22 | Referencia de calidad en varias reseñas; precios a julio 2026 [F36] [volátil] |

### Edición y clipping
| Opción | Precio aprox. | Uso |
|---|---|---|
| CapCut | Gratis (edición manual) | Subtítulos con IA, sin detección automática de momentos [F27, F28] [volátil] |
| Descript | ~US$24/mes | Edición por transcripción [F27, F28] [volátil] |
| Opus Clip | Starter US$15/mes (créditos por minuto de origen) | Cortes automáticos de videos largos existentes [F27, F28] [volátil] |

### Render programático y agentes
| Opción | Costo / licencia | Observaciones |
|---|---|---|
| Remotion + Claude Code | Licencia gratuita para individuos y empresas hasta 3 personas [F24, F26]; una persona puede automatizar renders gratis, también con uso comercial [F39] [volátil]. Plan de pago "Automators": US$0.01 por render, mínimo US$100/mes [F25] [volátil] | Skills oficiales; el MCP de Remotion quedó deprecado a favor de las Agent Skills [F35] |

### Idea y validación
| Opción | Qué ofrece | Sesgo |
|---|---|---|
| vidIQ | Palabras clave, outliers, tendencias | Vendor [F30] |
| TubeBuddy / ViewStats / 1of10 / TubeLab / OutlierKit | Búsqueda de outliers y nichos | Comparativos escritos por vendors [F29] |
| Google Trends | Estacionalidad, dirección, geografía | No es específico de YouTube [F29] |
| YouTube Analytics API | Métricas propias por video vía OAuth | Primaria [F31] |

## Costos y órdenes de magnitud
- Video generativo: 30 s cuestan entre ~US$1.50 y ~US$12 según modelo. [Inferencia][F21, F22][volátil]
- Voz: planes de US$5-22/mes en un proveedor de referencia. [Hecho][F36][volátil]
- Render automatizado con Remotion: gratis para una persona [Hecho][F39][volátil]; en el plan "Automators", US$0.01 por render con mínimo US$100/mes. [Hecho][F25][volátil]
- Ingreso por 1.000 vistas: Shorts ≈ US$0.02-0.15; largo ≈ US$1.65-24.75 según nicho; CPM en español ≈ US$1.10-5.61 vs inglés ≈ US$13-20 (USD, estimaciones de terceros). [Inferencia][F17, F18, F19][volátil]
- Magnitud del umbral: 8.000 horas son 480.000 minutos; con 5 minutos vistos de media harían falta unas 96.000 reproducciones en un año. Los 5 minutos son un supuesto ilustrativo. [Inferencia][F3]

## Restricciones
- Técnicas: subida vía API con 100 llamadas/día y límite de subidas por canal; autorización OAuth. [Hecho][F5]
- Legales o regulatorias: YouTube exige divulgar contenido sintético realista; personas de IA en temas sensibles no monetizan. [Hecho][F2, F7] (jurisdicción: política de plataforma, global).
- Económicas u operativas: umbrales YPP doblados desde 2027-02-01 para nuevos solicitantes. [Hecho][F3, F4][volátil]
- Requisitos adicionales del programa de ingresos: sin strikes activos, verificación en dos pasos, funciones avanzadas y cuenta de AdSense. La revisión de una solicitud suele tardar alrededor de un mes. [Hecho][F37][volátil]
- Las horas de Shorts vistos en el feed no cuentan para las horas de video largo. [Hecho][F37][volátil]
- Dependencia de proveedor: cierre de Sora ilustra riesgo de depender de una sola API de video. [Hecho][F23]

## Viabilidad y riesgos (perfil proyecto)
Qué tendría que ser cierto para que funcione un sistema que automatiza video con IA:
1. Cada video aporta algo que un espectador distingue (investigación, ángulo, edición); si no, entra en "genérico o repetitivo". [Inferencia][F6, F7]
2. El volumen no se convierte en patrón idéntico entre uploads. [Inferencia][F6, F8]
3. El contenido sintético realista se declara. [Hecho][F2]
4. Hay vía realista a los umbrales: 8.000 horas o 20M de vistas Shorts en 90 días, más 1.000 suscriptores. [Hecho][F3, F4]
5. El ingreso por vista cubre el costo de producción por video (voz, video generativo, render); con Shorts el ingreso por vista es muy bajo. [Inferencia][F17, F21, F22]

Qué lo haría fracasar: presupuestar ingresos con el umbral de 4.000 horas, cuando llegar antes de febrero de 2027 desde cero es muy improbable [Inferencia][F3, F37]; monetización retirada del canal o terminación del canal; reportes de menor alcance sin rostro (hipótesis); cambios de API o política; cierre de proveedores. [Inferencia][F8, F9, F23]

## Tendencias
- Endurecimiento continuo de originalidad en monetización y en recomendaciones de Shorts. [Hipótesis][F7, F10] — lo apoyan los cambios de julio y octubre de 2026; lo debilitaría un periodo sin nuevos anuncios.
- Mayor peso de rostro humano en recomendaciones. [Hipótesis][F9] — lo sostienen creadores citados por Hollywood Reporter; lo debilitaría una declaración oficial o datos en contra.
- Costos de video generativo a la baja; varios modelos nuevos en 2026. [Especulación][F21, F22]

## Para reverificar
- Estado de la restricción a privado y la cuota de videos.insert (sección Restricciones; F5). [volátil]
- Umbrales YPP, fechas y requisitos adicionales (Estado actual y Restricciones; F3, F4, F37). [volátil]
- Precios de modelos de video y voz (Costos). [volátil]
- Licencia de Remotion para renders automatizados (Render programático; F24, F25, F39). [volátil]
- Categorías no monetizables y su redacción oficial (F1, F6, F7). [volátil]
- Documentación de Analytics API para métricas de Shorts (F31). [volátil]
- Reglas de divulgación y su aplicación (F2, F33). [volátil]
