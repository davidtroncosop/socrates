// Metáfora: Bajo el Piso 0 se Da Vuelta — bajar pisos divide: (2/3)⁻¹ es 1 ÷ 2/3 = 3/2.
export default {
  id: "potencias-racionales",
  title: "Potencias de base racional",
  grade: "1° Medio",
  beats: [
    {
      say: "Una potencia de base racional consiste en multiplicar una fracción por sí misma tantas veces como indica el exponente. Imagina la fracción dentro de un ascensor: cuando el paréntesis la protege, el exponente positivo entra arriba y abajo a la vez, así que dos tercios al cubo es dos al cubo partido en tres al cubo: ocho veintisieteavos.",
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
      say: "¿Y qué pasa si el exponente es negativo? Bajo el piso cero, bajar pisos divide: la fracción se da vuelta, pasa a tres medios, y el número nunca se vuelve negativo.",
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
        badgeTitle: "Bajo el piso 0 se da vuelta",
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
      say: "Cuidado con dos trampas: sin paréntesis, dos tercios al cuadrado solo eleva el dos de arriba; y con exponente negativo, volteas la fracción pero nunca cambias el signo del resultado.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Paréntesis y signo", text: "(2/3)² = 4/9 ≠ 2²/3 · (2/3)⁻² = +9/4, nunca negativo" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda: bajo el piso cero se da vuelta. Un exponente negativo baja pisos, y bajar pisos divide: la fracción se da vuelta, pero el número nunca cambia de signo. Después elevas arriba y abajo con el exponente positivo.",
      visual: {
        type: "list",
        title: "Bajo el Piso 0 se Da Vuelta",
        items: [
          "🔄 (a/b)⁻ⁿ = (b/a)ⁿ (voltea la fracción y nunca cambia el signo).",
          "🚀 (a/b)ⁿ = aⁿ / bⁿ (con paréntesis eleva arriba y abajo).",
          "1️⃣ Cualquier fracción distinta de cero elevada a 0 vale 1.",
        ],
      },
      eq: "",
    },
  ],
};
