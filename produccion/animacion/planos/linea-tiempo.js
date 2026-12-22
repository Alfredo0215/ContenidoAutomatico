// TIPO DE PLANO: un periodo sobre una línea de tiempo y un hecho que cae dentro (o fuera) de él. A escala.
// El periodo ocupa todo el alto de la pantalla.
//
// desde, hasta: años en x = 160 y x = 1760; la línea sigue hasta los bordes
// periodo: { inicio, fin, nombre, color }     hecho: { fecha (admite decimales), nombre, icono, color }
// tiempos: { linea, periodo, hecho }
function lineaTiempo({ desde, hasta, periodo, hecho, tiempos, ...plano }) {
  const SUELO = 880, X = año => entre(160, 1760, (año - desde) / (hasta - desde));
  const salto = [1, 5, 10, 25, 50, 100, 500].find(s => (hasta - desde) / s <= 24) ?? 1000;   // años entre marcas
  const margen = (hasta - desde) / 10;                                                       // lo que cabe de x = 160 al borde
  const x0 = X(periodo.inicio), x1 = X(periodo.fin), xh = X(hecho.fecha), año = Math.floor(hecho.fecha);
  // En una franja ancha las fechas van dentro; en una estrecha, a los lados.
  const dentro = x1 - x0 > 700, d = dentro ? 30 : -24;
  // El año del hecho va bajo la línea si no pisa las otras fechas; si no, junto a su nombre.
  const ocupado = dentro ? [x0 + 125, x1 - 125] : [x0 - 120, x1 + 120];
  const abajo = ocupado.every(x => Math.abs(x - xh) > 215);
  const nombre = abajo ? hecho.nombre : `${hecho.nombre}, ${año}`;
  const lado = xh > 1150 ? -1 : 1, hueco = hecho.icono === "volcan" ? 190 : 310;             // el volcán se estrecha arriba
  animar({ ...plano, dibujar(t) {
    const linea = suave(tramo(t, ...tiempos.linea)), crece = suaveDoble(tramo(t, ...tiempos.periodo)), h = suave(tramo(t, ...tiempos.hecho));
    let marcas = "";
    for (let a = Math.ceil((desde - margen) / salto) * salto; a <= hasta + margen; a += salto) marcas += `<path d="M${X(a)},${SUELO} v26"/>`;
    return `<rect x="${x0}" y="-20" width="${(x1 - x0) * crece}" height="1120" fill="${periodo.color}"/>` +
      `<g stroke="var(--tinta)" stroke-width="8" opacity="${linea}"><path d="M-20,${SUELO} H${entre(-20, 1940, linea)}"/>${marcas}</g>` +
      texto(periodo.inicio, x0 + d, 1010, 96, { ancla: dentro ? "start" : "end", opacidad: Math.min(1, crece * 4) }) +
      texto(periodo.fin, x1 - d, 1010, 96, { ancla: dentro ? "end" : "start", opacidad: tramo(crece, 0.85, 1) }) +
      texto(periodo.nombre, x0 > 1100 ? (dentro ? x1 - 40 : x0 - 24) : (dentro ? x0 + 40 : x1 + 24), 170, 150, { ancla: x0 > 1100 ? "end" : "start", opacidad: tramo(crece, 0.4, 0.6) }) +
      // El hecho crece desde el suelo.
      icono(hecho.icono, hecho.color, xh, SUELO - 270 * h, 9 * h, Math.min(1, h * 3)) +
      `<circle cx="${xh}" cy="${SUELO}" r="${20 * h}" fill="${hecho.color}"/>` +
      texto(nombre, xh + lado * hueco, 620, 92, { ancla: lado < 0 ? "end" : "start", opacidad: tramo(h, 0.6, 1) }) +
      (abajo ? texto(año, xh, 1010, 96, { ancla: "middle", opacidad: tramo(h, 0.6, 1) }) : "");
  } });
}
