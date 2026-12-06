// Metáfora: La Brújula que Gira y Estira — multiplica cada parte por cada parte y reemplaza siempre i² por −1.
export default {
  id: "complejos-mult",
  title: "Multiplicar números complejos",
  grade: "3° Medio",
  beats: [
    {
      say: "Multiplicar complejos es como mover una brújula que gira y estira al mismo tiempo. En cuentas, para multiplicar dos más i por tres más i, multiplica cada parte por cada parte, igual que en álgebra.",
      visual: { type: "lines", lines: ["(2 + i)(3 + i)", "= 2 · 3 + 2 · i + i · 3 + i · i"] },
    },
    {
      say: "Al repartir los cuatro productos queda seis más dos i más tres i más i al cuadrado.",
      visual: { type: "lines", lines: ["= 6 + 2i + 3i + [[i²]]"] },
    },
    {
      say: "Aquí gira la brújula: reemplaza i al cuadrado por menos uno. Seis menos uno es cinco, y dos i más tres i es cinco i. Resultado: cinco más cinco i.",
      visual: { type: "lines", lines: ["= 6 + 5i + (−1)", "= {{5 + 5i}}"] },
    },
    {
      say: "Cuidado con el error típico: si olvidas reemplazar i al cuadrado por menos uno, te queda seis o siete y el giro queda al revés.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "i² = −1", text: "Siempre cámbialo por −1" }] },
    },
    {
      say: "El conjugado de uno más dos i es uno menos dos i: cambia solo el signo imaginario. Al multiplicar un complejo por su conjugado, los giros se cancelan y queda un número real limpio: cinco.",
      visual: { type: "lines", lines: ["(1 + 2i)(1 − 2i)", "= 1 − 4i²", "= 1 + 4 = {{5}}"] },
    },
    {
      say: "Recuerda la brújula que gira y estira: multiplica cada parte por cada parte, reemplaza siempre i al cuadrado por menos uno y junta reales con reales e imaginarios con imaginarios.",
      visual: {
        type: "list",
        title: "La Brújula que Gira y Estira",
        items: ["🧭 Cada parte con cada parte.", "🔄 Reemplaza siempre i² por −1.", "🪞 Conjugado: cambia el signo de i y da real."],
      },
    },
  ],
};
