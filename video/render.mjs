// Renderiza las lecciones narradas a out/<id>.mp4 (un solo empaquetado).
// Uso: npm run render (todas) o npm run render -- equations signs
// Versión para celular (9:16): VERTICAL=1 npm run render [-- equations]
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";

// SCRIPT=promo/socatres.mjs ENTRY=src/promo.jsx renderiza un guion suelto.
const lessons = process.env.SCRIPT
  ? [(await import(pathToFileURL(resolve(process.env.SCRIPT)).href)).default]
  : (await import("./lessons/index.mjs")).lessons;

const wanted = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: resolve(process.env.ENTRY || fileURLToPath(new URL("./src/index.jsx", import.meta.url))) });
for (const { id: lessonId } of lessons.filter((l) => !wanted.length || wanted.includes(l.id))) {
  // COMPOSITION elige otra composición del mismo guion (por ejemplo, la vertical).
  // VERTICAL=1 renderiza la versión para celular de cada lección (<id>-vertical).
  const id = process.env.COMPOSITION || (process.env.VERTICAL ? `${lessonId}-vertical` : lessonId);
  const composition = await selectComposition({ serveUrl, id });
  const outputLocation = fileURLToPath(new URL(`./out/${id}.mp4`, import.meta.url));
  const started = Date.now();
  // Con la máquina ocupada, cargar fuentes y audio puede tardar más de los 30 s por defecto.
  await renderMedia({ serveUrl, composition, codec: "h264", outputLocation, crf: 23, timeoutInMilliseconds: Number(process.env.RENDER_TIMEOUT) || 120000,
    chromiumOptions: { gl: "angle" },
    // Con poca memoria libre, RENDER_CONCURRENCY=1 evita que el navegador se caiga.
    ...(process.env.RENDER_CONCURRENCY ? { concurrency: Number(process.env.RENDER_CONCURRENCY) } : {}) });
  console.log(`${id}: ${(composition.durationInFrames / composition.fps).toFixed(0)} s de video, renderizado en ${((Date.now() - started) / 1000).toFixed(0)} s`);
}
