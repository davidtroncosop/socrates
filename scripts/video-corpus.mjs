// Genera public/video-corpus.js: los números que aparecen en cada beat de los
// guiones de video/lessons/*.mjs (voz, ecuación y visual). La app los usa para
// no proponer un ejercicio que el video de la lección ya resolvió.
// Uso: node scripts/video-corpus.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { numbersIn } from "../public/generators.js";

const SKIP = new Set(["type", "color", "kind", "focus", "window", "x", "y", "w", "h", "r", "size", "delay"]);

// Solo textos: las coordenadas y tamaños del visual no los lee el estudiante.
export function visualText(v) {
  const out = [];
  const walk = (x) => {
    if (x == null) return;
    if (typeof x === "string") out.push(x);
    else if (Array.isArray(x)) x.forEach(walk);
    else if (typeof x === "object") for (const [k, val] of Object.entries(x)) if (!SKIP.has(k)) walk(val);
  };
  walk(v);
  return out.join(" ; ");
}

export const beatText = (b) => `${b.say || ""} ; ${b.eq || ""} ; ${visualText(b.visual)}`.replace(/\{\{|\}\}/g, "");

export async function readBeats(dir = "video/lessons") {
  const out = {};
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".mjs")).sort()) {
    const mod = (await import(pathToFileURL(path.resolve(dir, f)).href)).default;
    if (mod?.id && Array.isArray(mod.beats)) out[mod.id] = mod.beats.map(beatText);
  }
  return out;
}

const round = (n) => Math.round(n * 1e6) / 1e6;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const beats = await readBeats();
  const corpus = Object.fromEntries(
    Object.entries(beats).map(([id, list]) => [id, list.map((t) => [...new Set(numbersIn(t).map(round))])]),
  );
  const body = Object.entries(corpus)
    .map(([id, list]) => `  ${JSON.stringify(id)}: ${JSON.stringify(list)},`)
    .join("\n");
  fs.writeFileSync(
    "public/video-corpus.js",
    `// Generado por \`node scripts/video-corpus.mjs\`. No editar a mano.\n// Números de cada beat del video de cada lección (voz, ecuación y visual).\nexport const videoCorpus = {\n${body}\n};\n`,
  );
  console.log(`video-corpus.js: ${Object.keys(corpus).length} lecciones`);
}
