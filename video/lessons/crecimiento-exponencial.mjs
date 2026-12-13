// Metáfora: Las Bacterias que Suben Pisos — cada hora sube un piso: se multiplica, no se suma.
const bact = (n, label) => ({ icon: "🦠", count: n, cols: Math.min(n, 12), label });

export default {
  id: "crecimiento-exponencial",
  title: "Crecimiento exponencial",
  grade: "1° Medio",
  beats: [
    {
      say: "El crecimiento exponencial es un aumento en que una cantidad se multiplica por el mismo factor en cada paso de tiempo. Imagina tres bacterias que suben un piso cada hora, y cada piso las duplica: al comienzo parecen pocas, pero no suman igual cada hora, se multiplican.",
      visual: { type: "tokens", size: 44, groups: [bact(3, "hora 0: 3")] },
    },
    {
      say: "Hora uno: seis. Hora dos: doce. Hora tres: veinticuatro. Como cada hora se multiplica por dos, la cantidad se dispara.",
      visual: { type: "tokens", size: 30, groups: [bact(6, "hora 1: 6"), bact(12, "hora 2: 12"), bact(24, "hora 3: 24")] },
    },
    {
      say: "Después de cuatro horas: tres por dos, por dos, por dos, por dos. Eso es tres por dos a la cuatro: cuarenta y ocho bacterias.",
      visual: { type: "lines", lines: ["3 · 2 · 2 · 2 · 2", "= 3 · 2⁴", "= {{48}}"] },
    },
    {
      say: "Ojo con la trampa: no se suma dos cada hora. Si sumaras dos cuatro veces tendrías once, pero multiplicando explotan a cuarenta y ocho.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, no se suma", text: "3 + 2 + 2 + 2 + 2 = 11, pero hay 48" }] },
    },
    {
      say: "También puede decrecer multiplicando por una fracción. Un remedio se reduce a la mitad cada seis horas: ochocientos, cuatrocientos, doscientos, cien.",
      visual: { type: "lines", lines: ["800 → 400 → 200 → 100", "800 · (1/2)³ = {{100}}"] },
    },
    {
      say: "Recuerda las bacterias que suben pisos: cada hora es un piso, y cada piso multiplica por el mismo factor, no suma lo mismo; por eso al final explotan, y el exponente cuenta los pisos.",
      visual: {
        type: "list",
        title: "Las Bacterias que Suben Pisos",
        items: ["🦠 Se multiplican cada paso, nunca suman igual.", "🔢 El exponente cuenta cuántos pasos pasaron.", "📉 Multiplicar por 1/2 hace decrecer."],
      },
    },
  ],
};
