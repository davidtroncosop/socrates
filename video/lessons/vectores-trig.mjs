// Metáfora: Las Dos Sombras de la Flecha — sombra en el suelo (r·cos θ) y sombra en la pared (r·sen θ).
export default {
  id: "vectores-trig",
  title: "Vectores con trigonometría",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina una flecha inclinada de largo erre formando un ángulo teta con el suelo. Si la iluminas desde arriba y desde el costado, proyecta dos sombras perpendiculares sobre los ejes.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        walk: [5, 3],
        vector: [[0, 0], [5, 3]],
        points: [[5, 3, "(r·cos θ, r·sen θ)", "#047857"]],
      },
      eq: "x = r · cos(θ)   ·   y = r · sen(θ)",
    },
    {
      say: "La sombra horizontal en el suelo es siempre el módulo por el coseno del ángulo, y la sombra vertical en la pared es el módulo por el seno del ángulo.",
      visual: {
        type: "triangle",
        a: 6,
        b: 8,
        c: 10,
        show: ["tri"],
        labels: { a: "y = r·sen θ", b: "x = r·cos θ", c: "módulo r" },
      },
      eq: "Suelo = {{r·cos θ}}  ·  Pared = {{r·sen θ}}",
    },
    {
      say: "Probemos con un vector de módulo veinte inclinado treinta grados respecto al eje equis. Como seno de treinta grados es cero coma cinco, su componente vertical ye vale veinte por cero coma cinco: diez.",
      visual: {
        type: "lines",
        lines: [
          "Módulo r = 20,  ángulo θ = 30°",
          "y = 20 · sen(30°) = 20 · 0,5 = {{10}}",
        ],
      },
      eq: "y = 20 · 0,5 = {{10}}",
    },
    {
      say: "Y si en vez del ángulo te dan las dos sombras, como seis y ocho, recuperas el largo total de la flecha con Pitágoras: raíz de treinta y seis más sesenta y cuatro, raíz de cien, diez. Ojo con la trampa: nunca sumes seis más ocho para sacar el módulo, ni intercambies coseno con seno cuando el ángulo se mide desde el eje horizontal.",
      visual: {
        type: "lines",
        lines: [
          "Componentes (6, 8)",
          "Módulo |v| = √(6² + 8²) = √100 = {{10}}",
        ],
      },
      eq: "|v| = √(x² + y²) = {{10}}",
    },
    {
      say: "Recuerda las dos sombras de la flecha: sombra horizontal es erre por coseno, sombra vertical es erre por seno, y si son perpendiculares a noventa grados la proyección vale cero.",
      visual: {
        type: "list",
        title: "Las Dos Sombras de la Flecha",
        items: [
          "📏 Componente horizontal (suelo): x = r · cos(θ).",
          "📐 Componente vertical (pared): y = r · sen(θ).",
          "√ Módulo desde componentes: r = √(x² + y²).",
          "⚠️ Ojo con la trampa: el módulo nunca es x + y, y no inviertas cos (suelo) con sen (pared).",
        ],
      },
      eq: "",
    },
  ],
};
