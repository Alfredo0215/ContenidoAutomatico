// TIPO DE PLANO: un porcentaje enorme puede ser muy poca cantidad. El porcentaje se calcula solo.
//
// capacidad, normal, nuevo: en la misma unidad     aviso: texto que dice si es un ejemplo
// tiempos: { aviso, aparecer, subir, porcentaje }
function vaso({ capacidad, normal, nuevo, aviso, color, tiempos, ...plano }) {
  if (nuevo > capacidad || nuevo < normal) throw new Error("vaso: tiene que cumplirse normal <= nuevo <= capacidad.");
  const MESA = 920, alto = v => 840 * v / capacidad;   // el vaso entero cabe en pantalla: así se ve lo vacío que está
  const total = Math.round((nuevo - normal) / normal * 100);
  const tamano = Math.min(225, 1350 / `+${numero(total)} %`.length);
  animar({ ...plano, dibujar(t) {
    const aparecer = suave(tramo(t, ...tiempos.aparecer)), subir = suave(tramo(t, ...tiempos.subir));
    const cuenta = suave(tramo(t, ...tiempos.porcentaje));
    const agua = entre(alto(normal) * aparecer, alto(nuevo), subir), linea = MESA - 14 - alto(normal);
    return `<rect x="-40" y="${MESA}" width="2000" height="220" fill="var(--tierra)"/><path d="M-40,${MESA} H1960" stroke="var(--costa)" stroke-width="6"/>` +
      `<g opacity="${aparecer}"><rect x="240" y="${MESA - 14 - agua}" width="620" height="${agua}" fill="${color}"/>
      <path d="M250 ${linea} H850" stroke="var(--papel)" stroke-width="8" stroke-dasharray="22 18" opacity="${subir}"/>
      <path d="M233 66 V${MESA - 7} H867 V66" fill="none" stroke="var(--tinta)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      </g><g font-style="italic">${texto(aviso, 1010, 400, 100, { opacidad: suave(tramo(t, ...tiempos.aviso)) })}</g>` +
      texto(`+${numero(Math.round(total * cuenta))} %`, 1000, 660, tamano, { opacidad: Math.min(1, cuenta * 4) });
  } });
}
