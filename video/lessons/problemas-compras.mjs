// Metáfora: El Billete y el Vuelto — suma primero todo el carro y réstalo al billete para calcular el vuelto.
export default {
  id: "problemas-compras",
  title: "Problemas: compras y vuelto",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina ir al almacén de la esquina con un billete de cinco mil pesos en la mano: compras tres panes de trescientos pesos y una leche de mil cien. ¿Cuánto vuelto te devuelven?",
      visual: { type: "cards", items: [{ icon: "🥖", title: "3 panes de $300", text: "" }, { icon: "🥛", title: "1 leche de $1.100", text: "" }] },
    },
    {
      say: "Primero ordena tu carro y tu billete: tres panes a trescientos pesos cada uno, una leche de mil cien, y pagas con cinco mil.",
      visual: { type: "lines", lines: ["Paso 1: datos", "3 panes · $300", "1 leche · $1.100", "billete $5.000"] },
    },
    {
      say: "Suma primero todo lo del carro: los tres panes cuestan tres por trescientos, novecientos pesos; más mil cien de la leche son dos mil pesos. Ojo: nunca olvides multiplicar cuando compras varios iguales.",
      visual: { type: "lines", lines: ["Paso 2: 3 · 300 = 900", "900 + 1.100 = {{2.000}}"] },
    },
    {
      say: "Ahora resta el total del carro al billete con que pagas: cinco mil menos dos mil da tres mil pesos de vuelto.",
      visual: { type: "lines", lines: ["Paso 3: 5.000 − 2.000 = {{3.000}}"] },
    },
    {
      say: "Revisa siempre si tu vuelto tiene sentido: gastaste dos mil y pagaste con cinco mil, así que dos mil más tres mil devuelven exacto el billete de cinco mil.",
      visual: { type: "cards", items: [{ icon: "✅", title: "¿Calza con el billete?", text: "Gasté $2.000 + $3.000 de vuelto = $5.000 ✓" }] },
    },
    {
      say: "Con las ofertas haz lo mismo: si un jugo cuesta cuatrocientos pesos o tres por mil, sin oferta pagarías mil doscientos; con la oferta ahorras doscientos pesos.",
      visual: { type: "lines", lines: ["Sin oferta: 3 · 400 = 1.200", "Con oferta: 1.000", "Ahorro: {{200}}"] },
    },
    {
      say: "Recuerda el billete y el vuelto: suma primero todo el carro multiplicando las cantidades repetidas, réstalo al billete para calcular el vuelto y comprueba que al sumarlos recuperas el billete.",
      visual: {
        type: "list",
        title: "El Billete y el Vuelto",
        items: ["🛒 Suma primero todo el carro (multiplica si hay varios iguales).", "💵 Vuelto = billete − total del carro.", "✅ Comprueba: gasto + vuelto = billete."],
      },
    },
  ],
};
