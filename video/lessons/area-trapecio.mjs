// Metáfora: El Trapecio Gemelo — pon un gemelo invertido al lado: forman un paralelogramo; el trapecio es la mitad.
export default {
  id: "area-trapecio",
  title: "Área del trapecio",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina una mesa con forma de trapecio que mide ocho abajo, cuatro arriba y tres de alto. ¿Cómo calculas su superficie sin memorizar fórmulas al aire? Usando el truco del trapecio gemelo.",
      visual: { type: "trapezoid", B: 8, b: 4, h: 3 },
    },
    {
      say: "Pon un trapecio gemelo, idéntico pero dado vuelta, justo al lado. Al juntarlos calzan perfecto y arman un gran paralelogramo.",
      visual: { type: "trapezoid", B: 8, b: 4, h: 3, double: true },
    },
    {
      say: "La base de ese paralelogramo junta las dos bases del trapecio: ocho más cuatro, doce. Su área es doce por tres: treinta y seis.",
      eq: "(8 + 4) · 3 = 36",
    },
    {
      say: "Pero ojo: treinta y seis es el área de los dos gemelos juntos. Como solo quieres un trapecio, nunca olvides dividir por dos: te queda dieciocho.",
      eq: "36 ÷ 2 = 18",
    },
    {
      say: "De ahí nace la fórmula del trapecio: suma la base mayor y la base menor, multiplica por la altura, y divide en dos porque armaste un gemelo.",
      visual: { type: "lines", lines: ["Área = (B + b) · h ÷ 2", "(8 + 4) · 3 ÷ 2 = {{18}}"] },
      eq: "",
    },
    {
      say: "Probemos con bases diez y seis y altura cuatro. Paso uno: junta las bases, dieciséis. Paso dos: multiplica por la altura cuatro, sesenta y cuatro. Paso tres: quédate con un solo gemelo dividiendo por dos: treinta y dos.",
      visual: { type: "lines", lines: ["Paso 1: 10 + 6 = 16", "Paso 2: 16 · 4 = 64", "Paso 3: 64 ÷ 2 = {{32}}"] },
      eq: "",
    },
    {
      say: "Recuerda el trapecio gemelo: pon un gemelo invertido al lado para formar un paralelogramo de base suma de las dos bases por altura, y divide en dos para quedarte con la mitad.",
      visual: {
        type: "list",
        title: "El Trapecio Gemelo",
        items: ["➕ Suma las dos bases (base del paralelogramo).", "✖️ Multiplica por la altura.", "➗ Divide por 2: te quedas con un solo gemelo."],
      },
    },
  ],
};
