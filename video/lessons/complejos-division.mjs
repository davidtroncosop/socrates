// Metáfora (3D): el plano complejo. El conjugado es el reflejo en el eje real;
// multiplicar por él deja un número real. 20 ÷ (2 − i) = 8 + 4i.
const board = (items) => ({ type: "board3d", x: [-1, 9], y: [-3, 5], ticks: { x: [2, 4, 6, 8], y: [-2, 2, 4] }, items });
const z = { id: "z", kind: "vec", from: [0, 0], to: [2, -1], color: "blue", width: 0.06, label: "2 − i", dx: 0.7, dy: -0.2 };
const zc = { id: "zc", kind: "vec", from: [0, 0], to: [2, 1], color: "purple", width: 0.06, label: "2 + i", dx: 0.7, dy: 0.2 };

export default {
  id: "complejos-division",
  title: "Dividir números complejos",
  grade: "3° Medio",
  beats: [
    { say: "Los números complejos viven en un plano: la parte real va hacia el lado y la imaginaria hacia arriba. Dos menos i es este punto.", visual: board([z]), eq: "" },
    { say: "Su conjugado cambia el signo de la parte imaginaria: es su reflejo en el eje real. Dos más i.", visual: board([z, zc, { id: "m", kind: "seg", from: [2, -1], to: [2, 1], color: "gray", dashed: true }]) },
    { say: "El conjugado es un limpiador: al multiplicar un complejo por su conjugado, la parte imaginaria desaparece: queda un número real, a al cuadrado más b al cuadrado.", eq: "(2 − i)(2 + i) = 4 + 1 = {{5}}" },
    { say: "Por eso, para dividir por dos menos i, multiplicamos arriba y abajo por dos más i.", visual: { type: "lines", lines: ["20 ÷ (2 − i)", "= 20[[(2 + i)]] ÷ [(2 − i)[[(2 + i)]]]"] }, eq: "" },
    { say: "Abajo queda cinco, un número real. Veinte dividido en cinco es cuatro: queda cuatro por dos más i. Ocho más cuatro i.", visual: { type: "lines", lines: ["20 ÷ (2 − i)", "= 20[[(2 + i)]] ÷ [(2 − i)[[(2 + i)]]]", "= 20(2 + i) ÷ 5", "= 4(2 + i) = {{8 + 4i}}"] } },
    { say: "Comprueba multiplicando: ocho más cuatro i, por dos menos i, da veinte.", visual: board([z, { id: "r", kind: "vec", from: [0, 0], to: [8, 4], color: "green", width: 0.06, label: "8 + 4i" }]), eq: "(8 + 4i)(2 − i) = 16 + 4 = 20 {{✓}}" },
    {
      say: "Recuerda: multiplica arriba y abajo por el conjugado del denominador; abajo queda un número real, y se divide parte por parte.",
      visual: { type: "list", title: "Dividir complejos", items: ["🪞 Conjugado: cambia el signo de la parte imaginaria", "✖️ Arriba y abajo por el conjugado", "➗ Abajo: a² + b² · divide cada parte"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Multiplica arriba y abajo por el conjugado: la i desaparece del denominador.",
      visual: { type: "cards", items: [{ icon: "🧽", title: "El Conjugado Limpiador", text: "Multiplica arriba y abajo por el conjugado: la i desaparece del denominador." }] },
      eq: "",
    },
  ],
};
