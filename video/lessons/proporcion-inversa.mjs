// Metáfora: La Barra de Trabajo Fijo — el trabajo total es fijo: más técnicos, trozos más cortos para cada uno.
// personas, la barra se parte en más bloques y cada bloque es más corto.
export default {
  id: "proporcion-inversa",
  title: "Proporción inversa",
  grade: "7° Básico",
  beats: [
    {
      say: "Instalar el internet de un edificio son treinta horas de trabajo. Cinco técnicos se reparten esa barra en cinco bloques: seis horas cada uno.",
      visual: { type: "bar", total: "Trabajo total: 30 horas", parts: 5, filled: 5, partLabel: "6 h", caption: "5 técnicos × 6 horas" },
      eq: "5 · 6 = 30",
    },
    {
      say: "Si llegan cinco técnicos más, son diez. La barra de trabajo es la misma, pero se parte en diez bloques: tres horas. El doble de técnicos, la mitad del tiempo.",
      visual: { type: "bar", total: "Trabajo total: 30 horas", parts: 10, filled: 10, partLabel: "3 h", caption: "10 técnicos × 3 horas" },
      eq: "10 · 3 = {{30}}",
    },
    {
      say: "Eso es una proporción inversa: imagina un subibaja donde cuando una cantidad sube, la otra baja al mismo ritmo. Como en una barra de trabajo fija que se reparte, lo que nunca cambia es el producto: el largo de la barra.",
      visual: { type: "table", headers: ["Técnicos", "Horas", "Producto"], rows: [["5", "6", "30"], ["10", "3", "30"], ["6", "?", "30"]] },
    },
    {
      say: "Un error común es pensar que con más técnicos se tarda más, o usar la regla de tres directa. Pregúntate: ¿tiene sentido? Con más ayuda se termina antes.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "¿Tiene sentido?", text: "Más personas, menos tiempo" }] },
    },
    {
      say: "Para resolver: multiplica para encontrar la barra completa y divide por la nueva cantidad. Con seis técnicos: treinta horas entre seis, cinco horas.",
      visual: {
        type: "machine",
        input: "5 · 6",
        ops: [
          { tag: "barra", name: "= 30 h", out: "30" },
          { tag: "6 técnicos", name: "÷ 6", out: "5 h" },
        ],
        label: "Total fijo ÷ nueva cantidad",
      },
      eq: "30 ÷ 6 = {{5 horas}}",
    },
    {
      say: "Recuerda la barra de trabajo fijo: el trabajo total no cambia; con más personas, cada trozo es más corto. Multiplica para hallar la barra completa y divide por la nueva cantidad.",
      visual: {
        type: "list",
        title: "La Barra de Trabajo Fijo",
        items: ["📏 El total (el producto) no cambia.", "🔁 Si una sube, la otra baja.", "✖️ Total = cantidad · tiempo.", "➗ Nuevo tiempo = total ÷ nueva cantidad."],
      },
    },
  ],
};
