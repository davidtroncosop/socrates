// Metáfora: el factor que encoge o estira — un descuento deja una parte del
// 100 % (× 0,75); un aumento agrega un trozo (× 1,15).
export default {
  id: "variacion-porcentual",
  title: "Aumentos y descuentos",
  grade: "8° Básico",
  beats: [
    {
      say: "Una mochila cuesta doce mil pesos: eso es el cien por ciento. Tiene un descuento del veinticinco por ciento.",
      visual: { type: "bar", total: "$12.000 = 100 %", parts: 4, filled: 4, partLabel: "25 %", caption: "El precio completo" },
    },
    {
      say: "El descuento borra uno de los cuatro trozos. Lo que pagas es lo que queda: el setenta y cinco por ciento. En vez de calcular el descuento y restarlo, multiplicas directo por cero coma setenta y cinco.",
      visual: { type: "bar", total: "$12.000 = 100 %", parts: 4, filled: 3, partLabel: "25 %", caption: "Pagas el 75 %" },
      eq: "12.000 · 0,75 = {{9.000}}",
    },
    {
      say: "Imagina el precio como una barra elástica del cien por ciento que se encoge con descuentos o se estira con aumentos. Un pasaje de seis mil sube un quince por ciento: al cien por ciento se le pega un trozo de quince y ahora vale el ciento quince por ciento, así que multiplicas por uno coma quince.",
      visual: { type: "bars", ymax: 8000, ystep: 2000, bars: [{ label: "Antes (100 %)", values: [6000] }, { label: "Después (115 %)", values: [6000, 900] }], highlight: 1 },
      eq: "6.000 · 1,15 = {{6.900}}",
    },
    {
      say: "El factor lo dice todo: si es menor que uno, el precio baja; si es mayor que uno, sube.",
      visual: { type: "table", headers: ["Cambio", "Factor"], rows: [["−25 %", "0,75"], ["−10 %", "0,9"], ["+15 %", "1,15"], ["+50 %", "1,5"]] },
    },
    {
      say: "¿Y en qué porcentaje cambió algo? Un club pasó de sesenta a setenta y cinco socios. Aumentó quince, y quince de sesenta es un cuarto: veinticinco por ciento. Ojo con la trampa: nunca dividas por el valor nuevo en vez del inicial, ni creas que subir diez por ciento y bajar diez por ciento vuelve al mismo precio.",
      visual: { type: "lines", lines: ["75 − 60 = 15", "15 ÷ 60 = 0,25 = {{25 %}}"] },
    },
    {
      say: "Recuerda el factor: un descuento multiplica por menos de uno, un aumento por más de uno, y el porcentaje de cambio se calcula sobre el valor inicial.",
      visual: {
        type: "list",
        title: "La Barra Elástica del 100%",
        items: ["⬇️ Descuento de p %: · (1 − p/100).", "⬆️ Aumento de p %: · (1 + p/100).", "📐 % de cambio = cambio ÷ valor inicial.", "⚠️ Ojo con la trampa: divide siempre por el valor inicial, nunca por el valor final."],
      },
    },
  ],
};
