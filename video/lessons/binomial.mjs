// Metáfora: El Galton con Moneda Cargada — cuenta éxitos en n intentos iguales; el promedio esperado es n·p.
export default {
  id: "binomial",
  title: "Distribución binomial",
  grade: "4° Medio",
  beats: [
    {
      say: "La distribución binomial es el modelo que cuenta cuántos éxitos salen al repetir ene intentos iguales e independientes, donde cada intento solo tiene dos resultados: éxito o fracaso. Imagina un tablero de Galton donde cada clavo es una moneda que cae cara o sello, incluso si está cargada.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "El Galton con Moneda Cargada", text: "n intentos iguales, solo éxito o fracaso: ¿cuántos éxitos?" }] },
      eq: "Binomial: n intentos · probabilidad p de éxito",
    },
    {
      say: "Probemos lanzando tres monedas justas: ¿cuál es la probabilidad de sacar exactamente dos caras? Hay ocho caminos posibles, y tres de ellos tienen dos caras: cara cara sello, cara sello cara y sello cara cara, es decir tres octavos.",
      visual: { type: "lines", lines: ["CCC  [[CCS]]  [[CSC]]  CSS", "[[SCC]]  SCS  SSC  SSS", "3 caminos de 8 = {{3/8}}"] },
    },
    {
      say: "En el tablero de Galton ves por qué: a los extremos llega un solo camino, mientras al centro se juntan tres caminos por cada lado, formando el patrón uno, tres, tres, uno. Ojo: si olvidaras contar los distintos órdenes, sacarías un octavo en vez de tres octavos.",
      visual: { type: "galton", rows: 3, counts: [1, 3, 3, 1], highlight: 2 },
      eq: "P(2 caras) = 3 · (1/8) = {{3/8}}",
    },
    {
      say: "El gráfico de barras muestra la distribución completa de esos tres lanzamientos: cero caras un octavo, una cara tres octavos, dos caras tres octavos y tres caras un octavo. Si la moneda estuviera cargada, las barras se correrían hacia el lado más probable.",
      visual: {
        type: "bars",
        ymax: 4,
        ystep: 1,
        bars: [
          { label: "0 caras", values: [1] },
          { label: "1 cara", values: [3] },
          { label: "2 caras", values: [3] },
          { label: "3 caras", values: [1] },
        ],
        highlight: 2,
      },
      eq: "Caminos sobre 8: 1 · 3 · 3 · 1",
    },
    {
      say: "¿Cuántos éxitos esperas en promedio? Usa el atajo ene por pe. Si aciertas el treinta por ciento de tus tiros, en diez tiros esperas diez por cero coma tres, tres aciertos. Cuidado: no confundas la probabilidad de un tiro con el total esperado.",
      visual: { type: "lines", lines: ["Valor esperado (promedio) = n · p", "10 tiros al 30 %:  10 · 0,3 = {{3 aciertos}}"] },
      eq: "E(X) = n · p = {{3}}",
    },
    {
      say: "Recuerda el Galton con moneda cargada: la binomial cuenta éxitos en ene intentos iguales de éxito o fracaso; nunca olvides multiplicar por todos los órdenes posibles, y calcula el promedio esperado como ene por pe.",
      visual: {
        type: "list",
        title: "El Galton con Moneda Cargada",
        items: [
          "🔁 n intentos independientes, solo éxito (p) o fracaso (1 − p).",
          "⚠️ Cuenta TODOS los órdenes posibles que dan k éxitos.",
          "📊 Promedio esperado: E(X) = n · p.",
        ],
      },
    },
  ],
};
