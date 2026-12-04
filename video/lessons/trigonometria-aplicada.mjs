// Metáfora (3D): medir la altura de un árbol sin subirse: alejarse, mirar la
// punta y usar la tangente. Después, un volantín con el seno.
const scene = (items) => ({ type: "board3d", x: [-1, 14], y: [-1, 11], axes: false, items: [{ id: "suelo", kind: "seg", from: [-1, 0], to: [14, 0], color: "ink", width: 0.03 }, ...items] });
const tree = { id: "arbol", kind: "block", x: 11.6, y: 0, w: 0.8, h: 9, d: 0.8, color: "green" };
const eye = { id: "ojo", kind: "point", at: [0, 0], label: "tú", color: "amber", dy: -0.5 };

export default {
  id: "trigonometria-aplicada",
  title: "Trigonometría aplicada",
  grade: "2° Medio",
  beats: [
    { say: "¿Cómo medir la altura de un árbol sin subirte a él? Como un topógrafo: te alejas doce metros y apuntas hacia la punta.", visual: scene([tree, eye, { id: "vista", kind: "seg", from: [0, 0], to: [12, 9], color: "gray", dashed: true }]), eq: "" },
    {
      say: "Se forma un triángulo rectángulo: la distancia es el cateto adyacente, y la altura del árbol, el cateto opuesto.",
      visual: scene([tree, eye, { id: "vista", kind: "seg", from: [0, 0], to: [12, 9], color: "gray", dashed: true }, { id: "ad", kind: "seg", from: [0, 0.15], to: [12, 0.15], color: "blue", width: 0.06, label: "12 m", dy: -0.5 }, { id: "op", kind: "seg", from: [12.6, 0], to: [12.6, 9], color: "red", width: 0.06, label: "h", dx: 0.45, dy: 0 }, { id: "a", kind: "angle", at: [0, 0], from: 0, to: 36.87, r: 1.4, color: "amber", label: "α" }]),
    },
    { say: "Con un instrumento medimos el ángulo: su tangente es cero coma setenta y cinco.", eq: "tan α = 0,75" },
    { say: "La tangente es el opuesto dividido en el adyacente. Entonces, la altura es cero coma setenta y cinco por doce: nueve metros.", eq: "h = 0,75 · 12 = {{9 m}}" },
    {
      say: "Para elegir la razón, mira qué lados conoces y cuál buscas.",
      visual: { type: "table", headers: ["Conoces y buscas", "Usa"], rows: [["opuesto y adyacente", "tan"], ["opuesto e hipotenusa", "sen"], ["adyacente e hipotenusa", "cos"]] },
      eq: "",
    },
    {
      say: "Un volantín con veinte metros de hilo, a treinta grados del suelo: el seno de treinta es cero coma cinco, así que sube diez metros.",
      visual: scene([eye, { id: "hilo", kind: "seg", from: [0, 0], to: [8.66 * 1.2, 5 * 1.2], color: "purple", width: 0.04, label: "hilo 20 m", dx: -0.6, dy: 0.5 }, { id: "volantin", kind: "point", at: [8.66 * 1.2, 5 * 1.2], label: "🪁", color: "pink", size: 0.25 }, { id: "alto", kind: "seg", from: [8.66 * 1.2, 0], to: [8.66 * 1.2, 5 * 1.2], color: "red", dashed: true, label: "h", dx: 0.45, dy: 0 }, { id: "a", kind: "angle", at: [0, 0], from: 0, to: 30, r: 1.6, color: "amber", label: "30°" }]),
      eq: "h = 20 · sen 30° = 20 · 0,5 = {{10 m}}",
    },
    {
      say: "Recuerda: dibuja el triángulo, marca el ángulo, nombra los lados, y elige la razón que une lo que sabes con lo que buscas.",
      visual: { type: "list", title: "Trigonometría aplicada", items: ["✏️ Dibuja el triángulo rectángulo", "🏷️ Opuesto, adyacente e hipotenusa", "🎯 Elige sen, cos o tan según los lados"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Mide el ángulo hacia la cima y la distancia al pie: la tangente te da la altura.",
      visual: { type: "cards", items: [{ icon: "🔦", title: "El Topógrafo con Láser", text: "Mide el ángulo hacia la cima y la distancia al pie: la tangente te da la altura." }] },
      eq: "",
    },
  ],
};
