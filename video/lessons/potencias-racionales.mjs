// Metáfora: La Fracción que se da Vuelta — el exponente negativo da vuelta la fracción.
export default {
  id: "potencias-racionales",
  title: "Potencias de base racional",
  grade: "1° Medio",
  beats: [
    {
      say: "Cuando elevas una fracción encerrada en paréntesis, el exponente entra tanto arriba como abajo. Por ejemplo, dos tercios al cubo es dos al cubo partido por tres al cubo: ocho veintisieteavos.",
      visual: {
        type: "powerladder",
        base: "2/3",
        direction: "up",
        steps: [
          { expr: "(2/3)³", val: "8 / 27" },
          { expr: "(2/3)²", val: "4 / 9" },
          { expr: "(2/3)¹", val: "2 / 3" },
          { expr: "(2/3)⁰", val: "1" },
        ],
        focus: 0,
        badgeTitle: "Arriba y abajo",
        badge: "(a/b)ⁿ = aⁿ / bⁿ",
      },
      eq: "(2/3)³ = 2³ / 3³ = {{8/27}}",
    },
    {
      say: "¿Y qué pasa si el exponente es negativo? Aquí viene la voltereta: el signo menos en el exponente da vuelta la fracción y se vuelve positivo.",
      visual: {
        type: "powerladder",
        base: "2/3",
        direction: "down",
        steps: [
          { expr: "(2/3)¹", val: "2 / 3" },
          { expr: "(2/3)⁰", val: "1" },
          { expr: "(2/3)⁻¹", val: "3 / 2" },
          { expr: "(2/3)⁻²", val: "(3/2)² = 9/4" },
        ],
        focus: 3,
        badgeTitle: "Voltereta",
        badge: "(a/b)⁻ⁿ = (b/a)ⁿ",
      },
      eq: "(2/3)⁻² = (3/2)² = {{9/4}}",
    },
    {
      say: "Las mismas leyes de exponentes siguen valiendo: si multiplicas potencias de igual base sumas exponentes, y si elevas una potencia a otra potencia multiplicas los exponentes.",
      visual: {
        type: "lines",
        lines: [
          "(1/2)⁵ · (1/2)⁻² = (1/2)³ = {{1/8}}",
          "((4/3)⁻¹)² = (4/3)⁻² = (3/4)² = {{9/16}}",
        ],
      },
      eq: "((4/3)⁻¹)² = {{9/16}}",
    },
    {
      say: "Cuidado con los paréntesis: dos tercios al cuadrado con paréntesis eleva ambos números y da cuatro novenos; sin paréntesis, solo eleva el dos de arriba.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Paréntesis obligatorios", text: "(2/3)² = 4/9   ≠   2²/3 = 4/3" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda la fracción que se da vuelta: con exponente positivo eleva numerador y denominador; con exponente negativo, invierte primero la fracción y calcula con exponente positivo.",
      visual: {
        type: "list",
        title: "La Fracción que se da Vuelta",
        items: [
          "🚀 (a/b)ⁿ = aⁿ / bⁿ (el exponente entra arriba y abajo).",
          "🔄 (a/b)⁻ⁿ = (b/a)ⁿ (invierte la fracción y quita el menos).",
          "1️⃣ Cualquier fracción distinta de cero elevada a 0 vale 1.",
        ],
      },
      eq: "",
    },
  ],
};
