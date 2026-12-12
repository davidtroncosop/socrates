// Metáfora: La Balanza Chueca y la Boca del Cocodrilo — el cocodrilo come al mayor, y un negativo lo da vuelta.
const line = (arrows, more = {}) => ({ type: "numberline", min: 0, max: 10, arrows, ...more });

export default {
  id: "inecuaciones",
  title: "Inecuaciones",
  grade: "7° Básico",
  beats: [
    {
      say: "Una inecuación es una desigualdad con una incógnita, como una balanza chueca donde un platillo pesa más que el otro. Para leer el signo sin confundirte, recuerda la boca del cocodrilo: la boca abierta siempre se come al número más grande.",
      visual: {
        type: "cards",
        items: [
          { icon: "🐊", title: "Boca del cocodrilo", text: "7 > 4 (la boca abierta siempre apunta al mayor)" },
          { icon: "⚖️", title: "Balanza chueca", text: "No busca un solo valor, sino todo un grupo de soluciones" },
        ],
      },
      eq: "Mayor > menor   ·   menor < mayor",
    },
    {
      say: "En equis más tres mayor que siete, mantienes la inclinación haciendo lo mismo en los dos platos: resta tres a cada lado y queda equis mayor que cuatro.",
      visual: { type: "lines", lines: ["x + 3 > 7", "x + 3 [[− 3]] > 7 [[− 3]]", "x > {{4}}"] },
    },
    {
      say: "Su solución es un rayo infinito en la recta numérica: sirven cinco, seis, siete y todos los números mayores que cuatro.",
      visual: line([{ from: 4, to: 10, label: "x > 4", row: 0 }]),
      eq: "x > 4",
    },
    {
      say: "Cuidado con el borde: ¿sirve el cuatro? Cuatro más tres es siete, y siete no es mayor que siete. Sin rayita abajo, el borde queda abierto afuera; si trae rayita abajo, mayor o igual, el borde se pinta y sí entra.",
      visual: line([{ from: 4, to: 10, label: "x > 4 (4 fuera)", row: 0 }], { marker: 5 }),
      eq: "> o < : borde abierto ○   ·   ≥ o ≤ : borde pintado ●",
    },
    {
      say: "Y ojo con la regla de oro de las inecuaciones: si multiplicas o divides ambos lados por un número negativo, la boca del cocodrilo se da vuelta. En menos dos equis mayor que menos diez, al dividir por menos dos cambia a equis menor que cinco.",
      visual: {
        type: "lines",
        lines: [
          "−2x > −10",
          "Divides por [[−2]]  ⇒  🐊 ¡se da vuelta el signo!",
          "x {{<}} 5",
        ],
      },
      eq: "÷ negativo  ⇒  el signo se invierte",
    },
    {
      say: "Veamos un problema real: tienes tres mil pesos y cada helado cuesta quinientos. Quinientos equis menor o igual que tres mil da equis menor o igual que seis: puedes comprar hasta seis helados.",
      visual: { type: "lines", lines: ["500x ≤ 3.000", "x ≤ 3.000 ÷ 500", "x ≤ {{6}}"] },
    },
    {
      say: "Recuerda la balanza chueca y la boca del cocodrilo: la boca siempre come al mayor, revisa si la rayita incluye el borde, y si multiplicas o divides por un negativo, da vuelta el signo.",
      visual: {
        type: "list",
        title: "La Balanza Chueca",
        items: [
          "🐊 La boca del cocodrilo siempre se come al mayor.",
          "○ Sin rayita (> <) el borde queda fuera; ● con rayita (≥ ≤) entra.",
          "⚠️ Al multiplicar o dividir por negativo, ¡el signo se da vuelta!",
        ],
      },
    },
  ],
};
