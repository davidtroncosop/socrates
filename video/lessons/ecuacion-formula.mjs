// Metáfora (3D): una parábola que sube. Corta el eje x dos veces (Δ > 0), lo
// toca (Δ = 0) o flota encima (Δ < 0). y = (x − 3)² − 4, + 0, + 4.
const LIGHT = { "-4": "green", 0: "amber", 4: "red" };
const par = (e, more = []) => ({
  type: "board3d", x: [-1, 7], y: [-5, 8], ticks: { x: [1, 3, 5] },
  items: [{ id: "p", kind: "parabola", a: 1, d: 3, e, color: LIGHT[e] ?? "blue" }, ...more],
});

export default {
  id: "ecuacion-formula",
  title: "Fórmula general y discriminante",
  grade: "2° Medio",
  beats: [
    { say: "Toda ecuación de segundo grado se resuelve con la fórmula general.", visual: { type: "lines", lines: ["ax² + bx + c = 0", "x = (−b ± √Δ) ÷ 2a"] }, eq: "" },
    { say: "Lo de adentro de la raíz es el discriminante, delta: b al cuadrado, menos cuatro a c.", visual: { type: "lines", lines: ["ax² + bx + c = 0", "x = (−b ± √Δ) ÷ 2a", "{{Δ = b² − 4ac}}"] } },
    {
      say: "Delta funciona como un semáforo. Las soluciones son donde la parábola toca el eje x. Con x al cuadrado menos seis x más cinco, delta es dieciséis: positivo, luz verde.",
      visual: par(-4, [{ id: "r1", kind: "point", at: [1, 0], label: "1" }, { id: "r2", kind: "point", at: [5, 0], label: "5" }]),
      eq: "Δ = 36 − 20 = {{16}} > 0",
    },
    { say: "Por eso corta el eje dos veces: en uno y en cinco. Dos soluciones.", eq: "x = (6 ± 4) ÷ 2  →  {{5}} o {{1}}" },
    { say: "Si subimos la parábola hasta que apenas toca el eje, delta es cero: luz amarilla, una sola solución.", visual: par(0, [{ id: "r1", kind: "point", at: [3, 0], label: "3" }]), eq: "x² − 6x + 9:  Δ = {{0}}" },
    { say: "Y si la subimos más, flota sobre el eje: delta es negativo, luz roja. No hay soluciones reales.", visual: par(4), eq: "x² − 6x + 13:  Δ = {{−16}} < 0" },
    {
      say: "Recuerda: calcula delta primero. Positivo, dos soluciones; cero, una; negativo, ninguna real.",
      visual: { type: "list", title: "El discriminante", items: ["🟢 Δ > 0: dos soluciones (corta dos veces)", "🟡 Δ = 0: una (toca el eje)", "🔴 Δ < 0: ninguna real (flota)"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Mira b al cuadrado menos cuatro a c: verde, positivo, son dos soluciones; amarillo, cero, una; y rojo, negativo, ninguna real.",
      caption: "Mira b² − 4ac: verde (positivo) son 2 soluciones, amarillo (0) una, rojo (negativo) ninguna real.",
      visual: { type: "cards", items: [{ icon: "📉", title: "El Semáforo del Discriminante", text: "Mira b² − 4ac: verde (positivo) son 2 soluciones, amarillo (0) una, rojo (negativo) ninguna real." }] },
      eq: "",
    },
  ],
};
