// Metáfora: El Reloj Parejo — si pasan k años, se suma k a todas las personas y la diferencia de edad nunca cambia.
export default {
  id: "problemas-edades",
  title: "Problemas de edades",
  grade: "1° Medio",
  beats: [
    {
      say: "En todo problema de edades el tiempo avanza exactamente igual para todas las personas: si pasan ocho años, cada persona cumple ocho años más, y si retrocedemos en el pasado, todos restan los mismos años. La diferencia de edad entre dos personas nunca cambia.",
      visual: {
        type: "cards",
        items: [
          { icon: "⏮️", title: "Pasado (hace k)", text: "Resta k a todas las personas." },
          { icon: "⏱️", title: "Presente (hoy)", text: "Pon x a la edad actual más chica." },
          { icon: "⏭️", title: "Futuro (en k)", text: "Suma k a todas las personas." },
        ],
      },
      eq: "El tiempo suma o resta igual para todos",
    },
    {
      say: "Veamos el clásico ejemplo: hoy Ana tiene el triple de la edad de Luis, y en ocho años Ana tendrá el doble. En la tabla de hoy ponemos x para Luis y tres x para Ana. En ocho años, ambos envejecen ocho: Luis tendrá x más ocho y Ana tres x más ocho.",
      visual: {
        type: "table",
        width: 1120,
        headers: ["Persona", "Hoy", "En +8 años"],
        rows: [
          ["Luis", "x", "x + 8"],
          ["Ana", "3x", "3x + 8"],
          ["Condición", "Triple", "{{3x + 8 = 2(x + 8)}}"],
        ],
      },
      eq: "3x + 8 = 2(x + 8)",
    },
    {
      say: "Ahora resolvemos la ecuación con cuidado al distribuir el paréntesis: dos por x más ocho da dos x más dieciséis. Restamos dos x a ambos lados y restamos ocho: queda x igual ocho años. Luis tiene ocho hoy y Ana tiene veinticuatro.",
      visual: {
        type: "machine",
        input: "3x + 8 = 2(x + 8)",
        ops: [
          { tag: "distribuye el 2", name: "2(x + 8)", out: "3x + 8 = 2x + 16" },
          { tag: "despeja x", name: "3x − 2x = 16 − 8", out: "x = 8 años" },
        ],
        label: "Luis tiene 8 años y Ana tiene 24 años hoy",
      },
      eq: "x = {{8}} años (en 8 años: 16 y 32 ✓)",
    },
    {
      say: "Comprobemos en el futuro: en ocho años más, Luis tendrá dieciséis y Ana treinta y dos, y treinta y dos es justo el doble de dieciséis. Ojo con la trampa: siempre suma el tiempo a los dos personajes y, al terminar, revisa si te preguntaron la edad de hoy o la del futuro.",
      visual: {
        type: "cards",
        items: [
          { icon: "⚠️", title: "Error clásico", text: "Sumar +8 solo a Ana y olvidar sumar +8 a Luis." },
          { icon: "👀", title: "Lee el final", text: "Revisa si preguntan la edad actual, la futura o los años que faltan." },
        ],
      },
      eq: "24 + 8 = 32 = 2 · (8 + 8) ✓",
    },
    {
      say: "Recuerda el reloj parejo: arma la tabla de presente y futuro poniendo x en la edad más chica, suma o resta el mismo tiempo a todas las filas, plantea la ecuación con paréntesis y comprueba en la historia.",
      visual: {
        type: "list",
        title: "El Reloj Parejo",
        items: [
          "🏷️ Define x como la edad actual de la persona menor.",
          "📅 Crea la columna de futuro (+k) o pasado (−k) para TODOS.",
          "⚖️ Traduce «doble» o «triple» usando paréntesis: 2(x + k).",
          "✅ Comprueba las dos edades y responde justo lo que preguntaron.",
        ],
      },
      eq: "",
    },
  ],
};
