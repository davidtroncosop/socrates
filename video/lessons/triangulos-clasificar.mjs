// Metáfora (3D): triángulos hechos con palitos. Por sus lados y por su ángulo
// mayor; y con palitos 3, 4 y 9 no se alcanza a armar.
const tri = (id, pts, color, label) => ({ id, kind: "poly", pts, color, label, labelAt: [pts.reduce((s, p) => s + p[0], 0) / 3, -0.8] });
const sides = [
  tri("eq", [[0, 0], [4, 0], [2, 3.46]], "sky", "equilátero"),
  tri("is", [[5.5, 0], [9.5, 0], [7.5, 5.66]], "amber", "isósceles"),
  tri("es", [[10.5, 0], [16.5, 0], [12.75, 3.31]], "lime", "escaleno"),
];
const board = (items) => ({ type: "board3d", x: [-1, 17.5], y: [-1.5, 6.2], axes: false, items });

export default {
  id: "triangulos-clasificar",
  title: "Clasificar triángulos",
  grade: "6° Básico",
  beats: [
    { say: "Los triángulos se clasifican por sus lados. Si los tres son iguales, es equilátero.", visual: board(sides.slice(0, 1)), eq: "" },
    { say: "Si tiene dos lados iguales, es isósceles.", visual: board(sides.slice(0, 2)) },
    { say: "Y si los tres lados son distintos, es escaleno.", visual: board(sides) },
    {
      say: "Ese es su nombre. Su apellido sale de su ángulo mayor: con un ángulo recto, es rectángulo; con uno más abierto, obtusángulo; y si todos son agudos, acutángulo.",
      visual: board([
        tri("ac", [[0, 0], [4, 0], [2.4, 3.2]], "sky", "acutángulo"),
        tri("re", [[5.5, 0], [9.5, 0], [5.5, 3]], "green", "rectángulo"),
        { id: "ra", kind: "angle", at: [5.5, 0], from: 0, to: 90, r: 0.6, color: "red", label: "90°" },
        tri("ob", [[10.5, 0], [16.5, 0], [11.3, 1.6]], "amber", "obtusángulo"),
      ]),
    },
    {
      say: "Ojo: no siempre se puede armar. Con palitos de tres, cuatro y nueve centímetros, los dos cortos no alcanzan a juntarse.",
      visual: board([
        { id: "base", kind: "seg", from: [3, 0], to: [12, 0], color: "ink", width: 0.07, label: "9", dy: -0.4 },
        { id: "a", kind: "seg", from: [3, 0], to: [5.4, 1.8], color: "blue", width: 0.07, label: "3", dx: -0.4 },
        { id: "b", kind: "seg", from: [12, 0], to: [8.8, 2.4], color: "red", width: 0.07, label: "4", dx: 0.45 },
      ]),
      eq: "3 + 4 = 7 < 9   →   {{no se arma}}",
    },
    { say: "Se arma solo si los dos lados más cortos suman más que el más largo.", eq: "corto + corto {{>}} largo" },
    {
      say: "Recuerda: por lados, equilátero, isósceles o escaleno; por ángulos, acutángulo, rectángulo u obtusángulo. Y los cortos deben sumar más que el largo.",
      visual: { type: "list", title: "Triángulos", items: ["📏 Lados: equilátero · isósceles · escaleno", "📐 Ángulos: acutángulo · rectángulo · obtusángulo", "🧩 Se arma si corto + corto > largo"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "El nombre sale de los lados (equilátero, isósceles, escaleno); el apellido, del ángulo (agudo, recto, obtuso).",
      visual: { type: "cards", items: [{ icon: "🔺", title: "Nombre y Apellido del Triángulo", text: "El nombre sale de los lados (equilátero, isósceles, escaleno); el apellido, del ángulo (agudo, recto, obtuso)." }] },
      eq: "",
    },
  ],
};
