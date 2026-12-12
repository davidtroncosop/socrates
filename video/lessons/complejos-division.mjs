// Metáfora: Dividir por i es Girar al Revés — dividir por i gira −90°; el conjugado deja real el denominador.
export default {
  id: "complejos-division",
  title: "Dividir números complejos",
  grade: "3° Medio",
  beats: [
    {
      say: "Dividir un número complejo por un número real es directo: repartes la división entre la parte real y la parte imaginaria. El desafío empieza cuando la letra i aparece en el denominador, porque no podemos dejarla ahí abajo.",
      visual: {
        type: "lines",
        lines: [
          "Si el divisor es real:  (12 + 8i) ÷ 4 = {{3 + 2i}}",
          "Desafío:  20 ÷ (3 + i)  →  hay una [[i]] en el denominador",
        ],
      },
      eq: "Objetivo: dejar un número real abajo",
    },
    {
      say: "El conjugado de un complejo es el mismo número pero con el signo imaginario cambiado: el conjugado de tres más i es tres menos i. Al multiplicar arriba y abajo por el conjugado, abajo los términos con i se cancelan y queda tres al cuadrado más uno al cuadrado, diez. Cuidado con la trampa del signo: abajo siempre se SUMA, porque menos i al cuadrado es más uno.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "3", b: "+i", c: "−i", a2: "9", ab: "+3i", ac: "−3i", b2: "−i² = +1" },
      },
      eq: "(3 + i)(3 − i) = 3² + 1² = {{10}}   (⚠️ siempre suma)",
    },
    {
      say: "Mira qué limpio queda veinte dividido en tres más i: multiplicas arriba y abajo por tres menos i, abajo sale diez, simplificas veinte dividido en diez igual dos, y al distribuir queda seis menos dos i.",
      visual: {
        type: "lines",
        lines: [
          "20 ÷ (3 + i) = 20(3 − i) ÷ [(3 + i)(3 − i)]",
          "= 20(3 − i) ÷ [[10]] = 2(3 − i)",
          "= {{6 − 2i}}   (real: 6, imaginaria: −2)",
        ],
      },
      eq: "20 ÷ (3 + i) = {{6 − 2i}}",
    },
    {
      say: "Y si el divisor es solo i, recuerda el truco del giro: multiplicar por i gira noventa grados a la izquierda, así que dividir por i es girar al revés, noventa grados a la derecha, lo mismo que multiplicar por menos i. Así cuatro más cinco i dividido en i da cinco menos cuatro i.",
      visual: {
        type: "plane",
        min: -6,
        max: 6,
        points: [
          [4, 5, "4 + 5i", "#145ce6"],
          [5, -4, "÷ i → 5 − 4i", "#047857"],
        ],
      },
      eq: "÷ i  ≡  girar −90°  ≡  {{× (−i)}}",
    },
    {
      say: "Recuerda: dividir por i es girar al revés, noventa grados a la derecha, o sea multiplicar por menos i. Con un divisor complejo, multiplica arriba y abajo por su conjugado para dejar real el denominador sumando c al cuadrado más d al cuadrado.",
      visual: {
        type: "list",
        title: "Dividir por i es Girar al Revés",
        items: [
          "🔄 Conjugado de (c + di) es (c − di).",
          "⚠️ Abajo siempre se SUMA: (c + di)(c − di) = c² + d² (porque −i² = +1).",
          "🧭 Dividir por i es girar al revés (−90°) = multiplicar por −i.",
        ],
      },
      eq: "",
    },
  ],
};
