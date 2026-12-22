// MOTOR: sirve para cualquier plano de cualquier video. Aquí no van datos ni dibujos.

// Avance de 0 a 1 entre dos instantes. Antes de "inicio" vale 0; después de "fin", 1.
function tramo(t, inicio, fin) {
  return Math.min(1, Math.max(0, (t - inicio) / (fin - inicio)));
}
// Suavizado: empieza rápido y frena al llegar.
function suave(p) { return 1 - (1 - p) ** 3; }
// Suavizado doble: arranca y frena despacio. Para la cámara, que si no da un tirón al salir.
function suaveDoble(p) { return p * p * (3 - 2 * p); }
// Interpolación: el valor que hay entre a y b cuando el avance es p.
function entre(a, b, p) { return a + (b - a) * p; }

// Grano de papel. Va en una capa aparte y fija, para no recalcularlo en cada fotograma.
const GRANO = `<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="7"/>
  <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .12  0 0 0 .16 0"/></filter>
  <rect width="1920" height="1080" filter="url(#grano)"/>`;

// duracion: segundos del plano.
// dibujar(t): devuelve el SVG del instante t. Solo puede depender de t.
// audio (opcional): { archivo, desde } = la voz y el segundo en que empieza este plano.
// zoom (opcional): [al empezar, al acabar]. Un acercamiento muy lento evita que la imagen se quede quieta.
// transicion (opcional): cómo entra y cómo sale el plano.
//   "funde"   aparece o se va sobre el papel (lo normal)
//   "nada"    corte directo, para planos que continúan la misma imagen
//   "cortina" un círculo descubre o tapa la pantalla: solo para empezar o acabar una sección
function animar({ duracion, dibujar, audio, zoom = [1, 1.03], transicion = {} }) {
  const { entrada = "funde", salida = "funde" } = transicion;
  function conTransicion(t) {
    const entra = suaveDoble(tramo(t, 0, entrada === "cortina" ? 0.8 : 0.4));
    const sale = suaveDoble(tramo(t, duracion - (salida === "cortina" ? 0.6 : 0.3), duracion - 1 / 30));
    const opacidad = (entrada === "funde" ? entra : 1) * (salida === "funde" ? 1 - sale : 1);
    const tapado = Math.max(entrada === "cortina" ? 1 - entra : 0, salida === "cortina" ? sale : 0);
    return `<g opacity="${opacidad}" transform="translate(960 540) scale(${entre(...zoom, t / duracion)}) translate(-960 -540)">${dibujar(t)}</g>` +
      (tapado > 0 ? `<circle cx="960" cy="540" r="${1110 * tapado}" fill="var(--cortina)"/>` : "");
  }
  document.body.innerHTML = `<svg id="lienzo" viewBox="0 0 1920 1080"></svg><svg viewBox="0 0 1920 1080">${GRANO}</svg>`;
  const lienzo = document.getElementById("lienzo");
  let t = 0;
  function ponerTiempo(nuevo) {
    t = Math.min(duracion, Math.max(0, nuevo));
    lienzo.innerHTML = conTransicion(t);
  }
  // Para exportar.mjs: pide un instante, lo captura y así fotograma a fotograma.
  window.ponerTiempo = ponerTiempo;
  window.datosPlano = { duracion, audio };

  // Con ?t=1.5 en la dirección se ve ese instante fijo y sin controles.
  const fijo = new URLSearchParams(location.search).get("t");
  if (fijo !== null) { ponerTiempo(Number(fijo)); return; }

  document.body.insertAdjacentHTML("beforeend",
    `<div id="controles"><button>Reproducir</button><input type="range" min="0" max="${duracion}" step="0.01" value="0"><span></span></div>`);
  const [boton, barra, reloj] = document.getElementById("controles").children;
  const voz = audio ? new Audio(audio.archivo) : null;
  let activo = false, anterior = 0;

  function mostrar(nuevo) {
    ponerTiempo(nuevo);
    barra.value = t;
    reloj.textContent = t.toFixed(2) + " s";
  }
  function parar() {
    activo = false;
    if (voz) voz.pause();
    boton.textContent = "Reproducir";
  }
  function paso(ahora) {
    if (!activo) return;
    // Con voz manda el reloj del audio: así la imagen no se desfasa.
    // Si la voz ya terminó y el plano sigue, continúa con el reloj normal.
    mostrar(voz && !voz.ended && !voz.paused ? voz.currentTime - audio.desde : t + (ahora - anterior) / 1000);
    anterior = ahora;
    if (t >= duracion) parar(); else requestAnimationFrame(paso);
  }
  async function reproducir() {
    if (t >= duracion) mostrar(0);
    if (voz && !(audio.desde + t >= voz.duration)) { voz.currentTime = audio.desde + t; await voz.play(); }
    activo = true;
    boton.textContent = "Pausa";
    anterior = performance.now();
    requestAnimationFrame(paso);
  }
  boton.onclick = () => activo ? parar() : reproducir();
  barra.oninput = () => { parar(); mostrar(Number(barra.value)); };
  mostrar(0);
}
