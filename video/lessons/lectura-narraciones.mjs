// Metáfora: El Detective y el Dominó — sigue el dominó conflicto→acción→consecuencia y apoya cada inferencia con pistas del texto.
const ines = "Antes de salir, Inés revisó tres veces su mochila. Al encontrar la autorización, soltó el aire y sonrió.";
const inesMarked = "Antes de salir, Inés [[revisó tres veces]] su mochila. Al encontrar la autorización, [[soltó el aire y sonrió]].";
const luis = "Luis [[oyó el timbre]]. Aunque llevaba todo el recreo esperando jugar, {{dejó la pelota y volvió a la sala}}.";

export default {
  id: "lectura-narraciones",
  title: "Comprender una narración",
  grade: "7° Básico",
  beats: [
    {
      say: "Inferir es descubrir algo que el texto no dice con todas sus letras, apoyándote en pistas concretas. Para comprender una narración lee como un detective: cada conclusión necesita pruebas del texto, nunca suposiciones inventadas.",
      visual: { type: "cards", items: [{ icon: "🕵️", title: "Inferir = leer como detective", text: "Conclusión + pista concreta del texto" }] },
    },
    {
      say: "Lee: Antes de salir, Inés revisó tres veces su mochila. Al encontrar la autorización, soltó el aire y sonrió.",
      visual: { type: "passage", text: ines },
    },
    {
      say: "Busca las pistas como lupa de detective: revisó tres veces muestra preocupación; soltó el aire y sonrió muestra alivio. Con esas pistas inferimos que temía haber perdido la autorización.",
      visual: {
        type: "passage",
        text: inesMarked,
        notes: [
          { label: "Pistas", text: "Revisa tres veces · suelta el aire · sonríe" },
          { label: "Inferencia", text: "Temía haber perdido la autorización" },
        ],
      },
    },
    {
      say: "Cuidado con la trampa más común: inferir jamás es inventar. Si alguien dijera que Inés no quería ir al paseo, no hay ninguna pista que lo respalde; al contrario, su sonrisa desmiente esa idea.",
      visual: { type: "cards", items: [{ icon: "⚠️", title: "Inferir NO es inventar", text: "«Inés no quería ir» contradice las pistas del texto" }] },
    },
    {
      say: "Además, en toda narración los hechos caen como fichas de dominó: un conflicto o causa empuja una acción, y esa acción produce una consecuencia.",
      visual: { type: "steps", title: "Efecto dominó", steps: ["Conflicto / Causa", "Acción", "Consecuencia"] },
    },
    {
      say: "Por ejemplo: Luis oyó el timbre. Aunque llevaba todo el recreo esperando jugar, dejó la pelota y volvió a la sala. El timbre es la causa, y volver a la sala es la consecuencia.",
      visual: {
        type: "passage",
        text: luis,
        notes: [
          { label: "Causa", text: "Sonó el timbre" },
          { label: "Consecuencia", text: "Deja de jugar y vuelve a la sala" },
        ],
      },
    },
    {
      say: "Recuerda al detective y el dominó: sigue la cadena causa, acción y consecuencia, y apoya siempre cada inferencia en pistas reales del texto sin inventar.",
      visual: {
        type: "list",
        title: "El Detective y el Dominó",
        items: [
          "🕵️ Inferencia = pista del texto + conclusión lógica.",
          "⚠️ Nunca confundas inferir con inventar sin pruebas.",
          "🔗 Dominó narrativo: conflicto/causa → acción → consecuencia.",
        ],
      },
    },
  ],
};
