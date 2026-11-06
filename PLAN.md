# PLAN: estado del proyecto

Última actualización: 2026-11-03. Las decisiones tomadas están en `CLAUDE.md` (sección "Decisiones"); este archivo guarda el estado y lo que sigue.

## Estado actual
- **Fase 0 cerrada (2026-11-03).** Nicho: #4 Historia · ES. Formato: largo de 8-12 min, imágenes fijas y voz propia. Idioma provisional: español. Todo se revisa en N = 15.
- **Siguiente: fase 1**, producir 3-5 videos casi a mano y anotar tiempo y costo de cada paso. Sin empezar.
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

## Siguiente paso
**Fase 0 cerrada (2026-11-03).** Resultados:
- Embudo de nichos (lista amplia, filtros A y B, tabla con pesos): `docs/analisis/nichos-candidatos.md`.
- Prueba de rentabilidad, con su método y fórmulas: `docs/analisis/prueba-rentabilidad.md`.
- Decisiones (nicho, idioma, formato, desempate): "Decisiones" de `CLAUDE.md`.

**Siguiente acción: fase 1.** El plan está pendiente de proponer y de que el usuario lo valide.

Notas que siguen vigentes:
- **Tiempo por video:** el usuario no lo sabe aún (2026-11-03). No preguntarlo otra vez. Al terminar el primer video de la fase 1, recalcular el pago por hora con las horas reales (fórmula en `prueba-rentabilidad.md`, "Método").
- **Nichos de reserva:** #2 Divulgación, #10-es y #9-es (detalle en `nichos-candidatos.md`, "Finalistas para el paso 5").
- **Pendiente opcional para #4:** la señal de patrocinio en las descripciones de sus 25 videos (método en `nichos-candidatos.md`). Es indirecta y no bloquea nada.

## Tareas de mantenimiento pendientes (las hace el usuario)
- **Poner el proyecto en Git** (`git init` y un primer commit). Sin historial, una edición que borre una decisión de `CLAUDE.md` o `PLAN.md` no se puede recuperar.
- **Copiar los datos del paso 4 al proyecto**, por ejemplo a `datos/`. Hoy el script y `datos_youtube.csv` están en `C:\Users\flete\Desktop\Script-python\Info-youtube\`, y sin ellos la tabla de finalistas no se puede reproducir. Antes de copiar el script, comprobar que no tenga la clave de la API escrita: debe leerse de una variable de entorno.

## Preguntas abiertas
- Punto de revisión del nicho: **N = 15 videos publicados** (decidido el 2026-11-01). Sin confirmar por el usuario: si es un único punto de revisión que juzga a la vez costo, proceso y nicho.
- Métricas de N = 15 y valor que obliga a cambiar de nicho: se definen **al cerrar la fase 1**, con datos reales de tiempo y costo. No resolverlo antes.
- Formato: **decidido** (2026-11-03): largo de 8-12 min, imágenes fijas y voz propia, sin Shorts en la fase 1 (ver `CLAUDE.md`).
- Arquitectura: **propuesta, no confirmada**.
- Presupuesto mensual: sin fijar; se estima tras la prueba de rentabilidad.
- Ver también "Puntos abiertos" en `CLAUDE.md`.

## Qué leer según la tarea
- Investigar o comparar nichos → `docs/analisis/criterios-nicho.md`
- Prueba de rentabilidad → `docs/analisis/criterios-nicho.md`, `docs/analisis/nichos-candidatos.md` (factor idioma y paso 4), `docs/analisis/formato-imagenes-fijas.md`, `docs/investigacion/Youtube-contenido-ia/02-panorama.md`
- Decidir formato o fuentes de imagen → `docs/analisis/formato-imagenes-fijas.md`
- Elegir herramienta de producción → `docs/analisis/herramientas-evaluadas.md`
