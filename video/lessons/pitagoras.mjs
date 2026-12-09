// Metáfora: Los Tres Cuadrados de Baldosas — las baldosas de los catetos llenan el cuadrado de la hipotenusa.
const tri = (show, more = {}) => ({ type: "triangle", a: 3, b: 4, c: 5, tiles: true, show, ...more });

export default {
  id: "pitagoras",
  title: "Distancias con Pitágoras",
  grade: "8° Básico",
  beats: [
    {
      say: "Imagina un triángulo con una esquina recta perfecta, como la esquina de una hoja, con un cuadrado de baldosas pegado a cada lado. Los dos lados de la esquina recta son los catetos, y el lado más largo, enfrente, es la hipotenusa.",
      visual: tri(["tri"]),
    },
    {
      say: "Llenamos el cuadrado sobre el cateto de tres: tres por tres, nueve baldosas.",
      visual: tri(["sqA", "tri"]),
    },
    {
      say: "Llenamos el cuadrado sobre el cateto de cuatro: cuatro por cuatro, dieciséis baldosas.",
      visual: tri(["sqA", "sqB", "tri"]),
    },
    {
      say: "Si llevamos las baldosas de esos dos cuadrados chicos al cuadrado de la hipotenusa, lo cubren completo, sin que sobre ni falte ninguna: nueve más dieciséis, veinticinco.",
      visual: tri(["sqA", "sqB", "sqC", "tri"]),
    },
    {
      say: "Ese es el secreto de los tres cuadrados de baldosas: solo en triángulos rectángulos, las baldosas de los dos catetos cubren justo el cuadrado de la hipotenusa.",
      eq: "3² + 4² = 5²  →  9 + 16 = 25",
    },
    {
      say: "En fórmula: a al cuadrado más be al cuadrado es igual a ce al cuadrado, donde ce siempre es la hipotenusa, el lado más largo.",
      eq: "a² + b² = c²",
    },
    {
      say: "Si los catetos miden seis y ocho centímetros: treinta y seis más sesenta y cuatro da cien.",
      visual: { type: "triangle", a: 6, b: 8, c: 10, show: ["tri"], labels: { c: "?" } },
      eq: "6² + 8² = c²  →  36 + 64 = 100",
    },
    {
      say: "Ojo con el error más común: no te quedes en cien, eso es el área del cuadrado. Saca la raíz cuadrada de cien para hallar el lado: diez centímetros.",
      visual: { type: "triangle", a: 6, b: 8, c: 10, show: ["tri"], labels: { c: "10" } },
      eq: "c² = 100  →  c = √100 = 10",
    },
    {
      say: "Una escalera de cinco metros apoyada en un muro llega a cuatro metros de altura. ¿A qué distancia del muro está el pie? Aquí la escalera inclinada es la hipotenusa.",
      visual: { type: "cards", items: [{ icon: "🪜", title: "La escalera", text: "Escalera de 5 m · llega a 4 m de altura · ¿a qué distancia del muro está el pie?" }] },
      eq: "",
    },
    {
      say: "Entonces dieciséis más be al cuadrado es veinticinco. Como buscas un cateto, restas: a be al cuadrado le quedan nueve, así que be vale tres metros.",
      visual: { type: "lines", lines: ["4² + b² = 5²", "16 + b² = 25", "b² = 9  →  b = 3 m"] },
    },
    {
      say: "Paso a paso, con catetos seis y ocho. Paso uno: eleva cada cateto al cuadrado. Paso dos: súmalos. Paso tres: saca la raíz cuadrada.",
      visual: { type: "lines", lines: ["Paso 1: 6² = 36 y 8² = 64", "Paso 2: 36 + 64 = 100", "Paso 3: √100 = {{10}}"] },
      eq: "",
    },
    {
      say: "Recuerda los tres cuadrados de baldosas: funciona solo en triángulos rectángulos; las baldosas de los dos catetos cubren justo el cuadrado de la hipotenusa, a al cuadrado más be al cuadrado igual ce al cuadrado, y al final nunca olvides sacar la raíz.",
      visual: {
        type: "list",
        title: "Los Tres Cuadrados de Baldosas",
        items: ["📐 Solo en triángulos rectángulos.", "💧 Cateto² + Cateto² = Hipotenusa² (a² + b² = c²).", "√ Al final saca siempre la raíz cuadrada."],
      },
    },
  ],
};
