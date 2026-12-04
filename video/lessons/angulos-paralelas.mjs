// Metáfora v2 (Giros): las vías de dos colores. Una transversal sobre vías
// paralelas pinta solo dos colores de ángulos: los azules son iguales entre sí
// y azul + ámbar = 180°. Ángulo de 70° (distinto de los ejercicios).
const M = Math.tan((70 * Math.PI) / 180);
const N = 1 - M * 2;
const XU = (4 - N) / M; // cruce con la vía de arriba
const base = [
  { id: "p1", kind: "line", m: 0, n: 1, color: "gray" },
  { id: "p2", kind: "line", m: 0, n: 4, color: "gray" },
  { id: "t", kind: "line", m: M, n: N, color: "ink" },
];
const board = (items) => ({ type: "board3d", x: [-1, 9], y: [-1, 6], items: [...base, ...items] });
const blue = (id, at, from, label = "70°") => ({ id, kind: "angle", at, from, to: from + 70, r: 0.8, color: "blue", label });
const amber = (id, at, from, label = "110°") => ({ id, kind: "angle", at, from, to: from + 110, r: 0.8, color: "amber", label });
const lowBlue = blue("b1", [2, 1], 0);

export default {
  id: "angulos-paralelas",
  title: "Ángulos entre paralelas",
  grade: "6° Básico",
  beats: [
    { say: "Dos rectas paralelas, como las vías de un tren, cortadas por una recta inclinada: la transversal.", visual: board([]), eq: "" },
    { say: "En cada cruce se forman ángulos. Pintamos de azul este, que mide setenta grados.", visual: board([lowBlue]) },
    { say: "Su correspondiente, en el mismo lugar del otro cruce, también es azul: setenta. Es como copiar el cruce más arriba.", visual: board([lowBlue, blue("b2", [XU, 4], 0)]), eq: "Correspondientes: {{iguales}}" },
    { say: "El alterno interno, al otro lado de la transversal y entre las vías, también es azul: setenta.", visual: board([lowBlue, blue("b2", [XU, 4], 0), blue("b3", [XU, 4], 180)]), eq: "Alternos internos: {{iguales}}" },
    {
      say: "Los ángulos que quedan son de otro color: ámbar. Cada ámbar completa una línea recta con un azul: miden ciento diez.",
      visual: board([lowBlue, blue("b2", [XU, 4], 0), blue("b3", [XU, 4], 180), blue("b4", [2, 1], 180), amber("a1", [2, 1], 70), amber("a2", [2, 1], 250), amber("a3", [XU, 4], 70), amber("a4", [XU, 4], 250)]),
      eq: "70 + 110 = {{180}}",
    },
    { say: "Solo hay dos colores: todos los azules miden lo mismo, todos los ámbar miden lo mismo, y un azul más un ámbar siempre suman ciento ochenta.", eq: "azul + ámbar = {{180°}}" },
    {
      say: "Recuerda: correspondientes y alternos internos son iguales; los colaterales internos, un azul y un ámbar, suman ciento ochenta grados.",
      visual: { type: "list", title: "Ángulos entre paralelas", items: ["🔵 Mismo color: ángulos iguales", "🔵 + 🟠 = 180°", "🛤️ Correspondientes y alternos: iguales · colaterales: suman 180°"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Una transversal sobre vías paralelas pinta solo dos colores: los del mismo color son iguales, y azul más ámbar es ciento ochenta grados.",
      caption: "Una transversal sobre vías paralelas pinta solo 2 colores: los del mismo color son iguales y azul + ámbar = 180°.",
      visual: { type: "cards", items: [{ icon: "🕐", title: "Las Vías de Dos Colores", text: "Una transversal sobre vías paralelas pinta solo 2 colores: los del mismo color son iguales y azul + ámbar = 180°." }] },
      eq: "",
    },
  ],
};
