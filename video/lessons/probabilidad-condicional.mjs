// Metáfora: «sabiendo que…» apaga los casos imposibles y hace zoom sobre el nuevo universo.
export default {
  id: "probabilidad-condicional",
  title: "Probabilidad condicional",
  grade: "3° Medio",
  beats: [
    {
      say: "La probabilidad condicional mide la probabilidad de que ocurra un evento sabiendo que ya se cumplió otra condición. Partamos lanzando un dado común: antes de saber nada, las seis caras son posibles, así que la probabilidad de sacar un seis es uno de seis.",
      visual: {
        type: "probspace",
        kind: "filter",
        heading: "Universo completo: 6 caras posibles",
        items: ["1", "2", "3", "4", "5", "6"],
        keep: [0, 1, 2, 3, 4, 5],
        target: [5],
        result: "P(6) = 1 / 6",
      },
      eq: "P(6) = 1/6",
    },
    {
      say: "Pero alguien mira el dado y te avisa: salió par. Al instante se apagan el uno, el tres y el cinco. Tu universo se achicó a solo tres caras: dos, cuatro y seis.",
      visual: {
        type: "probspace",
        kind: "filter",
        heading: "Sabiendo que salió PAR (se apagan los impares)",
        items: ["1", "2", "3", "4", "5", "6"],
        keep: [1, 3, 5],
        target: [5],
        result: "P(6 | par) = 1 / 3",
      },
      eq: "P(6 | par) = {{1/3}}",
    },
    {
      say: "Ojo con la trampa: nunca dividas por el total general cuando hay una condición. Eso es probabilidad condicional: la información nueva achica el denominador, así que divides solo por los casos que cumplen la condición.",
      visual: { type: "lines", lines: ["P(A | B) = casos con A y B ÷ {{casos con B}}", "El total se achica a B"] },
      eq: "P(A | B) = {{n(A ∩ B) / n(B)}}",
    },
    {
      say: "En una tabla funciona igual: en un taller de treinta estudiantes, quince juegan básquetbol y nueve de ellos son mujeres. Sabiendo que juega básquetbol, miras solo esos quince: nueve de quince, tres quintos.",
      visual: {
        type: "table",
        headers: ["Deporte", "Mujeres", "Hombres", "Total"],
        rows: [
          ["Básquetbol", "9", "6", "15"],
          ["Otros", "7", "8", "15"],
        ],
        highlightRow: 0,
      },
      eq: "9 / 15 = {{3/5}}",
    },
    {
      say: "Recuerda la lupa: cada vez que leas «sabiendo que» o «dado que», apaga el resto del universo y usa solo la condición como nuevo denominador.",
      visual: {
        type: "list",
        title: "La Lupa que Apaga lo Imposible",
        items: ["🔦 Apaga los casos que no cumplen la condición.", "➗ El nuevo denominador es solo el grupo conocido.", "📐 P(A | B) = P(A ∩ B) ÷ P(B).", "⚠️ Ojo: nunca uses el total general como denominador; divide solo por la condición."],
      },
      eq: "",
    },
  ],
};
