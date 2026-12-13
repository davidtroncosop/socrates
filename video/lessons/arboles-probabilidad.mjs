// Metáfora: El Árbol con Memoria — sin devolver, la segunda rama recuerda lo que salió y el total baja en 1.
export default {
  id: "arboles-probabilidad",
  title: "Diagramas de árbol",
  grade: "1° Medio",
  beats: [
    {
      say: "Un diagrama de árbol es un esquema de ramas que muestra todos los caminos posibles de un experimento paso a paso con sus probabilidades. Imagina una urna con cinco bolitas: dos verdes y tres azules. Sacamos dos seguidas sin devolver la primera.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "5 bolitas",
        branches: [
          { p1: "2/5", label: "1ª Verde", highlight: true },
          { p1: "3/5", label: "1ª Azul", highlight: true },
        ],
        footer: "Primera extracción: 5 bolitas en total",
      },
    },
    {
      say: "Aquí aparece la magia del árbol con memoria: si salió verde y no la devuelves, ya no quedan cinco bolitas, quedan cuatro, y solo una verde.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "5 bolitas",
        branches: [
          { p1: "2/5", label: "1ª Verde", p2: "1/4", end: "2ª Verde", highlight: true },
          { p1: "2/5", label: "1ª Verde", p2: "3/4", end: "2ª Azul", highlight: false },
          { p1: "3/5", label: "1ª Azul", p2: "2/4", end: "2ª Verde", highlight: false },
        ],
        footer: "Sin devolver: el denominador baja de 5 a 4",
      },
      eq: "2ª verde dado 1ª verde = {{1/4}}",
    },
    {
      say: "Para saber la probabilidad de sacar dos verdes seguidas, multiplicamos a lo largo de la rama: dos quintos por un cuarto, igual a dos veinteavos, o un décimo.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "5 bolitas",
        branches: [
          { p1: "2/5", label: "1ª Verde", p2: "1/4", end: "2/20 = 1/10", highlight: true },
          { p1: "2/5", label: "1ª Verde", p2: "3/4", end: "6/20", highlight: false },
          { p1: "3/5", label: "1ª Azul", p2: "2/4", end: "6/20", highlight: false },
        ],
        footer: "A lo largo de una rama siempre se multiplica",
      },
      eq: "P(V y V) = 2/5 · 1/4 = {{1/10}}",
    },
    {
      say: "Y si te preguntan por una de cada color, hay dos ramas ganadoras: verde y azul, o azul y verde. Sumas seis veinteavos más seis veinteavos: doce veinteavos, tres quintos.",
      visual: {
        type: "probspace",
        kind: "tree",
        root: "5 bolitas",
        branches: [
          { p1: "2/5", label: "1ª Verde", p2: "1/4", end: "2/20", highlight: false },
          { p1: "2/5", label: "1ª Verde", p2: "3/4", end: "6/20", highlight: true },
          { p1: "3/5", label: "1ª Azul", p2: "2/4", end: "6/20", highlight: true },
        ],
        footer: "Ramas distintas se suman: 6/20 + 6/20 = 12/20",
      },
      eq: "P(distintas) = 6/20 + 6/20 = {{3/5}}",
    },
    {
      say: "Ojo con la trampa: si el problema dice sin reposición o sin devolver, nunca repitas el mismo denominador en el segundo nivel.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Sin devolver ≠ con devolución", text: "Sin reposición el total baja en 1 en cada extracción" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda el árbol con memoria: sin devolver, la segunda rama recuerda lo que salió y el total baja en uno. Multiplica por la rama y suma las ramas que sirven.",
      visual: {
        type: "list",
        title: "El Árbol con Memoria",
        items: [
          "🌳 Sin devolver, el total de la segunda rama baja en 1.",
          "✖️ En una misma rama: multiplica las probabilidades.",
          "➕ Si sirven varias ramas: suma sus resultados.",
        ],
      },
      eq: "",
    },
  ],
};
