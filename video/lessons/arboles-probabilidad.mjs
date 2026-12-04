// Metáfora (3D): una bolsa transparente. Al sacar sin devolver, la bolsa
// cambia; el árbol ordena los caminos: se multiplica por la rama y se suma
// entre ramas. Bolsa de 4 rojas y 2 azules (distinta de los ejercicios).
const urn = (out, more = {}) => ({ type: "urn3d", balls: [{ color: "red", n: 4 }, { color: "blue", n: 2 }], out, ...more });
const tree = (hl = {}) => ({
  type: "board3d",
  x: [-1, 9],
  y: [-1, 7],
  axes: false,
  grid: false,
  items: [
    { id: "r1", kind: "seg", from: [0, 3], to: [3.5, 5], color: hl.rr || hl.ra ? "red" : "gray", width: hl.rr || hl.ra ? 0.07 : 0.04, label: "4/6", dy: 0.4 },
    { id: "a1", kind: "seg", from: [0, 3], to: [3.5, 1], color: hl.ar ? "green" : "gray", width: hl.ar ? 0.07 : 0.04, label: "2/6", dy: -0.4 },
    { id: "rr", kind: "seg", from: [3.5, 5], to: [7, 6.2], color: hl.rr ? "red" : "gray", width: hl.rr ? 0.07 : 0.04, label: "3/5", dy: 0.35 },
    { id: "ra", kind: "seg", from: [3.5, 5], to: [7, 3.8], color: hl.ra ? "green" : "gray", width: hl.ra ? 0.07 : 0.04, label: "2/5", dy: -0.35 },
    { id: "ar", kind: "seg", from: [3.5, 1], to: [7, 2.2], color: hl.ar ? "green" : "gray", width: hl.ar ? 0.07 : 0.04, label: "4/5", dy: 0.35 },
    { id: "aa", kind: "seg", from: [3.5, 1], to: [7, -0.2], color: "gray", label: "1/5", dy: -0.35 },
    { id: "p0", kind: "point", at: [0, 3], color: "ink", label: "" },
    { id: "pr", kind: "point", at: [3.5, 5], color: "red", label: "" },
    { id: "pa", kind: "point", at: [3.5, 1], color: "blue", label: "" },
    { id: "prr", kind: "point", at: [7, 6.2], color: "red", label: "roja · roja", dx: 1.4, dy: 0 },
    { id: "pra", kind: "point", at: [7, 3.8], color: "blue", label: "roja · azul", dx: 1.4, dy: 0 },
    { id: "par", kind: "point", at: [7, 2.2], color: "red", label: "azul · roja", dx: 1.4, dy: 0 },
    { id: "paa", kind: "point", at: [7, -0.2], color: "blue", label: "azul · azul", dx: 1.4, dy: 0 },
  ],
});

export default {
  id: "arboles-probabilidad",
  title: "Diagramas de árbol",
  grade: "1° Medio",
  beats: [
    {
      say: "En esta bolsa hay seis bolitas: cuatro rojas y dos azules. Vamos a sacar dos, sin devolverlas.",
      visual: urn([]),
      eq: "",
    },
    {
      say: "La primera sale roja con probabilidad cuatro de seis: hay cuatro rojas entre seis.",
      visual: urn(["red"]),
      eq: "P(1ª roja) = 4/6",
    },
    {
      say: "Ojo: no la devolvemos, y el árbol tiene memoria. Ahora quedan cinco bolitas, y solo tres son rojas.",
      eq: "Quedan 5:  3 rojas y 2 azules",
    },
    {
      say: "Por eso, la segunda sale roja con probabilidad tres de cinco.",
      visual: urn(["red", "red"]),
      eq: "P(2ª roja) = 3/5",
    },
    {
      say: "Un diagrama de árbol ordena todas las posibilidades. Cada rama lleva su probabilidad.",
      visual: tree(),
      eq: "",
    },
    {
      say: "Para un camino, multiplica a lo largo de las ramas. Roja y roja: cuatro sextos por tres quintos, dos quintos.",
      visual: tree({ rr: true }),
      eq: "4/6 · 3/5 = 12/30 = {{2/5}}",
    },
    {
      say: "Para varios caminos, súmalos. Una de cada color es roja-azul, más azul-roja: ocho quinceavos.",
      visual: tree({ ra: true, ar: true }),
      eq: "4/6 · 2/5 + 2/6 · 4/5 = 16/30 = {{8/15}}",
    },
    {
      say: "Recuerda: sin devolver, la bolsa cambia en cada sacada. Multiplica por la rama, y suma entre ramas.",
      visual: { type: "list", title: "Diagramas de árbol", items: ["👜 Sin devolver: la bolsa cambia", "✖️ Un camino: multiplica por la rama", "➕ Varios caminos: suma"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Sin devolver, la segunda rama recuerda lo que salió: el total baja en uno.",
      caption: "Sin devolver, la segunda rama recuerda lo que salió: el total baja en 1.",
      visual: { type: "cards", items: [{ icon: "🎲", title: "El Árbol con Memoria", text: "Sin devolver, la segunda rama recuerda lo que salió: el total baja en 1." }] },
      eq: "",
    },
  ],
};
