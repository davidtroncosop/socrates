// Metáfora: Las Dos Puertas de la Recta — tapa x=0 y luego y=0 para hallar los dos cortes al instante.
export default {
  id: "rectas-ax-by",
  title: "La ecuación ax + by = c",
  grade: "1° Medio",
  beats: [
    {
      say: "La ecuación a equis más be ye igual a ce es la forma general de escribir una recta. Cuando la veas así, como tres equis más dos ye igual doce, no necesitas despejar nada para dibujarla: usa el truco de las dos puertas, tapando una letra a la vez con el dedo.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        line: [-1.5, 6],
        points: [
          [0, 6, "(0, 6)", "#145ce6"],
          [4, 0, "(4, 0)", "#047857"],
        ],
      },
      eq: "3x + 2y = 12",
    },
    {
      say: "Primera puerta: tapa equis poniéndolo en cero. Queda dos ye igual a doce, así que ye vale seis. Ya tienes el corte con el eje vertical en cero coma seis.",
      visual: {
        type: "lines",
        lines: [
          "Puerta 1 (tapa x = 0):  3·0 + 2y = 12",
          "2y = 12  →  y = {{6}}  →  punto (0, 6)",
        ],
      },
      eq: "x = 0  ⇒  {{(0, 6)}}",
    },
    {
      say: "Segunda puerta: ahora tapa ye poniéndolo en cero. Queda tres equis igual a doce, así que equis vale cuatro. Al unir cero coma seis con cuatro coma cero, la recta queda dibujada.",
      visual: {
        type: "lines",
        lines: [
          "Puerta 2 (tapa y = 0):  3x + 2·0 = 12",
          "3x = 12  →  x = {{4}}  →  punto (4, 0)",
        ],
      },
      eq: "y = 0  ⇒  {{(4, 0)}}",
    },
    {
      say: "Si necesitas leer la pendiente, despeja ye. Ojo con las dos trampas típicas: al pasar tres equis al otro lado cambia a menos tres equis, y al dividir por dos debes dividir los dos términos, quedando ye igual menos uno coma cinco equis más seis.",
      visual: {
        type: "lines",
        lines: [
          "3x + 2y = 12  →  2y = [[−3x]] + 12  (⚠️ cambia signo)",
          "Divide TODO por 2:  y = {{−1,5x + 6}}",
        ],
      },
      eq: "m = {{−1,5}}  ·  corte y = {{6}}",
    },
    {
      say: "Y guarda este atajo de prueba: dos rectas paralelas en forma general mantienen exactamente el mismo lado a equis más be ye; solo cambia el número ce de la derecha según el punto por donde pasan.",
      visual: {
        type: "plane",
        min: 0,
        max: 7,
        lines: [
          [-1.5, 6, "#145ce6"],
          [-1.5, 3, "#047857"],
        ],
      },
      eq: "Paralelas: 3x + 2y = 12   ∥   3x + 2y = {{6}}",
    },
    {
      say: "Recuerda las dos puertas de la recta: tapa equis igual cero para hallar el corte en ye, tapa ye igual cero para el corte en equis, y si despejas ye cambia el signo al pasar y divide todos los términos.",
      visual: {
        type: "list",
        title: "Las Dos Puertas de la Recta",
        items: [
          "🚪 Tapa x = 0 → corte con eje y · Tapa y = 0 → corte con eje x.",
          "⚠️ Al despejar y: cambia el signo de ax y divide todo por b.",
          "📏 Paralelas en ax + by = c mantienen igual el lado ax + by.",
        ],
      },
      eq: "",
    },
  ],
};
