// TIPO DE PLANO: cierre con una respuesta corta por pregunta. De 1 a 3 columnas de color que llegan a los bordes.
//
// titulo: la pregunta que se responde
// filas: [{ icono, color, nombre, respuesta, entrada: [a, b], oscuro }, ...]   oscuro: true = letra oscura, para colores claros
function respuestas({ titulo, filas, ...plano }) {
  if (filas.length > 3) throw new Error("respuestas: como mucho 3 filas.");
  const ancho = 1920 / filas.length, ARRIBA = 230;
  animar({ ...plano, dibujar(t) {
    return texto(titulo, 960, 155, 110, { ancla: "middle", opacidad: suave(tramo(t, 0, 0.5)) }) + filas.map((f, i) => {
      const e = suave(tramo(t, ...f.entrada)), x = ancho * (i + 0.5);
      const tamano = Math.min(130, ancho * 1.75 / f.respuesta.length);
      const dentro = icono(f.icono, f.oscuro ? "var(--tinta)" : "var(--papel)", x, 480, 5.5) +
        texto(f.nombre, x, 790, 84, { ancla: "middle" }) + texto(f.respuesta, x, 930, tamano, { ancla: "middle" });
      // La columna sube desde abajo. Se solapa 1 px con la siguiente para que no quede una rendija.
      return e === 0 ? "" : `<g transform="translate(0 ${entre(900, 0, e)})"><rect x="${ancho * i - (i ? 0 : 40)}" y="${ARRIBA}" width="${ancho + 41}" height="900" fill="${f.color}"/>${f.oscuro ? dentro : enClaro(dentro)}</g>`;
    }).join("");
  } });
}
