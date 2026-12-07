// Metáfora: una lupa que exagera; el eje que no parte en cero.
const bars = (ymin) => ({ type: "bars", ymin, ymax: 50, ystep: ymin ? 1 : 10, bars: [{ label: "A", values: [48] }, { label: "B", values: [50] }] });

export default {
  id: "graficos-enganosos",
  title: "Gráficos engañosos",
  grade: "8° Básico",
  beats: [
    {
      say: "Mira este gráfico de votos: la barra B parece mucho más grande que la A, como el triple.",
      visual: bars(47),
    },
    {
      say: "Pero lee el eje: no parte en cero, parte en cuarenta y siete. Es como mirar con una lupa: solo ves la punta de cada barra, y la diferencia se exagera.",
      visual: bars(47),
      eq: "El eje parte en 47",
    },
    {
      say: "Los valores reales son cuarenta y ocho y cincuenta. La diferencia es solo dos votos. Con el eje cortado, la barra A se dibuja de una unidad de alto y la B de tres: por eso parecía el triple.",
      visual: { type: "table", headers: ["", "Valor real", "Alto dibujado"], rows: [["A", "48", "48 − 47 = 1"], ["B", "50", "50 − 47 = 3"]] },
      eq: "50 − 48 = {{2}}",
    },
    {
      say: "Con el eje partiendo en cero, las barras se ven casi iguales. Esa es la comparación honesta.",
      visual: bars(0),
      eq: "El eje parte en 0",
    },
    {
      say: "Antes de creerle a un gráfico, revisa dónde parte el eje y calcula la diferencia con los números, no con el tamaño de las barras.",
      visual: { type: "cards", items: [{ icon: "🔍", title: "Lee el eje", text: "¿Parte en cero?" }, { icon: "🔢", title: "Usa los números", text: "Resta o calcula el %" }] },
    },
    {
      say: "Recuerda la lupa: un eje que no parte en cero exagera. Mira los números y calcula la diferencia real.",
      visual: {
        type: "list",
        title: "Gráficos engañosos",
        items: ["🔍 ¿El eje parte en 0?", "🔢 Compara con los números.", "📊 La altura puede engañar."],
      },
    },
  ],
};
