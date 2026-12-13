// Metáfora: Las Torres Niveladas — el promedio nivela todas las torres parejo; la mediana es la del medio.
const tower = (count) => ({ icon: "🪙", count, cols: 1, label: String(count) });

export default {
  id: "promedio",
  title: "Promedio, mediana y moda",
  grade: "7° Básico",
  beats: [
    {
      say: "El promedio, la mediana y la moda son medidas de tendencia central que indican cómo se resume un conjunto de datos con un solo valor típico: las torres niveladas del promedio, el valor central de la mediana y el más repetido de la moda.",
      visual: { type: "cards", items: [{ icon: "📊", title: "Las Torres Niveladas", text: "Promedio, mediana y moda" }] },
    },
    {
      say: "Imagina tres torres de monedas sobre la mesa: una torre de cuatro, una de seis y una de ocho.",
      visual: { type: "tokens", size: 44, groups: [tower(4), tower(6), tower(8)] },
      eq: "4, 6 y 8",
    },
    {
      say: "El promedio es nivelar todas las torres parejo: mueves monedas de la más alta a la más baja hasta que todas midan seis. En números, sumas los dieciocho y divides entre las tres torres.",
      visual: { type: "tokens", size: 44, groups: [tower(6), tower(6), tower(6)] },
      eq: "(4 + 6 + 8) ÷ 3 = 6",
    },
    {
      say: "La mediana es el dato que queda justo al medio. Ojo con el error más común: nunca la busques sin ordenar primero de menor a mayor. En dos, cuatro, cinco, siete y nueve, la mediana es cinco.",
      visual: { type: "lines", lines: ["7, 2, 9, 4, 5", "Ordenados: 2, 4, [[5]], 7, 9", "Mediana = 5"] },
      eq: "",
    },
    {
      say: "Y la moda es simplemente el dato que está de moda, el que más veces se repite: aquí el tres aparece tres veces.",
      visual: { type: "lines", lines: ["3, 5, 3, 6, 3, 5", "El 3 aparece [[3 veces]]", "Moda = 3"] },
    },
    {
      say: "Para nivelar tus notas cinco coma cero, seis coma cero, cuatro coma cero y cinco coma cero: sumas veinte y divides por cuatro notas, dando promedio cinco coma cero.",
      visual: { type: "lines", lines: ["Notas: 5,0; 6,0; 4,0; 5,0", "Suma: 20", "20 ÷ [[4]] = 5,0"] },
    },
    {
      say: "Recuerda las torres niveladas: el promedio empareja todas las torres sumando y dividiendo por cuántos son; la mediana es la del medio después de ordenar; y la moda es la que más se repite.",
      visual: {
        type: "list",
        title: "Las Torres Niveladas",
        items: ["⚖️ Promedio: nivela parejo (suma ÷ cantidad).", "🎯 Mediana: la del medio, siempre ordenando antes.", "🔁 Moda: el dato que más se repite."],
      },
    },
  ],
};
