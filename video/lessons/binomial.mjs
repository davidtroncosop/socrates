// Metáfora: El Galton con Moneda Cargada — cuenta éxitos en n intentos iguales; el promedio esperado es n·p.
export default {
  id: "binomial",
  title: "Distribución binomial",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina un tablero de Galton donde cada clavo es una moneda que cae cara o sello, incluso si la moneda está cargada. Si lanzas tres monedas, ¿cuál es la probabilidad de sacar exactamente dos caras?",
      visual: { type: "cards", items: [{ icon: "🪙", title: "El Galton con Moneda Cargada", text: "3 lanzamientos: ¿exactamente 2 caras?" }] },
    },
    {
      say: "Hay ocho resultados posibles. Con dos caras hay tres: cara cara sello, cara sello cara y sello cara cara.",
      visual: { type: "lines", lines: ["CCC  [[CCS]]  [[CSC]]  CSS", "[[SCC]]  SCS  SSC  SSS", "3 de 8 = {{3/8}}"] },
    },
    {
      say: "Igual que en el tablero de Galton, a los extremos llega un solo camino y al centro se juntan varios: uno, tres, tres, uno. Si la moneda estuviera cargada, la campana se correría hacia el lado más probable.",
      visual: { type: "galton", rows: 3, counts: [1, 3, 3, 1], highlight: 2 },
      eq: "P(2 caras) = 3/8",
    },
    {
      say: "Esto es una distribución binomial: repites ene intentos iguales con dos resultados, éxito o fracaso, y cuentas cuántos éxitos lograste.",
      visual: { type: "cards", items: [{ icon: "🔁", title: "Binomial", text: "n intentos iguales, contar los éxitos" }] },
      eq: "",
    },
    {
      say: "¿Cuántos éxitos esperas en promedio? Multiplica ene por pe. Si aciertas el treinta por ciento de tus tiros, en diez tiros esperas tres aciertos; no confundas la probabilidad de un tiro con el total esperado.",
      visual: { type: "lines", lines: ["esperado = n · p", "10 · 0,3 = {{3}}"] },
    },
    {
      say: "Recuerda el Galton con moneda cargada: cuenta éxitos en ene intentos iguales, suma todos los órdenes que dan esos éxitos y calcula el promedio esperado como ene por pe.",
      visual: {
        type: "list",
        title: "El Galton con Moneda Cargada",
        items: ["🔁 Repite n intentos iguales y cuenta los éxitos.", "✋ Suma todos los órdenes que dan esos éxitos.", "📊 Promedio esperado: n · p."],
      },
    },
  ],
};
