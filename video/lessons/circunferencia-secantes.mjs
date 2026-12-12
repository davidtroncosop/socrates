// Metáfora: El Foco desde Afuera — afuera los arcos se restan y adentro se suman (siempre ÷ 2); en largos: afuera × total.
export default {
  id: "circunferencia-secantes",
  title: "Secantes, tangentes y ángulos en la circunferencia",
  grade: "3° Medio",
  beats: [
    {
      say: "En una circunferencia, una cuerda une dos puntos del borde, una secante la atraviesa entrando y saliendo, y una tangente apenas la roza en un punto. Ya sabes que un ángulo inscrito en el borde mide la mitad de su arco.",
      visual: {
        type: "inscribed",
        central: 120,
        show: ["central", "inscribed"],
        labels: { central: "arco 120°", inscribed: "60°" },
      },
      eq: "Inscrito (en el borde) = arco ÷ 2",
    },
    {
      say: "¿Y si el vértice sale afuera, como dos rayos secantes de un foco iluminando la circunferencia? Atrapan un arco lejano grande y un arco cercano chico. El truco de prueba es directo: afuera se resta, adentro se suma, y siempre se divide por dos.",
      visual: {
        type: "lines",
        lines: [
          "🔦 Foco AFUERA → RESTA:  α = (Arco mayor − Arco menor) ÷ 2",
          "Arcos 110° y 30°:  (110° − 30°) ÷ 2 = 80° ÷ 2 = {{40°}}",
        ],
      },
      eq: "α_exterior = {{(Arco mayor − Arco menor) ÷ 2}}",
    },
    {
      say: "Cuando dos cuerdas se cruzan por dentro de la circunferencia, el ángulo es la mitad de la suma de los dos arcos opuestos. Mientras más adentro está el vértice, más grande el ángulo: en el centro vale el arco entero, en el borde la mitad, y afuera se restan.",
      visual: {
        type: "inscribed",
        central: 80,
        show: ["central", "inscribed"],
        labels: { central: "centro 80°", inscribed: "borde 40°" },
      },
      eq: "➕ Adentro: (arco₁ + arco₂) ÷ 2  ·  ➖ Afuera: (mayor − menor) ÷ 2",
    },
    {
      say: "Para longitudes desde un punto exterior P, usa la regla afuera por total: el tramo exterior PA multiplicado por el tramo total PB es igual a PC por PD. Ojo con la trampa más común: jamás multipliques el tramo de afuera solo por el tramo de adentro; siempre es afuera por el total completo. Y si es tangente, su cuadrado iguala afuera por total.",
      visual: {
        type: "lines",
        lines: [
          "Secantes:  PA · PB = PC · PD   (⚠️ afuera × TOTAL, no × adentro)",
          "Ejemplo:  2 · 12 = 3 · PD  →  PD = {{8}}",
          "Tangente:  PT² = PA · PB  →  si 2 · 18 = 36,  PT = {{6}}",
        ],
      },
      eq: "PA · PB = PC · PD  ·  PT² = PA · PB",
    },
    {
      say: "Recuerda el foco desde afuera: ángulos afuera restan los arcos y dividen en dos, adentro los suman y dividen en dos, y en longitudes multiplica siempre el tramo exterior por el tramo total completo.",
      visual: {
        type: "list",
        title: "El Foco desde Afuera",
        items: [
          "🔦 Ángulo AFUERA = (arco mayor − arco menor) ÷ 2.",
          "➕ Ángulo ADENTRO = (arco₁ + arco₂) ÷ 2.",
          "⚠️ Longitudes: afuera × TOTAL (PA · PB = PC · PD; tangente PT² = PA · PB).",
        ],
      },
      eq: "",
    },
  ],
};
