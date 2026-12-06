// Metáfora: Dos Cursos, Mismo Promedio — el promedio no basta: la dispersión muestra qué tan parejos son los datos.
export default {
  id: "dispersion",
  title: "Medidas de dispersión",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina dos cursos con exactamente el mismo promedio: cinco coma cinco. ¿Significa que les fue igual? No necesariamente: el promedio solo no cuenta toda la historia.",
      visual: { type: "bars", ymax: 8, ystep: 2, series: ["Curso A", "Curso B"], bars: [{ label: "Ana", values: [5, 2] }, { label: "Beto", values: [6, 7] }, { label: "Cata", values: [5, 6] }, { label: "Dani", values: [6, 7] }] },
    },
    {
      say: "En el curso A todas las notas están apretadas cerca del centro. En el curso B hay notas muy bajas y muy altas. La dispersión mide qué tan parejos o repartidos están los datos.",
      visual: { type: "cards", items: [{ icon: "🎯", title: "Curso A: parejo", text: "Notas cerca del promedio" }, { icon: "💥", title: "Curso B: disperso", text: "Notas lejos del promedio" }] },
    },
    {
      say: "La medida más simple es el rango: el dato mayor menos el menor. En tres, ocho, cinco, doce y siete, el rango es doce menos tres, nueve.",
      visual: { type: "lines", lines: ["3, 8, 5, 12, 7", "rango = 12 − 3 = {{9}}"] },
    },
    {
      say: "La desviación estándar mira todos los datos. Resta el promedio a cada uno, eleva al cuadrado, promedia para obtener la varianza, y al final nunca olvides sacar la raíz cuadrada.",
      visual: { type: "lines", lines: ["2, 4, 4, 4, 5, 5, 7, 9 (promedio 5)", "9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32", "varianza = 32 ÷ 8 = [[4]]", "desviación = √4 = {{2}}"] },
    },
    {
      say: "Menor desviación significa un curso más parejo; mayor desviación significa datos más desparramados, aunque tengan el mismo promedio.",
      visual: { type: "lines", lines: ["desviación pequeña → parejo", "desviación grande → disperso"] },
    },
    {
      say: "Paso a paso, para la desviación estándar de dos, cuatro y seis. Paso uno: calcula el promedio, cuatro. Paso dos: resta el promedio a cada dato. Paso tres: eleva al cuadrado. Paso cuatro: promedia para la varianza. Paso cinco: saca la raíz.",
      visual: { type: "lines", lines: ["1: promedio 4  ·  2: −2, 0, 2", "3: 4, 0, 4", "4: 8 ÷ 3 ≈ 2,67", "5: √2,67 ≈ {{1,63}}"] },
      eq: "",
    },
    {
      say: "Recuerda los dos cursos con el mismo promedio: el promedio no basta, la dispersión muestra qué tan parejos son los datos. Rango es mayor menos menor, y la desviación estándar es la raíz de la varianza.",
      visual: {
        type: "list",
        title: "Dos Cursos, Mismo Promedio",
        items: ["🎯 Menor dispersión = datos más parejos.", "📏 Rango: mayor − menor.", "√ Desviación estándar: raíz de la varianza."],
      },
    },
  ],
};
