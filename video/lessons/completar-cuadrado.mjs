// Metáfora (3D): un cuadrado incompleto. x² + 6x se dibuja como un cuadrado y
// dos franjas de 3x; falta la esquina de 3 × 3 = 9 para cerrar (x + 3)².
const X = 5; // largo con que se dibuja x
const sq = { id: "x2", kind: "poly", pts: [[0, 0], [X, 0], [X, X], [0, X]], color: "sky", label: "x²", h: 0.2 };
const right = { id: "s1", kind: "poly", pts: [[X, 0], [X + 3, 0], [X + 3, X], [X, X]], color: "green", label: "3x", h: 0.2 };
const top = { id: "s2", kind: "poly", pts: [[0, X], [X, X], [X, X + 3], [0, X + 3]], color: "green", label: "3x", h: 0.2 };
const hole = [
  { id: "o1", kind: "seg", from: [X, X + 3], to: [X + 3, X + 3], color: "red", dashed: true },
  { id: "o2", kind: "seg", from: [X + 3, X], to: [X + 3, X + 3], color: "red", dashed: true },
];
const board = (items) => ({ type: "board3d", x: [-1, 10], y: [-1, 9], axes: false, items });

export default {
  id: "completar-cuadrado",
  title: "Completar el cuadrado y reducir",
  grade: "1° Medio",
  beats: [
    { say: "Esta es la expresión x al cuadrado más seis x. La dibujamos como áreas: un cuadrado de lado x…", visual: board([sq]), eq: "x² + 6x" },
    { say: "…y seis x, que repartimos en dos franjas de tres x, una a cada lado.", visual: board([sq, right, top]) },
    { say: "¡Casi es un cuadrado! Le falta la esquina: tres por tres, nueve cuadraditos.", visual: board([sq, right, top, ...hole]) },
    {
      say: "Si sumamos esos nueve, se completa un cuadrado de lado x más tres.",
      visual: board([sq, right, top, { id: "c", kind: "tiles", x: X, y: X, w: 3, h: 3, color: "amber", label: "9" }]),
      eq: "x² + 6x + {{9}} = (x + 3)²",
    },
    { say: "El número que falta es siempre la mitad de b, al cuadrado: seis dividido en dos es tres, y tres al cuadrado, nueve.", eq: "(6 ÷ 2)² = 3² = {{9}}" },
    { say: "Si la expresión no traía ese nueve, lo sumamos y lo restamos, para no cambiar nada.", eq: "x² + 6x = (x + 3)² [[− 9]]" },
    { say: "Por ejemplo, x al cuadrado más seis x más cinco: es x más tres al cuadrado, menos nueve, más cinco. Menos cuatro.", eq: "x² + 6x + 5 = (x + 3)² {{− 4}}" },
    {
      say: "Recuerda: reparte b en dos franjas, completa la esquina con la mitad de b al cuadrado, y resta lo que agregaste.",
      visual: { type: "list", title: "Completar el cuadrado", items: ["🟩 Reparte bx en dos franjas de (b/2)x", "🟧 Falta la esquina: (b/2)²", "⚖️ Suma y resta lo que agregaste"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "x al cuadrado más seis x es un cuadrado al que le falta una esquina de tres por tres: súmala y réstala.",
      caption: "x² + 6x es un cuadrado al que le falta una esquina de 3 × 3: súmala y réstala.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "La Esquina que Falta", text: "x² + 6x es un cuadrado al que le falta una esquina de 3 × 3: súmala y réstala." }] },
      eq: "",
    },
  ],
};
