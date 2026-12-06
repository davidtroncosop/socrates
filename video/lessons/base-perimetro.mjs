// Metáfora: La Reja del Patio — perímetro es la reja del borde: suma todos los lados, nunca adentro.
export default {
  id: "base-perimetro",
  title: "Perímetro",
  grade: "Base",
  beats: [
    {
      say: "Imagina que quieres cerrar un patio con una reja por todo el borde. El perímetro es exactamente el largo total de esa reja al dar la vuelta completa.",
      visual: { type: "shape", kind: "rect", base: 5, height: 3, labels: { base: "5 cm", height: "3 cm" } },
    },
    {
      say: "Para medir la reja de este rectángulo, anota sus cuatro lados: dos largos de cinco y dos anchos de tres.",
      visual: { type: "lines", lines: ["Paso 1: 5, 3, 5, 3"] },
      eq: "",
    },
    {
      say: "Ahora suma todo el borde: cinco más tres más cinco más tres da dieciséis centímetros de reja.",
      visual: { type: "lines", lines: ["Paso 1: 5, 3, 5, 3", "Paso 2: 5 + 3 + 5 + 3 = {{16 cm}}"] },
    },
    {
      say: "En un cuadrado los cuatro lados de la reja miden igual: lado por cuatro. Un cuadrado de seis tiene perímetro veinticuatro.",
      visual: { type: "lines", lines: ["Cuadrado de lado 6", "6 · 4 = {{24 cm}}"] },
    },
    {
      say: "Ojo con la trampa clásica: no confundas la reja con el piso. El área cuenta las baldosas de adentro; el perímetro mide solo el borde de afuera.",
      visual: { type: "cards", items: [{ icon: "🧱", title: "Perímetro: la reja", text: "Borde, malla, cerca: se suma" }, { icon: "🟦", title: "Área: lo de adentro", text: "Pasto, pintura, baldosas" }] },
    },
    {
      say: "Recuerda la reja del patio: el perímetro es la reja que rodea el borde, así que suma todos los lados y nunca mires adentro.",
      visual: {
        type: "list",
        title: "La Reja del Patio",
        items: ["🧱 Perímetro es la reja del borde, nunca adentro.", "▭ Rectángulo: suma los 4 lados o (largo + ancho) · 2.", "◻️ Cuadrado: lado · 4."],
      },
    },
  ],
};
