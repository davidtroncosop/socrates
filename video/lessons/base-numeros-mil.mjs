// Metáfora v2 (Monedas): el cuentakilómetros, con bloques de valor posicional. El cubito vale 1, la barra 10,
// la placa 100 y el cubo grande 1.000; un número se arma con bloques y se lee
// del bloque más grande al más chico. Números distintos de los ejercicios.
const blocks = (groups) => ({ type: "blocks3d", groups });

const wheels = (digits, hl = []) => ({
  type: "board3d", x: [-0.5, 10.5], y: [-0.5, 3], axes: false, grid: false,
  items: digits.split("").map((d, i) => ({ id: `w${i}`, kind: "block", x: 0.3 + i * 2.05, y: 0, w: 1.7, h: 2.4, d: 0.9, color: hl.includes(i) ? "amber" : "#e2e8f0" }))
    .concat(digits.split("").map((d, i) => ({ id: `t${i}`, kind: "text", at: [1.15 + i * 2.05, 1.2], text: d, size: 80 }))),
});

export default {
  id: "base-numeros-mil",
  title: "Números hasta 10.000",
  grade: "Base",
  beats: [
    {
      say: "Para entender los números grandes, vamos a construirlos con bloques. Este cubito vale uno.",
      visual: blocks([{ key: "u", kind: "unit", n: 1, label: "1 unidad" }]),
      eq: "",
    },
    {
      say: "Si pegamos diez cubitos en fila, se forma una barra. Una barra vale diez.",
      visual: blocks([{ key: "d", kind: "rod", n: 1, label: "1 decena = 10" }]),
    },
    {
      say: "Diez barras, una al lado de la otra, forman una placa. Una placa vale cien.",
      visual: blocks([{ key: "c", kind: "flat", n: 1, label: "1 centena = 100" }]),
    },
    {
      say: "Y diez placas, una encima de la otra, forman un cubo grande. Un cubo grande vale mil.",
      visual: blocks([{ key: "m", kind: "cube", n: 1, label: "1 mil = 1.000" }]),
    },
    {
      say: "Ahora armemos un número: tres cubos grandes, dos placas, cinco barras y cuatro cubitos.",
      visual: blocks([
        { key: "m", kind: "cube", n: 3, label: "3 miles" },
        { key: "c", kind: "flat", n: 2, label: "2 centenas" },
        { key: "d", kind: "rod", n: 5, label: "5 decenas" },
        { key: "u", kind: "unit", n: 4, label: "4 unidades" },
      ]),
    },
    {
      say: "Se escribe una cifra por cada tipo de bloque, del más grande al más chico: tres mil doscientos cincuenta y cuatro.",
      eq: "{{3}}.{{2}}{{5}}{{4}}",
    },
    {
      say: "¿Y si falta un tipo de bloque? Aquí hay seis cubos grandes, ninguna placa, cuatro barras y ocho cubitos.",
      visual: blocks([
        { key: "m", kind: "cube", n: 6, label: "6 miles" },
        { key: "c", kind: "flat", n: 0, label: "0 centenas" },
        { key: "d", kind: "rod", n: 4, label: "4 decenas" },
        { key: "u", kind: "unit", n: 8, label: "8 unidades" },
      ]),
      eq: "",
    },
    {
      say: "Donde no hay bloques, escribimos un cero para guardar el lugar: seis mil cuarenta y ocho.",
      eq: "6.[[0]]48",
    },
    { say: "Los números funcionan como el cuentakilómetros de un auto: cada rueda va del cero al nueve. Aquí marca nueve mil novecientos noventa y nueve.", visual: wheels(" 9999"), eq: "9.999" },
    { say: "Si avanza uno más, la rueda de las unidades pasa de nueve a cero y empuja a la de su izquierda… y esa empuja a la siguiente. ¡Llegamos a diez mil!", visual: wheels("10000", [0, 1, 2, 3, 4]), eq: "9.999 + 1 = {{10.000}}" },
    {
      say: "Para comparar dos números, mira primero los bloques más grandes. Si son iguales, pasa al siguiente tipo de bloque.",
      visual: {
        type: "lines",
        lines: ["7.315  y  7.351", "Miles: 7 = 7   ·   Centenas: 3 = 3", "Decenas: 1 < 5  →  {{7.351 es mayor}}"],
      },
      eq: "",
    },
    {
      say: "Recuerda: cubitos, barras, placas y cubos. Lee el número del bloque más grande al más chico, y usa el cero cuando falte uno.",
      visual: {
        type: "list",
        title: "Números hasta 10.000",
        items: ["🧊 Cubito 1 · barra 10 · placa 100 · cubo 1.000", "📖 Se lee del bloque más grande al más chico", "0️⃣ Si falta un tipo de bloque, va un cero"],
      },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Cuando una rueda pasa de nueve a cero, empuja a la de su izquierda: así se llega a diez mil.",
      caption: "Cuando una rueda pasa de 9 a 0, empuja a la de su izquierda: así se llega a 10.000.",
      visual: { type: "cards", items: [{ icon: "🪙", title: "El Cuentakilómetros", text: "Cuando una rueda pasa de 9 a 0, empuja a la de su izquierda: así se llega a 10.000." }] },
      eq: "",
    },
  ],
};
