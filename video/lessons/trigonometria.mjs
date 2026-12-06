// Metáfora: Las Sombras del Triángulo — si agrandas un triángulo rectángulo, sus razones no cambian: recuerda SOH-CAH-TOA.
const tri = (labels) => ({ type: "triangle", a: 3, b: 4, c: 5, show: ["tri"], labels });

export default {
  id: "trigonometria",
  title: "Seno, coseno y tangente",
  grade: "2° Medio",
  beats: [
    {
      say: "Imagina una escalera apoyada en la pared y su sombra en el suelo: forman un triángulo rectángulo de lados tres, cuatro y cinco. Aunque agrandes el triángulo al doble, las proporciones entre sus lados jamás cambian.",
      visual: tri({ a: "3", b: "4", c: "5" }),
    },
    {
      say: "Párate en el ángulo frente al lado tres. Desde ahí, el tres queda enfrente: es el cateto opuesto. El cuatro es la sombra a tu lado: el adyacente. Y el cinco, el lado más largo, es la hipotenusa.",
      visual: tri({ a: "opuesto 3", b: "adyacente 4", c: "hipotenusa 5" }),
    },
    {
      say: "El seno compara la altura opuesta con la hipotenusa: tres dividido en cinco, cero coma seis.",
      eq: "sen = 3/5 = 0,6",
    },
    {
      say: "El coseno compara la sombra adyacente con la hipotenusa: cuatro quintos, cero coma ocho. Y la tangente compara opuesto con adyacente: tres cuartos.",
      eq: "cos = 4/5   tan = 3/4",
    },
    {
      say: "Para no enredarte nunca, guarda la palabra SOH CAH TOA: seno es opuesto sobre hipotenusa, coseno es adyacente sobre hipotenusa, y tangente es opuesto sobre adyacente.",
      visual: { type: "lines", lines: ["SOH: sen = O / H", "CAH: cos = A / H", "TOA: tan = O / A"] },
      eq: "",
    },
    {
      say: "Así mides alturas sin trepar. Una escalera de diez metros forma treinta grados con el suelo. Como seno de treinta vale un medio, alcanza cinco metros de altura.",
      visual: { type: "lines", lines: ["opuesto = hipotenusa · sen", "10 · 0,5 = {{5 m}}"] },
    },
    {
      say: "Paso a paso, siempre en orden: marca tu ángulo y nombra opuesto, adyacente e hipotenusa; elige la razón que une lo que sabes con lo que buscas; y despeja multiplicando o dividiendo.",
      visual: { type: "lines", lines: ["Paso 1: hipotenusa 10, ángulo 30°", "Paso 2: sen = opuesto ÷ hipotenusa", "Paso 3: opuesto = 10 · 0,5 = {{5}}"] },
      eq: "",
    },
    {
      say: "Recuerda las sombras del triángulo: si agrandas un triángulo rectángulo, sus razones no cambian; párate en tu ángulo, nombra los lados y usa SOH CAH TOA.",
      visual: {
        type: "list",
        title: "Las Sombras del Triángulo",
        items: ["👀 Mira siempre desde el ángulo elegido.", "📐 SOH-CAH-TOA: las razones no cambian con el tamaño.", "🪜 Opuesto = hipotenusa · seno."],
      },
    },
  ],
};
