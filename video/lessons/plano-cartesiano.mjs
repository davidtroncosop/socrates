// Metáfora: primero caminas por la calle, después subes al edificio.
export default {
  id: "plano-cartesiano",
  title: "El plano cartesiano",
  grade: "7° Básico",
  beats: [
    {
      say: "El plano cartesiano es un sistema de dos ejes perpendiculares que permite ubicar cada punto con un par ordenado equis coma ye. Es como un mapa: primero caminas por la calle en equis, y después subes al edificio en ye.",
      visual: { type: "plane" },
    },
    {
      say: "El punto tres, dos: camina tres hacia la derecha y sube dos.",
      visual: { type: "plane", walk: [3, 2], points: [[3, 2]] },
      eq: "(3, 2)",
    },
    {
      say: "Ojo con la trampa: nunca inviertas el orden de las coordenadas ni subas antes de caminar. Dos coma tres es otro punto distinto a tres coma dos: primero caminas dos y luego subes tres.",
      visual: { type: "plane", walk: [2, 3], points: [[3, 2], [2, 3]] },
      eq: "(3, 2) ≠ (2, 3)",
    },
    {
      say: "Un vector mueve un punto. El vector cuatro, uno dice: cuatro a la derecha y uno hacia arriba.",
      visual: { type: "plane", points: [[3, 2]], vector: [[3, 2], [4, 1]] },
      eq: "vector (4, 1)",
    },
    {
      say: "Sumas el vector al punto: tres más cuatro es siete, y dos más uno es tres. El punto llega a siete, tres.",
      visual: { type: "plane", points: [[3, 2], [7, 3]], vector: [[3, 2], [4, 1]] },
      eq: "(3 + 4, 2 + 1) = (7, 3)",
    },
    {
      say: "Recuerda: primero la x, lo que caminas; después la y, lo que subes. Para mover con un vector, suma cada número a su coordenada.",
      visual: {
        type: "list",
        title: "Primero Caminas, Luego Subes",
        items: ["🚶 Primero x: lo que caminas.", "🏢 Después y: lo que subes.", "➡️ Vector: suma a cada coordenada.", "⚠️ Cuidado: nunca inviertas (x, y); (3, 2) y (2, 3) son puntos distintos."],
      },
      eq: "",
    },
  ],
};
