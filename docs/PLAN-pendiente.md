# Plan pendiente — «Cómo se resuelve» en los videos (9-dic-2026)

## Dónde quedamos

**Publicado en socatres.pages.dev**

- El paso «Cómo se resuelve» de la app, con los métodos de las 180 lecciones de matemática.
- Commit `92e6630`.

**En GitHub, sin publicar todavía** (este commit):

- Los métodos ajustados según los libros de Godino y colaboradores (`public/methods.js`):
  - llevada escrita y dicha en voz alta;
  - estimación en la división;
  - el signo = como balanza;
  - «3n es 3 · n»;
  - «los denominadores se van» solo en ecuaciones;
  - área ≠ perímetro y cm²;
  - la altura no es el lado inclinado;
  - 1/5 < 1/3;
  - «por 10 no se agrega un 0»;
  - entre otros.
- El tramo «🧭 Cómo se resuelve» en los videos de matemática. Va antes del cierre con la metáfora y se genera desde `public/methods.js`.
  - Código: `video/method.mjs` (incluye `speakable()`, que pasa los símbolos a palabras).
  - Escena nueva `method` en `video/src/visuals/Text.jsx`.
  - Se inserta en `video/lessons/index.mjs`.
- Las 234 pruebas pasan.

**Hecho solo en el Mac de la casa** (no está en git):

- La narración de los 180 tramos, con Fish Audio. El audio vive en `video/public/audio/` (2,2 GB) y está en `.gitignore`.

## Para seguir en otro computador: narraciones por Google Drive

El archivo `narraciones-videos.zip` (2,2 GB, en la raíz del proyecto del Mac de la casa) trae `video/public/audio/` y `video/src/generated/`. Está en `.gitignore`.

1. Súbelo a Google Drive desde el Mac de la casa y descárgalo en el otro computador.
2. Prepara el proyecto:
   ```sh
   git pull
   cd video && npm install
   unzip ~/Downloads/narraciones-videos.zip      # dentro de video/: crea public/audio y src/generated
   ```
3. Comprueba que no falta nada. `npm run narrate` no debería grabar ninguna frase: solo mostrar «Listo» por lección. Necesita `.env` con las claves de Fish Audio, pero no gasta si todo calza.
4. Sigue con el paso 1 de abajo, el render.

Para subir a R2 (paso 2) hace falta la sesión de wrangler en ese computador: `npx wrangler login`.

## Lo que falta

1. **Renderizar los 180 videos de matemática.** Conviene hacerlo en el Mac de la casa, donde ya están las narraciones.
   - En otro computador, `npm run narrate` volvería a grabar las ~1.300 frases de todo el catálogo con Fish Audio (horas y costo).
   - Toma unas 3 a 4 horas, con 3 procesos en paralelo para no quedarse sin memoria:
   ```sh
   cd video
   RENDER_CONCURRENCY=3 node render.mjs $(node --input-type=module -e 'import {lessons} from "./lessons/index.mjs"; console.log(lessons.filter(l=>l.beats.some(b=>b.visual?.type==="method")).map(l=>l.id).join(" "))')
   ```
   - Si el render se corta, `render.mjs` no salta los videos ya hechos: relanza con solo los ids que falten. Mira la fecha de `video/out/<id>.mp4`.
2. **Subir a R2 sin las verticales viejas.** Las `out/<id>-vertical.mp4` son de los reels, con metáforas antiguas. Hay que apartarlas antes de subir y devolverlas después, porque `upload.mjs` sube también la vertical si existe.
   ```sh
   cd video
   mkdir -p out/_vert && mv out/*-vertical.mp4 out/_vert/
   node --env-file=../.env upload.mjs <ids>      # actualiza public/lesson-videos.js
   mv out/_vert/*.mp4 out/ && rmdir out/_vert
   ```
3. **Revisar algunos videos** antes de publicar. Por ejemplo, con `ffmpeg -ss <segundo> -i out/<id>.mp4 -frames:v 1 cuadro.jpg`.
4. **Commit, push y deploy:** `npm test` y `npm run deploy` en la raíz.

## Qué se puede hacer en el computador del trabajo (sin las narraciones)

- **Revisión docente de los métodos** de 1° a 4° Medio, que son los de redacción más técnica. Están en `public/methods.js`.
  - Si cambias un método, corre `npm test`: una prueba vigila que ningún ejemplo resuelto regale un ejercicio de su lección.
  - El video de esa lección se vuelve a narrar y renderizar en el Mac de la casa.
- **Flow:** crear los planes con `node scripts/flow-planes.mjs https://socatres.pages.dev --aplicar` (requiere las claves de Flow en `.dev.vars`). Después, probar el pago del año escolar en el sandbox.
- **Recuperar antídotos del merge:** hay 50 antídotos más completos que se perdieron en el merge, en 19 lecciones.

## Notas

- **Reels:** las verticales de `video/out/` tienen las metáforas viejas. No se tocan hasta que se decida.
- **Libros de Godino:** los PDF quedaron en `docs/` solo en el Mac de la casa. No se subieron a GitHub por derechos de autor.
