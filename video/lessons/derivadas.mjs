// Metáfora: El Velocímetro — la derivada marca la rapidez instantánea: en xⁿ baja el exponente y resta 1.
export default {
  id: "derivadas",
  title: "Derivadas",
  grade: "Electivo",
  beats: [
    {
      say: "Piensa en el velocímetro de un auto: no muestra cuántos kilómetros llevas, sino qué tan rápido cambias justo en este instante. Eso mismo marca la derivada.",
      visual: { type: "cards", items: [{ icon: "🚗", title: "El Velocímetro", text: "Qué tan rápido cambia, justo en un punto" }] },
    },
    {
      say: "En el gráfico de una curva, la lectura del velocímetro es la pendiente de la recta que apenas la roza en ese punto: la recta tangente.",
      visual: { type: "curve", f: { kind: "pow", n: 2 }, window: [-1, 5, -2, 16], tangent: { x: 3, slope: 6 } },
      eq: "f(x) = x²",
    },
    {
      say: "La regla rápida para equis elevado a ene: baja el exponente multiplicando y réstale uno. La derivada de equis al cuadrado es dos equis, así que en tres el velocímetro marca seis.",
      visual: { type: "lines", lines: ["(xⁿ)' = n · xⁿ⁻¹", "(x²)' = 2x", "en x = 3: {{6}}"] },
      eq: "",
    },
    {
      say: "Y si un número está solo, como el dos en cinco equis más dos, no cambia jamás: el velocímetro marca cero. Por eso la derivada de cinco equis más dos es cinco.",
      visual: { type: "lines", lines: ["(5x + 2)' = 5 + 0", "= {{5}}"] },
    },
    {
      say: "Ojo con no confundir posición con velocidad: en equis al cuadrado, la altura efe de tres es nueve, pero el velocímetro, la derivada en tres, marca seis.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "f(3) ≠ f'(3)", text: "f(3) = 9 · f'(3) = 6" }] },
    },
    {
      say: "Recuerda el velocímetro: la derivada marca la rapidez instantánea y la pendiente en un punto; en equis elevado a ene baja el exponente y resta uno, y un número solo siempre deriva a cero.",
      visual: {
        type: "list",
        title: "El Velocímetro",
        items: ["🚗 Marca la rapidez instantánea (pendiente).", "⬇️ En xⁿ baja el exponente y resta 1: n · xⁿ⁻¹.", "0️⃣ Un número solo no cambia: derivada = 0."],
      },
    },
  ],
};
