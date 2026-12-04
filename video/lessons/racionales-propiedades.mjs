// Metáfora (3D): cajas dentro de cajas. Los naturales están dentro de los
// enteros, y los enteros dentro de los racionales.
const ring = (id, r, color, label, a) => ({ id, kind: "circle", c: [0, 0], r, color, width: 0.05, label, labelAt: a });
const N = [ring("n", 1.6, "blue", "ℕ", [0, 1.95]), { id: "tn", kind: "text", at: [0, 0.4], text: "1, 2, 3, …", size: 32, plain: true }];
const Z = [ring("z", 3, "green", "ℤ", [0, 3.35]), { id: "tz", kind: "text", at: [0, -2.25], text: "0, −4, −10", size: 30, plain: true }];
const Q = [ring("q", 4.4, "purple", "ℚ", [0, 4.75]), { id: "tq", kind: "text", at: [0, -3.65], text: "1/2, −3/4", size: 30, plain: true }];
const board = (items) => ({ type: "board3d", x: [-5, 5], y: [-5, 5.5], axes: false, items });

export default {
  id: "racionales-propiedades",
  title: "Tipos de número y propiedades",
  grade: "1° Medio",
  beats: [
    { say: "Los números se guardan como muñecas rusas, una dentro de otra. Los naturales sirven para contar: uno, dos, tres…", visual: board(N), eq: "" },
    { say: "Los enteros agregan el cero y los negativos.", visual: board([...N, ...Z]) },
    { say: "Y los racionales agregan las fracciones, como un medio, o menos tres cuartos.", visual: board([...N, ...Z, ...Q]) },
    {
      say: "¿Dónde va menos dieciocho sextos? Primero simplifica: da menos tres, un entero.",
      visual: board([...N, ...Z, ...Q, { id: "x", kind: "point", at: [-2.3, 0.4], label: "−18/6 = −3", color: "red", dx: -0.2, dy: 0.5 }]),
      eq: "−18/6 = {{−3}}  →  ℤ",
    },
    { say: "Las propiedades ayudan a calcular. Conmutativa y asociativa: ordena y agrupa para formar números redondos.", visual: { type: "lines", lines: ["7 + 1/4 + 3 + 3/4", "= (7 + 3) + (1/4 + 3/4)", "= 10 + 1 = {{11}}"] }, eq: "" },
    { say: "Distributiva: si una fracción multiplica a dos números, se puede sacar afuera.", visual: { type: "lines", lines: ["3/5 · 4 + 3/5 · 6", "= 3/5 · (4 + 6)", "= 3/5 · 10 = {{6}}"] } },
    {
      say: "Recuerda: naturales dentro de enteros, enteros dentro de racionales. Simplifica antes de clasificar, y agrupa para calcular fácil.",
      visual: { type: "list", title: "Tipos de número", items: ["📦 ℕ ⊂ ℤ ⊂ ℚ", "✂️ Simplifica antes de clasificar", "🔄 Ordena, agrupa y saca factor común"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Cada conjunto vive dentro del siguiente: naturales dentro de enteros, enteros dentro de racionales.",
      visual: { type: "cards", items: [{ icon: "📦", title: "Las Muñecas Rusas de los Números", text: "Cada conjunto vive dentro del siguiente: naturales dentro de enteros, enteros dentro de racionales." }] },
      eq: "",
    },
  ],
};
