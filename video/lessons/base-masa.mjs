// Metáfora: el paquete de azúcar pesa un kilo y un clip, un gramo; un kilo se
// reparte en partes iguales de gramos.
export default {
  id: "base-masa",
  title: "Medidas de masa",
  grade: "Base",
  beats: [
    {
      say: "La masa mide cuánta materia tiene un objeto, y la expresamos en kilogramos y gramos. Un paquete de azúcar tiene una masa de un kilogramo y un clip pesa cerca de un gramo. Un kilo son mil gramos: mil clips en la balanza equilibran un paquete de azúcar.",
      visual: { type: "cards", items: [{ icon: "🍚", title: "1 kg", text: "un paquete de azúcar" }, { icon: "📎", title: "1 g", text: "un clip" }] },
      eq: "1 kg = 1.000 g",
    },
    {
      say: "Cuatro kilos a gramos: de una unidad grande a una chica, multiplica por mil. Cuatro mil gramos.",
      visual: { type: "bar", total: "4 kg", parts: 4, filled: 4, partLabel: "1.000 g", caption: "4 paquetes de 1.000 g" },
      eq: "4 kg = 4 · 1.000 = {{4.000 g}}",
    },
    {
      say: "Un cuarto de kilo es partir el kilo en cuatro partes iguales: mil entre cuatro, doscientos cincuenta gramos.",
      visual: { type: "bar", total: "1 kg = 1.000 g", parts: 4, filled: 1, partLabel: "250 g", caption: "1/4 kg" },
      eq: "1/4 kg = {{250 g}}",
    },
    {
      say: "Para restar, pasa todo a la misma unidad. Tienes dos kilos de arroz y usas trescientos cincuenta gramos: dos mil menos trescientos cincuenta, quedan mil seiscientos cincuenta gramos.",
      visual: { type: "bar", total: "2 kg = 2.000 g", parts: 20, filled: 16.5, partLabel: "100 g", caption: "Usas 350 g: quedan 1.650 g" },
      eq: "2.000 − 350 = {{1.650 g}}",
    },
    {
      say: "Ojo: no restes dos menos trescientos cincuenta. Primero pasa los kilos a gramos.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Misma unidad primero", text: "2 kg − 350 g = 2.000 g − 350 g" }] },
    },
    {
      say: "Recuerda: un kilo son mil gramos. De kilos a gramos, multiplica por mil; de gramos a kilos, divide. Y antes de sumar o restar, usa la misma unidad.",
      visual: {
        type: "list",
        title: "La Balanza del Kilo",
        items: ["🍚 1 kg = 1.000 g.", "✖️ kg → g: · 1.000.", "➗ g → kg: ÷ 1.000.", "⚖️ Suma y resta en la misma unidad."],
      },
    },
  ],
};
