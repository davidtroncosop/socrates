// Metáfora: Las Baldosas que se Multiplican — si los lados crecen por k, el área crece por k², nunca por k.
export default {
  id: "homotecia-propiedades",
  title: "Propiedades de la homotecia",
  grade: "1° Medio",
  beats: [
    {
      say: "Una homotecia es una transformación geométrica que agranda o achica una figura desde un centro O manteniendo su forma exacta. Imagina agrandar un patio de baldosas: sus ángulos siguen intactos, sus lados siguen paralelos y cada largo se multiplica por ka.",
      visual: {
        type: "plane",
        min: 0,
        max: 8,
        polygons: [
          [[1, 1], [3, 1], [1, 2]],
          [[2, 2], [6, 2], [2, 4]],
        ],
        points: [[0, 0, "Centro O"]],
      },
      eq: "Razón k = 2  →  lados × 2",
    },
    {
      say: "Pero atención con el área: si duplicas cada lado con razón dos, no caben dos copias adentro, caben dos por dos, cuatro copias. Si triplicas cada lado, caben tres por tres, nueve baldosas.",
      visual: {
        type: "shape",
        kind: "rect",
        base: 3,
        height: 3,
        grid: true,
        labels: { base: "3 veces el ancho", height: "3 veces el alto" },
      },
      eq: "Área nueva = {{k²}} · Área original",
    },
    {
      say: "Veamos un ejemplo rápido: un polígono de perímetro doce centímetros y área nueve centímetros cuadrados sufre una homotecia de razón dos. El perímetro se duplica a veinticuatro, pero el área se multiplica por dos al cuadrado, cuatro: treinta y seis centímetros cuadrados.",
      visual: {
        type: "lines",
        lines: [
          "Perímetro nuevo = |k| · P = 2 · 12 = {{24 cm}}",
          "Área nueva = k² · A = 2² · 9 = 4 · 9 = {{36 cm²}}",
        ],
      },
      eq: "P' = 24 cm  ·  A' = {{36 cm²}}",
    },
    {
      say: "Y si la razón ka es negativa, como menos dos, la figura además se da vuelta al otro lado del centro multiplicando cada coordenada por menos dos. Pero el área sigue creciendo por menos dos al cuadrado, cuatro.",
      visual: {
        type: "plane",
        min: -5,
        max: 5,
        points: [
          [2, 1, "P(2, 1)", "#145ce6"],
          [-4, -2, "P'(−4, −2)", "#047857"],
        ],
        vector: [[0, 0], [-4, -2]],
      },
      eq: "k = −2:  (2, 1) → {{(−4, −2)}}",
    },
    {
      say: "Recuerda las baldosas que se multiplican: el perímetro crece por valor absoluto de ka, pero adentro caben ka al cuadrado copias, así que el área siempre crece al cuadrado.",
      visual: {
        type: "list",
        title: "Las Baldosas que se Multiplican",
        items: [
          "📏 Lados y perímetro se multiplican por |k|.",
          "📦 El área se multiplica por k² (si k = 3, caben 9 copias).",
          "🔄 Si k < 0, la figura se invierte al otro lado del centro.",
        ],
      },
      eq: "",
    },
  ],
};
