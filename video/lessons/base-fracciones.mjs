// Metáfora: La Barra de Chocolate en Partes Iguales — abajo: en cuántas partes iguales cortas; arriba: cuántas tomas.
const bar = (total, parts, filled, partLabel, caption) => ({ type: "bar", total, parts, filled, partLabel, caption });

export default {
  id: "base-fracciones",
  title: "Fracciones: partes iguales",
  grade: "Base",
  beats: [
    {
      say: "Una fracción es un número que representa una o más partes iguales de un entero o de un grupo. Imagina una barra de chocolate cortada en cuatro trozos del mismo tamaño: una fracción indica cuántos de esos trozos iguales tomas.",
      visual: bar("1 barra entera", 4, 0, "1/4", "Cortada en 4 trozos iguales"),
    },
    {
      say: "Si tomas tres de esos cuatro trozos, tienes tres cuartos. El número de abajo dice en cuántas partes iguales cortas la barra; el de arriba, cuántas tomas.",
      visual: bar("1 barra entera", 4, 3, "1/4", "Tomas 3 de 4 trozos"),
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
      say: "Si cortas la misma barra en ocho trozos, la mitad son cuatro trozos. Por eso un medio y cuatro octavos representan la misma cantidad.",
      visual: bar("1 barra entera", 8, 4, "1/8", "La mitad = 4 de 8 trozos"),
      eq: "1/2 = 4/8",
    },
    {
      say: "Entonces, para calcular tres cuartos de veinte: divide por el número de abajo para armar los cuatro grupos iguales, y multiplica por el de arriba para tomar tres.",
      visual: { type: "lines", lines: ["Paso 1: 20 ÷ 4 = 5", "Paso 2: 5 · 3 = {{15}}"] },
      eq: "",
    },
    {
      say: "Recuerda la barra de chocolate en partes iguales: abajo, en cuántas partes iguales cortas; arriba, cuántas tomas. Y para una fracción de un total, divide por abajo y multiplica por arriba.",
      visual: {
        type: "list",
        title: "La Barra de Chocolate en Partes Iguales",
        items: ["🍫 Abajo: en cuántas partes iguales cortas la barra.", "✋ Arriba: cuántas partes tomas.", "➗ Fracción de un total: divide por abajo y multiplica por arriba."],
      },
      eq: "",
    },
  ],
};
