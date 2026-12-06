// Metáfora: Los Cuatro Cruces del Triángulo — simetral corta perpendicular por el medio; bisectriz parte el ángulo en dos iguales.
export default {
  id: "construcciones",
  title: "Elementos del triángulo",
  grade: "7° Básico",
  beats: [
    {
      say: "Dentro de un triángulo viven cuatro cruces notables, cada uno nacido de un tipo de línea especial. La primera es la simetral: como un espejo perpendicular, corta un lado justo por la mitad formando un ángulo recto.",
      visual: { type: "angles", kind: "straight", a: 90, labels: ["90°", "90°"] },
      eq: "Simetral: mitad + ángulo recto",
    },
    {
      say: "Si el lado mide diez centímetros, la simetral lo parte en dos tramos iguales de cinco centímetros y sube derecha a noventa grados.",
      visual: { type: "lines", lines: ["10 cm ÷ 2 = {{5 cm}}"] },
      eq: "",
    },
    {
      say: "La segunda línea es la bisectriz, que parte un ángulo en dos mitades exactas. Ojo con no confundirla con la simetral: la bisectriz de ochenta grados deja dos ángulos de cuarenta.",
      visual: { type: "angles", kind: "straight", a: 40, labels: ["40°", null] },
      eq: "80° ÷ 2 = 40°",
    },
    {
      say: "La tercera es la transversal de gravedad, que une cada vértice con el punto medio del lado de enfrente. Cuando las tres se cruzan, nace el centro de gravedad: el punto exacto donde el triángulo de cartón se equilibra sobre un dedo.",
      visual: { type: "angles", kind: "triangle", a: 60, b: 60, labels: [null, null, null] },
      eq: "",
    },
    {
      say: "Ese cruce de equilibrio siempre queda a dos tercios desde el vértice. Si la transversal mide nueve centímetros, el centro está a seis del vértice y a tres del lado.",
      visual: { type: "lines", lines: ["9 ÷ 3 = 3", "3 · 2 = {{6}}"] },
      eq: "2/3 de 9 = 6",
    },
    {
      say: "Recuerda los cuatro cruces del triángulo: la simetral corta el lado perpendicular por el medio, la bisectriz parte el ángulo en dos iguales, y las transversales se cruzan en el centro de gravedad a dos tercios del vértice.",
      visual: {
        type: "list",
        title: "Los Cuatro Cruces del Triángulo",
        items: ["📏 Simetral: mitad del lado en 90°.", "📐 Bisectriz: mitad del ángulo.", "⚖️ Transversales: centro de gravedad a 2/3 del vértice."],
      },
      eq: "",
    },
  ],
};
