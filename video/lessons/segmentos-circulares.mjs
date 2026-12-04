// Metáfora (3D): un trozo de pizza (sector) y su orilla al cortar derecho
// (segmento circular). Cuarto de pizza de radio 6.
const pizza = { id: "s", kind: "sector", c: [0, 0], r: 6, from: 0, to: 90, color: "amber", h: 0.18 };
const rim = { id: "cir", kind: "circle", c: [0, 0], r: 6, color: "gray", width: 0.025 };
const board = (items) => ({ type: "board3d", x: [-6.5, 7.5], y: [-6.5, 7.5], axes: false, items });

export default {
  id: "segmentos-circulares",
  title: "Perímetro de sectores y segmentos circulares",
  grade: "1° Medio",
  beats: [
    { say: "Un sector circular es como un trozo de pizza: dos radios y un arco. Este es un cuarto de pizza de radio seis.", visual: board([rim, pizza]), eq: "" },
    { say: "Su perímetro es el arco más los dos radios. El arco es un cuarto de la vuelta completa: dos pi por seis, dividido en cuatro.", visual: board([rim, pizza, { id: "arc", kind: "circle", c: [0, 0], r: 6, from: 0, to: 90, color: "red", width: 0.07, label: "arco", labelAt: [5, 5] }]), eq: "Arco: 2 · 3,14 · 6 ÷ 4 = 9,42" },
    {
      say: "Más los dos radios, doce: el perímetro es veintiuno coma cuarenta y dos.",
      visual: board([rim, pizza, { id: "arc", kind: "circle", c: [0, 0], r: 6, from: 0, to: 90, color: "red", width: 0.07 }, { id: "r1", kind: "seg", from: [0, 0], to: [6, 0], color: "red", width: 0.07, label: "6", dy: -0.45 }, { id: "r2", kind: "seg", from: [0, 0], to: [0, 6], color: "red", width: 0.07, label: "6", dx: -0.45, dy: 0 }]),
      eq: "9,42 + 6 + 6 = {{21,42}}",
    },
    {
      say: "Un segmento circular es el pedazo entre una cuerda y el arco: como si le dieras a la tajada una mordida recta.",
      visual: board([rim, pizza, { id: "tri", kind: "poly", pts: [[0, 0], [6, 0], [0, 6]], color: "sky", h: 0.3, label: "triángulo", labelAt: [1.8, 1.8] }, { id: "lab", kind: "text", at: [4.4, 4.4], text: "segmento", size: 34 }]),
      eq: "",
    },
    { say: "Su área es la del sector menos la del triángulo que forman los dos radios y la cuerda.", eq: "Segmento = sector − triángulo" },
    { say: "El sector: tres coma catorce por treinta y seis, dividido en cuatro, veintiocho coma veintiséis. El triángulo: seis por seis, dividido en dos, dieciocho.", eq: "28,26 − 18 = {{10,26}}" },
    {
      say: "Recuerda: el perímetro del sector es el arco más dos radios, y el área del segmento es el sector menos el triángulo.",
      visual: { type: "list", title: "Sectores y segmentos", items: ["🍕 Sector: arco + 2 radios", "📏 Arco: 2πr · fracción de la vuelta", "✂️ Segmento: sector − triángulo"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "El segmento es la tajada menos el triángulo: lo que queda entre la cuerda y la orilla.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "La Pizza Mordida en Recta", text: "El segmento es la tajada menos el triángulo: lo que queda entre la cuerda y la orilla." }] },
      eq: "",
    },
  ],
};
