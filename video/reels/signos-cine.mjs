// Reel Top 10 #4: Regla de los signos (estilo nocturno + 3 ejemplos + trampa -3² vs (-3)² + reto final).
export default {
  id: "reel-signos-cine",
  title: "Regla de los signos",
  grade: "7°–8° Básico",
  beats: [
    {
      say: "¿Por qué menos por menos da más, pero menos cuatro menos cinco da menos nueve? En sesenta segundos nunca más los vuelves a confundir.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Regla de los signos",
        expr: "(−) × (−) = {{+}}",
        sub: "Pero  −4 − 5 = [[−9]]",
        pill: "El secreto de los signos",
      },
    },
    {
      say: "Al multiplicar o dividir, cada signo menos es una media vuelta. Signos iguales dan cero o dos medias vueltas y quedas positivo; signos distintos dan una media vuelta y quedas negativo.",
      visual: {
        type: "stepsCard",
        mood: "dusk",
        title: "Solo al multiplicar (×) o dividir (÷)",
        steps: [
          { label: "Iguales", expr: "(+) × (+) = {{+}}", tone: "green" },
          { label: "Iguales", expr: "(−) × (−) = {{+}}", tone: "green" },
          { label: "Distintos", expr: "(+) × (−) = [[−]]", tone: "red" },
          { label: "Distintos", expr: "(−) × (+) = [[−]]", tone: "red" },
        ],
        pill: "Iguales = positivo · Distintos = negativo",
      },
    },
    {
      say: "Ejemplo uno: menos cuatro por tres. Como tienen signos distintos, el resultado es negativo: menos doce. Y menos cuatro por menos tres tiene signos iguales: doce positivo.",
      visual: {
        type: "stepsCard",
        mood: "emerald",
        title: "Multiplicación de enteros",
        steps: [
          { label: "Distintos", expr: "(−4) × 3 = [[−12]]", tone: "red" },
          { label: "Iguales", expr: "(−4) × (−3) = {{+12}}", tone: "green" },
        ],
        pill: "Ejemplo 1 · Fácil",
      },
    },
    {
      say: "Ejemplo dos, la trampa que confunde a todos: en menos cuatro menos cinco NO estás multiplicando, estás juntando dos deudas. Debes cuatro y debes cinco: debes nueve, menos nueve.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "No uses «menos por menos» al restar",
        wrong: "−4 − 5 = +9",
        rightNote: "Dos deudas se suman en negativo",
        right: "−4 − 5 = {{−9}}",
        pill: "⚠️ Suma/resta ≠ multiplicación",
      },
    },
    {
      say: "Y ojo con la trampa estrella de las pruebas: menos tres al cuadrado sin paréntesis es menos nueve, porque el cuadrado solo agarra al tres; en cambio, menos tres entre paréntesis al cuadrado sí es más nueve.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "El poder del paréntesis",
        steps: [
          { label: "Sin ( )", expr: "−3² = −(3 × 3) = [[−9]]", tone: "red" },
          { label: "Con ( )", expr: "(−3)² = (−3)(−3) = {{+9}}", tone: "green" },
        ],
        pill: "⚠️ Trampa favorita de pruebas",
      },
    },
    {
      say: "Tu turno: ¿cuánto es menos dos por menos seis, menos cinco? Déjalo en los comentarios y sigue practicando gratis en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "(−2) × (−6) − 5 = ?",
        sub: "Primero multiplica, luego resta",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
