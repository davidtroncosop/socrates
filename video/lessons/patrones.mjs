// Metáfora: La Máquina de Mesas y Sillas — cada mesa nueva suma las mismas sillas: halla ese salto y tienes la regla.
const mesas = (n) => ({ icon: "🪑", count: 2 * n + 2, cols: n + 1, label: `${n} ${n === 1 ? "mesa" : "mesas"}: ${2 * n + 2} sillas` });

export default {
  id: "patrones",
  title: "Patrones y tablas",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina una máquina de mesas y sillas para un cumpleaños: cada paso repite el mismo salto. Mira esta fila de números: tres, siete, once, quince. ¿Cuál sigue?",
      visual: { type: "lines", lines: ["3, 7, 11, 15, ?"] },
    },
    {
      say: "Halla el salto entre dos vecinos: de tres a siete suma cuatro, de siete a once suma cuatro. Como el salto siempre es más cuatro, sigue el diecinueve.",
      visual: { type: "lines", lines: ["3 → 7 → 11 → 15 → {{19}}", "[[+4]] cada vez"] },
    },
    {
      say: "Ahora míralo en la máquina de mesas y sillas: alrededor de una mesa caben cuatro sillas.",
      visual: { type: "tokens", size: 54, groups: [mesas(1)] },
    },
    {
      say: "Si juntas dos mesas caben seis sillas; con tres mesas, ocho. Ojo: no se duplica el cuatro, porque las puntas se comparten; cada mesa nueva suma las mismas dos sillas.",
      visual: { type: "tokens", size: 54, groups: [mesas(2), mesas(3)] },
    },
    {
      say: "Una tabla revela la regla de la máquina: una mesa da cuatro, dos dan seis, tres dan ocho. Como salta de a dos y parte con dos extras en las puntas, la regla es dos por mesas más dos.",
      visual: { type: "lines", lines: ["1 → 4", "2 → 6", "3 → 8", "Regla: {{2 · mesas + 2}}"] },
    },
    {
      say: "Con esa regla puedes predecir cualquier número sin dibujar todo. Para diez mesas: dos por diez más dos, veintidós sillas.",
      visual: { type: "lines", lines: ["10 mesas", "2 · 10 + 2 = {{22}} sillas"] },
    },
    {
      say: "Recuerda la máquina de mesas y sillas: cada mesa nueva suma las mismas sillas; halla ese salto en una tabla y tienes la regla para predecir cualquier paso.",
      visual: {
        type: "list",
        title: "La Máquina de Mesas y Sillas",
        items: ["🪑 Halla el salto que se repite cada vez.", "📋 Ordena entrada y salida en una tabla.", "✍️ Usa la regla para saltar a cualquier posición."],
      },
    },
  ],
};
