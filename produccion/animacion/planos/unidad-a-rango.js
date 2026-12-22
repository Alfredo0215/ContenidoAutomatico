// TIPO DE PLANO: enseña primero UNA unidad (la referencia) y después el rango que se compara con ella.
// Termina igual que empieza comparar-rangos.js, para poder encadenarlos.
//
// rango: { icono, color, min, max }   max entero, de 2 a 4
// fondo (opcional): SVG quieto detrás, por ejemplo fondoMapa(). Sin iconos: se contarían como unidades.
// tiempos: { llenar, referencia, apartar, minimo, maximo }, cada uno [a, b]
function unidadARango({ rango, unidad, referencia, frase, fondo = "", tiempos, ...plano }) {
  if (rango.max % 1 || rango.max < 2 || rango.max > 4) throw new Error("unidad-a-rango: 'max' tiene que ser 2, 3 o 4.");
  const E = 4.4, y = 430, x0 = 960 - (rango.max - 1) * PASO * E / 2;
  animar({ ...plano, dibujar(t) {
    const s = n => suave(tramo(t, ...tiempos[n]));
    const x = entre(960, x0, suaveDoble(tramo(t, ...tiempos.apartar)));
    const visibles = 1 + (Math.ceil(rango.min) - 1) * s("minimo") + (rango.max - Math.ceil(rango.min)) * s("maximo");
    const llenar = suaveDoble(tramo(t, ...tiempos.llenar)), cambio = s("minimo");
    return fondo + (llenar < 1 ? iconoLlenandose(rango.icono, rango.color, x, y, E, llenar)
      : `<g transform="translate(${x} ${y}) scale(${E})">${rangoDeIconos({ ...rango, columnas: rango.max, visibles })}</g>`) +
      texto(referencia, 960, 800, 100, { ancla: "middle", opacidad: s("referencia") * (1 - tramo(t, ...tiempos.apartar)) }) +
      texto(`${numero(rango.min)} a ${numero(rango.max)} ${unidad}`, 960, 800, 120, { ancla: "middle", opacidad: cambio }) +
      texto(frase, 960, 885, 60, { ancla: "middle", opacidad: cambio });
  } });
}
