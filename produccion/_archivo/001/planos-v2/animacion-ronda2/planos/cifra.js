// TIPO DE PLANO: una sola cifra grande que cuenta hasta su valor, sobre un círculo de color.
//
// titulo, cifra, decimales, unidad     pies: [{ texto, entrada: [a, b] }, ...]  cada pie sustituye al anterior
// rayos: true dibuja un sol que gira despacio     tiempos: { fondo, contar }
function cifraGrande({ titulo, cifra, decimales = 0, unidad, pies, color, rayos = false, tiempos, ...plano }) {
  const escrito = n => n.toLocaleString("es", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
  const tamano = Math.min(250, 1250 / escrito(cifra).length);   // las cifras largas se achican para caber
  animar({ ...plano, dibujar(t) {
    const fondo = suave(tramo(t, ...tiempos.fondo)), contar = suave(tramo(t, ...tiempos.contar));
    const valor = escrito(cifra * contar);
    let sol = "";
    for (let i = 0; rayos && i < 24; i++) sol += `<path d="M0,-408 V${i % 2 ? -430 : -445}" transform="rotate(${i * 15 + t * 5})"/>`;
    let svg = `<g transform="translate(960 ${entre(620, 480, fondo)}) scale(${entre(0.7, 1, fondo)})" stroke="${color}" stroke-width="12" stroke-linecap="round" opacity="${fondo}">${sol}</g><circle cx="960" cy="${entre(620, 480, fondo)}" r="${370 * entre(0.7, 1, fondo) + 14 * t / plano.duracion}" fill="${color}" opacity="${fondo}"/>` +
      texto(titulo, 960, entre(500, 310, suaveDoble(tramo(t, tiempos.contar[0] - 0.8, tiempos.contar[0]))), 84, { ancla: "middle", opacidad: fondo }) +
      texto(valor, 960, 570, tamano, { ancla: "middle", opacidad: Math.min(1, contar * 5) }) +
      texto(unidad, 960, 700, 60, { ancla: "middle", opacidad: Math.min(1, contar * 5) });
    pies.forEach((pie, i) => {
      const sale = pies[i + 1] ? 1 - tramo(t, pies[i + 1].entrada[0] - 0.3, pies[i + 1].entrada[0]) : 1;
      svg += texto(pie.texto, 960, 1000, 76, { ancla: "middle", opacidad: suave(tramo(t, ...pie.entrada)) * sale });
    });
    return svg;
  } });
}
