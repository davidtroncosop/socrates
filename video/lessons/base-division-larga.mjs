// Metáfora: El Reparto de Billetes — reparte primero los de $100; lo que sobra cámbialo por monedas de $10.
export default {
  id: "base-division-larga",
  title: "División larga paso a paso",
  grade: "Base",
  beats: [
    {
      say: "Imagina el reparto de billetes: tienes ochocientos cincuenta y dos pesos para repartir entre cuatro amigos, con ocho billetes de cien, cinco monedas de diez y dos monedas de uno.",
      visual: { type: "lines", lines: ["852 ÷ 4", "8 de $100 · 5 de $10 · 2 de $1"] },
    },
    {
      say: "Primero reparte los billetes más grandes, los de cien: ocho dividido en cuatro da dos billetes de cien para cada amigo.",
      visual: { type: "lines", lines: ["Paso 1: 8 ÷ 4 = {{2}}"] },
    },
    {
      say: "Luego reparte las cinco monedas de diez: toca una para cada uno y sobra una moneda de diez sin repartir.",
      visual: { type: "lines", lines: ["Paso 1: 8 ÷ 4 = 2", "Paso 2: 5 ÷ 4 = {{1}}, sobra [[1]]"] },
    },
    {
      say: "Cambia esa moneda de diez que sobró por diez monedas de uno y júntalas con las dos que ya tenías: doce monedas de uno dividido en cuatro da tres para cada uno.",
      visual: { type: "lines", lines: ["Paso 1: 8 ÷ 4 = 2", "Paso 2: 5 ÷ 4 = 1, sobra 1", "Paso 3: 12 ÷ 4 = {{3}}"] },
    },
    {
      say: "Cada amigo recibe doscientos trece pesos. Comprueba multiplicando al revés: doscientos trece por cuatro es ochocientos cincuenta y dos.",
      visual: { type: "lines", lines: ["852 ÷ 4 = {{213}}", "213 · 4 = 852 ✓"] },
    },
    {
      say: "Ojo con el error más común: si una moneda no alcanza para todos, escribe un cero en el resultado antes de cambiarla. En quinientos veinticinco dividido en cinco, el dos no alcanza, pones cero y da ciento cinco.",
      visual: { type: "lines", lines: ["525 ÷ 5", "5 ÷ 5 = 1 · 2 ÷ 5 = [[0]] · 25 ÷ 5 = 5", "= {{105}}"] },
    },
    {
      say: "Recuerda el reparto de billetes: reparte primero los de cien, cambia lo que sobra por monedas más chicas, escribe cero si una cifra no alcanza y comprueba multiplicando.",
      visual: {
        type: "list",
        title: "El Reparto de Billetes",
        items: ["💵 Reparte primero los de $100 (de izquierda a derecha).", "🪙 Lo que sobra cámbialo por monedas de $10 o de $1.", "0️⃣ Si una cifra no alcanza, escribe 0 y comprueba multiplicando."],
      },
    },
  ],
};
