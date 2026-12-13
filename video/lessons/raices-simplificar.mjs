// Metáfora: El Cuadrado Escondido — factoriza para revelar cuadrados perfectos
// adentro de la raíz y sacar su lado hacia afuera.
export default {
  id: "raices-simplificar",
  title: "Simplificar raíces",
  grade: "2° Medio",
  beats: [
    {
      say: "Algunas raíces no son exactas, como raíz de dos, y tienen infinitos decimales sin patrón. Para simplificar raíz de treinta y dos, busca un cuadrado perfecto escondido adentro: treinta y dos son dos cuadrados de dieciséis.",
      visual: {
        type: "blocks3d",
        mode: "squares",
        side: 4,
        copies: 2,
        extractSide: false,
        labels: {
          side: "cuadrados de 4 × 4",
          areas: ["4² = 16", "4² = 16"],
          total: "32 = 16 · 2",
        },
      },
      eq: "√32 = √(16 · 2)",
    },
    {
      say: "Imagina la raíz como una cárcel de donde solo escapan los cuadrados perfectos dejando su lado afuera: cada cuadrado de dieciséis tiene lado cuatro, así que ese cuatro sale libre y el dos que no forma cuadrado se queda adentro: cuatro raíz de dos.",
      visual: {
        type: "blocks3d",
        mode: "squares",
        side: 4,
        copies: 2,
        extractSide: true,
        labels: {
          side: "sale el lado: 4",
          areas: ["√16 = 4", "queda √2"],
          total: "√32 = 4√2",
        },
      },
      eq: "√32 = √16 · √2 = {{4√2}}",
    },
    {
      say: "Ojo con el error clásico: el dieciséis nunca sale como dieciséis. Sale su raíz cuadrada, que es el lado cuatro.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Sale el lado, no el área", text: "√(16 · 2) = 4√2, nunca 16√2" }],
      },
      eq: "",
    },
    {
      say: "Para multiplicar raíces, junta todo bajo un solo techo. Raíz de dos por raíz de treinta y dos es raíz de sesenta y cuatro, que forma un cuadrado perfecto de ocho por ocho: el resultado es ocho.",
      visual: {
        type: "blocks3d",
        mode: "squares",
        side: 8,
        copies: 1,
        extractSide: true,
        labels: {
          side: "lado = 8",
          areas: ["8 × 8 = 64"],
          total: "√2 · √32 = √64 = 8",
        },
      },
      eq: "√2 · √32 = √64 = {{8}}",
    },
    {
      say: "Para sumar raíces, simplifica primero para descubrir si comparten la misma raíz. Raíz de veintisiete es tres raíz de tres, y raíz de setenta y cinco es cinco raíz de tres: juntas dan ocho raíz de tres.",
      visual: {
        type: "lines",
        lines: ["√27 + √75", "= √(9 · 3) + √(25 · 3)", "= 3√3 + 5√3 = {{8√3}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda el cuadrado escondido: busca el mayor cuadrado perfecto adentro, saca su lado hacia afuera, junta todo al multiplicar y simplifica antes de sumar.",
      visual: {
        type: "list",
        title: "El Cuadrado Escondido",
        items: [
          "√ Busca un cuadrado perfecto adentro: √32 = √(16 · 2).",
          "🚫 Sale el lado (4), nunca el área (16).",
          "✖️ Multiplicar: junta adentro, √a · √b = √(a · b).",
          "➕ Sumar: simplifica primero y junta solo raíces iguales.",
        ],
      },
    },
  ],
};
