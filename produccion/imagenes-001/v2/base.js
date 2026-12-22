// Dibujos que se repiten en varios planos. Todos caben en una caja de 60 x 60.
const GOTA = "M0,-32 C13,-12 23,-1 23,11 A23,23 0 1 1 -23,11 C-23,-1 -13,-12 0,-32 Z";

function gota(x, y, escala, clase = "") {
  return `<path d="${GOTA}" transform="translate(${x} ${y}) scale(${escala})" fill="var(--lluvia)" class="${clase}"/>`;
}
// Gota que cuenta como media: mitad izquierda llena, el resto tenue.
function mediaGota(x, y, escala) {
  return gota(x, y, escala, "tenue") +
    `<g transform="translate(${x} ${y}) scale(${escala})"><clipPath id="mitad"><rect x="-30" y="-40" width="30" height="80"/></clipPath>
     <path d="${GOTA}" fill="var(--lluvia)" clip-path="url(#mitad)"/></g>`;
}
function copo(x, y, escala, clase = "") {
  const brazo = "M0,0 V-28 M0,-17 L-8,-25 M0,-17 L8,-25";
  const brazos = [0, 60, 120, 180, 240, 300].map(a => `<path d="${brazo}" transform="rotate(${a})"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${escala})" stroke="var(--frio)" stroke-width="5" stroke-linecap="round" fill="none" class="${clase}">${brazos}</g>`;
}
// Grano de papel muy suave, encima de todo.
const PAPEL = `<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="7"/>
  <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .12  0 0 0 .16 0"/></filter>
  <rect width="1920" height="1080" filter="url(#grano)"/>`;

function plano(contenido) {
  document.body.innerHTML = `<svg width="1920" height="1080" viewBox="0 0 1920 1080">${contenido}${PAPEL}</svg>`;
}
