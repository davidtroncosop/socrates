// Metáfora: El Compás de Pitágoras — la distancia entre puntos y el radio de la circunferencia salen con Pitágoras.
export default {
  id: "geometria-analitica",
  title: "Rectas y circunferencias en el plano",
  grade: "4° Medio",
  beats: [
    {
      say: "Imagina abrir un compás sobre un mapa cuadriculado para medir la distancia entre dos esquinas. Esa línea recta es la hipotenusa de un triángulo rectángulo, así que sale con el compás de Pitágoras: restas las equis, restas las ye, elevas al cuadrado y sacas raíz.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        points: [
          [1, 1, "A(1, 1)", "#145ce6"],
          [4, 5, "B(4, 5)", "#047857"],
        ],
        vector: [[1, 1], [3, 4]],
      },
      eq: "d = √((4 − 1)² + (5 − 1)²) = √25 = {{5}}",
    },
    {
      say: "Y el punto medio es el promedio exacto de cada coordenada: sumas las equis y divides en dos, sumas las ye y divides en dos.",
      visual: {
        type: "lines",
        lines: [
          "Punto medio de (2, 1) y (8, 7):",
          "x = (2 + 8) ÷ 2 = {{5}}   ·   y = (1 + 7) ÷ 2 = {{4}}",
        ],
      },
      eq: "M = {{(5, 4)}}",
    },
    {
      say: "Ahora clava un compás en el centro hache coma ka con una cuerda de largo erre. Todos los puntos que toca el compás cumplen Pitágoras: equis menos hache al cuadrado más ye menos ka al cuadrado igual a erre al cuadrado.",
      visual: {
        type: "plane",
        min: -1,
        max: 7,
        circle: [3, 3, 2.5],
        points: [
          [3, 3, "C(3, 3)", "#145ce6"],
          [5.5, 3, "r", "#dc2626"],
        ],
      },
      eq: "(x − h)² + (y − k)² = {{r²}}",
    },
    {
      say: "Ojo con el número de la derecha: ya viene elevado al cuadrado. Si la ecuación dice equis menos uno al cuadrado más ye más cuatro al cuadrado igual cuarenta y nueve, el radio no es cuarenta y nueve, es raíz de cuarenta y nueve: siete.",
      visual: {
        type: "lines",
        lines: [
          "(x − 1)² + (y + 4)² = [[49]]",
          "Centro: (1, −4)   ·   Radio r = √49 = {{7}}",
        ],
      },
      eq: "r² = 49  ⇒  r = {{7}}",
    },
    {
      say: "Recuerda el compás de Pitágoras: la ecuación de la circunferencia es Pitágoras alrededor del centro, el radio es la raíz del número derecho, y el punto medio es el promedio de coordenadas.",
      visual: {
        type: "list",
        title: "El Compás de Pitágoras",
        items: [
          "📐 Distancia: d = √((x₂ − x₁)² + (y₂ − y₁)²).",
          "🎯 Punto medio: promedio de las x y promedio de las y.",
          "🧭 Circunferencia (x − h)² + (y − k)² = r² → saca √ para hallar r.",
        ],
      },
      eq: "",
    },
  ],
};
