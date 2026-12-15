// Metáfora: Las Puertas de Entrada y Salida — prohibido dividir por 0 o sacar raíz negativa; en la inversa, entrada y salida rotan.
export default {
  id: "dominio-recorrido",
  title: "Dominio y recorrido de una función",
  grade: "2° Medio",
  beats: [
    {
      say: "Piensa en una función como una máquina que transforma un número de entrada x en una salida y. El dominio es el conjunto de todas las entradas permitidas que no rompen la máquina, y el recorrido son todas las salidas que logra producir.",
      visual: {
        type: "machine",
        input: "Dominio (entradas x)",
        ops: [
          { tag: "filtro 1", name: "denominador ≠ 0", out: "sin división por 0" },
          { tag: "filtro 2", name: "raíz cuadrada ≥ 0", out: "Recorrido (salidas y)" },
        ],
        label: "Dos puertas controlan qué valores de x pueden entrar",
      },
      eq: "Dominio = entradas x  ·  Recorrido = salidas y",
    },
    {
      say: "Primera puerta cerrada: nunca se puede dividir por cero. En f de x igual uno partido por x menos cuatro, igualas el denominador a cero: x menos cuatro igual cero da x igual cuatro. Ese único número queda prohibido, todos los demás reales sí entran.",
      visual: {
        type: "lines",
        lines: [
          "f(x) = 1 / (x − 4)",
          "Denominador = 0  ⇒  x − 4 = 0  ⇒  x = 4",
          "Dominio: todos los reales menos {{4}}",
        ],
      },
      eq: "x − 4 = 0  ⇒  x ≠ {{4}}",
    },
    {
      say: "Segunda puerta cerrada: dentro de una raíz cuadrada real no puede haber números negativos. En g de x igual raíz de x menos seis, exigimos x menos seis mayor o igual que cero, así que x debe ser mayor o igual que seis: el menor valor permitido es seis.",
      visual: {
        type: "cards",
        items: [
          { icon: "🚫", title: "x = 2 (falla)", text: "√(2 − 6) = √(−4), no es real." },
          { icon: "✅", title: "x = 6 (borde)", text: "√(6 − 6) = √0 = 0, sí existe." },
          { icon: "✅", title: "x ≥ 6 (dominio)", text: "Desde 6 hacia arriba todos entran." },
        ],
      },
      eq: "x − 6 ≥ 0  ⇒  x ≥ {{6}}",
    },
    {
      say: "Para el recorrido, mira qué salidas puede fabricar la fórmula. En h de x igual x al cuadrado más once, como x al cuadrado nunca baja de cero, las salidas parten en once hacia arriba. Y en la función inversa, entrada y salida rotan: el dominio de la inversa es justo el recorrido de la función original.",
      visual: {
        type: "bar",
        bars: [
          { label: "x² (mínimo)", value: 0, max: 15, text: "≥ 0" },
          { label: "x² + 11 (recorrido)", value: 11, max: 15, text: "≥ 11" },
        ],
      },
      eq: "Rec(h) = [{{11}}, +∞[  =  Dom(h⁻¹)",
    },
    {
      say: "Recuerda las puertas de entrada y salida: en fracciones iguala el denominador a cero para hallar el valor prohibido, en raíces exige lo de adentro mayor o igual que cero, y para la inversa intercambia dominio y recorrido.",
      visual: {
        type: "list",
        title: "Las Puertas de Entrada y Salida",
        items: [
          "🚧 Fracción: resuelve denominador = 0 para hallar el número prohibido.",
          "√ Raíz cuadrada: resuelve lo de adentro ≥ 0 para hallar el mínimo.",
          "📊 Recorrido: revisa desde qué salida mínima parte la fórmula.",
          "🔁 Función inversa: el dominio de f⁻¹ es el recorrido de f.",
        ],
      },
      eq: "",
    },
  ],
};
