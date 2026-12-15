// Metáfora: El Ángulo que Sale Afuera — el ángulo exterior suma los dos interiores lejanos; lados iguales dan ángulos iguales.
export default {
  id: "triangulos-propiedades",
  title: "Ángulo exterior y triángulos notables",
  grade: "7° Básico",
  beats: [
    {
      say: "En todo triángulo, si prolongas uno de sus lados aparece un ángulo exterior afuera de esa esquina. Como el interior vecino y el exterior suman ciento ochenta grados, y los tres interiores también suman ciento ochenta, el ángulo exterior siempre es igual a la suma de los dos interiores lejanos.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 48,
        b: 67,
        labels: ["48°", "67°", "65°"],
      },
      eq: "Ángulo exterior = 48° + 67° = {{115°}}",
    },
    {
      say: "Ese atajo ahorra pasos: en vez de calcular el tercer ángulo interior y volver a restarlo de ciento ochenta, simplemente sumas los dos ángulos interiores que están lejos. Cuarenta y ocho más sesenta y siete da ciento quince grados al instante.",
      visual: {
        type: "lines",
        lines: [
          "Interior vecino = 180° − (48° + 67°) = 65°",
          "Exterior = 180° − 65° = 48° + 67° = {{115°}}",
        ],
      },
      eq: "ext = α + β",
    },
    {
      say: "La otra propiedad clave viene de la simetría de los triángulos notables: en un triángulo isósceles hay dos lados iguales, así que los dos ángulos frente a ellos también son iguales. Si el ángulo superior mide veinticuatro grados, quedan ciento cincuenta y seis para repartir en dos: setenta y ocho grados cada ángulo basal.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Triángulo", "Lados", "Ángulos"],
        rows: [
          ["Isósceles", "2 lados iguales", "{{2 ángulos basales iguales}}"],
          ["Equilátero", "3 lados iguales", "{{60°, 60° y 60°}}"],
        ],
      },
      eq: "(180° − 24°) ÷ 2 = {{78°}}",
    },
    {
      say: "Y en un triángulo equilátero los tres lados miden lo mismo, así que los ciento ochenta grados se reparten en tres partes iguales: siempre sesenta grados en cada esquina, sin importar qué tan grande o chico sea el triángulo.",
      visual: {
        type: "angles",
        kind: "tri",
        a: 60,
        b: 60,
        labels: ["60°", "60°", "60°"],
      },
      eq: "180° ÷ 3 = {{60°}}",
    },
    {
      say: "Ojo con dos trampas frecuentes: el ángulo exterior suma los dos interiores lejanos, nunca el ángulo vecino. Y en un isósceles, cuando te dan el ángulo de la base recuerda que aparece dos veces antes de restarlo de ciento ochenta.",
      visual: {
        type: "cards",
        items: [
          { icon: "👀", title: "Trampa 1 · Exterior", text: "Suma los dos interiores lejanos, no el vecino." },
          { icon: "2️⃣", title: "Trampa 2 · Isósceles", text: "El ángulo basal se cuenta dos veces: 180° − 2 · basal." },
        ],
      },
      eq: "ext = α + β  ·  vértice = 180° − 2 · basal",
    },
    {
      say: "Recuerda el ángulo que sale afuera: el ángulo exterior equivale a la suma de los dos interiores no adyacentes, en un isósceles a lados iguales corresponden ángulos iguales, y en un equilátero cada ángulo mide sesenta grados.",
      visual: {
        type: "list",
        title: "El Ángulo que Sale Afuera",
        items: [
          "↗️ Ángulo exterior = suma de los dos interiores lejanos.",
          "🔺 Isósceles: dos ángulos basales iguales.",
          "⚖️ Equilátero: tres ángulos de 60° siempre.",
          "🔁 Si ya conoces el exterior y un lejano, resta para hallar el otro.",
        ],
      },
      eq: "",
    },
  ],
};
