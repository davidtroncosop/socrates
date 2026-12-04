// Metáfora (3D): una balanza. La cajita esconde un número; se quita lo mismo
// de cada lado (operación contraria) y se comprueba. Números distintos de los
// ejercicios.
const bal = (left, right, more = {}) => ({ type: "balance3d", left, right, ...more });
const box = (label = "?", w = 7) => ({ kind: "box", label, w });
const weights = (n) => ({ kind: "weights", n });

export default {
  id: "base-ecuaciones-cajitas",
  title: "El número escondido",
  grade: "6° Básico",
  beats: [
    {
      say: "Un número está escondido bajo la tapa de una cajita. En esta balanza, la cajita y cinco pesas pesan lo mismo que doce pesas.",
      visual: bal([box(), weights(5)], [weights(12)]),
      eq: "□ + 5 = 12",
    },
    {
      say: "Si sacamos cinco pesas de cada lado, la balanza sigue en equilibrio.",
      visual: bal([box()], [weights(7)]),
      eq: "□ + 5 [[− 5]] = 12 [[− 5]]",
    },
    {
      say: "Queda la cajita sola, con siete pesas al frente: la cajita vale siete.",
      eq: "□ = {{7}}",
    },
    {
      say: "Comprueba siempre: siete más cinco es doce. ¡Calza!",
      visual: bal([box("7"), weights(5)], [weights(12)]),
      eq: "7 + 5 = 12  {{✓}}",
    },
    {
      say: "Con multiplicación también funciona. Tres cajitas iguales pesan lo mismo que quince pesas.",
      visual: bal([box("?", 5), box("?", 5), box("?", 5)], [weights(15)]),
      eq: "3 · □ = 15",
    },
    {
      say: "Repartimos las quince pesas en tres grupos iguales: a cada cajita le tocan cinco.",
      eq: "□ = 15 [[÷ 3]] = {{5}}",
    },
    {
      say: "La regla: usa la operación contraria. La resta deshace la suma, y la división deshace la multiplicación.",
      visual: { type: "lines", lines: ["+  se deshace con  [[−]]", "·  se deshace con  [[÷]]"] },
      eq: "",
    },
    {
      say: "Recuerda: lo que haces a un lado, lo haces al otro. Y al final, reemplaza para comprobar.",
      visual: { type: "list", title: "El número escondido", items: ["⚖️ Lo mismo a los dos lados", "↩️ Operación contraria", "✅ Reemplaza para comprobar"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "El número escondido está bajo la tapa: deshaz lo que le hicieron y destápalo.",
      visual: { type: "cards", items: [{ icon: "📦", title: "La Caja con Tapa", text: "El número escondido está bajo la tapa: deshaz lo que le hicieron y destápalo." }] },
      eq: "",
    },
  ],
};
