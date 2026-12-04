// Metáfora (3D): rayos que salen de un punto P y atraviesan una rueda. El
// producto PA · PB es el mismo para todas las secantes, y igual a PT².
const P = [-5, 0];
const base = [
  { id: "c", kind: "circle", c: [0, 0], r: 3, color: "blue", width: 0.05 },
  { id: "P", kind: "point", at: P, label: "P", color: "ink" },
];
const s1 = [
  { id: "s1", kind: "seg", from: P, to: [3, 0], color: "purple", width: 0.045 },
  { id: "A", kind: "point", at: [-3, 0], label: "A", dy: -0.5 },
  { id: "B", kind: "point", at: [3, 0], label: "B", dy: -0.5 },
];
const s2 = [
  { id: "s2", kind: "seg", from: P, to: [1.73, 2.45], color: "amber", width: 0.045 },
  { id: "C", kind: "point", at: [-2.9, 0.76], label: "C", color: "amber" },
  { id: "D", kind: "point", at: [1.73, 2.45], label: "D", color: "amber" },
];
const board = (items) => ({ type: "board3d", x: [-6, 4], y: [-3.6, 4], axes: false, items: [...base, ...items] });

export default {
  id: "circunferencia-secantes",
  title: "Secantes, tangentes y ángulos en la circunferencia",
  grade: "3° Medio",
  beats: [
    { say: "Desde un punto P afuera de la circunferencia, una secante la cruza en dos puntos: A y B.", visual: board(s1), eq: "" },
    { say: "Si PA mide dos y PB mide ocho, su producto es dieciséis. Y ese producto es el mismo para cualquier otra secante que salga de P.", visual: board([...s1, ...s2]), eq: "PA · PB = PC · PD = {{16}}" },
    {
      say: "Con una tangente, que toca en un solo punto, su largo al cuadrado es ese mismo producto: PT al cuadrado es dieciséis, así que PT mide cuatro.",
      visual: board([...s1, { id: "t", kind: "seg", from: P, to: [-1.8, 2.4], color: "green", width: 0.05, label: "PT = 4", dx: -0.5, dy: 0.4 }, { id: "T", kind: "point", at: [-1.8, 2.4], label: "T", color: "green" }]),
      eq: "PT² = 2 · 8 = 16  →  PT = {{4}}",
    },
    { say: "Con ángulos: si dos cuerdas se cortan adentro, el ángulo mide la semisuma de los arcos que encierran. Arcos de ciento veinte y sesenta grados: noventa.", visual: { type: "lines", lines: ["Adentro: (arco₁ + arco₂) ÷ 2", "(120° + 60°) ÷ 2 = {{90°}}"] }, eq: "" },
    { say: "Si las dos secantes se cortan afuera, el ángulo es la semidiferencia: arcos de ciento cuarenta y cuarenta dan cincuenta grados.", visual: { type: "lines", lines: ["Adentro: (arco₁ + arco₂) ÷ 2", "(120° + 60°) ÷ 2 = {{90°}}", "Afuera: (arco₁ − arco₂) ÷ 2", "(140° − 40°) ÷ 2 = {{50°}}"] } },
    {
      say: "Recuerda: desde un punto exterior, los productos de las secantes son iguales, y la tangente al cuadrado también. Adentro, semisuma; afuera, semidiferencia.",
      visual: { type: "list", title: "Secantes y tangentes", items: ["✖️ PA · PB = PC · PD", "📏 PT² = PA · PB", "📐 Adentro: semisuma · Afuera: semidiferencia"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Desde afuera de la circunferencia, el ángulo es la mitad de la diferencia entre los dos arcos.",
      visual: { type: "cards", items: [{ icon: "🕐", title: "El Foco desde Afuera", text: "Desde afuera de la circunferencia, el ángulo es la mitad de la diferencia entre los dos arcos." }] },
      eq: "",
    },
  ],
};
