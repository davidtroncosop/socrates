// Metáfora: La Grilla 2×2 que Gira — multiplica en grilla de 4 piezas; la pieza i·i vale −1.
// grilla 3D 2×2 organiza cada parte antes de voltear el signo de la esquina i².
export default {
  id: "complejos-mult",
  title: "Multiplicar números complejos",
  grade: "3° Medio",
  beats: [
    {
      say: "Multiplicar números complejos consiste en aplicar la distributiva entre cada parte real e imaginaria y reemplazar i al cuadrado por menos uno. En el plano complejo, multiplicar por i es dar un giro de noventa grados: si giras dos veces, llegas a ciento ochenta grados y aterrizas en menos uno.",
      visual: {
        type: "plane",
        min: -2,
        max: 2,
        circle: [0, 0, 1],
        points: [
          [1, 0, "1", "#145ce6"],
          [0, 1, "i (90°)", "#d97706"],
          [-1, 0, "i² = −1 (180°)", "#dc2626"],
        ],
      },
      eq: "i² = {{−1}}",
    },
    {
      say: "Para multiplicar tres más dos i por cuatro más i, armamos una grilla de dos por dos, de cuatro piezas: multiplicamos cada parte de un paréntesis con cada parte del otro.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["4", "+ i"],
        rows: ["3", "+ 2i"],
        cells: ["12", "+3i", "+8i", "+2i²"],
        colRatios: [0.6, 0.4],
        rowRatios: [0.6, 0.4],
      },
      eq: "(3 + 2i)(4 + i)",
    },
    {
      say: "Ahora ocurre la magia en la esquina inferior derecha: dos i al cuadrado se transforma en menos dos. Juntamos reales con reales, doce menos dos es diez, e imaginarios con imaginarios, once i.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["4", "+ i"],
        rows: ["3", "+ 2i"],
        cells: ["12", "+3i", "+8i", "2(−1) = −2"],
        highlightCell: 3,
        colRatios: [0.6, 0.4],
        rowRatios: [0.6, 0.4],
        total: "(12 − 2) + (3 + 8)i = 10 + 11i",
      },
      eq: "12 + 11i − 2 = {{10 + 11i}}",
    },
    {
      say: "Ojo: nunca dejes i al cuadrado sin reemplazar. Como cada i al cuadrado voltea el signo, dos i al cuadrado es menos dos, jamás más dos.",
      visual: {
        type: "cards",
        items: [{ icon: "⚠️", title: "Voltea la esquina i²", text: "2i² = 2 · (−1) = −2, y siempre se suma con la parte real" }],
      },
      eq: "",
    },
    {
      say: "El conjugado cambia el signo de la parte imaginaria: el conjugado de dos más tres i es dos menos tres i. Al multiplicarlos, las esquinas con i se cancelan y queda cuatro más nueve, trece: un número real puro.",
      visual: {
        type: "blocks3d",
        mode: "regions",
        cols: ["2", "− 3i"],
        rows: ["2", "+ 3i"],
        cells: ["4", "−6i", "+6i", "−9i² = +9"],
        highlightCell: 3,
        colRatios: [0.55, 0.45],
        rowRatios: [0.55, 0.45],
        total: "4 + 9 = 13 (real puro)",
      },
      eq: "(2 + 3i)(2 − 3i) = {{13}}",
    },
    {
      say: "Recuerda la grilla de dos por dos que gira: multiplica en cuatro piezas, la pieza i por i es un giro de ciento ochenta grados y vale menos uno, y un complejo por su conjugado siempre entrega un número real.",
      visual: {
        type: "list",
        title: "La Grilla 2×2 que Gira",
        items: [
          "🧭 Multiplicar por i gira 90°, así que i² = −1.",
          "🔁 Multiplica cada parte con cada parte y reemplaza i² por −1.",
          "🪞 Conjugado: cambia el signo de i y elimina la parte imaginaria.",
        ],
      },
      eq: "",
    },
  ],
};
