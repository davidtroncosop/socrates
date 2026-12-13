// Metáfora: La Mariposa de Témpera — pinta un lado y dobla la hoja: el otro lado aparece a igual distancia del doblez.
export default {
  id: "base-simetria",
  title: "Simetría y reflejos",
  grade: "6° Básico",
  beats: [
    {
      say: "La simetría es una propiedad de las figuras que se pueden doblar por una línea llamada eje de simetría para que ambas mitades calcen exactamente igual. Imagina pintar media mariposa con témpera y doblar la hoja por la mitad: al abrirla, la otra mitad aparece idéntica, mirando al revés y a la misma distancia del doblez.",
      visual: {
        type: "plane",
        min: -4,
        max: 4,
        mirror: "y",
        polygons: [
          [[0, 0], [-3, 1], [-2, 3], [0, 2]],
          [[0, 0], [3, 1], [2, 3], [0, 2]],
        ],
      },
      eq: "Misma distancia a cada lado del espejo",
    },
    {
      say: "En la recta numérica funciona igual: si el espejo está en el cuatro y tu punto está en el dos, a dos pasos a la izquierda, su reflejo queda dos pasos a la derecha, en el seis.",
      visual: {
        type: "numberline",
        min: 0,
        max: 8,
        arrows: [
          { from: 2, to: 4, label: "2 pasos", color: "#145ce6", row: 0 },
          { from: 4, to: 6, label: "2 pasos → 6", color: "#047857", row: 0 },
        ],
      },
      eq: "Espejo en 4: reflejo de 2 es {{6}}",
    },
    {
      say: "Una figura puede tener uno, varios o ningún eje de simetría. Una flecha tiene un eje, un rectángulo tiene dos, un cuadrado tiene cuatro, y cualquier polígono regular de ene lados tiene exactamente ene ejes.",
      visual: {
        type: "cards",
        items: [
          { icon: "🪞", title: "Cantidad de ejes", text: "Flecha: 1  ·  Rectángulo: 2  ·  Polígono regular de n lados: n" },
        ],
      },
      eq: "",
    },
    {
      say: "Y si pintas una mitad simétrica de nueve cuadraditos, al doblar la hoja la figura completa siempre mide exactamente el doble: nueve por dos, dieciocho cuadraditos.",
      visual: {
        type: "lines",
        lines: [
          "Mitad pintada = 9 cuadraditos",
          "Figura completa = 9 · 2 = {{18 cuadraditos}}",
        ],
      },
      eq: "Figura completa = mitad × 2",
    },
    {
      say: "Recuerda la mariposa de témpera: cada punto reflejado queda a la misma distancia del eje de simetría, un polígono regular tiene tantos ejes como lados, y la figura completa duplica su mitad.",
      visual: {
        type: "list",
        title: "La Mariposa de Témpera",
        items: [
          "🪞 El reflejo queda a la misma distancia del espejo pero al otro lado.",
          "📐 Polígono regular de n lados tiene n ejes de simetría.",
          "✖️ Figura simétrica completa = 2 × su mitad pintada.",
        ],
      },
      eq: "",
    },
  ],
};
