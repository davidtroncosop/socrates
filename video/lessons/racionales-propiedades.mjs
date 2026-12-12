// Metáfora: Las Muñecas Rusas de los Números — ℕ ⊂ ℤ ⊂ ℚ; simplifica siempre antes de clasificar.
export default {
  id: "racionales-propiedades",
  title: "Tipos de número y propiedades",
  grade: "1° Medio",
  beats: [
    {
      say: "Los conjuntos numéricos son cajas que encajan como muñecas rusas una dentro de otra: los naturales sirven para contar desde el uno; los enteros agregan el cero y los negativos; y los racionales son todos los que se pueden escribir como fracción de enteros, incluyendo decimales finitos y periódicos.",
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
      say: "Cada operación nos empuja a una muñeca más grande. Si restas tres menos siete, sales de los naturales y entras a los enteros con menos cuatro. Si divides tres en cuatro, entras a los racionales con cero coma setenta y cinco.",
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
      say: "Ojo con la trampa de los disfraces: menos doce cuartos viene disfrazado de fracción, pero al dividir da menos tres exacto, así que su caja más pequeña es la de los enteros. Nunca clasifiques un número antes de simplificarlo.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "−12/4", count: 1, label: "Disfraz" },
          { op: "=" },
          { tile: "−3", count: 1, label: "Entero (ℤ)" },
        ],
      },
      eq: "⚠️ Simplifica antes de clasificar: −12/4 = {{−3}} (ℤ)",
    },
    {
      say: "Dentro de los racionales, las propiedades asociativa y distributiva ahorran trabajo: puedes factorizar un tercio repetido en un tercio por ocho más un tercio por siete, sumar ocho más siete igual quince, y un tercio de quince da cinco al instante.",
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
      say: "Recuerda las muñecas rusas de los números: naturales dentro de enteros, enteros dentro de racionales; quítale siempre el disfraz simplificando antes de clasificar, y usa la distributiva para calcular más rápido.",
      visual: {
        type: "list",
        title: "Las Muñecas Rusas de los Números",
        items: [
          "🪆 Muñecas rusas: ℕ (naturales) ⊂ ℤ (enteros) ⊂ ℚ (racionales).",
          "⚠️ Quita el disfraz: simplifica fracciones antes de clasificar (−12/4 = −3 ∈ ℤ).",
          "💡 Usa la propiedad distributiva a·b + a·c = a·(b + c) para simplificar.",
        ],
      },
      eq: "",
    },
  ],
};
