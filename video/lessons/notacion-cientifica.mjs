// Metáfora (3D): una regla de potencias de 10, de lo muy chico a lo muy
// grande; cada salto a la derecha multiplica por 10. El exponente cuenta los
// lugares que se mueve la coma.
const sup = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const pow = (k) => `10${String(k).split("").map((c) => sup[c]).join("")}`;
const scale = (items) => ({
  type: "board3d", axes: "x", x: [-4.5, 12.5], y: [-1, 1],
  ticks: { x: [-3, 0, 3, 6, 9, 12].map((k) => ({ at: k, text: `${pow(k)} m` })) },
  items,
});
const things = [
  { id: "h", kind: "point", at: [-3, 0], label: "🐜 hormiga", color: "amber" },
  { id: "p", kind: "point", at: [0.2, 0], label: "🧍 persona", color: "blue" },
  { id: "c", kind: "point", at: [3, 0], label: "⛰️ 1 km", color: "green" },
  { id: "s", kind: "point", at: [11.2, 0], label: "☀️ Tierra–Sol", color: "red" },
];

export default {
  id: "notacion-cientifica",
  title: "Notación científica",
  grade: "1° Medio",
  beats: [
    { say: "Lo muy grande y lo muy chico tienen demasiados ceros. Por eso usamos potencias de diez, como el zoom de una cámara: una regla que va de una hormiga hasta el Sol.", visual: scale(things), eq: "" },
    {
      say: "Cada salto a la derecha multiplica por diez. Diez, cien, mil…",
      visual: scale([...things, { id: "j1", kind: "seg", from: [0, 0.6], to: [1, 0.6], color: "purple", arrow: true, label: "· 10" }, { id: "j2", kind: "seg", from: [1, 0.6], to: [2, 0.6], color: "purple", arrow: true, label: "· 10" }]),
      eq: "10¹ = 10   ·   10² = 100   ·   10³ = 1.000",
    },
    { say: "La distancia de la Tierra al Sol es de unos ciento cincuenta millones de kilómetros. Movemos la coma hasta dejar una cifra adelante: ocho lugares.", visual: { type: "lines", lines: ["150.000.000 km", "1,5 · 10⁸ km"] }, eq: "" },
    { say: "El exponente cuenta cuántos lugares se movió la coma: ocho. Y el número de adelante queda entre uno y diez.", visual: { type: "lines", lines: ["150.000.000 km", "1,5 · 10⁸ km", "[[1 ≤ 1,5 < 10]]   ·   exponente: {{8}}"] } },
    { say: "Para lo muy chico, el exponente es negativo. Una hormiga mide tres milésimas de metro: la coma se mueve tres lugares, hacia la derecha.", visual: { type: "lines", lines: ["0,003 m", "3 · 10⁻³ m"] } },
    { say: "Para multiplicar, se multiplican los números de adelante y se suman los exponentes.", visual: { type: "lines", lines: ["(3 · 10⁴) · (2 · 10⁵)", "= (3 · 2) · 10⁴⁺⁵", "= {{6 · 10⁹}}"] } },
    {
      say: "Recuerda: un número entre uno y diez, por una potencia de diez. Exponente positivo para lo grande, negativo para lo chico.",
      visual: { type: "list", title: "Notación científica", items: ["🔢 a · 10ⁿ, con 1 ≤ a < 10", "➡️ n cuenta los lugares de la coma", "🐜 Chico: n negativo · ☀️ Grande: n positivo"] },
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "Del virus a la galaxia: el número va adelante, y el exponente dice cuántos zooms.",
      caption: "Del virus a la galaxia: el número va adelante y el exponente dice cuántos zooms.",
      visual: { type: "cards", items: [{ icon: "🔍", title: "El Zoom del Universo", text: "Del virus a la galaxia: el número va adelante y el exponente dice cuántos zooms." }] },
      eq: "",
    },
  ],
};
