// Metáfora: La Ruleta que se Calma — con pocos giros salta; con muchos se estabiliza, pero la ruleta nunca recuerda.
const RESULTS = "CSCCSCSCCSCCSCSCCSCS"; // 12 caras de 20

export default {
  id: "probabilidad-experimental",
  title: "Probabilidad y frecuencias",
  grade: "7° Básico",
  beats: [
    {
      say: "La probabilidad experimental mide qué tan probable es un evento a partir de resultados reales, dividiendo las veces que ocurrió por el total de ensayos. Imagina una ruleta que se calma como un péndulo: con pocos giros salta para todos lados, pero con muchos intentos se estabiliza. Probemos lanzando una moneda veinte veces.",
      visual: { type: "freq", results: RESULTS, reveal: 0 },
    },
    {
      say: "Estos fueron los veinte resultados: C para cara y S para sello.",
      visual: { type: "freq", results: RESULTS, reveal: 20 },
    },
    {
      say: "Salió cara doce veces de veinte.",
      visual: { type: "freq", results: RESULTS, reveal: 20, highlight: "C", fraction: "12 caras de 20" },
    },
    {
      say: "La frecuencia relativa divide las veces que salió por el total de intentos: doce dividido en veinte da cero coma seis, o sea el sesenta por ciento.",
      visual: { type: "freq", results: RESULTS, reveal: 20, highlight: "C", fraction: "12 / 20 = 0,6 = 60 %" },
    },
    {
      say: "Pero ojo con la trampa del azar: ni la moneda ni la ruleta recuerdan lo que salió antes. Que hayan salido varias caras seguidas no hace más probable que la próxima sea sello.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "La ruleta nunca recuerda", text: "Lo que salió antes no cambia el próximo lanzamiento" }] },
    },
    {
      say: "Con pocos giros la frecuencia salta lejos del cincuenta por ciento, pero al repetir cientos de veces la ruleta se calma y la frecuencia relativa se acerca a la probabilidad real.",
      visual: { type: "cards", items: [{ icon: "🎡", title: "La Ruleta que se Calma", text: "Con pocos giros salta; con muchos intentos se estabiliza" }] },
    },
    {
      say: "Otro ejemplo: en sesenta lanzamientos de un dado salen doce seis. Doce dividido en sesenta da cero coma dos.",
      visual: { type: "lines", lines: ["60 lanzamientos de dado · 12 veces sale 6", "12 / 60 = 0,2"], size: 68 },
    },
    {
      say: "Y si en ochenta giros de una ruleta, veinte terminan en azul: veinte dividido en ochenta es cero coma veinticinco, es decir, veinticinco por ciento.",
      visual: { type: "lines", lines: ["80 giros · 20 terminan en azul", "20 / 80 = 0,25 = 25 %"], size: 68 },
    },
    {
      say: "Recuerda la ruleta que se calma: la frecuencia relativa es veces que ocurrió dividido en el total; con pocos giros salta, con muchos se estabiliza, pero la ruleta nunca recuerda el giro anterior.",
      visual: {
        type: "list",
        title: "La Ruleta que se Calma",
        items: ["🔢 Frecuencia relativa = veces ÷ total de ensayos.", "📈 Con pocos giros salta; con muchos se estabiliza.", "🎡 El azar nunca recuerda lo que salió antes."],
      },
    },
  ],
};
