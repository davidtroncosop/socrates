// Metáfora: Nombre y Apellido del Triángulo — el nombre viene de los lados (Equi/Isó/Escaleno) y el apellido de los ángulos.
export default {
  id: "triangulos-clasificar",
  title: "Clasificar triángulos",
  grade: "6° Básico",
  beats: [
    {
      say: "Un triángulo es una figura cerrada de tres lados y tres ángulos, y todo triángulo tiene nombre y apellido. Su nombre sale de sus lados: equilátero viene de igual, los tres lados iguales; isósceles tiene dos lados iguales, como tus dos piernas; y escaleno recuerda una escalera con tres peldaños de distinto largo.",
      visual: {
        type: "cards",
        items: [
          { icon: "🔺", title: "Equilátero", text: "Equi = 3 lados iguales" },
          { icon: "🦵", title: "Isósceles", text: "2 lados iguales (como 2 piernas)" },
          { icon: "🪜", title: "Escaleno", text: "Escalera: 3 lados todos distintos" },
        ],
      },
      eq: "Nombre → mira sus LADOS",
    },
    {
      say: "Su apellido sale de sus ángulos, mirando el ángulo más grande: acutángulo si los tres son agudos menores a noventa grados, rectángulo si tiene una esquina exacta de noventa grados, y obtusángulo si tiene un ángulo abierto mayor a noventa grados.",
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
      say: "Aquí ves un triángulo rectángulo escaleno: tiene un ángulo recto de noventa grados y sus tres lados miden tres, cuatro y cinco centímetros, todos distintos. Así combinas siempre nombre por lados y apellido por ángulos.",
      visual: {
        type: "triangle",
        a: 3,
        b: 4,
        c: 5,
        show: ["tri"],
        labels: { a: "3 cm", b: "4 cm", c: "5 cm" },
      },
      eq: "3, 4 y 5 cm  ⇒  {{Escaleno rectángulo}}",
    },
    {
      say: "Pero cuidado con la trampa de los tres palitos: no cualesquiera tres medidas cierran un triángulo. Los dos lados más cortos sumados siempre tienen que ser estrictamente mayores que el lado más largo; si son iguales o menores, los palitos no se alcanzan a juntar.",
      visual: {
        type: "lines",
        lines: [
          "¿Cierra con 3, 4 y 9 cm?   3 + 4 = 7 < 9  →  {{NO cierra}}",
          "¿Cierra con 5, 6 y 8 cm?   5 + 6 = 11 > 8  →  {{SÍ cierra}}",
        ],
      },
      eq: "⚠️ Dos lados cortos sumados > lado largo",
    },
    {
      say: "Por ejemplo, si dos lados miden siete y cuatro centímetros, el tercer lado tiene que ser menor que siete más cuatro, once. Por eso el tercer lado entero más largo posible es diez centímetros.",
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
      say: "Recuerda nombre y apellido del triángulo: el nombre sale de los lados con equilátero tres iguales, isósceles dos como piernas y escaleno como escalera; el apellido sale del ángulo más grande, y los dos lados cortos sumados siempre deben superar al más largo.",
      visual: {
        type: "list",
        title: "Nombre y Apellido del Triángulo",
        items: [
          "📏 Nombre (lados): Equilátero (3 =), Isósceles (2 = piernas), Escaleno (escalera ≠).",
          "📐 Apellido (ángulos): Acutángulo (<90°), Rectángulo (=90°), Obtusángulo (>90°).",
          "⚠️ Regla de los palitos: dos lados cortos sumados > lado largo.",
        ],
      },
      eq: "",
    },
  ],
};
