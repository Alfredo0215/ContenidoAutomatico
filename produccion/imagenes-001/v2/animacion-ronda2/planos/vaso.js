// TIPO DE PLANO: un porcentaje enorme puede ser muy poca cantidad. El porcentaje se calcula solo.
//
// capacidad, normal, nuevo: en la misma unidad     aviso: texto que dice si es un ejemplo
// tiempos: { aviso, aparecer, subir, porcentaje }
function vaso({ capacidad, normal, nuevo, aviso, color, tiempos, ...plano }) {
  if (nuevo > capacidad || nuevo < normal) throw new Error("vaso: tiene que cumplirse normal <= nuevo <= capacidad.");
  const alto = v => 660 * v / capacidad;
  const total = Math.round((nuevo - normal) / normal * 100);
  animar({ ...plano, dibujar(t) {
    const aparecer = suave(tramo(t, ...tiempos.aparecer)), subir = suave(tramo(t, ...tiempos.subir));
    const cuenta = suave(tramo(t, ...tiempos.porcentaje));
    const agua = entre(alto(normal) * aparecer, alto(nuevo), subir), linea = 860 - alto(normal);
    return `<g opacity="${aparecer}"><rect x="360" y="${860 - agua}" width="400" height="${agua}" fill="${color}"/>
      <path d="M366 ${linea} H754" stroke="var(--papel)" stroke-width="6" stroke-dasharray="16 14" opacity="${subir}"/>
      <path d="M354 200 V866 H766 V200" fill="none" stroke="var(--tinta)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      </g><g font-style="italic">${texto(aviso, 930, 440, 84, { opacidad: suave(tramo(t, ...tiempos.aviso)) })}</g>` +
      texto(`+${numero(Math.round(total * cuenta))} %`, 920, 660, 230, { opacidad: Math.min(1, cuenta * 4) });
  } });
}
