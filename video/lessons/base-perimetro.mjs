// Metáfora: La Reja del Patio — perímetro es la reja del borde: suma todos los lados, nunca adentro.
export default {
  id: "base-perimetro",
  title: "Perímetro",
  grade: "Base",
  beats: [
    {
      say: "El perímetro es la medida del borde completo de una figura. Imagina el truco de la reja del patio: caminas como una hormiguita dando una vuelta entera por todo el contorno sin entrar al centro. Mira este rectángulo de seis por dos.",
      visual: { type: "shape", kind: "rect", base: 6, height: 2, labels: { base: "6 cm", height: "2 cm" } },
    },
    {
      say: "Paso uno: anota todos los lados. Al dar la vuelta pasas por dos largos de seis y dos anchos de dos.",
      visual: { type: "shape", kind: "rect", base: 6, height: 2, grid: true, labels: { base: "6 cm", height: "2 cm" } },
      eq: "6 + 2 + 6 + 2",
    },
    {
      say: "Paso dos: súmalos. Seis más dos más seis más dos: dieciséis centímetros. O más corto: largo más ancho, por dos.",
      visual: { type: "lines", lines: ["6 + 2 + 6 + 2 = 16", "(6 + 2) · 2 = {{16 cm}}"] },
    },
    {
      say: "En un cuadrado los cuatro lados son iguales: al dar la vuelta caminas cuatro veces el mismo lado. Un cuadrado de cinco tiene perímetro cinco por cuatro, veinte.",
      visual: { type: "shape", kind: "rect", base: 5, height: 5, labels: { base: "5 cm", height: "5 cm" } },
      eq: "5 · 4 = {{20 cm}}",
    },
    {
      say: "Ojo: no lo confundas con el área. El área cuenta los cuadraditos de adentro; el perímetro, el borde. Para poner una cerca se usa el perímetro.",
      visual: { type: "cards", items: [{ icon: "🧱", title: "Área: lo de adentro", text: "en cm²" }, { icon: "🚧", title: "Perímetro: el borde", text: "en cm" }] },
    },
    {
      say: "Recuerda la reja del patio: el perímetro es la reja que rodea el borde, así que suma todos los lados y nunca mires adentro.",
      visual: {
        type: "list",
        title: "La Reja del Patio",
        items: ["🚶 Es la vuelta completa por el borde.", "▭ Rectángulo: (largo + ancho) · 2.", "◻️ Cuadrado: lado · 4.", "🚧 Sirve para cercas y bordes."],
      },
    },
  ],
};
