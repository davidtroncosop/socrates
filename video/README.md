# Videos de las lecciones

Cada lección tiene un video animado (Remotion) y narrado (Fish Audio), con
subtítulos. Los videos se guardan en R2 (`socatres-videos`) y la app los sirve
desde `/media/lessons/…` (`functions/_lib/media.js`), sin depender de YouTube.

## Flujo

```sh
npm install
npm run narrate            # narra lo que cambió (todas, o: npm run narrate -- equations)
npm run stills -- signs    # un cuadro por paso en out/stills/signs/, para revisar
npm run studio             # vista previa interactiva
npm run render             # out/<id>.mp4 (todas, o: npm run render -- signs)
npm run upload             # sube a R2 y actualiza ../public/lesson-videos.js
```

Después de `upload`, publica la app (`npm run deploy` en la raíz) para que use
los videos nuevos. Cada archivo lleva su huella en el nombre: un video nuevo
nunca choca con la copia vieja en la caché.

Las claves van en `../.env` (ver `../.env.example`): `FISH_AUDIO_API_KEY`,
`FISH_AUDIO_VOICE_ID` y, opcionales, `FISH_AUDIO_MODEL` y `R2_BUCKET`. La subida
usa la sesión de wrangler (`npx wrangler login`).

## Guiones

`lessons/<id>.mjs`: cada paso es una frase narrada (`say`), con lo que se ve
mientras tanto. `eq` (la ecuación de arriba) y `visual` se mantienen hasta que
un paso los cambie. En textos y ecuaciones, `[[…]]` marca una operación o
pista, `{{…}}` una idea clave o comprobación y `~~…~~` lo que se descarta.

| `visual.type` | Para qué | Ejemplo |
|---|---|---|
| `balance` | Ecuaciones: bolsas (x), medias bolsas (0,5x) y bolitas. Se inclina según el peso real. | `equations` |
| `numberline` | Recta numérica o ascensor (`vertical`), saltos y flechas. | `enteros`, `signs` |
| `tokens` | Grupos de objetos o fichas con letra. | `semejantes` |
| `table` | Tablas con flecha entre filas. | `proporciones` |
| `grid100`, `bar` | Porcentajes. | `porcentajes` |
| `area` | Modelo de área de (a + b)². | `notables` |
| `circle` | La cabra: centro, radio, perímetro y área. | `circulos` |
| `triangle` | Pitágoras con baldosas. | `pitagoras` |
| `chart` | Función afín: partida, escalera y recta. | `funcion` |
| `freq` | Resultados de un experimento. | `probabilidad-experimental` |
| `passage` | Texto con pistas destacadas y notas. | lecturas |
| `cards`, `steps`, `list`, `lines` | Metáforas, pasos en orden, cierre y desarrollo algebraico. | todas |

### Escenas 3D (Three.js + React Three Fiber)

Las 55 lecciones que no tenían video usan escenas 3D, dibujadas con Three.js y React Three Fiber a través de `@remotion/three` (`src/visuals/Three.jsx`, `Board3D.jsx` y `Props3D.jsx`). Se combinan con las visualizaciones de texto (`lines`, `list`, `table`). Todo se anima con el cuadro del paso, nunca con el reloj, así cada cuadro sale siempre igual; las etiquetas son HTML proyectado sobre la escena, nítidas y con la letra de la app. El render usa WebGL por GPU (`GL=angle`, por defecto; `GL=swangle` si no hay GPU).

| `visual.type` | Para qué | Ejemplo |
|---|---|---|
| `board3d` | Tablero: recta numérica (`axes: "x"`) o plano, con `items` por `id` que se mueven de un paso al siguiente: `point`, `seg`, `vec`, `line` (`m`, `n` o `x`), `parabola` (`a`, `d`, `e`), `poly` (con `flip` para doblar como espejo), `tiles` (baldosas que salen del tablero), `circle`, `sector`, `angle`, `ray`, `bar`, `dots`, `box` (cajón), `walker` (bolita que recorre un camino), `block` y `text`. | `base-simetria`, `sistemas-metodos`, `ecuacion-formula` |
| `blocks3d` | Bloques de valor posicional (cubito, barra, placa, cubo); con `plates`, grupos sobre platos. | `base-numeros-mil`, `base-division-resto` |
| `solid3d` | Cuerpos (`prism`, `pyramid`, `cylinder`, `cone`, `sphere`, `cubes`): caras, aristas o vértices (`mark`), red desplegada (`unfold`) y vistas (`view`). | `base-cuerpos`, `base-redes-vistas` |
| `cone3d` | El gorro que se corta y se desenrolla (área del cono). | `cono-area` |
| `slope3d` | La recta como escalera de peldaños sólidos. | `recta-pendiente` |
| `bars3d` | Barras o fichas (pictograma) que crecen; `compare` marca una diferencia. | `base-graficos-barras`, `cambio-recursivo` |
| `urn3d` | Bolsa transparente con bolitas que se sacan (`out`), con o sin devolución. | `arboles-probabilidad` |
| `balance3d` | Balanza 3D con cajas y pesas; se inclina según el peso (o `tilt`). | `base-ecuaciones-cajitas` |
| `machine3d` | Máquina de operaciones; con `back`, recorrida al revés (operación contraria). | `inversa-formula`, `despejar-formulas` |

Si un guion cambia y no se vuelve a narrar, `src/index.jsx` lo omite con un aviso en vez de impedir el render de las demás.

Para cambiar una frase basta editarla y volver a correr `narrate`, `render` y
`upload`: solo se vuelve a narrar lo que cambió.

## Video promocional

El guion está en `promo/socatres.mjs` y usa capturas de la app (`public/promo/`). Se narra y renderiza aparte del catálogo, con su propia voz:

```sh
FISH_AUDIO_VOICE_ID=<voz> SCRIPT=promo/socatres.mjs node --env-file=../.env narrate.mjs
SCRIPT=promo/socatres.mjs ENTRY=src/promo.jsx node render.mjs   # → out/promo-socatres.mp4
# Vertical (9:16), con la misma narración y capturas de celular (public/promo/*-celular.png):
SCRIPT=promo/socatres-vertical.mjs ENTRY=src/promo-vertical.jsx COMPOSITION=promo-socatres-vertical node render.mjs
# Otra voz: promo/socatres-voz2.mjs guarda su narración aparte (id promo-socatres-voz2);
# la composición vertical correspondiente es promo-socatres-voz2-vertical.
```

Una variable ya definida en el entorno tiene prioridad sobre `../.env`. En un paso, `caption` reemplaza el subtítulo cuando la voz debe decir algo distinto (por ejemplo, una dirección web).

## Reels de lecciones (9:16)

`reels/` reutiliza el guion de una lección con un id propio (`reel-<lección>`), para narrarlo con otra voz sin tocar el audio de la app. `src/LessonVertical.jsx` dibuja las visualizaciones de 1920×1080 en el ancho del celular (los dibujos a ancho completo; los textos, más grandes) y cierra con la marca y `REEL_URL` (`reels/index.mjs`).

```sh
FISH_AUDIO_VOICE_ID=<voz> SCRIPT=reels/equations.mjs node --env-file=../.env narrate.mjs
SCRIPT=reels/equations.mjs ENTRY=src/reels.jsx node render.mjs   # → out/reel-equations.mp4
```

## Licencias

- Remotion es gratis para personas y empresas de hasta 3 empleados; sobre eso
  requiere licencia de empresa.
- Fish Audio: revisa que el modelo usado (`FISH_AUDIO_MODEL`) permita uso
  comercial antes de publicar.
