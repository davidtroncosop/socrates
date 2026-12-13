// Metáfora: una fila ordenada por estatura, partida en cuatro grupos iguales.
const DATA = [3, 6, 7, 10, 12, 13, 15];
const line = (marker, markerLabel) => ({ type: "numberline", min: 0, max: 16, ticks: DATA, marker, markerLabel });

export default {
  id: "cuartiles",
  title: "Cuartiles y percentiles",
  grade: "8° Básico",
  beats: [
    {
      say: "Tenemos siete datos: los minutos que siete estudiantes tardan en llegar al colegio. Lo primero es ordenarlos de menor a mayor, como una fila por estatura: tres, seis, siete, diez, doce, trece y quince.",
      visual: { type: "numberline", min: 0, max: 16, ticks: DATA },
    },
    {
      say: "El dato del medio parte la fila en dos mitades iguales: es la mediana, o cuartil dos. Aquí es el diez: deja tres datos a cada lado.",
      visual: line(10, "Q2"),
      eq: "Q2 = {{10}}",
    },
    {
      say: "El cuartil uno es la mediana de la mitad de abajo: tres, seis, siete. Es el seis.",
      visual: line(6, "Q1"),
      eq: "Q1 = {{6}}",
    },
    {
      say: "El cuartil tres es la mediana de la mitad de arriba: doce, trece, quince. Es el trece. Los tres cortes parten la fila en cuatro grupos con la misma cantidad de datos.",
      visual: line(13, "Q3"),
      eq: "Q3 = {{13}}",
    },
    {
      say: "Cada grupo es un cuarto de la fila: el veinticinco por ciento de los datos. Ojo con la trampa: nunca calcules los cuartiles con los datos desordenados, y recuerda que son tres cortes que parten la fila en cuatro grupos, no cuatro cortes.",
      visual: { type: "bar", total: "Todos los datos", parts: 4, filled: 4, partLabel: "25 %", caption: "Q1 · Q2 · Q3 son los tres cortes" },
    },
    {
      say: "Los percentiles parten la fila en cien. Si estás en el percentil setenta, el setenta por ciento sacó menos que tú: en un curso de cuarenta, veintiocho estudiantes.",
      visual: { type: "bar", total: "40 estudiantes", parts: 10, filled: 7, partLabel: "10 %", caption: "Percentil 70: 28 de 40 quedan bajo ti" },
      eq: "0,7 · 40 = {{28}}",
    },
    {
      say: "Recuerda: ordena primero. La mediana es el cuartil dos. Q1 y Q3 son las medianas de cada mitad. Y el percentil dice qué porcentaje queda bajo ti.",
      visual: {
        type: "list",
        title: "La Fila en Cuatro Grupos",
        items: ["📏 Ordena de menor a mayor.", "✂️ Q2: la mediana.", "⬇️⬆️ Q1 y Q3: medianas de cada mitad.", "💯 Percentil: % que queda abajo.", "⚠️ Nunca calcules cuartiles sin ordenar los datos primero."],
      },
    },
  ],
};
