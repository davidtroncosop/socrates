// Metáfora: La Frontera Justa y el Doblez — simetral: frontera a igual distancia de dos puntos; bisectriz: doblez del ángulo.
// Metáforas: la simetral es la frontera justa entre dos puntos; la bisectriz,
// el doblez exacto de un abanico; la transversal de gravedad, la línea de
// equilibrio hacia el punto donde el triángulo se sostiene en un dedo.
export default {
  id: "construcciones",
  title: "Elementos del triángulo",
  grade: "7° Básico",
  beats: [
    {
      say: "La simetral es la frontera justa entre dos puntos: corta el segmento justo por la mitad, en ángulo recto. Cualquier punto de la simetral está a la misma distancia de los dos extremos.",
      visual: { type: "angles", kind: "segment", labels: ["mitad", "mitad"] },
      eq: "Simetral: mitad + 90°",
    },
    {
      say: "Si el segmento mide doce centímetros, la simetral lo deja en dos partes de seis.",
      visual: { type: "angles", kind: "segment", labels: ["6 cm", "6 cm"] },
      eq: "12 ÷ 2 = {{6 cm}}",
    },
    {
      say: "Imagina la bisectriz como el doblez exacto de un abanico: parte un ángulo en dos iguales. La bisectriz de setenta grados deja dos ángulos de treinta y cinco.",
      visual: { type: "angles", kind: "bisector", a: 70, labels: ["35°", "35°"], badge: "bisectriz" },
      eq: "70° ÷ 2 = {{35°}}",
    },
    {
      say: "La transversal de gravedad va de un vértice al punto medio del lado de enfrente. Es una línea de equilibrio: si apoyas el triángulo sobre ella, no se cae hacia ningún lado.",
      visual: { type: "angles", kind: "medians", show: 1 },
    },
    {
      say: "Las tres transversales se cruzan en un solo punto: el centro de gravedad. Ahí el triángulo se sostiene en equilibrio sobre la punta de un dedo.",
      visual: { type: "angles", kind: "medians", show: 3, badge: "G" },
    },
    {
      say: "El centro de gravedad queda a dos tercios del vértice. Si la transversal mide doce centímetros, está a ocho del vértice y a cuatro del lado. Ojo con la trampa: nunca confundas simetral con bisectriz ni midas los dos tercios desde el lado, porque el tramo más largo siempre sale desde el vértice.",
      visual: { type: "bar", total: "Transversal de 12 cm", parts: 3, filled: 2, partLabel: "4 cm", caption: "Desde el vértice: 2/3 = 8 cm" },
      eq: "2/3 de 12 = {{8 cm}}",
    },
    {
      say: "Recuerda la frontera justa y el doblez: la simetral es la frontera a igual distancia de dos puntos, la bisectriz es el doblez que parte el ángulo en dos, y la transversal de gravedad es la línea de equilibrio.",
      visual: {
        type: "list",
        title: "La Frontera Justa y el Doblez",
        items: ["📏 Simetral: mitad del segmento, en 90°.", "🪭 Bisectriz: dobla el ángulo en dos iguales.", "⚖️ Transversales: se cruzan en el centro de gravedad, a 2/3 del vértice.", "⚠️ No confundas simetral (lados en 90°) con bisectriz (ángulos), ni midas 2/3 desde el lado."],
      },
    },
  ],
};
