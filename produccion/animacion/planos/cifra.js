// TIPO DE PLANO: una sola cifra grande que cuenta hasta su valor, sobre un círculo que se sale de la pantalla.
//
// titulo, cifra, decimales, unidad     pies: [{ texto, entrada: [a, b] }, ...]  cada pie sustituye al anterior
// rayos: true dibuja un sol que gira despacio     tiempos: { fondo, contar }
function cifraGrande({ titulo, cifra, decimales = 0, unidad, pies, color, rayos = false, tiempos, ...plano }) {
  const escrito = n => n.toLocaleString("es", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
  const tamano = Math.min(420, 2100 / escrito(cifra).length);   // las cifras largas se achican para caber
  animar({ ...plano, dibujar(t) {
    const fondo = suaveDoble(tramo(t, ...tiempos.fondo)), contar = suave(tramo(t, ...tiempos.contar));
    let sol = "";
    for (let i = 0; rayos && i < 48; i++) sol += `<path d="M0,-815 V${i % 2 ? -860 : -900}" transform="rotate(${i * 7.5 + t * 3})"/>`;
    let svg = `<g transform="translate(960 540) scale(${entre(0.5, 1, fondo)})" opacity="${Math.min(1, fondo * 3)}">
      <g stroke="${color}" stroke-width="18" stroke-linecap="round">${sol}</g><circle r="770" fill="${color}"/></g>` +
      texto(titulo, 960, entre(570, 210, suaveDoble(tramo(t, tiempos.contar[0] - 0.8, tiempos.contar[0]))), 120, { ancla: "middle", opacidad: fondo }) +
      texto(escrito(cifra * contar), 960, 440 + tamano * 0.357, tamano, { ancla: "middle", opacidad: Math.min(1, contar * 5) }) +
      texto(unidad, 960, 800, 90, { ancla: "middle", opacidad: Math.min(1, contar * 5) });
    pies.forEach((pie, i) => {
      const sale = pies[i + 1] ? 1 - tramo(t, pies[i + 1].entrada[0] - 0.3, pies[i + 1].entrada[0]) : 1;
      svg += texto(pie.texto, 960, 950, 78, { ancla: "middle", opacidad: suave(tramo(t, ...pie.entrada)) * sale });
    });
    return svg;
  } });
}
