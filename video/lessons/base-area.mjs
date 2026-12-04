// Metáfora (3D): cubrir el suelo con baldosas. Se cuentan por filas iguales:
// largo por ancho. El perímetro es la cerca del borde.
const board = (items) => ({ type: "board3d", x: [-1, 9], y: [-1, 6], items });
const rect = { id: "r", kind: "tiles", x: 0, y: 0, w: 7, h: 4, color: "sky", byRow: true };

export default {
  id: "base-area",
  title: "Área con cuadraditos",
  grade: "6° Básico",
  beats: [
    { say: "El área dice cuánta superficie cubre una figura. Para medirla, la cubrimos con cuadraditos, como baldosas.", visual: board([rect]), eq: "" },
    { say: "Este rectángulo tiene cuatro filas, y cada fila tiene siete cuadraditos.", eq: "4 filas de 7" },
    { say: "Por eso no hace falta contarlos uno a uno: siete por cuatro, veintiocho cuadraditos.", eq: "7 · 4 = {{28}}" },
    {
      say: "El perímetro es otra cosa: es el borde, lo que mide la cerca alrededor. Siete, más cuatro, más siete, más cuatro: veintidós.",
      visual: board([
        rect,
        { id: "b1", kind: "seg", from: [0, 0], to: [7, 0], color: "red", width: 0.07, label: "7", dy: -0.4 },
        { id: "b2", kind: "seg", from: [7, 0], to: [7, 4], color: "red", width: 0.07, label: "4", dx: 0.4, dy: 0 },
        { id: "b3", kind: "seg", from: [7, 4], to: [0, 4], color: "red", width: 0.07, label: "7", dy: 0.4 },
        { id: "b4", kind: "seg", from: [0, 4], to: [0, 0], color: "red", width: 0.07, label: "4", dx: -0.4, dy: 0 },
      ]),
      eq: "7 + 4 + 7 + 4 = {{22}}",
    },
    {
      say: "Con una figura en forma de L, se parte en rectángulos y se suman: cinco por tres, más dos por dos. Diecinueve cuadraditos.",
      visual: board([
        { id: "a", kind: "tiles", x: 0, y: 0, w: 5, h: 3, color: "sky", label: "5 · 3 = 15" },
        { id: "b", kind: "tiles", x: 0, y: 3, w: 2, h: 2, color: "amber", label: "2 · 2 = 4" },
      ]),
      eq: "15 + 4 = {{19}}",
    },
    {
      say: "Ojo con las unidades: el área se mide en cuadraditos, o en centímetros cuadrados. El perímetro, en centímetros.",
      visual: { type: "lines", lines: ["Área: cuadraditos  ·  cm²", "Perímetro: el borde  ·  cm"] },
      eq: "",
    },
    {
      say: "Recuerda: el área es lo de adentro, largo por ancho. El perímetro es el borde: suma todos los lados.",
      visual: { type: "list", title: "Área y perímetro", items: ["🟦 Área: cuadraditos de adentro · largo · ancho", "🧱 Figura en L: parte y suma", "🔴 Perímetro: suma los lados del borde"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Área es cuántas baldosas de uno por uno caben: filas por columnas.",
      caption: "Área es cuántas baldosas de 1 × 1 caben: filas por columnas.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "El Piso de Baldosas", text: "Área es cuántas baldosas de 1 × 1 caben: filas por columnas." }] },
      eq: "",
    },
  ],
};
