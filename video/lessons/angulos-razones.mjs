// Metáfora (3D): triángulos rectángulos sobre el tablero. Con la razón entre
// dos lados se reconoce el ángulo: catetos iguales dan 45°; opuesto la mitad
// de la hipotenusa, 30°.
const board = (items) => ({ type: "board3d", x: [-1, 8.5], y: [-1, 7], axes: false, items });
const t45 = [
  { id: "t", kind: "poly", pts: [[0, 0], [6, 0], [6, 6]], color: "sky" },
  { id: "ad", kind: "seg", from: [0, -0.3], to: [6, -0.3], color: "blue", label: "6", dy: -0.4 },
  { id: "op", kind: "seg", from: [6.3, 0], to: [6.3, 6], color: "red", label: "6", dx: 0.4, dy: 0 },
  { id: "a", kind: "angle", at: [0, 0], from: 0, to: 45, r: 0.9, color: "amber", label: "α" },
];
const t30 = [
  { id: "t", kind: "poly", pts: [[0, 0], [6.93, 0], [6.93, 4]], color: "sky" },
  { id: "op", kind: "seg", from: [7.23, 0], to: [7.23, 4], color: "red", label: "4", dx: 0.4, dy: 0 },
  { id: "hip", kind: "seg", from: [0, 0.35], to: [6.93, 4.35], color: "purple", label: "8", dx: -0.4, dy: 0.3 },
  { id: "a", kind: "angle", at: [0, 0], from: 0, to: 30, r: 1.1, color: "amber", label: "α" },
];

export default {
  id: "angulos-razones",
  title: "Ángulos a partir de razones",
  grade: "2° Medio",
  beats: [
    { say: "Si conoces una razón trigonométrica, puedes encontrar el ángulo. Este triángulo rectángulo tiene los dos catetos iguales: seis y seis.", visual: board(t45), eq: "" },
    { say: "La tangente es el cateto opuesto dividido en el adyacente: seis dividido en seis, uno.", eq: "tan α = 6 ÷ 6 = 1" },
    { say: "¿Qué ángulo tiene tangente uno? Es trigonometría al revés: en la calculadora, la tecla tangente inversa. Cuarenta y cinco grados.", eq: "α = {{45°}}" },
    { say: "Otro triángulo: el cateto opuesto mide cuatro, y la hipotenusa ocho. El seno es cuatro dividido en ocho: cero coma cinco.", visual: board(t30), eq: "sen α = 4 ÷ 8 = 0,5" },
    { say: "Seno igual a cero coma cinco corresponde a treinta grados.", eq: "α = {{30°}}" },
    { say: "El otro ángulo agudo es lo que falta para noventa: sesenta grados. Los dos agudos siempre suman noventa.", visual: board([...t30, { id: "b", kind: "angle", at: [6.93, 4], from: 210, to: 270, r: 0.9, color: "green", label: "60°" }]), eq: "30° + 60° = 90°" },
    {
      say: "Conviene recordar los ángulos notables: treinta, cuarenta y cinco y sesenta grados.",
      visual: { type: "table", headers: ["Ángulo", "sen", "cos", "tan"], rows: [["30°", "0,5", "√3/2", "√3/3"], ["45°", "√2/2", "√2/2", "1"], ["60°", "√3/2", "0,5", "√3"]] },
      eq: "",
    },
    {
      say: "Recuerda: calcula la razón con los lados que conoces, reconoce el ángulo notable, y el otro agudo es lo que falta para noventa.",
      visual: { type: "list", title: "Ángulos desde razones", items: ["➗ Calcula la razón (sen, cos o tan)", "📐 Reconoce el ángulo notable", "➕ Los dos agudos suman 90°"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Si conoces los lados y buscas el ángulo, usa la tecla inversa: seno inverso, coseno inverso o tangente inversa.",
      caption: "Si conoces los lados y buscas el ángulo, usa la tecla inversa: sen⁻¹, cos⁻¹ o tan⁻¹.",
      visual: { type: "cards", items: [{ icon: "🔦", title: "La Trigonometría al Revés", text: "Si conoces los lados y buscas el ángulo, usa la tecla inversa: sen⁻¹, cos⁻¹ o tan⁻¹." }] },
      eq: "",
    },
  ],
};
