# Guion visual 001, sección 5: ¿la lluvia fue culpa del volcán?

- **Estado:** escrito por Claude y aprobado por el usuario (2026-12-21). Falta comprobar los tiempos con el audio.
- **Para qué:** paso 1 de la prueba de montaje por código (ver `docs/decisiones.md`, 2026-12-21).
- **Audio:** `prueba-gemini-001/v2/s5.wav`, 99,3 s. En `narracion-001.wav` la sección empieza en 6:31,4.
- **Datos:** solo los de `tema/tema-001.md`. No se añade ninguna cifra real nueva.
- **Tiempos:** medidos con las pausas del audio. Qué frase va en cada tramo está deducido por orden y duración, no transcrito: compruébalo al escuchar.

## Idea que debe quedar
El volcán pesó mucho en el frío y bastante menos en la lluvia. Si alguien ve la sección sin sonido, debería entender eso.

## Escenas

### A. Planteamiento (0:00,0 - 0:07,7) · `a-europa`
- **Idea:** en el mismo lugar, además de frío hubo lluvia.
- **Se ve:** mapa con la región del estudio (40-55° N, 5° O-20° E) y un copo.
- **Cambio en 0:01,8:** aparece una gota junto al copo.
- **Cambio en 0:05,2:** el copo se va y queda solo la gota: ahora toca la lluvia.
- **Texto:** "Europa central".

### B. No fue un récord (0:07,7 - 0:18,4) · `b-puesto`
- **Idea:** 1816 no fue el verano más lluvioso.
- **Se ve:** 235 puntos, uno por verano (1766-2000), del más al menos lluvioso.
- **Cambio en 0:13,3:** se encienden los 19 primeros. **Cambio en 0:15,9:** 1816, en el puesto 20.
- **Cuidado:** los puntos van por puesto, no por fecha. No sabemos qué años son los otros 19, así que no se rotulan.

### C. Cuánto influyó el volcán: IMG 4 (0:18,4 - 0:32,5)
- **Pregunta que responde:** ¿cuánto más probable lo hizo el volcán?
- **Plano 1 (0:18,4) · `c1-animado`:** una gota, "sin volcán"; en 0:25,2 pasa a "1,5 a 3 veces más probable la lluvia".
- **Plano 2 (0:28,7) · `c2-animado`:** las gotas se encogen y a su lado se llenan 100 copos. "Lluvia: 1,5 a 3 veces" · "Frío: 7 a 100 veces".
- **Cuidado:** un dibujo = una vez, a la misma escala en los dos grupos. Lleno = mínimo; tenue = hasta el máximo. Así se ve que es un rango.
- **Es la escena más importante:** el cambio de tamaño es la explicación, no un adorno.

### D. La presión del aire (0:32,5 - 0:39,9) · `d-presion`
- **Idea:** la baja presión trae la lluvia, con o sin volcán.
- **Se ve:** el mismo mapa, con lluvia.
- **Cambio en 0:35,1:** aparecen los óvalos de "Baja presión" encima.
- **Cambio en 0:38,0:** "con o sin volcán".
- **Cuidado:** el audio dice "la mayor parte" y el estudio dice "much of"; la pantalla no repite esa frase. Los óvalos son un símbolo, no datos medidos. No se rotula en pantalla porque confundía (usuario, 2026-12-21): **hay que decirlo en la descripción del video**.

### E. Lo que no se sabe (0:39,9 - 0:49,0) · `e-causa`
- **Idea:** no está claro que el volcán causara la baja presión.
- **Se ve:** volcán y baja presión.
- **Cambio en 0:41,3:** el humo avanza hacia la baja presión y se deshace antes de tocarla (hay indicios, no prueba). **Cambio en 0:45,3:** aparece un "?".

### F. A la península (0:49,0 - 0:52,5) · `f-peninsula`
- **Idea:** vamos más al sur, a dos ciudades.
- **Se ve:** la cámara viaja de Europa a la península; aparecen Lisboa y Barcelona.
- **Texto:** los dos nombres.

### G. Lisboa: el truco del porcentaje (0:52,5 - 1:06,5)
- **Plano 1 (0:52,5) · `g0-lisboa`:** la cámara se acerca a Lisboa y llueve; en 0:57,7 quedan solo dos gotas. Idea: llovió, pero poca agua.
- **Plano 2 (1:00,4) · `g-animado`:** "Por ejemplo", un vaso casi vacío; en 1:02,5 el agua sube un poco y en 1:03,7 aparece "+200 %".
- **Cuidado:** el nivel (de 4 a 12 litros en un vaso de 60) es **inventado**. "Por ejemplo" es obligatorio y "Lisboa" no aparece en ese plano, para que no parezca un dato suyo.

### H. Barcelona: lo contrario, IMG 6b (1:06,5 - 1:21,4)
- **Pregunta que responde:** ¿pasó lo mismo en toda la península?
- **Se ve:** un sol grande con "Barcelona".
- **Cambio en 1:09,7:** "en todo 1817"; en 1:11,5 crece la cifra: "196,3 litros por m²". **Cambio en 1:17,5:** "el valor más bajo registrado".
- **Cuidado:** no se compara con la lluvia media actual; no hay fuente leída para esa cifra.

### I. La sequía ya había empezado (1:21,4 - 1:29,3) · `i-sequia`
- **Idea:** la sequía es anterior al volcán.
- **Se ve:** línea de tiempo a escala; la franja "Sequía" crece de 1812 a 1820.
- **Cambio en 1:26,6:** cae la erupción (1815), con la franja ya empezada.

### J. Respuesta (1:29,3 - 1:39,3)
- **Plano 1 (1:29,3 - 1:35,5) · `j1-peninsula`:** la península con una gota y un "?". Idea: aquí la lluvia queda sin explicar.
- **Plano 2 (1:35,5 - 1:40,5) · `j2-respuesta`:** "¿Culpa del volcán?" · "Frío: casi seguro" · "Lluvia: solo en parte". Dura 1,2 s más que la voz: es la pausa entre secciones.

## Resumen
13 planos en 10 escenas. Empieza y acaba con la cortina de sección. Montados en `imagenes-001/v3/seccion-5.mp4` (100,5 s) con `v3/montaje-s5.json`: 8 planos en `v3/` y 5 sin cambios de `v2/`. La ronda 2 queda en `v2/`.

## Reglas de diseño
Son comunes a todos los videos: `animacion/LEEME.md`.

## Fuentes
Van en la descripción del video, no en cada plano. Escenas A-E: Schurer et al. 2019. Escenas G (salvo el ejemplo), H, I: Trigo et al. 2009.

## Imágenes fijas del paso 2
En `imagenes-001/v2/`: `c1-lluvia`, `c2-lluvia-frio`, `g-lisboa` y `h-barcelona` (HTML editable y PNG). La primera versión queda en `imagenes-001/v1/`.

## Qué revisar tú
- [ ] ¿Cada escena responde a su pregunta? La que no, se quita.
- [ ] ¿La escena C se entiende sin sonido?
- [ ] ¿El ejemplo de los vasos aclara el porcentaje o confunde?
- [ ] ¿Coinciden los tiempos con lo que oyes?
- [ ] ¿Sobra texto en pantalla? El texto no debe repetir la frase que se oye.

## Resultado
Una línea por ronda, también si sale mal. Los minutos son los del usuario.

| Fecha | Paso | Ronda | Minutos | Qué falló | Qué se cambió |
|---|---|---|---|---|---|
| 2026-12-21 | 2. Imágenes fijas (primera entrega) | 0 | por anotar | Parecían una infografía: había que estudiarlas | IMG 4 e IMG 6b, en `imagenes-001/v1/` |
| 2026-12-21 | 2. Imágenes fijas | 1 | por anotar | Nada; estilo aprobado por el usuario | Cuatro planos de una sola idea y estilo de época, en `imagenes-001/v2/` |
| 2026-12-21 | 3. Animación (escena C, plano 2) | 0 | por anotar | Nada; ritmo aprobado por el usuario | `imagenes-001/v2/c2-animado.html` y su `.mp4` con voz, con piezas comunes en `animacion/` |
| 2026-12-21 | 3. Animación (mapas: A, D, F y J1) | 0 | por anotar | Duda sobre "esquema" en D; se mantiene | Tipo de plano nuevo: `animacion/planos/mapa.js` |
| 2026-12-21 | 3. Sección 5 completa (12 planos unidos) | 0 | por anotar | Tramos quietos (44 s de 100), cortes secos, "esquema" confunde, "Por ejemplo" salía demasiado pronto | `seccion-5-ronda1.mp4` |
| 2026-12-21 | 3. Sección 5 completa (13 planos) | 2 | por anotar | por revisar | Transiciones, zoom lento, tiempos ajustados a la voz y plano nuevo de Lisboa. Tramos quietos: 1,4 s. `seccion-5.mp4` |
| 2026-12-21 | 3. Sección 5 completa (13 planos) | 3 | por anotar | La cortina final se confundía con la mitad azul; lo demás, correcto según el usuario | Planos llenos en C1, C2, E, G2, H, I y J2; muestras fijas de E, H e I aprobadas por el usuario. Tras verla, la cortina pasa de azul a tinta oscura, al empezar y al acabar. `imagenes-001/v3/seccion-5.mp4` |
