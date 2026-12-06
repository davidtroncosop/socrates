// Metáfora: El Ascensor Exprés — la exponencial multiplica a toda velocidad; el logaritmo cuenta cuántos pasos van.
export default {
  id: "modelos-exp-log",
  title: "Modelos exponenciales y logarítmicos",
  grade: "3° Medio",
  beats: [
    {
      say: "Imagina subir en un ascensor exprés que multiplica a toda velocidad en cada hora. Una colonia de cien bacterias se duplica cada hora: cien, doscientos, cuatrocientos, ochocientos.",
      visual: { type: "curve", f: { kind: "exp", a: 100, b: 2 }, window: [0, 4, 0, 900], points: [[0, 100, "100"], [1, 200, "200"], [2, 400, "400"], [3, 800, "800"]] },
    },
    {
      say: "El modelo exponencial es f de t igual cien por dos elevado a t. El exponente t cuenta cuántos pasos ha dado el ascensor.",
      visual: { type: "lines", lines: ["f(t) = 100 · 2ᵗ", "f(3) = 100 · 8 = {{800}}"] },
    },
    {
      say: "¿Y si preguntas al revés, cuántas horas pasan para llegar a ochocientos? Divide por cien para aislar el factor, ocho, y usa el logaritmo para contar los pasos: logaritmo en base dos de ocho es tres horas.",
      visual: { type: "lines", lines: ["800 ÷ 100 = 8", "2^? = 8", "log₂ 8 = {{3}} horas"] },
    },
    {
      say: "Algunas escalas reales usan este ascensor exprés en base diez. En Richter, subir un punto no suma: multiplica la amplitud del sismo por diez. De cinco a siete son dos puntos: cien veces más.",
      visual: { type: "lines", lines: ["5 → 6: · 10", "6 → 7: · 10", "5 → 7: · {{100}}"] },
    },
    {
      say: "El pH también cuenta pasos de diez: es menos el logaritmo de la concentración. Si es diez a la menos tres, el pH es tres.",
      visual: { type: "lines", lines: ["[H⁺] = 10⁻³", "pH = −log(10⁻³) = {{3}}"] },
    },
    {
      say: "Recuerda el ascensor exprés: la función exponencial multiplica a toda velocidad en cada paso, el logaritmo cuenta cuántos pasos van, y en escalas como Richter o pH cada punto multiplica por diez.",
      visual: {
        type: "list",
        title: "El Ascensor Exprés",
        items: ["🛗 Exponencial f(t) = a · bᵗ: multiplica a toda velocidad.", "🔢 Logaritmo: cuenta cuántos pasos van.", "🌋 Richter y pH: cada punto multiplica por 10."],
      },
    },
  ],
};
