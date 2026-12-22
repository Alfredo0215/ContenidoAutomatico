import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline
from misaki.espeak import EspeakG2P

RAIZ = Path(__file__).resolve().parent.parent  # carpeta del repo, sin importar desde dónde se ejecute

FRECUENCIA = 24000   # Hz; la que usa Kokoro según su README
VOZ = "em_alex"      # alternativas: ef_dora, em_santa
VELOCIDAD = 1.0
ACENTO = "es-419"    # variante de espeak: "es-419" = Latinoamérica (seseo), "es" = España

# Kokoro casi no pausa con la puntuación (~0,1 s medido), así que las pausas se insertan aquí.
PAUSA_FRASE = 0.30     # tras . ? !  (Kokoro añade ~0,45 s de borde: pausa real ≈ 0,75 s)
PAUSA_PARRAFO = 0.7
PAUSA_SECCION = 1.2    # al cambiar de sección "## "

# Lo que espeak pronuncia mal -> cómo debe sonar. Revisar en cada guion nuevo.
PRONUNCIACION = {
    "1 grado": "un grado",
    "Turner": "Térner",
    "Friedrich": "Frídrij",
}


def leer_parrafos(ruta_guion):
    """Devuelve [(seccion, texto)] solo con lo que se lee en voz alta."""
    texto = Path(ruta_guion).read_text(encoding="utf-8")
    cuerpo = texto.split("\n---\n")[1]  # entre el primer y el segundo '---'
    parrafos = []
    seccion = 0
    for bloque in cuerpo.split("\n\n"):
        bloque = bloque.strip()
        if bloque.startswith("## "):
            seccion += 1
            continue
        limpio = re.sub(r"\[[^\]]*\]", "", bloque).strip()  # quita [IMG n]
        if limpio:
            parrafos.append((seccion, limpio))
    return parrafos


def para_voz(texto):
    """Convierte texto escrito para leer en texto escrito para decir."""
    texto = re.sub(r"(\d),(\d)", r"\1 coma \2", texto)  # 0,4 -> 0 coma 4
    for escrito, dicho in PRONUNCIACION.items():
        texto = texto.replace(escrito, dicho)
    return texto


def frases(texto):
    """Corta después de . ? ! seguidos de espacio."""
    return [f for f in re.split(r"(?<=[.?!])\s+", texto) if f]


def silencio(segundos):
    return np.zeros(int(FRECUENCIA * segundos), dtype=np.float32)


def siguiente_version(carpeta_voz):
    """Devuelve la primera carpeta vN que no exista: v1, v2, ..."""
    n = 1
    while (carpeta_voz / f"v{n}").exists():
        n += 1
    return carpeta_voz / f"v{n}"


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit("Uso: python produccion/narrar.py 001 [num_parrafos]")
    numero = sys.argv[1]
    limite = int(sys.argv[2]) if len(sys.argv) == 3 else None

    # Leer primero: si el guion no existe, falla antes de crear carpetas.
    parrafos = leer_parrafos(RAIZ / "guion" / f"guion-{numero}.md")[:limite]

    salida = siguiente_version(RAIZ / "produccion" / f"voz-{numero}")
    salida.mkdir(parents=True)

    pipeline = KPipeline(lang_code="e")  # 'e' = español
    pipeline.g2p = EspeakG2P(language=ACENTO)

    todo, contador, seccion_anterior = [], {}, None
    for seccion, texto in parrafos:
        contador[seccion] = contador.get(seccion, 0) + 1
        nombre = f"s{seccion}-p{contador[seccion]:02d}.wav"

        partes = []
        for frase in frases(para_voz(texto)):
            trozos = [np.asarray(a) for _, _, a in pipeline(frase, voice=VOZ, speed=VELOCIDAD)]
            partes += [np.concatenate(trozos), silencio(PAUSA_FRASE)]
        audio = np.concatenate(partes[:-1])  # sin silencio tras la última frase
        sf.write(salida / nombre, audio, FRECUENCIA)

        if seccion_anterior is not None:
            todo.append(silencio(PAUSA_SECCION if seccion != seccion_anterior else PAUSA_PARRAFO))
        todo.append(audio)
        seccion_anterior = seccion
        print(nombre, "<-", texto[:60])

    sf.write(salida / f"narracion-{numero}.wav", np.concatenate(todo), FRECUENCIA)
    (salida / "ajustes.txt").write_text(
        f"guion: {numero}\nparrafos: {len(parrafos)}\nvoz: {VOZ}\nvelocidad: {VELOCIDAD}\n"
        f"acento: {ACENTO}\npausas (frase/parrafo/seccion): {PAUSA_FRASE}/{PAUSA_PARRAFO}/{PAUSA_SECCION}\n",
        encoding="utf-8",
    )
    print("Guardado en", salida)


if __name__ == "__main__":
    main()
