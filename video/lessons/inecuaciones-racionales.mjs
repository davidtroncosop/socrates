// Metáfora: La Balanza Invertida — si multiplicas o divides por un negativo, da vuelta el signo de desigualdad.
export default {
  id: "inecuaciones-racionales",
  title: "Inecuaciones con fracciones y decimales",
  grade: "8° Básico",
  beats: [
    {
      say: "Una inecuación es una desigualdad con incógnita que busca todos los valores que la hacen verdadera. Imagina una balanza inclinada con fracciones en sus platillos: para borrar las fracciones sin cambiar hacia dónde se inclina, multiplica ambos lados por el mínimo común múltiplo positivo.",
      visual: {
        type: "lines",
        lines: [
          "x/3 + 2 > 5",
          "Resta 2:  x/3 > 3",
          "Multiplica por [[+3]]:  x > {{9}}  (menor entero: 10)",
        ],
      },
      eq: "x > {{9}}",
    },
    {
      say: "En la recta numérica, equis mayor estricto que nueve no incluye al nueve, así que el menor entero que cumple es diez. Si dice mayor o igual, sí incluye al borde.",
      visual: {
        type: "numberline",
        min: 5,
        max: 15,
        marker: 10,
        arrows: [{ from: 9, to: 15, label: "x > 9 (menor entero = 10)", color: "#047857", row: 0 }],
      },
      eq: "> no incluye borde  ·  ≥ sí incluye borde",
    },
    {
      say: "Ahora viene la regla de oro de la balanza invertida: si multiplicas o divides por un número negativo, el signo de desigualdad se da vuelta al instante.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚖️", title: "Negativo invierte el signo", text: "−x/2 > 4  →  multiplica por (−2)  →  x < −8" },
        ],
      },
      eq: "−x/2 > 4  ⇒  {{x < −8}}",
    },
    {
      say: "Mira por qué ocurre: dos es menor que cinco, pero al multiplicar por menos uno, menos dos es mayor que menos cinco. El orden en la recta se refleja.",
      visual: {
        type: "numberline",
        min: -6,
        max: 6,
        arrows: [
          { from: 2, to: 5, label: "2 < 5", color: "#145ce6", row: 0 },
          { from: -2, to: -5, label: "−2 > −5 (se invierte)", color: "#dc2626", row: 1 },
        ],
      },
      eq: "2 < 5   pero   {{−2 > −5}}",
    },
    {
      say: "Recuerda la balanza invertida: borra fracciones multiplicando por el mínimo común múltiplo positivo, y cada vez que multipliques o dividas por un negativo, da vuelta el signo de desigualdad.",
      visual: {
        type: "list",
        title: "La Balanza Invertida",
        items: [
          "⚖️ Multiplica por el MCM positivo para eliminar fracciones o decimales.",
          "🔄 Multiplicar o dividir por un negativo da vuelta el signo (< a >).",
          "🎯 Revisa si el signo incluye el borde (≥, ≤) o es estricto (>, <).",
        ],
      },
      eq: "",
    },
  ],
};
