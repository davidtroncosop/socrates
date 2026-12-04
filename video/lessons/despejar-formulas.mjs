// Metáfora (3D): la fórmula es una máquina. Para despejar, se recorre al
// revés: operación contraria y en orden inverso. Área del triángulo.
const tri = { type: "board3d", x: [-1, 10], y: [-1, 7.5], items: [
  { id: "t", kind: "poly", pts: [[0, 0], [8, 0], [3, 6]], color: "sky" },
  { id: "h", kind: "seg", from: [3, 0], to: [3, 6], color: "red", dashed: true, label: "h", dx: 0.35, dy: 0 },
  { id: "b", kind: "seg", from: [0, -0.3], to: [8, -0.3], color: "blue", label: "b = 8", dy: -0.4 },
] };

export default {
  id: "despejar-formulas",
  title: "Despejar fórmulas",
  grade: "1° Medio",
  beats: [
    { say: "Una fórmula es una receta que conecta varias cantidades. El área de un triángulo es base por altura, dividido en dos.", visual: tri, eq: "A = b · h ÷ 2" },
    { say: "Si el área es veinticuatro y la base es ocho, ¿cuánto mide la altura? Reemplazamos los datos que tenemos.", eq: "24 = 8 · h ÷ 2" },
    {
      say: "A la altura la vistieron en capas: primero la multiplicaron por ocho, y encima la dividieron en dos.",
      visual: { type: "machine3d", input: "h", steps: [{ op: "· 8", inv: "÷ 8", value: "8h" }, { op: "÷ 2", inv: "· 2", value: "24" }] },
      eq: "",
    },
    {
      say: "Para despejar, la desvestimos al revés: la última capa sale primero. Veinticuatro por dos es cuarenta y ocho, y cuarenta y ocho dividido en ocho es seis.",
      visual: { type: "machine3d", input: "6", back: true, steps: [{ op: "· 8", inv: "÷ 8", value: "48" }, { op: "÷ 2", inv: "· 2", value: "24" }] },
      eq: "h = 24 · 2 ÷ 8 = {{6}}",
    },
    { say: "Comprueba: ocho por seis es cuarenta y ocho, y dividido en dos, veinticuatro.", eq: "8 · 6 ÷ 2 = 24 {{✓}}" },
    {
      say: "La regla: operación contraria, y en orden inverso. Lo último que se hizo es lo primero que se deshace.",
      visual: { type: "lines", lines: ["Ida:  h  [[· 8]]  [[÷ 2]]  →  A", "Vuelta:  A  [[· 2]]  [[÷ 8]]  →  h"] },
      eq: "",
    },
    {
      say: "Recuerda: reemplaza los datos, y despeja la que falta deshaciendo cada operación, de la última a la primera.",
      visual: { type: "list", title: "Despejar fórmulas", items: ["📝 Reemplaza lo que conoces", "↩️ Operación contraria, en orden inverso", "✅ Comprueba en la fórmula"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Saca las capas al revés de como se vistió: la última operación se deshace primero.",
      visual: { type: "cards", items: [{ icon: "⚙️", title: "Desvestir la Letra", text: "Saca las capas al revés de como se vistió: la última operación se deshace primero." }] },
      eq: "",
    },
  ],
};
