// Metáfora: La Brújula de Cuartos de Vuelta — cada giro de 90° antihorario intercambia x e y y niega la nueva x: (−y, x).
export default {
  id: "rotaciones-plano",
  title: "Rotaciones de 90°, 180° y 270° en el plano",
  grade: "8° Básico",
  beats: [
    {
      say: "Rotar un punto alrededor del origen en el plano cartesiano es girarlo como la aguja de una brújula en cuartos de vuelta. En matemática, un giro positivo va siempre en sentido antihorario, es decir, en contra de las agujas del reloj.",
      visual: {
        type: "plane",
        points: [
          { x: 3, y: 1, label: "(3, 1)" },
          { x: -1, y: 3, label: "90°: (−1, 3)", color: "#e45735" },
        ],
      },
      eq: "90° antihorario: (x, y) → {{(−y, x)}}",
    },
    {
      say: "Mira qué le pasa al punto tres coma uno al girar noventa grados antihorario: salta del primer cuadrante al segundo. El tres y el uno se intercambian de lugar, y la nueva coordenada x cambia de signo: cae en menos uno coma tres.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Giro antihorario", "Regla desde (x, y)", "Ejemplo con (3, 1)"],
        rows: [
          ["90° (¼ vuelta)", "{{(−y, x)}}", "(−1, 3)"],
          ["180° (½ vuelta)", "{{(−x, −y)}}", "(−3, −1)"],
          ["270° (= 90° horario)", "{{(y, −x)}}", "(1, −3)"],
        ],
      },
      eq: "(3, 1) → (−1, 3) → (−3, −1) → (1, −3)",
    },
    {
      say: "Si giras otro cuarto de vuelta llegas a ciento ochenta grados: menos tres coma menos uno, simplemente ambos cambian de signo. Y un tercer cuarto de vuelta llega a doscientos setenta grados antihorario, que es igual a girar noventa grados a favor del reloj: uno coma menos tres.",
      visual: {
        type: "plane",
        points: [
          { x: 3, y: 1, label: "(3, 1)" },
          { x: -3, y: -1, label: "180°: (−3, −1)" },
          { x: 1, y: -3, label: "270°: (1, −3)", color: "#e45735" },
        ],
      },
      eq: "270° antihorario = 90° horario: {{(y, −x)}}",
    },
    {
      say: "Ojo con la trampa clásica: si no recuerdas qué signo cambiar, dibuja rápido un puntito en el primer cuadrante y mira a qué cuadrante cae al girar. En noventa grados antihorario sube al segundo cuadrante, donde x es negativa e y es positiva.",
      visual: {
        type: "cards",
        items: [
          { icon: "🧭", title: "Truco infalible", text: "En 90° y 270° siempre se intercambian x e y." },
          { icon: "👀", title: "Chequea el cuadrante", text: "90° antihorario pasa Q1 → Q2 (−, +); 270° pasa Q1 → Q4 (+, −)." },
        ],
      },
      eq: "90° → (−y, x)  ·  270° → (y, −x)",
    },
    {
      say: "Recuerda la brújula de cuartos de vuelta: en noventa grados antihorario pasas a menos y coma x, en ciento ochenta cambias ambos signos, y en doscientos setenta antihorario pasas a y coma menos x.",
      visual: {
        type: "list",
        title: "La Brújula de Cuartos de Vuelta",
        items: [
          "↺ 90° antihorario: (x, y) → (−y, x).",
          "🔄 180°: (x, y) → (−x, −y).",
          "↻ 270° antihorario (o 90° horario): (x, y) → (y, −x).",
          "👀 Comprueba siempre en qué cuadrante debe caer el punto.",
        ],
      },
      eq: "",
    },
  ],
};
