// Metáfora: La Rueda de la Fortuna — tu altura al girar dibuja la ola del seno, entre −A y +A.
const ticks = [[0, "0°"], [90, "90°"], [180, "180°"], [270, "270°"], [360, "360°"]];

export default {
  id: "funciones-trigonometricas",
  title: "Funciones seno y coseno",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina subirte a una rueda de la fortuna: mientras giras, tu altura sube, llega arriba, baja y vuelve a subir dibujando la ola del seno.",
      visual: { type: "curve", f: { kind: "sin", A: 1 }, window: [0, 720, -1.5, 1.5], xLabels: ticks },
    },
    {
      say: "En una rueda de radio uno, el seno oscila entre menos uno y uno: a noventa grados estás arriba en uno; a doscientos setenta, abajo en menos uno.",
      visual: { type: "curve", f: { kind: "sin", A: 1 }, window: [0, 360, -1.5, 1.5], xLabels: ticks, points: [[90, 1, "1"], [270, -1, "−1"]] },
    },
    {
      say: "Si agrandas la rueda multiplicando por tres, la ola sube hasta tres y baja hasta menos tres. Ese factor A es la amplitud.",
      visual: { type: "curve", f: { kind: "sin", A: 3 }, window: [0, 360, -4, 4], xLabels: ticks, hlines: [[3, "3"], [-3, "−3"]] },
      eq: "f(x) = 3 · sen(x)",
    },
    {
      say: "Si sumas cinco, como en una marea de dos seno de t más cinco, toda la rueda sube cinco unidades: la altura máxima es cinco más dos, siete, y la mínima cinco menos dos, tres.",
      visual: { type: "curve", f: { kind: "sin", A: 2, D: 5 }, window: [0, 360, 0, 8], xLabels: ticks, hlines: [[7, "7"], [3, "3"]] },
      eq: "h(t) = 2 · sen(t) + 5",
    },
    {
      say: "El período es cuánto tarda una vuelta completa. Seno de dos equis gira el doble de rápido, así que completa la ola cada ciento ochenta grados, nunca cada setecientos veinte.",
      visual: { type: "curve", f: { kind: "sin", A: 1, B: 2 }, window: [0, 360, -1.5, 1.5], xLabels: ticks },
      eq: "período: 360° ÷ 2 = 180°",
    },
    {
      say: "Recuerda la rueda de la fortuna: tu altura al girar dibuja la ola del seno entre menos A y más A; el número de adelante es la amplitud, el que se suma eleva la curva y el de adentro divide el período.",
      visual: {
        type: "list",
        title: "La Rueda de la Fortuna",
        items: ["🎡 Dibuja la ola del seno entre −A y +A.", "↕️ A · sen(x): amplitud A.", "⬆️ + D: sube o baja el centro.", "⏱️ sen(Bx): período 360° ÷ B."],
      },
      eq: "",
    },
  ],
};
