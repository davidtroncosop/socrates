// Metáfora: El Triángulo, Medio Rectángulo — todo triángulo es la mitad de un rectángulo: base por altura dividido en 2.
export default {
  id: "area-triangulos",
  title: "Área de triángulos y paralelogramos",
  grade: "7° Básico",
  beats: [
    {
      say: "El área mide cuánta superficie cubre una figura por dentro, contada en cuadrados iguales. Imagina un piso cubierto de baldosas cuadradas de un centímetro: en este rectángulo caben cinco baldosas de largo por tres de alto.",
      visual: { type: "shape", kind: "rect", base: 5, height: 3, grid: true, labels: { base: "5 cm", height: "3 cm" } },
    },
    {
      say: "Cinco baldosas por fila y tres filas dan quince baldosas: el área del rectángulo es quince centímetros cuadrados.",
      eq: "5 · 3 = 15 cm²",
    },
    {
      say: "Ahora corta un rectángulo por la mitad y aparece el secreto: todo triángulo es medio rectángulo. Si lo encierras en una caja de seis por cuatro, el triángulo ocupa exactamente la mitad.",
      visual: { type: "shape", kind: "triangle", base: 6, height: 4, labels: { base: "6 cm", height: "4 cm" } },
      eq: "6 · 4 = 24",
    },
    {
      say: "Por eso el área del triángulo es base por altura, dividido en dos. Seis por cuatro da veinticuatro, y nunca olvides partirlo a la mitad: doce centímetros cuadrados.",
      eq: "6 · 4 ÷ 2 = 12 cm²",
    },
    {
      say: "¿Y un paralelogramo inclinado? Si recortas con tijera el triángulo que sobra en un costado y lo pegas en el otro, se transforma en un rectángulo perfecto.",
      visual: { type: "shape", kind: "parallelogram", base: 7, height: 3, labels: { base: "7 cm", height: "3 cm" } },
      eq: "",
    },
    {
      say: "Como ese rectángulo conserva la misma base y la misma altura, el área del paralelogramo es simplemente base por altura: siete por tres, veintiuno.",
      visual: { type: "shape", kind: "parallelogram", base: 7, height: 3, asRect: true, labels: { base: "7 cm", height: "3 cm" } },
      eq: "7 · 3 = 21 cm²",
    },
    {
      say: "Ojo con el error clásico: la altura siempre se mide derecha, formando una esquina recta de noventa grados con la base, nunca por el lado inclinado.",
      visual: { type: "cards", items: [{ icon: "📏", title: "La altura se mide derecha", text: "Forma una esquina recta con la base: no es el lado inclinado" }] },
      eq: "",
    },
    {
      say: "Recuerda que el triángulo es medio rectángulo: multiplica base por altura y divide en dos; en rectángulos y paralelogramos es base por altura, midiendo siempre la altura derecha.",
      visual: {
        type: "list",
        title: "El Triángulo, Medio Rectángulo",
        items: ["🔺 Triángulo: medio rectángulo → base · altura ÷ 2.", "🟦 Rectángulo y ▱ paralelogramo: base · altura.", "📏 La altura siempre va derecha, nunca inclinada."],
      },
    },
  ],
};
