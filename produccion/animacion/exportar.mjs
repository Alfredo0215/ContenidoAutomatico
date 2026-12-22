// EXPORTAR: convierte un plano .html en .mp4 con su voz. Sirve para cualquier plano hecho con motor.js.
// Uso:  node exportar.mjs <plano.html> [salida.mp4]
// Salida: junto al .html, con su mismo nombre. Sustituye a la anterior: un plano se puede volver a exportar desde su .html.
// Necesita Edge y FFmpeg. No usa librerías de npm.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const FPS = 30;
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const espera = ms => new Promise(listo => setTimeout(listo, ms));

if (!process.argv[2]) { console.error("Uso: node exportar.mjs <plano.html> [salida.mp4]"); process.exit(1); }
const plano = resolve(process.argv[2]);
const salida = resolve(process.argv[3] ?? plano.replace(/\.html$/, ".mp4"));
if (!existsSync(plano)) { console.error("No existe: " + plano); process.exit(1); }
if (!salida.endsWith(".mp4")) { console.error("La salida tiene que terminar en .mp4"); process.exit(1); }
const parcial = salida.replace(/\.mp4$/, ".parcial.mp4");   // se renombra al acabar: si algo falla, el .mp4 que había sigue intacto

// 1. Abrir Edge sin ventana, con un perfil temporal (no toca el tuyo).
const perfil = mkdtempSync(join(tmpdir(), "exportar-"));
const edge = spawn(EDGE, ["--headless", "--remote-debugging-port=0", `--user-data-dir=${perfil}`, "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
let conexion;
try {
  const aviso = join(perfil, "DevToolsActivePort");   // Edge escribe aquí en qué puerto escucha
  for (let i = 0; i < 100 && !existsSync(aviso); i++) await espera(100);
  await espera(200);
  const puerto = readFileSync(aviso, "utf8").split("\n")[0].trim();
  const paginas = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
  conexion = new WebSocket(paginas.find(p => p.type === "page").webSocketDebuggerUrl);
  await once(conexion, "open");

  // 2. Función para mandar órdenes a la página y esperar la respuesta.
  let ultimo = 0;
  const pendientes = new Map();
  conexion.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (!pendientes.has(m.id)) return;
    const { bien, mal } = pendientes.get(m.id);
    pendientes.delete(m.id);
    m.error ? mal(new Error(m.error.message)) : bien(m.result);
  };
  const orden = (method, params = {}) => new Promise((bien, mal) => {
    pendientes.set(++ultimo, { bien, mal });
    conexion.send(JSON.stringify({ id: ultimo, method, params }));
  });
  const evaluar = async codigo => {
    const r = await orden("Runtime.evaluate", { expression: codigo, returnByValue: true });
    if (r.exceptionDetails) throw new Error("Error en el plano: " + r.exceptionDetails.exception?.description);
    return r.result.value;
  };

  // 3. Cargar el plano a 1920 x 1080 y leer cuánto dura y qué voz lleva.
  await orden("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await orden("Page.navigate", { url: pathToFileURL(plano).href + "?t=0" });
  let datos;
  for (let i = 0; i < 100 && !datos; i++) { await espera(100); datos = await evaluar("window.datosPlano"); }
  if (!datos) throw new Error("El plano no cargó: ¿usa animar() de motor.js? Ábrelo en el navegador y mira la consola (F12).");
  const { duracion, audio } = datos;

  // 4. FFmpeg recibe las capturas por la entrada estándar y les une la voz.
  const voz = audio ? ["-ss", String(audio.desde), "-t", String(duracion), "-i", resolve(dirname(plano), audio.archivo)] : [];
  const ffmpeg = spawn("ffmpeg", ["-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", ...voz,
    "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", parcial],
    { stdio: ["pipe", "inherit", "inherit"] });
  const fin = once(ffmpeg, "close");   // si FFmpeg no está instalado, esto lanza el error
  fin.catch(() => {});
  ffmpeg.stdin.on("error", () => {});  // si FFmpeg se cierra antes, el fallo se informa abajo

  // 5. Un fotograma cada 1/30 de segundo.
  // Se redondea sobre el tiempo de la voz completa: así, al unir planos seguidos, no se acumula desfase.
  const desde = audio?.desde ?? 0;
  const total = Math.round((desde + duracion) * FPS) - Math.round(desde * FPS);
  for (let i = 0; i < total && ffmpeg.exitCode === null; i++) {
    await evaluar(`ponerTiempo(${i / FPS})`);
    const { data } = await orden("Page.captureScreenshot", { format: "png", optimizeForSpeed: true });
    if (!ffmpeg.stdin.write(Buffer.from(data, "base64"))) await Promise.race([once(ffmpeg.stdin, "drain"), fin]);
  }
  ffmpeg.stdin.end();
  const [codigo] = await fin;
  if (codigo !== 0) throw new Error("FFmpeg falló (código " + codigo + ")");
  renameSync(parcial, salida);
  console.log(`Listo: ${salida} (${total} fotogramas, ${duracion} s)`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  // 6. Cerrar Edge y borrar el perfil temporal.
  const cerrado = edge.exitCode === null ? once(edge, "exit") : null;
  if (conexion?.readyState === WebSocket.OPEN) conexion.send(JSON.stringify({ id: 0, method: "Browser.close" }));
  else edge.kill();
  await Promise.race([cerrado, espera(5000)]);
  conexion?.close();
  try { rmSync(parcial, { force: true }); } catch { console.warn("Quedó un archivo a medias: " + parcial); }
  try { rmSync(perfil, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { console.warn("Quedó una carpeta temporal: " + perfil); }
}
