# Registro del video 001

Tema: 1816, el año sin verano
Inicio: 2026-12-12

Nota: el paso 1 lo rellena Claude y lo revisa el usuario. Los minutos anotados son los del usuario (pedir, revisar, decidir el ángulo); en "Herramienta" se anota "Claude Code" para que en la fase 2 se distinga un paso hecho a mano de uno asistido.

## Sesiones (anotar al empezar y al terminar)
| Fecha | Paso | Inicio | Fin | Minutos | Nota |
|---|---|---|---|---|---|
| 2026-12-12 | 1 | | | 5 (aprox.) | Ficha `tema/tema-001.md` rellenada por Claude; el usuario revisó y eligió el ángulo A |
| 2026-12-12 | 2 | | | 5 (aprox.) | Claude lee completo Schurer et al. 2019; la frase del ángulo A resulta falsa y el usuario aprueba la reformulación |
| 2026-12-12 | 2 | | | | Claude lee completo Trigo et al. 2009 (el agente web no pudo; se leyó el PDF de Berna) |
| 2026-12-12 | 2 | | | | Claude lee Zerefos et al. 2007 y Barquín Gil 1999; busca estudios sobre México (sin resultado) y los videos existentes (no se pueden ver) |
| 2026-12-12 | 2 | | | 10 (aprox., incluye las filas anteriores sin minutos) | Usuario comprueba el anexo 3 de Barquín y aporta resúmenes de los dos videos más vistos. Paso 2 cerrado |
| 2026-12-17 | 3 | | | 15 (aprox.) | Usuario lee el guion v1. Claude lo compara con la ficha: 5 frases dicen más que la fuente y 5 datos no tienen respaldo en la ficha. El usuario lo acepta sin cambios para el piloto (ver `docs/decisiones.md`, 2026-12-17). Paso 3 cerrado |
| 2026-12-13 a 2026-12-17 | 6 | | | 300 (aprox., total) | Entorno de voz (Kokoro, luego Gemini) + generación y revisión completa del audio (hoy en `produccion/001/voz/`). Copia de seguridad hecha el 2026-12-17. Paso 6 cerrado. Reparto del usuario: al menos 30 de generar y revisar el audio (paso 6) y unos 270 de montar el entorno (coste de una sola vez) |
| 2026-12-21 a 2026-12-22 | 4, 5 y 7 (solo sección 5) | | | 180-240 (aprox., total) | Prueba de montaje por código, 3 rondas: guion visual, planos y montaje de la sección 5. Incluye crear las piezas comunes (coste de una sola vez); reparto sin hacer. Copia de seguridad hecha según el usuario |

## Resumen por paso
| Paso | Minutos | Costo US$ | Herramienta | Qué tardó más | ¿Se repite igual en cada video? |
|---|---|---|---|---|---|
| 1. Tema y ángulo | 5 (aprox.) | 0 (suscripción ya pagada) | Claude Code | Elegir el ángulo | |
| 2. Investigar | 15 (aprox.) | 0 (suscripción ya pagada) | Claude Code + revisión del usuario | Leer y comprobar fuentes (lo hizo Claude) | |
| 3. Guion | 15 (aprox.) | 0 (suscripción ya pagada) | Claude Code (borrador y comparación con la ficha) + lectura del usuario | Leer el guion | |
| 4. Planear imágenes | | | | | |
| 5. Crear imágenes | | | | | |
| 6. Voz | 30 (aprox., "al menos") | 0 (nivel gratuito de Gemini) | Gemini 3.8 Flash TTS (hoy `voz.py`) | Montar el entorno y probar dos motores | Generar y revisar, sí; montar el entorno, no |
| 7. Edición | | | | | |
| 8. Ficha de subida | | | | | |
| 9. Revisión | | | | | |
| 10. Subida | | | | | |
| **Total** | | | | | |

Una suscripción mensual se reparte entre los videos de ese mes.

## Costes de una sola vez (no cuentan en el pago por hora del video)
| Fecha | Qué | Minutos | Costo US$ |
|---|---|---|---|
| 2026-12-13 a 2026-12-17 | Entorno de voz: `.venv`, prueba de Kokoro, `prueba_gemini.py` y cambio a Gemini | 270 (aprox., 300 − 30) | 0 |

## Resultados (paso 11)
| Día | Vistas | CTR | Duración media vista |
|---|---|---|---|
| 7 | | | |
| 28 | | | |
