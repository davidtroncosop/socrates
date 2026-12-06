// Metáfora: La Pizza en Partes Iguales — el de abajo dice en cuántos trozos cortas; el de arriba, cuántos comes.
const bar = (total, parts, filled, partLabel, caption) => ({ type: "bar", total, parts, filled, partLabel, caption });

export default {
  id: "base-fracciones",
  title: "Fracciones: partes iguales",
  grade: "Base",
  beats: [
    {
      say: "Imagina una pizza recién salida del horno cortada en cuatro trozos del mismo tamaño. Una fracción cuenta esos trozos iguales.",
      visual: bar("1 pizza entera", 4, 0, "1/4", "Cortada en 4 trozos iguales"),
    },
    {
      say: "Si comes tres de esos cuatro trozos, tienes tres cuartos. El número de abajo dice en cuántos trozos cortas la pizza; el de arriba, cuántos comes.",
      visual: bar("1 pizza entera", 4, 3, "1/4", "Comes 3 de 4 trozos"),
      eq: "3/4",
    },
    {
      say: "Ojo con la condición clave: todos los trozos tienen que ser iguales. Si un pedazo es más grande que otro, ya no son cuartos.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "Trozos iguales", text: "Si los trozos no son del mismo tamaño, no son cuartos" }] },
      eq: "",
    },
    {
      say: "¿Cuánto es un cuarto de veinte láminas? Cortamos las veinte en cuatro grupos iguales: cada grupo tiene cinco láminas.",
      visual: bar("20 láminas", 4, 1, "5", "1/4 de 20"),
      eq: "1/4 de 20 = 20 ÷ 4 = 5",
    },
    {
      say: "Y tres cuartos de veinte son tres de esos grupos: tres por cinco, quince láminas.",
      visual: bar("20 láminas", 4, 3, "5", "3/4 de 20"),
      eq: "3/4 de 20 = 3 · 5 = 15",
    },
    {
      say: "Si cortas la misma pizza en ocho trozos, la mitad son cuatro trozos. Por eso un medio y cuatro octavos representan la misma cantidad.",
      visual: bar("1 pizza entera", 8, 4, "1/8", "La mitad = 4 de 8 trozos"),
      eq: "1/2 = 4/8",
    },
    {
      say: "Entonces, para calcular tres cuartos de veinte: divide por el número de abajo para armar los cuatro grupos iguales, y multiplica por el de arriba para tomar tres.",
      visual: { type: "lines", lines: ["Paso 1: 20 ÷ 4 = 5", "Paso 2: 5 · 3 = {{15}}"] },
      eq: "",
    },
    {
      say: "Recuerda la pizza en partes iguales: el número de abajo dice en cuántos trozos iguales cortas; el de arriba, cuántos comes. Y para una fracción de un total, divide por abajo y multiplica por arriba.",
      visual: {
        type: "list",
        title: "La Pizza en Partes Iguales",
        items: ["🍕 Abajo: en cuántos trozos iguales cortas.", "✋ Arriba: cuántos trozos comes o tomas.", "➗ Fracción de un total: divide por abajo y multiplica por arriba."],
      },
      eq: "",
    },
  ],
};
