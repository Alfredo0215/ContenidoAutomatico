# Decisiones del proyecto (historial)

Historial completo, con fecha y razón. El resumen de lo vigente está en `CLAUDE.md` > "Decisiones vigentes". Cada decisión nueva se añade aquí y, si cambia lo vigente, también allí.

### 2026-11-01 — Fase 0: criterios para elegir nicho
- Prioridad del proyecto: monetizar.
- Sin carga semanal ni fecha de fin. Punto de revisión por datos: ver "Embudo de nichos" (N = 15).
- Presupuesto: sin fijar. El costo por video se estima para cada nicho finalista y se compara con el ingreso esperado por video.
- Selección de nicho sin intereses personales. El aporte propio de cada video sale de investigación verificable (filtro B reformulado).
- Voz: propia. Rostro: solo si la idea lo justifica.
- Criterios: filtros eliminatorios (riesgo de política; material para ángulo propio) + tabla 1-3 con pesos ingresos ×3, demanda ×2, hueco ×2, costo ×1. Un 1 en demanda, hueco o ingresos marca el nicho como dudoso.
- Formato candidato (no decidido): imágenes fijas con narración propia; preferencia provisional por formato largo para la vía de 8.000 horas.

### 2026-11-01 — Fase 0: embudo de nichos
- Filtro A, pregunta 1: se evalúa sobre el guion que escribe la IA, sin importar quién lo lea. Es una regla interna, más estricta que la política de YouTube.
- Primer canal sin salud, finanzas, temas legales ni política. #13 y #14 quedan descartados; #11 y #12 siguen solo en su versión recortada.
- Candidatos en español de temas que ya pasaron el filtro B en inglés: solo se comprueba si hay fuentes en español, sin repetir la prueba de 20 títulos.
- #8 se fusiona como subtema de #6, con dos límites: como máximo 1 de cada 5 videos de #6, y cada uno con un ángulo distinto (para no repetir el esquema por el que #8 falló el filtro B).
- Se añaden versiones en español de #9 y #10. #10-es solo se prueba si #10 pasa en inglés.
- #11 y #12 recortados entran en la tanda 2 del filtro B con la prueba completa de 20 títulos.
- Punto de revisión: N = 15 videos publicados.

### 2026-11-02 — Fase 0: resultado del filtro B e idioma
- #12 recortado queda descartado: 14 de 20 títulos repetían el mismo esquema ("estudio famoso → réplica → no se sostiene").
- Idioma del primer canal: **español**, decisión provisional del usuario. Se revisa en el punto de N = 15 videos publicados. Quedan fuera las versiones en inglés (#1, #3, #5, #6 con #8, #9, #10 y #11 recortado).
- Pasan al paso 4 (tabla con pesos): #2 Divulgación científica, #4 Historia, #7 Software/IA, #9-es Ingeniería y #10-es Transporte, todos en español.
- Nota (sin efecto mientras el idioma sea español): #5 pasó el filtro B con la condición de alternar casos que no sean caídas y no publicar dos fraudes seguidos; #11 recortado, con la condición de que el guion no valore políticas públicas. Si se vuelve al inglés, estas condiciones siguen valiendo (sin confirmar por el usuario).
- Criterios del filtro B aceptados por el usuario:
  - Prueba barata en español: pasa si al menos 3 de 5 títulos de muestra tienen fuente en español y existe material propio en español.
  - "Mismo esquema": se mide por la estructura narrativa del título, no por el tema; el corte está en unos 11 de 20 títulos.

### 2026-11-02 — Fase 0: tabla con pesos y finalistas
- Cortes de la tabla 1-3 aceptados por el usuario (detalle en `docs/analisis/nichos-candidatos.md`, "Paso 4"). Demanda y hueco se miden con 5 temas por nicho y la YouTube Data API.
- Regla de hueco **con fecha**: un tema cuenta solo si tiene un video publicado desde el 2024-11-01, con ≥ 100k vistas, en un canal de < 50k suscriptores.
- RPM de Historia: sin cifra con método; se queda en el rango 1-3.
- Finalistas para la prueba de rentabilidad: **#4 Historia** y **#2 Divulgación científica**, en español. #10-es y #9-es quedan como reserva; #7 queda fuera.

### 2026-11-03 — Fase 0: regla de desempate del paso 5
- Si la prueba de rentabilidad no separa a los finalistas, gana el que tenga mejor pago por hora en el peor escenario: RPM bajo, audiencia "como México" y 20 h por video. Se fijó antes de ver los números.
- Resultado del paso 5: `docs/analisis/prueba-rentabilidad.md`. No hizo falta aplicar el desempate.

### 2026-11-03 — Fase 0: formato
- Formato de la fase 1: **solo videos largos de 8-12 min**, con imágenes fijas que explican y narración con voz propia. Sin Shorts en la fase 1, para no mezclar los datos de tiempo y costo. Los Shorts recortados de los largos se pueden reconsiderar después.
- Condiciones obligatorias (`docs/analisis/formato-imagenes-fijas.md`): las imágenes explican y no decoran; la estructura cambia entre videos; mover la cámara no cuenta como variación.
- Se revisa en el punto de N = 15 videos publicados.

### 2026-11-03 — Fase 0 cerrada: nicho
- Nicho del primer canal: **#4 Historia, en español**, confirmado por el usuario. Ganó la prueba de rentabilidad en todas las combinaciones (`docs/analisis/prueba-rentabilidad.md`); el pago por hora es bajo y la muestra es pequeña.
- #2 Divulgación queda como reserva junto con #10-es y #9-es.
- Se revisa en el punto de N = 15 videos publicados.

### 2026-11-05 — Fase 1: plan aceptado
- Los 3-5 videos de la fase 1 **se publican**.
- La hipótesis sobre la demanda de Historia (misterio o producción masiva con IA) se revisa **antes del primer video**, al menos en los dos canales que sostienen el hueco. El resultado no cambia el nicho ahora; se usa en la revisión de N = 15.
- Editor de la fase 1: **CapCut**. Costo y condiciones [volátil]: reverificar al empezar.
- Carpetas confirmadas: `tema/`, `guion/`, `produccion/`, `publicar/` y `metricas/`.
- Pasos de producción, tabla de registro y lista de revisión: aceptados (ver `PLAN.md`).

### 2026-11-08 — Fase 1: qué pasa si el hueco de Historia baja a 1
- Regla fijada antes de ver el resultado: si la revisión de la hipótesis baja el hueco a 1 y #4 queda dudoso, el nicho se reabre **al cerrar la fase 1**, sin esperar a N = 15.
- Los 3-5 videos de la fase 1 se hacen igual, porque sus datos de tiempo y costo sirven con cualquier nicho.

### 2026-11-08 — Fase 1: categorías para revisar la hipótesis de Historia
- Aprobadas antes de revisar los canales: divulgación con fuentes (la única comparable), misterio o sensacionalista, posible producción masiva e institucional. Definiciones en `docs/analisis/hipotesis-historia.md`.
- Cada video o canal va en una sola categoría; orden de exclusión: institucional, producción masiva, misterio.
- Lo que no tenga señales suficientes se marca "sin determinar" y no cuenta como comparable.

### 2026-11-08 — Fase 1: cortes y resultado de la revisión de Historia
- Cortes aprobados: producción masiva con 3 de 4 señales; misterio y divulgación con 3 de 5 videos; "mucha frecuencia" con 3 o más videos largos por semana durante 4 semanas.
- Resultado: Crónicas en Documental es comparable (2 de 4 señales, divulgación con fuentes); Secretos del Pasado no lo es (3 de 4, posible producción masiva).
- Hueco de #4 = 2 (antes 3). Total de la tabla: de 18-24 a 16-22. Historia se mantiene; el resultado se usa en la revisión de N = 15.

### 2026-11-08 — Fase 1: mediana de Historia sin base
- De los 7 videos que formaban la mediana de #4, solo 1 es de un canal comparable (Crónicas en Documental, 110.760 vistas). La mediana corregida queda como **"sin base"** y 8.056 vistas deja de ser la expectativa. Clasificación en `docs/analisis/hipotesis-historia.md`.
- Verlo Claro quedó excluido por decisión del usuario, sin plantilla; eso no cambia el resultado.
- Referencia nueva: los videos publicados del propio canal, comparados entre sí.
- Historia se mantiene. El hueco sigue en 2 y el nicho no se reabre al cerrar la fase 1.
- En la revisión de N = 15 hay que volver a mirar que Historia sigue sin una vista esperada medida.

### 2026-11-08 — Filosofía no adoptada
- Se analizó filosofía como nicho y el usuario decidió seguir con el plan inicial. No es candidato ni reserva: la prueba propuesta no se hizo.

### 2026-11-08 — Fase 1: copia de seguridad de videos y audio
- Destino: disco externo o USB. Protege si falla el disco del PC; no protege si se pierden ambos a la vez (por ejemplo, por robo o incendio).
- Qué incluye: audio (`*.wav`, `*.mp3`), imágenes creadas, proyecto de CapCut y video final (`*.mp4`).
- Cuándo: a mano, en cada video, tras el paso 6 (grabar la voz) y tras el paso 7 (exportar).
- Sin automatizar: el usuario casi nunca hace copias a mano, así que primero se crea el hábito dentro del proceso de cada video.

### 2026-12-12 — Filosofía medida y no adoptada
- Medida con el método del paso 4 (copia de `Script.py`), en 2 tandas de 10 búsquedas. Temas clásicos: hueco 0 de 10. Estilo "frase de vida | filósofo": 3 de 10 en bruto.
- Revisión a mano de los 3 canales que daban hueco: Filosofía Oculta, sensacionalista; Philosophy Origins Español, plantilla fija y traducción de un canal en inglés; Read Look Aprende, voz sintética y sin fuentes (0 de 5). Ninguno es comparable.
- Hueco de filosofía = 1 (dudoso). Historia se mantiene. Datos: `Info-youtube/filosofia_medida.csv` y `filosofia_medida_2.csv`.

### 2026-12-12 — Documentación reorganizada
- Historial de decisiones → `docs/decisiones.md`; en `CLAUDE.md` queda "Decisiones vigentes". Descartado: moverlo todo (las reglas vigentes dejarían de cargarse en cada sesión).
- Hipótesis de Historia cerrada → `docs/analisis/hipotesis-historia.md` (ahorra lectura en cada sesión).
- Registro de cada video en `metricas/registro-NNN.md`, con tiempo, costo y resultados a 7 y 28 días.

### 2026-12-12 — Video 001: tema y ángulo
- Tema: 1816, el año sin verano. Descartados: Göbekli Tepe (ya lo cubre el único canal comparable), peste negra (choca con la regla de no usar la muerte como gancho) y Anticitera (terreno del contenido de misterio).
- Ángulo: "¿Fue culpa del volcán? Del frío, casi seguro; de la lluvia, solo en parte." La frase A original ("el Tambora explica solo una parte del frío") se descartó al leer Schurer et al. 2019: el "cuarto" se refiere a la circulación, no al volcán. B (España y Portugal) y C (cómo lo sabemos) quedan como material dentro del video.

### 2026-12-12 — Video 001: autoría del borrador
- El borrador del guion lo escribe Claude (opción B) y el usuario lo corrige. Descartado: que lo escriba el usuario. Por eso el registro mide el proceso asistido.
- Motivo: sin registrar (anotado el 2026-12-15 a partir de la cabecera de `guion/guion-001.md`).

### 2026-12-13 — Fase 1: voz
- La narración se hace con **Kokoro** (TTS local, modelo Kokoro-82M) y ya no con voz propia. Cambia la decisión del 2026-11-03. Es provisional y se revisa al cerrar la fase 1 o en N = 15.
- Razones del usuario: aún no domina los temas y quiere terminar videos antes que pulirlos ("make it exist now, make it good later"). Cree que una voz constante con buen audio retiene más [Hipótesis, sin datos; el dossier no lo cubre].
- Coste aceptado: se pierde una diferencia frente a los canales de producción masiva, porque la voz sintética es una de las 4 señales de `hipotesis-historia.md`. La política no lo prohíbe [F1, F6].
- Verificado el 2026-12-13 en el repositorio y la model card: licencia Apache-2.0 del modelo y del código. Voces en español: `ef_dora`, `em_alex` y `em_santa`, sin calificación de calidad publicada. El autor advierte que el soporte de otros idiomas distintos del inglés "may be absent or thin".
- Condiciones:
  1. Prueba previa con un párrafo del guion que tenga nombres y cifras. Si no suena natural, se reabre la decisión.
  2. Antes de publicar, verificar en [F2, F13] si una narración TTS obliga a declarar contenido sintético.
  3. El paso 9 sigue exigiendo que el usuario lea el guion contra la ficha del tema.
  4. El paso 6 pasa a ser "generar y revisar la voz": escuchar todo el audio y corregir pronunciaciones.

### 2026-12-17 — Fase 1: voz (cambio de motor)
- La narración pasa de **Kokoro** a **Gemini 3.8 Flash TTS** (`gemini-3.8-flash-tts`, API de Google), voz `Charon`. Sustituye al motor de la decisión del 2026-12-13; el resto de esa decisión sigue vigente. Provisional; se revisa al cerrar la fase 1 o en N = 15.
- Razón del usuario: tras escuchar guion-001 completo con ambos motores (`produccion/prueba-gemini-001/v2` frente a `produccion/voz-001/v1`), prefiere Gemini. La prueba de 3 párrafos repetidos (`v1`) sonó consistente entre llamadas. El usuario revisó el audio completo (nombres y cifras) y lo da por correcto: condición 4 del 2026-12-13 cumplida para guion-001.
- Alternativa descartada: seguir con Kokoro (local, gratis y reproducible, pero el usuario prefiere cómo suena Gemini).
- Datos verificados el 2026-12-16/17 [volátil]: nivel gratuito de 3 llamadas/min y 10/día (AI Studio); en ese nivel Google usa los textos para mejorar sus productos. Pago: $9 por 1M tokens de audio hasta 2026-12-31 y $18 desde 2027-01-01 (25 tokens/s), unos $0,27 por video de 10-11 min. Máximo ~11 min de audio por llamada.
- Forma de uso: una llamada por sección del guion (7 en guion-001), para caber en el nivel gratuito.
- Costes aceptados: dependencia de un servicio externo; el audio no es reproducible igual en otra ejecución, así que el audio de cada video se genera y se cierra de una vez (decisión del usuario); no hay diccionario de pronunciación, así que los errores se corrigen en el texto del guion.

### 2026-12-17 — Video 001: guion cerrado sin corregir
- El guion v1 se acepta tal cual para el piloto (15 min de lectura del usuario). Vale solo para el video 001.
- Razón del usuario: el piloto mide si el video producido atrae vistas, no si el contenido es perfecto ahora.
- Puntos conocidos que quedan sin corregir (comparación de Claude con `tema/tema-001.md`, 2026-12-17):
  - Dicen más que la fuente: "la mayor parte" de la lluvia por la presión (Schurer: "much of"), en la sección 5 y el cierre; "termómetros y modelos coinciden [...] hasta Lisboa" (los modelos son solo de Europa central); "cerca de 3 grados" en la península (Trigo: 2-3 °C; Cádiz solo agosto); "nadie lo ha analizado" (lo solar: el estudio solo dice que no lo analiza); "un precio que apenas se movió" (cayó un 26 % hasta 1818).
  - Sin respaldo en la ficha: abril de 1815 y Sumbawa; detalles del mecanismo (capa de nubes, meses en extenderse); "se suele decir" lo de Turner; la cifra de la cuarta parte "circula"; el "precio más alto del periodo" en abril de 1816 (anexo mensual sin comprobar).
- Coste aceptado: el video publicado contiene esas frases. Corregirlas ahora obligaría a regenerar el audio, que ya está revisado y cerrado.
- Pendiente: en el paso 9, decidir si esta lectura cumple la condición 3 del 2026-12-13 (leer el guion contra la ficha).

### 2026-12-21 — Prueba aislada: imágenes y montaje por código con Claude
- Qué es: probar si Claude puede dibujar las imágenes con código y montarlas con la voz, usando solo la sección 5 de guion-001 (99 s). **No cambia de fase ni sustituye a CapCut:** el video 001 sigue su plan.
- Supuestos confirmados por el usuario: estilo explicativo y sobrio, con mapas y datos animados (sin personajes ni escenas realistas); automatización parcial, con su revisión de las imágenes y del montaje.
- Pasos: 1) guion visual (`produccion/guion-visual-001-s5.md`); 2) dos imágenes fijas, IMG 4 y 6b; 3) animación y montaje, solo si el usuario aprueba el paso 2; 4) comparación con un video de NotebookLM sobre el mismo tema.
- Los pasos 1 y 2 sirven también para los pasos 4 y 5 del video 001. El 3 adelanta trabajo de la fase 2, contra la regla de no automatizar lo que no se ha hecho a mano varias veces; se acepta solo como prueba aislada.
- Criterio para seguir: se entiende mejor que el de NotebookLM, no tiene errores de datos y el usuario lo publicaría. Máximo tres rondas de corrección; si no llega, se descarta el montaje por código y Claude hace solo imágenes para CapCut.
- Regla de diseño del usuario (2026-12-21): un plano se lee al instante; una idea por plano, no una infografía. Detalle en `produccion/animacion/LEEME.md`.
- Objetivo aclarado por el usuario (2026-12-21): el resultado buscado es un proceso replicable para cualquier video; el 001 es el primer caso de prueba. Lo común (motor, piezas, estilo, reglas) va separado de los datos de cada video. Se reutilizan piezas, no la estructura del video (regla de cumplimiento 1).
- Herramienta del paso 3: exportador propio (`produccion/animacion/exportar.mjs`) con Edge, Node.js 26.15.1 y FFmpeg 9.0.2, instalados el 2026-12-21 con winget. HyperFrames, previsto al principio, no hizo falta: el motor ya dibuja cualquier instante y así no hay dependencias de npm. Se reconsidera si hacen falta transiciones o efectos que cueste mantener a mano.
- Mapas: costas de Natural Earth, sin fronteras (las actuales serían un anacronismo). Licencia verificada el 2026-12-21: dominio público, uso comercial permitido y sin obligación de citar (https://www.naturalearthdata.com/about/terms-of-use/).
- Correcciones del usuario en la ronda 2: sin tramos quietos, con transiciones entre planos y al empezar y acabar cada sección. Se eligió fundido entre planos y cortina circular por sección. Descartado: cortes secos.
- Ronda 3, planos llenos (usuario, 2026-12-21): el dibujo principal llega a los bordes. Sale de comparar con NotebookLM, que llena la pantalla pero con objetos que no explican. Se toma la idea, no su estilo. Descartado: llenar añadiendo elementos. Sustituye a la regla "espacio vacío a propósito".
- "Esquema" se quita del plano de presión porque confundía; se aclara en la descripción del video. Descartado: mantenerlo en pantalla.
- Música: la elige y añade el usuario en CapCut, al final. Falta verificar su licencia.
- Dato verificado el 2026-12-21 [volátil]: el FAQ oficial de Remotion permite a una persona automatizar renders gratis, también con uso comercial (https://www.remotion.dev/docs/license-pricing-compliance/faq).

### 2026-12-22 — Video 001: se adopta la animación por código
- El video 001 se hace con planos animados por código (`produccion/animacion/`). La prueba cumplió sus tres criterios según el usuario: mejor que el video de NotebookLM, sin errores de datos y lo publicaría. Se usaron las 3 rondas.
- Alcance: solo el video 001. Para los siguientes no está decidido. **(Ampliado el mismo día: ver "Animación para todos los videos".)**
- CapCut queda para la música y el ensamblado final. Descartado: montar en CapCut con imágenes fijas.
- Límite de la prueba: el usuario comparó sabiendo cuál era cuál, y el nuestro se hizo para ese guion.
- Cortina de sección en tinta oscura (`--cortina` en `estilo.css`) para todas las secciones. Descartado: azul, porque se confundía con el color del frío y dejaba un salto entre secciones.

### 2026-12-22 — Canal y dossiers de investigación
- El canal se crea antes de subir el primer video. Descartado: esperar a tener el video listo. Motivo: YouTube no exige videos previos y permite resolver antes la verificación. No se hace por "calentar" la cuenta: no se halló respaldo oficial para eso.
- Los dossiers no se fusionan: cada dato vive en uno solo, según su tema, y `docs/investigacion/INDICE.md` indica cuál. Descartado: un dossier único, porque los [Fn] de cada uno apuntan a fuentes distintas y se romperían citas.
- No se crea por ahora una skill para ordenar dossiers. En su lugar, `investigacion-profunda` pide el índice antes de investigar. Motivo: solo hay un caso hecho a mano.

### 2026-12-22 — Animación para todos los videos
- La animación por código se usa en toda la fase 1 y en cualquier video posterior (decisión del usuario). Amplía el alcance decidido ese mismo día para el video 001.
- Límite que sigue vigente: se reutilizan las piezas, no la estructura ni la secuencia de planos (regla de cumplimiento 1).
- Es una excepción a "no se automatiza un paso que no se haya hecho a mano varias veces": solo hay una sección hecha con este método. Las piezas comunes aún no se han probado con otro tema.

### 2026-12-22 — Orden del proyecto
- `produccion/` separa lo común de lo de cada video: `voz.py` y `animacion/` son comunes; `NNN/voz/` y `NNN/sN/` son de cada video; lo descartado va a `_archivo/`. Descartado: una carpeta por video para todo el proyecto, porque `tema/`, `guion/` y `metricas/` solo tienen un archivo por video.
- `produccion/voz.py` sustituye a `prueba_gemini.py` y a `narrar.py` (Kokoro, retirado). Una sección con su `.wav` no se vuelve a generar salvo que se pida (`--rehacer`).
- Versiones: lo vigente tiene siempre el mismo nombre y ruta, y la versión anterior pasa sola a `_archivo/` como `-v1`, `-v2`... Descartado: carpetas `v1/`, `v2/` con lo vigente dentro, porque cada versión obligaba a cambiar las rutas de los planos y el montaje acababa mezclando dos carpetas.
- `CLAUDE.md` deja de cargar el dossier en cada sesión y de repetir reglas que ya están en el `CLAUDE.md` del usuario. Coste aceptado: las tesis del dossier no están siempre a la vista; las reglas de cumplimiento sí.
- Las entradas anteriores conservan las rutas de su fecha. Equivalencias:

  | Antes | Ahora |
  |---|---|
  | `produccion/prueba-gemini-001/v2` | `produccion/001/voz/` |
  | `produccion/prueba-gemini-001/v1` y `produccion/voz-001/` | Borrados |
  | `produccion/guion-visual-001-s5.md` | `produccion/001/s5/guion-visual.md` |
  | `produccion/imagenes-001/v3/` (y 5 planos de `v2/`) | `produccion/001/s5/` |
  | `produccion/imagenes-001/v1`, `v2` | `produccion/_archivo/001/planos-v1/`, `planos-v2/` |
  | `produccion/notebooklm-001/` | `produccion/_archivo/001/notebooklm/` |
  | `Info-youtube/Script.py` | `tema/medicion/medir_temas.py` |
  | `Info-youtube/datos_youtube.csv` | `tema/medicion/nichos-2026-11-02.csv` |
  | `Info-youtube/filosofia_medida.csv` y `_2.csv` | `tema/medicion/filosofia-tanda-1-2026-12-12.csv` y `-tanda-2-` |
  | `docs/analisis/formato-imagenes-fijas.md` | `docs/analisis/imagenes-condiciones-y-derechos.md` |
  | Dossier `Youtube-contenido-ia` | `docs/investigacion/contenido-con-ia/` |
  | Dossier `calentamiento-canal-youtube` | `docs/investigacion/arranque-de-canal/` |
- Borrado con el visto bueno del usuario: narraciones de Kokoro, pruebas de voz de Gemini, `.mp4` de las rondas 1 y 2, y los paquetes de Kokoro del entorno de `produccion/`.
- La carpeta raíz no se renombra: las sesiones y la memoria de Claude Code dependen de su ruta.
