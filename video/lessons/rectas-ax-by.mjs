// Metáfora: Las Dos Puertas de la Recta — cierra x=0 y luego y=0 para hallar los dos cortes.
export default {
  id: "rectas-ax-by",
  title: "La ecuación ax + by = c",
  grade: "1° Medio",
  beats: [
    {
      say: "Cuando una recta viene escrita como tres equis más dos ye igual a doce, no necesitas despejar nada para dibujarla: usa el truco de las dos puertas.",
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
      say: "Primera puerta: cierra equis poniéndolo en cero. Queda dos ye igual a doce, así que ye vale seis. Ya tienes el corte con el eje vertical en cero coma seis.",
      visual: {
        type: "lines",
        lines: [
          "Puerta 1 (x = 0):  3·0 + 2y = 12",
          "2y = 12  →  y = {{6}}  →  punto (0, 6)",
        ],
      },
      eq: "x = 0  ⇒  {{(0, 6)}}",
    },
    {
      say: "Segunda puerta: ahora cierra ye poniéndolo en cero. Queda tres equis igual a doce, así que equis vale cuatro. Con los puntos cero coma seis y cuatro coma cero, la recta queda trazada.",
      visual: {
        type: "lines",
        lines: [
          "Puerta 2 (y = 0):  3x + 2·0 = 12",
          "3x = 12  →  x = {{4}}  →  punto (4, 0)",
        ],
      },
      eq: "y = 0  ⇒  {{(4, 0)}}",
    },
    {
      say: "Si además necesitas la pendiente, despeja ye: en tres equis más dos ye igual doce, pasas tres equis restando y divides por dos. Queda ye igual menos uno coma cinco equis más seis.",
      visual: {
        type: "lines",
        lines: [
          "3x + 2y = 12  →  2y = −3x + 12",
          "y = {{−1,5x + 6}}   (m = −1,5 · corte y = 6)",
        ],
      },
      eq: "m = {{−1,5}}  ·  corte y = {{6}}",
    },
    {
      say: "Y un atajo útil: cualquier recta paralela a a equis más b ye igual c mantiene exactamente los mismos coeficientes a y b; solo cambia el número c al reemplazar el punto por donde pasa.",
      visual: {
        type: "cards",
        items: [
          { icon: "💡", title: "Recta paralela rápida", text: "Mismo ax + by, solo reemplaza el punto (x, y) para hallar el nuevo c" },
        ],
      },
      eq: "",
    },
    {
      say: "Recuerda las dos puertas de la recta: pon equis igual cero y después ye igual cero para encontrar los dos cortes con los ejes, o despeja ye para leer la pendiente.",
      visual: {
        type: "list",
        title: "Las Dos Puertas de la Recta",
        items: [
          "🎯 x = 0 te da el corte con el eje y; y = 0 te da el corte con el eje x.",
          "🪜 Despeja y para pasar a y = mx + n y leer pendiente m.",
          "📏 Paralelas en ax + by = c mantienen igual el lado ax + by.",
        ],
      },
      eq: "",
    },
  ],
};
