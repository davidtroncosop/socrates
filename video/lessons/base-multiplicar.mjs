// Metáfora: La Parrilla que se Recorta — ×9 es ×10 menos una fila; ×5 es la mitad de ×10.
// parrilla de filas iguales; los atajos la doblan (×2, ×4), la parten (×5) o le
// recortan una columna (×9).
const group = { icon: "🍪", count: 3, label: "3", cols: 3 };
const grid = (base, height, labels) => ({ type: "shape", kind: "rect", base, height, grid: true, labels });

export default {
  id: "base-multiplicar",
  title: "Multiplicar con atajos",
  grade: "Base",
  beats: [
    {
      say: "Multiplicar es sumar varias veces el mismo número de forma rápida contando grupos iguales. Imagina ordenar cuatro bandejas con tres galletas cada una formando una parrilla de doce galletas: con unos atajos visuales no necesitas memorizar todas las tablas.",
      visual: { type: "tokens", size: 64, groups: [group, { op: "+" }, group, { op: "+" }, group, { op: "+" }, group] },
      eq: "4 · 3 = 3 + 3 + 3 + 3 = 12",
    },
    {
      say: "No necesitas memorizar todas las tablas: con una parrilla y unos pocos atajos llegas a cualquier resultado. Por cuatro es doblar la parrilla dos veces: siete por dos, catorce; y el doble de catorce, veintiocho.",
      visual: {
        type: "machine",
        input: "7",
        ops: [
          { tag: "doble", name: "· 2", out: "14" },
          { tag: "doble otra vez", name: "· 2", out: "28" },
        ],
        label: "Por 4 = el doble del doble",
      },
      eq: "7 · 4 = {{28}}",
    },
    {
      say: "Por cinco es partir por la mitad la parrilla de por diez. Dieciséis por diez es ciento sesenta, y la mitad es ochenta.",
      visual: { type: "bar", total: "16 · 10 = 160", parts: 2, filled: 1, partLabel: "80", caption: "16 · 5 es la mitad de 16 · 10" },
      eq: "16 · 5 = 160 ÷ 2 = {{80}}",
    },
    {
      say: "Por nueve es una parrilla de diez columnas a la que le recortas una. Seis filas de diez cuadraditos son sesenta.",
      visual: grid(10, 6, { base: "10", height: "6" }),
      eq: "6 · 10 = 60",
    },
    {
      say: "Ahora recorta una columna: quitas una fila de seis. Quedan nueve columnas: sesenta menos seis, cincuenta y cuatro. Ojo con la trampa: en el atajo por nueve nunca restes uno ni restes nueve; siempre resta el número que estás multiplicando, aquí el seis.",
      visual: grid(9, 6, { base: "9", height: "6" }),
      eq: "6 · 9 = 60 − 6 = {{54}}",
    },
    {
      say: "Y si no recuerdas uno, combina atajos. Ocho por seis es ocho por tres, veinticuatro, y después el doble: cuarenta y ocho.",
      visual: {
        type: "machine",
        input: "8",
        ops: [
          { tag: "1º", name: "· 3", out: "24" },
          { tag: "2º doble", name: "· 2", out: "48" },
        ],
        label: "· 6 = · 3 y después el doble",
      },
      eq: "8 · 6 = {{48}}",
    },
    {
      say: "Recuerda la parrilla que se recorta: por nueve es la de por diez menos una fila; por cinco, la mitad de la de por diez; por dos y por cuatro, la doblas.",
      visual: {
        type: "list",
        title: "La Parrilla que se Recorta",
        items: ["✌️ · 2: el doble. · 4: el doble del doble.", "✂️ · 5: la mitad de · 10.", "➖ · 9: · 10 menos una vez.", "🔗 Si no recuerdas uno, combina atajos.", "⚠️ Trampa en · 9: resta el número que multiplicas (60 − 6), nunca 1 ni 9."],
      },
    },
  ],
};
