// Metáfora: El Rompecabezas de 360° — las piezas cubren sin huecos solo si en cada vértice suman 360°.
export default {
  id: "teselados",
  title: "Teselados",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina armar un piso de cerámica como un rompecabezas gigante que cubre todo sin dejar ni un hueco ni encimar piezas. A eso se le llama teselado.",
      visual: { type: "cards", items: [{ icon: "🧱", title: "El Rompecabezas de 360°", text: "Cubrir el piso sin huecos ni encimarse" }] },
    },
    {
      say: "El secreto del rompecabezas está en cada esquina donde se juntan las piezas: sus ángulos tienen que completar una vuelta exacta de trescientos sesenta grados.",
      visual: { type: "angles", kind: "cross", a: 90, labels: ["90°", "90°", "90°", "90°"] },
      eq: "4 · 90° = 360°",
    },
    {
      say: "Por eso solo tres polígonos regulares arman un teselado solos: cuatro cuadrados de noventa, seis triángulos equiláteros de sesenta, o tres hexágonos de ciento veinte grados.",
      visual: { type: "lines", lines: ["Cuadrados: 4 · 90° = 360°", "Triángulos: 6 · 60° = 360°", "Hexágonos: 3 · 120° = 360°"] },
      eq: "",
    },
    {
      say: "En cambio, el pentágono regular falla la prueba: cada esquina mide ciento ocho grados, así que tres suman trescientos veinticuatro y dejan un hueco de treinta y seis grados.",
      visual: { type: "poly", n: 5 },
      eq: "3 · 108° = 324° → hueco de 36°",
    },
    {
      say: "También puedes armar teselados repitiendo una misma pieza con isometrías: trasladándola, rotándola o reflejándola sin cambiar nunca su forma.",
      visual: { type: "cards", items: [{ icon: "➡️", title: "Trasladar", text: "" }, { icon: "🔄", title: "Rotar", text: "" }, { icon: "🪞", title: "Reflejar", text: "" }] },
      eq: "",
    },
    {
      say: "Recuerda el rompecabezas de trescientos sesenta grados: las piezas cubren el plano sin huecos solo si en cada vértice suman exactamente trescientos sesenta; si trescientos sesenta no divide exacto al ángulo, queda hueco.",
      visual: {
        type: "list",
        title: "El Rompecabezas de 360°",
        items: ["⭕ En cada vértice los ángulos deben sumar 360°.", "➗ 360 ÷ ángulo = piezas por vértice.", "🚫 Si no da exacto (como el pentágono), queda un hueco."],
      },
    },
  ],
};
