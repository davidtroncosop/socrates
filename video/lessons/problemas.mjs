// Metáfora: De Palabras a Balanza — define qué es x, traduce cada frase a ecuación y comprueba al final.
const dictionary = [
  ["lo que no sé: las láminas del hermano", "x"],
  ["el doble", "2x"],
  ["le regalaron 5", "+ 5"],
  ["ahora tiene", "="],
  ["21 láminas", "21"],
];

export default {
  id: "problemas",
  title: "Modelamiento y problemas reales",
  grade: "1° Medio",
  beats: [
    {
      say: "Resolver un problema escrito es pasar de palabras a balanza: traduces cada frase del cuento al idioma de una ecuación en equilibrio y despejas la incógnita.",
      visual: { type: "cards", items: [{ icon: "⚖️", title: "De Palabras a Balanza", text: "Define x, traduce frase por frase a ecuación y comprueba" }] },
    },
    {
      say: "Lee este problema: Camila tiene el doble de láminas que su hermano, y además le regalaron cinco. Ahora tiene veintiuna. ¿Cuántas tiene su hermano?",
      visual: { type: "passage", label: "Problema", text: "Camila tiene el doble de láminas que su hermano, y además le regalaron 5. Ahora tiene 21 láminas. ¿Cuántas tiene su hermano?" },
    },
    {
      say: "Primero define qué es equis: la bolsa misteriosa de la balanza son las láminas del hermano.",
      visual: { type: "table", headers: ["En español", "En matemática"], rows: dictionary.slice(0, 1), width: 1100 },
    },
    {
      say: "Ahora traducimos frase por frase: el doble es dos equis, le regalaron cinco es más cinco, y ahora tiene es el signo igual que equilibra la balanza.",
      visual: { type: "table", headers: ["En español", "En matemática"], rows: dictionary, width: 1100 },
    },
    {
      say: "La traducción completa en la balanza es: dos equis más cinco igual a veintiuno.",
      visual: { type: "lines", lines: ["2x + 5 = 21"] },
    },
    {
      say: "Resolvemos equilibrando ambos platillos: restamos cinco y dividimos por dos. Equis es ocho.",
      visual: { type: "lines", lines: ["2x + 5 = 21", "2x = 16", "x = 8"] },
    },
    {
      say: "Ojo con el paso que muchos se saltan: vuelve siempre al problema para comprobar. Si el hermano tiene ocho, el doble es dieciséis, más cinco regaladas da veintiuna. ¡Tiene sentido!",
      visual: { type: "cards", items: [{ icon: "🔍", title: "Comprueba en el problema", text: "El hermano tiene 8. El doble es 16; más 5 regaladas: 21 ✓" }] },
    },
    {
      say: "Otro ejemplo: un plan de celular cobra cinco mil pesos al mes más trescientos por cada gigabyte. Otro cobra tres mil más quinientos por gigabyte. ¿Con cuántos gigas pagas lo mismo en los dos?",
      visual: { type: "passage", label: "Problema", text: "Plan A: $5\u00a0000 al mes, más $300 por cada GB. Plan B: $3\u00a0000 al mes, más $500 por cada GB. ¿Con cuántos GB pagas lo mismo?" },
    },
    {
      say: "Pagar lo mismo se traduce con un signo igual en el centro de la balanza. Juntamos las equis en un lado y queda dos mil igual a doscientos equis: equis vale diez gigas.",
      visual: { type: "lines", lines: ["5 000 + 300x = 3 000 + 500x", "2 000 = 200x", "x = 10"] },
    },
    {
      say: "En resumen, para llevar cualquier problema de palabras a balanza: define equis, traduce frase por frase, resuelve la ecuación y comprueba que tu respuesta responda lo que preguntaban.",
      visual: { type: "lines", lines: ["Paso 1: x = lo que no sé", "Paso 2: traduce: «el doble más 5 es 21» → 2x + 5 = 21", "Paso 3: x = 8", "Paso 4: «El hermano tiene 8 láminas» ✓"] },
      eq: "",
    },
    {
      say: "Recuerda pasar de palabras a balanza: define primero qué es equis, traduce cada frase a una ecuación en equilibrio, resuelve y comprueba siempre al final.",
      visual: {
        type: "list",
        title: "De Palabras a Balanza",
        items: ["❓ Define primero qué es x.", "🗣️ Traduce cada frase a ecuación en la balanza.", "🔍 Resuelve y comprueba siempre en el problema original."],
      },
    },
  ],
};
