// Metáfora: Los Dos Caminos del Espejo — |A| = c (con c > 0) siempre se bifurca en A = c y A = −c.
export default {
  id: "ecuaciones-valor-absoluto",
  title: "Ecuaciones con valor absoluto",
  grade: "3° Medio",
  beats: [
    {
      say: "El valor absoluto mide la distancia de un número al cero. Por eso, cuando resuelves valor absoluto de x menos cuatro igual a seis, estás preguntando qué números están a distancia seis del cuatro: hay uno a la derecha y otro simétrico a la izquierda.",
      visual: {
        type: "machine",
        input: "|x − 4| = 6",
        ops: [
          { tag: "camino positivo", name: "x − 4 = +6", out: "x = 10" },
          { tag: "camino negativo", name: "x − 4 = −6", out: "x = −2" },
        ],
        label: "Las barras siempre se abren en dos ecuaciones",
      },
      eq: "x = {{10}}   o   x = {{−2}}",
    },
    {
      say: "Para quitar las barras nunca adivines un solo valor: abre siempre dos ecuaciones espejo. En el camino positivo pones lo de adentro igual a más seis y te da diez; en el camino negativo pones lo de adentro igual a menos seis y te da menos dos.",
      visual: {
        type: "lines",
        lines: [
          "Caso 1 (+):  x − 4 = 6   ⇒  x = 6 + 4 = {{10}}",
          "Caso 2 (−):  x − 4 = −6  ⇒  x = −6 + 4 = {{−2}}",
          "Comprobación: |10 − 4| = 6  y  |−2 − 4| = |−6| = 6 ✓",
        ],
      },
      eq: "Soluciones: −2 y 10",
    },
    {
      say: "Si adentro hay un número multiplicando a x, el método es exactamente el mismo. En valor absoluto de dos x menos seis igual ocho, abres dos x menos seis igual ocho, que da x igual siete, y dos x menos seis igual menos ocho, que da x igual menos uno.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Camino", "Ecuación sin barras", "Solución"],
        rows: [
          ["Positivo (+8)", "2x − 6 = 8  ⇒  2x = 14", "{{x = 7}}"],
          ["Negativo (−8)", "2x − 6 = −8  ⇒  2x = −2", "{{x = −1}}"],
        ],
      },
      eq: "|2x − 6| = 8  ⇒  x = {{7}}  o  x = {{−1}}",
    },
    {
      say: "Atención a dos detalles clave: si el valor absoluto queda igualado a un número negativo, como igual a menos cinco, no tiene solución porque una distancia nunca es negativa. Y cuando el ejercicio te pide la solución mayor o la menor, resuelve ambos caminos antes de responder.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "|A| = negativo", text: "Sin solución real: una distancia nunca es menor que 0." },
          { icon: "↔️", title: "Dos soluciones", text: "Calcula ambos casos para distinguir la mayor de la menor." },
        ],
      },
      eq: "|A| = c (c > 0)  ⇔  A = c  o  A = −c",
    },
    {
      say: "Recuerda los dos caminos del espejo: revisa que el lado derecho sea positivo o cero, quita las barras abriendo la ecuación positiva y la negativa, resuelve ambas y comprueba las dos soluciones.",
      visual: {
        type: "list",
        title: "Los Dos Caminos del Espejo",
        items: [
          "🔎 Revisa el signo de c: si c < 0, no existe solución.",
          "➕ Caso 1: copia lo de adentro igual a +c y despeja x.",
          "➖ Caso 2: copia lo de adentro igual a −c y despeja x.",
          "✅ Reemplaza ambos valores dentro de | | para comprobar.",
        ],
      },
      eq: "",
    },
  ],
};
