import { Easing, interpolate } from "remotion";
import { LEAD } from "./timeline.js";

export const clamp01 = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
export const lerp = (a, b, p) => a + (b - a) * p;
export const ease = (t, from, to) =>
  interpolate(t, [from, to], [0, 1], { ...clamp01, easing: Easing.inOut(Easing.cubic) });

// Paso general entre el estado anterior y el nuevo.
export const progress = (t) => ease(t, 0, 18);

// Aparición escalonada mientras la voz nombra cada elemento: el elemento k de
// n entra en su parte de la frase.
export function stagger(t, k, n, speak) {
  const start = LEAD + 2 + (n > 1 ? (k / n) * speak * 0.85 : 0);
  return ease(t, start, start + 14);
}

// Paleta nocturna cinematográfica (estilo editorial oscuro luminoso).
export const C = {
  bg: "#070e1f",
  surface: "rgba(11, 20, 42, 0.80)",
  surfaceAlt: "rgba(18, 32, 64, 0.72)",
  ink: "#f8fafc",
  muted: "#94a3b8",
  line: "rgba(148, 163, 184, 0.36)",
  soft: "rgba(148, 197, 255, 0.26)",
  blue: "#60a5fa",
  blueDark: "#93c5fd",
  blueSoft: "rgba(37, 99, 235, 0.28)",
  green: "#34d399",
  greenSoft: "rgba(16, 185, 129, 0.24)",
  red: "#fb7185",
  redSoft: "rgba(244, 63, 94, 0.24)",
  amber: "#fbbf24",
  amberDark: "#fde68a",
  amberSoft: "rgba(245, 158, 11, 0.24)",
  beam: "#cbd5e1",
};

// Marcas en textos y ecuaciones: [[…]] operación o pista, {{…}} idea clave o
// comprobación, ~~…~~ lo que se descarta o se cancela.
export function parseMarks(text) {
  return String(text)
    .split(/(\[\[.+?\]\]|\{\{.+?\}\}|~~.+?~~)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("[[")
        ? { kind: "op", text: part.slice(2, -2) }
        : part.startsWith("{{")
          ? { kind: "key", text: part.slice(2, -2) }
          : part.startsWith("~~")
            ? { kind: "cut", text: part.slice(2, -2) }
            : { kind: "plain", text: part },
    );
}
export const plainText = (text) => parseMarks(text).map((p) => p.text).join("");
