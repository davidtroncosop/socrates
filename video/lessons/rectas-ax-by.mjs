// Metáfora (3D): una ecuación ax + by = c es una recta; al despejar y se lee
// su inclinación. Cambiar solo c la mueve paralela: un haz de rectas.
const board = (items) => ({ type: "board3d", x: [-1, 8], y: [-1, 8], ticks: { x: [2, 4, 6], y: [2, 4, 6] }, items });
const main = { id: "r", kind: "line", m: -1, n: 4, color: "blue", label: "3x + 3y = 12", labelAt: [6.3, -0.55] };

export default {
  id: "rectas-ax-by",
  title: "La ecuación ax + by = c",
  grade: "1° Medio",
  beats: [
    { say: "Una ecuación como tres x más tres y igual a doce también es una recta. Para verla mejor, despejamos y.", visual: board([main]), eq: "3x + 3y = 12" },
    { say: "Restamos tres x y dividimos todo en tres: y es igual a menos x más cuatro.", eq: "y = −x + 4" },
    { say: "Ahora se lee fácil: la pendiente es menos uno, y corta al eje y en cuatro.", visual: board([main, { id: "n", kind: "point", at: [0, 4], label: "corta en 4", color: "green", dx: 1.1, dy: 0.1 }]), eq: "m = −1   ·   n = 4" },
    {
      say: "Otra forma rápida: las dos puertas de la recta. Con x igual a cero, tres y es doce: y es cuatro. Con y igual a cero, x es cuatro. Esos dos puntos bastan para dibujarla.",
      visual: board([main, { id: "n", kind: "point", at: [0, 4], label: "(0, 4)", color: "green", dx: 0.9, dy: 0.1 }, { id: "m", kind: "point", at: [4, 0], label: "(4, 0)", color: "green", dy: 0.45 }]),
      eq: "x = 0 → y = 4   ·   y = 0 → x = 4",
    },
    {
      say: "Si cambiamos solo el doce, la recta se mueve paralela: misma inclinación, otro corte.",
      visual: board([main, { id: "c6", kind: "line", m: -1, n: 2, color: "purple", dashed: true, label: "= 6", labelAt: [2.6, 0.2] }, { id: "c18", kind: "line", m: -1, n: 6, color: "purple", dashed: true, label: "= 18", labelAt: [6.9, 0.2] }]),
      eq: "3x + 3y = 6, 12, 18, …",
    },
    { say: "Así se forma un haz de rectas paralelas: todas con la misma pendiente.", eq: "{{misma pendiente}}" },
    {
      say: "Para encontrar la del haz que pasa por un punto, reemplaza el punto. Por uno coma dos: tres más seis es nueve.",
      visual: board([main, { id: "p", kind: "point", at: [1, 2], label: "(1, 2)", color: "red" }, { id: "c9", kind: "line", m: -1, n: 3, color: "green", label: "3x + 3y = 9", labelAt: [-0.2, 3.9] }]),
      eq: "3 · 1 + 3 · 2 = {{9}}",
    },
    {
      say: "Recuerda: despeja y para leer la pendiente y el corte. Si cambia solo c, la recta se mueve paralela.",
      visual: { type: "list", title: "ax + by = c", items: ["✏️ Despeja y: y = −(a/b)x + c/b", "📐 Pendiente −a/b · corte c/b", "↔️ Otro c: recta paralela"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Pon x igual a cero, y después y igual a cero: encuentras dónde cruza cada eje, y con esos dos puntos la dibujas.",
      caption: "Pon x = 0 y después y = 0: encuentras dónde cruza cada eje y con esos 2 puntos la dibujas.",
      visual: { type: "cards", items: [{ icon: "📉", title: "Las Dos Puertas de la Recta", text: "Pon x = 0 y después y = 0: encuentras dónde cruza cada eje y con esos 2 puntos la dibujas." }] },
      eq: "",
    },
  ],
};
