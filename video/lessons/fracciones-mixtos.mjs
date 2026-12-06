// Metáfora: Pizzas Enteras y Sobras — arma pizzas completas con el denominador y anota aparte los trozos que sobran.
const bar = (parts, filled, caption, total = "1 pizza") => ({ type: "bar", total, parts, filled, partLabel: "1/4", caption });

export default {
  id: "fracciones-mixtos",
  title: "Fracciones impropias y números mixtos",
  grade: "6° Básico",
  beats: [
    {
      say: "Imagina que después de una fiesta quedan siete cuartos de pizza sobre la mesa. Como el de arriba es mayor que el de abajo, tienes más de una pizza entera.",
      visual: { type: "cards", items: [{ icon: "🍕", title: "7/4 de pizza", text: "Arriba hay más que abajo: armas pizzas enteras y sobran trozos" }] },
      eq: "7/4",
    },
    {
      say: "Como cada pizza tiene cuatro cuartos, con cuatro de esos trozos armas una pizza completa.",
      visual: bar(4, 4, "4 cuartos = 1 pizza entera"),
    },
    {
      say: "Y aparte te sobran tres cuartos, que no alcanzan para armar otra pizza entera.",
      visual: bar(4, 3, "Sobran 3 cuartos", "la segunda pizza"),
    },
    {
      say: "Por eso siete cuartos es una pizza entera y tres cuartos: el número mixto uno y tres cuartos. Ojo: el denominador cuatro nunca cambia, porque los trozos siguen siendo cuartos.",
      visual: { type: "lines", lines: ["7 ÷ 4 = [[1]] y sobran [[3]]", "7/4 = {{1 3/4}}"] },
      eq: "",
    },
    {
      say: "Para volver al revés, con dos pizzas enteras y un tercio: cada pizza tiene tres tercios, así que dos por tres son seis más uno que sobraba, siete tercios.",
      visual: { type: "lines", lines: ["2 1/3", "2 · 3 + 1 = [[7]]", "2 1/3 = {{7/3}}"] },
    },
    {
      say: "Recuerda pizzas enteras y sobras: arma pizzas completas dividiendo por el denominador y anota aparte los trozos que sobran; para volver, multiplica los enteros por el de abajo y suma el de arriba.",
      visual: {
        type: "list",
        title: "Pizzas Enteras y Sobras",
        items: ["🍕 Arma pizzas completas dividiendo por el denominador.", "🍰 Anota aparte los trozos que sobran con el mismo denominador.", "🔁 Para volver: enteros · abajo + arriba."],
      },
    },
  ],
};
