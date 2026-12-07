// Metáfora: las baldosas de un piso — en cada esquina los ángulos tienen que
// cerrar una vuelta completa (360°), sin hueco y sin encimarse.
export default {
  id: "teselados",
  title: "Teselados",
  grade: "6° Básico",
  beats: [
    {
      say: "Un teselado cubre el piso con figuras, sin huecos y sin que se encimen. Como las baldosas.",
      visual: { type: "cards", items: [{ icon: "🧱", title: "Teselado", text: "Sin huecos y sin encimarse" }] },
    },
    {
      say: "Donde se juntan las esquinas, los ángulos tienen que dar una vuelta completa: trescientos sesenta grados. Con baldosas cuadradas, cuatro esquinas de noventa cierran la vuelta justo.",
      visual: { type: "angles", kind: "cross", a: 90, labels: ["90°", "90°", "90°", "90°"] },
      eq: "4 · 90° = {{360°}}",
    },
    {
      say: "Probemos con un octágono regular: cada ángulo mide ciento treinta y cinco grados. Dos octágonos suman doscientos setenta: queda un hueco de noventa.",
      visual: { type: "poly", n: 8 },
      eq: "2 · 135° = 270° → hueco de {{90°}}",
    },
    {
      say: "¿Y con tres octágonos? Suman cuatrocientos cinco grados: se pasan de la vuelta y se encimarían. El octágono solo no tesela.",
      visual: { type: "poly", n: 8 },
      eq: "3 · 135° = 405° > 360°",
    },
    {
      say: "Pero ese hueco de noventa grados es justo la esquina de un cuadrado. Dos octágonos y un cuadrado cierran la vuelta: así son muchos pisos de cerámica. Se pueden mezclar figuras si los ángulos suman trescientos sesenta.",
      visual: { type: "pie", slices: [{ value: 135, label: "octágono", text: "135°" }, { value: 135, label: "octágono", text: "135°" }, { value: 90, label: "cuadrado", text: "90°" }], total: "Una esquina: 360°" },
      eq: "135° + 135° + 90° = {{360°}}",
    },
    {
      say: "Los teselados también se arman moviendo una figura: trasladándola, girándola o reflejándola, sin cambiar su forma.",
      visual: { type: "cards", items: [{ icon: "➡️", title: "Trasladar", text: "" }, { icon: "🔄", title: "Rotar", text: "" }, { icon: "🪞", title: "Reflejar", text: "" }] },
    },
    {
      say: "Recuerda: en cada esquina, los ángulos deben sumar trescientos sesenta. Si quedan menos, hay un hueco; si suman más, se enciman.",
      visual: {
        type: "list",
        title: "Teselados",
        items: ["⭕ En cada esquina: 360°.", "🕳️ Menos de 360°: queda un hueco.", "📚 Más de 360°: se enciman.", "🧩 Se pueden mezclar figuras si suman 360°."],
      },
    },
  ],
};
