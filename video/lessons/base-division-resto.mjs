// Metáfora: Las Láminas que Sobran — 23 en 4 sobres da 5 cada uno y sobran 3; el resto siempre es menor que el divisor.
export default {
  id: "base-division-resto",
  title: "División con resto",
  grade: "6° Básico",
  beats: [
    {
      say: "El resto de una división es lo que sobra cuando repartes en partes iguales y ya no alcanza para otra vuelta completa. Imagina repartir veintitrés láminas en cuatro sobres: van cinco en cada sobre, usando veinte, y sobran tres láminas sueltas sobre la mesa.",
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
      say: "Ojo con esta regla de oro para detectar errores al instante: el resto siempre tiene que ser menor que el divisor. Si al dividir por cuatro te sobran cuatro o más, te faltó dar otra vuelta.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Resto < Divisor (siempre)", text: "Si sobra igual o más que el divisor, cabe al menos 1 vuelta más" },
        ],
      },
      eq: "Dividendo = cociente × divisor + {{resto}}",
    },
    {
      say: "Y cuidado con la trampa de los viajes o cajas: si veinte personas viajan en furgones de seis asientos, tres furgones llevan dieciocho y quedan dos personas esperando. Nadie se queda abajo, así que necesitas cuatro furgones, no tres.",
      visual: {
        type: "tokens",
        groups: [
          { tile: "6", count: 3, label: "3 furgones = 18" },
          { op: "+" },
          { tile: "2", count: 1, debt: true, label: "sobran 2 → +1 furgón" },
        ],
      },
      eq: "20 ÷ 6 = 3 y sobran 2  ⇒  {{4 furgones}}",
    },
    {
      say: "También puedes comprobar o reconstruir el dividendo al revés: si el cociente es siete, el divisor es cinco y el resto es dos, multiplicas siete por cinco, treinta y cinco, y sumas el resto dos: treinta y siete.",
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
      say: "Recuerda las láminas que sobran: el resto siempre es menor que el divisor, para reconstruir el total multiplicas cociente por divisor más resto, y en problemas de transporte cualquier sobrante exige un vehículo extra.",
      visual: {
        type: "list",
        title: "Las Láminas que Sobran",
        items: [
          "➗ El resto es lo que no alcanza para otra vuelta completa.",
          "⚠️ Regla de control: el resto siempre es menor que el divisor.",
          "⚙️ Comprobación: Dividendo = cociente × divisor + resto.",
          "🚐 En autos o cajas, si hay resto > 0, suma 1 más.",
        ],
      },
      eq: "",
    },
  ],
};
