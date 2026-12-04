// Metáfora (3D): piezas de álgebra. Con un cuadrado x², cinco tiras x y seis
// cuadraditos se arma un rectángulo; sus lados son los factores.
const X = 4;
const piece = (id, x, y, w, h, color, label) => ({ id, kind: "poly", pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color, label, h: 0.22 });
const loose = [
  piece("x2", 0, 0, X, X, "sky", "x²"),
  ...[0, 1, 2, 3, 4].map((i) => piece(`s${i}`, 5.5 + i * 1.4, 0, 1, X, "green", "x")),
  { id: "u", kind: "tiles", x: 13, y: 0.5, w: 3, h: 2, color: "amber", height: 0.22, label: "6" },
];
const built = [
  piece("x2", 0, 0, X, X, "sky", "x²"),
  ...[0, 1, 2].map((i) => piece(`s${i}`, X + i, 0, 1, X, "green", "x")),
  ...[3, 4].map((i, k) => piece(`s${i}`, 0, X + k, X, 1, "green", "x")),
  { id: "u", kind: "tiles", x: X, y: X, w: 3, h: 2, color: "amber", height: 0.22 },
];
const sides = [
  { id: "b", kind: "seg", from: [0, -0.4], to: [X + 3, -0.4], color: "red", width: 0.06, label: "x + 3", dy: -0.4 },
  { id: "l", kind: "seg", from: [-0.4, 0], to: [-0.4, X + 2], color: "red", width: 0.06, label: "x + 2", dx: -0.9, dy: 0 },
];
const board = (items, x = [-1.5, 17]) => ({ type: "board3d", x, y: [-1.5, 7], axes: false, items });

export default {
  id: "factorizacion",
  title: "Factorización",
  grade: "1° Medio",
  beats: [
    { say: "Factorizar es el área al revés: tenemos las piezas, y buscamos las medidas de los lados.", visual: board(loose), eq: "x² + 5x + 6 = ( ? )( ? )" },
    { say: "Las piezas son: un cuadrado x al cuadrado, cinco tiras de x, y seis cuadraditos.", eq: "x² + 5x + 6" },
    { say: "Las acomodamos para formar un rectángulo, sin que sobre ni falte nada.", visual: board(built, [-2, 9]) },
    { say: "Los lados del rectángulo son x más dos, y x más tres. Esos son los factores.", visual: board([...built, ...sides], [-2, 9]), eq: "x² + 5x + 6 = {{(x + 2)(x + 3)}}" },
    { say: "El truco sin dibujar: busca dos números que multiplicados den seis, y sumados den cinco. Dos y tres.", eq: "2 · 3 = 6   ·   2 + 3 = 5" },
    { say: "Y siempre revisa primero si hay un factor común: en seis x más nueve, el tres divide a los dos.", visual: { type: "lines", lines: ["6x + 9", "{{3}} · 2x + {{3}} · 3", "= {{3}}(2x + 3)"] }, eq: "" },
    {
      say: "Recuerda: primero el factor común; después, busca dos números cuyo producto sea el número del final y cuya suma sea el del medio.",
      visual: { type: "list", title: "Factorizar", items: ["1️⃣ Factor común", "2️⃣ Trinomio: producto = c, suma = b", "🧩 Es armar el rectángulo y leer sus lados"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Te dan las piezas de la casa y descubres sus medidas: x al cuadrado más cinco x más seis es x más dos, por x más tres.",
      caption: "Te dan las piezas de la casa y descubres sus medidas: x² + 5x + 6 = (x + 2)(x + 3).",
      visual: { type: "cards", items: [{ icon: "🟦", title: "El Área al Revés", text: "Te dan las piezas de la casa y descubres sus medidas: x² + 5x + 6 = (x + 2)(x + 3)." }] },
      eq: "",
    },
  ],
};
