// Metáfora: La Barra Elástica del 100% — el precio inicial es 100%: subir 20% multiplica por 1,2; bajar 20%, por 0,8.
const bar = (filled, caption) => ({ type: "bar", total: "$10.000", parts: 10, filled, partLabel: "10 %", caption });

export default {
  id: "variacion-porcentual",
  title: "Aumentos y descuentos",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina el precio original como una barra elástica del cien por ciento: un aumento la estira y un descuento la recorta. Esta polera de diez mil pesos tiene treinta por ciento de descuento: ¿cuánto pagas?",
      visual: bar(10, "Precio: $10.000"),
    },
    {
      say: "El treinta por ciento de diez mil es tres mil pesos: ese es el trozo que recortamos de la barra.",
      visual: bar(7, "Descuento: 30 % = $3.000"),
      eq: "10.000 · 0,3 = 3.000",
    },
    {
      say: "Pagas lo que quedó de la barra elástica: diez mil menos tres mil, siete mil pesos, que es el setenta por ciento —igual que multiplicar por cero coma siete.",
      eq: "10.000 − 3.000 = 7.000",
    },
    {
      say: "Un aumento estira la barra más allá del cien por ciento. Un pasaje de cinco mil que sube veinte por ciento pasa a ciento veinte por ciento —multiplicar por uno coma dos—: cinco mil más mil, seis mil pesos.",
      visual: { type: "lines", lines: ["20 % de 5.000 = 1.000", "5.000 + 1.000 = {{6.000}}"] },
      eq: "",
    },
    {
      say: "¿Y cómo sabes en qué porcentaje cambió algo? Si un curso sube de cuarenta a cincuenta estudiantes, aumentó diez. Ojo: divide siempre por el valor inicial, nunca por el final: diez de cuarenta es veinticinco por ciento.",
      visual: { type: "lines", lines: ["40 → 50: aumentó 10", "10 ÷ [[40]] = 0,25 = {{25 %}}"] },
    },
    {
      say: "Paso a paso, para un descuento del treinta por ciento sobre diez mil. Paso uno: calcula el porcentaje. Paso dos: réstalo si es descuento, o súmalo si es aumento.",
      visual: { type: "lines", lines: ["Paso 1: 30 % de 10.000 = 3.000", "Paso 2: 10.000 − 3.000 = {{7.000}}"] },
      eq: "",
    },
    {
      say: "Recuerda la barra elástica del cien por ciento: el precio inicial siempre es cien por ciento; subir veinte por ciento multiplica por uno coma dos, bajar veinte por ciento multiplica por cero coma ocho, y para el porcentaje de cambio divide siempre por lo que había antes.",
      visual: {
        type: "list",
        title: "La Barra Elástica del 100%",
        items: ["📏 Precio inicial = 100 %.", "📈 Subir 20 %: suma (× 1,2). 📉 Bajar 20 %: resta (× 0,8).", "🔍 % de cambio: divide siempre por el valor inicial."],
      },
    },
  ],
};
