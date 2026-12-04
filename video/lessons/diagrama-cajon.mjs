// Metáfora (3D): una fila ordenada de datos que se parte por la mitad
// (mediana) y cada mitad otra vez (Q1 y Q3); la caja guarda el 50 % central.
const data = [2, 4, 5, 7, 8, 10, 12, 13, 15, 18, 22];
const dots = (hl = []) => data.map((v, i) => ({ id: `d${i}`, kind: "point", at: [v, 0.6], label: String(v), dy: 0.45, color: hl.includes(v) ? "red" : "blue", labelSize: 26 }));
const board = (items) => ({ type: "board3d", x: [0, 24], y: [-1, 4], grid: false, items });
const cut = (x, id, label) => ({ id, kind: "line", x, color: "red", dashed: true, label, labelAt: [x, 3.6] });

export default {
  id: "diagrama-cajon",
  title: "Diagrama de cajón",
  grade: "8° Básico",
  beats: [
    { say: "Tenemos los puntajes de once estudiantes, ordenados de menor a mayor.", visual: board(dots()), eq: "2  4  5  7  8  10  12  13  15  18  22" },
    { say: "Partimos la fila por la mitad: el dato del medio es la mediana. Aquí, el diez.", visual: board([...dots([10]), cut(10, "m", "mediana")]), eq: "Mediana: {{10}}" },
    {
      say: "Cada mitad se vuelve a partir. La mitad de abajo tiene al cinco en el medio: es Q1. La de arriba, al quince: es Q3.",
      visual: board([...dots([5, 10, 15]), cut(10, "m", "mediana"), cut(5, "q1", "Q1"), cut(15, "q3", "Q3")]),
      eq: "Q1 = 5   ·   Q3 = 15",
    },
    {
      say: "La caja va de Q1 a Q3 y guarda la mitad central de los datos. Los bigotes llegan hasta el mínimo y el máximo.",
      visual: board([...dots([5, 10, 15]), { id: "box", kind: "box", q: [2, 5, 10, 15, 22], at: 2.3, color: "sky" }]),
      eq: "",
    },
    { say: "El largo de la caja es el rango intercuartil: quince menos cinco, diez.", eq: "RIC = 15 − 5 = {{10}}" },
    { say: "Y el rango completo va del mínimo al máximo: veintidós menos dos, veinte.", eq: "Rango = 22 − 2 = {{20}}" },
    {
      say: "Recuerda: ordena, busca la mediana, después Q1 y Q3. La caja guarda la mitad central, y su largo es el rango intercuartil.",
      visual: { type: "list", title: "Diagrama de cajón", items: ["📏 Ordena los datos", "✂️ Mediana, después Q1 y Q3", "📦 Caja: 50 % central · RIC = Q3 − Q1"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "La caja guarda la mitad central de los datos; los bigotes llegan hasta los extremos.",
      visual: { type: "cards", items: [{ icon: "📈", title: "La Caja y sus Bigotes", text: "La caja guarda la mitad central de los datos; los bigotes llegan hasta los extremos." }] },
      eq: "",
    },
  ],
};
