// Metáfora: El Arco del Balón y Carita Feliz/Triste — a > 0 carita feliz (mínimo); a < 0 carita triste (máximo); vértice en −b/(2a).
export default {
  id: "funcion-cuadratica",
  title: "Función cuadrática",
  grade: "2° Medio",
  beats: [
    {
      say: "Una función cuadrática es toda función con equis al cuadrado: f de equis igual a por equis al cuadrado más be equis más ce. Su gráfico siempre es una curva simétrica llamada parábola, como el arco de un balón al lanzarlo.",
      visual: { type: "parabola", a: -1, h: 3, k: 9, window: [-1, 7, -2, 11] },
      eq: "f(x) = [[a]]x² + bx + {{c}}",
    },
    {
      say: "¿Cómo recordar al instante hacia dónde abre? Mira el signo de a, el número que acompaña a equis al cuadrado. Si a es positivo, dibuja una carita feliz que abre hacia arriba y tiene un punto mínimo.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10], mood: true },
      eq: "f(x) = [[+1]]x² − 6x + 5   →   a > 0 😊",
    },
    {
      say: "En cambio, si a es negativo, la parábola dibuja una carita triste que abre hacia abajo y tiene un punto máximo, como el balón que sube y cae. Ojo con la trampa: si dice menos equis al cuadrado sin número, a vale menos uno, carita triste.",
      visual: { type: "parabola", a: -1, h: 3, k: 9, window: [-1, 7, -2, 11], mood: true },
      eq: "−x² = [[−1]]x²   →   a < 0 ☹️",
    },
    {
      say: "La punta donde la parábola dobla se llama vértice. Se calcula con equis igual a menos be dividido en dos a: en equis al cuadrado menos seis equis más cinco, seis dividido en dos da tres, y al evaluar f de tres sale menos cuatro.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10], vertex: true },
      eq: "x = −(−6) ÷ (2 · 1) = {{3}}   →   V(3, −4)",
    },
    {
      say: "El número solo, ce, es el corte con el eje ye, porque cuando equis vale cero todo lo demás desaparece. Aquí ce es cinco, así que la curva cruza el eje vertical en cero coma cinco.",
      visual: { type: "parabola", a: 1, h: 3, k: -4, window: [-2, 8, -6, 10], vertex: true, yint: true },
      eq: "f(0) = {{5}}",
    },
    {
      say: "Cuidado al evaluar un punto: en equis al cuadrado menos cuatro, f de tres es tres por tres menos cuatro, cinco. Nunca multipliques la base por dos: tres al cuadrado es nueve, jamás seis.",
      visual: { type: "lines", lines: ["f(x) = x² − 4", "f(3) = 3 · 3 − 4 = 9 − 4", "= {{5}}  (ojo: 3² ≠ 6)"] },
      eq: "",
    },
    {
      say: "Recuerda la carita feliz y la carita triste: en a equis al cuadrado más be equis más ce, a positivo sonríe hacia arriba con mínimo y a negativo entristece hacia abajo con máximo; el vértice está en menos be dividido en dos a y ce marca el corte con el eje ye.",
      visual: {
        type: "list",
        title: "El Arco del Balón",
        items: [
          "😊 a > 0 carita feliz (abre arriba, mínimo) · ☹️ a < 0 carita triste (abre abajo, máximo).",
          "📍 Vértice: x = −b ÷ (2a), luego evalúa f(x).",
          "↕️ El número solo c es el corte con el eje y: (0, c).",
          "⚠️ En −x², a = −1 (carita triste); y 3² = 9, nunca 6.",
        ],
      },
    },
  ],
};
