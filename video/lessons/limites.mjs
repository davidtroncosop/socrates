// Metáfora: El Puente con un Hoyo — el límite dice hacia dónde vas al acercarte, aunque no pises justo el hoyo.
export default {
  id: "limites",
  title: "Límites",
  grade: "Electivo",
  beats: [
    {
      say: "Imagina caminar por un puente que tiene un hoyo justo en un punto. Aunque no puedas pisar el hoyo, sabes exactamente a qué altura te acercas desde ambos lados: eso es el límite.",
      visual: { type: "cards", items: [{ icon: "🌉", title: "El Puente con un Hoyo", text: "¿Hacia dónde vas al acercarte, sin pisar el hoyo?" }] },
    },
    {
      say: "Cuando el puente no tiene hoyo, basta reemplazar directo. En dos equis más uno, cuando equis se acerca a tres, la función llega a siete.",
      visual: { type: "lines", lines: ["lím (x→3) de 2x + 1", "= 2 · 3 + 1 = {{7}}"] },
    },
    {
      say: "El hoyo aparece cuando reemplazar da cero dividido en cero, como en equis al cuadrado menos cuatro dividido en equis menos dos cuando equis vale dos. No digas que no existe: mira alrededor del hoyo.",
      visual: { type: "lines", lines: ["(x² − 4) ÷ (x − 2)", "con x = 2: 0 ÷ 0 ⚠️"] },
    },
    {
      say: "Factoriza para destapar el puente: equis al cuadrado menos cuatro es equis menos dos por equis más dos. Al simplificar equis menos dos queda equis más dos, que al acercarse a dos apunta a cuatro.",
      visual: { type: "lines", lines: ["(x − 2)(x + 2) ÷ (x − 2)", "= x + 2", "→ {{4}}"] },
    },
    {
      say: "También hay límites al infinito: en uno dividido en equis, cuando equis crece sin parar, la curva se acerca cada vez más a cero sin tocarlo nunca.",
      visual: { type: "curve", f: { kind: "inv", k: 1 }, window: [0, 10, -0.2, 2] },
      eq: "lím (x→∞) de 1/x = 0",
    },
    {
      say: "Recuerda el puente con un hoyo: el límite dice hacia dónde vas al acercarte aunque no pises justo el hoyo; primero reemplaza, si aparece cero dividido en cero factoriza y simplifica, y uno partido en infinito se acerca a cero.",
      visual: {
        type: "list",
        title: "El Puente con un Hoyo",
        items: ["🌉 Mira hacia dónde vas al acercarte, sin pisar el hoyo.", "⚠️ Si da 0 ÷ 0, factoriza y simplifica.", "♾️ 1/x se acerca a 0 cuando x crece."],
      },
      eq: "",
    },
  ],
};
