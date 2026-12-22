// TIPO DE PLANO: en qué puesto queda algo dentro de un grupo ordenado. Un punto = un elemento.
//
// total (hasta 240), puesto, nombre: el elemento destacado
// anteriores: texto para los que van por delante     orden: qué significa el orden
// tiempos: { aparecer, anteriores, destacar }
function puestoEnGrupo({ total, puesto, nombre, anteriores, orden, color, tiempos, ...plano }) {
  const COLUMNAS = 24, X = 132, Y = 270;
  if (total > 240 || puesto > COLUMNAS) throw new Error("puesto: caben 240 puntos, y el destacado tiene que estar entre los 24 primeros.");
  animar({ ...plano, dibujar(t) {
    const aparecer = suaveDoble(tramo(t, ...tiempos.aparecer)) * total;
    const encendidos = tramo(t, ...tiempos.anteriores) * (puesto - 1);
    const destacar = suave(tramo(t, ...tiempos.destacar));
    let svg = "";
    for (let i = 0; i < Math.min(total, aparecer); i++) {
      const x = X + (i % COLUMNAS) * 72, y = Y + Math.floor(i / COLUMNAS) * 72;
      const esEl = i === puesto - 1, encendido = i < encendidos;
      svg += `<circle cx="${x}" cy="${y}" r="${esEl ? entre(20, 34, destacar) : 20}" fill="${esEl && destacar > 0 ? "var(--tinta)" : color}" opacity="${esEl ? entre(0.3, 1, destacar) : encendido ? 1 : 0.3}"/>`;
    }
    return svg +
      // Si el puesto es bajo no cabe a la izquierda del nombre: va a la derecha.
      texto(anteriores, puesto < 14 ? 1808 : X - 20, 185, 76, { ancla: puesto < 14 ? "end" : "start", opacidad: suave(tramo(t, ...tiempos.anteriores)) }) +
      texto(nombre, X + (puesto - 1) * 72, 185, 100, { ancla: "middle", opacidad: destacar }) +
      texto(orden, 960, 1020, 56, { ancla: "middle", opacidad: suave(tramo(t, ...tiempos.aparecer)) });
  } });
}
