// Metáfora: El Semáforo del Discriminante — mira b²−4ac: positivo da 2 soluciones, cero da 1, negativo ninguna real.
export default {
  id: "ecuacion-formula",
  title: "Fórmula general y discriminante",
  grade: "2° Medio",
  beats: [
    {
      say: "Antes de lanzarte a resolver una ecuación cuadrática con la fórmula general, frena y mira el semáforo que vive dentro de la raíz: el discriminante, be al cuadrado menos cuatro a ce.",
      visual: {
        type: "lines",
        lines: [
          "x = (−b ± √[[Δ]]) ÷ (2a)",
          "Discriminante:  Δ = {{b² − 4ac}}",
        ],
      },
      eq: "Δ = {{b² − 4ac}}",
    },
    {
      say: "El discriminante es un semáforo para la parábola. Luz verde, positivo: la parábola cruza el eje horizontal en dos puntos, hay dos soluciones reales.",
      visual: {
        type: "parabola",
        a: 1,
        h: 2,
        k: -4,
        window: [-2, 6, -6, 6],
        vertex: true,
        roots: [0, 4],
      },
      eq: "Δ > 0  ⇒  {{2 soluciones reales}}",
    },
    {
      say: "Luz amarilla, discriminante igual a cero: el vértice apenas roza el eje en un solo punto, hay una única solución. Luz roja, negativo: la parábola flota sin cruzar, ninguna solución real.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚦", title: "Semáforo de Δ = b² − 4ac", text: "Δ > 0: 2 reales  ·  Δ = 0: 1 real  ·  Δ < 0: 0 reales" },
        ],
      },
      eq: "",
    },
    {
      say: "Resolvamos equis al cuadrado menos cuatro equis menos cinco igual cero. Con a uno, be menos cuatro y ce menos cinco, el discriminante es dieciséis más veinte, treinta y seis. Su raíz es seis.",
      visual: {
        type: "lines",
        lines: [
          "a = 1,  b = −4,  c = −5",
          "Δ = (−4)² − 4·1·(−5) = 16 + 20 = [[36]]",
          "x = (4 ± 6) ÷ 2  →  x = {{5}}  o  x = {{−1}}",
        ],
      },
      eq: "x = (4 ± 6) ÷ 2  ⇒  {{5}} y {{−1}}",
    },
    {
      say: "Recuerda el semáforo del discriminante: calcula primero be al cuadrado menos cuatro a ce; si es positivo tienes dos soluciones, si es cero una, y si es negativo ninguna real.",
      visual: {
        type: "list",
        title: "El Semáforo del Discriminante",
        items: [
          "🚦 Δ = b² − 4ac decide cuántas soluciones reales hay.",
          "⚠️ Cuida los signos al evaluar (−b) y (−4ac).",
          "√ Reemplaza √Δ en x = (−b ± √Δ) ÷ (2a).",
        ],
      },
      eq: "",
    },
  ],
};
