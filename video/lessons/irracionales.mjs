// Metáfora (3D): la diagonal de un cuadrado de lado 1 que, girada con un
// compás, cae en √2 sobre la recta; y √30 encerrada entre 5 y 6.
const board = (items) => ({ type: "board3d", x: [-0.6, 2.6], y: [-0.6, 1.7], ticks: { x: [0, 1, 2] }, items });
const square = { id: "sq", kind: "tiles", x: 0, y: 0, w: 1, h: 1, color: "sky", height: 0.08 };
const diag = { id: "d", kind: "seg", from: [0, 0], to: [1, 1], color: "red", width: 0.05, label: "√2", dx: -0.25, dy: 0.25 };

export default {
  id: "irracionales",
  title: "Números irracionales",
  grade: "2° Medio",
  beats: [
    { say: "Un número irracional tiene infinitos decimales, sin repetir un patrón. El más famoso es pi.", visual: { type: "lines", lines: ["π = 3,14159265358979…"] }, eq: "" },
    { say: "Otro: la diagonal de un cuadrado de lado uno. Por Pitágoras, mide raíz de dos, y ninguna fracción la mide exacta: es una diagonal que no calza.", visual: board([square, diag]), eq: "1² + 1² = 2  →  d = √2" },
    {
      say: "Si giramos la diagonal hasta la recta, como con un compás, cae entre el uno y el dos.",
      visual: board([square, diag, { id: "arc", kind: "circle", c: [0, 0], r: Math.SQRT2, from: 45, to: 0, color: "purple", width: 0.03 }, { id: "p", kind: "point", at: [Math.SQRT2, 0], label: "√2 ≈ 1,41", color: "purple", dy: -0.5 }]),
      eq: "1 < √2 < 2",
    },
    {
      say: "Para ubicar una raíz que no es exacta, búscala entre dos cuadrados perfectos. Raíz de treinta: veinticinco es cinco al cuadrado, y treinta y seis es seis al cuadrado.",
      visual: { type: "board3d", axes: "x", x: [4.5, 6.5], y: [-1, 1], ticks: { x: [{ at: 5, text: "5 = √25" }, { at: 6, text: "6 = √36" }] }, items: [{ id: "q", kind: "point", at: [Math.sqrt(30), 0], label: "√30", color: "red" }] },
      eq: "√25 < √30 < √36",
    },
    { say: "Entonces raíz de treinta está entre cinco y seis, un poco más cerca de cinco: treinta está más cerca de veinticinco.", eq: "5 < √30 < 6" },
    { say: "Y a veces dos raíces se multiplican y dan exacto: raíz de tres por raíz de doce es raíz de treinta y seis: seis.", visual: { type: "lines", lines: ["√3 · √12 = √36 = {{6}}"] }, eq: "" },
    {
      say: "Recuerda: un irracional tiene infinitos decimales sin patrón. Para ubicar una raíz, enciérrala entre dos cuadrados perfectos.",
      visual: { type: "list", title: "Irracionales", items: ["♾️ Infinitos decimales, sin patrón", "📏 √2: la diagonal del cuadrado de lado 1", "🔒 Encierra la raíz entre cuadrados perfectos"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "La diagonal de un cuadrado de lado uno mide raíz de dos, y ninguna fracción la mide exacta.",
      caption: "La diagonal de un cuadrado de lado 1 mide √2, y ninguna fracción la mide exacta.",
      visual: { type: "cards", items: [{ icon: "📐", title: "La Diagonal que No Calza", text: "La diagonal de un cuadrado de lado 1 mide √2, y ninguna fracción la mide exacta." }] },
      eq: "",
    },
  ],
};
