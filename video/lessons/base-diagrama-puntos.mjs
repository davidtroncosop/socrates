// Metáfora (3D): cada lanzamiento del dado deja una bolita sobre su número;
// la columna más alta es lo que más salió. Lanzamientos: 2, 5, 5, 1, 5, 2, 4.
const dice = (dots, eqLabel) => ({
  type: "board3d", x: [0.5, 6.5], y: [-0.5, 3.5], ticks: { x: [1, 2, 3, 4, 5, 6] },
  items: dots,
});
const all = (hl) => [
  { id: "d1", kind: "dots", x: 1, n: 1, color: "blue" },
  { id: "d2", kind: "dots", x: 2, n: 2, color: "blue" },
  { id: "d4", kind: "dots", x: 4, n: 1, color: "blue" },
  { id: "d5", kind: "dots", x: 5, n: 3, color: hl ? "red" : "blue" },
];

export default {
  id: "base-diagrama-puntos",
  title: "Diagrama de puntos y juegos al azar",
  grade: "6° Básico",
  beats: [
    { say: "Lanzamos un dado siete veces y salió: dos, cinco, cinco, uno, cinco, dos y cuatro.", visual: dice([]), eq: "2, 5, 5, 1, 5, 2, 4" },
    { say: "En un diagrama de puntos, cada resultado cae como una gota sobre su número, cada vez que sale.", visual: dice(all(false)) },
    { say: "La columna más alta es lo que más salió: el cinco, tres veces.", visual: dice(all(true)), eq: "Más salió: {{5}} (3 veces)" },
    {
      say: "Los números sin bolitas, el tres y el seis, no salieron ninguna vez.",
      visual: dice([...all(true), { id: "c3", kind: "text", at: [3, 0.7], text: "0", size: 40 }, { id: "c6", kind: "text", at: [6, 0.7], text: "0", size: 40 }]),
      eq: "3 y 6: {{0 veces}}",
    },
    { say: "Si sumamos todas las bolitas, tenemos el total de lanzamientos: siete.", eq: "1 + 2 + 1 + 3 = {{7}}" },
    {
      say: "Recuerda: una bolita por cada vez que sale. La columna más alta es lo que más salió, y el total es la suma de todas.",
      visual: { type: "list", title: "Diagrama de puntos", items: ["🔵 Una bolita por resultado", "📈 Columna más alta: lo que más salió", "➕ Total: suma de todas las bolitas"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Cada dato cae como gota sobre su número: donde más se apila, está lo más común.",
      visual: { type: "cards", items: [{ icon: "📈", title: "La Lluvia de Puntos", text: "Cada dato cae como gota sobre su número: donde más se apila, está lo más común." }] },
      eq: "",
    },
  ],
};
