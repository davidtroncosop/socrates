// Metáfora: Nombre y Apellido del Triángulo — el nombre viene de los lados y el apellido viene de los ángulos.
export default {
  id: "triangulos-clasificar",
  title: "Clasificar triángulos",
  grade: "6° Básico",
  beats: [
    {
      say: "Todo triángulo tiene nombre y apellido. Su nombre viene de sus lados: equilátero si los tres lados son iguales, isósceles si tiene dos lados iguales, y escaleno si los tres son distintos.",
      visual: {
        type: "cards",
        items: [
          { icon: "📐", title: "Nombre (por lados)", text: "Equilátero (3 =) · Isósceles (2 =) · Escaleno (0 =)" },
        ],
      },
      eq: "Nombre → mira sus LADOS",
    },
    {
      say: "Su apellido viene de sus ángulos: acutángulo si los tres son agudos, rectángulo si tiene un ángulo recto de noventa grados, y obtusángulo si tiene un ángulo obtuso mayor a noventa grados.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 35,
        b: 25,
        labels: ["35°", "25°", "120° (obtuso)"],
      },
      eq: "Un ángulo > 90°  ⇒  {{Obtusángulo}}",
    },
    {
      say: "Pero ojo: no cualesquiera tres palitos logran cerrar un triángulo. Los dos lados más cortos sumados siempre tienen que ganarle estrictamente al lado más largo.",
      visual: {
        type: "lines",
        lines: [
          "¿Se arma con 3, 4 y 9 cm?   3 + 4 = 7 < 9  →  {{NO cierra}}",
          "¿Se arma con 5, 6 y 8 cm?   5 + 6 = 11 > 8  →  {{SÍ cierra}}",
        ],
      },
      eq: "Suma de 2 lados > tercer lado",
    },
    {
      say: "Por ejemplo, si dos lados miden siete y cuatro centímetros, el tercer lado tiene que ser menor que siete más cuatro, once. Así que el tercer lado entero más largo posible es diez centímetros.",
      visual: {
        type: "lines",
        lines: [
          "Lados 7 y 4:  el tercero debe ser menor que 7 + 4 = [[11]]",
          "Tercer lado entero más largo = {{10 cm}}",
        ],
      },
      eq: "Tercer lado entero máximo = (a + b) − 1",
    },
    {
      say: "Recuerda nombre y apellido del triángulo: el nombre sale de los lados, el apellido sale del ángulo más grande, y dos lados sumados siempre deben superar al tercero.",
      visual: {
        type: "list",
        title: "Nombre y Apellido del Triángulo",
        items: [
          "📏 Nombre (lados): equilátero (3 =), isósceles (2 =), escaleno (todos ≠).",
          "📐 Apellido (ángulos): acutángulo (<90°), rectángulo (=90°), obtusángulo (>90°).",
          "⚠️ Desigualdad triangular: la suma de dos lados siempre supera al tercero.",
        ],
      },
      eq: "",
    },
  ],
};
