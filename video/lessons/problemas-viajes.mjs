// Metáfora: El Bus de Bloques por Hora — a 60 km/h avanzas un bloque de 60 km por hora: cuenta bloques.
export default {
  id: "problemas-viajes",
  title: "Problemas: viajes y horarios",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina un bus de bloques por hora viajando por la carretera: si va a ochenta kilómetros por hora, en cada hora exacta avanza un bloque completo de ochenta kilómetros.",
      visual: { type: "cards", items: [{ icon: "🚌", title: "El Bus de Bloques por Hora", text: "A 80 km/h avanza 1 bloque de 80 km cada hora" }] },
    },
    {
      say: "Para saber cuánto avanza en tres horas, cuenta tres bloques de ochenta: ochenta por tres son doscientos cuarenta kilómetros. Distancia es velocidad por tiempo.",
      visual: { type: "lines", lines: ["distancia = velocidad · tiempo", "80 · 3 = {{240 km}}"] },
    },
    {
      say: "Y al revés: en un viaje de trescientos kilómetros con bloques de cien kilómetros por hora, divides trescientos en cien y caben exactos tres bloques, o sea tres horas.",
      visual: { type: "lines", lines: ["tiempo = distancia ÷ velocidad", "300 ÷ 100 = {{3 h}}"] },
    },
    {
      say: "Para calcular la hora de llegada, suma horas con horas y minutos con minutos. Si el bus sale a las catorce treinta y viaja dos horas cuarenta y cinco minutos:",
      visual: { type: "lines", lines: ["Sale: 14:30", "Dura: 2 h 45 min"] },
    },
    {
      say: "Catorce más dos son dieciséis horas, y treinta más cuarenta y cinco son setenta y cinco minutos. Ojo: el reloj no llega a cien, cada sesenta minutos forma una hora, así que setenta y cinco minutos son una hora y quince: llega a las diecisiete quince.",
      visual: { type: "lines", lines: ["14 + 2 = 16 h", "30 + 45 = 75 min = [[1 h 15 min]]", "Llega: {{17:15}}"] },
    },
    {
      say: "Recuerda el bus de bloques por hora: cada hora avanza un bloque igual a la velocidad, así que distancia es velocidad por tiempo, tiempo es distancia dividido en velocidad, y en horarios cada sesenta minutos forman una hora.",
      visual: {
        type: "list",
        title: "El Bus de Bloques por Hora",
        items: ["🚌 Cuenta bloques por hora: distancia = velocidad · tiempo.", "⏱️ Para horas: tiempo = distancia ÷ velocidad.", "🕒 En horarios, cada 60 minutos pasan a 1 hora (nunca 100)."],
      },
    },
  ],
};
