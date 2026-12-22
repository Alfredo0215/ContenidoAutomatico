// TIPO DE PLANO: ¿A causó B? La flecha es discontinua y acaba con un "?": hay indicios, no una prueba.
//
// causa / efecto: { nombre, icono, color }     tiempos: { causa, efecto, flecha, duda }
function causaDudosa({ causa, efecto, tiempos, ...plano }) {
  animar({ ...plano, dibujar(t) {
    const s = n => suave(tramo(t, ...tiempos[n]));
    const punta = entre(690, 1230, suaveDoble(tramo(t, ...tiempos.flecha)));
    const duda = s("duda");
    let flecha = "";
    for (let x = 690; x < punta - 20; x += 60) flecha += `<path d="M${x},470 H${Math.min(x + 34, punta)}"/>`;
    if (punta > 700) flecha += `<path d="M${punta - 34},436 L${punta},470 L${punta - 34},504"/>`;
    return icono(causa.icono, causa.color, 430, 470, 5.5 * entre(0.85, 1, s("causa")), s("causa")) + texto(causa.nombre, 430, 780, 84, { ancla: "middle", opacidad: s("causa") }) +
      icono(efecto.icono, efecto.color, 1490, 470, 5.5 * (1 + 0.035 * Math.sin(t * 2.2)), s("efecto")) + texto(efecto.nombre, 1490, 780, 84, { ancla: "middle", opacidad: s("efecto") }) +
      `<g fill="none" stroke="var(--tinta)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="${entre(1, 0.35, duda)}">${flecha}</g>` +
      `<g class="halo">${texto("?", 960, 470 + 105 * entre(0.6, 1, duda), 300 * entre(0.6, 1, duda), { ancla: "middle", opacidad: duda })}</g>`;
  } });
}
