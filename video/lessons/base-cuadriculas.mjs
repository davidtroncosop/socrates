// Metáfora v2 (Mapa): la batalla naval. Primero la letra (columna), después
// el número (fila); sin diagonales, el camino corto suma pasos de lado y hacia
// arriba.
const L = "ABCDEFG";
const grid = (items) => ({ type: "board3d", x: [0, 8], y: [0, 6], ticks: { x: [...L].map((c, i) => ({ at: i + 1, text: c })), y: [1, 2, 3, 4, 5] }, items });
const barco = { id: "a", kind: "block", x: 2.6, y: 1.75, w: 0.8, h: 0.5, d: 0.6, color: "blue", label: "C2" };
const meta = { id: "b", kind: "point", at: [6, 5], label: "F5 🎯", color: "red" };

export default {
  id: "base-cuadriculas",
  title: "Moverse en una cuadrícula",
  grade: "6° Básico",
  beats: [
    { say: "Una cuadrícula es como el tablero de la batalla naval: cada casilla tiene una columna, con letra, y una fila, con número.", visual: grid([]), eq: "" },
    { say: "Primero la letra y después el número. Este barco está en la columna C, fila dos: C dos.", visual: grid([barco]), eq: "C2" },
    { say: "Queremos llegar a F cinco. Moverse a la derecha cambia la letra; moverse hacia arriba cambia el número.", visual: grid([barco, meta, { id: "w", kind: "walker", path: [[3, 2], [6, 2], [6, 5]], trail: true }]) },
    { say: "De C a F son tres pasos a la derecha, y de dos a cinco, tres hacia arriba. Seis pasos en total.", eq: "3 + 3 = {{6}} pasos" },
    {
      say: "Sin diagonales, cualquier camino corto suma lo mismo: los pasos de lado más los pasos hacia arriba.",
      visual: grid([barco, meta, { id: "w2", kind: "walker", path: [[3, 2], [3, 5], [6, 5]], trail: true, color: "purple" }]),
      eq: "Otro camino: también {{6}} pasos",
    },
    { say: "En un mapa, cada cuadrado puede valer una distancia. Si cada uno vale veinte metros, seis cuadrados son ciento veinte metros.", eq: "6 · 20 = {{120}} m" },
    {
      say: "Recuerda: primero la columna, después la fila. Y el camino más corto suma los pasos de lado y los de arriba.",
      visual: { type: "list", title: "Cuadrículas", items: ["🔤 Columna: la letra · 🔢 Fila: el número", "➡️ Derecha o izquierda cambia la columna; ⬆️ arriba o abajo, la fila", "👣 Pasos = de lado + hacia arriba"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Primero la letra, después el número: como cuando dices be cuatro en la batalla naval.",
      caption: "Primero la letra, después el número: como cuando dices «B4» en la batalla naval.",
      visual: { type: "cards", items: [{ icon: "🗺️", title: "La Batalla Naval", text: "Primero la letra, después el número: como cuando dices «B4» en la batalla naval." }] },
      eq: "",
    },
  ],
};
