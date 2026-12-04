// Metáfora v2 (Barra): la cadena de eslabones. Torres que crecen paso a paso; el porcentaje se aplica
// siempre al valor nuevo, por eso los aumentos crecen. Desde 1.000, +20 %.
const steps = (values, color = "blue") => ({
  type: "bars3d", max: 1800,
  bars: values.map((v, i) => ({ id: `f${i}`, label: `f(${i})`, value: v, color, text: v.toLocaleString("es-CL") })),
});

export default {
  id: "cambio-recursivo",
  title: "Cambio porcentual paso a paso",
  grade: "2° Medio",
  beats: [
    { say: "Un cambio porcentual constante se calcula paso a paso, siempre desde el valor anterior. Partimos con mil.", visual: steps([1000]), eq: "f(0) = 1.000" },
    { say: "Cada paso aumenta un veinte por ciento. El veinte por ciento de mil es doscientos: llegamos a mil doscientos.", visual: steps([1000, 1200]), eq: "f(1) = 1.000 + 200 = 1.200" },
    { say: "El siguiente veinte por ciento se calcula sobre mil doscientos: son doscientos cuarenta. Llegamos a mil cuatrocientos cuarenta.", visual: steps([1000, 1200, 1440]), eq: "f(2) = 1.200 + 240 = {{1.440}}" },
    { say: "Por eso los aumentos crecen: doscientos, después doscientos cuarenta, después doscientos ochenta y ocho.", visual: steps([1000, 1200, 1440, 1728]), eq: "[[+200]]  [[+240]]  [[+288]]" },
    { say: "La regla: el valor siguiente es el anterior, más un porcentaje del anterior.", eq: "f(t + 1) = f(t) + a · f(t)" },
    { say: "Con descuentos pasa al revés: bajar un diez por ciento desde mil da novecientos, y después ochocientos diez. Las bajas se achican.", visual: steps([1000, 900, 810], "red"), eq: "[[−100]]  [[−90]]" },
    { say: "Por eso, subir un diez por ciento y después bajar un diez por ciento no te deja igual: de mil subes a mil cien, y al bajar el diez por ciento de mil cien, quedas en novecientos noventa.", visual: steps([1000, 1100, 990], "purple"), eq: "1.000 → 1.100 → {{990}}" },
    {
      say: "Recuerda: el porcentaje se calcula siempre sobre el valor nuevo. Por eso los aumentos crecen y los descuentos se achican.",
      visual: { type: "list", title: "Cambio paso a paso", items: ["🔁 Cada paso parte del valor anterior", "📈 Aumentos: cada vez más grandes", "📉 Descuentos: cada vez más chicos"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Cada cambio se calcula sobre el resultado anterior: subir diez por ciento y luego bajar diez por ciento no te deja igual.",
      caption: "Cada cambio se calcula sobre el resultado anterior: subir 10% y luego bajar 10% no te deja igual.",
      visual: { type: "cards", items: [{ icon: "📊", title: "La Cadena de Eslabones", text: "Cada cambio se calcula sobre el resultado anterior: subir 10% y luego bajar 10% no te deja igual." }] },
      eq: "",
    },
  ],
};
