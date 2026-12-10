// Tramo «Cómo se resuelve» de cada video de matemática: los pasos del método
// de la lección (public/methods.js), narrados, antes del cierre con la
// metáfora. Así el video y la app enseñan exactamente el mismo método.
import { METHODS } from "../public/methods.js";

const ORDINAL = ["uno", "dos", "tres", "cuatro", "cinco"];
// La voz lee mejor las palabras que los símbolos matemáticos.
const DEN = { 2: ["medio", "medios"], 3: ["tercio", "tercios"], 4: ["cuarto", "cuartos"], 5: ["quinto", "quintos"], 6: ["sexto", "sextos"], 7: ["séptimo", "séptimos"], 8: ["octavo", "octavos"], 9: ["noveno", "novenos"], 10: ["décimo", "décimos"] };
const fraction = (_, a, b) => (DEN[b] && Number(a) <= 10 ? `${a === "1" ? "un" : a} ${DEN[b][a === "1" ? 0 : 1]}` : `${a} sobre ${b}`);
const SUB = { "₀": "cero", "₁": "uno", "₂": "dos" };
export function speakable(text) {
  return text
    .replace(/\b(\d+)\/(\d+)\b/g, fraction)
    .replace(/([a-z])([₀₁₂])/g, (_, v, d) => `${v} ${SUB[d]}`)
    .replace(/ⁿ⁻¹/g, " elevado a n menos 1")
    .replace(/ⁿ/g, " elevado a n")
    .replace(/Δ/g, "delta")
    .replace(/±/g, " más o menos ")
    .replace(/ × /g, " por ")
    .replace(/…/g, "")
    .replace(/\(< o >\)/g, "(menor que o mayor que)")
    .replace(/(\w|\))²/g, "$1 al cuadrado")
    .replace(/(\w|\))³/g, "$1 al cubo")
    .replace(/√\(([^)]*)\)/g, "la raíz de $1")
    .replace(/√/g, "la raíz de ")
    .replace(/ · /g, " por ")
    .replace(/ ÷ /g, " dividido en ")
    .replace(/ − /g, " menos ")
    .replace(/−(?=\w)/g, "menos ")
    .replace(/ \+ /g, " más ")
    .replace(/ = /g, " igual a ")
    .replace(/ ≈ /g, " aproximadamente ")
    .replace(/ → /g, ", ")
    .replace(/ ↔ /g, " o ")
    .replace(/ < /g, " menor que ")
    .replace(/ > /g, " mayor que ")
    .replace(/ ≤ /g, " menor o igual que ")
    .replace(/ ≥ /g, " mayor o igual que ")
    .replace(/(\w) %/g, "$1 por ciento")
    .replace(/[«»]/g, "")
    // Lo que quedó suelto (signos sin espacios, fracciones con letras, f⁻¹).
    .replace(/f⁻¹/g, "f inversa")
    .replace(/\b([a-z0-9]+)\/([a-z0-9]+)\b/g, "$1 sobre $2")
    .replace(/< o >/g, "menor que o mayor que")
    .replace(/×(\d)/g, "por $1")
    .replace(/·(\d)/g, "por $1")
    .replace(/×/g, " por ")
    .replace(/÷/g, " dividido en ")
    .replace(/−/g, " menos ")
    .replace(/\+/g, " más ")
    .replace(/=/g, " igual a ")
    .replace(/\s+/g, " ")
    .replace(/ ([,.;:)])/g, "$1")
    .trim();
}

export function methodBeat(id) {
  const m = METHODS[id];
  if (!m) return null;
  const say =
    "Ahora, cómo se resuelve, paso a paso. " +
    m.steps.map((s, i) => `Paso ${ORDINAL[i]}: ${speakable(s).replace(/\.$/, "")}.`).join(" ");
  return {
    say,
    caption: "🧭 Cómo se resuelve: sigue estos pasos en cada ejercicio.",
    visual: { type: "method", title: "🧭 Cómo se resuelve", steps: m.steps },
    eq: "",
  };
}

// Inserta el tramo antes del último paso (el cierre con la metáfora).
export function withMethod(lesson) {
  const beat = methodBeat(lesson.id);
  if (!beat || lesson.beats.some((b) => b.visual?.type === "method")) return lesson;
  return { ...lesson, beats: [...lesson.beats.slice(0, -1), beat, lesson.beats.at(-1)] };
}
