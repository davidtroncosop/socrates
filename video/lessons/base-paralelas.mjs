// Metáfora (3D): los rieles del tren (paralelas, siempre a la misma distancia)
// y la esquina de una puerta (perpendiculares, 90°).
const board = (items, more = {}) => ({ type: "board3d", x: [-1, 9], y: [-1, 6], ...more, items });
const rails = [
  { id: "r1", kind: "line", m: 0.3, n: 1, color: "blue" },
  { id: "r2", kind: "line", m: 0.3, n: 3.2, color: "blue" },
];

export default {
  id: "base-paralelas",
  title: "Paralelas y perpendiculares",
  grade: "6° Básico",
  beats: [
    { say: "Las rectas paralelas van en la misma dirección y nunca se juntan, como los rieles del tren.", visual: board([...rails, { id: "tren", kind: "walker", path: [[0, 2.1], [8, 4.5]], color: "red", size: 0.28 }]), eq: "" },
    {
      say: "Siempre están a la misma distancia: por más que las alarguemos, no se tocan.",
      visual: board([...rails, { id: "d1", kind: "seg", from: [1, 1.3], to: [1, 3.5], color: "green", label: "igual", dx: -0.7, dy: 0 }, { id: "d2", kind: "seg", from: [7, 3.1], to: [7, 5.3], color: "green", label: "igual", dx: 0.75, dy: 0 }]),
    },
    {
      say: "Las perpendiculares, en cambio, se cortan formando una esquina perfecta: noventa grados.",
      visual: board([{ id: "h", kind: "line", m: 0, n: 1.5, color: "purple" }, { id: "v", kind: "line", x: 4, color: "purple" }, { id: "a", kind: "angle", at: [4, 1.5], from: 0, to: 90, r: 0.8, color: "green", label: "90°" }]),
    },
    {
      say: "En este rectángulo, como una puerta, los lados de enfrente son paralelos: dos pares. Y sus cuatro esquinas son ángulos rectos.",
      visual: board([
        { id: "rect", kind: "poly", pts: [[1, 0.5], [7, 0.5], [7, 4.5], [1, 4.5]], color: "sky" },
        { id: "s1", kind: "seg", from: [1, 0.5], to: [7, 0.5], color: "red", width: 0.07 },
        { id: "s2", kind: "seg", from: [1, 4.5], to: [7, 4.5], color: "red", width: 0.07 },
        { id: "s3", kind: "seg", from: [1, 0.5], to: [1, 4.5], color: "blue", width: 0.07 },
        { id: "s4", kind: "seg", from: [7, 0.5], to: [7, 4.5], color: "blue", width: 0.07 },
      ]),
      eq: "{{2 pares}} de paralelas · {{4}} ángulos rectos",
    },
    {
      say: "Si dos rectas se cortan en cincuenta grados, no son perpendiculares: les faltan cuarenta para llegar a noventa.",
      visual: board([{ id: "h", kind: "line", m: 0, n: 1.5, color: "purple" }, { id: "o", kind: "line", m: 1.1918, n: 1.5 - 1.1918 * 3, color: "purple" }, { id: "a", kind: "angle", at: [3, 1.5], from: 0, to: 50, r: 0.9, color: "blue", label: "50°" }, { id: "b", kind: "angle", at: [3, 1.5], from: 50, to: 90, r: 0.9, color: "green", label: "40°" }]),
      eq: "90 − 50 = {{40°}}",
    },
    {
      say: "Recuerda: las paralelas nunca se juntan, como los rieles; las perpendiculares se cortan en noventa grados, como una esquina.",
      visual: { type: "list", title: "Paralelas y perpendiculares", items: ["🛤️ Paralelas: nunca se juntan", "📐 Perpendiculares: se cortan en 90°", "🚪 Rectángulo: 2 pares de paralelas y 4 ángulos rectos"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Paralelas son vías de tren que nunca se tocan; perpendiculares se cruzan como la esquina del cuaderno.",
      visual: { type: "cards", items: [{ icon: "🕐", title: "Las Vías y la Esquina", text: "Paralelas son vías de tren que nunca se tocan; perpendiculares se cruzan como la esquina del cuaderno." }] },
      eq: "",
    },
  ],
};
