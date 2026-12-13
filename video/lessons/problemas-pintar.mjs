// Metáfora: pintar la pieza por bloques; no se vende medio tarro.
export default {
  id: "problemas-pintar",
  title: "Problemas: pintar y embaldosar",
  grade: "6° Básico",
  beats: [
    {
      say: "Resolver problemas de pintar y embaldosar consiste en calcular el área total de una superficie y dividirla por lo que cubre cada tarro o caja. Quieres pintar un muro de seis metros de largo y tres de alto. Cada tarro de pintura alcanza para cuatro metros cuadrados. ¿Cuántos tarros compras?",
      visual: { type: "shape", kind: "rect", base: 6, height: 3, grid: true, labels: { base: "6 m", height: "3 m" } },
    },
    {
      say: "Paso uno: calcula el área. Cuenta los cuadraditos de un metro: seis por fila y tres filas, dieciocho metros cuadrados.",
      visual: { type: "shape", kind: "rect", base: 6, height: 3, grid: true, labels: { base: "6 m", height: "3 m" } },
      eq: "6 · 3 = {{18 m²}}",
    },
    {
      say: "Paso dos: pinta por bloques. Cada tarro cubre un bloque de cuatro cuadraditos. Cuatro tarros pintan dieciséis: todavía faltan dos metros cuadrados.",
      visual: { type: "bar", total: "Muro de 18 m²", parts: 5, filled: 4.5, partLabel: "4 m²", caption: "4 tarros = 16 m² · faltan 2 m²" },
      eq: "18 ÷ 4 = 4,5",
    },
    {
      say: "Paso tres: no se vende medio tarro. Para esos dos metros que faltan necesitas un tarro entero más: compras cinco.",
      visual: { type: "lines", lines: ["4 tarros: 16 m² ✗", "{{5}} tarros: 20 m² ✓"] },
    },
    {
      say: "Con baldosas es igual. Un piso de seis por cuatro tiene veinticuatro metros cuadrados. Si cada caja cubre tres, necesitas veinticuatro dividido en tres: ocho cajas justas.",
      visual: { type: "shape", kind: "rect", base: 6, height: 4, grid: true, labels: { base: "6 m", height: "4 m" } },
      eq: "24 ÷ 3 = {{8 cajas}}",
    },
    {
      say: "Ojo: para pintar o embaldosar se usa el área, no el perímetro. El perímetro sirve para el borde, como el guardapolvo.",
      visual: { type: "cards", items: [{ icon: "🎨", title: "Pintar: área", text: "lo de adentro, en m²" }, { icon: "📏", title: "Guardapolvo: perímetro", text: "el borde, en m" }] },
    },
    {
      say: "Recuerda las cerámicas de la pieza: calcula primero el área total, divide por lo que cubre cada caja o tarro, y si no da exacto redondea siempre hacia arriba para que nunca falte material.",
      visual: {
        type: "list",
        title: "Las Cerámicas de la Pieza",
        items: ["1️⃣ Área = largo · alto.", "2️⃣ Divide por lo que cubre cada tarro o caja.", "3️⃣ Si no es exacto, uno más."],
      },
    },
  ],
};
