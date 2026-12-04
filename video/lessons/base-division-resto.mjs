// Metáfora: Las Láminas que Sobran — 23 en 4 sobres da 5 cada uno y sobran 3; el resto siempre es menor que el divisor.
export default {
  id: "base-division-resto",
  title: "División con resto",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina repartir veintitrés láminas en cuatro sobres iguales. Ponemos cinco láminas en cada sobre, usando veinte en total, y quedan tres láminas sueltas sobre la mesa: ese es el resto.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "5", count: 4, label: "4 sobres de 5 = 20" },
          { op: "+" },
          { tile: "1", count: 3, debt: true, label: "sobran 3" },
        ],
      },
      eq: "23 ÷ 4 = 5   y sobran {{3}}",
    },
    {
      say: "Fíjate en una regla clave: el resto siempre tiene que ser más chico que el divisor. Si sobraran cuatro o más láminas, alcanzaría para dar otra vuelta completa.",
      visual: {
        type: "cards",
        items: [
          { icon: "💡", title: "Resto < Divisor", text: "Si sobra lo mismo o más que el divisor, cabe al menos una vuelta más" },
        ],
      },
      eq: "Dividendo = cociente × divisor + {{resto}}",
    },
    {
      say: "Y atención con problemas de transporte o cajas: si veinte personas viajan en furgones de seis asientos, tres furgones llevan dieciocho y sobran dos personas. Para llevarlas a todas necesitas cuatro furgones, no tres.",
      visual: {
        type: "lines",
        lines: [
          "20 personas en furgones de 6:",
          "3 furgones = 18 personas  →  sobran [[2]]",
          "Furgones necesarios = 3 + 1 = {{4}}",
        ],
      },
      eq: "Si sobra gente → suma {{1}} vehículo extra",
    },
    {
      say: "También puedes reconstruir el número original: si el cociente es siete, el divisor es cinco y el resto es dos, multiplicas siete por cinco, treinta y cinco, y sumas el resto dos: treinta y siete.",
      visual: {
        type: "lines",
        lines: [
          "Cociente 7, divisor 5, resto 2:",
          "Dividendo = 7 · 5 + 2 = 35 + 2 = {{37}}",
        ],
      },
      eq: "7 · 5 + 2 = {{37}}",
    },
    {
      say: "Recuerda las láminas que sobran: el resto es siempre menor que el divisor, para reconstruir el total multiplicas cociente por divisor y sumas el resto, y en viajes el sobrante pide un vehículo extra.",
      visual: {
        type: "list",
        title: "Las Láminas que Sobran",
        items: [
          "➗ Reparte en partes iguales; lo que no alcanza otra vuelta es el resto.",
          "⚙️ Comprobación: Dividendo = cociente × divisor + resto.",
          "⚠️ En autos o cajas, si hay resto mayor que 0, agrega 1 más.",
        ],
      },
      eq: "",
    },
  ],
};
