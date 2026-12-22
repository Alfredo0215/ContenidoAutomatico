# Proyecto: sistema de IA para producir videos y Shorts de YouTube

## Qué es este proyecto
Visión a largo plazo: un sistema que automatiza, o convierte en pasos e instrucciones para Claude Code, la producción de videos y Shorts de YouTube sobre temas que la investigación muestre con potencial.

## Para retomar el trabajo
- Al empezar una sesión, lee `PLAN.md`: estado, siguiente paso, carpetas, uso de los scripts y qué leer según la tarea.
- El detalle está en `docs/`; léelo solo si la tarea lo necesita.

## Cómo trabajar en este proyecto
Las reglas generales de trato, honestidad y edición de código están en el `CLAUDE.md` del usuario. Aquí, además:
- El objetivo es un proceso replicable, no resolver solo el video en curso. Separa lo común de los datos de cada video y prueba cada pieza común con datos de otro tema antes de darla por buena.
- Una cifra o afirmación que sostiene el ángulo de un video se toma del texto completo de la fuente, no de un resumen de buscador ni de una nota de prensa. Mientras no se haya leído, se marca "por confirmar" y el ángulo no se da por cerrado.
- Antes de implementar algo no trivial, di en pocas líneas qué vas a hacer y por qué. No construyas varias piezas a la vez: prueba cada una aislada y valídala antes de la siguiente.

## Reglas de cumplimiento (derivadas del dossier; no las relajes sin decirlo)
YouTube no monetiza contenido masivo, repetitivo o de plantilla, y aplica la política a nivel de canal.
1. No diseñes ni generes un flujo que publique videos con la misma plantilla, estructura o guion con cambios cosméticos. Cada video debe tener un ángulo, investigación o decisión editorial distinguible. Se reutilizan piezas, no la estructura.
2. No generes personas de IA que se presenten como expertos en salud, finanzas, temas legales o política.
3. No reutilices clips, imágenes o audio de terceros sin transformación sustancial ni verificación de derechos.
4. Si el video incluye rostros, voces clonadas, música generada o escenas realistas falsas, se declara como contenido sintético al subirlo (a mano en YouTube Studio; por API, campo `status.containsSyntheticMedia`).
5. Siempre hay una revisión humana antes de publicar. Si el usuario quiere quitarla, adviértele del riesgo para el canal y deja que decida.
6. No propongas inflar vistas, suscriptores ni métricas de forma artificial.
7. Si el usuario pide algo que contradice estas reglas, explícale el riesgo con la evidencia del dossier y pregunta cómo quiere proceder.

## Cómo usar los dossiers de investigación
- `docs/investigacion/INDICE.md` dice qué dossier cubre cada tema. Ábrelo antes de responder sobre políticas de YouTube, monetización, costos, API o crecimiento del canal; no respondas de memoria.
- Respeta sus etiquetas de certeza. Lo marcado [volátil] se reverifica antes de basar una decisión en ello.
- Describen el dominio; las decisiones del proyecto no van ahí. Si algo no está cubierto, dilo.

## Convenciones del repositorio
- Notas de trabajo y decisiones: Markdown en español.
- Credenciales y claves de API, fuera del repositorio (variables de entorno o archivo ignorado por git). No las imprimas ni las repitas.
- Nombres: minúsculas, sin tildes ni espacios, con guiones (`causa-dudosa.js`); en Python, guion bajo (`medir_temas.py`). El nombre dice qué contiene. El número `NNN` identifica el mismo video en todas las carpetas; los planos empiezan por la letra de su escena. No renombres la carpeta raíz.
- Registra cada decisión del usuario, con fecha, en `docs/decisiones.md`. Si cambia algo vigente, actualiza también la lista de abajo.
- En `produccion/NNN/` queda solo lo vigente, sin número de versión. Lo anterior va a `produccion/_archivo/NNN/` como `nombre-vN` (tabla en `PLAN.md`); no se borra sin preguntar. Un script nuevo que genere archivos sigue esa regla.

## Decisiones vigentes
Historial con fechas y razones: `docs/decisiones.md`.
- **Nicho:** #4 Historia. Reservas: #2 Divulgación, #10-es y #9-es.
- **Idioma de los videos:** español, provisional.
- **Formato:** en la fase 1, solo videos largos de 8-12 min, sin Shorts. Las imágenes explican y no decoran; la estructura cambia entre videos; mover la cámara no cuenta como variación. Rostro solo si la idea lo justifica.
- **Producción:** planos animados por código (`produccion/animacion/`) en todos los videos; voz con Gemini 3.8 Flash TTS, voz `Charon`, provisional; CapCut para la música y el ensamblado final. El audio de cada video se genera y se cierra de una vez.
- **Temas excluidos del primer canal:** salud, finanzas, temas legales y política. Se aplica al guion que escribe la IA, sin importar quién lo lea (regla interna, más estricta que la de YouTube).
- **Fase 1:** 3-5 videos que se publican.
- **Copia de seguridad:** a mano en disco externo o USB, tras cerrar la voz (paso 6) y tras exportar (paso 7).
- **Referencia de vistas:** los propios videos publicados, comparados entre sí.
- **Revisión de nicho, idioma y formato:** en N = 15 videos publicados, no antes.
