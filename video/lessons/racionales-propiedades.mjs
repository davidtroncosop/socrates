// Metáfora: Las Muñecas Rusas de los Números — ℕ ⊂ ℤ ⊂ ℚ.
export default {
  id: "racionales-propiedades",
  title: "Tipos de número y propiedades",
  grade: "1° Medio",
  beats: [
    {
      say: "Los conjuntos numéricos funcionan como muñecas rusas una dentro de otra: los naturales viven dentro de los enteros, y los enteros viven dentro de los racionales.",
      visual: {
        type: "cards",
        items: [
          { icon: "1️⃣", title: "Naturales (ℕ)", text: "1, 2, 3… para contar" },
          { icon: "🪜", title: "Enteros (ℤ)", text: "Agrega 0 y negativos (−3, 0, 5)" },
          { icon: "➗", title: "Racionales (ℚ)", text: "Toda fracción a/b (incluye ℤ y decimales)" },
        ],
      },
      eq: "ℕ ⊂ ℤ ⊂ ℚ",
    },
    {
      say: "Cada operación nos empuja a una caja más grande. Si restas tres menos siete, sales de los naturales y entras a los enteros. Si divides tres en cuatro, entras a los racionales.",
      visual: {
        type: "numberline",
        min: -5,
        max: 5,
        arrows: [
          { from: 3, to: -4, label: "3 − 7 = −4 (ℤ)", color: "#dc2626", row: 0 },
          { from: 0, to: 0.75, label: "3/4 = 0,75 (ℚ)", color: "#145ce6", row: 1 },
        ],
      },
      eq: "3 − 7 = −4 (ℤ)  ·  3 ÷ 4 = 0,75 (ℚ)",
    },
    {
      say: "Ojo con los disfraces: menos doce cuartos parece fracción, pero al simplificar da menos tres, así que su conjunto más pequeño es el de los enteros.",
      visual: {
        type: "lines",
        lines: [
          "Simplifica antes de clasificar:",
          "−12 / 4 = {{−3}}  →  Entero (ℤ)",
          "7 / 2 = 3,5  →  Racional (ℚ)",
        ],
      },
      eq: "−12/4 = −3  →  Entero (ℤ)",
    },
    {
      say: "Dentro de los racionales, las propiedades asociativa y distributiva ahorran cuentas: agrupa fracciones con igual denominador, o factoriza un factor común antes de sumar.",
      visual: {
        type: "lines",
        lines: [
          "Distributiva:  1/3 · 8 + 1/3 · 7",
          "= 1/3 · (8 + 7) = 1/3 · 15 = {{5}}",
        ],
      },
      eq: "a·b + a·c = a·(b + c)",
    },
    {
      say: "Recuerda las muñecas rusas de los números: naturales dentro de enteros, enteros dentro de racionales, y simplifica siempre antes de decidir en qué caja vive un número.",
      visual: {
        type: "list",
        title: "Las Muñecas Rusas de los Números",
        items: [
          "📦 Inclusión: ℕ (naturales) ⊂ ℤ (enteros) ⊂ ℚ (racionales).",
          "🎯 Simplifica las fracciones antes de buscar su conjunto más pequeño.",
          "💡 Agrupa y usa la distributiva para simplificar cálculos mentales.",
        ],
      },
      eq: "",
    },
  ],
};
