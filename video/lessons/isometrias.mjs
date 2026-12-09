// Metáfora: el espejo y la media vuelta — la figura se mueve entera, sin
// deformarse: cada vértice hace el mismo movimiento.
const plane = (more) => ({ type: "plane", min: -6, max: 6, ...more });
const T = [[1, 1], [4, 1], [1, 3]];
const map = (f) => T.map(f);

export default {
  id: "isometrias",
  title: "Mover figuras: traslación, reflexión y rotación",
  grade: "8° Básico",
  beats: [
    {
      say: "Mover una figura sin cambiar su forma ni su tamaño se llama isometría. Hay tres: trasladar, reflejar y rotar. La figura se mueve entera: cada vértice hace el mismo movimiento.",
      visual: plane({ polygons: [T] }),
    },
    {
      say: "Trasladar es deslizar. El triángulo se desliza con el vector uno, dos: a cada vértice se le suma uno en la x y dos en la y.",
      visual: plane({ polygons: [T, map(([x, y]) => [x + 1, y + 2])], vector: [[1, 1], [1, 2]] }),
      eq: "(x, y) → (x + 1, y + 2)",
    },
    {
      say: "Reflejar en el eje y es como un espejo vertical: el triángulo se ve al otro lado. El vértice tres, dos llega a menos tres, dos: cambia el signo de la x.",
      visual: plane({ mirror: "y", polygons: [[[1, 1], [3, 2], [1, 3]], [[-1, 1], [-3, 2], [-1, 3]]] }),
      eq: "(3, 2) → (−3, 2)",
    },
    {
      say: "En el espejo del eje x, cambia el signo de la y. El vértice dos, cuatro llega a dos, menos cuatro.",
      visual: plane({ mirror: "x", polygons: [[[1, 2], [2, 4], [4, 2]], [[1, -2], [2, -4], [4, -2]]] }),
      eq: "(2, 4) → (2, −4)",
    },
    {
      say: "Rotar media vuelta alrededor del origen cambia los dos signos. El vértice dos, cinco llega a menos dos, menos cinco, y el triángulo queda de cabeza.",
      visual: plane({ polygons: [[[1, 2], [2, 5], [3, 2]], [[-1, -2], [-2, -5], [-3, -2]]] }),
      eq: "(2, 5) → (−2, −5)",
    },
    {
      say: "Los movimientos se pueden encadenar. El punto uno, tres reflejado en el eje y llega a menos uno, tres; si después lo trasladas con el vector cuatro, cero, llega a tres, tres.",
      visual: plane({ mirror: "y", points: [[1, 3], [-1, 3], [3, 3]], vector: [[-1, 3], [4, 0]] }),
      eq: "(1, 3) → (−1, 3) → {{(3, 3)}}",
    },
    {
      say: "Recuerda: trasladar es sumar el vector. En el espejo del eje y cambia la x; en el del eje x, la y. Media vuelta cambia las dos. Y la figura nunca se deforma.",
      visual: {
        type: "list",
        title: "El Molde que No se Deforma",
        items: ["➡️ Trasladar: suma el vector.", "🪞 Eje y: cambia el signo de x.", "🪞 Eje x: cambia el signo de y.", "🔄 Media vuelta: cambian las dos.", "🔗 Se pueden encadenar."],
      },
    },
  ],
};
