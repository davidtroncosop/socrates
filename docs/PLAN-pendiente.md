# Plan pendiente — socatres (11-dic-2026)

## Dónde quedamos (11-dic-2026)

**Publicado en socatres.pages.dev**

- Los 180 videos de matemática con el tramo «🧭 Cómo se resuelve», subidos a R2. Las verticales de los reels no se tocaron.
- Los métodos ajustados según Godino et al. (`public/methods.js`).
- Los juegos terminan con la ronda «🧭 Ahora con los pasos» (`kind: "steps"` en `public/minigames.js`), que se genera desde el ejemplo resuelto del método.
- Medición «antes y después» en Administración → «📊 Dónde se traban»: a la primera en lecciones y repasos, y cuántas veces se abren los pasos.

## Lo que falta

- Esperar datos de estudiantes. La tabla avisa cuando hay menos de 300 respuestas por lado.
- Si cambias un método, vuelve a narrar y renderizar ese video. Para subir, aparta antes las verticales:
  ```sh
  cd video && mkdir -p out/_vert && mv out/*-vertical.mp4 out/_vert/
  node --env-file=../.env upload.mjs <ids>
  mv out/_vert/*.mp4 out/ && rmdir out/_vert
  ```

## Qué se puede hacer en el computador del trabajo (sin las narraciones)

- **Revisión docente de los métodos** de 1° a 4° Medio, que son los de redacción más técnica. Están en `public/methods.js`.
  - Si cambias un método, corre `npm test`: una prueba vigila que ningún ejemplo resuelto regale un ejercicio de su lección.
  - El video de esa lección se vuelve a narrar y renderizar en el Mac de la casa.
- **Flow:** crear los planes con `node scripts/flow-planes.mjs https://socatres.pages.dev --aplicar` (requiere las claves de Flow en `.dev.vars`). Después, probar el pago del año escolar en el sandbox.
- **Recuperar antídotos del merge:** hay 50 antídotos más completos que se perdieron en el merge, en 19 lecciones.

## Notas

- **Reels:** las verticales de `video/out/` tienen las metáforas viejas. No se tocan hasta que se decida.
- **Libros de Godino:** los PDF quedaron en `docs/` solo en el Mac de la casa. No se subieron a GitHub por derechos de autor.
