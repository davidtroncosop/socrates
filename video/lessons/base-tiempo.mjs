// Metáfora: El Reloj de 60, Nunca de 100 — la hora es un círculo de 60 minutos
// y las duraciones se miden cruzando el puente de la hora en punto.
const bridge = (arrows) => ({
  type: "numberline",
  min: 40,
  max: 90,
  ticks: [45, 60, 85],
  tickLabels: { 45: "8:45", 60: "9:00", 85: "9:25" },
  arrows,
});

export default {
  id: "base-tiempo",
  title: "Medidas de tiempo",
  grade: "6° Básico",
  beats: [
    {
      say: "El tiempo mide cuánto dura un suceso o cuánto pasa entre dos instantes, usando horas, minutos y segundos. A diferencia de los metros, el tiempo nunca va de cien en cien, sino de sesenta en sesenta: en el círculo del reloj, una vuelta entera son sesenta minutos, media vuelta son treinta y un cuarto de vuelta son quince.",
      visual: { type: "sector", angle: 180, label: "Media vuelta = 0,5 h = 30 min" },
      eq: "1 h = {{60 min}}",
    },
    {
      say: "Por eso dos coma cinco horas son dos horas y treinta minutos, jamás dos horas y cincuenta minutos: medio reloj siempre vale treinta minutos.",
      visual: { type: "sector", angle: 90, label: "Un cuarto = 0,25 h = 15 min" },
      eq: "2,5 h = 2 h {{30 min}} (no 50 min)",
    },
    {
      say: "Para pasar horas completas a minutos, multiplica por sesenta: cuatro horas son cuatro vueltas de sesenta, doscientos cuarenta minutos.",
      visual: {
        type: "bar",
        total: "4 horas = 240 min",
        parts: 4,
        filled: 4,
        partLabel: "60 min",
        caption: "4 vueltas completas de 60 minutos",
      },
      eq: "4 h = 4 · 60 = {{240 min}}",
    },
    {
      say: "Para medir cuánto dura una actividad, cruza el puente de la hora en punto. De ocho cuarenta y cinco a nueve en punto faltan quince minutos, y de nueve a nueve veinticinco van veinticinco más: cuarenta minutos en total.",
      visual: bridge([
        { from: 45, to: 60, label: "+15 min", color: "#145ce6", row: 0 },
        { from: 60, to: 85, label: "+25 min", color: "#047857", row: 1 },
      ]),
      eq: "15 + 25 = {{40 min}}",
    },
    {
      say: "En formato de veinticuatro horas, después del mediodía sigues sumando doce: la una de la tarde son las trece horas, las cinco de la tarde son las diecisiete y las ocho de la noche, las veinte.",
      visual: {
        type: "table",
        headers: ["Hora de la tarde", "Cálculo", "Formato 24 h"],
        rows: [
          ["1 de la tarde", "1 + 12", "13:00"],
          ["5 de la tarde", "5 + 12", "{{17:00}}"],
          ["8 de la noche", "8 + 12", "20:00"],
        ],
        highlight: 1,
      },
      eq: "5 p. m. = 5 + 12 = {{17:00}}",
    },
    {
      say: "Recuerda el reloj de sesenta: cada hora tiene sesenta minutos, nunca cien; media hora son treinta minutos; y para calcular duraciones, apoya tu salto en la hora en punto.",
      visual: {
        type: "list",
        title: "El Reloj de 60, Nunca 100",
        items: [
          "🧭 1 hora = 60 minutos (0,5 h = 30 min; 0,25 h = 15 min).",
          "✖️ De horas a minutos: multiplica por 60.",
          "➕ Para medir duración, cruza primero por la hora en punto.",
          "🚫 Después del mediodía en formato 24 h, suma 12.",
        ],
      },
      eq: "",
    },
  ],
};
