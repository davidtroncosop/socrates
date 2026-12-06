// Metáfora: El Espejo de los Signos — multiplica primero sin signos: iguales dan positivo, distintos dan negativo.
export default {
  id: "enteros-mult",
  title: "Multiplicar y dividir enteros",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina pararte frente al espejo de los signos: cada signo menos voltea tu reflejo hacia el otro lado. Para calcular menos tres por cuatro, primero olvida los signos y multiplica los números: tres por cuatro, doce.",
      visual: { type: "lines", lines: ["(−3) · 4", "3 · 4 = 12"] },
    },
    {
      say: "Ahora pasa por el espejo de los signos: un solo signo menos voltea el resultado una vez y lo deja en el lado negativo, menos doce.",
      visual: { type: "lines", lines: ["(−3) · 4", "un signo menos → {{−12}}"] },
    },
    {
      say: "Con dos signos menos el espejo te voltea dos veces y vuelves al lado positivo. Por eso menos tres por menos cuatro es doce positivo, nunca menos doce.",
      visual: { type: "lines", lines: ["(−3) · (−4)", "dos signos menos → {{+12}}"] },
    },
    {
      say: "La regla del espejo cabe en una frase: signos iguales dan positivo, signos distintos dan negativo.",
      visual: { type: "lines", lines: ["+ · + = +", "− · − = +", "+ · − = −", "− · + = −"] },
    },
    {
      say: "Al dividir funciona exactamente el mismo espejo. Menos veinticuatro dividido en seis: primero veinticuatro en seis da cuatro, y como son signos distintos, menos cuatro.",
      visual: { type: "lines", lines: ["(−24) ÷ 6", "24 ÷ 6 = 4", "signos distintos → {{−4}}"] },
    },
    {
      say: "Con tres números, ve de a dos para no perder el signo. Menos dos por menos tres es seis positivo, y seis por menos cinco da menos treinta.",
      visual: { type: "lines", lines: ["(−2) · (−3) · (−5)", "= 6 · (−5)", "= {{−30}}"] },
    },
    {
      say: "Recuerda el espejo de los signos: multiplica o divide primero los números sin signo; signos iguales siempre dan positivo y signos distintos siempre dan negativo.",
      visual: {
        type: "list",
        title: "El Espejo de los Signos",
        items: ["✖️ Primero multiplica o divide sin signos.", "➕ Signos iguales dan positivo (incluido − · −).", "➖ Signos distintos dan negativo."],
      },
    },
  ],
};
