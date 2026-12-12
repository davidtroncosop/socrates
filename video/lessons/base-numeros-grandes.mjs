// Metáfora: Los Paquetes de Mil — cada punto cierra un paquete de mil; mil miles forman un millón.
export default {
  id: "base-numeros-grandes",
  title: "Números grandes",
  grade: "6° Básico",
  beats: [
    {
      say: "En nuestro sistema de numeración, cada cifra vale distinto según el lugar donde está sentada. Imagina paquetes de billetes de tres cifras: mil pesos forman un paquete de mil, y mil de esos paquetes forman un millón. Por eso los puntos se ponen cada tres cifras desde la derecha: el primer punto se lee mil, y el segundo, millones.",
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
      say: "Ojo con la trampa del valor posicional: en tres millones cuatrocientos veinte mil, el dígito cuatro no vale cuatro; como está en la centena de mil, vale cuatrocientos mil. Y nunca separes con puntos desde la izquierda: cuenta siempre de a tres desde la derecha.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "3", count: 1, label: "Millones" },
          { op: "." },
          { tile: "4", count: 1, label: "400.000" },
          { tile: "20", count: 1, label: "Miles" },
          { op: "." },
          { tile: "000", count: 1, label: "Unidades" },
        ],
      },
      eq: "En 3.[[4]]20.000, el 4 vale {{400.000}}",
    },
    {
      say: "Para saber cuántos miles completos caben en un número grande, usa el truco de tapar las últimas tres cifras. En seis millones doscientos cuarenta mil quinientos hay seis mil doscientos cuarenta miles completos. Y para redondear al millón, mira la centena de mil: como dos es menor que cinco, queda en seis millones.",
      visual: {
        type: "lines",
        lines: [
          "¿Cuántos miles completos en 6.240.500?",
          "Tapa las últimas 3 cifras → {{6.240}} miles completos",
          "Redondeo al millón: 6.240.500 → {{6.000.000}} (2 < 5)",
        ],
      },
      eq: "Miles completos = tapa las últimas 3 cifras",
    },
    {
      say: "Recuerda los paquetes de mil: separa de a tres cifras desde la derecha para leer millones y miles, mira la posición de cada dígito para saber cuánto vale de verdad, y tapa tres cifras si te preguntan cuántos miles completos hay.",
      visual: {
        type: "list",
        title: "Los Paquetes de Mil",
        items: [
          "🧱 Cuenta de a 3 cifras desde la derecha: millones · miles · unidades.",
          "⚠️ El valor de una cifra depende de su posición (el 4 en 3.420.000 vale 400.000).",
          "✋ Tapa las últimas 3 cifras para contar los miles completos.",
        ],
      },
      eq: "",
    },
  ],
};
