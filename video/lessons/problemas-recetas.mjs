// Metáfora: La Receta para Más Invitados — halla por cuánto crecen los invitados y multiplica cada ingrediente igual.
export default {
  id: "problemas-recetas",
  title: "Problemas: recetas",
  grade: "7° Básico",
  beats: [
    {
      say: "Imagina adaptar tu receta favorita de panqueques para más invitados: la receta para cuatro personas lleva dos huevos y trescientos gramos de harina, pero hoy llegan ocho invitados.",
      visual: { type: "cards", items: [{ icon: "🥞", title: "La Receta para Más Invitados", text: "Para 4 personas: 2 huevos · 300 g de harina" }] },
    },
    {
      say: "Primero busca por cuánto crecieron los invitados: de cuatro a ocho es exactamente el doble, o sea por dos.",
      visual: { type: "lines", lines: ["Paso 1: 4 → 8 es · {{2}}"] },
    },
    {
      say: "Ahora multiplica cada ingrediente por ese mismo factor: dos huevos por dos son cuatro huevos, y trescientos gramos de harina por dos son seiscientos gramos.",
      visual: { type: "lines", lines: ["Paso 2:", "huevos: 2 · 2 = {{4}}", "harina: 300 · 2 = {{600 g}}"] },
    },
    {
      say: "Y si vienen menos invitados, divides todo igual: para dos personas es la mitad, así que usas un huevo y ciento cincuenta gramos de harina.",
      visual: { type: "lines", lines: ["4 → 2 es ÷ 2", "1 huevo · 150 g"] },
    },
    {
      say: "Ojo con el error que arruina la mezcla: nunca sumes la diferencia de invitados. De cuatro a ocho no agregas cuatro huevos; duplicas todos los ingredientes por igual.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, nunca se suma", text: "Todos los ingredientes crecen en la misma proporción" }] },
    },
    {
      say: "Recuerda la receta para más invitados: halla primero por cuánto cambian los invitados y multiplica o divide cada ingrediente por ese mismo número; si no es directo, calcula primero para una persona.",
      visual: {
        type: "list",
        title: "La Receta para Más Invitados",
        items: ["🥞 Halla por cuánto crecen o bajan los invitados.", "✖️ Multiplica o divide cada ingrediente por lo mismo (nunca sumes).", "1️⃣ Si cuesta, calcula primero para 1 persona."],
      },
    },
  ],
};
