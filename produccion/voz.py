"""Narra un guion con Gemini TTS: un .wav por sección y la narración completa.

Uso: python produccion/voz.py 001 [num_secciones]
Lee guion/guion-001.md y guarda en produccion/001/voz/. Necesita la variable GEMINI_API_KEY.

Una sección que ya tiene su .wav no se vuelve a generar: si algo falla a medias, se ejecuta otra vez.
Para rehacer una sección, mueve o renombra antes su .wav.

Una llamada por sección (no por párrafo) para caber en el nivel gratuito:
3 llamadas por minuto y 10 por día (visto en AI Studio el 2026-12-16).
"""
import base64
import io
import re
import sys
import time
from pathlib import Path

import numpy as np
import soundfile as sf
from google import genai

RAIZ = Path(__file__).resolve().parent.parent  # carpeta del repo, sin importar desde dónde se ejecute

MODELO = "gemini-3.8-flash-tts"
VOZ = "Charon"  # una de las 30 voces prediseñadas
ESTILO = ("Narrador de documental de historia. Español latinoamericano neutro, "
          "tono sereno y claro, ritmo pausado.")
PAUSA_SECCION = 1.2  # segundos de silencio entre secciones
ESPERA = 21  # segundos entre llamadas: 60 / 3 por minuto, más 1 de margen


def leer_secciones(ruta_guion):
    """Devuelve [(número, texto)] solo con lo que se lee en voz alta."""
    texto = Path(ruta_guion).read_text(encoding="utf-8")
    cuerpo = texto.split("\n---\n")[1]  # entre el primer y el segundo '---'
    secciones = {}
    numero = 0
    for bloque in cuerpo.split("\n\n"):
        bloque = bloque.strip()
        if bloque.startswith("## "):
            numero += 1
            continue
        limpio = re.sub(r"\[[^\]]*\]", "", bloque).strip()  # quita [IMG n]
        if limpio:
            secciones.setdefault(numero, []).append(limpio)
    return [(n, "\n\n".join(parrafos)) for n, parrafos in secciones.items()]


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
    if len(sys.argv) not in (2, 3):
        sys.exit("Uso: python produccion/voz.py 001 [num_secciones]")
    numero = sys.argv[1]
    limite = int(sys.argv[2]) if len(sys.argv) == 3 else None

    # Leer primero: si el guion no existe, falla antes de crear carpetas.
    todas = leer_secciones(RAIZ / "guion" / f"guion-{numero}.md")
    secciones = todas[:limite]
    cliente = genai.Client(http_options={"api_version": "v1beta"})  # lee GEMINI_API_KEY
    salida = RAIZ / "produccion" / numero / "voz"
    salida.mkdir(parents=True, exist_ok=True)

    trozos, llamadas = [], 0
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
            trozos.append(np.zeros(int(frecuencia * PAUSA_SECCION), dtype=np.float32))
        trozos.append(audio)

    if len(secciones) < len(todas):  # una prueba parcial no debe pisar la narración completa
        print(f"Parcial: {len(secciones)} de {len(todas)} secciones. No se crea la narración completa.")
        return
    sf.write(salida / f"narracion-{numero}.wav", np.concatenate(trozos), frecuencia)
    if llamadas > 0:  # si todo se reutilizó, los ajustes guardados siguen siendo los buenos
        (salida / "ajustes.txt").write_text(
            f"guion: {numero}\nsecciones: {len(secciones)}\nmodelo: {MODELO}\nvoz: {VOZ}\n"
            f"estilo: {ESTILO}\npausa entre secciones: {PAUSA_SECCION}\n"
            "pausas entre parrafos: las decide el modelo (linea en blanco)\n",
            encoding="utf-8")
    print(f"Guardado en {salida} ({llamadas} llamadas)")


if __name__ == "__main__":
    main()
