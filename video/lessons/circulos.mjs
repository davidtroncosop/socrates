// Metáfora: La Rueda y la Pizza — borde es una vuelta de rueda (2πr); superficie es la pizza completa (πr²).
export default {
  id: "circulos",
  title: "Radio, perímetro y área",
  grade: "7° Básico",
  beats: [
    {
      say: "Para dominar cualquier círculo piensa en dos objetos cotidianos: la rueda de una bicicleta para el borde, y una pizza para toda la superficie. En ambos, el radio va del centro al borde, y el diámetro son dos radios.",
      visual: { type: "circle", r: 5, show: "diameter" },
      eq: "diámetro = {{2 · r}}",
    },
    {
      say: "¿De dónde sale el número pi? Si haces rodar una rueda una vuelta completa sobre el suelo, avanza justo tres coma catorce diámetros. Ese recorrido es el perímetro.",
      visual: { type: "geoproof", kind: "circle_proof", stage: "unroll" },
      eq: "Perímetro = π · d = {{2 · π · r}}",
    },
    {
      say: "Con una rueda de radio cinco metros: dos por tres coma catorce por cinco da treinta y uno coma cuatro metros en cada vuelta.",
      visual: { type: "circle", r: 5, show: "perimeter" },
      eq: "2 · 3,14 · 5 = {{31,4 m}}",
    },
    {
      say: "¿Y por qué el área es pi por radio al cuadrado? Corta una pizza en doce tajadas e intercálalas: arman un rectángulo de alto erre y base la mitad del borde, o sea pi por erre.",
      visual: { type: "geoproof", kind: "circle_proof", stage: "pizza_rect" },
      eq: "Área = (π · r) · r = {{π · r²}}",
    },
    {
      say: "Con una pizza de radio cinco metros: ojo con el orden, primero eleva el radio al cuadrado, cinco por cinco veinticinco; luego multiplica por tres coma catorce: setenta y ocho coma cinco metros cuadrados.",
      visual: { type: "circle", r: 5, show: "area" },
      eq: "3,14 · 5² = 3,14 · 25 = {{78,5 m²}}",
    },
    {
      say: "Así nunca los confundes: el perímetro es la huella de la rueda al girar y se mide en metros; el área es la pizza completa de adentro y se mide en metros cuadrados.",
      visual: {
        type: "cards",
        items: [
          { icon: "🛞", title: "Perímetro = 2 · π · r", text: "Una vuelta de rueda desenrollada (metros)" },
          { icon: "🍕", title: "Área = π · r²", text: "La pizza completa en tajadas (m²)" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda la rueda y la pizza: el borde es una vuelta de rueda, dos pi por erre; la superficie es la pizza completa, pi por erre al cuadrado, elevando siempre primero el radio.",
      visual: {
        type: "list",
        title: "La Rueda y la Pizza",
        items: ["📏 Diámetro = 2 · r.", "🛞 Borde (rueda): Perímetro = 2 · π · r.", "🍕 Superficie (pizza): Área = π · r² (primero r · r)."],
      },
      eq: "",
    },
  ],
};
