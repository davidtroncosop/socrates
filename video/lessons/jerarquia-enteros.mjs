// Metáfora: Paquetes Cerrados y Ascensor — abre los paquetes (× y ÷, de izquierda a derecha) y luego mueve el ascensor.
// Metáforas: los paquetes de la multiplicación y el ascensor de los enteros
// (sumar es subir, restar es bajar, restar un negativo es quitar una deuda).
const lift = (marker, more = {}) => ({ type: "numberline", vertical: true, min: -14, max: 10, zero: "calle (piso 0)", marker, ...more });

export default {
  id: "jerarquia-enteros",
  title: "Jerarquía con números enteros",
  grade: "7° Básico",
  beats: [
    {
      say: "La jerarquía de operaciones es el orden fijo que indica qué se resuelve primero: PAPOMUDAS, y con números negativos no cambia. Las multiplicaciones y divisiones son paquetes cerrados: primero los abres de izquierda a derecha, y recién después mueves el ascensor para sumar y restar.",
      visual: { type: "cards", items: [{ icon: "🛗", title: "La misma jerarquía, también bajo cero", text: "Primero los paquetes; después subes o bajas en el ascensor" }] },
    },
    {
      say: "Calculemos menos ocho, más dos por seis. Primero el paquete: dos por seis, doce. Partimos en el subterráneo menos ocho.",
      visual: lift(-8),
      eq: "−8 + [[2 · 6]] = −8 + 12",
    },
    {
      say: "Ahora el ascensor: desde el menos ocho subimos doce pisos. Llegamos al cuatro.",
      visual: lift(4, { from: -8, op: "+12" }),
      eq: "−8 + 12 = 4",
    },
    {
      say: "Ojo con la trampa: nunca resuelvas de corrido saltándote PAPOMUDAS. Si hubieras sumado primero menos ocho más dos y después por seis, te daría menos treinta y seis, un resultado totalmente distinto.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Si sumas primero", text: "(−8 + 2) · 6 = −36: otra cuenta distinta" }] },
      eq: "",
    },
    {
      say: "Ahora, diez menos tres por cinco. Primero el paquete: tres por cinco, quince. Partimos en el piso diez.",
      visual: lift(10),
      eq: "10 − [[3 · 5]] = 10 − 15",
    },
    {
      say: "Desde el piso diez bajamos quince: pasamos la calle y llegamos al subterráneo menos cinco.",
      visual: lift(-5, { from: 10, op: "−15" }),
      eq: "10 − 15 = −5",
    },
    {
      say: "Con paréntesis: menos seis, menos, cuatro menos nueve. Primero la caja: cuatro menos nueve, menos cinco. Restar menos cinco es quitar una deuda: es sumar cinco. Menos seis más cinco: menos uno.",
      visual: { type: "lines", lines: ["−6 − (4 − 9)", "= −6 − ([[−5]])", "= −6 + 5", "= −1"] },
      eq: "",
    },
    {
      say: "Y uno completo. Paréntesis: menos tres más siete, cuatro. Multiplicación: cuatro por dos, ocho. Al final la resta: ocho menos diez, menos dos.",
      visual: { type: "lines", lines: ["(−3 + 7) · 2 − 10", "= [[4]] · 2 − 10", "= [[8]] − 10", "= −2"] },
    },
    {
      say: "Paso a paso, con menos tres por cuatro, más diez. Paso uno: multiplica, cuidando el signo. Paso dos: suma de izquierda a derecha.",
      visual: { type: "lines", lines: ["−3 · 4 + 10", "Paso 1: −3 · 4 = −12", "Paso 2: −12 + 10 = {{−2}}"] },
      eq: "",
    },
    {
      say: "Recuerda los paquetes cerrados y el ascensor: primero abres los paquetes, por y dividido, de izquierda a derecha; después mueves el ascensor: sumar es subir, restar es bajar.",
      visual: {
        type: "list",
        title: "Paquetes Cerrados y Ascensor",
        items: ["🎁 Paréntesis primero.", "📦 Después multiplicaciones y divisiones.", "🛗 Al final sumas y restas: sube o baja en el ascensor.", "⚠️ Ojo: nunca sumes antes de multiplicar; sigue PAPOMUDAS."],
      },
    },
  ],
};
