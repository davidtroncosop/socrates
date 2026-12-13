// Metáfora: El Acordeón Logarítmico — la escala logarítmica pliega cada ×10 en un solo paso de +1.
// regla normal se sale de la pantalla; la escala logarítmica pliega cada × 10
// (o cada × 3) en un solo paso.
const ACORDEON = { 0: "1", 1: "10", 2: "100", 3: "1.000", 4: "10.000", 5: "100.000" };

export default {
  id: "modelos-exp-log",
  title: "Modelos exponenciales y logarítmicos",
  grade: "3° Medio",
  beats: [
    {
      say: "Una colonia de veinticinco bacterias se triplica cada hora: veinticinco, setenta y cinco, doscientos veinticinco, seiscientos setenta y cinco.",
      visual: { type: "curve", f: { kind: "exp", a: 25, b: 3 }, window: [0, 4, 0, 750], points: [[0, 25, "25"], [1, 75, "75"], [2, 225, "225"], [3, 675, "675"]] },
    },
    {
      say: "El modelo es f de t igual veinticinco por tres elevado a t: cada hora, la misma multiplicación. El exponente cuenta las horas.",
      visual: { type: "machine", input: "25", ops: [{ tag: "1 h", name: "· 3", out: "75" }, { tag: "2 h", name: "· 3", out: "225" }, { tag: "3 h", name: "· 3", out: "675" }], label: "f(t) = 25 · 3ᵗ" },
    },
    {
      say: "¿Y al revés? ¿Cuántas horas para llegar a seiscientos setenta y cinco? Divide: seiscientos setenta y cinco entre veinticinco es veintisiete. ¿Cuántas veces multiplicas tres para llegar a veintisiete? Tres veces. Eso es un logaritmo: cuenta los pasos.",
      visual: { type: "lines", lines: ["675 ÷ 25 = 27", "3ᵗ = 27 → t = log₃ 27 = {{3}}"] },
    },
    {
      say: "Cuando algo crece multiplicando, una regla normal se sale de la pantalla: diez, cien, mil, diez mil. Imagina una escala logarítmica como un acordeón: ese es el truco, pliega cada multiplicación por diez en un solo paso.",
      visual: { type: "numberline", min: 0, max: 5, tickLabels: ACORDEON, arrows: [{ from: 1, to: 2, label: "× 10 = +1 paso", color: "#145ce6", row: 0 }, { from: 2, to: 3, label: "× 10", color: "#145ce6", row: 1 }] },
    },
    {
      say: "La escala de Richter es un acordeón: subir un punto multiplica la amplitud del sismo por diez. Un sismo de magnitud ocho es diez por diez, cien veces mayor que uno de seis.",
      visual: { type: "numberline", min: 0, max: 5, tickLabels: { 0: "6", 1: "7", 2: "8" }, arrows: [{ from: 0, to: 1, label: "× 10", color: "#dc2626", row: 0 }, { from: 1, to: 2, label: "× 10", color: "#dc2626", row: 1 }] },
      eq: "8 − 6 = 2 pasos → 10 · 10 = {{100}} veces",
    },
    {
      say: "El pH también: es menos el logaritmo de la concentración. Si la concentración es diez a la menos cinco, el pH es cinco.",
      visual: { type: "lines", lines: ["[H⁺] = 10⁻⁵", "pH = −log 10⁻⁵ = {{5}}"] },
    },
    {
      say: "Recuerda el truco del acordeón: el modelo exponencial multiplica por lo mismo en cada paso, el logaritmo cuenta cuántos pasos diste, y la escala logarítmica es como un acordeón que pliega cada multiplicación en un solo paso.",
      visual: {
        type: "list",
        title: "El Acordeón Logarítmico",
        items: ["📈 Exponencial: · b en cada paso.", "🔢 Logaritmo: cuántos pasos.", "🪗 Escala log: cada × 10 es +1."],
      },
    },
  ],
};
