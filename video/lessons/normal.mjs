// Metáfora: La Campana de las Estaturas — en la campana, 68% queda a 1 desviación del promedio y 95% a 2.
const labels = ["150", "160", "170", "180", "190"];

export default {
  id: "normal",
  title: "Distribución normal",
  grade: "4° Medio",
  beats: [
    {
      say: "La distribución normal es una curva simétrica que describe datos agrupados alrededor de un promedio, con pocos casos en los extremos. Imagina medir la estatura de cientos de personas en tu colegio: se apilan como una campana perfecta.",
      visual: { type: "bell", labels },
    },
    {
      say: "En esta campana con promedio ciento setenta centímetros y desviación diez, el sesenta y ocho por ciento de la gente está a una desviación del promedio: entre ciento sesenta y ciento ochenta.",
      visual: { type: "bell", labels, band: 1, text: "68 %" },
    },
    {
      say: "Si abres a dos desviaciones del promedio, entre ciento cincuenta y ciento noventa centímetros, ya atrapas al noventa y cinco por ciento de las personas.",
      visual: { type: "bell", labels, band: 2, text: "95 %" },
    },
    {
      say: "Además la campana es perfectamente simétrica: exactamente el cincuenta por ciento queda sobre el promedio y el otro cincuenta por ciento abajo.",
      visual: { type: "bell", labels, half: true, text: "50 %" },
    },
    {
      say: "Para ubicar cualquier estatura usamos el valor zeta, que cuenta cuántas desviaciones te alejas del promedio. Ojo con el orden: siempre dato menos promedio, dividido en desviación. Para ciento noventa da zeta igual dos.",
      visual: { type: "lines", lines: ["z = (dato − promedio) ÷ desviación", "(190 − 170) ÷ 10 = {{2}}"] },
    },
    {
      say: "Recuerda la campana de las estaturas: el sesenta y ocho por ciento queda a una desviación del promedio y el noventa y cinco por ciento a dos; la campana es simétrica y zeta cuenta cuántas desviaciones te alejas.",
      visual: {
        type: "list",
        title: "La Campana de las Estaturas",
        items: ["🔔 ±1 desviación del promedio: 68 %.", "🔔 ±2 desviaciones del promedio: 95 %.", "📏 z = (dato − promedio) ÷ desviación."],
      },
    },
  ],
};
