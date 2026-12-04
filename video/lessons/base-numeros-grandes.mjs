// Metáfora (3D): casas de tres piezas. Los números grandes se leen por grupos
// de tres cifras: millones, miles y unidades. Número 3.208.450.
const house = (id, x, w, color, label) => ({ id, kind: "block", x, y: 0, w, h: 2.2, d: 0.5, color, label: "" });
const digits = (groups, hl) =>
  groups.flatMap(([x0, ds], g) => [...ds].map((d, i) => ({ id: `g${g}d${i}`, kind: "text", at: [x0 + 0.55 + i * 1.05, 1.1], text: d, size: 72, color: hl === `${g}${i}` ? "red" : undefined })));
const names = [
  { id: "n1", kind: "text", at: [1.4, 2.9], text: "millones", size: 30, plain: true },
  { id: "n2", kind: "text", at: [5.75, 2.9], text: "miles", size: 30, plain: true },
  { id: "n3", kind: "text", at: [10.25, 2.9], text: "unidades", size: 30, plain: true },
];
const board = (hl, number = [["3"], ["208"], ["450"]]) => ({
  type: "board3d", x: [-0.5, 12.5], y: [-0.5, 3.5], axes: false, grid: false,
  items: [
    house("h1", 0.3, 2.2, "#fde68a"),
    house("h2", 4.1, 3.3, "#bfdbfe"),
    house("h3", 8.6, 3.3, "#bbf7d0"),
    ...names,
    ...digits([[0.85, number[0][0]], [4.2, number[1][0]], [8.7, number[2][0]]], hl),
  ],
});

export default {
  id: "base-numeros-grandes",
  title: "Números grandes",
  grade: "6° Básico",
  beats: [
    { say: "Los números grandes se leen en grupos de tres cifras, de derecha a izquierda, como fajos de billetes que crecen: unidades, miles y millones. Los puntos separan los grupos.", visual: board(null), eq: "" },
    { say: "Este número tiene tres millones, doscientos ocho mil, y cuatrocientos cincuenta.", eq: "3.208.450" },
    { say: "Se lee: tres millones doscientos ocho mil cuatrocientos cincuenta. Cada punto separa una casa.", eq: "3 [[.]] 208 [[.]] 450" },
    { say: "Cada cifra vale según su lugar. El ocho está en la casa de los miles, en la pieza de las unidades: vale ocho mil.", visual: board("12"), eq: "8 → {{8.000}}" },
    { say: "Y el tres está en la casa de los millones: vale tres millones.", visual: board("00"), eq: "3 → {{3.000.000}}" },
    { say: "Si una pieza queda vacía, va un cero. Dos millones y cinco mil se escribe dos, punto, cero cero cinco, punto, cero cero cero.", visual: board(null, [["2"], ["005"], ["000"]]), eq: "2.005.000" },
    {
      say: "Recuerda: separa en grupos de tres desde la derecha, lee casa por casa, y usa ceros para las piezas vacías.",
      visual: { type: "list", title: "Números grandes", items: ["🏠 Grupos de 3 cifras: unidades, miles, millones", "📍 Cada cifra vale según su lugar", "0️⃣ Pieza vacía: se escribe 0"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Separa de a tres desde la derecha: el primer punto marca los miles; el segundo, los millones.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "Los Puntos de a Tres", text: "Separa de a tres desde la derecha: el primer punto marca los miles; el segundo, los millones." }] },
      eq: "",
    },
  ],
};
