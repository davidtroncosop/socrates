// Metáfora: Dos Triángulos Pegados — todo cuadrilátero son dos triángulos (360°); paralelogramos y trapecios reparten ángulos y bases.
export default {
  id: "cuadrilateros-propiedades",
  title: "Propiedades de los cuadriláteros",
  grade: "7° Básico",
  beats: [
    {
      say: "Un cuadrilátero es cualquier polígono de cuatro lados. Si trazas una diagonal de esquina a esquina, lo partes exactamente en dos triángulos de ciento ochenta grados cada uno; por eso los cuatro ángulos interiores de todo cuadrilátero siempre suman trescientos sesenta grados.",
      visual: {
        type: "poly",
        sides: 4,
        diagonals: true,
        caption: "2 triángulos × 180° = 360°",
      },
      eq: "α + β + γ + δ = {{360°}}",
    },
    {
      say: "Con esa regla puedes encontrar siempre un ángulo que falta. Si tres ángulos miden ciento cinco, setenta y cinco y ciento veinte grados, juntos suman trescientos grados; al restar de trescientos sesenta descubres que el cuarto ángulo mide sesenta grados.",
      visual: {
        type: "lines",
        lines: [
          "105° + 75° + 120° = 300°",
          "Cuarto ángulo = 360° − 300° = {{60°}}",
        ],
      },
      eq: "360° − 300° = {{60°}}",
    },
    {
      say: "En los paralelogramos, como rectángulos, rombos y romboides, los lados opuestos son paralelos e iguales. Eso hace que los ángulos opuestos midan exactamente lo mismo y que dos ángulos vecinos siempre sumen ciento ochenta grados: si uno mide setenta y dos grados, su vecino mide ciento ocho.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Tipo de cuadrilátero", "Propiedad clave"],
        rows: [
          ["Cualquier cuadrilátero", "Sus 4 ángulos suman {{360°}}"],
          ["Paralelogramo", "Opuestos iguales · Vecinos suman {{180°}}"],
          ["Trapecio", "Base media = {{(B + b) ÷ 2}}"],
        ],
      },
      eq: "72° + 108° = {{180°}}",
    },
    {
      say: "Y en un trapecio, la base media es el segmento que une el punto medio de sus dos lados inclinados. Su largo es siempre el promedio exacto entre la base mayor y la base menor: con bases de veinte y doce centímetros, la base media mide veinte más doce dividido en dos, dieciséis centímetros.",
      visual: {
        type: "bar",
        total: "Base media = (20 + 12) ÷ 2 = 16 cm",
        parts: 4,
        filled: 2,
        partLabel: "promedio",
        caption: "Justo al medio entre 12 cm y 20 cm está 16 cm",
      },
      eq: "(20 + 12) ÷ 2 = {{16 cm}}",
    },
    {
      say: "Ojo con la trampa clásica: en un paralelogramo, los ángulos vecinos suman ciento ochenta grados, nunca trescientos sesenta ni son iguales entre sí. Y en un trapecio, para hallar la base media no olvides dividir la suma de las bases por dos.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Trampa 1 · Paralelogramo", text: "Opuestos son iguales; vecinos suman 180°." },
          { icon: "➗", title: "Trampa 2 · Base media", text: "Es el promedio: (B + b) ÷ 2, no solo B + b." },
        ],
      },
      eq: "Vecinos = 180°  ·  Base media = (B + b) ÷ 2",
    },
    {
      say: "Recuerda dos triángulos pegados: todo cuadrilátero suma trescientos sesenta grados, en un paralelogramo los vecinos suman ciento ochenta, y en un trapecio la base media es el promedio de sus dos bases.",
      visual: {
        type: "list",
        title: "Dos Triángulos Pegados",
        items: [
          "🔷 Suma de ángulos interiores de todo cuadrilátero: 360°.",
          "↔️ Paralelogramo: opuestos iguales y consecutivos suman 180°.",
          "📏 Trapecio: base media = (B + b) ÷ 2.",
          "🔁 Si te dan la base media y una base: B = 2 · mediana − b.",
        ],
      },
      eq: "",
    },
  ],
};
