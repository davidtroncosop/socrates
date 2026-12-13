// Metáfora: El Mapa sin Leyenda — lee primero qué mide cada eje y su escala antes de sacar conclusiones.
export default {
  id: "graficos",
  title: "Leer gráficos",
  grade: "6° Básico",
  beats: [
    {
      say: "Mirar un gráfico sin leer los ejes es como leer un mapa sin leyenda. Antes de sacar conclusiones, revisa qué mide cada eje y su escala: aquí cada barra muestra los votos de una fruta, subiendo de cuatro en cuatro.",
      visual: { type: "bars", ymax: 16, ystep: 4, bars: [{ label: "manzana", values: [8] }, { label: "plátano", values: [15] }, { label: "pera", values: [6] }, { label: "naranja", values: [11] }] },
    },
    {
      say: "Con la escala leída, ves al instante que ganó el plátano con quince votos y que la pera tiene menos: seis. Ojo con la trampa: nunca cuentes cuadritos de uno en uno sin revisar de cuánto en cuánto sube el eje.",
      visual: { type: "bars", ymax: 16, ystep: 4, highlight: 1, bars: [{ label: "manzana", values: [8] }, { label: "plátano", values: [15] }, { label: "pera", values: [6] }, { label: "naranja", values: [11] }] },
    },
    {
      say: "En un gráfico de barras dobles, la leyenda separa dos grupos. En fútbol, el sexto A tiene doce votos y el sexto B tiene nueve: el A tiene tres más.",
      visual: { type: "bars", ymax: 16, ystep: 4, series: ["6°A", "6°B"], bars: [{ label: "fútbol", values: [12, 9] }, { label: "básquetbol", values: [5, 8] }, { label: "vóleibol", values: [7, 7] }] },
      eq: "12 − 9 = 3",
    },
    {
      say: "En un gráfico circular, como una pizza, el círculo completo vale el total que marca la leyenda: aquí son cuarenta mascotas.",
      visual: { type: "pie", slices: [{ value: 2, label: "perros" }, { value: 1, label: "gatos" }, { value: 1, label: "peces" }], total: "40 mascotas" },
      eq: "",
    },
    {
      say: "La mitad del círculo son perros. Si hay cuarenta mascotas en total, la mitad son veinte perros.",
      visual: { type: "pie", highlight: 0, slices: [{ value: 2, label: "perros", text: "1/2" }, { value: 1, label: "gatos", text: "1/4" }, { value: 1, label: "peces", text: "1/4" }], total: "40 mascotas" },
      eq: "40 ÷ 2 = 20",
    },
    {
      say: "Y un cuarto del círculo son gatos: cuarenta dividido en cuatro, diez gatos.",
      visual: { type: "pie", highlight: 1, slices: [{ value: 2, label: "perros", text: "1/2" }, { value: 1, label: "gatos", text: "1/4" }, { value: 1, label: "peces", text: "1/4" }], total: "40 mascotas" },
      eq: "40 ÷ 4 = 10",
    },
    {
      say: "Recuerda el mapa sin leyenda: lee primero qué mide cada eje, su escala y el total antes de sacar conclusiones; en barras compara alturas y en el círculo cada parte es una fracción del total.",
      visual: {
        type: "list",
        title: "El Mapa sin Leyenda",
        items: ["🗺️ Lee primero qué mide cada eje y su escala.", "📊 En barras, compara las alturas según la leyenda.", "🥧 En el círculo, cada parte es una fracción del total.", "⚠️ Ojo: nunca cuentes cuadritos sin revisar la escala del eje."],
      },
      eq: "",
    },
  ],
};
