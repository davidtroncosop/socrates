// Metáfora: El Control Remoto del Vértice — d mueve a los lados (signo mentiroso), e sube o baja, y a decide carita feliz o triste.
export default {
  id: "parabola-canonica",
  title: "Forma canónica de la parábola",
  grade: "2° Medio",
  beats: [
    {
      say: "La forma canónica es la manera más rápida de escribir una parábola: ye igual a por equis menos de al cuadrado, más e. Funciona como un control remoto de tres botones que te muestra el vértice de inmediato, sin hacer ninguna tabla.",
      visual: {
        type: "parabola",
        a: 1,
        h: 3,
        k: 2,
        window: [-1, 7, -1, 10],
        vertex: true,
      },
      eq: "y = a(x − [[d]])² + {{e}}   →   Vértice (d, e)",
    },
    {
      say: "Mira el ejemplo ye igual a equis menos tres al cuadrado, más dos. Ojo con la trampa del paréntesis mentiroso: el número de adentro siempre se lee con el signo al revés. Menos tres mueve el vértice a más tres a la derecha, mientras el más dos de afuera es sincero y sube dos.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Paréntesis mentiroso (d)", text: "(x − 3)² mueve a +3 (derecha)  ·  (x + 3)² mueve a −3 (izquierda)" },
          { icon: "✅", title: "Número de afuera sincero (e)", text: "+2 sube 2  ·  −2 baja 2 (mantiene su signo)" },
        ],
      },
      eq: "y = (x − 3)² + 2  ⇒  V = {{(3, 2)}}",
    },
    {
      say: "El botón a controla la carita de la parábola: si a es positivo dibuja una carita feliz que abre hacia arriba y su vértice es un mínimo. Si a es negativo dibuja una carita triste que abre hacia abajo y su vértice es un máximo.",
      visual: {
        type: "parabola",
        a: -1,
        h: 2,
        k: 4,
        window: [-2, 6, -3, 6],
        vertex: true,
        roots: [0, 4],
        mood: true,
      },
      eq: "a < 0 ☹️  ⇒  carita triste ({{máximo}})",
    },
    {
      say: "Si la parábola viene desarrollada, como menos cuatro te al cuadrado más dieciséis te, el vértice está en te igual menos be partido en dos a, igual a dos. Como a es menos cuatro, es carita triste y al evaluar en dos hallamos la altura máxima: dieciséis.",
      visual: {
        type: "lines",
        lines: [
          "h(t) = −4t² + 16t   (a = −4 < 0 ☹️ → máximo)",
          "t_vértice = −16 ÷ (2 · −4) = [[2]]",
          "Altura máxima = −4(2)² + 16(2) = {{16}}",
        ],
      },
      eq: "h_máx = {{16}}",
    },
    {
      say: "Recuerda el control remoto del vértice: el paréntesis de de es mentiroso y cambia el signo, e sube o baja con su signo real, y a decide si es carita feliz con mínimo o carita triste con máximo.",
      visual: {
        type: "list",
        title: "El Control Remoto del Vértice",
        items: [
          "🎯 En y = a(x − d)² + e, el vértice se lee directo: (d, e).",
          "⚠️ Paréntesis mentiroso: (x − 3)² → d = +3; e conserva su signo.",
          "😊 a > 0 carita feliz (mínimo) · ☹️ a < 0 carita triste (máximo).",
        ],
      },
      eq: "",
    },
  ],
};
