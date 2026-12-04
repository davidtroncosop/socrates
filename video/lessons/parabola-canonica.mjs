// Metáfora: El Control Remoto del Vértice — h mueve a los lados, k sube o baja, y a abre o invierte.
export default {
  id: "parabola-canonica",
  title: "Forma canónica de la parábola",
  grade: "2° Medio",
  beats: [
    {
      say: "La forma canónica de una parábola es como un control remoto de tres botones: a por equis menos hache al cuadrado, más ka. Sin hacer ninguna tabla, te muestra el vértice al instante.",
      visual: {
        type: "parabola",
        a: 1,
        h: 3,
        k: 2,
        window: [-1, 7, -1, 10],
        vertex: true,
      },
      eq: "y = a(x − [[h]])² + {{k}}   →   Vértice (h, k)",
    },
    {
      say: "Mira el ejemplo ye igual a equis menos tres al cuadrado, más dos. Ojo con la trampa del signo en hache: el menos tres dentro del paréntesis mueve el vértice tres lugares a la derecha, al punto tres coma dos.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Ojo con el signo de h", text: "(x − 3)² mueve a +3 (derecha)  ·  (x + 3)² mueve a −3 (izquierda)" },
        ],
      },
      eq: "y = (x − 3)² + 2  ⇒  V = {{(3, 2)}}",
    },
    {
      say: "El botón a controla la apertura y hacia dónde mira: si a es positivo, abre hacia arriba y el vértice es el punto mínimo. Si a es negativo, abre hacia abajo y el vértice es el punto máximo.",
      visual: {
        type: "parabola",
        a: -1,
        h: 2,
        k: 4,
        window: [-2, 6, -3, 6],
        vertex: true,
        roots: [0, 4],
      },
      eq: "a < 0  ⇒  abre abajo ({{máximo}})",
    },
    {
      say: "Si la parábola viene en forma desarrollada como ye igual menos cuatro te al cuadrado más dieciséis te, el vértice está en te igual menos be partido en dos a, igual a dos. Evaluando en dos, la altura máxima es dieciséis.",
      visual: {
        type: "lines",
        lines: [
          "h(t) = −4t² + 16t   (a = −4, b = 16)",
          "t_vértice = −16 ÷ (2 · −4) = [[2]]",
          "Altura máxima = −4(2)² + 16(2) = {{16}}",
        ],
      },
      eq: "h_máx = {{16}}",
    },
    {
      say: "Recuerda el control remoto del vértice: hache mueve la parábola a los lados con signo cambiado, ka la sube o la baja, y a decide si tiene mínimo o máximo.",
      visual: {
        type: "list",
        title: "El Control Remoto del Vértice",
        items: [
          "🎯 En y = a(x − h)² + k, el vértice se lee directo: (h, k).",
          "⚠️ Invierte el signo dentro del paréntesis: (x − 3)² → h = +3.",
          "📈 a > 0 abre hacia arriba (mínimo); a < 0 abre hacia abajo (máximo).",
        ],
      },
      eq: "",
    },
  ],
};
