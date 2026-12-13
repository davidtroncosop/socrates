// Metáfora: Desvestir la Letra — saca las capas al revés de como se vistió.
export default {
  id: "despejar-formulas",
  title: "Despejar fórmulas",
  grade: "1° Medio",
  beats: [
    {
      say: "Despejar una letra en una fórmula es como desvestirla al revés de como se vistió. Mira la velocidad final: ve igual a ve cero más a por te. Queremos dejar sola la letra te.",
      visual: {
        type: "machine",
        input: "t",
        ops: [
          { tag: "1º capa", name: "× a", out: "a · t" },
          { tag: "2º capa", name: "+ v₀", out: "v" },
        ],
        label: "Cómo se vistió la letra t",
      },
      eq: "v = v₀ + a · t",
    },
    {
      say: "Imagina el truco de la chaqueta: si primero te pusiste la polera y encima la chaqueta, para desvestir la letra quitas primero la última capa que quedó afuera; primero restas ve cero, y recién después divides por a.",
      visual: {
        type: "machine",
        reverse: true,
        input: "v",
        ops: [
          { tag: "1º saca +v₀", name: "− v₀", out: "v − v₀" },
          { tag: "2º saca ×a", name: "÷ a", out: "t" },
        ],
        label: "Desvestir en orden inverso",
      },
      eq: "t = {{(v − v₀) ÷ a}}",
    },
    {
      say: "Probemos con números en la fórmula del perímetro de un rectángulo: P igual dos por a más b. Si el perímetro es treinta y a vale nueve, ¿cuánto mide b?",
      visual: {
        type: "lines",
        lines: [
          "P = 2 · (a + b)  →  30 = 2 · (9 + b)",
          "Capa externa (× 2): 30 ÷ 2 = [[15]]",
          "15 = 9 + b  →  b = 15 − 9 = {{6}}",
        ],
      },
      eq: "b = {{6}}",
    },
    {
      say: "También sirve con fórmulas de física o temperatura: si ye igual a tres equis más cinco y ye vale veintiséis, primero restas cinco para obtener veintiuno, y luego divides en tres: equis vale siete.",
      visual: {
        type: "lines",
        lines: [
          "26 = 3x + 5",
          "Resta 5:  21 = 3x",
          "Divide por 3:  x = {{7}}",
        ],
      },
      eq: "x = (26 − 5) ÷ 3 = {{7}}",
    },
    {
      say: "Recuerda desvestir la letra: identifica qué operación quedó más afuera y deshazla primero con su operación contraria hasta dejar tu incógnita sola.",
      visual: {
        type: "list",
        title: "Desvestir la Letra",
        items: [
          "🎯 Saca primero la última operación que envolvía a la letra.",
          "⚙️ Usa operaciones contrarias: + ↔ − y × ↔ ÷.",
          "🔁 Comprueba reemplazando el número en la fórmula original.",
        ],
      },
      eq: "",
    },
  ],
};
