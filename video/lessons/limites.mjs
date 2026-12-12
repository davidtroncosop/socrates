// Metáfora: El Puente con un Hoyo — el límite dice hacia dónde vas al acercarte, aunque no pises justo el hoyo.
export default {
  id: "limites",
  title: "Límites",
  grade: "Electivo",
  beats: [
    {
      say: "El límite de una función es el valor al que se acerca la altura ye cuando equis se aproxima a un punto, sin importar qué pase exactamente en ese punto. Imagina caminar por un puente que tiene un hoyo: aunque no pises el hoyo, sabes exactamente a qué altura llegas desde ambos lados.",
      visual: { type: "cards", items: [{ icon: "🌉", title: "El Puente con un Hoyo", text: "¿A qué altura te acercas desde ambos lados, sin pisar el hoyo?" }] },
      eq: "lím (x → a) f(x) = altura a la que te acercas",
    },
    {
      say: "Cuando el puente no tiene hoyo, el paso uno es reemplazar directo. En dos equis más uno, cuando equis se acerca a tres, reemplazas tres y la función llega sin problemas a siete.",
      visual: { type: "lines", lines: ["Paso 1: reemplaza directo", "lím (x→3) de 2x + 1 = 2 · 3 + 1 = {{7}}"] },
    },
    {
      say: "El hoyo aparece cuando reemplazar da cero dividido en cero, como en equis al cuadrado menos cuatro dividido en equis menos dos cuando equis vale dos. Ojo con la trampa: cero dividido en cero jamás significa que el límite sea cero ni que no exista; es una luz de alerta para destapar el hoyo.",
      visual: { type: "lines", lines: ["(x² − 4) ÷ (x − 2)", "Con x = 2 sale 0 ÷ 0  →  ⚠️ ¡no digas 0 ni «no existe»!"] },
      eq: "0 ÷ 0 = señal para factorizar",
    },
    {
      say: "Factoriza para reparar el puente: equis al cuadrado menos cuatro es equis menos dos por equis más dos. Al simplificar el factor equis menos dos, queda la recta equis más dos, que al acercarse a equis igual dos apunta exactamente a altura cuatro.",
      visual: {
        type: "plane",
        min: 0,
        max: 6,
        line: [1, 2],
        points: [[2, 4, "Hoyo → altura 4", "#dc2626"]],
      },
      eq: "(x − 2)(x + 2) ÷ (x − 2) = x + 2  →  {{4}}",
    },
    {
      say: "También existen límites al infinito: en uno dividido en equis, cuando equis crece sin parar, repartes un entero en millones de partes y la curva se pega cada vez más a cero sin tocarlo nunca.",
      visual: { type: "curve", f: { kind: "inv", k: 1 }, window: [0, 10, -0.2, 2] },
      eq: "lím (x→∞) de 1/x = {{0}}",
    },
    {
      say: "Recuerda el puente con un hoyo: el límite pregunta hacia dónde te acercas aunque no pises el punto; primero reemplaza, si sale cero dividido en cero no digas cero ni no existe sino factoriza y simplifica, y uno partido en infinito tiende a cero.",
      visual: {
        type: "list",
        title: "El Puente con un Hoyo",
        items: [
          "🌉 Límite = valor al que te acercas por ambos lados.",
          "⚠️ Si al reemplazar sale 0 ÷ 0, factoriza y simplifica (no es 0).",
          "♾️ 1/x se acerca a 0 cuando x crece al infinito.",
        ],
      },
      eq: "",
    },
  ],
};
