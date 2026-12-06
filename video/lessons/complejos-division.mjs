// Metáfora: El Filtro del Conjugado — multiplica arriba y abajo por el conjugado para limpiar la i del denominador.
export default {
  id: "complejos-division",
  title: "Dividir números complejos",
  grade: "3° Medio",
  beats: [
    {
      say: "Dividir un número complejo por un número real es directo: repartes la división entre la parte real y la parte imaginaria. Pero ¿qué hacemos cuando la letra i aparece en el denominador?",
      visual: {
        type: "lines",
        lines: [
          "Si el divisor es real:  (12 + 8i) ÷ 4 = {{3 + 2i}}",
          "Problema:  20 ÷ (3 + i)  →  hay una [[i]] abajo",
        ],
      },
      eq: "Objetivo: quitar la i del denominador",
    },
    {
      say: "Aquí entra el filtro del conjugado: multiplicamos arriba y abajo por el mismo denominador pero con el signo imaginario cambiado. Abajo, suma por diferencia filtra los términos con i y deja un número real limpio.",
      visual: {
        type: "area",
        show: 4,
        labels: { a: "3", b: "+i", c: "−i", a2: "9", ab: "+3i", ac: "−3i", b2: "−i² = +1" },
      },
      eq: "(3 + i)(3 − i) = 3² + 1² = {{10}}",
    },
    {
      say: "Fíjate qué rápido queda veinte dividido en tres más i: multiplicamos arriba y abajo por tres menos i. Abajo da nueve más uno, diez. Veinte dividido en diez es dos, por tres menos i: seis menos dos i.",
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
      say: "Y un atajo genial cuando el divisor es solo i: multiplica arriba y abajo por menos i. Como i por menos i vale uno, dividir por i es simplemente multiplicar por menos i.",
      visual: {
        type: "lines",
        lines: [
          "i · (−i) = −i² = −(−1) = {{1}}",
          "(4 + 5i) ÷ i = (4 + 5i)(−i) = {{5 − 4i}}",
        ],
      },
      eq: "÷ i   equivale a   {{× (−i)}}",
    },
    {
      say: "Recuerda el filtro del conjugado: multiplica numerador y denominador por el conjugado del divisor para limpiar la i del denominador, usa ce al cuadrado más de al cuadrado abajo, y separa parte real e imaginaria.",
      visual: {
        type: "list",
        title: "El Filtro del Conjugado",
        items: [
          "🔄 Conjugado de (c + di) es (c − di).",
          "➕ Abajo siempre queda un real limpio: (c + di)(c − di) = c² + d².",
          "💡 Recuerda que i² = −1 y que dividir por i equivale a multiplicar por −i.",
        ],
      },
      eq: "",
    },
  ],
};
