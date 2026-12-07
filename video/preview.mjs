// Stills de lecciones aún sin narrar, con duraciones estimadas (sin gastar TTS).
// Uso: node preview.mjs id1 id2 …  (borra los manifiestos al terminar)
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const ids = process.argv.slice(2);
const made = [];
for (const id of ids) {
  const file = `src/generated/${id}.json`;
  if (fs.existsSync(file)) continue;
  const lesson = (await import(pathToFileURL(`${process.cwd()}/lessons/${id}.mjs`).href)).default;
  const beats = lesson.beats.map((b, i) => ({ file: `preview-${i}.wav`, seconds: Math.max(3, b.say.split(/\s+/).length / 2.6) }));
  fs.writeFileSync(file, JSON.stringify({ id, beats }));
  made.push(file);
}
try {
  execFileSync(process.execPath, ["stills.mjs", ...ids], { stdio: "inherit" });
} finally {
  for (const f of made) fs.unlinkSync(f);
}
