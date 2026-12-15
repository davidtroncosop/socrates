// Metáfora: La Tangente y la Cuerda — entre tangente y cuerda en el borde, el ángulo también mide la mitad del arco.
export default {
  id: "angulo-semi-inscrito",
  title: "Ángulo semi-inscrito",
  grade: "3° Medio",
  beats: [
    {
      say: "Un ángulo semi-inscrito tiene su vértice justo sobre la circunferencia, pero en vez de estar formado por dos cuerdas, uno de sus lados es una cuerda y el otro es una recta tangente que roza el borde.",
      visual: {
        type: "inscribed",
        central: 124,
        show: ["central", "inscribed"],
      },
      eq: "Vértice en el borde · Tangente + Cuerda",
    },
    {
      say: "Imagina girar una de las cuerdas de un ángulo inscrito hasta que quede completamente acostada sobre la tangente: el vértice sigue en el borde, así que la regla no cambia. El ángulo semi-inscrito mide exactamente la mitad del arco que encierra entre la cuerda y la tangente.",
      visual: {
        type: "lines",
        lines: [
          "Arco entre cuerda y tangente = 124°",
          "Ángulo semi-inscrito = 124° ÷ 2 = {{62°}}",
        ],
      },
      eq: "α = arco ÷ 2 = {{62°}}",
    },
    {
      say: "De aquí salen dos consecuencias muy útiles: primero, si un ángulo inscrito y un ángulo semi-inscrito miran el mismo arco, miden exactamente lo mismo, sesenta y dos grados. Segundo, el ángulo del otro lado sobre la recta tangente es su suplementario: ciento ochenta menos sesenta y dos, ciento dieciocho grados.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Relación", "Fórmula", "Con arco de 124°"],
        rows: [
          ["Semi-inscrito", "{{arco ÷ 2}}", "62°"],
          ["Inscrito en mismo arco", "{{igual al semi-inscrito}}", "62°"],
          ["Ángulo del otro lado", "{{180° − α}}", "118°"],
        ],
      },
      eq: "62° + 118° = {{180°}}",
    },
    {
      say: "Ojo con la trampa clásica: no confundas la medida del arco con la del ángulo semi-inscrito. Si te dan el arco divides por dos; si te dan el ángulo y te piden el arco, multiplicas por dos.",
      visual: {
        type: "cards",
        items: [
          { icon: "➗", title: "Arco → ángulo", text: "Divide por 2: el ángulo en el borde es la mitad." },
          { icon: "✖️", title: "Ángulo → arco", text: "Multiplica por 2: el arco siempre es el doble." },
        ],
      },
      eq: "arco = 2 · α",
    },
    {
      say: "Recuerda la tangente y la cuerda: el ángulo semi-inscrito siempre vale la mitad del arco encerrado, mide igual que cualquier inscrito que mire ese mismo arco, y con su vecino sobre la tangente suma ciento ochenta grados.",
      visual: {
        type: "list",
        title: "La Tangente y la Cuerda",
        items: [
          "🌗 Semi-inscrito = arco ÷ 2 (misma regla que el inscrito).",
          "🔁 Si conoces el ángulo, el arco mide el doble.",
          "👀 Inscrito y semi-inscrito sobre el mismo arco son iguales.",
          "📏 Sobre la tangente, los dos ángulos vecinos suman 180°.",
        ],
      },
      eq: "",
    },
  ],
};
