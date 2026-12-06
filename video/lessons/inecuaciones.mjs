// Metáfora: La Balanza Chueca — una desigualdad no tiene un solo valor: su solución es un rayo infinito.
const line = (arrows, more = {}) => ({ type: "numberline", min: 0, max: 10, arrows, ...more });

export default {
  id: "inecuaciones",
  title: "Inecuaciones",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina una balanza chueca donde un platillo pesa más que el otro. Mientras una ecuación busca equilibrio exacto, una inecuación usa mayor o menor y no tiene un solo valor como respuesta.",
      visual: { type: "cards", items: [{ icon: "⚖️", title: "> mayor que, < menor que", text: "Una inecuación tiene muchas respuestas" }] },
    },
    {
      say: "En equis más tres mayor que siete, mantienes la inclinación haciendo lo mismo en los dos platos: resta tres a cada lado y queda equis mayor que cuatro.",
      visual: { type: "lines", lines: ["x + 3 > 7", "x + 3 [[− 3]] > 7 [[− 3]]", "x > {{4}}"] },
    },
    {
      say: "Como es una balanza chueca, su solución es un rayo infinito en la recta: sirven cinco, seis, siete y todos los números mayores que cuatro.",
      visual: line([{ from: 4, to: 10, label: "x > 4", row: 0 }]),
      eq: "x > 4",
    },
    {
      say: "Cuidado con el borde: ¿sirve el cuatro? Cuatro más tres es siete, y siete no es mayor que siete. El cuatro queda fuera y el menor entero es cinco.",
      visual: line([{ from: 4, to: 10, label: "x > 4", row: 0 }], { marker: 5 }),
      eq: "4 + 3 = 7 ✗   5 + 3 = 8 ✓",
    },
    {
      say: "Si el signo trae una rayita abajo, mayor o igual, entonces el borde sí entra en la solución.",
      visual: { type: "lines", lines: ["x ≥ 8", "8 sirve ✓"] },
      eq: "",
    },
    {
      say: "Tienes tres mil pesos y cada helado cuesta quinientos. Quinientos equis menor o igual que tres mil da equis menor o igual que seis: puedes comprar hasta seis helados.",
      visual: { type: "lines", lines: ["500x ≤ 3.000", "x ≤ 3.000 ÷ 500", "x ≤ {{6}}"] },
    },
    {
      say: "Recuerda la balanza chueca: haz lo mismo en los dos lados, ten presente que una desigualdad no tiene un solo valor sino un rayo infinito, y revisa siempre si el borde sirve.",
      visual: {
        type: "list",
        title: "La Balanza Chueca",
        items: ["⚖️ Haz lo mismo en los dos lados.", "➡️ Su solución es un rayo infinito.", "🔍 Revisa siempre si el borde sirve."],
      },
    },
  ],
};
