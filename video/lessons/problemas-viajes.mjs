// Metáfora: El Bus de Bloques por Hora — cada hora de viaje suma un tramo fijo
// de kilómetros sobre la carretera, y los horarios giran en reloj de 60 minutos.
export default {
  id: "problemas-viajes",
  title: "Problemas: viajes y horarios",
  grade: "7° Básico",
  beats: [
    {
      say: "Un auto viaja a setenta kilómetros por hora: en cada hora completa avanza un bloque exacto de setenta kilómetros sobre la carretera. En cuatro horas encadena cuatro bloques: doscientos ochenta kilómetros.",
      visual: {
        type: "numberline",
        min: 0,
        max: 280,
        step: 70,
        arrows: [
          { from: 0, to: 70, label: "1 h", color: "#145ce6", row: 0 },
          { from: 70, to: 140, label: "2 h", color: "#145ce6", row: 1 },
          { from: 140, to: 210, label: "3 h", color: "#145ce6", row: 0 },
          { from: 210, to: 280, label: "4 h", color: "#145ce6", row: 1 },
        ],
      },
      eq: "70 km/h · 4 h = {{280 km}}",
    },
    {
      say: "En un gráfico de distancia contra tiempo, la velocidad es la escalera que sube setenta kilómetros por cada hora. Por eso la distancia siempre es velocidad por tiempo.",
      visual: {
        type: "chart",
        m: 70,
        n: 0,
        xmax: 4,
        ymax: 280,
        ystep: 70,
        xLabel: "horas",
        yLabel: "km",
        points: [0, 1, 2, 3, 4],
        stairs: true,
        line: true,
        highlight: 4,
      },
      eq: "distancia = velocidad · tiempo",
    },
    {
      say: "Para encontrar el tiempo, preguntas cuántos bloques caben. Si un bus recorre doscientos cuarenta kilómetros a ochenta por hora, caben tres bloques exactos de ochenta: el viaje dura tres horas.",
      visual: {
        type: "numberline",
        min: 0,
        max: 240,
        step: 80,
        arrows: [
          { from: 0, to: 80, label: "1 h", color: "#047857", row: 0 },
          { from: 80, to: 160, label: "2 h", color: "#047857", row: 1 },
          { from: 160, to: 240, label: "3 h", color: "#047857", row: 0 },
        ],
      },
      eq: "240 ÷ 80 = {{3 h}}",
    },
    {
      say: "En los horarios, recuerda que cada sesenta minutos forman una hora. Un tren sale a las trece cuarenta y viaja una hora y treinta y cinco minutos: sumando la hora llegas a las catorce cuarenta.",
      visual: {
        type: "lines",
        lines: ["Sale: 13:40  ·  Dura: 1 h 35 min", "Horas: 13:40 + 1 h = 14:40", "Minutos: 40 + 35 = [[75 min]]"],
      },
      eq: "",
    },
    {
      say: "Pero setenta y cinco minutos se pasan de sesenta: sesenta minutos completan otra hora entera y sobran quince minutos. De las catorce cuarenta pasas a las quince quince. Ojo con la trampa: nunca sumes los minutos como si una hora tuviera cien, ni mezcles kilómetros por hora con minutos sin convertir.",
      visual: {
        type: "bar",
        total: "75 minutos = 1 hora + 15 min",
        parts: 5,
        filled: 4,
        partLabel: "15 min",
        caption: "4 bloques = 60 min (1 hora) · sobra 1 bloque (15 min)",
      },
      eq: "14:40 + 35 min = {{15:15}}",
    },
    {
      say: "Recuerda el bus de bloques por hora: distancia es velocidad por tiempo, tiempo es distancia dividido en velocidad, y en los horarios cada sesenta minutos suman una hora nueva.",
      visual: {
        type: "list",
        title: "El Bus de Bloques por Hora",
        items: [
          "🚀 Distancia = velocidad · tiempo (bloques de 1 hora).",
          "📏 Tiempo = distancia ÷ velocidad (cuántos bloques caben).",
          "🧭 En horarios: cada 60 minutos completan 1 hora (no 100).",
          "🔁 Revisa al final si las unidades y la hora tienen sentido.",
          "⚠️ Ojo con la trampa: nunca trates la hora como de 100 minutos ni mezcles horas con minutos.",
        ],
      },
      eq: "",
    },
  ],
};
