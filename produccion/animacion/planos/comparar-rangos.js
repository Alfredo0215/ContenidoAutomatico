// TIPO DE PLANO: comparar dos rangos con iconos, a la misma escala.
// Empieza con el rango pequeño en grande; se encoge y a su lado se llena el grande.
//
// menor / mayor: { nombre, icono, color, min, max }     unidad: "veces"     frase: texto del inicio
// fondo (opcional): SVG quieto que se va al encoger, para continuar un unidad-a-rango con el mismo fondo
// tiempos: { encoger: [a, b], minimo: [a, b], llenar: [a, b] }, en segundos desde el inicio del plano
function compararRangos({ menor, mayor, unidad, frase, fondo = "", tiempos, ...plano }) {
  if (menor.max > 60 || mayor.max > 100) throw new Error("comparar-rangos: caben 60 iconos en 'menor' y 100 en 'mayor'. Usa otro tipo de plano.");
  if (menor.max % 1 || mayor.max % 1) throw new Error("comparar-rangos: los máximos tienen que ser enteros.");
  const rango = r => `${numero(r.min)} a ${numero(r.max)} ${unidad}`;
  const columnas = Math.min(6, menor.max);
  const filas = Math.ceil(menor.max / columnas);
  const grande = Math.min(4.4, 1500 / (columnas * PASO), 560 / (filas * PASO));   // escala inicial que cabe

  animar({ ...plano, dibujar(t) {
    const encoger = suave(tramo(t, ...tiempos.encoger));
    const minimo = suave(tramo(t, ...tiempos.minimo));
    const llenar = suave(tramo(t, ...tiempos.llenar));
    const visibles = mayor.min * minimo + (mayor.max - mayor.min) * llenar;

    const escala = entre(grande, 1, encoger);
    const x = entre(960 - (columnas - 1) * PASO * grande / 2, 330, encoger);
    const y = entre(430 + (filas - 1) * PASO * grande / 2, 796, encoger);

    const salida = 1 - tramo(encoger, 0, 0.5), llegada = tramo(encoger, 0.6, 1);
    const hasta = Math.round(entre(mayor.min, mayor.max, llenar));
    const cifraMayor = llenar === 0 ? `${numero(mayor.min)} ${unidad}`
      : llenar === 1 ? rango(mayor) : `${numero(mayor.min)} a ${numero(hasta)} ${unidad}`;

    return (salida > 0 ? `<g opacity="${salida}">${fondo}</g>` : "") +
      `<g transform="translate(${x} ${y}) scale(${escala})">${rangoDeIconos({ ...menor, columnas, visibles: menor.max })}</g>` +
      `<g transform="translate(950 796)">${rangoDeIconos({ ...mayor, columnas: 10, visibles })}</g>` +
      texto(rango(menor), 960, 800, 120, { opacidad: salida, ancla: "middle" }) +
      texto(frase, 960, 885, 60, { opacidad: salida, ancla: "middle" }) +
      texto(menor.nombre, 300, 935, 84, { opacidad: llegada }) +
      texto(rango(menor), 300, 1010, 58, { opacidad: llegada }) +
      texto(mayor.nombre, 920, 935, 84, { opacidad: minimo }) +
      texto(cifraMayor, 920, 1010, 58, { opacidad: minimo });
  } });
}
