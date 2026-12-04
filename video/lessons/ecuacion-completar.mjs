// Metáfora (3D): completar el cuadrado con piezas, y después la raíz con su
// ± en la recta: x² + 4x = 21 → (x + 2)² = 25 → x = 3 o x = −7.
const X = 5;
const sq = { id: "x2", kind: "poly", pts: [[0, 0], [X, 0], [X, X], [0, X]], color: "sky", label: "x²", h: 0.2 };
const right = { id: "s1", kind: "poly", pts: [[X, 0], [X + 2, 0], [X + 2, X], [X, X]], color: "green", label: "2x", h: 0.2 };
const top = { id: "s2", kind: "poly", pts: [[0, X], [X, X], [X, X + 2], [0, X + 2]], color: "green", label: "2x", h: 0.2 };
const board = (items) => ({ type: "board3d", x: [-1, 8.5], y: [-1, 8], axes: false, items });

export default {
  id: "ecuacion-completar",
  title: "Completar el cuadrado para resolver",
  grade: "2° Medio",
  beats: [
    { say: "Para resolver x al cuadrado más cuatro x igual a veintiuno, completamos el cuadrado. Repartimos cuatro x en dos franjas de dos x.", visual: board([sq, right, top]), eq: "x² + 4x = 21" },
    { say: "Falta cerrar la esquina: dos por dos, cuatro. Sumamos cuatro a los dos lados, para mantener el equilibrio.", visual: board([sq, right, top, { id: "c", kind: "tiles", x: X, y: X, w: 2, h: 2, color: "amber", label: "4" }]), eq: "x² + 4x [[+ 4]] = 21 [[+ 4]]" },
    { say: "Queda un cuadrado perfecto: x más dos, al cuadrado, igual a veinticinco.", eq: "(x + 2)² = 25" },
    { say: "Ahora sacamos raíz en los dos lados. ¡Ojo con el más o menos! Cinco y menos cinco, al cuadrado, dan veinticinco.", eq: "x + 2 = {{± 5}}" },
    {
      say: "Si x más dos es cinco, x es tres. Si x más dos es menos cinco, x es menos siete.",
      visual: { type: "board3d", axes: "x", x: [-9, 5], y: [-1, 1], ticks: { x: [-8, -6, -4, -2, 0, 2, 4] }, items: [
        { id: "a", kind: "point", at: [3, 0], label: "3", color: "blue" },
        { id: "b", kind: "point", at: [-7, 0], label: "−7", color: "purple" },
      ] },
      eq: "x = {{3}}   o   x = {{−7}}",
    },
    { say: "Comprueba con tres: nueve más doce es veintiuno.", eq: "3² + 4 · 3 = 9 + 12 = 21 {{✓}}" },
    {
      say: "Recuerda: completa el cuadrado sumando lo mismo a los dos lados, saca raíz, y no olvides el más o menos: suelen ser dos soluciones.",
      visual: { type: "list", title: "Completar para resolver", items: ["🟧 Suma (b/2)² a los dos lados", "√ Saca raíz: ¡con ±!", "✅ Comprueba las dos soluciones"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Completa la esquina que falta, saca raíz, y no olvides el más o menos.",
      caption: "Completa la esquina que falta, saca raíz y no olvides el ±.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "Cerrar la Esquina", text: "Completa la esquina que falta, saca raíz y no olvides el ±." }] },
      eq: "",
    },
  ],
};
