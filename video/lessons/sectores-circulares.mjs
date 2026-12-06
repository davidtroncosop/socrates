// Metáfora: La Tajada de Pizza — divide el ángulo por 360° para saber qué fracción de pizza es.
export default {
  id: "sectores-circulares",
  title: "Sectores circulares",
  grade: "1° Medio",
  beats: [
    {
      say: "Piensa en un sector circular como una tajada de pizza recién cortada del centro. Esta tajada tiene una abertura de noventa grados.",
      visual: { type: "sector", angle: 90, r: "4 cm" },
    },
    {
      say: "Como la pizza entera da una vuelta de trescientos sesenta grados, divide el ángulo por trescientos sesenta: noventa dividido en trescientos sesenta es un cuarto de la pizza.",
      eq: "90 ÷ 360 = 1/4",
    },
    {
      say: "Con radio cuatro centímetros, la pizza entera mide tres coma catorce por dieciséis: cincuenta coma veinticuatro. Entonces nuestra tajada de un cuarto mide doce coma cincuenta y seis centímetros cuadrados.",
      visual: { type: "sector", angle: 90, r: "4 cm", label: "12,56 cm²" },
      eq: "50,24 ÷ 4 = 12,56",
    },
    {
      say: "Con el mismo truco sacas cualquier tajada al instante: ciento veinte grados es un tercio de pizza, ciento ochenta es la mitad, y sesenta es un sexto.",
      visual: { type: "sector", angle: 120, r: "r", label: "1/3" },
      eq: "120 ÷ 360 = 1/3",
    },
    {
      say: "Y para la orilla crujiente de la tajada, llamada arco, haces exactamente lo mismo: tomas esa misma fracción del borde completo, dos por pi por radio. Ojo con no confundir área con borde.",
      visual: { type: "sector", angle: 90, r: "10 cm", arc: true, label: "arco" },
      eq: "62,8 ÷ 4 = 15,7 cm",
    },
    {
      say: "Recuerda la tajada de pizza: divide siempre el ángulo por trescientos sesenta para saber qué fracción de pizza es; aplica esa fracción a pi por erre al cuadrado para el área, y a dos pi erre para el arco.",
      visual: {
        type: "list",
        title: "La Tajada de Pizza",
        items: ["🍕 Fracción de pizza = ángulo ÷ 360°.", "🟦 Área de la tajada: fracción · π · r².", "〰️ Arco (orilla): fracción · 2 · π · r."],
      },
      eq: "",
    },
  ],
};
