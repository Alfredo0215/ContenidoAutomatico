// PIEZAS: dibujos reutilizables. Cada icono cabe en una caja de 60 x 60 centrada en (0, 0).
const ICONOS = {
  gota: color => `<path d="M0,-32 C13,-12 23,-1 23,11 A23,23 0 1 1 -23,11 C-23,-1 -13,-12 0,-32 Z" fill="${color}"/>`,
  copo: color => `<g stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none">` +
    [0, 60, 120, 180, 240, 300].map(a => `<path d="M0,0 V-28 M0,-17 L-8,-25 M0,-17 L8,-25" transform="rotate(${a})"/>`).join("") + `</g>`,
  volcan: color => `<path d="M-32,30 L-9,-8 Q0,-2 9,-8 L32,30 Z" fill="${color}"/><g fill="${color}" opacity=".55"><circle cx="0" cy="-17" r="6"/><circle cx="8" cy="-25" r="6"/><circle cx="-6" cy="-28" r="7"/></g>`,
  presion: color => `<g fill="none" stroke="${color}" stroke-width="3.5"><ellipse rx="30" ry="20"/><ellipse rx="19" ry="12"/><ellipse rx="8" ry="5"/></g>`,
  punto: color => `<circle r="26" fill="${color}"/>`,
};

// Un rango dibujado con iconos: un icono = una unidad.
// Lleno hasta "min" y tenue hasta "max". "visibles" dice cuántos se ven ya (admite decimales).
// (0, 0) es el primer icono, abajo a la izquierda; se llena hacia arriba.
const PASO = 74;
function rangoDeIconos({ icono, color, min, max, columnas, visibles }) {
  const dibujo = ICONOS[icono](color);
  let svg = "";
  for (let i = 0; i < Math.min(max, visibles); i++) {
    const x = (i % columnas) * PASO, y = -Math.floor(i / columnas) * PASO;
    const lleno = Math.min(1, Math.max(0, min - i));        // parte llena de este icono
    const entrada = Math.min(1, visibles - i);              // crece al aparecer
    svg += `<g transform="translate(${x} ${y}) scale(${entrada})">`;
    if (lleno < 1) svg += `<g opacity=".38">${dibujo}</g>`;
    if (lleno === 1) svg += dibujo;
    else if (lleno > 0) svg += `<clipPath id="corte-${icono}-${i}"><rect x="-32" y="-40" width="${64 * lleno}" height="80"/></clipPath><g clip-path="url(#corte-${icono}-${i})">${dibujo}</g>`;
    svg += `</g>`;
  }
  return svg;
}

// Un icono suelto, centrado en (x, y).
function icono(nombre, color, x, y, escala, opacidad = 1) {
  return `<g transform="translate(${x} ${y}) scale(${escala})" opacity="${opacidad}">${ICONOS[nombre](color)}</g>`;
}
// Un icono que se llena de abajo arriba: p = 0 vacío (tenue), p = 1 lleno.
function iconoLlenandose(nombre, color, x, y, escala, p) {
  const id = "nivel-" + nombre;
  return `<g transform="translate(${x} ${y}) scale(${escala})"><g opacity=".38">${ICONOS[nombre](color)}</g>
    <clipPath id="${id}"><rect x="-40" y="${36 - 72 * p}" width="80" height="80"/></clipPath><g clip-path="url(#${id})">${ICONOS[nombre](color)}</g></g>`;
}

function texto(contenido, x, y, tamano, { opacidad = 1, ancla = "start" } = {}) {
  return `<text x="${x}" y="${y}" font-size="${tamano}" text-anchor="${ancla}" opacity="${opacidad}">${contenido}</text>`;
}
// Número con coma decimal, como en español.
function numero(n) { return n.toLocaleString("es"); }
// Texto claro, para ponerlo encima de un color oscuro.
function enClaro(svg) { return `<g style="--tinta: var(--papel)">${svg}</g>`; }

// ESCENAS: dibujos grandes que llegan al borde de la pantalla, para planos llenos.
// lado: "izquierda" o "derecha". entra: avance de la entrada, de 0 a 1. Llevan su propio nombre.
const ESCENAS = {
  volcan: ({ nombre, color, lado, entra }) => {
    const x = lado === "izquierda" ? 470 : 1450;
    return `<g transform="translate(${x - 470} ${entre(700, 0, entra)})">
      <path d="M-300,1130 C80,960 290,680 380,400 Q470,440 560,400 C650,680 860,960 1240,1130 Z" fill="${color}"/>
      ${enClaro(texto(nombre, 470, 900, 110, { ancla: "middle" }))}</g>`;
  },
  presion: ({ nombre, color, lado, entra, t }) => {
    const x = lado === "izquierda" ? 290 : 1630, late = 1 + 0.02 * Math.sin(t * 2.2);
    return `<g opacity="${entra}"><g fill="none" stroke="${color}" stroke-width="12">` + [280, 387, 494, 600].map(r =>
      `<ellipse cx="${x}" cy="500" rx="${r * late * entre(0.5, 1, entra)}" ry="${r * 0.72 * late * entre(0.5, 1, entra)}"/>`).join("") +
      `</g><g class="halo">${texto(nombre, x, 527, 76, { ancla: "middle" })}</g></g>`;
  },
};
// Si un icono no tiene escena propia, se usa el icono muy grande.
function escena(datos) {
  if (ESCENAS[datos.icono]) return ESCENAS[datos.icono](datos);
  const x = datos.lado === "izquierda" ? 400 : 1520;
  return icono(datos.icono, datos.color, x, 450, 11 * entre(0.8, 1, datos.entra), datos.entra) +
    texto(datos.nombre, x, 990, 110, { ancla: "middle", opacidad: datos.entra });
}
