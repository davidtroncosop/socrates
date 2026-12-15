// Metáfora: Los Puentes entre Esquinas — cada esquina tira n − 3 puentes; divide por 2 para no contarlos doble.
export default {
  id: "diagonales-poligonos",
  title: "Diagonales de un polígono",
  grade: "7° Básico",
  beats: [
    {
      say: "Una diagonal es un segmento que une dos vértices no consecutivos de un polígono, como un puente que cruza por adentro entre dos esquinas. En un triángulo no caben diagonales porque todas las esquinas son vecinas; en un cuadrilátero caben dos.",
      visual: {
        type: "poly",
        sides: 4,
        diagonals: true,
        caption: "Cuadrilátero (n = 4): 2 diagonales",
      },
      eq: "n = 4  ⇒  4 · (4 − 3) ÷ 2 = {{2}}",
    },
    {
      say: "¿Cuántos puentes salen desde una sola esquina en un polígono de n lados? No puedes tirar un puente hacia la misma esquina ni hacia sus dos vecinas, porque esos ya son los bordes del polígono. Por eso se restan siempre tres: salen n menos tres diagonales por vértice.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "3 esquinas prohibidas", text: "El propio vértice + sus 2 vecinos (los lados)" },
          { icon: "🌉", title: "Puentes por vértice", text: "Siempre salen n − 3 diagonales" },
        ],
      },
      eq: "Desde 1 vértice = {{n − 3}}",
    },
    {
      say: "Ahora contemos todas las diagonales de un dodecágono, de doce lados. Desde cada una de las doce esquinas salen doce menos tres, nueve diagonales. Si multiplicamos doce por nueve obtenemos ciento ocho, pero cada puente se contó dos veces: una de ida y otra de vuelta.",
      visual: {
        type: "machine",
        input: "n = 12 lados",
        ops: [
          { tag: "por vértice", name: "n − 3 = 9", out: "12 · 9 = 108" },
          { tag: "sin repetir", name: "÷ 2", out: "54 diagonales" },
        ],
        label: "Dividir por 2 elimina ida y vuelta",
      },
      eq: "12 · (12 − 3) ÷ 2 = 108 ÷ 2 = {{54}}",
    },
    {
      say: "Ojo con dos trampas clásicas: primero, no restes dos al contar desde un vértice, porque las esquinas prohibidas son tres (tú mismo y tus dos vecinos). Segundo, nunca olvides dividir por dos al calcular el total del polígono.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Pregunta", "Fórmula", "Ejemplo (n = 12)"],
        rows: [
          ["Desde 1 vértice", "{{n − 3}}", "12 − 3 = 9"],
          ["Total del polígono", "{{n · (n − 3) ÷ 2}}", "12 · 9 ÷ 2 = 54"],
        ],
      },
      eq: "D = n · (n − 3) ÷ 2",
    },
    {
      say: "Recuerda los puentes entre esquinas: desde cada vértice salen n menos tres diagonales, y para el total del polígono multiplicas por n y divides por dos para no contar ningún puente dos veces.",
      visual: {
        type: "list",
        title: "Los Puentes entre Esquinas",
        items: [
          "🌉 Desde un vértice salen n − 3 diagonales.",
          "➗ Total de diagonales: n · (n − 3) ÷ 2.",
          "⚠️ Siempre se restan 3 (el mismo vértice y sus 2 vecinos).",
          "🔁 Si te dicen cuántas salen de un vértice (d), entonces n = d + 3.",
        ],
      },
      eq: "",
    },
  ],
};
