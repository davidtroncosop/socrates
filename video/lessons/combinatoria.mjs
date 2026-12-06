// Metáfora: El Clóset de Tenidas — multiplica las opciones de cada elección: 3 poleras y 2 pantalones dan 6 tenidas.
const outfit = (label) => ({ icon: "👖", count: 2, cols: 2, label });

export default {
  id: "combinatoria",
  title: "Contar todas las combinaciones",
  grade: "8° Básico",
  beats: [
    {
      say: "Abre tu clóset de tenidas: tienes tres poleras y dos pantalones. ¿Cuántas tenidas distintas puedes armar para salir?",
      visual: { type: "cards", items: [{ icon: "👕", title: "El Clóset de Tenidas", text: "3 poleras y 2 pantalones: ¿cuántas tenidas?" }] },
    },
    {
      say: "La polera roja combina con los dos pantalones. La azul, también. Y la verde, también.",
      visual: { type: "tokens", size: 64, groups: [outfit("👕 roja"), outfit("👕 azul"), outfit("👕 verde")] },
      eq: "2 + 2 + 2",
    },
    {
      say: "Son tres grupos de dos tenidas: tres por dos, seis tenidas distintas.",
      eq: "3 · 2 = 6",
    },
    {
      say: "Ojo con la trampa más común: no sumes tres más dos igual cinco. Como cada polera se combina con cada pantalón, las opciones siempre se multiplican.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Se multiplica, no se suma", text: "Cada opción se combina con cada opción" }] },
      eq: "",
    },
    {
      say: "Si además agregas dos pares de zapatillas al clóset, cada una de las seis tenidas se duplica: tres por dos por dos, doce tenidas.",
      visual: { type: "lines", lines: ["3 poleras · 2 pantalones · 2 zapatillas", "3 · 2 · 2 = {{12}}"] },
    },
    {
      say: "Con un candado de tres ruedas del cero al nueve funciona igual: diez opciones por rueda dan diez por diez por diez, mil claves posibles.",
      visual: { type: "lines", lines: ["🔒 3 ruedas, 10 números cada una", "10 · 10 · 10 = {{1000}}"] },
    },
    {
      say: "Recuerda el clóset de tenidas: para contar todas las combinaciones, multiplica las opciones de cada elección, nunca las sumes; tres poleras por dos pantalones dan seis tenidas.",
      visual: {
        type: "list",
        title: "El Clóset de Tenidas",
        items: ["✖️ Multiplica las opciones de cada elección.", "👕 3 poleras · 2 pantalones = 6 tenidas.", "🚫 Nunca sumes las opciones."],
      },
    },
  ],
};
