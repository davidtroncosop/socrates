// Metáfora v2 (Balanza): la balanza que se da vuelta. Una balanza que no está en equilibrio; Se resuelve igual que
// una ecuación, salvo al multiplicar o dividir por un negativo: el signo se
// da vuelta.
const bal = (left, right) => ({ type: "balance3d", left, right, tilt: -0.7 });

export default {
  id: "inecuaciones-racionales",
  title: "Inecuaciones con fracciones y decimales",
  grade: "8° Básico",
  beats: [
    { say: "Una inecuación es como una balanza que no está en equilibrio: un lado pesa más que el otro.", visual: bal([{ kind: "box", label: "x/3", w: 4 }, { kind: "weights", n: 2 }], [{ kind: "weights", n: 5 }]), eq: "x/3 + 2 > 5" },
    { say: "Se resuelve como una ecuación: quitamos dos pesas de cada lado, y la balanza sigue igual de inclinada.", visual: bal([{ kind: "box", label: "x/3", w: 4 }], [{ kind: "weights", n: 3 }]), eq: "x/3 > 3" },
    { say: "Multiplicamos los dos lados por tres: x es mayor que nueve.", eq: "x > {{9}}" },
    {
      say: "En la recta, son todos los números a la derecha del nueve. El nueve no cuenta, así que el menor entero que sirve es el diez.",
      visual: { type: "board3d", axes: "x", x: [5, 14], y: [-1, 1], ticks: { x: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }, items: [
        { id: "nueve", kind: "point", at: [9, 0], label: "9 no", color: "gray" },
        { id: "zona", kind: "seg", from: [9.15, 0.5], to: [14, 0.5], color: "green", arrow: true, label: "x > 9" },
      ] },
      eq: "Menor entero: {{10}}",
    },
    {
      say: "Ahora la excepción. Si multiplicas o divides por un número negativo, la balanza se da vuelta: el lado que pesaba menos pasa a pesar más.",
      visual: { type: "balance3d", left: [{ kind: "box", label: "−3x", w: 2 }], right: [{ kind: "box", label: "12", w: 4 }], tilt: 0.7 },
      eq: "−3x ≤ 12",
    },
    {
      say: "Mira: al dividir los dos lados por menos tres, la balanza gira, y el menor o igual pasa a ser mayor o igual.",
      visual: { type: "balance3d", left: [{ kind: "box", label: "x", w: 4 }], right: [{ kind: "box", label: "−4", w: 2 }], tilt: -0.7 },
      eq: "x [[≥]] −4",
    },
    { say: "En números: doce dividido en menos tres es menos cuatro, y el signo se da vuelta. x es mayor o igual a menos cuatro.", visual: { type: "lines", lines: ["−3x ≤ 12", "x [[≥]] 12 ÷ (−3)", "x ≥ {{−4}}"] }, eq: "" },
    { say: "Compruébalo con un número que cumpla, como el cero: menos tres por cero es cero, y cero sí es menor o igual a doce.", visual: { type: "lines", lines: ["−3x ≤ 12", "x [[≥]] 12 ÷ (−3)", "x ≥ {{−4}}", "x = 0:  −3 · 0 = 0 ≤ 12 {{✓}}"] } },
    {
      say: "Recuerda: lo que haces a un lado, lo haces al otro; y si multiplicas o divides por un negativo, da vuelta el signo.",
      visual: { type: "list", title: "Inecuaciones", items: ["⚖️ Igual que una ecuación", "🔄 Por un negativo: el signo se da vuelta", "✅ Comprueba con un número"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Multiplicar o dividir por un negativo da vuelta la balanza: el signo menor que pasa a mayor que.",
      caption: "Multiplicar o dividir por un negativo da vuelta la balanza: el signo < pasa a >.",
      visual: { type: "cards", items: [{ icon: "⚖️", title: "La Balanza que se da Vuelta", text: "Multiplicar o dividir por un negativo da vuelta la balanza: el signo < pasa a >." }] },
      eq: "",
    },
  ],
};
