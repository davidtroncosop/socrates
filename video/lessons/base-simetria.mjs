// Metáfora v2 (Otras): la mariposa de témpera. Se pinta media mariposa, se
// dobla la hoja por el eje y aparece la otra mitad, a la misma distancia.
const wing = [[4, 2.6], [2.2, 4.8], [0.9, 4.4], [1.1, 3], [2.4, 2.7], [1.2, 1.8], [1.6, 0.7], [3.1, 1], [4, 2.1]];
const board = (items, more = {}) => ({ type: "board3d", x: [-1, 9], y: [-0.5, 5.8], items, ...more });
const eje = { id: "eje", kind: "line", x: 4, color: "red", dashed: true, label: "doblez", labelAt: [4.8, 5.4] };
const body = { id: "cuerpo", kind: "poly", pts: [[3.85, 0.9], [4.15, 0.9], [4.15, 4.4], [3.85, 4.4]], color: "ink", h: 0.2 };

export default {
  id: "base-simetria",
  title: "Simetría y reflejos",
  grade: "6° Básico",
  beats: [
    { say: "Pinta media mariposa con témpera, justo al lado de la línea del medio de la hoja.", visual: board([{ id: "ala", kind: "poly", pts: wing, color: "purple" }, body, eje]), eq: "" },
    { say: "Ahora dobla la hoja por esa línea, mientras la pintura todavía está fresca…", visual: board([{ id: "ala", kind: "poly", pts: wing, color: "purple" }, { id: "copia", kind: "poly", pts: wing, color: "pink", flip: 0, axisX: 4 }, body, eje]) },
    { say: "…y al abrirla, aparece la otra ala, idéntica. La línea del doblez se llama eje de simetría.", visual: board([{ id: "ala", kind: "poly", pts: wing, color: "purple" }, { id: "copia", kind: "poly", pts: wing, color: "pink", flip: 1, axisX: 4 }, body, eje]) },
    {
      say: "Cada punto del reflejo queda a la misma distancia del doblez, pero al otro lado: esta mancha está a tres cuadritos, y su reflejo también.",
      visual: board([
        { id: "ala", kind: "poly", pts: wing, color: "purple" },
        { id: "copia", kind: "poly", pts: wing, color: "pink", flip: 1, axisX: 4 },
        body, eje,
        { id: "a", kind: "point", at: [1, 3.8], label: "A" },
        { id: "b", kind: "point", at: [7, 3.8], label: "A'" },
        { id: "da", kind: "seg", from: [1, 3.8], to: [4, 3.8], color: "green", label: "3", dy: 0.35 },
        { id: "db", kind: "seg", from: [4, 3.8], to: [7, 3.8], color: "green", label: "3", dy: 0.35 },
      ]),
    },
    {
      say: "En la recta numérica funciona igual. Si el espejo está en el cuatro, el uno está a tres pasos del espejo…",
      visual: { type: "board3d", axes: "x", x: [0, 9], y: [-1, 1], ticks: { x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }, items: [
        { id: "espejo", kind: "line", x: 4, color: "red", dashed: true, label: "espejo", labelAt: [4, 1.3] },
        { id: "uno", kind: "point", at: [1, 0], label: "1" },
        { id: "pasos", kind: "seg", from: [1, 0.5], to: [4, 0.5], color: "green", label: "3 pasos", arrow: true },
      ] },
    },
    {
      say: "…entonces su reflejo queda tres pasos al otro lado: en el siete.",
      visual: { type: "board3d", axes: "x", x: [0, 9], y: [-1, 1], ticks: { x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }, items: [
        { id: "espejo", kind: "line", x: 4, color: "red", dashed: true, label: "espejo", labelAt: [4, 1.3] },
        { id: "uno", kind: "point", at: [1, 0], label: "1" },
        { id: "pasos", kind: "seg", from: [1, 0.5], to: [4, 0.5], color: "green", label: "3 pasos", arrow: true },
        { id: "pasos2", kind: "seg", from: [4, 0.5], to: [7, 0.5], color: "green", label: "3 pasos", arrow: true },
        { id: "siete", kind: "point", at: [7, 0], label: "7", color: "amber" },
      ] },
      eq: "4 + 3 = {{7}}",
    },
    {
      say: "Algunas figuras tienen varios ejes. Un cuadrado tiene cuatro: dos que lo cortan derecho, y dos en diagonal.",
      visual: { type: "board3d", x: [-1, 7], y: [-1, 7], items: [
        { id: "cuadrado", kind: "poly", pts: [[1, 1], [5, 1], [5, 5], [1, 5]], color: "sky" },
        { id: "e1", kind: "line", x: 3, color: "red", dashed: true },
        { id: "e2", kind: "line", m: 0, n: 3, color: "red", dashed: true },
        { id: "e3", kind: "line", m: 1, n: 0, color: "purple", dashed: true },
        { id: "e4", kind: "line", m: -1, n: 6, color: "purple", dashed: true },
      ] },
      eq: "Cuadrado: {{4 ejes}}",
    },
    {
      say: "Recuerda: el eje es la línea del doblez, y cada punto y su reflejo quedan a la misma distancia del eje.",
      visual: { type: "list", title: "Simetría", items: ["🦋 El eje es la línea del doblez", "🪞 El reflejo queda a la misma distancia, al otro lado", "✅ Si al doblar calzan las dos partes, es un eje"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Pinta un lado, dobla la hoja: el otro lado aparece igual y a la misma distancia del doblez.",
      visual: { type: "cards", items: [{ icon: "🦋", title: "La Mariposa de Témpera", text: "Pinta un lado, dobla la hoja: el otro lado aparece igual y a la misma distancia del doblez." }] },
      eq: "",
    },
  ],
};
