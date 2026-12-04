// Metáfora: El Foco desde Afuera — el ángulo exterior es la mitad de la diferencia entre los dos arcos.
export default {
  id: "circunferencia-secantes",
  title: "Secantes, tangentes y ángulos en la circunferencia",
  grade: "3° Medio",
  beats: [
    {
      say: "Ya sabes que un ángulo inscrito mide la mitad del arco que abarca. ¿Qué pasa cuando dos rayos secantes salen como un foco desde un punto afuera de la circunferencia?",
      visual: {
        type: "inscribed",
        central: 120,
        show: ["central", "inscribed"],
        labels: { central: "arco 120°", inscribed: "60°" },
      },
      eq: "Inscrito = arco ÷ 2",
    },
    {
      say: "Desde afuera, los dos rayos atrapan un arco lejano grande y un arco cercano chico. El ángulo del foco es la mitad de la diferencia entre ambos arcos: arco mayor menos arco menor, dividido en dos.",
      visual: {
        type: "lines",
        lines: [
          "Secantes desde afuera (arcos 110° y 30°):",
          "Ángulo = (110° − 30°) ÷ 2 = 80° ÷ 2 = {{40°}}",
        ],
      },
      eq: "α_exterior = {{(Arco mayor − Arco menor) ÷ 2}}",
    },
    {
      say: "En cambio, cuando dos cuerdas se cruzan por dentro de la circunferencia, el ángulo se suma: es la mitad de la suma de los dos arcos opuestos. Afuera se resta, adentro se suma.",
      visual: {
        type: "cards",
        items: [
          { icon: "➕", title: "Cruce ADENTRO", text: "α = (arco₁ + arco₂) ÷ 2" },
          { icon: "🔦", title: "Foco AFUERA", text: "α = (arco mayor − arco menor) ÷ 2" },
        ],
      },
      eq: "",
    },
    {
      say: "Para las longitudes desde un punto exterior P, el producto del tramo de afuera por el tramo total es igual en ambas secantes: PA por PB igual a PC por PD. Si una es tangente, su cuadrado iguala exterior por total.",
      visual: {
        type: "lines",
        lines: [
          "Secantes:  PA · PB = PC · PD   (siempre afuera × total)",
          "Ejemplo:  2 · 12 = 3 · PD  →  PD = {{8}}",
          "Tangente:  PT² = PA · PB  →  si 2 · 18 = 36,  PT = {{6}}",
        ],
      },
      eq: "PA · PB = PC · PD  ·  PT² = PA · PB",
    },
    {
      say: "Recuerda el foco desde afuera: ángulos afuera restan arcos y dividen en dos, adentro los suman, y en longitudes multiplica siempre el tramo exterior por el tramo total.",
      visual: {
        type: "list",
        title: "El Foco desde Afuera",
        items: [
          "🔦 Ángulo exterior: (arco mayor − arco menor) ÷ 2.",
          "➕ Ángulo interior (cuerdas): (arco₁ + arco₂) ÷ 2.",
          "📏 Potencia exterior: PA · PB = PC · PD  (y tangente PT² = PA · PB).",
        ],
      },
      eq: "",
    },
  ],
};
