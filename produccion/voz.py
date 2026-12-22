"""Narra un guion con Gemini TTS: un .wav por sección y la narración completa.

Uso: python produccion/voz.py 001                  genera las secciones que falten
     python produccion/voz.py 001 --solo 1         solo las primeras N secciones (para probar)
     python produccion/voz.py 001 --rehacer 3 5    vuelve a generar esas secciones

Lee guion/guion-001.md y necesita la variable GEMINI_API_KEY.
Salida: produccion/001/voz/ con s1.wav, s2.wav..., narracion-001.wav y ajustes.txt.
Al rehacer una sección, la versión anterior pasa a produccion/_archivo/001/voz/s3-v1.wav, s3-v2.wav...

Una llamada por sección (no por párrafo) para caber en el nivel gratuito:
3 llamadas por minuto y 10 por día (visto en AI Studio el 2026-12-16).
"""
import argparse
import base64
import io
import re
import sys
import time
from datetime import date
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


def archivar(archivo, carpeta):
    """Mueve archivo a carpeta con el primer número de versión libre: s3.wav -> s3-v1.wav, s3-v2.wav..."""
    carpeta.mkdir(parents=True, exist_ok=True)
    n = 1
    while (destino := carpeta / f"{archivo.stem}-v{n}{archivo.suffix}").exists():
        n += 1
    archivo.rename(destino)
    print("Versión anterior:", destino)


def main():
    opciones = argparse.ArgumentParser(description="Narra un guion con Gemini TTS.")
    opciones.add_argument("numero", help="número del video, p. ej. 001")
    opciones.add_argument("--solo", type=int, metavar="N", help="solo las primeras N secciones")
    opciones.add_argument("--rehacer", type=int, nargs="+", default=[], metavar="S", help="secciones que se generan otra vez")
    args = opciones.parse_args()
    numero = args.numero

    # Leer primero: si el guion no existe, falla antes de crear carpetas.
    todas = leer_secciones(RAIZ / "guion" / f"guion-{numero}.md")
    secciones = todas[:args.solo]
    ajenas = set(args.rehacer) - {s for s, _ in secciones}
    if ajenas:
        sys.exit(f"No hay sección {sorted(ajenas)} entre las que se van a procesar")
    cliente = genai.Client(http_options={"api_version": "v1beta"})  # lee GEMINI_API_KEY
    salida = RAIZ / "produccion" / numero / "voz"
    salida.mkdir(parents=True, exist_ok=True)

    trozos, nuevas = [], []
    for i, (seccion, texto) in enumerate(secciones):
        archivo = salida / f"s{seccion}.wav"
        if archivo.exists() and seccion not in args.rehacer:
            audio, frecuencia = sf.read(archivo, dtype="float32")
            print(f"s{seccion}.wav ya existe: se reutiliza")
        else:
            if nuevas:
                time.sleep(ESPERA)
            audio, frecuencia = sintetizar(cliente, texto)
            if archivo.exists():  # se archiva cuando la nueva ya llegó: si la API falla, no se pierde nada
                archivar(archivo, RAIZ / "produccion" / "_archivo" / numero / "voz")
            sf.write(archivo, audio, frecuencia)
            nuevas.append(seccion)
            print(f"s{seccion}.wav ({len(audio) / frecuencia:.0f} s) <-", texto[:60])
        if i > 0:
            trozos.append(np.zeros(int(frecuencia * PAUSA_SECCION), dtype=np.float32))
        trozos.append(audio)

    if nuevas:  # un bloque por ejecución: así consta con qué ajustes se hizo cada versión
        with open(salida / "ajustes.txt", "a", encoding="utf-8") as f:
            f.write(f"\nfecha: {date.today().isoformat()}\nguion: {numero}\nsecciones generadas: {nuevas}\n"
                    f"modelo: {MODELO}\nvoz: {VOZ}\nestilo: {ESTILO}\npausa entre secciones: {PAUSA_SECCION}\n")
    if args.rehacer:
        print("Aviso: si cambió la duración, revisa los tiempos de los planos de esa sección.")
    if len(secciones) < len(todas):  # una prueba parcial no debe pisar la narración completa
        print(f"Parcial: {len(secciones)} de {len(todas)} secciones. No se crea la narración completa.")
        return
    sf.write(salida / f"narracion-{numero}.wav", np.concatenate(trozos), frecuencia)
    print(f"Guardado en {salida} ({len(nuevas)} llamadas)")


if __name__ == "__main__":
    main()
