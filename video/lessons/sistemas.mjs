// Metáfora: Las Dos Bandejas del Almuerzo — dos bandejas son dos pistas: combínalas para despejar una letra y comprobar ambas.
export default {
  id: "sistemas",
  title: "Sistemas de dos ecuaciones",
  grade: "1° Medio",
  beats: [
    {
      say: "Imagina dos bandejas del almuerzo en el casino con precios distintos. Un sistema de ecuaciones es eso: dos bandejas que actúan como dos pistas para descubrir dos precios escondidos.",
      visual: { type: "cards", items: [{ icon: "🍽️", title: "Las Dos Bandejas del Almuerzo", text: "Dos pistas a la vez para descubrir dos incógnitas" }] },
    },
    {
      say: "Primera bandeja: un completo y un jugo cuestan tres mil pesos. Segunda bandeja: dos completos y un jugo cuestan cinco mil.",
      visual: { type: "lines", lines: ["🌭 + 🧃 = $3.000", "🌭 🌭 + 🧃 = $5.000"] },
    },
    {
      say: "Combina las dos bandejas comparando su diferencia: la segunda trae un completo más y cuesta dos mil pesos más. Al restar desaparece el jugo y sabes que el completo vale dos mil.",
      visual: { type: "lines", lines: ["🌭 + 🧃 = $3.000", "🌭 🌭 + 🧃 = $5.000", "Diferencia: 🌭 = {{$2.000}}"] },
    },
    {
      say: "Ahora reemplaza en la primera bandeja: si el completo cuesta dos mil y juntos suman tres mil, el jugo cuesta mil pesos.",
      visual: { type: "lines", lines: ["🌭 = $2.000", "2.000 + 🧃 = 3.000", "🧃 = {{$1.000}}"] },
    },
    {
      say: "Con letras funciona igual: equis más ye es diez, y equis menos ye es cuatro. Si sumas las dos ecuaciones, la ye desaparece de golpe y queda dos equis igual a catorce.",
      visual: { type: "lines", lines: ["x + y = 10", "x − y = 4", "2x = [[14]]"] },
    },
    {
      say: "Entonces equis vale siete. Reemplazas en la primera y sale ye igual a tres. Nunca olvides comprobar en ambas ecuaciones: siete más tres es diez y siete menos tres es cuatro.",
      visual: { type: "lines", lines: ["x = {{7}}", "7 + y = 10 → y = {{3}}", "7 − 3 = 4 ✓"] },
    },
    {
      say: "Paso a paso, con equis más y igual doce y equis menos y igual cuatro. Paso uno: suma las ecuaciones para que la y desaparezca. Paso dos: despeja equis. Paso tres: reemplaza para encontrar y. Paso cuatro: comprueba en las dos.",
      visual: { type: "lines", lines: ["Paso 1: 2x = 16", "Paso 2: x = 8", "Paso 3: 8 + y = 12 → y = 4", "Paso 4: 8 − 4 = 4 ✓"] },
      eq: "",
    },
    {
      say: "Recuerda las dos bandejas del almuerzo: dos bandejas son dos pistas; combínalas sumando o restando para despejar una letra, reemplaza para hallar la otra y comprueba siempre en ambas ecuaciones.",
      visual: {
        type: "list",
        title: "Las Dos Bandejas del Almuerzo",
        items: ["🍽️ Combina ambas pistas sumando o restando para eliminar una letra.", "🔁 Reemplaza para despejar la segunda incógnita.", "✅ Comprueba siempre el resultado en ambas ecuaciones."],
      },
    },
  ],
};
