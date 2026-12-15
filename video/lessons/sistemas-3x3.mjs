// Metáfora: La Escalera de Tres Pistas — elimina una letra para pasar a 2×2, o sube reemplazando desde la más simple.
export default {
  id: "sistemas-3x3",
  title: "Sistemas de ecuaciones 3×3",
  grade: "1° Medio",
  beats: [
    {
      say: "Un sistema tres por tres tiene tres ecuaciones y tres incógnitas: x, y, z. Aunque parezca largo, el secreto es verlo como una escalera: siempre empieza por la pista más corta y ve subiendo escalón por escalón al reemplazar.",
      visual: {
        type: "machine",
        input: "z = 2  ;  y + z = 7  ;  x + y + z = 11",
        ops: [
          { tag: "escalón 1", name: "y + 2 = 7", out: "y = 5" },
          { tag: "escalón 2", name: "x + 5 + 2 = 11", out: "x = 4" },
        ],
        label: "Al reemplazar hacia arriba, cada ecuación queda con 1 sola letra",
      },
      eq: "z = 2  ⇒  y = {{5}}  ⇒  x = {{4}}",
    },
    {
      say: "Si el sistema viene escalonado —z igual dos, y más z igual siete, x más y más z igual once—, puedes incluso tomar un atajo: como ya sabes que y más z vale siete, reemplazas directo en la tercera ecuación y te da x más siete igual once, o sea x igual cuatro.",
      visual: {
        type: "lines",
        lines: [
          "y + z = 7   y   x + (y + z) = 11",
          "Reemplaza el bloque completo: x + 7 = 11",
          "x = 11 − 7 = {{4}}",
        ],
      },
      eq: "x + 7 = 11  ⇒  x = {{4}}",
    },
    {
      say: "Otro caso muy común en pruebas trae las tres parejas sumadas: x más y igual trece, y más z igual diecisiete, x más z igual catorce. El truco elegante es sumar las tres ecuaciones de una vez: cada letra aparece dos veces, así que dos veces la suma total es cuarenta y cuatro, y la suma x más y más z es veintidós.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Ecuación", "Valor", "Cómo despejar cada letra"],
        rows: [
          ["x + y", "13", "z = 22 − 13 = {{9}}"],
          ["y + z", "17", "x = 22 − 17 = {{5}}"],
          ["x + z", "14", "y = 22 − 14 = {{8}}"],
        ],
      },
      eq: "2(x + y + z) = 44  ⇒  x + y + z = {{22}}",
    },
    {
      say: "Cuidado con dos despistes típicos: cuando sumas las tres parejas, recuerda dividir por dos porque cada letra apareció dos veces, no tres; y antes de escribir tu respuesta, verifica exactamente qué letra te preguntó el enunciado.",
      visual: {
        type: "cards",
        items: [
          { icon: "➗", title: "Divide por 2", text: "(x+y)+(y+z)+(x+z) = 2(x+y+z), no 3 veces." },
          { icon: "🎯", title: "Revisa la letra", text: "Confirma si te pidieron x, y, z o la suma x + y + z." },
        ],
      },
      eq: "5 + 8 + 9 = 22 ✓",
    },
    {
      say: "Recuerda la escalera de tres pistas: si viene escalonado sube reemplazando desde la pista más corta; si trae las tres parejas súmalas, divide por dos para hallar x más y más z, y resta cada pareja para despejar la letra que buscas.",
      visual: {
        type: "list",
        title: "La Escalera de Tres Pistas",
        items: [
          "🪜 Escalonado: parte en la ecuación de 1 letra y sube reemplazando.",
          "➕ Tres parejas: súmalas todas para obtener 2(x + y + z) y divide por 2.",
          "➖ Resta la pareja que no tiene tu letra para despejarla directo.",
          "✅ Comprueba x, y, z en las tres ecuaciones originales.",
        ],
      },
      eq: "",
    },
  ],
};
