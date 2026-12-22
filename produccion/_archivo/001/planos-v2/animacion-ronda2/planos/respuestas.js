// TIPO DE PLANO: cierre con una respuesta corta por pregunta. De 1 a 3 filas.
//
// titulo: la pregunta que se responde
// filas: [{ icono, color, nombre, respuesta, entrada: [a, b] }, ...]
function respuestas({ titulo, filas, ...plano }) {
  if (filas.length > 3) throw new Error("respuestas: como mucho 3 filas.");
  animar({ ...plano, dibujar(t) {
    return texto(titulo, 960, 190, 84, { ancla: "middle", opacidad: suave(tramo(t, 0, 0.5)) }) + filas.map((f, i) => {
      const e = suave(tramo(t, ...f.entrada)), y = 610 + (i - (filas.length - 1) / 2) * (filas.length === 3 ? 270 : 320);
      return `<g opacity="${e}" transform="translate(${entre(-40, 0, e)} 0)">${icono(f.icono, f.color, 420, y, 3.2)}` +
        `${texto(f.nombre, 580, y - 20, 72)}${texto(f.respuesta, 576, y + 95, 130)}</g>`;
    }).join("");
  } });
}
