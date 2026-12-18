// Metáfora: La Escalera que Sube o Baja — al bajar exponentes, base > 1 mantiene el signo y base entre 0 y 1 lo invierte.
export default {
  id: "inecuaciones-exponenciales",
  title: "Inecuaciones exponenciales",
  grade: "3° Medio",
  beats: [
    {
      say: "Una inecuación exponencial funciona casi igual que una ecuación exponencial: primero pones ambos lados en la misma base. Pero antes de bajar los exponentes, mira si la base hace que la escalera suba o baje.",
      visual: {
        type: "powerladder",
        base: "2",
        direction: "up",
        steps: [
          { expr: "2²", val: "4" },
          { expr: "2³", val: "8" },
          { expr: "2⁴", val: "16" },
          { expr: "2⁵", val: "32" },
        ],
        focus: 2,
      },
      eq: "2ˣ > 16  ⇒  2ˣ > 2⁴  ⇒  x > {{4}}",
    },
    {
      say: "Cuando la base es mayor que uno —como dos o cinco—, mientras más grande es el exponente, más grande es el resultado. Así que el signo de la desigualdad se mantiene igual: en dos elevado a x mayor que dieciséis, queda x mayor que cuatro, y el menor entero que cumple es cinco.",
      visual: {
        type: "lines",
        lines: [
          "2ˣ > 16   (base 2 > 1: crece)",
          "2ˣ > 2⁴   ⇒   x > 4  (se mantiene >)",
          "Menor entero que cumple: x = {{5}}  (2⁵ = 32 > 16)",
        ],
      },
      eq: "Base > 1  ⇒  mantiene el signo  ⇒  x = {{5}}",
    },
    {
      say: "Pero atención cuando la base está entre cero y uno, como un medio: al subir el exponente la fracción se achica cada vez más. Por eso, al bajar los exponentes el signo se da vuelta. En un medio elevado a x mayor que un octavo, bajas x menor que tres, y el mayor entero es dos.",
      visual: {
        type: "machine",
        input: "(1/2)ˣ > 1/8",
        ops: [
          { tag: "iguala base 1/2", name: "1/8 = (1/2)³", out: "(1/2)ˣ > (1/2)³" },
          { tag: "base entre 0 y 1", name: "INVIERTE el signo", out: "x < 3  ⇒  máx. entero 2" },
        ],
        label: "Con base entre 0 y 1 la desigualdad siempre se invierte",
      },
      eq: "(1/2)ˣ > (1/2)³  ⇒  x < 3  ⇒  x = {{2}}",
    },
    {
      say: "Revisa también si el borde entra o no: con mayor o igual o menor o igual, el borde exacto sí sirve —en cinco a la x menor o igual a ciento veinticinco, x igual tres sí cumple—; con mayor o menor estricto, el borde queda fuera.",
      visual: {
        type: "cards",
        items: [
          { icon: "📈", title: "Base > 1 (2, 3, 5…)", text: "La potencia crece: el signo se MANTIENE." },
          { icon: "📉", title: "0 < base < 1 (1/2, 1/3…)", text: "La potencia baja: el signo SE INVIERTE." },
          { icon: "⭕", title: "Borde (> vs ≥)", text: "Con > o < el borde no entra; con ≥ o ≤ sí entra." },
        ],
      },
      eq: "5ˣ ≤ 125 = 5³  ⇒  x ≤ {{3}}",
    },
    {
      say: "Recuerda la escalera que sube o baja: iguala primero las bases, mantén la desigualdad si la base es mayor que uno, inviértela si la base está entre cero y uno, y revisa si el signo incluye el borde.",
      visual: {
        type: "list",
        title: "La Escalera que Sube o Baja",
        items: [
          "🪜 Reescribe ambos lados con la misma base.",
          "📈 Si base > 1, baja los exponentes manteniendo el signo.",
          "📉 Si 0 < base < 1, baja los exponentes INVIRTIENDO el signo.",
          "✅ Prueba tu número entero en la inecuación original para confirmar.",
        ],
      },
      eq: "",
    },
  ],
};
