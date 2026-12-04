// Metáfora (3D): la función es una máquina; la inversa es la misma máquina al
// revés. En el gráfico, la inversa es el reflejo en y = x. f(x) = 2x + 3.
const machine = (back) => ({
  type: "machine3d",
  input: "4",
  back,
  steps: [
    { op: "· 2", inv: "÷ 2", value: "8" },
    { op: "+ 3", inv: "− 3", value: "11" },
  ],
});
const graph = (more = []) => ({
  type: "board3d",
  x: [-1, 12],
  y: [-1, 12],
  items: [
    { id: "diag", kind: "line", m: 1, n: 0, color: "gray", dashed: true, label: "y = x", labelAt: [10.5, 11.6] },
    { id: "f", kind: "line", m: 2, n: 3, color: "blue", label: "f", labelAt: [3.4, 11.2] },
    { id: "g", kind: "line", m: 0.5, n: -1.5, color: "purple", label: "f⁻¹", labelAt: [11.4, 4.6] },
    ...more,
  ],
});

export default {
  id: "inversa-formula",
  title: "Fórmula de la función inversa",
  grade: "2° Medio",
  beats: [
    {
      say: "Una función es como una máquina: entra un número y sale otro. Esta multiplica por dos y después suma tres. Entra cuatro, sale once.",
      visual: machine(false),
      eq: "f(x) = 2x + 3",
    },
    {
      say: "La inversa es la misma máquina al revés: deshace cada paso, en orden contrario. Primero resta tres, y después divide en dos.",
      visual: machine(true),
      eq: "",
    },
    {
      say: "Para escribirla, intercambia x con y: x es igual a dos y más tres. Despeja la nueva y: resta tres, y divide en dos.",
      eq: "y = 2x + 3   →   x = (y − 3) ÷ 2",
    },
    {
      say: "Así, la inversa es: x menos tres, dividido en dos.",
      eq: "f⁻¹(x) = {{(x − 3) ÷ 2}}",
    },
    {
      say: "En el gráfico, la inversa es el reflejo de f en la recta y igual a x, como en un espejo.",
      visual: graph(),
      eq: "",
    },
    {
      say: "Cada punto se da vuelta: si cuatro coma once está en f, entonces once coma cuatro está en la inversa.",
      visual: graph([
        { id: "p", kind: "point", at: [4, 11], label: "(4, 11)", color: "blue" },
        { id: "q", kind: "point", at: [11, 4], label: "(11, 4)", color: "purple" },
        { id: "pq", kind: "seg", from: [4, 11], to: [11, 4], color: "green", dashed: true },
      ]),
    },
    {
      say: "Recuerda: la inversa deshace la función, paso a paso y en orden contrario, y su gráfico es el reflejo en y igual a x.",
      visual: { type: "list", title: "La función inversa", items: ["↩️ Deshace cada paso, en orden contrario", "✏️ Despeja x de y = f(x)", "🪞 Gráfico: reflejo en y = x"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "La inversa es el reflejo en la recta y igual a x: intercambia x e y, y despeja.",
      caption: "La inversa es el reflejo en la recta y = x: intercambia x e y, y despeja.",
      visual: { type: "cards", items: [{ icon: "⚙️", title: "El Espejo de la Diagonal", text: "La inversa es el reflejo en la recta y = x: intercambia x e y, y despeja." }] },
      eq: "",
    },
  ],
};
