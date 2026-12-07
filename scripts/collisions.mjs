// Informe de colisiones: ejercicios estáticos (Q1–Q4 y repaso) que ya aparecen
// resueltos en la idea clave (C), el ejemplo (E), la idea adicional (X) o un
// beat del video (B#) de su lección. Marca con «⚠ en sesión» los que además
// sobreviven a freshQuestions() (lección sin generador).
// Uso: node scripts/collisions.mjs [id ...]
import { seedCatalog } from "../public/content.js";
import { solvedIn, freshQuestions, lessonSources, conceptText } from "../public/generators.js";
import { IDEA_EXTRAS } from "../public/lesson-notes.js";
import { readBeats } from "./video-corpus.mjs";

const isChoice = (q) => /\n1\.\s/.test(String(q[0]));

export async function collisions(ids = []) {
  const beats = await readBeats();
  const lessons = seedCatalog().lessons.filter((l) => l.subject === "matematica" && (!ids.length || ids.includes(l.id)));
  const report = [];
  for (const l of lessons) {
    const b = beats[l.id] ?? [];
    const statics = [...l.questions, l.review];
    const hits = [];
    statics.forEach((q, i) => {
      if (isChoice(q)) return; // alternativas: la respuesta es un índice
      const src = [];
      if (solvedIn(conceptText(l), q)) src.push("C");
      if (solvedIn(l.examples, q)) src.push("E");
      if (solvedIn(IDEA_EXTRAS[l.id], q)) src.push("X");
      b.forEach((t, j) => solvedIn(t, q) && src.push(`B${j + 1}`));
      if (src.length) hits.push({ tag: i < 4 ? `Q${i + 1}` : "REV", src, q });
    });
    const sources = lessonSources(l, IDEA_EXTRAS[l.id], b);
    let seed = 11;
    const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const session = freshQuestions(l, statics, [0, 1, 2, 3, 3], rng, [IDEA_EXTRAS[l.id], ...b]);
    const leaks = session.filter((q) => !isChoice(q) && sources.some((t) => solvedIn(t, q)));
    if (hits.length || leaks.length) report.push({ id: l.id, video: !!beats[l.id], hits, leaks });
  }
  return { report, total: lessons.length };
}

if (import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const { report, total } = await collisions(process.argv.slice(2));
  for (const r of report) {
    console.log(`${r.id}${r.video ? "" : " [sin video]"}${r.leaks.length ? `  ⚠ en sesión: ${r.leaks.length}` : ""}`);
    for (const h of r.hits) console.log(`  ${h.tag}(${h.src.join(",")}) «${String(h.q[0]).split("\n")[0]}» = ${h.q[1]}`);
  }
  const leaking = report.filter((r) => r.leaks.length).length;
  console.log(`\n${report.length} lecciones con colisiones estáticas de ${total}; ${leaking} llegan a la sesión del estudiante.`);
}
