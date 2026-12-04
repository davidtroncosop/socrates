// Metáfora: La Diagonal que No Calza — la diagonal de un cuadrado de lado 1 mide √2 y ninguna fracción la mide exacta.
export default {
  id: "irracionales",
  title: "Números irracionales",
  grade: "2° Medio",
  beats: [
    {
      say: "Dibuja un cuadrado de lado uno. Por Pitágoras, su diagonal mide raíz de uno más uno, es decir raíz de dos. Aunque es un largo real que puedes tocar, ninguna fracción la mide exacta.",
      visual: {
        type: "triangle",
        a: 1,
        b: 1,
        c: 1.41,
        show: ["tri"],
        labels: { a: "1", b: "1", c: "√2 ≈ 1,4142…" },
      },
      eq: "1² + 1² = 2  ⇒  diagonal = {{√2}}",
    },
    {
      say: "Los números irracionales como raíz de dos o pi tienen infinitos decimales que jamás se repiten en un patrón. Aun así, viven en un lugar exacto de la recta numérica.",
      visual: {
        type: "numberline",
        min: 0,
        max: 5,
        marker: 1.414,
        arrows: [{ from: 1, to: 2, label: "√2 está entre 1 y 2", color: "#145ce6", row: 0 }],
      },
      eq: "1 < {{√2}} < 2   (1² = 1,  2² = 4)",
    },
    {
      say: "¿Cómo ubicar rápido cualquier raíz en la recta? Compárala con cuadrados perfectos vecinos. Por ejemplo, raíz de veinte está entre raíz de dieciséis y raíz de veinticinco, o sea entre cuatro y cinco, un poco más cerca de cuatro.",
      visual: {
        type: "numberline",
        min: 2,
        max: 7,
        marker: 4.47,
        arrows: [{ from: 4, to: 5, label: "√16 < √20 < √25", color: "#047857", row: 0 }],
      },
      eq: "4 < {{√20}} < 5",
    },
    {
      say: "Y un truco clave: dos irracionales multiplicados pueden dar un número entero exacto. Raíz de tres por raíz de veintisiete se junta en raíz de ochenta y uno, que es nueve.",
      visual: {
        type: "lines",
        lines: [
          "√3 · √27 = √(3 · 27) = √81 = {{9}}",
          "Enteros entre √5 (≈ 2,2) y √20 (≈ 4,5):  {{3 y 4}} → 2 enteros",
        ],
      },
      eq: "√3 · √27 = {{9}}",
    },
    {
      say: "Recuerda la diagonal que no calza: raíz de dos es un largo real con infinitos decimales sin período; para estimar cualquier raíz, enciérrala entre dos cuadrados perfectos.",
      visual: {
        type: "list",
        title: "La Diagonal que No Calza",
        items: [
          "📐 Irracionales (√2, π): infinitos decimales sin período, no son fracción.",
          "🪜 Para estimar √n, busca los cuadrados perfectos justo abajo y arriba.",
          "✖️ Al multiplicar raíces: √a · √b = √(a · b).",
        ],
      },
      eq: "",
    },
  ],
};
