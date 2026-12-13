// Metáfora: La Cuota Chica, el Precio Grande — multiplica la cuota por el número de cuotas: ese es tu costo real.
export default {
  id: "credito",
  title: "El costo de un crédito",
  grade: "4° Medio",
  beats: [
    {
      say: "Cuidado con la trampa de la cuota chica y el precio grande: te prestan cien mil pesos y parece cómodo pagar doce cuotas de diez mil. ¿Cuánto terminas pagando realmente?",
      visual: { type: "lines", lines: ["Recibes: $100.000", "Pagas: 12 · $10.000"] },
    },
    {
      say: "Usa este truco mental: imagina cada cuota como un ladrillo que apilas hasta ver la torre completa. Al multiplicar doce por diez mil ves el precio grande: pagas ciento veinte mil. Lo que pagaste de más, veinte mil, es el costo del crédito.",
      visual: { type: "lines", lines: ["Pagas: $120.000", "Recibiste: $100.000", "Costo: {{$20.000}}"] },
    },
    {
      say: "En porcentaje, veinte mil sobre cien mil significa que pagaste un veinte por ciento extra por el préstamo.",
      eq: "20.000 ÷ 100.000 = 20 %",
    },
    {
      say: "Para comparar dos créditos sin dejarte engañar por la cuota chica se usa la CAE, la carga anual equivalente, que junta intereses y gastos en un solo porcentaje.",
      visual: { type: "bars", ymax: 40, ystep: 10, bars: [{ label: "Banco A", values: [28] }, { label: "Tienda B", values: [35] }] },
      eq: "",
    },
    {
      say: "Menor CAE significa crédito más barato. Aquí conviene el banco A, con veintiocho por ciento frente a treinta y cinco.",
      visual: { type: "bars", ymax: 40, ystep: 10, highlight: 0, bars: [{ label: "Banco A", values: [28] }, { label: "Tienda B", values: [35] }] },
      eq: "Conviene: CAE 28 %",
    },
    {
      say: "Recuerda la cuota chica y el precio grande: multiplica siempre la cuota por el número de cuotas para ver tu costo real, réstale lo que recibiste y compara la CAE más baja.",
      visual: {
        type: "list",
        title: "La Cuota Chica, el Precio Grande",
        items: ["💳 Multiplica cuota × número de cuotas = costo real.", "➖ Resta lo prestado para ver cuánto pagas de más.", "📉 Entre dos créditos, conviene la menor CAE."],
      },
      eq: "",
    },
  ],
};
