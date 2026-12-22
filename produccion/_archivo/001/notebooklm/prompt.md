# Comparación con NotebookLM

**Prueba cerrada el 2026-12-22:** el usuario prefirió el nuestro (ver `docs/decisiones.md`). La tabla del final no se rellenó.

## Pasos
1. Crea un cuaderno nuevo y sube **solo** `fuente.md`. Con más fuentes la comparación no sería justa.
2. Pon el idioma de salida en español (en los ajustes).
3. Elige resumen en video (Video Overview), formato **Explainer**. El formato Short dura unos 60 s y Cinematic solo está en inglés.
4. En el estilo visual, elige **Custom** si te aparece y pega el texto "Estilo". Si no aparece, usa Heritage o Classic.
5. Pega el "Prompt" en el cuadro de instrucciones.
6. Usa el primer resultado. No lo repitas hasta que salga bien, o anota cuántos intentos hiciste.

## Prompt
```
Crea un video explicativo en español latinoamericano neutro, de unos 100 segundos, para público general que no sabe de clima.

Pregunta única del video: ¿la lluvia del verano de 1816 fue culpa del volcán Tambora?
Respuesta: solo en parte. Del frío, casi seguro.

Sigue este orden:
1. En Europa central, el verano de 1816 fue frío y también muy lluvioso.
2. La lluvia no fue un récord: hubo 19 veranos más húmedos entre 1766 y 2000.
3. El volcán hizo esa lluvia entre 1,5 y 3 veces más probable; el frío, entre 7 y 100 veces.
4. La presión del aire explica buena parte de la lluvia, incluso sin el volcán.
5. No está claro que el volcán causara ese reparto de la presión.
6. En Lisboa llovió mucho en porcentaje, pero poca agua.
7. En Barcelona el verano fue seco, y 1817 marcó el valor más bajo: 196,3 litros por metro cuadrado.
8. Esa sequía había empezado en 1812, antes de la erupción.
9. Cierra respondiendo a la pregunta.

Reglas:
- Usa solo datos de la fuente. No añadas cifras, muertes, hambrunas, Frankenstein ni otros países.
- Di los rangos completos, nunca solo la cifra más alta.
- Una sola idea por imagen, que se entienda al instante. Poco texto: la voz explica y la imagen muestra.
- Prefiere mapas, comparaciones de tamaño y líneas de tiempo a imágenes decorativas.
- Tono sereno, de documental de historia. Sin dramatismo ni misterio.
```

## Estilo
```
Papel antiguo color crema, letra con serifa, colores apagados: azul para el frío, verde azulado para la lluvia, ocre para la sequía. Mapas con costas y sin fronteras. Iconos planos y simples. Mucho espacio vacío. Sin personas ni escenas realistas.
```

## Comparar
Mira los dos seguidos, sin pausar. Mejor aún: enséñaselos a alguien sin decirle cuál es cuál.

| Criterio | El nuestro | NotebookLM |
|---|---|---|
| ¿Se entiende a la primera? | | |
| ¿Algún dato mal o inventado? | | |
| ¿En qué segundo te aburriste? | | |
| ¿Lo publicarías? | | |
| Minutos tuyos | | |

Aviso: que el nuestro sea más fiel al guion no cuenta como victoria, porque se hizo para ese guion. Lo que decide es si se entiende y si lo publicarías.
