// Metáfora (3D): la parábola con su vértice a la vista. d la mueve de lado, e
// la sube o baja, y el signo de a la da vuelta (mínimo o máximo).
const par = (a, d, e, label) => ({
  type: "board3d", x: [-1, 7], y: [-2, 8], ticks: { x: [2, 4, 6], y: [2, 4, 6] },
  items: [
    { id: "p", kind: "parabola", a, d, e, color: "blue" },
    { id: "v", kind: "point", at: [d, e], label, color: "red", dy: a > 0 ? -0.55 : 0.45 },
  ],
});

export default {
  id: "parabola-canonica",
  title: "Forma canónica de la parábola",
  grade: "2° Medio",
  beats: [
    { say: "La forma canónica de una parábola muestra su vértice a la vista: d y e.", visual: par(1, 2, 1, "(2, 1)"), eq: "y = a(x − d)² + e" },
    { say: "En y igual a x menos dos, al cuadrado, más uno, el vértice es dos coma uno: el punto más bajo.", eq: "y = (x − 2)² + 1  →  vértice {{(2, 1)}}" },
    { say: "Si cambiamos d, la parábola se mueve de lado; si cambiamos e, sube o baja.", visual: par(1, 4, 3, "(4, 3)"), eq: "y = (x − 4)² + 3  →  {{(4, 3)}}" },
    { say: "El signo de a dice hacia dónde abre: si a es positivo, abre hacia arriba, y el vértice es un mínimo.", eq: "a > 0:  vértice {{mínimo}}" },
    { say: "Si a es negativo, abre hacia abajo, como el camino de una pelota, y el vértice es un máximo.", visual: par(-1, 3, 6, "(3, 6)"), eq: "y = −(x − 3)² + 6:  {{máximo}}" },
    { say: "Desde la forma general se llega completando el cuadrado: x al cuadrado menos cuatro x más cinco es x menos dos, al cuadrado, más uno.", visual: { type: "lines", lines: ["x² − 4x + 5", "= (x² − 4x + 4) + 1", "= {{(x − 2)² + 1}}"] }, eq: "" },
    {
      say: "Recuerda: en la forma canónica, el vértice es d coma e. Si a es positivo hay un mínimo; si es negativo, un máximo.",
      visual: { type: "list", title: "Forma canónica", items: ["📍 Vértice: (d, e)", "⬆️ a > 0: abre hacia arriba, mínimo", "⬇️ a < 0: abre hacia abajo, máximo"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "d mueve la parábola a los lados, e la sube o la baja, y a la abre o la cierra.",
      visual: { type: "cards", items: [{ icon: "📉", title: "El Control Remoto del Vértice", text: "d mueve la parábola a los lados, e la sube o la baja, y a la abre o la cierra." }] },
      eq: "",
    },
  ],
};
