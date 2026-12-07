// Metáfora: Los Medios y Cuartos de Piso del Ascensor Multiplicativo —
// un exponente fraccionario 1/n sube una fracción de piso (raíz n-ésima).
export default {
  id: "raices-enesimas",
  title: "Raíces enésimas y exponentes racionales",
  grade: "2° Medio",
  beats: [
    {
      say: "En el ascensor multiplicativo, subir un piso entero con base nueve multiplica por nueve. ¿Y qué es el exponente un medio? Es subir medio piso: dos saltos iguales que juntos multiplican por nueve. Ese salto es por tres, porque tres por tres es nueve.",
      visual: {
        type: "powerladder",
        base: "3",
        direction: "up",
        steps: [
          { expr: "9¹", val: "9" },
          { expr: "9^(1/2)", val: "3" },
          { expr: "9⁰", val: "1" },
        ],
        arrows: ["× 3", "× 3"],
        focus: 1,
        badgeTitle: "Medio piso",
        badge: "9^(1/2) = √9 = 3",
      },
      eq: "9^(1/2) = √9 = {{3}}",
    },
    {
      say: "Con exponente un cuarto partimos el piso de dieciséis en cuatro saltos multiplicativos iguales. Como dos por dos por dos por dos es dieciséis, cada cuarto de piso multiplica por dos: la raíz cuarta de dieciséis es dos.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "16¹", val: "16" },
          { expr: "16^(3/4)", val: "8" },
          { expr: "16^(2/4)", val: "4" },
          { expr: "16^(1/4)", val: "2" },
          { expr: "16⁰", val: "1" },
        ],
        arrows: ["× 2", "× 2", "× 2", "× 2"],
        focus: 3,
        badgeTitle: "Cuarto de piso",
        badge: "16^(1/4) = ∜16 = 2",
      },
      eq: "16^(1/4) = ∜16 = {{2}}",
    },
    {
      say: "¿Y dieciséis elevado a tres cuartos? El denominador cuatro es la raíz cuarta, que entrega el paso unitario dos; el numerador tres dice cuántos pasos das: dos al cubo, ocho.",
      visual: {
        type: "machine",
        input: "16",
        ops: [
          { tag: "raíz 4ª", name: "∜", out: "2" },
          { tag: "3 pasos", name: "( )³", out: "8" },
        ],
        label: "Abajo va la raíz (4) · Arriba va la potencia (3)",
      },
      eq: "16^(3/4) = (∜16)³ = {{8}}",
    },
    {
      say: "Piensa en un cubo de mil cubitos: diez de largo, diez de ancho y diez de alto. La raíz cúbica de mil pregunta cuánto mide su arista: diez, porque diez por diez por diez es mil.",
      visual: {
        type: "blocks3d",
        mode: "base10",
        powers: [1, 3],
        focus: 1,
      },
      eq: "∛1.000 = {{10}}",
    },
    {
      say: "Ojo con el error más frecuente: sacar raíz cúbica jamás es dividir por tres. La raíz busca el factor que multiplicado tres veces por sí mismo arma el número.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "No es dividir por 3", text: "∛1.000 = 10 (porque 10·10·10 = 1.000), no 1.000 ÷ 3" }],
      },
      eq: "",
    },
    {
      say: "Recuerda los pisos fraccionarios del ascensor: el exponente uno partido en ene es la raíz enésima, jamás divide por ene, y en a elevado a eme sobre ene primero sacas la raíz de abajo y luego elevas al de arriba.",
      visual: {
        type: "list",
        title: "Raíces y Exponentes Racionales",
        items: [
          "🪜 a^(1/n) es un salto de 1/n de piso: equivale a ⁿ√a.",
          "🌱 La raíz n-ésima busca el factor que multiplicado n veces da a.",
          "⚙️ a^(m/n) = (ⁿ√a)ᵐ: primero raíz n, luego potencia m.",
          "🚫 Una raíz nunca se calcula dividiendo por el índice.",
        ],
      },
    },
  ],
};
