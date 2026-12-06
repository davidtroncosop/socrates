// Metáfora: La Balanza del Kilo — 1 kg son 1.000 g: de kilos a gramos multiplica por 1.000.
export default {
  id: "base-masa",
  title: "Medidas de masa",
  grade: "Base",
  beats: [
    {
      say: "Imagina la balanza del kilo en el almacén: en un platillo pones un paquete de azúcar de un kilogramo, y para equilibrarlo necesitas mil clips de un gramo en el otro. Un kilo son mil gramos.",
      visual: { type: "cards", items: [{ icon: "🧂", title: "1 kg", text: "Un paquete de azúcar" }, { icon: "📎", title: "1 g", text: "Un clip (1.000 equilibran 1 kg)" }] },
      eq: "1 kg = 1.000 g",
    },
    {
      say: "Para pasar dos kilos a gramos, multiplica por mil: dos paquetes de azúcar equivalen a dos mil gramos.",
      visual: { type: "lines", lines: ["2 kg → g", "2 · 1.000 = {{2.000 g}}"] },
    },
    {
      say: "En la balanza del kilo, medio kilo es la mitad de mil, quinientos gramos; y un cuarto de kilo son doscientos cincuenta gramos.",
      visual: { type: "bar", total: "1 kg = 1.000 g", parts: 4, filled: 2, partLabel: "250 g", caption: "Medio kilo = 500 g" },
    },
    {
      say: "Para sumar o restar masas, pon todo en la misma unidad. Si tienes tres kilos de harina y usas cuatrocientos gramos, pasa tres kilos a tres mil gramos y resta: dos mil seiscientos gramos.",
      visual: { type: "lines", lines: ["Paso 1: 3 kg = 3.000 g", "Paso 2: 3.000 − 400 = {{2.600 g}}"] },
      eq: "",
    },
    {
      say: "Ojo con el error típico: nunca restes tres menos cuatrocientos mezclando kilos con gramos. Pasa todo a gramos primero.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Misma unidad", text: "Nunca mezcles kg y g: pasa todo a gramos primero" }] },
    },
    {
      say: "Recuerda la balanza del kilo: un kilogramo son mil gramos; de kilos a gramos multiplica por mil, de gramos a kilos divide por mil, y calcula siempre en la misma unidad.",
      visual: {
        type: "list",
        title: "La Balanza del Kilo",
        items: ["⚖️ 1 kg = 1.000 g (1 paquete de azúcar = 1.000 clips).", "⬇️ De kilos a gramos: multiplica por 1.000.", "⬆️ De gramos a kilos: divide por 1.000.", "🔁 Calcula siempre en la misma unidad."],
      },
    },
  ],
};
