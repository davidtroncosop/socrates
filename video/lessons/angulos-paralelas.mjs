// Metáfora: Las Vías de Dos Colores — una transversal sobre paralelas pinta solo 2 colores que suman 180°.
export default {
  id: "angulos-paralelas",
  title: "Ángulos entre paralelas",
  grade: "6° Básico",
  beats: [
    {
      say: "Cuando una recta transversal cruza dos vías paralelas, se forman ocho ángulos, pero hay un secreto increíble: en realidad solo existen dos tamaños, como dos colores, azul y ámbar.",
      visual: {
        type: "angles",
        kind: "cross",
        a: 50,
        labels: ["50°", "130°", "50°", "130°"],
      },
      eq: "50° + 130° = {{180°}}",
    },
    {
      say: "Todos los ángulos del mismo color miden exactamente igual: los correspondientes en la misma esquina, los alternos internos que forman una zeta, y los opuestos por el vértice.",
      visual: {
        type: "cards",
        items: [
          { icon: "📐", title: "Mismo color = iguales", text: "Correspondientes (F) y alternos internos (Z) miden igual" },
          { icon: "➕", title: "Distinto color = 180°", text: "Colaterales internos o sobre una recta suman 180°" },
        ],
      },
      eq: "Azul + Ámbar = {{180°}}",
    },
    {
      say: "Por ejemplo, si conoces un solo ángulo de setenta grados, su correspondiente en la otra paralela también mide setenta grados, su alterno interno mide setenta, y su colateral interno mide ciento ochenta menos setenta: ciento diez grados.",
      visual: {
        type: "lines",
        lines: [
          "Ángulo conocido = [[70°]] (azul)",
          "Correspondiente y alterno interno = {{70°}}",
          "Colateral interno = 180° − 70° = {{110°}}",
        ],
      },
      eq: "180° − 70° = {{110°}}",
    },
    {
      say: "Y si armas un triángulo encerrado entre dos paralelas con ángulos de base cincuenta y sesenta grados, el ángulo de arriba completa los ciento ochenta grados del triángulo: setenta grados.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 50,
        b: 60,
        labels: ["50°", "60°", "70°"],
      },
      eq: "180° − (50° + 60°) = {{70°}}",
    },
    {
      say: "Recuerda las vías de dos colores: una transversal sobre paralelas pinta solo dos medidas; los del mismo color son iguales y dos de distinto color suman ciento ochenta grados.",
      visual: {
        type: "list",
        title: "Las Vías de Dos Colores",
        items: [
          "🔵 Correspondientes y alternos internos tienen igual medida.",
          "🟡 Colaterales internos suman 180°.",
          "📐 En cualquier triángulo los 3 ángulos siempre suman 180°.",
        ],
      },
      eq: "",
    },
  ],
};
