"""Narra un guion con Gemini TTS: un .wav por sección y la narración completa. No toca narrar.py.

Una llamada por sección (no por párrafo) para caber en el nivel gratuito:
3 llamadas por minuto y 10 por día (visto en AI Studio el 2026-12-16).
"""
import base64
import io
import sys
import time

import numpy as np
import soundfile as sf
from google import genai

from narrar import PAUSA_SECCION, RAIZ, leer_parrafos, siguiente_version

MODELO = "gemini-3.8-flash-tts"
VOZ = "Charon"  # una de las 30 voces prediseñadas; cámbiala y compara
ESTILO = ("Narrador de documental de historia. Español latinoamericano neutro, "
          "tono sereno y claro, ritmo pausado.")
ESPERA = 21  # segundos entre llamadas: 60 / 3 por minuto, más 1 de margen


def por_seccion(parrafos):
    """[(seccion, texto)] -> [(seccion, párrafos de la sección unidos por línea en blanco)]."""
    secciones = {}
    for seccion, texto in parrafos:
        secciones.setdefault(seccion, []).append(texto)
    return [(s, "\n\n".join(textos)) for s, textos in secciones.items()]


def sintetizar(cliente, texto):
    """Devuelve (audio, frecuencia) de un texto."""
    respuesta = cliente.interactions.create(
        model=MODELO,
        input=[{"type": "user_input", "content": [{
            "type": "text", "text": texto,
            "annotations": [{"type": "speech_metadata", "style": ESTILO}],
        }]}],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": VOZ}]},
    )
    wav = base64.b64decode(respuesta.output_audio.data)
    return sf.read(io.BytesIO(wav), dtype="float32")  # WAV en memoria -> números


def main():
    if len(sys.argv) not in (2, 3, 4):
        sys.exit("Uso: python produccion/prueba_gemini.py 001 [num_secciones] [vN para continuar]")
    numero = sys.argv[1]
    limite = int(sys.argv[2]) if len(sys.argv) >= 3 else None
    carpeta_voz = RAIZ / "produccion" / f"prueba-gemini-{numero}"

    # Leer primero: si el guion no existe, falla antes de crear carpetas.
    secciones = por_seccion(leer_parrafos(RAIZ / "guion" / f"guion-{numero}.md"))[:limite]
    cliente = genai.Client(http_options={"api_version": "v1beta"})  # lee GEMINI_API_KEY
    if len(sys.argv) == 4:
        salida = carpeta_voz / sys.argv[3]  # continuar: reutiliza las secciones que ya existan
        if not salida.exists():
            sys.exit(f"No existe {salida}")
    else:
        salida = siguiente_version(carpeta_voz)
        salida.mkdir(parents=True)

    todo, llamadas = [], 0
    for i, (seccion, texto) in enumerate(secciones):
        archivo = salida / f"s{seccion}.wav"
        if archivo.exists():
            audio, frecuencia = sf.read(archivo, dtype="float32")
            print(f"s{seccion}.wav ya existe: se reutiliza")
        else:
            if llamadas > 0:
                time.sleep(ESPERA)
            audio, frecuencia = sintetizar(cliente, texto)
            sf.write(archivo, audio, frecuencia)
            llamadas += 1
            print(f"s{seccion}.wav ({len(audio) / frecuencia:.0f} s) <-", texto[:60])
        if i > 0:
            todo.append(np.zeros(int(frecuencia * PAUSA_SECCION), dtype=np.float32))
        todo.append(audio)

    sf.write(salida / f"narracion-{numero}.wav", np.concatenate(todo), frecuencia)
    (salida / "ajustes.txt").write_text(
        f"guion: {numero}\nsecciones: {len(secciones)}\nmodelo: {MODELO}\nvoz: {VOZ}\n"
        f"estilo: {ESTILO}\npausa entre secciones: {PAUSA_SECCION}\n"
        "pausas entre parrafos: las decide el modelo (linea en blanco)\n",
        encoding="utf-8")
    print(f"Guardado en {salida} ({llamadas} llamadas)")


if __name__ == "__main__":
    main()
