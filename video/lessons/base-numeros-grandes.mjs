// Metáfora: Los Puntos de a Tres — separa de a tres desde la derecha: primer punto miles, segundo millones.
export default {
  id: "base-numeros-grandes",
  title: "Números grandes",
  grade: "6° Básico",
  beats: [
    {
      say: "Leer un número gigante es facilísimo con la regla de los puntos de a tres: agrupa siempre de tres en tres cifras desde la derecha. El primer punto se lee mil, y el segundo punto se lee millones.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "6", count: 1, label: "Millones" },
          { op: "." },
          { tile: "240", count: 1, label: "Miles" },
          { op: "." },
          { tile: "500", count: 1, label: "Unidades" },
        ],
      },
      eq: "6.240.500 = seis millones doscientos cuarenta mil quinientos",
    },
    {
      say: "Cada cifra vale distinto según su posición. En tres millones cuatrocientos veinte mil, el cuatro está en la centena de mil, así que vale cuatrocientos mil, no cuatro.",
      visual: {
        type: "lines",
        lines: [
          "En 3.[[4]]20.000:",
          "El 4 está en centenas de mil → vale {{400.000}}",
        ],
      },
      eq: "Valor posicional depende del lugar",
    },
    {
      say: "Para saber cuántos miles completos caben en un número grande, tapa simplemente las últimas tres cifras. En seis millones doscientos cuarenta mil quinientos hay seis mil doscientos cuarenta miles completos.",
      visual: {
        type: "lines",
        lines: [
          "¿Cuántos miles completos en 6.240.500?",
          "Tapa las últimas 3 cifras → {{6.240}} miles completos",
          "Redondeo al millón: 6.240.500 → {{6.000.000}} (2 < 5)",
        ],
      },
      eq: "Miles completos = quita las últimas 3 cifras",
    },
    {
      say: "Recuerda los puntos de a tres: agrupa desde la derecha en unidades, miles y millones; lee el nombre en cada punto, y tapa tres cifras si te preguntan cuántos miles completos hay.",
      visual: {
        type: "list",
        title: "Los Puntos de a Tres",
        items: [
          "🧱 Separa de a 3 cifras desde la derecha: millones · miles · unidades.",
          "🎯 Al redondear al millón, mira la centena de mil (≥ 5 sube, < 5 baja).",
          "➗ Miles completos = todo lo que queda a la izquierda del primer punto.",
        ],
      },
      eq: "",
    },
  ],
};
