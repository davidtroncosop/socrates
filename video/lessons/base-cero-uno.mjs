// Metáfora (3D): platos con cubitos. Multiplicar es juntar grupos iguales:
// grupos vacíos dan 0; un solo grupo deja el número igual.
const plates = (groups) => ({ type: "blocks3d", plates: true, groups });
const g = (n, count, label) => Array.from({ length: n }, (_, i) => ({ key: `p${i}`, kind: "unit", n: count, label }));

export default {
  id: "base-cero-uno",
  title: "El 0 y el 1 en las operaciones",
  grade: "6° Básico",
  beats: [
    { say: "Multiplicar es juntar grupos iguales. Tres por cuatro son tres platos con cuatro cubitos cada uno: doce.", visual: plates(g(3, 4, "4")), eq: "3 · 4 = 12" },
    { say: "¿Y seis por cero? Son seis platos… pero todos vacíos: todo cae al hoyo del cero.", visual: plates(g(6, 0, "0")), eq: "6 · 0 = {{0}}" },
    { say: "Por uno, es un solo plato: el número se mira al espejo y queda igual. Nueve por uno, nueve.", visual: plates(g(1, 9, "9")), eq: "9 · 1 = {{9}}" },
    { say: "Dividir por uno es repartir para una sola persona: se lleva todo. Ocho dividido en uno, ocho.", visual: plates(g(1, 8, "8")), eq: "8 ÷ 1 = {{8}}" },
    { say: "Un número dividido por sí mismo da uno: ocho cubitos para ocho personas, a cada una le toca uno.", visual: plates(g(8, 1, "1")), eq: "8 ÷ 8 = {{1}}" },
    { say: "Y cero dividido en cualquier número da cero: si no hay nada que repartir, a nadie le toca nada.", visual: plates(g(4, 0, "0")), eq: "0 ÷ 4 = {{0}}" },
    {
      say: "Recuerda: por cero da cero, por uno queda igual, y un número dividido por sí mismo da uno.",
      visual: { type: "list", title: "El 0 y el 1", items: ["0️⃣ n · 0 = 0  ·  0 ÷ n = 0", "1️⃣ n · 1 = n  ·  n ÷ 1 = n", "🟰 n ÷ n = 1 · 🚫 nunca se divide por 0"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Por uno, todo se mira al espejo y queda igual; por cero, todo cae al hoyo. Y por cero nunca se divide.",
      caption: "Por 1, todo se mira al espejo y queda igual; por 0, todo cae al hoyo. Y por 0 nunca se divide.",
      visual: { type: "cards", items: [{ icon: "🪞", title: "El Espejo del 1 y el Hoyo del 0", text: "Por 1, todo se mira al espejo y queda igual; por 0, todo cae al hoyo. Y por 0 nunca se divide." }] },
      eq: "",
    },
  ],
};
