// Metáfora: Más Pintores, Menos Días — con igual trabajo, el doble de pintores tarda la mitad: el producto se mantiene.
const painters = (n, days) => ({ type: "tokens", size: 64, groups: [{ icon: "🧑‍🎨", count: n, cols: n, label: `${n} pintores: ${days} días` }] });

export default {
  id: "proporcion-inversa",
  title: "Proporción inversa",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina pintar una casa entera: dos pintores trabajando al mismo ritmo tardan seis días. ¿Qué pasa si llegan más pintores para hacer ese mismo trabajo?",
      visual: painters(2, 6),
    },
    {
      say: "Con el doble de pintores, cuatro en vez de dos, la casa se termina en la mitad del tiempo: tres días. Más pintores, menos días.",
      visual: painters(4, 3),
      eq: "2 · 6 = 4 · 3 = 12",
    },
    {
      say: "Esa es la proporción inversa: cuando una cantidad sube, la otra baja en la misma proporción, pero el producto total siempre se mantiene igual a doce días de trabajo.",
      visual: { type: "lines", lines: ["2 pintores · 6 días = 12", "4 pintores · 3 días = 12", "6 pintores · {{2}} días = 12"] },
      eq: "",
    },
    {
      say: "Ojo con la trampa clásica: nunca apliques regla de tres directa diciendo que más pintores tardan más días. Pregúntate siempre si tiene sentido: con más ayuda se termina antes.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Más pintores, menos días", text: "Si una sube y la otra baja, el producto es constante" }] },
    },
    {
      say: "Para resolver cualquier caso, multiplica primero para hallar el trabajo total y luego divide por la nueva cantidad: dos por seis es doce, y doce dividido en cuatro da tres días.",
      visual: { type: "lines", lines: ["Total: 2 · 6 = [[12]]", "12 ÷ 4 = {{3}} días"] },
    },
    {
      say: "Recuerda más pintores, menos días: con el mismo trabajo, el doble de pintores tarda la mitad; el producto se mantiene constante, así que multiplica para hallar el total y divide por la nueva cantidad.",
      visual: {
        type: "list",
        title: "Más Pintores, Menos Días",
        items: ["🧑‍🎨 Con el mismo trabajo, más pintores tardan menos días.", "✖️ El producto siempre se mantiene constante.", "➗ Multiplica para el total y divide por la nueva cantidad."],
      },
    },
  ],
};
