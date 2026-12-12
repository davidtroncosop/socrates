// Metáfora: Zoom hasta que la Curva se Endereza — la derivada es el velocímetro instantáneo: la pendiente de la recta tangente.
export default {
  id: "derivadas",
  title: "Derivadas",
  grade: "Electivo",
  beats: [
    {
      say: "La derivada de una función es la pendiente instantánea de la curva en un punto, igual que el velocímetro de un auto. Toma una curva y hazle zoom con una lupa: mientras más te acercas, más se endereza hasta parecer una recta; la pendiente de esa recta es la derivada.",
      visual: { type: "cards", items: [{ icon: "🔍", title: "Zoom + Velocímetro", text: "Con suficiente zoom la curva se endereza: su pendiente es la derivada" }] },
      eq: "f'(x) = pendiente instantánea en x",
    },
    {
      say: "Esa recta que aparece con el zoom es la recta tangente, la que apenas roza la curva en un punto. En equis al cuadrado, al hacer zoom en equis igual tres, la pendiente instantánea vale seis.",
      visual: { type: "curve", f: { kind: "pow", n: 2 }, window: [-1, 5, -2, 16], tangent: { x: 3, slope: 6 } },
      eq: "f(x) = x²  →  pendiente en x = 3 es {{6}}",
    },
    {
      say: "Para derivar potencias en un segundo, guarda el truco «baja y resta uno»: en equis elevado a ene, el exponente baja multiplicando adelante y arriba le restas uno. Así la derivada de equis al cuadrado es dos equis, y en equis igual tres da seis.",
      visual: { type: "lines", lines: ["⬇️ Baja el exponente y réstale 1:  (xⁿ)' = n · xⁿ⁻¹", "(x²)' = 2x", "En x = 3:  f'(3) = 2 · 3 = {{6}}"] },
      eq: "(xⁿ)' = {{n · xⁿ⁻¹}}",
    },
    {
      say: "Y si un número está solo, sin equis, como el dos en cinco equis más dos, su gráfico es un suelo totalmente plano horizontal que no sube ni baja: su pendiente es cero. Por eso todo número solo deriva a cero, y la derivada de cinco equis más dos es cinco.",
      visual: { type: "curve", f: { kind: "lin", m: 0, b: 2 }, window: [-1, 5, -1, 5], tangent: { x: 2, slope: 0 } },
      eq: "(constante)' = 0   ⇒   (5x + 2)' = {{5}}",
    },
    {
      say: "Cuidado con la trampa más frecuente: nunca confundas altura con velocidad. En equis al cuadrado, la altura efe de tres es tres al cuadrado igual nueve, pero la velocidad de cambio, la derivada efe prima de tres, es seis.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Altura ≠ Velocidad", text: "f(3) = 9 (posición en la curva)  ·  f'(3) = 6 (pendiente justo ahí)" }] },
      eq: "f(3) = 9   ≠   f'(3) = {{6}}",
    },
    {
      say: "Recuerda el zoom y el velocímetro: la derivada es la pendiente instantánea de la curva; en equis elevado a ene aplica baja y resta uno, un número solo es suelo plano con derivada cero, y nunca confundas la altura f de equis con la pendiente f prima.",
      visual: {
        type: "list",
        title: "Zoom hasta que la Curva se Endereza",
        items: [
          "🔍 Derivada = pendiente de la recta tangente (velocímetro).",
          "⬇️ Truco en xⁿ: baja el exponente y réstale 1 → n · xⁿ⁻¹.",
          "0️⃣ Un número solo es suelo plano: derivada = 0.",
          "⚠️ No confundas altura f(3) = 9 con pendiente f'(3) = 6.",
        ],
      },
    },
  ],
};
