// Metáfora (3D): dos rectas en el plano. Se cruzan (una solución), son
// paralelas (ninguna) o son la misma (infinitas). y = 2x − 1 y x + y = 8.
const board = (items) => ({ type: "board3d", x: [-1, 8], y: [-2, 10], ticks: { x: [2, 4, 6], y: [2, 4, 6, 8] }, items });
const r1 = { id: "a", kind: "line", m: 2, n: -1, color: "blue", label: "y = 2x − 1", labelAt: [5.6, 9.6] };
const r2 = { id: "b", kind: "line", m: -1, n: 8, color: "amber", label: "x + y = 8", labelAt: [7.4, 1.6] };

export default {
  id: "sistemas-metodos",
  title: "Sistemas: métodos y cantidad de soluciones",
  grade: "1° Medio",
  beats: [
    { say: "Un sistema son dos ecuaciones que deben cumplirse a la vez. Cada una es una recta.", visual: board([r1, r2]), eq: "y = 2x − 1   ·   x + y = 8" },
    { say: "La solución es el punto donde se cruzan, porque está en las dos rectas.", visual: board([r1, r2, { id: "p", kind: "point", at: [3, 5], label: "(3, 5)" }]), eq: "Solución: {{(3, 5)}}" },
    { say: "Por sustitución: reemplaza la y de la primera ecuación en la segunda.", visual: { type: "lines", lines: ["x + [[(2x − 1)]] = 8"] }, eq: "" },
    { say: "Queda tres x menos uno igual a ocho: x es tres. Y entonces y es dos por tres, menos uno: cinco.", visual: { type: "lines", lines: ["x + [[(2x − 1)]] = 8", "3x = 9  →  x = {{3}}", "y = 2 · 3 − 1 = {{5}}"] } },
    {
      say: "Si las rectas son paralelas, nunca se cruzan: el sistema no tiene solución.",
      visual: board([r1, { id: "c", kind: "line", m: 2, n: 3, color: "red", label: "paralela", labelAt: [3.6, 9.6] }]),
      eq: "{{Ninguna}} solución",
    },
    {
      say: "Y si las dos ecuaciones son la misma recta, todos sus puntos sirven: infinitas soluciones.",
      visual: board([{ ...r1, width: 0.11, color: "purple" }, { id: "c", kind: "line", m: 2, n: -1, color: "amber", dashed: true, label: "la misma recta", labelAt: [2, 6] }]),
      eq: "{{Infinitas}} soluciones",
    },
    {
      say: "Dos rectas tienen tres destinos posibles. La solución es el cruce. Rectas que se cortan, una solución; paralelas, ninguna; la misma recta, infinitas.",
      visual: { type: "list", title: "Sistemas", items: ["✖️ Se cortan: una solución", "🛤️ Paralelas: ninguna", "🟰 La misma recta: infinitas"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Dos rectas se cruzan, y hay una solución; son paralelas, y no hay ninguna; o son la misma, y hay infinitas.",
      caption: "Dos rectas se cruzan (1 solución), son paralelas (ninguna) o son la misma (infinitas).",
      visual: { type: "cards", items: [{ icon: "📉", title: "Los Tres Destinos de Dos Rectas", text: "Dos rectas se cruzan (1 solución), son paralelas (ninguna) o son la misma (infinitas)." }] },
      eq: "",
    },
  ],
};
