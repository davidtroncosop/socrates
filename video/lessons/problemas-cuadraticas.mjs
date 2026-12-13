// Metáfora: El Filtro de la Realidad — la ecuación da dos respuestas; la realidad descarta la imposible.
export default {
  id: "problemas-cuadraticas",
  title: "Problemas con ecuaciones cuadráticas",
  grade: "2° Medio",
  beats: [
    {
      say: "Cuando un problema de área o trayectoria se traduce a una ecuación cuadrática, el álgebra casi siempre te entrega dos soluciones. Pero solo pasan el filtro de la realidad las que tienen sentido físico.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 8,
        height: 6,
        labels: { base: "largo = x + 2", height: "ancho = x" },
      },
      eq: "x · (x + 2) = 48",
    },
    {
      say: "En este jardín rectangular cuyo largo mide dos metros más que el ancho y tiene área cuarenta y ocho: equis por equis más dos igual cuarenta y ocho da dos soluciones, seis y menos ocho.",
      visual: {
        type: "lines",
        lines: [
          "x² + 2x − 48 = 0  →  (x − 6)(x + 8) = 0",
          "Soluciones:  x = {{6}}   y   ~~x = −8~~",
        ],
      },
      eq: "x = {{6 m}}   ~~(−8 imposible)~~",
    },
    {
      say: "Imagina un colador o filtro de la realidad que solo deja pasar números posibles: aquí tachamos menos ocho porque un jardín no puede tener un ancho negativo. El ancho real es seis metros y el largo ocho.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "Filtro de la realidad", text: "Descarta largos, cantidades o tiempos negativos según el contexto" },
        ],
      },
      eq: "",
    },
    {
      say: "Lo mismo ocurre al lanzar una pelota con altura menos cinco te al cuadrado más quince te. Al factorizar por menos cinco te queda te igual cero al despegar, y te igual tres segundos al volver al suelo. Ojo con la trampa: nunca entregues una solución negativa ni te igual cero cuando el problema pide un largo o cuándo cae el objeto.",
      visual: {
        type: "parabola",
        a: -5,
        h: 1.5,
        k: 11.25,
        window: [-0.5, 4, -2, 14],
        vertex: true,
        roots: [0, 3],
      },
      eq: "−5t(t − 3) = 0  ⇒  vuelve en t = {{3 s}}",
    },
    {
      say: "Recuerda el filtro de la realidad: traduce el problema a ecuación, halla ambas raíces, y antes de responder verifica cuál tiene sentido en el mundo real.",
      visual: {
        type: "list",
        title: "El Filtro de la Realidad",
        items: [
          "📐 Plantea la ecuación desde el dibujo (área, producto o altura).",
          "√ Resuelve hallando las dos raíces de la cuadrática.",
          "🔦 Aplica el filtro físico: descarta negativos o t = 0 si piden regreso.",
          "⚠️ Ojo con la trampa: nunca aceptes medidas negativas ni t = 0 cuando preguntan por la caída.",
        ],
      },
      eq: "",
    },
  ],
};
