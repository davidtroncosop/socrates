// Metáfora: El Cuadrado Escondido — saca el cuadrado perfecto de adentro: √50 = √(25·2) = 5√2.
export default {
  id: "raices-simplificar",
  title: "Simplificar raíces",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina buscar un cuadrado escondido dentro de una raíz que no da exacta. Raíz de dos vale uno coma cuatro uno cuatro con infinitos decimales sin patrón: es irracional, así que conviene simplificarla en vez de aproximarla.",
      visual: { type: "lines", lines: ["√2 = 1,41421356…", "infinitos decimales, sin patrón"] },
    },
    {
      say: "Para simplificar raíz de cincuenta, busca el cuadrado escondido adentro: cincuenta es veinticinco por dos, y veinticinco es cinco al cuadrado.",
      visual: { type: "lines", lines: ["√50 = √([[25]] · 2)"] },
    },
    {
      say: "Saca ese cuadrado perfecto como su raíz: raíz de veinticinco sale como cinco, y queda cinco raíz de dos.",
      visual: { type: "lines", lines: ["√50 = √(25 · 2)", "= √25 · √2", "= {{5√2}}"] },
    },
    {
      say: "Cuidado con el error típico: el veinticinco no sale como veinticinco, sale su raíz cuadrada, cinco.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Sale la raíz", text: "√(25 · 2) = 5√2, no 25√2" }] },
    },
    {
      say: "Para multiplicar raíces, junta todo bajo la misma raíz: raíz de dos por raíz de ocho es raíz de dieciséis, igual a cuatro.",
      visual: { type: "lines", lines: ["√2 · √8", "= √(2 · 8) = √16", "= {{4}}"] },
    },
    {
      say: "Y para sumar, primero saca los cuadrados escondidos para ver si quedan raíces iguales: raíz de dieciocho más raíz de ocho es tres raíz de dos más dos raíz de dos, cinco raíz de dos.",
      visual: { type: "lines", lines: ["√18 + √8", "= 3√2 + 2√2", "= {{5√2}}"] },
    },
    {
      say: "Recuerda el cuadrado escondido: saca el cuadrado perfecto de adentro como su raíz —como raíz de cincuenta igual cinco raíz de dos—, junta adentro para multiplicar y simplifica antes de sumar.",
      visual: {
        type: "list",
        title: "El Cuadrado Escondido",
        items: ["🔍 Busca el cuadrado perfecto escondido adentro.", "⬆️ Saca su raíz: √(25 · 2) = 5√2, nunca 25√2.", "✖️ Multiplica juntando adentro; suma solo raíces iguales."],
      },
    },
  ],
};
