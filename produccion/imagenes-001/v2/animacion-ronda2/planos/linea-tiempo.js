// TIPO DE PLANO: un periodo sobre una línea de tiempo y un hecho que cae dentro (o fuera) de él. A escala.
//
// desde, hasta: años en los extremos de la línea
// periodo: { inicio, fin, nombre, color }     hecho: { fecha (admite decimales), nombre, icono, color }
// tiempos: { linea, periodo, hecho }
function lineaTiempo({ desde, hasta, periodo, hecho, tiempos, ...plano }) {
  const X = año => entre(160, 1760, (año - desde) / (hasta - desde));
  const salto = [1, 5, 10, 25, 50, 100, 500].find(s => (hasta - desde) / s <= 24) ?? 1000;   // años entre marcas
  animar({ ...plano, dibujar(t) {
    const s = n => suave(tramo(t, ...tiempos[n]));
    const crece = suaveDoble(tramo(t, ...tiempos.periodo)), h = s("hecho"), xh = X(hecho.fecha);
    const x0 = X(periodo.inicio), x1 = X(periodo.fin);
    let marcas = "";
    for (let a = Math.ceil(desde / salto) * salto; a <= hasta; a += salto) marcas += `<path d="M${X(a)},690 V712"/>`;
    return `<rect x="${x0}" y="560" width="${(x1 - x0) * crece}" height="130" fill="${periodo.color}"/>` +
      `<g stroke="var(--tinta)" stroke-width="6" stroke-linecap="round" opacity="${s("linea")}"><path d="M160,690 H${entre(160, 1760, s("linea"))}"/>${marcas}</g>` +
      texto(periodo.inicio, x0, 800, 84, { ancla: "middle", opacidad: Math.min(1, crece * 4) }) +
      texto(periodo.fin, x1, 800, 84, { ancla: "middle", opacidad: tramo(crece, 0.8, 1) }) +
      texto(periodo.nombre, x1 - 40, 648, 76, { ancla: "end", opacidad: tramo(crece, 0.95, 1) }) +
      `<path d="M${xh},${entre(420, 690, h)} V420" stroke="${hecho.color}" stroke-width="8" opacity="${h}"/>` +
      icono(hecho.icono, hecho.color, xh, entre(240, 300, h), 3.6, h) +
      texto(hecho.nombre, xh + 150, 340, 84, { opacidad: h });
  } });
}
