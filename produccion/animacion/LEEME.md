# Animación por código: proceso para cualquier video

Todo lo de esta carpeta es común a todos los videos. Lo propio de cada uno (datos, textos, tiempos) vive en `produccion/NNN/`, con una carpeta por sección (`s1/`, `s2/`...).

## Qué hay
| Archivo | Qué hace | ¿Cambia entre videos? |
|---|---|---|
| `motor.js` | Tiempo, suavizado, reproducir, voz | No |
| `piezas.js` | Iconos, escenas grandes, rangos de iconos, texto | Crece cuando falta una pieza |
| `exportar.mjs` | Convierte un plano en `.mp4` | No |
| `datos/costas.js` | Costas del mundo (Natural Earth, dominio público) | No |
| `unir.mjs` | Junta los planos en un video con la voz continua | No |
| `estilo.css` | Papel, letra y colores del canal | Poco; un video puede redefinir un color |
| `planos/` | Tipos de plano (lista abajo) | Crece cuando falta un tipo |

## Tipos de plano
| Archivo | Para decir... |
|---|---|
| `mapa.js` | dónde pasó |
| `comparar-rangos.js` | esto es mucho mayor que aquello |
| `unidad-a-rango.js` | cuántas veces más que lo normal |
| `puesto.js` | qué lugar ocupa entre muchos |
| `causa-dudosa.js` | quizá A causó B |
| `vaso.js` | un porcentaje grande puede ser poca cantidad |
| `cifra.js` | un solo número importante |
| `linea-tiempo.js` | qué fue antes y qué después |
| `respuestas.js` | respuesta corta a la pregunta del video |

Cada archivo explica sus datos en las primeras líneas.

## Pasos para cada video
1. **Guion visual** (`NNN/sN/guion-visual.md`): qué idea muestra cada plano y en qué segundo de la voz.
2. **Elegir el tipo de plano** según la idea. Si no hay uno que sirva, se crea; no se fuerza la idea para que quepa.
3. **Crear un `.html` por plano** con solo sus datos. Se llama como su escena y lo que muestra: `c2-lluvia-y-frio`. Ejemplo: `001/s5/c2-lluvia-y-frio.html`.
4. **Revisar en el navegador** con la voz. Con `?t=1.5` al final de la dirección se ve ese instante fijo.
5. **Exportar a `.mp4`**, desde `produccion/`: `node animacion/exportar.mjs NNN/sN/plano.html`. El video sale junto al `.html`, con su voz, a 1920×1080 y 30 fotogramas por segundo.
6. **Unir los planos**: `node animacion/unir.mjs NNN/sN/montaje.json`. Ejemplo: `001/s5/montaje.json`. Los planos deben ser seguidos: cada uno empieza donde acaba el anterior.

En `sN/` queda solo lo vigente. `unir.mjs` guarda la versión anterior de la sección en `_archivo/NNN/sN/`; `exportar.mjs` sustituye el `.mp4` del plano.

## Qué revisa el usuario en cada sección
- ¿Cada escena responde a su pregunta? La que no, se quita.
- ¿La escena principal se entiende sin sonido?
- ¿Los ejemplos aclaran o confunden?
- ¿Coinciden los tiempos con lo que se oye?
- ¿Sobra texto? El texto no debe repetir la frase que se oye.

## Reglas de diseño
Corrección del usuario (2026-12-21): un plano de video no es una infografía, se lee al instante.
- Una idea por plano. Si hay dos, son dos planos.
- Un solo punto de atención y como mucho un dato grande (dos si es una comparación).
- Pocas palabras: la voz explica, la pantalla muestra.
- Sin ejes, cuadrículas ni notas cuando el dibujo ya da la escala.
- Plano lleno: el dibujo principal llega a los bordes, con un solo punto de atención. El vacío se usa solo cuando significa algo (3 gotas frente a 100 copos).
- Llenar es agrandar lo que ya explica, no añadir objetos. Prueba: si quitas algo y no se pierde dónde, cuándo o cuánto, era decoración.
- Donde los iconos se cuentan, el fondo no lleva iconos.
- El movimiento explica algo; si no, sobra.
- Simplificar no cambia el dato: los rangos siguen siendo rangos y lo inventado se rotula.
- Nada quieto más de 1,5 s: las animaciones se estiran para acompañar la frase, y el motor añade un zoom muy lento.
- Los símbolos que parezcan un dato (como los óvalos de presión) se aclaran en la descripción del video.

## Transiciones (las pone el motor)
- `funde`: lo normal entre planos.
- `nada`: cuando el plano siguiente continúa la misma imagen.
- `cortina`: solo al empezar y al acabar una sección.

## Música
Se añade a mano en CapCut, sobre el video completo y no por secciones, para que no se corte. Hay que verificar y anotar su licencia (regla de cumplimiento 3 de `CLAUDE.md`).

## Medir los tramos quietos
`ffmpeg -hide_banner -i video.mp4 -vf "scale=960:-1,freezedetect=n=-62dB:d=1.2" -an -f null -`

## Qué NO se replica
La misma secuencia de planos en cada video. Se reutilizan las piezas, no la estructura: repetirla es la plantilla que YouTube no monetiza (regla de cumplimiento 1 de `CLAUDE.md`).

## Cuándo hacer algo común
Cuando un segundo caso real lo pida. Hacerlo antes es adivinar qué hará falta.

## Límites conocidos
- `comparar-rangos`: máximos enteros, hasta 60 iconos el rango menor y 100 el mayor. Para cifras más grandes hace falta otro tipo de plano.
- `puesto`: hasta 240 puntos, y el destacado entre los 24 primeros. `unidad-a-rango`: máximo 4. `respuestas`: máximo 3.
- `mapa`: para regiones y continentes, no para el mundo entero. Sin fronteras ni ríos: las fronteras cambian con la época y habría que buscarlas para cada tema.
- Exportar tarda unas 4 veces la duración del plano (medido el 2026-12-21: 16,5 s para 3,8 s).
- Hacen falta Edge, Node.js y FFmpeg. La ruta de Edge está escrita en `exportar.mjs`.
- Git ignora los `.mp4`: se pueden volver a exportar desde el `.html` si se conserva el audio.
- Georgia es una letra de Windows: en otro sistema se vería otra.
