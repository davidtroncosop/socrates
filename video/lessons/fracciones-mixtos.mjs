// Metáfora: Barras Enteras y Sobras — arma barras completas con el denominador; los trozos que sobran van aparte.
const bar = (parts, filled, caption, total = "1 barra") => ({ type: "bar", total, parts, filled, partLabel: "1/4", caption });

export default {
  id: "fracciones-mixtos",
  title: "Fracciones impropias y números mixtos",
  grade: "6° Básico",
  beats: [
    {
      say: "Una fracción impropia es aquella cuyo numerador es mayor o igual que el denominador, y un número mixto consiste en escribir esa cantidad como enteros más una fracción propia. Imagina que tienes siete cuartos de barra de chocolate sobre la mesa: como el de arriba es mayor que el de abajo, tienes más de una barra entera.",
      visual: { type: "cards", items: [{ icon: "🍫", title: "7/4 de barra", text: "Arriba hay más que abajo: armas barras enteras y sobran trozos" }] },
      eq: "7/4",
    },
    {
      say: "Como cada barra tiene cuatro cuartos, con cuatro de esos trozos armas una barra completa.",
      visual: bar(4, 4, "4 cuartos = 1 barra entera"),
    },
    {
      say: "Y aparte te sobran tres cuartos, que no alcanzan para armar otra barra entera.",
      visual: bar(4, 3, "Sobran 3 cuartos", "la segunda barra"),
    },
    {
      say: "Por eso siete cuartos es una barra entera y tres cuartos: el número mixto uno y tres cuartos. Ojo: el denominador cuatro nunca cambia, porque los trozos siguen siendo cuartos.",
      visual: { type: "lines", lines: ["7 ÷ 4 = [[1]] y sobran [[3]]", "7/4 = {{1 3/4}}"] },
      eq: "",
    },
    {
      say: "Para volver al revés, con dos barras enteras y un tercio: cada barra tiene tres tercios, así que dos por tres son seis más uno que sobraba, siete tercios.",
      visual: { type: "lines", lines: ["2 1/3", "2 · 3 + 1 = [[7]]", "2 1/3 = {{7/3}}"] },
    },
    {
      say: "Recuerda barras enteras y sobras: arma barras completas dividiendo por el denominador y anota aparte los trozos que sobran; para volver, multiplica los enteros por el de abajo y suma el de arriba.",
      visual: {
        type: "list",
        title: "Barras Enteras y Sobras",
        items: ["🍫 Arma barras completas dividiendo por el denominador.", "🍰 Anota aparte los trozos que sobran con el mismo denominador.", "🔁 Para volver: enteros · abajo + arriba."],
      },
    },
  ],
};
