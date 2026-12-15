// Metáfora: La Ola que Repite Alturas — despeja sen, cos o tan y lee en la rueda los ángulos notables y su simétrico.
export default {
  id: "ecuaciones-trigonometricas",
  title: "Ecuaciones trigonométricas",
  grade: "4° Medio",
  beats: [
    {
      say: "En una ecuación trigonométrica el ángulo x está escondido dentro de seno, coseno o tangente. El truco tiene dos pasos: primero despejas la razón trigonométrica igual que en cualquier ecuación común, y después buscas qué ángulo notable produce ese valor.",
      visual: {
        type: "machine",
        input: "6 · sen x − 3 = 0",
        ops: [
          { tag: "despeja la razón", name: "6 · sen x = 3", out: "sen x = 3/6 = 0,5" },
          { tag: "ángulo notable", name: "sen α = 0,5", out: "α = 30°" },
        ],
        label: "Primero despeja la razón, después busca el ángulo",
      },
      eq: "sen x = 0,5  ⇒  x = {{30°}}",
    },
    {
      say: "Ten a mano los tres ángulos agudos más frecuentes: seno de treinta grados vale cero coma cinco, coseno de sesenta grados vale cero coma cinco y tangente de cuarenta y cinco grados vale uno. Por ejemplo, en ocho por coseno de x igual cuatro, despejas coseno de x igual cero coma cinco y obtienes sesenta grados.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Razón despejada", "Ángulo en [0°, 90°]", "Ejemplo"],
        rows: [
          ["sen x = 0,5", "{{30°}}", "6 · sen x = 3"],
          ["cos x = 0,5", "{{60°}}", "8 · cos x = 4"],
          ["tan x = 1", "{{45°}}", "3 · tan x = 3"],
        ],
      },
      eq: "sen 30° = 0,5  ·  cos 60° = 0,5  ·  tan 45° = 1",
    },
    {
      say: "Como la rueda da una vuelta completa de cero a trescientos sesenta grados, casi siempre hay un segundo ángulo con el mismo valor. El seno se repite a la misma altura a la izquierda en ciento ochenta menos alfa; el coseno se repite abajo a la derecha en trescientos sesenta menos alfa.",
      visual: {
        type: "cards",
        items: [
          { icon: "🌊", title: "Seno en [90°, 180°]", text: "Usa 180° − α: si α = 30°, el segundo es 150°." },
          { icon: "🧭", title: "Coseno en [270°, 360°]", text: "Usa 360° − α: si α = 60°, el segundo es 300°." },
          { icon: "📐", title: "Tangente en [180°, 270°]", text: "Usa 180° + α: si α = 45°, el segundo es 225°." },
        ],
      },
      eq: "sen(180° − α) = sen α  ·  cos(360° − α) = cos α",
    },
    {
      say: "Ojo con no mezclar seno y coseno: seno vale cero coma cinco en treinta grados, mientras que coseno vale cero coma cinco en sesenta grados. Además, lee siempre en qué intervalo te piden la respuesta para entregar el ángulo del cuadrante correcto.",
      visual: {
        type: "bar",
        bars: [
          { label: "sen x = 0,5 (I cuad.)", value: 30, max: 360, text: "30°" },
          { label: "sen x = 0,5 (II cuad.)", value: 150, max: 360, text: "150°" },
          { label: "cos x = 0,5 (IV cuad.)", value: 300, max: 360, text: "300°" },
        ],
      },
      eq: "Revisa siempre el intervalo pedido",
    },
    {
      say: "Recuerda la ola que repite alturas: despeja primero sen x, cos x o tan x, identifica el ángulo notable en el primer cuadrante y usa la simetría de la rueda si te piden una segunda solución en otro cuadrante.",
      visual: {
        type: "list",
        title: "La Ola que Repite Alturas",
        items: [
          "⚖️ Despeja sen x, cos x o tan x como una ecuación lineal.",
          "📐 Identifica el ángulo base α (30°, 45° o 60°).",
          "🔁 Para el 2° valor: sen → 180° − α, cos → 360° − α, tan → 180° + α.",
          "✅ Comprueba que el ángulo caiga dentro del intervalo pedido.",
        ],
      },
      eq: "",
    },
  ],
};
