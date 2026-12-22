// UNIR: junta varios planos ya exportados en un solo .mp4, con la voz entera y continua debajo.
// Uso:  node unir.mjs <montaje.json>
// montaje.json: { "voz": "ruta.wav", "salida": "nombre.mp4", "planos": ["a.mp4", "b.mp4"] }  (rutas relativas al .json)
// Se usa la voz original y no la de cada plano: pegar trozos de audio puede dejar chasquidos.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

if (!process.argv[2]) { console.error("Uso: node unir.mjs <montaje.json>"); process.exit(1); }
const montaje = resolve(process.argv[2]);
const { voz, salida, planos } = JSON.parse(readFileSync(montaje, "utf8"));
const ruta = r => resolve(dirname(montaje), r);
const falta = [voz, ...planos].map(ruta).filter(r => !existsSync(r));
if (falta.length) { console.error("Faltan archivos (¿los has exportado?):\n" + falta.join("\n")); process.exit(1); }

const duracion = (archivo, tipo) => Number(execFileSync("ffprobe",
  ["-v", "error", "-select_streams", tipo, "-show_entries", "stream=duration", "-of", "csv=p=0", archivo], { encoding: "utf8" }));

const lista = ruta("lista-temporal.txt");
writeFileSync(lista, planos.map(p =>
  // Se indica cuánto dura la imagen de cada clip. Si no, FFmpeg usa la del audio, que es algo mayor, y se acumula desfase.
  `file '${ruta(p).replaceAll("\\", "/").replaceAll("'", "'\\''")}'\nduration ${duracion(ruta(p), "v:0")}`).join("\n"));
try {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-i", ruta(voz),
    "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", ruta(salida)], { stdio: "inherit" });
} finally { rmSync(lista, { force: true }); }

const imagen = duracion(ruta(salida), "v:0"), audio = duracion(ruta(voz), "a:0");
console.log(`Listo: ${ruta(salida)}\nImagen: ${imagen.toFixed(2)} s · voz: ${audio.toFixed(2)} s`);
if (imagen < audio) console.warn("Aviso: la imagen acaba antes que la voz. Falta algún plano o alguno es corto.");
