// Metáfora (3D): una puerta que se abre. El ángulo mide cuánto gira; según
// cuánto se abre es agudo, recto, obtuso, llano o una vuelta completa.
const door = (deg, label, color = "blue", more = []) => ({
  type: "board3d", x: [-5, 5], y: [-4.5, 4.5], axes: false,
  items: [
    { id: "base", kind: "ray", at: [0, 0], deg: 0, len: 4.2, color: "ink" },
    { id: "giro", kind: "ray", at: [0, 0], deg, len: 4.2, color },
    { id: "ang", kind: "angle", at: [0, 0], from: 0, to: deg, r: 1.3, color, label, labelR: 2.1, labelSize: 36 },
    ...more,
  ],
});

export default {
  id: "base-angulos-tipos",
  title: "Ángulos y giros",
  grade: "6° Básico",
  beats: [
    { say: "Un ángulo mide cuánto gira algo, como las manecillas de un reloj.", visual: door(20, "20°"), eq: "" },
    { say: "Si se abre poco, menos que la esquina de una hoja, es un ángulo agudo.", visual: door(45, "45° · agudo") },
    { say: "Cuando forma una esquina perfecta, como la de un cuaderno, mide noventa grados: es un ángulo recto.", visual: door(90, "90° · recto", "green") },
    { say: "Si se abre más que recto, pero sin llegar a una línea, es obtuso.", visual: door(130, "130° · obtuso", "amber") },
    { say: "Y si queda en línea recta, es un ángulo llano: ciento ochenta grados, media vuelta.", visual: door(180, "180° · llano", "purple") },
    { say: "Una vuelta completa son trescientos sesenta grados.", visual: door(359, "360° · vuelta completa", "red"), eq: "1 vuelta = {{360°}}" },
    {
      say: "¿Cuánto le falta a cincuenta grados para ser recto? Noventa menos cincuenta: cuarenta grados.",
      visual: door(50, "50°", "blue", [{ id: "falta", kind: "angle", at: [0, 0], from: 50, to: 90, r: 1.3, color: "green", label: "40°", labelR: 2.1 }]),
      eq: "90 − 50 = {{40°}}",
    },
    {
      say: "Recuerda: agudo, menos de noventa; recto, noventa; obtuso, entre noventa y ciento ochenta; y llano, ciento ochenta.",
      visual: { type: "list", title: "Tipos de ángulo", items: ["📐 Agudo: menos de 90°", "⬛ Recto: 90° · Llano: 180°", "↗️ Obtuso: entre 90° y 180° · Vuelta: 360°"] },
      eq: "",
    },
    {
      // Cierre: la metáfora v2 y su frase gancho (auditoría v2, Catalogo_Metaforas_190).
      say: "La esquina del cuaderno mide noventa grados: más cerrado es agudo, más abierto es obtuso, y plano es ciento ochenta.",
      caption: "La esquina del cuaderno mide 90°: más cerrado es agudo, más abierto es obtuso y plano es 180°.",
      visual: { type: "cards", items: [{ icon: "🕐", title: "Las Manecillas del Reloj", text: "La esquina del cuaderno mide 90°: más cerrado es agudo, más abierto es obtuso y plano es 180°." }] },
      eq: "",
    },
  ],
};
