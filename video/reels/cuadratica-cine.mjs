// Reel Top 10 #8: Función cuadrática — Carita feliz y Carita triste (estilo nocturno + vértice + reto final).
export default {
  id: "reel-cuadratica-cine",
  title: "Función cuadrática · Carita feliz y triste",
  grade: "2° Medio",
  beats: [
    {
      say: "¿Siempre dudas si la parábola abre hacia arriba o hacia abajo? Con el truco de la carita feliz y la carita triste nunca más se te olvida.",
      visual: {
        type: "heroEq",
        mood: "night",
        eyebrow: "Función cuadrática en 60 s",
        expr: "f(x) = [[a]]x² + bx + {{c}}",
        sub: "Todo depende del signo de [[a]]",
        pill: "Carita feliz 😊 vs Carita triste ☹️",
      },
    },
    {
      say: "Mira el número a, el que acompaña a equis al cuadrado. Si a es positivo, la parábola dibuja una carita feliz que sonríe hacia arriba y tiene un punto mínimo.",
      visual: {
        type: "parabolaNight",
        mood: "emerald",
        a: 1,
        eq: "f(x) = [[+1]]x² − 6x + 5   (a > 0)",
        vertexLabel: "Mínimo (carita feliz 😊)",
        pill: "a > 0 → Carita feliz (mínimo)",
      },
    },
    {
      say: "En cambio, si a es negativo, la parábola dibuja una carita triste que abre hacia abajo y tiene un punto máximo. Ojo con la trampa: si dice menos equis al cuadrado sin número, a vale menos uno, carita triste.",
      visual: {
        type: "parabolaNight",
        mood: "crimson",
        a: -1,
        eq: "f(x) = [[−1]]x² + 4x + 5   (a < 0)",
        vertexLabel: "Máximo (carita triste ☹️)",
        pill: "a < 0 → Carita triste (máximo)",
      },
    },
    {
      say: "Para encontrar el vértice donde la curva dobla, usa la fórmula equis igual menos be dividido en dos a. En equis al cuadrado menos seis equis más cinco: seis dividido en dos da tres, y al evaluar sale menos cuatro.",
      visual: {
        type: "stepsCard",
        mood: "night",
        title: "f(x) = x² − 6x + 5",
        steps: [
          { label: "Vértice x", expr: "x = −b/(2a) = 6/2 = {{3}}", tone: "blue" },
          { label: "Vértice y", expr: "f(3) = 9 − 18 + 5 = {{−4}}", tone: "gold" },
          { label: "Corte eje y", expr: "El número solo c = {{5}}", tone: "green" },
        ],
        pill: "Vértice = (3, −4) · Corte y = c",
      },
    },
    {
      say: "Cuidado al evaluar puntos: tres al cuadrado es tres por tres igual nueve, jamás seis. Y el número solo ce siempre te dice dónde corta el eje vertical.",
      visual: {
        type: "trapBox",
        mood: "crimson",
        wrongNote: "No multipliques base por 2",
        wrong: "3² = 6",
        rightNote: "Al cuadrado = multiplicar por sí mismo",
        right: "3² = 3 × 3 = {{9}}",
        pill: "⚠️ Error típico al evaluar f(x)",
      },
    },
    {
      say: "Ahora te toca a ti: la función menos dos equis al cuadrado más cuatro equis más uno, ¿es carita feliz o carita triste, y dónde corta el eje ye? Déjalo en los comentarios y practica en Socatres.",
      visual: {
        type: "challengeBox",
        mood: "dusk",
        expr: "f(x) = −2x² + 4x + 1",
        sub: "¿😊 o ☹️?  ·  ¿Dónde corta el eje y?",
        pill: "💬 Comenta tu respuesta",
      },
    },
  ],
};
