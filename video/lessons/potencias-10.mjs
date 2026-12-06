// Metáfora: El Zoom de los Ceros — cada ×10 es un zoom afuera: el exponente cuenta cuántos ceros tiene.
export default {
  id: "potencias-10",
  title: "Potencias de 10",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina alejar el zoom de una cámara: cada multiplicación por diez es un zoom hacia afuera que agrega un cero. Diez al cubo son tres zooms: diez por diez por diez, un uno con tres ceros, mil.",
      visual: { type: "lines", lines: ["10³ = 10 · 10 · 10", "= 1{{000}}"] },
    },
    {
      say: "En este zoom de los ceros, el exponente te dice al instante cuántos ceros tiene el número. Diez a la cinco es un uno con cinco ceros: cien mil.",
      visual: { type: "lines", lines: ["10² = 100", "10³ = 1.000", "10⁵ = {{100.000}}"] },
    },
    {
      say: "Cuidado con el error clásico: diez al cubo no es treinta. Nunca multipliques diez por tres; son tres zooms de diez por diez por diez, igual a mil.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "10³ no es 30", text: "Es 10 · 10 · 10 = 1.000" }] },
    },
    {
      say: "Con el zoom de los ceros escribimos números gigantes en corto. Cuatro mil es cuatro por mil: cuatro por diez al cubo.",
      visual: { type: "lines", lines: ["4.000 = 4 · 1.000", "= 4 · {{10³}}"] },
    },
    {
      say: "Tres millones es tres por un millón. Como un millón tiene seis ceros, queda tres por diez a la seis: eso se llama notación científica.",
      visual: { type: "lines", lines: ["3.000.000 = 3 · 1.000.000", "= 3 · {{10⁶}}"] },
    },
    {
      say: "Recuerda el zoom de los ceros: cada por diez es un zoom hacia afuera y el exponente cuenta cuántos ceros tiene; diez al cubo es mil, nunca treinta.",
      visual: {
        type: "list",
        title: "El Zoom de los Ceros",
        items: ["🔍 Cada ×10 es un zoom que agrega un cero.", "🚫 10³ es 1.000, nunca 30.", "✍️ 4.000 = 4 · 10³."],
      },
    },
  ],
};
