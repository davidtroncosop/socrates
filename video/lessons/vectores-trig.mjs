// Metáfora (3D): un vector es una flecha; sus componentes son sus sombras en
// los ejes: m · cos α y m · sen α. Al revés, el módulo sale con Pitágoras.
const board = (items) => ({ type: "board3d", x: [-1, 11], y: [-1, 9], ticks: { x: [2, 4, 6, 8, 10], y: [2, 4, 6, 8] }, items });
const v = { id: "v", kind: "vec", from: [0, 0], to: [8.66, 5], color: "purple", width: 0.06, label: "10", dx: -0.4, dy: 0.45 };
const ang = { id: "a", kind: "angle", at: [0, 0], from: 0, to: 30, r: 1.5, color: "amber", label: "30°" };

export default {
  id: "vectores-trig",
  title: "Vectores con trigonometría",
  grade: "2° Medio",
  beats: [
    { say: "Un vector es una flecha: tiene un largo, el módulo, y una dirección. Este mide diez y forma treinta grados con el eje x.", visual: board([v, ang]), eq: "" },
    {
      say: "Su sombra sobre el eje x es su componente horizontal: diez por el coseno de treinta, más o menos ocho coma sesenta y seis.",
      visual: board([v, ang, { id: "s", kind: "seg", from: [8.66, 5], to: [8.66, 0], color: "gray", dashed: true }, { id: "x", kind: "vec", from: [0, 0], to: [8.66, 0], color: "blue", label: "x", dy: -0.5 }]),
      eq: "x = 10 · cos 30° ≈ {{8,66}}",
    },
    {
      say: "Y su sombra en el eje y es la componente vertical: diez por el seno de treinta, cinco.",
      visual: board([v, ang, { id: "x", kind: "vec", from: [0, 0], to: [8.66, 0], color: "blue", label: "x", dy: -0.5 }, { id: "y", kind: "vec", from: [0, 0], to: [0, 5], color: "green", label: "y = 5", dx: -0.9, dy: 0 }, { id: "s2", kind: "seg", from: [8.66, 5], to: [0, 5], color: "gray", dashed: true }]),
      eq: "y = 10 · sen 30° = 10 · 0,5 = {{5}}",
    },
    {
      say: "Al revés: si conoces las componentes, el módulo sale con Pitágoras. Con seis y ocho: raíz de cien, diez.",
      visual: board([{ id: "w", kind: "vec", from: [0, 0], to: [6, 8], color: "purple", width: 0.06, label: "?", dx: -0.5, dy: 0.2 }, { id: "wx", kind: "seg", from: [0, 0], to: [6, 0], color: "blue", label: "6", dy: -0.45 }, { id: "wy", kind: "seg", from: [6, 0], to: [6, 8], color: "green", label: "8", dx: 0.45, dy: 0 }]),
      eq: "√(6² + 8²) = √100 = {{10}}",
    },
    { say: "La proyección sobre una recta mide el módulo por el coseno del ángulo entre ambos. Si la recta es perpendicular al vector, la proyección es cero.", visual: { type: "lines", lines: ["proyección = m · cos θ", "θ = 90°:  m · 0 = {{0}}"] }, eq: "" },
    {
      say: "Recuerda: componente x, módulo por coseno; componente y, módulo por seno; y el módulo, con Pitágoras.",
      visual: { type: "list", title: "Vectores", items: ["➡️ x = m · cos α", "⬆️ y = m · sen α", "📏 m = √(x² + y²)"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Una flecha inclinada proyecta una sombra en el suelo, r por coseno, y otra en la pared, r por seno.",
      caption: "Una flecha inclinada proyecta una sombra en el suelo (r·cos θ) y otra en la pared (r·sen θ).",
      visual: { type: "cards", items: [{ icon: "🔦", title: "Las Dos Sombras de la Flecha", text: "Una flecha inclinada proyecta una sombra en el suelo (r·cos θ) y otra en la pared (r·sen θ)." }] },
      eq: "",
    },
  ],
};
