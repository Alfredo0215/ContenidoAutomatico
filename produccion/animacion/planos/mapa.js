// TIPO DE PLANO: mapa con cámara que se mueve y capas que aparecen y desaparecen.
//
// Lleva su propia cámara, así que no usa el zoom del motor.
// camara: [{ t, lon, lat, ancho }, ...]   ancho = kilómetros que caben a lo ancho de la pantalla
// centro (opcional): { lon, lat } desde donde se proyecta. Si un mapa continúa a otro, ponle el mismo.
// capas:  lista de { tipo, entrada: [a, b], salida: [a, b], ... }   (entrada y salida son opcionales)
//   region   { lon: [oeste, este], lat: [sur, norte], color, relleno }
//   lugar    { lon, lat, nombre, color, lado: "derecha" | "izquierda" }
//   rotulo   { lon, lat, texto, tamano, cursiva }
//   icono    { lon, lat, icono, color, escala }          iconos de piezas.js
//   lluvia   { lon: [..], lat: [..], color, gotas }
//   presion  { lon, lat, radio (km), color }             símbolo de baja presión: es un esquema

const RADIO_TIERRA = 6371, GRADO = Math.PI / 180;

// Proyección acimutal de Lambert: pasa de una esfera a un plano sin deformar las superficies.
// Va bien para regiones y continentes; no para el mundo entero. Devuelve kilómetros desde el centro.
function proyector(lon0, lat0) {
  const s0 = Math.sin(lat0 * GRADO), c0 = Math.cos(lat0 * GRADO);
  return (lon, lat) => {
    const s = Math.sin(lat * GRADO), c = Math.cos(lat * GRADO), d = (lon - lon0) * GRADO;
    const k = RADIO_TIERRA * Math.sqrt(2 / Math.max(1e-6, 1 + s0 * s + c0 * c * Math.cos(d)));
    return [k * c * Math.sin(d), -k * (c0 * s - s0 * c * Math.cos(d))];
  };
}

// Mapa quieto y tenue, para poner detrás de otro tipo de plano (opción "fondo").
function fondoMapa({ lon, lat, ancho, opacidad = 0.45 }) {
  const proyectar = proyector(lon, lat), z = 1920 / ancho;
  const costas = COSTAS.map(r => r.map(([a, b]) => proyectar(a, b)))
    .filter(r => r.every(([x, y]) => Math.hypot(x, y) < 2 * RADIO_TIERRA * Math.sin(75 * GRADO)))   // ver LEJOS, abajo
    .filter(r => r.some(([x, y]) => Math.abs(x) < ancho && Math.abs(y) < ancho))
    .map(r => "M" + r.map(([x, y]) => `${(960 + x * z).toFixed(1)},${(540 + y * z).toFixed(1)}`).join("L") + "Z").join("");
  return `<path d="${costas}" fill="var(--tierra)" stroke="var(--costa)" stroke-width="2.5" fill-rule="evenodd" opacity="${opacidad}"/>`;
}

function mapa({ camara, centro = camara[0], capas, ...plano }) {
  const proyectar = proyector(centro.lon, centro.lat);
  const tomas = camara.map(c => { const [x, y] = proyectar(c.lon, c.lat); return { t: c.t, x, y, ancho: c.ancho }; });
  const linea = puntos => "M" + puntos.map(p => p.map(n => n.toFixed(1)).join(",")).join("L") + "Z";

  // Las costas se calculan una sola vez, y solo las que la cámara llega a ver.
  const seVe = puntos => tomas.some(c => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of puntos) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return x1 > c.x - c.ancho && x0 < c.x + c.ancho && y1 > c.y - c.ancho && y0 < c.y + c.ancho;
  });
  // Se descartan los contornos cercanos al punto opuesto del planeta: al proyectarlos se dan
  // la vuelta y pintan de tierra todo el mar. LEJOS equivale a 150 grados de distancia.
  const LEJOS = 2 * RADIO_TIERRA * Math.sin(75 * GRADO);
  const costas = COSTAS.map(r => r.map(([lon, lat]) => proyectar(lon, lat)))
    .filter(r => r.every(([x, y]) => Math.hypot(x, y) < LEJOS)).filter(seVe).map(linea).join("");

  // El borde de una región sigue los paralelos, que en esta proyección son curvos: por eso se trocea.
  function bordeRegion({ lon: [o, e], lat: [s, n] }) {
    const pasos = [...Array(41).keys()].map(i => i / 40);
    return linea([...pasos.map(p => proyectar(entre(o, e, p), n)), ...pasos.map(p => proyectar(entre(e, o, p), s))]);
  }

  function posicionCamara(t) {
    let i = 0;
    while (i < tomas.length - 2 && t > tomas[i + 1].t) i++;
    const a = tomas[i], b = tomas[i + 1] ?? a;
    const p = a === b ? 0 : suaveDoble(tramo(t, a.t, b.t));
    // El ancho se interpola por proporción, para que el acercamiento parezca constante.
    return { x: entre(a.x, b.x, p), y: entre(a.y, b.y, p), ancho: a.ancho * (b.ancho / a.ancho) ** p };
  }

  const DIBUJAR = {
    lugar: (c, [x, y], op, avance) => {
      const izquierda = c.lado === "izquierda";
      return `<circle cx="${x}" cy="${y}" r="${20 * avance}" fill="${c.color}" stroke="var(--papel)" stroke-width="6"/>` +
        texto(c.nombre, x + (izquierda ? -40 : 40), y + 26, 84, { ancla: izquierda ? "end" : "start" });
    },
    rotulo: (c, [x, y]) => `<g${c.cursiva ? ' font-style="italic"' : ""}>${texto(c.texto, x, y, c.tamano ?? 84, { ancla: "middle" })}</g>`,
    icono: (c, [x, y], op, avance) => `<g transform="translate(${x} ${y}) scale(${c.escala * entre(0.6, 1, avance)})">${ICONOS[c.icono](c.color)}</g>`,
  };

  animar({ zoom: [1, 1], ...plano, dibujar(t) {
    const cam = posicionCamara(t), z = 1920 / cam.ancho;            // píxeles por kilómetro
    const pantalla = ([x, y]) => [960 + (x - cam.x) * z, 540 + (y - cam.y) * z];
    const enMapa = `transform="translate(${960 - cam.x * z} ${540 - cam.y * z}) scale(${z})"`;
    let svg = `<path d="${costas}" ${enMapa} fill="var(--tierra)" stroke="var(--costa)" stroke-width="2.5" vector-effect="non-scaling-stroke" fill-rule="evenodd"/>`;

    for (const c of capas) {
      const avance = c.entrada ? suave(tramo(t, ...c.entrada)) : 1;
      const op = avance * (c.salida ? 1 - tramo(t, ...c.salida) : 1);
      if (op === 0) continue;
      let dibujo = "";
      if (c.tipo === "region") {
        dibujo = `<path d="${bordeRegion(c)}" ${enMapa} fill="${c.relleno ?? c.color}" fill-opacity=".4" stroke="${c.color}" stroke-width="5" vector-effect="non-scaling-stroke"/>`;
      } else if (c.tipo === "lluvia") {
        for (let i = 0; i < c.gotas; i++) {
          // Reparto regular pero sin aspecto de cuadrícula (proporción áurea). Depende solo de i y de t.
          const [x, y] = pantalla(proyectar(entre(...c.lon, (i * 0.618) % 1), entre(...c.lat, (i + 0.5) / c.gotas)));
          const caida = (t * 0.7 + i * 0.377) % 1;
          dibujo += `<g transform="translate(${x} ${y - 60 + caida * 120}) scale(.8)" opacity="${Math.sin(Math.PI * caida)}">${ICONOS.gota(c.color)}</g>`;
        }
      } else if (c.tipo === "presion") {
        const [x, y] = pantalla(proyectar(c.lon, c.lat));
        dibujo = [0.6, 0.8, 1].map(f => `<ellipse cx="${x}" cy="${y}" rx="${c.radio * f * z * avance}" ry="${c.radio * f * 0.5 * z * avance}" fill="none" stroke="${c.color}" stroke-width="7"/>`).join("");
      } else if (DIBUJAR[c.tipo]) {
        dibujo = `<g class="halo">${DIBUJAR[c.tipo](c, pantalla(proyectar(c.lon, c.lat)), op, avance)}</g>`;
      } else throw new Error("mapa: no existe la capa '" + c.tipo + "'");
      svg += `<g opacity="${op}">${dibujo}</g>`;
    }
    return svg;
  } });
}
