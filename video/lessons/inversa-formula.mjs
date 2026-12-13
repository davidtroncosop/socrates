// Metáfora: El Espejo de la Diagonal — la inversa es el reflejo en y = x: intercambia x e y, y despeja.
export default {
  id: "inversa-formula",
  title: "Fórmula de la función inversa",
  grade: "2° Medio",
  beats: [
    {
      say: "En el plano cartesiano, la función inversa es el reflejo exacto de la gráfica original sobre el espejo diagonal ye igual a equis.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        mirror: "diag",
        lines: [
          [2, 1, "#145ce6"],
          [0.5, -0.5, "#047857"],
        ],
        points: [
          [2, 5, "f: (2, 5)", "#145ce6"],
          [5, 2, "f⁻¹: (5, 2)", "#047857"],
        ],
      },
      eq: "(a, b) en f  ⇔  {{(b, a)}} en f⁻¹",
    },
    {
      say: "Por eso cada punto a coma be que pertenece a efe se convierte automáticamente en be coma a en la inversa: si dos coma cinco está en efe, cinco coma dos está en efe inversa.",
      visual: {
        type: "machine",
        reverse: true,
        input: "5",
        ops: [
          { tag: "1º − 1", name: "− 1", out: "4" },
          { tag: "2º ÷ 2", name: "÷ 2", out: "2" },
        ],
        label: "f(2) = 5  ⇒  f⁻¹(5) = 2",
      },
      eq: "f(2) = 5  ⇒  f⁻¹(5) = {{2}}",
    },
    {
      say: "Para encontrar la fórmula algebraica de la inversa en tres pasos: escribe ye igual dos equis más uno, intercambia equis con ye, y despeja la nueva ye. Ojo con la trampa: efe a la menos uno nunca significa uno dividido en efe, sino la función que deshace el camino al revés.",
      visual: {
        type: "lines",
        lines: [
          "1. Escribe:  y = 2x + 1",
          "2. Intercambia x ↔ y:  x = 2y + 1",
          "3. Despeja y:  f⁻¹(x) = {{(x − 1) ÷ 2}}",
        ],
      },
      eq: "f⁻¹(x) = {{(x − 1) ÷ 2}}",
    },
    {
      say: "También sirve con funciones con cuadrado en su rama positiva: si efe de equis es equis al cuadrado más tres para equis mayor o igual a cero, despejando equis queda raíz de ye menos tres.",
      visual: {
        type: "lines",
        lines: [
          "y = x² + 3  (x ≥ 0)",
          "x² = y − 3  →  f⁻¹(x) = {{√(x − 3)}}",
          "Ejemplo: f⁻¹(12) = √(12 − 3) = {{3}}",
        ],
      },
      eq: "f⁻¹(12) = √9 = {{3}}",
    },
    {
      say: "Recuerda el espejo de la diagonal: la función inversa refleja todo sobre la recta ye igual a equis; intercambia equis con ye y despeja.",
      visual: {
        type: "list",
        title: "El Espejo de la Diagonal",
        items: [
          "🪞 Gráficamente, f⁻¹ es el reflejo de f sobre y = x.",
          "🔄 Si (a, b) está en f, entonces (b, a) está en f⁻¹.",
          "⚙️ Fórmula: escribe y = f(x), cambia x ↔ y y despeja y.",
          "⚠️ Cuidado: f⁻¹(x) es la función inversa, nunca 1 / f(x).",
        ],
      },
      eq: "",
    },
  ],
};
