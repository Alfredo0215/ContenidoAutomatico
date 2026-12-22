# Herramientas evaluadas

## AS Video Studio (evaluada 2026-11-01)
Fuente: https://recursos.skilio.com/instalar-as-video-studio/ (leída con WebFetch, que entrega un resumen; pueden faltar detalles). No se instaló ni ejecutó nada. Autor: Adrián Sáenz (`@AdrianSaenz`); página publicada bajo la marca Skilio.

### Qué dice la página
- Convierte un texto propio (guion, notas o artículo) en un video de **animación narrada**, por pasos con "revisión entre" ellos (no aclara quién revisa).
- Servicios, con cuentas propias del usuario:
  - Claude: guion, catálogo visual, rótulos.
  - OpenAI: dibuja las escenas.
  - Cartesia: voz.
  - Jamendo y FreeSound: música y efectos (opcionales).
- Se instala en un VPS de Hostinger con Ubuntu 24.04 (recomienda KVM 4: 4 núcleos, 16 GB).
- Instalador: un comando que descarga `instalar.sh` del repositorio público `NeverBlink/as-video-studio` y lo ejecuta como root.

### Cobertura frente a las etapas del proyecto
| Etapa | ¿Cubre? |
|---|---|
| Tema / nicho | No (el usuario aporta el texto) |
| Investigación y guion | Parcial: guion a partir del texto; no investiga |
| Voz, imagen, edición | Sí |
| Revisión humana | Probablemente (inferencia) |
| Subida, medición, aprendizaje | No aparecen |
| Declaración de contenido sintético | No aparece (para animación claramente irreal no se exige [F2, F13]) |

### Lo que la página no dice
- Precios del VPS y de las APIs.
- Motor de render (no menciona Remotion).
- Licencia del software.

### Riesgos y contras
- Instalador `curl | bash` como root: da control total del servidor a un script de terceros.
- Incluye un prompt para Claude Code con "Hazlo entero tú y sin preguntarme nada": va contra la forma de trabajo del usuario (configurar sin entender).
- Costo recurrente desconocido (VPS + 3 APIs por video).
- Impone un formato (animación narrada).
- Depende de que el autor la mantenga.
- Jamendo/FreeSound: algunas licencias exigen atribución o prohíben uso comercial (conocimiento general, no del dossier).

### Modelo de negocio (hipótesis, salvo lo marcado)
- Señal visible: el CTA principal "Consíguelo aquí" apunta a `hostinger.com/adrianvps`; el formato sugiere enlace de afiliado (no declarado).
- Hipótesis: comisión de hosting (exigir VPS y recomendar un plan medio-alto encaja con ello); contenido para el canal del autor; posible embudo hacia Skilio (no hay ofertas visibles en la página).

### Conclusión
**Actualización 2026-12-22: descartada.** El proyecto ya produce animación narrada con código propio, así que el formato dejó de ser un motivo en contra. Quedan los demás: instalador como root, costo recurrente desconocido y dependencia de terceros.

Conclusión original (2026-11-01): No instalar ahora. Reevaluarla **después** de elegir nicho y formato, porque impone animación narrada. Si el formato encaja y la prioridad es monetizar rápido, usarla; si interesa aprender, leer su repositorio como referencia.

### Pendiente de revisar antes de usarla
- Licencia del repositorio.
- Contenido de `instalar.sh`.
