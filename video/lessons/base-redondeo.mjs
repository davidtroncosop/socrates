// Metáfora: La Loma del 5 — desde 5 la pelota rueda hacia arriba; antes de 5, vuelve atrás.
const line = (marker, more = {}) => ({ type: "numberline", min: 40, max: 50, marker, ...more });

export default {
  id: "base-redondeo",
  title: "Redondear y estimar",
  grade: "Base",
  beats: [
    {
      say: "Redondear consiste en reemplazar un número por otro más cercano y terminado en ceros para calcular más fácil. Imagina una loma entre el cuarenta y el cincuenta, con la cima justo en el cuarenta y cinco: si sueltas una pelota en el cuarenta y siete, ¿hacia qué lado rueda?",
      visual: line(47),
    },
    {
      say: "Como el siete ya pasó la cima del cinco, la pelota rueda hacia arriba, al cincuenta. En la loma del cinco: desde cinco sube; antes de cinco vuelve atrás.",
      visual: line(47),
      eq: "47 → 50",
    },
    {
      say: "En cambio, en el cuarenta y tres la unidad es tres, antes de la cima del cinco: la pelota vuelve atrás y se queda en cuarenta.",
      visual: line(43),
      eq: "43 → 40",
    },
    {
      say: "Para redondear a la centena miras la decena, que marca la loma. En trescientos sesenta y dos la decena es seis, desde cinco en adelante: rueda hacia cuatrocientos. Ojo con la trampa: después de redondear, todas las cifras de la derecha se vuelven cero; nunca escribas cuatrocientos sesenta y dos, ni mires el último dígito en vez del vecino inmediato.",
      visual: { type: "lines", lines: ["3[[6]]2", "6 es 5 o más → {{400}}"] },
      eq: "",
    },
    {
      say: "Estimar usa estos números redondos para revisar si tu cuenta tiene sentido. Ciento noventa y ocho más trescientos cuatro es casi doscientos más trescientos: quinientos.",
      visual: { type: "lines", lines: ["198 + 304", "≈ 200 + 300", "= {{500}}"] },
    },
    {
      say: "Recuerda la loma del cinco: mira la cifra de la derecha; desde cinco la pelota rueda hacia arriba, antes de cinco vuelve atrás, y estima siempre para revisar tus cuentas.",
      visual: {
        type: "list",
        title: "La Loma del 5",
        items: ["👀 Mira la cifra de la derecha.", "⬆️ Desde 5: la pelota rueda hacia arriba.", "⬇️ Antes de 5: vuelve atrás.", "🔍 Estima con números redondos para revisar.", "⚠️ Trampa: tras redondear, la derecha pasa a cero (362 → 400, nunca 462)."],
      },
    },
  ],
};
