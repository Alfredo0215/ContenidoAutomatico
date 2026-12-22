// TIPO DE PLANO: ¿A causó B? Una mancha sale de A y se deshace antes de llegar a B: hay indicios, no una prueba.
//
// causa / efecto: { nombre, icono, color }   (si el icono tiene escena en piezas.js, se usa; si no, el icono en grande)
// tiempos: { causa, efecto, rastro, duda }
function causaDudosa({ causa, efecto, tiempos, ...plano }) {
  // Es una sola silueta con degradado, para que no se noten los círculos superpuestos.
  const RASTRO = causa.icono === "volcan"
    ? [[480, 350, 66], [545, 275, 88], [650, 225, 104], [770, 200, 96], [875, 190, 80], [960, 188, 58]]
    : [[760, 220, 60], [840, 200, 70], [930, 190, 62], [1010, 188, 46]];
  const x0 = RASTRO[0][0] - 50, x1 = RASTRO.at(-1)[0] + 50;
  animar({ ...plano, dibujar(t) {
    const s = n => suave(tramo(t, ...tiempos[n])), duda = s("duda");
    const avanza = suaveDoble(tramo(t, ...tiempos.rastro));
    const silueta = RASTRO.map(([x, y, r], i) => {
      const cy = y + 9 * Math.sin(t * 1.3 + i * 1.1), cr = r + 5 * Math.sin(t * 1.7 + i * 2);   // se mueve como humo
      return `M${x - cr},${cy} a${cr},${cr} 0 1 1 ${2 * cr},0 a${cr},${cr} 0 1 1 ${-2 * cr},0 Z`;
    }).join("");
    return escena({ ...efecto, lado: "derecha", entra: s("efecto"), t }) +
      `<linearGradient id="rastro" gradientUnits="userSpaceOnUse" x1="${x0}" y1="0" x2="${entre(x0 + 1, x1, avanza)}" y2="0">
        <stop stop-color="#6f675c" stop-opacity=".9"/><stop offset="1" stop-color="#6f675c" stop-opacity="0"/></linearGradient>
      <path d="${silueta}" fill="url(#rastro)" opacity="${Math.min(1, avanza * 8)}"/>` +
      escena({ ...causa, lado: "izquierda", entra: s("causa"), t }) +
      `<g class="halo">${texto("?", 890, 525 + 115 * entre(0.6, 1, duda), 340 * entre(0.6, 1, duda), { ancla: "middle", opacidad: duda })}</g>`;
  } });
}
