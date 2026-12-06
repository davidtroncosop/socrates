// Metáfora: El Cuadrado que Busca su Lado — √49 pregunta qué lado forma un cuadrado de 49 baldosas: respuesta 7.
export default {
  id: "raices",
  title: "Raíces cuadradas",
  grade: "8° Básico",
  beats: [
    {
      say: "Piensa en un cuadrado que busca cuánto mide su lado: la raíz cuadrada te da el total de baldosas de un patio cuadrado y pregunta cuántas baldosas tiene cada lado.",
      visual: { type: "cards", items: [{ icon: "🟦", title: "El Cuadrado que Busca su Lado", text: "¿Qué lado forma un cuadrado con esa cantidad de baldosas?" }] },
    },
    {
      say: "Imagina un patio cuadrado con cuarenta y nueve baldosas. ¿Cuántas baldosas tiene cada lado?",
      visual: { type: "shape", kind: "rect", base: 7, height: 7, grid: true },
      eq: "49 baldosas",
    },
    {
      say: "Cada lado mide siete, porque siete por siete es cuarenta y nueve. Por eso, raíz cuadrada de cuarenta y nueve es siete.",
      visual: { type: "shape", kind: "rect", base: 7, height: 7, grid: true, labels: { base: "7", height: "7" } },
      eq: "√49 = 7",
    },
    {
      say: "Ojo: la raíz nunca es dividir por dos. La mitad de cuarenta y nueve es veinticuatro coma cinco, y con ese lado no armas un cuadrado de cuarenta y nueve baldosas.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No es la mitad", text: "√49 no es 49 ÷ 2. Es 7, porque 7 · 7 = 49" }] },
      eq: "",
    },
    {
      say: "¿Y la raíz de cincuenta? No es exacta. Siete por siete es cuarenta y nueve, y ocho por ocho es sesenta y cuatro. Cincuenta queda entre esos dos cuadrados.",
      visual: { type: "lines", lines: ["7 · 7 = 49", "√50 = ?", "8 · 8 = 64"] },
    },
    {
      say: "Como cincuenta está mucho más cerca de cuarenta y nueve, su lado es un poquito más que siete.",
      visual: { type: "lines", lines: ["7 · 7 = [[49]]", "√50 es casi {{7}}", "8 · 8 = 64"] },
    },
    {
      say: "Recuerda el cuadrado que busca su lado: raíz cuadrada de cuarenta y nueve pregunta qué lado forma un cuadrado de cuarenta y nueve baldosas —respuesta siete—, y jamás es dividir por dos.",
      visual: {
        type: "list",
        title: "El Cuadrado que Busca su Lado",
        items: ["🟦 √49 busca el lado de un cuadrado de 49 baldosas: 7.", "✖️ Busca el número que multiplicado por sí mismo da el total.", "🚫 Nunca es dividir por 2."],
      },
    },
  ],
};
