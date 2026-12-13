// Metáfora: tres conos de agua llenan exactamente un cilindro de igual base y altura.
export default {
  id: "cono",
  title: "Volumen del cono",
  grade: "1° Medio",
  beats: [
    {
      say: "El volumen del cono mide el espacio que cabe dentro de este cuerpo y es exactamente un tercio del cilindro con la misma base y altura. Imagina un cono y un cilindro iguales: ¿cuántos conos de agua necesitas para llenar el cilindro?",
      visual: { type: "pouring3d", scene: "cones3", pours: 0 },
    },
    {
      say: "Vaciamos el primer cono: el agua sube justo hasta un tercio de la altura del cilindro.",
      visual: { type: "pouring3d", scene: "cones3", pours: 1 },
      eq: "1 cono = {{1/3}} del cilindro",
    },
    {
      say: "Con el segundo cono llegamos a dos tercios. Y con el tercer cono el cilindro se llena hasta el borde exacto.",
      visual: { type: "pouring3d", scene: "cones3", pours: 3 },
      eq: "3 conos = 1 cilindro  ⇒  V = {{(π · r² · h) ÷ 3}}",
    },
    {
      say: "Probemos con radio seis y altura cinco. Primero el cilindro completo: tres coma catorce por treinta y seis por cinco da quinientos sesenta y cinco coma dos.",
      visual: { type: "lines", lines: ["radio r = 6 cm · altura h = 5 cm", "Cilindro: 3,14 · 6² · 5 = [[565,2]]"] },
      eq: "3,14 · 36 · 5 = 565,2",
    },
    {
      say: "Ahora dividimos en tres para quedarnos con un solo cono: ciento ochenta y ocho coma cuatro centímetros cúbicos.",
      visual: { type: "lines", lines: ["Cono = cilindro ÷ 3", "565,2 ÷ 3 = {{188,4 cm³}}"] },
      eq: "565,2 ÷ 3 = {{188,4 cm³}}",
    },
    {
      say: "Ojo con la trampa clásica: el cono no es la mitad del cilindro, es un tercio.",
      visual: { type: "pouring3d", scene: "cones3", stage: "compare" },
      eq: "",
    },
    {
      say: "Recuerda el trasvase: calcula el cilindro entero, pi por radio al cuadrado por altura, y divide en tres.",
      visual: {
        type: "list",
        title: "Tres Conos Llenan un Cilindro",
        items: ["🥫 Cilindro: π · r² · h.", "🍦 Cono: cilindro ÷ 3 (3 conos lo llenan).", "🚫 Nunca dividas por 2."],
      },
      eq: "",
    },
  ],
};
