import csv
import os
import re
from datetime import date
from pathlib import Path

import requests

API = "https://www.googleapis.com/youtube/v3"
KEY = os.environ["YOUTUBE_API_KEY"]  # la clave nunca va en el código
NOMBRE = "historia"  # qué mides: cámbialo junto con BUSQUEDAS, porque da nombre al .csv
HOY = date.today().isoformat()  # fecha de la consulta, p. ej. "2026-11-02"

BUSQUEDAS = {                                                                                                                                                                                                                                                
     "#4": ["1816 año sin verano", "tornaviaje Urdaneta",                                                                                                                                                                                                     
            "expedición geodésica Quito Jorge Juan",                                                                                                                                                                                                          
            "quipu incas cómo funciona", "inundación Ciudad de México 1629",                                                                                                                                                                                  
            "mecanismo de Anticitera", "Göbekli Tepe"],                                                                                                                                                                                                       
 }


def get(recurso, **params):
    r = requests.get(f"{API}/{recurso}",
                     params={"key": KEY, **params}, timeout=30)
    r.raise_for_status()  # si la API responde con error, el script se detiene y lo muestra
    return r.json().get("items", [])


def segundos(iso):
    # La API da la duración como "PT12M5S" (formato ISO 8601). Esto la pasa a segundos.
    m = re.fullmatch(r"P(?:\d+D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso)
    if not m:
        return 0
    h, mi, s = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + s


filas = []
for nicho, consultas in BUSQUEDAS.items():
    for q in consultas:
        # Se piden 50 (el máximo por llamada): search cuesta lo mismo de cuota con 15 o con 50,
        # y así es más probable que, después de quitar los Shorts, queden 5.
        ids = [it["id"]["videoId"] for it in
               get("search", part="id", q=q, type="video", maxResults=50, relevanceLanguage="es")]
        if not ids:
            continue
        videos = get(
            "videos", part="snippet,statistics,contentDetails", id=",".join(ids))
        orden = {vid: i for i, vid in enumerate(ids)}
        # conserva el orden de relevancia
        videos.sort(key=lambda v: orden[v["id"]])
        largos = [v for v in videos if segundos(
            v["contentDetails"]["duration"]) > 180][:5]
        if not largos:
            continue

        id_canales = ",".join({v["snippet"]["channelId"] for v in largos})
        canales = {c["id"]: c["statistics"]
                   for c in get("channels", part="statistics", id=id_canales)}

        for pos, v in enumerate(largos, 1):
            c = canales.get(v["snippet"]["channelId"], {})
            filas.append({
                "nicho": nicho,
                "busqueda": q,
                "posicion": pos,
                "titulo": v["snippet"]["title"],
                "canal": v["snippet"]["channelTitle"],
                "vistas": v["statistics"].get("viewCount", ""),
                "fecha": v["snippet"]["publishedAt"][:10],
                "suscriptores": c.get("subscriberCount", "oculto"),
                "idioma_audio": v["snippet"].get("defaultAudioLanguage", "?"),
                "fecha_consulta": HOY,
            })

# Se guarda junto a este script: historia-2026-12-22.csv. Si ya existe, historia-2026-12-22-v2.csv, -v3...
carpeta = Path(__file__).resolve().parent
archivo = carpeta / f"{NOMBRE}-{HOY}.csv"
version = 2
while archivo.exists():
    archivo = carpeta / f"{NOMBRE}-{HOY}-v{version}.csv"
    version += 1

# utf-8-sig: Excel lee bien las tildes
with open(archivo, "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=filas[0].keys())
    w.writeheader()
    w.writerows(filas)

print(f"{len(filas)} filas guardadas en {archivo}")
