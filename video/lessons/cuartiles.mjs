// Metáfora: La Fila en Cuatro Grupos — ordena de menor a mayor y corta en 4 grupos: Q1, mediana y Q3.
export default {
  id: "cuartiles",
  title: "Cuartiles y percentiles",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina ordenar a todo tu curso en una fila por estatura, del más bajo al más alto, para cortarla en cuatro grupos iguales. Antes de hacer cualquier corte, siempre ordena los datos de menor a mayor.",
      visual: { type: "lines", lines: ["2, 4, 5, 7, 8, 9, 11"] },
    },
    {
      say: "El primer corte parte la fila justo a la mitad: es la mediana, o cuartil dos. Aquí es el siete, dejando tres datos a cada lado.",
      visual: { type: "lines", lines: ["2, 4, 5, [[7]], 8, 9, 11", "Q2 = 7"] },
    },
    {
      say: "El segundo corte parte la mitad de abajo en dos: el cuartil uno es la mediana de dos, cuatro y cinco, es decir, cuatro.",
      visual: { type: "lines", lines: ["2, [[4]], 5 | 7 | 8, 9, 11", "Q1 = 4"] },
    },
    {
      say: "El tercer corte parte la mitad de arriba: el cuartil tres es la mediana de ocho, nueve y once, es decir, nueve.",
      visual: { type: "lines", lines: ["2, 4, 5 | 7 | 8, [[9]], 11", "Q3 = 9"] },
    },
    {
      say: "Así los cuartiles dividen la fila en cuatro grupos de veinticinco por ciento. Los percentiles la dividen en cien: si estás en el percentil ochenta, superas al ochenta por ciento de la fila.",
      visual: { type: "bar", total: "100 %", parts: 10, filled: 8, partLabel: "10 %", caption: "Percentil 80: superas al 80 %" },
    },
    {
      say: "Recuerda la fila en cuatro grupos: ordena siempre de menor a mayor primero, nunca sin ordenar; corta al medio para la mediana y parte cada mitad para hallar cu uno y cu tres.",
      visual: {
        type: "list",
        title: "La Fila en Cuatro Grupos",
        items: ["📏 Primero ordena de menor a mayor.", "🎯 Q2: corta la fila en dos (mediana).", "✂️ Q1 y Q3: cortan cada mitad en 4 grupos.", "💯 Percentil: a qué % de la fila superas."],
      },
    },
  ],
};
