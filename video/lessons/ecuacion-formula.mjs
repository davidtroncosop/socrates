// Metáfora: El Semáforo del Discriminante — Δ = b² − 4ac decide antes de resolver cuántas soluciones reales hay.
export default {
  id: "ecuacion-formula",
  title: "Fórmula general y discriminante",
  grade: "2° Medio",
  beats: [
    {
      say: "La fórmula general resuelve cualquier ecuación cuadrática a equis al cuadrado más be equis más ce igual cero: equis es igual a menos be, más menos raíz de be al cuadrado menos cuatro a ce, todo dividido en dos a. Lo que vive dentro de la raíz se llama discriminante.",
      visual: {
        type: "lines",
        lines: [
          "ax² + bx + c = 0   ⇒   x = (−b ± √[[Δ]]) ÷ (2a)",
          "Discriminante:  Δ = {{b² − 4ac}}",
        ],
      },
      eq: "Δ = {{b² − 4ac}}",
    },
    {
      say: "El discriminante funciona como un semáforo para la parábola. Luz verde, discriminante positivo: la parábola cruza el eje horizontal en dos puntos y hay dos soluciones reales distintas.",
      visual: {
        type: "parabola",
        a: 1,
        h: 2,
        k: -4,
        window: [-2, 6, -6, 6],
        vertex: true,
        roots: [0, 4],
      },
      eq: "Δ > 0 (verde)  ⇒  {{2 soluciones reales}}",
    },
    {
      say: "Luz amarilla, discriminante igual a cero: el vértice apenas toca el eje en un solo punto, hay una única solución. Luz roja, discriminante negativo: la parábola flota sin cruzar el eje y no tiene soluciones reales.",
      visual: {
        type: "parabola",
        a: 1,
        h: 2,
        k: 2,
        window: [-2, 6, -2, 8],
        vertex: true,
      },
      eq: "Δ = 0 (amarilla): 1 real  ·  Δ < 0 (roja): {{0 reales}}",
    },
    {
      say: "Resolvamos equis al cuadrado menos cuatro equis menos cinco igual cero. Aquí a es uno, be es menos cuatro y ce es menos cinco. Ojo con las dos trampas de signos: menos cuatro al cuadrado entre paréntesis da dieciséis positivo, y menos cuatro por uno por menos cinco suma veinte. Dieciséis más veinte da treinta y seis, cuya raíz es seis.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Trampa 1: b² siempre con paréntesis", text: "(−4)² = +16, nunca −16" },
          { icon: "⚠️", title: "Trampa 2: doble menos en −b", text: "Si b = −4, entonces −b = −(−4) = +4" },
        ],
      },
      eq: "Δ = (−4)² − 4(1)(−5) = 16 + 20 = {{36}}",
    },
    {
      say: "Ahora reemplazamos en la fórmula: menos be da cuatro positivo, más menos seis, dividido en dos. Con más sale diez dividido en dos, cinco; con menos sale menos dos dividido en dos, menos uno.",
      visual: {
        type: "lines",
        lines: [
          "x = (4 ± √36) ÷ 2 = (4 ± [[6]]) ÷ 2",
          "x₁ = (4 + 6) ÷ 2 = {{5}}",
          "x₂ = (4 − 6) ÷ 2 = {{−1}}",
        ],
      },
      eq: "x₁ = {{5}}   y   x₂ = {{−1}}",
    },
    {
      say: "Recuerda el semáforo del discriminante: calcula primero be al cuadrado menos cuatro a ce; verde positivo da dos soluciones, amarillo cero da una y rojo negativo ninguna real. Y protege siempre a be con paréntesis al elevar y al poner menos be.",
      visual: {
        type: "list",
        title: "El Semáforo del Discriminante",
        items: [
          "🚦 Δ = b² − 4ac: verde (>0) = 2, amarillo (=0) = 1, rojo (<0) = 0 reales.",
          "🧮 Fórmula completa: x = (−b ± √Δ) ÷ (2a).",
          "⚠️ Pon paréntesis en b² y cuida el doble menos de −b y −4ac.",
        ],
      },
      eq: "",
    },
  ],
};
