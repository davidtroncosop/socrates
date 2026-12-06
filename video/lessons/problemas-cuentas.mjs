// Metáfora: La Boleta en Porciones — suma primero el 10% de propina a la boleta y después divide parejo.
export default {
  id: "problemas-cuentas",
  title: "Problemas: cuentas de la casa",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina que cuatro amigos terminan de comer en un restorán y llega la boleta por veinticuatro mil pesos, más diez por ciento de propina. Hay que partir la boleta en porciones iguales.",
      visual: { type: "cards", items: [{ icon: "🧾", title: "La Boleta en Porciones", text: "Cuenta $24.000 · Propina 10 % · 4 personas" }] },
    },
    {
      say: "Primero calcula la propina del diez por ciento: dividir por diez quita un cero, así que la propina son dos mil cuatrocientos pesos.",
      visual: { type: "lines", lines: ["Paso 1: 24.000 ÷ 10 = {{2.400}}"] },
    },
    {
      say: "Suma esa propina a la boleta antes de repartir: veinticuatro mil más dos mil cuatrocientos da veintiséis mil cuatrocientos pesos. Ojo: si divides antes, te arriesgas a olvidar la propina.",
      visual: { type: "lines", lines: ["Paso 1: propina 2.400", "Paso 2: 24.000 + 2.400 = {{26.400}}"] },
    },
    {
      say: "Recién ahora corta la boleta completa en cuatro porciones parejas: veintiséis mil cuatrocientos dividido en cuatro da seis mil seiscientos pesos cada uno.",
      visual: { type: "lines", lines: ["Paso 3: 26.400 ÷ 4 = {{6.600}}"] },
    },
    {
      say: "Con las cuentas de la casa pasa igual: si la luz cuesta veinte mil y sube un cinco por ciento, el aumento son mil pesos, y la nueva boleta es veintiún mil.",
      visual: { type: "lines", lines: ["5 % de 20.000 = 1.000", "20.000 + 1.000 = {{21.000}}"] },
    },
    {
      say: "Recuerda la boleta en porciones: suma primero el diez por ciento de propina o el aumento a la boleta completa, y después divide parejo entre todas las personas.",
      visual: {
        type: "list",
        title: "La Boleta en Porciones",
        items: ["🧾 Propina del 10 %: divide por 10 y súmala a la boleta.", "👥 Después divide el total parejo por las personas.", "📈 En un aumento de cuenta, calcula el % y súmalo."],
      },
    },
  ],
};
