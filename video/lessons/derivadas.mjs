// Metáfora: Zoom hasta que la Curva se Endereza — acércate a la curva hasta que parezca recta: su pendiente es la derivada.
export default {
  id: "derivadas",
  title: "Derivadas",
  grade: "Electivo",
  beats: [
    {
      say: "Toma una curva y acércate con una lupa a un punto. Mientras más te acercas, más se endereza: con suficiente zoom, parece una recta. La pendiente de esa recta es la derivada.",
      visual: { type: "cards", items: [{ icon: "🔍", title: "Zoom a la curva", text: "Con suficiente zoom, la curva parece una recta" }] },
    },
    {
      say: "Esa recta que aparece con el zoom es la que apenas roza la curva en ese punto: la recta tangente. Su pendiente dice qué tan rápido cambia la curva justo ahí, como el velocímetro de un auto.",
      visual: { type: "curve", f: { kind: "pow", n: 2 }, window: [-1, 5, -2, 16], tangent: { x: 3, slope: 6 } },
      eq: "f(x) = x²",
    },
    {
      say: "La regla rápida para equis elevado a ene: baja el exponente multiplicando y réstale uno. La derivada de equis al cuadrado es dos equis, así que en tres la pendiente es seis.",
      visual: { type: "lines", lines: ["(xⁿ)' = n · xⁿ⁻¹", "(x²)' = 2x", "en x = 3: {{6}}"] },
      eq: "",
    },
    {
      say: "Y si un número está solo, como el dos en cinco equis más dos, no cambia jamás: su gráfico es un suelo plano, de pendiente cero. Por eso la derivada de cinco equis más dos es cinco.",
      visual: { type: "lines", lines: ["(5x + 2)' = 5 + 0", "= {{5}}"] },
    },
    {
      say: "Ojo con no confundir posición con velocidad: en equis al cuadrado, la altura efe de tres es nueve, pero la pendiente, la derivada en tres, es seis.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "f(3) ≠ f'(3)", text: "f(3) = 9 · f'(3) = 6" }] },
    },
    {
      say: "Recuerda: haz zoom hasta que la curva se enderece; la pendiente de esa recta es la derivada. En equis elevado a ene, baja el exponente y réstale uno, y un número solo es un suelo plano: deriva a cero.",
      visual: {
        type: "list",
        title: "Zoom hasta que la Curva se Endereza",
        items: ["🔍 Con zoom la curva se endereza: su pendiente es la derivada.", "⬇️ En xⁿ baja el exponente y resta 1: n · xⁿ⁻¹.", "0️⃣ Un número solo no cambia: derivada = 0."],
      },
    },
  ],
};
