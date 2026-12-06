// Metáfora: Los Medios Pisos del Ascensor — exponente 1/n es una raíz: dos medios pisos hacen un piso, 9^(1/2) = 3.
export default {
  id: "raices-enesimas",
  title: "Raíces enésimas y exponentes racionales",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina un ascensor multiplicativo que también para entre pisos. Si tres pisos de dos dan ocho —dos por dos por dos—, un tercio de piso busca qué número multiplicado tres veces da ocho: esa es la raíz cúbica, dos.",
      visual: { type: "lines", lines: ["2³ = 2 · 2 · 2 = 8", "∛8 = {{2}}"] },
    },
    {
      say: "Cuidado con el error típico: la raíz cúbica nunca es dividir por tres. Ocho dividido en tres no da dos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "No es dividir por 3", text: "∛8 = 2, porque 2 · 2 · 2 = 8" }] },
    },
    {
      say: "La raíz cuarta de ochenta y uno busca el salto de un cuarto de piso: es tres, porque tres por tres por tres por tres da ochenta y uno.",
      visual: { type: "lines", lines: ["3 · 3 · 3 · 3 = 81", "∜81 = {{3}}"] },
    },
    {
      say: "Por eso un exponente con fracción es una raíz: dos medios pisos hacen un piso completo, así que dieciséis elevado a un medio es raíz cuadrada de dieciséis, cuatro, igual que nueve elevado a un medio es tres; y ocho a un tercio es dos.",
      visual: { type: "lines", lines: ["8^(1/3) = ∛8 = {{2}}", "16^(1/2) = √16 = {{4}}"] },
    },
    {
      say: "En veintisiete elevado a dos tercios, el de abajo dice la raíz y el de arriba la potencia: raíz cúbica de veintisiete es tres, y tres al cuadrado da nueve.",
      visual: { type: "lines", lines: ["27^(2/3)", "= (∛27)² = 3²", "= {{9}}"] },
    },
    {
      say: "Recuerda los medios pisos del ascensor: un exponente uno partido en ene es una raíz enésima —dos medios pisos hacen un piso, como nueve elevado a un medio igual tres—, nunca dividas por el índice, y en una fracción abajo va la raíz y arriba la potencia.",
      visual: {
        type: "list",
        title: "Los Medios Pisos del Ascensor",
        items: ["🛗 Exponente 1/n es raíz: 9^(1/2) = 3.", "🚫 ∛ no es dividir por 3.", "➗ a^(m/n): abajo va la raíz n, arriba la potencia m."],
      },
    },
  ],
};
